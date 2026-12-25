// better-vault Review: Open-Source NotebookLM Alternative
// Slug: better-vault-review
// Companion to: ai-notebook-review, surfsense-review, open-notebook-review, anythingllm-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/better-vault/better-vault (README, LICENSE = MIT, v0.14.0 release and assets),
// better-vault.dev (www): /privacy (updated 2026-11-19), /terms, /pricing, /docs/faq, /docs/providers, /docs/desktop, /download.
// Prices ($4.99 / $9.99 / $2 per 1,000 credits) are vendor-billed US-dollar plans (Dodo Payments): non-EN blocks keep USD with the canonical fallback note.
// No country in privacy policy or terms; no impressum: no HQ flag. Not covered on purpose: the desktop "Continue with ChatGPT" sign-in (flagged to the owner).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://better-vault.dev",
    "nugget": {
      "angle": "local only with Ollama or LM Studio",
      "fact": "The privacy policy says AI providers receive your question, the relevant passages of your sources and your key, and the FAQ says sources stay on your machine only with Ollama or LM Studio; with a local model the Web mode is not available.",
      "sourceUrl": "https://www.better-vault.dev/docs/faq",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "better-vault Review: Open-Source NotebookLM Alternative",
    "seoTitle": "better-vault: Local Only With Ollama or LM Studio",
    "intro": "better-vault is an MIT-licensed research notebook for macOS, Windows and Linux that answers questions about your sources with citations and turns them into reports, flashcards, quizzes and slide decks, using an AI model you connect. This review reflects the project’s README, website, privacy policy and the v0.14.0 release of 15 December 2026, as checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "better-vault keeps notebooks on your device, but a cloud key sends source passages to that provider. Local models, installers, plans and limits.",
    "twitterDescription": "better-vault keeps notebooks on your device, but a cloud key sends source passages to that provider. Local models, installers, plans and limits.",
    "audience": "People who want a NotebookLM-style notebook and need to know where their documents go for each model choice, what the plans cost and which claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "better-vault review",
    "targetKeywords": [
      "better-vault review",
      "better-vault notebooklm alternative",
      "open source notebooklm alternative",
      "notebooklm ollama",
      "chat with documents local model",
      "better-vault desktop app"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault (version 0.14.0, released 15 December 2026) is a free, MIT-licensed desktop and web notebook that answers questions about your sources with citations, using a cloud model through your own key or a local model through Ollama or LM Studio.** The statements about better-vault come from the project’s repository and website; PromptQuorum has not installed or tested it.",
    "quickAnswerTop": {
      "en": {
        "question": "Does better-vault keep my documents local?",
        "answer": "Notebooks are stored on your device, but with a cloud model each question sends the relevant passages of your sources to that provider, per the privacy policy. Per the project’s FAQ, sources stay on your machine only with Ollama or LM Studio.",
        "bullets": [
          "Free with your own API key or a local model; Pro and Max plans add a hosted model.",
          "Installers for macOS (Apple silicon and Intel), Windows and Linux.",
          "Studio tools make reports, flashcards, quizzes, data tables, mind maps and slide decks.",
          "No account is needed without a plan."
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
        "label": "Before You Install better-vault",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is better-vault?",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Privacy and Network Use",
        "anchor": "privacy"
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
            "text": "better-vault is an open-source notebook that answers questions about your documents with citations and generates study material, using a model you connect."
          },
          {
            "type": "plain-terms",
            "text": "You add PDFs, web pages or notes to a notebook, choose a cloud or local model, and chat with the sources or generate reports, flashcards and slide decks from them."
          }
        ],
        "items": [
          "Maintenance: version 0.14.0 was released on 15 December 2026 and the repository was created on 23 October 2026, so it is active but young; no stale-project warning applies.",
          "License: MIT, per the repository.",
          "Cost: the app is free; optional Pro and Max plans are listed under Pricing.",
          "Models: OpenAI, Anthropic, Google and others with your key, or Ollama and LM Studio on your computer.",
          "Maker: maintained by Khalid Abdi and contributors, per the privacy policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or benchmarked better-vault. Statements below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install better-vault",
        "content": "**better-vault keeps notebooks on your device, but with a cloud model every question sends passages of your sources to that provider; only Ollama or LM Studio keep them on your computer.**",
        "items": [
          "What a quick install does not show: per the [privacy policy](https://www.better-vault.dev/privacy), AI providers receive your question, the relevant passages of your sources and your key; per the [FAQ](https://www.better-vault.dev/docs/faq), sources stay on your machine only with Ollama or LM Studio.",
          "Known limit: with a local model, Web mode is not available because it relies on a provider’s built-in search, per the [providers guide](https://www.better-vault.dev/docs/providers). Each source file can be up to 20 MB.",
          "Be careful: the optional Pro and Max plans need an account and send your questions to Better Vault AI and files to Better Vault Cloud, according to the [privacy policy](https://www.better-vault.dev/privacy); the free path needs no account.",
          "Alternatives: [AI Notebook](/power-local-llm/ai-notebook-review), [SurfSense](/power-local-llm/surfsense-review) or [Open Notebook](/power-local-llm/open-notebook-review).",
          "What this page adds: where your data goes for each model choice, the plan limits and the install files in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested better-vault."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "What Is better-vault?",
        "content": [
          "**better-vault is a research notebook: you add sources such as PDFs, web pages, notes and text files, then chat with them with cited answers or generate study material in a Studio.** The README calls it “An open-source, bring-your-own-model alternative to NotebookLM”; it is maintained by Khalid Abdi and contributors under the MIT license.",
          "The Studio makes reports, flashcards, quizzes, data tables, mind maps, slide decks, infographics and a whiteboard, with exports such as Word, Excel, PowerPoint, PDF and CSV, per the README. Audio overviews need an ElevenLabs key, per the [pricing page](https://www.better-vault.dev/pricing). The website is [better-vault.dev](https://www.better-vault.dev) and the code is at [better-vault/better-vault](https://github.com/better-vault/better-vault)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**better-vault is a free download for macOS, Windows and Linux, and also runs as a web app or from source.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "macOS, Apple silicon",
            "Download": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "System": "macOS, Intel",
            "Download": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "System": "Windows 10 or 11 (64-bit)",
            "Download": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "System": "Linux x64, AppImage",
            "Download": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "System": "Linux x64, deb",
            "Download": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "System": "Linux arm64, AppImage",
            "Download": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "System": "Website",
            "Download": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "System": "Privacy policy",
            "Download": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "System": "Source code",
            "Download": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "Per the [desktop guide](https://www.better-vault.dev/docs/desktop), the app checks for updates and installs them on restart. PromptQuorum did not download any file."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "What You Need",
        "content": [
          "**The installers list operating systems only; any hardware needs for local models come from Ollama or LM Studio and the model you load.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "macOS",
            "What the sources say": "macOS 12 Monterey or later"
          },
          {
            "Item": "Windows",
            "What the sources say": "Windows 10 or 11, 64-bit"
          },
          {
            "Item": "Linux",
            "What the sources say": "64-bit; Ubuntu 22.04 or Debian 12 or newer"
          },
          {
            "Item": "Model",
            "What the sources say": "An API key, a Better Vault AI plan, or Ollama or LM Studio on the same computer"
          },
          {
            "Item": "Source files",
            "What the sources say": "Up to 20 MB each; PDF, Word, Excel, PowerPoint, EPUB, text, web pages and YouTube videos"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing",
        "content": [
          "**The app is free with your own API key or a local model; Pro and Max are optional monthly plans billed in US dollars through Dodo Payments.**"
        ],
        "columns": [
          "Plan",
          "Cost and contents"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Cost and contents": "$0; every feature with your own keys or a local model; no account needed"
          },
          {
            "Plan": "Pro",
            "Cost and contents": "$4.99 a month; 1,250 AI credits a month, 20 GB of Better Vault Cloud, a hosted model without a key"
          },
          {
            "Plan": "Max",
            "Cost and contents": "$9.99 a month; 3,500 AI credits a month, 50 GB of Better Vault Cloud"
          },
          {
            "Plan": "Extra usage",
            "Cost and contents": "$2 per 1,000 credits, up to a limit you set"
          }
        ],
        "note": "Prices as listed on the [pricing page](https://www.better-vault.dev/pricing) on 25 December 2026; model providers bill their own usage separately."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or the project’s website; none has been tested.**"
        ],
        "items": [
          "**Cited chat.** Answers cite the passages they came from, and Web mode lets cloud models search with their provider’s built-in search.",
          "**Studio.** Reports, flashcards, quizzes, data tables, mind maps, slide decks, infographics and a whiteboard, with exports to Word, Excel, PowerPoint, PDF, CSV and image formats.",
          "**Your choice of model.** OpenAI, Anthropic, Google and other providers with your key, or local models through Ollama and LM Studio.",
          "**Notes and agents.** Notes with links, graph and canvas, and MCP for tools such as Claude Code, Cursor and Codex, per the pricing page.",
          "**Languages.** The interface ships in English and Arabic, per the README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**Per its privacy policy, better-vault stores notebooks, chats and API keys on your device and collects nothing, with no analytics, when you use it without an account.** Requests pass through the app’s own API, which runs on your computer in the desktop app, and forward your question and the relevant source passages to the provider you chose.",
          "With a Pro or Max plan, the policy says the project also receives your email, name, username, plan and credits, the questions you send to Better Vault AI (answered through Anthropic), files you put in Better Vault Cloud and, with sync on, your skills and plugins. The desktop app checks GitHub for updates, which receives your IP address and the app version."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s declarations. PromptQuorum has not inspected network traffic or the source code."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Answer quality.** It depends on the model you pick; the project publishes no benchmarks and PromptQuorum ran no tasks.",
          "**Local-model speed and hardware.** The sources state none; both depend on Ollama or LM Studio and the model.",
          "**Installer signing.** The pages read do not say whether the macOS and Windows installers are signed or notarized.",
          "**Company details.** The policy names a maintainer, not a company or a country.",
          "**Support.** The repository showed one open item on 25 December 2026; how fast questions are answered is unknown."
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
            "App": "[SurfSense](/power-local-llm/surfsense-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Desktop agent that researches and edits documents on your own machine"
          },
          {
            "App": "[AI Notebook](/power-local-llm/ai-notebook-review)",
            "Platforms": "macOS, Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Answers over your documents with citations; can keep AI calls on device through Ollama"
          },
          {
            "App": "[Open Notebook](/power-local-llm/open-notebook-review)",
            "Platforms": "Windows, macOS, Linux (Docker)",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted web app run with Docker"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Document chat with a built-in vector store"
          }
        ],
        "note": "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use better-vault without an account?",
            "a": "Yes. The privacy policy says an account is needed only for a Pro or Max plan, and the free app works with your own key or a local model."
          },
          {
            "q": "Does it work with a model server on another computer?",
            "a": "The README says local models work when better-vault runs on the same machine as the model server."
          },
          {
            "q": "Can it read images or audio files?",
            "a": "The FAQ lists documents, web pages and YouTube videos as sources and places images and audio on the roadmap."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "better-vault is a young, free, MIT-licensed way to chat with your own documents and generate study material, with notebooks kept on your device and a choice between cloud and local models. Against that, a cloud key sends source passages to that provider, Web mode needs a cloud model, the optional plans bring an account and a hosted model, and none of its behavior was tested here. It suits people who want a NotebookLM-style notebook and will use Ollama or LM Studio for private sources; anyone who must keep documents off every outside server should confirm the model setting before adding them."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README, license and features, checked 25 December 2026.",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — release date and installer files.",
          "[Privacy policy](https://www.better-vault.dev/privacy) / [pricing](https://www.better-vault.dev/pricing) / [FAQ](https://www.better-vault.dev/docs/faq) — data handling, plans and local models.",
          "[Providers guide](https://www.better-vault.dev/docs/providers) / [desktop guide](https://www.better-vault.dev/docs/desktop) / [download page](https://www.better-vault.dev/download) — models, installers, updates and requirements."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AI Notebook Review](/power-local-llm/ai-notebook-review) — a free notebook for Mac and Windows that can use Ollama.",
          "[SurfSense Review](/power-local-llm/surfsense-review) — a desktop agent for researching and editing your documents.",
          "[Open Notebook Review](/power-local-llm/open-notebook-review) — a self-hosted notebook run with Docker.",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat with a built-in vector store.",
          "[Local LLM Knowledge Retrieval Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — the category comparison for document chat and retrieval."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "better-vault Review: Open-Source NotebookLM Alternative",
      "description": "better-vault review: a free, MIT-licensed NotebookLM alternative that chats with your sources. Where data goes per model choice, installers, plans and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/better-vault-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating an open-source NotebookLM alternative for chatting with their own documents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "better-vault"
        },
        {
          "@type": "Thing",
          "name": "NotebookLM alternative"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "LM Studio"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/better-vault-review"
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
          "name": "better-vault Review",
          "item": "https://www.promptquorum.com/power-local-llm/better-vault-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "better-vault-Rezension: Open-Source-Alternative zu NotebookLM",
    "seoTitle": "better-vault: Nur lokal mit Ollama oder LM Studio",
    "intro": "better-vault ist ein MIT-lizenziertes Recherche-Notizbuch für macOS, Windows und Linux, das Fragen zu Ihren Quellen mit Quellenangaben beantwortet und daraus Berichte, Karteikarten, Quizze und Foliensätze erstellt, mit einem KI-Modell, das Sie anbinden. Diese Rezension stützt sich auf README, Website, Datenschutzerklärung und das Release v0.14.0 vom 15. Dezember 2026, geprüft am 25. Dezember 2026; PromptQuorum hat better-vault weder installiert noch getestet.",
    "metaDescription": "better-vault speichert Notizbücher auf Ihrem Gerät, doch ein Cloud-Schlüssel schickt Quellenpassagen an den Anbieter. Lokale Modelle, Tarife, Grenzen.",
    "twitterDescription": "better-vault speichert Notizbücher auf Ihrem Gerät, doch ein Cloud-Schlüssel schickt Quellenpassagen an den Anbieter. Lokale Modelle, Tarife, Grenzen.",
    "audience": "Menschen, die ein Notizbuch im Stil von NotebookLM suchen und wissen möchten, wohin ihre Dokumente je nach Modellwahl gehen, was die Tarife kosten und welche Aussagen die Quellen offenlassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "better-vault Rezension",
    "targetKeywords": [
      "better-vault rezension",
      "better-vault notebooklm alternative",
      "open source notebooklm alternative",
      "notebooklm ollama",
      "mit dokumenten chatten lokales modell",
      "better-vault desktop app"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault (Version 0.14.0, veröffentlicht am 15. Dezember 2026) ist ein kostenloses, MIT-lizenziertes Desktop- und Web-Notizbuch, das Fragen zu Ihren Quellen mit Quellenangaben beantwortet, mit einem Cloud-Modell über Ihren eigenen Schlüssel oder einem lokalen Modell über Ollama oder LM Studio.** Die Aussagen zu better-vault stammen aus dem Repository und der Website des Projekts; PromptQuorum hat es weder installiert noch getestet.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Dokumente bei better-vault lokal?",
        "answer": "Notizbücher werden auf Ihrem Gerät gespeichert, doch bei einem Cloud-Modell sendet jede Frage die relevanten Passagen Ihrer Quellen an diesen Anbieter, so die Datenschutzerklärung. Laut FAQ des Projekts bleiben Quellen nur mit Ollama oder LM Studio auf Ihrem Rechner.",
        "bullets": [
          "Kostenlos mit eigenem API-Schlüssel oder lokalem Modell; Pro und Max ergänzen ein gehostetes Modell.",
          "Installer für macOS (Apple Silicon und Intel), Windows und Linux.",
          "Studio-Werkzeuge erstellen Berichte, Karteikarten, Quizze, Datentabellen, Mindmaps und Foliensätze.",
          "Ohne Tarif ist kein Konto nötig."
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
        "label": "Bevor Sie better-vault installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist better-vault?",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenschutz und Netzwerknutzung",
        "anchor": "privacy"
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
            "text": "better-vault ist ein Open-Source-Notizbuch, das Fragen zu Ihren Dokumenten mit Quellenangaben beantwortet und Lernmaterial erzeugt, mit einem Modell, das Sie anbinden."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen PDFs, Webseiten oder Notizen in einem Notizbuch ab, wählen ein Cloud- oder lokales Modell und chatten mit den Quellen oder erzeugen daraus Berichte, Karteikarten und Foliensätze."
          }
        ],
        "items": [
          "Pflege: Version 0.14.0 erschien am 15. Dezember 2026, das Repository wurde am 23. Oktober 2026 angelegt; das Projekt ist also aktiv, aber jung, und eine Warnung vor einem veralteten Projekt entfällt.",
          "Lizenz: MIT laut Repository.",
          "Kosten: Die App ist kostenlos; optionale Tarife Pro und Max stehen unter Preise.",
          "Modelle: OpenAI, Anthropic, Google und andere mit Ihrem Schlüssel oder Ollama und LM Studio auf Ihrem Rechner.",
          "Urheber: laut Datenschutzerklärung gepflegt von Khalid Abdi und Mitwirkenden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat better-vault weder installiert noch getestet oder gemessen. Die folgenden Aussagen stammen vom Projekt selbst."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie better-vault installieren",
        "content": "**better-vault speichert Notizbücher auf Ihrem Gerät, doch bei einem Cloud-Modell sendet jede Frage Passagen Ihrer Quellen an diesen Anbieter; nur Ollama oder LM Studio halten sie auf Ihrem Rechner.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Datenschutzerklärung](https://www.better-vault.dev/privacy) erhalten KI-Anbieter Ihre Frage, die relevanten Passagen Ihrer Quellen und Ihren Schlüssel; laut [FAQ](https://www.better-vault.dev/docs/faq) bleiben Quellen nur mit Ollama oder LM Studio auf Ihrem Rechner.",
          "Bekannte Grenze: Mit einem lokalen Modell ist der Web-Modus nicht verfügbar, weil er die eingebaute Suche des Anbieters nutzt, so die [Anbieteranleitung](https://www.better-vault.dev/docs/providers). Jede Quelldatei darf bis zu 20 MB groß sein.",
          "Vorsicht: Die optionalen Tarife Pro und Max erfordern ein Konto und senden Ihre Fragen an Better Vault AI und Dateien an Better Vault Cloud, laut [Datenschutzerklärung](https://www.better-vault.dev/privacy); der kostenlose Weg braucht kein Konto.",
          "Alternativen: [AI Notebook](/de/power-local-llm/ai-notebook-review), [SurfSense](/de/power-local-llm/surfsense-review) oder [Open Notebook](/de/power-local-llm/open-notebook-review).",
          "Was diese Seite ergänzt: wohin Ihre Daten je nach Modellwahl gehen, die Tarifgrenzen und die Installationsdateien an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat better-vault nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "Was ist better-vault?",
        "content": [
          "**better-vault ist ein Recherche-Notizbuch: Sie legen Quellen wie PDFs, Webseiten, Notizen und Textdateien ab und chatten dann mit zitierten Antworten oder erzeugen im Studio Lernmaterial.** Die README nennt es „An open-source, bring-your-own-model alternative to NotebookLM“; gepflegt wird es von Khalid Abdi und Mitwirkenden unter der MIT-Lizenz.",
          "Laut README erstellt das Studio Berichte, Karteikarten, Quizze, Datentabellen, Mindmaps, Foliensätze, Infografiken und ein Whiteboard, mit Exporten etwa nach Word, Excel, PowerPoint, PDF und CSV. Audio-Übersichten brauchen laut [Preisseite](https://www.better-vault.dev/pricing) einen ElevenLabs-Schlüssel. Die Website ist [better-vault.dev](https://www.better-vault.dev), der Code liegt bei [better-vault/better-vault](https://github.com/better-vault/better-vault)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**better-vault ist ein kostenloser Download für macOS, Windows und Linux und läuft auch als Web-App oder aus dem Quellcode.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "macOS, Apple Silicon",
            "Download": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "System": "macOS, Intel",
            "Download": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "System": "Windows 10 oder 11 (64 Bit)",
            "Download": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "System": "Linux x64, AppImage",
            "Download": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "System": "Linux x64, deb",
            "Download": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "System": "Linux arm64, AppImage",
            "Download": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "System": "Website",
            "Download": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "System": "Datenschutzerklärung",
            "Download": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "System": "Quellcode",
            "Download": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "Laut [Desktop-Anleitung](https://www.better-vault.dev/docs/desktop) sucht die App nach Updates und installiert sie beim Neustart. PromptQuorum hat keine Datei heruntergeladen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**Die Installer nennen nur Betriebssysteme; Hardwareanforderungen für lokale Modelle ergeben sich aus Ollama oder LM Studio und dem geladenen Modell.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Laut Quellen": "macOS 12 Monterey oder neuer"
          },
          {
            "Punkt": "Windows",
            "Laut Quellen": "Windows 10 oder 11, 64 Bit"
          },
          {
            "Punkt": "Linux",
            "Laut Quellen": "64 Bit; Ubuntu 22.04 oder Debian 12 oder neuer"
          },
          {
            "Punkt": "Modell",
            "Laut Quellen": "Ein API-Schlüssel, ein Better-Vault-AI-Tarif oder Ollama bzw. LM Studio auf demselben Rechner"
          },
          {
            "Punkt": "Quelldateien",
            "Laut Quellen": "Bis zu 20 MB je Datei; PDF, Word, Excel, PowerPoint, EPUB, Text, Webseiten und YouTube-Videos"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise",
        "content": [
          "**Die App ist mit eigenem API-Schlüssel oder lokalem Modell kostenlos; Pro und Max sind optionale Monatstarife, abgerechnet in US-Dollar über Dodo Payments.**"
        ],
        "columns": [
          "Tarif",
          "Kosten und Inhalt"
        ],
        "rows": [
          {
            "Tarif": "Free",
            "Kosten und Inhalt": "$0; alle Funktionen mit eigenen Schlüsseln oder lokalem Modell; kein Konto nötig"
          },
          {
            "Tarif": "Pro",
            "Kosten und Inhalt": "$4.99 pro Monat; 1.250 KI-Credits im Monat, 20 GB Better Vault Cloud, ein gehostetes Modell ohne Schlüssel"
          },
          {
            "Tarif": "Max",
            "Kosten und Inhalt": "$9.99 pro Monat; 3.500 KI-Credits im Monat, 50 GB Better Vault Cloud"
          },
          {
            "Tarif": "Zusatznutzung",
            "Kosten und Inhalt": "$2 je 1.000 Credits, bis zu einem selbst gesetzten Limit"
          }
        ],
        "note": "Preise laut [Preisseite](https://www.better-vault.dev/pricing) am 25. Dezember 2026; Modellanbieter berechnen ihre Nutzung gesondert. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus der README oder der Website des Projekts; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Zitierter Chat.** Antworten nennen die Passagen, aus denen sie stammen; im Web-Modus können Cloud-Modelle mit der eingebauten Suche ihres Anbieters suchen.",
          "**Studio.** Berichte, Karteikarten, Quizze, Datentabellen, Mindmaps, Foliensätze, Infografiken und ein Whiteboard, mit Exporten nach Word, Excel, PowerPoint, PDF, CSV und Bildformaten.",
          "**Freie Modellwahl.** OpenAI, Anthropic, Google und weitere Anbieter mit Ihrem Schlüssel oder lokale Modelle über Ollama und LM Studio.",
          "**Notizen und Agenten.** Notizen mit Verknüpfungen, Graph und Canvas sowie MCP für Werkzeuge wie Claude Code, Cursor und Codex, laut Preisseite.",
          "**Sprachen.** Die Oberfläche gibt es laut README auf Englisch und Arabisch."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Laut Datenschutzerklärung speichert better-vault Notizbücher, Chats und API-Schlüssel auf Ihrem Gerät und erhebt ohne Konto nichts, ohne Analyse-Tools.** Anfragen laufen über die eigene API der App, die in der Desktop-App auf Ihrem Rechner läuft, und leiten Ihre Frage und die relevanten Quellenpassagen an den gewählten Anbieter weiter.",
          "Mit einem Pro- oder Max-Tarif erhält das Projekt laut Erklärung zusätzlich Ihre E-Mail-Adresse, Ihren Namen, Benutzernamen, Tarif und Credits, die Fragen an Better Vault AI (beantwortet über Anthropic), Dateien in Better Vault Cloud und bei aktiver Synchronisierung Ihre Skills und Plugins. Die Desktop-App prüft GitHub auf Updates; GitHub erhält dabei Ihre IP-Adresse und die App-Version."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Antwortqualität.** Sie hängt vom gewählten Modell ab; das Projekt veröffentlicht keine Benchmarks, und PromptQuorum hat keine Aufgaben ausgeführt.",
          "**Tempo und Hardware bei lokalen Modellen.** Die Quellen nennen nichts dazu; beides hängt von Ollama oder LM Studio und dem Modell ab.",
          "**Signierung der Installer.** Die gelesenen Seiten sagen nicht, ob die Installer für macOS und Windows signiert oder notarisiert sind.",
          "**Angaben zum Betreiber.** Die Erklärung nennt einen Maintainer, aber weder ein Unternehmen noch ein Land.",
          "**Support.** Das Repository zeigte am 25. Dezember 2026 einen offenen Eintrag; wie schnell Fragen beantwortet werden, ist unbekannt."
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
            "App": "[SurfSense](/de/power-local-llm/surfsense-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Desktop-Agent, der Dokumente auf dem eigenen Rechner recherchiert und bearbeitet"
          },
          {
            "App": "[AI Notebook](/de/power-local-llm/ai-notebook-review)",
            "Plattformen": "macOS, Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Antworten zu Ihren Dokumenten mit Quellenangaben; KI-Aufrufe lassen sich über Ollama auf dem Gerät halten"
          },
          {
            "App": "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            "Plattformen": "Windows, macOS, Linux (Docker)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Selbst gehostete Web-App, die mit Docker läuft"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Dokumenten-Chat mit eingebautem Vektorspeicher"
          }
        ],
        "note": "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich better-vault ohne Konto nutzen?",
            "a": "Ja. Laut Datenschutzerklärung ist ein Konto nur für einen Pro- oder Max-Tarif nötig, und die kostenlose App funktioniert mit eigenem Schlüssel oder lokalem Modell."
          },
          {
            "q": "Funktioniert es mit einem Modellserver auf einem anderen Rechner?",
            "a": "Laut README funktionieren lokale Modelle, wenn better-vault auf demselben Rechner wie der Modellserver läuft."
          },
          {
            "q": "Kann es Bilder oder Audiodateien lesen?",
            "a": "Die FAQ nennt Dokumente, Webseiten und YouTube-Videos als Quellen und führt Bilder und Audio auf der Roadmap."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "better-vault ist ein junger, kostenloser, MIT-lizenzierter Weg, mit eigenen Dokumenten zu chatten und Lernmaterial zu erzeugen, mit Notizbüchern auf Ihrem Gerät und der Wahl zwischen Cloud- und lokalen Modellen. Dagegen sendet ein Cloud-Schlüssel Quellenpassagen an diesen Anbieter, der Web-Modus braucht ein Cloud-Modell, die optionalen Tarife bringen ein Konto und ein gehostetes Modell mit sich, und nichts davon wurde hier getestet. Es eignet sich für Menschen, die ein Notizbuch im Stil von NotebookLM wollen und für private Quellen Ollama oder LM Studio nutzen; wer Dokumente von jedem fremden Server fernhalten muss, sollte die Modelleinstellung prüfen, bevor er sie hinzufügt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README, Lizenz und Funktionen, geprüft am 25. Dezember 2026.",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — Veröffentlichungsdatum und Installer-Dateien.",
          "[Datenschutzerklärung](https://www.better-vault.dev/privacy) / [Preise](https://www.better-vault.dev/pricing) / [FAQ](https://www.better-vault.dev/docs/faq) — Datenverarbeitung, Tarife und lokale Modelle.",
          "[Anbieteranleitung](https://www.better-vault.dev/docs/providers) / [Desktop-Anleitung](https://www.better-vault.dev/docs/desktop) / [Download-Seite](https://www.better-vault.dev/download) — Modelle, Installer, Updates und Anforderungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[AI-Notebook-Rezension](/de/power-local-llm/ai-notebook-review) — ein kostenloses Notizbuch für Mac und Windows, das Ollama nutzen kann.",
          "[SurfSense-Rezension](/de/power-local-llm/surfsense-review) — ein Desktop-Agent zum Recherchieren und Bearbeiten Ihrer Dokumente.",
          "[Open-Notebook-Rezension](/de/power-local-llm/open-notebook-review) — ein selbst gehostetes Notizbuch, das mit Docker läuft.",
          "[AnythingLLM-Rezension](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat mit eingebautem Vektorspeicher.",
          "[Lokale LLM-Wissensabfrage im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — der Kategorievergleich für Dokumenten-Chat und Retrieval."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "Test de better-vault : alternative open source à NotebookLM",
    "seoTitle": "better-vault : local seulement avec Ollama ou LM Studio",
    "intro": "better-vault est un carnet de recherche sous licence MIT pour macOS, Windows et Linux, qui répond à des questions sur vos sources avec citations et en tire des rapports, des fiches, des quiz et des présentations, avec un modèle d’IA que vous connectez. Ce test s’appuie sur le README, le site, la politique de confidentialité et la version v0.14.0 du 15 décembre 2026, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé better-vault.",
    "metaDescription": "better-vault garde vos carnets sur votre appareil, mais une clé cloud envoie des passages au fournisseur. Modèles locaux, forfaits, limites.",
    "twitterDescription": "better-vault garde vos carnets sur votre appareil, mais une clé cloud envoie des passages de sources au fournisseur. Modèles locaux, forfaits, limites.",
    "audience": "Les personnes qui veulent un carnet de type NotebookLM et doivent savoir où vont leurs documents selon le modèle choisi, combien coûtent les forfaits et quelles affirmations les sources laissent ouvertes.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test better-vault",
    "targetKeywords": [
      "test better-vault",
      "better-vault alternative notebooklm",
      "alternative open source notebooklm",
      "notebooklm ollama",
      "discuter avec ses documents modèle local",
      "better-vault application bureau"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault (version 0.14.0, publiée le 15 décembre 2026) est un carnet gratuit sous licence MIT, en application de bureau et en version web, qui répond à des questions sur vos sources avec citations, avec un modèle cloud via votre propre clé ou un modèle local via Ollama ou LM Studio.** Les affirmations sur better-vault proviennent du dépôt et du site du projet ; PromptQuorum ne l’a ni installé ni testé.",
    "quickAnswerTop": {
      "fr": {
        "question": "better-vault garde-t-il mes documents en local ?",
        "answer": "Les carnets sont stockés sur votre appareil, mais avec un modèle cloud chaque question envoie à ce fournisseur les passages pertinents de vos sources, selon la politique de confidentialité. D’après la FAQ du projet, les sources ne restent sur votre machine qu’avec Ollama ou LM Studio.",
        "bullets": [
          "Gratuit avec votre propre clé d’API ou un modèle local ; les forfaits Pro et Max ajoutent un modèle hébergé.",
          "Installeurs pour macOS (Apple silicon et Intel), Windows et Linux.",
          "Les outils du Studio produisent rapports, fiches, quiz, tableaux de données, cartes mentales et présentations.",
          "Aucun compte n’est nécessaire sans forfait."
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
        "label": "Avant d’installer better-vault",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que better-vault ?",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Confidentialité et usage du réseau",
        "anchor": "privacy"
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
            "text": "better-vault est un carnet open source qui répond à des questions sur vos documents avec citations et génère du matériel d’étude, avec un modèle que vous connectez."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez des PDF, des pages web ou des notes à un carnet, choisissez un modèle cloud ou local, puis discutez avec les sources ou en tirez des rapports, des fiches et des présentations."
          }
        ],
        "items": [
          "Maintenance : la version 0.14.0 est sortie le 15 décembre 2026 et le dépôt a été créé le 23 octobre 2026 ; le projet est donc actif mais jeune, et aucun avertissement de projet abandonné ne s’applique.",
          "Licence : MIT, selon le dépôt.",
          "Coût : l’application est gratuite ; les forfaits optionnels Pro et Max figurent sous Tarifs.",
          "Modèles : OpenAI, Anthropic, Google et d’autres avec votre clé, ou Ollama et LM Studio sur votre ordinateur.",
          "Auteur : maintenu par Khalid Abdi et des contributeurs, selon la politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni mesuré better-vault. Les affirmations ci-dessous sont celles du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer better-vault",
        "content": "**better-vault garde les carnets sur votre appareil, mais avec un modèle cloud chaque question envoie des passages de vos sources à ce fournisseur ; seuls Ollama ou LM Studio les gardent sur votre ordinateur.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : selon la [politique de confidentialité](https://www.better-vault.dev/privacy), les fournisseurs d’IA reçoivent votre question, les passages pertinents de vos sources et votre clé ; selon la [FAQ](https://www.better-vault.dev/docs/faq), les sources ne restent sur votre machine qu’avec Ollama ou LM Studio.",
          "Limite connue : avec un modèle local, le mode Web n’est pas disponible car il repose sur la recherche intégrée du fournisseur, selon le [guide des fournisseurs](https://www.better-vault.dev/docs/providers). Chaque fichier source peut atteindre 20 Mo.",
          "Prudence : les forfaits optionnels Pro et Max exigent un compte et envoient vos questions à Better Vault AI et des fichiers à Better Vault Cloud, selon la [politique de confidentialité](https://www.better-vault.dev/privacy) ; la voie gratuite n’exige aucun compte.",
          "Alternatives : [AI Notebook](/fr/power-local-llm/ai-notebook-review), [SurfSense](/fr/power-local-llm/surfsense-review) ou [Open Notebook](/fr/power-local-llm/open-notebook-review).",
          "Ce que cette page apporte : où vont vos données selon le modèle choisi, les limites des forfaits et les fichiers d’installation au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé better-vault."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "Qu’est-ce que better-vault ?",
        "content": [
          "**better-vault est un carnet de recherche : vous ajoutez des sources (PDF, pages web, notes, fichiers texte), puis vous discutez avec elles avec des réponses citées ou vous générez du matériel d’étude dans un Studio.** Le README le décrit ainsi : « An open-source, bring-your-own-model alternative to NotebookLM » ; il est maintenu par Khalid Abdi et des contributeurs sous licence MIT.",
          "Selon le README, le Studio produit rapports, fiches, quiz, tableaux de données, cartes mentales, présentations, infographies et un tableau blanc, avec des exports vers Word, Excel, PowerPoint, PDF et CSV notamment. Les aperçus audio exigent une clé ElevenLabs, selon la [page des tarifs](https://www.better-vault.dev/pricing). Le site est [better-vault.dev](https://www.better-vault.dev) et le code se trouve sur [better-vault/better-vault](https://github.com/better-vault/better-vault)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**better-vault se télécharge gratuitement pour macOS, Windows et Linux, et fonctionne aussi en application web ou depuis les sources.**"
        ],
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "macOS, Apple silicon",
            "Téléchargement": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "Système": "macOS, Intel",
            "Téléchargement": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "Système": "Windows 10 ou 11 (64 bits)",
            "Téléchargement": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "Système": "Linux x64, AppImage",
            "Téléchargement": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "Système": "Linux x64, deb",
            "Téléchargement": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "Système": "Linux arm64, AppImage",
            "Téléchargement": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "Système": "Politique de confidentialité",
            "Téléchargement": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "Selon le [guide de l’application de bureau](https://www.better-vault.dev/docs/desktop), l’application cherche des mises à jour et les installe au redémarrage. PromptQuorum n’a téléchargé aucun fichier."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Ce qu’il vous faut",
        "content": [
          "**Les installeurs ne listent que des systèmes d’exploitation ; les besoins matériels des modèles locaux dépendent d’Ollama ou de LM Studio et du modèle chargé.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Selon les sources": "macOS 12 Monterey ou plus récent"
          },
          {
            "Élément": "Windows",
            "Selon les sources": "Windows 10 ou 11, 64 bits"
          },
          {
            "Élément": "Linux",
            "Selon les sources": "64 bits ; Ubuntu 22.04 ou Debian 12 ou plus récent"
          },
          {
            "Élément": "Modèle",
            "Selon les sources": "Une clé d’API, un forfait Better Vault AI, ou Ollama ou LM Studio sur le même ordinateur"
          },
          {
            "Élément": "Fichiers sources",
            "Selon les sources": "Jusqu’à 20 Mo chacun ; PDF, Word, Excel, PowerPoint, EPUB, texte, pages web et vidéos YouTube"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs",
        "content": [
          "**L’application est gratuite avec votre propre clé d’API ou un modèle local ; Pro et Max sont des forfaits mensuels optionnels, facturés en dollars américains via Dodo Payments.**"
        ],
        "columns": [
          "Forfait",
          "Coût et contenu"
        ],
        "rows": [
          {
            "Forfait": "Free",
            "Coût et contenu": "$0 ; toutes les fonctions avec vos propres clés ou un modèle local ; aucun compte requis"
          },
          {
            "Forfait": "Pro",
            "Coût et contenu": "$4.99 par mois ; 1 250 crédits d’IA par mois, 20 Go de Better Vault Cloud, un modèle hébergé sans clé"
          },
          {
            "Forfait": "Max",
            "Coût et contenu": "$9.99 par mois ; 3 500 crédits d’IA par mois, 50 Go de Better Vault Cloud"
          },
          {
            "Forfait": "Usage supplémentaire",
            "Coût et contenu": "$2 pour 1 000 crédits, jusqu’à une limite que vous fixez"
          }
        ],
        "note": "Tarifs de la [page des tarifs](https://www.better-vault.dev/pricing) au 25 décembre 2026 ; les fournisseurs de modèles facturent leur usage séparément. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du README ou du site du projet ; aucun n’a été testé.**"
        ],
        "items": [
          "**Discussion citée.** Les réponses citent les passages dont elles viennent, et le mode Web permet aux modèles cloud de chercher avec la recherche intégrée de leur fournisseur.",
          "**Studio.** Rapports, fiches, quiz, tableaux de données, cartes mentales, présentations, infographies et un tableau blanc, avec des exports vers Word, Excel, PowerPoint, PDF, CSV et des formats d’image.",
          "**Choix du modèle.** OpenAI, Anthropic, Google et d’autres fournisseurs avec votre clé, ou des modèles locaux via Ollama et LM Studio.",
          "**Notes et agents.** Notes avec liens, graphe et canevas, et MCP pour des outils comme Claude Code, Cursor et Codex, selon la page des tarifs.",
          "**Langues.** Selon le README, l’interface existe en anglais et en arabe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**Selon sa politique de confidentialité, better-vault stocke carnets, discussions et clés d’API sur votre appareil et ne collecte rien, sans outil d’analyse, quand vous l’utilisez sans compte.** Les requêtes passent par l’API propre à l’application, qui tourne sur votre ordinateur dans l’application de bureau, et transmettent votre question et les passages pertinents des sources au fournisseur choisi.",
          "Avec un forfait Pro ou Max, la politique indique que le projet reçoit aussi votre e-mail, nom, identifiant, forfait et crédits, les questions envoyées à Better Vault AI (traitées via Anthropic), les fichiers placés dans Better Vault Cloud et, si la synchronisation est active, vos skills et plugins. L’application de bureau interroge GitHub pour les mises à jour ; GitHub reçoit alors votre adresse IP et la version de l’application."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a inspecté ni le trafic réseau ni le code source."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité des réponses.** Elle dépend du modèle choisi ; le projet ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.",
          "**Vitesse et matériel pour les modèles locaux.** Les sources n’en disent rien ; les deux dépendent d’Ollama ou de LM Studio et du modèle.",
          "**Signature des installeurs.** Les pages lues ne disent pas si les installeurs macOS et Windows sont signés ou notarisés.",
          "**Détails sur l’éditeur.** La politique nomme un mainteneur, pas une société ni un pays.",
          "**Assistance.** Le dépôt montrait un élément ouvert le 25 décembre 2026 ; la rapidité des réponses est inconnue."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[SurfSense](/fr/power-local-llm/surfsense-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Agent de bureau qui recherche et modifie des documents sur votre propre machine"
          },
          {
            "Application": "[AI Notebook](/fr/power-local-llm/ai-notebook-review)",
            "Plateformes": "macOS, Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Réponses sur vos documents avec citations ; peut garder les appels d’IA sur l’appareil via Ollama"
          },
          {
            "Application": "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            "Plateformes": "Windows, macOS, Linux (Docker)",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Application web auto-hébergée, lancée avec Docker"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Chat de documents avec base vectorielle intégrée"
          }
        ],
        "note": "Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser better-vault sans compte ?",
            "a": "Oui. La politique de confidentialité dit qu’un compte n’est requis que pour un forfait Pro ou Max, et l’application gratuite fonctionne avec votre clé ou un modèle local."
          },
          {
            "q": "Fonctionne-t-il avec un serveur de modèles sur un autre ordinateur ?",
            "a": "Selon le README, les modèles locaux fonctionnent quand better-vault tourne sur la même machine que le serveur de modèles."
          },
          {
            "q": "Peut-il lire des images ou des fichiers audio ?",
            "a": "La FAQ cite les documents, pages web et vidéos YouTube comme sources et place les images et l’audio sur la feuille de route."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "better-vault est un moyen récent, gratuit et sous licence MIT de discuter avec ses propres documents et de générer du matériel d’étude, avec des carnets gardés sur votre appareil et le choix entre modèles cloud et locaux. En revanche, une clé cloud envoie des passages de sources à ce fournisseur, le mode Web exige un modèle cloud, les forfaits optionnels apportent un compte et un modèle hébergé, et rien de son comportement n’a été testé ici. Il convient à qui veut un carnet de type NotebookLM et utilisera Ollama ou LM Studio pour des sources privées ; qui doit garder ses documents hors de tout serveur extérieur devrait vérifier le réglage du modèle avant de les ajouter."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README, licence et fonctions, consultés le 25 décembre 2026.",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — date de version et fichiers d’installation.",
          "[Politique de confidentialité](https://www.better-vault.dev/privacy) / [tarifs](https://www.better-vault.dev/pricing) / [FAQ](https://www.better-vault.dev/docs/faq) — traitement des données, forfaits et modèles locaux.",
          "[Guide des fournisseurs](https://www.better-vault.dev/docs/providers) / [guide de l’application de bureau](https://www.better-vault.dev/docs/desktop) / [page de téléchargement](https://www.better-vault.dev/download) — modèles, installeurs, mises à jour et prérequis."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’AI Notebook](/fr/power-local-llm/ai-notebook-review) — un carnet gratuit pour Mac et Windows qui peut utiliser Ollama.",
          "[Test de SurfSense](/fr/power-local-llm/surfsense-review) — un agent de bureau pour rechercher et modifier vos documents.",
          "[Test d’Open Notebook](/fr/power-local-llm/open-notebook-review) — un carnet auto-hébergé lancé avec Docker.",
          "[Test d’AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat de documents avec base vectorielle intégrée.",
          "[Récupération de connaissances avec des LLM locaux : comparatif](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — le comparatif de catégorie pour le chat de documents et la recherche."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "Reseña de better-vault: alternativa de código abierto a NotebookLM",
    "seoTitle": "better-vault es local solo con Ollama o LM Studio",
    "intro": "better-vault es un cuaderno de investigación con licencia MIT para macOS, Windows y Linux que responde preguntas sobre tus fuentes con citas y las convierte en informes, tarjetas, cuestionarios y presentaciones, con un modelo de IA que tú conectas. Esta reseña refleja el README, el sitio web, la política de privacidad y la versión v0.14.0 del 15 de diciembre de 2026, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado better-vault.",
    "metaDescription": "better-vault guarda tus cuadernos en el dispositivo, pero una clave en la nube envía pasajes de las fuentes al proveedor. Modelos locales y planes.",
    "twitterDescription": "better-vault guarda los cuadernos en tu dispositivo, pero una clave en la nube envía pasajes de las fuentes al proveedor. Modelos locales, planes y límites.",
    "audience": "Personas que quieren un cuaderno al estilo de NotebookLM y necesitan saber adónde van sus documentos según el modelo elegido, cuánto cuestan los planes y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña better-vault",
    "targetKeywords": [
      "reseña better-vault",
      "better-vault alternativa notebooklm",
      "alternativa open source notebooklm",
      "notebooklm ollama",
      "chatear con documentos modelo local",
      "better-vault aplicación de escritorio"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault (versión 0.14.0, publicada el 15 de diciembre de 2026) es un cuaderno gratuito con licencia MIT, de escritorio y web, que responde preguntas sobre tus fuentes con citas, con un modelo en la nube mediante tu propia clave o un modelo local mediante Ollama o LM Studio.** Lo que se dice sobre better-vault procede del repositorio y del sitio web del proyecto; PromptQuorum no lo ha instalado ni probado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿better-vault mantiene mis documentos en local?",
        "answer": "Los cuadernos se guardan en tu dispositivo, pero con un modelo en la nube cada pregunta envía a ese proveedor los pasajes relevantes de tus fuentes, según la política de privacidad. Según las preguntas frecuentes del proyecto, las fuentes solo permanecen en tu equipo con Ollama o LM Studio.",
        "bullets": [
          "Gratis con tu propia clave de API o un modelo local; los planes Pro y Max añaden un modelo alojado.",
          "Instaladores para macOS (Apple silicon e Intel), Windows y Linux.",
          "Las herramientas del Studio crean informes, tarjetas, cuestionarios, tablas de datos, mapas mentales y presentaciones.",
          "Sin plan no hace falta una cuenta."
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
        "label": "Antes de instalar better-vault",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es better-vault?",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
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
            "text": "better-vault es un cuaderno de código abierto que responde preguntas sobre tus documentos con citas y genera material de estudio, con un modelo que tú conectas."
          },
          {
            "type": "plain-terms",
            "text": "Añades PDF, páginas web o notas a un cuaderno, eliges un modelo en la nube o local, y chateas con las fuentes o generas informes, tarjetas y presentaciones a partir de ellas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.14.0 salió el 15 de diciembre de 2026 y el repositorio se creó el 23 de octubre de 2026, así que está activo pero es joven; no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: MIT, según el repositorio.",
          "Coste: la aplicación es gratuita; los planes opcionales Pro y Max figuran en Precios.",
          "Modelos: OpenAI, Anthropic, Google y otros con tu clave, u Ollama y LM Studio en tu equipo.",
          "Autoría: mantenido por Khalid Abdi y colaboradores, según la política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni medido better-vault. Las afirmaciones siguientes son del propio proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar better-vault",
        "content": "**better-vault guarda los cuadernos en tu dispositivo, pero con un modelo en la nube cada pregunta envía pasajes de tus fuentes a ese proveedor; solo Ollama o LM Studio las mantienen en tu equipo.**",
        "items": [
          "Lo que no muestra la instalación rápida: según la [política de privacidad](https://www.better-vault.dev/privacy), los proveedores de IA reciben tu pregunta, los pasajes relevantes de tus fuentes y tu clave; según las [preguntas frecuentes](https://www.better-vault.dev/docs/faq), las fuentes solo permanecen en tu equipo con Ollama o LM Studio.",
          "Límite conocido: con un modelo local, el modo Web no está disponible porque depende de la búsqueda integrada del proveedor, según la [guía de proveedores](https://www.better-vault.dev/docs/providers). Cada archivo de fuente puede pesar hasta 20 MB.",
          "Cuidado: los planes opcionales Pro y Max requieren una cuenta y envían tus preguntas a Better Vault AI y archivos a Better Vault Cloud, según la [política de privacidad](https://www.better-vault.dev/privacy); la vía gratuita no necesita cuenta.",
          "Alternativas: [AI Notebook](/es/power-local-llm/ai-notebook-review), [SurfSense](/es/power-local-llm/surfsense-review) u [Open Notebook](/es/power-local-llm/open-notebook-review).",
          "Lo que añade esta página: adónde van tus datos según el modelo elegido, los límites de los planes y los archivos de instalación en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado better-vault."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "¿Qué es better-vault?",
        "content": [
          "**better-vault es un cuaderno de investigación: añades fuentes como PDF, páginas web, notas y archivos de texto, y luego chateas con ellas con respuestas citadas o generas material de estudio en un Studio.** El README lo describe como «An open-source, bring-your-own-model alternative to NotebookLM»; lo mantienen Khalid Abdi y colaboradores con licencia MIT.",
          "Según el README, el Studio crea informes, tarjetas, cuestionarios, tablas de datos, mapas mentales, presentaciones, infografías y una pizarra, con exportaciones a Word, Excel, PowerPoint, PDF y CSV, entre otras. Los resúmenes de audio necesitan una clave de ElevenLabs, según la [página de precios](https://www.better-vault.dev/pricing). El sitio web es [better-vault.dev](https://www.better-vault.dev) y el código está en [better-vault/better-vault](https://github.com/better-vault/better-vault)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**better-vault se descarga gratis para macOS, Windows y Linux, y también funciona como aplicación web o desde el código fuente.**"
        ],
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "macOS, Apple silicon",
            "Descarga": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "Sistema": "macOS, Intel",
            "Descarga": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "Sistema": "Windows 10 u 11 (64 bits)",
            "Descarga": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "Sistema": "Linux x64, AppImage",
            "Descarga": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "Sistema": "Linux x64, deb",
            "Descarga": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "Sistema": "Linux arm64, AppImage",
            "Descarga": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "Sistema": "Política de privacidad",
            "Descarga": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "Según la [guía de escritorio](https://www.better-vault.dev/docs/desktop), la aplicación busca actualizaciones y las instala al reiniciar. PromptQuorum no descargó ningún archivo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Qué necesitas",
        "content": [
          "**Los instaladores solo indican sistemas operativos; el hardware que necesiten los modelos locales depende de Ollama o LM Studio y del modelo que cargues.**"
        ],
        "columns": [
          "Elemento",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Según las fuentes": "macOS 12 Monterey o posterior"
          },
          {
            "Elemento": "Windows",
            "Según las fuentes": "Windows 10 u 11, 64 bits"
          },
          {
            "Elemento": "Linux",
            "Según las fuentes": "64 bits; Ubuntu 22.04 o Debian 12 o posterior"
          },
          {
            "Elemento": "Modelo",
            "Según las fuentes": "Una clave de API, un plan de Better Vault AI, u Ollama o LM Studio en el mismo equipo"
          },
          {
            "Elemento": "Archivos de fuente",
            "Según las fuentes": "Hasta 20 MB cada uno; PDF, Word, Excel, PowerPoint, EPUB, texto, páginas web y vídeos de YouTube"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios",
        "content": [
          "**La aplicación es gratuita con tu propia clave de API o un modelo local; Pro y Max son planes mensuales opcionales, facturados en dólares estadounidenses mediante Dodo Payments.**"
        ],
        "columns": [
          "Plan",
          "Coste y contenido"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Coste y contenido": "$0; todas las funciones con tus propias claves o un modelo local; sin cuenta"
          },
          {
            "Plan": "Pro",
            "Coste y contenido": "$4.99 al mes; 1,250 créditos de IA al mes, 20 GB de Better Vault Cloud, un modelo alojado sin clave"
          },
          {
            "Plan": "Max",
            "Coste y contenido": "$9.99 al mes; 3,500 créditos de IA al mes, 50 GB de Better Vault Cloud"
          },
          {
            "Plan": "Uso adicional",
            "Coste y contenido": "$2 por cada 1,000 créditos, hasta un límite que fijas tú"
          }
        ],
        "note": "Precios según la [página de precios](https://www.better-vault.dev/pricing) el 25 de diciembre de 2026; los proveedores de modelos facturan su uso aparte. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto siguiente procede del README o del sitio web del proyecto; ninguno se ha probado.**"
        ],
        "items": [
          "**Chat con citas.** Las respuestas citan los pasajes de los que proceden, y el modo Web permite que los modelos en la nube busquen con la búsqueda integrada de su proveedor.",
          "**Studio.** Informes, tarjetas, cuestionarios, tablas de datos, mapas mentales, presentaciones, infografías y una pizarra, con exportaciones a Word, Excel, PowerPoint, PDF, CSV y formatos de imagen.",
          "**Elección de modelo.** OpenAI, Anthropic, Google y otros proveedores con tu clave, o modelos locales mediante Ollama y LM Studio.",
          "**Notas y agentes.** Notas con enlaces, grafo y lienzo, y MCP para herramientas como Claude Code, Cursor y Codex, según la página de precios.",
          "**Idiomas.** Según el README, la interfaz está en inglés y árabe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según su política de privacidad, better-vault guarda cuadernos, chats y claves de API en tu dispositivo y no recopila nada, sin analítica, cuando lo usas sin cuenta.** Las peticiones pasan por la API propia de la aplicación, que en la versión de escritorio se ejecuta en tu equipo, y reenvían tu pregunta y los pasajes relevantes de las fuentes al proveedor que elegiste.",
          "Con un plan Pro o Max, la política dice que el proyecto también recibe tu correo, nombre, nombre de usuario, plan y créditos, las preguntas que envías a Better Vault AI (respondidas mediante Anthropic), los archivos que subes a Better Vault Cloud y, con la sincronización activa, tus skills y plugins. La aplicación de escritorio consulta GitHub para buscar actualizaciones; GitHub recibe tu dirección IP y la versión de la aplicación."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de las respuestas.** Depende del modelo que elijas; el proyecto no publica pruebas de rendimiento y PromptQuorum no ejecutó ninguna tarea.",
          "**Velocidad y hardware con modelos locales.** Las fuentes no dicen nada; ambos dependen de Ollama o LM Studio y del modelo.",
          "**Firma de los instaladores.** Las páginas leídas no dicen si los instaladores de macOS y Windows están firmados o notarizados.",
          "**Datos de la empresa.** La política nombra a un responsable del mantenimiento, no a una empresa ni a un país.",
          "**Soporte.** El repositorio mostraba un elemento abierto el 25 de diciembre de 2026; se desconoce la rapidez de las respuestas."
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
            "App": "[SurfSense](/es/power-local-llm/surfsense-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente de escritorio que investiga y edita documentos en tu propio equipo"
          },
          {
            "App": "[AI Notebook](/es/power-local-llm/ai-notebook-review)",
            "Plataformas": "macOS, Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Respuestas sobre tus documentos con citas; puede mantener las llamadas de IA en el dispositivo con Ollama"
          },
          {
            "App": "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            "Plataformas": "Windows, macOS, Linux (Docker)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Aplicación web autoalojada que se ejecuta con Docker"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Chat con documentos con almacén vectorial integrado"
          }
        ],
        "note": "Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar better-vault sin cuenta?",
            "a": "Sí. La política de privacidad dice que solo hace falta una cuenta para un plan Pro o Max, y la aplicación gratuita funciona con tu clave o un modelo local."
          },
          {
            "q": "¿Funciona con un servidor de modelos en otro equipo?",
            "a": "Según el README, los modelos locales funcionan cuando better-vault se ejecuta en la misma máquina que el servidor de modelos."
          },
          {
            "q": "¿Puede leer imágenes o archivos de audio?",
            "a": "Las preguntas frecuentes citan documentos, páginas web y vídeos de YouTube como fuentes y sitúan las imágenes y el audio en la hoja de ruta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "better-vault es una forma joven, gratuita y con licencia MIT de chatear con tus propios documentos y generar material de estudio, con los cuadernos en tu dispositivo y a elegir entre modelos en la nube y locales. En contra, una clave en la nube envía pasajes de las fuentes a ese proveedor, el modo Web necesita un modelo en la nube, los planes opcionales traen una cuenta y un modelo alojado, y nada de su comportamiento se ha probado aquí. Encaja con quien quiere un cuaderno al estilo de NotebookLM y usará Ollama o LM Studio para fuentes privadas; quien deba mantener los documentos fuera de cualquier servidor externo debería confirmar el ajuste del modelo antes de añadirlos."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README, licencia y funciones, consultados el 25 de diciembre de 2026.",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — fecha de la versión y archivos de instalación.",
          "[Política de privacidad](https://www.better-vault.dev/privacy) / [precios](https://www.better-vault.dev/pricing) / [preguntas frecuentes](https://www.better-vault.dev/docs/faq) — tratamiento de datos, planes y modelos locales.",
          "[Guía de proveedores](https://www.better-vault.dev/docs/providers) / [guía de escritorio](https://www.better-vault.dev/docs/desktop) / [página de descarga](https://www.better-vault.dev/download) — modelos, instaladores, actualizaciones y requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de AI Notebook](/es/power-local-llm/ai-notebook-review) — un cuaderno gratuito para Mac y Windows que puede usar Ollama.",
          "[Reseña de SurfSense](/es/power-local-llm/surfsense-review) — un agente de escritorio para investigar y editar tus documentos.",
          "[Reseña de Open Notebook](/es/power-local-llm/open-notebook-review) — un cuaderno autoalojado que se ejecuta con Docker.",
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos con almacén vectorial integrado.",
          "[Recuperación de conocimiento con LLM locales: comparativa](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — la comparativa de la categoría de chat con documentos y recuperación."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "Análise do better-vault: alternativa de código aberto ao NotebookLM",
    "seoTitle": "O better-vault é local só com Ollama ou LM Studio",
    "intro": "O better-vault é um caderno de pesquisa com licença MIT para macOS, Windows e Linux que responde a perguntas sobre suas fontes com citações e as transforma em relatórios, flashcards, quizzes e apresentações, usando um modelo de IA que você conecta. Esta análise reflete o README, o site, a política de privacidade e a versão v0.14.0 de 15 de dezembro de 2026, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o better-vault.",
    "metaDescription": "O better-vault guarda os cadernos no seu dispositivo, mas uma chave de nuvem envia trechos das fontes ao provedor. Modelos locais, planos e limites.",
    "twitterDescription": "O better-vault guarda os cadernos no seu dispositivo, mas uma chave de nuvem envia trechos das fontes ao provedor. Modelos locais, planos e limites.",
    "audience": "Pessoas que querem um caderno no estilo do NotebookLM e precisam saber para onde vão seus documentos conforme o modelo escolhido, quanto custam os planos e quais afirmações as fontes deixam em aberto.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise better-vault",
    "targetKeywords": [
      "análise better-vault",
      "better-vault alternativa notebooklm",
      "alternativa open source notebooklm",
      "notebooklm ollama",
      "conversar com documentos modelo local",
      "better-vault aplicativo desktop"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O better-vault (versão 0.14.0, lançada em 15 de dezembro de 2026) é um caderno gratuito com licença MIT, para desktop e web, que responde a perguntas sobre suas fontes com citações, usando um modelo de nuvem com sua própria chave ou um modelo local via Ollama ou LM Studio.** O que se diz sobre o better-vault vem do repositório e do site do projeto; a PromptQuorum não o instalou nem o testou.",
    "quickAnswerTop": {
      "pt": {
        "question": "O better-vault mantém meus documentos locais?",
        "answer": "Os cadernos ficam no seu dispositivo, mas com um modelo de nuvem cada pergunta envia a esse provedor os trechos relevantes das suas fontes, segundo a política de privacidade. Segundo o FAQ do projeto, as fontes só ficam na sua máquina com Ollama ou LM Studio.",
        "bullets": [
          "Grátis com sua própria chave de API ou um modelo local; os planos Pro e Max acrescentam um modelo hospedado.",
          "Instaladores para macOS (Apple silicon e Intel), Windows e Linux.",
          "As ferramentas do Studio criam relatórios, flashcards, quizzes, tabelas de dados, mapas mentais e apresentações.",
          "Sem plano, não é preciso conta."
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
        "label": "Antes de instalar o better-vault",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o better-vault?",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Preços",
        "anchor": "pricing"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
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
            "text": "O better-vault é um caderno de código aberto que responde a perguntas sobre seus documentos com citações e gera material de estudo, com um modelo que você conecta."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona PDFs, páginas web ou notas a um caderno, escolhe um modelo de nuvem ou local e conversa com as fontes ou gera relatórios, flashcards e apresentações a partir delas."
          }
        ],
        "items": [
          "Manutenção: a versão 0.14.0 saiu em 15 de dezembro de 2026 e o repositório foi criado em 23 de outubro de 2026, então está ativo, mas é jovem; nenhum aviso de projeto parado se aplica.",
          "Licença: MIT, segundo o repositório.",
          "Custo: o aplicativo é gratuito; os planos opcionais Pro e Max aparecem em Preços.",
          "Modelos: OpenAI, Anthropic, Google e outros com sua chave, ou Ollama e LM Studio no seu computador.",
          "Autoria: mantido por Khalid Abdi e colaboradores, segundo a política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem mediu o better-vault. As afirmações abaixo são do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o better-vault",
        "content": "**O better-vault guarda os cadernos no seu dispositivo, mas com um modelo de nuvem cada pergunta envia trechos das suas fontes a esse provedor; só Ollama ou LM Studio os mantêm no seu computador.**",
        "items": [
          "O que a instalação rápida não mostra: segundo a [política de privacidade](https://www.better-vault.dev/privacy), os provedores de IA recebem sua pergunta, os trechos relevantes das suas fontes e sua chave; segundo o [FAQ](https://www.better-vault.dev/docs/faq), as fontes só ficam na sua máquina com Ollama ou LM Studio.",
          "Limite conhecido: com um modelo local, o modo Web não está disponível porque depende da busca integrada do provedor, segundo o [guia de provedores](https://www.better-vault.dev/docs/providers). Cada arquivo de fonte pode ter até 20 MB.",
          "Cuidado: os planos opcionais Pro e Max exigem uma conta e enviam suas perguntas ao Better Vault AI e arquivos ao Better Vault Cloud, segundo a [política de privacidade](https://www.better-vault.dev/privacy); o caminho gratuito não precisa de conta.",
          "Alternativas: [AI Notebook](/pt/power-local-llm/ai-notebook-review), [SurfSense](/pt/power-local-llm/surfsense-review) ou [Open Notebook](/pt/power-local-llm/open-notebook-review).",
          "O que esta página acrescenta: para onde vão seus dados conforme o modelo escolhido, os limites dos planos e os arquivos de instalação em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o better-vault."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "O que é o better-vault?",
        "content": [
          "**O better-vault é um caderno de pesquisa: você adiciona fontes como PDFs, páginas web, notas e arquivos de texto e depois conversa com elas com respostas citadas ou gera material de estudo em um Studio.** O README o descreve como “An open-source, bring-your-own-model alternative to NotebookLM”; ele é mantido por Khalid Abdi e colaboradores sob a licença MIT.",
          "Segundo o README, o Studio cria relatórios, flashcards, quizzes, tabelas de dados, mapas mentais, apresentações, infográficos e um quadro branco, com exportações para Word, Excel, PowerPoint, PDF e CSV, entre outras. Os resumos em áudio precisam de uma chave da ElevenLabs, segundo a [página de preços](https://www.better-vault.dev/pricing). O site é [better-vault.dev](https://www.better-vault.dev) e o código está em [better-vault/better-vault](https://github.com/better-vault/better-vault)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O better-vault é um download gratuito para macOS, Windows e Linux e também roda como aplicativo web ou a partir do código-fonte.**"
        ],
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "macOS, Apple silicon",
            "Download": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "Sistema": "macOS, Intel",
            "Download": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "Sistema": "Windows 10 ou 11 (64 bits)",
            "Download": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "Sistema": "Linux x64, AppImage",
            "Download": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "Sistema": "Linux x64, deb",
            "Download": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "Sistema": "Linux arm64, AppImage",
            "Download": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "Sistema": "Site",
            "Download": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "Sistema": "Política de privacidade",
            "Download": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "Segundo o [guia do aplicativo desktop](https://www.better-vault.dev/docs/desktop), o aplicativo procura atualizações e as instala ao reiniciar. A PromptQuorum não baixou nenhum arquivo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "O que você precisa",
        "content": [
          "**Os instaladores listam apenas sistemas operacionais; o hardware necessário para modelos locais depende do Ollama ou do LM Studio e do modelo carregado.**"
        ],
        "columns": [
          "Item",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Segundo as fontes": "macOS 12 Monterey ou posterior"
          },
          {
            "Item": "Windows",
            "Segundo as fontes": "Windows 10 ou 11, 64 bits"
          },
          {
            "Item": "Linux",
            "Segundo as fontes": "64 bits; Ubuntu 22.04 ou Debian 12 ou posterior"
          },
          {
            "Item": "Modelo",
            "Segundo as fontes": "Uma chave de API, um plano do Better Vault AI, ou Ollama ou LM Studio no mesmo computador"
          },
          {
            "Item": "Arquivos de fonte",
            "Segundo as fontes": "Até 20 MB cada; PDF, Word, Excel, PowerPoint, EPUB, texto, páginas web e vídeos do YouTube"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços",
        "content": [
          "**O aplicativo é gratuito com sua própria chave de API ou um modelo local; Pro e Max são planos mensais opcionais, cobrados em dólares americanos pela Dodo Payments.**"
        ],
        "columns": [
          "Plano",
          "Custo e conteúdo"
        ],
        "rows": [
          {
            "Plano": "Free",
            "Custo e conteúdo": "$0; todos os recursos com suas próprias chaves ou um modelo local; sem conta"
          },
          {
            "Plano": "Pro",
            "Custo e conteúdo": "$4.99 por mês; 1.250 créditos de IA por mês, 20 GB de Better Vault Cloud, um modelo hospedado sem chave"
          },
          {
            "Plano": "Max",
            "Custo e conteúdo": "$9.99 por mês; 3.500 créditos de IA por mês, 50 GB de Better Vault Cloud"
          },
          {
            "Plano": "Uso extra",
            "Custo e conteúdo": "$2 por 1.000 créditos, até um limite que você define"
          }
        ],
        "note": "Preços conforme a [página de preços](https://www.better-vault.dev/pricing) em 25 de dezembro de 2026; os provedores de modelos cobram seu uso separadamente. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do README ou do site do projeto; nenhum foi testado.**"
        ],
        "items": [
          "**Chat com citações.** As respostas citam os trechos de onde vêm, e o modo Web permite que modelos de nuvem pesquisem com a busca integrada do provedor.",
          "**Studio.** Relatórios, flashcards, quizzes, tabelas de dados, mapas mentais, apresentações, infográficos e um quadro branco, com exportações para Word, Excel, PowerPoint, PDF, CSV e formatos de imagem.",
          "**Escolha do modelo.** OpenAI, Anthropic, Google e outros provedores com sua chave, ou modelos locais via Ollama e LM Studio.",
          "**Notas e agentes.** Notas com links, grafo e canvas, e MCP para ferramentas como Claude Code, Cursor e Codex, segundo a página de preços.",
          "**Idiomas.** Segundo o README, a interface vem em inglês e árabe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo sua política de privacidade, o better-vault guarda cadernos, chats e chaves de API no seu dispositivo e não coleta nada, sem analytics, quando usado sem conta.** As requisições passam pela API própria do aplicativo, que no desktop roda no seu computador, e encaminham sua pergunta e os trechos relevantes das fontes ao provedor escolhido.",
          "Com um plano Pro ou Max, a política diz que o projeto também recebe seu e-mail, nome, nome de usuário, plano e créditos, as perguntas enviadas ao Better Vault AI (respondidas via Anthropic), arquivos colocados no Better Vault Cloud e, com a sincronização ativa, seus skills e plugins. O aplicativo desktop consulta o GitHub para atualizações; o GitHub recebe seu endereço IP e a versão do aplicativo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do projeto. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade das respostas.** Depende do modelo escolhido; o projeto não publica benchmarks e a PromptQuorum não executou nenhuma tarefa.",
          "**Velocidade e hardware com modelos locais.** As fontes não dizem nada; ambos dependem do Ollama ou do LM Studio e do modelo.",
          "**Assinatura dos instaladores.** As páginas lidas não dizem se os instaladores de macOS e Windows são assinados ou notarizados.",
          "**Dados da empresa.** A política cita um mantenedor, não uma empresa nem um país.",
          "**Suporte.** O repositório mostrava um item aberto em 25 de dezembro de 2026; não se sabe a rapidez das respostas."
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
            "App": "[SurfSense](/pt/power-local-llm/surfsense-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Agente desktop que pesquisa e edita documentos na sua própria máquina"
          },
          {
            "App": "[AI Notebook](/pt/power-local-llm/ai-notebook-review)",
            "Plataformas": "macOS, Windows",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Respostas sobre seus documentos com citações; pode manter as chamadas de IA no dispositivo via Ollama"
          },
          {
            "App": "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            "Plataformas": "Windows, macOS, Linux (Docker)",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Aplicativo web auto-hospedado que roda com Docker"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Chat com documentos com armazenamento vetorial integrado"
          }
        ],
        "note": "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o better-vault sem conta?",
            "a": "Sim. A política de privacidade diz que uma conta só é necessária para um plano Pro ou Max, e o aplicativo gratuito funciona com sua chave ou um modelo local."
          },
          {
            "q": "Funciona com um servidor de modelos em outro computador?",
            "a": "Segundo o README, os modelos locais funcionam quando o better-vault roda na mesma máquina que o servidor de modelos."
          },
          {
            "q": "Ele lê imagens ou arquivos de áudio?",
            "a": "O FAQ cita documentos, páginas web e vídeos do YouTube como fontes e coloca imagens e áudio no roteiro."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O better-vault é uma forma jovem, gratuita e com licença MIT de conversar com seus próprios documentos e gerar material de estudo, com cadernos no seu dispositivo e a escolha entre modelos de nuvem e locais. Em contrapartida, uma chave de nuvem envia trechos das fontes a esse provedor, o modo Web precisa de um modelo de nuvem, os planos opcionais trazem uma conta e um modelo hospedado, e nada do seu comportamento foi testado aqui. Serve a quem quer um caderno no estilo do NotebookLM e usará Ollama ou LM Studio para fontes privadas; quem precisa manter documentos fora de qualquer servidor externo deve confirmar a configuração do modelo antes de adicioná-los."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README, licença e recursos, consultados em 25 de dezembro de 2026.",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — data da versão e arquivos de instalação.",
          "[Política de privacidade](https://www.better-vault.dev/privacy) / [preços](https://www.better-vault.dev/pricing) / [FAQ](https://www.better-vault.dev/docs/faq) — tratamento de dados, planos e modelos locais.",
          "[Guia de provedores](https://www.better-vault.dev/docs/providers) / [guia do aplicativo desktop](https://www.better-vault.dev/docs/desktop) / [página de download](https://www.better-vault.dev/download) — modelos, instaladores, atualizações e requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do AI Notebook](/pt/power-local-llm/ai-notebook-review) — um caderno gratuito para Mac e Windows que pode usar Ollama.",
          "[Análise do SurfSense](/pt/power-local-llm/surfsense-review) — um agente desktop para pesquisar e editar seus documentos.",
          "[Análise do Open Notebook](/pt/power-local-llm/open-notebook-review) — um caderno auto-hospedado que roda com Docker.",
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos com armazenamento vetorial integrado.",
          "[Recuperação de conhecimento com LLMs locais comparada](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — a comparação da categoria de chat com documentos e recuperação."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "better-vaultレビュー：NotebookLMのオープンソース代替",
    "seoTitle": "better-vaultはOllama使用時のみローカル完結",
    "intro": "better-vaultは、macOS・Windows・Linux向けのMITライセンスのリサーチノートです。ソースへの質問に引用付きで答え、レポート、フラッシュカード、クイズ、スライドを作れます。使うAIモデルは自分で接続します。このレビューは、README、ウェブサイト、プライバシーポリシー、2026年12月15日のv0.14.0リリースを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "better-vaultはノートを端末内に保存しますが、クラウドのキーを使うとソースの一部が提供元に送られます。ローカルモデル、インストーラー、料金プラン、制限を整理しました。",
    "twitterDescription": "better-vaultのノートは端末内に保存されますが、クラウドのキーを使うとソースの一部が提供元に送られます。ローカルモデルと料金。",
    "audience": "NotebookLM風のノートを探していて、モデルの選び方によって文書がどこへ送られるか、プランの料金、情報源が未確認のままにしている点を知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "better-vault レビュー",
    "targetKeywords": [
      "better-vault レビュー",
      "better-vault NotebookLM 代替",
      "NotebookLM オープンソース 代替",
      "NotebookLM Ollama",
      "ドキュメントとチャット ローカルモデル",
      "better-vault デスクトップアプリ"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault（バージョン0.14.0、2026年12月15日公開）は、ソースへの質問に引用付きで答える、無料でMITライセンスのデスクトップ／Web向けノートで、自分のキーによるクラウドモデルか、OllamaまたはLM Studio経由のローカルモデルを使います。** better-vaultに関する記述はプロジェクトのリポジトリとウェブサイトに基づいており、PromptQuorumはインストールもテストもしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "better-vaultは文書をローカルに保てますか？",
        "answer": "ノートは端末内に保存されますが、クラウドモデルを使うと、質問のたびにソースの関連部分がその提供元に送られます（プライバシーポリシーによる）。プロジェクトのFAQによると、ソースが自分のマシンにとどまるのはOllamaまたはLM Studioを使う場合だけです。",
        "bullets": [
          "自分のAPIキーまたはローカルモデルなら無料で、ProとMaxのプランではホスト型モデルが加わります。",
          "macOS（Apple siliconとIntel）、Windows、Linux向けのインストーラーがあります。",
          "Studioのツールでレポート、フラッシュカード、クイズ、データ表、マインドマップ、スライドを作成します。",
          "プランを使わなければアカウントは不要です。"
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
        "label": "better-vaultをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "better-vaultとは",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "プライバシーとネットワーク利用",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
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
            "text": "better-vaultは、文書への質問に引用付きで答え、学習資料を生成する、接続したモデルで動くオープンソースのノートです。"
          },
          {
            "type": "plain-terms",
            "text": "PDF、Webページ、メモをノートに追加し、クラウドかローカルのモデルを選んで、ソースとチャットしたり、そこからレポート、フラッシュカード、スライドを作ったりします。"
          }
        ],
        "items": [
          "メンテナンス：バージョン0.14.0は2026年12月15日に公開され、リポジトリは2026年10月23日に作成されました。活発ですが新しいプロジェクトで、放置プロジェクトの警告は付きません。",
          "ライセンス：リポジトリによるとMIT。",
          "費用：アプリは無料で、任意のProとMaxのプランは「料金」にあります。",
          "モデル：自分のキーでOpenAI、Anthropic、Googleなど、またはパソコン上のOllamaとLM Studio。",
          "作者：プライバシーポリシーによると、Khalid Abdi氏とコントリビューターが保守しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはbetter-vaultをインストール、テスト、ベンチマークしていません。以下の記述はプロジェクト側の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "better-vaultをインストールする前に",
        "content": "**better-vaultはノートを端末内に保存しますが、クラウドモデルでは質問のたびにソースの一部がその提供元に送られ、自分のパソコンにとどまるのはOllamaまたはLM Studioの場合だけです。**",
        "items": [
          "かんたん導入では分からないこと：[プライバシーポリシー](https://www.better-vault.dev/privacy)によると、AIプロバイダーは質問、ソースの関連部分、キーを受け取ります。[FAQ](https://www.better-vault.dev/docs/faq)によると、ソースが手元にとどまるのはOllamaまたはLM Studioの場合だけです。",
          "既知の制限：ローカルモデルではWebモードは使えません。プロバイダー内蔵の検索に依存するためです（[プロバイダーガイド](https://www.better-vault.dev/docs/providers)より）。ソースファイルは1つにつき20 MBまでです。",
          "注意点：任意のProとMaxのプランにはアカウントが必要で、[プライバシーポリシー](https://www.better-vault.dev/privacy)によると質問はBetter Vault AIへ、ファイルはBetter Vault Cloudへ送られます。無料の方法ではアカウントは不要です。",
          "代替候補：[AI Notebook](/ja/power-local-llm/ai-notebook-review)、[SurfSense](/ja/power-local-llm/surfsense-review)、[Open Notebook](/ja/power-local-llm/open-notebook-review)。",
          "このページで分かること：モデルの選び方ごとのデータの行き先、プランの制限、インストールファイルをまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはbetter-vaultをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "better-vaultとは",
        "content": [
          "**better-vaultはリサーチ用のノートで、PDF、Webページ、メモ、テキストファイルなどのソースを追加し、引用付きの回答でチャットしたり、Studioで学習資料を生成したりします。** READMEは「An open-source, bring-your-own-model alternative to NotebookLM」と説明しており、Khalid Abdi氏とコントリビューターがMITライセンスで保守しています。",
          "READMEによると、Studioはレポート、フラッシュカード、クイズ、データ表、マインドマップ、スライド、インフォグラフィック、ホワイトボードを作り、Word、Excel、PowerPoint、PDF、CSVなどに書き出せます。音声の概要にはElevenLabsのキーが必要です（[料金ページ](https://www.better-vault.dev/pricing)より）。ウェブサイトは[better-vault.dev](https://www.better-vault.dev)、コードは[better-vault/better-vault](https://github.com/better-vault/better-vault)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**better-vaultはmacOS、Windows、Linux向けの無料ダウンロードで、Webアプリやソースからの実行もできます。**"
        ],
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
          {
            "システム": "macOS、Apple silicon",
            "ダウンロード": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "システム": "macOS、Intel",
            "ダウンロード": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "システム": "Windows 10または11（64ビット）",
            "ダウンロード": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "システム": "Linux x64、AppImage",
            "ダウンロード": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "システム": "Linux x64、deb",
            "ダウンロード": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "システム": "Linux arm64、AppImage",
            "ダウンロード": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "システム": "ウェブサイト",
            "ダウンロード": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "システム": "プライバシーポリシー",
            "ダウンロード": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "[デスクトップガイド](https://www.better-vault.dev/docs/desktop)によると、アプリは更新を確認し、再起動時にインストールします。PromptQuorumはどのファイルもダウンロードしていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**インストーラーに記載があるのはOSだけで、ローカルモデルに必要なハードウェアはOllamaまたはLM Studioと読み込むモデルで決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "macOS",
            "情報源の記載": "macOS 12 Monterey以降"
          },
          {
            "項目": "Windows",
            "情報源の記載": "Windows 10または11、64ビット"
          },
          {
            "項目": "Linux",
            "情報源の記載": "64ビット。Ubuntu 22.04またはDebian 12以降"
          },
          {
            "項目": "モデル",
            "情報源の記載": "APIキー、Better Vault AIのプラン、または同じパソコン上のOllamaかLM Studio"
          },
          {
            "項目": "ソースファイル",
            "情報源の記載": "1つにつき20 MBまで。PDF、Word、Excel、PowerPoint、EPUB、テキスト、Webページ、YouTube動画"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "料金",
        "content": [
          "**アプリは自分のAPIキーまたはローカルモデルなら無料で、ProとMaxは任意の月額プランです。料金は米ドルで、Dodo Paymentsを通じて請求されます。**"
        ],
        "columns": [
          "プラン",
          "費用と内容"
        ],
        "rows": [
          {
            "プラン": "Free",
            "費用と内容": "$0。自分のキーまたはローカルモデルで全機能を利用でき、アカウント不要"
          },
          {
            "プラン": "Pro",
            "費用と内容": "月額$4.99。AIクレジット月1,250、Better Vault Cloud 20 GB、キー不要のホスト型モデル"
          },
          {
            "プラン": "Max",
            "費用と内容": "月額$9.99。AIクレジット月3,500、Better Vault Cloud 50 GB"
          },
          {
            "プラン": "追加利用",
            "費用と内容": "1,000クレジットあたり$2、自分で決めた上限まで"
          }
        ],
        "note": "[料金ページ](https://www.better-vault.dev/pricing)の2026年12月25日時点の記載です。モデルの提供元は利用分を別に請求します。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてREADMEまたはプロジェクトのウェブサイトの記載で、テストはしていません。**"
        ],
        "items": [
          "**引用付きチャット。** 回答は出典の箇所を引用し、Webモードではクラウドモデルが提供元内蔵の検索を使えます。",
          "**Studio。** レポート、フラッシュカード、クイズ、データ表、マインドマップ、スライド、インフォグラフィック、ホワイトボードを作り、Word、Excel、PowerPoint、PDF、CSV、画像形式に書き出せます。",
          "**モデルの選択。** 自分のキーでOpenAI、Anthropic、Googleなど、またはOllamaとLM Studio経由のローカルモデル。",
          "**ノートとエージェント。** リンク、グラフ、キャンバス付きのノートと、Claude Code、Cursor、Codexなど向けのMCP（料金ページによる）。",
          "**言語。** READMEによると、画面は英語とアラビア語です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**プライバシーポリシーによると、better-vaultはノート、チャット、APIキーを端末内に保存し、アカウントなしで使う場合は何も収集せず、分析ツールもありません。** リクエストはアプリ自身のAPIを通り（デスクトップ版ではパソコン上で動作）、質問とソースの関連部分を選んだプロバイダーへ転送します。",
          "ProまたはMaxのプランでは、ポリシーによると、メールアドレス、氏名、ユーザー名、プラン、クレジット、Better Vault AIへの質問（Anthropic経由で回答）、Better Vault Cloudに置いたファイル、同期がオンの間はスキルとプラグインもプロジェクトが受け取ります。デスクトップ版は更新確認のためGitHubに接続し、GitHubはIPアドレスとアプリのバージョンを受け取ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクト側の説明です。PromptQuorumはネットワーク通信もソースコードも検査していません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**回答の質。** 選ぶモデルで決まります。プロジェクトはベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。",
          "**ローカルモデルの速度とハードウェア。** 情報源に記載はなく、OllamaやLM Studioとモデルで決まります。",
          "**インストーラーの署名。** 読んだページには、macOSとWindowsのインストーラーが署名・公証されているかの記載がありません。",
          "**運営者の情報。** ポリシーが挙げるのはメンテナーで、企業や国ではありません。",
          "**サポート。** 2026年12月25日時点でリポジトリには未解決の項目が1件あり、返信の早さは不明です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[SurfSense](/ja/power-local-llm/surfsense-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "自分のマシン上で文書を調査・編集するデスクトップエージェント"
          },
          {
            "アプリ": "[AI Notebook](/ja/power-local-llm/ai-notebook-review)",
            "対応プラットフォーム": "macOS、Windows",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "文書への質問に引用付きで回答。Ollama経由でAI呼び出しを端末内に保てる"
          },
          {
            "アプリ": "[Open Notebook](/ja/power-local-llm/open-notebook-review)",
            "対応プラットフォーム": "Windows、macOS、Linux（Docker）",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Dockerで動かすセルフホスト型のWebアプリ"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "内蔵ベクトルストアを持つ文書チャット"
          }
        ],
        "note": "競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "アカウントなしでbetter-vaultを使えますか？",
            "a": "はい。プライバシーポリシーによると、アカウントが必要なのはProまたはMaxのプランだけで、無料アプリは自分のキーまたはローカルモデルで動きます。"
          },
          {
            "q": "別のパソコン上のモデルサーバーでも動きますか？",
            "a": "READMEによると、ローカルモデルが動くのは、better-vaultがモデルサーバーと同じマシンで動いている場合です。"
          },
          {
            "q": "画像や音声ファイルは読めますか？",
            "a": "FAQはソースとして文書、Webページ、YouTube動画を挙げ、画像と音声はロードマップに置いています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "better-vaultは、自分の文書とチャットして学習資料を作れる、新しい無料のMITライセンスの手段で、ノートは端末内に保たれ、クラウドとローカルのモデルを選べます。一方で、クラウドのキーを使うとソースの一部がその提供元に送られ、Webモードにはクラウドモデルが必要で、任意のプランにはアカウントとホスト型モデルが伴い、挙動はここではテストしていません。NotebookLM風のノートが欲しく、非公開のソースにはOllamaかLM Studioを使う人に向いています。文書をあらゆる外部サーバーに出せない人は、追加する前にモデル設定を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README、ライセンス、機能（2026年12月25日確認）。",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — リリース日とインストーラーファイル。",
          "[プライバシーポリシー](https://www.better-vault.dev/privacy) / [料金](https://www.better-vault.dev/pricing) / [FAQ](https://www.better-vault.dev/docs/faq) — データの扱い、プラン、ローカルモデル。",
          "[プロバイダーガイド](https://www.better-vault.dev/docs/providers) / [デスクトップガイド](https://www.better-vault.dev/docs/desktop) / [ダウンロードページ](https://www.better-vault.dev/download) — モデル、インストーラー、更新、要件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AI Notebookレビュー](/ja/power-local-llm/ai-notebook-review) — Ollamaを使える、MacとWindows向けの無料ノート。",
          "[SurfSenseレビュー](/ja/power-local-llm/surfsense-review) — 文書を調査・編集するデスクトップエージェント。",
          "[Open Notebookレビュー](/ja/power-local-llm/open-notebook-review) — Dockerで動かすセルフホスト型ノート。",
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — 内蔵ベクトルストアを持つ文書チャット。",
          "[ローカルLLMの知識検索比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — 文書チャットと検索のカテゴリ比較。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "better-vault 评测：NotebookLM 的开源替代品",
    "seoTitle": "better-vault：仅 Ollama 时才完全本地",
    "intro": "better-vault 是一款适用于 macOS、Windows 和 Linux、采用 MIT 许可证的研究笔记本，可基于你的资料来源回答问题并附上引用，还能生成报告、闪卡、测验和幻灯片，使用你自己接入的 AI 模型。本评测依据项目的 README、网站、隐私政策和 2026 年 12 月 15 日的 v0.14.0 版本，于 2026 年 12 月 25 日核对；PromptQuorum 没有安装或测试过 better-vault。",
    "metaDescription": "better-vault 把笔记本保存在你的设备上，但使用云端密钥时会把来源片段发给该提供商。本地模型、安装包、套餐与限制，以及来源尚未证实的内容。",
    "twitterDescription": "better-vault 把笔记本保存在你的设备上，但使用云端密钥时会把来源片段发给该提供商。本地模型、套餐与限制。",
    "audience": "想要类似 NotebookLM 的笔记本，并需要了解不同模型选择下文档会发往何处、套餐价格，以及哪些说法来源未能证实的人。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "better-vault 评测",
    "targetKeywords": [
      "better-vault 评测",
      "better-vault notebooklm 替代",
      "开源 notebooklm 替代",
      "notebooklm ollama",
      "与文档对话 本地模型",
      "better-vault 桌面应用"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault（版本 0.14.0，2026 年 12 月 15 日发布）是一款免费、采用 MIT 许可证的桌面和网页笔记本，可基于你的资料来源回答问题并附上引用，既可通过自己的密钥使用云端模型，也可通过 Ollama 或 LM Studio 使用本地模型。** 关于 better-vault 的说法来自项目的仓库和网站；PromptQuorum 没有安装或测试过它。",
    "quickAnswerTop": {
      "zh": {
        "question": "better-vault 会把我的文档留在本地吗？",
        "answer": "笔记本保存在你的设备上，但使用云端模型时，每次提问都会把资料中的相关片段发给该提供商（隐私政策所述）。据项目的常见问题，只有使用 Ollama 或 LM Studio 时，资料才会留在你的机器上。",
        "bullets": [
          "使用自己的 API 密钥或本地模型时免费；Pro 和 Max 套餐增加托管模型。",
          "提供 macOS（Apple silicon 和 Intel）、Windows 和 Linux 的安装包。",
          "Studio 工具可生成报告、闪卡、测验、数据表、思维导图和幻灯片。",
          "不订阅套餐则无需账号。"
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
        "label": "安装 better-vault 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "better-vault 是什么？",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "隐私与网络使用",
        "anchor": "privacy"
      },
      {
        "label": "我们未能核实的内容",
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
            "text": "better-vault 是一款开源笔记本，可基于你的文档回答问题并附上引用，还能生成学习材料，使用你接入的模型。"
          },
          {
            "type": "plain-terms",
            "text": "你把 PDF、网页或笔记添加到笔记本，选择云端或本地模型，然后与资料对话，或从中生成报告、闪卡和幻灯片。"
          }
        ],
        "items": [
          "维护情况：版本 0.14.0 发布于 2026 年 12 月 15 日，仓库创建于 2026 年 10 月 23 日，项目活跃但较新，因此不适用“项目停更”警告。",
          "许可证：根据仓库为 MIT。",
          "费用：应用免费；可选的 Pro 和 Max 套餐见“价格”。",
          "模型：用自己的密钥使用 OpenAI、Anthropic、Google 等，或使用你电脑上的 Ollama 和 LM Studio。",
          "作者：据隐私政策，由 Khalid Abdi 和贡献者维护。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、测试或评测过 better-vault。以下说法均来自项目自身。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 better-vault 之前",
        "content": "**better-vault 把笔记本保存在你的设备上，但使用云端模型时，每次提问都会把资料片段发给该提供商；只有 Ollama 或 LM Studio 才会让它们留在你的电脑上。**",
        "items": [
          "快速安装看不出来的是：根据[隐私政策](https://www.better-vault.dev/privacy)，AI 提供商会收到你的问题、资料中的相关片段和你的密钥；根据[常见问题](https://www.better-vault.dev/docs/faq)，只有使用 Ollama 或 LM Studio 时，资料才会留在你的机器上。",
          "已知限制：使用本地模型时无法使用 Web 模式，因为它依赖提供商内置的搜索，见[提供商指南](https://www.better-vault.dev/docs/providers)。每个资料文件最大 20 MB。",
          "需要谨慎：根据[隐私政策](https://www.better-vault.dev/privacy)，可选的 Pro 和 Max 套餐需要账号，并会把你的提问发给 Better Vault AI、把文件发给 Better Vault Cloud；免费方式无需账号。",
          "替代方案：[AI Notebook](/zh/power-local-llm/ai-notebook-review)、[SurfSense](/zh/power-local-llm/surfsense-review)或 [Open Notebook](/zh/power-local-llm/open-notebook-review)。",
          "本页补充的内容：不同模型选择下数据的去向、套餐限制和安装文件，集中在一处。"
        ],
        "note": "2026 年 12 月 25 日阅读；PromptQuorum 没有安装或测试过 better-vault。"
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "better-vault 是什么？",
        "content": [
          "**better-vault 是一款研究笔记本：你添加 PDF、网页、笔记和文本文件等资料，然后用带引用的回答与它们对话，或在 Studio 中生成学习材料。** README 称其为“An open-source, bring-your-own-model alternative to NotebookLM”；由 Khalid Abdi 和贡献者以 MIT 许可证维护。",
          "根据 README，Studio 可生成报告、闪卡、测验、数据表、思维导图、幻灯片、信息图和白板，并导出为 Word、Excel、PowerPoint、PDF、CSV 等格式。音频概览需要 ElevenLabs 密钥（见[价格页面](https://www.better-vault.dev/pricing)）。网站是 [better-vault.dev](https://www.better-vault.dev)，代码在 [better-vault/better-vault](https://github.com/better-vault/better-vault)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**better-vault 可免费下载用于 macOS、Windows 和 Linux，也可作为网页应用或从源码运行。**"
        ],
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "macOS，Apple silicon",
            "下载": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "系统": "macOS，Intel",
            "下载": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "系统": "Windows 10 或 11（64 位）",
            "下载": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "系统": "Linux x64，AppImage",
            "下载": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "系统": "Linux x64，deb",
            "下载": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "系统": "Linux arm64，AppImage",
            "下载": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "系统": "官方网站",
            "下载": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "系统": "隐私政策",
            "下载": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "系统": "源代码",
            "下载": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "根据[桌面版指南](https://www.better-vault.dev/docs/desktop)，应用会检查更新并在重启时安装。PromptQuorum 没有下载任何文件。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**安装包只列出了操作系统；本地模型的硬件需求取决于 Ollama 或 LM Studio 以及你加载的模型。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "来源说明": "macOS 12 Monterey 或更高版本"
          },
          {
            "项目": "Windows",
            "来源说明": "Windows 10 或 11，64 位"
          },
          {
            "项目": "Linux",
            "来源说明": "64 位；Ubuntu 22.04 或 Debian 12 或更高版本"
          },
          {
            "项目": "模型",
            "来源说明": "API 密钥、Better Vault AI 套餐，或同一台电脑上的 Ollama 或 LM Studio"
          },
          {
            "项目": "资料文件",
            "来源说明": "每个最大 20 MB；PDF、Word、Excel、PowerPoint、EPUB、文本、网页和 YouTube 视频"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**应用在使用你自己的 API 密钥或本地模型时免费；Pro 和 Max 是可选的月度套餐，以美元计价，通过 Dodo Payments 收费。**"
        ],
        "columns": [
          "套餐",
          "费用与内容"
        ],
        "rows": [
          {
            "套餐": "Free",
            "费用与内容": "$0；使用自己的密钥或本地模型即可使用全部功能；无需账号"
          },
          {
            "套餐": "Pro",
            "费用与内容": "每月 $4.99；每月 1,250 AI 点数、20 GB Better Vault Cloud、无需密钥的托管模型"
          },
          {
            "套餐": "Max",
            "费用与内容": "每月 $9.99；每月 3,500 AI 点数、50 GB Better Vault Cloud"
          },
          {
            "套餐": "额外用量",
            "费用与内容": "每 1,000 点数 $2，上限由你设定"
          }
        ],
        "note": "价格取自[价格页面](https://www.better-vault.dev/pricing)，截至 2026 年 12 月 25 日；模型提供商另行计费。"
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下每一项都来自 README 或项目网站；均未经测试。**"
        ],
        "items": [
          "**带引用的对话。** 回答会引用出处片段，Web 模式下云端模型可使用其提供商内置的搜索。",
          "**Studio。** 报告、闪卡、测验、数据表、思维导图、幻灯片、信息图和白板，可导出为 Word、Excel、PowerPoint、PDF、CSV 和图片格式。",
          "**自选模型。** 用自己的密钥使用 OpenAI、Anthropic、Google 等提供商，或通过 Ollama 和 LM Studio 使用本地模型。",
          "**笔记与智能体。** 支持链接、图谱和画布的笔记，以及面向 Claude Code、Cursor 和 Codex 等工具的 MCP（价格页面所述）。",
          "**语言。** 根据 README，界面提供英语和阿拉伯语。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**根据隐私政策，better-vault 把笔记本、聊天和 API 密钥保存在你的设备上；不使用账号时不收集任何数据，也没有分析工具。** 请求经过应用自己的 API（桌面版中运行在你的电脑上），并把你的问题和资料中的相关片段转发给你选择的提供商。",
          "订阅 Pro 或 Max 后，政策称项目还会收到你的邮箱、姓名、用户名、套餐和点数，发给 Better Vault AI 的提问（通过 Anthropic 回答）、放入 Better Vault Cloud 的文件，以及开启同步时的技能和插件。桌面版会连接 GitHub 检查更新，GitHub 会收到你的 IP 地址和应用版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是项目方的说明。PromptQuorum 没有检查网络流量或源代码。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**回答质量。** 取决于你选择的模型；项目没有发布基准测试，PromptQuorum 也没有运行任何任务。",
          "**本地模型的速度与硬件。** 来源没有说明；两者都取决于 Ollama 或 LM Studio 和模型。",
          "**安装包签名。** 阅读的页面没有说明 macOS 和 Windows 安装包是否已签名或公证。",
          "**运营方信息。** 政策只提到一位维护者，没有提到公司或国家。",
          "**支持。** 2026 年 12 月 25 日仓库显示有一个未关闭的条目；回复速度未知。"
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
            "应用": "[SurfSense](/zh/power-local-llm/surfsense-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "在你自己的机器上调研和编辑文档的桌面智能体"
          },
          {
            "应用": "[AI Notebook](/zh/power-local-llm/ai-notebook-review)",
            "平台": "macOS、Windows",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "基于你的文档回答并附引用；可通过 Ollama 让 AI 调用留在设备上"
          },
          {
            "应用": "[Open Notebook](/zh/power-local-llm/open-notebook-review)",
            "平台": "Windows、macOS、Linux（Docker）",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用 Docker 运行的自托管网页应用"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带内置向量库的文档对话"
          }
        ],
        "note": "竞品信息变化较快；请在各应用自己的页面上确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不用账号能使用 better-vault 吗？",
            "a": "可以。隐私政策称只有 Pro 或 Max 套餐才需要账号，免费应用使用你自己的密钥或本地模型即可。"
          },
          {
            "q": "它能连接另一台电脑上的模型服务器吗？",
            "a": "README 称，本地模型在 better-vault 与模型服务器运行于同一台机器时可用。"
          },
          {
            "q": "它能读取图片或音频文件吗？",
            "a": "常见问题把文档、网页和 YouTube 视频列为来源，并把图片和音频放在路线图上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "better-vault 是一种较新的免费、MIT 许可证方式，可与自己的文档对话并生成学习材料，笔记本保存在你的设备上，并可在云端和本地模型之间选择。另一方面，使用云端密钥会把来源片段发给该提供商，Web 模式需要云端模型，可选套餐带来账号和托管模型，其行为也没有在这里测试过。它适合想要类似 NotebookLM 的笔记本、并会为私密资料使用 Ollama 或 LM Studio 的人；必须让文档远离一切外部服务器的人，应在添加文档之前确认模型设置。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README、许可证和功能，2026 年 12 月 25 日核对。",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — 发布日期和安装文件。",
          "[隐私政策](https://www.better-vault.dev/privacy) / [价格](https://www.better-vault.dev/pricing) / [常见问题](https://www.better-vault.dev/docs/faq) — 数据处理、套餐和本地模型。",
          "[提供商指南](https://www.better-vault.dev/docs/providers) / [桌面版指南](https://www.better-vault.dev/docs/desktop) / [下载页面](https://www.better-vault.dev/download) — 模型、安装包、更新和要求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AI Notebook 评测](/zh/power-local-llm/ai-notebook-review) — 可使用 Ollama、适用于 Mac 和 Windows 的免费笔记本。",
          "[SurfSense 评测](/zh/power-local-llm/surfsense-review) — 用于调研和编辑文档的桌面智能体。",
          "[Open Notebook 评测](/zh/power-local-llm/open-notebook-review) — 用 Docker 运行的自托管笔记本。",
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 带内置向量库的文档对话。",
          "[本地 LLM 知识检索对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 文档对话与检索的分类对比。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "مراجعة better-vault: بديل مفتوح المصدر لـ NotebookLM",
    "seoTitle": "better-vault: يعمل محليًا فقط مع Ollama أو LM Studio",
    "intro": "better-vault دفتر بحث برخصة MIT لأنظمة macOS وWindows وLinux، يجيب عن أسئلة حول مصادرك مع الاستشهادات ويحوّلها إلى تقارير وبطاقات تعليمية واختبارات وعروض شرائح، باستخدام نموذج ذكاء اصطناعي تربطه بنفسك. تعتمد هذه المراجعة على ملف README والموقع وسياسة الخصوصية وإصدار v0.14.0 الصادر في 15 ديسمبر 2026، وقد راجعناها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "يحفظ better-vault دفاترك على جهازك، لكن مفتاح السحابة يرسل مقاطع من مصادرك إلى المزوّد. النماذج المحلية وملفات التثبيت والخطط والحدود.",
    "twitterDescription": "يحفظ better-vault دفاترك على جهازك، لكن مفتاح السحابة يرسل مقاطع من مصادرك إلى المزوّد. النماذج المحلية والخطط والحدود.",
    "audience": "من يريدون دفترًا على نمط NotebookLM ويحتاجون إلى معرفة وجهة مستنداتهم بحسب النموذج المختار وتكلفة الخطط وما تتركه المصادر دون تأكيد.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة better-vault",
    "targetKeywords": [
      "مراجعة better-vault",
      "better-vault بديل notebooklm",
      "بديل notebooklm مفتوح المصدر",
      "notebooklm ollama",
      "الدردشة مع المستندات نموذج محلي",
      "better-vault تطبيق سطح المكتب"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault (الإصدار 0.14.0 الصادر في 15 ديسمبر 2026) دفتر مجاني برخصة MIT لسطح المكتب والويب، يجيب عن أسئلة حول مصادرك مع الاستشهادات، بنموذج سحابي عبر مفتاحك الخاص أو بنموذج محلي عبر Ollama أو LM Studio.** العبارات المتعلقة بـ better-vault مصدرها مستودع المشروع وموقعه؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي better-vault مستنداتي محلية؟",
        "answer": "تُحفظ الدفاتر على جهازك، لكن مع نموذج سحابي يرسل كل سؤال المقاطع ذات الصلة من مصادرك إلى ذلك المزوّد بحسب سياسة الخصوصية. وبحسب الأسئلة الشائعة للمشروع لا تبقى المصادر على جهازك إلا مع Ollama أو LM Studio.",
        "bullets": [
          "مجاني بمفتاح API الخاص بك أو بنموذج محلي؛ وتضيف خطتا Pro وMax نموذجًا مستضافًا.",
          "ملفات تثبيت لـ macOS (Apple silicon وIntel) وWindows وLinux.",
          "تنشئ أدوات Studio تقارير وبطاقات واختبارات وجداول بيانات وخرائط ذهنية وعروض شرائح.",
          "لا حاجة إلى حساب دون خطة."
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
        "label": "قبل أن تثبّت better-vault",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو better-vault؟",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "الخصوصية واستخدام الشبكة",
        "anchor": "privacy"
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
            "text": "better-vault دفتر مفتوح المصدر يجيب عن أسئلة حول مستنداتك مع الاستشهادات وينشئ مواد دراسية، باستخدام نموذج تربطه بنفسك."
          },
          {
            "type": "plain-terms",
            "text": "تضيف ملفات PDF أو صفحات ويب أو ملاحظات إلى دفتر، وتختار نموذجًا سحابيًا أو محليًا، ثم تدردش مع المصادر أو تنشئ منها تقارير وبطاقات وعروض شرائح."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.14.0 في 15 ديسمبر 2026 وأُنشئ المستودع في 23 أكتوبر 2026، فهو نشط لكنه حديث، ولا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: MIT بحسب المستودع.",
          "التكلفة: التطبيق مجاني؛ وخطتا Pro وMax الاختياريتان مذكورتان تحت الأسعار.",
          "النماذج: OpenAI وAnthropic وGoogle وغيرها بمفتاحك، أو Ollama وLM Studio على حاسوبك.",
          "الجهة المطوِّرة: بحسب سياسة الخصوصية يصونه Khalid Abdi والمساهمون."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum أداة better-vault ولم تختبرها ولم تقِس أداءها. العبارات التالية من المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل أن تثبّت better-vault",
        "content": "**يحفظ better-vault الدفاتر على جهازك، لكن مع نموذج سحابي يرسل كل سؤال مقاطع من مصادرك إلى ذلك المزوّد؛ ولا يُبقيها على حاسوبك إلا Ollama أو LM Studio.**",
        "items": [
          "ما لا يظهره التثبيت السريع: بحسب [سياسة الخصوصية](https://www.better-vault.dev/privacy) يتلقى مزوّدو الذكاء الاصطناعي سؤالك والمقاطع ذات الصلة من مصادرك ومفتاحك؛ وبحسب [الأسئلة الشائعة](https://www.better-vault.dev/docs/faq) لا تبقى المصادر على جهازك إلا مع Ollama أو LM Studio.",
          "حد معروف: مع نموذج محلي لا يتوفر وضع الويب لأنه يعتمد على بحث مدمج لدى المزوّد، بحسب [دليل المزوّدين](https://www.better-vault.dev/docs/providers). ويصل حجم كل ملف مصدر إلى 20 ميغابايت.",
          "احذر: الخطتان الاختياريتان Pro وMax تتطلبان حسابًا وترسلان أسئلتك إلى Better Vault AI وملفاتك إلى Better Vault Cloud بحسب [سياسة الخصوصية](https://www.better-vault.dev/privacy)؛ أما المسار المجاني فلا يحتاج حسابًا.",
          "بدائل: [AI Notebook](/ar/power-local-llm/ai-notebook-review) أو [SurfSense](/ar/power-local-llm/surfsense-review) أو [Open Notebook](/ar/power-local-llm/open-notebook-review).",
          "ما تضيفه هذه الصفحة: وجهة بياناتك بحسب النموذج المختار وحدود الخطط وملفات التثبيت في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة better-vault ولم تختبرها."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "ما هو better-vault؟",
        "content": [
          "**better-vault دفتر بحث: تضيف مصادر مثل ملفات PDF وصفحات الويب والملاحظات والملفات النصية، ثم تدردش معها بإجابات موثّقة أو تنشئ مواد دراسية في Studio.** يصفه README بأنه «An open-source, bring-your-own-model alternative to NotebookLM»؛ ويصونه Khalid Abdi والمساهمون برخصة MIT.",
          "بحسب README ينشئ Studio تقارير وبطاقات واختبارات وجداول بيانات وخرائط ذهنية وعروض شرائح ورسومًا معلوماتية ولوحة بيضاء، مع تصدير إلى Word وExcel وPowerPoint وPDF وCSV وغيرها. وتحتاج الملخصات الصوتية إلى مفتاح ElevenLabs بحسب [صفحة الأسعار](https://www.better-vault.dev/pricing). الموقع هو [better-vault.dev](https://www.better-vault.dev) والشيفرة في [better-vault/better-vault](https://github.com/better-vault/better-vault)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**better-vault تنزيل مجاني لأنظمة macOS وWindows وLinux، ويعمل أيضًا كتطبيق ويب أو من الشيفرة المصدرية.**"
        ],
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "macOS وApple silicon",
            "التنزيل": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "النظام": "macOS وIntel",
            "التنزيل": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "النظام": "Windows 10 أو 11 (64 بت)",
            "التنزيل": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "النظام": "Linux x64 وAppImage",
            "التنزيل": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "النظام": "Linux x64 وdeb",
            "التنزيل": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "النظام": "Linux arm64 وAppImage",
            "التنزيل": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "النظام": "الموقع الإلكتروني",
            "التنزيل": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "النظام": "سياسة الخصوصية",
            "التنزيل": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "بحسب [دليل سطح المكتب](https://www.better-vault.dev/docs/desktop) يتحقق التطبيق من التحديثات ويثبّتها عند إعادة التشغيل. ولم تنزّل PromptQuorum أي ملف."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "ما تحتاجه",
        "content": [
          "**تذكر ملفات التثبيت أنظمة التشغيل فقط؛ أما عتاد النماذج المحلية فيتحدد بحسب Ollama أو LM Studio والنموذج الذي تحمّله.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "macOS",
            "ما تقوله المصادر": "macOS 12 Monterey أو أحدث"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو 11 بنظام 64 بت"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "64 بت؛ Ubuntu 22.04 أو Debian 12 أو أحدث"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "مفتاح API أو خطة Better Vault AI أو Ollama أو LM Studio على الحاسوب نفسه"
          },
          {
            "البند": "ملفات المصادر",
            "ما تقوله المصادر": "حتى 20 ميغابايت لكل ملف؛ PDF وWord وExcel وPowerPoint وEPUB ونصوص وصفحات ويب ومقاطع YouTube"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "الأسعار",
        "content": [
          "**التطبيق مجاني بمفتاح API الخاص بك أو بنموذج محلي؛ وPro وMax خطتان شهريتان اختياريتان بالدولار الأمريكي تُحصَّلان عبر Dodo Payments.**"
        ],
        "columns": [
          "الخطة",
          "التكلفة والمحتوى"
        ],
        "rows": [
          {
            "الخطة": "Free",
            "التكلفة والمحتوى": "$0؛ كل الميزات بمفاتيحك أو بنموذج محلي؛ دون حساب"
          },
          {
            "الخطة": "Pro",
            "التكلفة والمحتوى": "$4.99 شهريًا؛ 1,250 رصيد ذكاء اصطناعي شهريًا و20 غيغابايت من Better Vault Cloud ونموذج مستضاف دون مفتاح"
          },
          {
            "الخطة": "Max",
            "التكلفة والمحتوى": "$9.99 شهريًا؛ 3,500 رصيد ذكاء اصطناعي شهريًا و50 غيغابايت من Better Vault Cloud"
          },
          {
            "الخطة": "استخدام إضافي",
            "التكلفة والمحتوى": "$2 لكل 1,000 رصيد، حتى حد تحدده أنت"
          }
        ],
        "note": "الأسعار بحسب [صفحة الأسعار](https://www.better-vault.dev/pricing) في 25 ديسمبر 2026؛ ويحاسب مزوّدو النماذج على استخدامهم بشكل منفصل."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مصدره README أو موقع المشروع؛ ولم يُختبر أي منها.**"
        ],
        "items": [
          "**دردشة موثّقة.** تستشهد الإجابات بالمقاطع التي جاءت منها، ويتيح وضع الويب للنماذج السحابية البحث عبر البحث المدمج لدى مزوّدها.",
          "**Studio.** تقارير وبطاقات واختبارات وجداول بيانات وخرائط ذهنية وعروض شرائح ورسوم معلوماتية ولوحة بيضاء، مع تصدير إلى Word وExcel وPowerPoint وPDF وCSV وصيغ الصور.",
          "**اختيار النموذج.** OpenAI وAnthropic وGoogle ومزوّدون آخرون بمفتاحك، أو نماذج محلية عبر Ollama وLM Studio.",
          "**ملاحظات ووكلاء.** ملاحظات بروابط ورسم بياني ولوحة عمل، وMCP لأدوات مثل Claude Code وCursor وCodex بحسب صفحة الأسعار.",
          "**اللغات.** بحسب README تأتي الواجهة بالإنجليزية والعربية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**بحسب سياسة الخصوصية يحفظ better-vault الدفاتر والمحادثات ومفاتيح API على جهازك ولا يجمع شيئًا ولا يستخدم أدوات تحليل عند الاستخدام دون حساب.** تمر الطلبات عبر واجهة API الخاصة بالتطبيق، التي تعمل على حاسوبك في نسخة سطح المكتب، وتمرّر سؤالك والمقاطع ذات الصلة من المصادر إلى المزوّد الذي اخترته.",
          "مع خطة Pro أو Max تقول السياسة إن المشروع يتلقى أيضًا بريدك الإلكتروني واسمك واسم المستخدم والخطة والأرصدة، والأسئلة المرسلة إلى Better Vault AI (يُجاب عنها عبر Anthropic)، والملفات التي تضعها في Better Vault Cloud، ومع تفعيل المزامنة المهارات والإضافات. ويتصل تطبيق سطح المكتب بـ GitHub للتحقق من التحديثات، فيتلقى GitHub عنوان IP الخاص بك وإصدار التطبيق."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إفادات المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة الإجابات.** تعتمد على النموذج الذي تختاره؛ ولا ينشر المشروع قياسات أداء ولم تشغّل PromptQuorum أي مهمة.",
          "**سرعة النماذج المحلية وعتادها.** لا تذكر المصادر شيئًا؛ وكلاهما يعتمد على Ollama أو LM Studio والنموذج.",
          "**توقيع ملفات التثبيت.** لا تذكر الصفحات التي قرأناها هل ملفات التثبيت لنظامي macOS وWindows موقّعة أو موثّقة.",
          "**بيانات الجهة المشغّلة.** تذكر السياسة مشرفًا على المشروع لا شركة ولا بلدًا.",
          "**الدعم.** أظهر المستودع في 25 ديسمبر 2026 بندًا مفتوحًا واحدًا؛ وسرعة الرد غير معروفة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[SurfSense](/ar/power-local-llm/surfsense-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأبرز": "وكيل لسطح المكتب يبحث في المستندات ويحرّرها على جهازك"
          },
          {
            "التطبيق": "[AI Notebook](/ar/power-local-llm/ai-notebook-review)",
            "المنصات": "macOS وWindows",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "إجابات حول مستنداتك مع الاستشهادات؛ ويمكنه إبقاء استدعاءات الذكاء الاصطناعي على الجهاز عبر Ollama"
          },
          {
            "التطبيق": "[Open Notebook](/ar/power-local-llm/open-notebook-review)",
            "المنصات": "Windows وmacOS وLinux (Docker)",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "تطبيق ويب مستضاف ذاتيًا يعمل عبر Docker"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "دردشة مع المستندات بمخزن متجهات مدمج"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستطيع استخدام better-vault دون حساب؟",
            "a": "نعم. تقول سياسة الخصوصية إن الحساب مطلوب لخطة Pro أو Max فقط، ويعمل التطبيق المجاني بمفتاحك أو بنموذج محلي."
          },
          {
            "q": "هل يعمل مع خادم نماذج على حاسوب آخر؟",
            "a": "يقول README إن النماذج المحلية تعمل عندما يعمل better-vault على الجهاز نفسه الذي يعمل عليه خادم النماذج."
          },
          {
            "q": "هل يقرأ الصور أو الملفات الصوتية؟",
            "a": "تذكر الأسئلة الشائعة المستندات وصفحات الويب ومقاطع YouTube مصادر، وتضع الصور والصوت في خارطة الطريق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "better-vault وسيلة حديثة ومجانية برخصة MIT للدردشة مع مستنداتك وإنشاء مواد دراسية، مع بقاء الدفاتر على جهازك وإمكانية الاختيار بين النماذج السحابية والمحلية. في المقابل يرسل مفتاح السحابة مقاطع من المصادر إلى ذلك المزوّد، ويحتاج وضع الويب إلى نموذج سحابي، وتجلب الخطط الاختيارية حسابًا ونموذجًا مستضافًا، ولم يُختبر أي من سلوكه هنا. يناسب من يريد دفترًا على نمط NotebookLM ويستخدم Ollama أو LM Studio للمصادر الخاصة؛ ومن يجب أن يُبقي مستنداته بعيدًا عن أي خادم خارجي عليه التأكد من إعداد النموذج قبل إضافتها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README والرخصة والميزات، روجعت في 25 ديسمبر 2026.",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — تاريخ الإصدار وملفات التثبيت.",
          "[سياسة الخصوصية](https://www.better-vault.dev/privacy) / [الأسعار](https://www.better-vault.dev/pricing) / [الأسئلة الشائعة](https://www.better-vault.dev/docs/faq) — معالجة البيانات والخطط والنماذج المحلية.",
          "[دليل المزوّدين](https://www.better-vault.dev/docs/providers) / [دليل سطح المكتب](https://www.better-vault.dev/docs/desktop) / [صفحة التنزيل](https://www.better-vault.dev/download) — النماذج وملفات التثبيت والتحديثات والمتطلبات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AI Notebook](/ar/power-local-llm/ai-notebook-review) — دفتر مجاني لأجهزة Mac وWindows يمكنه استخدام Ollama.",
          "[مراجعة SurfSense](/ar/power-local-llm/surfsense-review) — وكيل لسطح المكتب للبحث في مستنداتك وتحريرها.",
          "[مراجعة Open Notebook](/ar/power-local-llm/open-notebook-review) — دفتر مستضاف ذاتيًا يعمل عبر Docker.",
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — دردشة مع المستندات بمخزن متجهات مدمج.",
          "[مقارنة استرجاع المعرفة بنماذج LLM المحلية](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — مقارنة الفئة للدردشة مع المستندات والاسترجاع."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "better-vault 리뷰: NotebookLM의 오픈소스 대안",
    "seoTitle": "better-vault: Ollama 써야 로컬 유지",
    "intro": "better-vault는 macOS, Windows, Linux용 MIT 라이선스 리서치 노트북으로, 소스에 대한 질문에 인용과 함께 답하고 보고서, 플래시카드, 퀴즈, 슬라이드를 만들어 줍니다. 사용할 AI 모델은 직접 연결합니다. 이 리뷰는 README, 웹사이트, 개인정보 처리방침, 2026년 12월 15일의 v0.14.0 릴리스를 2026년 12월 25일에 확인한 내용에 기반하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "better-vault는 노트를 기기에 저장하지만 클라우드 키를 쓰면 소스 일부가 해당 제공업체로 전송됩니다. 로컬 모델, 설치 파일, 요금제, 제한을 정리했습니다.",
    "twitterDescription": "better-vault는 노트를 기기에 저장하지만 클라우드 키를 쓰면 소스 일부가 제공업체로 전송됩니다. 로컬 모델과 요금제.",
    "audience": "NotebookLM 같은 노트북을 찾으며 모델 선택에 따라 문서가 어디로 가는지, 요금제 비용, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "better-vault 리뷰",
    "targetKeywords": [
      "better-vault 리뷰",
      "better-vault notebooklm 대안",
      "오픈소스 notebooklm 대안",
      "notebooklm ollama",
      "문서와 채팅 로컬 모델",
      "better-vault 데스크톱 앱"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**better-vault(버전 0.14.0, 2026년 12월 15일 공개)는 소스에 대한 질문에 인용과 함께 답하는 무료 MIT 라이선스 데스크톱·웹 노트북으로, 직접 입력한 키로 클라우드 모델을 쓰거나 Ollama 또는 LM Studio로 로컬 모델을 씁니다.** better-vault에 관한 내용은 프로젝트의 저장소와 웹사이트에서 가져왔으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "better-vault는 문서를 로컬에 보관합니까?",
        "answer": "노트는 기기에 저장되지만, 클라우드 모델을 쓰면 질문할 때마다 소스의 관련 부분이 해당 제공업체로 전송됩니다(개인정보 처리방침). 프로젝트 FAQ에 따르면 소스가 내 컴퓨터에 머무르는 것은 Ollama 또는 LM Studio를 쓸 때뿐입니다.",
        "bullets": [
          "자신의 API 키나 로컬 모델로는 무료이며, Pro와 Max 요금제는 호스팅 모델을 더합니다.",
          "macOS(Apple silicon과 Intel), Windows, Linux용 설치 파일이 있습니다.",
          "Studio 도구로 보고서, 플래시카드, 퀴즈, 데이터 표, 마인드맵, 슬라이드를 만듭니다.",
          "요금제를 쓰지 않으면 계정이 필요 없습니다."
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
        "label": "better-vault 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "better-vault란",
        "anchor": "what-is-better-vault"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "개인정보 보호와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "better-vault는 문서에 대한 질문에 인용과 함께 답하고 학습 자료를 만드는, 연결한 모델로 동작하는 오픈소스 노트북입니다."
          },
          {
            "type": "plain-terms",
            "text": "PDF, 웹페이지, 메모를 노트북에 추가하고 클라우드 또는 로컬 모델을 골라 소스와 채팅하거나 보고서, 플래시카드, 슬라이드를 생성합니다."
          }
        ],
        "items": [
          "유지보수: 버전 0.14.0이 2026년 12월 15일에 공개되었고 저장소는 2026년 10월 23일에 만들어졌습니다. 활발하지만 신생 프로젝트이므로 방치 프로젝트 경고는 적용되지 않습니다.",
          "라이선스: 저장소 기준 MIT.",
          "비용: 앱은 무료이며 선택 사항인 Pro와 Max 요금제는 가격 항목에 있습니다.",
          "모델: 자신의 키로 OpenAI, Anthropic, Google 등을 쓰거나 컴퓨터의 Ollama와 LM Studio를 씁니다.",
          "제작: 개인정보 처리방침에 따르면 Khalid Abdi와 기여자들이 유지보수합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 better-vault를 설치, 테스트, 벤치마크하지 않았습니다. 아래 내용은 프로젝트 측 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "better-vault 설치 전에",
        "content": "**better-vault는 노트를 기기에 저장하지만, 클라우드 모델에서는 질문할 때마다 소스의 일부가 해당 제공업체로 전송되며 내 컴퓨터에 남는 것은 Ollama나 LM Studio를 쓸 때뿐입니다.**",
        "items": [
          "간단한 설치로는 알 수 없는 점: [개인정보 처리방침](https://www.better-vault.dev/privacy)에 따르면 AI 제공업체는 질문, 소스의 관련 부분, 키를 받습니다. [FAQ](https://www.better-vault.dev/docs/faq)에 따르면 소스가 내 컴퓨터에 머무르는 것은 Ollama 또는 LM Studio를 쓸 때뿐입니다.",
          "알려진 제한: 로컬 모델에서는 제공업체 내장 검색에 의존하는 Web 모드를 쓸 수 없습니다([제공업체 가이드](https://www.better-vault.dev/docs/providers) 기준). 소스 파일은 파일당 20 MB까지입니다.",
          "주의: 선택 사항인 Pro와 Max 요금제는 계정이 필요하고, [개인정보 처리방침](https://www.better-vault.dev/privacy)에 따르면 질문은 Better Vault AI로, 파일은 Better Vault Cloud로 전송됩니다. 무료 경로는 계정이 필요 없습니다.",
          "대안: [AI Notebook](/ko/power-local-llm/ai-notebook-review), [SurfSense](/ko/power-local-llm/surfsense-review), [Open Notebook](/ko/power-local-llm/open-notebook-review).",
          "이 페이지가 더하는 것: 모델 선택별 데이터의 행선지, 요금제 제한, 설치 파일을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 better-vault를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-better-vault",
        "title": "better-vault란",
        "content": [
          "**better-vault는 리서치 노트북으로, PDF, 웹페이지, 메모, 텍스트 파일 같은 소스를 추가해 인용이 달린 답변으로 채팅하거나 Studio에서 학습 자료를 생성합니다.** README는 이를 “An open-source, bring-your-own-model alternative to NotebookLM”이라고 설명하며, Khalid Abdi와 기여자들이 MIT 라이선스로 유지보수합니다.",
          "README에 따르면 Studio는 보고서, 플래시카드, 퀴즈, 데이터 표, 마인드맵, 슬라이드, 인포그래픽, 화이트보드를 만들고 Word, Excel, PowerPoint, PDF, CSV 등으로 내보낼 수 있습니다. 오디오 개요에는 ElevenLabs 키가 필요합니다([가격 페이지](https://www.better-vault.dev/pricing) 기준). 웹사이트는 [better-vault.dev](https://www.better-vault.dev), 코드는 [better-vault/better-vault](https://github.com/better-vault/better-vault)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**better-vault는 macOS, Windows, Linux용 무료 다운로드이며 웹 앱이나 소스에서도 실행할 수 있습니다.**"
        ],
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "macOS, Apple silicon",
            "다운로드": "[better-vault-0.14.0-mac-arm64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-arm64.dmg)"
          },
          {
            "시스템": "macOS, Intel",
            "다운로드": "[better-vault-0.14.0-mac-x64.dmg](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-mac-x64.dmg)"
          },
          {
            "시스템": "Windows 10 또는 11(64비트)",
            "다운로드": "[better-vault-0.14.0-win-x64.exe](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-win-x64.exe)"
          },
          {
            "시스템": "Linux x64, AppImage",
            "다운로드": "[better-vault-0.14.0-linux-x86_64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-x86_64.AppImage)"
          },
          {
            "시스템": "Linux x64, deb",
            "다운로드": "[better-vault-0.14.0-linux-amd64.deb](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-amd64.deb)"
          },
          {
            "시스템": "Linux arm64, AppImage",
            "다운로드": "[better-vault-0.14.0-linux-arm64.AppImage](https://github.com/better-vault/better-vault/releases/download/v0.14.0/better-vault-0.14.0-linux-arm64.AppImage)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[better-vault.dev](https://www.better-vault.dev)"
          },
          {
            "시스템": "개인정보 처리방침",
            "다운로드": "[better-vault.dev/privacy](https://www.better-vault.dev/privacy)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[better-vault/better-vault](https://github.com/better-vault/better-vault)"
          }
        ],
        "note": "[데스크톱 가이드](https://www.better-vault.dev/docs/desktop)에 따르면 앱은 업데이트를 확인하고 재시작할 때 설치합니다. PromptQuorum은 어떤 파일도 내려받지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**설치 파일에는 운영체제만 나와 있으며, 로컬 모델의 하드웨어 요구는 Ollama 또는 LM Studio와 불러오는 모델에 따라 정해집니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "출처의 설명": "macOS 12 Monterey 이상"
          },
          {
            "항목": "Windows",
            "출처의 설명": "Windows 10 또는 11, 64비트"
          },
          {
            "항목": "Linux",
            "출처의 설명": "64비트; Ubuntu 22.04 또는 Debian 12 이상"
          },
          {
            "항목": "모델",
            "출처의 설명": "API 키, Better Vault AI 요금제, 또는 같은 컴퓨터의 Ollama나 LM Studio"
          },
          {
            "항목": "소스 파일",
            "출처의 설명": "파일당 20 MB까지; PDF, Word, Excel, PowerPoint, EPUB, 텍스트, 웹페이지, YouTube 동영상"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**앱은 자신의 API 키나 로컬 모델로는 무료이며, Pro와 Max는 Dodo Payments를 통해 미국 달러로 청구되는 선택 사항 월간 요금제입니다.**"
        ],
        "columns": [
          "요금제",
          "비용과 내용"
        ],
        "rows": [
          {
            "요금제": "Free",
            "비용과 내용": "$0; 자신의 키 또는 로컬 모델로 모든 기능 사용, 계정 불필요"
          },
          {
            "요금제": "Pro",
            "비용과 내용": "월 $4.99; 월 1,250 AI 크레딧, Better Vault Cloud 20 GB, 키 없이 쓰는 호스팅 모델"
          },
          {
            "요금제": "Max",
            "비용과 내용": "월 $9.99; 월 3,500 AI 크레딧, Better Vault Cloud 50 GB"
          },
          {
            "요금제": "추가 사용",
            "비용과 내용": "1,000 크레딧당 $2, 직접 정한 한도까지"
          }
        ],
        "note": "[가격 페이지](https://www.better-vault.dev/pricing)의 2026년 12월 25일 기준 내용이며, 모델 제공업체는 자체 사용량을 별도로 청구합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 README 또는 프로젝트 웹사이트에서 가져왔으며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**인용 채팅.** 답변은 출처가 된 부분을 인용하며, Web 모드에서는 클라우드 모델이 제공업체 내장 검색을 쓸 수 있습니다.",
          "**Studio.** 보고서, 플래시카드, 퀴즈, 데이터 표, 마인드맵, 슬라이드, 인포그래픽, 화이트보드를 만들고 Word, Excel, PowerPoint, PDF, CSV, 이미지 형식으로 내보냅니다.",
          "**모델 선택.** 자신의 키로 OpenAI, Anthropic, Google 등 제공업체를 쓰거나 Ollama와 LM Studio로 로컬 모델을 씁니다.",
          "**노트와 에이전트.** 링크, 그래프, 캔버스를 갖춘 노트와 Claude Code, Cursor, Codex 같은 도구용 MCP(가격 페이지 기준).",
          "**언어.** README에 따르면 인터페이스는 영어와 아랍어로 제공됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**개인정보 처리방침에 따르면 better-vault는 노트, 채팅, API 키를 기기에 저장하며, 계정 없이 쓸 때는 아무것도 수집하지 않고 분석 도구도 없습니다.** 요청은 앱 자체 API를 거치며(데스크톱 앱에서는 내 컴퓨터에서 실행), 질문과 소스의 관련 부분을 선택한 제공업체로 전달합니다.",
          "Pro 또는 Max 요금제에서는 방침에 따라 프로젝트가 이메일, 이름, 사용자 이름, 요금제, 크레딧, Better Vault AI에 보낸 질문(Anthropic을 통해 답변), Better Vault Cloud에 올린 파일, 동기화를 켠 경우 스킬과 플러그인도 받습니다. 데스크톱 앱은 업데이트 확인을 위해 GitHub에 접속하며 GitHub는 IP 주소와 앱 버전을 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트 측의 설명입니다. PromptQuorum은 네트워크 트래픽과 소스 코드를 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**답변 품질.** 선택한 모델에 달려 있으며, 프로젝트는 벤치마크를 공개하지 않고 PromptQuorum도 작업을 실행하지 않았습니다.",
          "**로컬 모델의 속도와 하드웨어.** 출처에 언급이 없으며 Ollama나 LM Studio와 모델에 달려 있습니다.",
          "**설치 파일 서명.** 읽은 페이지에는 macOS와 Windows 설치 파일이 서명 또는 공증되었는지 나와 있지 않습니다.",
          "**운영 주체 정보.** 방침에는 유지보수자가 언급될 뿐 회사나 국가는 나와 있지 않습니다.",
          "**지원.** 2026년 12월 25일 기준 저장소에는 열린 항목이 하나 있었으며 응답 속도는 알 수 없습니다."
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
            "앱": "[SurfSense](/ko/power-local-llm/surfsense-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "내 컴퓨터에서 문서를 조사하고 편집하는 데스크톱 에이전트"
          },
          {
            "앱": "[AI Notebook](/ko/power-local-llm/ai-notebook-review)",
            "플랫폼": "macOS, Windows",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "문서에 대한 질문에 인용과 함께 답하며 Ollama로 AI 호출을 기기 안에 둘 수 있음"
          },
          {
            "앱": "[Open Notebook](/ko/power-local-llm/open-notebook-review)",
            "플랫폼": "Windows, macOS, Linux(Docker)",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "Docker로 실행하는 자체 호스팅 웹 앱"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "내장 벡터 저장소를 갖춘 문서 채팅"
          }
        ],
        "note": "경쟁 제품의 세부 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "계정 없이 better-vault를 쓸 수 있습니까?",
            "a": "예. 개인정보 처리방침에 따르면 계정은 Pro 또는 Max 요금제에만 필요하며, 무료 앱은 자신의 키나 로컬 모델로 동작합니다."
          },
          {
            "q": "다른 컴퓨터의 모델 서버와도 작동합니까?",
            "a": "README에 따르면 로컬 모델은 better-vault가 모델 서버와 같은 컴퓨터에서 실행될 때 작동합니다."
          },
          {
            "q": "이미지나 오디오 파일을 읽을 수 있습니까?",
            "a": "FAQ는 문서, 웹페이지, YouTube 동영상을 소스로 들고 이미지와 오디오는 로드맵에 올려 두었습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "better-vault는 내 문서와 채팅하고 학습 자료를 만드는 새롭고 무료인 MIT 라이선스 방법으로, 노트는 기기에 보관되고 클라우드와 로컬 모델 중에서 고를 수 있습니다. 반면 클라우드 키를 쓰면 소스 일부가 해당 제공업체로 전송되고, Web 모드는 클라우드 모델이 필요하며, 선택 요금제에는 계정과 호스팅 모델이 따르고, 동작은 여기서 테스트되지 않았습니다. NotebookLM 같은 노트북을 원하고 비공개 소스에는 Ollama나 LM Studio를 쓸 사람에게 맞으며, 문서를 어떤 외부 서버에도 보내면 안 되는 사람은 문서를 추가하기 전에 모델 설정을 확인해야 합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[better-vault](https://github.com/better-vault/better-vault) — README, 라이선스, 기능(2026년 12월 25일 확인).",
          "[v0.14.0](https://github.com/better-vault/better-vault/releases/tag/v0.14.0) — 릴리스 날짜와 설치 파일.",
          "[개인정보 처리방침](https://www.better-vault.dev/privacy) / [가격](https://www.better-vault.dev/pricing) / [FAQ](https://www.better-vault.dev/docs/faq) — 데이터 처리, 요금제, 로컬 모델.",
          "[제공업체 가이드](https://www.better-vault.dev/docs/providers) / [데스크톱 가이드](https://www.better-vault.dev/docs/desktop) / [다운로드 페이지](https://www.better-vault.dev/download) — 모델, 설치 파일, 업데이트, 요구 사항."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AI Notebook 리뷰](/ko/power-local-llm/ai-notebook-review) — Ollama를 쓸 수 있는 Mac·Windows용 무료 노트북.",
          "[SurfSense 리뷰](/ko/power-local-llm/surfsense-review) — 문서를 조사하고 편집하는 데스크톱 에이전트.",
          "[Open Notebook 리뷰](/ko/power-local-llm/open-notebook-review) — Docker로 실행하는 자체 호스팅 노트북.",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 내장 벡터 저장소를 갖춘 문서 채팅.",
          "[로컬 LLM 지식 검색 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 문서 채팅과 검색의 카테고리 비교."
        ]
      }
    }
  },
}
