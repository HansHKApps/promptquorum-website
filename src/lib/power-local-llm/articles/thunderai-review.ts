// ThunderAI Review: a free Thunderbird add-on for AI email help with cloud or local providers (hybrid)
// Slug: thunderai-review
// Companion to: inbox-zero-review, inboxly-review, agentic-inbox-review, local-llm-email-and-calendar-automation
// Sources: the maker's own pages and repository, all read 2026-12-24: github.com/micz/ThunderAI (README, LICENSE = GPL-3.0, PRIVACY.md "Last updated: December 2026", CHANGELOG.md, manifest.json, releases API),
// micz.it/thunderbird-addon-thunderai (home, /privacy, /permissions, /guides/ollama), addons.thunderbird.net listing (API: version 5.3.1, public, requires_payment false). The owner's list entry was only a pointer.
// NOT hands-on tested: PromptQuorum did not install or run the add-on; every maker statement is attributed to the maker in all 9 locales.
// Official website: micz.it/thunderbird-addon-thunderai (English; setup guides and home page also at /de/, /es/, /fr/, /ja/ (and /it/ guides); no pt, zh, ar, ko versions, probed 2026-12-24). Privacy and permissions pages exist in English only.
// Last upstream update 2026-12-19 (last commit on main, PRIVACY.md); latest release v5.3.1 on 2026-11-28 => stale-project warning OFF. HQ flag unset (no country on the maker's pages).
// No prices are stated, so no currency localization applies.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-en.webp",
    "title": "ThunderAI Review: Free Thunderbird AI Add-on With Ollama",
    "seoTitle": "ThunderAI Review: Free Thunderbird AI Add-on With Ollama",
    "intro": "ThunderAI is a free Thunderbird add-on that, according to its maker, sends your email to ChatGPT, Gemini, Claude, Ollama or an OpenAI-compatible server to reply to, summarize, translate, tag and classify messages. The maker says you can keep everything local with Ollama or an OpenAI-compatible server.",
    "metaDescription": "ThunderAI is a free Thunderbird add-on for AI replies, summaries and tags. Use a local Ollama model or a cloud provider. Setup, costs and common fixes.",
    "twitterDescription": "ThunderAI review: free AI replies, summaries and tags inside Thunderbird. Per the maker, a local Ollama server keeps your emails on your computer.",
    "audience": "Thunderbird users who want AI help with email and want to know, before installing, which providers ThunderAI supports, where your messages go with each one, what the maker says about privacy and what it costs.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ThunderAI review",
    "targetKeywords": [
      "thunderai review",
      "thunderbird ai add-on",
      "thunderbird ollama",
      "thunderbird local ai email",
      "thunderai privacy",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1 (28 December 2026) is a free GPL-3.0 add-on that puts AI replies, summaries, translations and tags inside Thunderbird, and with a local Ollama installation your emails never leave your computer, according to the maker.** It has no model of its own: you choose ChatGPT, OpenAI, Gemini, Claude, Ollama or a compatible server, and with a cloud provider the email text you process goes to that provider.",
    "quickAnswerTop": {
      "en": {
        "question": "Does ThunderAI keep my email on my computer?",
        "answer": "According to the maker, only if you connect it to a local server. The maker's Ollama guide says that with a local installation your emails never leave your computer; with ChatGPT, OpenAI, Gemini or Claude the text goes to that provider.",
        "bullets": [
          "The maker says ThunderAI itself collects no data, has no telemetry and sends the developer none of your data.",
          "The maker says it sends email content only to the AI service you choose and configure.",
          "The maker says automatic features such as the spam filter send email content to that service without a separate action per message.",
          "What a cloud provider or your own server does with the text is for you to check; this is not legal advice."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get ThunderAI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What ThunderAI Does",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up ThunderAI With Ollama",
        "anchor": "setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Providers: Cloud or Local",
        "anchor": "data-access"
      },
      {
        "label": "Where Your Data Goes",
        "anchor": "privacy"
      },
      {
        "label": "Cost",
        "anchor": "pricing"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI is a free Thunderbird add-on that, according to its maker, uses ChatGPT, Gemini, Claude, Ollama or an OpenAI-compatible server to reply to, summarize, translate, tag and classify email."
          },
          {
            "type": "plain-terms",
            "text": "You choose the provider; the maker says a local Ollama or OpenAI-compatible server keeps everything on your machine, while the cloud options send the email text to that provider."
          }
        ],
        "items": [
          "Hybrid: the maker offers cloud providers and local servers; the one you pick decides where your email goes.",
          "Maintenance: version 5.3.1 was released on 28 December 2026 and the main branch last changed on 28 December 2026, so no stale-project warning applies.",
          "Licence: GPL-3.0, according to the repository; the maker publishes the source on GitHub.",
          "Cost: the add-on is free; the maker asks for optional donations, and API providers bill their own usage.",
          "Privacy: the maker says ThunderAI has no telemetry and the developer receives none of your data; automatic features send mail to your chosen service."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or audited ThunderAI. Statements about privacy, local processing and data handling are the maker's own. Email holds personal data of you and of other people; with a cloud provider that text leaves your computer, and what the provider does with it is yours to check (not legal advice). Check the rules that apply to your mail, for example for work or client correspondence."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get ThunderAI",
        "content": [
          "**ThunderAI is installed from the Thunderbird Add-ons site or as an .xpi file from GitHub, and it needs Thunderbird 140.0 or later.** The source code is public on GitHub under GPL-3.0."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Official website",
            "Link": "[micz.it/thunderbird-addon-thunderai](https://micz.it/thunderbird-addon-thunderai/)"
          },
          {
            "Item": "Thunderbird Add-ons listing",
            "Link": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "Item": "Source and releases",
            "Link": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "Item": "Setup guides",
            "Link": "[micz.it/.../guides](https://micz.it/thunderbird-addon-thunderai/guides/)"
          },
          {
            "Item": "Ollama setup guide",
            "Link": "[micz.it/.../guides/ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "Item": "Privacy page",
            "Link": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "Item": "Release notes",
            "Link": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "Version reviewed: 5.3.1, released on 28 December 2026 on [GitHub](https://github.com/micz/ThunderAI/releases). The [Thunderbird Add-ons listing](https://addons.thunderbird.net/thunderbird/addon/thunderai/) still showed 5.3.0 on 1 January 2027. The maker's site is mainly in English; its setup guides also exist in German, Spanish, French, Italian and Japanese."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "ThunderAI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "ThunderAI": "5.3.1"
          },
          {
            "Attribute": "Released",
            "ThunderAI": "28 December 2026 (GitHub release)"
          },
          {
            "Attribute": "Repository activity",
            "ThunderAI": "main branch changed 28 December 2026"
          },
          {
            "Attribute": "Licence",
            "ThunderAI": "GPL-3.0 (repository LICENSE file)"
          },
          {
            "Attribute": "Runs in",
            "ThunderAI": "Thunderbird 140.0 or later"
          },
          {
            "Attribute": "Processing",
            "ThunderAI": "Hybrid, per the maker (see Providers)"
          },
          {
            "Attribute": "AI model",
            "ThunderAI": "None of its own; you connect a provider"
          },
          {
            "Attribute": "Telemetry",
            "ThunderAI": "None, per the maker's privacy page"
          },
          {
            "Attribute": "Price",
            "ThunderAI": "Free; optional donation (maker's page)"
          },
          {
            "Attribute": "Maker",
            "ThunderAI": "\"Mic\" (micz); no company named"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "What ThunderAI Does",
        "content": [
          "**According to its maker, ThunderAI is a Thunderbird add-on that brings AI into the mailbox: it can analyse, write, correct, translate, summarize, tag and classify emails, and turn them into calendar events or tasks.** The calendar and task actions also need the companion add-on ThunderAI Sparks, per the maker.",
          "The maker lists these actions: reply, proofread, rewrite, summarize, translate, add tags, classify, calendar event, task and a free-form \"Prompt this\". You can write your own custom prompts and data placeholders and give any prompt its own provider and model.",
          "With an API integration, the maker says, ThunderAI can also work on incoming mail by itself: auto-tagging, a spam filter, auto-summarize and auto-translate. Drafts, templates, the outbox and sent messages are skipped, according to the maker's privacy policy. A setup wizard guides the first run, and administrators can configure it through Thunderbird Enterprise Policies."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**ThunderAI needs Thunderbird 140.0 or later and a provider to talk to, according to the maker.** For the local option you also run your own server."
        ],
        "columns": [
          "Item",
          "Per the maker"
        ],
        "rows": [
          {
            "Item": "Thunderbird",
            "Per the maker": "140.0 or later"
          },
          {
            "Item": "Cloud option",
            "Per the maker": "API key for OpenAI, Gemini or Claude"
          },
          {
            "Item": "ChatGPT web option",
            "Per the maker": "No API key; a free ChatGPT account works"
          },
          {
            "Item": "Local option",
            "Per the maker": "Ollama or an OpenAI-compatible server"
          },
          {
            "Item": "Ollama setting",
            "Per the maker": "Allow requests from the add-on (CORS)"
          },
          {
            "Item": "Privacy add-on",
            "Per the maker": "Thunderbird 153+, 64-bit"
          },
          {
            "Item": "Hardware (Ollama)",
            "Per the maker": "Guide: 16 GB RAM or more for llama3 or mistral; a GPU helps"
          }
        ],
        "note": "For Ollama, the maker says the server must accept requests from the add-on by adding OLLAMA_ORIGINS = moz-extension://* to its environment variables, and that Thunderbird asks for access to all websites when the server is on localhost."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up ThunderAI With Ollama",
        "content": [
          "**The steps follow the maker's Ollama guide.**"
        ],
        "numberedItems": [
          "Install the add-on from [Thunderbird Add-ons](https://addons.thunderbird.net/thunderbird/addon/thunderai/), or the .xpi from [GitHub](https://github.com/micz/ThunderAI/releases).",
          "Install Ollama, download a model (for example `ollama pull llama3`) and check it with `ollama list`.",
          "Set `OLLAMA_ORIGINS=moz-extension://*` and restart Ollama, or use the permission button in ThunderAI.",
          "Open the Setup Wizard and choose Ollama API (Local LLM).",
          "Keep the default address `http://localhost:11434`, pick a model and click Test now.",
          "Open an email, click the ThunderAI toolbar button and run a prompt."
        ],
        "note": "Source: [Ollama setup guide](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Answer faster.** Draft a reply, then proofread or rewrite it.",
          "**Long threads.** Summarize a message or translate it.",
          "**Sort the inbox.** Let it add tags or classify mail; automatic features work with an API connection.",
          "**Quick access.** Press Ctrl+Alt+A to search and run prompts, including your own custom prompts."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**CORS error.** OLLAMA_ORIGINS is not set, or Ollama was not restarted afterwards.",
          "**Empty model list.** Pull at least one model and make sure Ollama is running.",
          "**A plain http:// server on another computer.** Since 5.3.1 it is changed to https://; plain http works only for a server on this computer.",
          "**Timeouts on a slow model.** Raise \"Special command timeout (ms)\" in the settings.",
          "**Old Perplexity setting.** Switch the connection type to Open Responses API; it is not changed automatically."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "Providers: Cloud or Local",
        "content": [
          "**The maker's README says you can connect ThunderAI to a cloud provider (ChatGPT, OpenAI, Google Gemini, Claude) or keep everything local with Ollama or an OpenAI-compatible server.** Which one you use decides where your email text is sent."
        ],
        "columns": [
          "Provider",
          "Where the text goes, per the maker"
        ],
        "rows": [
          {
            "Provider": "ChatGPT web",
            "Where the text goes, per the maker": "OpenAI, via a ChatGPT window; free account works"
          },
          {
            "Provider": "OpenAI API",
            "Where the text goes, per the maker": "OpenAI, with your API key"
          },
          {
            "Provider": "Google Gemini API",
            "Where the text goes, per the maker": "Google, with your API key"
          },
          {
            "Provider": "Claude API",
            "Where the text goes, per the maker": "Anthropic, with your API key"
          },
          {
            "Provider": "Ollama",
            "Where the text goes, per the maker": "Your Ollama server, usually your own computer"
          },
          {
            "Provider": "OpenAI-compatible",
            "Where the text goes, per the maker": "The server you configure; local or remote"
          }
        ],
        "items": [
          "**Local option.** The maker's Ollama guide says that with a local installation your emails never leave your computer, with no API key and no cloud services. Its privacy page adds that how an Ollama server handles the data depends on how it is set up.",
          "**OpenAI-compatible servers.** The maker says any such server works, local or remote, such as LM Studio. It also offers ready-made settings for DeepSeek, Grok, Mistral, OpenRouter; those are cloud services, and nothing is sent to them unless you select one and add your own API key. Version 5.3.1 adds an Open Responses API connection with presets for Perplexity, OpenRouter, Ollama and LM Studio.",
          "**Per-feature choice.** The maker says any prompt or feature, for example Summarize or the spam filter, can use a different provider and model than the global one."
        ],
        "note": "Whether a given setup is fully local depends on the server you point it at; a remote OpenAI-compatible address is not local."
      },
      "privacy": {
        "id": "privacy",
        "title": "Where Your Data Goes",
        "content": [
          "**According to the maker's privacy policy, ThunderAI collects no data for itself, has no telemetry, analytics or tracking, and the developer receives none of your data; it sends email content only to the AI service you choose.**"
        ],
        "items": [
          "What is sent: the prompt plus the data it uses, such as the body and subject of the email or selected text, and metadata such as author, recipients and date when the prompt uses them, per the maker.",
          "Automatic features (auto-tagging, spam filter, auto-summarize, auto-translate) send email content to the configured service without a separate action for each message, once you turn them on, according to the maker.",
          "Settings, custom prompts, API keys and saved results (summaries, translations, the spam log) stay in your Thunderbird profile, the maker says.",
          "The maker says API keys are saved in plain text, without encryption, in the add-on's own storage, so anyone who can read your Thunderbird profile files can read them.",
          "The ChatGPT web option injects a script into chatgpt.com, which, according to the maker, may let that site detect the add-on.",
          "The optional companion add-on ThunderAI Privacy masks personal data on your computer before a request is sent and restores it in the answer; the maker says it works with API connections only and needs Thunderbird 153 or later, 64-bit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Your responsibility: ThunderAI sends what you let it process. Email contains personal data about you and about other people. With a cloud provider, that text leaves your computer and is handled under that provider's terms; with your own server, how it is stored depends on your setup. Check the rules that apply to your correspondence, particularly for work, client or health-related mail, and leave automatic features off for mail you do not want processed. This is not legal advice."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Cost",
        "content": [
          "**The add-on itself is free: the Thunderbird Add-ons listing does not require payment, the repository is GPL-3.0, and the maker only asks for an optional donation.** Provider usage is billed separately by the provider you connect."
        ],
        "columns": [
          "Item",
          "Cost per the maker's pages"
        ],
        "rows": [
          {
            "Item": "ThunderAI add-on",
            "Cost per the maker's pages": "Free; optional donation"
          },
          {
            "Item": "ChatGPT web option",
            "Cost per the maker's pages": "Works with a free ChatGPT account"
          },
          {
            "Item": "OpenAI, Gemini, Claude APIs",
            "Cost per the maker's pages": "Billed by the provider; API key needed"
          },
          {
            "Item": "Ollama (local)",
            "Cost per the maker's pages": "No API key; your own hardware"
          }
        ],
        "note": "The maker's Ollama guide says a local setup has no costs beyond your hardware. The maker's pages state no price for the add-on itself, and the Thunderbird Add-ons listing is not marked as requiring payment."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Thunderbird users** who want replies, summaries, translations or tags inside the mail client rather than in a separate chat window.",
          "**People who want to choose their provider**, including a local Ollama or OpenAI-compatible server, according to the maker.",
          "**Administrators** who want to pre-configure the add-on through Thunderbird Enterprise Policies, as the maker describes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI vs. Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "ThunderAI",
            "Platforms": "Thunderbird 140+",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Add-on with cloud or local providers inside Thunderbird"
          },
          {
            "App": "[Inbox Zero](/power-local-llm/inbox-zero-review)",
            "Platforms": "Web, apps, self-hosted",
            "Price / license": "Freemium / AGPL-3.0 with extra terms",
            "Key difference": "Assistant for Gmail and Outlook accounts"
          },
          {
            "App": "[Inboxly](/power-local-llm/inboxly-review)",
            "Platforms": "macOS",
            "Price / license": "Paid once / closed",
            "Key difference": "Mac mail app; models on the Mac, per the maker"
          },
          {
            "App": "[Agentic Inbox](/power-local-llm/agentic-inbox-review)",
            "Platforms": "Web (self-hosted)",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Self-hosted email assistant on your own Cloudflare account"
          }
        ],
        "note": "ThunderAI extends an existing Thunderbird mailbox, while the others are separate products, so they are neighbours, not drop-in replacements. Confirm each app's current price, license and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is ThunderAI local AI?",
            "a": "It can be, according to the maker. ThunderAI has no model of its own; the maker says you can keep everything local with Ollama or an OpenAI-compatible server, or connect a cloud provider. That is why PromptQuorum labels it hybrid."
          },
          {
            "q": "Does my email leave my computer?",
            "a": "The maker says it does with ChatGPT, OpenAI, Gemini and Claude, and that with a local Ollama installation your emails never leave your computer. A remote OpenAI-compatible server is not local."
          },
          {
            "q": "Is ThunderAI free?",
            "a": "According to the maker's pages and the Thunderbird Add-ons listing, yes: the add-on is free and GPL-3.0, with optional donations. Cloud API providers bill their own usage."
          },
          {
            "q": "Is the ChatGPT API free for ThunderAI?",
            "a": "No: OpenAI bills API use to your API key. The add-on itself is free. Without an API key, the maker says, you can use the ChatGPT web option with a free ChatGPT account, or a local Ollama server."
          },
          {
            "q": "Does ThunderAI collect data about me?",
            "a": "The maker's privacy policy says it does not: no telemetry, analytics or tracking, and the developer receives none of your data. It sends email content to the AI service you choose."
          },
          {
            "q": "Can it process mail automatically?",
            "a": "Yes, per the maker: auto-tagging, a spam filter, auto-summarize and auto-translate, with an API integration, after you turn them on. They send email content to your chosen service without a separate action for each message, so leave them off for mail you do not want processed."
          },
          {
            "q": "How do I use it with Ollama?",
            "a": "The maker's guide says to choose the Ollama integration in the settings, enter the server address, pick a model and test the connection, and to allow requests from the add-on on the Ollama server. See the [maker's Ollama guide](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
          },
          {
            "q": "Where are my API keys stored?",
            "a": "In your Thunderbird profile, according to the maker, saved in plain text without encryption in the add-on's own storage. Protect the profile and revoke a key if you think it was exposed."
          },
          {
            "q": "Does it work in other email apps?",
            "a": "No. It is a Thunderbird add-on and, per the maker, needs Thunderbird 140.0 or later."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ThunderAI suits Thunderbird users who want AI help with email from inside the mail client and who are willing to choose a provider: a local Ollama or OpenAI-compatible server if mail should stay on their own machine, according to the maker, or a cloud provider if that is acceptable.",
          "The reservations: the add-on has no model of its own, cloud options send email content to that provider, automatic features process incoming mail once enabled, API keys are stored unencrypted in the profile per the maker."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[ThunderAI home page](https://micz.it/thunderbird-addon-thunderai/) — features, guides and links.",
          "[GitHub repository](https://github.com/micz/ThunderAI) — README, LICENSE (GPL-3.0) and manifest.",
          "[Releases](https://github.com/micz/ThunderAI/releases) and [release notes](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — version 5.3.1 of 28 December 2026.",
          "[Privacy policy](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md) and [privacy page](https://micz.it/thunderbird-addon-thunderai/privacy/) — data flow per integration.",
          "[Permissions page](https://micz.it/thunderbird-addon-thunderai/permissions/) — what each Thunderbird permission is used for.",
          "[Ollama setup guide](https://micz.it/thunderbird-addon-thunderai/guides/ollama/) — the local option and its CORS setting.",
          "[Thunderbird Add-ons listing](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — the free listing and its version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Email and Calendar Automation](/power-local-llm/local-llm-email-and-calendar-automation) — email setups with a local model.",
          "[Inbox Zero Review](/power-local-llm/inbox-zero-review) — an AI assistant for Gmail and Outlook.",
          "[Inboxly Review](/power-local-llm/inboxly-review) — a Mac mail app with models on the Mac, per its maker.",
          "[Agentic Inbox Review](/power-local-llm/agentic-inbox-review) — a self-hosted email assistant.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ThunderAI Review: Free Thunderbird AI Add-on With Ollama",
      "description": "ThunderAI is a free Thunderbird add-on for AI replies, summaries and tags. Use a local Ollama model or a cloud provider. Setup, costs and common fixes.",
      "url": "https://www.promptquorum.com/power-local-llm/thunderai-review",
      "inLanguage": "en",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-24",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Thunderbird users evaluating an AI add-on for email"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "ThunderAI"
        },
        {
          "@type": "Thing",
          "name": "Mozilla Thunderbird"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "AI email assistants"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/thunderai-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "ThunderAI Review",
          "item": "https://www.promptquorum.com/power-local-llm/thunderai-review"
        }
      ]
    },
    "originalSource": "https://github.com/micz/ThunderAI",
    "nugget": {
      "angle": "AI email help inside Thunderbird that can run on a local Ollama server",
      "fact": "The maker's Ollama guide says that with a local installation your emails never leave your computer; the add-on is free and GPL-3.0.",
      "sourceUrl": "https://micz.it/thunderbird-addon-thunderai/guides/ollama/",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-de.webp",
    "title": "ThunderAI-Rezension: Thunderbird-KI-Add-on mit Ollama",
    "seoTitle": "ThunderAI-Rezension: Thunderbird-KI-Add-on mit Ollama",
    "intro": "ThunderAI ist ein kostenloses Thunderbird-Add-on, das laut Hersteller Ihre E-Mails an ChatGPT, Gemini, Claude, Ollama oder einen OpenAI-kompatiblen Server schickt, um Nachrichten zu beantworten, zusammenzufassen, zu übersetzen, zu taggen und zu klassifizieren. Der Hersteller sagt, mit Ollama oder einem OpenAI-kompatiblen Server lasse sich alles lokal halten.",
    "metaDescription": "ThunderAI ist ein kostenloses Thunderbird-Add-on für KI-Antworten, Zusammenfassungen und Tags, mit lokalem Ollama oder Cloud. Einrichtung und Fehlerhilfe.",
    "twitterDescription": "ThunderAI-Rezension: KI-Antworten, Zusammenfassungen und Tags in Thunderbird. Mit lokalem Ollama bleiben die Mails laut Hersteller auf Ihrem Rechner.",
    "audience": "Thunderbird-Nutzerinnen und -Nutzer, die KI-Hilfe bei E-Mails wollen und vor der Installation wissen möchten, welche Anbieter ThunderAI unterstützt, wohin Ihre Nachrichten bei jedem gehen, was der Hersteller zum Datenschutz sagt und was es kostet.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ThunderAI Rezension",
    "targetKeywords": [
      "thunderai rezension",
      "thunderbird ki add-on",
      "thunderbird ollama",
      "thunderbird lokale ki e-mail",
      "thunderai datenschutz",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1 (28. Dezember 2026) ist ein kostenloses GPL-3.0-Add-on, das KI-Antworten, Zusammenfassungen, Übersetzungen und Tags direkt in Thunderbird bringt; mit einer lokalen Ollama-Installation verlassen Ihre E-Mails laut Hersteller nie Ihren Rechner.** Ein eigenes Modell hat es nicht: Sie wählen ChatGPT, OpenAI, Gemini, Claude, Ollama oder einen kompatiblen Server, und bei einem Cloud-Anbieter geht der verarbeitete Mailtext an diesen.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine E-Mails bei ThunderAI auf meinem Computer?",
        "answer": "Laut Hersteller nur, wenn Sie das Add-on mit einem lokalen Server verbinden. Die Ollama-Anleitung des Herstellers sagt, dass Ihre E-Mails bei einer lokalen Installation Ihren Computer nie verlassen; bei ChatGPT, OpenAI, Gemini oder Claude geht der Text an den jeweiligen Anbieter.",
        "bullets": [
          "Der Hersteller sagt, ThunderAI selbst erhebe keine Daten, habe keine Telemetrie und schicke dem Entwickler keine Ihrer Daten.",
          "Der Hersteller sagt, E-Mail-Inhalte gingen nur an den KI-Dienst, den Sie wählen und einrichten.",
          "Der Hersteller sagt, automatische Funktionen wie der Spam-Filter schickten E-Mail-Inhalte ohne gesonderte Aktion je Nachricht an diesen Dienst.",
          "Was ein Cloud-Anbieter oder Ihr eigener Server mit dem Text macht, müssen Sie selbst prüfen; das ist keine Rechtsberatung."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "ThunderAI beziehen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was ThunderAI macht",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "ThunderAI mit Ollama einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Anbieter: Cloud oder lokal",
        "anchor": "data-access"
      },
      {
        "label": "Wohin Ihre Daten gehen",
        "anchor": "privacy"
      },
      {
        "label": "Kosten",
        "anchor": "pricing"
      },
      {
        "label": "Für wen sich das Add-on eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI ist ein kostenloses Thunderbird-Add-on, das laut Hersteller ChatGPT, Gemini, Claude, Ollama oder einen OpenAI-kompatiblen Server nutzt, um E-Mails zu beantworten, zusammenzufassen, zu übersetzen, zu taggen und zu klassifizieren."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen den Anbieter; laut Hersteller hält ein lokaler Ollama- oder OpenAI-kompatibler Server alles auf Ihrem Rechner, während die Cloud-Optionen den E-Mail-Text an den jeweiligen Anbieter schicken."
          }
        ],
        "items": [
          "Hybrid: Der Hersteller bietet Cloud-Anbieter und lokale Server an; der gewählte Anbieter bestimmt, wohin Ihre E-Mails gehen.",
          "Pflege: Version 5.3.1 erschien am 28. Dezember 2026, der Hauptzweig wurde zuletzt am 28. Dezember 2026 geändert, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Lizenz: GPL-3.0 laut Repository; der Hersteller veröffentlicht den Quellcode auf GitHub.",
          "Kosten: Das Add-on ist kostenlos; der Hersteller bittet um freiwillige Spenden, und API-Anbieter berechnen ihre Nutzung selbst.",
          "Datenschutz: Laut Hersteller hat ThunderAI keine Telemetrie, und der Entwickler erhält keine Ihrer Daten; automatische Funktionen schicken E-Mails an den von Ihnen gewählten Dienst."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat ThunderAI weder installiert noch getestet oder geprüft. Aussagen zu Datenschutz, lokaler Verarbeitung und Datenverarbeitung stammen vom Hersteller. E-Mails enthalten personenbezogene Daten von Ihnen und von anderen Personen; bei einem Cloud-Anbieter verlässt dieser Text Ihren Computer, und was der Anbieter damit tut, müssen Sie selbst prüfen (keine Rechtsberatung). Prüfen Sie die Regeln, die für Ihre Korrespondenz gelten, zum Beispiel bei dienstlicher oder Kundenpost."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ThunderAI beziehen",
        "content": [
          "**ThunderAI wird über die Thunderbird-Add-ons-Seite oder als .xpi-Datei von GitHub installiert und braucht Thunderbird 140.0 oder neuer.** Der Quellcode ist auf GitHub unter GPL-3.0 öffentlich."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Offizielle Website",
            "Link": "[micz.it/thunderbird-addon-thunderai](https://micz.it/de/thunderbird-addon-thunderai/)"
          },
          {
            "Eintrag": "Eintrag bei Thunderbird-Add-ons",
            "Link": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "Eintrag": "Quellcode und Releases",
            "Link": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "Eintrag": "Einrichtungsanleitungen",
            "Link": "[micz.it/.../guides](https://micz.it/de/thunderbird-addon-thunderai/guides/)"
          },
          {
            "Eintrag": "Ollama-Anleitung",
            "Link": "[micz.it/.../guides/ollama](https://micz.it/de/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "Eintrag": "Datenschutzseite (Englisch)",
            "Link": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "Eintrag": "Release Notes",
            "Link": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "Geprüfte Version: 5.3.1, am 28. Dezember 2026 auf [GitHub](https://github.com/micz/ThunderAI/releases) veröffentlicht. Der [Eintrag bei Thunderbird-Add-ons](https://addons.thunderbird.net/thunderbird/addon/thunderai/) zeigte am 1. Januar 2027 noch 5.3.0. Die Herstellerseite ist überwiegend englisch; die Einrichtungsanleitungen gibt es auch auf Deutsch, Spanisch, Französisch, Italienisch und Japanisch."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "ThunderAI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "ThunderAI": "5.3.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "ThunderAI": "28. Dezember 2026 (GitHub-Release)"
          },
          {
            "Merkmal": "Aktivität im Repository",
            "ThunderAI": "Hauptzweig am 28. Dezember 2026 geändert"
          },
          {
            "Merkmal": "Lizenz",
            "ThunderAI": "GPL-3.0 (LICENSE-Datei im Repository)"
          },
          {
            "Merkmal": "Läuft in",
            "ThunderAI": "Thunderbird 140.0 oder neuer"
          },
          {
            "Merkmal": "Verarbeitung",
            "ThunderAI": "Hybrid, laut Hersteller (siehe Anbieter)"
          },
          {
            "Merkmal": "KI-Modell",
            "ThunderAI": "Keines; Sie verbinden einen Anbieter"
          },
          {
            "Merkmal": "Telemetrie",
            "ThunderAI": "Keine, laut Datenschutzseite des Herstellers"
          },
          {
            "Merkmal": "Preis",
            "ThunderAI": "Kostenlos; freiwillige Spende (Herstellerseite)"
          },
          {
            "Merkmal": "Hersteller",
            "ThunderAI": "„Mic“ (micz); keine Firma genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "Was ThunderAI macht",
        "content": [
          "**Laut Hersteller ist ThunderAI ein Thunderbird-Add-on, das KI ins Postfach bringt: Es kann E-Mails analysieren, schreiben, korrigieren, übersetzen, zusammenfassen, taggen und klassifizieren und sie in Kalendereinträge oder Aufgaben umwandeln.** Die Aktionen für Kalender und Aufgaben brauchen laut Hersteller zusätzlich das Begleit-Add-on ThunderAI Sparks.",
          "Der Hersteller nennt diese Aktionen: Antworten, Korrekturlesen, Umformulieren, Zusammenfassen, Übersetzen, Tags hinzufügen, Klassifizieren, Kalendereintrag, Aufgabe und ein freier „Prompt this“. Sie können eigene Prompts und Datenplatzhalter schreiben und jedem Prompt einen eigenen Anbieter und ein eigenes Modell zuweisen.",
          "Mit einer API-Anbindung kann ThunderAI laut Hersteller auch selbstständig eingehende Mails bearbeiten: automatisches Taggen, Spam-Filter, automatisches Zusammenfassen und automatisches Übersetzen. Entwürfe, Vorlagen, der Postausgang und gesendete Nachrichten werden laut Datenschutzerklärung des Herstellers übersprungen. Ein Einrichtungsassistent führt durch den ersten Start, und Administratoren können das Add-on über die Thunderbird Enterprise Policies konfigurieren."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**ThunderAI braucht laut Hersteller Thunderbird 140.0 oder neuer und einen Anbieter, mit dem es spricht.** Für die lokale Option betreiben Sie zusätzlich einen eigenen Server."
        ],
        "columns": [
          "Eintrag",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Eintrag": "Thunderbird",
            "Laut Hersteller": "140.0 oder neuer"
          },
          {
            "Eintrag": "Cloud-Option",
            "Laut Hersteller": "API-Schlüssel für OpenAI, Gemini oder Claude"
          },
          {
            "Eintrag": "ChatGPT-Web-Option",
            "Laut Hersteller": "Kein API-Schlüssel; kostenloses Konto genügt"
          },
          {
            "Eintrag": "Lokale Option",
            "Laut Hersteller": "Ollama oder OpenAI-kompatibler Server"
          },
          {
            "Eintrag": "Ollama-Einstellung",
            "Laut Hersteller": "Anfragen des Add-ons zulassen (CORS)"
          },
          {
            "Eintrag": "Datenschutz-Add-on",
            "Laut Hersteller": "Thunderbird 153+, 64 Bit"
          },
          {
            "Eintrag": "Hardware (Ollama)",
            "Laut Hersteller": "Anleitung: ab 16 GB RAM für llama3 oder mistral; GPU hilft"
          }
        ],
        "note": "Für Ollama muss der Server laut Hersteller Anfragen des Add-ons akzeptieren, indem OLLAMA_ORIGINS = moz-extension://* zu seinen Umgebungsvariablen hinzugefügt wird; bei einem Server auf localhost bittet Thunderbird um Zugriff auf alle Websites."
      },
      "setup": {
        "id": "setup",
        "title": "ThunderAI mit Ollama einrichten",
        "content": [
          "**Die Schritte folgen der Ollama-Anleitung des Herstellers.**"
        ],
        "numberedItems": [
          "Add-on aus den [Thunderbird-Add-ons](https://addons.thunderbird.net/thunderbird/addon/thunderai/) oder die .xpi von [GitHub](https://github.com/micz/ThunderAI/releases) installieren.",
          "Ollama installieren, ein Modell laden (etwa `ollama pull llama3`) und mit `ollama list` prüfen.",
          "`OLLAMA_ORIGINS=moz-extension://*` setzen und Ollama neu starten, oder den Berechtigungsknopf in ThunderAI nutzen.",
          "Den Einrichtungsassistenten öffnen und Ollama API (Local LLM) wählen.",
          "Standardadresse `http://localhost:11434` lassen, Modell wählen und auf Test now klicken.",
          "Eine E-Mail öffnen, den ThunderAI-Knopf in der Symbolleiste anklicken und einen Prompt ausführen."
        ],
        "note": "Quelle: [Ollama-Anleitung](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Schneller antworten.** Entwurf erzeugen, dann korrigieren oder umschreiben.",
          "**Lange Verläufe.** Eine Nachricht zusammenfassen oder übersetzen.",
          "**Posteingang sortieren.** Tags vergeben oder klassifizieren lassen; automatische Funktionen brauchen eine API-Verbindung.",
          "**Schnellzugriff.** Mit Strg+Alt+A Prompts suchen und starten, auch eigene."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**CORS-Fehler.** OLLAMA_ORIGINS ist nicht gesetzt oder Ollama wurde danach nicht neu gestartet.",
          "**Leere Modellliste.** Mindestens ein Modell laden und prüfen, ob Ollama läuft.",
          "**Server im Netz nur mit http://.** Seit 5.3.1 wird daraus https://; reines http geht nur für einen Server auf diesem Rechner.",
          "**Zeitüberschreitung bei langsamem Modell.** „Special command timeout (ms)“ in den Einstellungen erhöhen.",
          "**Alte Perplexity-Einstellung.** Den Verbindungstyp auf Open Responses API umstellen; das geschieht nicht automatisch."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "Anbieter: Cloud oder lokal",
        "content": [
          "**Laut README des Herstellers können Sie ThunderAI mit einem Cloud-Anbieter (ChatGPT, OpenAI, Google Gemini, Claude) verbinden oder mit Ollama bzw. einem OpenAI-kompatiblen Server alles lokal halten.** Welchen Sie nutzen, bestimmt, wohin Ihr E-Mail-Text geschickt wird."
        ],
        "columns": [
          "Anbieter",
          "Wohin der Text geht, laut Hersteller"
        ],
        "rows": [
          {
            "Anbieter": "ChatGPT Web",
            "Wohin der Text geht, laut Hersteller": "An OpenAI über ein ChatGPT-Fenster; kostenloses Konto genügt"
          },
          {
            "Anbieter": "OpenAI-API",
            "Wohin der Text geht, laut Hersteller": "An OpenAI, mit Ihrem API-Schlüssel"
          },
          {
            "Anbieter": "Google-Gemini-API",
            "Wohin der Text geht, laut Hersteller": "An Google, mit Ihrem API-Schlüssel"
          },
          {
            "Anbieter": "Claude-API",
            "Wohin der Text geht, laut Hersteller": "An Anthropic, mit Ihrem API-Schlüssel"
          },
          {
            "Anbieter": "Ollama",
            "Wohin der Text geht, laut Hersteller": "An Ihren Ollama-Server, meist Ihr eigener Rechner"
          },
          {
            "Anbieter": "OpenAI-kompatibel",
            "Wohin der Text geht, laut Hersteller": "An den eingerichteten Server; lokal oder entfernt"
          }
        ],
        "items": [
          "**Lokale Option.** Die Ollama-Anleitung des Herstellers sagt, dass Ihre E-Mails bei einer lokalen Installation Ihren Computer nie verlassen, ohne API-Schlüssel und ohne Cloud-Dienste. Die Datenschutzseite ergänzt, dass es von der Einrichtung abhängt, wie ein Ollama-Server die Daten behandelt.",
          "**OpenAI-kompatible Server.** Der Hersteller sagt, jeder solche Server funktioniere, lokal oder entfernt, etwa LM Studio. Er bietet außerdem fertige Einstellungen für DeepSeek, Grok, Mistral, OpenRouter an; das sind Cloud-Dienste, an die nichts gesendet wird, solange Sie keinen auswählen und einen eigenen API-Schlüssel eintragen. Version 5.3.1 ergänzt eine Verbindung über die Open Responses API mit Vorlagen für Perplexity, OpenRouter, Ollama und LM Studio.",
          "**Wahl je Funktion.** Der Hersteller sagt, jeder Prompt und jede Funktion, zum Beispiel Zusammenfassen oder der Spam-Filter, könne einen anderen Anbieter und ein anderes Modell als die globale Einstellung nutzen."
        ],
        "note": "Ob eine Einrichtung vollständig lokal ist, hängt vom Server ab, auf den Sie sie richten; eine entfernte OpenAI-kompatible Adresse ist nicht lokal."
      },
      "privacy": {
        "id": "privacy",
        "title": "Wohin Ihre Daten gehen",
        "content": [
          "**Laut Datenschutzerklärung des Herstellers erhebt ThunderAI selbst keine Daten, hat keine Telemetrie, Analytik oder Tracking, und der Entwickler erhält keine Ihrer Daten; E-Mail-Inhalte gehen nur an den KI-Dienst, den Sie wählen.**"
        ],
        "items": [
          "Was gesendet wird: der Prompt samt den Daten, die er nutzt, etwa Text und Betreff der E-Mail oder markierter Text, und Metadaten wie Absender, Empfänger und Datum, wenn der Prompt sie verwendet, laut Hersteller.",
          "Automatische Funktionen (automatisches Taggen, Spam-Filter, automatisches Zusammenfassen und Übersetzen) schicken E-Mail-Inhalte ohne gesonderte Aktion je Nachricht an den eingerichteten Dienst, sobald Sie sie einschalten, laut Hersteller.",
          "Einstellungen, eigene Prompts, API-Schlüssel und gespeicherte Ergebnisse (Zusammenfassungen, Übersetzungen, das Spam-Protokoll) bleiben laut Hersteller in Ihrem Thunderbird-Profil.",
          "Der Hersteller sagt, API-Schlüssel würden unverschlüsselt im Klartext im eigenen Speicher des Add-ons abgelegt; wer die Dateien Ihres Thunderbird-Profils lesen kann, kann sie also lesen.",
          "Die ChatGPT-Web-Option fügt ein Skript in chatgpt.com ein, durch das diese Website laut Hersteller erkennen kann, dass das Add-on installiert ist.",
          "Das optionale Begleit-Add-on ThunderAI Privacy ersetzt persönliche Daten auf Ihrem Computer, bevor eine Anfrage gesendet wird, und stellt sie in der Antwort wieder her; laut Hersteller funktioniert es nur mit API-Verbindungen und braucht Thunderbird 153 oder neuer, 64 Bit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ihre Verantwortung: ThunderAI sendet, was Sie verarbeiten lassen. E-Mails enthalten personenbezogene Daten von Ihnen und von anderen. Bei einem Cloud-Anbieter verlässt dieser Text Ihren Computer und wird nach dessen Bedingungen verarbeitet; bei einem eigenen Server hängt die Speicherung von Ihrer Einrichtung ab. Prüfen Sie die für Ihre Korrespondenz geltenden Regeln, besonders bei dienstlicher, Kunden- oder gesundheitsbezogener Post, und lassen Sie automatische Funktionen für Mails aus, die nicht verarbeitet werden sollen. Das ist keine Rechtsberatung."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Kosten",
        "content": [
          "**Das Add-on selbst ist kostenlos: Der Eintrag bei Thunderbird-Add-ons verlangt keine Zahlung, das Repository steht unter GPL-3.0, und der Hersteller bittet nur um eine freiwillige Spende.** Die Nutzung der Anbieter berechnet der jeweils verbundene Anbieter gesondert."
        ],
        "columns": [
          "Eintrag",
          "Kosten laut Herstellerseiten"
        ],
        "rows": [
          {
            "Eintrag": "ThunderAI-Add-on",
            "Kosten laut Herstellerseiten": "Kostenlos; freiwillige Spende"
          },
          {
            "Eintrag": "ChatGPT-Web-Option",
            "Kosten laut Herstellerseiten": "Funktioniert mit kostenlosem ChatGPT-Konto"
          },
          {
            "Eintrag": "OpenAI-, Gemini-, Claude-APIs",
            "Kosten laut Herstellerseiten": "Vom Anbieter berechnet; API-Schlüssel nötig"
          },
          {
            "Eintrag": "Ollama (lokal)",
            "Kosten laut Herstellerseiten": "Kein API-Schlüssel; eigene Hardware"
          }
        ],
        "note": "Die Ollama-Anleitung des Herstellers sagt, eine lokale Einrichtung verursache keine Kosten über Ihre Hardware hinaus. Die Herstellerseiten nennen keinen Preis für das Add-on selbst, und der Eintrag bei Thunderbird-Add-ons ist nicht als zahlungspflichtig markiert."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich das Add-on eignet",
        "items": [
          "**Thunderbird-Nutzerinnen und -Nutzer**, die Antworten, Zusammenfassungen, Übersetzungen oder Tags im Mailprogramm statt in einem separaten Chatfenster wollen.",
          "**Menschen, die ihren Anbieter selbst wählen möchten**, auch einen lokalen Ollama- oder OpenAI-kompatiblen Server, laut Hersteller.",
          "**Administratoren**, die das Add-on wie vom Hersteller beschrieben über die Thunderbird Enterprise Policies vorkonfigurieren wollen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI im Vergleich zu Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "ThunderAI",
            "Plattformen": "Thunderbird 140+",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Add-on mit Cloud- oder lokalen Anbietern in Thunderbird"
          },
          {
            "App": "[Inbox Zero](/de/power-local-llm/inbox-zero-review)",
            "Plattformen": "Web, Apps, selbst gehostet",
            "Preis / Lizenz": "Freemium / AGPL-3.0 mit Zusatzbedingungen",
            "Hauptunterschied": "Assistent für Gmail- und Outlook-Konten"
          },
          {
            "App": "[Inboxly](/de/power-local-llm/inboxly-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Einmalkauf / geschlossen",
            "Hauptunterschied": "Mail-App für den Mac; Modelle auf dem Mac, laut Hersteller"
          },
          {
            "App": "[Agentic Inbox](/de/power-local-llm/agentic-inbox-review)",
            "Plattformen": "Web (selbst gehostet)",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Selbst gehosteter E-Mail-Assistent im eigenen Cloudflare-Konto"
          }
        ],
        "note": "ThunderAI erweitert ein vorhandenes Thunderbird-Postfach, die anderen sind eigenständige Produkte; es sind also Nachbarn, keine direkten Ersatzlösungen. Aktuellen Preis, Lizenz und Plattformen prüfen Sie jeweils auf der Seite der App."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist ThunderAI lokale KI?",
            "a": "Laut Hersteller kann es das sein. ThunderAI hat kein eigenes Modell; der Hersteller sagt, mit Ollama oder einem OpenAI-kompatiblen Server lasse sich alles lokal halten, oder Sie verbinden einen Cloud-Anbieter. Deshalb ordnet PromptQuorum es als hybrid ein."
          },
          {
            "q": "Verlassen meine E-Mails meinen Computer?",
            "a": "Laut Hersteller bei ChatGPT, OpenAI, Gemini und Claude ja; bei einer lokalen Ollama-Installation verlassen Ihre E-Mails Ihren Computer nie. Ein entfernter OpenAI-kompatibler Server ist nicht lokal."
          },
          {
            "q": "Ist ThunderAI kostenlos?",
            "a": "Laut den Seiten des Herstellers und dem Eintrag bei Thunderbird-Add-ons ja: Das Add-on ist kostenlos und steht unter GPL-3.0, mit freiwilligen Spenden. Cloud-API-Anbieter berechnen ihre Nutzung selbst."
          },
          {
            "q": "Ist die ChatGPT-API für ThunderAI kostenlos?",
            "a": "Nein: OpenAI rechnet die API-Nutzung über Ihren API-Schlüssel ab. Das Add-on selbst ist kostenlos. Ohne API-Schlüssel geht laut Hersteller die ChatGPT-Web-Option mit einem kostenlosen ChatGPT-Konto oder ein lokaler Ollama-Server."
          },
          {
            "q": "Erhebt ThunderAI Daten über mich?",
            "a": "Laut Datenschutzerklärung des Herstellers nicht: keine Telemetrie, Analytik oder Tracking, und der Entwickler erhält keine Ihrer Daten. E-Mail-Inhalte gehen an den KI-Dienst, den Sie wählen."
          },
          {
            "q": "Kann es Mails automatisch verarbeiten?",
            "a": "Ja, laut Hersteller: automatisches Taggen, Spam-Filter, automatisches Zusammenfassen und Übersetzen, mit einer API-Anbindung und nachdem Sie sie eingeschaltet haben. Diese Funktionen schicken E-Mail-Inhalte ohne gesonderte Aktion je Nachricht an den gewählten Dienst; lassen Sie sie also für Mails aus, die nicht verarbeitet werden sollen."
          },
          {
            "q": "Wie nutze ich es mit Ollama?",
            "a": "Laut Anleitung des Herstellers wählen Sie in den Einstellungen die Ollama-Anbindung, geben die Serveradresse ein, wählen ein Modell, testen die Verbindung und erlauben auf dem Ollama-Server Anfragen des Add-ons. Siehe die [Ollama-Anleitung des Herstellers](https://micz.it/de/thunderbird-addon-thunderai/guides/ollama/)."
          },
          {
            "q": "Wo werden meine API-Schlüssel gespeichert?",
            "a": "Laut Hersteller in Ihrem Thunderbird-Profil, unverschlüsselt im Klartext im eigenen Speicher des Add-ons. Schützen Sie das Profil und widerrufen Sie einen Schlüssel, wenn Sie vermuten, dass er offengelegt wurde."
          },
          {
            "q": "Funktioniert es in anderen E-Mail-Programmen?",
            "a": "Nein. Es ist ein Thunderbird-Add-on und braucht laut Hersteller Thunderbird 140.0 oder neuer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "ThunderAI eignet sich für Thunderbird-Nutzer, die KI-Hilfe bei E-Mails direkt im Mailprogramm wollen und bereit sind, einen Anbieter zu wählen: einen lokalen Ollama- oder OpenAI-kompatiblen Server, wenn Mails laut Hersteller auf dem eigenen Rechner bleiben sollen, oder einen Cloud-Anbieter, wenn das akzeptabel ist.",
          "Die Vorbehalte: Das Add-on hat kein eigenes Modell, Cloud-Optionen schicken E-Mail-Inhalte an den Anbieter, automatische Funktionen verarbeiten eingehende Mails, sobald sie aktiviert sind, API-Schlüssel liegen laut Hersteller unverschlüsselt im Profil."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[ThunderAI-Startseite](https://micz.it/de/thunderbird-addon-thunderai/) — Funktionen, Anleitungen und Links.",
          "[GitHub-Repository](https://github.com/micz/ThunderAI) — README, LICENSE (GPL-3.0) und Manifest.",
          "[Releases](https://github.com/micz/ThunderAI/releases) und [Release Notes](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — Version 5.3.1 vom 28. Dezember 2026.",
          "[Datenschutzerklärung](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md) und [Datenschutzseite](https://micz.it/thunderbird-addon-thunderai/privacy/) — Datenfluss je Anbindung.",
          "[Berechtigungsseite](https://micz.it/thunderbird-addon-thunderai/permissions/) — wofür jede Thunderbird-Berechtigung dient.",
          "[Ollama-Anleitung](https://micz.it/de/thunderbird-addon-thunderai/guides/ollama/) — die lokale Option und ihre CORS-Einstellung.",
          "[Eintrag bei Thunderbird-Add-ons](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — der kostenlose Eintrag und seine Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[E-Mails mit lokaler KI: Thunderbird und Ollama](/de/power-local-llm/local-llm-email-and-calendar-automation) — E-Mail-Setups mit einem lokalen Modell.",
          "[Inbox-Zero-Rezension](/de/power-local-llm/inbox-zero-review) — ein KI-Assistent für Gmail und Outlook.",
          "[Inboxly-Rezension](/de/power-local-llm/inboxly-review) — eine Mail-App für den Mac mit Modellen auf dem Mac, laut Hersteller.",
          "[Agentic-Inbox-Rezension](/de/power-local-llm/agentic-inbox-review) — ein selbst gehosteter E-Mail-Assistent.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-es.webp",
    "title": "Reseña de ThunderAI: IA gratis para Thunderbird con Ollama",
    "seoTitle": "Reseña de ThunderAI: IA gratis para Thunderbird con Ollama",
    "intro": "ThunderAI es un complemento gratuito de Thunderbird que, según su desarrollador, envía tu correo a ChatGPT, Gemini, Claude, Ollama o un servidor compatible con OpenAI para responder, resumir, traducir, etiquetar y clasificar mensajes. El desarrollador dice que con Ollama o un servidor compatible con OpenAI puedes mantenerlo todo en local.",
    "metaDescription": "ThunderAI es un complemento gratuito de Thunderbird para responder, resumir y etiquetar con IA, con Ollama local o en la nube. Instalación y soluciones.",
    "twitterDescription": "Reseña de ThunderAI: respuestas, resúmenes y etiquetas con IA en Thunderbird. Con Ollama local, según el desarrollador, el correo no sale de tu equipo.",
    "audience": "Usuarios de Thunderbird que quieren ayuda de IA con el correo y quieren saber, antes de instalar, qué proveedores admite ThunderAI, adónde van tus mensajes con cada uno, qué dice el desarrollador sobre la privacidad y cuánto cuesta.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña ThunderAI",
    "targetKeywords": [
      "reseña thunderai",
      "complemento ia thunderbird",
      "thunderbird ollama",
      "thunderbird ia local correo",
      "thunderai privacidad",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1 (28 de diciembre de 2026) es un complemento gratuito GPL-3.0 que lleva a Thunderbird respuestas, resúmenes, traducciones y etiquetas con IA, y con una instalación local de Ollama tus correos nunca salen de tu equipo, según el desarrollador.** No tiene modelo propio: eliges ChatGPT, OpenAI, Gemini, Claude, Ollama o un servidor compatible, y con un proveedor en la nube el texto que proceses va a ese proveedor.",
    "quickAnswerTop": {
      "es": {
        "question": "¿ThunderAI mantiene mi correo en mi ordenador?",
        "answer": "Según el desarrollador, solo si lo conectas a un servidor local. La guía de Ollama del desarrollador dice que, con una instalación local, tus correos nunca salen de tu ordenador; con ChatGPT, OpenAI, Gemini o Claude, el texto va a ese proveedor.",
        "bullets": [
          "El desarrollador dice que ThunderAI no recopila datos por sí mismo, no tiene telemetría y no envía al desarrollador ninguno de tus datos.",
          "El desarrollador dice que envía el contenido del correo solo al servicio de IA que eliges y configuras.",
          "El desarrollador dice que las funciones automáticas, como el filtro de spam, envían contenido del correo a ese servicio sin una acción aparte por mensaje.",
          "Qué hace con el texto un proveedor en la nube o tu propio servidor es algo que debes comprobar tú; esto no es asesoramiento legal."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo conseguir ThunderAI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace ThunderAI",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Cómo configurar ThunderAI con Ollama",
        "anchor": "setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Proveedores: nube o local",
        "anchor": "data-access"
      },
      {
        "label": "Adónde van tus datos",
        "anchor": "privacy"
      },
      {
        "label": "Coste",
        "anchor": "pricing"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI es un complemento gratuito de Thunderbird que, según su desarrollador, usa ChatGPT, Gemini, Claude, Ollama o un servidor compatible con OpenAI para responder, resumir, traducir, etiquetar y clasificar correos."
          },
          {
            "type": "plain-terms",
            "text": "Tú eliges el proveedor; según el desarrollador, un servidor local de Ollama o compatible con OpenAI lo mantiene todo en tu equipo, mientras que las opciones en la nube envían el texto del correo a ese proveedor."
          }
        ],
        "items": [
          "Híbrido: el desarrollador ofrece proveedores en la nube y servidores locales; el que elijas decide adónde va tu correo.",
          "Mantenimiento: la versión 5.3.1 se publicó el 28 de diciembre de 2026 y la rama principal cambió por última vez el 28 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: GPL-3.0 según el repositorio; el desarrollador publica el código fuente en GitHub.",
          "Coste: el complemento es gratuito; el desarrollador pide donaciones opcionales y los proveedores de API facturan su propio uso.",
          "Privacidad: según el desarrollador, ThunderAI no tiene telemetría y el desarrollador no recibe ninguno de tus datos; las funciones automáticas envían el correo al servicio que elijas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni auditado ThunderAI. Las afirmaciones sobre privacidad, procesamiento local y tratamiento de datos son del propio desarrollador. El correo contiene datos personales tuyos y de otras personas; con un proveedor en la nube, ese texto sale de tu ordenador y qué hace el proveedor con él lo debes comprobar tú (no es asesoramiento legal). Revisa las normas que se aplican a tu correspondencia, por ejemplo la de trabajo o con clientes."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguir ThunderAI",
        "content": [
          "**ThunderAI se instala desde el sitio de complementos de Thunderbird o como archivo .xpi desde GitHub, y necesita Thunderbird 140.0 o posterior.** El código fuente es público en GitHub con licencia GPL-3.0."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web oficial",
            "Enlace": "[micz.it/thunderbird-addon-thunderai](https://micz.it/es/thunderbird-addon-thunderai/)"
          },
          {
            "Elemento": "Ficha en Complementos de Thunderbird",
            "Enlace": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "Elemento": "Código y versiones",
            "Enlace": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "Elemento": "Guías de configuración",
            "Enlace": "[micz.it/.../guides](https://micz.it/es/thunderbird-addon-thunderai/guides/)"
          },
          {
            "Elemento": "Guía de Ollama",
            "Enlace": "[micz.it/.../guides/ollama](https://micz.it/es/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "Elemento": "Página de privacidad (inglés)",
            "Enlace": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "Versión revisada: 5.3.1, publicada el 28 de diciembre de 2026 en [GitHub](https://github.com/micz/ThunderAI/releases). La [ficha de Complementos de Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) aún mostraba la 5.3.0 el 1 de enero de 2027. La web del desarrollador está sobre todo en inglés; las guías de configuración existen también en alemán, español, francés, italiano y japonés."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "ThunderAI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "ThunderAI": "5.3.1"
          },
          {
            "Atributo": "Publicada",
            "ThunderAI": "28 de diciembre de 2026 (GitHub)"
          },
          {
            "Atributo": "Actividad del repositorio",
            "ThunderAI": "Rama principal cambiada el 19 dic. 2026"
          },
          {
            "Atributo": "Licencia",
            "ThunderAI": "GPL-3.0 (archivo LICENSE del repositorio)"
          },
          {
            "Atributo": "Se ejecuta en",
            "ThunderAI": "Thunderbird 140.0 o posterior"
          },
          {
            "Atributo": "Procesamiento",
            "ThunderAI": "Híbrido, según el desarrollador (ver Proveedores)"
          },
          {
            "Atributo": "Modelo de IA",
            "ThunderAI": "Ninguno propio; conectas un proveedor"
          },
          {
            "Atributo": "Telemetría",
            "ThunderAI": "Ninguna, según su página de privacidad"
          },
          {
            "Atributo": "Precio",
            "ThunderAI": "Gratis; donación opcional (página del desarrollador)"
          },
          {
            "Atributo": "Desarrollador",
            "ThunderAI": "«Mic» (micz); sin empresa indicada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "Qué hace ThunderAI",
        "content": [
          "**Según su desarrollador, ThunderAI es un complemento de Thunderbird que lleva la IA al buzón: puede analizar, redactar, corregir, traducir, resumir, etiquetar y clasificar correos, y convertirlos en eventos de calendario o tareas.** Las acciones de calendario y tareas necesitan además el complemento adicional ThunderAI Sparks, según el desarrollador.",
          "El desarrollador enumera estas acciones: responder, revisar, reescribir, resumir, traducir, añadir etiquetas, clasificar, evento de calendario, tarea y un «Prompt this» libre. Puedes escribir tus propios prompts y marcadores de datos, y dar a cualquier prompt su propio proveedor y modelo.",
          "Con una integración por API, según el desarrollador, ThunderAI también puede trabajar por sí solo con el correo entrante: etiquetado automático, filtro de spam, resumen automático y traducción automática. Según la política de privacidad del desarrollador, se omiten los borradores, las plantillas, la bandeja de salida y los mensajes enviados. Un asistente de configuración guía el primer arranque, y los administradores pueden configurarlo con las políticas empresariales de Thunderbird."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**ThunderAI necesita Thunderbird 140.0 o posterior y un proveedor con el que comunicarse, según el desarrollador.** Para la opción local, además, ejecutas tu propio servidor."
        ],
        "columns": [
          "Elemento",
          "Según el desarrollador"
        ],
        "rows": [
          {
            "Elemento": "Thunderbird",
            "Según el desarrollador": "140.0 o posterior"
          },
          {
            "Elemento": "Opción en la nube",
            "Según el desarrollador": "Clave de API de OpenAI, Gemini o Claude"
          },
          {
            "Elemento": "Opción ChatGPT web",
            "Según el desarrollador": "Sin clave de API; vale una cuenta gratuita"
          },
          {
            "Elemento": "Opción local",
            "Según el desarrollador": "Ollama o servidor compatible con OpenAI"
          },
          {
            "Elemento": "Ajuste de Ollama",
            "Según el desarrollador": "Permitir peticiones del complemento (CORS)"
          },
          {
            "Elemento": "Complemento de privacidad",
            "Según el desarrollador": "Thunderbird 153+, 64 bits"
          },
          {
            "Elemento": "Hardware (Ollama)",
            "Según el desarrollador": "Guía: 16 GB de RAM o más para llama3 o mistral; ayuda una GPU"
          }
        ],
        "note": "Para Ollama, según el desarrollador, el servidor debe aceptar peticiones del complemento añadiendo OLLAMA_ORIGINS = moz-extension://* a sus variables de entorno, y con un servidor en localhost Thunderbird pide acceso a todos los sitios web."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar ThunderAI con Ollama",
        "content": [
          "**Los pasos siguen la guía de Ollama del desarrollador.**"
        ],
        "numberedItems": [
          "Instala el complemento desde [Complementos de Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) o el .xpi de [GitHub](https://github.com/micz/ThunderAI/releases).",
          "Instala Ollama, descarga un modelo (por ejemplo `ollama pull llama3`) y compruébalo con `ollama list`.",
          "Define `OLLAMA_ORIGINS=moz-extension://*` y reinicia Ollama, o usa el botón de permiso de ThunderAI.",
          "Abre el asistente de configuración y elige Ollama API (Local LLM).",
          "Deja la dirección `http://localhost:11434`, elige un modelo y pulsa Test now.",
          "Abre un correo, pulsa el botón de ThunderAI y ejecuta un prompt."
        ],
        "note": "Fuente: [guía de Ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Responder antes.** Redacta una respuesta y corrígela o reescríbela.",
          "**Hilos largos.** Resume o traduce un mensaje.",
          "**Ordenar la bandeja.** Añade etiquetas o clasifica; las funciones automáticas requieren conexión por API.",
          "**Acceso rápido.** Con Ctrl+Alt+A buscas y lanzas prompts, también los tuyos."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Error CORS.** OLLAMA_ORIGINS no está definido o no reiniciaste Ollama.",
          "**Lista de modelos vacía.** Descarga al menos un modelo y comprueba que Ollama está en marcha.",
          "**Servidor en otro equipo solo con http://.** Desde 5.3.1 se cambia a https://; http simple solo vale para un servidor en este equipo.",
          "**Tiempos de espera con modelos lentos.** Sube \"Special command timeout (ms)\" en los ajustes.",
          "**Ajuste antiguo de Perplexity.** Cambia el tipo de conexión a Open Responses API; no se cambia solo."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "Proveedores: nube o local",
        "content": [
          "**El README del desarrollador dice que puedes conectar ThunderAI a un proveedor en la nube (ChatGPT, OpenAI, Google Gemini, Claude) o mantenerlo todo en local con Ollama o un servidor compatible con OpenAI.** Cuál uses decide adónde se envía el texto de tu correo."
        ],
        "columns": [
          "Proveedor",
          "Adónde va el texto, según el desarrollador"
        ],
        "rows": [
          {
            "Proveedor": "ChatGPT web",
            "Adónde va el texto, según el desarrollador": "A OpenAI, en una ventana de ChatGPT; vale cuenta gratuita"
          },
          {
            "Proveedor": "API de OpenAI",
            "Adónde va el texto, según el desarrollador": "A OpenAI, con tu clave de API"
          },
          {
            "Proveedor": "API de Google Gemini",
            "Adónde va el texto, según el desarrollador": "A Google, con tu clave de API"
          },
          {
            "Proveedor": "API de Claude",
            "Adónde va el texto, según el desarrollador": "A Anthropic, con tu clave de API"
          },
          {
            "Proveedor": "Ollama",
            "Adónde va el texto, según el desarrollador": "A tu servidor Ollama, normalmente tu equipo"
          },
          {
            "Proveedor": "Compatible con OpenAI",
            "Adónde va el texto, según el desarrollador": "Al servidor que configures; local o remoto"
          }
        ],
        "items": [
          "**Opción local.** La guía de Ollama del desarrollador dice que, con una instalación local, tus correos nunca salen de tu ordenador, sin clave de API ni servicios en la nube. Su página de privacidad añade que cómo trata los datos un servidor Ollama depende de cómo esté configurado.",
          "**Servidores compatibles con OpenAI.** El desarrollador dice que sirve cualquiera, local o remoto, como LM Studio. También ofrece ajustes ya preparados para DeepSeek, Grok, Mistral, OpenRouter; son servicios en la nube y no se les envía nada salvo que elijas uno e introduzcas tu propia clave de API. La versión 5.3.1 añade una conexión Open Responses API con ajustes para Perplexity, OpenRouter, Ollama y LM Studio.",
          "**Elección por función.** El desarrollador dice que cualquier prompt o función, por ejemplo Resumir o el filtro de spam, puede usar un proveedor y un modelo distintos del ajuste global."
        ],
        "note": "Que una configuración sea totalmente local depende del servidor al que la apuntes; una dirección remota compatible con OpenAI no es local."
      },
      "privacy": {
        "id": "privacy",
        "title": "Adónde van tus datos",
        "content": [
          "**Según la política de privacidad del desarrollador, ThunderAI no recopila datos por sí mismo, no tiene telemetría, analítica ni seguimiento, y el desarrollador no recibe ninguno de tus datos; envía el contenido del correo solo al servicio de IA que eliges.**"
        ],
        "items": [
          "Qué se envía: el prompt más los datos que usa, como el cuerpo y el asunto del correo o el texto seleccionado, y metadatos como remitente, destinatarios y fecha cuando el prompt los usa, según el desarrollador.",
          "Las funciones automáticas (etiquetado automático, filtro de spam, resumen automático y traducción automática) envían contenido del correo al servicio configurado sin una acción aparte por mensaje, una vez que las activas, según el desarrollador.",
          "Los ajustes, los prompts propios, las claves de API y los resultados guardados (resúmenes, traducciones, el registro de spam) se quedan en tu perfil de Thunderbird, dice el desarrollador.",
          "El desarrollador dice que las claves de API se guardan en texto plano, sin cifrar, en el almacenamiento propio del complemento, así que quien pueda leer los archivos de tu perfil de Thunderbird puede leerlas.",
          "La opción ChatGPT web inyecta un script en chatgpt.com, lo que, según el desarrollador, puede permitir a ese sitio detectar el complemento.",
          "El complemento adicional opcional ThunderAI Privacy oculta los datos personales en tu ordenador antes de enviar una petición y los restaura en la respuesta; según el desarrollador, solo funciona con conexiones por API y requiere Thunderbird 153 o posterior, de 64 bits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tu responsabilidad: ThunderAI envía lo que le dejas procesar. El correo contiene datos personales tuyos y de otras personas. Con un proveedor en la nube, ese texto sale de tu ordenador y se trata según los términos de ese proveedor; con tu propio servidor, cómo se almacena depende de tu configuración. Revisa las normas que se aplican a tu correspondencia, sobre todo si es de trabajo, de clientes o relacionada con la salud, y deja desactivadas las funciones automáticas para el correo que no quieras que se procese. Esto no es asesoramiento legal."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Coste",
        "content": [
          "**El complemento en sí es gratuito: la ficha de Complementos de Thunderbird no exige pago, el repositorio es GPL-3.0 y el desarrollador solo pide una donación opcional.** El uso de los proveedores lo factura aparte el proveedor que conectes."
        ],
        "columns": [
          "Elemento",
          "Coste según las páginas del desarrollador"
        ],
        "rows": [
          {
            "Elemento": "Complemento ThunderAI",
            "Coste según las páginas del desarrollador": "Gratis; donación opcional"
          },
          {
            "Elemento": "Opción ChatGPT web",
            "Coste según las páginas del desarrollador": "Vale una cuenta gratuita de ChatGPT"
          },
          {
            "Elemento": "APIs de OpenAI, Gemini, Claude",
            "Coste según las páginas del desarrollador": "Las factura el proveedor; clave de API"
          },
          {
            "Elemento": "Ollama (local)",
            "Coste según las páginas del desarrollador": "Sin clave de API; tu propio hardware"
          }
        ],
        "note": "La guía de Ollama del desarrollador dice que una configuración local no tiene más costes que tu hardware. Las páginas del desarrollador no indican precio para el complemento en sí, y la ficha de Complementos de Thunderbird no figura como de pago."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Thunderbird** que quieren respuestas, resúmenes, traducciones o etiquetas dentro del cliente de correo y no en una ventana de chat aparte.",
          "**Personas que quieren elegir su proveedor**, incluido un servidor local de Ollama o compatible con OpenAI, según el desarrollador.",
          "**Administradores** que quieren preconfigurar el complemento con las políticas empresariales de Thunderbird, como describe el desarrollador."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI frente a alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "ThunderAI",
            "Plataformas": "Thunderbird 140+",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Complemento con proveedores en la nube o locales dentro de Thunderbird"
          },
          {
            "App": "[Inbox Zero](/es/power-local-llm/inbox-zero-review)",
            "Plataformas": "Web, apps, autoalojado",
            "Precio / licencia": "Freemium / AGPL-3.0 con términos adicionales",
            "Diferencia clave": "Asistente para cuentas de Gmail y Outlook"
          },
          {
            "App": "[Inboxly](/es/power-local-llm/inboxly-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Pago único / cerrada",
            "Diferencia clave": "App de correo para Mac; modelos en el Mac, según el desarrollador"
          },
          {
            "App": "[Agentic Inbox](/es/power-local-llm/agentic-inbox-review)",
            "Plataformas": "Web (autoalojado)",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Asistente de correo autoalojado en tu propia cuenta de Cloudflare"
          }
        ],
        "note": "ThunderAI amplía un buzón de Thunderbird que ya tienes, mientras que las demás son productos independientes, así que son vecinas, no sustitutos directos. Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿ThunderAI es IA local?",
            "a": "Puede serlo, según el desarrollador. ThunderAI no tiene modelo propio; el desarrollador dice que puedes mantenerlo todo en local con Ollama o un servidor compatible con OpenAI, o conectar un proveedor en la nube. Por eso PromptQuorum lo clasifica como híbrido."
          },
          {
            "q": "¿Mi correo sale de mi ordenador?",
            "a": "Según el desarrollador, con ChatGPT, OpenAI, Gemini y Claude sí, y con una instalación local de Ollama tus correos nunca salen de tu ordenador. Un servidor remoto compatible con OpenAI no es local."
          },
          {
            "q": "¿ThunderAI es gratis?",
            "a": "Según las páginas del desarrollador y la ficha de Complementos de Thunderbird, sí: el complemento es gratuito y GPL-3.0, con donaciones opcionales. Los proveedores de API en la nube facturan su propio uso."
          },
          {
            "q": "¿La API de ChatGPT es gratis con ThunderAI?",
            "a": "No: OpenAI cobra el uso de la API a tu clave. El complemento es gratuito. Sin clave de API, según el desarrollador, puedes usar la opción ChatGPT web con una cuenta gratuita o un servidor Ollama local."
          },
          {
            "q": "¿ThunderAI recopila datos sobre mí?",
            "a": "La política de privacidad del desarrollador dice que no: sin telemetría, analítica ni seguimiento, y el desarrollador no recibe ninguno de tus datos. Envía el contenido del correo al servicio de IA que elijas."
          },
          {
            "q": "¿Puede procesar el correo automáticamente?",
            "a": "Sí, según el desarrollador: etiquetado automático, filtro de spam, resumen automático y traducción automática, con una integración por API y después de activarlos. Envían contenido del correo al servicio elegido sin una acción aparte por mensaje, así que déjalos desactivados para el correo que no quieras que se procese."
          },
          {
            "q": "¿Cómo lo uso con Ollama?",
            "a": "La guía del desarrollador dice que elijas la integración de Ollama en los ajustes, introduzcas la dirección del servidor, elijas un modelo, pruebes la conexión y permitas en el servidor Ollama las peticiones del complemento. Consulta la [guía de Ollama del desarrollador](https://micz.it/es/thunderbird-addon-thunderai/guides/ollama/)."
          },
          {
            "q": "¿Dónde se guardan mis claves de API?",
            "a": "En tu perfil de Thunderbird, según el desarrollador, en texto plano y sin cifrar en el almacenamiento propio del complemento. Protege el perfil y revoca una clave si crees que se ha expuesto."
          },
          {
            "q": "¿Funciona en otros programas de correo?",
            "a": "No. Es un complemento de Thunderbird y, según el desarrollador, necesita Thunderbird 140.0 o posterior."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "ThunderAI encaja con los usuarios de Thunderbird que quieren ayuda de IA con el correo desde el propio cliente y están dispuestos a elegir un proveedor: un servidor local de Ollama o compatible con OpenAI si el correo debe quedarse en su equipo, según el desarrollador, o un proveedor en la nube si eso les parece aceptable.",
          "Las reservas: el complemento no tiene modelo propio, las opciones en la nube envían contenido del correo a ese proveedor, las funciones automáticas procesan el correo entrante una vez activadas, las claves de API se guardan sin cifrar en el perfil según el desarrollador."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio de ThunderAI](https://micz.it/es/thunderbird-addon-thunderai/) — funciones, guías y enlaces.",
          "[Repositorio de GitHub](https://github.com/micz/ThunderAI) — README, LICENSE (GPL-3.0) y manifiesto.",
          "[Versiones](https://github.com/micz/ThunderAI/releases) y [notas de versión](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — versión 5.3.1 del 28 de diciembre de 2026.",
          "[Política de privacidad](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md) y [página de privacidad](https://micz.it/thunderbird-addon-thunderai/privacy/) — flujo de datos por integración.",
          "[Página de permisos](https://micz.it/thunderbird-addon-thunderai/permissions/) — para qué sirve cada permiso de Thunderbird.",
          "[Guía de Ollama](https://micz.it/es/thunderbird-addon-thunderai/guides/ollama/) — la opción local y su ajuste de CORS.",
          "[Ficha en Complementos de Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — la ficha gratuita y su versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[IA local para email y calendario: automatización sin API en la nube](/es/power-local-llm/local-llm-email-and-calendar-automation) — configuraciones de correo con un modelo local.",
          "[Reseña de Inbox Zero](/es/power-local-llm/inbox-zero-review) — un asistente de IA para Gmail y Outlook.",
          "[Reseña de Inboxly](/es/power-local-llm/inboxly-review) — una app de correo para Mac con modelos en el Mac, según su desarrollador.",
          "[Reseña de Agentic Inbox](/es/power-local-llm/agentic-inbox-review) — un asistente de correo autoalojado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-fr.webp",
    "title": "Test de ThunderAI : un module Thunderbird pour l’aide de l’IA sur vos e-mails, avec des modèles cloud ou locaux",
    "seoTitle": "Test de ThunderAI : module IA pour Thunderbird, Ollama",
    "intro": "ThunderAI est un module complémentaire gratuit pour Thunderbird qui, selon son développeur, envoie vos e-mails à ChatGPT, Gemini, Claude, Ollama ou un serveur compatible OpenAI pour répondre, résumer, traduire, étiqueter et classer les messages. Le développeur affirme que vous pouvez tout garder en local avec Ollama ou un serveur compatible OpenAI.",
    "metaDescription": "ThunderAI est un module gratuit pour Thunderbird : réponses, résumés et étiquettes par IA, avec Ollama en local ou le cloud. Installation et dépannage.",
    "twitterDescription": "Test de ThunderAI : réponses, résumés et étiquettes par IA dans Thunderbird. Avec Ollama en local, selon le développeur, vos e-mails restent chez vous.",
    "audience": "Utilisateurs de Thunderbird qui veulent l’aide de l’IA pour leurs e-mails et souhaitent savoir, avant d’installer, quels fournisseurs ThunderAI prend en charge, où vont vos messages avec chacun, ce que dit le développeur sur la confidentialité et ce que cela coûte.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test ThunderAI",
    "targetKeywords": [
      "test thunderai",
      "module ia thunderbird",
      "thunderbird ollama",
      "thunderbird ia locale e-mail",
      "thunderai confidentialité",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1 (28 décembre 2026) est un module gratuit sous GPL-3.0 qui apporte dans Thunderbird réponses, résumés, traductions et étiquettes par IA, et avec une installation locale d’Ollama vos e-mails ne quittent jamais votre ordinateur, selon le développeur.** Il n’a pas de modèle propre : vous choisissez ChatGPT, OpenAI, Gemini, Claude, Ollama ou un serveur compatible, et avec un fournisseur cloud le texte traité part chez lui.",
    "quickAnswerTop": {
      "fr": {
        "question": "ThunderAI garde-t-il mes e-mails sur mon ordinateur ?",
        "answer": "Selon le développeur, seulement si vous le connectez à un serveur local. Le guide Ollama du développeur indique qu’avec une installation locale, vos e-mails ne quittent jamais votre ordinateur ; avec ChatGPT, OpenAI, Gemini ou Claude, le texte part chez ce fournisseur.",
        "bullets": [
          "Le développeur affirme que ThunderAI ne collecte aucune donnée pour lui-même, n’a pas de télémétrie et n’envoie aucune de vos données au développeur.",
          "Le développeur affirme n’envoyer le contenu des e-mails qu’au service d’IA que vous choisissez et configurez.",
          "Le développeur indique que les fonctions automatiques, comme le filtre anti-spam, envoient le contenu des e-mails à ce service sans action distincte pour chaque message.",
          "Ce qu’un fournisseur cloud ou votre propre serveur fait du texte, c’est à vous de le vérifier ; ceci n’est pas un avis juridique."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir ThunderAI",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait ThunderAI",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Configurer ThunderAI avec Ollama",
        "anchor": "setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fournisseurs : cloud ou local",
        "anchor": "data-access"
      },
      {
        "label": "Où vont vos données",
        "anchor": "privacy"
      },
      {
        "label": "Coût",
        "anchor": "pricing"
      },
      {
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI est un module Thunderbird gratuit qui, selon son développeur, utilise ChatGPT, Gemini, Claude, Ollama ou un serveur compatible OpenAI pour répondre aux e-mails, les résumer, les traduire, les étiqueter et les classer."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez le fournisseur ; selon le développeur, un serveur local Ollama ou compatible OpenAI garde tout sur votre machine, tandis que les options cloud envoient le texte de l’e-mail à ce fournisseur."
          }
        ],
        "items": [
          "Hybride : le développeur propose des fournisseurs cloud et des serveurs locaux ; celui que vous choisissez détermine où vont vos e-mails.",
          "Maintenance : la version 5.3.1 est sortie le 28 décembre 2026 et la branche principale a changé pour la dernière fois le 28 décembre 2026, donc aucun avertissement de projet inactif ne s’applique.",
          "Licence : GPL-3.0 d’après le dépôt ; le développeur publie le code source sur GitHub.",
          "Coût : le module est gratuit ; le développeur demande des dons facultatifs, et les fournisseurs d’API facturent leur propre usage.",
          "Confidentialité : selon le développeur, ThunderAI n’a pas de télémétrie et le développeur ne reçoit aucune de vos données ; les fonctions automatiques envoient vos e-mails au service que vous avez choisi."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni audité ThunderAI. Les affirmations sur la confidentialité, le traitement local et la gestion des données sont celles du développeur. Les e-mails contiennent des données personnelles vous concernant et concernant d’autres personnes ; avec un fournisseur cloud, ce texte quitte votre ordinateur et ce que le fournisseur en fait, c’est à vous de le vérifier (pas un avis juridique). Vérifiez les règles applicables à votre correspondance, par exemple professionnelle ou avec des clients."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir ThunderAI",
        "content": [
          "**ThunderAI s’installe depuis le site des modules de Thunderbird ou sous forme de fichier .xpi depuis GitHub, et nécessite Thunderbird 140.0 ou plus récent.** Le code source est public sur GitHub sous licence GPL-3.0."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site officiel",
            "Lien": "[micz.it/thunderbird-addon-thunderai](https://micz.it/fr/thunderbird-addon-thunderai/)"
          },
          {
            "Élément": "Fiche sur Modules Thunderbird",
            "Lien": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "Élément": "Code source et versions",
            "Lien": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "Élément": "Guides de configuration",
            "Lien": "[micz.it/.../guides](https://micz.it/fr/thunderbird-addon-thunderai/guides/)"
          },
          {
            "Élément": "Guide Ollama",
            "Lien": "[micz.it/.../guides/ollama](https://micz.it/fr/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "Élément": "Page confidentialité (anglais)",
            "Lien": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "Version examinée : 5.3.1, publiée le 28 décembre 2026 sur [GitHub](https://github.com/micz/ThunderAI/releases). La [fiche Modules Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) affichait encore la 5.3.0 le 1er janvier 2027. Le site du développeur est surtout en anglais ; les guides de configuration existent aussi en allemand, espagnol, français, italien et japonais."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "ThunderAI"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "ThunderAI": "5.3.1"
          },
          {
            "Attribut": "Publiée le",
            "ThunderAI": "28 décembre 2026 (version GitHub)"
          },
          {
            "Attribut": "Activité du dépôt",
            "ThunderAI": "Branche principale modifiée le 19 déc. 2026"
          },
          {
            "Attribut": "Licence",
            "ThunderAI": "GPL-3.0 (fichier LICENSE du dépôt)"
          },
          {
            "Attribut": "Fonctionne dans",
            "ThunderAI": "Thunderbird 140.0 ou plus récent"
          },
          {
            "Attribut": "Traitement",
            "ThunderAI": "Hybride, selon le développeur (voir Fournisseurs)"
          },
          {
            "Attribut": "Modèle d’IA",
            "ThunderAI": "Aucun en propre ; vous reliez un fournisseur"
          },
          {
            "Attribut": "Télémétrie",
            "ThunderAI": "Aucune, selon sa page confidentialité"
          },
          {
            "Attribut": "Prix",
            "ThunderAI": "Gratuit ; don facultatif (page du développeur)"
          },
          {
            "Attribut": "Développeur",
            "ThunderAI": "« Mic » (micz) ; aucune société citée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "Ce que fait ThunderAI",
        "content": [
          "**Selon son développeur, ThunderAI est un module Thunderbird qui apporte l’IA dans la boîte de réception : il peut analyser, rédiger, corriger, traduire, résumer, étiqueter et classer les e-mails, et les transformer en événements de calendrier ou en tâches.** Les actions calendrier et tâche exigent aussi le module compagnon ThunderAI Sparks, selon le développeur.",
          "Le développeur énumère ces actions : répondre, relire, reformuler, résumer, traduire, ajouter des étiquettes, classer, événement de calendrier, tâche et un « Prompt this » libre. Vous pouvez écrire vos propres prompts et marqueurs de données, et donner à chaque prompt son propre fournisseur et son propre modèle.",
          "Avec une intégration par API, le développeur indique que ThunderAI peut aussi traiter seul le courrier entrant : étiquetage automatique, filtre anti-spam, résumé automatique et traduction automatique. Les brouillons, modèles, boîte d’envoi et messages envoyés sont ignorés, d’après la politique de confidentialité du développeur. Un assistant de configuration guide le premier lancement, et les administrateurs peuvent le configurer via les Enterprise Policies de Thunderbird."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**ThunderAI exige Thunderbird 140.0 ou plus récent et un fournisseur avec lequel dialoguer, selon le développeur.** Pour l’option locale, vous faites aussi tourner votre propre serveur."
        ],
        "columns": [
          "Élément",
          "Selon le développeur"
        ],
        "rows": [
          {
            "Élément": "Thunderbird",
            "Selon le développeur": "140.0 ou plus récent"
          },
          {
            "Élément": "Option cloud",
            "Selon le développeur": "Clé d’API OpenAI, Gemini ou Claude"
          },
          {
            "Élément": "Option ChatGPT web",
            "Selon le développeur": "Sans clé d’API ; un compte gratuit suffit"
          },
          {
            "Élément": "Option locale",
            "Selon le développeur": "Ollama ou serveur compatible OpenAI"
          },
          {
            "Élément": "Réglage Ollama",
            "Selon le développeur": "Autoriser les requêtes du module (CORS)"
          },
          {
            "Élément": "Module de confidentialité",
            "Selon le développeur": "Thunderbird 153+, 64 bits"
          },
          {
            "Élément": "Matériel (Ollama)",
            "Selon le développeur": "Guide : 16 Go de RAM ou plus pour llama3 ou mistral ; GPU utile"
          }
        ],
        "note": "Pour Ollama, le développeur indique que le serveur doit accepter les requêtes du module en ajoutant OLLAMA_ORIGINS = moz-extension://* à ses variables d’environnement, et que Thunderbird demande l’accès à tous les sites web quand le serveur est sur localhost."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer ThunderAI avec Ollama",
        "content": [
          "**Les étapes suivent le guide Ollama du développeur.**"
        ],
        "numberedItems": [
          "Installez le module depuis [Modules Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) ou le .xpi depuis [GitHub](https://github.com/micz/ThunderAI/releases).",
          "Installez Ollama, téléchargez un modèle (par exemple `ollama pull llama3`) et vérifiez avec `ollama list`.",
          "Définissez `OLLAMA_ORIGINS=moz-extension://*` et redémarrez Ollama, ou utilisez le bouton d’autorisation de ThunderAI.",
          "Ouvrez l’assistant de configuration et choisissez Ollama API (Local LLM).",
          "Gardez l’adresse `http://localhost:11434`, choisissez un modèle et cliquez sur Test now.",
          "Ouvrez un e-mail, cliquez sur le bouton ThunderAI et lancez un prompt."
        ],
        "note": "Source : [guide Ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Répondre plus vite.** Rédigez une réponse, puis relisez ou reformulez.",
          "**Longs échanges.** Résumez ou traduisez un message.",
          "**Trier la boîte.** Ajoutez des étiquettes ou classez ; les fonctions automatiques exigent une connexion API.",
          "**Accès rapide.** Ctrl+Alt+A pour chercher et lancer des prompts, y compris les vôtres."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Erreur CORS.** OLLAMA_ORIGINS n’est pas défini, ou Ollama n’a pas été redémarré.",
          "**Liste de modèles vide.** Téléchargez au moins un modèle et vérifiez qu’Ollama tourne.",
          "**Serveur distant en http://.** Depuis la 5.3.1 il passe en https:// ; le http simple ne vaut que pour un serveur sur cette machine.",
          "**Délais dépassés avec un modèle lent.** Augmentez « Special command timeout (ms) » dans les réglages.",
          "**Ancien réglage Perplexity.** Passez le type de connexion sur Open Responses API ; ce n’est pas automatique."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "Fournisseurs : cloud ou local",
        "content": [
          "**Le README du développeur indique que vous pouvez relier ThunderAI à un fournisseur cloud (ChatGPT, OpenAI, Google Gemini, Claude) ou tout garder en local avec Ollama ou un serveur compatible OpenAI.** Celui que vous utilisez détermine où part le texte de vos e-mails."
        ],
        "columns": [
          "Fournisseur",
          "Où va le texte, selon le développeur"
        ],
        "rows": [
          {
            "Fournisseur": "ChatGPT web",
            "Où va le texte, selon le développeur": "Chez OpenAI, via une fenêtre ChatGPT ; compte gratuit possible"
          },
          {
            "Fournisseur": "API OpenAI",
            "Où va le texte, selon le développeur": "Chez OpenAI, avec votre clé d’API"
          },
          {
            "Fournisseur": "API Google Gemini",
            "Où va le texte, selon le développeur": "Chez Google, avec votre clé d’API"
          },
          {
            "Fournisseur": "API Claude",
            "Où va le texte, selon le développeur": "Chez Anthropic, avec votre clé d’API"
          },
          {
            "Fournisseur": "Ollama",
            "Où va le texte, selon le développeur": "Vers votre serveur Ollama, souvent votre ordinateur"
          },
          {
            "Fournisseur": "Compatible OpenAI",
            "Où va le texte, selon le développeur": "Vers le serveur configuré ; local ou distant"
          }
        ],
        "items": [
          "**Option locale.** Le guide Ollama du développeur indique qu’avec une installation locale, vos e-mails ne quittent jamais votre ordinateur, sans clé d’API ni service cloud. Sa page confidentialité ajoute que la façon dont un serveur Ollama traite les données dépend de sa configuration.",
          "**Serveurs compatibles OpenAI.** Le développeur dit que tout serveur de ce type convient, local ou distant, comme LM Studio. Il propose aussi des réglages prêts à l’emploi pour DeepSeek, Grok, Mistral, OpenRouter ; ce sont des services cloud, et rien ne leur est envoyé tant que vous n’en choisissez pas un et n’ajoutez pas votre propre clé d’API. La version 5.3.1 ajoute une connexion Open Responses API avec des réglages pour Perplexity, OpenRouter, Ollama et LM Studio.",
          "**Choix par fonction.** Le développeur indique que chaque prompt ou fonction, par exemple Résumer ou le filtre anti-spam, peut utiliser un autre fournisseur et un autre modèle que le réglage global."
        ],
        "note": "Qu’une configuration soit entièrement locale dépend du serveur visé ; une adresse distante compatible OpenAI n’est pas locale."
      },
      "privacy": {
        "id": "privacy",
        "title": "Où vont vos données",
        "content": [
          "**Selon la politique de confidentialité du développeur, ThunderAI ne collecte aucune donnée pour lui-même, n’a ni télémétrie, ni analyse, ni suivi, et le développeur ne reçoit aucune de vos données ; il n’envoie le contenu des e-mails qu’au service d’IA que vous choisissez.**"
        ],
        "items": [
          "Ce qui est envoyé : le prompt et les données qu’il utilise, comme le corps et l’objet de l’e-mail ou le texte sélectionné, et des métadonnées comme l’expéditeur, les destinataires et la date quand le prompt les utilise, selon le développeur.",
          "Les fonctions automatiques (étiquetage automatique, filtre anti-spam, résumé automatique, traduction automatique) envoient le contenu des e-mails au service configuré sans action distincte pour chaque message, une fois que vous les activez, selon le développeur.",
          "Les réglages, prompts personnalisés, clés d’API et résultats enregistrés (résumés, traductions, journal du filtre anti-spam) restent dans votre profil Thunderbird, indique le développeur.",
          "Le développeur indique que les clés d’API sont enregistrées en clair, sans chiffrement, dans le stockage propre au module, si bien que toute personne pouvant lire les fichiers de votre profil Thunderbird peut les lire.",
          "L’option ChatGPT web injecte un script dans chatgpt.com, ce qui, selon le développeur, peut permettre à ce site de détecter le module.",
          "Le module compagnon facultatif ThunderAI Privacy remplace les données personnelles sur votre ordinateur avant l’envoi d’une requête et les rétablit dans la réponse ; selon le développeur, il ne fonctionne qu’avec les connexions par API et exige Thunderbird 153 ou plus récent, en 64 bits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Votre responsabilité : ThunderAI envoie ce que vous lui faites traiter. Les e-mails contiennent des données personnelles vous concernant et concernant d’autres personnes. Avec un fournisseur cloud, ce texte quitte votre ordinateur et est traité selon les conditions de ce fournisseur ; avec votre propre serveur, son stockage dépend de votre configuration. Vérifiez les règles applicables à votre correspondance, surtout pour le courrier professionnel, client ou de santé, et laissez les fonctions automatiques désactivées pour les e-mails que vous ne voulez pas voir traités. Ceci n’est pas un avis juridique."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Coût",
        "content": [
          "**Le module lui-même est gratuit : la fiche Modules Thunderbird n’exige aucun paiement, le dépôt est sous GPL-3.0, et le développeur ne demande qu’un don facultatif.** L’usage des fournisseurs est facturé séparément par le fournisseur que vous reliez."
        ],
        "columns": [
          "Élément",
          "Coût selon les pages du développeur"
        ],
        "rows": [
          {
            "Élément": "Module ThunderAI",
            "Coût selon les pages du développeur": "Gratuit ; don facultatif"
          },
          {
            "Élément": "Option ChatGPT web",
            "Coût selon les pages du développeur": "Fonctionne avec un compte ChatGPT gratuit"
          },
          {
            "Élément": "API OpenAI, Gemini, Claude",
            "Coût selon les pages du développeur": "Facturées par le fournisseur ; clé d’API"
          },
          {
            "Élément": "Ollama (local)",
            "Coût selon les pages du développeur": "Sans clé d’API ; votre propre matériel"
          }
        ],
        "note": "Le guide Ollama du développeur indique qu’une configuration locale n’a pas d’autres coûts que votre matériel. Les pages du développeur n’indiquent aucun prix pour le module lui-même, et la fiche Modules Thunderbird n’est pas marquée comme payante ."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Les utilisateurs de Thunderbird** qui veulent des réponses, résumés, traductions ou étiquettes dans le client de messagerie plutôt que dans une fenêtre de chat séparée.",
          "**Ceux qui veulent choisir leur fournisseur**, y compris un serveur local Ollama ou compatible OpenAI, selon le développeur.",
          "**Les administrateurs** qui veulent préconfigurer le module via les Enterprise Policies de Thunderbird, comme le décrit le développeur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI face aux alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "ThunderAI",
            "Plateformes": "Thunderbird 140+",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Module avec fournisseurs cloud ou locaux dans Thunderbird"
          },
          {
            "Appli": "[Inbox Zero](/fr/power-local-llm/inbox-zero-review)",
            "Plateformes": "Web, applis, auto-hébergé",
            "Prix / licence": "Freemium / AGPL-3.0 avec conditions en plus",
            "Différence clé": "Assistant pour comptes Gmail et Outlook"
          },
          {
            "Appli": "[Inboxly](/fr/power-local-llm/inboxly-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Achat unique / fermé",
            "Différence clé": "Appli de messagerie Mac ; modèles sur le Mac, selon le développeur"
          },
          {
            "Appli": "[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review)",
            "Plateformes": "Web (auto-hébergé)",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Assistant e-mail auto-hébergé sur votre propre compte Cloudflare"
          }
        ],
        "note": "ThunderAI étend une boîte Thunderbird existante, tandis que les autres sont des produits distincts ; ce sont donc des voisins, pas des remplaçants directs. Vérifiez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "ThunderAI est-il une IA locale ?",
            "a": "Il peut l’être, selon le développeur. ThunderAI n’a pas de modèle propre ; le développeur dit que vous pouvez tout garder en local avec Ollama ou un serveur compatible OpenAI, ou relier un fournisseur cloud. C’est pourquoi PromptQuorum le classe comme hybride."
          },
          {
            "q": "Mes e-mails quittent-ils mon ordinateur ?",
            "a": "Selon le développeur, oui avec ChatGPT, OpenAI, Gemini et Claude, et avec une installation locale d’Ollama vos e-mails ne quittent jamais votre ordinateur. Un serveur distant compatible OpenAI n’est pas local."
          },
          {
            "q": "ThunderAI est-il gratuit ?",
            "a": "D’après les pages du développeur et la fiche Modules Thunderbird, oui : le module est gratuit et sous GPL-3.0, avec des dons facultatifs. Les fournisseurs d’API cloud facturent leur propre usage."
          },
          {
            "q": "L’API ChatGPT est-elle gratuite avec ThunderAI ?",
            "a": "Non : OpenAI facture l’usage de l’API sur votre clé. Le module est gratuit. Sans clé d’API, selon le développeur, vous pouvez utiliser l’option ChatGPT web avec un compte gratuit, ou un serveur Ollama local."
          },
          {
            "q": "ThunderAI collecte-t-il des données sur moi ?",
            "a": "La politique de confidentialité du développeur dit que non : ni télémétrie, ni analyse, ni suivi, et le développeur ne reçoit aucune de vos données. Il envoie le contenu des e-mails au service d’IA que vous choisissez."
          },
          {
            "q": "Peut-il traiter le courrier automatiquement ?",
            "a": "Oui, selon le développeur : étiquetage automatique, filtre anti-spam, résumé automatique et traduction automatique, avec une intégration par API et après activation. Ils envoient le contenu des e-mails au service choisi sans action distincte pour chaque message ; laissez-les donc désactivés pour le courrier que vous ne voulez pas voir traité."
          },
          {
            "q": "Comment l’utiliser avec Ollama ?",
            "a": "Le guide du développeur dit de choisir l’intégration Ollama dans les réglages, de saisir l’adresse du serveur, de choisir un modèle, de tester la connexion et d’autoriser sur le serveur Ollama les requêtes du module. Voir le [guide Ollama du développeur](https://micz.it/fr/thunderbird-addon-thunderai/guides/ollama/)."
          },
          {
            "q": "Où sont stockées mes clés d’API ?",
            "a": "Dans votre profil Thunderbird, selon le développeur, en clair et sans chiffrement dans le stockage propre au module. Protégez le profil et révoquez une clé si vous pensez qu’elle a été exposée."
          },
          {
            "q": "Fonctionne-t-il dans d’autres clients de messagerie ?",
            "a": "Non. C’est un module Thunderbird et, selon le développeur, il exige Thunderbird 140.0 ou plus récent."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ThunderAI convient aux utilisateurs de Thunderbird qui veulent l’aide de l’IA pour leurs e-mails depuis le client de messagerie et acceptent de choisir un fournisseur : un serveur local Ollama ou compatible OpenAI si le courrier doit rester sur leur machine, selon le développeur, ou un fournisseur cloud si cela leur convient.",
          "Les réserves : le module n’a pas de modèle propre, les options cloud envoient le contenu des e-mails à ce fournisseur, les fonctions automatiques traitent le courrier entrant une fois activées, les clés d’API sont stockées sans chiffrement dans le profil selon le développeur."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil de ThunderAI](https://micz.it/fr/thunderbird-addon-thunderai/) — fonctions, guides et liens.",
          "[Dépôt GitHub](https://github.com/micz/ThunderAI) — README, LICENSE (GPL-3.0) et manifeste.",
          "[Versions](https://github.com/micz/ThunderAI/releases) et [notes de version](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — version 5.3.1 du 28 décembre 2026.",
          "[Politique de confidentialité](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md) et [page confidentialité](https://micz.it/thunderbird-addon-thunderai/privacy/) — flux de données par intégration.",
          "[Page des autorisations](https://micz.it/thunderbird-addon-thunderai/permissions/) — à quoi sert chaque autorisation de Thunderbird.",
          "[Guide Ollama](https://micz.it/fr/thunderbird-addon-thunderai/guides/ollama/) — l’option locale et son réglage CORS.",
          "[Fiche Modules Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — la fiche gratuite et sa version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[IA locale pour l’e-mail et le calendrier : automatisation sans API cloud](/fr/power-local-llm/local-llm-email-and-calendar-automation) — configurations e-mail avec un modèle local.",
          "[Avis sur Inbox Zero](/fr/power-local-llm/inbox-zero-review) — un assistant IA pour Gmail et Outlook.",
          "[Avis sur Inboxly](/fr/power-local-llm/inboxly-review) — une appli de messagerie Mac avec des modèles sur le Mac, selon son développeur.",
          "[Avis sur Agentic Inbox](/fr/power-local-llm/agentic-inbox-review) — un assistant e-mail auto-hébergé.",
          "[Répertoire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-ja.webp",
    "title": "ThunderAIレビュー：クラウドでもローカルでも使えるThunderbird用AIメールアドオン",
    "seoTitle": "ThunderAIレビュー：Thunderbird用AIアドオン",
    "intro": "ThunderAIは、開発者によると、メールをChatGPT、Gemini、Claude、Ollama、またはOpenAI互換サーバーに送って、返信・要約・翻訳・タグ付け・分類を行う無料のThunderbirdアドオンです。開発者は、OllamaまたはOpenAI互換サーバーですべてをローカルに保てると述べています。",
    "metaDescription": "ThunderAIはThunderbirdで返信・要約・タグ付けをAIに任せる無料アドオンです。ローカルのOllamaかクラウドを選べます。設定手順とよくある失敗を解説します。",
    "twitterDescription": "ThunderAIレビュー：Thunderbirdで返信・要約・タグ付けをAIで。開発者によると、ローカルのOllamaならメールはPCの外に出ません。",
    "audience": "メールでAIの助けを使いたいThunderbirdユーザーで、インストール前に、ThunderAIが対応する提供元、各提供元でメッセージがどこへ送られるか、開発者のプライバシーに関する説明、費用を知りたい方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ThunderAI レビュー",
    "targetKeywords": [
      "thunderai レビュー",
      "thunderbird ai アドオン",
      "thunderbird ollama",
      "thunderbird ローカルai メール",
      "thunderai プライバシー",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1（2026年12月28日）は、AIによる返信・要約・翻訳・タグ付けをThunderbirdに組み込む無料のGPL-3.0アドオンで、開発者によると、ローカルのOllamaを使えばメールはパソコンの外に出ません。**アドオン自体にモデルはなく、ChatGPT、OpenAI、Gemini、Claude、Ollama、互換サーバーから選びます。クラウドの提供元を使うと、処理した本文はその提供元に送られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "ThunderAIはメールを自分のパソコンにとどめますか？",
        "answer": "開発者によると、ローカルサーバーに接続した場合に限ります。開発者のOllamaガイドは、ローカルにインストールすればメールはパソコンの外に出ないとしています。ChatGPT、OpenAI、Gemini、Claudeを使うと、テキストはその提供元に送られます。",
        "bullets": [
          "開発者は、ThunderAI自体はデータを収集せず、テレメトリもなく、開発者にあなたのデータは届かないと述べています。",
          "開発者は、メールの内容は、あなたが選んで設定したAIサービスにのみ送られると述べています。",
          "開発者は、迷惑メールフィルターなどの自動機能は、メッセージごとの操作なしにそのサービスへメールの内容を送ると述べています。",
          "クラウドの提供元や自前のサーバーがテキストをどう扱うかはご自身で確認してください。これは法的助言ではありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "ThunderAIの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "ThunderAIでできること",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "必要なもの",
        "anchor": "requirements"
      },
      {
        "label": "ThunderAIをOllamaで設定する",
        "anchor": "setup"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "提供元：クラウドかローカルか",
        "anchor": "data-access"
      },
      {
        "label": "データの行き先",
        "anchor": "privacy"
      },
      {
        "label": "費用",
        "anchor": "pricing"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAIは、開発者によると、ChatGPT、Gemini、Claude、Ollama、またはOpenAI互換サーバーを使って、メールの返信・要約・翻訳・タグ付け・分類を行う無料のThunderbirdアドオンです。"
          },
          {
            "type": "plain-terms",
            "text": "提供元はあなたが選びます。開発者によると、ローカルのOllamaまたはOpenAI互換サーバーならすべて自分のマシンにとどまり、クラウドの選択肢ではメールのテキストがその提供元に送られます。"
          }
        ],
        "items": [
          "ハイブリッド：開発者はクラウドの提供元とローカルサーバーの両方を用意しており、どれを選ぶかでメールの行き先が決まります。",
          "メンテナンス：バージョン5.3.1は2026年12月28日に公開され、メインブランチは2026年12月28日に最後に更新されたため、停止プロジェクトの警告は付きません。",
          "ライセンス：リポジトリによるとGPL-3.0で、開発者はGitHubでソースコードを公開しています。",
          "費用：アドオンは無料で、開発者は任意の寄付を求めています。APIの提供元は各自の利用分を請求します。",
          "プライバシー：開発者によると、ThunderAIにはテレメトリがなく、開発者にあなたのデータは届きません。自動機能は、選んだサービスにメールを送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはThunderAIをインストール・テスト・監査していません。プライバシー、ローカル処理、データの扱いに関する記述は開発者自身のものです。メールにはあなたと他の人の個人データが含まれます。クラウドの提供元を使うとそのテキストはパソコンの外に出て、提供元がどう扱うかはご自身で確認する必要があります（法的助言ではありません）。仕事や顧客とのやり取りなど、自分の通信に適用されるルールも確認してください。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ThunderAIの入手",
        "content": [
          "**ThunderAIは、Thunderbirdのアドオンサイトから、またはGitHubの.xpiファイルとしてインストールし、Thunderbird 140.0以降が必要です。** ソースコードはGitHubでGPL-3.0のもとで公開されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト（日本語）",
            "リンク": "[micz.it/thunderbird-addon-thunderai](https://micz.it/ja/thunderbird-addon-thunderai/)"
          },
          {
            "項目": "Thunderbirdアドオンのページ",
            "リンク": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "項目": "ソースとリリース",
            "リンク": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "項目": "セットアップガイド（日本語）",
            "リンク": "[micz.it/.../guides](https://micz.it/ja/thunderbird-addon-thunderai/guides/)"
          },
          {
            "項目": "Ollamaガイド（日本語）",
            "リンク": "[micz.it/.../guides/ollama](https://micz.it/ja/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "項目": "プライバシーページ（英語）",
            "リンク": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "確認したバージョン：5.3.1（2026年12月28日に[GitHub](https://github.com/micz/ThunderAI/releases)で公開）。[Thunderbirdアドオンのページ](https://addons.thunderbird.net/thunderbird/addon/thunderai/)は2027年1月1日時点で5.3.0のままでした。開発者のサイトは主に英語ですが、セットアップガイドはドイツ語、スペイン語、フランス語、イタリア語、日本語でも用意されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "ThunderAI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "ThunderAI": "5.3.1"
          },
          {
            "項目": "公開日",
            "ThunderAI": "2026年12月28日（GitHubリリース）"
          },
          {
            "項目": "リポジトリの動き",
            "ThunderAI": "メインブランチ更新：2026年12月28日"
          },
          {
            "項目": "ライセンス",
            "ThunderAI": "GPL-3.0（リポジトリのLICENSEファイル）"
          },
          {
            "項目": "動作環境",
            "ThunderAI": "Thunderbird 140.0以降"
          },
          {
            "項目": "処理",
            "ThunderAI": "ハイブリッド（開発者による。提供元の項を参照）"
          },
          {
            "項目": "AIモデル",
            "ThunderAI": "自前なし。提供元を接続して使う"
          },
          {
            "項目": "テレメトリ",
            "ThunderAI": "なし（開発者のプライバシーページによる）"
          },
          {
            "項目": "価格",
            "ThunderAI": "無料、任意の寄付（開発者のページ）"
          },
          {
            "項目": "開発者",
            "ThunderAI": "「Mic」（micz）。企業名の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "ThunderAIでできること",
        "content": [
          "**開発者によると、ThunderAIはメールボックスにAIを組み込むThunderbirdアドオンで、メールの分析・作成・校正・翻訳・要約・タグ付け・分類ができ、カレンダーの予定やタスクにも変換できます。** 開発者によると、カレンダーとタスクの操作には、補助アドオンのThunderAI Sparksも必要です。",
          "開発者が挙げる操作は、返信、校正、書き直し、要約、翻訳、タグの追加、分類、カレンダーの予定、タスク、自由入力の「Prompt this」です。独自のカスタムプロンプトとデータプレースホルダーを作成でき、プロンプトごとに別の提供元とモデルを割り当てられます。",
          "開発者によると、API連携を使えば、ThunderAIは受信メールを自動で処理することもできます（自動タグ付け、迷惑メールフィルター、自動要約、自動翻訳）。開発者のプライバシーポリシーによると、下書き、テンプレート、送信トレイ、送信済みメッセージは対象外です。初回起動はセットアップウィザードが案内し、管理者はThunderbirdのEnterprise Policiesで設定できます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要なもの",
        "content": [
          "**開発者によると、ThunderAIにはThunderbird 140.0以降と、接続先の提供元が必要です。** ローカルで使う場合は、自分でサーバーも動かします。"
        ],
        "columns": [
          "項目",
          "開発者による記載"
        ],
        "rows": [
          {
            "項目": "Thunderbird",
            "開発者による記載": "140.0以降"
          },
          {
            "項目": "クラウドの選択肢",
            "開発者による記載": "OpenAI・Gemini・ClaudeのAPIキー"
          },
          {
            "項目": "ChatGPT Web",
            "開発者による記載": "APIキー不要。無料アカウントで可"
          },
          {
            "項目": "ローカルの選択肢",
            "開発者による記載": "OllamaまたはOpenAI互換サーバー"
          },
          {
            "項目": "Ollamaの設定",
            "開発者による記載": "アドオンからの要求を許可（CORS）"
          },
          {
            "項目": "プライバシー用アドオン",
            "開発者による記載": "Thunderbird 153以降、64ビット"
          },
          {
            "項目": "ハードウェア（Ollama）",
            "開発者による記載": "ガイド：llama3やmistralはRAM 16GB以上。GPUがあると有利"
          }
        ],
        "note": "開発者によると、Ollamaではサーバーの環境変数にOLLAMA_ORIGINS = moz-extension://*を追加してアドオンからの要求を受け付ける必要があり、サーバーがlocalhostにある場合、Thunderbirdはすべてのウェブサイトへのアクセスを求めます。"
      },
      "setup": {
        "id": "setup",
        "title": "ThunderAIをOllamaで設定する",
        "content": [
          "**手順は開発者のOllamaガイドに沿っています。**"
        ],
        "numberedItems": [
          "[Thunderbirdアドオン](https://addons.thunderbird.net/thunderbird/addon/thunderai/)からインストールするか、[GitHub](https://github.com/micz/ThunderAI/releases)の.xpiを使います。",
          "Ollamaをインストールし、モデルを取得して（例：`ollama pull llama3`）、`ollama list`で確認します。",
          "`OLLAMA_ORIGINS=moz-extension://*`を設定してOllamaを再起動するか、ThunderAIの権限ボタンを使います。",
          "セットアップウィザードを開き、Ollama API (Local LLM)を選びます。",
          "アドレスは`http://localhost:11434`のままにし、モデルを選んでTest nowを押します。",
          "メールを開き、ツールバーのThunderAIボタンからプロンプトを実行します。"
        ],
        "note": "出典：[Ollamaガイド](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**返信を早く。**返信案を作り、校正や書き直しをします。",
          "**長いやり取り。**メッセージの要約や翻訳。",
          "**受信箱の整理。**タグ付けや分類。自動機能はAPI接続が必要です。",
          "**すばやく呼び出す。**Ctrl+Alt+Aで自作を含むプロンプトを検索して実行します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**CORSエラー。**OLLAMA_ORIGINSが未設定か、設定後にOllamaを再起動していません。",
          "**モデル一覧が空。**モデルを1つ以上取得し、Ollamaが動いているか確認します。",
          "**別のPCにあるhttp://のサーバー。**5.3.1からhttps://に置き換えられます。平文のhttpは同じPCのサーバーのみです。",
          "**遅いモデルでタイムアウト。**設定の「Special command timeout (ms)」を増やします。",
          "**古いPerplexity設定。**接続方式をOpen Responses APIに切り替えます。自動では変わりません。"
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "提供元：クラウドかローカルか",
        "content": [
          "**開発者のREADMEには、ThunderAIはクラウドの提供元（ChatGPT、OpenAI、Google Gemini、Claude）に接続することも、OllamaまたはOpenAI互換サーバーですべてをローカルに保つこともできる、とあります。** どちらを使うかで、メールのテキストの送信先が決まります。"
        ],
        "columns": [
          "提供元",
          "開発者によるテキストの行き先"
        ],
        "rows": [
          {
            "提供元": "ChatGPT Web",
            "開発者によるテキストの行き先": "ChatGPTウィンドウ経由でOpenAIへ。無料アカウントで可"
          },
          {
            "提供元": "OpenAI API",
            "開発者によるテキストの行き先": "OpenAIへ（自分のAPIキー使用）"
          },
          {
            "提供元": "Google Gemini API",
            "開発者によるテキストの行き先": "Googleへ（自分のAPIキー使用）"
          },
          {
            "提供元": "Claude API",
            "開発者によるテキストの行き先": "Anthropicへ（自分のAPIキー使用）"
          },
          {
            "提供元": "Ollama",
            "開発者によるテキストの行き先": "自分のOllamaサーバー（通常は自分のPC）"
          },
          {
            "提供元": "OpenAI互換サーバー",
            "開発者によるテキストの行き先": "設定したサーバー（ローカルまたはリモート）"
          }
        ],
        "items": [
          "**ローカルの選択肢。** 開発者のOllamaガイドは、ローカルにインストールすればメールはパソコンの外に出ず、APIキーもクラウドサービスも不要としています。プライバシーページは、Ollamaサーバーがデータをどう扱うかは設定次第だと補足しています。",
          "**OpenAI互換サーバー。** 開発者は、LM Studioなど、ローカルでもリモートでも互換サーバーなら使えると述べています。DeepSeek、Grok、Mistral、OpenRouter用のあらかじめ用意された設定もありますが、これらはクラウドサービスで、選択して自分のAPIキーを入力しない限り何も送信されません。5.3.1ではOpen Responses API接続が追加され、Perplexity、OpenRouter、Ollama、LM Studioの設定が用意されています。",
          "**機能ごとの選択。** 開発者によると、要約や迷惑メールフィルターなど、どのプロンプトや機能も、全体設定とは別の提供元とモデルを使えます。"
        ],
        "note": "完全にローカルかどうかは接続先のサーバー次第で、リモートのOpenAI互換アドレスはローカルではありません。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの行き先",
        "content": [
          "**開発者のプライバシーポリシーによると、ThunderAIはそれ自体のためにデータを収集せず、テレメトリ・分析・トラッキングもなく、開発者にあなたのデータは届きません。メールの内容は、あなたが選んだAIサービスにのみ送られます。**"
        ],
        "items": [
          "送信されるもの：プロンプトと、それが使うデータ（メールの本文と件名、または選択したテキスト。プロンプトが使う場合は送信者・受信者・日付などのメタデータ）。開発者による。",
          "自動機能（自動タグ付け、迷惑メールフィルター、自動要約、自動翻訳）は、オンにすると、メッセージごとの操作なしに、設定したサービスへメールの内容を送ります。開発者による。",
          "設定、カスタムプロンプト、APIキー、保存された結果（要約、翻訳、迷惑メールのログ）はThunderbirdのプロファイル内にとどまると、開発者は述べています。",
          "開発者は、APIキーは暗号化されず平文でアドオン専用のストレージに保存されるため、Thunderbirdプロファイルのファイルを読める人は誰でもキーを読めると述べています。",
          "ChatGPT Webの選択肢はchatgpt.comにスクリプトを注入するため、開発者によると、そのサイトがアドオンの存在を検出できる場合があります。",
          "任意の補助アドオンThunderAI Privacyは、リクエストの送信前に個人データをパソコン上で置き換え、回答で元に戻します。開発者によると、API接続でのみ動作し、Thunderbird 153以降の64ビットが必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ご自身の責任：ThunderAIは、あなたが処理させたものを送ります。メールにはあなたと他の人の個人データが含まれます。クラウドの提供元を使うとそのテキストはパソコンの外に出て、その提供元の規約に従って扱われます。自前のサーバーの場合、保存のされ方は設定次第です。特に仕事・顧客・健康に関するメールでは、通信に適用されるルールを確認し、処理させたくないメールについては自動機能をオフにしてください。これは法的助言ではありません。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "費用",
        "content": [
          "**アドオン自体は無料です。Thunderbirdアドオンのページは支払いを求めておらず、リポジトリはGPL-3.0で、開発者は任意の寄付をお願いしているだけです。** 提供元の利用料は、接続した提供元が別に請求します。"
        ],
        "columns": [
          "項目",
          "開発者のページによる費用"
        ],
        "rows": [
          {
            "項目": "ThunderAIアドオン",
            "開発者のページによる費用": "無料、任意の寄付"
          },
          {
            "項目": "ChatGPT Web",
            "開発者のページによる費用": "無料のChatGPTアカウントで可"
          },
          {
            "項目": "OpenAI・Gemini・Claude API",
            "開発者のページによる費用": "提供元が請求、APIキーが必要"
          },
          {
            "項目": "Ollama（ローカル）",
            "開発者のページによる費用": "APIキー不要、自分のハードウェア"
          }
        ],
        "note": "開発者のOllamaガイドは、ローカル構成ではハードウェア以外の費用はかからないとしています。開発者のページにはアドオン自体の価格の記載がなく、Thunderbirdアドオンのページも有料とは表示されていません。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Thunderbirdのユーザー**で、別のチャット画面ではなくメールクライアント内で返信、要約、翻訳、タグ付けをしたい方。",
          "**提供元を自分で選びたい方**。開発者によると、ローカルのOllamaやOpenAI互換サーバーも選べます。",
          "**管理者**で、開発者の説明どおりThunderbirdのEnterprise Policiesでアドオンを事前設定したい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAIと代替アプリの比較",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "ThunderAI",
            "プラットフォーム": "Thunderbird 140以降",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "Thunderbird内でクラウドまたはローカルの提供元を使うアドオン"
          },
          {
            "アプリ": "[Inbox Zero](/ja/power-local-llm/inbox-zero-review)",
            "プラットフォーム": "Web、アプリ、セルフホスト",
            "価格 / ライセンス": "フリーミアム / AGPL-3.0＋追加条件",
            "主な違い": "GmailとOutlookアカウント向けのアシスタント"
          },
          {
            "アプリ": "[Inboxly](/ja/power-local-llm/inboxly-review)",
            "プラットフォーム": "macOS",
            "価格 / ライセンス": "買い切り / クローズド",
            "主な違い": "Mac用メールアプリ。開発者によるとモデルはMac上"
          },
          {
            "アプリ": "[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review)",
            "プラットフォーム": "Web（セルフホスト）",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "自分のCloudflareアカウントで動かすセルフホスト型メールアシスタント"
          }
        ],
        "note": "ThunderAIは既存のThunderbirdメールボックスを拡張するもので、他は独立した製品のため、置き換えではなく近い製品という位置づけです。最新の価格・ライセンス・対応プラットフォームは各アプリのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ThunderAIはローカルAIですか？",
            "a": "開発者によると、ローカルにもできます。ThunderAI自体にはモデルがなく、開発者はOllamaまたはOpenAI互換サーバーですべてをローカルに保てる、あるいはクラウドの提供元に接続できると述べています。そのためPromptQuorumはハイブリッドに分類しています。"
          },
          {
            "q": "メールはパソコンの外に出ますか？",
            "a": "開発者によると、ChatGPT、OpenAI、Gemini、Claudeでは出ます。ローカルのOllamaをインストールした場合、メールはパソコンの外に出ません。リモートのOpenAI互換サーバーはローカルではありません。"
          },
          {
            "q": "ThunderAIは無料ですか？",
            "a": "開発者のページとThunderbirdアドオンのページによると、無料です。アドオンは無料でGPL-3.0、寄付は任意です。クラウドのAPI提供元は各自の利用分を請求します。"
          },
          {
            "q": "ThunderAIでChatGPT APIは無料で使えますか？",
            "a": "いいえ。APIの利用料はAPIキーの持ち主にOpenAIから請求されます。アドオン自体は無料です。開発者によると、APIキーがなくても無料のChatGPTアカウントでChatGPT web接続を使うか、ローカルのOllamaサーバーを使えます。"
          },
          {
            "q": "ThunderAIは自分のデータを収集しますか？",
            "a": "開発者のプライバシーポリシーでは収集しないとしています。テレメトリ・分析・トラッキングはなく、開発者にあなたのデータは届きません。メールの内容は選んだAIサービスに送られます。"
          },
          {
            "q": "メールを自動で処理できますか？",
            "a": "開発者によると、API連携を使い、オンにすれば可能です（自動タグ付け、迷惑メールフィルター、自動要約、自動翻訳）。メッセージごとの操作なしに選んだサービスへメールの内容を送るため、処理させたくないメールにはオフにしてください。"
          },
          {
            "q": "Ollamaで使うにはどうすればよいですか？",
            "a": "開発者のガイドでは、設定でOllama連携を選び、サーバーのアドレスを入力し、モデルを選んで接続をテストし、Ollamaサーバー側でアドオンからの要求を許可します。[開発者のOllamaガイド](https://micz.it/ja/thunderbird-addon-thunderai/guides/ollama/)を参照してください。"
          },
          {
            "q": "APIキーはどこに保存されますか？",
            "a": "開発者によると、Thunderbirdのプロファイル内で、アドオン専用のストレージに暗号化されず平文で保存されます。プロファイルを保護し、漏えいの恐れがあるときはキーを無効にしてください。"
          },
          {
            "q": "他のメールソフトでも使えますか？",
            "a": "いいえ。Thunderbird用のアドオンで、開発者によるとThunderbird 140.0以降が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "ThunderAIは、メールクライアント内でメールのAI支援を使いたく、提供元を選ぶ意思のあるThunderbirdユーザーに向いています。開発者によると、メールを自分のマシンにとどめたいならローカルのOllamaまたはOpenAI互換サーバー、それでよければクラウドの提供元を選べます。",
          "留意点：アドオン自体にはモデルがなく、クラウドの選択肢ではメールの内容がその提供元に送られ、自動機能は有効にすると受信メールを処理し、開発者によるとAPIキーはプロファイルに暗号化されず保存されます。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[ThunderAIのホームページ](https://micz.it/ja/thunderbird-addon-thunderai/) — 機能、ガイド、リンク。",
          "[GitHubリポジトリ](https://github.com/micz/ThunderAI) — README、LICENSE（GPL-3.0）、マニフェスト。",
          "[リリース](https://github.com/micz/ThunderAI/releases)と[リリースノート](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — 2026年12月28日のバージョン5.3.1。",
          "[プライバシーポリシー](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md)と[プライバシーページ](https://micz.it/thunderbird-addon-thunderai/privacy/) — 連携ごとのデータの流れ。",
          "[権限のページ](https://micz.it/thunderbird-addon-thunderai/permissions/) — Thunderbirdの各権限の用途。",
          "[Ollamaセットアップガイド](https://micz.it/ja/thunderbird-addon-thunderai/guides/ollama/) — ローカルの選択肢とCORS設定。",
          "[Thunderbirdアドオンのページ](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — 無料の掲載とそのバージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMでメール・カレンダー自動化：クラウドAPIなし](/ja/power-local-llm/local-llm-email-and-calendar-automation) — ローカルモデルを使うメールの構成例。",
          "[Inbox Zeroレビュー](/ja/power-local-llm/inbox-zero-review) — GmailとOutlook向けのAIアシスタント。",
          "[Inboxlyレビュー](/ja/power-local-llm/inboxly-review) — 開発者によるとモデルがMac上にあるMac用メールアプリ。",
          "[Agentic Inboxレビュー](/ja/power-local-llm/agentic-inbox-review) — セルフホスト型のメールアシスタント。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-zh.webp",
    "title": "ThunderAI 评测：邮件接入 Ollama",
    "seoTitle": "ThunderAI 评测：邮件接入 Ollama",
    "intro": "ThunderAI 是一款免费的 Thunderbird 附加组件，据其开发者称，它会把你的邮件发送给 ChatGPT、Gemini、Claude、Ollama 或兼容 OpenAI 的服务器，用于回复、总结、翻译、打标签和分类邮件。开发者表示，使用 Ollama 或兼容 OpenAI 的服务器可以让一切保留在本地。",
    "metaDescription": "ThunderAI 是免费的 Thunderbird 附加组件，用 AI 回复、总结和给邮件打标签，可选本地 Ollama 或云端服务。本文介绍安装设置、费用和常见问题的解决方法。",
    "twitterDescription": "ThunderAI 评测：在 Thunderbird 中用 AI 回复、总结和打标签。开发者称使用本地 Ollama 时邮件不离开你的电脑。",
    "audience": "想在邮件中使用 AI 的 Thunderbird 用户，希望在安装前了解 ThunderAI 支持哪些提供方、每种提供方会把你的邮件发往哪里、开发者如何说明隐私，以及费用多少。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ThunderAI 评测",
    "targetKeywords": [
      "thunderai 评测",
      "thunderbird ai 附加组件",
      "thunderbird ollama",
      "thunderbird 本地 ai 邮件",
      "thunderai 隐私",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1（2026 年 12 月 28 日）是一款免费的 GPL-3.0 附加组件，把 AI 回复、总结、翻译和打标签带进 Thunderbird；开发者称，使用本地 Ollama 安装时，你的邮件不会离开你的电脑。**它没有自带模型：你可以选择 ChatGPT、OpenAI、Gemini、Claude、Ollama 或兼容服务器；用云端提供方时，处理的邮件内容会发送给它。",
    "quickAnswerTop": {
      "zh": {
        "question": "ThunderAI 会把我的邮件留在自己的电脑上吗？",
        "answer": "据开发者称，只有连接本地服务器时才会如此。开发者的 Ollama 指南说，采用本地安装时，你的邮件不会离开你的电脑；使用 ChatGPT、OpenAI、Gemini 或 Claude 时，文本会发送给相应提供方。",
        "bullets": [
          "开发者称，ThunderAI 本身不收集数据、没有遥测，也不会向开发者发送你的任何数据。",
          "开发者称，邮件内容只会发送给你选择并配置的 AI 服务。",
          "开发者称，垃圾邮件过滤等自动功能会在无需逐封操作的情况下，把邮件内容发送给该服务。",
          "云端提供方或你自己的服务器如何处理这些文本，需要你自行核实；这不构成法律建议。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 ThunderAI",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "ThunderAI 能做什么",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "使用要求",
        "anchor": "requirements"
      },
      {
        "label": "用 Ollama 设置 ThunderAI",
        "anchor": "setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "提供方：云端或本地",
        "anchor": "data-access"
      },
      {
        "label": "数据去向",
        "anchor": "privacy"
      },
      {
        "label": "费用",
        "anchor": "pricing"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI 是一款免费的 Thunderbird 附加组件，据其开发者称，它使用 ChatGPT、Gemini、Claude、Ollama 或兼容 OpenAI 的服务器来回复、总结、翻译、标记和分类邮件。"
          },
          {
            "type": "plain-terms",
            "text": "提供方由你选择；据开发者称，本地的 Ollama 或兼容 OpenAI 的服务器能让一切留在你的电脑上，而云端选项会把邮件文本发送给该提供方。"
          }
        ],
        "items": [
          "混合型：开发者同时提供云端提供方和本地服务器，你选哪一个，邮件就发往哪里。",
          "维护情况：5.3.1 版于 2026 年 12 月 28 日发布，主分支最近一次变更是 2026 年 12 月 28 日，因此不适用项目停更警告。",
          "许可证：据代码仓库为 GPL-3.0；开发者在 GitHub 上公开源代码。",
          "费用：附加组件免费，开发者请求自愿捐赠；API 提供方各自对使用量计费。",
          "隐私：据开发者称，ThunderAI 没有遥测，开发者收不到你的任何数据；自动功能会把邮件发送给你选择的服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装、测试或审计 ThunderAI。关于隐私、本地处理和数据处理的说法均来自开发者。邮件含有你和他人的个人数据；使用云端提供方时，这些文本会离开你的电脑，提供方如何处理需要你自行核实（不构成法律建议）。请核对适用于你的往来邮件的规定，例如工作或客户邮件。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 ThunderAI",
        "content": [
          "**ThunderAI 可从 Thunderbird 附加组件网站安装，或从 GitHub 获取 .xpi 文件，需要 Thunderbird 140.0 或更高版本。** 源代码以 GPL-3.0 许可在 GitHub 上公开。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站（英文）",
            "链接": "[micz.it/thunderbird-addon-thunderai](https://micz.it/thunderbird-addon-thunderai/)"
          },
          {
            "项目": "Thunderbird 附加组件页面",
            "链接": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "项目": "源代码与发布版本",
            "链接": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "项目": "设置指南",
            "链接": "[micz.it/.../guides](https://micz.it/thunderbird-addon-thunderai/guides/)"
          },
          {
            "项目": "Ollama 设置指南",
            "链接": "[micz.it/.../guides/ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "项目": "隐私页面",
            "链接": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "项目": "发布说明",
            "链接": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "评测版本：5.3.1，2026 年 12 月 28 日发布于 [GitHub](https://github.com/micz/ThunderAI/releases)。截至 2027 年 1 月 1 日，[Thunderbird 附加组件页面](https://addons.thunderbird.net/thunderbird/addon/thunderai/)仍显示 5.3.0。开发者网站以英文为主，设置指南另有德语、西班牙语、法语、意大利语和日语版本。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "ThunderAI"
        ],
        "rows": [
          {
            "属性": "版本",
            "ThunderAI": "5.3.1"
          },
          {
            "属性": "发布日期",
            "ThunderAI": "2026 年 12 月 28 日（GitHub 发布）"
          },
          {
            "属性": "仓库活动",
            "ThunderAI": "主分支 2026 年 12 月 28 日变更"
          },
          {
            "属性": "许可证",
            "ThunderAI": "GPL-3.0（仓库 LICENSE 文件）"
          },
          {
            "属性": "运行环境",
            "ThunderAI": "Thunderbird 140.0 或更高"
          },
          {
            "属性": "处理方式",
            "ThunderAI": "混合型，据开发者称（见提供方）"
          },
          {
            "属性": "AI 模型",
            "ThunderAI": "无自带模型；需连接提供方"
          },
          {
            "属性": "遥测",
            "ThunderAI": "无，据开发者隐私页面"
          },
          {
            "属性": "价格",
            "ThunderAI": "免费；自愿捐赠（开发者页面）"
          },
          {
            "属性": "开发者",
            "ThunderAI": "“Mic”（micz）；未提及公司"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "ThunderAI 能做什么",
        "content": [
          "**据开发者称，ThunderAI 是把 AI 带进邮箱的 Thunderbird 附加组件：可以分析、撰写、校对、翻译、总结、标记和分类邮件，并把邮件转成日历事件或任务。** 开发者称，日历和任务操作还需要配套附加组件 ThunderAI Sparks。",
          "开发者列出的操作有：回复、校对、改写、总结、翻译、添加标签、分类、日历事件、任务，以及自由输入的“Prompt this”。你可以编写自己的自定义提示词和数据占位符，并为任意提示词指定单独的提供方和模型。",
          "据开发者称，使用 API 集成时，ThunderAI 还能自动处理收到的邮件：自动打标签、垃圾邮件过滤、自动总结和自动翻译。据开发者的隐私政策，草稿、模板、发件箱和已发送邮件会被跳过。首次运行有设置向导引导，管理员可通过 Thunderbird 的 Enterprise Policies 进行配置。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "使用要求",
        "content": [
          "**据开发者称，ThunderAI 需要 Thunderbird 140.0 或更高版本，以及一个可连接的提供方。** 使用本地选项时，你还需要自己运行服务器。"
        ],
        "columns": [
          "项目",
          "开发者所述"
        ],
        "rows": [
          {
            "项目": "Thunderbird",
            "开发者所述": "140.0 或更高"
          },
          {
            "项目": "云端选项",
            "开发者所述": "OpenAI、Gemini 或 Claude 的 API 密钥"
          },
          {
            "项目": "ChatGPT 网页选项",
            "开发者所述": "无需 API 密钥；免费账户即可"
          },
          {
            "项目": "本地选项",
            "开发者所述": "Ollama 或兼容 OpenAI 的服务器"
          },
          {
            "项目": "Ollama 设置",
            "开发者所述": "允许附加组件的请求（CORS）"
          },
          {
            "项目": "隐私附加组件",
            "开发者所述": "Thunderbird 153+，64 位"
          },
          {
            "项目": "硬件（Ollama）",
            "开发者所述": "指南：llama3 或 mistral 建议 16 GB 以上内存，GPU 有帮助"
          }
        ],
        "note": "据开发者称，使用 Ollama 时，需在服务器环境变量中加入 OLLAMA_ORIGINS = moz-extension://*，让服务器接受附加组件的请求；服务器位于 localhost 时，Thunderbird 会请求访问所有网站。"
      },
      "setup": {
        "id": "setup",
        "title": "用 Ollama 设置 ThunderAI",
        "content": [
          "**步骤依据开发者的 Ollama 指南。**"
        ],
        "numberedItems": [
          "从 [Thunderbird 附加组件网站](https://addons.thunderbird.net/thunderbird/addon/thunderai/)安装，或使用 [GitHub](https://github.com/micz/ThunderAI/releases) 上的 .xpi 文件。",
          "安装 Ollama，下载模型（如 `ollama pull llama3`），用 `ollama list` 检查。",
          "设置 `OLLAMA_ORIGINS=moz-extension://*` 并重启 Ollama，或在 ThunderAI 中使用权限按钮。",
          "打开设置向导，选择 Ollama API (Local LLM)。",
          "保留默认地址 `http://localhost:11434`，选择模型并点击 Test now。",
          "打开一封邮件，点击工具栏中的 ThunderAI 按钮运行提示词。"
        ],
        "note": "来源：[Ollama 设置指南](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**更快回复。**生成回复草稿，再校对或改写。",
          "**长邮件往来。**总结或翻译邮件。",
          "**整理收件箱。**自动打标签或分类；自动功能需要 API 连接。",
          "**快速调用。**按 Ctrl+Alt+A 搜索并运行提示词，包括自定义的。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**CORS 错误。**未设置 OLLAMA_ORIGINS，或设置后未重启 Ollama。",
          "**模型列表为空。**至少下载一个模型，并确认 Ollama 在运行。",
          "**另一台电脑上的 http:// 服务器。**5.3.1 起会改成 https://；明文 http 仅适用于本机服务器。",
          "**慢模型超时。**在设置中调大 \"Special command timeout (ms)\"。",
          "**旧的 Perplexity 设置。**把连接类型改为 Open Responses API，不会自动切换。"
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "提供方：云端或本地",
        "content": [
          "**开发者的 README 称，你可以把 ThunderAI 连接到云端提供方（ChatGPT、OpenAI、Google Gemini、Claude），也可以用 Ollama 或兼容 OpenAI 的服务器让一切保留在本地。** 你用哪一种，决定邮件文本发往哪里。"
        ],
        "columns": [
          "提供方",
          "开发者所述的文本去向"
        ],
        "rows": [
          {
            "提供方": "ChatGPT 网页",
            "开发者所述的文本去向": "经 ChatGPT 窗口发往 OpenAI；免费账户可用"
          },
          {
            "提供方": "OpenAI API",
            "开发者所述的文本去向": "发往 OpenAI，使用你的 API 密钥"
          },
          {
            "提供方": "Google Gemini API",
            "开发者所述的文本去向": "发往 Google，使用你的 API 密钥"
          },
          {
            "提供方": "Claude API",
            "开发者所述的文本去向": "发往 Anthropic，使用你的 API 密钥"
          },
          {
            "提供方": "Ollama",
            "开发者所述的文本去向": "发往你的 Ollama 服务器，通常是你自己的电脑"
          },
          {
            "提供方": "兼容 OpenAI",
            "开发者所述的文本去向": "发往你配置的服务器；本地或远程"
          }
        ],
        "items": [
          "**本地选项。** 开发者的 Ollama 指南说，采用本地安装时，你的邮件不会离开你的电脑，无需 API 密钥，也不用云服务。其隐私页面补充说，Ollama 服务器如何处理数据取决于它的配置。",
          "**兼容 OpenAI 的服务器。** 开发者称，任何此类服务器都可以，本地或远程均可，例如 LM Studio。它还为 DeepSeek、Grok、Mistral、OpenRouter 提供现成设置；这些是云服务，除非你选择并填入自己的 API 密钥，否则不会向它们发送任何内容。5.3.1 版新增 Open Responses API 连接，内置 Perplexity、OpenRouter、Ollama 和 LM Studio 预设。",
          "**按功能选择。** 开发者称，任何提示词或功能（例如总结或垃圾邮件过滤）都可以使用与全局设置不同的提供方和模型。"
        ],
        "note": "某种配置是否完全本地，取决于你指向的服务器；远程的兼容 OpenAI 地址不是本地。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据去向",
        "content": [
          "**据开发者的隐私政策，ThunderAI 自身不收集数据，没有遥测、分析或跟踪，开发者也收不到你的任何数据；邮件内容只会发送给你选择的 AI 服务。**"
        ],
        "items": [
          "发送的内容：提示词及其使用的数据，例如邮件正文和主题或选中的文本，以及提示词用到时的发件人、收件人和日期等元数据，据开发者称。",
          "自动功能（自动打标签、垃圾邮件过滤、自动总结、自动翻译）在你开启后，会在无需逐封操作的情况下把邮件内容发送给所配置的服务，据开发者称。",
          "开发者称，设置、自定义提示词、API 密钥和保存的结果（摘要、译文、垃圾邮件日志）保留在你的 Thunderbird 配置文件中。",
          "开发者称，API 密钥以明文、未加密的方式保存在附加组件自己的存储中，因此任何能读取你 Thunderbird 配置文件的人都能读到它们。",
          "ChatGPT 网页选项会向 chatgpt.com 注入脚本，据开发者称，这可能让该网站检测到附加组件。",
          "可选的配套附加组件 ThunderAI Privacy 会在请求发出前在你的电脑上替换个人数据，并在回答中还原；据开发者称，它只适用于 API 连接，需要 Thunderbird 153 或更高版本（64 位）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "你的责任：ThunderAI 会发送你让它处理的内容。邮件含有你和他人的个人数据。使用云端提供方时，这些文本会离开你的电脑，并按该提供方的条款处理；使用自己的服务器时，如何存储取决于你的配置。请核对适用于你的往来邮件的规定，尤其是工作、客户或健康相关邮件，并对不希望被处理的邮件关闭自动功能。这不构成法律建议。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "费用",
        "content": [
          "**附加组件本身免费：Thunderbird 附加组件页面不要求付款，代码仓库为 GPL-3.0，开发者只请求自愿捐赠。** 提供方的使用费由你所连接的提供方另行计费。"
        ],
        "columns": [
          "项目",
          "开发者页面所述费用"
        ],
        "rows": [
          {
            "项目": "ThunderAI 附加组件",
            "开发者页面所述费用": "免费；自愿捐赠"
          },
          {
            "项目": "ChatGPT 网页选项",
            "开发者页面所述费用": "免费 ChatGPT 账户即可"
          },
          {
            "项目": "OpenAI、Gemini、Claude API",
            "开发者页面所述费用": "由提供方计费；需要 API 密钥"
          },
          {
            "项目": "Ollama（本地）",
            "开发者页面所述费用": "无需 API 密钥；用自己的硬件"
          }
        ],
        "note": "开发者的 Ollama 指南说，本地配置除硬件外没有其他费用。开发者的页面没有给出附加组件本身的价格，Thunderbird 附加组件页面也未标注需要付费；各提供方的价格由其自行设定。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**Thunderbird 用户**，希望在邮件客户端内而不是单独的聊天窗口里完成回复、总结、翻译或打标签。",
          "**想自己选择提供方的人**，据开发者称，包括本地的 Ollama 或兼容 OpenAI 的服务器。",
          "**管理员**，想按开发者所述通过 Thunderbird Enterprise Policies 预先配置附加组件。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI 与替代方案对比",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "ThunderAI",
            "平台": "Thunderbird 140+",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "在 Thunderbird 内使用云端或本地提供方的附加组件"
          },
          {
            "应用": "[Inbox Zero](/zh/power-local-llm/inbox-zero-review)",
            "平台": "网页、应用、自托管",
            "价格 / 许可证": "免费增值 / AGPL-3.0（含附加条款）",
            "主要区别": "面向 Gmail 和 Outlook 账户的助手"
          },
          {
            "应用": "[Inboxly](/zh/power-local-llm/inboxly-review)",
            "平台": "macOS",
            "价格 / 许可证": "一次性付费 / 闭源",
            "主要区别": "Mac 邮件应用；据开发者称模型在 Mac 上"
          },
          {
            "应用": "[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review)",
            "平台": "网页（自托管）",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "运行在你自己 Cloudflare 账户上的自托管邮件助手"
          }
        ],
        "note": "ThunderAI 是在现有 Thunderbird 邮箱上扩展，其余几款是独立产品，所以它们是相近产品，而不是可直接替换的方案。请在各应用自己的页面确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ThunderAI 是本地 AI 吗？",
            "a": "据开发者称，可以是。ThunderAI 没有自带模型；开发者称你可以用 Ollama 或兼容 OpenAI 的服务器让一切保留在本地，也可以连接云端提供方。因此 PromptQuorum 将其归为混合型。"
          },
          {
            "q": "我的邮件会离开我的电脑吗？",
            "a": "据开发者称，使用 ChatGPT、OpenAI、Gemini 和 Claude 时会；采用本地 Ollama 安装时，你的邮件不会离开你的电脑。远程的兼容 OpenAI 服务器不是本地。"
          },
          {
            "q": "ThunderAI 免费吗？",
            "a": "据开发者的页面和 Thunderbird 附加组件页面，是免费的：附加组件免费且为 GPL-3.0，捐赠自愿。云端 API 提供方对各自的使用量计费。"
          },
          {
            "q": "在 ThunderAI 中使用 ChatGPT API 免费吗？",
            "a": "不免费：OpenAI 按你的 API 密钥收取 API 使用费。附加组件本身免费。开发者称，没有 API 密钥也可以用免费 ChatGPT 账户走 ChatGPT web 选项，或使用本地 Ollama 服务器。"
          },
          {
            "q": "ThunderAI 会收集我的数据吗？",
            "a": "开发者的隐私政策称不会：没有遥测、分析或跟踪，开发者也收不到你的任何数据。邮件内容会发送给你选择的 AI 服务。"
          },
          {
            "q": "它能自动处理邮件吗？",
            "a": "据开发者称可以：自动打标签、垃圾邮件过滤、自动总结和自动翻译，需使用 API 集成并在你开启之后。它们会在无需逐封操作的情况下把邮件内容发送给所选服务，所以对不希望被处理的邮件请保持关闭。"
          },
          {
            "q": "怎样配合 Ollama 使用？",
            "a": "开发者的指南说，在设置中选择 Ollama 集成，输入服务器地址，选择模型并测试连接，并在 Ollama 服务器上允许附加组件的请求。参见[开发者的 Ollama 指南](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)。"
          },
          {
            "q": "我的 API 密钥保存在哪里？",
            "a": "据开发者称，保存在你的 Thunderbird 配置文件中，以明文、未加密的方式存放在附加组件自己的存储里。请保护好配置文件，如果怀疑密钥已泄露，请撤销该密钥。"
          },
          {
            "q": "能在其他邮件客户端里使用吗？",
            "a": "不能。它是 Thunderbird 附加组件，据开发者称需要 Thunderbird 140.0 或更高版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "ThunderAI 适合想在邮件客户端内获得 AI 邮件帮助、并愿意自己选择提供方的 Thunderbird 用户：据开发者称，若希望邮件留在自己的电脑上，可选本地的 Ollama 或兼容 OpenAI 的服务器；如果可以接受，也可选云端提供方。",
          "保留意见：附加组件没有自带模型，云端选项会把邮件内容发送给该提供方，自动功能一旦开启就会处理收到的邮件，据开发者称 API 密钥以未加密方式存放在配置文件中。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[ThunderAI 主页](https://micz.it/thunderbird-addon-thunderai/) — 功能、指南和链接。",
          "[GitHub 仓库](https://github.com/micz/ThunderAI) — README、LICENSE（GPL-3.0）和清单文件。",
          "[发布版本](https://github.com/micz/ThunderAI/releases)和[发布说明](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — 2026 年 12 月 28 日的 5.3.1 版。",
          "[隐私政策](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md)和[隐私页面](https://micz.it/thunderbird-addon-thunderai/privacy/) — 各集成的数据流向。",
          "[权限页面](https://micz.it/thunderbird-addon-thunderai/permissions/) — 每项 Thunderbird 权限的用途。",
          "[Ollama 设置指南](https://micz.it/thunderbird-addon-thunderai/guides/ollama/) — 本地选项及其 CORS 设置。",
          "[Thunderbird 附加组件页面](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — 免费的上架页面及其版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地AI邮件处理：用 Ollama 和 Thunderbird 分类与起草](/zh/power-local-llm/local-llm-email-and-calendar-automation) — 使用本地模型的邮件方案。",
          "[Inbox Zero 评测](/zh/power-local-llm/inbox-zero-review) — 面向 Gmail 和 Outlook 的 AI 助手。",
          "[Inboxly 评测](/zh/power-local-llm/inboxly-review) — 据开发者称模型在 Mac 上的 Mac 邮件应用。",
          "[Agentic Inbox 评测](/zh/power-local-llm/agentic-inbox-review) — 自托管邮件助手。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-pt.webp",
    "title": "Análise do ThunderAI: IA grátis no Thunderbird com Ollama",
    "seoTitle": "Análise do ThunderAI: IA grátis no Thunderbird com Ollama",
    "intro": "O ThunderAI é um complemento gratuito do Thunderbird que, segundo o desenvolvedor, envia seus e-mails ao ChatGPT, Gemini, Claude, Ollama ou a um servidor compatível com OpenAI para responder, resumir, traduzir, etiquetar e classificar mensagens. O desenvolvedor diz que, com Ollama ou um servidor compatível com OpenAI, dá para manter tudo local.",
    "metaDescription": "O ThunderAI é um complemento grátis do Thunderbird para responder, resumir e etiquetar com IA, com Ollama local ou nuvem. Instalação e soluções.",
    "twitterDescription": "Análise do ThunderAI: respostas, resumos e etiquetas com IA no Thunderbird. Com Ollama local, segundo o desenvolvedor, os e-mails ficam no seu computador.",
    "audience": "Usuários do Thunderbird que querem ajuda de IA com e-mails e querem saber, antes de instalar, quais provedores o ThunderAI aceita, para onde vão suas mensagens com cada um, o que o desenvolvedor diz sobre privacidade e quanto custa.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise ThunderAI",
    "targetKeywords": [
      "análise thunderai",
      "complemento ia thunderbird",
      "thunderbird ollama",
      "thunderbird ia local e-mail",
      "thunderai privacidade",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O ThunderAI 5.3.1 (28 de dezembro de 2026) é um complemento grátis GPL-3.0 que leva ao Thunderbird respostas, resumos, traduções e etiquetas com IA e, com uma instalação local do Ollama, seus e-mails nunca saem do seu computador, segundo o desenvolvedor.** Ele não tem modelo próprio: você escolhe ChatGPT, OpenAI, Gemini, Claude, Ollama ou um servidor compatível, e com um provedor na nuvem o texto processado vai para ele.",
    "quickAnswerTop": {
      "pt": {
        "question": "O ThunderAI mantém meus e-mails no meu computador?",
        "answer": "Segundo o desenvolvedor, só se você o conectar a um servidor local. O guia de Ollama do desenvolvedor diz que, com uma instalação local, seus e-mails nunca saem do seu computador; com ChatGPT, OpenAI, Gemini ou Claude, o texto vai para esse provedor.",
        "bullets": [
          "O desenvolvedor diz que o ThunderAI em si não coleta dados, não tem telemetria e não envia ao desenvolvedor nenhum dado seu.",
          "O desenvolvedor diz que envia o conteúdo dos e-mails somente ao serviço de IA que você escolhe e configura.",
          "O desenvolvedor diz que recursos automáticos, como o filtro de spam, enviam o conteúdo dos e-mails a esse serviço sem uma ação separada por mensagem.",
          "O que um provedor na nuvem ou seu próprio servidor faz com o texto é algo que você precisa verificar; isto não é aconselhamento jurídico."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o ThunderAI",
        "anchor": "get-it"
      },
      {
        "label": "Resumo rápido",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o ThunderAI faz",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Como configurar o ThunderAI com Ollama",
        "anchor": "setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Provedores: nuvem ou local",
        "anchor": "data-access"
      },
      {
        "label": "Para onde vão seus dados",
        "anchor": "privacy"
      },
      {
        "label": "Custo",
        "anchor": "pricing"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O ThunderAI é um complemento gratuito do Thunderbird que, segundo o desenvolvedor, usa ChatGPT, Gemini, Claude, Ollama ou um servidor compatível com OpenAI para responder, resumir, traduzir, etiquetar e classificar e-mails."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe o provedor; segundo o desenvolvedor, um servidor local Ollama ou compatível com OpenAI mantém tudo no seu computador, enquanto as opções na nuvem enviam o texto do e-mail a esse provedor."
          }
        ],
        "items": [
          "Híbrido: o desenvolvedor oferece provedores na nuvem e servidores locais; o que você escolher decide para onde vão seus e-mails.",
          "Manutenção: a versão 5.3.1 foi lançada em 28 de dezembro de 2026 e a ramificação principal mudou pela última vez em 28 de dezembro de 2026, então não se aplica aviso de projeto parado.",
          "Licença: GPL-3.0 segundo o repositório; o desenvolvedor publica o código-fonte no GitHub.",
          "Custo: o complemento é gratuito; o desenvolvedor pede doações opcionais, e os provedores de API cobram o próprio uso.",
          "Privacidade: segundo o desenvolvedor, o ThunderAI não tem telemetria e o desenvolvedor não recebe nenhum dado seu; os recursos automáticos enviam e-mails ao serviço que você escolheu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem auditou o ThunderAI. As afirmações sobre privacidade, processamento local e tratamento de dados são do próprio desenvolvedor. E-mails contêm dados pessoais seus e de outras pessoas; com um provedor na nuvem, esse texto sai do seu computador, e o que o provedor faz com ele é você quem deve verificar (não é aconselhamento jurídico). Verifique as regras que se aplicam à sua correspondência, por exemplo a de trabalho ou com clientes."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o ThunderAI",
        "content": [
          "**O ThunderAI é instalado pelo site de complementos do Thunderbird ou como arquivo .xpi do GitHub, e exige o Thunderbird 140.0 ou mais recente.** O código-fonte é público no GitHub sob a licença GPL-3.0."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site oficial (inglês)",
            "Link": "[micz.it/thunderbird-addon-thunderai](https://micz.it/thunderbird-addon-thunderai/)"
          },
          {
            "Item": "Página nos Complementos do Thunderbird",
            "Link": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "Item": "Código-fonte e versões",
            "Link": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "Item": "Guias de configuração",
            "Link": "[micz.it/.../guides](https://micz.it/thunderbird-addon-thunderai/guides/)"
          },
          {
            "Item": "Guia do Ollama",
            "Link": "[micz.it/.../guides/ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "Item": "Página de privacidade",
            "Link": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "Versão analisada: 5.3.1, lançada em 28 de dezembro de 2026 no [GitHub](https://github.com/micz/ThunderAI/releases). A [página nos Complementos do Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) ainda mostrava a 5.3.0 em 1º de janeiro de 2027. O site do desenvolvedor é principalmente em inglês; os guias de configuração também existem em alemão, espanhol, francês, italiano e japonês."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo rápido",
        "columns": [
          "Atributo",
          "ThunderAI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "ThunderAI": "5.3.1"
          },
          {
            "Atributo": "Lançamento",
            "ThunderAI": "28 de dezembro de 2026 (GitHub)"
          },
          {
            "Atributo": "Atividade do repositório",
            "ThunderAI": "Ramificação principal mudou em 19 dez. 2026"
          },
          {
            "Atributo": "Licença",
            "ThunderAI": "GPL-3.0 (arquivo LICENSE do repositório)"
          },
          {
            "Atributo": "Funciona em",
            "ThunderAI": "Thunderbird 140.0 ou mais recente"
          },
          {
            "Atributo": "Processamento",
            "ThunderAI": "Híbrido, segundo o desenvolvedor (ver Provedores)"
          },
          {
            "Atributo": "Modelo de IA",
            "ThunderAI": "Nenhum próprio; você conecta um provedor"
          },
          {
            "Atributo": "Telemetria",
            "ThunderAI": "Nenhuma, segundo a página de privacidade"
          },
          {
            "Atributo": "Preço",
            "ThunderAI": "Grátis; doação opcional (página do desenvolvedor)"
          },
          {
            "Atributo": "Desenvolvedor",
            "ThunderAI": "“Mic” (micz); nenhuma empresa citada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "O que o ThunderAI faz",
        "content": [
          "**Segundo o desenvolvedor, o ThunderAI é um complemento do Thunderbird que traz IA para a caixa de entrada: pode analisar, escrever, corrigir, traduzir, resumir, etiquetar e classificar e-mails, e transformá-los em eventos de calendário ou tarefas.** As ações de calendário e tarefa exigem também o complemento auxiliar ThunderAI Sparks, segundo o desenvolvedor.",
          "O desenvolvedor lista estas ações: responder, revisar, reescrever, resumir, traduzir, adicionar etiquetas, classificar, evento de calendário, tarefa e um “Prompt this” livre. Você pode escrever seus próprios prompts e marcadores de dados e dar a cada prompt seu próprio provedor e modelo.",
          "Com uma integração por API, o desenvolvedor diz que o ThunderAI também pode trabalhar sozinho nos e-mails recebidos: etiquetagem automática, filtro de spam, resumo automático e tradução automática. Rascunhos, modelos, caixa de saída e mensagens enviadas são ignorados, segundo a política de privacidade do desenvolvedor. Um assistente de configuração guia a primeira execução, e administradores podem configurá-lo pelas Enterprise Policies do Thunderbird."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**O ThunderAI exige o Thunderbird 140.0 ou mais recente e um provedor com quem se comunicar, segundo o desenvolvedor.** Para a opção local, você também executa o seu próprio servidor."
        ],
        "columns": [
          "Item",
          "Segundo o desenvolvedor"
        ],
        "rows": [
          {
            "Item": "Thunderbird",
            "Segundo o desenvolvedor": "140.0 ou mais recente"
          },
          {
            "Item": "Opção na nuvem",
            "Segundo o desenvolvedor": "Chave de API da OpenAI, Gemini ou Claude"
          },
          {
            "Item": "Opção ChatGPT web",
            "Segundo o desenvolvedor": "Sem chave de API; conta gratuita serve"
          },
          {
            "Item": "Opção local",
            "Segundo o desenvolvedor": "Ollama ou servidor compatível com OpenAI"
          },
          {
            "Item": "Ajuste do Ollama",
            "Segundo o desenvolvedor": "Permitir requisições do complemento (CORS)"
          },
          {
            "Item": "Complemento de privacidade",
            "Segundo o desenvolvedor": "Thunderbird 153+, 64 bits"
          },
          {
            "Item": "Hardware (Ollama)",
            "Segundo o desenvolvedor": "Guia: 16 GB de RAM ou mais para llama3 ou mistral; GPU ajuda"
          }
        ],
        "note": "Para o Ollama, o desenvolvedor diz que o servidor deve aceitar requisições do complemento adicionando OLLAMA_ORIGINS = moz-extension://* às variáveis de ambiente, e que, com um servidor em localhost, o Thunderbird pede acesso a todos os sites."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o ThunderAI com Ollama",
        "content": [
          "**Os passos seguem o guia do Ollama do desenvolvedor.**"
        ],
        "numberedItems": [
          "Instale o complemento pelos [Complementos do Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) ou o .xpi do [GitHub](https://github.com/micz/ThunderAI/releases).",
          "Instale o Ollama, baixe um modelo (por exemplo `ollama pull llama3`) e confira com `ollama list`.",
          "Defina `OLLAMA_ORIGINS=moz-extension://*` e reinicie o Ollama, ou use o botão de permissão do ThunderAI.",
          "Abra o assistente de configuração e escolha Ollama API (Local LLM).",
          "Mantenha o endereço `http://localhost:11434`, escolha um modelo e clique em Test now.",
          "Abra um e-mail, clique no botão do ThunderAI e execute um prompt."
        ],
        "note": "Fonte: [guia do Ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Responder mais rápido.** Gere uma resposta e depois revise ou reescreva.",
          "**Conversas longas.** Resuma ou traduza uma mensagem.",
          "**Organizar a caixa.** Adicione etiquetas ou classifique; os recursos automáticos pedem conexão por API.",
          "**Acesso rápido.** Ctrl+Alt+A busca e executa prompts, inclusive os seus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Erro de CORS.** OLLAMA_ORIGINS não foi definido ou o Ollama não foi reiniciado.",
          "**Lista de modelos vazia.** Baixe ao menos um modelo e confira se o Ollama está rodando.",
          "**Servidor em outro computador só com http://.** Desde a 5.3.1 ele vira https://; http simples só vale para um servidor neste computador.",
          "**Tempo esgotado com modelo lento.** Aumente \"Special command timeout (ms)\" nas configurações.",
          "**Configuração antiga do Perplexity.** Troque o tipo de conexão para Open Responses API; isso não é automático."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "Provedores: nuvem ou local",
        "content": [
          "**O README do desenvolvedor diz que você pode conectar o ThunderAI a um provedor na nuvem (ChatGPT, OpenAI, Google Gemini, Claude) ou manter tudo local com Ollama ou um servidor compatível com OpenAI.** O que você usar decide para onde vai o texto dos seus e-mails."
        ],
        "columns": [
          "Provedor",
          "Para onde vai o texto, segundo o desenvolvedor"
        ],
        "rows": [
          {
            "Provedor": "ChatGPT web",
            "Para onde vai o texto, segundo o desenvolvedor": "Para a OpenAI, via janela do ChatGPT; conta gratuita serve"
          },
          {
            "Provedor": "API da OpenAI",
            "Para onde vai o texto, segundo o desenvolvedor": "Para a OpenAI, com sua chave de API"
          },
          {
            "Provedor": "API do Google Gemini",
            "Para onde vai o texto, segundo o desenvolvedor": "Para o Google, com sua chave de API"
          },
          {
            "Provedor": "API do Claude",
            "Para onde vai o texto, segundo o desenvolvedor": "Para a Anthropic, com sua chave de API"
          },
          {
            "Provedor": "Ollama",
            "Para onde vai o texto, segundo o desenvolvedor": "Para o seu servidor Ollama, em geral seu computador"
          },
          {
            "Provedor": "Compatível com OpenAI",
            "Para onde vai o texto, segundo o desenvolvedor": "Para o servidor configurado; local ou remoto"
          }
        ],
        "items": [
          "**Opção local.** O guia do Ollama do desenvolvedor diz que, com uma instalação local, seus e-mails nunca saem do seu computador, sem chave de API e sem serviços na nuvem. A página de privacidade acrescenta que como um servidor Ollama trata os dados depende de como ele está configurado.",
          "**Servidores compatíveis com OpenAI.** O desenvolvedor diz que qualquer servidor assim funciona, local ou remoto, como o LM Studio. Ele também oferece configurações prontas para DeepSeek, Grok, Mistral, OpenRouter; são serviços na nuvem, e nada é enviado a eles a menos que você escolha um e informe sua própria chave de API. A versão 5.3.1 acrescenta uma conexão Open Responses API com predefinições para Perplexity, OpenRouter, Ollama e LM Studio.",
          "**Escolha por recurso.** O desenvolvedor diz que qualquer prompt ou recurso, por exemplo Resumir ou o filtro de spam, pode usar um provedor e um modelo diferentes da configuração global."
        ],
        "note": "Se uma configuração é totalmente local depende do servidor para o qual você a aponta; um endereço remoto compatível com OpenAI não é local."
      },
      "privacy": {
        "id": "privacy",
        "title": "Para onde vão seus dados",
        "content": [
          "**Segundo a política de privacidade do desenvolvedor, o ThunderAI não coleta dados para si, não tem telemetria, análise nem rastreamento, e o desenvolvedor não recebe nenhum dado seu; ele envia o conteúdo dos e-mails somente ao serviço de IA que você escolhe.**"
        ],
        "items": [
          "O que é enviado: o prompt mais os dados que ele usa, como corpo e assunto do e-mail ou o texto selecionado, e metadados como remetente, destinatários e data quando o prompt os usa, segundo o desenvolvedor.",
          "Os recursos automáticos (etiquetagem automática, filtro de spam, resumo automático, tradução automática) enviam o conteúdo dos e-mails ao serviço configurado sem uma ação separada por mensagem, depois que você os ativa, segundo o desenvolvedor.",
          "Configurações, prompts próprios, chaves de API e resultados salvos (resumos, traduções, o registro do filtro de spam) ficam no seu perfil do Thunderbird, diz o desenvolvedor.",
          "O desenvolvedor diz que as chaves de API são salvas em texto simples, sem criptografia, no armazenamento próprio do complemento, de modo que quem puder ler os arquivos do seu perfil do Thunderbird pode lê-las.",
          "A opção ChatGPT web injeta um script em chatgpt.com, o que, segundo o desenvolvedor, pode permitir que esse site detecte o complemento.",
          "O complemento auxiliar opcional ThunderAI Privacy substitui dados pessoais no seu computador antes do envio de uma requisição e os restaura na resposta; segundo o desenvolvedor, funciona somente com conexões por API e exige o Thunderbird 153 ou mais recente, de 64 bits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sua responsabilidade: o ThunderAI envia o que você deixa que ele processe. E-mails contêm dados pessoais seus e de outras pessoas. Com um provedor na nuvem, esse texto sai do seu computador e é tratado conforme os termos desse provedor; com seu próprio servidor, como ele é armazenado depende da sua configuração. Verifique as regras que se aplicam à sua correspondência, em especial a de trabalho, de clientes ou relacionada à saúde, e deixe os recursos automáticos desativados para e-mails que você não quer que sejam processados. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Custo",
        "content": [
          "**O complemento em si é gratuito: a página nos Complementos do Thunderbird não exige pagamento, o repositório é GPL-3.0 e o desenvolvedor só pede uma doação opcional.** O uso dos provedores é cobrado à parte pelo provedor que você conectar."
        ],
        "columns": [
          "Item",
          "Custo segundo as páginas do desenvolvedor"
        ],
        "rows": [
          {
            "Item": "Complemento ThunderAI",
            "Custo segundo as páginas do desenvolvedor": "Grátis; doação opcional"
          },
          {
            "Item": "Opção ChatGPT web",
            "Custo segundo as páginas do desenvolvedor": "Funciona com conta gratuita do ChatGPT"
          },
          {
            "Item": "APIs OpenAI, Gemini, Claude",
            "Custo segundo as páginas do desenvolvedor": "Cobradas pelo provedor; chave de API"
          },
          {
            "Item": "Ollama (local)",
            "Custo segundo as páginas do desenvolvedor": "Sem chave de API; seu próprio hardware"
          }
        ],
        "note": "O guia do Ollama do desenvolvedor diz que uma configuração local não tem custos além do seu hardware. As páginas do desenvolvedor não indicam preço para o complemento em si, e a página nos Complementos do Thunderbird não aparece como paga."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários do Thunderbird** que querem respostas, resumos, traduções ou etiquetas dentro do cliente de e-mail, e não em uma janela de chat separada.",
          "**Pessoas que querem escolher o próprio provedor**, inclusive um servidor local Ollama ou compatível com OpenAI, segundo o desenvolvedor.",
          "**Administradores** que querem pré-configurar o complemento pelas Enterprise Policies do Thunderbird, como o desenvolvedor descreve."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "ThunderAI",
            "Plataformas": "Thunderbird 140+",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "Complemento com provedores na nuvem ou locais dentro do Thunderbird"
          },
          {
            "App": "[Inbox Zero](/pt/power-local-llm/inbox-zero-review)",
            "Plataformas": "Web, apps, auto-hospedado",
            "Preço / licença": "Freemium / AGPL-3.0 com termos extras",
            "Diferença principal": "Assistente para contas Gmail e Outlook"
          },
          {
            "App": "[Inboxly](/pt/power-local-llm/inboxly-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Compra única / fechado",
            "Diferença principal": "App de e-mail para Mac; modelos no Mac, segundo o desenvolvedor"
          },
          {
            "App": "[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review)",
            "Plataformas": "Web (auto-hospedado)",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Assistente de e-mail auto-hospedado na sua própria conta Cloudflare"
          }
        ],
        "note": "O ThunderAI amplia uma caixa de entrada do Thunderbird que você já tem, enquanto os outros são produtos independentes; são vizinhos, não substitutos diretos. Confirme o preço, a licença e as plataformas atuais de cada app na página dele."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O ThunderAI é IA local?",
            "a": "Pode ser, segundo o desenvolvedor. O ThunderAI não tem modelo próprio; o desenvolvedor diz que dá para manter tudo local com Ollama ou um servidor compatível com OpenAI, ou conectar um provedor na nuvem. Por isso a PromptQuorum o classifica como híbrido."
          },
          {
            "q": "Meus e-mails saem do meu computador?",
            "a": "Segundo o desenvolvedor, com ChatGPT, OpenAI, Gemini e Claude sim, e com uma instalação local do Ollama seus e-mails nunca saem do seu computador. Um servidor remoto compatível com OpenAI não é local."
          },
          {
            "q": "O ThunderAI é gratuito?",
            "a": "Segundo as páginas do desenvolvedor e a página nos Complementos do Thunderbird, sim: o complemento é gratuito e GPL-3.0, com doações opcionais. Os provedores de API na nuvem cobram o próprio uso."
          },
          {
            "q": "A API do ChatGPT é grátis com o ThunderAI?",
            "a": "Não: a OpenAI cobra o uso da API na sua chave. O complemento é grátis. Sem chave de API, segundo o desenvolvedor, dá para usar a opção ChatGPT web com uma conta gratuita ou um servidor Ollama local."
          },
          {
            "q": "O ThunderAI coleta dados sobre mim?",
            "a": "A política de privacidade do desenvolvedor diz que não: sem telemetria, análise nem rastreamento, e o desenvolvedor não recebe nenhum dado seu. Ele envia o conteúdo dos e-mails ao serviço de IA que você escolhe."
          },
          {
            "q": "Ele pode processar e-mails automaticamente?",
            "a": "Sim, segundo o desenvolvedor: etiquetagem automática, filtro de spam, resumo automático e tradução automática, com uma integração por API e depois que você os ativa. Eles enviam o conteúdo dos e-mails ao serviço escolhido sem uma ação separada por mensagem; deixe-os desativados para e-mails que você não quer que sejam processados."
          },
          {
            "q": "Como uso com o Ollama?",
            "a": "O guia do desenvolvedor diz para escolher a integração do Ollama nas configurações, informar o endereço do servidor, escolher um modelo, testar a conexão e permitir, no servidor Ollama, as requisições do complemento. Veja o [guia do Ollama do desenvolvedor](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
          },
          {
            "q": "Onde ficam salvas minhas chaves de API?",
            "a": "No seu perfil do Thunderbird, segundo o desenvolvedor, em texto simples e sem criptografia no armazenamento próprio do complemento. Proteja o perfil e revogue uma chave se achar que ela foi exposta."
          },
          {
            "q": "Funciona em outros programas de e-mail?",
            "a": "Não. É um complemento do Thunderbird e, segundo o desenvolvedor, exige o Thunderbird 140.0 ou mais recente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ThunderAI serve para usuários do Thunderbird que querem ajuda de IA com e-mails dentro do próprio cliente e estão dispostos a escolher um provedor: um servidor local Ollama ou compatível com OpenAI, se os e-mails devem ficar na própria máquina, segundo o desenvolvedor, ou um provedor na nuvem, se isso for aceitável.",
          "As ressalvas: o complemento não tem modelo próprio, as opções na nuvem enviam o conteúdo dos e-mails a esse provedor, os recursos automáticos processam e-mails recebidos depois de ativados, as chaves de API ficam sem criptografia no perfil segundo o desenvolvedor."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do ThunderAI](https://micz.it/thunderbird-addon-thunderai/) — recursos, guias e links.",
          "[Repositório no GitHub](https://github.com/micz/ThunderAI) — README, LICENSE (GPL-3.0) e manifesto.",
          "[Versões](https://github.com/micz/ThunderAI/releases) e [notas de versão](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — versão 5.3.1 de 28 de dezembro de 2026.",
          "[Política de privacidade](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md) e [página de privacidade](https://micz.it/thunderbird-addon-thunderai/privacy/) — fluxo de dados por integração.",
          "[Página de permissões](https://micz.it/thunderbird-addon-thunderai/permissions/) — para que serve cada permissão do Thunderbird.",
          "[Guia do Ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/) — a opção local e seu ajuste de CORS.",
          "[Página nos Complementos do Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — a página gratuita e sua versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[IA local para e-mail e calendário: triagem sem API na nuvem](/pt/power-local-llm/local-llm-email-and-calendar-automation) — configurações de e-mail com modelo local.",
          "[Análise do Inbox Zero](/pt/power-local-llm/inbox-zero-review) — um assistente de IA para Gmail e Outlook.",
          "[Análise do Inboxly](/pt/power-local-llm/inboxly-review) — um app de e-mail para Mac com modelos no Mac, segundo o desenvolvedor.",
          "[Análise do Agentic Inbox](/pt/power-local-llm/agentic-inbox-review) — um assistente de e-mail auto-hospedado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-ar.webp",
    "title": "مراجعة ThunderAI: ذكاء مجاني لـ Thunderbird مع Ollama",
    "seoTitle": "مراجعة ThunderAI: ذكاء مجاني لـ Thunderbird مع Ollama",
    "intro": "ThunderAI إضافة مجانية لـ Thunderbird ترسل بريدك، بحسب المطوّر، إلى ChatGPT أو Gemini أو Claude أو Ollama أو خادم متوافق مع OpenAI للرد على الرسائل وتلخيصها وترجمتها ووسمها وتصنيفها. ويقول المطوّر إنه يمكنك إبقاء كل شيء محليًا باستخدام Ollama أو خادم متوافق مع OpenAI.",
    "metaDescription": "إضافة ThunderAI المجانية لـ Thunderbird ترد وتلخّص وتوسّم بالذكاء الاصطناعي مع Ollama محليًا أو خدمة سحابية. خطوات الإعداد والتكلفة وحلول الأعطال.",
    "twitterDescription": "مراجعة ThunderAI: ردود وملخصات ووسوم بالذكاء الاصطناعي داخل Thunderbird. مع Ollama محليًا لا تغادر الرسائل حاسوبك وفق المطوّر.",
    "audience": "مستخدمو Thunderbird الذين يريدون مساعدة الذكاء الاصطناعي في البريد ويرغبون قبل التثبيت في معرفة المزوّدين الذين يدعمهم ThunderAI، وإلى أين تذهب رسائلك مع كل منهم، وما يقوله المطوّر عن الخصوصية، وكم تكلّف.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ThunderAI",
    "targetKeywords": [
      "مراجعة thunderai",
      "إضافة ذكاء اصطناعي thunderbird",
      "thunderbird ollama",
      "ذكاء اصطناعي محلي بريد thunderbird",
      "خصوصية thunderai",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1 (28 ديسمبر 2026) إضافة مجانية برخصة GPL-3.0 تجلب الردود والتلخيص والترجمة والوسوم بالذكاء الاصطناعي إلى Thunderbird، ومع تثبيت Ollama محلي لا تغادر رسائلك حاسوبك أبدًا بحسب المطوّر.** وليس لها نموذج خاص: تختار ChatGPT أو OpenAI أو Gemini أو Claude أو Ollama أو خادمًا متوافقًا، ومع مزوّد سحابي يذهب نص البريد الذي تعالجه إليه.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي ThunderAI بريدي على حاسوبي؟",
        "answer": "بحسب المطوّر، فقط إذا ربطته بخادم محلي. يقول دليل Ollama لدى المطوّر إن رسائلك مع التثبيت المحلي لا تغادر حاسوبك أبدًا؛ أما مع ChatGPT أو OpenAI أو Gemini أو Claude فيذهب النص إلى ذلك المزوّد.",
        "bullets": [
          "يقول المطوّر إن ThunderAI نفسه لا يجمع أي بيانات ولا يحتوي على قياس عن بُعد ولا يرسل إلى المطوّر شيئًا من بياناتك.",
          "يقول المطوّر إنه لا يرسل محتوى البريد إلا إلى خدمة الذكاء الاصطناعي التي تختارها وتضبطها.",
          "يقول المطوّر إن الميزات التلقائية، مثل مرشّح الرسائل المزعجة، ترسل محتوى البريد إلى تلك الخدمة دون إجراء منفصل لكل رسالة.",
          "ما يفعله مزوّد سحابي أو خادمك الخاص بالنص أمر عليك التحقق منه؛ وهذا ليس استشارة قانونية."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على ThunderAI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل ThunderAI",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "ما تحتاج إليه",
        "anchor": "requirements"
      },
      {
        "label": "إعداد ThunderAI مع Ollama",
        "anchor": "setup"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "المزوّدون: سحابي أم محلي",
        "anchor": "data-access"
      },
      {
        "label": "إلى أين تذهب بياناتك",
        "anchor": "privacy"
      },
      {
        "label": "التكلفة",
        "anchor": "pricing"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI إضافة مجانية لـ Thunderbird تستخدم، بحسب المطوّر، ChatGPT أو Gemini أو Claude أو Ollama أو خادمًا متوافقًا مع OpenAI للرد على البريد وتلخيصه وترجمته ووسمه وتصنيفه."
          },
          {
            "type": "plain-terms",
            "text": "أنت تختار المزوّد؛ وبحسب المطوّر، فإن خادم Ollama المحلي أو الخادم المتوافق مع OpenAI يُبقي كل شيء على جهازك، بينما ترسل الخيارات السحابية نص البريد إلى ذلك المزوّد."
          }
        ],
        "items": [
          "هجين: يوفّر المطوّر مزوّدين سحابيين وخوادم محلية، والخيار الذي تعتمده يحدد وجهة بريدك.",
          "الصيانة: صدر الإصدار 5.3.1 في 28 ديسمبر 2026 وتغيّر الفرع الرئيسي آخر مرة في 28 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: GPL-3.0 بحسب المستودع؛ وينشر المطوّر الشيفرة المصدرية على GitHub.",
          "التكلفة: الإضافة مجانية؛ ويطلب المطوّر تبرعات اختيارية، ويحاسب مزوّدو واجهات API على استخدامهم.",
          "الخصوصية: بحسب المطوّر، لا يحتوي ThunderAI على قياس عن بُعد ولا يستلم المطوّر شيئًا من بياناتك؛ وترسل الميزات التلقائية البريد إلى الخدمة التي اخترتها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum ThunderAI ولم تختبره ولم تدققه. العبارات المتعلقة بالخصوصية والمعالجة المحلية ومعالجة البيانات هي من المطوّر نفسه. يحتوي البريد على بيانات شخصية تخصك وتخص آخرين؛ ومع مزوّد سحابي يغادر هذا النص حاسوبك، وعليك أنت التحقق مما يفعله المزوّد به (ليست استشارة قانونية). راجع القواعد المطبقة على مراسلاتك، مثل مراسلات العمل أو العملاء."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على ThunderAI",
        "content": [
          "**يُثبَّت ThunderAI من موقع إضافات Thunderbird أو كملف ‎.xpi من GitHub، ويتطلب Thunderbird 140.0 أو أحدث.** والشيفرة المصدرية عامة على GitHub بترخيص GPL-3.0."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع الرسمي (بالإنجليزية)",
            "الرابط": "[micz.it/thunderbird-addon-thunderai](https://micz.it/thunderbird-addon-thunderai/)"
          },
          {
            "البند": "صفحة إضافات Thunderbird",
            "الرابط": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "البند": "الشيفرة والإصدارات",
            "الرابط": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "البند": "أدلة الإعداد",
            "الرابط": "[micz.it/.../guides](https://micz.it/thunderbird-addon-thunderai/guides/)"
          },
          {
            "البند": "دليل Ollama",
            "الرابط": "[micz.it/.../guides/ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "البند": "صفحة الخصوصية",
            "الرابط": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "الإصدار المُراجَع: 5.3.1، صدر في 28 ديسمبر 2026 على [GitHub](https://github.com/micz/ThunderAI/releases). وكانت [صفحة إضافات Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) لا تزال تعرض 5.3.0 في 1 يناير 2027. موقع المطوّر بالإنجليزية غالبًا، وأدلة الإعداد متاحة أيضًا بالألمانية والإسبانية والفرنسية والإيطالية واليابانية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "ThunderAI"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "ThunderAI": "5.3.1"
          },
          {
            "السمة": "تاريخ الصدور",
            "ThunderAI": "28 ديسمبر 2026 (إصدار GitHub)"
          },
          {
            "السمة": "نشاط المستودع",
            "ThunderAI": "تغيّر الفرع الرئيسي في 28 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "ThunderAI": "GPL-3.0 (ملف LICENSE في المستودع)"
          },
          {
            "السمة": "يعمل داخل",
            "ThunderAI": "Thunderbird 140.0 أو أحدث"
          },
          {
            "السمة": "المعالجة",
            "ThunderAI": "هجين بحسب المطوّر (انظر المزوّدين)"
          },
          {
            "السمة": "نموذج الذكاء الاصطناعي",
            "ThunderAI": "لا يملك نموذجًا؛ تربط مزوّدًا"
          },
          {
            "السمة": "القياس عن بُعد",
            "ThunderAI": "لا يوجد، بحسب صفحة خصوصية المطوّر"
          },
          {
            "السمة": "السعر",
            "ThunderAI": "مجاني؛ تبرع اختياري (صفحة المطوّر)"
          },
          {
            "السمة": "المطوّر",
            "ThunderAI": "«Mic» (micz)؛ دون ذكر شركة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "ماذا يفعل ThunderAI",
        "content": [
          "**بحسب المطوّر، ThunderAI إضافة لـ Thunderbird تُدخل الذكاء الاصطناعي إلى صندوق البريد: يمكنها تحليل الرسائل وكتابتها وتصحيحها وترجمتها وتلخيصها ووسمها وتصنيفها، وتحويلها إلى أحداث تقويم أو مهام.** ويقول المطوّر إن إجراءات التقويم والمهام تتطلب أيضًا الإضافة المرافقة ThunderAI Sparks.",
          "يعدّد المطوّر هذه الإجراءات: الرد والتدقيق وإعادة الصياغة والتلخيص والترجمة وإضافة الوسوم والتصنيف وحدث التقويم والمهمة و«Prompt this» الحر. يمكنك كتابة موجّهاتك المخصصة وعناصر البيانات، وإعطاء أي موجّه مزوّده ونموذجه الخاصين.",
          "ومع تكامل عبر API، يقول المطوّر إن ThunderAI يستطيع أيضًا معالجة البريد الوارد تلقائيًا: الوسم التلقائي ومرشّح الرسائل المزعجة والتلخيص التلقائي والترجمة التلقائية. وبحسب سياسة خصوصية المطوّر، تُتجاوز المسودات والقوالب وصندوق الصادر والرسائل المرسلة. ويرشدك معالج إعداد في أول تشغيل، ويمكن للمسؤولين ضبطه عبر Enterprise Policies في Thunderbird."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاج إليه",
        "content": [
          "**يتطلب ThunderAI، بحسب المطوّر، Thunderbird 140.0 أو أحدث ومزوّدًا يتحدث معه.** وللخيار المحلي تشغّل أيضًا خادمك الخاص."
        ],
        "columns": [
          "البند",
          "بحسب المطوّر"
        ],
        "rows": [
          {
            "البند": "Thunderbird",
            "بحسب المطوّر": "140.0 أو أحدث"
          },
          {
            "البند": "الخيار السحابي",
            "بحسب المطوّر": "مفتاح API من OpenAI أو Gemini أو Claude"
          },
          {
            "البند": "خيار ChatGPT عبر الويب",
            "بحسب المطوّر": "دون مفتاح API؛ يكفي حساب مجاني"
          },
          {
            "البند": "الخيار المحلي",
            "بحسب المطوّر": "Ollama أو خادم متوافق مع OpenAI"
          },
          {
            "البند": "إعداد Ollama",
            "بحسب المطوّر": "السماح بطلبات الإضافة (CORS)"
          },
          {
            "البند": "إضافة الخصوصية",
            "بحسب المطوّر": "Thunderbird 153+‎ و64 بت"
          },
          {
            "البند": "العتاد (Ollama)",
            "بحسب المطوّر": "الدليل: 16 GB من الذاكرة أو أكثر لـ llama3 أو mistral؛ وGPU تفيد"
          }
        ],
        "note": "بالنسبة إلى Ollama، يقول المطوّر إنه يجب أن يقبل الخادم طلبات الإضافة بإضافة OLLAMA_ORIGINS = moz-extension://* إلى متغيرات البيئة، وإنه مع خادم على localhost يطلب Thunderbird الوصول إلى كل المواقع."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد ThunderAI مع Ollama",
        "content": [
          "**تتبع الخطوات دليل Ollama لدى المطوّر.**"
        ],
        "numberedItems": [
          "ثبّت الإضافة من [إضافات Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) أو ملف .xpi من [GitHub](https://github.com/micz/ThunderAI/releases).",
          "ثبّت Ollama ونزّل نموذجًا (مثل `ollama pull llama3`) وتحقق بالأمر `ollama list`.",
          "اضبط `OLLAMA_ORIGINS=moz-extension://*` وأعد تشغيل Ollama، أو استخدم زر الإذن في ThunderAI.",
          "افتح معالج الإعداد واختر Ollama API (Local LLM).",
          "أبقِ العنوان `http://localhost:11434` واختر نموذجًا ثم اضغط Test now.",
          "افتح رسالة واضغط زر ThunderAI في شريط الأدوات وشغّل أمرًا."
        ],
        "note": "المصدر: [دليل Ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**رد أسرع.** أنشئ مسودة رد ثم دققها أو أعد صياغتها.",
          "**مراسلات طويلة.** لخّص رسالة أو ترجمها.",
          "**ترتيب البريد.** أضف وسومًا أو صنّف؛ والميزات التلقائية تحتاج إلى اتصال API.",
          "**وصول سريع.** اضغط Ctrl+Alt+A للبحث في الأوامر وتشغيلها، ومنها أوامرك."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**خطأ CORS.** لم يُضبط OLLAMA_ORIGINS أو لم يُعَد تشغيل Ollama بعده.",
          "**قائمة نماذج فارغة.** نزّل نموذجًا واحدًا على الأقل وتأكد من تشغيل Ollama.",
          "**خادم على جهاز آخر عبر http://.** منذ 5.3.1 يُحوَّل إلى https://؛ ولا يعمل http العادي إلا لخادم على هذا الجهاز.",
          "**انتهاء المهلة مع نموذج بطيء.** ارفع قيمة \"Special command timeout (ms)\" في الإعدادات.",
          "**إعداد Perplexity القديم.** غيّر نوع الاتصال إلى Open Responses API؛ فهو لا يتغير تلقائيًا."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "المزوّدون: سحابي أم محلي",
        "content": [
          "**يقول ملف README لدى المطوّر إنه يمكنك ربط ThunderAI بمزوّد سحابي (ChatGPT أو OpenAI أو Google Gemini أو Claude) أو إبقاء كل شيء محليًا مع Ollama أو خادم متوافق مع OpenAI.** وما تستخدمه يحدد إلى أين يُرسل نص بريدك."
        ],
        "columns": [
          "المزوّد",
          "وجهة النص بحسب المطوّر"
        ],
        "rows": [
          {
            "المزوّد": "ChatGPT عبر الويب",
            "وجهة النص بحسب المطوّر": "إلى OpenAI عبر نافذة ChatGPT؛ يكفي حساب مجاني"
          },
          {
            "المزوّد": "واجهة OpenAI",
            "وجهة النص بحسب المطوّر": "إلى OpenAI بمفتاح API الخاص بك"
          },
          {
            "المزوّد": "واجهة Google Gemini",
            "وجهة النص بحسب المطوّر": "إلى Google بمفتاح API الخاص بك"
          },
          {
            "المزوّد": "واجهة Claude",
            "وجهة النص بحسب المطوّر": "إلى Anthropic بمفتاح API الخاص بك"
          },
          {
            "المزوّد": "Ollama",
            "وجهة النص بحسب المطوّر": "إلى خادم Ollama لديك، وغالبًا حاسوبك"
          },
          {
            "المزوّد": "متوافق مع OpenAI",
            "وجهة النص بحسب المطوّر": "إلى الخادم الذي تضبطه؛ محلي أو بعيد"
          }
        ],
        "items": [
          "**الخيار المحلي.** يقول دليل Ollama لدى المطوّر إنه مع التثبيت المحلي لا تغادر رسائلك حاسوبك أبدًا، دون مفتاح API ودون خدمات سحابية. وتضيف صفحة الخصوصية أن طريقة تعامل خادم Ollama مع البيانات تعتمد على كيفية إعداده.",
          "**الخوادم المتوافقة مع OpenAI.** يقول المطوّر إن أي خادم كهذا يعمل، محليًا كان أو بعيدًا، مثل LM Studio. ويقدّم أيضًا إعدادات جاهزة لـ DeepSeek وGrok وMistral وOpenRouter؛ وهذه خدمات سحابية لا يُرسل إليها شيء ما لم تختر إحداها وتدخل مفتاح API الخاص بك. ويضيف الإصدار 5.3.1 اتصال Open Responses API مع إعدادات جاهزة لـ Perplexity وOpenRouter وOllama وLM Studio.",
          "**اختيار لكل ميزة.** يقول المطوّر إن أي موجّه أو ميزة، مثل التلخيص أو مرشّح الرسائل المزعجة، يمكن أن يستخدم مزوّدًا ونموذجًا مختلفين عن الإعداد العام."
        ],
        "note": "وكون الإعداد محليًا بالكامل يعتمد على الخادم الذي توجّهه إليه؛ والعنوان البعيد المتوافق مع OpenAI ليس محليًا."
      },
      "privacy": {
        "id": "privacy",
        "title": "إلى أين تذهب بياناتك",
        "content": [
          "**بحسب سياسة خصوصية المطوّر، لا يجمع ThunderAI بيانات لنفسه، ولا يحتوي على قياس عن بُعد أو تحليلات أو تتبّع، ولا يستلم المطوّر شيئًا من بياناتك؛ ويرسل محتوى البريد فقط إلى خدمة الذكاء الاصطناعي التي تختارها.**"
        ],
        "items": [
          "ما يُرسل: الموجّه مع البيانات التي يستخدمها، مثل نص الرسالة وموضوعها أو النص المحدد، وبيانات وصفية مثل المرسل والمستلمين والتاريخ حين يستخدمها الموجّه، بحسب المطوّر.",
          "ترسل الميزات التلقائية (الوسم التلقائي ومرشّح الرسائل المزعجة والتلخيص التلقائي والترجمة التلقائية) محتوى البريد إلى الخدمة المضبوطة دون إجراء منفصل لكل رسالة، بعد أن تشغّلها، بحسب المطوّر.",
          "تبقى الإعدادات والموجّهات المخصصة ومفاتيح API والنتائج المحفوظة (الملخصات والترجمات وسجل مرشّح الرسائل المزعجة) في ملفك الشخصي في Thunderbird، كما يقول المطوّر.",
          "يقول المطوّر إن مفاتيح API تُحفظ كنص عادي دون تشفير في تخزين الإضافة الخاص، فيستطيع قراءتها كل من يمكنه قراءة ملفات ملفك الشخصي في Thunderbird.",
          "يحقن خيار ChatGPT عبر الويب برنامجًا نصيًا في chatgpt.com، ما قد يتيح لذلك الموقع، بحسب المطوّر، اكتشاف وجود الإضافة.",
          "تستبدل الإضافة المرافقة الاختيارية ThunderAI Privacy البيانات الشخصية على حاسوبك قبل إرسال الطلب وتعيدها في الإجابة؛ وبحسب المطوّر تعمل مع اتصالات API فقط وتتطلب Thunderbird 153 أو أحدث بنظام 64 بت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مسؤوليتك: يرسل ThunderAI ما تسمح له بمعالجته. يحتوي البريد على بيانات شخصية تخصك وتخص آخرين. ومع مزوّد سحابي يغادر هذا النص حاسوبك ويُعالج وفق شروط ذلك المزوّد؛ ومع خادمك الخاص تعتمد طريقة التخزين على إعدادك. راجع القواعد المطبقة على مراسلاتك، خاصة بريد العمل أو العملاء أو البريد المتعلق بالصحة، وأبقِ الميزات التلقائية معطلة للبريد الذي لا تريد معالجته. وهذه ليست استشارة قانونية."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "التكلفة",
        "content": [
          "**الإضافة نفسها مجانية: صفحتها في إضافات Thunderbird لا تشترط الدفع، والمستودع بترخيص GPL-3.0، ولا يطلب المطوّر سوى تبرع اختياري.** أما استخدام المزوّدين فيحاسبك عليه المزوّد الذي تربطه."
        ],
        "columns": [
          "البند",
          "التكلفة بحسب صفحات المطوّر"
        ],
        "rows": [
          {
            "البند": "إضافة ThunderAI",
            "التكلفة بحسب صفحات المطوّر": "مجانية؛ تبرع اختياري"
          },
          {
            "البند": "خيار ChatGPT عبر الويب",
            "التكلفة بحسب صفحات المطوّر": "يعمل بحساب ChatGPT مجاني"
          },
          {
            "البند": "واجهات OpenAI وGemini وClaude",
            "التكلفة بحسب صفحات المطوّر": "يحاسب عليها المزوّد؛ مفتاح API لازم"
          },
          {
            "البند": "Ollama (محلي)",
            "التكلفة بحسب صفحات المطوّر": "دون مفتاح API؛ عتادك الخاص"
          }
        ],
        "note": "يقول دليل Ollama لدى المطوّر إن الإعداد المحلي لا تترتب عليه تكاليف سوى عتادك. ولا تذكر صفحات المطوّر سعرًا للإضافة نفسها، وصفحة إضافات Thunderbird غير معلَّمة بأنها مدفوعة."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Thunderbird** الذين يريدون ردودًا أو ملخصات أو ترجمات أو وسومًا داخل برنامج البريد لا في نافذة دردشة منفصلة.",
          "**من يريدون اختيار مزوّدهم بأنفسهم**، بما في ذلك خادم Ollama محلي أو خادم متوافق مع OpenAI، بحسب المطوّر.",
          "**المسؤولون** الذين يريدون ضبط الإضافة مسبقًا عبر Enterprise Policies في Thunderbird كما يصفها المطوّر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI مقابل البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "ThunderAI",
            "المنصات": "Thunderbird 140+‎",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "إضافة بمزوّدين سحابيين أو محليين داخل Thunderbird"
          },
          {
            "التطبيق": "[Inbox Zero](/ar/power-local-llm/inbox-zero-review)",
            "المنصات": "ويب وتطبيقات واستضافة ذاتية",
            "السعر / الترخيص": "مجاني جزئيًا / AGPL-3.0 بشروط إضافية",
            "الفرق الرئيسي": "مساعد لحسابات Gmail وOutlook"
          },
          {
            "التطبيق": "[Inboxly](/ar/power-local-llm/inboxly-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "دفعة واحدة / مغلق",
            "الفرق الرئيسي": "تطبيق بريد لنظام Mac؛ النماذج على Mac بحسب المطوّر"
          },
          {
            "التطبيق": "[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review)",
            "المنصات": "ويب (استضافة ذاتية)",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "مساعد بريد مستضاف ذاتيًا على حسابك في Cloudflare"
          }
        ],
        "note": "يوسّع ThunderAI صندوق بريد Thunderbird الموجود لديك، بينما الباقي منتجات مستقلة، فهي جيران لا بدائل مباشرة. تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ThunderAI ذكاء اصطناعي محلي؟",
            "a": "يمكن أن يكون كذلك بحسب المطوّر. ليس لـ ThunderAI نموذج خاص به؛ ويقول المطوّر إنه يمكنك إبقاء كل شيء محليًا مع Ollama أو خادم متوافق مع OpenAI، أو ربط مزوّد سحابي. ولذلك تصنّفه PromptQuorum على أنه هجين."
          },
          {
            "q": "هل يغادر بريدي حاسوبي؟",
            "a": "بحسب المطوّر، نعم مع ChatGPT وOpenAI وGemini وClaude، أما مع تثبيت Ollama محلي فلا تغادر رسائلك حاسوبك أبدًا. والخادم البعيد المتوافق مع OpenAI ليس محليًا."
          },
          {
            "q": "هل ThunderAI مجاني؟",
            "a": "بحسب صفحات المطوّر وصفحة إضافات Thunderbird، نعم: الإضافة مجانية وبترخيص GPL-3.0، مع تبرعات اختيارية. ويحاسب مزوّدو واجهات API السحابية على استخدامهم."
          },
          {
            "q": "هل واجهة ChatGPT البرمجية مجانية مع ThunderAI؟",
            "a": "لا: تحاسبك OpenAI على استخدام الواجهة بمفتاحك. الإضافة نفسها مجانية. وبحسب المطوّر يمكنك دون مفتاح استخدام خيار ChatGPT web بحساب مجاني، أو خادم Ollama محلي."
          },
          {
            "q": "هل يجمع ThunderAI بيانات عني؟",
            "a": "تقول سياسة خصوصية المطوّر إنه لا يفعل: لا قياس عن بُعد ولا تحليلات ولا تتبّع، ولا يستلم المطوّر شيئًا من بياناتك. ويرسل محتوى البريد إلى خدمة الذكاء الاصطناعي التي تختارها."
          },
          {
            "q": "هل يستطيع معالجة البريد تلقائيًا؟",
            "a": "نعم بحسب المطوّر: الوسم التلقائي ومرشّح الرسائل المزعجة والتلخيص التلقائي والترجمة التلقائية، مع تكامل عبر API وبعد تشغيلها. وهي ترسل محتوى البريد إلى الخدمة المختارة دون إجراء منفصل لكل رسالة، فأبقِها معطلة للبريد الذي لا تريد معالجته."
          },
          {
            "q": "كيف أستخدمه مع Ollama؟",
            "a": "يقول دليل المطوّر أن تختار تكامل Ollama في الإعدادات، وتدخل عنوان الخادم، وتختار نموذجًا، وتختبر الاتصال، وتسمح على خادم Ollama بطلبات الإضافة. راجع [دليل Ollama لدى المطوّر](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
          },
          {
            "q": "أين تُحفظ مفاتيح API الخاصة بي؟",
            "a": "في ملفك الشخصي في Thunderbird، بحسب المطوّر، كنص عادي دون تشفير في تخزين الإضافة الخاص. احمِ الملف الشخصي وألغِ المفتاح إذا ظننت أنه انكشف."
          },
          {
            "q": "هل يعمل في برامج بريد أخرى؟",
            "a": "لا. إنه إضافة لـ Thunderbird، ويتطلب بحسب المطوّر Thunderbird 140.0 أو أحدث."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب ThunderAI مستخدمي Thunderbird الذين يريدون مساعدة الذكاء الاصطناعي في البريد من داخل برنامج البريد ومستعدين لاختيار مزوّد: خادم Ollama محلي أو متوافق مع OpenAI إن كان البريد يجب أن يبقى على جهازهم بحسب المطوّر، أو مزوّد سحابي إن كان ذلك مقبولًا.",
          "التحفظات: ليس للإضافة نموذج خاص بها، وترسل الخيارات السحابية محتوى البريد إلى ذلك المزوّد، وتعالج الميزات التلقائية البريد الوارد بعد تفعيلها، وتُحفظ مفاتيح API دون تشفير في الملف الشخصي بحسب المطوّر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ ThunderAI](https://micz.it/thunderbird-addon-thunderai/) — الميزات والأدلة والروابط.",
          "[مستودع GitHub](https://github.com/micz/ThunderAI) — README وLICENSE (GPL-3.0) وملف البيان.",
          "[الإصدارات](https://github.com/micz/ThunderAI/releases) و[ملاحظات الإصدار](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — الإصدار 5.3.1 بتاريخ 28 ديسمبر 2026.",
          "[سياسة الخصوصية](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md) و[صفحة الخصوصية](https://micz.it/thunderbird-addon-thunderai/privacy/) — مسار البيانات لكل تكامل.",
          "[صفحة الأذونات](https://micz.it/thunderbird-addon-thunderai/permissions/) — الغرض من كل إذن في Thunderbird.",
          "[دليل Ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/) — الخيار المحلي وإعداد CORS الخاص به.",
          "[صفحة إضافات Thunderbird](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — الصفحة المجانية وإصدارها."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[الذكاء الاصطناعي المحلي للبريد الإلكتروني والتقويم: أتمتة بدون إرسال البيانات إلى السحابة](/ar/power-local-llm/local-llm-email-and-calendar-automation) — إعدادات بريد بنموذج محلي.",
          "[مراجعة Inbox Zero](/ar/power-local-llm/inbox-zero-review) — مساعد ذكاء اصطناعي لـ Gmail وOutlook.",
          "[مراجعة Inboxly](/ar/power-local-llm/inboxly-review) — تطبيق بريد لنظام Mac بنماذج على Mac بحسب مطوّره.",
          "[مراجعة Agentic Inbox](/ar/power-local-llm/agentic-inbox-review) — مساعد بريد مستضاف ذاتيًا.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/thunderai-review-hero-ko.webp",
    "title": "ThunderAI 리뷰: Ollama용 Thunderbird AI",
    "seoTitle": "ThunderAI 리뷰: Ollama용 Thunderbird AI",
    "intro": "ThunderAI는 개발자에 따르면 이메일을 ChatGPT, Gemini, Claude, Ollama 또는 OpenAI 호환 서버로 보내 답장, 요약, 번역, 태그 지정, 분류를 하는 무료 Thunderbird 부가 기능입니다. 개발자는 Ollama나 OpenAI 호환 서버를 쓰면 모든 것을 로컬에 둘 수 있다고 말합니다.",
    "metaDescription": "ThunderAI는 Thunderbird에서 답장, 요약, 태그를 AI로 처리하는 무료 부가 기능입니다. 로컬 Ollama나 클라우드를 고를 수 있습니다. 설정 방법과 문제 해결을 정리했습니다.",
    "twitterDescription": "ThunderAI 리뷰: Thunderbird에서 AI 답장·요약·태그. 개발자에 따르면 로컬 Ollama를 쓰면 메일이 컴퓨터를 떠나지 않습니다.",
    "audience": "이메일에 AI의 도움을 받고 싶은 Thunderbird 사용자로, 설치 전에 ThunderAI가 지원하는 제공자, 제공자별로 메시지가 어디로 가는지, 개발자가 개인정보에 대해 하는 설명, 비용을 알고 싶은 분입니다.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ThunderAI 리뷰",
    "targetKeywords": [
      "thunderai 리뷰",
      "thunderbird ai 부가 기능",
      "thunderbird ollama",
      "thunderbird 로컬 ai 이메일",
      "thunderai 개인정보",
      "thunderbird chatgpt claude gemini"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ThunderAI 5.3.1(2026년 12월 28일)은 AI 답장, 요약, 번역, 태그 기능을 Thunderbird에 넣어 주는 무료 GPL-3.0 부가 기능이며, 개발자에 따르면 로컬 Ollama를 설치해 쓰면 이메일이 컴퓨터를 떠나지 않습니다.** 자체 모델은 없고 ChatGPT, OpenAI, Gemini, Claude, Ollama, 호환 서버 중에서 고르며, 클라우드 제공자를 쓰면 처리한 메일 내용이 해당 제공자로 전송됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "ThunderAI는 이메일을 내 컴퓨터에만 두나요?",
        "answer": "개발자에 따르면 로컬 서버에 연결했을 때만 그렇습니다. 개발자의 Ollama 가이드는 로컬로 설치하면 이메일이 컴퓨터를 떠나지 않는다고 설명하며, ChatGPT, OpenAI, Gemini, Claude를 쓰면 텍스트가 해당 제공자로 전송됩니다.",
        "bullets": [
          "개발자는 ThunderAI 자체가 데이터를 수집하지 않고 원격 분석(텔레메트리)도 없으며, 개발자에게 사용자의 데이터를 보내지 않는다고 말합니다.",
          "개발자는 이메일 내용을 사용자가 선택하고 설정한 AI 서비스로만 보낸다고 말합니다.",
          "개발자는 스팸 필터 같은 자동 기능이 메시지마다 별도 조작 없이 해당 서비스로 이메일 내용을 보낸다고 말합니다.",
          "클라우드 제공자나 직접 운영하는 서버가 텍스트를 어떻게 처리하는지는 직접 확인하셔야 하며, 이는 법률 자문이 아닙니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "ThunderAI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "ThunderAI가 하는 일",
        "anchor": "what-is-thunderai"
      },
      {
        "label": "필요한 것",
        "anchor": "requirements"
      },
      {
        "label": "Ollama로 ThunderAI 설정하기",
        "anchor": "setup"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "제공자: 클라우드 또는 로컬",
        "anchor": "data-access"
      },
      {
        "label": "데이터가 가는 곳",
        "anchor": "privacy"
      },
      {
        "label": "비용",
        "anchor": "pricing"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ThunderAI는 개발자에 따르면 ChatGPT, Gemini, Claude, Ollama 또는 OpenAI 호환 서버를 사용해 이메일에 답장하고 요약, 번역, 태그 지정, 분류를 하는 무료 Thunderbird 부가 기능입니다."
          },
          {
            "type": "plain-terms",
            "text": "제공자는 사용자가 고릅니다. 개발자에 따르면 로컬 Ollama 또는 OpenAI 호환 서버는 모든 것을 내 기기에 두고, 클라우드 옵션은 이메일 텍스트를 해당 제공자로 보냅니다."
          }
        ],
        "items": [
          "하이브리드: 개발자는 클라우드 제공자와 로컬 서버를 모두 제공하며, 선택한 쪽이 이메일의 행선지를 정합니다.",
          "유지보수: 5.3.1 버전은 2026년 12월 28일에 출시되었고 메인 브랜치는 2026년 12월 28일에 마지막으로 변경되어, 중단된 프로젝트 경고는 해당되지 않습니다.",
          "라이선스: 저장소에 따르면 GPL-3.0이며, 개발자는 GitHub에 소스 코드를 공개합니다.",
          "비용: 부가 기능은 무료이고 개발자는 자발적 기부를 요청하며, API 제공자는 각자의 사용량을 청구합니다.",
          "개인정보: 개발자에 따르면 ThunderAI에는 원격 분석이 없고 개발자는 사용자의 데이터를 받지 않습니다. 자동 기능은 선택한 서비스로 이메일을 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 ThunderAI를 설치, 테스트, 감사하지 않았습니다. 개인정보, 로컬 처리, 데이터 처리에 관한 설명은 개발자 본인의 것입니다. 이메일에는 사용자와 다른 사람의 개인 데이터가 들어 있으며, 클라우드 제공자를 쓰면 그 텍스트가 컴퓨터를 떠나고 제공자가 어떻게 처리하는지는 직접 확인하셔야 합니다(법률 자문이 아님). 업무나 고객 서신 등 본인의 이메일에 적용되는 규정도 확인하십시오."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ThunderAI 받기",
        "content": [
          "**ThunderAI는 Thunderbird 부가 기능 사이트에서 설치하거나 GitHub의 .xpi 파일로 설치하며, Thunderbird 140.0 이상이 필요합니다.** 소스 코드는 GitHub에 GPL-3.0으로 공개되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "공식 웹사이트(영어)",
            "링크": "[micz.it/thunderbird-addon-thunderai](https://micz.it/thunderbird-addon-thunderai/)"
          },
          {
            "항목": "Thunderbird 부가 기능 페이지",
            "링크": "[addons.thunderbird.net](https://addons.thunderbird.net/thunderbird/addon/thunderai/)"
          },
          {
            "항목": "소스와 릴리스",
            "링크": "[github.com/micz/ThunderAI](https://github.com/micz/ThunderAI)"
          },
          {
            "항목": "설정 가이드",
            "링크": "[micz.it/.../guides](https://micz.it/thunderbird-addon-thunderai/guides/)"
          },
          {
            "항목": "Ollama 설정 가이드",
            "링크": "[micz.it/.../guides/ollama](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)"
          },
          {
            "항목": "개인정보 페이지",
            "링크": "[micz.it/.../privacy](https://micz.it/thunderbird-addon-thunderai/privacy/)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[CHANGELOG.md](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md)"
          }
        ],
        "note": "검토 버전: 5.3.1, 2026년 12월 28일 [GitHub](https://github.com/micz/ThunderAI/releases) 공개. [Thunderbird 부가 기능 페이지](https://addons.thunderbird.net/thunderbird/addon/thunderai/)는 2027년 1월 1일 기준 아직 5.3.0이었습니다. 개발자 사이트는 대부분 영어이며 설정 가이드는 독일어, 스페인어, 프랑스어, 이탈리아어, 일본어로도 제공됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "ThunderAI"
        ],
        "rows": [
          {
            "항목": "버전",
            "ThunderAI": "5.3.1"
          },
          {
            "항목": "출시일",
            "ThunderAI": "2026년 12월 28일(GitHub 릴리스)"
          },
          {
            "항목": "저장소 활동",
            "ThunderAI": "메인 브랜치 2026년 12월 28일 변경"
          },
          {
            "항목": "라이선스",
            "ThunderAI": "GPL-3.0(저장소 LICENSE 파일)"
          },
          {
            "항목": "실행 환경",
            "ThunderAI": "Thunderbird 140.0 이상"
          },
          {
            "항목": "처리 방식",
            "ThunderAI": "하이브리드, 개발자 설명(제공자 참조)"
          },
          {
            "항목": "AI 모델",
            "ThunderAI": "자체 모델 없음, 제공자를 연결"
          },
          {
            "항목": "원격 분석",
            "ThunderAI": "없음(개발자 개인정보 페이지)"
          },
          {
            "항목": "가격",
            "ThunderAI": "무료, 자발적 기부(개발자 페이지)"
          },
          {
            "항목": "개발자",
            "ThunderAI": "\"Mic\"(micz), 회사 언급 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunderai",
        "title": "ThunderAI가 하는 일",
        "content": [
          "**개발자에 따르면 ThunderAI는 편지함에 AI를 가져오는 Thunderbird 부가 기능으로, 이메일을 분석, 작성, 교정, 번역, 요약, 태그 지정, 분류하고 캘린더 일정이나 작업으로 바꿀 수 있습니다.** 개발자에 따르면 캘린더와 작업 기능에는 보조 부가 기능인 ThunderAI Sparks도 필요합니다.",
          "개발자가 나열한 기능은 답장, 교정, 다시 쓰기, 요약, 번역, 태그 추가, 분류, 캘린더 일정, 작업, 자유 입력 \"Prompt this\"입니다. 직접 만든 프롬프트와 데이터 자리표시자를 쓸 수 있고, 프롬프트마다 별도의 제공자와 모델을 지정할 수 있습니다.",
          "개발자에 따르면 API 연동을 쓰면 ThunderAI가 들어오는 메일도 스스로 처리할 수 있습니다(자동 태그 지정, 스팸 필터, 자동 요약, 자동 번역). 개발자의 개인정보 처리방침에 따르면 임시 보관함, 템플릿, 보낼 편지함, 보낸 메시지는 건너뜁니다. 첫 실행 때는 설정 마법사가 안내하며, 관리자는 Thunderbird Enterprise Policies로 설정할 수 있습니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 것",
        "content": [
          "**개발자에 따르면 ThunderAI에는 Thunderbird 140.0 이상과 연결할 제공자가 필요합니다.** 로컬 옵션을 쓰려면 직접 서버도 운영해야 합니다."
        ],
        "columns": [
          "항목",
          "개발자 설명"
        ],
        "rows": [
          {
            "항목": "Thunderbird",
            "개발자 설명": "140.0 이상"
          },
          {
            "항목": "클라우드 옵션",
            "개발자 설명": "OpenAI, Gemini, Claude API 키"
          },
          {
            "항목": "ChatGPT 웹 옵션",
            "개발자 설명": "API 키 불필요, 무료 계정 가능"
          },
          {
            "항목": "로컬 옵션",
            "개발자 설명": "Ollama 또는 OpenAI 호환 서버"
          },
          {
            "항목": "Ollama 설정",
            "개발자 설명": "부가 기능의 요청 허용(CORS)"
          },
          {
            "항목": "개인정보 보호 부가 기능",
            "개발자 설명": "Thunderbird 153 이상, 64비트"
          },
          {
            "항목": "하드웨어(Ollama)",
            "개발자 설명": "가이드: llama3·mistral은 RAM 16GB 이상, GPU가 도움"
          }
        ],
        "note": "개발자에 따르면 Ollama를 쓰려면 서버 환경 변수에 OLLAMA_ORIGINS = moz-extension://*를 추가해 부가 기능의 요청을 받아야 하며, 서버가 localhost에 있으면 Thunderbird가 모든 웹사이트에 대한 접근을 요청합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Ollama로 ThunderAI 설정하기",
        "content": [
          "**개발자의 Ollama 가이드를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "[Thunderbird 부가 기능](https://addons.thunderbird.net/thunderbird/addon/thunderai/)에서 설치하거나 [GitHub](https://github.com/micz/ThunderAI/releases)의 .xpi를 사용합니다.",
          "Ollama를 설치하고 모델을 받은 뒤(예: `ollama pull llama3`) `ollama list`로 확인합니다.",
          "`OLLAMA_ORIGINS=moz-extension://*`를 설정하고 Ollama를 다시 시작하거나, ThunderAI의 권한 버튼을 사용합니다.",
          "설정 마법사를 열고 Ollama API (Local LLM)를 선택합니다.",
          "기본 주소 `http://localhost:11434`를 두고 모델을 고른 뒤 Test now를 누릅니다.",
          "메일을 열고 도구 모음의 ThunderAI 버튼을 눌러 프롬프트를 실행합니다."
        ],
        "note": "출처: [Ollama 설정 가이드](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**빠른 답장.** 답장 초안을 만들고 교정하거나 다시 씁니다.",
          "**긴 메일.** 메시지를 요약하거나 번역합니다.",
          "**받은편지함 정리.** 태그를 붙이거나 분류합니다. 자동 기능에는 API 연결이 필요합니다.",
          "**빠른 실행.** Ctrl+Alt+A로 직접 만든 프롬프트까지 검색해 실행합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**CORS 오류.** OLLAMA_ORIGINS를 설정하지 않았거나 설정 후 Ollama를 다시 시작하지 않았습니다.",
          "**빈 모델 목록.** 모델을 하나 이상 받고 Ollama가 실행 중인지 확인합니다.",
          "**다른 컴퓨터의 http:// 서버.** 5.3.1부터 https://로 바뀝니다. 평문 http는 이 컴퓨터의 서버에만 됩니다.",
          "**느린 모델의 시간 초과.** 설정의 \"Special command timeout (ms)\" 값을 늘립니다.",
          "**예전 Perplexity 설정.** 연결 방식을 Open Responses API로 바꿉니다. 자동으로 바뀌지 않습니다."
        ]
      },
      "dataAccess": {
        "id": "data-access",
        "title": "제공자: 클라우드 또는 로컬",
        "content": [
          "**개발자의 README는 ThunderAI를 클라우드 제공자(ChatGPT, OpenAI, Google Gemini, Claude)에 연결하거나, Ollama 또는 OpenAI 호환 서버로 모든 것을 로컬에 둘 수 있다고 설명합니다.** 어느 쪽을 쓰느냐가 이메일 텍스트의 전송처를 정합니다."
        ],
        "columns": [
          "제공자",
          "개발자 설명상 텍스트 전송처"
        ],
        "rows": [
          {
            "제공자": "ChatGPT 웹",
            "개발자 설명상 텍스트 전송처": "ChatGPT 창을 통해 OpenAI로, 무료 계정 가능"
          },
          {
            "제공자": "OpenAI API",
            "개발자 설명상 텍스트 전송처": "본인 API 키로 OpenAI에"
          },
          {
            "제공자": "Google Gemini API",
            "개발자 설명상 텍스트 전송처": "본인 API 키로 Google에"
          },
          {
            "제공자": "Claude API",
            "개발자 설명상 텍스트 전송처": "본인 API 키로 Anthropic에"
          },
          {
            "제공자": "Ollama",
            "개발자 설명상 텍스트 전송처": "본인의 Ollama 서버, 보통 내 컴퓨터"
          },
          {
            "제공자": "OpenAI 호환",
            "개발자 설명상 텍스트 전송처": "설정한 서버, 로컬 또는 원격"
          }
        ],
        "items": [
          "**로컬 옵션.** 개발자의 Ollama 가이드는 로컬로 설치하면 이메일이 컴퓨터를 떠나지 않으며 API 키도 클라우드 서비스도 필요 없다고 설명합니다. 개인정보 페이지는 Ollama 서버가 데이터를 처리하는 방식은 서버 설정에 달려 있다고 덧붙입니다.",
          "**OpenAI 호환 서버.** 개발자는 LM Studio처럼 로컬이든 원격이든 이런 서버라면 모두 쓸 수 있다고 말합니다. DeepSeek, Grok, Mistral, OpenRouter용 기본 설정도 제공하는데, 이들은 클라우드 서비스이며 하나를 선택하고 본인의 API 키를 입력하지 않으면 아무것도 전송되지 않습니다. 5.3.1 버전에는 Perplexity, OpenRouter, Ollama, LM Studio 프리셋이 있는 Open Responses API 연결이 추가되었습니다.",
          "**기능별 선택.** 개발자에 따르면 요약이나 스팸 필터 등 어떤 프롬프트나 기능도 전역 설정과 다른 제공자와 모델을 쓸 수 있습니다."
        ],
        "note": "설정이 완전히 로컬인지는 연결하는 서버에 달려 있으며, 원격 OpenAI 호환 주소는 로컬이 아닙니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터가 가는 곳",
        "content": [
          "**개발자의 개인정보 처리방침에 따르면 ThunderAI는 자체적으로 데이터를 수집하지 않고, 원격 분석·분석 도구·추적이 없으며, 개발자는 사용자의 데이터를 받지 않습니다. 이메일 내용은 사용자가 선택한 AI 서비스로만 전송됩니다.**"
        ],
        "items": [
          "전송되는 내용: 프롬프트와 그것이 사용하는 데이터(이메일 본문과 제목 또는 선택한 텍스트, 프롬프트가 사용할 때의 보낸 사람·받는 사람·날짜 같은 메타데이터). 개발자 설명입니다.",
          "자동 기능(자동 태그 지정, 스팸 필터, 자동 요약, 자동 번역)은 켜면 메시지마다 별도 조작 없이 설정한 서비스로 이메일 내용을 보냅니다. 개발자 설명입니다.",
          "설정, 직접 만든 프롬프트, API 키, 저장된 결과(요약, 번역, 스팸 필터 기록)는 Thunderbird 프로필에 남는다고 개발자는 말합니다.",
          "개발자는 API 키가 암호화되지 않은 평문으로 부가 기능 전용 저장소에 저장되므로, Thunderbird 프로필 파일을 읽을 수 있는 사람은 키를 읽을 수 있다고 말합니다.",
          "ChatGPT 웹 옵션은 chatgpt.com에 스크립트를 주입하며, 개발자에 따르면 이 때문에 해당 사이트가 부가 기능을 감지할 수 있습니다.",
          "선택 사항인 보조 부가 기능 ThunderAI Privacy는 요청을 보내기 전에 컴퓨터에서 개인 데이터를 대체하고 답변에서 복원합니다. 개발자에 따르면 API 연결에서만 작동하며 Thunderbird 153 이상(64비트)이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사용자의 책임: ThunderAI는 사용자가 처리하도록 한 내용을 전송합니다. 이메일에는 사용자와 다른 사람의 개인 데이터가 들어 있습니다. 클라우드 제공자를 쓰면 그 텍스트가 컴퓨터를 떠나 제공자의 약관에 따라 처리되며, 직접 운영하는 서버에서는 저장 방식이 설정에 달려 있습니다. 특히 업무, 고객, 건강 관련 이메일에 적용되는 규정을 확인하고, 처리되기를 원하지 않는 메일에는 자동 기능을 끄십시오. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "비용",
        "content": [
          "**부가 기능 자체는 무료입니다. Thunderbird 부가 기능 페이지는 결제를 요구하지 않고, 저장소는 GPL-3.0이며, 개발자는 자발적 기부만 요청합니다.** 제공자 사용료는 연결한 제공자가 별도로 청구합니다."
        ],
        "columns": [
          "항목",
          "개발자 페이지상 비용"
        ],
        "rows": [
          {
            "항목": "ThunderAI 부가 기능",
            "개발자 페이지상 비용": "무료, 자발적 기부"
          },
          {
            "항목": "ChatGPT 웹 옵션",
            "개발자 페이지상 비용": "무료 ChatGPT 계정으로 작동"
          },
          {
            "항목": "OpenAI, Gemini, Claude API",
            "개발자 페이지상 비용": "제공자가 청구, API 키 필요"
          },
          {
            "항목": "Ollama(로컬)",
            "개발자 페이지상 비용": "API 키 불필요, 본인 하드웨어"
          }
        ],
        "note": "개발자의 Ollama 가이드는 로컬 구성에는 하드웨어 외의 비용이 없다고 설명합니다. 개발자 페이지에는 부가 기능 자체의 가격이 없고 Thunderbird 부가 기능 페이지도 유료로 표시되어 있지 않습니다."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**Thunderbird 사용자** 중 별도 채팅 창이 아니라 메일 프로그램 안에서 답장, 요약, 번역, 태그 지정을 하고 싶은 분.",
          "**제공자를 직접 고르고 싶은 분.** 개발자에 따르면 로컬 Ollama나 OpenAI 호환 서버도 선택할 수 있습니다.",
          "**관리자** 중 개발자가 설명한 대로 Thunderbird Enterprise Policies로 부가 기능을 미리 설정하고 싶은 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ThunderAI와 대안 비교",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "ThunderAI",
            "플랫폼": "Thunderbird 140+",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "Thunderbird 안에서 클라우드 또는 로컬 제공자를 쓰는 부가 기능"
          },
          {
            "앱": "[Inbox Zero](/ko/power-local-llm/inbox-zero-review)",
            "플랫폼": "웹, 앱, 셀프 호스팅",
            "가격 / 라이선스": "프리미엄 / AGPL-3.0과 추가 조건",
            "주요 차이": "Gmail과 Outlook 계정용 어시스턴트"
          },
          {
            "앱": "[Inboxly](/ko/power-local-llm/inboxly-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "1회 구매 / 비공개",
            "주요 차이": "Mac용 메일 앱, 개발자에 따르면 모델은 Mac에서 실행"
          },
          {
            "앱": "[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review)",
            "플랫폼": "웹(셀프 호스팅)",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "본인 Cloudflare 계정에서 운영하는 셀프 호스팅 이메일 어시스턴트"
          }
        ],
        "note": "ThunderAI는 기존 Thunderbird 편지함을 확장하는 것이고 나머지는 독립된 제품이어서, 직접 대체재가 아니라 이웃한 제품입니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ThunderAI는 로컬 AI인가요?",
            "a": "개발자에 따르면 그럴 수 있습니다. ThunderAI에는 자체 모델이 없으며, 개발자는 Ollama나 OpenAI 호환 서버로 모든 것을 로컬에 둘 수 있고 클라우드 제공자도 연결할 수 있다고 말합니다. 그래서 PromptQuorum은 하이브리드로 분류합니다."
          },
          {
            "q": "이메일이 내 컴퓨터를 떠나나요?",
            "a": "개발자에 따르면 ChatGPT, OpenAI, Gemini, Claude에서는 떠나고, 로컬 Ollama 설치에서는 이메일이 컴퓨터를 떠나지 않습니다. 원격 OpenAI 호환 서버는 로컬이 아닙니다."
          },
          {
            "q": "ThunderAI는 무료인가요?",
            "a": "개발자 페이지와 Thunderbird 부가 기능 페이지에 따르면 그렇습니다. 부가 기능은 무료이고 GPL-3.0이며 기부는 자발적입니다. 클라우드 API 제공자는 각자의 사용량을 청구합니다."
          },
          {
            "q": "ThunderAI에서 ChatGPT API는 무료입니까?",
            "a": "아닙니다. API 사용료는 API 키 기준으로 OpenAI가 청구합니다. 부가 기능 자체는 무료입니다. 개발자에 따르면 API 키 없이도 무료 ChatGPT 계정의 ChatGPT web 옵션이나 로컬 Ollama 서버를 쓸 수 있습니다."
          },
          {
            "q": "ThunderAI가 제 데이터를 수집하나요?",
            "a": "개발자의 개인정보 처리방침은 수집하지 않는다고 말합니다. 원격 분석, 분석 도구, 추적이 없고 개발자는 사용자의 데이터를 받지 않습니다. 이메일 내용은 선택한 AI 서비스로 전송됩니다."
          },
          {
            "q": "메일을 자동으로 처리할 수 있나요?",
            "a": "개발자에 따르면 가능합니다. API 연동을 쓰고 켜면 자동 태그 지정, 스팸 필터, 자동 요약, 자동 번역이 동작합니다. 메시지마다 별도 조작 없이 선택한 서비스로 이메일 내용을 보내므로, 처리되기를 원하지 않는 메일에는 꺼 두십시오."
          },
          {
            "q": "Ollama와 함께 쓰려면 어떻게 하나요?",
            "a": "개발자의 가이드는 설정에서 Ollama 연동을 선택하고 서버 주소를 입력한 뒤 모델을 고르고 연결을 테스트하며, Ollama 서버에서 부가 기능의 요청을 허용하라고 안내합니다. [개발자의 Ollama 가이드](https://micz.it/thunderbird-addon-thunderai/guides/ollama/)를 참고하십시오."
          },
          {
            "q": "API 키는 어디에 저장되나요?",
            "a": "개발자에 따르면 Thunderbird 프로필 안의 부가 기능 전용 저장소에 암호화되지 않은 평문으로 저장됩니다. 프로필을 보호하고, 키가 노출되었다고 의심되면 키를 폐기하십시오."
          },
          {
            "q": "다른 메일 프로그램에서도 작동하나요?",
            "a": "아니요. Thunderbird 부가 기능이며, 개발자에 따르면 Thunderbird 140.0 이상이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "ThunderAI는 메일 프로그램 안에서 이메일에 AI의 도움을 받고 싶고 제공자를 직접 고를 의향이 있는 Thunderbird 사용자에게 어울립니다. 개발자에 따르면 메일을 내 기기에 두고 싶다면 로컬 Ollama 또는 OpenAI 호환 서버를, 괜찮다면 클라우드 제공자를 선택할 수 있습니다.",
          "유의할 점: 부가 기능에는 자체 모델이 없고, 클라우드 옵션은 이메일 내용을 그 제공자로 보내며, 자동 기능은 켜면 수신 메일을 처리하고, 개발자에 따르면 API 키는 프로필에 암호화되지 않은 채 저장됩니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[ThunderAI 홈페이지](https://micz.it/thunderbird-addon-thunderai/) — 기능, 가이드, 링크.",
          "[GitHub 저장소](https://github.com/micz/ThunderAI) — README, LICENSE(GPL-3.0), 매니페스트.",
          "[릴리스](https://github.com/micz/ThunderAI/releases)와 [릴리스 노트](https://github.com/micz/ThunderAI/blob/main/CHANGELOG.md) — 2026년 12월 28일의 5.3.1 버전.",
          "[개인정보 처리방침](https://github.com/micz/ThunderAI/blob/main/PRIVACY.md)과 [개인정보 페이지](https://micz.it/thunderbird-addon-thunderai/privacy/) — 연동별 데이터 흐름.",
          "[권한 페이지](https://micz.it/thunderbird-addon-thunderai/permissions/) — Thunderbird 권한별 용도.",
          "[Ollama 설정 가이드](https://micz.it/thunderbird-addon-thunderai/guides/ollama/) — 로컬 옵션과 CORS 설정.",
          "[Thunderbird 부가 기능 페이지](https://addons.thunderbird.net/thunderbird/addon/thunderai/) — 무료 등록 페이지와 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM으로 이메일·캘린더 자동화: 클라우드 API 없이 처리하기](/ko/power-local-llm/local-llm-email-and-calendar-automation) — 로컬 모델을 쓰는 이메일 구성.",
          "[Inbox Zero 리뷰](/ko/power-local-llm/inbox-zero-review) — Gmail과 Outlook용 AI 어시스턴트.",
          "[Inboxly 리뷰](/ko/power-local-llm/inboxly-review) — 개발자에 따르면 모델이 Mac에서 실행되는 Mac용 메일 앱.",
          "[Agentic Inbox 리뷰](/ko/power-local-llm/agentic-inbox-review) — 셀프 호스팅 이메일 어시스턴트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
