// Hillnote Review: Local-First Markdown Notes With On-Device AI
// Slug: hillnote-review
// Companion to: logseq-review, tolaria-review, siyuan-review, blinko-review
// Sources: hillnote.com (download, desktop, pricing, privacy, terms, about, security, docs), colloqi.com,
// github.com/Rajathbail/hillnote (README, Releases v0.46.0 of 2026-12-15), the App Store listing (0.33.86 of
// 2026-12-13) and the Google Play listing (0.33.86 of 2026-12-12), all checked 2026-12-18 — no hands-on
// testing. Plan prices are the maker's USD figures, never converted.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-en.webp",
    "title": "Hillnote Review: Local-First Markdown Notes With On-Device AI",
    "seoTitle": "Hillnote Review: Local-First Markdown Notes and AI",
    "intro": "Hillnote is a notes workspace for Mac, Windows, iPhone, iPad and Android that stores your work as plain Markdown files on your own device and adds AI on top: local models through a built-in Ollama engine and Apple Intelligence, optional cloud models and optional sync. The App Store lists Rajath Bail as the seller. This review is based on the [download page](https://hillnote.com/download), the [pricing page](https://hillnote.com/pricing), the privacy policy, the terms, the documentation, the [GitHub releases](https://github.com/Rajathbail/hillnote/releases/latest) and the store listings; PromptQuorum has not tested the app hands-on.",
    "metaDescription": "Hillnote review: local-first Markdown notes for Mac, Windows, iPhone and Android with local AI via Ollama, optional cloud models and sync. Free plan.",
    "twitterDescription": "Hillnote review: Markdown notes stored on your own disk, with local AI through Ollama and Apple Intelligence and paid cloud extras. What the sources confirm and what they do not.",
    "audience": "Note-takers on Mac, Windows or a phone who want to know where Hillnote keeps their notes, what its AI does locally, what the plans cost and which claims the sources leave open.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hillnote review",
    "targetKeywords": [
      "hillnote review",
      "hillnote app",
      "local-first markdown notes app",
      "markdown notes app with local ai",
      "notes app with ollama",
      "offline ai notes app",
      "hillnote pricing"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote is a Markdown notes workspace for Mac, Windows, iPhone, iPad and Android that keeps files on your own disk and adds local AI and optional cloud models.** The apps send anonymous usage analytics by default, which you can switch off.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Hillnote need an account or an internet connection?",
        "answer": "Per the maker, no: notes are plain Markdown files in a folder you choose, editing and local AI work offline without sign-up, and sync is off until you turn it on. Cloud models, sync, publishing and anonymous analytics use the internet.",
        "bullets": [
          "Sync is set per workspace, so one workspace can stay on the device while another syncs.",
          "Mac and Windows builds come from GitHub Releases; the phone apps come from the App Store and Google Play.",
          "Claude, ChatGPT, Codex and Cursor can connect through MCP or read the workspace folder directly.",
          "Hillnote writes AGENTS.md and CLAUDE.md context files so outside AI tools can find their way around a workspace."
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
        "label": "What Is Hillnote?",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Get Started",
        "anchor": "getting-started"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Hillnote is a local-first Markdown notes workspace for Mac, Windows, iPhone, iPad and Android with on-device AI, optional cloud models and optional sync."
          },
          {
            "type": "plain-terms",
            "text": "Your notes are ordinary text files on your own disk; an AI assistant can read and edit them, either with a model on your machine or with a cloud model you choose."
          }
        ],
        "items": [
          "Maintenance: desktop version 0.46.0 was released on 15 December 2026, the Android app was updated on 12 December and the iPhone app on 13 December 2026, so no stale-project warning applies.",
          "Cost: a free plan plus paid Plus, Pro and Team plans; the figures are in the Get It table.",
          "AI: a built-in Ollama engine on desktop, Apple Intelligence or other on-device AI on phones, built-in and downloadable models on iPhone, and optional cloud models.",
          "Licence: the terms call the core app proprietary; the GitHub repository holds only a README and release downloads.",
          "Maker: Hillnote says it is built by Colloqi, a small software company in Bengaluru, India; the App Store seller is listed as Rajath Bail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on hillnote.com, its privacy policy, terms and documentation, the GitHub releases and the store listings. PromptQuorum has not installed, run or benchmarked the app, so speed, note quality and answer quality are not assessed."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "What Is Hillnote?",
        "content": [
          "**Hillnote is a workspace app for writing, planning and collecting ideas, built on plain Markdown files that stay on your device.** The App Store lists it as \"HillNote\" in the Productivity category from the seller Rajath Bail, and the first iPhone release dates from 16 June 2026; the site and the apps write the name \"Hillnote\". The [about page](https://hillnote.com/about) says it is built by [Colloqi](https://colloqi.com).",
          "The maker describes it as made for builders, makers, writers and small teams: a Markdown editor, quick notes, built-in chat that reads and edits your files, small HTML tools you can pin as widgets, and a free sync tier across phone and desktop."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Hillnote is free to download on Mac, Windows, iPhone, iPad and Android; the desktop installers are hosted on GitHub, not on the maker's own server.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "[Hillnote on GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), Apple-silicon .dmg or .zip"
          },
          {
            "Option": "Windows",
            "How to get it": "[Hillnote on GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), Setup .exe"
          },
          {
            "Option": "iPhone and iPad",
            "How to get it": "[Hillnote on the App Store](https://apps.apple.com/app/hillnote/id6754959344), free download"
          },
          {
            "Option": "Android",
            "How to get it": "[Hillnote on Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "Option": "Plans",
            "How to get it": "Free $0; Plus $20/year; Pro $200/year or $20/month; Team $100/month or $1,000/year (20 members, then $5 per member a month)"
          },
          {
            "Option": "Add-ons",
            "How to get it": "110,000 extra credits $10 once; 1 GB extra synced storage $10 per year"
          },
          {
            "Option": "Website",
            "How to get it": "[hillnote.com](https://hillnote.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "Not published; [the GitHub repository](https://github.com/Rajathbail/hillnote) holds a README only"
          }
        ],
        "note": "Version reviewed: desktop 0.46.0 (15 December 2026, GitHub). The App Store lists 0.33.86 (13 December 2026) and Google Play 0.33.86 (12 December 2026); phone and desktop use separate version numbers, and the latest Mac download is an Apple-silicon build. The website quotes prices in US dollars only, and in-app prices on individual store storefronts were not checked."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The maker's [desktop page](https://hillnote.com/desktop) names Apple-silicon and Intel Macs and Windows 10/11; the App Store asks for iOS or iPadOS 16.0 or later.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "What the sources say": "macOS (Apple silicon and Intel, per the maker) or Windows 10/11"
          },
          {
            "Item": "iPhone and iPad",
            "What the sources say": "iOS or iPadOS 16.0 or later, per the App Store"
          },
          {
            "Item": "Offline models on iPhone",
            "What the sources say": "Downloads need iOS 26; Gemma 4 E2B is for 8 GB iPhones; an in-app check tests the phone"
          },
          {
            "Item": "Local AI on desktop",
            "What the sources say": "Ollama is built in (a running system Ollama is used instead); Apple Intelligence where available"
          },
          {
            "Item": "Account",
            "What the sources say": "Not needed for local use, per the maker; premium models and sync need sign-in"
          }
        ],
        "note": "No RAM, VRAM or disk figures are given for local models on the desktop; each model tile shows its disk size."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the maker's own description; PromptQuorum has not run them.**"
        ],
        "numberedItems": [
          {
            "title": "Install the app",
            "whyItMatters": "Download the Mac or Windows installer from GitHub Releases, or the phone app from the App Store or Google Play."
          },
          {
            "title": "Run the first-time setup",
            "whyItMatters": "The maker's docs say a short first-run setup takes about two minutes; you pick a language, a setup, a theme and whether to use local AI, and the app then creates your first workspace."
          },
          {
            "title": "Choose where AI runs",
            "whyItMatters": "Use a local model through the built-in Ollama engine or Apple Intelligence (setup offers a Gemma 4 download), let Auto mode use cloud models once you sign in, or add your own API key on a paid plan."
          },
          {
            "title": "Decide on sync",
            "whyItMatters": "Sync is off by default; switch it on per workspace if you want the same notes on every device."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the maker's site, documentation, release notes or store listings; none has been independently tested.**"
        ],
        "items": [
          "**Markdown on disk.** Notes are standard Markdown files in a folder you choose, with links between documents, a document registry and side-by-side previews of web pages and PDFs.",
          "**Local and cloud AI.** The built-in Ollama engine runs models from Ollama and Hugging Face on the desktop; premium models from OpenAI, Anthropic, Google and xAI are optional, and Auto mode mixes both.",
          "**Chat with your files.** Built-in chat reads your own files, edits them and creates new ones, according to the App Store description.",
          "**Connections to other AI tools.** Claude, ChatGPT, Codex, Cursor and others connect through local or cloud MCP.",
          "**Paid extras.** Publishing a workspace (Plus: one, Pro: up to six, with custom domains on Pro), routines (Plus: up to three, Pro: up to five) and bring-your-own API keys.",
          "**New in 0.46.0.** A Board view, spreadsheet-style formulas, forms for synced workspaces, slash commands and Settings › Global switches that turn off all AI, only cloud AI, sign-in and cloud, or all internet access, per the [release notes](https://github.com/Rajathbail/hillnote/releases/latest)."
        ],
        "note": "Per the [docs](https://hillnote.com/docs/local-models), local models and Apple Intelligence work offline, and local AI is not available in the web app at app.hillnote.com."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Your documents stay on your disk while sync is off, but the apps send anonymous usage analytics by default.** The [privacy policy](https://hillnote.com/privacy) (dated 16 December 2026) says the desktop app and web app send usage events to Google Analytics and the phone apps to Google Analytics for Firebase; for the phone apps, Google derives an approximate city-level location from the IP address, while the desktop app sends the country set in the system's region settings; the phone apps also send crash reports through Firebase Crashlytics. Notes, titles, search queries, AI prompts and email addresses are not included, the policy says. You can switch analytics off in Settings › Advanced on desktop and Settings → Share anonymous usage analytics on the phone; the policy says you can object to analytics and crash reports by switching analytics off, but does not state outright that the switch stops crash reports.",
          "With sync on, the policy lists your email address for sign-in, an optional display name, sync and activity metadata, collaboration roles, channel messages, published content and billing status. Synced workspaces are stored on AWS. The service can read synced notes that have no password, which is what makes search, AI, routines and publishing possible; password-protected notes are encrypted on your device and the key never reaches Hillnote's servers, the policy says. Channel messages are not end-to-end encrypted.",
          "Premium AI use is optional: queries and content go to the model provider's servers and may be used for model training under that provider's policy. According to the [documentation](https://hillnote.com/docs/privacy-and-your-data), dictation with the Auto engine sends Whisper recordings over ten minutes to the cloud if you are signed in, and the voice assistant runs in the cloud. The website's analytics cookies stay off until accepted in the EU, EEA, UK and Switzerland and are on elsewhere; the policy names no advertising SDKs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's declarations, not audit results, and PromptQuorum has not inspected network traffic. The [security page](https://hillnote.com/security) says nothing leaves the device until you turn on sync; it does not mention the usage analytics the policy describes, so go by the policy. The policy is governed by Indian law, with disputes before the courts in Bangalore."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Markdown note-takers** who want files they can open in any editor and keep on their own disk.",
          "**Ollama users** who want an assistant that edits their notes with a model already on their computer.",
          "**People who work with Claude, ChatGPT or Cursor** and want those tools to read and edit the same notes."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Performance.** Speed, memory use, battery drain and the quality of local-model answers are untested.",
          "**Licence.** The core app is proprietary, so its source cannot be inspected.",
          "**Mobile versus desktop.** The phone apps and the desktop app use separate version numbers, and the sources give no full feature-by-feature comparison.",
          "**Intel Mac and Linux.** The maker names Intel Macs and Linux in places, but the latest release has no file for either.",
          "**Company.** Colloqi's [privacy page](https://colloqi.com/privacy) names Colloqi Consulting (OPC) Private Limited, Bengaluru, as responsible for Hillnote; we did not check a company register."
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
            "App": "[Logseq](/power-local-llm/logseq-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android, web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source outliner; AI only through an optional MCP server"
          },
          {
            "App": "[Tolaria](/power-local-llm/tolaria-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0-or-later",
            "Key difference": "Markdown files in a Git-backed vault"
          },
          {
            "App": "[SiYuan](/power-local-llm/siyuan-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Free + paid sync / AGPL-3.0",
            "Key difference": "Self-hosted, block-level references, built-in AI agent"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is there a Linux or Intel Mac version of Hillnote?",
            "a": "The maker's desktop page lists Intel Macs and the download page title mentions Linux, but the 0.46.0 release holds only an Apple-silicon Mac build and a Windows installer. No Intel Mac or Linux file was found."
          },
          {
            "q": "Which local models does Hillnote use?",
            "a": "On the desktop, the built-in Ollama engine takes models from the Ollama library and Hugging Face, and setup offers Gemma 4. On iPhone, the App Store version history lists a built-in model plus downloadable Gemma 3, Qwen3 and Gemma 4 E2B models."
          },
          {
            "q": "How do premium model credits work?",
            "a": "Free and Plus include 10,000 credits a month and Pro 50,000 a week; a pack of 110,000 extra credits costs $10 once. The pricing page does not say how many credits one request uses."
          },
          {
            "q": "Which version does the GitHub README describe?",
            "a": "The README says \"Currently: v0.40.9\", but the latest release is 0.46.0, so the README is out of date; this review uses the release."
          },
          {
            "q": "Can I cancel a paid Hillnote plan?",
            "a": "The pricing page says you can cancel at any time, keep access until the end of the billing period and then return to Free; your local files stay on your disk."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Hillnote offers plain Markdown notes on your own disk, local AI, optional cloud models and sync, and it shipped six releases between 16 November and 15 December 2026. Against that, the core app is proprietary, usage analytics are on by default, the latest release has no Intel Mac or Linux file, and speed and answer quality are untested. It suits people who want Markdown files with optional AI and can start on the free plan; anyone who needs audited privacy claims should treat the policy as a declaration, not proof."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Hillnote download page](https://hillnote.com/download) — platforms and download links.",
          "[Hillnote desktop page](https://hillnote.com/desktop) — supported desktop systems.",
          "[Hillnote pricing](https://hillnote.com/pricing) — plans, credits and cancellation.",
          "[Hillnote privacy policy](https://hillnote.com/privacy) — analytics, sync and AI data flow.",
          "[Hillnote terms of service](https://hillnote.com/terms) — licence of the app.",
          "[Hillnote documentation](https://hillnote.com/docs/privacy-and-your-data) — privacy, dictation and local AI.",
          "[Hillnote security page](https://hillnote.com/security) — encryption and sync statements.",
          "[About Hillnote](https://hillnote.com/about) and [Colloqi](https://colloqi.com), [Colloqi privacy page](https://colloqi.com/privacy) — maker and location.",
          "[Hillnote on GitHub](https://github.com/Rajathbail/hillnote) — README, releases and assets.",
          "[Hillnote on the App Store](https://apps.apple.com/app/hillnote/id6754959344) — description, version history and requirements.",
          "[Hillnote on Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — listing and update date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Logseq Review](/power-local-llm/logseq-review) — an open-source, local-first outliner with an optional MCP server.",
          "[Tolaria Review](/power-local-llm/tolaria-review) — a free desktop notes app with Markdown files in a Git-backed vault.",
          "[SiYuan Review](/power-local-llm/siyuan-review) — a self-hosted knowledge workspace with a built-in AI agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Hillnote Review: Local-First Markdown Notes With On-Device AI",
      "description": "Hillnote review: a local-first Markdown notes workspace for Mac, Windows, iPhone and Android with local AI through Ollama and Apple Intelligence, optional cloud models and sync. Plans, requirements, privacy, analytics and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/hillnote-review",
      "inLanguage": "en",
      "datePublished": "2026-11-01",
      "dateModified": "2026-12-18",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Note-takers on Mac, Windows and phones evaluating a Markdown notes app with local AI"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Hillnote"
        },
        {
          "@type": "Thing",
          "name": "Markdown notes"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "On-device AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hillnote-review"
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
          "name": "Hillnote Review",
          "item": "https://www.promptquorum.com/power-local-llm/hillnote-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-19",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-de.webp",
    "title": "Hillnote-Rezension: Lokale Markdown-Notizen mit KI auf dem Gerät",
    "seoTitle": "Hillnote-Rezension: Lokale Markdown-Notizen und KI",
    "intro": "Hillnote ist ein Notiz-Workspace für Mac, Windows, iPhone, iPad und Android, der Ihre Arbeit als einfache Markdown-Dateien auf Ihrem eigenen Gerät ablegt und KI darüberlegt: lokale Modelle über eine eingebaute Ollama-Engine und Apple Intelligence, optionale Cloud-Modelle und optionale Synchronisierung. Im App Store ist Rajath Bail als Verkäufer genannt. Diese Rezension stützt sich auf die [Download-Seite](https://hillnote.com/download), die [Preisseite](https://hillnote.com/pricing), die Datenschutzerklärung, die Nutzungsbedingungen, die Dokumentation, die [GitHub-Releases](https://github.com/Rajathbail/hillnote/releases/latest) und die Store-Einträge; PromptQuorum hat die App nicht selbst getestet.",
    "metaDescription": "Hillnote-Rezension: lokale Markdown-Notizen für Mac, Windows, iPhone und Android mit KI über Ollama, optionalen Cloud-Modellen und Sync. Gratis-Tarif.",
    "twitterDescription": "Hillnote-Rezension: Markdown-Notizen auf Ihrer eigenen Festplatte, mit lokaler KI über Ollama und Apple Intelligence und kostenpflichtigen Cloud-Extras. Was die Quellen bestätigen und was nicht.",
    "audience": "Notizen-Schreiber auf Mac, Windows oder Smartphone, die wissen wollen, wo Hillnote ihre Notizen ablegt, was die KI lokal leistet, was die Tarife kosten und welche Aussagen die Quellen offenlassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hillnote Rezension",
    "targetKeywords": [
      "hillnote rezension",
      "hillnote app",
      "markdown notiz app lokal",
      "notiz app mit lokaler ki",
      "notiz app mit ollama",
      "offline ki notiz app",
      "hillnote preise"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote ist ein Markdown-Notiz-Workspace für Mac, Windows, iPhone, iPad und Android, der Dateien auf Ihrer Festplatte hält und lokale KI sowie optionale Cloud-Modelle ergänzt.** Die Apps senden standardmäßig anonyme Nutzungsanalysen, die Sie abschalten können.",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht Hillnote ein Konto oder eine Internetverbindung?",
        "answer": "Laut Hersteller nein: Notizen sind einfache Markdown-Dateien in einem Ordner Ihrer Wahl, Bearbeiten und lokale KI funktionieren offline ohne Registrierung, und die Synchronisierung ist aus, bis Sie sie einschalten. Cloud-Modelle, Sync, Veröffentlichen und anonyme Analysen nutzen das Internet.",
        "bullets": [
          "Sync wird pro Workspace eingestellt, sodass ein Workspace auf dem Gerät bleiben kann, während ein anderer synchronisiert.",
          "Mac- und Windows-Builds kommen von GitHub Releases; die Handy-Apps aus dem App Store und von Google Play.",
          "Claude, ChatGPT, Codex und Cursor können sich über MCP verbinden oder den Workspace-Ordner direkt lesen.",
          "Hillnote legt Kontextdateien AGENTS.md und CLAUDE.md an, damit externe KI-Werkzeuge sich im Workspace zurechtfinden."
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
        "label": "Was ist Hillnote?",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "So gelingt der Einstieg",
        "anchor": "getting-started"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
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
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Hillnote ist ein lokaler Markdown-Notiz-Workspace für Mac, Windows, iPhone, iPad und Android mit KI auf dem Gerät, optionalen Cloud-Modellen und optionalem Sync."
          },
          {
            "type": "plain-terms",
            "text": "Ihre Notizen sind gewöhnliche Textdateien auf Ihrer Festplatte; ein KI-Assistent kann sie lesen und bearbeiten, entweder mit einem Modell auf Ihrem Rechner oder mit einem Cloud-Modell Ihrer Wahl."
          }
        ],
        "items": [
          "Pflege: Die Desktop-Version 0.46.0 erschien am 15. Dezember 2026, die Android-App wurde am 12. und die iPhone-App am 13. Dezember 2026 aktualisiert; eine Warnung vor veralteten Projekten entfällt.",
          "Kosten: ein Gratis-Tarif plus die kostenpflichtigen Tarife Plus, Pro und Team; die Beträge stehen in der Tabelle „Bezugsquelle“.",
          "KI: eine eingebaute Ollama-Engine auf dem Desktop, Apple Intelligence oder andere KI auf dem Gerät auf Handys, ein integriertes und herunterladbare Modelle auf dem iPhone sowie optionale Cloud-Modelle.",
          "Lizenz: Die Nutzungsbedingungen nennen die Kern-App proprietär; das GitHub-Repository enthält nur eine README und Release-Downloads.",
          "Hersteller: Hillnote nennt Colloqi als Entwickler, ein kleines Softwareunternehmen in Bengaluru, Indien; als App-Store-Verkäufer ist Rajath Bail eingetragen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf hillnote.com samt Datenschutzerklärung, Nutzungsbedingungen und Dokumentation, die GitHub-Releases und die Store-Einträge. PromptQuorum hat die App weder installiert noch ausgeführt oder gemessen; Geschwindigkeit, Notizqualität und Antwortqualität werden daher nicht bewertet."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "Was ist Hillnote?",
        "content": [
          "**Hillnote ist eine Workspace-App zum Schreiben, Planen und Sammeln von Ideen auf Basis einfacher Markdown-Dateien, die auf Ihrem Gerät bleiben.** Der App Store führt sie als „HillNote“ in der Kategorie Produktivität vom Verkäufer Rajath Bail; die erste iPhone-Version stammt vom 16. Juni 2026. Website und Apps schreiben den Namen „Hillnote“. Laut [Über-uns-Seite](https://hillnote.com/about) wird sie von [Colloqi](https://colloqi.com) entwickelt.",
          "Der Hersteller beschreibt sie als gedacht für Macher, Autoren und kleine Teams: ein Markdown-Editor, Schnellnotizen, ein eingebauter Chat, der Ihre Dateien liest und bearbeitet, kleine HTML-Werkzeuge als Widgets und eine kostenlose Sync-Stufe zwischen Handy und Desktop."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Hillnote ist auf Mac, Windows, iPhone, iPad und Android kostenlos herunterladbar; die Desktop-Installer liegen auf GitHub, nicht auf dem eigenen Server des Herstellers.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Bezug": "[Hillnote auf GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), .dmg oder .zip für Apple Silicon"
          },
          {
            "Option": "Windows",
            "Bezug": "[Hillnote auf GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), Setup-.exe"
          },
          {
            "Option": "iPhone und iPad",
            "Bezug": "[Hillnote im App Store](https://apps.apple.com/app/hillnote/id6754959344), kostenloser Download"
          },
          {
            "Option": "Android",
            "Bezug": "[Hillnote bei Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "Option": "Tarife",
            "Bezug": "Free 0 $; Plus 20 $/Jahr; Pro 200 $/Jahr oder 20 $/Monat; Team 100 $/Monat oder 1.000 $/Jahr (20 Personen, danach 5 $ pro Person und Monat)"
          },
          {
            "Option": "Zusatzpakete",
            "Bezug": "110.000 Zusatzguthaben 10 $ einmalig; 1 GB Sync-Speicher 10 $ pro Jahr"
          },
          {
            "Option": "Website",
            "Bezug": "[hillnote.com](https://hillnote.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "Nicht veröffentlicht; [das GitHub-Repository](https://github.com/Rajathbail/hillnote) enthält nur eine README"
          }
        ],
        "note": "Geprüfte Version: Desktop 0.46.0 (15. Dezember 2026, GitHub). Der App Store nennt 0.33.86 (13. Dezember 2026), Google Play 0.33.86 (12. Dezember 2026); Handy und Desktop nutzen getrennte Versionsnummern, und der neueste Mac-Download ist ein Build für Apple Silicon. Die Website nennt Preise nur in US-Dollar; In-App-Preise einzelner Stores wurden nicht geprüft."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die [Desktop-Seite](https://hillnote.com/desktop) des Herstellers nennt Macs mit Apple Silicon und Intel sowie Windows 10/11; der App Store verlangt iOS oder iPadOS 16.0 oder neuer.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Was die Quellen sagen": "macOS (Apple Silicon und Intel laut Hersteller) oder Windows 10/11"
          },
          {
            "Punkt": "iPhone und iPad",
            "Was die Quellen sagen": "iOS oder iPadOS 16.0 oder neuer laut App Store"
          },
          {
            "Punkt": "Offline-Modelle auf dem iPhone",
            "Was die Quellen sagen": "Downloads brauchen iOS 26; Gemma 4 E2B für iPhones mit 8 GB; ein In-App-Test prüft das Gerät"
          },
          {
            "Punkt": "Lokale KI auf dem Desktop",
            "Was die Quellen sagen": "Ollama ist eingebaut (ein laufendes System-Ollama wird stattdessen genutzt); Apple Intelligence, wo verfügbar"
          },
          {
            "Punkt": "Konto",
            "Was die Quellen sagen": "Laut Hersteller für lokale Nutzung nicht nötig; Premium-Modelle und Sync brauchen eine Anmeldung"
          }
        ],
        "note": "Für lokale Modelle auf dem Desktop werden keine Angaben zu RAM, VRAM oder Speicherplatz gemacht; jede Modellkachel zeigt ihre Größe."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen der eigenen Beschreibung des Herstellers; PromptQuorum hat sie nicht ausgeführt.**"
        ],
        "numberedItems": [
          {
            "title": "App installieren",
            "whyItMatters": "Laden Sie den Mac- oder Windows-Installer von GitHub Releases oder die Handy-App aus dem App Store oder von Google Play."
          },
          {
            "title": "Ersteinrichtung durchlaufen",
            "whyItMatters": "Laut Dokumentation des Herstellers dauert die kurze Ersteinrichtung etwa zwei Minuten: Sie wählen Sprache, Setup, Design und ob Sie lokale KI nutzen, dann legt die App Ihren ersten Workspace an."
          },
          {
            "title": "Festlegen, wo die KI läuft",
            "whyItMatters": "Nutzen Sie ein lokales Modell über die eingebaute Ollama-Engine oder Apple Intelligence (die Einrichtung bietet den Download von Gemma 4 an), lassen Sie nach der Anmeldung den Auto-Modus Cloud-Modelle nutzen, oder tragen Sie bei einem bezahlten Tarif einen eigenen API-Schlüssel ein."
          },
          {
            "title": "Über Sync entscheiden",
            "whyItMatters": "Sync ist standardmäßig aus; schalten Sie es pro Workspace ein, wenn Sie dieselben Notizen auf jedem Gerät wollen."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle folgenden Punkte stammen von der Website des Herstellers, der Dokumentation, den Release-Notizen oder den Store-Einträgen; keiner wurde unabhängig getestet.**"
        ],
        "items": [
          "**Markdown auf der Festplatte.** Notizen sind Standard-Markdown-Dateien in einem Ordner Ihrer Wahl, mit Verknüpfungen zwischen Dokumenten, einem Dokumentenregister und Seite-an-Seite-Vorschauen von Webseiten und PDFs.",
          "**Lokale und Cloud-KI.** Die eingebaute Ollama-Engine führt auf dem Desktop Modelle von Ollama und Hugging Face aus; Premium-Modelle von OpenAI, Anthropic, Google und xAI sind optional, und der Auto-Modus mischt beides.",
          "**Chat mit Ihren Dateien.** Der eingebaute Chat liest Ihre Dateien, bearbeitet sie und legt neue an, so die Beschreibung im App Store.",
          "**Anbindung an andere KI-Werkzeuge.** Claude, ChatGPT, Codex, Cursor und andere verbinden sich über lokales oder Cloud-MCP.",
          "**Kostenpflichtige Extras.** Veröffentlichen eines Workspace (Plus: einen, Pro: bis zu sechs, bei Pro mit eigener Domain), Routinen (Plus: bis zu drei, Pro: bis zu fünf) und eigene API-Schlüssel.",
          "**Neu in 0.46.0.** Eine Board-Ansicht, Formeln wie in einer Tabellenkalkulation, Formulare für synchronisierte Workspaces, Slash-Befehle und unter Settings › Global switches Schalter, die die gesamte KI, nur die Cloud-KI, Anmeldung und Cloud oder den gesamten Internetzugriff abschalten, laut den [Release-Notizen](https://github.com/Rajathbail/hillnote/releases/latest)."
        ],
        "note": "Laut [Dokumentation](https://hillnote.com/docs/local-models) laufen lokale Modelle und Apple Intelligence offline, und die Web-App unter app.hillnote.com hat keine lokale KI."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ihre Dokumente bleiben bei ausgeschaltetem Sync auf Ihrer Festplatte, die Apps senden aber standardmäßig anonyme Nutzungsanalysen.** Laut [Datenschutzerklärung](https://hillnote.com/privacy) (Stand 16. Dezember 2026) schicken Desktop- und Web-App Nutzungsereignisse an Google Analytics und die Handy-Apps an Google Analytics for Firebase; bei den Handy-Apps leitet Google aus der IP-Adresse einen ungefähren Standort auf Stadtebene ab, die Desktop-App sendet das in den Regionseinstellungen gewählte Land; die Handy-Apps senden außerdem Absturzberichte über Firebase Crashlytics. Notizen, Titel, Suchanfragen, KI-Prompts und E-Mail-Adressen sind laut Erklärung nicht enthalten. Abschalten lässt sich die Analyse am Desktop unter Settings › Advanced und am Handy unter Settings → Share anonymous usage analytics; laut Erklärung können Sie Analyse und Absturzberichten widersprechen, indem Sie die Analyse abschalten, sie sagt aber nicht ausdrücklich, dass der Schalter die Absturzberichte stoppt.",
          "Bei eingeschaltetem Sync nennt die Erklärung Ihre E-Mail-Adresse zur Anmeldung, einen optionalen Anzeigenamen, Sync- und Aktivitätsmetadaten, Rollen bei der Zusammenarbeit, Channel-Nachrichten, veröffentlichte Inhalte und den Abrechnungsstatus. Synchronisierte Workspaces liegen bei AWS. Notizen ohne Passwort kann der Dienst lesen, wodurch Suche, KI, Routinen und Veröffentlichen erst möglich werden; passwortgeschützte Notizen werden auf Ihrem Gerät verschlüsselt, und der Schlüssel erreicht laut Erklärung nie die Server von Hillnote. Channel-Nachrichten sind nicht Ende-zu-Ende-verschlüsselt.",
          "Die Nutzung von Premium-KI ist optional: Anfragen und Inhalte gehen an die Server des Modellanbieters und können nach dessen Richtlinien zum Training verwendet werden. Laut [Dokumentation](https://hillnote.com/docs/privacy-and-your-data) schickt das Diktat mit der Auto-Engine Whisper-Aufnahmen über zehn Minuten in die Cloud, wenn Sie angemeldet sind, und der Sprachassistent läuft in der Cloud. Die Analyse-Cookies der Website bleiben in EU, EWR, Großbritannien und der Schweiz bis zur Zustimmung aus und sind andernorts aktiv; die Erklärung nennt keine Werbe-SDKs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Erklärungen des Herstellers, keine Prüfergebnisse, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die [Sicherheitsseite](https://hillnote.com/security) sagt, nichts verlasse das Gerät, bis Sie Sync einschalten; die in der Datenschutzerklärung beschriebene Nutzungsanalyse erwähnt sie nicht, also gilt die Erklärung. Sie unterliegt indischem Recht, Streitigkeiten gehören vor die Gerichte in Bangalore."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Markdown-Schreiber**, die Dateien wollen, die sich in jedem Editor öffnen lassen und auf der eigenen Festplatte bleiben.",
          "**Ollama-Nutzer**, die einen Assistenten wollen, der ihre Notizen mit einem Modell bearbeitet, das schon auf dem Rechner liegt.",
          "**Menschen, die mit Claude, ChatGPT oder Cursor arbeiten** und möchten, dass diese Werkzeuge dieselben Notizen lesen und bearbeiten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Leistung.** Geschwindigkeit, Speicherverbrauch, Akkulast und die Qualität lokaler Modellantworten sind ungetestet.",
          "**Lizenz.** Die Kern-App ist proprietär, ihr Quellcode lässt sich also nicht einsehen.",
          "**Handy gegenüber Desktop.** Handy-Apps und Desktop-App nutzen getrennte Versionsnummern, und die Quellen bieten keinen vollständigen Funktionsvergleich.",
          "**Intel-Mac und Linux.** Der Hersteller nennt Intel-Macs und Linux an manchen Stellen, das neueste Release enthält aber für beide keine Datei.",
          "**Unternehmen.** Die [Datenschutzseite von Colloqi](https://colloqi.com/privacy) nennt die Colloqi Consulting (OPC) Private Limited, Bengaluru, als Verantwortliche für Hillnote; ein Handelsregister haben wir nicht geprüft."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Logseq](/de/power-local-llm/logseq-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android, Web",
            "Preis / Lizenz": "Gratis / AGPL-3.0",
            "Hauptunterschied": "Quelloffener Outliner; KI nur über optionalen MCP-Server"
          },
          {
            "App": "[Tolaria](/de/power-local-llm/tolaria-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / AGPL-3.0-or-later",
            "Hauptunterschied": "Markdown-Dateien in einem Git-gestützten Vault"
          },
          {
            "App": "[SiYuan](/de/power-local-llm/siyuan-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Gratis + bezahlter Sync / AGPL-3.0",
            "Hauptunterschied": "Selbst gehostet, Verweise auf Blockebene, eingebauter KI-Agent"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App vor der Entscheidung auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Gibt es Hillnote für Linux oder für Intel-Macs?",
            "a": "Die Desktop-Seite des Herstellers nennt Intel-Macs und der Titel der Download-Seite erwähnt Linux, das Release 0.46.0 enthält aber nur einen Mac-Build für Apple Silicon und einen Windows-Installer. Eine Datei für Intel-Macs oder Linux wurde nicht gefunden."
          },
          {
            "q": "Welche lokalen Modelle nutzt Hillnote?",
            "a": "Auf dem Desktop nimmt die eingebaute Ollama-Engine Modelle aus der Ollama-Bibliothek und von Hugging Face, und die Einrichtung bietet Gemma 4 an. Für das iPhone nennt der Versionsverlauf im App Store ein integriertes Modell sowie die herunterladbaren Modelle Gemma 3, Qwen3 und Gemma 4 E2B."
          },
          {
            "q": "Wie funktionieren die Premium-Modell-Guthaben?",
            "a": "Free und Plus enthalten 10.000 Guthaben pro Monat, Pro 50.000 pro Woche; ein Paket mit 110.000 Zusatzguthaben kostet einmalig 10 $. Die Preisseite sagt nicht, wie viel Guthaben eine Anfrage verbraucht."
          },
          {
            "q": "Welche Version beschreibt die GitHub-README?",
            "a": "Die README sagt „Currently: v0.40.9“, das neueste Release ist aber 0.46.0; die README ist also veraltet, diese Rezension nutzt das Release."
          },
          {
            "q": "Kann ich einen bezahlten Hillnote-Tarif kündigen?",
            "a": "Laut Preisseite können Sie jederzeit kündigen, behalten den Zugang bis zum Ende des Abrechnungszeitraums und wechseln dann zu Free; Ihre lokalen Dateien bleiben auf Ihrer Festplatte."
          },
          {"q": "Gibt es Hillnote auf Deutsch?", "a": "Der App Store nennt für die iPhone-App 31 Sprachen, darunter Deutsch (geprüft am 19. Dezember 2026). Laut Dokumentation des Herstellers wechseln Sie die Sprache über die Sprachschaltfläche oben auf dem Startbildschirm; die Übersetzungen sind noch in Arbeit, und ein Balken neben jeder Sprache zeigt, wie verlässlich die Übersetzung ist. Die Qualität der deutschen Übersetzung haben wir nicht geprüft."},
          {"q": "Kann ich meinen vorhandenen Obsidian-Vault in Hillnote öffnen?", "a": "Die Dokumentation des Herstellers beschreibt, dass Sie einen vorhandenen Ordner als Workspace öffnen können. Hillnote schreibt dann eigene Dateien readme.md, agents.md und CLAUDE.md in die oberste Ebene und überschreibt gleichnamige Dateien; sichern Sie diese also vorher. Ob Plugins oder die Link-Schreibweise von Obsidian weiter funktionieren, haben wir nicht geprüft. Zum Vergleich: Obsidian ist privat und geschäftlich kostenlos und bindet lokale KI wie Ollama über Community-Plugins an."}
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Hillnote bietet einfache Markdown-Notizen auf Ihrer eigenen Festplatte, lokale KI, optionale Cloud-Modelle und Sync und hat zwischen dem 16. November und dem 15. Dezember 2026 sechs Releases veröffentlicht. Dagegen ist die Kern-App proprietär, die Nutzungsanalyse ist standardmäßig an, das neueste Release hat keine Datei für Intel-Macs oder Linux, und Geschwindigkeit sowie Antwortqualität sind ungetestet. Die App passt zu Menschen, die Markdown-Dateien mit optionaler KI wollen und mit dem Gratis-Tarif starten können; wer geprüfte Datenschutzangaben braucht, sollte die Erklärung als Aussage, nicht als Beweis lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Hillnote-Download-Seite](https://hillnote.com/download) — Plattformen und Download-Links.",
          "[Hillnote-Desktop-Seite](https://hillnote.com/desktop) — unterstützte Desktop-Systeme.",
          "[Hillnote-Preise](https://hillnote.com/pricing) — Tarife, Guthaben und Kündigung.",
          "[Hillnote-Datenschutzerklärung](https://hillnote.com/privacy) — Analyse, Sync und KI-Datenfluss.",
          "[Hillnote-Nutzungsbedingungen](https://hillnote.com/terms) — Lizenz der App.",
          "[Hillnote-Dokumentation](https://hillnote.com/docs/privacy-and-your-data) — Datenschutz, Diktat und lokale KI.",
          "[Hillnote-Sicherheitsseite](https://hillnote.com/security) — Angaben zu Verschlüsselung und Sync.",
          "[Über Hillnote](https://hillnote.com/about) und [Colloqi](https://colloqi.com), [Datenschutzseite von Colloqi](https://colloqi.com/privacy) — Entwickler und Standort.",
          "[Hillnote auf GitHub](https://github.com/Rajathbail/hillnote) — README, Releases und Dateien.",
          "[Hillnote im App Store](https://apps.apple.com/app/hillnote/id6754959344) — Beschreibung, Versionsverlauf und Anforderungen.",
          "[Hillnote bei Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — Eintrag und Aktualisierungsdatum.",
          "[Hillnote-Dokumentation: Dateien und Ordner](https://hillnote.com/docs/files-and-folders), [Sprache einstellen](https://hillnote.com/docs/customise-hillnote) — vorhandene Ordner und Sprachwahl (geprüft am 19. Dezember 2026).",
          "[Obsidian-Lizenzübersicht](https://obsidian.md/license) — Umfang der kostenlosen Nutzung (geprüft am 19. Dezember 2026). Beispiel für die Ollama-Anbindung: [Copilot-Plugin](https://community.obsidian.md/plugins/copilot)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Logseq-Rezension](/de/power-local-llm/logseq-review) — ein quelloffener, lokaler Outliner mit optionalem MCP-Server.",
          "[Tolaria-Rezension](/de/power-local-llm/tolaria-review) — eine kostenlose Desktop-Notiz-App mit Markdown-Dateien in einem Git-gestützten Vault.",
          "[SiYuan-Rezension](/de/power-local-llm/siyuan-review) — ein selbst gehosteter Wissens-Workspace mit eingebautem KI-Agenten.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-es.webp",
    "title": "Reseña de Hillnote: notas Markdown locales con IA en el dispositivo",
    "seoTitle": "Reseña de Hillnote: notas Markdown locales con IA",
    "intro": "Hillnote es un espacio de notas para Mac, Windows, iPhone, iPad y Android que guarda tu trabajo como archivos Markdown simples en tu propio dispositivo y le suma IA: modelos locales mediante un motor Ollama integrado y Apple Intelligence, modelos en la nube opcionales y sincronización opcional. La App Store indica a Rajath Bail como vendedor. Esta reseña se basa en la [página de descarga](https://hillnote.com/download), la [página de precios](https://hillnote.com/pricing), la política de privacidad, las condiciones, la documentación, las [versiones de GitHub](https://github.com/Rajathbail/hillnote/releases/latest) y las fichas de las tiendas; PromptQuorum no ha probado la app en la práctica.",
    "metaDescription": "Reseña de Hillnote: notas Markdown locales para Mac, Windows, iPhone y Android con IA vía Ollama, nube y sincronización opcionales. Plan gratis.",
    "twitterDescription": "Reseña de Hillnote: notas Markdown en tu propio disco, con IA local mediante Ollama y Apple Intelligence y extras de pago en la nube. Qué confirman las fuentes y qué no.",
    "audience": "Personas que toman notas en Mac, Windows o móvil y quieren saber dónde guarda Hillnote sus notas, qué hace su IA en local, cuánto cuestan los planes y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Hillnote",
    "targetKeywords": [
      "reseña hillnote",
      "app hillnote",
      "app de notas markdown local",
      "app de notas con ia local",
      "app de notas con ollama",
      "app de notas con ia sin conexión",
      "precio hillnote"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote es un espacio de notas Markdown para Mac, Windows, iPhone, iPad y Android que guarda los archivos en tu disco y añade IA local y modelos en la nube opcionales.** Las apps envían analíticas anónimas de uso por defecto, que puedes desactivar.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Hillnote necesita una cuenta o conexión a internet?",
        "answer": "Según el creador, no: las notas son archivos Markdown simples en una carpeta que eliges, la edición y la IA local funcionan sin conexión y sin registro, y la sincronización está desactivada hasta que la activas. Los modelos en la nube, la sincronización, la publicación y las analíticas anónimas usan internet.",
        "bullets": [
          "La sincronización se configura por espacio de trabajo, así que uno puede quedarse en el dispositivo mientras otro se sincroniza.",
          "Las versiones de Mac y Windows vienen de GitHub Releases; las apps móviles, de la App Store y Google Play.",
          "Claude, ChatGPT, Codex y Cursor pueden conectarse por MCP o leer directamente la carpeta del espacio de trabajo.",
          "Hillnote escribe archivos de contexto AGENTS.md y CLAUDE.md para que las herramientas de IA externas se orienten en el espacio de trabajo."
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
        "label": "¿Qué es Hillnote?",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "Cómo conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo empezar",
        "anchor": "getting-started"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Hillnote es un espacio de notas Markdown con enfoque local para Mac, Windows, iPhone, iPad y Android, con IA en el dispositivo, modelos en la nube y sincronización opcionales."
          },
          {
            "type": "plain-terms",
            "text": "Tus notas son archivos de texto normales en tu disco; un asistente de IA puede leerlas y editarlas, con un modelo en tu equipo o con un modelo en la nube que tú elijas."
          }
        ],
        "items": [
          "Mantenimiento: la versión de escritorio 0.46.0 salió el 15 de diciembre de 2026, la app de Android se actualizó el 12 y la de iPhone el 13 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Coste: un plan gratuito y los planes de pago Plus, Pro y Team; las cifras están en la tabla «Cómo conseguirla».",
          "IA: un motor Ollama integrado en escritorio, Apple Intelligence u otra IA en el dispositivo en el móvil, un modelo integrado y modelos descargables en iPhone, y modelos en la nube opcionales.",
          "Licencia: las condiciones califican la app principal de propietaria; el repositorio de GitHub solo contiene un README y descargas de versiones.",
          "Creador: Hillnote dice que la desarrolla Colloqi, una pequeña empresa de software de Bengaluru (India); como vendedor en la App Store figura Rajath Bail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en hillnote.com, su política de privacidad, sus condiciones y su documentación, las versiones de GitHub y las fichas de las tiendas. PromptQuorum no ha instalado, ejecutado ni medido la app, así que no se evalúan la velocidad ni la calidad de las notas o las respuestas."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "¿Qué es Hillnote?",
        "content": [
          "**Hillnote es una app de espacio de trabajo para escribir, planificar y reunir ideas, basada en archivos Markdown simples que se quedan en tu dispositivo.** La App Store la lista como «HillNote» en la categoría Productividad, del vendedor Rajath Bail, y la primera versión para iPhone es del 16 de junio de 2026; el sitio y las apps escriben el nombre «Hillnote». La [página «Acerca de»](https://hillnote.com/about) dice que la desarrolla [Colloqi](https://colloqi.com).",
          "El creador la describe como pensada para creadores, escritores y equipos pequeños: un editor Markdown, notas rápidas, un chat integrado que lee y edita tus archivos, pequeñas herramientas HTML que se fijan como widgets y un nivel de sincronización gratuito entre móvil y ordenador."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirla",
        "content": [
          "**Hillnote se descarga gratis en Mac, Windows, iPhone, iPad y Android; los instaladores de escritorio están alojados en GitHub, no en el servidor del creador.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirla"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Cómo conseguirla": "[Hillnote en GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), .dmg o .zip para Apple silicon"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirla": "[Hillnote en GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), instalador .exe"
          },
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirla": "[Hillnote en la App Store](https://apps.apple.com/app/hillnote/id6754959344), descarga gratuita"
          },
          {
            "Opción": "Android",
            "Cómo conseguirla": "[Hillnote en Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "Opción": "Planes",
            "Cómo conseguirla": "Free $0; Plus $20/año; Pro $200/año o $20/mes; Team $100/mes o $1.000/año (20 miembros, después $5 por miembro al mes)"
          },
          {
            "Opción": "Extras",
            "Cómo conseguirla": "110.000 créditos adicionales $10 una vez; 1 GB de almacenamiento sincronizado $10 al año"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[hillnote.com](https://hillnote.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirla": "No publicado; [el repositorio de GitHub](https://github.com/Rajathbail/hillnote) solo contiene un README"
          }
        ],
        "note": "Versión revisada: escritorio 0.46.0 (15 de diciembre de 2026, GitHub). La App Store indica 0.33.86 (13 de diciembre de 2026) y Google Play 0.33.86 (12 de diciembre de 2026); móvil y escritorio usan números de versión distintos, y la descarga de Mac más reciente es una versión para Apple silicon. El sitio da los precios solo en dólares estadounidenses; no se comprobaron los precios dentro de la app en cada tienda."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**La [página de escritorio](https://hillnote.com/desktop) del creador menciona Mac con Apple silicon e Intel y Windows 10/11; la App Store pide iOS o iPadOS 16.0 o posterior.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Escritorio",
            "Qué dicen las fuentes": "macOS (Apple silicon e Intel, según el creador) o Windows 10/11"
          },
          {
            "Elemento": "iPhone y iPad",
            "Qué dicen las fuentes": "iOS o iPadOS 16.0 o posterior, según la App Store"
          },
          {
            "Elemento": "Modelos sin conexión en iPhone",
            "Qué dicen las fuentes": "Las descargas requieren iOS 26; Gemma 4 E2B es para iPhone de 8 GB; la app comprueba el móvil"
          },
          {
            "Elemento": "IA local en escritorio",
            "Qué dicen las fuentes": "Ollama viene integrado (si hay un Ollama del sistema en marcha, se usa ese); Apple Intelligence donde exista"
          },
          {
            "Elemento": "Cuenta",
            "Qué dicen las fuentes": "No hace falta para uso local, según el creador; los modelos premium y la sincronización piden sesión"
          }
        ],
        "note": "No se indican cifras de RAM, VRAM ni espacio en disco para los modelos locales en escritorio; cada ficha de modelo muestra su tamaño."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen la descripción del propio creador; PromptQuorum no los ha ejecutado.**"
        ],
        "numberedItems": [
          {
            "title": "Instala la app",
            "whyItMatters": "Descarga el instalador de Mac o Windows desde GitHub Releases, o la app móvil desde la App Store o Google Play."
          },
          {
            "title": "Completa la configuración inicial",
            "whyItMatters": "Según la documentación del creador, la breve configuración inicial dura unos dos minutos: eliges idioma, un perfil, un tema y si quieres usar IA local, y después la app crea tu primer espacio de trabajo."
          },
          {
            "title": "Elige dónde se ejecuta la IA",
            "whyItMatters": "Usa un modelo local con el motor Ollama integrado o Apple Intelligence (la configuración ofrece descargar Gemma 4), deja que el modo Auto use modelos en la nube cuando inicies sesión, o añade tu propia clave de API en un plan de pago."
          },
          {
            "title": "Decide sobre la sincronización",
            "whyItMatters": "La sincronización está desactivada por defecto; actívala por espacio de trabajo si quieres las mismas notas en cada dispositivo."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto siguiente procede del sitio del creador, su documentación, las notas de versión o las fichas de las tiendas; ninguno se ha probado de forma independiente.**"
        ],
        "items": [
          "**Markdown en el disco.** Las notas son archivos Markdown estándar en una carpeta que eliges, con enlaces entre documentos, un registro de documentos y vistas previas en paralelo de páginas web y PDF.",
          "**IA local y en la nube.** El motor Ollama integrado ejecuta en el escritorio modelos de Ollama y Hugging Face; los modelos premium de OpenAI, Anthropic, Google y xAI son opcionales, y el modo Auto combina ambos.",
          "**Chat con tus archivos.** El chat integrado lee tus archivos, los edita y crea otros nuevos, según la descripción de la App Store.",
          "**Conexión con otras herramientas de IA.** Claude, ChatGPT, Codex, Cursor y otras se conectan mediante MCP local o en la nube.",
          "**Extras de pago.** Publicar un espacio de trabajo (Plus: uno, Pro: hasta seis, con dominio propio en Pro), rutinas (Plus: hasta tres, Pro: hasta cinco) y claves de API propias.",
          "**Novedades de la 0.46.0.** Una vista de tablero, fórmulas como en una hoja de cálculo, formularios para espacios sincronizados, comandos con barra y los interruptores de Settings › Global switches, que apagan toda la IA, solo la IA en la nube, el inicio de sesión y la nube, o todo el acceso a internet, según las [notas de versión](https://github.com/Rajathbail/hillnote/releases/latest)."
        ],
        "note": "Según la [documentación](https://hillnote.com/docs/local-models), los modelos locales y Apple Intelligence funcionan sin conexión, y la IA local no está disponible en la app web de app.hillnote.com."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Tus documentos se quedan en tu disco con la sincronización desactivada, pero las apps envían analíticas anónimas de uso por defecto.** La [política de privacidad](https://hillnote.com/privacy) (actualizada el 16 de diciembre de 2026) dice que la app de escritorio y la web envían eventos de uso a Google Analytics y las apps móviles a Google Analytics for Firebase; en las apps móviles, Google deduce de la IP una ubicación aproximada a nivel de ciudad, y la app de escritorio envía el país configurado en el sistema; las apps móviles también envían informes de fallos mediante Firebase Crashlytics. Según la política, no se incluyen notas, títulos, búsquedas, instrucciones a la IA ni direcciones de correo. Puedes desactivar las analíticas en Settings › Advanced en escritorio y en Settings → Share anonymous usage analytics en el móvil; según la política, puedes oponerte a las analíticas y a los informes de fallos desactivando las analíticas, pero no dice expresamente que el interruptor detenga los informes de fallos.",
          "Con la sincronización activada, la política enumera tu correo para iniciar sesión, un nombre visible opcional, metadatos de sincronización y actividad, roles de colaboración, mensajes de canal, contenido publicado y estado de facturación. Los espacios sincronizados se almacenan en AWS. El servicio puede leer las notas sin contraseña, lo que hace posibles la búsqueda, la IA, las rutinas y la publicación; las notas protegidas con contraseña se cifran en tu dispositivo y, según la política, la clave nunca llega a los servidores de Hillnote. Los mensajes de canal no están cifrados de extremo a extremo.",
          "El uso de IA premium es opcional: las consultas y el contenido van a los servidores del proveedor del modelo y pueden usarse para entrenar modelos según la política de ese proveedor. Según la [documentación](https://hillnote.com/docs/privacy-and-your-data), el dictado con el motor Auto envía a la nube las grabaciones de Whisper de más de diez minutos si has iniciado sesión, y el asistente de voz funciona en la nube. Las cookies analíticas del sitio permanecen desactivadas hasta que se aceptan en la UE, el EEE, el Reino Unido y Suiza, y están activas en otros lugares; la política no menciona SDK publicitarios."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del creador, no resultados de una auditoría, y PromptQuorum no ha inspeccionado el tráfico de red. La [página de seguridad](https://hillnote.com/security) dice que nada sale del dispositivo hasta que activas la sincronización; no menciona las analíticas que describe la política, así que guíate por la política. Se rige por la ley india, con los litigios ante los tribunales de Bangalore."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes escriben en Markdown** y quieren archivos que se abran en cualquier editor y se queden en su propio disco.",
          "**Usuarios de Ollama** que quieren un asistente que edite sus notas con un modelo que ya tienen en el equipo.",
          "**Quienes trabajan con Claude, ChatGPT o Cursor** y quieren que esas herramientas lean y editen las mismas notas."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Rendimiento.** La velocidad, el uso de memoria, el consumo de batería y la calidad de las respuestas de los modelos locales no se han probado.",
          "**Licencia.** La app principal es propietaria, por lo que su código no se puede inspeccionar.",
          "**Móvil frente a escritorio.** Las apps móviles y la de escritorio usan números de versión distintos, y las fuentes no ofrecen una comparación completa de funciones.",
          "**Mac con Intel y Linux.** El creador menciona en algunos sitios los Mac con Intel y Linux, pero la última versión no incluye archivo para ninguno.",
          "**Empresa.** La [página de privacidad de Colloqi](https://colloqi.com/privacy) nombra a Colloqi Consulting (OPC) Private Limited, de Bengaluru, como responsable de Hillnote; no consultamos ningún registro mercantil."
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
            "App": "[Logseq](/es/power-local-llm/logseq-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Outliner de código abierto; IA solo mediante un servidor MCP opcional"
          },
          {
            "App": "[Tolaria](/es/power-local-llm/tolaria-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0-or-later",
            "Diferencia clave": "Archivos Markdown en una bóveda respaldada por Git"
          },
          {
            "App": "[SiYuan](/es/power-local-llm/siyuan-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Gratis + sincronización de pago / AGPL-3.0",
            "Diferencia clave": "Autoalojado, referencias por bloque, agente de IA integrado"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas de cada app en su propia página antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay una versión de Hillnote para Linux o para Mac con Intel?",
            "a": "La página de escritorio del creador incluye los Mac con Intel y el título de la página de descarga menciona Linux, pero la versión 0.46.0 solo contiene una versión de Mac para Apple silicon y un instalador de Windows. No se encontró ningún archivo para Mac con Intel ni para Linux."
          },
          {
            "q": "¿Qué modelos locales usa Hillnote?",
            "a": "En escritorio, el motor Ollama integrado admite modelos de la biblioteca de Ollama y de Hugging Face, y la configuración ofrece Gemma 4. En iPhone, el historial de versiones de la App Store menciona un modelo integrado y los modelos descargables Gemma 3, Qwen3 y Gemma 4 E2B."
          },
          {
            "q": "¿Cómo funcionan los créditos de los modelos premium?",
            "a": "Free y Plus incluyen 10.000 créditos al mes y Pro 50.000 a la semana; un paquete de 110.000 créditos adicionales cuesta $10 una vez. La página de precios no dice cuántos créditos gasta una solicitud."
          },
          {
            "q": "¿Qué versión describe el README de GitHub?",
            "a": "El README dice «Currently: v0.40.9», pero la última versión es la 0.46.0, así que el README está desactualizado; esta reseña usa la versión publicada."
          },
          {
            "q": "¿Puedo cancelar un plan de pago de Hillnote?",
            "a": "La página de precios dice que puedes cancelar cuando quieras, conservar el acceso hasta el final del periodo de facturación y volver después a Free; tus archivos locales se quedan en tu disco."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Hillnote ofrece notas Markdown simples en tu propio disco, IA local, modelos en la nube y sincronización opcionales, y publicó seis versiones entre el 16 de noviembre y el 15 de diciembre de 2026. En contra, la app principal es propietaria, las analíticas de uso están activadas por defecto, la última versión no tiene archivo para Mac con Intel ni para Linux, y la velocidad y la calidad de las respuestas no se han probado. Encaja con quien quiere archivos Markdown con IA opcional y puede empezar con el plan gratuito; quien necesite afirmaciones de privacidad auditadas debe leer la política como una declaración, no como una prueba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de descarga de Hillnote](https://hillnote.com/download) — plataformas y enlaces de descarga.",
          "[Página de escritorio de Hillnote](https://hillnote.com/desktop) — sistemas de escritorio compatibles.",
          "[Precios de Hillnote](https://hillnote.com/pricing) — planes, créditos y cancelación.",
          "[Política de privacidad de Hillnote](https://hillnote.com/privacy) — analíticas, sincronización y flujo de datos de la IA.",
          "[Condiciones de servicio de Hillnote](https://hillnote.com/terms) — licencia de la app.",
          "[Documentación de Hillnote](https://hillnote.com/docs/privacy-and-your-data) — privacidad, dictado e IA local.",
          "[Página de seguridad de Hillnote](https://hillnote.com/security) — declaraciones sobre cifrado y sincronización.",
          "[Acerca de Hillnote](https://hillnote.com/about) y [Colloqi](https://colloqi.com), [privacidad de Colloqi](https://colloqi.com/privacy) — creador y ubicación.",
          "[Hillnote en GitHub](https://github.com/Rajathbail/hillnote) — README, versiones y archivos.",
          "[Hillnote en la App Store](https://apps.apple.com/app/hillnote/id6754959344) — descripción, historial de versiones y requisitos.",
          "[Hillnote en Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — ficha y fecha de actualización."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Logseq](/es/power-local-llm/logseq-review) — un outliner de código abierto, con enfoque local y servidor MCP opcional.",
          "[Reseña de Tolaria](/es/power-local-llm/tolaria-review) — una app de notas de escritorio gratuita con archivos Markdown en una bóveda respaldada por Git.",
          "[Reseña de SiYuan](/es/power-local-llm/siyuan-review) — un espacio de conocimiento autoalojado con agente de IA integrado.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-fr.webp",
    "title": "Avis sur Hillnote : notes Markdown locales avec IA sur l’appareil",
    "seoTitle": "Avis sur Hillnote : notes Markdown locales avec IA",
    "intro": "Hillnote est un espace de notes pour Mac, Windows, iPhone, iPad et Android qui conserve votre travail sous forme de simples fichiers Markdown sur votre propre appareil et y ajoute de l’IA : modèles locaux via un moteur Ollama intégré et Apple Intelligence, modèles cloud en option et synchronisation en option. L’App Store indique Rajath Bail comme vendeur. Ce test s’appuie sur la [page de téléchargement](https://hillnote.com/download), la [page des tarifs](https://hillnote.com/pricing), la politique de confidentialité, les conditions d’utilisation, la documentation, les [versions GitHub](https://github.com/Rajathbail/hillnote/releases/latest) et les fiches des boutiques ; PromptQuorum n’a pas testé l’appli en pratique.",
    "metaDescription": "Avis sur Hillnote : notes Markdown locales pour Mac, Windows, iPhone et Android, IA via Ollama, modèles cloud et synchro en option. Offre gratuite.",
    "twitterDescription": "Avis sur Hillnote : des notes Markdown sur votre propre disque, avec IA locale via Ollama et Apple Intelligence et options cloud payantes. Ce que les sources confirment ou non.",
    "audience": "Utilisateurs de notes sur Mac, Windows ou mobile qui veulent savoir où Hillnote range leurs notes, ce que fait son IA en local, combien coûtent les offres et quelles affirmations les sources laissent ouvertes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Hillnote",
    "targetKeywords": [
      "test hillnote",
      "appli hillnote",
      "appli notes markdown locale",
      "appli de notes avec ia locale",
      "appli de notes avec ollama",
      "appli de notes ia hors ligne",
      "prix hillnote"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote est un espace de notes Markdown pour Mac, Windows, iPhone, iPad et Android qui garde les fichiers sur votre disque et ajoute de l’IA locale et des modèles cloud en option.** Les applis envoient par défaut des statistiques d’usage anonymes, désactivables.",
    "quickAnswerTop": {
      "fr": {
        "question": "Hillnote exige-t-il un compte ou une connexion internet ?",
        "answer": "Selon le créateur, non : les notes sont de simples fichiers Markdown dans un dossier de votre choix, l’édition et l’IA locale fonctionnent hors ligne sans inscription, et la synchro est désactivée tant que vous ne l’activez pas. Les modèles cloud, la synchro, la publication et les statistiques anonymes utilisent internet.",
        "bullets": [
          "La synchro se règle par espace de travail : l’un peut rester sur l’appareil pendant qu’un autre se synchronise.",
          "Les versions Mac et Windows viennent de GitHub Releases ; les applis mobiles de l’App Store et de Google Play.",
          "Claude, ChatGPT, Codex et Cursor peuvent se connecter via MCP ou lire directement le dossier de l’espace de travail.",
          "Hillnote écrit des fichiers de contexte AGENTS.md et CLAUDE.md pour que les outils d’IA externes s’y retrouvent."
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
        "label": "Qu’est-ce que Hillnote ?",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Pour bien démarrer",
        "anchor": "getting-started"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’appli",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "label": "À lire aussi",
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
            "text": "Hillnote est un espace de notes Markdown local d’abord, pour Mac, Windows, iPhone, iPad et Android, avec IA sur l’appareil, modèles cloud et synchro en option."
          },
          {
            "type": "plain-terms",
            "text": "Vos notes sont de simples fichiers texte sur votre disque ; un assistant d’IA peut les lire et les modifier, avec un modèle sur votre machine ou un modèle cloud de votre choix."
          }
        ],
        "items": [
          "Maintenance : la version bureau 0.46.0 est sortie le 15 décembre 2026, l’appli Android a été mise à jour le 12 et l’appli iPhone le 13 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.",
          "Coût : une offre gratuite et les offres payantes Plus, Pro et Team ; les montants figurent dans le tableau « Où l’obtenir ».",
          "IA : un moteur Ollama intégré sur ordinateur, Apple Intelligence ou une autre IA sur l’appareil sur mobile, un modèle intégré et des modèles à télécharger sur iPhone, plus des modèles cloud en option.",
          "Licence : les conditions qualifient l’appli principale de propriétaire ; le dépôt GitHub ne contient qu’un README et des téléchargements de versions.",
          "Créateur : Hillnote indique être développé par Colloqi, une petite société de logiciels de Bengaluru, en Inde ; le vendeur indiqué sur l’App Store est Rajath Bail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce test s’appuie sur hillnote.com, sa politique de confidentialité, ses conditions et sa documentation, les versions GitHub et les fiches des boutiques. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’appli : la vitesse, la qualité des notes et celle des réponses ne sont donc pas évaluées."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "Qu’est-ce que Hillnote ?",
        "content": [
          "**Hillnote est une appli d’espace de travail pour écrire, planifier et rassembler des idées, fondée sur de simples fichiers Markdown qui restent sur votre appareil.** L’App Store la présente comme « HillNote » dans la catégorie Productivité, du vendeur Rajath Bail ; la première version iPhone date du 16 juin 2026. Le site et les applis écrivent le nom « Hillnote ». La [page « À propos »](https://hillnote.com/about) indique qu’elle est développée par [Colloqi](https://colloqi.com).",
          "Le créateur la décrit comme conçue pour les créateurs, les rédacteurs et les petites équipes : un éditeur Markdown, des notes rapides, un chat intégré qui lit et modifie vos fichiers, de petits outils HTML à épingler en widgets et un niveau de synchro gratuit entre mobile et ordinateur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Hillnote se télécharge gratuitement sur Mac, Windows, iPhone, iPad et Android ; les installeurs de bureau sont hébergés sur GitHub, pas sur le serveur du créateur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Comment l’obtenir": "[Hillnote sur GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), .dmg ou .zip pour Apple silicon"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Hillnote sur GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), installeur .exe"
          },
          {
            "Option": "iPhone et iPad",
            "Comment l’obtenir": "[Hillnote sur l’App Store](https://apps.apple.com/app/hillnote/id6754959344), téléchargement gratuit"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "[Hillnote sur Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "Option": "Offres",
            "Comment l’obtenir": "Free 0 $ ; Plus 20 $/an ; Pro 200 $/an ou 20 $/mois ; Team 100 $/mois ou 1 000 $/an (20 membres, puis 5 $ par membre et par mois)"
          },
          {
            "Option": "Options",
            "Comment l’obtenir": "110 000 crédits supplémentaires 10 $ une fois ; 1 Go de stockage synchronisé 10 $ par an"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[hillnote.com](https://hillnote.com)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Non publié ; [le dépôt GitHub](https://github.com/Rajathbail/hillnote) ne contient qu’un README"
          }
        ],
        "note": "Version analysée : bureau 0.46.0 (15 décembre 2026, GitHub). L’App Store indique 0.33.86 (13 décembre 2026) et Google Play 0.33.86 (12 décembre 2026) ; mobile et bureau ont des numéros de version distincts, et le dernier téléchargement Mac est une version Apple silicon. Le site donne les prix en dollars US uniquement ; les prix intégrés des différentes boutiques n’ont pas été vérifiés."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**La [page bureau](https://hillnote.com/desktop) du créateur cite les Mac Apple silicon et Intel ainsi que Windows 10/11 ; l’App Store demande iOS ou iPadOS 16.0 ou plus récent.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Ordinateur",
            "Ce que disent les sources": "macOS (Apple silicon et Intel, selon le créateur) ou Windows 10/11"
          },
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iOS ou iPadOS 16.0 ou plus récent, selon l’App Store"
          },
          {
            "Élément": "Modèles hors ligne sur iPhone",
            "Ce que disent les sources": "Téléchargements sous iOS 26 ; Gemma 4 E2B vise les iPhone 8 Go ; un test intégré évalue l’appareil"
          },
          {
            "Élément": "IA locale sur ordinateur",
            "Ce que disent les sources": "Ollama est intégré (un Ollama système déjà lancé est utilisé à sa place) ; Apple Intelligence si disponible"
          },
          {
            "Élément": "Compte",
            "Ce que disent les sources": "Inutile en usage local selon le créateur ; les modèles premium et la synchro demandent une connexion"
          }
        ],
        "note": "Aucun chiffre de RAM, de VRAM ou d’espace disque n’est donné pour les modèles locaux sur ordinateur ; chaque vignette de modèle affiche sa taille."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Pour bien démarrer",
        "content": [
          "**Les étapes suivent la description du créateur ; PromptQuorum ne les a pas exécutées.**"
        ],
        "numberedItems": [
          {
            "title": "Installer l’appli",
            "whyItMatters": "Téléchargez l’installeur Mac ou Windows depuis GitHub Releases, ou l’appli mobile depuis l’App Store ou Google Play."
          },
          {
            "title": "Faire la configuration initiale",
            "whyItMatters": "D’après la documentation du créateur, la courte configuration initiale prend environ deux minutes : vous choisissez la langue, un profil, un thème et l’usage ou non d’une IA locale, puis l’appli crée votre premier espace de travail."
          },
          {
            "title": "Choisir où tourne l’IA",
            "whyItMatters": "Utilisez un modèle local via le moteur Ollama intégré ou Apple Intelligence (la configuration propose de télécharger Gemma 4), laissez le mode Auto recourir aux modèles cloud une fois connecté, ou ajoutez votre propre clé API avec une offre payante."
          },
          {
            "title": "Décider de la synchro",
            "whyItMatters": "La synchro est désactivée par défaut ; activez-la par espace de travail si vous voulez les mêmes notes sur chaque appareil."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du site du créateur, de la documentation, des notes de version ou des fiches des boutiques ; aucun n’a été testé de façon indépendante.**"
        ],
        "items": [
          "**Markdown sur le disque.** Les notes sont des fichiers Markdown standard dans un dossier de votre choix, avec des liens entre documents, un registre de documents et des aperçus côte à côte de pages web et de PDF.",
          "**IA locale et cloud.** Le moteur Ollama intégré exécute sur ordinateur des modèles d’Ollama et de Hugging Face ; les modèles premium d’OpenAI, Anthropic, Google et xAI sont en option, et le mode Auto combine les deux.",
          "**Chat avec vos fichiers.** Le chat intégré lit vos fichiers, les modifie et en crée de nouveaux, d’après la description de l’App Store.",
          "**Liens avec d’autres outils d’IA.** Claude, ChatGPT, Codex, Cursor et d’autres se connectent via MCP local ou cloud.",
          "**Options payantes.** Publication d’un espace de travail (Plus : un, Pro : jusqu’à six, avec domaine personnalisé sur Pro), routines (Plus : jusqu’à trois, Pro : jusqu’à cinq) et clés API personnelles.",
          "**Nouveautés de la 0.46.0.** Une vue tableau Kanban, des formules de type tableur, des formulaires pour les espaces synchronisés, des commandes slash et, dans Settings › Global switches, des interrupteurs qui coupent toute l’IA, seulement l’IA cloud, la connexion et le cloud, ou tout accès internet, d’après les [notes de version](https://github.com/Rajathbail/hillnote/releases/latest)."
        ],
        "note": "D’après la [documentation](https://hillnote.com/docs/local-models), les modèles locaux et Apple Intelligence fonctionnent hors ligne, et l’IA locale n’existe pas dans l’appli web app.hillnote.com."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Vos documents restent sur votre disque tant que la synchro est désactivée, mais les applis envoient par défaut des statistiques d’usage anonymes.** La [politique de confidentialité](https://hillnote.com/privacy) (mise à jour le 16 décembre 2026) indique que l’appli de bureau et l’appli web envoient des événements d’usage à Google Analytics et les applis mobiles à Google Analytics for Firebase ; pour les applis mobiles, Google déduit de l’adresse IP une position approximative à l’échelle de la ville, tandis que l’appli de bureau envoie le pays réglé dans le système ; les applis mobiles envoient aussi des rapports de plantage via Firebase Crashlytics. Selon la politique, les notes, titres, recherches, requêtes à l’IA et adresses e-mail n’y figurent pas. Vous pouvez couper ces statistiques dans Settings › Advanced sur ordinateur et dans Settings → Share anonymous usage analytics sur mobile ; selon la politique, vous pouvez vous opposer aux statistiques et aux rapports de plantage en coupant les statistiques, mais elle ne dit pas expressément que l’interrupteur arrête les rapports de plantage.",
          "Avec la synchro, la politique cite votre adresse e-mail pour la connexion, un nom d’affichage facultatif, des métadonnées de synchro et d’activité, les rôles de collaboration, les messages de canal, les contenus publiés et l’état de facturation. Les espaces synchronisés sont stockés sur AWS. Les notes sans mot de passe sont lisibles par le service, ce qui rend possibles la recherche, l’IA, les routines et la publication ; les notes protégées par mot de passe sont chiffrées sur votre appareil et, selon la politique, la clé n’atteint jamais les serveurs de Hillnote. Les messages de canal ne sont pas chiffrés de bout en bout.",
          "L’usage de l’IA premium est facultatif : requêtes et contenus partent vers les serveurs du fournisseur du modèle et peuvent servir à entraîner des modèles selon la politique de ce fournisseur. D’après la [documentation](https://hillnote.com/docs/privacy-and-your-data), la dictée avec le moteur Auto envoie vers le cloud les enregistrements Whisper de plus de dix minutes si vous êtes connecté, et l’assistant vocal fonctionne dans le cloud. Les cookies statistiques du site restent désactivés jusqu’à acceptation dans l’UE, l’EEE, au Royaume-Uni et en Suisse, et sont actifs ailleurs ; la politique ne cite aucun SDK publicitaire."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du créateur, pas des résultats d’audit, et PromptQuorum n’a pas inspecté le trafic réseau. La [page sécurité](https://hillnote.com/security) affirme que rien ne quitte l’appareil avant l’activation de la synchro, sans mentionner les statistiques décrites dans la politique : fiez-vous à la politique. Elle relève du droit indien, les litiges étant portés devant les tribunaux de Bangalore."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’appli",
        "items": [
          "**Les adeptes du Markdown** qui veulent des fichiers ouvrables dans n’importe quel éditeur et conservés sur leur propre disque.",
          "**Les utilisateurs d’Ollama** qui veulent un assistant modifiant leurs notes avec un modèle déjà présent sur leur ordinateur.",
          "**Ceux qui travaillent avec Claude, ChatGPT ou Cursor** et veulent que ces outils lisent et modifient les mêmes notes."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Performances.** Vitesse, consommation de mémoire, consommation de la batterie et qualité des réponses des modèles locaux n’ont pas été testées.",
          "**Licence.** L’appli principale est propriétaire : son code source ne peut pas être inspecté.",
          "**Mobile et ordinateur.** Les applis mobiles et l’appli de bureau ont des numéros de version distincts, et les sources ne proposent pas de comparaison complète des fonctions.",
          "**Mac Intel et Linux.** Le créateur cite par endroits les Mac Intel et Linux, mais la dernière version ne contient de fichier pour aucun des deux.",
          "**Société.** La [page de confidentialité de Colloqi](https://colloqi.com/privacy) désigne Colloqi Consulting (OPC) Private Limited, à Bengaluru, comme responsable de Hillnote ; nous n’avons consulté aucun registre des sociétés."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "[Logseq](/fr/power-local-llm/logseq-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Outliner open source ; IA seulement via un serveur MCP facultatif"
          },
          {
            "Appli": "[Tolaria](/fr/power-local-llm/tolaria-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0-or-later",
            "Différence clé": "Fichiers Markdown dans un coffre géré par Git"
          },
          {
            "Appli": "[SiYuan](/fr/power-local-llm/siyuan-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Gratuit + synchro payante / AGPL-3.0",
            "Différence clé": "Auto-hébergé, références par bloc, agent d’IA intégré"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre page avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Existe-t-il une version de Hillnote pour Linux ou les Mac Intel ?",
            "a": "La page bureau du créateur cite les Mac Intel et le titre de la page de téléchargement mentionne Linux, mais la version 0.46.0 ne contient qu’une version Mac Apple silicon et un installeur Windows. Aucun fichier pour Mac Intel ou Linux n’a été trouvé."
          },
          {
            "q": "Quels modèles locaux Hillnote utilise-t-il ?",
            "a": "Sur ordinateur, le moteur Ollama intégré accepte des modèles de la bibliothèque Ollama et de Hugging Face, et la configuration propose Gemma 4. Sur iPhone, l’historique des versions de l’App Store cite un modèle intégré et les modèles téléchargeables Gemma 3, Qwen3 et Gemma 4 E2B."
          },
          {
            "q": "Comment fonctionnent les crédits des modèles premium ?",
            "a": "Free et Plus incluent 10 000 crédits par mois et Pro 50 000 par semaine ; un lot de 110 000 crédits supplémentaires coûte 10 $ une fois. La page des tarifs ne dit pas combien de crédits consomme une requête."
          },
          {
            "q": "Quelle version le README GitHub décrit-il ?",
            "a": "Le README indique « Currently: v0.40.9 » alors que la dernière version est la 0.46.0 : il est donc périmé, et ce test s’appuie sur la version publiée."
          },
          {
            "q": "Puis-je résilier une offre payante Hillnote ?",
            "a": "La page des tarifs indique que vous pouvez résilier à tout moment, garder l’accès jusqu’à la fin de la période facturée puis revenir à Free ; vos fichiers locaux restent sur votre disque."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Hillnote propose de simples notes Markdown sur votre propre disque, une IA locale, des modèles cloud et une synchro en option, et a publié six versions entre le 16 novembre et le 15 décembre 2026. En contrepartie, l’appli principale est propriétaire, les statistiques d’usage sont activées par défaut, la dernière version n’a pas de fichier pour Mac Intel ni pour Linux, et la vitesse comme la qualité des réponses n’ont pas été testées. Elle convient à ceux qui veulent des fichiers Markdown avec de l’IA en option et peuvent commencer par l’offre gratuite ; qui a besoin d’affirmations de confidentialité auditées doit lire la politique comme une déclaration, non comme une preuve."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page de téléchargement de Hillnote](https://hillnote.com/download) — plateformes et liens de téléchargement.",
          "[Page bureau de Hillnote](https://hillnote.com/desktop) — systèmes pris en charge.",
          "[Tarifs de Hillnote](https://hillnote.com/pricing) — offres, crédits et résiliation.",
          "[Politique de confidentialité de Hillnote](https://hillnote.com/privacy) — statistiques, synchro et flux de données de l’IA.",
          "[Conditions d’utilisation de Hillnote](https://hillnote.com/terms) — licence de l’appli.",
          "[Documentation de Hillnote](https://hillnote.com/docs/privacy-and-your-data) — confidentialité, dictée et IA locale.",
          "[Page sécurité de Hillnote](https://hillnote.com/security) — déclarations sur le chiffrement et la synchro.",
          "[À propos de Hillnote](https://hillnote.com/about) et [Colloqi](https://colloqi.com), [confidentialité de Colloqi](https://colloqi.com/privacy) — créateur et localisation.",
          "[Hillnote sur GitHub](https://github.com/Rajathbail/hillnote) — README, versions et fichiers.",
          "[Hillnote sur l’App Store](https://apps.apple.com/app/hillnote/id6754959344) — description, historique des versions et configuration requise.",
          "[Hillnote sur Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — fiche et date de mise à jour."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Logseq](/fr/power-local-llm/logseq-review) — un outliner open source, local d’abord, avec serveur MCP facultatif.",
          "[Avis sur Tolaria](/fr/power-local-llm/tolaria-review) — une appli de notes de bureau gratuite avec fichiers Markdown dans un coffre géré par Git.",
          "[Avis sur SiYuan](/fr/power-local-llm/siyuan-review) — un espace de connaissances auto-hébergé avec agent d’IA intégré.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-19",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-ja.webp",
    "title": "Hillnoteレビュー：端末内AIを備えたローカルファーストのMarkdownノート",
    "seoTitle": "Hillnoteレビュー：ローカルMarkdownノートとAI",
    "intro": "Hillnoteは、Mac、Windows、iPhone、iPad、Android向けのノート環境です。作業内容を自分の端末上のMarkdownファイルとして保存し、その上にAIを重ねます。内蔵OllamaエンジンとApple Intelligenceによる端末内モデル、任意のクラウドモデル、任意の同期に対応します。App Storeの販売元はRajath Bailです。このレビューは[ダウンロードページ](https://hillnote.com/download)、[料金ページ](https://hillnote.com/pricing)、プライバシーポリシー、利用規約、ドキュメント、[GitHubのリリース](https://github.com/Rajathbail/hillnote/releases/latest)、各ストアの掲載情報に基づき、確認したものです。PromptQuorumはアプリを実際には試していません。",
    "metaDescription": "Hillnoteのレビュー。Mac・Windows・iPhone・Android対応のローカルファーストなMarkdownノート。Ollamaによる端末内AI、任意のクラウドモデルと同期。無料プランあり。",
    "twitterDescription": "Hillnoteレビュー：自分のディスクに保存するMarkdownノートと、OllamaやApple Intelligenceによる端末内AI、有料のクラウド機能。情報源が確認していること、していないこと。",
    "audience": "Mac、Windows、スマートフォンでメモを取り、Hillnoteがノートをどこに保存するか、AIが端末内で何をするか、プランの費用、情報源が確認していない主張を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hillnote レビュー",
    "targetKeywords": [
      "hillnote レビュー",
      "hillnote アプリ",
      "ローカルファースト markdown ノートアプリ",
      "ローカルai ノートアプリ",
      "ollama ノートアプリ",
      "オフライン ai ノートアプリ",
      "hillnote 料金"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**HillnoteはMac、Windows、iPhone、iPad、Android向けのMarkdownノート環境で、ファイルを自分のディスクに保存し、端末内AIと任意のクラウドモデルを加えます。**アプリは初期状態で匿名の利用状況データを送信しますが、オフにできます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Hillnoteにはアカウントやインターネット接続が必要ですか？",
        "answer": "開発者の説明では不要です。ノートは自分で選んだフォルダ内の通常のMarkdownファイルで、編集と端末内AIはサインアップなしでオフラインで使え、同期はオンにするまでオフです。クラウドモデル、同期、公開、匿名の利用状況送信はインターネットを使います。",
        "bullets": [
          "同期はワークスペースごとに設定でき、あるワークスペースは端末内に留め、別のものだけ同期できます。",
          "MacとWindows版はGitHub Releasesから、スマートフォン版はApp StoreとGoogle Playから入手します。",
          "Claude、ChatGPT、Codex、CursorはMCP経由で接続するか、ワークスペースのフォルダを直接読めます。",
          "HillnoteはAGENTS.mdとCLAUDE.mdの文脈ファイルを書き出し、外部のAIツールがワークスペースを把握できるようにします。"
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
        "label": "Hillnoteとは",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "使い始めるには",
        "anchor": "getting-started"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "おすすめできる人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合・代替アプリ",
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
            "text": "Hillnoteは、Mac、Windows、iPhone、iPad、Android向けのローカルファーストなMarkdownノート環境で、端末内AI、任意のクラウドモデル、任意の同期に対応します。"
          },
          {
            "type": "plain-terms",
            "text": "ノートは自分のディスク上の通常のテキストファイルで、AIアシスタントがそれを読み書きします。使うのは自分のマシン上のモデルでも、自分で選んだクラウドモデルでも構いません。"
          }
        ],
        "items": [
          "メンテナンス：デスクトップ版0.46.0は2026年12月15日に公開され、Android版は2026年12月12日、iPhone版は12月13日に更新されたため、更新停止の警告は付きません。",
          "費用：無料プランと、有料のPlus、Pro、Teamプラン。金額は「入手方法」の表にあります。",
          "AI：デスクトップは内蔵Ollamaエンジン、スマートフォンはApple Intelligenceなどの端末内AI、内蔵モデルとダウンロード型モデルはiPhone。クラウドモデルは任意です。",
          "ライセンス：利用規約は本体アプリをプロプライエタリとしており、GitHubリポジトリにはREADMEとリリースのダウンロードしかありません。",
          "開発元：Hillnoteは、インド・ベンガルールの小規模ソフトウェア会社Colloqiが開発していると説明しています。App Storeの販売元はRajath Bailです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、確認したhillnote.com（プライバシーポリシー、利用規約、ドキュメントを含む）、GitHubのリリース、各ストアの掲載情報に基づきます。PromptQuorumはアプリをインストール・実行・計測していないため、速度、ノートの品質、回答品質は評価していません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "Hillnoteとは",
        "content": [
          "**Hillnoteは、端末内に残る通常のMarkdownファイルを土台に、書く、計画する、アイデアを集めるためのワークスペースアプリです。**App Storeでは「HillNote」の名で「仕事効率化」カテゴリに載り、販売元はRajath Bailです。iPhone版の初回リリースは2026年6月16日で、サイトとアプリでは「Hillnote」と表記されています。[会社紹介ページ](https://hillnote.com/about)は、[Colloqi](https://colloqi.com)が開発していると記載しています。",
          "開発者は、ビルダー、クリエイター、ライター、小規模チーム向けと説明しています。Markdownエディタ、クイックノート、ファイルを読み書きする内蔵チャット、ウィジェットとして固定できる小さなHTMLツール、スマートフォンとデスクトップ間の無料同期枠を備えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**HillnoteはMac、Windows、iPhone、iPad、Androidで無料ダウンロードできます。デスクトップ版のインストーラーは開発者自身のサーバーではなくGitHubに置かれています。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "[GitHub ReleasesのHillnote](https://github.com/Rajathbail/hillnote/releases/latest)、Apple silicon用の.dmgまたは.zip"
          },
          {
            "項目": "Windows",
            "入手方法": "[GitHub ReleasesのHillnote](https://github.com/Rajathbail/hillnote/releases/latest)、セットアップ.exe"
          },
          {
            "項目": "iPhone・iPad",
            "入手方法": "[App StoreのHillnote](https://apps.apple.com/app/hillnote/id6754959344)、無料ダウンロード"
          },
          {
            "項目": "Android",
            "入手方法": "[Google PlayのHillnote](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "項目": "プラン",
            "入手方法": "Free $0、Plus 年$20、Pro 年$200または月$20、Team 月$100または年$1,000（20人込み、追加は1人あたり月$5）"
          },
          {
            "項目": "追加オプション",
            "入手方法": "追加110,000クレジット$10（1回）、同期容量1GB追加は年$10"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[hillnote.com](https://hillnote.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "非公開。[GitHubリポジトリ](https://github.com/Rajathbail/hillnote)にはREADMEのみ"
          }
        ],
        "note": "確認したバージョン：デスクトップ版0.46.0（2026年12月15日、GitHub）。App Storeは0.33.86（2026年12月13日）、Google Playは0.33.86（2026年12月12日）と表示しており、スマートフォン版とデスクトップ版は別のバージョン番号を使い、最新のMac版ダウンロードはApple silicon向けです。サイトの価格は米ドル表記のみで、各国ストアのアプリ内課金価格は確認していません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**開発者の[デスクトップページ](https://hillnote.com/desktop)はApple siliconとIntelのMac、Windows 10/11を挙げており、App StoreはiOSまたはiPadOS 16.0以降を要件としています。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "情報源の記載": "macOS（開発者によるとApple siliconとIntel）またはWindows 10/11"
          },
          {
            "項目": "iPhone・iPad",
            "情報源の記載": "App Storeによると、iOSまたはiPadOS 16.0以降"
          },
          {
            "項目": "iPhoneのオフラインモデル",
            "情報源の記載": "ダウンロードはiOS 26以降。Gemma 4 E2Bはメモリ8GBのiPhone向け。アプリ内で確認可能"
          },
          {
            "項目": "デスクトップの端末内AI",
            "情報源の記載": "Ollamaを内蔵（起動中のシステムのOllamaがあればそれを使用）。対応環境ではApple Intelligence"
          },
          {
            "項目": "アカウント",
            "情報源の記載": "開発者によるとローカル利用では不要。プレミアムモデルと同期はサインインが必要"
          }
        ],
        "note": "デスクトップの端末内モデルについて、RAM、VRAM、ディスク容量の数値は示されていません。各モデルのタイルにはディスクサイズが表示されます。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "使い始めるには",
        "content": [
          "**手順は開発者自身の説明に沿ったもので、PromptQuorumは実行していません。**"
        ],
        "numberedItems": [
          {
            "title": "アプリをインストールする",
            "whyItMatters": "MacまたはWindowsのインストーラーはGitHub Releasesから、スマートフォン版はApp StoreまたはGoogle Playから入手します。"
          },
          {
            "title": "初回セットアップを行う",
            "whyItMatters": "開発者のドキュメントによると、初回の短いセットアップは約2分です。言語、用途に合った構成、テーマ、端末内AIを使うかを選ぶと、アプリが最初のワークスペースを作成します。"
          },
          {
            "title": "AIを動かす場所を選ぶ",
            "whyItMatters": "内蔵OllamaエンジンまたはApple Intelligenceの端末内モデルを使う（初期設定でGemma 4のダウンロードを提案）、サインイン後にAutoモードでクラウドモデルを使う、有料プランで自分のAPIキーを追加する、のいずれかを選びます。"
          },
          {
            "title": "同期を使うか決める",
            "whyItMatters": "同期は初期状態でオフです。全端末で同じノートを使いたい場合は、ワークスペースごとにオンにします。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の項目はすべて、開発者の公式サイト、ドキュメント、リリースノート、各ストアの掲載情報に基づくもので、独立した検証は行っていません。**"
        ],
        "items": [
          "**ディスク上のMarkdown。**ノートは自分で選んだフォルダ内の標準的なMarkdownファイルで、文書間リンク、文書レジストリ、Webページとの並列プレビューやPDFプレビューに対応します。",
          "**端末内AIとクラウドAI。**内蔵OllamaエンジンがデスクトップでOllamaとHugging Faceのモデルを実行します。OpenAI、Anthropic、Google、xAIのプレミアムモデルは任意で、Autoモードは両方を使い分けます。",
          "**ファイルとのチャット。**App Storeの説明によると、内蔵チャットは自分のファイルを読み、編集し、新しいファイルも作成します。",
          "**他のAIツールとの連携。**Claude、ChatGPT、Codex、Cursorなどがローカルまたはクラウド経由のMCPで接続します。",
          "**有料の追加機能。**ワークスペースの公開（Plusは1つ、Proは最大6つでカスタムドメイン対応）、ルーティン（Plusは最大3つ、Proは最大5つ）、自分のAPIキーの利用。",
          "**0.46.0の新機能。**ボード表示、表計算のような数式、同期済みワークスペース向けのフォーム、スラッシュコマンド、そしてSettings › Global switchesのスイッチ（すべてのAI、クラウドAIのみ、サインインとクラウド、すべてのインターネット接続をオフ）。[リリースノート](https://github.com/Rajathbail/hillnote/releases/latest)に基づきます。"
        ],
        "note": "[ドキュメント](https://hillnote.com/docs/local-models)によると、端末内モデルとApple Intelligenceはオフラインで動作し、Web版app.hillnote.comには端末内AIがありません。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**同期がオフの間、文書はディスク上に残りますが、アプリは初期状態で匿名の利用状況データを送信します。**[プライバシーポリシー](https://hillnote.com/privacy)（2026年12月16日更新）によると、デスクトップ版とWeb版は利用イベントをGoogle Analyticsに、スマートフォン版はGoogle Analytics for Firebaseに送ります。IPアドレスからの市区町村レベルの位置推定はスマートフォン版についての記載で、デスクトップ版はシステムの地域設定の国を送ります。スマートフォン版はFirebase Crashlyticsでクラッシュレポートも送信します。ポリシーによると、ノート、タイトル、検索語、AIへの指示、メールアドレスは含まれません。利用状況の送信はデスクトップではSettings › Advanced、スマートフォンではSettings → Share anonymous usage analyticsでオフにできます。ポリシーは利用状況の送信をオフにすることで利用状況データとクラッシュレポートの処理に異議を唱えられるとしていますが、このスイッチでクラッシュレポートが止まるとは明記していません。",
          "同期をオンにすると、ポリシーはサインイン用のメールアドレス、任意の表示名、同期とアクティビティのメタデータ、共同編集の役割、チャンネルのメッセージ、公開コンテンツ、課金状況を挙げています。同期したワークスペースはAWSに保存されます。パスワードのないノートはサービス側から読めるため、検索、AI、ルーティン、公開が可能になります。パスワード保護したノートは端末上で暗号化され、鍵はHillnoteのサーバーに届かないとポリシーは述べています。チャンネルのメッセージはエンドツーエンド暗号化されません。",
          "プレミアムAIの利用は任意で、クエリと内容はモデル提供元のサーバーに送られ、提供元のポリシーに従ってモデルの学習に使われる場合があります。[ドキュメント](https://hillnote.com/docs/privacy-and-your-data)によると、Autoエンジンの音声入力では、サインイン中は10分を超えるWhisperの録音がクラウドに送られ、音声アシスタントはクラウドで動作します。サイトの解析CookieはEU、EEA、英国、スイスでは同意するまでオフで、その他の地域ではオンです。ポリシーに広告SDKの記載はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の申告であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。[セキュリティページ](https://hillnote.com/security)は同期をオンにするまで何も端末外に出ないとしていますが、ポリシーにある利用状況データには触れていないため、ポリシーを基準にしてください。準拠法はインド法で、紛争はバンガロールの裁判所で扱われます。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "おすすめできる人",
        "items": [
          "**Markdownでメモを取る人**：どのエディタでも開けて、自分のディスクに残るファイルを求める方。",
          "**Ollamaユーザー**：すでにパソコンにあるモデルでノートを編集するアシスタントが欲しい方。",
          "**Claude、ChatGPT、Cursorを使う人**：同じノートをこれらのツールにも読み書きさせたい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**性能。**速度、メモリ使用量、バッテリー消費、端末内モデルの回答品質は未検証です。",
          "**ライセンス。**本体アプリはプロプライエタリで、ソースコードは確認できません。",
          "**スマートフォン版とデスクトップ版。**両者は別のバージョン番号を使っており、機能ごとの完全な比較は情報源にありません。",
          "**Intel MacとLinux。**開発者はIntel MacやLinuxに触れている箇所がありますが、最新リリースにはどちらのファイルもありません。",
          "**運営会社。**[Colloqiのプライバシーページ](https://colloqi.com/privacy)は、ベンガルールのColloqi Consulting (OPC) Private LimitedをHillnoteの責任主体としています。会社登記簿は確認していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Logseq](/ja/power-local-llm/logseq-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "オープンソースのアウトライナー。AIは任意のMCPサーバー経由のみ"
          },
          {
            "アプリ": "[Tolaria](/ja/power-local-llm/tolaria-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0-or-later",
            "主な違い": "Git管理のVaultにMarkdownファイルを保存"
          },
          {
            "アプリ": "[SiYuan](/ja/power-local-llm/siyuan-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "無料＋有料同期／AGPL-3.0",
            "主な違い": "セルフホスト、ブロック単位の参照、内蔵AIエージェント"
          }
        ],
        "note": "選ぶ前に、各アプリの現在の価格、ライセンス、対応環境を公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "HillnoteにはLinux版やIntel Mac版がありますか？",
            "a": "開発者のデスクトップページはIntel Macを挙げ、ダウンロードページのタイトルはLinuxに触れていますが、0.46.0のリリースにはApple silicon向けMac版とWindowsインストーラーしかありません。Intel MacやLinux向けのファイルは見つかりませんでした。"
          },
          {
            "q": "Hillnoteはどの端末内モデルを使いますか？",
            "a": "デスクトップでは、内蔵OllamaエンジンがOllamaライブラリとHugging Faceのモデルを扱い、初期設定でGemma 4を提案します。iPhoneでは、App Storeのバージョン履歴に内蔵モデルと、ダウンロード可能なGemma 3、Qwen3、Gemma 4 E2Bが挙げられています。"
          },
          {
            "q": "プレミアムモデルのクレジットはどう働きますか？",
            "a": "FreeとPlusは月10,000クレジット、Proは週50,000クレジットで、追加110,000クレジットのパックは1回$10です。1回のリクエストで何クレジット消費するかは料金ページに記載がありません。"
          },
          {
            "q": "GitHubのREADMEはどのバージョンを説明していますか？",
            "a": "READMEは「Currently: v0.40.9」としていますが、最新リリースは0.46.0です。READMEは古く、このレビューはリリースを基にしています。"
          },
          {
            "q": "Hillnoteの有料プランは解約できますか？",
            "a": "料金ページによると、いつでも解約でき、請求期間の終わりまで利用でき、その後はFreeに戻ります。ローカルのファイルはディスクに残ります。"
          },
          {"q": "Hillnoteは日本語で使えますか？", "a": "App Storeは、iPhone版の対応言語として日本語を含む31言語を掲載しています（2026年12月19日確認）。開発者のドキュメントによると、ホーム画面上部の言語ボタンで表示言語を切り替えられます。翻訳はまだ作業中で、言語ごとに翻訳の信頼度を示すバーが表示されます。日本語訳の品質は確認していません。"},
          {"q": "今あるObsidianのVaultフォルダをHillnoteで開けますか？", "a": "開発者のドキュメントは、手元の既存フォルダをワークスペースとして開く場合を説明しています。その際、Hillnoteは最上位にreadme.md、agents.md、CLAUDE.mdを自分で書き出し、同じ名前のファイルは上書きします。先にコピーを取ってください。Obsidianのプラグインやリンク記法との互換性は確認していません。なおObsidianは個人・商用とも無料で、OllamaなどのローカルAIはコミュニティプラグインで接続します。"}
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Hillnoteは、自分のディスク上の通常のMarkdownノート、端末内AI、任意のクラウドモデルと同期を備え、2026年11月16日から12月15日の間に6回リリースされています。一方で、本体アプリはプロプライエタリで、利用状況の送信は初期状態でオン、最新リリースにはIntel MacやLinux向けのファイルがなく、速度と回答品質は未検証です。Markdownファイルに任意のAIを組み合わせたく、無料プランから始められる方に向きます。監査済みのプライバシー保証が必要な方は、ポリシーを証拠ではなく申告として読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Hillnoteのダウンロードページ](https://hillnote.com/download) — 対応プラットフォームとダウンロードリンク。",
          "[Hillnoteのデスクトップページ](https://hillnote.com/desktop) — 対応するデスクトップ環境。",
          "[Hillnoteの料金ページ](https://hillnote.com/pricing) — プラン、クレジット、解約。",
          "[Hillnoteのプライバシーポリシー](https://hillnote.com/privacy) — 利用状況データ、同期、AIのデータの流れ。",
          "[Hillnoteの利用規約](https://hillnote.com/terms) — アプリのライセンス。",
          "[Hillnoteのドキュメント](https://hillnote.com/docs/privacy-and-your-data) — プライバシー、音声入力、端末内AI。",
          "[Hillnoteのセキュリティページ](https://hillnote.com/security) — 暗号化と同期に関する記述。",
          "[Hillnoteについて](https://hillnote.com/about)と[Colloqi](https://colloqi.com)、[Colloqiのプライバシーページ](https://colloqi.com/privacy) — 開発元と所在地。",
          "[GitHubのHillnote](https://github.com/Rajathbail/hillnote) — README、リリース、配布ファイル。",
          "[App StoreのHillnote](https://apps.apple.com/app/hillnote/id6754959344) — 説明、バージョン履歴、動作要件。",
          "[Google PlayのHillnote](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — 掲載情報と更新日。",
          "[Hillnoteのドキュメント：ファイルとフォルダ](https://hillnote.com/docs/files-and-folders)、[言語設定](https://hillnote.com/docs/customise-hillnote) — 既存フォルダと表示言語（2026年12月19日確認）。",
          "[Obsidianのライセンス案内](https://obsidian.md/license) — 無料で使える範囲（2026年12月19日確認）。Ollama接続の例：[Copilotプラグイン](https://community.obsidian.md/plugins/copilot)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Logseqレビュー](/ja/power-local-llm/logseq-review) — 任意のMCPサーバーを備えた、オープンソースのローカルファーストなアウトライナー。",
          "[Tolariaレビュー](/ja/power-local-llm/tolaria-review) — Git管理のVaultにMarkdownファイルを置く、無料のデスクトップノートアプリ。",
          "[SiYuanレビュー](/ja/power-local-llm/siyuan-review) — 内蔵AIエージェントを備えたセルフホスト型ナレッジワークスペース。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-pt.webp",
    "title": "Análise do Hillnote: notas Markdown locais com IA no aparelho",
    "seoTitle": "Análise do Hillnote: notas Markdown locais com IA",
    "intro": "O Hillnote é um espaço de notas para Mac, Windows, iPhone, iPad e Android que guarda o seu trabalho como arquivos Markdown simples no seu próprio aparelho e acrescenta IA: modelos locais por um motor Ollama embutido e pelo Apple Intelligence, modelos na nuvem opcionais e sincronização opcional. A App Store indica Rajath Bail como vendedor. Esta análise se baseia na [página de download](https://hillnote.com/download), na [página de preços](https://hillnote.com/pricing), na política de privacidade, nos termos, na documentação, nas [versões do GitHub](https://github.com/Rajathbail/hillnote/releases/latest) e nas páginas das lojas; a PromptQuorum não testou o app na prática.",
    "metaDescription": "Análise do Hillnote: notas Markdown locais para Mac, Windows, iPhone e Android com IA via Ollama, modelos na nuvem e sincronização opcionais. Plano grátis.",
    "twitterDescription": "Análise do Hillnote: notas Markdown no seu próprio disco, com IA local via Ollama e Apple Intelligence e extras pagos na nuvem. O que as fontes confirmam e o que não confirmam.",
    "audience": "Pessoas que anotam no Mac, no Windows ou no celular e querem saber onde o Hillnote guarda as notas, o que a IA faz localmente, quanto custam os planos e que afirmações as fontes deixam em aberto.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Hillnote",
    "targetKeywords": [
      "análise hillnote",
      "app hillnote",
      "app de notas markdown local",
      "app de notas com ia local",
      "app de notas com ollama",
      "app de notas com ia offline",
      "preço hillnote"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O Hillnote é um espaço de notas Markdown para Mac, Windows, iPhone, iPad e Android que mantém os arquivos no seu disco e acrescenta IA local e modelos na nuvem opcionais.** Os apps enviam análises de uso anônimas por padrão, que você pode desligar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Hillnote exige conta ou conexão com a internet?",
        "answer": "Segundo o criador, não: as notas são arquivos Markdown simples em uma pasta que você escolhe, a edição e a IA local funcionam offline e sem cadastro, e a sincronização fica desligada até você ativar. Modelos na nuvem, sincronização, publicação e análises anônimas usam a internet.",
        "bullets": [
          "A sincronização é definida por espaço de trabalho, então um pode ficar no aparelho enquanto outro sincroniza.",
          "As versões para Mac e Windows vêm do GitHub Releases; os apps de celular, da App Store e do Google Play.",
          "Claude, ChatGPT, Codex e Cursor podem se conectar por MCP ou ler diretamente a pasta do espaço de trabalho.",
          "O Hillnote grava arquivos de contexto AGENTS.md e CLAUDE.md para que ferramentas de IA externas se orientem no espaço de trabalho."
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
        "label": "O que é o Hillnote?",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como começar",
        "anchor": "getting-started"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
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
            "text": "O Hillnote é um espaço de notas Markdown com foco local para Mac, Windows, iPhone, iPad e Android, com IA no aparelho, modelos na nuvem e sincronização opcionais."
          },
          {
            "type": "plain-terms",
            "text": "Suas notas são arquivos de texto comuns no seu disco; um assistente de IA pode lê-las e editá-las, com um modelo no seu computador ou com um modelo na nuvem que você escolher."
          }
        ],
        "items": [
          "Manutenção: a versão para computador 0.46.0 saiu em 15 de dezembro de 2026, o app Android foi atualizado em 12 e o de iPhone em 13 de dezembro de 2026, então não se aplica aviso de projeto parado.",
          "Custo: um plano grátis e os planos pagos Plus, Pro e Team; os valores estão na tabela «Onde obter».",
          "IA: um motor Ollama embutido no computador, Apple Intelligence ou outra IA no aparelho no celular, um modelo embutido e modelos para baixar no iPhone, e modelos na nuvem opcionais.",
          "Licença: os termos chamam o app principal de proprietário; o repositório do GitHub contém só um README e downloads de versões.",
          "Criador: o Hillnote diz ser feito pela Colloqi, uma pequena empresa de software de Bengaluru, na Índia; o vendedor que consta na App Store é Rajath Bail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia em hillnote.com, na política de privacidade, nos termos e na documentação, nas versões do GitHub e nas páginas das lojas. A PromptQuorum não instalou, executou nem mediu o app, então velocidade, qualidade das notas e qualidade das respostas não são avaliadas."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "O que é o Hillnote?",
        "content": [
          "**O Hillnote é um app de espaço de trabalho para escrever, planejar e reunir ideias, baseado em arquivos Markdown simples que ficam no seu aparelho.** A App Store o lista como «HillNote» na categoria Produtividade, do vendedor Rajath Bail, e a primeira versão para iPhone é de 16 de junho de 2026; o site e os apps escrevem o nome «Hillnote». A [página «Sobre»](https://hillnote.com/about) diz que ele é desenvolvido pela [Colloqi](https://colloqi.com).",
          "O criador o descreve como feito para criadores, escritores e pequenas equipes: um editor Markdown, notas rápidas, um chat embutido que lê e edita seus arquivos, pequenas ferramentas HTML que podem ser fixadas como widgets e uma camada de sincronização gratuita entre celular e computador."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Hillnote é gratuito para baixar no Mac, Windows, iPhone, iPad e Android; os instaladores para computador ficam no GitHub, não no servidor do criador.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Como obter": "[Hillnote no GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), .dmg ou .zip para Apple silicon"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Hillnote no GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest), instalador .exe"
          },
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[Hillnote na App Store](https://apps.apple.com/app/hillnote/id6754959344), download grátis"
          },
          {
            "Opção": "Android",
            "Como obter": "[Hillnote no Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "Opção": "Planos",
            "Como obter": "Free $0; Plus $20/ano; Pro $200/ano ou $20/mês; Team $100/mês ou $1.000/ano (20 membros, depois $5 por membro por mês)"
          },
          {
            "Opção": "Complementos",
            "Como obter": "110.000 créditos extras $10 uma vez; 1 GB de armazenamento sincronizado $10 por ano"
          },
          {
            "Opção": "Site",
            "Como obter": "[hillnote.com](https://hillnote.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Não publicado; [o repositório do GitHub](https://github.com/Rajathbail/hillnote) contém só um README"
          }
        ],
        "note": "Versão analisada: computador 0.46.0 (15 de dezembro de 2026, GitHub). A App Store indica 0.33.86 (13 de dezembro de 2026) e o Google Play 0.33.86 (12 de dezembro de 2026); celular e computador usam números de versão separados, e o download mais recente para Mac é uma versão para Apple silicon. O site informa preços apenas em dólares americanos; os preços dentro do app em cada loja não foram conferidos."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**A [página de computador](https://hillnote.com/desktop) do criador cita Macs com Apple silicon e Intel e Windows 10/11; a App Store pede iOS ou iPadOS 16.0 ou posterior.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Computador",
            "O que as fontes dizem": "macOS (Apple silicon e Intel, segundo o criador) ou Windows 10/11"
          },
          {
            "Item": "iPhone e iPad",
            "O que as fontes dizem": "iOS ou iPadOS 16.0 ou posterior, segundo a App Store"
          },
          {
            "Item": "Modelos offline no iPhone",
            "O que as fontes dizem": "Downloads exigem iOS 26; Gemma 4 E2B é para iPhones de 8 GB; um teste no app avalia o celular"
          },
          {
            "Item": "IA local no computador",
            "O que as fontes dizem": "O Ollama vem embutido (um Ollama do sistema em execução é usado no lugar); Apple Intelligence se houver"
          },
          {
            "Item": "Conta",
            "O que as fontes dizem": "Desnecessária para uso local, segundo o criador; modelos premium e sincronização exigem login"
          }
        ],
        "note": "Não há números de RAM, VRAM ou espaço em disco para os modelos locais no computador; cada cartão de modelo mostra o tamanho em disco."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem a descrição do próprio criador; a PromptQuorum não os executou.**"
        ],
        "numberedItems": [
          {
            "title": "Instale o app",
            "whyItMatters": "Baixe o instalador para Mac ou Windows no GitHub Releases, ou o app de celular na App Store ou no Google Play."
          },
          {
            "title": "Faça a configuração inicial",
            "whyItMatters": "Segundo a documentação do criador, a breve configuração inicial leva cerca de dois minutos: você escolhe o idioma, um perfil, um tema e se quer usar IA local, e então o app cria seu primeiro espaço de trabalho."
          },
          {
            "title": "Escolha onde a IA roda",
            "whyItMatters": "Use um modelo local pelo motor Ollama embutido ou pelo Apple Intelligence (a configuração oferece baixar o Gemma 4), deixe o modo Auto usar modelos na nuvem depois do login, ou adicione sua própria chave de API em um plano pago."
          },
          {
            "title": "Decida sobre a sincronização",
            "whyItMatters": "A sincronização vem desativada; ative-a por espaço de trabalho se quiser as mesmas notas em cada aparelho."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do site do criador, da documentação, das notas de versão ou das páginas das lojas; nenhum foi testado de forma independente.**"
        ],
        "items": [
          "**Markdown no disco.** As notas são arquivos Markdown padrão em uma pasta que você escolhe, com links entre documentos, um registro de documentos e pré-visualizações lado a lado de páginas da web e PDFs.",
          "**IA local e na nuvem.** O motor Ollama embutido executa no computador modelos do Ollama e do Hugging Face; modelos premium da OpenAI, Anthropic, Google e xAI são opcionais, e o modo Auto combina os dois.",
          "**Chat com seus arquivos.** O chat embutido lê seus arquivos, edita-os e cria novos, segundo a descrição da App Store.",
          "**Conexão com outras ferramentas de IA.** Claude, ChatGPT, Codex, Cursor e outras se conectam por MCP local ou na nuvem.",
          "**Extras pagos.** Publicação de um espaço de trabalho (Plus: um, Pro: até seis, com domínio próprio no Pro), rotinas (Plus: até três, Pro: até cinco) e chaves de API próprias.",
          "**Novidades da 0.46.0.** Uma visão em quadro, fórmulas como em planilhas, formulários para espaços sincronizados, comandos de barra e chaves em Settings › Global switches que desligam toda a IA, só a IA na nuvem, o login e a nuvem, ou todo o acesso à internet, segundo as [notas de versão](https://github.com/Rajathbail/hillnote/releases/latest)."
        ],
        "note": "Segundo a [documentação](https://hillnote.com/docs/local-models), modelos locais e Apple Intelligence funcionam offline, e a IA local não está disponível no app web em app.hillnote.com."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Seus documentos ficam no seu disco com a sincronização desligada, mas os apps enviam análises de uso anônimas por padrão.** A [política de privacidade](https://hillnote.com/privacy) (atualizada em 16 de dezembro de 2026) diz que o app de computador e o web enviam eventos de uso ao Google Analytics e os apps de celular ao Google Analytics for Firebase; nos apps de celular, o Google deduz do IP uma localização aproximada no nível da cidade, e o app de computador envia o país definido no sistema; os apps de celular também enviam relatórios de falhas pelo Firebase Crashlytics. Segundo a política, notas, títulos, buscas, comandos para a IA e endereços de e-mail não são incluídos. Você pode desligar as análises em Settings › Advanced no computador e em Settings → Share anonymous usage analytics no celular; segundo a política, você pode se opor às análises e aos relatórios de falhas desligando as análises, mas ela não diz expressamente que a chave interrompe os relatórios de falhas.",
          "Com a sincronização ligada, a política lista seu e-mail para o login, um nome de exibição opcional, metadados de sincronização e atividade, papéis de colaboração, mensagens de canal, conteúdo publicado e status de cobrança. Os espaços sincronizados ficam na AWS. Notas sem senha podem ser lidas pelo serviço, o que torna possíveis a busca, a IA, as rotinas e a publicação; notas protegidas por senha são criptografadas no seu aparelho e, segundo a política, a chave nunca chega aos servidores do Hillnote. As mensagens de canal não têm criptografia de ponta a ponta.",
          "O uso de IA premium é opcional: consultas e conteúdo vão para os servidores do provedor do modelo e podem ser usados para treinar modelos conforme a política desse provedor. Segundo a [documentação](https://hillnote.com/docs/privacy-and-your-data), o ditado com o motor Auto envia para a nuvem gravações do Whisper com mais de dez minutos se você estiver conectado, e o assistente de voz roda na nuvem. Os cookies de análise do site ficam desligados até serem aceitos na UE, no EEE, no Reino Unido e na Suíça e ficam ativos em outros lugares; a política não cita SDKs de publicidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do criador, não resultados de auditoria, e a PromptQuorum não inspecionou o tráfego de rede. A [página de segurança](https://hillnote.com/security) diz que nada sai do aparelho até você ligar a sincronização, sem mencionar as análises descritas na política; guie-se pela política. Ela é regida pela lei indiana, com disputas levadas aos tribunais de Bangalore."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem escreve em Markdown** e quer arquivos que abram em qualquer editor e fiquem no próprio disco.",
          "**Usuários do Ollama** que querem um assistente que edite as notas com um modelo que já está no computador.",
          "**Quem trabalha com Claude, ChatGPT ou Cursor** e quer que essas ferramentas leiam e editem as mesmas notas."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Desempenho.** Velocidade, uso de memória, consumo de bateria e qualidade das respostas dos modelos locais não foram testados.",
          "**Licença.** O app principal é proprietário, então o código-fonte não pode ser inspecionado.",
          "**Celular versus computador.** Os apps de celular e o app de computador usam números de versão separados, e as fontes não trazem uma comparação completa de recursos.",
          "**Mac com Intel e Linux.** O criador cita em alguns pontos Macs com Intel e Linux, mas a versão mais recente não traz arquivo para nenhum dos dois.",
          "**Empresa.** A [página de privacidade da Colloqi](https://colloqi.com/privacy) aponta a Colloqi Consulting (OPC) Private Limited, de Bengaluru, como responsável pelo Hillnote; não consultamos registro de empresas."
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
            "App": "[Logseq](/pt/power-local-llm/logseq-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android, web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Outliner de código aberto; IA só por um servidor MCP opcional"
          },
          {
            "App": "[Tolaria](/pt/power-local-llm/tolaria-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0-or-later",
            "Diferença principal": "Arquivos Markdown em um cofre com Git"
          },
          {
            "App": "[SiYuan](/pt/power-local-llm/siyuan-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Grátis + sincronização paga / AGPL-3.0",
            "Diferença principal": "Auto-hospedado, referências por bloco, agente de IA embutido"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas de cada app na página dele antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Existe uma versão do Hillnote para Linux ou para Mac com Intel?",
            "a": "A página de computador do criador cita Macs com Intel e o título da página de download menciona Linux, mas a versão 0.46.0 traz só uma versão de Mac para Apple silicon e um instalador do Windows. Nenhum arquivo para Mac com Intel ou Linux foi encontrado."
          },
          {
            "q": "Quais modelos locais o Hillnote usa?",
            "a": "No computador, o motor Ollama embutido aceita modelos da biblioteca do Ollama e do Hugging Face, e a configuração oferece o Gemma 4. No iPhone, o histórico de versões da App Store cita um modelo embutido e modelos para baixar: Gemma 3, Qwen3 e Gemma 4 E2B."
          },
          {
            "q": "Como funcionam os créditos dos modelos premium?",
            "a": "Free e Plus incluem 10.000 créditos por mês e Pro 50.000 por semana; um pacote de 110.000 créditos extras custa $10 uma vez. A página de preços não diz quantos créditos uma solicitação consome."
          },
          {
            "q": "Que versão o README do GitHub descreve?",
            "a": "O README diz «Currently: v0.40.9», mas a versão mais recente é a 0.46.0, então o README está desatualizado; esta análise usa a versão publicada."
          },
          {
            "q": "Posso cancelar um plano pago do Hillnote?",
            "a": "A página de preços diz que você pode cancelar quando quiser, mantém o acesso até o fim do período de cobrança e depois volta ao Free; seus arquivos locais ficam no seu disco."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Hillnote oferece notas Markdown simples no seu próprio disco, IA local, modelos na nuvem e sincronização opcionais, e lançou seis versões entre 16 de novembro e 15 de dezembro de 2026. Em contrapartida, o app principal é proprietário, as análises de uso vêm ligadas por padrão, a versão mais recente não tem arquivo para Mac com Intel nem para Linux, e velocidade e qualidade das respostas não foram testadas. Serve a quem quer arquivos Markdown com IA opcional e pode começar pelo plano grátis; quem precisa de afirmações de privacidade auditadas deve ler a política como uma declaração, não como prova."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página de download do Hillnote](https://hillnote.com/download) — plataformas e links de download.",
          "[Página de computador do Hillnote](https://hillnote.com/desktop) — sistemas compatíveis.",
          "[Preços do Hillnote](https://hillnote.com/pricing) — planos, créditos e cancelamento.",
          "[Política de privacidade do Hillnote](https://hillnote.com/privacy) — análises, sincronização e fluxo de dados da IA.",
          "[Termos de serviço do Hillnote](https://hillnote.com/terms) — licença do app.",
          "[Documentação do Hillnote](https://hillnote.com/docs/privacy-and-your-data) — privacidade, ditado e IA local.",
          "[Página de segurança do Hillnote](https://hillnote.com/security) — declarações sobre criptografia e sincronização.",
          "[Sobre o Hillnote](https://hillnote.com/about) e [Colloqi](https://colloqi.com), [privacidade da Colloqi](https://colloqi.com/privacy) — criador e localização.",
          "[Hillnote no GitHub](https://github.com/Rajathbail/hillnote) — README, versões e arquivos.",
          "[Hillnote na App Store](https://apps.apple.com/app/hillnote/id6754959344) — descrição, histórico de versões e requisitos.",
          "[Hillnote no Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — página e data de atualização."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Logseq](/pt/power-local-llm/logseq-review) — um outliner de código aberto, com foco local e servidor MCP opcional.",
          "[Análise do Tolaria](/pt/power-local-llm/tolaria-review) — um app de notas gratuito para computador com arquivos Markdown em um cofre com Git.",
          "[Análise do SiYuan](/pt/power-local-llm/siyuan-review) — um espaço de conhecimento auto-hospedado com agente de IA embutido.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-ar.webp",
    "title": "مراجعة Hillnote: ملاحظات Markdown محلية أولًا مع ذكاء اصطناعي على الجهاز",
    "seoTitle": "مراجعة Hillnote: ملاحظات Markdown محلية وذكاء اصطناعي",
    "intro": "Hillnote مساحة عمل للملاحظات على أجهزة Mac وWindows وiPhone وiPad وAndroid، تحفظ عملك في ملفات Markdown بسيطة على جهازك وتضيف فوقها ذكاءً اصطناعيًا: نماذج محلية عبر محرك Ollama مدمج وApple Intelligence، ونماذج سحابية اختيارية، ومزامنة اختيارية. تذكر App Store أن البائع هو Rajath Bail. تستند هذه المراجعة إلى [صفحة التنزيل](https://hillnote.com/download) و[صفحة الأسعار](https://hillnote.com/pricing) وسياسة الخصوصية وشروط الخدمة والوثائق و[إصدارات GitHub](https://github.com/Rajathbail/hillnote/releases/latest) وصفحات المتاجر، وقد روجعت في 18 ديسمبر 2026؛ ولم تختبر PromptQuorum التطبيق عمليًا.",
    "metaDescription": "مراجعة Hillnote: ملاحظات Markdown محلية لأجهزة Mac وWindows وiPhone وAndroid مع ذكاء اصطناعي عبر Ollama ونماذج سحابية ومزامنة اختيارية. خطة مجانية.",
    "twitterDescription": "مراجعة Hillnote: ملاحظات Markdown على قرصك الخاص، مع ذكاء اصطناعي محلي عبر Ollama وApple Intelligence وإضافات سحابية مدفوعة. ما تؤكده المصادر وما لا تؤكده.",
    "audience": "من يدوّنون الملاحظات على Mac أو Windows أو الهاتف ويريدون معرفة أين يحفظ Hillnote ملاحظاتهم، وماذا يفعل ذكاؤه الاصطناعي محليًا، وكم تكلّف الخطط، وأي ادعاءات تتركها المصادر مفتوحة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Hillnote",
    "targetKeywords": [
      "مراجعة hillnote",
      "تطبيق hillnote",
      "تطبيق ملاحظات markdown محلي",
      "تطبيق ملاحظات بذكاء اصطناعي محلي",
      "تطبيق ملاحظات مع ollama",
      "تطبيق ملاحظات ذكاء اصطناعي دون اتصال",
      "أسعار hillnote"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote مساحة عمل لملاحظات Markdown على Mac وWindows وiPhone وiPad وAndroid، تحفظ الملفات على قرصك وتضيف ذكاءً اصطناعيًا محليًا ونماذج سحابية اختيارية.** ترسل التطبيقات تحليلات استخدام مجهولة افتراضيًا ويمكنك إيقافها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتاج Hillnote إلى حساب أو اتصال بالإنترنت؟",
        "answer": "بحسب المطوّر، لا: الملاحظات ملفات Markdown بسيطة في مجلد تختاره، ويعمل التحرير والذكاء الاصطناعي المحلي دون اتصال وبلا تسجيل، والمزامنة متوقفة إلى أن تفعّلها. أما النماذج السحابية والمزامنة والنشر والتحليلات المجهولة فتستخدم الإنترنت.",
        "bullets": [
          "تُضبط المزامنة لكل مساحة عمل، فيمكن أن تبقى إحداها على الجهاز بينما تُزامَن أخرى.",
          "تأتي نسختا Mac وWindows من GitHub Releases، وتطبيقات الهاتف من App Store وGoogle Play.",
          "يمكن لـ Claude وChatGPT وCodex وCursor الاتصال عبر MCP أو قراءة مجلد مساحة العمل مباشرة.",
          "يكتب Hillnote ملفي سياق AGENTS.md وCLAUDE.md لتتمكن أدوات الذكاء الاصطناعي الخارجية من التنقل في مساحة العمل."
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
        "label": "ما هو Hillnote؟",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "getting-started"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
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
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "Hillnote مساحة عمل لملاحظات Markdown محلية أولًا لأجهزة Mac وWindows وiPhone وiPad وAndroid، مع ذكاء اصطناعي على الجهاز ونماذج سحابية ومزامنة اختيارية."
          },
          {
            "type": "plain-terms",
            "text": "ملاحظاتك ملفات نصية عادية على قرصك؛ ويستطيع مساعد الذكاء الاصطناعي قراءتها وتعديلها، إما بنموذج على جهازك أو بنموذج سحابي تختاره."
          }
        ],
        "items": [
          "الصيانة: صدر إصدار سطح المكتب 0.46.0 في 15 ديسمبر 2026، وحُدّث تطبيق Android في 12 ديسمبر وتطبيق iPhone في 13 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "التكلفة: خطة مجانية وخطط Plus وPro وTeam المدفوعة؛ والمبالغ في جدول «كيف تحصل عليه».",
          "الذكاء الاصطناعي: محرك Ollama مدمج على سطح المكتب، وApple Intelligence أو ذكاء اصطناعي آخر على الجهاز في الهواتف، ونموذج مدمج ونماذج قابلة للتنزيل على iPhone، ونماذج سحابية اختيارية.",
          "الترخيص: تصف الشروط التطبيق الأساسي بأنه مملوك؛ ولا يحتوي مستودع GitHub إلا على ملف README وملفات تنزيل الإصدارات.",
          "المطوّر: يقول Hillnote إن Colloqi، وهي شركة برمجيات صغيرة في بنغالورو بالهند، هي التي تطوّره؛ والبائع المذكور في App Store هو Rajath Bail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى hillnote.com وسياسة الخصوصية والشروط والوثائق وإصدارات GitHub وصفحات المتاجر، وقد روجعت في 18 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقِس أداءه، لذلك لا تُقيَّم السرعة ولا جودة الملاحظات ولا جودة الإجابات."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "ما هو Hillnote؟",
        "content": [
          "**Hillnote تطبيق مساحة عمل للكتابة والتخطيط وجمع الأفكار، مبني على ملفات Markdown بسيطة تبقى على جهازك.** تدرجه App Store باسم «HillNote» في فئة الإنتاجية من البائع Rajath Bail، وكان أول إصدار له على iPhone في 16 يونيو 2026؛ ويكتب الموقع والتطبيقات الاسم «Hillnote». وتقول [صفحة «من نحن»](https://hillnote.com/about) إن [Colloqi](https://colloqi.com) هي التي تطوّره.",
          "يصفه المطوّر بأنه مصنوع لصنّاع المنتجات والكتّاب والفرق الصغيرة: محرر Markdown، وملاحظات سريعة، ودردشة مدمجة تقرأ ملفاتك وتعدّلها، وأدوات HTML صغيرة يمكن تثبيتها كأدوات مصغّرة، ومستوى مزامنة مجاني بين الهاتف وسطح المكتب."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يمكن تنزيل Hillnote مجانًا على Mac وWindows وiPhone وiPad وAndroid؛ ومثبّتات سطح المكتب مستضافة على GitHub لا على خادم المطوّر نفسه.**"
        ],
        "columns": [
          "الخيار",
          "مصدر الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac",
            "مصدر الحصول عليه": "[Hillnote على GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest)، ملف .dmg أو .zip لـ Apple silicon"
          },
          {
            "الخيار": "Windows",
            "مصدر الحصول عليه": "[Hillnote على GitHub Releases](https://github.com/Rajathbail/hillnote/releases/latest)، مثبّت .exe"
          },
          {
            "الخيار": "iPhone وiPad",
            "مصدر الحصول عليه": "[Hillnote على App Store](https://apps.apple.com/app/hillnote/id6754959344)، تنزيل مجاني"
          },
          {
            "الخيار": "Android",
            "مصدر الحصول عليه": "[Hillnote على Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "الخيار": "الخطط",
            "مصدر الحصول عليه": "Free بسعر $0؛ Plus $20 سنويًا؛ Pro $200 سنويًا أو $20 شهريًا؛ Team $100 شهريًا أو $1,000 سنويًا (20 عضوًا، ثم $5 لكل عضو شهريًا)"
          },
          {
            "الخيار": "الإضافات",
            "مصدر الحصول عليه": "110,000 رصيد إضافي بسعر $10 مرة واحدة؛ 1 GB مزامنة إضافية بسعر $10 سنويًا"
          },
          {
            "الخيار": "الموقع",
            "مصدر الحصول عليه": "[hillnote.com](https://hillnote.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "مصدر الحصول عليه": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "مصدر الحصول عليه": "غير منشورة؛ [مستودع GitHub](https://github.com/Rajathbail/hillnote) فيه ملف README فقط"
          }
        ],
        "note": "الإصدار الذي روجع: سطح المكتب 0.46.0 (15 ديسمبر 2026، GitHub). تذكر App Store الإصدار 0.33.86 (13 ديسمبر 2026) وGoogle Play الإصدار 0.33.86 (12 ديسمبر 2026)؛ فالهاتف وسطح المكتب يستخدمان أرقام إصدارات منفصلة، وأحدث تنزيل لـ Mac مخصص لـ Apple silicon. يذكر الموقع الأسعار بالدولار الأمريكي فقط، ولم تُفحص أسعار المشتريات داخل التطبيق في متاجر الدول."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تذكر [صفحة سطح المكتب](https://hillnote.com/desktop) للمطوّر أجهزة Mac بمعالجات Apple silicon وIntel ونظام Windows 10/11؛ وتشترط App Store نظام iOS أو iPadOS 16.0 أو أحدث.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "سطح المكتب",
            "ما تقوله المصادر": "macOS (Apple silicon وIntel بحسب المطوّر) أو Windows 10/11"
          },
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iOS أو iPadOS 16.0 أو أحدث، بحسب App Store"
          },
          {
            "البند": "النماذج دون اتصال على iPhone",
            "ما تقوله المصادر": "التنزيل يتطلب iOS 26؛ وGemma 4 E2B لهواتف iPhone بذاكرة 8 GB؛ ويفحص التطبيق الجهاز"
          },
          {
            "البند": "الذكاء الاصطناعي المحلي على سطح المكتب",
            "ما تقوله المصادر": "Ollama مدمج (ويُستخدم Ollama النظام إن كان يعمل)؛ وApple Intelligence حيث يتوفر"
          },
          {
            "البند": "الحساب",
            "ما تقوله المصادر": "غير لازم للاستخدام المحلي بحسب المطوّر؛ والنماذج المتقدمة والمزامنة تتطلب تسجيل الدخول"
          }
        ],
        "note": "لا تُذكر أرقام للذاكرة أو VRAM أو مساحة القرص للنماذج المحلية على سطح المكتب؛ وتعرض بطاقة كل نموذج حجمه على القرص."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات وصف المطوّر نفسه؛ ولم تنفّذها PromptQuorum.**"
        ],
        "numberedItems": [
          {
            "title": "ثبّت التطبيق",
            "whyItMatters": "نزّل مثبّت Mac أو Windows من GitHub Releases، أو تطبيق الهاتف من App Store أو Google Play."
          },
          {
            "title": "أكمل الإعداد الأول",
            "whyItMatters": "بحسب وثائق المطوّر، يستغرق الإعداد الأول القصير نحو دقيقتين: تختار اللغة والإعداد المناسب لعملك والمظهر وما إذا كنت ستستخدم ذكاءً اصطناعيًا محليًا، ثم ينشئ التطبيق مساحة عملك الأولى."
          },
          {
            "title": "اختر أين يعمل الذكاء الاصطناعي",
            "whyItMatters": "استخدم نموذجًا محليًا عبر محرك Ollama المدمج أو Apple Intelligence (يعرض الإعداد تنزيل Gemma 4)، أو دع وضع Auto يستخدم النماذج السحابية بعد تسجيل الدخول، أو أضف مفتاح API الخاص بك في خطة مدفوعة."
          },
          {
            "title": "قرّر بشأن المزامنة",
            "whyItMatters": "المزامنة متوقفة افتراضيًا؛ فعّلها لكل مساحة عمل إذا أردت الملاحظات نفسها على كل جهاز."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مأخوذ من موقع المطوّر أو وثائقه أو ملاحظات الإصدار أو صفحات المتاجر؛ ولم يُختبر أي منها بشكل مستقل.**"
        ],
        "items": [
          "**Markdown على القرص.** الملاحظات ملفات Markdown قياسية في مجلد تختاره، مع روابط بين المستندات وسجل للمستندات ومعاينة جنبًا إلى جنب لصفحات الويب وملفات PDF.",
          "**ذكاء اصطناعي محلي وسحابي.** يشغّل محرك Ollama المدمج على سطح المكتب نماذج من Ollama وHugging Face؛ أما النماذج المتقدمة من OpenAI وAnthropic وGoogle وxAI فاختيارية، ويجمع وضع Auto بين النوعين.",
          "**الدردشة مع ملفاتك.** تقرأ الدردشة المدمجة ملفاتك وتعدّلها وتنشئ ملفات جديدة، بحسب وصف App Store.",
          "**الاتصال بأدوات ذكاء اصطناعي أخرى.** يتصل Claude وChatGPT وCodex وCursor وغيرها عبر MCP محلي أو سحابي.",
          "**إضافات مدفوعة.** نشر مساحة عمل (Plus: واحدة، Pro: حتى ست مع نطاق مخصص)، ومهام دورية (Plus: حتى ثلاث، Pro: حتى خمس)، ومفاتيح API الخاصة بك.",
          "**الجديد في 0.46.0.** عرض لوحة، ومعادلات على غرار جداول البيانات، ونماذج إدخال لمساحات العمل المتزامنة، وأوامر بالشرطة المائلة، ومفاتيح في Settings › Global switches توقف كل الذكاء الاصطناعي، أو السحابي فقط، أو تسجيل الدخول والسحابة، أو كل الوصول إلى الإنترنت، بحسب [ملاحظات الإصدار](https://github.com/Rajathbail/hillnote/releases/latest)."
        ],
        "note": "بحسب [الوثائق](https://hillnote.com/docs/local-models)، تعمل النماذج المحلية وApple Intelligence دون اتصال، ولا يتوفر الذكاء الاصطناعي المحلي في تطبيق الويب app.hillnote.com."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى مستنداتك على قرصك ما دامت المزامنة متوقفة، لكن التطبيقات ترسل تحليلات استخدام مجهولة افتراضيًا.** تقول [سياسة الخصوصية](https://hillnote.com/privacy) (المحدّثة في 16 ديسمبر 2026) إن تطبيق سطح المكتب وتطبيق الويب يرسلان أحداث الاستخدام إلى Google Analytics وتطبيقي الهاتف إلى Google Analytics for Firebase؛ وفي تطبيقي الهاتف تستنتج Google من عنوان IP موقعًا تقريبيًا على مستوى المدينة، بينما يرسل تطبيق سطح المكتب البلد المحدد في إعدادات النظام؛ كما يرسل تطبيقا الهاتف تقارير الأعطال عبر Firebase Crashlytics. وتقول السياسة إن الملاحظات والعناوين وعبارات البحث وأوامر الذكاء الاصطناعي وعناوين البريد الإلكتروني غير مشمولة. يمكنك إيقاف التحليلات من Settings › Advanced على سطح المكتب ومن Settings → Share anonymous usage analytics على الهاتف؛ وتقول السياسة إنه يمكنك الاعتراض على التحليلات وتقارير الأعطال بإيقاف التحليلات، لكنها لا تنص صراحةً على أن المفتاح يوقف تقارير الأعطال.",
          "عند تفعيل المزامنة تذكر السياسة بريدك الإلكتروني لتسجيل الدخول، واسم عرض اختياريًا، وبيانات وصفية للمزامنة والنشاط، وأدوار التعاون، ورسائل القنوات، والمحتوى المنشور، وحالة الفوترة. تُخزَّن مساحات العمل المتزامنة على AWS. يمكن للخدمة قراءة الملاحظات غير المحمية بكلمة مرور، وهذا ما يتيح البحث والذكاء الاصطناعي والمهام الدورية والنشر؛ أما الملاحظات المحمية بكلمة مرور فتُشفَّر على جهازك وتقول السياسة إن المفتاح لا يصل إلى خوادم Hillnote. ورسائل القنوات غير مشفّرة من طرف إلى طرف.",
          "استخدام الذكاء الاصطناعي المتقدم اختياري: تذهب الاستعلامات والمحتوى إلى خوادم مزوّد النموذج، وقد تُستخدم في تدريب النماذج وفق سياسة ذلك المزوّد. وبحسب [الوثائق](https://hillnote.com/docs/privacy-and-your-data)، يرسل الإملاء بمحرك Auto تسجيلات Whisper التي تتجاوز عشر دقائق إلى السحابة إذا كنت مسجّل الدخول، ويعمل المساعد الصوتي في السحابة. تبقى ملفات تعريف الارتباط التحليلية للموقع متوقفة حتى الموافقة عليها في الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، وتكون مفعّلة في غيرها؛ ولا تذكر السياسة حزم SDK إعلانية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إقرارات من المطوّر وليست نتائج تدقيق، ولم تفحص PromptQuorum حركة الشبكة. تقول [صفحة الأمان](https://hillnote.com/security) إن لا شيء يغادر الجهاز قبل تفعيل المزامنة، ولا تذكر تحليلات الاستخدام الواردة في السياسة، لذا اعتمد على السياسة. وتخضع السياسة للقانون الهندي، وتُنظر النزاعات أمام محاكم بنغالور."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يدوّنون بصيغة Markdown** ويريدون ملفات تُفتح في أي محرر وتبقى على قرصهم الخاص.",
          "**مستخدمو Ollama** الذين يريدون مساعدًا يعدّل ملاحظاتهم بنموذج موجود أصلًا على حاسوبهم.",
          "**من يعملون مع Claude أو ChatGPT أو Cursor** ويريدون أن تقرأ هذه الأدوات الملاحظات نفسها وتعدّلها."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الأداء.** السرعة واستهلاك الذاكرة واستنزاف البطارية وجودة إجابات النماذج المحلية لم تُختبر.",
          "**الترخيص.** التطبيق الأساسي مملوك، فلا يمكن فحص شيفرته المصدرية.",
          "**الهاتف مقابل سطح المكتب.** يستخدم تطبيقا الهاتف وسطح المكتب أرقام إصدارات منفصلة، ولا تقدّم المصادر مقارنة كاملة بين الميزات.",
          "**أجهزة Mac بمعالج Intel وLinux.** يذكر المطوّر في بعض المواضع Mac بمعالج Intel وLinux، لكن أحدث إصدار لا يتضمن ملفًا لأي منهما.",
          "**الشركة.** تذكر [صفحة الخصوصية لدى Colloqi](https://colloqi.com/privacy) أن Colloqi Consulting (OPC) Private Limited في بنغالورو هي المسؤولة عن Hillnote؛ ولم نراجع سجل الشركات."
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
            "التطبيق": "[Logseq](/ar/power-local-llm/logseq-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid وويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "أداة مخطط هرمي مفتوحة المصدر؛ الذكاء الاصطناعي عبر خادم MCP اختياري فقط"
          },
          {
            "التطبيق": "[Tolaria](/ar/power-local-llm/tolaria-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0-or-later",
            "الفرق الرئيسي": "ملفات Markdown في خزنة مدعومة بـ Git"
          },
          {
            "التطبيق": "[SiYuan](/ar/power-local-llm/siyuan-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "مجاني + مزامنة مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "مستضاف ذاتيًا، مراجع على مستوى الكتل، وكيل ذكاء اصطناعي مدمج"
          }
        ],
        "note": "تحقق من السعر الحالي والترخيص والمنصات لكل تطبيق في صفحته الخاصة قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل توجد نسخة من Hillnote لـ Linux أو لأجهزة Mac بمعالج Intel؟",
            "a": "تذكر صفحة سطح المكتب للمطوّر أجهزة Mac بمعالج Intel، ويذكر عنوان صفحة التنزيل Linux، لكن الإصدار 0.46.0 لا يتضمن إلا نسخة Mac لـ Apple silicon ومثبّت Windows. لم يُعثر على ملف لـ Mac بمعالج Intel أو لـ Linux."
          },
          {
            "q": "ما النماذج المحلية التي يستخدمها Hillnote؟",
            "a": "على سطح المكتب يقبل محرك Ollama المدمج نماذج من مكتبة Ollama ومن Hugging Face، ويعرض الإعداد Gemma 4. وعلى iPhone يذكر سجل الإصدارات في App Store نموذجًا مدمجًا ونماذج قابلة للتنزيل هي Gemma 3 وQwen3 وGemma 4 E2B."
          },
          {
            "q": "كيف تعمل أرصدة النماذج المتقدمة؟",
            "a": "تتضمن Free وPlus رصيد 10,000 شهريًا وPro رصيد 50,000 أسبوعيًا؛ وتكلّف حزمة 110,000 رصيد إضافي $10 مرة واحدة. ولا تذكر صفحة الأسعار كم رصيدًا يستهلكه الطلب الواحد."
          },
          {
            "q": "أي إصدار يصفه README على GitHub؟",
            "a": "يقول README «Currently: v0.40.9» بينما أحدث إصدار هو 0.46.0، فملف README قديم؛ وتعتمد هذه المراجعة على الإصدار المنشور."
          },
          {
            "q": "هل يمكنني إلغاء خطة Hillnote المدفوعة؟",
            "a": "تقول صفحة الأسعار إنه يمكنك الإلغاء في أي وقت، مع بقاء الوصول حتى نهاية فترة الفوترة ثم العودة إلى Free؛ وتبقى ملفاتك المحلية على قرصك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم Hillnote ملاحظات Markdown بسيطة على قرصك الخاص، وذكاءً اصطناعيًا محليًا، ونماذج سحابية ومزامنة اختيارية، وقد أصدر ستة إصدارات بين 16 نوفمبر و15 ديسمبر 2026. في المقابل، التطبيق الأساسي مملوك، وتحليلات الاستخدام مفعّلة افتراضيًا، ولا يتضمن أحدث إصدار ملفًا لـ Mac بمعالج Intel أو لـ Linux، والسرعة وجودة الإجابات لم تُختبرا. يناسب من يريد ملفات Markdown مع ذكاء اصطناعي اختياري ويمكنه البدء بالخطة المجانية؛ ومن يحتاج إلى ادعاءات خصوصية مدقَّقة فعليه أن يقرأ السياسة بوصفها إقرارًا لا دليلًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة تنزيل Hillnote](https://hillnote.com/download) — المنصات وروابط التنزيل.",
          "[صفحة سطح المكتب لـ Hillnote](https://hillnote.com/desktop) — أنظمة سطح المكتب المدعومة.",
          "[أسعار Hillnote](https://hillnote.com/pricing) — الخطط والأرصدة والإلغاء.",
          "[سياسة خصوصية Hillnote](https://hillnote.com/privacy) — التحليلات والمزامنة وتدفق بيانات الذكاء الاصطناعي.",
          "[شروط خدمة Hillnote](https://hillnote.com/terms) — ترخيص التطبيق.",
          "[وثائق Hillnote](https://hillnote.com/docs/privacy-and-your-data) — الخصوصية والإملاء والذكاء الاصطناعي المحلي.",
          "[صفحة أمان Hillnote](https://hillnote.com/security) — ما تقوله عن التشفير والمزامنة.",
          "[من نحن في Hillnote](https://hillnote.com/about) و[Colloqi](https://colloqi.com)، [صفحة الخصوصية لدى Colloqi](https://colloqi.com/privacy) — المطوّر والموقع الجغرافي.",
          "[Hillnote على GitHub](https://github.com/Rajathbail/hillnote) — README والإصدارات والملفات.",
          "[Hillnote على App Store](https://apps.apple.com/app/hillnote/id6754959344) — الوصف وسجل الإصدارات والمتطلبات.",
          "[Hillnote على Google Play](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — الصفحة وتاريخ التحديث."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Logseq](/ar/power-local-llm/logseq-review) — أداة مخطط هرمي مفتوحة المصدر ومحلية أولًا مع خادم MCP اختياري.",
          "[مراجعة Tolaria](/ar/power-local-llm/tolaria-review) — تطبيق ملاحظات مجاني لسطح المكتب بملفات Markdown في خزنة مدعومة بـ Git.",
          "[مراجعة SiYuan](/ar/power-local-llm/siyuan-review) — مساحة معرفة مستضافة ذاتيًا مع وكيل ذكاء اصطناعي مدمج.",
          "[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-zh.webp",
    "title": "Hillnote 点评：带设备端 AI 的本地优先 Markdown 笔记",
    "seoTitle": "Hillnote 点评：本地 Markdown 笔记与 AI",
    "intro": "Hillnote 是面向 Mac、Windows、iPhone、iPad 和 Android 的笔记工作区，把你的内容保存为自己设备上的普通 Markdown 文件，并在其上叠加 AI：通过内置的 Ollama 引擎和 Apple Intelligence 运行本地模型，云端模型和同步均为可选。App Store 列出的卖家是 Rajath Bail。本评测基于[下载页面](https://hillnote.com/download)、[定价页面](https://hillnote.com/pricing)、隐私政策、服务条款、官方文档、[GitHub 发布版本](https://github.com/Rajathbail/hillnote/releases/latest)和各应用商店页面；PromptQuorum 没有实际试用过该应用。",
    "metaDescription": "Hillnote 点评：适用于 Mac、Windows、iPhone 和 Android 的本地优先 Markdown 笔记，可通过 Ollama 使用本地 AI，云端模型与同步可选。有免费版，未实测。",
    "twitterDescription": "Hillnote 点评：Markdown 笔记保存在你自己的磁盘上，通过 Ollama 和 Apple Intelligence 使用本地 AI，另有付费云端功能。资料证实了什么，没有证实什么。",
    "audience": "在 Mac、Windows 或手机上记笔记，想了解 Hillnote 把笔记存在哪里、AI 在本地能做什么、套餐多少钱，以及哪些说法资料没有证实的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hillnote 点评",
    "targetKeywords": [
      "hillnote 评测",
      "hillnote 应用",
      "本地优先 markdown 笔记应用",
      "本地 ai 笔记应用",
      "ollama 笔记应用",
      "离线 ai 笔记应用",
      "hillnote 价格"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote 是面向 Mac、Windows、iPhone、iPad 和 Android 的 Markdown 笔记工作区，把文件保存在你自己的磁盘上，并提供本地 AI 与可选的云端模型。**应用默认发送匿名使用数据，可以关闭。",
    "quickAnswerTop": {
      "zh": {
        "question": "Hillnote 需要账号或网络连接吗？",
        "answer": "据开发者所述不需要：笔记是你所选文件夹里的普通 Markdown 文件，编辑和本地 AI 无需注册即可离线使用，同步在你开启之前保持关闭。云端模型、同步、发布和匿名数据统计需要联网。",
        "bullets": [
          "同步按工作区设置，因此一个工作区可以只留在设备上，另一个则同步。",
          "Mac 和 Windows 版从 GitHub Releases 获取；手机应用来自 App Store 和 Google Play。",
          "Claude、ChatGPT、Codex 和 Cursor 可以通过 MCP 连接，也可以直接读取工作区文件夹。",
          "Hillnote 会写入 AGENTS.md 和 CLAUDE.md 上下文文件，方便外部 AI 工具了解工作区。"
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
        "label": "Hillnote 是什么？",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "如何上手",
        "anchor": "getting-started"
      },
      {
        "label": "资料证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "label": "资料来源",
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
            "text": "Hillnote 是面向 Mac、Windows、iPhone、iPad 和 Android 的本地优先 Markdown 笔记工作区，提供设备端 AI，云端模型与同步均为可选。"
          },
          {
            "type": "plain-terms",
            "text": "你的笔记是自己磁盘上的普通文本文件；AI 助手可以读取和编辑它们，用的可以是你电脑上的模型，也可以是你选择的云端模型。"
          }
        ],
        "items": [
          "维护情况：桌面版 0.46.0 于 2026 年 12 月 15 日发布，Android 应用于 2026 年 12 月 12 日、iPhone 应用于 12 月 13 日更新，因此不适用停更警告。",
          "费用：一个免费版，以及付费的 Plus、Pro 和 Team 套餐；具体金额见“获取方式”表。",
          "AI：桌面端内置 Ollama 引擎，手机端使用 Apple Intelligence 或其他端侧 AI，iPhone 上有内置模型和可下载模型，云端模型可选。",
          "许可证：服务条款称核心应用为专有软件；GitHub 仓库只有 README 和发布下载文件。",
          "开发者：Hillnote 称由印度班加罗尔的小型软件公司 Colloqi 开发；App Store 列出的卖家是 Rajath Bail。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 hillnote.com 及其隐私政策、服务条款和文档、GitHub 发布版本和各应用商店页面。PromptQuorum 没有安装、运行或测试该应用，因此不评估速度、笔记质量和回答质量。"
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "Hillnote 是什么？",
        "content": [
          "**Hillnote 是一款用于写作、规划和收集想法的工作区应用，基于保存在你设备上的普通 Markdown 文件。**App Store 以“HillNote”之名将其列在效率类别，卖家为 Rajath Bail，iPhone 版首次发布于 2026 年 6 月 16 日；网站和应用中的写法是“Hillnote”。[关于页面](https://hillnote.com/about)称它由 [Colloqi](https://colloqi.com) 开发。",
          "开发者称它面向创作者、写作者和小团队：包含 Markdown 编辑器、快速笔记、能读取并编辑你文件的内置聊天、可固定为小组件的小型 HTML 工具，以及手机与桌面之间的免费同步额度。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Hillnote 可在 Mac、Windows、iPhone、iPad 和 Android 上免费下载；桌面安装包托管在 GitHub，而不是开发者自己的服务器。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac",
            "获取方式": "[GitHub Releases 上的 Hillnote](https://github.com/Rajathbail/hillnote/releases/latest)，Apple silicon 版 .dmg 或 .zip"
          },
          {
            "选项": "Windows",
            "获取方式": "[GitHub Releases 上的 Hillnote](https://github.com/Rajathbail/hillnote/releases/latest)，安装程序 .exe"
          },
          {
            "选项": "iPhone 和 iPad",
            "获取方式": "[App Store 上的 Hillnote](https://apps.apple.com/app/hillnote/id6754959344)，免费下载"
          },
          {
            "选项": "Android",
            "获取方式": "[Google Play 上的 Hillnote](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "选项": "套餐",
            "获取方式": "Free $0；Plus $20/年；Pro $200/年或 $20/月；Team $100/月或 $1,000/年（含 20 人，超出部分每人每月 $5）"
          },
          {
            "选项": "附加项",
            "获取方式": "额外 110,000 点数 $10（一次性）；额外 1 GB 同步存储 $10/年"
          },
          {
            "选项": "官方网站",
            "获取方式": "[hillnote.com](https://hillnote.com)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "选项": "源代码",
            "获取方式": "未公开；[GitHub 仓库](https://github.com/Rajathbail/hillnote)只有 README"
          }
        ],
        "note": "核查的版本：桌面版 0.46.0（2026 年 12 月 15 日，GitHub）。App Store 显示 0.33.86（2026 年 12 月 13 日），Google Play 显示 0.33.86（2026 年 12 月 12 日）；手机版与桌面版使用各自的版本号，最新的 Mac 下载文件是 Apple silicon 版本。网站只以美元标价，各地区商店的应用内购买价格未核查。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**开发者的[桌面版页面](https://hillnote.com/desktop)列出了搭载 Apple silicon 和 Intel 的 Mac 以及 Windows 10/11；App Store 要求 iOS 或 iPadOS 16.0 或更高版本。**"
        ],
        "columns": [
          "项目",
          "资料中的说法"
        ],
        "rows": [
          {
            "项目": "桌面端",
            "资料中的说法": "macOS（据开发者所述支持 Apple silicon 和 Intel）或 Windows 10/11"
          },
          {
            "项目": "iPhone 和 iPad",
            "资料中的说法": "据 App Store，需 iOS 或 iPadOS 16.0 或更高版本"
          },
          {
            "项目": "iPhone 离线模型",
            "资料中的说法": "下载需要 iOS 26；Gemma 4 E2B 面向 8 GB 内存的 iPhone；应用内可检测手机"
          },
          {
            "项目": "桌面端本地 AI",
            "资料中的说法": "内置 Ollama（若系统中的 Ollama 正在运行则改用它）；可用时支持 Apple Intelligence"
          },
          {
            "项目": "账号",
            "资料中的说法": "据开发者所述本地使用无需账号；高级模型和同步需要登录"
          }
        ],
        "note": "资料没有给出桌面端本地模型所需的内存、显存或磁盘空间数字；每个模型卡片会显示其占用空间。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "如何上手",
        "content": [
          "**以下步骤依据开发者自己的说明；PromptQuorum 没有实际执行过。**"
        ],
        "numberedItems": [
          {
            "title": "安装应用",
            "whyItMatters": "从 GitHub Releases 下载 Mac 或 Windows 安装包，或从 App Store、Google Play 获取手机应用。"
          },
          {
            "title": "完成首次设置",
            "whyItMatters": "据开发者文档，首次启动的简短设置约需两分钟：选择语言、适合你工作的配置、主题，以及是否使用本地 AI，然后应用会创建你的第一个工作区。"
          },
          {
            "title": "选择 AI 运行的位置",
            "whyItMatters": "使用内置 Ollama 引擎或 Apple Intelligence 的本地模型（首次设置会提供下载 Gemma 4），登录后让 Auto 模式使用云端模型，或在付费套餐中添加自己的 API 密钥。"
          },
          {
            "title": "决定是否同步",
            "whyItMatters": "同步默认关闭；如果想在每台设备上看到同样的笔记，请按工作区单独开启。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料证实的功能",
        "content": [
          "**以下每一项都来自开发者网站、文档、发布说明或应用商店页面；均未经过独立测试。**"
        ],
        "items": [
          "**磁盘上的 Markdown。**笔记是你所选文件夹中的标准 Markdown 文件，支持文档间链接、文档注册表，以及网页和 PDF 的并排预览。",
          "**本地与云端 AI。**内置 Ollama 引擎在桌面端运行来自 Ollama 和 Hugging Face 的模型；OpenAI、Anthropic、Google 和 xAI 的高级模型为可选项，Auto 模式会混合使用两者。",
          "**与文件对话。**据 App Store 描述，内置聊天会读取你的文件、编辑它们并创建新文件。",
          "**与其他 AI 工具连接。**Claude、ChatGPT、Codex、Cursor 等可通过本地或云端 MCP 连接。",
          "**付费附加功能。**发布工作区（Plus 一个，Pro 最多六个，Pro 支持自定义域名）、例行任务（Plus 最多三个，Pro 最多五个）以及自带 API 密钥。",
          "**0.46.0 新增内容。**看板视图、类似电子表格的公式、用于同步工作区的表单、斜杠命令，以及 Settings › Global switches 中的开关，可关闭全部 AI、仅云端 AI、登录与云服务，或全部网络访问，依据[发布说明](https://github.com/Rajathbail/hillnote/releases/latest)。"
        ],
        "note": "据[文档](https://hillnote.com/docs/local-models)，本地模型和 Apple Intelligence 可离线运行，网页版 app.hillnote.com 不提供本地 AI。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**同步关闭时，文档保留在你的磁盘上，但应用默认发送匿名使用数据。**[隐私政策](https://hillnote.com/privacy)（2026 年 12 月 16 日更新）称，桌面应用和网页应用向 Google Analytics 发送使用事件，手机应用发送到 Google Analytics for Firebase；Google 根据 IP 地址推算城市级位置仅针对手机应用，桌面应用发送的是系统区域设置中的国家；手机应用还通过 Firebase Crashlytics 发送崩溃报告。政策称其中不包含笔记、标题、搜索词、给 AI 的提示词和电子邮件地址。桌面端可在 Settings › Advanced 中、手机端可在 Settings → Share anonymous usage analytics 中关闭统计；政策称你可以通过关闭统计来反对使用数据和崩溃报告的处理，但没有明确写明该开关会停止崩溃报告。",
          "开启同步后，政策列出的数据包括用于登录的邮箱、可选的显示名称、同步和活动元数据、协作角色、频道消息、已发布内容和计费状态。同步的工作区存储在 AWS。没有设密码的笔记可被服务读取，搜索、AI、例行任务和发布因此得以实现；设了密码的笔记在你的设备上加密，政策称密钥不会到达 Hillnote 的服务器。频道消息没有端到端加密。",
          "使用高级 AI 是可选的：查询和内容会发送到模型提供方的服务器，并可能按该提供方的政策用于模型训练。据[文档](https://hillnote.com/docs/privacy-and-your-data)，使用 Auto 引擎听写时，若已登录，超过十分钟的 Whisper 录音会发送到云端，语音助手在云端运行。网站的分析 Cookie 在欧盟、欧洲经济区、英国和瑞士须经同意才会启用，其他地区默认开启；政策未提及广告 SDK。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发者的声明，不是审计结果，PromptQuorum 没有检查网络流量。[安全页面](https://hillnote.com/security)称在开启同步之前没有任何内容离开设备，但未提及政策所述的使用数据统计，应以政策为准。政策适用印度法律，争议由班加罗尔的法院处理。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**用 Markdown 记笔记的人**：想要能用任何编辑器打开、并留在自己磁盘上的文件。",
          "**Ollama 用户**：想要一个用电脑上现有模型来编辑笔记的助手。",
          "**使用 Claude、ChatGPT 或 Cursor 的人**：希望这些工具读取和编辑同一份笔记。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**性能。**速度、内存占用、电池消耗和本地模型的回答质量均未测试。",
          "**许可证。**核心应用是专有软件，无法查看源代码。",
          "**手机版与桌面版。**两者使用各自的版本号，资料没有提供完整的逐项功能对比。",
          "**Intel Mac 与 Linux。**开发者在个别页面提到 Intel Mac 和 Linux，但最新发布版本中两者都没有对应文件。",
          "**公司主体。**[Colloqi 的隐私页面](https://colloqi.com/privacy)载明，班加罗尔的 Colloqi Consulting (OPC) Private Limited 对 Hillnote 负责；我们没有查询公司登记信息。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Logseq](/zh/power-local-llm/logseq-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android、网页",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "开源大纲笔记；AI 仅通过可选 MCP 服务器"
          },
          {
            "应用": "[Tolaria](/zh/power-local-llm/tolaria-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / AGPL-3.0-or-later",
            "主要区别": "Markdown 文件保存在 Git 管理的库中"
          },
          {
            "应用": "[SiYuan](/zh/power-local-llm/siyuan-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "免费 + 付费同步 / AGPL-3.0",
            "主要区别": "自托管，块级引用，内置 AI 智能体"
          }
        ],
        "note": "选择之前，请在各应用自己的页面确认其当前价格、许可证和支持平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Hillnote 有 Linux 版或 Intel Mac 版吗？",
            "a": "开发者的桌面版页面列出了 Intel Mac，下载页面的标题提到 Linux，但 0.46.0 版本只包含 Apple silicon 版 Mac 和 Windows 安装程序。没有找到 Intel Mac 或 Linux 的文件。"
          },
          {
            "q": "Hillnote 使用哪些本地模型？",
            "a": "桌面端内置的 Ollama 引擎可使用 Ollama 模型库和 Hugging Face 的模型，首次设置会提供 Gemma 4。iPhone 端，App Store 的版本历史列出一个内置模型以及可下载的 Gemma 3、Qwen3 和 Gemma 4 E2B。"
          },
          {
            "q": "高级模型点数如何计算？",
            "a": "Free 和 Plus 每月含 10,000 点数，Pro 每周 50,000 点数；一个 110,000 点数的加量包一次性收费 $10。定价页面没有说明一次请求消耗多少点数。"
          },
          {
            "q": "GitHub 的 README 描述的是哪个版本？",
            "a": "README 写着“Currently: v0.40.9”，但最新发布版本是 0.46.0，所以 README 已过时；本评测以发布版本为准。"
          },
          {
            "q": "可以取消 Hillnote 的付费套餐吗？",
            "a": "定价页面称可以随时取消，在当前计费周期结束前仍可使用，之后恢复为 Free；本地文件仍保留在你的磁盘上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Hillnote 提供保存在你自己磁盘上的普通 Markdown 笔记、本地 AI，以及可选的云端模型和同步，并在 2026 年 11 月 16 日至 12 月 15 日之间发布了六个版本。另一方面，核心应用是专有软件，使用数据统计默认开启，最新版本没有 Intel Mac 或 Linux 文件，速度和回答质量未经测试。适合想要带可选 AI 的 Markdown 文件、并愿意从免费版开始的人；需要经过审计的隐私保证的人，应把政策当作声明而不是证明。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Hillnote 下载页面](https://hillnote.com/download) — 支持的平台和下载链接。",
          "[Hillnote 桌面版页面](https://hillnote.com/desktop) — 支持的桌面系统。",
          "[Hillnote 定价页面](https://hillnote.com/pricing) — 套餐、点数和取消方式。",
          "[Hillnote 隐私政策](https://hillnote.com/privacy) — 使用数据、同步和 AI 数据流向。",
          "[Hillnote 服务条款](https://hillnote.com/terms) — 应用的许可方式。",
          "[Hillnote 文档](https://hillnote.com/docs/privacy-and-your-data) — 隐私、听写和本地 AI。",
          "[Hillnote 安全页面](https://hillnote.com/security) — 关于加密和同步的表述。",
          "[关于 Hillnote](https://hillnote.com/about) 与 [Colloqi](https://colloqi.com)、[Colloqi 隐私页面](https://colloqi.com/privacy) — 开发者及所在地。",
          "[GitHub 上的 Hillnote](https://github.com/Rajathbail/hillnote) — README、发布版本和文件。",
          "[App Store 上的 Hillnote](https://apps.apple.com/app/hillnote/id6754959344) — 描述、版本历史和系统要求。",
          "[Google Play 上的 Hillnote](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — 应用页面和更新日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Logseq 评测](/zh/power-local-llm/logseq-review) — 带可选 MCP 服务器的开源本地优先大纲笔记。",
          "[Tolaria 解析](/zh/power-local-llm/tolaria-review) — 免费桌面笔记应用，Markdown 文件保存在 Git 管理的库中。",
          "[SiYuan 评测](/zh/power-local-llm/siyuan-review) — 带内置 AI 智能体的自托管知识工作区。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-01",
    "dateModified": "2026-12-19",
    "next_refresh_due": "2027-06-18",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/hillnote-review-hero-ko.webp",
    "title": "Hillnote 리뷰: 기기 내 AI를 갖춘 로컬 우선 Markdown 노트",
    "seoTitle": "Hillnote 리뷰: 로컬 Markdown 노트와 AI",
    "intro": "Hillnote는 Mac, Windows, iPhone, iPad, Android용 노트 작업 공간으로, 작업 내용을 사용자 기기의 일반 Markdown 파일로 저장하고 그 위에 AI를 얹습니다. 내장 Ollama 엔진과 Apple Intelligence를 통한 기기 내 모델, 선택형 클라우드 모델, 선택형 동기화를 지원합니다. App Store에 표시된 판매자는 Rajath Bail입니다. 이 리뷰는 [다운로드 페이지](https://hillnote.com/download), [요금 페이지](https://hillnote.com/pricing), 개인정보 처리방침, 이용약관, 문서, [GitHub 릴리스](https://github.com/Rajathbail/hillnote/releases/latest), 각 스토어 정보를 바탕으로 확인한 내용입니다. PromptQuorum은 앱을 직접 사용해 보지 않았습니다.",
    "metaDescription": "Hillnote 리뷰: Mac, Windows, iPhone, Android용 로컬 우선 Markdown 노트. Ollama 기반 기기 내 AI와 선택형 클라우드·동기화. 무료 플랜 있음.",
    "twitterDescription": "Hillnote 리뷰: 내 디스크에 저장되는 Markdown 노트와 Ollama·Apple Intelligence 기반 기기 내 AI, 유료 클라우드 기능. 출처가 확인한 것과 확인하지 못한 것.",
    "audience": "Mac, Windows, 휴대폰에서 노트를 쓰면서 Hillnote가 노트를 어디에 저장하는지, AI가 기기 안에서 무엇을 하는지, 플랜 비용이 얼마인지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hillnote 리뷰",
    "targetKeywords": [
      "hillnote 리뷰",
      "hillnote 앱",
      "로컬 우선 markdown 노트 앱",
      "로컬 ai 노트 앱",
      "ollama 노트 앱",
      "오프라인 ai 노트 앱",
      "hillnote 가격"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Gemma 4",
      "Qwen3",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "iPhone",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Hillnote는 Mac, Windows, iPhone, iPad, Android용 Markdown 노트 작업 공간으로, 파일을 내 디스크에 보관하고 로컬 AI와 선택형 클라우드 모델을 더합니다.** 앱은 기본적으로 익명 사용 통계를 보내며 끌 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Hillnote에는 계정이나 인터넷 연결이 필요합니까?",
        "answer": "개발자에 따르면 필요하지 않습니다. 노트는 사용자가 고른 폴더의 일반 Markdown 파일이고, 편집과 로컬 AI는 가입 없이 오프라인에서 작동하며, 동기화는 켜기 전까지 꺼져 있습니다. 클라우드 모델, 동기화, 게시, 익명 통계는 인터넷을 사용합니다.",
        "bullets": [
          "동기화는 작업 공간별로 설정하므로, 한 작업 공간은 기기에만 두고 다른 작업 공간만 동기화할 수 있습니다.",
          "Mac과 Windows 빌드는 GitHub Releases에서, 휴대폰 앱은 App Store와 Google Play에서 받습니다.",
          "Claude, ChatGPT, Codex, Cursor는 MCP로 연결하거나 작업 공간 폴더를 직접 읽을 수 있습니다.",
          "Hillnote는 AGENTS.md와 CLAUDE.md 맥락 파일을 만들어 외부 AI 도구가 작업 공간을 파악하게 합니다."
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
        "label": "Hillnote란?",
        "anchor": "what-is-hillnote"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "시작하는 방법",
        "anchor": "getting-started"
      },
      {
        "label": "출처가 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Hillnote는 Mac, Windows, iPhone, iPad, Android용 로컬 우선 Markdown 노트 작업 공간으로, 기기 내 AI와 선택형 클라우드 모델·동기화를 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "노트는 내 디스크의 일반 텍스트 파일이며, AI 어시스턴트가 이를 읽고 편집합니다. 내 컴퓨터의 모델이든 직접 고른 클라우드 모델이든 쓸 수 있습니다."
          }
        ],
        "items": [
          "유지보수: 데스크톱 버전 0.46.0은 2026년 12월 15일에 출시되었고, Android 앱은 12월 12일, iPhone 앱은 2026년 12월 13일에 업데이트되어 업데이트 중단 경고는 해당되지 않습니다.",
          "비용: 무료 플랜과 유료 Plus, Pro, Team 플랜이며, 금액은 「설치 방법」 표에 있습니다.",
          "AI: 데스크톱은 내장 Ollama 엔진, 휴대폰은 Apple Intelligence 등 기기 내 AI, 내장 모델과 내려받는 모델은 iPhone, 클라우드 모델은 선택 사항입니다.",
          "라이선스: 이용약관은 핵심 앱을 독점 소프트웨어라고 밝히며, GitHub 저장소에는 README와 릴리스 다운로드만 있습니다.",
          "개발자: Hillnote는 인도 벵갈루루의 소규모 소프트웨어 회사 Colloqi가 만든다고 밝힙니다. App Store 판매자는 Rajath Bail입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 확인한 hillnote.com(개인정보 처리방침, 이용약관, 문서 포함), GitHub 릴리스, 각 스토어 정보를 바탕으로 합니다. PromptQuorum은 앱을 설치·실행·측정하지 않았으므로 속도, 노트 품질, 답변 품질은 평가하지 않습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-hillnote",
        "title": "Hillnote란?",
        "content": [
          "**Hillnote는 기기에 남는 일반 Markdown 파일을 기반으로 글쓰기, 계획, 아이디어 수집을 하는 작업 공간 앱입니다.** App Store에는 「HillNote」라는 이름으로 생산성 카테고리에 판매자 Rajath Bail 명의로 올라 있으며, iPhone 앱의 첫 출시일은 2026년 6월 16일입니다. 사이트와 앱에서는 「Hillnote」로 표기합니다. [소개 페이지](https://hillnote.com/about)는 [Colloqi](https://colloqi.com)가 만든다고 밝힙니다.",
          "개발자는 빌더, 창작자, 작가, 소규모 팀을 위한 앱이라고 설명합니다. Markdown 편집기, 빠른 메모, 파일을 읽고 편집하는 내장 채팅, 위젯으로 고정할 수 있는 작은 HTML 도구, 휴대폰과 데스크톱 사이의 무료 동기화 용량을 갖추고 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Hillnote는 Mac, Windows, iPhone, iPad, Android에서 무료로 내려받을 수 있으며, 데스크톱 설치 파일은 개발자 자체 서버가 아니라 GitHub에서 제공됩니다.**"
        ],
        "columns": [
          "옵션",
          "입수 방법"
        ],
        "rows": [
          {
            "옵션": "Mac",
            "입수 방법": "[GitHub Releases의 Hillnote](https://github.com/Rajathbail/hillnote/releases/latest), Apple silicon용 .dmg 또는 .zip"
          },
          {
            "옵션": "Windows",
            "입수 방법": "[GitHub Releases의 Hillnote](https://github.com/Rajathbail/hillnote/releases/latest), 설치 프로그램 .exe"
          },
          {
            "옵션": "iPhone·iPad",
            "입수 방법": "[App Store의 Hillnote](https://apps.apple.com/app/hillnote/id6754959344), 무료 다운로드"
          },
          {
            "옵션": "Android",
            "입수 방법": "[Google Play의 Hillnote](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android)"
          },
          {
            "옵션": "플랜",
            "입수 방법": "Free $0, Plus 연 $20, Pro 연 $200 또는 월 $20, Team 월 $100 또는 연 $1,000(20명 포함, 추가 인원은 1인당 월 $5)"
          },
          {
            "옵션": "추가 옵션",
            "입수 방법": "추가 크레딧 110,000개 $10(1회), 동기화 저장 공간 1GB 추가 연 $10"
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[hillnote.com](https://hillnote.com)"
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "[hillnote.com/privacy](https://hillnote.com/privacy)"
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "공개되지 않음. [GitHub 저장소](https://github.com/Rajathbail/hillnote)에는 README만 있음"
          }
        ],
        "note": "확인한 버전: 데스크톱 0.46.0(2026년 12월 15일, GitHub). App Store는 0.33.86(2026년 12월 13일), Google Play는 0.33.86(2026년 12월 12일)으로 표시하며, 휴대폰과 데스크톱은 별도의 버전 번호를 쓰고 최신 Mac 다운로드는 Apple silicon용입니다. 사이트는 미국 달러로만 가격을 표시하며, 각 나라 스토어의 앱 내 구입 가격은 확인하지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**개발자의 [데스크톱 페이지](https://hillnote.com/desktop)는 Apple silicon과 Intel Mac, Windows 10/11을 언급하며, App Store는 iOS 또는 iPadOS 16.0 이상을 요구합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 기재 내용"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "출처의 기재 내용": "macOS(개발자에 따르면 Apple silicon과 Intel) 또는 Windows 10/11"
          },
          {
            "항목": "iPhone·iPad",
            "출처의 기재 내용": "App Store 기준 iOS 또는 iPadOS 16.0 이상"
          },
          {
            "항목": "iPhone 오프라인 모델",
            "출처의 기재 내용": "내려받기는 iOS 26 이상. Gemma 4 E2B는 8GB iPhone용. 앱에서 기기 점검 가능"
          },
          {
            "항목": "데스크톱 로컬 AI",
            "출처의 기재 내용": "Ollama 내장(실행 중인 시스템 Ollama가 있으면 그것을 사용). 지원 시 Apple Intelligence"
          },
          {
            "항목": "계정",
            "출처의 기재 내용": "개발자에 따르면 로컬 사용에는 불필요. 프리미엄 모델과 동기화는 로그인 필요"
          }
        ],
        "note": "데스크톱 로컬 모델에 필요한 RAM, VRAM, 디스크 용량 수치는 제시되어 있지 않습니다. 각 모델 카드에 디스크 크기가 표시됩니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**아래 단계는 개발자 본인의 설명을 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**"
        ],
        "numberedItems": [
          {
            "title": "앱 설치하기",
            "whyItMatters": "Mac 또는 Windows 설치 파일은 GitHub Releases에서, 휴대폰 앱은 App Store 또는 Google Play에서 받습니다."
          },
          {
            "title": "처음 설정 마치기",
            "whyItMatters": "개발자 문서에 따르면 첫 실행 설정은 약 2분이 걸립니다. 언어, 작업에 맞는 구성, 테마, 로컬 AI 사용 여부를 고르면 앱이 첫 작업 공간을 만듭니다."
          },
          {
            "title": "AI를 실행할 곳 정하기",
            "whyItMatters": "내장 Ollama 엔진이나 Apple Intelligence의 로컬 모델을 쓰거나(초기 설정에서 Gemma 4 내려받기를 제안), 로그인 후 Auto 모드가 클라우드 모델을 쓰게 하거나, 유료 플랜에서 자신의 API 키를 추가합니다."
          },
          {
            "title": "동기화 여부 정하기",
            "whyItMatters": "동기화는 기본적으로 꺼져 있습니다. 모든 기기에서 같은 노트를 쓰려면 작업 공간별로 켭니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처가 확인한 기능",
        "content": [
          "**아래 항목은 모두 개발자 사이트, 문서, 릴리스 노트, 스토어 정보에서 가져왔으며 독립적으로 테스트하지 않았습니다.**"
        ],
        "items": [
          "**디스크의 Markdown.** 노트는 사용자가 고른 폴더의 표준 Markdown 파일이며, 문서 간 링크, 문서 레지스트리, 웹페이지와 PDF의 나란히 보기 미리보기를 지원합니다.",
          "**로컬 AI와 클라우드 AI.** 내장 Ollama 엔진이 데스크톱에서 Ollama와 Hugging Face의 모델을 실행합니다. OpenAI, Anthropic, Google, xAI의 프리미엄 모델은 선택 사항이며, Auto 모드는 둘을 섞어 씁니다.",
          "**파일과 대화하기.** App Store 설명에 따르면 내장 채팅은 내 파일을 읽고 편집하며 새 파일도 만듭니다.",
          "**다른 AI 도구와의 연결.** Claude, ChatGPT, Codex, Cursor 등이 로컬 또는 클라우드 MCP로 연결됩니다.",
          "**유료 추가 기능.** 작업 공간 게시(Plus는 1개, Pro는 최대 6개이며 Pro는 사용자 지정 도메인 지원), 루틴(Plus는 최대 3개, Pro는 최대 5개), 자신의 API 키 사용.",
          "**0.46.0의 새 기능.** 보드 보기, 스프레드시트식 수식, 동기화된 작업 공간용 양식, 슬래시 명령, 그리고 Settings › Global switches의 스위치(모든 AI, 클라우드 AI만, 로그인과 클라우드, 모든 인터넷 접속 끄기). [릴리스 노트](https://github.com/Rajathbail/hillnote/releases/latest) 기준입니다."
        ],
        "note": "[문서](https://hillnote.com/docs/local-models)에 따르면 로컬 모델과 Apple Intelligence는 오프라인에서 작동하며, 웹 앱 app.hillnote.com에는 로컬 AI가 없습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**동기화가 꺼져 있으면 문서는 내 디스크에 남지만, 앱은 기본적으로 익명 사용 통계를 보냅니다.** [개인정보 처리방침](https://hillnote.com/privacy)(2026년 12월 16일 갱신)에 따르면 데스크톱 앱과 웹 앱은 사용 이벤트를 Google Analytics로, 휴대폰 앱은 Google Analytics for Firebase로 보냅니다. IP 주소로 도시 수준 위치를 추정하는 것은 휴대폰 앱에 해당하며, 데스크톱 앱은 시스템 지역 설정의 국가를 보냅니다. 휴대폰 앱은 Firebase Crashlytics를 통해 충돌 보고서도 보냅니다. 정책은 노트, 제목, 검색어, AI 프롬프트, 이메일 주소는 포함되지 않는다고 밝힙니다. 통계는 데스크톱에서는 Settings › Advanced, 휴대폰에서는 Settings → Share anonymous usage analytics에서 끌 수 있습니다. 정책은 통계를 끄는 방법으로 통계와 충돌 보고서 처리에 반대할 수 있다고 하지만, 이 스위치가 충돌 보고서를 중지한다고 명시하지는 않습니다.",
          "동기화를 켜면 정책은 로그인용 이메일 주소, 선택적 표시 이름, 동기화·활동 메타데이터, 협업 역할, 채널 메시지, 게시된 콘텐츠, 결제 상태를 다룬다고 나열합니다. 동기화된 작업 공간은 AWS에 저장됩니다. 비밀번호가 없는 노트는 서비스가 읽을 수 있으며, 이 덕분에 검색, AI, 루틴, 게시가 가능합니다. 비밀번호로 보호한 노트는 기기에서 암호화되고 키가 Hillnote 서버에 도달하지 않는다고 정책은 밝힙니다. 채널 메시지는 종단 간 암호화되지 않습니다.",
          "프리미엄 AI 사용은 선택 사항입니다. 질의와 내용은 모델 제공자의 서버로 전송되며, 해당 제공자의 정책에 따라 모델 학습에 사용될 수 있습니다. [문서](https://hillnote.com/docs/privacy-and-your-data)에 따르면 Auto 엔진 받아쓰기는 로그인 상태에서 10분이 넘는 Whisper 녹음을 클라우드로 보내고, 음성 도우미는 클라우드에서 실행됩니다. 웹사이트의 분석 쿠키는 EU, EEA, 영국, 스위스에서는 동의 전까지 꺼져 있고 그 밖의 지역에서는 켜져 있습니다. 정책에 광고 SDK는 언급되지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 선언일 뿐 감사 결과가 아니며, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. [보안 페이지](https://hillnote.com/security)는 동기화를 켜기 전에는 아무것도 기기를 떠나지 않는다고 하지만 정책에 적힌 사용 통계는 언급하지 않으므로 정책을 기준으로 삼으십시오. 정책은 인도 법을 준거법으로 하며 분쟁은 방갈로르 법원에서 다룹니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Markdown으로 노트를 쓰는 분**: 어떤 편집기로든 열 수 있고 내 디스크에 남는 파일을 원하는 경우.",
          "**Ollama 사용자**: 이미 컴퓨터에 있는 모델로 노트를 편집해 주는 어시스턴트를 원하는 경우.",
          "**Claude, ChatGPT, Cursor를 쓰는 분**: 이 도구들이 같은 노트를 읽고 편집하기를 원하는 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**성능.** 속도, 메모리 사용량, 배터리 소모, 로컬 모델 답변의 품질은 테스트하지 않았습니다.",
          "**라이선스.** 핵심 앱은 독점 소프트웨어여서 소스 코드를 확인할 수 없습니다.",
          "**휴대폰과 데스크톱.** 휴대폰 앱과 데스크톱 앱은 별도의 버전 번호를 쓰며, 출처에는 기능별 전체 비교가 없습니다.",
          "**Intel Mac과 Linux.** 개발자는 일부 페이지에서 Intel Mac과 Linux를 언급하지만, 최신 릴리스에는 둘 다 해당 파일이 없습니다.",
          "**회사.** [Colloqi 개인정보 페이지](https://colloqi.com/privacy)는 벵갈루루의 Colloqi Consulting (OPC) Private Limited를 Hillnote의 책임 주체로 밝힙니다. 법인 등기는 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Logseq](/ko/power-local-llm/logseq-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "오픈소스 아웃라이너, AI는 선택형 MCP 서버로만"
          },
          {
            "앱": "[Tolaria](/ko/power-local-llm/tolaria-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0-or-later",
            "핵심 차이": "Git 기반 보관함에 Markdown 파일 저장"
          },
          {
            "앱": "[SiYuan](/ko/power-local-llm/siyuan-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "무료 + 유료 동기화 / AGPL-3.0",
            "핵심 차이": "셀프 호스팅, 블록 단위 참조, 내장 AI 에이전트"
          }
        ],
        "note": "선택하기 전에 각 앱의 현재 가격, 라이선스, 지원 플랫폼을 해당 앱 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Hillnote에는 Linux 또는 Intel Mac 버전이 있습니까?",
            "a": "개발자의 데스크톱 페이지는 Intel Mac을 언급하고 다운로드 페이지 제목에는 Linux가 나오지만, 0.46.0 릴리스에는 Apple silicon용 Mac 빌드와 Windows 설치 프로그램만 있습니다. Intel Mac이나 Linux용 파일은 찾지 못했습니다."
          },
          {
            "q": "Hillnote는 어떤 로컬 모델을 사용합니까?",
            "a": "데스크톱에서는 내장 Ollama 엔진이 Ollama 라이브러리와 Hugging Face의 모델을 사용하며, 초기 설정에서 Gemma 4를 제안합니다. iPhone에서는 App Store 버전 기록에 내장 모델과, 내려받을 수 있는 Gemma 3, Qwen3, Gemma 4 E2B가 나옵니다."
          },
          {
            "q": "프리미엄 모델 크레딧은 어떻게 작동합니까?",
            "a": "Free와 Plus는 월 10,000 크레딧, Pro는 주 50,000 크레딧을 포함하며, 110,000 크레딧 추가 팩은 1회 $10입니다. 요청 한 번에 크레딧이 얼마나 쓰이는지는 요금 페이지에 나와 있지 않습니다."
          },
          {
            "q": "GitHub README는 어느 버전을 설명합니까?",
            "a": "README에는 「Currently: v0.40.9」라고 적혀 있지만 최신 릴리스는 0.46.0입니다. README가 오래되어, 이 리뷰는 릴리스를 기준으로 합니다."
          },
          {
            "q": "Hillnote 유료 플랜을 해지할 수 있습니까?",
            "a": "요금 페이지에 따르면 언제든 해지할 수 있고, 청구 기간이 끝날 때까지 이용한 뒤 Free로 돌아갑니다. 로컬 파일은 디스크에 그대로 남습니다."
          },
          {"q": "Hillnote는 한국어로 사용할 수 있습니까?", "a": "App Store는 iPhone 앱의 지원 언어로 한국어를 포함한 31개 언어를 표시합니다(2026년 12월 19일 확인). 개발자 문서에 따르면 홈 화면 상단의 언어 버튼에서 언어를 바꿀 수 있으며, 번역은 아직 작업 중이고 언어마다 번역 신뢰도를 나타내는 막대가 표시됩니다. 한국어 번역의 품질은 확인하지 않았습니다."},
          {"q": "기존 Obsidian 보관함 폴더를 Hillnote에서 열 수 있습니까?", "a": "개발자 문서는 이미 가지고 있는 폴더를 작업 공간으로 여는 경우를 안내합니다. 이때 Hillnote는 맨 위 폴더에 readme.md, agents.md, CLAUDE.md를 직접 작성하며 같은 이름의 파일은 덮어쓰므로, 먼저 사본을 만들어 두십시오. Obsidian 보관함과의 호환성(플러그인, 링크 표기 등)은 확인하지 않았습니다. 참고로 Obsidian은 개인·상업 용도 모두 무료이며, Ollama 같은 로컬 AI는 커뮤니티 플러그인으로 연결합니다."}
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Hillnote는 내 디스크에 저장되는 일반 Markdown 노트, 로컬 AI, 선택형 클라우드 모델과 동기화를 제공하며, 2026년 11월 16일부터 12월 15일 사이에 여섯 번 릴리스되었습니다. 반면 핵심 앱은 독점 소프트웨어이고, 사용 통계는 기본으로 켜져 있으며, 최신 릴리스에는 Intel Mac이나 Linux용 파일이 없고, 속도와 답변 품질은 테스트하지 않았습니다. 선택형 AI가 있는 Markdown 파일을 원하고 무료 플랜으로 시작할 수 있는 분께 맞습니다. 감사를 거친 개인정보 보장이 필요하다면 정책을 증거가 아니라 선언으로 읽으십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Hillnote 다운로드 페이지](https://hillnote.com/download) — 지원 플랫폼과 다운로드 링크.",
          "[Hillnote 데스크톱 페이지](https://hillnote.com/desktop) — 지원하는 데스크톱 시스템.",
          "[Hillnote 요금 페이지](https://hillnote.com/pricing) — 플랜, 크레딧, 해지.",
          "[Hillnote 개인정보 처리방침](https://hillnote.com/privacy) — 사용 통계, 동기화, AI 데이터 흐름.",
          "[Hillnote 이용약관](https://hillnote.com/terms) — 앱 라이선스.",
          "[Hillnote 문서](https://hillnote.com/docs/privacy-and-your-data) — 개인정보, 받아쓰기, 로컬 AI.",
          "[Hillnote 보안 페이지](https://hillnote.com/security) — 암호화와 동기화에 관한 설명.",
          "[Hillnote 소개](https://hillnote.com/about)와 [Colloqi](https://colloqi.com), [Colloqi 개인정보 페이지](https://colloqi.com/privacy) — 개발사와 소재지.",
          "[GitHub의 Hillnote](https://github.com/Rajathbail/hillnote) — README, 릴리스, 배포 파일.",
          "[App Store의 Hillnote](https://apps.apple.com/app/hillnote/id6754959344) — 설명, 버전 기록, 요구 사항.",
          "[Google Play의 Hillnote](https://play.google.com/store/apps/details?id=com.hilltask.mobile.android) — 스토어 정보와 업데이트 날짜.",
          "[Hillnote 문서: 파일과 폴더](https://hillnote.com/docs/files-and-folders), [언어 설정](https://hillnote.com/docs/customise-hillnote) — 기존 폴더 열기와 언어 변경(2026년 12월 19일 확인).",
          "[Obsidian 라이선스 안내](https://obsidian.md/license) — 무료 이용 범위(2026년 12월 19일 확인). Ollama 연결 예: [Copilot 플러그인](https://community.obsidian.md/plugins/copilot)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Logseq 리뷰](/ko/power-local-llm/logseq-review) — 선택형 MCP 서버를 갖춘 오픈소스 로컬 우선 아웃라이너.",
          "[Tolaria 리뷰](/ko/power-local-llm/tolaria-review) — Git 기반 보관함에 Markdown 파일을 두는 무료 데스크톱 노트 앱.",
          "[SiYuan 리뷰](/ko/power-local-llm/siyuan-review) — 내장 AI 에이전트를 갖춘 셀프 호스팅 지식 작업 공간.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
