// Resident Review: features that need iOS 27 or a 12 GB iPhone, data flow and unverified claims (FeatureAppPost)
// Slug: resident-review
// Companion to: pocketpal-ai-review, off-grid-ai-review, private-llm-review
// Sources (all read 2026-12-26, no hands-on testing): getresident.app (home incl. FAQ, /privacy/ updated 2026-11-16), App Store listing id6837012938
// (iTunes lookup: v1.0, currentVersionReleaseDate 2026-12-02, 52.7 MB, iOS 18.0+, free, no IAP listed, label "Data Not Collected"), github.com/jflick58/resident
// (README, LICENSE = Apache 2.0, release v1.0 published 2026-12-04, PR #6 "render svg and html visuals in chat" merged 2026-12-18, last default-branch commit 2026-12-20 = test data only).
// Seller is an individual developer (not named in the text); privacy page gives no address or country: no HQ flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://getresident.app",
    "nugget": {
      "angle": "a local AI agent that opens pull requests",
      "fact": "With GitHub connected, Resident can clone a repository, change code and open a pull request for review, per its maker.",
      "sourceUrl": "https://getresident.app",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident Review: Local AI Agent That Opens Pull Requests",
    "seoTitle": "Resident Review: Local AI Agent That Opens Pull Requests",
    "intro": "Resident is an open-source iPhone and iPad app that, per its maker, runs small AI models on the device and gives them tools such as web search, file editing and connectors.",
    "metaDescription": "Resident review: free Apache 2.0 iPhone app that gives small on-device models tools; per its maker it can even open GitHub pull requests.",
    "twitterDescription": "Resident review: an iPhone agent on local models that can edit files and open pull requests, per its maker. Setup, models and requirements.",
    "audience": "People who want to know whether Resident runs local AI models and agent tools on an iPhone, which features need newer iOS versions or more memory, what can leave the device, and which claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resident review",
    "targetKeywords": [
      "resident review",
      "resident fully local ai agent",
      "getresident.app",
      "resident iphone ai agent",
      "resident local ai ios",
      "resident apache 2.0 app",
      "resident shortcuts agent"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident is a free iPhone and iPad agent that runs a small model on the device and, with GitHub connected, can change code and open a pull request for you to review, according to its maker.** Version 1.0 (2 December 2026) is licensed under Apache 2.0.",
    "quickAnswerTop": {
      "en": {
        "question": "What does Resident need to run?",
        "answer": "iOS or iPadOS 18 or later. Per the maker, larger models need more memory, the Shortcuts action needs iOS 27, the built-in Apple Intelligence model needs iOS 26 and a supported device, and the 27-billion-parameter model needs 12 GB.",
        "bullets": [
          "The app is free on the App Store, 52.7 MB, and models are downloaded separately; the recommended one is about 1.3 GB.",
          "Per the maker, a web search, a page request or a connected service receives data only when you switch that tool on.",
          "The source code is public on GitHub under Apache 2.0.",
          "The maker says the app is not as good as Claude Code or Codex, because phone models are far smaller."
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
        "label": "Before You Install Resident",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Resident?",
        "anchor": "what-is-resident"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Resident",
        "anchor": "setup"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Competitors and Alternatives",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident is an iPhone and iPad app that runs small open models on the device and lets them search the web, edit files, run code and use connected services."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, download a model such as LFM3 1.7B and ask it to do tasks in steps; per the maker, conversation data stays on the phone unless a tool you enabled sends it."
          }
        ],
        "items": [
          "Maintenance: App Store version 1.0 of 2 December 2026, GitHub release v1.0 of 4 December, latest commit 20 December; no stale-project warning applies.",
          "Price and license: free on the App Store, with no in-app purchases listed, and Apache 2.0 on GitHub.",
          "Limits: the Shortcuts action needs iOS 27 and the 27B model needs a 12 GB iPhone, per the maker.",
          "Maker: the App Store seller is an individual developer, and the privacy page names no company address or country, so no headquarters flag is shown."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Resident. Speed, quality and privacy statements below are the maker’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Resident",
        "content": "**Resident is free and open source, but some headline features need iOS 27 or a 12 GB iPhone, and its test results come from its own suite.**",
        "items": [
          "What the website does not lead with: the [FAQ](https://getresident.app) says the Shortcuts action needs iOS 27, Apple Intelligence needs iOS 26 and a supported device, and the 27B model needs 12 GB; the site’s result of 382 of 398 test cases comes from a suite whose services are simulated, as the site itself notes.",
          "Known limits: the maker says a small model can make mistakes and is far below the models behind Claude Code or Codex; the store lists English only, the age rating is 16+ with “Unrestricted Web Access”, and the App Store build (1.0, 2 December 2026) is older than the repository’s latest changes.",
          "Be careful: per the [privacy page](https://getresident.app/privacy/), a web search sends its search terms, reading a page requests its address, a connector receives what a tool call asks for, and a server you add, such as Ollama, receives your chat; each of the first three has a switch in every agent.",
          "Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Off Grid](/power-local-llm/off-grid-ai-review) or [Private LLM](/power-local-llm/private-llm-review).",
          "What this page adds: version, memory and data-flow limits from the store page, privacy page and repository in one place."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "What Is Resident?",
        "content": [
          "**Resident is an iPhone and iPad app that, per its maker, runs open models with MLX on the device and wraps them in an agent harness.** The site lists tools to list, search, read and edit files in a folder visible in the Files app, a JavaScript sandbox with no network, web search and page reading, saved skills, memory, calendar and reminders access, and connectors for GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face and any MCP server.",
          "The project is published on [GitHub](https://github.com/jflick58/resident) and on [getresident.app](https://getresident.app). The site’s author writes that they made the app because other phone apps offered few tools or did not help small models use them. The store lists the app for iPhone and iPad and also shows Mac (Apple M1 or later) and Apple Vision compatibility; the site says “Made for iPhone and iPad”."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Resident is installed from the App Store, or built from source with Xcode.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "iPhone and iPad",
            "How to get it": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "Option": "Website",
            "How to get it": "[getresident.app](https://getresident.app)"
          },
          {
            "Option": "Privacy page",
            "How to get it": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "Version reviewed: 1.0, released on the App Store on 2 December 2026 (Apple’s lookup data). The latest commit on GitHub at the time of checking is dated 20 December 2026. The app is free, 52.7 MB and needs iOS or iPadOS 18.0 or later; no in-app purchases were listed. Building from source needs a Mac with Xcode and a real iPhone, per the README."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Resident",
        "content": [
          "**The App Store route needs no account, per the maker.**"
        ],
        "numberedItems": [
          "Install Resident from the App Store on an iPhone or iPad with iOS 18 or later.",
          "Download a model; the maker recommends starting with LFM3 1.7B (about 1.3 GB on a recent iPhone).",
          "Pick the Assistant or Coder agent, or write your own, and set the switch for each tool.",
          "Connect a service such as GitHub by signing in on the service’s own page.",
          "On iOS 27, add the Ask Resident action in Shortcuts if you want to run the agent with the app closed."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**The app runs on iOS 18 and later, while several features and the largest models need newer software or more memory.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "iOS or iPadOS 18.0 or later; the store also lists macOS 15 with an Apple M1 chip or later, and visionOS 2.0"
          },
          {
            "Item": "Shortcuts action",
            "What the sources say": "Needs iOS 27, per the maker"
          },
          {
            "Item": "Apple Intelligence model",
            "What the sources say": "Needs iOS 26 and a device that supports it"
          },
          {
            "Item": "Memory for big models",
            "What the sources say": "The 27B model needs 12 GB; larger models need a recent device with more memory, and the app checks fit before a download"
          },
          {
            "Item": "Download size",
            "What the sources say": "Recommended model about 1.3 GB on a recent iPhone and under 1 GB on an older one; the app itself is 52.7 MB"
          },
          {
            "Item": "Language",
            "What the sources say": "The store lists English only"
          }
        ],
        "note": "The maker reports about 65 tokens a second for LFM3 1.7B (6-bit) and 7 to 10 for the 27B model on an iPhone Duo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Models run on the device with MLX; you can also point the app at your own server.**"
        ],
        "items": [
          "**LFM3 (Liquid AI):** small and quick; the maker’s recommended start.",
          "**Bonsai 2 (PrismML):** larger models that see images; the 27B needs 12 GB.",
          "**Qwen 3.5 and Gemma 4:** tested models offered in the app.",
          "**Apple Intelligence:** nothing to download, where the device supports it.",
          "**Any MLX model from Hugging Face** by link, or a server you run such as Ollama or LM Studio."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the maker’s website, store text or repository.**"
        ],
        "items": [
          "**Models.** LFM3 (Liquid AI), Bonsai 2 (PrismML), Qwen 3.5, Gemma 4, Apple Intelligence where available, any MLX model from Hugging Face by link, or a server you run such as Ollama or LM Studio.",
          "**Files and code.** List, search, read, edit and write tools on a folder in the Files app, and a JavaScript sandbox with no network and no file access.",
          "**Pull requests.** With GitHub connected, the app clones a repository, changes the code and opens a pull request for you to review.",
          "**Web and connectors.** Search and page reading without an account or key, plus GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face, DeepWiki and any MCP server, signed in on the service’s own page.",
          "**Skills, memory and agents.** Saved instructions loaded when a request matches, a list of lasting facts you can read, edit or switch off, and agents with a switch for each tool.",
          "**Automation.** An Ask Resident action in Shortcuts that runs an agent with the app closed, on iOS 27."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Research a question.** The maker shows the 1.7B model searching the web, reading pages and computing in code.",
          "**Work on your files.** Put files in the app’s folder in the Files app and ask it to read or edit them.",
          "**Open a pull request.** With GitHub connected, describe a small change and review the result.",
          "**Schedule a job.** Run Ask Resident from a Shortcut each morning (iOS 27)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving the app mid-reply.** A reply inside the app pauses when you leave; use Shortcuts for background work.",
          "**Long jobs in Shortcuts.** Shortcuts stops waiting after a few minutes; the README points to Wait for Resident.",
          "**Expecting Gmail or Google Calendar connectors.** The README says they wait on Google; calendars added in iOS Settings work.",
          "**Building for the simulator.** On-device models need a real iPhone, per the README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the privacy page, Resident has no account, no analytics and no server of its own, so chats, memory, skills, dictation and downloaded models stay on the device.** Only what a tool needs leaves it: web search sends the search terms, reading a page requests its address, a connector receives what the tool call asks for, model downloads come from Hugging Face, and a server you add receives your chat.",
          "The page, last updated on 16 November 2026, says the first three have a switch in every agent and that with them off nothing you write leaves the device. If you choose Apple Intelligence, the request is handled by the model built into the device under Apple’s terms. The App Store privacy label, completed by the developer and not verified by Apple, says “Data Not Collected”."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements, not audit results."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**iPhone owners who want to try an agent with tools on a local model** and can accept that small models make mistakes.",
          "**Developers who want to read or modify the code**, since the app, harness and test suite are on GitHub under Apache 2.0.",
          "**People with a recent iPhone and iOS 27** who want to run an agent from Shortcuts."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            "Platforms": "iPhone, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source local chat client that downloads or imports models"
          },
          {
            "App": "[Off Grid](/power-local-llm/off-grid-ai-review)",
            "Platforms": "iPhone, Android, Mac, Windows, Linux",
            "Price / license": "Free core with paid Pro tier / MIT (mobile), AGPL-3.0 (desktop)",
            "Key difference": "Open-core local AI across phone and desktop"
          },
          {
            "App": "[Private LLM](/power-local-llm/private-llm-review)",
            "Platforms": "iPhone, Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "Native app for iPhone and Mac"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Resident work offline?",
            "a": "The maker says yes once a model is on the device; web search, page reading and connectors need a connection."
          },
          {
            "q": "Is Resident free and open source?",
            "a": "The App Store lists it as free with no in-app purchases, and the GitHub repository carries the Apache 2.0 license file."
          },
          {
            "q": "Is anything sent to a server?",
            "a": "Per the privacy page, not to a model provider and not to Resident, which has no server; a web search, a page request or a connected service receives what that tool needs, and each has a switch."
          },
          {
            "q": "Who makes Resident?",
            "a": "The App Store seller is an individual developer, and the privacy page names no company address or country, so the directory shows no headquarters flag."
          },
          {
            "q": "What is the latest version of Resident?",
            "a": "Version 1.0 on the App Store (2 December 2026) and release v1.0 on GitHub (4 December 2026); the latest commit on the main branch is dated 20 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Resident is a young, free, Apache-2.0 iPhone app that, per its maker, puts tools, memory and connectors around small local models, down to opening a pull request. Shortcuts automation needs iOS 27, the biggest model needs a 12 GB phone, and phone models are far smaller than cloud ones by the maker’s own account. Try a small model on a non-sensitive task first and leave web tools off until you need them."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Resident website](https://getresident.app) — features, models and FAQ, read 26 December 2026.",
          "[Resident privacy page](https://getresident.app/privacy/) — last updated 16 November 2026.",
          "[Resident on GitHub](https://github.com/jflick58/resident) — README, Apache 2.0 license file and release v1.0.",
          "[App Store listing](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — version 1.0, requirements and privacy label."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free open-source local chat client for iPhone and Android.",
          "[Off Grid Review](/power-local-llm/off-grid-ai-review) — an open-core local AI app across phone and desktop.",
          "[Private LLM Review](/power-local-llm/private-llm-review) — a paid local AI app for iPhone and Mac."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Resident Review: Local AI Agent That Opens Pull Requests",
      "description": "Resident review: free Apache 2.0 iPhone app that gives small on-device models tools; per its maker it can even open GitHub pull requests.",
      "url": "https://www.promptquorum.com/power-local-llm/resident-review",
      "inLanguage": "en",
      "datePublished": "2026-12-26",
      "dateModified": "2026-12-26",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a phone app that can run local AI models and agent tools"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Resident",
          "url": "https://getresident.app",
          "applicationCategory": "ProductivityApplication",
          "operatingSystem": "iOS, iPadOS",
          "softwareVersion": "1.0",
          "license": "https://www.apache.org/licenses/LICENSE-2.0",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/resident-review"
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
          "name": "Resident Review",
          "item": "https://www.promptquorum.com/power-local-llm/resident-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident Review: KI-Agent, der Pull-Requests öffnet",
    "seoTitle": "Resident Review: KI-Agent, der Pull-Requests öffnet",
    "intro": "Resident ist eine quelloffene iPhone- und iPad-App, die laut Hersteller kleine KI-Modelle auf dem Gerät ausführt und ihnen Werkzeuge wie Websuche, Dateibearbeitung und Konnektoren gibt. Diese Rezension gibt Website, Datenschutzseite, GitHub-Repository und App-Store-Eintrag wieder, gelesen am 26.",
    "metaDescription": "Resident Review: Kostenlose iPhone-App (Apache 2.0), die kleinen lokalen Modellen Werkzeuge gibt und laut Hersteller sogar Pull-Requests öffnet.",
    "twitterDescription": "Resident Review: Ein iPhone-Agent mit lokalen Modellen, der laut Hersteller Dateien bearbeitet und Pull-Requests öffnet. Einrichtung und Modelle.",
    "audience": "Menschen, die wissen möchten, ob Resident lokale KI-Modelle und Agenten-Werkzeuge auf einem iPhone ausführt, welche Funktionen neuere iOS-Versionen oder mehr Speicher brauchen, was das Gerät verlassen kann und welche Angaben die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resident Rezension",
    "targetKeywords": [
      "resident rezension",
      "resident fully local ai agent",
      "getresident.app",
      "resident iphone ki agent",
      "resident lokale ki ios",
      "resident apache 2.0 app",
      "resident kurzbefehle agent"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident ist ein kostenloser Agent für iPhone und iPad, der ein kleines Modell auf dem Gerät ausführt und laut Hersteller mit verbundenem GitHub Code ändern und einen Pull-Request zur Prüfung öffnen kann.** Version 1.0 (2. Dezember 2026) steht unter der Apache-2.0-Lizenz.",
    "quickAnswerTop": {
      "de": {
        "question": "Was braucht Resident zum Laufen?",
        "answer": "iOS oder iPadOS 18 oder neuer. Laut Hersteller brauchen größere Modelle mehr Speicher, die Kurzbefehl-Aktion iOS 27, das eingebaute Apple-Intelligence-Modell iOS 26 und ein unterstütztes Gerät, und das Modell mit 27 Milliarden Parametern 12 GB.",
        "bullets": [
          "Die App ist im App Store kostenlos und 52,7 MB groß; Modelle werden getrennt geladen, das empfohlene hat etwa 1,3 GB.",
          "Laut Hersteller erhält eine Websuche, eine Seitenabfrage oder ein verbundener Dienst nur dann Daten, wenn Sie dieses Werkzeug einschalten.",
          "Der Quelltext liegt öffentlich auf GitHub unter Apache 2.0.",
          "Der Hersteller sagt, die App sei nicht so gut wie Claude Code oder Codex, weil Handy-Modelle weit kleiner sind."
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
        "label": "Bevor Sie Resident installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Resident?",
        "anchor": "what-is-resident"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Resident einrichten",
        "anchor": "setup"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident ist eine iPhone- und iPad-App, die kleine offene Modelle auf dem Gerät ausführt und sie im Web suchen, Dateien bearbeiten, Code ausführen und verbundene Dienste nutzen lässt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, laden ein Modell wie LFM3 1.7B und lassen es Aufgaben in Schritten erledigen; laut Hersteller bleiben Gesprächsdaten auf dem Handy, solange kein aktiviertes Werkzeug sie sendet."
          }
        ],
        "items": [
          "Pflege: App-Store-Version 1.0 vom 2. Dezember 2026, GitHub-Release v1.0 vom 4. Dezember, jüngster Commit vom 20. Dezember; eine Veraltet-Warnung gilt nicht.",
          "Preis und Lizenz: im App Store kostenlos, ohne gelistete In-App-Käufe, und Apache 2.0 auf GitHub.",
          "Grenzen: Die Kurzbefehl-Aktion braucht iOS 27 und das 27B-Modell ein iPhone mit 12 GB, laut Hersteller.",
          "Hersteller: Verkäufer im App Store ist ein einzelner Entwickler, und die Datenschutzseite nennt weder Firmenadresse noch Land, daher gibt es keine Länderflagge."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Resident weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Resident installieren",
        "content": "**Resident ist kostenlos und quelloffen, doch einige Hauptfunktionen brauchen iOS 27 oder ein iPhone mit 12 GB, und die Testergebnisse stammen aus der eigenen Testsuite.**",
        "items": [
          "Was die Website nicht vorn nennt: Die [FAQ](https://getresident.app) sagt, dass die Kurzbefehl-Aktion iOS 27 braucht, Apple Intelligence iOS 26 und ein unterstütztes Gerät, das 27B-Modell 12 GB; das Ergebnis von 382 von 398 Testfällen stammt laut Website aus einer Suite mit simulierten Diensten.",
          "Bekannte Grenzen: Der Hersteller sagt, ein kleines Modell mache Fehler und liege weit unter den Modellen hinter Claude Code oder Codex; der Store nennt nur Englisch, die Altersfreigabe ist 16+ mit „Unrestricted Web Access“, und der App-Store-Stand (1.0, 2. Dezember 2026) ist älter als die jüngsten Änderungen im Repository.",
          "Vorsicht: Laut [Datenschutzseite](https://getresident.app/privacy/) sendet eine Websuche ihre Suchbegriffe, ein Seitenabruf fragt die Adresse an, ein Konnektor erhält, was der Werkzeugaufruf verlangt, und ein von Ihnen ergänzter Server wie Ollama erhält Ihren Chat; die ersten drei haben in jedem Agenten einen Schalter.",
          "Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Off Grid](/de/power-local-llm/off-grid-ai-review) oder [Private LLM](/de/power-local-llm/private-llm-review).",
          "Was diese Seite ergänzt: Version, Speicher- und Datenfluss-Grenzen aus Store-Seite, Datenschutzseite und Repository an einem Ort."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "Was ist Resident?",
        "content": [
          "**Resident ist eine iPhone- und iPad-App, die laut Hersteller offene Modelle mit MLX auf dem Gerät ausführt und in ein Agenten-Gerüst einbettet.** Die Website nennt Werkzeuge zum Auflisten, Suchen, Lesen und Bearbeiten von Dateien in einem Ordner der Dateien-App, eine JavaScript-Sandbox ohne Netzwerk, Websuche und Seitenlesen, gespeicherte Skills, Gedächtnis, Zugriff auf Kalender und Erinnerungen sowie Konnektoren für GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face und jeden MCP-Server.",
          "Das Projekt liegt auf [GitHub](https://github.com/jflick58/resident) und auf [getresident.app](https://getresident.app). Der Autor der Website schreibt, er habe die App gebaut, weil andere Handy-Apps kaum Werkzeuge boten oder kleinen Modellen deren Nutzung nicht erleichterten. Der Store führt die App für iPhone und iPad und zeigt außerdem Kompatibilität mit Mac (Apple M1 oder neuer) und Apple Vision; die Website sagt „Made for iPhone and iPad“."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Resident wird aus dem App Store installiert oder mit Xcode aus dem Quelltext gebaut.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Option": "iPhone und iPad",
            "So bekommen Sie sie": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "Option": "Website",
            "So bekommen Sie sie": "[getresident.app](https://getresident.app)"
          },
          {
            "Option": "Datenschutzseite",
            "So bekommen Sie sie": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "Option": "Quelltext",
            "So bekommen Sie sie": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "Geprüfte Version: 1.0, am 2. Dezember 2026 im App Store erschienen (Apples Lookup-Daten). Der jüngste Commit auf GitHub zum Prüfzeitpunkt ist vom 20. Dezember 2026. Die App ist kostenlos, 52,7 MB groß und braucht iOS oder iPadOS 18.0 oder neuer; In-App-Käufe waren nicht gelistet. Das Bauen aus dem Quelltext braucht laut README einen Mac mit Xcode und ein echtes iPhone."
      },
      "setup": {
        "id": "setup",
        "title": "Resident einrichten",
        "content": [
          "**Der Weg über den App Store braucht laut Hersteller kein Konto.**"
        ],
        "numberedItems": [
          "Resident aus dem App Store auf iPhone oder iPad ab iOS 18 installieren.",
          "Ein Modell laden; der Hersteller empfiehlt zum Start LFM3 1.7B (etwa 1,3 GB auf einem neueren iPhone).",
          "Den Agenten Assistant oder Coder wählen oder einen eigenen schreiben und die Schalter je Werkzeug setzen.",
          "Einen Dienst wie GitHub durch Anmeldung auf dessen eigener Seite verbinden.",
          "Ab iOS 27 die Aktion Ask Resident in Kurzbefehle einfügen, wenn der Agent bei geschlossener App laufen soll."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**Die App läuft ab iOS 18, mehrere Funktionen und die größten Modelle brauchen aber neuere Software oder mehr Speicher.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Was die Quellen sagen": "iOS oder iPadOS 18.0 oder neuer; der Store nennt außerdem macOS 15 mit Apple-M1-Chip oder neuer und visionOS 2.0"
          },
          {
            "Punkt": "Kurzbefehl-Aktion",
            "Was die Quellen sagen": "Braucht iOS 27, laut Hersteller"
          },
          {
            "Punkt": "Apple-Intelligence-Modell",
            "Was die Quellen sagen": "Braucht iOS 26 und ein unterstütztes Gerät"
          },
          {
            "Punkt": "Speicher für große Modelle",
            "Was die Quellen sagen": "Das 27B-Modell braucht 12 GB; größere Modelle brauchen ein neueres Gerät mit mehr Speicher, und die App prüft vor dem Download die Eignung"
          },
          {
            "Punkt": "Downloadgröße",
            "Was die Quellen sagen": "Empfohlenes Modell etwa 1,3 GB auf einem neueren iPhone und unter 1 GB auf einem älteren; die App selbst hat 52,7 MB"
          },
          {
            "Punkt": "Sprache",
            "Was die Quellen sagen": "Der Store nennt nur Englisch"
          }
        ],
        "note": "Der Hersteller nennt etwa 65 Token pro Sekunde für LFM3 1.7B (6 Bit) und 7 bis 10 für das 27B-Modell auf einem iPhone Duo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Die Modelle laufen mit MLX auf dem Gerät; alternativ nutzt die App Ihren eigenen Server.**"
        ],
        "items": [
          "**LFM3 (Liquid AI):** klein und schnell, der empfohlene Start.",
          "**Bonsai 2 (PrismML):** größere Modelle mit Bildverständnis; das 27B braucht 12 GB.",
          "**Qwen 3.5 und Gemma 4:** in der App angebotene getestete Modelle des Herstellers.",
          "**Apple Intelligence:** ohne Download, sofern das Gerät es unterstützt.",
          "**Jedes MLX-Modell von Hugging Face** per Link oder ein eigener Server wie Ollama oder LM Studio."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alles Folgende stammt von Website, Store-Text oder Repository des Herstellers.**"
        ],
        "items": [
          "**Modelle.** LFM3 (Liquid AI), Bonsai 2 (PrismML), Qwen 3.5, Gemma 4, Apple Intelligence, wo verfügbar, jedes MLX-Modell von Hugging Face per Link oder ein eigener Server wie Ollama oder LM Studio.",
          "**Dateien und Code.** Werkzeuge zum Auflisten, Suchen, Lesen, Bearbeiten und Schreiben in einem Ordner der Dateien-App sowie eine JavaScript-Sandbox ohne Netzwerk und ohne Dateizugriff.",
          "**Pull-Requests.** Mit verbundenem GitHub klont die App ein Repository, ändert den Code und öffnet einen Pull-Request zur Prüfung.",
          "**Web und Konnektoren.** Suche und Seitenlesen ohne Konto oder Schlüssel sowie GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face, DeepWiki und jeder MCP-Server, angemeldet auf der Seite des Dienstes.",
          "**Skills, Gedächtnis und Agenten.** Gespeicherte Anweisungen, die bei passender Anfrage geladen werden, eine Liste bleibender Fakten, die Sie lesen, bearbeiten oder abschalten können, und Agenten mit einem Schalter je Werkzeug.",
          "**Automatisierung.** Eine Aktion „Ask Resident“ in Kurzbefehlen, die einen Agenten bei geschlossener App ausführt, unter iOS 27."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine Frage recherchieren.** Der Hersteller zeigt, wie das 1.7B-Modell sucht, Seiten liest und per Code rechnet.",
          "**Mit Dateien arbeiten.** Dateien in den App-Ordner in der Dateien-App legen und lesen oder bearbeiten lassen.",
          "**Pull-Request öffnen.** Mit verbundenem GitHub eine kleine Änderung beschreiben und das Ergebnis prüfen.",
          "**Aufgabe planen.** Ask Resident jeden Morgen per Kurzbefehl starten (iOS 27)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**App während der Antwort verlassen.** In der App pausiert die Antwort dann; für Hintergrundarbeit Kurzbefehle nutzen.",
          "**Lange Aufgaben in Kurzbefehle.** Kurzbefehle wartet nur einige Minuten; die README verweist auf Wait for Resident.",
          "**Gmail- oder Google-Kalender-Konnektor erwarten.** Laut README warten diese auf Google; in den iOS-Einstellungen hinzugefügte Kalender funktionieren.",
          "**Bau für den Simulator.** Lokale Modelle brauchen laut README ein echtes iPhone."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzseite hat Resident kein Konto, keine Analyse und keinen eigenen Server, daher bleiben Chats, Gedächtnis, Skills, Diktat und heruntergeladene Modelle auf dem Gerät.** Nur was ein Werkzeug braucht, verlässt es: Die Websuche sendet die Suchbegriffe, das Lesen einer Seite fragt deren Adresse an, ein Konnektor erhält, was der Werkzeugaufruf verlangt, Modell-Downloads kommen von Hugging Face, und ein von Ihnen ergänzter Server erhält Ihren Chat.",
          "Die Seite, zuletzt aktualisiert am 16. November 2026, sagt, die ersten drei hätten in jedem Agenten einen Schalter und bei ausgeschalteten Schaltern verlasse nichts, was Sie schreiben, das Gerät. Wählen Sie Apple Intelligence, verarbeitet das im Gerät eingebaute Modell die Anfrage nach Apples Bedingungen. Das Datenschutzlabel im App Store, vom Entwickler ausgefüllt und von Apple nicht geprüft, lautet „Data Not Collected“."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Aussagen des Herstellers, keine Prüfergebnisse."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**iPhone-Besitzer, die einen Agenten mit Werkzeugen auf einem lokalen Modell ausprobieren möchten** und akzeptieren, dass kleine Modelle Fehler machen.",
          "**Entwickler, die den Code lesen oder ändern möchten**, denn App, Gerüst und Testsuite liegen unter Apache 2.0 auf GitHub.",
          "**Menschen mit einem aktuellen iPhone und iOS 27**, die einen Agenten aus Kurzbefehlen starten wollen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            "Plattformen": "iPhone, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Open-Source-Client für lokale KI, der Modelle herunterlädt oder importiert"
          },
          {
            "App": "[Off Grid](/de/power-local-llm/off-grid-ai-review)",
            "Plattformen": "iPhone, Android, Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenloser Kern mit kostenpflichtiger Pro-Stufe / MIT (mobil), AGPL-3.0 (Desktop)",
            "Wichtigster Unterschied": "Open-Core-Plattform für lokale KI auf Handy und Desktop"
          },
          {
            "App": "[Private LLM](/de/power-local-llm/private-llm-review)",
            "Plattformen": "iPhone, Mac",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Native App für iPhone und Mac"
          }
        ],
        "note": "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert Resident offline?",
            "a": "Der Hersteller sagt ja, sobald ein Modell auf dem Gerät ist; Websuche, Seitenlesen und Konnektoren brauchen eine Verbindung."
          },
          {
            "q": "Ist Resident kostenlos und quelloffen?",
            "a": "Der App Store führt die App als kostenlos ohne In-App-Käufe, und das GitHub-Repository enthält die Lizenzdatei Apache 2.0."
          },
          {
            "q": "Wird etwas an einen Server gesendet?",
            "a": "Laut Datenschutzseite nicht an einen Modellanbieter und nicht an Resident, das keinen Server hat; eine Websuche, eine Seitenabfrage oder ein verbundener Dienst erhält, was dieses Werkzeug braucht, und jedes hat einen Schalter."
          },
          {
            "q": "Wer steckt hinter Resident?",
            "a": "Verkäufer im App Store ist ein einzelner Entwickler, und die Datenschutzseite nennt weder Firmenadresse noch Land, daher zeigt das Verzeichnis keine Länderflagge."
          },
          {
            "q": "Was ist die neueste Version von Resident?",
            "a": "Version 1.0 im App Store (2. Dezember 2026) und Release v1.0 auf GitHub (4. Dezember 2026); der jüngste Commit im Hauptzweig ist vom 20. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Resident ist eine junge, kostenlose iPhone-App unter Apache 2.0, die laut Hersteller kleinen lokalen Modellen Werkzeuge, Gedächtnis und Konnektoren gibt, bis hin zum Pull-Request. Die Kurzbefehle-Automatisierung braucht iOS 27, das größte Modell ein iPhone mit 12 GB, und Telefonmodelle sind laut Hersteller weit kleiner als Cloud-Modelle. Testen Sie zuerst ein kleines Modell mit unkritischen Aufgaben und lassen Sie Web-Werkzeuge aus, bis Sie sie brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Resident-Website](https://getresident.app) — Funktionen, Modelle und FAQ, gelesen am 26. Dezember 2026.",
          "[Resident-Datenschutzseite](https://getresident.app/privacy/) — zuletzt aktualisiert am 16. November 2026.",
          "[Resident auf GitHub](https://github.com/jflick58/resident) — README, Lizenzdatei Apache 2.0 und Release v1.0.",
          "[App-Store-Eintrag](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — Version 1.0, Voraussetzungen und Datenschutzlabel."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PocketPal AI Review](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser Open-Source-Client für lokale KI auf iPhone und Android.",
          "[Off Grid Review](/de/power-local-llm/off-grid-ai-review) — eine Open-Core-App für lokale KI auf Handy und Desktop.",
          "[Private LLM Review](/de/power-local-llm/private-llm-review) — eine kostenpflichtige App für lokale KI auf iPhone und Mac."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident Review: agente de IA local que abre pull requests",
    "seoTitle": "Resident Review: agente de IA local que abre pull requests",
    "intro": "Resident es una app de código abierto para iPhone y iPad que, según su autor, ejecuta pequeños modelos de IA en el dispositivo y les da herramientas como búsqueda web, edición de archivos y conectores.",
    "metaDescription": "Resident Review: app gratuita para iPhone (Apache 2.0) que da herramientas a modelos locales pequeños y abre pull requests, según su autor.",
    "twitterDescription": "Resident Review: un agente en el iPhone con modelos locales que, según su autor, edita archivos y abre pull requests. Instalación y modelos.",
    "audience": "Personas que quieren saber si Resident ejecuta modelos de IA local y herramientas de agente en un iPhone, qué funciones exigen versiones de iOS más recientes o más memoria, qué puede salir del dispositivo y qué afirmaciones las fuentes no confirman.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña Resident",
    "targetKeywords": [
      "reseña resident",
      "resident fully local ai agent",
      "getresident.app",
      "resident agente ia iphone",
      "resident ia local ios",
      "resident apache 2.0 app",
      "resident atajos agente"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident es un agente gratuito para iPhone y iPad que ejecuta un modelo pequeño en el dispositivo y, con GitHub conectado, puede cambiar código y abrir un pull request para que lo revises, según su autor.** La versión 1.0 (2 de diciembre de 2026) tiene licencia Apache 2.0.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué necesita Resident para funcionar?",
        "answer": "iOS o iPadOS 18 o posterior. Según el autor, los modelos mayores necesitan más memoria, la acción de Atajos exige iOS 27, el modelo integrado Apple Intelligence exige iOS 26 y un dispositivo compatible, y el modelo de 27.000 millones de parámetros exige 12 GB.",
        "bullets": [
          "La app es gratis en App Store, ocupa 52,7 MB y los modelos se descargan aparte; el recomendado ronda 1,3 GB.",
          "Según el autor, una búsqueda web, una petición de página o un servicio conectado solo recibe datos si activas esa herramienta.",
          "El código fuente es público en GitHub con licencia Apache 2.0.",
          "El autor dice que la app no iguala a Claude Code ni a Codex, porque los modelos de teléfono son mucho más pequeños."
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
        "label": "Antes de instalar Resident",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Resident?",
        "anchor": "what-is-resident"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Resident",
        "anchor": "setup"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Competidores y alternativas",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident es una app para iPhone y iPad que ejecuta pequeños modelos abiertos en el dispositivo y les permite buscar en la web, editar archivos, ejecutar código y usar servicios conectados."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app, descargas un modelo como LFM3 1.7B y le encargas tareas en varios pasos; según el autor, los datos de la conversación se quedan en el teléfono salvo que una herramienta activada los envíe."
          }
        ],
        "items": [
          "Mantenimiento: versión 1.0 de App Store del 2 de diciembre de 2026, versión v1.0 de GitHub del 4 de diciembre, último commit del 20 de diciembre; no se aplica aviso de abandono.",
          "Precio y licencia: gratis en App Store, sin compras integradas listadas, y Apache 2.0 en GitHub.",
          "Límites: la acción de Atajos exige iOS 27 y el modelo de 27B un iPhone de 12 GB, según el autor.",
          "Creador: el vendedor en App Store es un desarrollador individual y la página de privacidad no indica dirección ni país, así que no se muestra bandera de sede."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Resident. Las afirmaciones de velocidad, calidad y privacidad que siguen son del autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Resident",
        "content": "**Resident es gratis y de código abierto, pero algunas funciones principales exigen iOS 27 o un iPhone de 12 GB, y sus resultados de prueba salen de su propia batería de pruebas.**",
        "items": [
          "Lo que el sitio web no destaca: las [preguntas frecuentes](https://getresident.app) dicen que la acción de Atajos exige iOS 27, Apple Intelligence iOS 26 y un dispositivo compatible, y el modelo de 27B 12 GB; el resultado de 382 de 398 casos de prueba procede, según el sitio, de una batería con servicios simulados.",
          "Límites conocidos: el autor dice que un modelo pequeño puede equivocarse y queda muy por debajo de los modelos que hay detrás de Claude Code o Codex; la tienda lista solo inglés, la clasificación por edad es 16+ con «Unrestricted Web Access», y la compilación de App Store (1.0, 2 de diciembre de 2026) es anterior a los últimos cambios del repositorio.",
          "Cuidado: según la [página de privacidad](https://getresident.app/privacy/), una búsqueda web envía sus términos, leer una página solicita su dirección, un conector recibe lo que pide la llamada de la herramienta y un servidor que añadas, como Ollama, recibe tu chat; los tres primeros tienen un interruptor en cada agente.",
          "Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Off Grid](/es/power-local-llm/off-grid-ai-review) o [Private LLM](/es/power-local-llm/private-llm-review).",
          "Lo que añade esta página: versión, límites de memoria y flujo de datos de la ficha de la tienda, la página de privacidad y el repositorio, en un solo lugar."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "¿Qué es Resident?",
        "content": [
          "**Resident es una app para iPhone y iPad que, según su autor, ejecuta modelos abiertos con MLX en el dispositivo y los envuelve en un marco de agente.** El sitio lista herramientas para listar, buscar, leer y editar archivos en una carpeta visible en la app Archivos, un entorno aislado de JavaScript sin red, búsqueda web y lectura de páginas, habilidades guardadas, memoria, acceso a calendario y recordatorios, y conectores para GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face y cualquier servidor MCP.",
          "El proyecto se publica en [GitHub](https://github.com/jflick58/resident) y en [getresident.app](https://getresident.app). El autor del sitio escribe que hizo la app porque otras apps para teléfono ofrecían pocas herramientas o no ayudaban a los modelos pequeños a usarlas. La tienda lista la app para iPhone y iPad y muestra además compatibilidad con Mac (Apple M1 o posterior) y Apple Vision; el sitio dice «Made for iPhone and iPad»."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**Resident se instala desde App Store o se compila desde el código fuente con Xcode.**"
        ],
        "columns": [
          "Opción",
          "Dónde conseguirla"
        ],
        "rows": [
          {
            "Opción": "iPhone y iPad",
            "Dónde conseguirla": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "Opción": "Sitio web",
            "Dónde conseguirla": "[getresident.app](https://getresident.app)"
          },
          {
            "Opción": "Página de privacidad",
            "Dónde conseguirla": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Dónde conseguirla": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "Versión revisada: 1.0, publicada en App Store el 2 de diciembre de 2026 (datos de consulta de Apple). El último commit en GitHub al hacer la comprobación es del 20 de diciembre de 2026. La app es gratis, ocupa 52,7 MB y exige iOS o iPadOS 18.0 o posterior; no figuraban compras integradas. Compilar desde el código fuente exige un Mac con Xcode y un iPhone real, según el README."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Resident",
        "content": [
          "**Por la App Store no hace falta cuenta, según el autor.**"
        ],
        "numberedItems": [
          "Instala Resident desde la App Store en un iPhone o iPad con iOS 18 o posterior.",
          "Descarga un modelo; el autor recomienda empezar por LFM3 1.7B (unos 1,3 GB en un iPhone reciente).",
          "Elige el agente Assistant o Coder, o escribe el tuyo, y ajusta el interruptor de cada herramienta.",
          "Conecta un servicio como GitHub iniciando sesión en la página del propio servicio.",
          "En iOS 27, añade la acción Ask Resident en Atajos para ejecutar el agente con la app cerrada."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**La app funciona desde iOS 18, pero varias funciones y los modelos más grandes exigen software más reciente o más memoria.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema operativo",
            "Qué dicen las fuentes": "iOS o iPadOS 18.0 o posterior; la tienda indica también macOS 15 con chip Apple M1 o posterior, y visionOS 2.0"
          },
          {
            "Elemento": "Acción de Atajos",
            "Qué dicen las fuentes": "Exige iOS 27, según el autor"
          },
          {
            "Elemento": "Modelo de Apple Intelligence",
            "Qué dicen las fuentes": "Exige iOS 26 y un dispositivo compatible"
          },
          {
            "Elemento": "Memoria para modelos grandes",
            "Qué dicen las fuentes": "El modelo de 27B exige 12 GB; los modelos mayores necesitan un dispositivo reciente con más memoria, y la app comprueba la compatibilidad antes de descargar"
          },
          {
            "Elemento": "Tamaño de descarga",
            "Qué dicen las fuentes": "Modelo recomendado de unos 1,3 GB en un iPhone reciente y menos de 1 GB en uno más antiguo; la app ocupa 52,7 MB"
          },
          {
            "Elemento": "Idioma",
            "Qué dicen las fuentes": "La tienda lista solo inglés"
          }
        ],
        "note": "El autor indica unos 65 tokens por segundo para LFM3 1.7B (6 bits) y de 7 a 10 para el modelo de 27B en un iPhone Duo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Los modelos corren en el dispositivo con MLX; también puedes usar tu propio servidor.**"
        ],
        "items": [
          "**LFM3 (Liquid AI):** pequeño y rápido, el punto de partida recomendado.",
          "**Bonsai 2 (PrismML):** modelos más grandes que ven imágenes; el 27B necesita 12 GB.",
          "**Qwen 3.5 y Gemma 4:** modelos ofrecidos en la app.",
          "**Apple Intelligence:** sin descarga, donde el dispositivo lo admita.",
          "**Cualquier modelo MLX de Hugging Face** por enlace, o un servidor tuyo como Ollama o LM Studio."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo que sigue procede del sitio web, el texto de la tienda o el repositorio del autor.**"
        ],
        "items": [
          "**Modelos.** LFM3 (Liquid AI), Bonsai 2 (PrismML), Qwen 3.5, Gemma 4, Apple Intelligence donde está disponible, cualquier modelo MLX de Hugging Face por enlace o un servidor propio como Ollama o LM Studio.",
          "**Archivos y código.** Herramientas para listar, buscar, leer, editar y escribir en una carpeta de la app Archivos, y un entorno aislado de JavaScript sin red ni acceso a archivos.",
          "**Solicitudes de cambios.** Con GitHub conectado, la app clona un repositorio, cambia el código y abre una solicitud de cambios para que la revises.",
          "**Web y conectores.** Búsqueda y lectura de páginas sin cuenta ni clave, además de GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face, DeepWiki y cualquier servidor MCP, con inicio de sesión en la página del servicio.",
          "**Habilidades, memoria y agentes.** Instrucciones guardadas que se cargan cuando una petición coincide, una lista de datos duraderos que puedes leer, editar o desactivar, y agentes con un interruptor por herramienta.",
          "**Automatización.** Una acción «Ask Resident» en Atajos que ejecuta un agente con la app cerrada, en iOS 27."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Investigar una pregunta.** El autor muestra al modelo 1.7B buscando, leyendo páginas y calculando con código.",
          "**Trabajar con archivos.** Ponlos en la carpeta de la app en Archivos y pide leerlos o editarlos.",
          "**Abrir un pull request.** Con GitHub conectado, describe un cambio pequeño y revísalo.",
          "**Programar una tarea.** Ejecuta Ask Resident cada mañana desde Atajos (iOS 27)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Salir de la app a mitad de respuesta.** La respuesta se pausa; usa Atajos para trabajar en segundo plano.",
          "**Tareas largas en Atajos.** Atajos deja de esperar a los pocos minutos; el README remite a Wait for Resident.",
          "**Esperar conectores de Gmail o Google Calendar.** Según el README dependen de Google; los calendarios añadidos en Ajustes de iOS funcionan.",
          "**Compilar para el simulador.** Los modelos locales necesitan un iPhone real, según el README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la página de privacidad, Resident no tiene cuenta, analítica ni servidor propio, así que los chats, la memoria, las habilidades, el dictado y los modelos descargados se quedan en el dispositivo.** Solo sale lo que una herramienta necesita: la búsqueda web envía los términos de búsqueda, leer una página solicita su dirección, un conector recibe lo que pide la llamada de la herramienta, los modelos se descargan de Hugging Face y un servidor que añadas recibe tu chat.",
          "La página, actualizada el 16 de noviembre de 2026, dice que los tres primeros tienen un interruptor en cada agente y que, con ellos desactivados, nada de lo que escribes sale del dispositivo. Si eliges Apple Intelligence, la petición la procesa el modelo integrado en el dispositivo según los términos de Apple. La etiqueta de privacidad de App Store, rellenada por el desarrollador y no verificada por Apple, dice «Data Not Collected»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Propietarios de iPhone que quieren probar un agente con herramientas sobre un modelo local** y aceptan que los modelos pequeños se equivocan.",
          "**Desarrolladores que quieren leer o modificar el código**, porque la app, el marco y la batería de pruebas están en GitHub con Apache 2.0.",
          "**Personas con un iPhone reciente e iOS 27** que quieren lanzar un agente desde Atajos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iPhone, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Cliente de IA local de código abierto que descarga o importa modelos"
          },
          {
            "App": "[Off Grid](/es/power-local-llm/off-grid-ai-review)",
            "Plataformas": "iPhone, Android, Mac, Windows, Linux",
            "Precio / licencia": "Núcleo gratis con nivel Pro de pago / MIT (móvil), AGPL-3.0 (escritorio)",
            "Diferencia clave": "IA local de núcleo abierto en teléfono y escritorio"
          },
          {
            "App": "[Private LLM](/es/power-local-llm/private-llm-review)",
            "Plataformas": "iPhone, Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia clave": "App nativa para iPhone y Mac"
          }
        ],
        "note": "Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Resident funciona sin conexión?",
            "a": "El autor dice que sí una vez que hay un modelo en el dispositivo; la búsqueda web, la lectura de páginas y los conectores necesitan conexión."
          },
          {
            "q": "¿Resident es gratis y de código abierto?",
            "a": "App Store lo lista como gratis y sin compras integradas, y el repositorio de GitHub incluye el archivo de licencia Apache 2.0."
          },
          {
            "q": "¿Se envía algo a un servidor?",
            "a": "Según la página de privacidad, no a un proveedor de modelos ni a Resident, que no tiene servidor; una búsqueda web, una petición de página o un servicio conectado recibe lo que esa herramienta necesita, y cada uno tiene un interruptor."
          },
          {
            "q": "¿Quién crea Resident?",
            "a": "El vendedor en App Store es un desarrollador individual y la página de privacidad no indica dirección ni país, así que el directorio no muestra bandera."
          },
          {
            "q": "¿Cuál es la última versión de Resident?",
            "a": "La versión 1.0 en App Store (2 de diciembre de 2026) y la versión v1.0 en GitHub (4 de diciembre de 2026); el último commit de la rama principal es del 20 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Resident es una app joven y gratuita para iPhone con licencia Apache 2.0 que, según su autor, rodea a modelos locales pequeños de herramientas, memoria y conectores, hasta abrir un pull request. La automatización de Atajos exige iOS 27, el modelo más grande un teléfono de 12 GB, y el propio autor admite que los modelos del teléfono son mucho más pequeños que los de la nube. Prueba primero un modelo pequeño con una tarea no sensible y deja las herramientas web apagadas hasta necesitarlas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Resident](https://getresident.app) — funciones, modelos y preguntas frecuentes, leído el 26 de diciembre de 2026.",
          "[Página de privacidad de Resident](https://getresident.app/privacy/) — actualizada el 16 de noviembre de 2026.",
          "[Resident en GitHub](https://github.com/jflick58/resident) — README, archivo de licencia Apache 2.0 y versión v1.0.",
          "[Ficha de App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — versión 1.0, requisitos y etiqueta de privacidad."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de IA local gratuito y de código abierto para iPhone y Android.",
          "[Reseña de Off Grid](/es/power-local-llm/off-grid-ai-review) — una app de IA local de núcleo abierto para teléfono y escritorio.",
          "[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de IA local de pago para iPhone y Mac."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident Review : agent IA local à pull requests",
    "seoTitle": "Resident Review : agent IA local à pull requests",
    "intro": "Resident est une application iPhone et iPad open source qui, selon son auteur, exécute de petits modèles d’IA sur l’appareil et leur donne des outils comme la recherche web, l’édition de fichiers et des connecteurs.",
    "metaDescription": "Resident Review : appli iPhone gratuite (Apache 2.0) qui donne des outils à de petits modèles locaux et ouvre des pull requests, selon l’auteur.",
    "twitterDescription": "Resident Review : un agent sur iPhone avec modèles locaux, capable selon l’auteur de modifier des fichiers et d’ouvrir des pull requests.",
    "audience": "Les personnes qui veulent savoir si Resident exécute des modèles d’IA locale et des outils d’agent sur un iPhone, quelles fonctions exigent une version d’iOS plus récente ou plus de mémoire, ce qui peut quitter l’appareil et quelles affirmations les sources ne confirment pas.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Resident",
    "targetKeywords": [
      "avis resident",
      "resident fully local ai agent",
      "getresident.app",
      "resident agent ia iphone",
      "resident ia locale ios",
      "resident apache 2.0 application",
      "resident raccourcis agent"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident est un agent gratuit pour iPhone et iPad qui fait tourner un petit modèle sur l’appareil et qui, avec GitHub connecté, peut modifier du code et ouvrir une pull request à relire, selon son auteur.** La version 1.0 (2 décembre 2026) est sous licence Apache 2.0.",
    "quickAnswerTop": {
      "fr": {
        "question": "De quoi Resident a-t-il besoin pour fonctionner ?",
        "answer": "D’iOS ou d’iPadOS 18 ou ultérieur. Selon l’auteur, les modèles plus gros demandent plus de mémoire, l’action Raccourcis exige iOS 27, le modèle intégré Apple Intelligence exige iOS 26 et un appareil compatible, et le modèle de 27 milliards de paramètres exige 12 Go.",
        "bullets": [
          "L’application est gratuite sur l’App Store, pèse 52,7 Mo, et les modèles se téléchargent séparément ; le modèle recommandé fait environ 1,3 Go.",
          "Selon l’auteur, une recherche web, une requête de page ou un service connecté ne reçoit des données que si vous activez cet outil.",
          "Le code source est public sur GitHub sous licence Apache 2.0.",
          "L’auteur dit que l’application n’égale pas Claude Code ou Codex, car les modèles de téléphone sont bien plus petits."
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
        "label": "Avant d’installer Resident",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Resident ?",
        "anchor": "what-is-resident"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Resident",
        "anchor": "setup"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Concurrents et alternatives",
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident est une application iPhone et iPad qui exécute de petits modèles ouverts sur l’appareil et leur permet de chercher sur le web, d’éditer des fichiers, d’exécuter du code et d’utiliser des services connectés."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application, téléchargez un modèle comme LFM3 1.7B et lui confiez des tâches en plusieurs étapes ; selon l’auteur, les données de conversation restent sur le téléphone sauf si un outil activé les envoie."
          }
        ],
        "items": [
          "Maintenance : version 1.0 de l’App Store du 2 décembre 2026, version GitHub v1.0 du 4 décembre, dernier commit du 20 décembre ; aucun avertissement d’abandon ne s’applique.",
          "Prix et licence : gratuit sur l’App Store, sans achat intégré listé, et Apache 2.0 sur GitHub.",
          "Limites : l’action Raccourcis exige iOS 27 et le modèle 27B un iPhone de 12 Go, selon l’auteur.",
          "Éditeur : le vendeur sur l’App Store est un développeur individuel, et la page de confidentialité n’indique ni adresse ni pays, donc aucun drapeau de siège n’est affiché."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Resident. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles de l’auteur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Resident",
        "content": "**Resident est gratuit et open source, mais certaines fonctions phares exigent iOS 27 ou un iPhone de 12 Go, et ses résultats de test viennent de sa propre suite.**",
        "items": [
          "Ce que le site ne met pas en avant : la [FAQ](https://getresident.app) indique que l’action Raccourcis exige iOS 27, Apple Intelligence iOS 26 et un appareil compatible, et le modèle 27B 12 Go ; le résultat de 382 cas de test sur 398 vient, selon le site, d’une suite dont les services sont simulés.",
          "Limites connues : l’auteur dit qu’un petit modèle peut se tromper et reste très en dessous des modèles derrière Claude Code ou Codex ; la boutique n’indique que l’anglais, la classification d’âge est 16+ avec « Unrestricted Web Access », et la version de l’App Store (1.0, 2 décembre 2026) est plus ancienne que les derniers changements du dépôt.",
          "Prudence : selon la [page de confidentialité](https://getresident.app/privacy/), une recherche web envoie ses termes, la lecture d’une page demande son adresse, un connecteur reçoit ce que l’appel d’outil demande, et un serveur que vous ajoutez, comme Ollama, reçoit votre chat ; les trois premiers ont un interrupteur dans chaque agent.",
          "Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Off Grid](/fr/power-local-llm/off-grid-ai-review) ou [Private LLM](/fr/power-local-llm/private-llm-review).",
          "Ce que cette page ajoute : version, limites de mémoire et flux de données tirés de la fiche de la boutique, de la page de confidentialité et du dépôt, au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "Qu’est-ce que Resident ?",
        "content": [
          "**Resident est une application iPhone et iPad qui, selon son auteur, exécute des modèles ouverts avec MLX sur l’appareil et les entoure d’un cadre d’agent.** Le site liste des outils pour lister, chercher, lire et modifier des fichiers dans un dossier visible dans l’app Fichiers, un bac à sable JavaScript sans réseau, la recherche web et la lecture de pages, des compétences enregistrées, une mémoire, l’accès au calendrier et aux rappels, et des connecteurs pour GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face et tout serveur MCP.",
          "Le projet est publié sur [GitHub](https://github.com/jflick58/resident) et sur [getresident.app](https://getresident.app). L’auteur du site écrit qu’il a créé l’application parce que les autres apps pour téléphone offraient peu d’outils ou n’aidaient pas les petits modèles à les utiliser. La boutique propose l’application pour iPhone et iPad et affiche aussi une compatibilité Mac (Apple M1 ou plus récent) et Apple Vision ; le site dit « Made for iPhone and iPad »."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Resident s’installe depuis l’App Store, ou se compile depuis les sources avec Xcode.**"
        ],
        "columns": [
          "Option",
          "Où l’obtenir"
        ],
        "rows": [
          {
            "Option": "iPhone et iPad",
            "Où l’obtenir": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "Option": "Site web",
            "Où l’obtenir": "[getresident.app](https://getresident.app)"
          },
          {
            "Option": "Page de confidentialité",
            "Où l’obtenir": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "Option": "Code source",
            "Où l’obtenir": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "Version examinée : 1.0, sortie sur l’App Store le 2 décembre 2026 (données de recherche d’Apple). Le dernier commit sur GitHub au moment de la vérification date du 20 décembre 2026. L’application est gratuite, pèse 52,7 Mo et exige iOS ou iPadOS 18.0 ou ultérieur ; aucun achat intégré n’était listé. Compiler depuis les sources exige un Mac avec Xcode et un vrai iPhone, selon le README."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Resident",
        "content": [
          "**La voie App Store ne demande aucun compte, selon l’auteur.**"
        ],
        "numberedItems": [
          "Installez Resident depuis l’App Store sur un iPhone ou iPad sous iOS 18 ou plus.",
          "Téléchargez un modèle ; l’auteur conseille de commencer par LFM3 1.7B (environ 1,3 Go sur un iPhone récent).",
          "Choisissez l’agent Assistant ou Coder, ou écrivez le vôtre, et réglez l’interrupteur de chaque outil.",
          "Connectez un service comme GitHub en vous identifiant sur la page du service.",
          "Sous iOS 27, ajoutez l’action Ask Resident dans Raccourcis pour lancer l’agent application fermée."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**L’application tourne à partir d’iOS 18, mais plusieurs fonctions et les plus gros modèles exigent un logiciel plus récent ou plus de mémoire.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Système d’exploitation",
            "Ce que disent les sources": "iOS ou iPadOS 18.0 ou ultérieur ; la boutique indique aussi macOS 15 avec une puce Apple M1 ou plus récente, et visionOS 2.0"
          },
          {
            "Élément": "Action Raccourcis",
            "Ce que disent les sources": "Exige iOS 27, selon l’auteur"
          },
          {
            "Élément": "Modèle Apple Intelligence",
            "Ce que disent les sources": "Exige iOS 26 et un appareil compatible"
          },
          {
            "Élément": "Mémoire pour les gros modèles",
            "Ce que disent les sources": "Le modèle 27B exige 12 Go ; les modèles plus gros demandent un appareil récent avec plus de mémoire, et l’application vérifie l’adéquation avant le téléchargement"
          },
          {
            "Élément": "Taille du téléchargement",
            "Ce que disent les sources": "Modèle recommandé d’environ 1,3 Go sur un iPhone récent et de moins de 1 Go sur un plus ancien ; l’application elle-même fait 52,7 Mo"
          },
          {
            "Élément": "Langue",
            "Ce que disent les sources": "La boutique n’indique que l’anglais"
          }
        ],
        "note": "L’auteur annonce environ 65 jetons par seconde pour LFM3 1.7B (6 bits) et 7 à 10 pour le modèle 27B sur un iPhone Duo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Les modèles tournent sur l’appareil avec MLX ; vous pouvez aussi viser votre propre serveur.**"
        ],
        "items": [
          "**LFM3 (Liquid AI) :** petit et rapide, le point de départ conseillé.",
          "**Bonsai 2 (PrismML) :** modèles plus grands qui voient les images ; le 27B demande 12 Go.",
          "**Qwen 3.5 et Gemma 4 :** modèles proposés dans l’application.",
          "**Apple Intelligence :** rien à télécharger, sur les appareils compatibles.",
          "**Tout modèle MLX de Hugging Face** par son lien, ou un serveur à vous comme Ollama ou LM Studio."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque élément ci-dessous vient du site, du texte de la boutique ou du dépôt de l’auteur.**"
        ],
        "items": [
          "**Modèles.** LFM3 (Liquid AI), Bonsai 2 (PrismML), Qwen 3.5, Gemma 4, Apple Intelligence là où il est disponible, tout modèle MLX de Hugging Face par lien, ou un serveur que vous gérez comme Ollama ou LM Studio.",
          "**Fichiers et code.** Outils pour lister, chercher, lire, modifier et écrire dans un dossier de l’app Fichiers, et un bac à sable JavaScript sans réseau ni accès aux fichiers.",
          "**Demandes de fusion.** Avec GitHub connecté, l’application clone un dépôt, modifie le code et ouvre une demande de fusion à relire.",
          "**Web et connecteurs.** Recherche et lecture de pages sans compte ni clé, plus GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face, DeepWiki et tout serveur MCP, avec connexion sur la page du service.",
          "**Compétences, mémoire et agents.** Consignes enregistrées chargées quand une demande correspond, liste de faits durables que vous pouvez lire, modifier ou désactiver, et agents avec un interrupteur par outil.",
          "**Automatisation.** Une action « Ask Resident » dans Raccourcis qui exécute un agent application fermée, sous iOS 27."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Chercher une réponse.** L’auteur montre le modèle 1.7B qui cherche, lit des pages et calcule avec du code.",
          "**Travailler sur vos fichiers.** Déposez-les dans le dossier de l’app dans Fichiers et demandez de les lire ou modifier.",
          "**Ouvrir une pull request.** GitHub connecté, décrivez un petit changement puis relisez.",
          "**Planifier une tâche.** Lancez Ask Resident chaque matin depuis Raccourcis (iOS 27)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Quitter l’app en pleine réponse.** La réponse se met en pause ; utilisez Raccourcis pour l’arrière-plan.",
          "**Longues tâches dans Raccourcis.** Raccourcis cesse d’attendre après quelques minutes ; le README renvoie à Wait for Resident.",
          "**Attendre les connecteurs Gmail ou Agenda Google.** Selon le README ils dépendent de Google ; les calendriers ajoutés dans Réglages iOS fonctionnent.",
          "**Compiler pour le simulateur.** Les modèles locaux exigent un vrai iPhone, selon le README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la page de confidentialité, Resident n’a ni compte, ni analyse, ni serveur propre, donc les chats, la mémoire, les compétences, la dictée et les modèles téléchargés restent sur l’appareil.** Seul ce dont un outil a besoin en sort : la recherche web envoie les termes de recherche, la lecture d’une page demande son adresse, un connecteur reçoit ce que l’appel d’outil demande, les modèles se téléchargent depuis Hugging Face, et un serveur que vous ajoutez reçoit votre chat.",
          "La page, mise à jour le 16 novembre 2026, indique que les trois premiers ont un interrupteur dans chaque agent et que, avec eux désactivés, rien de ce que vous écrivez ne quitte l’appareil. Si vous choisissez Apple Intelligence, la requête est traitée par le modèle intégré à l’appareil selon les conditions d’Apple. L’étiquette de confidentialité de l’App Store, remplie par le développeur et non vérifiée par Apple, indique « Data Not Collected »."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’auteur, non des résultats d’audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les propriétaires d’iPhone qui veulent essayer un agent doté d’outils sur un modèle local** et acceptent que les petits modèles se trompent.",
          "**Les développeurs qui veulent lire ou modifier le code**, car l’application, le cadre d’agent et la suite de tests sont sur GitHub sous Apache 2.0.",
          "**Les personnes avec un iPhone récent et iOS 27** qui veulent lancer un agent depuis Raccourcis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            "Plateformes": "iPhone, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Client d’IA locale open source qui télécharge ou importe des modèles"
          },
          {
            "App": "[Off Grid](/fr/power-local-llm/off-grid-ai-review)",
            "Plateformes": "iPhone, Android, Mac, Windows, Linux",
            "Prix / licence": "Noyau gratuit avec niveau Pro payant / MIT (mobile), AGPL-3.0 (bureau)",
            "Différence principale": "IA locale open core sur téléphone et ordinateur"
          },
          {
            "App": "[Private LLM](/fr/power-local-llm/private-llm-review)",
            "Plateformes": "iPhone, Mac",
            "Prix / licence": "Payant / code fermé",
            "Différence principale": "Application native pour iPhone et Mac"
          }
        ],
        "note": "Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Resident fonctionne-t-il hors ligne ?",
            "a": "L’auteur dit oui une fois un modèle sur l’appareil ; la recherche web, la lecture de pages et les connecteurs demandent une connexion."
          },
          {
            "q": "Resident est-il gratuit et open source ?",
            "a": "L’App Store le présente comme gratuit, sans achat intégré, et le dépôt GitHub contient le fichier de licence Apache 2.0."
          },
          {
            "q": "Quelque chose est-il envoyé à un serveur ?",
            "a": "Selon la page de confidentialité, ni à un fournisseur de modèle ni à Resident, qui n’a pas de serveur ; une recherche web, une requête de page ou un service connecté reçoit ce dont cet outil a besoin, et chacun a un interrupteur."
          },
          {
            "q": "Qui édite Resident ?",
            "a": "Le vendeur sur l’App Store est un développeur individuel, et la page de confidentialité n’indique ni adresse ni pays, donc l’annuaire n’affiche aucun drapeau."
          },
          {
            "q": "Quelle est la dernière version de Resident ?",
            "a": "La version 1.0 sur l’App Store (2 décembre 2026) et la version v1.0 sur GitHub (4 décembre 2026) ; le dernier commit de la branche principale date du 20 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Resident est une jeune application iPhone gratuite sous Apache 2.0 qui, selon son auteur, entoure de petits modèles locaux d’outils, de mémoire et de connecteurs, jusqu’à ouvrir une pull request. L’automatisation Raccourcis exige iOS 27, le plus gros modèle un téléphone de 12 Go, et l’auteur reconnaît que les modèles de téléphone sont bien plus petits que ceux du cloud. Essayez d’abord un petit modèle sur une tâche sans enjeu et laissez les outils web éteints tant que vous n’en avez pas besoin."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Resident](https://getresident.app) — fonctions, modèles et FAQ, lu le 26 décembre 2026.",
          "[Page de confidentialité de Resident](https://getresident.app/privacy/) — mise à jour le 16 novembre 2026.",
          "[Resident sur GitHub](https://github.com/jflick58/resident) — README, fichier de licence Apache 2.0 et version v1.0.",
          "[Fiche App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — version 1.0, prérequis et étiquette de confidentialité."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client d’IA locale open source gratuit pour iPhone et Android.",
          "[Avis Off Grid](/fr/power-local-llm/off-grid-ai-review) — une application d’IA locale open core pour téléphone et ordinateur.",
          "[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une application d’IA locale payante pour iPhone et Mac."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Residentレビュー：PRも開けるローカルAI",
    "seoTitle": "Residentレビュー：PRも開けるローカルAI",
    "intro": "Residentは、作者によると小型のAIモデルを端末上で動かし、ウェブ検索、ファイル編集、コネクタなどのツールを使わせるオープンソースのiPhone・iPadアプリです。",
    "metaDescription": "Residentレビュー：端末内の小型モデルにツールを与える無料のiPhoneアプリ（Apache 2.0）。作者によればプルリクエスト作成も可能。",
    "twitterDescription": "Residentレビュー：ローカルモデルで動くiPhoneエージェント。作者によればファイル編集やプルリクエスト作成も可能。導入とモデル。",
    "audience": "ResidentがローカルAIモデルとエージェント用ツールをiPhoneで動かすのか、新しいiOSや大きなメモリが必要な機能は何か、端末の外へ出うるデータは何か、出典で確認できなかった点を知りたい人。",
    "readTime": "約7分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resident レビュー",
    "targetKeywords": [
      "resident レビュー",
      "resident fully local ai agent",
      "getresident.app",
      "resident iphone ai エージェント",
      "resident ローカルai ios",
      "resident apache 2.0 アプリ",
      "resident ショートカット エージェント"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Residentは端末内の小型モデルで動く無料のiPhone・iPad向けエージェントで、作者によれば、GitHubを接続するとコードを直して確認用のプルリクエストを開けます。**バージョン1.0（2026年12月2日）はApache 2.0ライセンスです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Residentを動かすには何が必要ですか？",
        "answer": "iOSまたはiPadOS 18以降です。作者によると、大きなモデルほど多くのメモリが必要で、ショートカットのアクションにはiOS 27、内蔵のApple IntelligenceモデルにはiOS 26と対応端末、270億パラメータのモデルには12GBが必要です。",
        "bullets": [
          "アプリはApp Storeで無料、サイズは52.7MBで、モデルは別途ダウンロードします。推奨モデルは約1.3GBです。",
          "作者によると、ウェブ検索、ページの取得、接続したサービスは、そのツールをオンにしたときだけデータを受け取ります。",
          "ソースコードはGitHubでApache 2.0のもと公開されています。",
          "作者は、スマートフォンのモデルははるかに小さいため、Claude CodeやCodexほどの性能はないと述べています。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Residentをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Residentとは？",
        "anchor": "what-is-resident"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Residentの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Residentは、小型のオープンなモデルを端末上で動かし、ウェブ検索、ファイル編集、コード実行、接続したサービスの利用を任せられるiPhone・iPadアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリをインストールし、LFM3 1.7Bなどのモデルをダウンロードして、複数の手順にわたる作業を頼みます。作者によると、有効にしたツールが送らない限り、会話データは端末にとどまります。"
          }
        ],
        "items": [
          "メンテナンス：App Store版1.0は2026年12月2日、GitHubのv1.0は12月4日、最新コミットは12月20日。放置プロジェクトの警告は該当しません。",
          "価格とライセンス：App Storeでは無料でアプリ内課金の記載はなく、GitHubではApache 2.0です。",
          "制約：作者によると、ショートカットのアクションにはiOS 27、27Bモデルには12GBのiPhoneが必要です。",
          "開発元：App Storeの販売元は個人の開発者で、プライバシーページに住所や国の記載はないため、所在国の旗は表示しません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはResidentをインストール・実行・計測していません。以下の速度、品質、プライバシーに関する記述は作者の主張です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Residentをインストールする前に",
        "content": "**Residentは無料のオープンソースですが、主要機能の一部にはiOS 27や12GBのiPhoneが必要で、テスト結果は作者自身のテストスイートによるものです。**",
        "items": [
          "公式サイトが前面に出していない点：[FAQ](https://getresident.app)によると、ショートカットのアクションにはiOS 27、Apple IntelligenceにはiOS 26と対応端末、27Bモデルには12GBが必要です。398件中382件という結果は、サイト自身が述べるとおりサービスを模擬したテストスイートによるものです。",
          "既知の制約：作者は、小型モデルは間違えることがあり、Claude CodeやCodexの背後にあるモデルよりはるかに劣ると述べています。ストアの対応言語は英語のみ、年齢区分は16+で「Unrestricted Web Access」の表記があり、App Store版（1.0、2026年12月2日）はリポジトリの最新の変更より古い版です。",
          "注意点：[プライバシーページ](https://getresident.app/privacy/)によると、ウェブ検索は検索語を送り、ページの読み取りはそのアドレスを要求し、コネクタはツール呼び出しが求める内容を受け取り、追加したOllamaなどのサーバーはチャットを受け取ります。最初の3つにはエージェントごとにスイッチがあります。",
          "代替：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Off Grid](/ja/power-local-llm/off-grid-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)。",
          "このページの付加価値：ストアのページ、プライバシーページ、リポジトリから、バージョン、メモリ、データの流れの制約を一か所にまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "Residentとは？",
        "content": [
          "**Residentは、作者によるとMLXでオープンなモデルを端末上で動かし、エージェント用の仕組みで包んだiPhone・iPadアプリです。** サイトには、ファイルアプリで見えるフォルダ内のファイルの一覧・検索・読み取り・編集、ネットワークのないJavaScriptサンドボックス、ウェブ検索とページ読み取り、保存したスキル、メモリ、カレンダーとリマインダーへのアクセス、GitHub・Linear・Notion・Atlassian・Sentry・Hugging Face・任意のMCPサーバー向けコネクタが挙げられています。",
          "プロジェクトは[GitHub](https://github.com/jflick58/resident)と[getresident.app](https://getresident.app)で公開されています。サイトの作者は、ほかのスマートフォンアプリはツールが少ないか、小型モデルが使いこなすための工夫が足りなかったため、このアプリを作ったと書いています。ストアではiPhoneとiPad向けに掲載され、Mac（Apple M1以降）とApple Visionとの互換性も表示されます。サイトには「Made for iPhone and iPad」とあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ResidentはApp Storeからインストールするか、Xcodeでソースからビルドします。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "iPhoneとiPad",
            "入手方法": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[getresident.app](https://getresident.app)"
          },
          {
            "項目": "プライバシーページ",
            "入手方法": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "確認したバージョン：1.0。App Storeでの公開は2026年12月2日（Appleの照会データ）です。確認時点のGitHubの最新コミットは2026年12月20日付です。アプリは無料でサイズは52.7MB、iOSまたはiPadOS 18.0以降が必要で、アプリ内課金の記載はありませんでした。READMEによると、ソースからのビルドにはXcodeを入れたMacと実機のiPhoneが必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "Residentの導入手順",
        "content": [
          "**作者によれば、App Store版はアカウント不要です。**"
        ],
        "numberedItems": [
          "iOS 18以降のiPhoneかiPadにApp StoreからResidentを入れます。",
          "モデルをダウンロードします。作者の推奨はLFM3 1.7B（新しいiPhoneで約1.3 GB）です。",
          "AssistantかCoderエージェントを選ぶか自作し、ツールごとのスイッチを設定します。",
          "GitHubなどは、そのサービス自身のページでサインインして接続します。",
          "アプリを閉じたまま動かすなら、iOS 27のショートカットにAsk Residentアクションを追加します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**アプリ自体はiOS 18以降で動きますが、いくつかの機能と最大級のモデルにはより新しいソフトウェアや多くのメモリが必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記述"
        ],
        "rows": [
          {
            "項目": "OS",
            "出典の記述": "iOSまたはiPadOS 18.0以降。ストアにはApple M1チップ以降のmacOS 15とvisionOS 2.0も記載"
          },
          {
            "項目": "ショートカットのアクション",
            "出典の記述": "作者によるとiOS 27が必要"
          },
          {
            "項目": "Apple Intelligenceモデル",
            "出典の記述": "iOS 26と対応端末が必要"
          },
          {
            "項目": "大きなモデルに必要なメモリ",
            "出典の記述": "27Bモデルは12GBが必要。大きなモデルは新しくメモリの多い端末が必要で、アプリはダウンロード前に動作可否を確認する"
          },
          {
            "項目": "ダウンロードサイズ",
            "出典の記述": "推奨モデルは新しいiPhoneで約1.3GB、古いiPhoneで1GB未満。アプリ本体は52.7MB"
          },
          {
            "項目": "言語",
            "出典の記述": "ストアの対応言語は英語のみ"
          }
        ],
        "note": "作者は、iPhone DuoでLFM3 1.7B（6ビット）が毎秒約65トークン、27Bモデルが7〜10トークンと報告しています。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**モデルはMLXで端末上で動きます。自分のサーバーを指定することもできます。**"
        ],
        "items": [
          "**LFM3（Liquid AI）：**小さくて速く、最初に勧められるモデル。",
          "**Bonsai 2（PrismML）：**画像も扱える大きめのモデル。27Bは12 GBが必要。",
          "**Qwen 3.5とGemma 4：**アプリで選べるモデル。",
          "**Apple Intelligence：**対応端末ならダウンロード不要。",
          "**Hugging FaceのMLXモデル**をリンクで追加でき、OllamaやLM Studioなど自分のサーバーも指定できます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべて作者の公式サイト、ストアの説明、リポジトリに基づくもので、どれも検証していません。**"
        ],
        "items": [
          "**モデル。** LFM3（Liquid AI）、Bonsai 2（PrismML）、Qwen 3.5、Gemma 4、利用可能な端末ではApple Intelligence、リンクで追加できるHugging FaceのMLXモデル、またはOllamaやLM Studioなどご自身のサーバー。",
          "**ファイルとコード。** ファイルアプリ内のフォルダを一覧・検索・読み取り・編集・書き込みするツールと、ネットワークもファイルアクセスもないJavaScriptサンドボックス。",
          "**プルリクエスト。** GitHubを接続すると、アプリがリポジトリをクローンしてコードを変更し、レビュー用のプルリクエストを開きます。",
          "**ウェブとコネクタ。** アカウントやキーなしの検索とページ読み取りに加え、GitHub、Linear、Notion、Atlassian、Sentry、Hugging Face、DeepWiki、任意のMCPサーバー。サインインは各サービスのページで行います。",
          "**スキル、メモリ、エージェント。** 依頼に合うときに読み込まれる保存済みの指示、閲覧・編集・オフにできる長期的な事実の一覧、ツールごとにスイッチのあるエージェント。",
          "**自動化。** iOS 27で、アプリを閉じたままエージェントを実行するショートカットの「Ask Resident」アクション。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**調べもの。**作者の例では1.7Bモデルが検索し、ページを読み、コードで計算します。",
          "**ファイル作業。**ファイルアプリ内のアプリ用フォルダに置いて読み書きを頼みます。",
          "**プルリクエスト。**GitHub接続後、小さな変更を説明して結果を確認します。",
          "**定期実行。**iOS 27でショートカットから毎朝Ask Residentを実行します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**返答中にアプリを離れる。**アプリ内の返答は一時停止します。裏で動かすならショートカットを使います。",
          "**ショートカットで長い処理。**数分で待機が打ち切られます。READMEはWait for Residentを案内しています。",
          "**GmailやGoogleカレンダーのコネクタを期待する。**READMEによればGoogle側の対応待ちです。iOSの設定で追加したカレンダーは使えます。",
          "**シミュレータ向けにビルドする。**READMEによれば端末内モデルには実機のiPhoneが必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーページによると、Residentにはアカウント、分析、独自のサーバーがなく、チャット、メモリ、スキル、音声入力、ダウンロードしたモデルは端末内にとどまります。** 端末の外へ出るのは、ツールが必要とするものだけです。ウェブ検索は検索語を送り、ページの読み取りはそのアドレスを要求し、コネクタはツール呼び出しが求める内容を受け取り、モデルのダウンロードはHugging Faceから行われ、追加したサーバーはチャットを受け取ります。",
          "2026年11月16日更新のこのページは、最初の3つにはエージェントごとにスイッチがあり、オフにすれば入力した内容は端末の外へ出ないと述べています。Apple Intelligenceを選ぶと、リクエストはAppleの条件のもと端末内蔵のモデルが処理します。App Storeのプライバシーラベルは開発者が記入したもので、Appleは確認しておらず、「Data Not Collected」となっています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは作者の主張であり、監査の結果ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ローカルモデルの上でツールを使うエージェントを試したいiPhoneユーザー**で、小型モデルが間違えることを受け入れられる人。",
          "**コードを読んだり改変したりしたい開発者。** アプリ、仕組み、テストスイートがGitHubでApache 2.0のもと公開されています。",
          "**新しいiPhoneとiOS 27を使っている人**で、ショートカットからエージェントを動かしたい人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応プラットフォーム": "iPhone、Android",
            "価格・ライセンス": "無料／MIT",
            "主な違い": "モデルをダウンロードまたはインポートするオープンソースのローカルAIクライアント"
          },
          {
            "アプリ": "[Off Grid](/ja/power-local-llm/off-grid-ai-review)",
            "対応プラットフォーム": "iPhone、Android、Mac、Windows、Linux",
            "価格・ライセンス": "無料のコア＋有料のProプラン／MIT（モバイル）、AGPL-3.0（デスクトップ）",
            "主な違い": "スマートフォンとデスクトップにまたがるオープンコアのローカルAI"
          },
          {
            "アプリ": "[Private LLM](/ja/power-local-llm/private-llm-review)",
            "対応プラットフォーム": "iPhone、Mac",
            "価格・ライセンス": "有料／クローズドソース",
            "主な違い": "iPhoneとMac向けのネイティブアプリ"
          }
        ],
        "note": "競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリのページで最新情報をご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Residentはオフラインで動きますか？",
            "a": "作者によれば、モデルを端末に入れたあとは動きます。ウェブ検索、ページ読み取り、コネクタは接続が必要です。"
          },
          {
            "q": "Residentは無料でオープンソースですか？",
            "a": "App Storeでは無料でアプリ内課金の記載はなく、GitHubリポジトリにはApache 2.0のライセンスファイルがあります。"
          },
          {
            "q": "何かがサーバーに送られますか？",
            "a": "プライバシーページによると、モデル提供元にも、サーバーを持たないResident自身にも送られません。ウェブ検索、ページの取得、接続したサービスは、そのツールが必要とする内容を受け取り、それぞれにスイッチがあります。"
          },
          {
            "q": "Residentは誰が作っていますか？",
            "a": "App Storeの販売元は個人の開発者で、プライバシーページに会社の住所や国の記載はないため、ディレクトリには旗を表示していません。"
          },
          {
            "q": "Residentの最新バージョンは？",
            "a": "App Storeではバージョン1.0（2026年12月2日）、GitHubではリリースv1.0（2026年12月4日）で、メインブランチの最新コミットは2026年12月20日付です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Residentは若い無料のiPhoneアプリ（Apache 2.0）で、作者によれば小型のローカルモデルにツール、記憶、コネクタを与え、プルリクエストの作成まで行います。ショートカット自動化にはiOS 27、最大のモデルには12 GBの端末が必要で、作者自身も端末のモデルはクラウドよりずっと小さいと述べています。まず機密性のない作業で小型モデルを試し、ウェブツールは必要になるまでオフにしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Resident公式サイト](https://getresident.app) — 機能、モデル、FAQ。2026年12月26日に確認。",
          "[Residentのプライバシーページ](https://getresident.app/privacy/) — 2026年11月16日更新。",
          "[GitHubのResident](https://github.com/jflick58/resident) — README、Apache 2.0のライセンスファイル、リリースv1.0。",
          "[App Storeの掲載ページ](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — バージョン1.0、動作要件、プライバシーラベル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhoneとAndroid向けの無料のオープンソースのローカルAIクライアント。",
          "[Off Gridレビュー](/ja/power-local-llm/off-grid-ai-review) — スマートフォンとデスクトップ向けのオープンコアのローカルAIアプリ。",
          "[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — iPhoneとMac向けの有料ローカルAIアプリ。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident Review: agente de IA local que abre pull requests",
    "seoTitle": "Resident Review: agente de IA local que abre pull requests",
    "intro": "O Resident é um app de código aberto para iPhone e iPad que, segundo o autor, executa pequenos modelos de IA no aparelho e lhes dá ferramentas como busca na web, edição de arquivos e conectores.",
    "metaDescription": "Resident Review: app grátis para iPhone (Apache 2.0) que dá ferramentas a modelos locais pequenos e abre pull requests, segundo o autor.",
    "twitterDescription": "Resident Review: um agente no iPhone com modelos locais que, segundo o autor, edita arquivos e abre pull requests. Instalação e modelos.",
    "audience": "Pessoas que querem saber se o Resident executa modelos de IA local e ferramentas de agente em um iPhone, quais recursos exigem versões mais novas do iOS ou mais memória, o que pode sair do aparelho e quais afirmações as fontes não confirmam.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Resident",
    "targetKeywords": [
      "análise resident",
      "resident fully local ai agent",
      "getresident.app",
      "resident agente ia iphone",
      "resident ia local ios",
      "resident apache 2.0 app",
      "resident atalhos agente"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**O Resident é um agente gratuito para iPhone e iPad que roda um modelo pequeno no aparelho e, com o GitHub conectado, pode alterar código e abrir um pull request para você revisar, segundo o autor.** A versão 1.0 (2 de dezembro de 2026) tem licença Apache 2.0.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Resident precisa para rodar?",
        "answer": "iOS ou iPadOS 18 ou posterior. Segundo o autor, modelos maiores exigem mais memória, a ação de Atalhos exige iOS 27, o modelo integrado Apple Intelligence exige iOS 26 e um aparelho compatível, e o modelo de 27 bilhões de parâmetros exige 12 GB.",
        "bullets": [
          "O app é grátis na App Store, tem 52,7 MB e os modelos são baixados separadamente; o recomendado tem cerca de 1,3 GB.",
          "Segundo o autor, uma busca na web, um pedido de página ou um serviço conectado só recebe dados se você ligar essa ferramenta.",
          "O código-fonte é público no GitHub com licença Apache 2.0.",
          "O autor diz que o app não se compara ao Claude Code ou ao Codex, porque os modelos de celular são bem menores."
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
        "label": "Antes de instalar o Resident",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Resident?",
        "anchor": "what-is-resident"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Resident",
        "anchor": "setup"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Resident é um app para iPhone e iPad que executa pequenos modelos abertos no aparelho e os deixa pesquisar na web, editar arquivos, executar código e usar serviços conectados."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app, baixa um modelo como o LFM3 1.7B e pede tarefas em etapas; segundo o autor, os dados da conversa ficam no celular, a menos que uma ferramenta ativada os envie."
          }
        ],
        "items": [
          "Manutenção: versão 1.0 da App Store de 2 de dezembro de 2026, versão v1.0 do GitHub de 4 de dezembro, último commit de 20 de dezembro; não se aplica aviso de abandono.",
          "Preço e licença: grátis na App Store, sem compras no app listadas, e Apache 2.0 no GitHub.",
          "Limites: a ação de Atalhos exige iOS 27 e o modelo de 27B um iPhone de 12 GB, segundo o autor.",
          "Fabricante: o vendedor na App Store é um desenvolvedor individual e a página de privacidade não informa endereço nem país, então nenhuma bandeira de sede é exibida."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Resident. As afirmações de velocidade, qualidade e privacidade abaixo são do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Resident",
        "content": "**O Resident é grátis e de código aberto, mas alguns recursos principais exigem iOS 27 ou um iPhone de 12 GB, e seus resultados de teste vêm da própria suíte de testes.**",
        "items": [
          "O que o site não destaca: as [perguntas frequentes](https://getresident.app) dizem que a ação de Atalhos exige iOS 27, o Apple Intelligence iOS 26 e um aparelho compatível, e o modelo de 27B 12 GB; o resultado de 382 de 398 casos de teste vem, segundo o site, de uma suíte com serviços simulados.",
          "Limites conhecidos: o autor diz que um modelo pequeno pode errar e fica bem abaixo dos modelos por trás do Claude Code ou do Codex; a loja lista só inglês, a classificação etária é 16+ com “Unrestricted Web Access”, e a versão da App Store (1.0, 2 de dezembro de 2026) é anterior às mudanças mais recentes do repositório.",
          "Cuidado: segundo a [página de privacidade](https://getresident.app/privacy/), uma busca na web envia seus termos, ler uma página solicita o endereço dela, um conector recebe o que a chamada da ferramenta pede e um servidor que você adicionar, como o Ollama, recebe o seu chat; os três primeiros têm um interruptor em cada agente.",
          "Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Off Grid](/pt/power-local-llm/off-grid-ai-review) ou [Private LLM](/pt/power-local-llm/private-llm-review).",
          "O que esta página acrescenta: versão, limites de memória e fluxo de dados da página da loja, da página de privacidade e do repositório em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "O que é o Resident?",
        "content": [
          "**O Resident é um app para iPhone e iPad que, segundo o autor, executa modelos abertos com MLX no aparelho e os envolve em uma estrutura de agente.** O site lista ferramentas para listar, buscar, ler e editar arquivos em uma pasta visível no app Arquivos, um ambiente isolado de JavaScript sem rede, busca na web e leitura de páginas, habilidades salvas, memória, acesso a calendário e lembretes, e conectores para GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face e qualquer servidor MCP.",
          "O projeto é publicado no [GitHub](https://github.com/jflick58/resident) e em [getresident.app](https://getresident.app). O autor do site escreve que fez o app porque outros apps de celular ofereciam poucas ferramentas ou não ajudavam modelos pequenos a usá-las. A loja lista o app para iPhone e iPad e mostra ainda compatibilidade com Mac (Apple M1 ou posterior) e Apple Vision; o site diz “Made for iPhone and iPad”."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Resident é instalado pela App Store ou compilado a partir do código-fonte com o Xcode.**"
        ],
        "columns": [
          "Opção",
          "Onde obter"
        ],
        "rows": [
          {
            "Opção": "iPhone e iPad",
            "Onde obter": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "Opção": "Site",
            "Onde obter": "[getresident.app](https://getresident.app)"
          },
          {
            "Opção": "Página de privacidade",
            "Onde obter": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Onde obter": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "Versão analisada: 1.0, lançada na App Store em 2 de dezembro de 2026 (dados de consulta da Apple). O commit mais recente no GitHub na data da verificação é de 20 de dezembro de 2026. O app é grátis, tem 52,7 MB e exige iOS ou iPadOS 18.0 ou posterior; não havia compras no app listadas. Compilar a partir do código-fonte exige um Mac com Xcode e um iPhone real, segundo o README."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Resident",
        "content": [
          "**Pela App Store não é preciso conta, segundo o autor.**"
        ],
        "numberedItems": [
          "Instale o Resident pela App Store em um iPhone ou iPad com iOS 18 ou mais recente.",
          "Baixe um modelo; o autor recomenda começar pelo LFM3 1.7B (cerca de 1,3 GB em um iPhone recente).",
          "Escolha o agente Assistant ou Coder, ou escreva o seu, e ajuste o botão de cada ferramenta.",
          "Conecte um serviço como o GitHub entrando na página do próprio serviço.",
          "No iOS 27, adicione a ação Ask Resident em Atalhos para rodar o agente com o app fechado."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**O app roda a partir do iOS 18, mas vários recursos e os maiores modelos exigem software mais novo ou mais memória.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Sistema operacional",
            "O que as fontes dizem": "iOS ou iPadOS 18.0 ou posterior; a loja também lista macOS 15 com chip Apple M1 ou posterior e visionOS 2.0"
          },
          {
            "Item": "Ação de Atalhos",
            "O que as fontes dizem": "Exige iOS 27, segundo o autor"
          },
          {
            "Item": "Modelo Apple Intelligence",
            "O que as fontes dizem": "Exige iOS 26 e um aparelho compatível"
          },
          {
            "Item": "Memória para modelos grandes",
            "O que as fontes dizem": "O modelo de 27B exige 12 GB; modelos maiores pedem um aparelho recente com mais memória, e o app verifica a compatibilidade antes do download"
          },
          {
            "Item": "Tamanho do download",
            "O que as fontes dizem": "Modelo recomendado de cerca de 1,3 GB em um iPhone recente e menos de 1 GB em um mais antigo; o app em si tem 52,7 MB"
          },
          {
            "Item": "Idioma",
            "O que as fontes dizem": "A loja lista só inglês"
          }
        ],
        "note": "O autor informa cerca de 65 tokens por segundo para o LFM3 1.7B (6 bits) e de 7 a 10 para o modelo de 27B em um iPhone Duo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Os modelos rodam no aparelho com MLX; também dá para apontar para um servidor seu.**"
        ],
        "items": [
          "**LFM3 (Liquid AI):** pequeno e rápido, o ponto de partida recomendado.",
          "**Bonsai 2 (PrismML):** modelos maiores que enxergam imagens; o 27B precisa de 12 GB.",
          "**Qwen 3.5 e Gemma 4:** modelos oferecidos no app.",
          "**Apple Intelligence:** sem download, em aparelhos compatíveis.",
          "**Qualquer modelo MLX do Hugging Face** pelo link, ou um servidor seu como Ollama ou LM Studio."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem do site, do texto da loja ou do repositório do autor.**"
        ],
        "items": [
          "**Modelos.** LFM3 (Liquid AI), Bonsai 2 (PrismML), Qwen 3.5, Gemma 4, Apple Intelligence onde disponível, qualquer modelo MLX do Hugging Face por link ou um servidor seu, como Ollama ou LM Studio.",
          "**Arquivos e código.** Ferramentas para listar, buscar, ler, editar e gravar em uma pasta do app Arquivos, e um ambiente isolado de JavaScript sem rede nem acesso a arquivos.",
          "**Pull requests.** Com o GitHub conectado, o app clona um repositório, altera o código e abre um pull request para você revisar.",
          "**Web e conectores.** Busca e leitura de páginas sem conta nem chave, além de GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face, DeepWiki e qualquer servidor MCP, com login na página do serviço.",
          "**Habilidades, memória e agentes.** Instruções salvas que são carregadas quando um pedido corresponde, uma lista de fatos duradouros que você pode ler, editar ou desligar, e agentes com um interruptor por ferramenta.",
          "**Automação.** Uma ação “Ask Resident” em Atalhos que executa um agente com o app fechado, no iOS 27."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Pesquisar uma pergunta.** O autor mostra o modelo 1.7B buscando, lendo páginas e calculando com código.",
          "**Trabalhar com arquivos.** Coloque-os na pasta do app em Arquivos e peça para ler ou editar.",
          "**Abrir um pull request.** Com o GitHub conectado, descreva uma mudança pequena e revise.",
          "**Agendar uma tarefa.** Rode Ask Resident toda manhã pelo Atalhos (iOS 27)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Sair do app no meio da resposta.** A resposta pausa; use Atalhos para trabalho em segundo plano.",
          "**Tarefas longas no Atalhos.** O Atalhos para de esperar após alguns minutos; o README indica Wait for Resident.",
          "**Esperar conectores do Gmail ou Google Agenda.** Segundo o README, dependem do Google; calendários adicionados nos Ajustes do iOS funcionam.",
          "**Compilar para o simulador.** Modelos locais precisam de um iPhone real, segundo o README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a página de privacidade, o Resident não tem conta, análise de uso nem servidor próprio, então chats, memória, habilidades, ditado e modelos baixados ficam no aparelho.** Só sai o que uma ferramenta precisa: a busca na web envia os termos, ler uma página solicita o endereço dela, um conector recebe o que a chamada da ferramenta pede, os modelos são baixados do Hugging Face e um servidor que você adicionar recebe o seu chat.",
          "A página, atualizada em 16 de novembro de 2026, diz que os três primeiros têm um interruptor em cada agente e que, com eles desligados, nada do que você escreve sai do aparelho. Se você escolher o Apple Intelligence, o pedido é tratado pelo modelo integrado ao aparelho, conforme os termos da Apple. O rótulo de privacidade da App Store, preenchido pelo desenvolvedor e não verificado pela Apple, diz “Data Not Collected”."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do autor, não resultados de auditoria."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Donos de iPhone que querem testar um agente com ferramentas sobre um modelo local** e aceitam que modelos pequenos erram.",
          "**Desenvolvedores que querem ler ou alterar o código**, pois o app, a estrutura e a suíte de testes estão no GitHub com Apache 2.0.",
          "**Pessoas com um iPhone recente e iOS 27** que querem iniciar um agente pelos Atalhos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iPhone, Android",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Cliente de IA local de código aberto que baixa ou importa modelos"
          },
          {
            "App": "[Off Grid](/pt/power-local-llm/off-grid-ai-review)",
            "Plataformas": "iPhone, Android, Mac, Windows, Linux",
            "Preço / licença": "Núcleo grátis com nível Pro pago / MIT (celular), AGPL-3.0 (desktop)",
            "Diferença principal": "IA local de núcleo aberto em celular e desktop"
          },
          {
            "App": "[Private LLM](/pt/power-local-llm/private-llm-review)",
            "Plataformas": "iPhone, Mac",
            "Preço / licença": "Pago / código fechado",
            "Diferença principal": "App nativo para iPhone e Mac"
          }
        ],
        "note": "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Resident funciona offline?",
            "a": "O autor diz que sim, depois que há um modelo no aparelho; busca na web, leitura de páginas e conectores precisam de conexão."
          },
          {
            "q": "O Resident é grátis e de código aberto?",
            "a": "A App Store o lista como grátis e sem compras no app, e o repositório do GitHub traz o arquivo de licença Apache 2.0."
          },
          {
            "q": "Algo é enviado a um servidor?",
            "a": "Segundo a página de privacidade, nem a um provedor de modelos nem ao Resident, que não tem servidor; uma busca na web, um pedido de página ou um serviço conectado recebe o que essa ferramenta precisa, e cada um tem um interruptor."
          },
          {
            "q": "Quem faz o Resident?",
            "a": "O vendedor na App Store é um desenvolvedor individual e a página de privacidade não informa endereço nem país, então o diretório não mostra bandeira."
          },
          {
            "q": "Qual é a versão mais recente do Resident?",
            "a": "A versão 1.0 na App Store (2 de dezembro de 2026) e a versão v1.0 no GitHub (4 de dezembro de 2026); o commit mais recente do ramo principal é de 20 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Resident é um app jovem e gratuito para iPhone sob Apache 2.0 que, segundo o autor, cerca modelos locais pequenos de ferramentas, memória e conectores, até abrir um pull request. A automação em Atalhos exige iOS 27, o maior modelo um telefone de 12 GB, e o próprio autor admite que modelos de celular são bem menores que os da nuvem. Teste primeiro um modelo pequeno numa tarefa sem dados sensíveis e deixe as ferramentas web desligadas até precisar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Resident](https://getresident.app) — recursos, modelos e perguntas frequentes, lido em 26 de dezembro de 2026.",
          "[Página de privacidade do Resident](https://getresident.app/privacy/) — atualizada em 16 de novembro de 2026.",
          "[Resident no GitHub](https://github.com/jflick58/resident) — README, arquivo de licença Apache 2.0 e versão v1.0.",
          "[Página da App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — versão 1.0, requisitos e rótulo de privacidade."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de IA local gratuito e de código aberto para iPhone e Android.",
          "[Análise do Off Grid](/pt/power-local-llm/off-grid-ai-review) — um app de IA local de núcleo aberto para celular e desktop.",
          "[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app de IA local pago para iPhone e Mac."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Resident: وكيل ذكاء اصطناعي محلي يفتح طلبات سحب",
    "seoTitle": "مراجعة Resident: وكيل ذكاء اصطناعي محلي يفتح طلبات سحب",
    "intro": "Resident تطبيق مفتوح المصدر لهواتف iPhone وأجهزة iPad يشغّل، بحسب مؤلفه، نماذج ذكاء اصطناعي صغيرة على الجهاز ويمنحها أدوات مثل البحث على الويب وتحرير الملفات والموصّلات.",
    "metaDescription": "مراجعة Resident: تطبيق iPhone مجاني (Apache 2.0) يمنح النماذج المحلية الصغيرة أدوات، ويفتح طلبات سحب بحسب المطوّر.",
    "twitterDescription": "مراجعة Resident: وكيل على iPhone بنماذج محلية يحرّر الملفات ويفتح طلبات سحب بحسب المطوّر. الإعداد والنماذج.",
    "audience": "من يريد معرفة ما إذا كان Resident يشغّل نماذج ذكاء اصطناعي محلية وأدوات وكيل على iPhone، وأي الميزات تتطلب إصدارات iOS أحدث أو ذاكرة أكبر، وما الذي قد يغادر الجهاز، وما لم تؤكده المصادر.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Resident",
    "targetKeywords": [
      "مراجعة resident",
      "resident fully local ai agent",
      "getresident.app",
      "resident وكيل ذكاء اصطناعي iphone",
      "resident ذكاء اصطناعي محلي ios",
      "تطبيق resident بترخيص apache 2.0",
      "resident الاختصارات وكيل"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident وكيل مجاني لـ iPhone وiPad يشغّل نموذجًا صغيرًا على الجهاز، ويستطيع بحسب مطوّره، عند ربط GitHub، تعديل الشيفرة وفتح طلب سحب لتراجعه.** الإصدار 1.0 (2 ديسمبر 2026) مرخّص بـ Apache 2.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يحتاج Resident ليعمل؟",
        "answer": "نظام iOS أو iPadOS 18 أو أحدث. بحسب المؤلف، تحتاج النماذج الأكبر إلى ذاكرة أكبر، ويتطلب إجراء الاختصارات نظام iOS 27، ويتطلب نموذج Apple Intelligence المدمج نظام iOS 26 وجهازًا مدعومًا، ويتطلب النموذج بـ27 مليار معامل 12 غيغابايت.",
        "bullets": [
          "التطبيق مجاني على App Store وحجمه 52.7 ميغابايت، وتُنزَّل النماذج بشكل منفصل؛ والنموذج الموصى به نحو 1.3 غيغابايت.",
          "بحسب المؤلف، لا يتلقى البحث على الويب أو طلب الصفحة أو الخدمة المتصلة أي بيانات إلا إذا فعّلت تلك الأداة.",
          "الشفرة المصدرية علنية على GitHub بترخيص Apache 2.0.",
          "يقول المؤلف إن التطبيق لا يضاهي Claude Code أو Codex، لأن نماذج الهاتف أصغر بكثير."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Resident",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Resident؟",
        "anchor": "what-is-resident"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد Resident",
        "anchor": "setup"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident تطبيق لهواتف iPhone وأجهزة iPad يشغّل نماذج مفتوحة صغيرة على الجهاز ويتيح لها البحث على الويب وتحرير الملفات وتشغيل الشفرة واستخدام الخدمات المتصلة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتنزّل نموذجًا مثل LFM3 1.7B وتطلب منه مهامّ على خطوات؛ وبحسب المؤلف تبقى بيانات المحادثة على الهاتف ما لم ترسلها أداة فعّلتها."
          }
        ],
        "items": [
          "الصيانة: إصدار App Store 1.0 بتاريخ 2 ديسمبر 2026، وإصدار GitHub v1.0 في 4 ديسمبر، وآخر إيداع في 20 ديسمبر؛ فلا ينطبق تحذير المشروع المهجور.",
          "السعر والترخيص: مجاني على App Store دون مشتريات داخلية مدرجة، وApache 2.0 على GitHub.",
          "القيود: بحسب المؤلف، يتطلب إجراء الاختصارات نظام iOS 27، ويتطلب نموذج 27B جهاز iPhone بذاكرة 12 غيغابايت.",
          "المطوّر: البائع في App Store مطوّر فرد، ولا تذكر صفحة الخصوصية عنوانًا أو دولة، لذلك لا يظهر علم المقر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق Resident ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة والجودة والخصوصية هو أقوال المؤلف نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Resident",
        "content": "**Resident مجاني ومفتوح المصدر، لكن بعض ميزاته الرئيسية تتطلب iOS 27 أو iPhone بذاكرة 12 غيغابايت، ونتائج اختباراته مصدرها مجموعة اختبارات المؤلف نفسه.**",
        "items": [
          "ما لا يبرزه الموقع: تقول [الأسئلة الشائعة](https://getresident.app) إن إجراء الاختصارات يتطلب iOS 27، وApple Intelligence يتطلب iOS 26 وجهازًا مدعومًا، ونموذج 27B يتطلب 12 غيغابايت؛ ونتيجة 382 من 398 حالة اختبار تأتي، كما يذكر الموقع نفسه، من مجموعة اختبارات خدماتها محاكاة.",
          "قيود معروفة: يقول المؤلف إن النموذج الصغير قد يخطئ وإنه أدنى بكثير من النماذج التي تقف خلف Claude Code أو Codex؛ ويدرج المتجر الإنجليزية فقط، والتصنيف العمري 16+ مع «Unrestricted Web Access»، وإصدار App Store (1.0، 2 ديسمبر 2026) أقدم من آخر تغييرات المستودع.",
          "احذر: بحسب [صفحة الخصوصية](https://getresident.app/privacy/)، يرسل البحث على الويب مصطلحات البحث، وتطلب قراءة الصفحة عنوانها، ويتلقى الموصّل ما تطلبه استدعاءات الأداة، ويتلقى أي خادم تضيفه مثل Ollama محادثتك؛ وللثلاثة الأولى مفتاح في كل وكيل.",
          "البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Off Grid](/ar/power-local-llm/off-grid-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review).",
          "ما تضيفه هذه الصفحة: الإصدار وحدود الذاكرة وتدفق البيانات من صفحة المتجر وصفحة الخصوصية والمستودع في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "ما هو Resident؟",
        "content": [
          "**Resident تطبيق لهواتف iPhone وأجهزة iPad يشغّل، بحسب مؤلفه، نماذج مفتوحة عبر MLX على الجهاز ويضعها داخل إطار وكيل.** يدرج الموقع أدوات لسرد الملفات والبحث فيها وقراءتها وتحريرها في مجلد ظاهر في تطبيق الملفات، وبيئة JavaScript معزولة دون شبكة، والبحث على الويب وقراءة الصفحات، ومهارات محفوظة، وذاكرة، والوصول إلى التقويم والتذكيرات، وموصّلات لـGitHub وLinear وNotion وAtlassian وSentry وHugging Face وأي خادم MCP.",
          "يُنشر المشروع على [GitHub](https://github.com/jflick58/resident) وعلى [getresident.app](https://getresident.app). يكتب مؤلف الموقع أنه أنشأ التطبيق لأن تطبيقات الهاتف الأخرى قدّمت أدوات قليلة أو لم تساعد النماذج الصغيرة على استخدامها. يدرج المتجر التطبيق لـiPhone وiPad، ويعرض أيضًا التوافق مع Mac (Apple M1 أو أحدث) وApple Vision؛ ويقول الموقع «Made for iPhone and iPad»."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت Resident من App Store أو يُبنى من الشفرة المصدرية باستخدام Xcode.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "iPhone وiPad",
            "كيف تحصل عليه": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "كيف تحصل عليه": "[getresident.app](https://getresident.app)"
          },
          {
            "الخيار": "صفحة الخصوصية",
            "كيف تحصل عليه": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "كيف تحصل عليه": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "الإصدار الذي رُوجع: 1.0، المنشور على App Store في 2 ديسمبر 2026 (بيانات البحث من Apple). وآخر إيداع على GitHub وقت التحقق مؤرخ في 20 ديسمبر 2026. التطبيق مجاني وحجمه 52.7 ميغابايت ويتطلب iOS أو iPadOS 18.0 أو أحدث؛ ولم تُدرج مشتريات داخل التطبيق. وبحسب README يتطلب البناء من المصدر جهاز Mac عليه Xcode وهاتف iPhone حقيقيًا."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Resident",
        "content": [
          "**التثبيت من App Store لا يتطلب حسابًا بحسب المطوّر.**"
        ],
        "numberedItems": [
          "ثبّت Resident من App Store على iPhone أو iPad بنظام iOS 18 أو أحدث.",
          "نزّل نموذجًا؛ ويوصي المطوّر بالبدء بـ LFM3 1.7B (نحو 1.3 GB على iPhone حديث).",
          "اختر وكيل Assistant أو Coder أو اكتب وكيلك، واضبط مفتاح كل أداة.",
          "اربط خدمة مثل GitHub بتسجيل الدخول في صفحتها.",
          "على iOS 27 أضف إجراء Ask Resident في الاختصارات لتشغيل الوكيل والتطبيق مغلق."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**يعمل التطبيق من iOS 18 فما فوق، لكن عدة ميزات وأكبر النماذج تتطلب برمجيات أحدث أو ذاكرة أكبر.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "iOS أو iPadOS 18.0 أو أحدث؛ ويذكر المتجر أيضًا macOS 15 مع شريحة Apple M1 أو أحدث وvisionOS 2.0"
          },
          {
            "البند": "إجراء الاختصارات",
            "ما تقوله المصادر": "يتطلب iOS 27 بحسب المؤلف"
          },
          {
            "البند": "نموذج Apple Intelligence",
            "ما تقوله المصادر": "يتطلب iOS 26 وجهازًا مدعومًا"
          },
          {
            "البند": "الذاكرة للنماذج الكبيرة",
            "ما تقوله المصادر": "نموذج 27B يتطلب 12 غيغابايت؛ والنماذج الأكبر تحتاج جهازًا حديثًا بذاكرة أكبر، ويتحقق التطبيق من الملاءمة قبل التنزيل"
          },
          {
            "البند": "حجم التنزيل",
            "ما تقوله المصادر": "النموذج الموصى به نحو 1.3 غيغابايت على iPhone حديث وأقل من 1 غيغابايت على أقدم؛ وحجم التطبيق نفسه 52.7 ميغابايت"
          },
          {
            "البند": "اللغة",
            "ما تقوله المصادر": "يدرج المتجر الإنجليزية فقط"
          }
        ],
        "note": "يذكر المؤلف نحو 65 رمزًا في الثانية لـLFM3 1.7B (6 بت) و7 إلى 10 لنموذج 27B على iPhone Duo."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**تعمل النماذج على الجهاز عبر MLX، ويمكنك أيضًا توجيه التطبيق إلى خادمك.**"
        ],
        "items": [
          "**LFM3 (Liquid AI):** صغير وسريع، ونقطة البدء الموصى بها.",
          "**Bonsai 2 (PrismML):** نماذج أكبر تفهم الصور؛ ويحتاج 27B إلى 12 غيغابايت.",
          "**Qwen 3.5 وGemma 4:** نماذج متاحة داخل التطبيق.",
          "**Apple Intelligence:** بلا تنزيل على الأجهزة المدعومة.",
          "**أي نموذج MLX من Hugging Face** بالرابط، أو خادم تشغّله مثل Ollama أو LM Studio."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مأخوذ من موقع المؤلف أو نص المتجر أو المستودع.**"
        ],
        "items": [
          "**النماذج.** LFM3 (من Liquid AI) وBonsai 2 (من PrismML) وQwen 3.5 وGemma 4 وApple Intelligence حيثما توفر، وأي نموذج MLX من Hugging Face عبر رابط، أو خادم تشغّله بنفسك مثل Ollama أو LM Studio.",
          "**الملفات والشفرة.** أدوات للسرد والبحث والقراءة والتحرير والكتابة في مجلد بتطبيق الملفات، وبيئة JavaScript معزولة بلا شبكة وبلا وصول إلى الملفات.",
          "**طلبات السحب.** عند ربط GitHub، يستنسخ التطبيق مستودعًا ويغيّر الشفرة ويفتح طلب سحب لتراجعه.",
          "**الويب والموصّلات.** بحث وقراءة صفحات دون حساب أو مفتاح، إضافة إلى GitHub وLinear وNotion وAtlassian وSentry وHugging Face وDeepWiki وأي خادم MCP، مع تسجيل الدخول في صفحة الخدمة نفسها.",
          "**المهارات والذاكرة والوكلاء.** تعليمات محفوظة تُحمَّل عند مطابقة الطلب، وقائمة بحقائق دائمة يمكنك قراءتها وتعديلها أو إيقافها، ووكلاء لكل أداة عندهم مفتاح.",
          "**الأتمتة.** إجراء «Ask Resident» في الاختصارات الذي يشغّل وكيلًا والتطبيق مغلق، على iOS 27."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**البحث عن إجابة.** يعرض المطوّر نموذج 1.7B وهو يبحث ويقرأ الصفحات ويحسب بالشيفرة.",
          "**العمل على ملفاتك.** ضعها في مجلد التطبيق في تطبيق الملفات واطلب قراءتها أو تعديلها.",
          "**فتح طلب سحب.** بعد ربط GitHub صف تغييرًا صغيرًا وراجع النتيجة.",
          "**جدولة مهمة.** شغّل Ask Resident كل صباح من الاختصارات (iOS 27)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**مغادرة التطبيق أثناء الرد.** يتوقف الرد مؤقتًا؛ استخدم الاختصارات للعمل في الخلفية.",
          "**مهام طويلة في الاختصارات.** تتوقف الاختصارات عن الانتظار بعد دقائق؛ ويشير README إلى Wait for Resident.",
          "**انتظار موصّلي Gmail وتقويم Google.** بحسب README ما زالا بانتظار Google؛ وتعمل التقاويم المضافة من إعدادات iOS.",
          "**البناء للمحاكي.** تحتاج النماذج المحلية إلى iPhone حقيقي بحسب README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب صفحة الخصوصية، ليس لدى Resident حساب ولا تحليلات ولا خادم خاص به، لذا تبقى المحادثات والذاكرة والمهارات والإملاء والنماذج المنزّلة على الجهاز.** لا يغادر الجهاز إلا ما تحتاجه الأداة: يرسل البحث على الويب مصطلحات البحث، وتطلب قراءة الصفحة عنوانها، ويتلقى الموصّل ما يطلبه استدعاء الأداة، وتُنزَّل النماذج من Hugging Face، ويتلقى أي خادم تضيفه محادثتك.",
          "تقول الصفحة، المحدَّثة في 16 نوفمبر 2026، إن للثلاثة الأولى مفتاحًا في كل وكيل، وإنه مع إيقافها لا يغادر الجهاز شيء مما تكتبه. وإذا اخترت Apple Intelligence يعالج الطلب النموذجُ المدمج في الجهاز وفق شروط Apple. وملصق الخصوصية في App Store، الذي يملؤه المطوّر ولا تتحقق منه Apple، يقول «Data Not Collected»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المؤلف لا نتائج تدقيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مالكو iPhone الراغبون في تجربة وكيل بأدوات فوق نموذج محلي** ممن يقبلون أن النماذج الصغيرة تخطئ.",
          "**المطورون الراغبون في قراءة الشفرة أو تعديلها**، فالتطبيق والإطار ومجموعة الاختبارات على GitHub بترخيص Apache 2.0.",
          "**أصحاب iPhone حديث مع iOS 27** ممن يريدون تشغيل وكيل من الاختصارات."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "المنصات": "iPhone وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "عميل ذكاء اصطناعي محلي مفتوح المصدر يحمّل النماذج أو يستوردها"
          },
          {
            "التطبيق": "[Off Grid](/ar/power-local-llm/off-grid-ai-review)",
            "المنصات": "iPhone وAndroid وMac وWindows وLinux",
            "السعر / الترخيص": "نواة مجانية مع فئة Pro مدفوعة / MIT (الجوال) وAGPL-3.0 (سطح المكتب)",
            "الفرق الرئيسي": "ذكاء اصطناعي محلي بنواة مفتوحة على الهاتف وسطح المكتب"
          },
          {
            "التطبيق": "[Private LLM](/ar/power-local-llm/private-llm-review)",
            "المنصات": "iPhone وMac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق أصلي لـiPhone وMac"
          }
        ],
        "note": "تفاصيل المنافسين تتغير كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Resident دون اتصال؟",
            "a": "يقول المؤلف نعم بعد أن يكون هناك نموذج على الجهاز؛ أما البحث على الويب وقراءة الصفحات والموصّلات فتحتاج إلى اتصال."
          },
          {
            "q": "هل Resident مجاني ومفتوح المصدر؟",
            "a": "يدرجه App Store مجانيًا دون مشتريات داخل التطبيق، ويتضمن مستودع GitHub ملف ترخيص Apache 2.0."
          },
          {
            "q": "هل يُرسَل شيء إلى خادم؟",
            "a": "بحسب صفحة الخصوصية، لا إلى مزوّد نموذج ولا إلى Resident الذي لا خادم له؛ أما البحث على الويب أو طلب الصفحة أو الخدمة المتصلة فتتلقى ما تحتاجه تلك الأداة، ولكل منها مفتاح."
          },
          {
            "q": "من يصنع Resident؟",
            "a": "البائع في App Store مطوّر فرد، ولا تذكر صفحة الخصوصية عنوان شركة أو دولة، لذلك لا يعرض الدليل علمًا."
          },
          {
            "q": "ما أحدث إصدار من Resident؟",
            "a": "الإصدار 1.0 على App Store (2 ديسمبر 2026) والإصدار v1.0 على GitHub (4 ديسمبر 2026)؛ وآخر إيداع في الفرع الرئيسي مؤرخ في 20 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Resident تطبيق iPhone حديث ومجاني برخصة Apache 2.0 يحيط، بحسب مطوّره، النماذج المحلية الصغيرة بالأدوات والذاكرة والموصّلات حتى فتح طلب سحب. تتطلب أتمتة الاختصارات iOS 27 وأكبر نموذج هاتفًا بذاكرة 12 غيغابايت، ويقرّ المطوّر بأن نماذج الهاتف أصغر بكثير من نماذج السحابة. جرّب أولًا نموذجًا صغيرًا على مهمة غير حساسة وأبقِ أدوات الويب مغلقة حتى تحتاجها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Resident](https://getresident.app) — الميزات والنماذج والأسئلة الشائعة، قُرئ في 26 ديسمبر 2026.",
          "[صفحة خصوصية Resident](https://getresident.app/privacy/) — محدَّثة في 16 نوفمبر 2026.",
          "[Resident على GitHub](https://github.com/jflick58/resident) — README وملف ترخيص Apache 2.0 والإصدار v1.0.",
          "[صفحة App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — الإصدار 1.0 والمتطلبات وملصق الخصوصية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل ذكاء اصطناعي محلي مجاني ومفتوح المصدر لـiPhone وAndroid.",
          "[مراجعة Off Grid](/ar/power-local-llm/off-grid-ai-review) — تطبيق ذكاء اصطناعي محلي بنواة مفتوحة للهاتف وسطح المكتب.",
          "[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق ذكاء اصطناعي محلي مدفوع لـiPhone وMac."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident 评测：能发起拉取请求的本地 AI 智能体",
    "seoTitle": "Resident 评测：能发起拉取请求的本地 AI 智能体",
    "intro": "Resident 是一款开源的 iPhone 和 iPad 应用，据作者介绍，它在设备上运行小型 AI 模型，并为其提供网页搜索、文件编辑和连接器等工具。",
    "metaDescription": "Resident 评测：免费的 iPhone 应用（Apache 2.0），为端上小模型配备工具，开发者称还能发起拉取请求。",
    "twitterDescription": "Resident 评测：用本地模型运行的 iPhone 智能体，开发者称可编辑文件并发起拉取请求。安装与模型。",
    "audience": "想了解 Resident 是否在 iPhone 上运行本地 AI 模型和智能体工具、哪些功能需要更新的 iOS 或更多内存、哪些数据可能离开设备，以及哪些说法来源未能确认的读者。",
    "readTime": "阅读约 7 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resident 评测",
    "targetKeywords": [
      "resident 评测",
      "resident fully local ai agent",
      "getresident.app",
      "resident iphone ai 智能体",
      "resident 本地 ai ios",
      "resident apache 2.0 应用",
      "resident 快捷指令 智能体"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident 是一款免费的 iPhone 和 iPad 智能体，在设备上运行小模型；开发者称，连接 GitHub 后它能修改代码并发起供你审阅的拉取请求。**1.0 版（2026 年 12 月 2 日）采用 Apache 2.0 许可。",
    "quickAnswerTop": {
      "zh": {
        "question": "Resident 运行需要什么？",
        "answer": "iOS 或 iPadOS 18 及以上。据作者称，较大的模型需要更多内存，快捷指令操作需要 iOS 27，内置的 Apple Intelligence 模型需要 iOS 26 和受支持的设备，270 亿参数的模型需要 12 GB。",
        "bullets": [
          "应用在 App Store 免费，大小 52.7 MB，模型另行下载；推荐的模型约 1.3 GB。",
          "据作者称，只有在你开启相应工具时，网页搜索、页面请求或已连接的服务才会收到数据。",
          "源代码在 GitHub 上公开，采用 Apache 2.0。",
          "作者表示，由于手机上的模型小得多，该应用不及 Claude Code 或 Codex。"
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
        "label": "安装 Resident 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Resident 是什么？",
        "anchor": "what-is-resident"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Resident",
        "anchor": "setup"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "竞品与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident 是一款 iPhone 和 iPad 应用，在设备上运行小型开放模型，让它们搜索网页、编辑文件、运行代码并使用已连接的服务。"
          },
          {
            "type": "plain-terms",
            "text": "安装应用、下载 LFM3 1.7B 之类的模型，然后让它分步骤完成任务；据作者称，除非你启用的工具把数据发出，对话数据都留在手机上。"
          }
        ],
        "items": [
          "维护情况：App Store 1.0 版为 2026 年 12 月 2 日，GitHub v1.0 为 12 月 4 日，最新提交为 12 月 20 日；不适用停更警告。",
          "价格与许可：App Store 免费，未列出应用内购买，GitHub 上为 Apache 2.0。",
          "限制：据作者称，快捷指令操作需要 iOS 27，27B 模型需要 12 GB 的 iPhone。",
          "开发者：App Store 的卖家是个人开发者，隐私页面没有注明地址或国家，因此不显示总部旗帜。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测试 Resident。下文关于速度、质量和隐私的说法均为作者自己的说法。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Resident 之前",
        "content": "**Resident 免费且开源，但部分主打功能需要 iOS 27 或 12 GB 的 iPhone，并且它的测试结果来自作者自己的测试套件。**",
        "items": [
          "官网没有突出的内容：[常见问题](https://getresident.app)称快捷指令操作需要 iOS 27，Apple Intelligence 需要 iOS 26 和受支持的设备，27B 模型需要 12 GB；398 个测试用例中通过 382 个的结果，来自一套服务为模拟的测试套件，网站自己也有说明。",
          "已知限制：作者表示小型模型可能出错，远不及 Claude Code 或 Codex 背后的模型；商店仅列出英语，年龄分级为 16+ 并标注“Unrestricted Web Access”，App Store 版本（1.0，2026 年 12 月 2 日）早于仓库的最新改动。",
          "需要留意：据[隐私页面](https://getresident.app/privacy/)，网页搜索会发送搜索词，读取页面会请求其地址，连接器会收到工具调用所要求的内容，你添加的服务器（如 Ollama）会收到你的聊天；前三项在每个智能体中都有开关。",
          "替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Off Grid](/zh/power-local-llm/off-grid-ai-review) 或 [Private LLM](/zh/power-local-llm/private-llm-review)。",
          "本页补充的内容：把商店页面、隐私页面和仓库中的版本、内存和数据流向限制集中在一处。"
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "Resident 是什么？",
        "content": [
          "**Resident 是一款 iPhone 和 iPad 应用，据作者介绍，它用 MLX 在设备上运行开放模型，并把它们放进一套智能体框架中。** 官网列出的工具包括：在“文件”应用可见的文件夹中列出、搜索、读取和编辑文件；无网络的 JavaScript 沙盒；网页搜索和页面读取；已保存的技能；记忆；日历和提醒事项访问；以及面向 GitHub、Linear、Notion、Atlassian、Sentry、Hugging Face 和任意 MCP 服务器的连接器。",
          "项目发布在 [GitHub](https://github.com/jflick58/resident) 和 [getresident.app](https://getresident.app)。网站作者写道，之所以做这个应用，是因为其他手机应用要么工具很少，要么没有帮助小模型用好工具。商店列出该应用适用于 iPhone 和 iPad，并显示兼容 Mac（Apple M1 或更新）和 Apple Vision；官网写的是“Made for iPhone and iPad”。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Resident 从 App Store 安装，或用 Xcode 从源码构建。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "iPhone 和 iPad",
            "获取方式": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "选项": "官网",
            "获取方式": "[getresident.app](https://getresident.app)"
          },
          {
            "选项": "隐私页面",
            "获取方式": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "评测版本：1.0，于 2026 年 12 月 2 日在 App Store 发布（Apple 的查询数据）。核查时 GitHub 上最新提交日期为 2026 年 12 月 20 日。应用免费，大小 52.7 MB，需要 iOS 或 iPadOS 18.0 及以上；未列出应用内购买。据 README，从源码构建需要装有 Xcode 的 Mac 和一部真机 iPhone。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Resident",
        "content": [
          "**开发者称通过 App Store 安装无需账号。**"
        ],
        "numberedItems": [
          "在 iOS 18 或更新的 iPhone 或 iPad 上从 App Store 安装 Resident。",
          "下载模型；开发者建议从 LFM3 1.7B 开始（新款 iPhone 上约 1.3 GB）。",
          "选择 Assistant 或 Coder 智能体，或自己编写，并设置每个工具的开关。",
          "在 GitHub 等服务自己的页面登录以完成连接。",
          "在 iOS 27 上于快捷指令中添加 Ask Resident 操作，可在应用关闭时运行。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**应用可在 iOS 18 及以上运行，但若干功能和最大的模型需要更新的系统或更多内存。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "操作系统",
            "来源所述": "iOS 或 iPadOS 18.0 及以上；商店还列出搭载 Apple M1 或更新芯片的 macOS 15，以及 visionOS 2.0"
          },
          {
            "项目": "快捷指令操作",
            "来源所述": "据作者称需要 iOS 27"
          },
          {
            "项目": "Apple Intelligence 模型",
            "来源所述": "需要 iOS 26 和受支持的设备"
          },
          {
            "项目": "大模型所需内存",
            "来源所述": "27B 模型需要 12 GB；更大的模型需要内存更多的较新设备，应用会在下载前检查是否适配"
          },
          {
            "项目": "下载大小",
            "来源所述": "推荐模型在较新的 iPhone 上约 1.3 GB，在较旧的机型上不到 1 GB；应用本身 52.7 MB"
          },
          {
            "项目": "语言",
            "来源所述": "商店仅列出英语"
          }
        ],
        "note": "作者报告在 iPhone Duo 上，LFM3 1.7B（6 位）约每秒 65 个词元，27B 模型每秒 7 至 10 个。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**模型通过 MLX 在设备上运行，也可指向你自己的服务器。**"
        ],
        "items": [
          "**LFM3（Liquid AI）：**小而快，推荐起步。",
          "**Bonsai 2（PrismML）：**可看图的较大模型；27B 需要 12 GB。",
          "**Qwen 3.5 与 Gemma 4：**应用内提供的模型。",
          "**Apple Intelligence：**支持的设备无需下载。",
          "**任意 Hugging Face 上的 MLX 模型**可用链接添加，也可使用 Ollama、LM Studio 等自有服务器。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下每一项都来自作者的官网、商店文字或仓库，均未经测试。**"
        ],
        "items": [
          "**模型。** LFM3（Liquid AI）、Bonsai 2（PrismML）、Qwen 3.5、Gemma 4、支持的设备上的 Apple Intelligence、通过链接添加的任意 Hugging Face MLX 模型，或你自己运行的服务器（如 Ollama 或 LM Studio）。",
          "**文件与代码。** 在“文件”应用的文件夹中列出、搜索、读取、编辑和写入的工具，以及无网络、无文件访问的 JavaScript 沙盒。",
          "**拉取请求。** 连接 GitHub 后，应用会克隆仓库、修改代码并开启拉取请求供你审阅。",
          "**网页与连接器。** 无需账号或密钥的搜索和页面读取，以及 GitHub、Linear、Notion、Atlassian、Sentry、Hugging Face、DeepWiki 和任意 MCP 服务器，在服务自己的页面登录。",
          "**技能、记忆与智能体。** 请求匹配时才加载的已保存指令，可查看、编辑或关闭的长期事实列表，以及每个工具都有开关的智能体。",
          "**自动化。** 快捷指令中的“Ask Resident”操作，可在应用关闭时运行智能体，需要 iOS 27。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**查资料。**开发者展示 1.7B 模型搜索、阅读网页并用代码计算。",
          "**处理文件。**把文件放进“文件”应用中的应用文件夹，让它读取或修改。",
          "**发起拉取请求。**连接 GitHub 后描述一处小改动并审阅结果。",
          "**定时任务。**在 iOS 27 上用快捷指令每天早上运行 Ask Resident。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**回复中途离开应用。**应用内回复会暂停；后台任务请用快捷指令。",
          "**快捷指令里跑长任务。**几分钟后快捷指令停止等待；README 提到 Wait for Resident。",
          "**期待 Gmail 或 Google 日历连接器。**README 称仍在等 Google；在 iOS 设置中添加的日历可用。",
          "**为模拟器构建。**README 称端上模型需要真机 iPhone。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私页面，Resident 没有账号、分析或自己的服务器，因此聊天、记忆、技能、听写和已下载的模型都留在设备上。** 只有工具所需的内容才会离开：网页搜索发送搜索词，读取页面请求其地址，连接器收到工具调用所要求的内容，模型从 Hugging Face 下载，你添加的服务器会收到你的聊天。",
          "该页面最近更新于 2026 年 11 月 16 日，称前三项在每个智能体中都有开关，关闭后你写的内容不会离开设备。若选择 Apple Intelligence，请求由设备内置的模型按 Apple 的条款处理。App Store 隐私标签由开发者填写，未经 Apple 验证，显示为“Data Not Collected”。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是作者的说法，不是审计结果。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**想在本地模型上试用带工具的智能体的 iPhone 用户**，并能接受小模型会出错。",
          "**想阅读或修改代码的开发者**，因为应用、框架和测试套件都在 GitHub 上以 Apache 2.0 公开。",
          "**使用较新 iPhone 和 iOS 27 的人**，想从快捷指令运行智能体。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iPhone、Android",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "下载或导入模型的开源本地 AI 客户端"
          },
          {
            "应用": "[Off Grid](/zh/power-local-llm/off-grid-ai-review)",
            "平台": "iPhone、Android、Mac、Windows、Linux",
            "价格 / 许可证": "免费核心加付费 Pro 档 / MIT（移动端）、AGPL-3.0（桌面端）",
            "主要区别": "覆盖手机和桌面的开放核心本地 AI"
          },
          {
            "应用": "[Private LLM](/zh/power-local-llm/private-llm-review)",
            "平台": "iPhone、Mac",
            "价格 / 许可证": "付费 / 闭源",
            "主要区别": "面向 iPhone 和 Mac 的原生应用"
          }
        ],
        "note": "竞品信息经常变化；请在各应用自己的页面确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Resident 可以离线使用吗？",
            "a": "作者称，设备上有模型后可以；网页搜索、页面读取和连接器需要联网。"
          },
          {
            "q": "Resident 免费且开源吗？",
            "a": "App Store 显示为免费且未列出应用内购买，GitHub 仓库包含 Apache 2.0 许可证文件。"
          },
          {
            "q": "会有数据发送到服务器吗？",
            "a": "据隐私页面，不会发给模型提供方，也不会发给没有服务器的 Resident；网页搜索、页面请求或已连接的服务会收到该工具所需的内容，且每项都有开关。"
          },
          {
            "q": "谁开发了 Resident？",
            "a": "App Store 的卖家是个人开发者，隐私页面没有注明公司地址或国家，因此目录不显示旗帜。"
          },
          {
            "q": "Resident 的最新版本是什么？",
            "a": "App Store 为 1.0 版（2026 年 12 月 2 日），GitHub 为发布 v1.0（2026 年 12 月 4 日）；主分支最新提交日期为 2026 年 12 月 20 日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Resident 是一款年轻的免费 iPhone 应用（Apache 2.0）；开发者称它为小型本地模型配上工具、记忆和连接器，直至发起拉取请求。快捷指令自动化需要 iOS 27，最大模型需要 12 GB 手机，开发者也承认手机模型远小于云端模型。请先用小模型处理不敏感任务，网页工具在需要时再开启。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Resident 官网](https://getresident.app) — 功能、模型和常见问题，阅读于 2026 年 12 月 26 日。",
          "[Resident 隐私页面](https://getresident.app/privacy/) — 最近更新于 2026 年 11 月 16 日。",
          "[GitHub 上的 Resident](https://github.com/jflick58/resident) — README、Apache 2.0 许可证文件和发布 v1.0。",
          "[App Store 页面](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — 1.0 版、系统要求和隐私标签。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iPhone 和 Android 的免费开源本地 AI 客户端。",
          "[Off Grid 评测](/zh/power-local-llm/off-grid-ai-review) — 覆盖手机和桌面的开放核心本地 AI 应用。",
          "[Private LLM 评测](/zh/power-local-llm/private-llm-review) — 面向 iPhone 和 Mac 的付费本地 AI 应用。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Local AI Agents & Tool Use",
    "title": "Resident 리뷰: 풀 리퀘스트도 여는 로컬 AI 에이전트",
    "seoTitle": "Resident 리뷰: 풀 리퀘스트도 여는 로컬 AI 에이전트",
    "intro": "Resident는 제작자에 따르면 작은 AI 모델을 기기에서 실행하고 웹 검색, 파일 편집, 커넥터 같은 도구를 쓰게 해 주는 오픈소스 iPhone·iPad 앱입니다.",
    "metaDescription": "Resident 리뷰: 기기 속 소형 모델에 도구를 주는 무료 iPhone 앱(Apache 2.0). 개발자에 따르면 풀 리퀘스트도 열 수 있습니다.",
    "twitterDescription": "Resident 리뷰: 로컬 모델로 도는 iPhone 에이전트. 개발자에 따르면 파일 편집과 풀 리퀘스트도 가능. 설치와 모델.",
    "audience": "Resident가 로컬 AI 모델과 에이전트 도구를 iPhone에서 실행하는지, 어떤 기능에 최신 iOS나 더 많은 메모리가 필요한지, 기기 밖으로 나갈 수 있는 데이터는 무엇인지, 출처가 확인해 주지 않은 주장은 무엇인지 알고 싶은 사람.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resident 리뷰",
    "targetKeywords": [
      "resident 리뷰",
      "resident fully local ai agent",
      "getresident.app",
      "resident 아이폰 ai 에이전트",
      "resident 로컬 ai ios",
      "resident apache 2.0 앱",
      "resident 단축어 에이전트"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad"
    ],
    "leadAnswerBlock": "**Resident는 기기에서 소형 모델을 실행하는 무료 iPhone·iPad 에이전트로, 개발자에 따르면 GitHub를 연결하면 코드를 고치고 검토용 풀 리퀘스트를 열 수 있습니다.** 버전 1.0(2026년 12월 2일)은 Apache 2.0 라이선스입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Resident를 실행하려면 무엇이 필요한가요?",
        "answer": "iOS 또는 iPadOS 18 이상입니다. 제작자에 따르면 큰 모델은 메모리가 더 필요하고, 단축어 동작에는 iOS 27, 내장 Apple Intelligence 모델에는 iOS 26과 지원 기기, 270억 파라미터 모델에는 12GB가 필요합니다.",
        "bullets": [
          "앱은 App Store에서 무료이고 크기는 52.7MB이며 모델은 따로 내려받습니다. 권장 모델은 약 1.3GB입니다.",
          "제작자에 따르면 웹 검색, 페이지 요청, 연결한 서비스는 해당 도구를 켰을 때만 데이터를 받습니다.",
          "소스 코드는 GitHub에 Apache 2.0으로 공개되어 있습니다.",
          "제작자는 휴대폰 모델이 훨씬 작아서 Claude Code나 Codex만큼은 아니라고 말합니다."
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
        "label": "Resident를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Resident란?",
        "anchor": "what-is-resident"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "Resident 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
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
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resident는 작은 오픈 모델을 기기에서 실행하고 웹 검색, 파일 편집, 코드 실행, 연결된 서비스 사용을 맡기는 iPhone·iPad 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 LFM3 1.7B 같은 모델을 내려받아 여러 단계의 작업을 시킵니다. 제작자에 따르면 켜 둔 도구가 보내지 않는 한 대화 데이터는 휴대폰에 남습니다."
          }
        ],
        "items": [
          "유지보수: App Store 1.0 버전은 2026년 12월 2일, GitHub v1.0은 12월 4일, 최신 커밋은 12월 20일입니다. 방치 프로젝트 경고는 해당하지 않습니다.",
          "가격과 라이선스: App Store에서 무료이며 앱 내 구매 표시는 없고, GitHub에서는 Apache 2.0입니다.",
          "제약: 제작자에 따르면 단축어 동작에는 iOS 27, 27B 모델에는 12GB iPhone이 필요합니다.",
          "제작사: App Store 판매자는 개인 개발자이며 개인정보 페이지에 주소나 국가가 없어 본사 국기는 표시하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Resident를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 설명은 제작자의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Resident를 설치하기 전에",
        "content": "**Resident는 무료 오픈소스이지만 일부 대표 기능에는 iOS 27이나 12GB iPhone이 필요하고, 테스트 결과는 제작자 자신의 테스트 모음에서 나온 것입니다.**",
        "items": [
          "공식 사이트가 앞세우지 않는 점: [FAQ](https://getresident.app)는 단축어 동작에 iOS 27, Apple Intelligence에 iOS 26과 지원 기기, 27B 모델에 12GB가 필요하다고 밝힙니다. 398개 테스트 중 382개라는 결과는 사이트 스스로 밝히듯 서비스를 모의한 테스트 모음에서 나온 것입니다.",
          "알려진 한계: 제작자는 작은 모델이 틀릴 수 있고 Claude Code나 Codex 뒤의 모델보다 훨씬 못하다고 말합니다. 스토어는 영어만 표시하고, 연령 등급은 16+이며 “Unrestricted Web Access”가 표시되고, App Store 빌드(1.0, 2026년 12월 2일)는 저장소의 최신 변경보다 오래되었습니다.",
          "주의할 점: [개인정보 페이지](https://getresident.app/privacy/)에 따르면 웹 검색은 검색어를 보내고, 페이지 읽기는 그 주소를 요청하고, 커넥터는 도구 호출이 요구하는 내용을 받고, 직접 추가한 Ollama 같은 서버는 채팅을 받습니다. 앞의 세 가지에는 에이전트마다 스위치가 있습니다.",
          "대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Off Grid](/ko/power-local-llm/off-grid-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review).",
          "이 페이지가 더하는 것: 스토어 페이지, 개인정보 페이지, 저장소에서 가져온 버전, 메모리, 데이터 흐름의 한계를 한곳에 모았습니다."
        ]
      },
      "overview": {
        "id": "what-is-resident",
        "title": "Resident란?",
        "content": [
          "**Resident는 제작자에 따르면 MLX로 오픈 모델을 기기에서 실행하고 에이전트 하네스로 감싼 iPhone·iPad 앱입니다.** 사이트에는 파일 앱에서 보이는 폴더의 파일을 나열·검색·읽기·편집하는 도구, 네트워크가 없는 JavaScript 샌드박스, 웹 검색과 페이지 읽기, 저장된 스킬, 메모리, 캘린더와 미리 알림 접근, GitHub·Linear·Notion·Atlassian·Sentry·Hugging Face 및 모든 MCP 서버용 커넥터가 나옵니다.",
          "프로젝트는 [GitHub](https://github.com/jflick58/resident)와 [getresident.app](https://getresident.app)에 공개되어 있습니다. 사이트 작성자는 다른 휴대폰 앱은 도구가 적거나 작은 모델이 도구를 쓰도록 돕지 않아서 이 앱을 만들었다고 적습니다. 스토어는 iPhone과 iPad용으로 표시하고 Mac(Apple M1 이상)과 Apple Vision 호환도 보여 주며, 사이트에는 “Made for iPhone and iPad”라고 되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Resident는 App Store에서 설치하거나 Xcode로 소스에서 빌드합니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "iPhone과 iPad",
            "입수 방법": "[App Store](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938)"
          },
          {
            "항목": "공식 사이트",
            "입수 방법": "[getresident.app](https://getresident.app)"
          },
          {
            "항목": "개인정보 페이지",
            "입수 방법": "[getresident.app/privacy](https://getresident.app/privacy/)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "[GitHub](https://github.com/jflick58/resident)"
          }
        ],
        "note": "확인한 버전: 1.0. App Store에서 2026년 12월 2일에 출시되었습니다(Apple 조회 데이터). 확인 시점의 GitHub 최신 커밋은 2026년 12월 20일자입니다. 앱은 무료이고 크기는 52.7MB이며 iOS 또는 iPadOS 18.0 이상이 필요하고 앱 내 구매 표시는 없었습니다. README에 따르면 소스에서 빌드하려면 Xcode가 있는 Mac과 실제 iPhone이 필요합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Resident 설치 방법",
        "content": [
          "**개발자에 따르면 App Store 설치에는 계정이 필요 없습니다.**"
        ],
        "numberedItems": [
          "iOS 18 이상 iPhone이나 iPad에서 App Store의 Resident를 설치합니다.",
          "모델을 내려받습니다. 개발자는 LFM3 1.7B(최신 iPhone에서 약 1.3 GB)부터 권장합니다.",
          "Assistant 또는 Coder 에이전트를 고르거나 직접 만들고 도구별 스위치를 설정합니다.",
          "GitHub 같은 서비스는 해당 서비스 페이지에서 로그인해 연결합니다.",
          "앱을 닫고 실행하려면 iOS 27의 단축어에 Ask Resident 동작을 추가합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**앱은 iOS 18 이상에서 실행되지만, 일부 기능과 가장 큰 모델에는 더 새로운 소프트웨어나 더 많은 메모리가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "출처의 설명": "iOS 또는 iPadOS 18.0 이상이며, 스토어에는 Apple M1 칩 이상의 macOS 15와 visionOS 2.0도 표시됨"
          },
          {
            "항목": "단축어 동작",
            "출처의 설명": "제작자에 따르면 iOS 27 필요"
          },
          {
            "항목": "Apple Intelligence 모델",
            "출처의 설명": "iOS 26과 지원 기기 필요"
          },
          {
            "항목": "큰 모델에 필요한 메모리",
            "출처의 설명": "27B 모델은 12GB가 필요하고, 더 큰 모델은 메모리가 더 많은 최신 기기가 필요하며, 앱이 다운로드 전에 적합 여부를 확인함"
          },
          {
            "항목": "다운로드 크기",
            "출처의 설명": "권장 모델은 최신 iPhone에서 약 1.3GB, 오래된 기기에서 1GB 미만이며 앱 자체는 52.7MB"
          },
          {
            "항목": "언어",
            "출처의 설명": "스토어는 영어만 표시"
          }
        ],
        "note": "제작자는 iPhone Duo에서 LFM3 1.7B(6비트)가 초당 약 65토큰, 27B 모델이 7~10토큰이라고 보고합니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**모델은 MLX로 기기에서 실행되며, 직접 운영하는 서버를 지정할 수도 있습니다.**"
        ],
        "items": [
          "**LFM3(Liquid AI):** 작고 빠른 권장 시작 모델.",
          "**Bonsai 2(PrismML):** 이미지를 보는 더 큰 모델이며 27B는 12 GB가 필요합니다.",
          "**Qwen 3.5와 Gemma 4:** 앱에서 제공하는 모델.",
          "**Apple Intelligence:** 지원 기기에서는 다운로드가 필요 없습니다.",
          "**Hugging Face의 모든 MLX 모델**을 링크로 추가하거나 Ollama, LM Studio 같은 자체 서버를 씁니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 제작자의 공식 사이트, 스토어 설명, 저장소에서 가져온 것이며, 어느 것도 테스트하지 않았습니다.**"
        ],
        "items": [
          "**모델.** LFM3(Liquid AI), Bonsai 2(PrismML), Qwen 3.5, Gemma 4, 가능한 기기의 Apple Intelligence, 링크로 추가하는 Hugging Face의 모든 MLX 모델, 또는 Ollama·LM Studio 같은 직접 운영하는 서버.",
          "**파일과 코드.** 파일 앱의 폴더에서 나열·검색·읽기·편집·쓰기를 하는 도구와, 네트워크도 파일 접근도 없는 JavaScript 샌드박스.",
          "**풀 리퀘스트.** GitHub를 연결하면 앱이 저장소를 복제하고 코드를 바꾼 뒤 검토용 풀 리퀘스트를 엽니다.",
          "**웹과 커넥터.** 계정이나 키 없는 검색과 페이지 읽기, 그리고 GitHub, Linear, Notion, Atlassian, Sentry, Hugging Face, DeepWiki 및 모든 MCP 서버. 로그인은 해당 서비스의 페이지에서 합니다.",
          "**스킬, 메모리, 에이전트.** 요청이 맞을 때 불러오는 저장된 지침, 읽고 편집하거나 끌 수 있는 장기 사실 목록, 도구마다 스위치가 있는 에이전트.",
          "**자동화.** iOS 27에서 앱이 닫힌 채 에이전트를 실행하는 단축어의 “Ask Resident” 동작."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**질문 조사.** 개발자 예시에서 1.7B 모델이 검색하고 페이지를 읽고 코드로 계산합니다.",
          "**파일 작업.** 파일 앱의 앱 폴더에 두고 읽기나 수정을 요청합니다.",
          "**풀 리퀘스트.** GitHub 연결 후 작은 변경을 설명하고 결과를 검토합니다.",
          "**예약 작업.** iOS 27에서 단축어로 매일 아침 Ask Resident를 실행합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**답변 중 앱 벗어나기.** 앱 안의 답변은 일시 정지됩니다. 백그라운드 작업은 단축어를 쓰세요.",
          "**단축어의 긴 작업.** 몇 분 뒤 단축어가 대기를 멈춥니다. README는 Wait for Resident를 안내합니다.",
          "**Gmail·Google 캘린더 커넥터 기대.** README에 따르면 Google을 기다리는 중이며, iOS 설정에서 추가한 캘린더는 동작합니다.",
          "**시뮬레이터용 빌드.** README에 따르면 기기 내 모델에는 실제 iPhone이 필요합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**개인정보 페이지에 따르면 Resident에는 계정, 분석, 자체 서버가 없어 채팅, 메모리, 스킬, 받아쓰기, 내려받은 모델이 기기에 남습니다.** 기기를 떠나는 것은 도구가 필요로 하는 것뿐입니다. 웹 검색은 검색어를 보내고, 페이지 읽기는 그 주소를 요청하고, 커넥터는 도구 호출이 요구하는 내용을 받고, 모델은 Hugging Face에서 내려받으며, 추가한 서버는 채팅을 받습니다.",
          "2026년 11월 16일에 갱신된 이 페이지는 앞의 세 가지에 에이전트마다 스위치가 있으며 이를 끄면 입력한 내용이 기기를 떠나지 않는다고 밝힙니다. Apple Intelligence를 고르면 요청은 기기에 내장된 모델이 Apple의 약관에 따라 처리합니다. App Store 개인정보 라벨은 개발자가 작성한 것으로 Apple이 검증하지 않았으며 “Data Not Collected”로 표시됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작자의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**로컬 모델 위에서 도구를 쓰는 에이전트를 시험해 보고 싶은 iPhone 사용자**로, 작은 모델이 틀릴 수 있음을 받아들이는 사람.",
          "**코드를 읽거나 수정하고 싶은 개발자.** 앱, 하네스, 테스트 모음이 GitHub에 Apache 2.0으로 공개되어 있습니다.",
          "**최신 iPhone과 iOS 27을 쓰는 사람**으로, 단축어에서 에이전트를 실행하고 싶은 사람."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "플랫폼": "iPhone, Android",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "모델을 내려받거나 가져오는 오픈소스 로컬 AI 클라이언트"
          },
          {
            "앱": "[Off Grid](/ko/power-local-llm/off-grid-ai-review)",
            "플랫폼": "iPhone, Android, Mac, Windows, Linux",
            "가격 / 라이선스": "무료 코어와 유료 Pro 등급 / MIT(모바일), AGPL-3.0(데스크톱)",
            "핵심 차이": "휴대폰과 데스크톱을 아우르는 오픈코어 로컬 AI"
          },
          {
            "앱": "[Private LLM](/ko/power-local-llm/private-llm-review)",
            "플랫폼": "iPhone, Mac",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "핵심 차이": "iPhone과 Mac용 네이티브 앱"
          }
        ],
        "note": "경쟁 앱의 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Resident는 오프라인에서 동작하나요?",
            "a": "제작자에 따르면 기기에 모델이 있으면 동작하며, 웹 검색, 페이지 읽기, 커넥터는 연결이 필요합니다."
          },
          {
            "q": "Resident는 무료이고 오픈소스인가요?",
            "a": "App Store에서는 무료이며 앱 내 구매 표시가 없고, GitHub 저장소에는 Apache 2.0 라이선스 파일이 있습니다."
          },
          {
            "q": "서버로 무언가 전송되나요?",
            "a": "개인정보 페이지에 따르면 모델 제공업체에도, 서버가 없는 Resident에도 전송되지 않습니다. 웹 검색, 페이지 요청, 연결한 서비스는 해당 도구가 필요로 하는 내용을 받으며 각각 스위치가 있습니다."
          },
          {
            "q": "Resident는 누가 만드나요?",
            "a": "App Store 판매자는 개인 개발자이며 개인정보 페이지에 회사 주소나 국가가 없어 디렉터리에는 국기를 표시하지 않습니다."
          },
          {
            "q": "Resident의 최신 버전은 무엇인가요?",
            "a": "App Store에서는 버전 1.0(2026년 12월 2일), GitHub에서는 릴리스 v1.0(2026년 12월 4일)이며, 메인 브랜치의 최신 커밋은 2026년 12월 20일자입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Resident는 Apache 2.0의 새 무료 iPhone 앱으로, 개발자에 따르면 작은 로컬 모델에 도구와 메모리, 커넥터를 붙여 풀 리퀘스트 생성까지 합니다. 단축어 자동화는 iOS 27, 가장 큰 모델은 12 GB 휴대폰이 필요하며, 개발자 스스로도 휴대폰 모델이 클라우드보다 훨씬 작다고 말합니다. 먼저 민감하지 않은 작업으로 소형 모델을 써 보고 웹 도구는 필요할 때까지 꺼 두세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Resident 공식 사이트](https://getresident.app) — 기능, 모델, FAQ. 2026년 12월 26일에 확인.",
          "[Resident 개인정보 페이지](https://getresident.app/privacy/) — 2026년 11월 16일 갱신.",
          "[GitHub의 Resident](https://github.com/jflick58/resident) — README, Apache 2.0 라이선스 파일, 릴리스 v1.0.",
          "[App Store 페이지](https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938) — 버전 1.0, 요구 사항, 개인정보 라벨."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 무료 오픈소스 로컬 AI 클라이언트.",
          "[Off Grid 리뷰](/ko/power-local-llm/off-grid-ai-review) — 휴대폰과 데스크톱용 오픈코어 로컬 AI 앱.",
          "[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iPhone과 Mac용 유료 로컬 AI 앱."
        ]
      }
    }
  }
}
