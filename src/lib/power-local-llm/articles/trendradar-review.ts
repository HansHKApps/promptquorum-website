// TrendRadar Review: self-hosted hot-list, RSS and web-search monitor (GitHub user sansan0)
// Slug: trendradar-review
// Companion to: local-deep-research-review, vane-review, gpt-researcher-review, feeds-fun-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/sansan0/TrendRadar (README, README-EN, config/config.yaml,
// docker/docker-compose.yml, docker/.env, tags, commits), trendradar.sandev.cc (home, quick start, AI analysis, Docker,
// GitHub Actions, web search, FAQ), sansan0.github.io/TrendRadar (config editor). No privacy or legal page on the site.
// Fact file: docs/name-search-facts/trendradar.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    originalSource: "https://trendradar.sandev.cc/en/",
    nugget: {
      angle: "self-hosted news radar with push digests",
      fact: "TrendRadar filters hot lists and RSS feeds by keyword without AI and pushes digests to chat apps or email (project README).",
      sourceUrl: "https://github.com/sansan0/TrendRadar",
      readDate: "2027-01-01"
    },
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/trendradar-review-hero-en.webp",
    title: "TrendRadar Review: Self-Hosted News Radar With Push Digests",
    seoTitle: "TrendRadar Review: Self-Hosted News Digests With Alerts",
    intro: "TrendRadar is an open-source tool by the GitHub user sansan0 that gathers trending lists, RSS feeds and scheduled web searches, filters them and sends you a digest. This review covers setup, Ollama, outside services and alternatives, based on the [project repository](https://github.com/sansan0/TrendRadar), its configuration file and the [official documentation](https://trendradar.sandev.cc/en/).",
    metaDescription: "TrendRadar filters news and RSS feeds by your keywords on your own server and pushes a digest to Telegram, email or Slack. Setup, Ollama and data flow.",
    twitterDescription: "TrendRadar review: a free, self-hosted news radar that filters by keyword without any AI and pushes digests to your chat apps or email.",
    audience: "People who want a self-hosted news digest and need to know which parts run on their own hardware and which call an outside service.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TrendRadar review",
    targetKeywords: [
      "trendradar review",
      "trendradar github",
      "trendradar ollama",
      "trendradar docker",
      "trendradar mcp server",
      "self-hosted news aggregator ai",
      "trendradar english"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadar collects trending lists and RSS feeds on your own server, filters them by your keywords without needing any AI and pushes a digest to chat apps or email.** AI analysis and translation can run on a local Ollama model; the shipped configuration points at a cloud DeepSeek model, so you change that setting yourself.",
    quickAnswerTop: {
      en: {
        question: "Can TrendRadar run without a cloud AI model?",
        answer: "Yes. Keyword filtering, the default, calls no AI model, and AI analysis and translation can run on Ollama: set the model to `ollama_chat/<model name>`, enter your server address as `api_base` and give any non-empty placeholder as the API key. Web search still needs the DeepSeek API.",
        bullets: [
          "The shipped configuration switches AI analysis and translation on, with a cloud DeepSeek model.",
          "Digests go to Telegram, email, Slack, ntfy, a webhook and other channels.",
          "The default hot lists come from Chinese platforms; you can add any RSS feed."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is TrendRadar?",
        anchor: "what-is-trendradar"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up TrendRadar",
        anchor: "setup"
      },
      {
        label: "Hardware and Software Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Use a Local Model",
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
        label: "What Leaves Your Machine",
        anchor: "data-flow"
      },
      {
        label: "Price",
        anchor: "pricing"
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
            text: "TrendRadar is a self-hosted monitor that pulls headlines from several sources, keeps the ones you care about and sends them to you."
          },
          {
            type: "plain-terms",
            text: "You list your topics once, and a program on your computer or server watches the news and reports back."
          }
        ],
        items: [
          "Current release: version 6.13.0, dated 18 December 2026, with MCP server 5.0.0; the code was last updated on 26 December 2026.",
          "Licence: GPL-3.0, source code on GitHub.",
          "Cost: the software is free; a cloud AI model or web search is billed by its provider.",
          "Ways to run it: Docker, a local Python install with uv, or GitHub Actions.",
          "Delivery: ten push channels, including Telegram, email, Slack, ntfy and a generic webhook."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested TrendRadar. This review rests on the project's repository, configuration file and documentation."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install TrendRadar",
        content: "**Open the configuration file before the first run: it decides which outside services TrendRadar calls.**",
        items: [
          "Default model: the [shipped configuration](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) sets `deepseek/deepseek-flash`, a cloud model, with AI analysis and translation enabled and Chinese as output language.",
          "Known limit: on GitHub Actions the project stops the schedule unless you check in every 7 days, and history needs remote storage.",
          "Be careful: `docker/.env` is part of the repository, so git tracks it. Never commit or push it after adding keys or webhook addresses.",
          "Alternatives: [Local Deep Research](/power-local-llm/local-deep-research-review), [Vane](/power-local-llm/vane-review) or [Feeds Fun](/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "What Is TrendRadar?",
        content: [
          "**TrendRadar is a Python program that collects headlines on a schedule, filters them and delivers a report.** Its sources are hot lists from platforms such as Zhihu, Weibo, Bilibili, Baidu and Douyin, any RSS or Atom feed, and web searches for topics you write down.",
          "Filtering uses a keyword file or, if you choose, an AI classifier. Results go to chat apps or email and into an HTML report, stored in SQLite. A separate MCP (Model Context Protocol) server lets an AI client such as Cherry Studio query the archive."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**TrendRadar is set up from a terminal or through GitHub; it is not a double-click app.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Docker",
            "How to get it": "`git clone https://github.com/sansan0/TrendRadar.git`, then `docker compose up -d` in `docker/`"
          },
          {
            Option: "Local with uv",
            "How to get it": "`uv sync`, then `uv run python -m trendradar`"
          },
          {
            Option: "GitHub Actions",
            "How to get it": "Create a copy from the template and add your keys as repository Secrets"
          },
          {
            Option: "Website",
            "How to get it": "[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)"
          },
          {
            Option: "Documentation",
            "How to get it": "[Quick start](https://trendradar.sandev.cc/en/docs/quick-start/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "No separate page found on the project site"
          },
          {
            Option: "Source code",
            "How to get it": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "The documentation recommends Docker for long-term use and asks you to set up at least one push channel. The local run needs Python 3.12 or newer, which uv can provide. A browser [configuration editor](https://sansan0.github.io/TrendRadar/) helps with the settings."
      },
      setup: {
        id: "setup",
        title: "How to Set Up TrendRadar",
        content: [
          "**Docker is the route the documentation recommends for long-term use.**"
        ],
        numberedItems: [
          "Clone the repository with `git clone https://github.com/sansan0/TrendRadar.git` (or use `uv sync` for a local run, or the GitHub template for Actions).",
          "Write your topics into `config/frequency_words.txt`.",
          "Set at least one push channel, for example a Telegram bot token and chat ID, in the configuration or environment variables.",
          "For AI features, set the `ai` section for Ollama or your provider, and choose the report language.",
          "In the `docker/` folder run `docker compose up -d`; `--doctor` checks the settings."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware and Software Requirements",
        content: [
          "**TrendRadar collects and filters text, so any always-on computer, NAS or server that runs Docker is a natural home for it.**"
        ],
        items: [
          "**Docker:** for a server or NAS.",
          "**Local run:** Python 3.12 or newer, which uv can provide.",
          "**No server:** GitHub Actions works, with S3-compatible storage such as Cloudflare R2 for history.",
          "**Local AI model:** Ollama needs memory and processing power of its own, depending on the model."
        ]
      },
      localModel: {
        id: "local-model",
        title: "Use a Local Model",
        content: [
          "**To keep AI analysis and translation on your own hardware, point the `ai` section of `config/config.yaml` at Ollama.**"
        ],
        numberedItems: [
          "Start Ollama and download a model.",
          "Set `ai.model` to `ollama_chat/` followed by the model name.",
          "Set `ai.api_base` to the address of your Ollama server.",
          "Set `ai.api_key` to any non-empty placeholder; TrendRadar requires one.",
          "Set the two `language` fields under `ai_analysis` and `ai_translation` to the language you read."
        ],
        callouts: [
          {
            type: "note",
            text: "Environment variables such as `AI_MODEL` and `AI_API_BASE` override the file, so check `docker/.env` too. From Docker, the address must be reachable from inside the container. `--doctor` checks the settings but sends no test request to the model."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Watch a few topics.** List company or product names as keywords and get matching headlines pushed to your phone.",
          "**Add an AI briefing.** Switch on AI analysis to add trends, sentiment and weak signals to the digest.",
          "**Follow your own sources.** Add RSS or Atom feeds beside the hot lists.",
          "**Ask the archive.** Connect the MCP server to a client such as Cherry Studio and query the stored headlines in chat."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**A `!word` removes too much.** The FAQ says every exclusion applies to all keyword groups, not only the one it sits in.",
          "**Short keywords match inside words.** `AI` also matches “email”; the FAQ suggests `/\\bAI\\b/`.",
          "**Deleting the keyword file to receive everything.** Leave the word-group section empty instead; a missing file raises an error.",
          "**Putting keys in `docker/.env`.** git tracks that file; the README suggests an ignored `docker/.env.local` or host environment variables.",
          "**Edits that do not take effect in Docker.** Environment variables override `config.yaml`; restart the container after changes."
        ],
        note: "Sources: project [FAQ](https://trendradar.sandev.cc/en/faq/) and [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)."
      },
      privacy: {
        id: "data-flow",
        title: "What Leaves Your Machine",
        content: [
          "**The program and its database can run on your own hardware, but several functions call outside services.** With the shipped settings, AI analysis and translation send the selected headlines to the DeepSeek API, if a key is set.",
          "Web search is off by default. When enabled, your search topics go to DeepSeek, the only built-in search provider.",
          "Hot lists come from the API of the open-source [newsnow](https://github.com/ourongxing/newsnow) project. The README asks users to keep the request frequency moderate, and you can host newsnow yourself and set `api_url`.",
          "Digests travel through whichever push service you choose.",
          "Since MCP server 5.0.0, the HTTP mode listens on `127.0.0.1` by default. `MCP_HTTP_TOKEN` is empty at first, which means no authentication; set it before putting the server behind a proxy."
        ],
        callouts: [
          {
            type: "note",
            text: "The project's FAQ says data stays in your own storage or S3 bucket and is not uploaded to any third-party analytics platform."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Price",
        content: [
          "**TrendRadar itself is free under GPL-3.0; possible costs come from the services you connect.**"
        ],
        columns: [
          "Item",
          "Who bills you",
          "Note"
        ],
        rows: [
          {
            Item: "Software",
            "Who bills you": "Nobody",
            Note: "Open source"
          },
          {
            Item: "AI analysis",
            "Who bills you": "Your model provider",
            Note: "No provider fee with a local Ollama model"
          },
          {
            Item: "Web search",
            "Who bills you": "DeepSeek",
            Note: "Needs an API key"
          },
          {
            Item: "Server",
            "Who bills you": "Your host, if any",
            Note: "A home computer or NAS also works"
          },
          {
            Item: "Remote storage",
            "Who bills you": "Your storage provider",
            Note: "Used with GitHub Actions; the README notes Cloudflare R2 has a free tier"
          }
        ],
        note: "The README says Cloudflare asks for a payment method before R2 can be enabled. Provider prices change, so check them on the provider's own page."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Licence",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            Licence: "MIT",
            "Key difference": "Researches a question in several steps with citations"
          },
          {
            Tool: "[Vane](/power-local-llm/vane-review)",
            Licence: "MIT",
            "Key difference": "Answers questions from web search with citations"
          },
          {
            Tool: "[GPT Researcher](/power-local-llm/gpt-researcher-review)",
            Licence: "Apache-2.0",
            "Key difference": "Agent that writes research reports on request"
          },
          {
            Tool: "[Feeds Fun](/power-local-llm/feeds-fun-review)",
            Licence: "BSD-3-Clause",
            "Key difference": "News reader that tags and scores feed entries"
          }
        ],
        note: "TrendRadar fits when you want a recurring digest pushed to you. The research tools fit a one-off question, and Feeds Fun fits reading feeds in a browser."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is TrendRadar only for Chinese news?",
            a: "No. You can add any RSS feed, and Hacker News and Yahoo Finance are enabled in the shipped file. The default hot lists are Chinese, though, and so are the configuration comments."
          },
          {
            q: "Can the reports be in English?",
            a: "Yes. Set the `language` field under `ai_analysis` and `ai_translation` to `English`. Translation covers titles, with the scope chosen in the same file."
          },
          {
            q: "Does it run on GitHub without a server?",
            a: "Yes, through GitHub Actions. The project requires a manual check-in within each 7-day cycle, and scheduled runs can start late."
          },
          {
            q: "Does asking the archive through MCP cost AI credits?",
            a: "The project's FAQ says querying stored data does not use `AI_API_KEY`; the chat model in your MCP client is billed there."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "TrendRadar suits people who want to stop scrolling feeds and are comfortable editing a YAML file. It is open source, filters by keyword without any AI and can run its AI steps on Ollama. The catches are the starting configuration, which points at a cloud model and Chinese output, a hot-list feed that depends on a third-party service, and web search that only works with DeepSeek."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[TrendRadar repository and README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — features, install, changelog, licence.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — default model, AI switches, sources and schedule.",
          "[Quick start](https://trendradar.sandev.cc/en/docs/quick-start/) and [AI analysis](https://trendradar.sandev.cc/en/docs/ai-analysis/) — running options and Ollama settings.",
          "[Official website](https://trendradar.sandev.cc/en/) — overview, FAQ links and version 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow) — the hot-list data service."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local Deep Research Review](/power-local-llm/local-deep-research-review)",
          "[Ollama Review](/power-local-llm/ollama-review)",
          "[Feeds Fun Review](/power-local-llm/feeds-fun-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "TrendRadar Review: Self-Hosted News Radar With Push Digests",
      description: "TrendRadar filters news and RSS feeds by your keywords on your own server and pushes a digest to Telegram, email or Slack. Setup, Ollama and data flow.",
      url: "https://www.promptquorum.com/power-local-llm/trendradar-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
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
      educationalLevel: "Intermediate",
      proficiencyLevel: "Expert",
      audience: {
        "@type": "Audience",
        audienceType: "Users of self-hosted news monitoring tools"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "TrendRadar",
          operatingSystem: "macOS, Linux, Windows",
          applicationCategory: "UtilitiesApplication",
          softwareVersion: "6.13.0",
          license: "https://www.gnu.org/licenses/gpl-3.0.html",
          url: "https://trendradar.sandev.cc/en/"
        },
        {
          "@type": "Thing",
          name: "News monitoring"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/trendradar-review"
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
          name: "TrendRadar Review",
          item: "https://www.promptquorum.com/power-local-llm/trendradar-review"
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
    heroImage: "/images/trendradar-review-hero-de.webp",
    title: "TrendRadar Review: Selbst gehostetes News-Radar mit Push",
    seoTitle: "TrendRadar Review: News-Radar selbst hosten mit Push",
    intro: "TrendRadar ist ein Open-Source-Werkzeug des GitHub-Nutzers sansan0, das Trendlisten, RSS-Feeds und geplante Websuchen sammelt, filtert und Ihnen einen Überblick schickt. Diese Rezension behandelt Einrichtung, Ollama, fremde Dienste und Alternativen auf Basis des [Repositorys](https://github.com/sansan0/TrendRadar), der Konfigurationsdatei und der [offiziellen Dokumentation](https://trendradar.sandev.cc/en/).",
    metaDescription: "TrendRadar filtert Nachrichten und RSS-Feeds nach Ihren Stichwörtern auf eigenem Server und schickt Überblicke per Telegram, E-Mail oder Slack.",
    twitterDescription: "TrendRadar Review: kostenloses, selbst gehostetes News-Radar, das per Stichwort ganz ohne KI filtert und Überblicke in Chat oder E-Mail schickt.",
    audience: "Alle, die einen selbst gehosteten Nachrichtenüberblick wollen und wissen müssen, was auf eigener Hardware läuft und was fremde Dienste aufruft.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TrendRadar Test",
    targetKeywords: [
      "trendradar test",
      "trendradar deutsch",
      "trendradar ollama",
      "trendradar docker",
      "trendradar mcp server",
      "news aggregator selbst hosten ki",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadar sammelt Trendlisten und RSS-Feeds auf Ihrem eigenen Server, filtert sie ohne jede KI nach Ihren Stichwörtern und schickt einen Überblick an Chat-Apps oder E-Mail.** KI-Analyse und Übersetzung können auf einem lokalen Ollama-Modell laufen; die mitgelieferte Konfiguration zeigt auf ein Cloud-Modell von DeepSeek, diese Einstellung ändern Sie also selbst.",
    quickAnswerTop: {
      de: {
        question: "Läuft TrendRadar ohne Cloud-KI?",
        answer: "Ja. Der voreingestellte Stichwortfilter ruft kein KI-Modell auf, und Analyse und Übersetzung können auf Ollama laufen: Modell auf `ollama_chat/<Modellname>` setzen, Serveradresse als `api_base` eintragen und als API-Schlüssel einen beliebigen Platzhalter. Die Websuche braucht weiterhin die DeepSeek-API.",
        bullets: [
          "Die mitgelieferte Konfiguration aktiviert Analyse und Übersetzung mit einem Cloud-Modell von DeepSeek.",
          "Überblicke gehen an Telegram, E-Mail, Slack, ntfy, Webhook und weitere Kanäle.",
          "Die Standard-Trendlisten stammen von chinesischen Plattformen; beliebige RSS-Feeds lassen sich ergänzen."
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
        label: "Was ist TrendRadar?",
        anchor: "what-is-trendradar"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "TrendRadar einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware und Software",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokales Modell nutzen",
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
        label: "Was Ihren Rechner verlässt",
        anchor: "data-flow"
      },
      {
        label: "Preis",
        anchor: "pricing"
      },
      {
        label: "Konkurrenten und Alternativen",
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
            text: "TrendRadar ist ein selbst gehosteter Wächter, der Schlagzeilen aus mehreren Quellen holt, die passenden behält und sie Ihnen zuschickt."
          },
          {
            type: "plain-terms",
            text: "Sie nennen Ihre Themen einmal, und ein Programm auf Ihrem Rechner oder Server beobachtet die Nachrichten und meldet sich."
          }
        ],
        items: [
          "Aktuelle Version: 6.13.0 vom 18. Dezember 2026, mit MCP-Server 5.0.0; der Code wurde zuletzt am 26. Dezember 2026 aktualisiert.",
          "Lizenz: GPL-3.0, Quellcode auf GitHub.",
          "Kosten: Die Software ist kostenlos; Cloud-KI und Websuche rechnet der jeweilige Anbieter ab.",
          "Betrieb: Docker, lokale Python-Installation mit uv oder GitHub Actions.",
          "Zustellung: zehn Kanäle, darunter Telegram, E-Mail, Slack, ntfy und ein allgemeiner Webhook."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat TrendRadar nicht selbst getestet. Diese Rezension stützt sich auf Repository, Konfigurationsdatei und Dokumentation des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie TrendRadar installieren",
        content: "**Öffnen Sie vor dem ersten Lauf die Konfigurationsdatei: Sie legt fest, welche fremden Dienste TrendRadar aufruft.**",
        items: [
          "Standardmodell: Die [mitgelieferte Konfiguration](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) trägt das Cloud-Modell `deepseek/deepseek-flash` ein, mit aktiver Analyse und Übersetzung und Chinesisch als Ausgabesprache.",
          "Bekannte Grenze: Auf GitHub Actions stoppt das Projekt den Zeitplan ohne Check-in alle 7 Tage, und für den Verlauf braucht es externen Speicher.",
          "Vorsicht: `docker/.env` gehört zum Repository und wird von git verfolgt. Committen oder pushen Sie die Datei nie, wenn Schlüssel oder Webhooks darin stehen.",
          "Alternativen: [Local Deep Research](/de/power-local-llm/local-deep-research-review), [Vane](/de/power-local-llm/vane-review) oder [Feeds Fun](/de/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "Was ist TrendRadar?",
        content: [
          "**TrendRadar ist ein Python-Programm, das nach Zeitplan Schlagzeilen sammelt, filtert und als Bericht ausliefert.** Quellen sind Trendlisten von Plattformen wie Zhihu, Weibo, Bilibili, Baidu und Douyin, beliebige RSS- oder Atom-Feeds und Websuchen zu Themen, die Sie notieren.",
          "Gefiltert wird mit einer Stichwortdatei oder wahlweise mit einem KI-Klassifikator. Die Treffer gehen an Chat-Apps oder per E-Mail und in einen HTML-Bericht; gespeichert wird in SQLite. Ein eigener MCP-Server (Model Context Protocol) lässt KI-Clients wie Cherry Studio das Archiv abfragen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**TrendRadar wird im Terminal oder über GitHub eingerichtet; eine App zum Doppelklicken ist es nicht.**"
        ],
        columns: [
          "Weg",
          "So geht es"
        ],
        rows: [
          {
            Weg: "Docker",
            "So geht es": "`git clone https://github.com/sansan0/TrendRadar.git`, dann `docker compose up -d` in `docker/`"
          },
          {
            Weg: "Lokal mit uv",
            "So geht es": "`uv sync`, danach `uv run python -m trendradar`"
          },
          {
            Weg: "GitHub Actions",
            "So geht es": "Kopie aus der Vorlage erstellen und Schlüssel als Repository-Secrets eintragen"
          },
          {
            Weg: "Website",
            "So geht es": "[trendradar.sandev.cc](https://trendradar.sandev.cc/de/)"
          },
          {
            Weg: "Dokumentation",
            "So geht es": "[Schnellstart](https://trendradar.sandev.cc/de/docs/quick-start/)"
          },
          {
            Weg: "Datenschutzerklärung",
            "So geht es": "Keine eigene Seite auf der Projektwebsite gefunden"
          },
          {
            Weg: "Quellcode",
            "So geht es": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "Die Dokumentation empfiehlt für den Dauerbetrieb Docker und verlangt mindestens einen eingerichteten Zustellkanal. Der lokale Betrieb braucht Python 3.12 oder neuer, das uv bereitstellen kann. Ein [Konfigurationseditor](https://sansan0.github.io/TrendRadar/) im Browser hilft bei den Einstellungen."
      },
      setup: {
        id: "setup",
        title: "TrendRadar einrichten",
        content: [
          "**Für den Dauerbetrieb empfiehlt die Dokumentation Docker.**"
        ],
        numberedItems: [
          "Klonen Sie das Repository mit `git clone https://github.com/sansan0/TrendRadar.git` (oder `uv sync` für den lokalen Lauf, oder die GitHub-Vorlage für Actions).",
          "Tragen Sie Ihre Themen in `config/frequency_words.txt` ein.",
          "Richten Sie mindestens einen Zustellkanal ein, etwa Bot-Token und Chat-ID für Telegram, in der Konfiguration oder per Umgebungsvariablen.",
          "Für KI-Funktionen stellen Sie den Abschnitt `ai` auf Ollama oder Ihren Anbieter ein und wählen die Berichtssprache.",
          "Starten Sie im Ordner `docker/` mit `docker compose up -d`; `--doctor` prüft die Einstellungen."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware und Software",
        content: [
          "**TrendRadar sammelt und filtert Text; naheliegend ist ein Rechner, NAS oder Server mit Docker, der dauerhaft läuft.**"
        ],
        items: [
          "**Docker:** für Server oder NAS.",
          "**Lokaler Lauf:** Python 3.12 oder neuer, das uv bereitstellen kann.",
          "**Ohne Server:** GitHub Actions, für den Verlauf mit S3-kompatiblem Speicher wie Cloudflare R2.",
          "**Lokales KI-Modell:** Ollama braucht je nach Modell eigenen Speicher und eigene Rechenleistung."
        ]
      },
      localModel: {
        id: "local-model",
        title: "Lokales Modell nutzen",
        content: [
          "**Damit Analyse und Übersetzung auf Ihrer Hardware bleiben, stellen Sie den Abschnitt `ai` in `config/config.yaml` auf Ollama um.**"
        ],
        numberedItems: [
          "Ollama starten und ein Modell laden.",
          "`ai.model` auf `ollama_chat/` plus Modellname setzen.",
          "`ai.api_base` auf die Adresse Ihres Ollama-Servers setzen.",
          "`ai.api_key` auf einen beliebigen nicht leeren Platzhalter setzen; TrendRadar verlangt ihn.",
          "Die beiden Felder `language` unter `ai_analysis` und `ai_translation` auf Ihre Lesesprache setzen."
        ],
        callouts: [
          {
            type: "note",
            text: "Umgebungsvariablen wie `AI_MODEL` und `AI_API_BASE` haben Vorrang vor der Datei, prüfen Sie also auch `docker/.env`. Aus Docker heraus muss die Adresse im Container erreichbar sein. `--doctor` prüft die Einstellungen, schickt aber keine Testanfrage an das Modell."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Wenige Themen beobachten.** Firmen- oder Produktnamen als Stichwörter eintragen und passende Schlagzeilen aufs Handy schicken lassen.",
          "**KI-Briefing ergänzen.** Mit aktivierter Analyse kommen Trends, Stimmung und schwache Signale in den Überblick.",
          "**Eigene Quellen verfolgen.** RSS- oder Atom-Feeds neben den Trendlisten ergänzen.",
          "**Das Archiv befragen.** Den MCP-Server an einen Client wie Cherry Studio anschließen und gespeicherte Schlagzeilen im Chat abfragen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein `!Wort` entfernt zu viel.** Laut FAQ gilt jeder Ausschluss für alle Stichwortgruppen, nicht nur für die eigene.",
          "**Kurze Stichwörter treffen Wortteile.** `AI` trifft auch „email“; die FAQ schlägt `/\\bAI\\b/` vor.",
          "**Stichwortdatei löschen, um alles zu erhalten.** Lassen Sie stattdessen den Gruppenabschnitt leer; eine fehlende Datei führt zu einem Fehler.",
          "**Schlüssel in `docker/.env` eintragen.** git verfolgt die Datei; die README empfiehlt eine ignorierte `docker/.env.local` oder Umgebungsvariablen.",
          "**Änderungen wirken in Docker nicht.** Umgebungsvariablen überschreiben `config.yaml`; nach Änderungen den Container neu starten."
        ],
        note: "Quellen: [FAQ](https://trendradar.sandev.cc/en/faq/) und [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) des Projekts."
      },
      privacy: {
        id: "data-flow",
        title: "Was Ihren Rechner verlässt",
        content: [
          "**Programm und Datenbank können auf eigener Hardware laufen, mehrere Funktionen rufen jedoch fremde Dienste auf.** In der Voreinstellung gehen die ausgewählten Schlagzeilen für Analyse und Übersetzung an die DeepSeek-API, sofern ein Schlüssel gesetzt ist.",
          "Die Websuche ist ab Werk aus. Ist sie aktiv, gehen Ihre Suchthemen an DeepSeek, den einzigen eingebauten Suchanbieter.",
          "Die Trendlisten kommen von der API des quelloffenen Projekts [newsnow](https://github.com/ourongxing/newsnow). Die README bittet um maßvolle Abrufhäufigkeit; newsnow lässt sich selbst hosten und per `api_url` eintragen.",
          "Die Überblicke laufen über den Zustelldienst, den Sie wählen.",
          "Seit MCP-Server 5.0.0 lauscht der HTTP-Modus standardmäßig auf `127.0.0.1`. `MCP_HTTP_TOKEN` ist anfangs leer, also ohne Anmeldung; setzen Sie ihn, bevor der Server hinter einen Proxy kommt."
        ],
        callouts: [
          {
            type: "note",
            text: "Laut FAQ des Projekts bleiben die Daten im eigenen Speicher oder S3-Bucket und werden an keine fremde Analyseplattform übertragen."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preis",
        content: [
          "**TrendRadar selbst ist unter GPL-3.0 kostenlos; Kosten können durch angebundene Dienste entstehen.**"
        ],
        columns: [
          "Posten",
          "Wer abrechnet",
          "Hinweis"
        ],
        rows: [
          {
            Posten: "Software",
            "Wer abrechnet": "Niemand",
            Hinweis: "Open Source"
          },
          {
            Posten: "KI-Analyse",
            "Wer abrechnet": "Ihr Modellanbieter",
            Hinweis: "Mit lokalem Ollama-Modell keine Anbietergebühr"
          },
          {
            Posten: "Websuche",
            "Wer abrechnet": "DeepSeek",
            Hinweis: "API-Schlüssel nötig"
          },
          {
            Posten: "Server",
            "Wer abrechnet": "Gegebenenfalls Ihr Hoster",
            Hinweis: "Ein Heimrechner oder NAS genügt auch"
          },
          {
            Posten: "Externer Speicher",
            "Wer abrechnet": "Ihr Speicheranbieter",
            Hinweis: "Bei GitHub Actions; laut README hat Cloudflare R2 ein Gratiskontingent"
          }
        ],
        note: "Laut README verlangt Cloudflare vor der Aktivierung von R2 ein Zahlungsmittel. Anbieterpreise ändern sich; prüfen Sie sie auf der Seite des Anbieters."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "Werkzeug",
          "Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            Werkzeug: "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            Lizenz: "MIT",
            "Wesentlicher Unterschied": "Recherchiert eine Frage in mehreren Schritten mit Quellen"
          },
          {
            Werkzeug: "[Vane](/de/power-local-llm/vane-review)",
            Lizenz: "MIT",
            "Wesentlicher Unterschied": "Beantwortet Fragen aus der Websuche mit Quellen"
          },
          {
            Werkzeug: "[GPT Researcher](/de/power-local-llm/gpt-researcher-review)",
            Lizenz: "Apache-2.0",
            "Wesentlicher Unterschied": "Agent, der auf Anfrage Rechercheberichte schreibt"
          },
          {
            Werkzeug: "[Feeds Fun](/de/power-local-llm/feeds-fun-review)",
            Lizenz: "BSD-3-Clause",
            "Wesentlicher Unterschied": "Nachrichtenleser, der Einträge verschlagwortet und bewertet"
          }
        ],
        note: "TrendRadar passt, wenn ein wiederkehrender Überblick zu Ihnen kommen soll. Die Recherche-Werkzeuge eignen sich für Einzelfragen, Feeds Fun zum Lesen im Browser."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist TrendRadar nur für chinesische Nachrichten?",
            a: "Nein. Sie können jeden RSS-Feed eintragen; Hacker News und Yahoo Finance sind ab Werk aktiv. Die voreingestellten Trendlisten sind aber chinesisch, ebenso die Kommentare in der Konfiguration."
          },
          {
            q: "Können die Berichte auf Deutsch erscheinen?",
            a: "Ja. Setzen Sie das Feld `language` unter `ai_analysis` und `ai_translation` etwa auf `German`. Übersetzt werden Titel; den Umfang wählen Sie in derselben Datei."
          },
          {
            q: "Läuft es ohne eigenen Server auf GitHub?",
            a: "Ja, über GitHub Actions. Das Projekt verlangt innerhalb jedes 7-Tage-Zyklus einen manuellen Check-in, und geplante Läufe können sich verspäten."
          },
          {
            q: "Kostet eine Archivabfrage über MCP KI-Guthaben?",
            a: "Laut FAQ des Projekts verbraucht die Abfrage gespeicherter Daten den `AI_API_KEY` nicht; das Chat-Modell Ihres MCP-Clients wird dort abgerechnet."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "TrendRadar passt zu allen, die nicht mehr durch Feeds scrollen wollen und sich eine YAML-Datei zutrauen. Es ist quelloffen, filtert per Stichwort ganz ohne KI und kann die KI-Schritte auf Ollama ausführen. Die Haken: eine Ausgangskonfiguration mit Cloud-Modell und chinesischer Ausgabe, Trendlisten über einen fremden Dienst und eine Websuche, die nur mit DeepSeek funktioniert."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[TrendRadar-Repository und README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — Funktionen, Installation, Änderungen, Lizenz.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — Standardmodell, KI-Schalter, Quellen und Zeitplan.",
          "[Schnellstart](https://trendradar.sandev.cc/de/docs/quick-start/) und [KI-Analyse](https://trendradar.sandev.cc/de/docs/ai-analysis/) — Betriebsarten und Ollama-Einstellungen.",
          "[Offizielle Website](https://trendradar.sandev.cc/de/) — Überblick und Version 6.13.0. [FAQ](https://trendradar.sandev.cc/de/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow) — der Dienst hinter den Trendlisten."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Local Deep Research im Test](/de/power-local-llm/local-deep-research-review)",
          "[Ollama im Test](/de/power-local-llm/ollama-review)",
          "[Feeds Fun im Test](/de/power-local-llm/feeds-fun-review)",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    heroImage: "/images/trendradar-review-hero-es.webp",
    title: "TrendRadar Reseña: radar de noticias autoalojado con resúmenes",
    seoTitle: "TrendRadar Reseña: radar de noticias propio con alertas",
    intro: "TrendRadar es una herramienta de código abierto del usuario de GitHub sansan0 que recopila listas de tendencias, fuentes RSS y búsquedas web programadas, las filtra y te envía un resumen. Esta reseña trata la instalación, Ollama, los servicios externos y las alternativas a partir del [repositorio](https://github.com/sansan0/TrendRadar), su configuración y la [documentación oficial](https://trendradar.sandev.cc/en/).",
    metaDescription: "TrendRadar filtra noticias y RSS según tus palabras clave en tu servidor y envía un resumen por Telegram, correo o Slack. Instalación y Ollama.",
    twitterDescription: "Reseña de TrendRadar: radar de noticias gratuito y autoalojado que filtra por palabras clave sin IA y envía resúmenes por chat o correo.",
    audience: "Personas que quieren un resumen de noticias autoalojado y necesitan saber qué se ejecuta en su hardware y qué llama a servicios externos.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de TrendRadar",
    targetKeywords: [
      "trendradar reseña",
      "trendradar español",
      "trendradar ollama",
      "trendradar docker",
      "trendradar servidor mcp",
      "agregador de noticias con ia autoalojado",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadar recopila tendencias y fuentes RSS en tu propio servidor, las filtra por tus palabras clave sin necesitar ninguna IA y envía un resumen por chat o correo.** El análisis y la traducción con IA pueden ejecutarse con un modelo local en Ollama; la configuración incluida apunta a un modelo en la nube de DeepSeek, así que ese ajuste lo cambias tú.",
    quickAnswerTop: {
      es: {
        question: "¿Puede TrendRadar funcionar sin una IA en la nube?",
        answer: "Sí. El filtrado por palabras clave, el predeterminado, no llama a ningún modelo, y el análisis y la traducción pueden usar Ollama: pon el modelo como `ollama_chat/<nombre>`, la dirección del servidor en `api_base` y cualquier texto como clave API. La búsqueda web sigue necesitando la API de DeepSeek.",
        bullets: [
          "La configuración incluida activa análisis y traducción con un modelo en la nube de DeepSeek.",
          "Los resúmenes llegan a Telegram, correo, Slack, ntfy, webhook y otros canales.",
          "Las tendencias por defecto vienen de plataformas chinas; puedes añadir cualquier fuente RSS."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es TrendRadar?",
        anchor: "what-is-trendradar"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar TrendRadar",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y software",
        anchor: "hardware-requirements"
      },
      {
        label: "Usar un modelo local",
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
        label: "Qué sale de tu equipo",
        anchor: "data-flow"
      },
      {
        label: "Precio",
        anchor: "pricing"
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
            text: "TrendRadar es un monitor autoalojado que toma titulares de varias fuentes, conserva los que te interesan y te los envía."
          },
          {
            type: "plain-terms",
            text: "Indicas tus temas una vez y un programa en tu ordenador o servidor vigila las noticias y te informa."
          }
        ],
        items: [
          "Versión actual: 6.13.0 del 18 de diciembre de 2026, con el servidor MCP 5.0.0; el código se actualizó por última vez el 26 de diciembre de 2026.",
          "Licencia: GPL-3.0, con el código en GitHub.",
          "Coste: el programa es gratuito; la IA en la nube y la búsqueda web las cobra su proveedor.",
          "Formas de ejecutarlo: Docker, instalación local de Python con uv o GitHub Actions.",
          "Entrega: diez canales, entre ellos Telegram, correo, Slack, ntfy y un webhook genérico."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado TrendRadar en la práctica. Esta reseña se basa en el repositorio, el archivo de configuración y la documentación del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar TrendRadar",
        content: "**Abre el archivo de configuración antes de la primera ejecución: decide qué servicios externos llama TrendRadar.**",
        items: [
          "Modelo por defecto: la [configuración incluida](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) define `deepseek/deepseek-flash`, un modelo en la nube, con análisis y traducción activados y chino como idioma de salida.",
          "Límite conocido: en GitHub Actions el proyecto detiene la programación si no confirmas cada 7 días, y el historial necesita almacenamiento remoto.",
          "Cuidado: `docker/.env` forma parte del repositorio y git lo rastrea. No lo confirmes ni lo subas después de añadir claves o direcciones de webhook.",
          "Alternativas: [Local Deep Research](/es/power-local-llm/local-deep-research-review), [Vane](/es/power-local-llm/vane-review) o [Feeds Fun](/es/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "¿Qué es TrendRadar?",
        content: [
          "**TrendRadar es un programa en Python que recoge titulares según un horario, los filtra y entrega un informe.** Sus fuentes son listas de tendencias de plataformas como Zhihu, Weibo, Bilibili, Baidu y Douyin, cualquier fuente RSS o Atom y búsquedas web sobre los temas que anotes.",
          "Filtra con un archivo de palabras clave o, si quieres, con un clasificador de IA. Los resultados van a aplicaciones de chat o al correo y a un informe HTML, y se guardan en SQLite. Un servidor MCP (Model Context Protocol) aparte permite que un cliente de IA como Cherry Studio consulte el archivo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**TrendRadar se configura desde la terminal o a través de GitHub; no es una aplicación de doble clic.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "`git clone https://github.com/sansan0/TrendRadar.git` y `docker compose up -d` en `docker/`"
          },
          {
            "Opción": "Local con uv",
            "Cómo obtenerlo": "`uv sync` y después `uv run python -m trendradar`"
          },
          {
            "Opción": "GitHub Actions",
            "Cómo obtenerlo": "Crea una copia desde la plantilla y añade tus claves como Secrets del repositorio"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[Guía rápida](https://trendradar.sandev.cc/en/docs/quick-start/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró una página propia en el sitio del proyecto"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "La documentación recomienda Docker para uso prolongado y pide configurar al menos un canal de envío. La ejecución local requiere Python 3.12 o posterior, que uv puede proporcionar. Un [editor de configuración](https://sansan0.github.io/TrendRadar/) en el navegador ayuda con los ajustes."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar TrendRadar",
        content: [
          "**Para uso continuado, la documentación recomienda Docker.**"
        ],
        numberedItems: [
          "Clona el repositorio con `git clone https://github.com/sansan0/TrendRadar.git` (o usa `uv sync` en local, o la plantilla de GitHub para Actions).",
          "Escribe tus temas en `config/frequency_words.txt`.",
          "Configura al menos un canal de envío, por ejemplo el token del bot y el ID de chat de Telegram, en la configuración o en variables de entorno.",
          "Para la IA, ajusta la sección `ai` a Ollama o a tu proveedor y elige el idioma del informe.",
          "En la carpeta `docker/` ejecuta `docker compose up -d`; `--doctor` revisa los ajustes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware y software",
        content: [
          "**TrendRadar recopila y filtra texto, así que le va bien un equipo, NAS o servidor con Docker siempre encendido.**"
        ],
        items: [
          "**Docker:** para servidor o NAS.",
          "**Ejecución local:** Python 3.12 o posterior, que uv puede proporcionar.",
          "**Sin servidor:** GitHub Actions, con almacenamiento compatible con S3 como Cloudflare R2 para el historial.",
          "**Modelo local:** Ollama necesita memoria y potencia propias según el modelo."
        ]
      },
      localModel: {
        id: "local-model",
        title: "Usar un modelo local",
        content: [
          "**Para que el análisis y la traducción se queden en tu hardware, apunta la sección `ai` de `config/config.yaml` a Ollama.**"
        ],
        numberedItems: [
          "Arranca Ollama y descarga un modelo.",
          "Pon `ai.model` en `ollama_chat/` seguido del nombre del modelo.",
          "Pon en `ai.api_base` la dirección de tu servidor Ollama.",
          "Pon en `ai.api_key` cualquier texto no vacío; TrendRadar lo exige.",
          "Cambia los dos campos `language` de `ai_analysis` y `ai_translation` al idioma que lees."
        ],
        callouts: [
          {
            type: "note",
            text: "Variables de entorno como `AI_MODEL` y `AI_API_BASE` tienen prioridad sobre el archivo, así que revisa también `docker/.env`. Desde Docker, la dirección debe ser accesible dentro del contenedor. `--doctor` comprueba los ajustes, pero no envía ninguna petición de prueba al modelo."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Vigilar pocos temas.** Anota nombres de empresas o productos y recibe en el móvil los titulares que coincidan.",
          "**Añadir un informe con IA.** El análisis suma al resumen tendencias, tono y señales débiles.",
          "**Seguir tus fuentes.** Añade fuentes RSS o Atom junto a las tendencias.",
          "**Preguntar al archivo.** Conecta el servidor MCP a un cliente como Cherry Studio y consulta los titulares guardados."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Un `!palabra` elimina demasiado.** Según las preguntas frecuentes, cada exclusión se aplica a todos los grupos.",
          "**Las palabras cortas coinciden dentro de otras.** `AI` también coincide con «email»; se sugiere `/\\bAI\\b/`.",
          "**Borrar el archivo de palabras para recibirlo todo.** Deja vacía la sección de grupos; si falta el archivo, hay un error.",
          "**Poner claves en `docker/.env`.** git rastrea ese archivo; el README sugiere un `docker/.env.local` ignorado o variables de entorno.",
          "**Cambios sin efecto en Docker.** Las variables de entorno prevalecen sobre `config.yaml`; reinicia el contenedor."
        ],
        note: "Fuentes: [preguntas frecuentes](https://trendradar.sandev.cc/en/faq/) y [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) del proyecto."
      },
      privacy: {
        id: "data-flow",
        title: "Qué sale de tu equipo",
        content: [
          "**El programa y su base de datos pueden ejecutarse en tu hardware, pero varias funciones llaman a servicios externos.** Con los ajustes iniciales, el análisis y la traducción envían los titulares seleccionados a la API de DeepSeek, si hay una clave.",
          "La búsqueda web viene desactivada. Al activarla, tus temas van a DeepSeek, el único proveedor de búsqueda integrado.",
          "Las listas de tendencias llegan de la API del proyecto de código abierto [newsnow](https://github.com/ourongxing/newsnow). El README pide moderar la frecuencia de las peticiones, y puedes alojar newsnow tú y definir `api_url`.",
          "Los resúmenes viajan por el servicio de envío que elijas.",
          "Desde el servidor MCP 5.0.0, el modo HTTP escucha por defecto en `127.0.0.1`. `MCP_HTTP_TOKEN` está vacío al principio, es decir, sin autenticación; defínelo antes de ponerlo tras un proxy."
        ],
        callouts: [
          {
            type: "note",
            text: "Según las preguntas frecuentes del proyecto, los datos se quedan en tu almacenamiento o bucket S3 y no se envían a ninguna plataforma de análisis de terceros."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Precio",
        content: [
          "**TrendRadar es gratuito bajo GPL-3.0; los posibles costes vienen de los servicios que conectes.**"
        ],
        columns: [
          "Concepto",
          "Quién cobra",
          "Nota"
        ],
        rows: [
          {
            Concepto: "Programa",
            "Quién cobra": "Nadie",
            Nota: "Código abierto"
          },
          {
            Concepto: "Análisis con IA",
            "Quién cobra": "Tu proveedor de modelos",
            Nota: "Sin cuota de proveedor con un modelo local en Ollama"
          },
          {
            Concepto: "Búsqueda web",
            "Quién cobra": "DeepSeek",
            Nota: "Necesita clave API"
          },
          {
            Concepto: "Servidor",
            "Quién cobra": "Tu alojamiento, si lo hay",
            Nota: "También sirve un ordenador doméstico o un NAS"
          },
          {
            Concepto: "Almacenamiento remoto",
            "Quién cobra": "Tu proveedor",
            Nota: "Para GitHub Actions; según el README, Cloudflare R2 tiene nivel gratuito"
          }
        ],
        note: "Según el README, Cloudflare pide un medio de pago antes de activar R2. Los precios cambian: consúltalos en la página del proveedor."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            Licencia: "MIT",
            "Diferencia principal": "Investiga una pregunta en varios pasos y cita fuentes"
          },
          {
            Herramienta: "[Vane](/es/power-local-llm/vane-review)",
            Licencia: "MIT",
            "Diferencia principal": "Responde preguntas con búsqueda web y citas"
          },
          {
            Herramienta: "[GPT Researcher](/es/power-local-llm/gpt-researcher-review)",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Agente que redacta informes de investigación por encargo"
          },
          {
            Herramienta: "[Feeds Fun](/es/power-local-llm/feeds-fun-review)",
            Licencia: "BSD-3-Clause",
            "Diferencia principal": "Lector de noticias que etiqueta y puntúa las entradas"
          }
        ],
        note: "TrendRadar encaja si quieres recibir un resumen periódico. Las herramientas de investigación sirven para una pregunta puntual, y Feeds Fun para leer en el navegador."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿TrendRadar es solo para noticias chinas?",
            a: "No. Puedes añadir cualquier fuente RSS, y Hacker News y Yahoo Finance vienen activadas. Eso sí, las listas de tendencias predeterminadas son chinas, igual que los comentarios de la configuración."
          },
          {
            q: "¿Pueden salir los informes en español?",
            a: "Sí. Pon el campo `language` de `ai_analysis` y `ai_translation` en `Spanish`, por ejemplo. Se traducen títulos, con el alcance que elijas en el mismo archivo."
          },
          {
            q: "¿Funciona en GitHub sin servidor?",
            a: "Sí, con GitHub Actions. El proyecto exige una confirmación manual dentro de cada ciclo de 7 días, y las ejecuciones programadas pueden retrasarse."
          },
          {
            q: "¿Consultar el archivo por MCP gasta saldo de IA?",
            a: "Según las preguntas frecuentes del proyecto, consultar datos guardados no usa `AI_API_KEY`; el modelo de chat de tu cliente MCP se factura allí."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "TrendRadar conviene a quien quiere dejar de repasar fuentes y se maneja con un archivo YAML. Es de código abierto, filtra por palabras clave sin IA y puede ejecutar los pasos de IA en Ollama. Las pegas son la configuración inicial, que apunta a un modelo en la nube y escribe en chino, unas listas que dependen de un servicio ajeno y una búsqueda web que solo funciona con DeepSeek."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README de TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — funciones, instalación, cambios y licencia.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — modelo por defecto, interruptores de IA, fuentes y horario.",
          "[Guía rápida](https://trendradar.sandev.cc/en/docs/quick-start/) y [análisis con IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) — formas de ejecución y ajustes de Ollama.",
          "[Sitio oficial](https://trendradar.sandev.cc/en/) — presentación y versión 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow) — el servicio de las listas de tendencias."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Local Deep Research](/es/power-local-llm/local-deep-research-review)",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review)",
          "[Reseña de Feeds Fun](/es/power-local-llm/feeds-fun-review)",
          "[Directorio de software de IA local](/es/directory)"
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
    heroImage: "/images/trendradar-review-hero-fr.webp",
    title: "TrendRadar Avis : veille auto-hébergée avec résumés poussés",
    seoTitle: "TrendRadar Avis : veille auto-hébergée et alertes",
    intro: "TrendRadar est un outil open source de l’utilisateur GitHub sansan0 qui collecte listes de tendances, flux RSS et recherches web planifiées, les filtre et vous envoie un résumé. Cet avis traite de l’installation, d’Ollama, des services externes et des alternatives à partir du [dépôt du projet](https://github.com/sansan0/TrendRadar), de sa configuration et de la [documentation officielle](https://trendradar.sandev.cc/en/).",
    metaDescription: "TrendRadar filtre actus et flux RSS selon vos mots-clés sur votre serveur et envoie un résumé sur Telegram, e-mail ou Slack. Installation et Ollama.",
    twitterDescription: "Avis TrendRadar : radar d’actualités gratuit et auto-hébergé, qui filtre par mots-clés sans IA et envoie des résumés par messagerie ou e-mail.",
    audience: "Ceux qui veulent une veille d’actualité auto-hébergée et doivent savoir ce qui tourne sur leur matériel et ce qui appelle des services externes.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis TrendRadar",
    targetKeywords: [
      "trendradar avis",
      "trendradar français",
      "trendradar ollama",
      "trendradar docker",
      "trendradar serveur mcp",
      "veille actualité ia auto-hébergée",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadar collecte tendances et flux RSS sur votre propre serveur, les filtre selon vos mots-clés sans aucune IA et envoie un résumé par messagerie ou e-mail.** L’analyse et la traduction par IA peuvent tourner sur un modèle Ollama local ; la configuration livrée pointe vers un modèle cloud DeepSeek, réglage que vous modifiez vous-même.",
    quickAnswerTop: {
      fr: {
        question: "TrendRadar peut-il fonctionner sans IA cloud ?",
        answer: "Oui. Le filtre par mots-clés, par défaut, n’appelle aucun modèle, et l’analyse et la traduction peuvent utiliser Ollama : réglez le modèle sur `ollama_chat/<nom>`, indiquez l’adresse du serveur dans `api_base` et un texte quelconque comme clé API. La recherche web exige toujours l’API DeepSeek.",
        bullets: [
          "La configuration livrée active analyse et traduction avec un modèle cloud DeepSeek.",
          "Les résumés partent sur Telegram, e-mail, Slack, ntfy, webhook et d’autres canaux.",
          "Les tendances par défaut viennent de plateformes chinoises ; vous pouvez ajouter n’importe quel flux RSS."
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
        label: "Qu’est-ce que TrendRadar ?",
        anchor: "what-is-trendradar"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer TrendRadar",
        anchor: "setup"
      },
      {
        label: "Matériel et logiciels requis",
        anchor: "hardware-requirements"
      },
      {
        label: "Utiliser un modèle local",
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
        label: "Ce qui quitte votre machine",
        anchor: "data-flow"
      },
      {
        label: "Prix",
        anchor: "pricing"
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
            text: "TrendRadar est un moniteur auto-hébergé qui récupère des titres de plusieurs sources, garde ceux qui vous concernent et vous les envoie."
          },
          {
            type: "plain-terms",
            text: "Vous indiquez vos sujets une fois, et un programme sur votre ordinateur ou serveur surveille l’actualité et vous rend compte."
          }
        ],
        items: [
          "Version actuelle : 6.13.0 du 18 décembre 2026, avec le serveur MCP 5.0.0 ; le code a été mis à jour pour la dernière fois le 26 décembre 2026.",
          "Licence : GPL-3.0, code source sur GitHub.",
          "Coût : le logiciel est gratuit ; l’IA cloud et la recherche web sont facturées par leur fournisseur.",
          "Modes d’exécution : Docker, installation Python locale avec uv ou GitHub Actions.",
          "Envoi : dix canaux, dont Telegram, e-mail, Slack, ntfy et un webhook générique."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé TrendRadar en conditions réelles. Cet avis s’appuie sur le dépôt, le fichier de configuration et la documentation du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer TrendRadar",
        content: "**Ouvrez le fichier de configuration avant la première exécution : il décide des services externes appelés par TrendRadar.**",
        items: [
          "Modèle par défaut : la [configuration livrée](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) définit `deepseek/deepseek-flash`, un modèle cloud, avec analyse et traduction activées et le chinois en sortie.",
          "Limite connue : sur GitHub Actions, le projet arrête la planification sans confirmation tous les 7 jours, et l’historique exige un stockage distant.",
          "Attention : `docker/.env` fait partie du dépôt et git le suit. Ne le validez ni ne le poussez après y avoir ajouté des clés ou des adresses de webhook.",
          "Alternatives : [Local Deep Research](/fr/power-local-llm/local-deep-research-review), [Vane](/fr/power-local-llm/vane-review) ou [Feeds Fun](/fr/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "Qu’est-ce que TrendRadar ?",
        content: [
          "**TrendRadar est un programme Python qui collecte des titres selon un horaire, les filtre et livre un rapport.** Ses sources sont les listes de tendances de plateformes comme Zhihu, Weibo, Bilibili, Baidu et Douyin, tout flux RSS ou Atom et des recherches web sur les sujets que vous notez.",
          "Le filtrage utilise un fichier de mots-clés ou, au choix, un classificateur IA. Les résultats partent vers une messagerie ou par e-mail et dans un rapport HTML, stockés dans SQLite. Un serveur MCP (Model Context Protocol) séparé permet à un client d’IA comme Cherry Studio d’interroger l’archive."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**TrendRadar se configure dans un terminal ou via GitHub ; ce n’est pas une application à double-cliquer.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Docker",
            "Comment l’obtenir": "`git clone https://github.com/sansan0/TrendRadar.git`, puis `docker compose up -d` dans `docker/`"
          },
          {
            Option: "En local avec uv",
            "Comment l’obtenir": "`uv sync`, puis `uv run python -m trendradar`"
          },
          {
            Option: "GitHub Actions",
            "Comment l’obtenir": "Créez une copie depuis le modèle et ajoutez vos clés comme Secrets du dépôt"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)"
          },
          {
            Option: "Documentation",
            "Comment l’obtenir": "[Démarrage rapide](https://trendradar.sandev.cc/en/docs/quick-start/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "Aucune page dédiée trouvée sur le site du projet"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "La documentation recommande Docker pour un usage durable et demande de configurer au moins un canal d’envoi. L’exécution locale exige Python 3.12 ou plus récent, que uv peut fournir. Un [éditeur de configuration](https://sansan0.github.io/TrendRadar/) dans le navigateur aide aux réglages."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer TrendRadar",
        content: [
          "**Pour un usage durable, la documentation recommande Docker.**"
        ],
        numberedItems: [
          "Clonez le dépôt avec `git clone https://github.com/sansan0/TrendRadar.git` (ou `uv sync` pour un lancement local, ou le modèle GitHub pour Actions).",
          "Inscrivez vos sujets dans `config/frequency_words.txt`.",
          "Configurez au moins un canal d’envoi, par exemple le jeton du bot et l’identifiant de chat Telegram, dans la configuration ou des variables d’environnement.",
          "Pour l’IA, réglez la section `ai` sur Ollama ou votre fournisseur et choisissez la langue des rapports.",
          "Dans le dossier `docker/`, lancez `docker compose up -d` ; `--doctor` vérifie les réglages."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Matériel et logiciels requis",
        content: [
          "**TrendRadar collecte et filtre du texte : un ordinateur, NAS ou serveur sous Docker allumé en permanence lui convient.**"
        ],
        items: [
          "**Docker :** pour un serveur ou un NAS.",
          "**Lancement local :** Python 3.12 ou plus récent, que uv peut fournir.",
          "**Sans serveur :** GitHub Actions, avec un stockage compatible S3 comme Cloudflare R2 pour l’historique.",
          "**Modèle local :** Ollama demande sa propre mémoire et puissance de calcul, selon le modèle."
        ]
      },
      localModel: {
        id: "local-model",
        title: "Utiliser un modèle local",
        content: [
          "**Pour que l’analyse et la traduction restent sur votre matériel, dirigez la section `ai` de `config/config.yaml` vers Ollama.**"
        ],
        numberedItems: [
          "Démarrez Ollama et téléchargez un modèle.",
          "Réglez `ai.model` sur `ollama_chat/` suivi du nom du modèle.",
          "Indiquez dans `ai.api_base` l’adresse de votre serveur Ollama.",
          "Mettez dans `ai.api_key` une valeur non vide quelconque ; TrendRadar l’exige.",
          "Réglez les deux champs `language` de `ai_analysis` et `ai_translation` sur votre langue de lecture."
        ],
        callouts: [
          {
            type: "note",
            text: "Des variables d’environnement comme `AI_MODEL` et `AI_API_BASE` priment sur le fichier : vérifiez aussi `docker/.env`. Depuis Docker, l’adresse doit être joignable dans le conteneur. `--doctor` contrôle les réglages sans envoyer de requête d’essai au modèle."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Suivre quelques sujets.** Saisissez des noms d’entreprises ou de produits et recevez les titres correspondants sur votre téléphone.",
          "**Ajouter un briefing IA.** L’analyse ajoute au résumé tendances, tonalité et signaux faibles.",
          "**Suivre vos sources.** Ajoutez des flux RSS ou Atom à côté des tendances.",
          "**Interroger l’archive.** Reliez le serveur MCP à un client comme Cherry Studio et questionnez les titres enregistrés."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Un `!mot` élimine trop.** Selon la FAQ, chaque exclusion s’applique à tous les groupes de mots-clés.",
          "**Les mots courts trouvent des fragments.** `AI` correspond aussi à « email » ; la FAQ propose `/\\bAI\\b/`.",
          "**Supprimer le fichier de mots-clés pour tout recevoir.** Laissez plutôt la section des groupes vide ; un fichier absent provoque une erreur.",
          "**Mettre des clés dans `docker/.env`.** git suit ce fichier ; le README conseille un `docker/.env.local` ignoré ou des variables d’environnement.",
          "**Réglages sans effet sous Docker.** Les variables d’environnement priment sur `config.yaml` ; redémarrez le conteneur."
        ],
        note: "Sources : [FAQ](https://trendradar.sandev.cc/en/faq/) et [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) du projet."
      },
      privacy: {
        id: "data-flow",
        title: "Ce qui quitte votre machine",
        content: [
          "**Le programme et sa base peuvent tourner sur votre matériel, mais plusieurs fonctions appellent des services externes.** Avec les réglages d’origine, l’analyse et la traduction envoient les titres retenus à l’API DeepSeek, si une clé est renseignée.",
          "La recherche web est désactivée par défaut. Une fois activée, vos sujets partent chez DeepSeek, seul fournisseur de recherche intégré.",
          "Les listes de tendances viennent de l’API du projet open source [newsnow](https://github.com/ourongxing/newsnow). Le README demande une fréquence de requêtes modérée ; vous pouvez héberger newsnow et définir `api_url`.",
          "Les synthèses passent par le service d’envoi que vous choisissez.",
          "Depuis le serveur MCP 5.0.0, le mode HTTP écoute par défaut sur `127.0.0.1`. `MCP_HTTP_TOKEN` est vide au départ, donc sans authentification : définissez-le avant de placer le serveur derrière un proxy."
        ],
        callouts: [
          {
            type: "note",
            text: "Selon la FAQ du projet, les données restent dans votre stockage ou votre bucket S3 et ne sont envoyées à aucune plateforme d’analyse tierce."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Prix",
        content: [
          "**TrendRadar est gratuit sous GPL-3.0 ; les coûts éventuels viennent des services que vous branchez.**"
        ],
        columns: [
          "Poste",
          "Qui facture",
          "Remarque"
        ],
        rows: [
          {
            Poste: "Logiciel",
            "Qui facture": "Personne",
            Remarque: "Open source"
          },
          {
            Poste: "Analyse par IA",
            "Qui facture": "Votre fournisseur de modèle",
            Remarque: "Aucun frais de fournisseur avec un modèle Ollama local"
          },
          {
            Poste: "Recherche web",
            "Qui facture": "DeepSeek",
            Remarque: "Clé API nécessaire"
          },
          {
            Poste: "Serveur",
            "Qui facture": "Votre hébergeur, le cas échéant",
            Remarque: "Un ordinateur personnel ou un NAS convient aussi"
          },
          {
            Poste: "Stockage distant",
            "Qui facture": "Votre fournisseur",
            Remarque: "Pour GitHub Actions ; selon le README, Cloudflare R2 a une offre gratuite"
          }
        ],
        note: "Selon le README, Cloudflare demande un moyen de paiement avant d’activer R2. Les tarifs évoluent : vérifiez-les chez le fournisseur."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            Licence: "MIT",
            "Différence principale": "Étudie une question en plusieurs étapes avec citations"
          },
          {
            Outil: "[Vane](/fr/power-local-llm/vane-review)",
            Licence: "MIT",
            "Différence principale": "Répond aux questions par recherche web, avec sources"
          },
          {
            Outil: "[GPT Researcher](/fr/power-local-llm/gpt-researcher-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Agent qui rédige des rapports de recherche à la demande"
          },
          {
            Outil: "[Feeds Fun](/fr/power-local-llm/feeds-fun-review)",
            Licence: "BSD-3-Clause",
            "Différence principale": "Lecteur d’actualités qui étiquette et note les articles"
          }
        ],
        note: "TrendRadar convient si vous voulez recevoir une synthèse régulière. Les outils de recherche répondent à une question ponctuelle, Feeds Fun sert à lire dans le navigateur."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "TrendRadar ne sert-il qu’à l’actualité chinoise ?",
            a: "Non. Vous pouvez ajouter n’importe quel flux RSS, et Hacker News et Yahoo Finance sont activés d’origine. Les listes de tendances par défaut sont toutefois chinoises, comme les commentaires de la configuration."
          },
          {
            q: "Les rapports peuvent-ils être en français ?",
            a: "Oui. Réglez le champ `language` de `ai_analysis` et `ai_translation` sur `French`, par exemple. La traduction porte sur les titres, selon le périmètre choisi dans le même fichier."
          },
          {
            q: "Fonctionne-t-il sur GitHub sans serveur ?",
            a: "Oui, avec GitHub Actions. Le projet impose une confirmation manuelle dans chaque cycle de 7 jours, et les exécutions programmées peuvent être retardées."
          },
          {
            q: "Interroger l’archive via MCP coûte-t-il des crédits IA ?",
            a: "Selon la FAQ du projet, l’interrogation des données stockées n’utilise pas `AI_API_KEY` ; le modèle de discussion de votre client MCP est facturé chez lui."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "TrendRadar convient à ceux qui veulent cesser de faire défiler leurs flux et savent modifier un fichier YAML. Il est open source, filtre par mots-clés sans IA et peut exécuter les étapes d’IA avec Ollama. Les bémols : une configuration de départ orientée vers un modèle cloud et le chinois, des listes qui dépendent d’un service tiers et une recherche web limitée à DeepSeek."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README de TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — fonctions, installation, nouveautés, licence.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — modèle par défaut, options IA, sources et horaire.",
          "[Démarrage rapide](https://trendradar.sandev.cc/en/docs/quick-start/) et [analyse IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) — modes d’exécution et réglages Ollama.",
          "[Site officiel](https://trendradar.sandev.cc/en/) — présentation et version 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow) — le service des listes de tendances."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review)",
          "[Avis sur Feeds Fun](/fr/power-local-llm/feeds-fun-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    heroImage: "/images/trendradar-review-hero-ja.webp",
    title: "TrendRadarレビュー：要約を通知する自前運用のニュースレーダー",
    seoTitle: "TrendRadarレビュー：自前で動かすニュース通知レーダー",
    intro: "TrendRadarはGitHubユーザーsansan0によるオープンソースツールで、トレンド一覧、RSS、定期Web検索を集めて絞り込み、要約を届けます。本レビューは[リポジトリ](https://github.com/sansan0/TrendRadar)、設定ファイル、[公式ドキュメント](https://trendradar.sandev.cc/en/)に基づき、導入手順、Ollama、外部サービス、代替ツールを扱います。",
    metaDescription: "TrendRadarは自分のサーバーでニュースやRSSをキーワードで絞り込み、Telegramやメール、Slackに要約を送ります。導入手順、Ollama設定、データの流れを解説。",
    twitterDescription: "TrendRadarレビュー：AIなしでキーワード絞り込みができ、要約をチャットやメールに送る無料の自前運用ニュースレーダー。",
    audience: "自前で動くニュース要約がほしく、何が手元で動き、何が外部サービスを呼ぶのかを知りたい人。",
    readTime: "約6分で読めます",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TrendRadar レビュー",
    targetKeywords: [
      "trendradar レビュー",
      "trendradar 使い方",
      "trendradar ollama",
      "trendradar docker",
      "trendradar mcp",
      "ニュース収集 AI セルフホスト",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadarは、自分のサーバーでトレンド一覧とRSSを集め、AIを使わずにキーワードで絞り込んで、要約をチャットアプリやメールに送ります。** AIによる分析と翻訳はローカルのOllamaモデルでも実行できます。同梱の設定はクラウドのDeepSeekモデルを指すため、切り替えは自分で行います。",
    quickAnswerTop: {
      ja: {
        question: "TrendRadarはクラウドAIなしで使えますか？",
        answer: "はい。既定のキーワード絞り込みはAIモデルを呼びません。分析と翻訳はOllamaで実行でき、モデルを`ollama_chat/<モデル名>`にし、`api_base`にサーバーのアドレス、APIキーに任意の文字列を設定します。Web検索にはDeepSeekのAPIが必要です。",
        bullets: [
          "同梱の設定では、クラウドのDeepSeekモデルで分析と翻訳が有効になっています。",
          "要約はTelegram、メール、Slack、ntfy、Webhookなどに届きます。",
          "既定のトレンド一覧は中国のサービス由来です。日本語のRSSフィードも追加できます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐにわかる答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "TrendRadarとは",
        anchor: "what-is-trendradar"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "TrendRadarの導入手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルを使う",
        anchor: "local-model"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "外に送られる情報",
        anchor: "data-flow"
      },
      {
        label: "料金",
        anchor: "pricing"
      },
      {
        label: "競合・代替ツール",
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
            text: "TrendRadarは、複数の情報源から見出しを集め、関心のあるものだけを残して届ける自前運用の監視ツールです。"
          },
          {
            type: "plain-terms",
            text: "関心のある話題を一度書いておけば、手元のパソコンやサーバーがニュースを見張って知らせてくれます。"
          }
        ],
        items: [
          "現行版は2026年12月18日の6.13.0（MCPサーバー5.0.0）で、コードの最終更新は2026年12月26日です。",
          "ライセンス：GPL-3.0、ソースはGitHubで公開。",
          "費用：本体は無料。クラウドAIとウェブ検索は各事業者の課金です。",
          "実行方法：Docker、uvによるローカル実行、GitHub Actions。",
          "配信先：Telegram、メール、Slack、ntfy、汎用Webhookなど10種類。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはTrendRadarを実機で試していません。本レビューはプロジェクトのリポジトリ、設定ファイル、ドキュメントに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TrendRadarを入れる前に",
        content: "**初回実行の前に設定ファイルを開いてください。どの外部サービスを呼ぶかはそこで決まります。**",
        items: [
          "既定のモデル：[同梱の設定](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)はクラウドモデルの`deepseek/deepseek-flash`を指定し、分析と翻訳が有効、出力言語は中国語です。",
          "既知の制限：GitHub Actionsでは7日ごとのチェックインがないと定期実行が止まり、履歴には外部ストレージが必要です。",
          "注意：`docker/.env`はリポジトリに含まれ、gitの追跡対象です。キーやWebhookを書いた後はコミットもプッシュもしないでください。",
          "代替：[Local Deep Research](/ja/power-local-llm/local-deep-research-review)、[Vane](/ja/power-local-llm/vane-review)、[Feeds Fun](/ja/power-local-llm/feeds-fun-review)。"
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "TrendRadarとは",
        content: [
          "**TrendRadarは、決まった時刻に見出しを集め、絞り込んでレポートを届けるPythonプログラムです。** 情報源は知乎、Weibo、Bilibili、百度、抖音などのトレンド一覧、任意のRSSやAtomフィード、指定した話題のウェブ検索です。",
          "絞り込みはキーワードファイル、または任意でAI分類を使います。結果はチャットアプリやメールとHTMLレポートに出力され、SQLiteに保存されます。別のMCP（Model Context Protocol）サーバーを使えば、Cherry StudioなどのAIクライアントから蓄積データを調べられます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**設定はターミナルかGitHub上で行います。ダブルクリックで使うアプリではありません。**"
        ],
        columns: [
          "方法",
          "入手手順"
        ],
        rows: [
          {
            "方法": "Docker",
            "入手手順": "`git clone https://github.com/sansan0/TrendRadar.git`の後、`docker/`で`docker compose up -d`"
          },
          {
            "方法": "uvでローカル実行",
            "入手手順": "`uv sync`の後、`uv run python -m trendradar`"
          },
          {
            "方法": "GitHub Actions",
            "入手手順": "テンプレートからコピーを作り、キーをリポジトリのSecretsに登録"
          },
          {
            "方法": "公式サイト",
            "入手手順": "[trendradar.sandev.cc](https://trendradar.sandev.cc/ja/)"
          },
          {
            "方法": "ドキュメント",
            "入手手順": "[クイックスタート](https://trendradar.sandev.cc/ja/docs/quick-start/)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手手順": "公式サイトに専用ページは見つかりませんでした"
          },
          {
            "方法": "ソースコード",
            "入手手順": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "ドキュメントは長期運用にDockerを推奨し、配信先を一つ以上設定するよう求めています。ローカル実行にはPython 3.12以降が必要で、uvで用意できます。ブラウザの[設定エディタ](https://sansan0.github.io/TrendRadar/)も使えます。"
      },
      setup: {
        id: "setup",
        title: "TrendRadarの導入手順",
        content: [
          "**長期運用にはドキュメントがDockerを勧めています。**"
        ],
        numberedItems: [
          "`git clone https://github.com/sansan0/TrendRadar.git`でリポジトリを取得します（ローカル実行は`uv sync`、ActionsはGitHubのテンプレート）。",
          "関心のある話題を`config/frequency_words.txt`に書きます。",
          "TelegramのボットトークンとチャットIDなど、通知先を1つ以上、設定ファイルか環境変数で指定します。",
          "AI機能を使う場合は`ai`セクションをOllamaか利用中のプロバイダーに設定し、レポート言語を選びます。",
          "`docker/`フォルダーで`docker compose up -d`を実行します。`--doctor`で設定を確認できます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要な環境",
        content: [
          "**TrendRadarはテキストを集めて絞り込むツールなので、Dockerが動く常時起動のPC、NAS、サーバーが向いています。**"
        ],
        items: [
          "**Docker：** サーバーやNAS向け。",
          "**ローカル実行：** Python 3.12以上（uvで用意可能）。",
          "**サーバーなし：** GitHub Actionsも使えます。履歴にはCloudflare R2などのS3互換ストレージが必要です。",
          "**ローカルAIモデル：** Ollamaにはモデルに応じたメモリと処理性能が別途必要です。"
        ]
      },
      localModel: {
        id: "local-model",
        title: "ローカルモデルを使う",
        content: [
          "**分析と翻訳を手元の機器で行うには、`config/config.yaml`の`ai`セクションをOllamaに向けます。**"
        ],
        numberedItems: [
          "Ollamaを起動し、モデルをダウンロードします。",
          "`ai.model`を`ollama_chat/`とモデル名の組み合わせにします。",
          "`ai.api_base`にOllamaサーバーのアドレスを入れます。",
          "`ai.api_key`に空でない任意の文字列を入れます。TrendRadarが必須としています。",
          "`ai_analysis`と`ai_translation`の`language`を読みたい言語にします。"
        ],
        callouts: [
          {
            type: "note",
            text: "`AI_MODEL`や`AI_API_BASE`などの環境変数はファイルより優先されるため、`docker/.env`も確認してください。Dockerでは、コンテナ内から届くアドレスが必要です。`--doctor`は設定を点検しますが、モデルへの試験リクエストは送りません。"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**少数の話題を追う。** 企業名や製品名をキーワードに登録し、該当する見出しをスマホに届けます。",
          "**AIの要約を加える。** 分析を有効にすると、傾向、論調、兆しが通知に加わります。",
          "**自分の情報源を追う。** 日本のメディアのRSSやAtomフィードを追加できます。",
          "**蓄積データに質問する。** MCPサーバーをCherry Studioなどに接続し、保存した見出しをチャットで調べます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**`!単語`で除外しすぎる。** FAQによると除外は全キーワードグループに適用されます。",
          "**短い単語が語の一部に一致する。** `AI`は「email」にも一致します。FAQは`/\\bAI\\b/`を勧めています。",
          "**全件受信のためにキーワードファイルを削除する。** グループ欄を空にしてください。ファイルがないとエラーになります。",
          "**`docker/.env`に鍵を書く。** このファイルはgitで追跡されます。READMEは無視対象の`docker/.env.local`か環境変数を勧めています。",
          "**Dockerで変更が反映されない。** 環境変数は`config.yaml`より優先されます。変更後はコンテナを再起動します。"
        ],
        note: "出典：プロジェクトの[FAQ](https://trendradar.sandev.cc/en/faq/)と[README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)。"
      },
      privacy: {
        id: "data-flow",
        title: "外に送られる情報",
        content: [
          "**プログラムとデータベースは手元で動かせますが、いくつかの機能は外部サービスを呼びます。** 初期設定では、キーを設定すると分析と翻訳の対象となる見出しがDeepSeekのAPIに送られます。",
          "ウェブ検索は初期状態で無効です。有効にすると検索テーマは、唯一の組み込み検索事業者であるDeepSeekに送られます。",
          "トレンド一覧はオープンソースの[newsnow](https://github.com/ourongxing/newsnow)のAPIから取得します。READMEは取得頻度を控えめにするよう求めています。newsnowは自分で運用して`api_url`に指定もできます。",
          "要約は選んだ配信サービスを経由します。",
          "MCPサーバー5.0.0以降、HTTPモードは標準で`127.0.0.1`を待ち受けます。`MCP_HTTP_TOKEN`は初期状態が空で、認証がありません。プロキシの後ろに置く前に設定してください。"
        ],
        callouts: [
          {
            type: "note",
            text: "プロジェクトのFAQによると、データは自分のストレージまたはS3バケットに保存され、第三者の分析基盤には送られません。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "料金",
        content: [
          "**TrendRadar本体はGPL-3.0で無料です。費用が生じるとすれば接続するサービス側です。**"
        ],
        columns: [
          "項目",
          "請求元",
          "備考"
        ],
        rows: [
          {
            "項目": "ソフトウェア",
            "請求元": "なし",
            "備考": "オープンソース"
          },
          {
            "項目": "AI分析",
            "請求元": "モデル提供事業者",
            "備考": "ローカルのOllamaモデルなら事業者への支払いなし"
          },
          {
            "項目": "ウェブ検索",
            "請求元": "DeepSeek",
            "備考": "APIキーが必要"
          },
          {
            "項目": "サーバー",
            "請求元": "利用する場合のホスティング事業者",
            "備考": "自宅のパソコンやNASでも可"
          },
          {
            "項目": "外部ストレージ",
            "請求元": "ストレージ事業者",
            "備考": "GitHub Actionsで使用。READMEによるとCloudflare R2には無料枠があります"
          }
        ],
        note: "READMEによると、CloudflareはR2の有効化前に支払い方法の登録を求めます。価格は変わるため事業者のページで確認してください。"
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合・代替ツール",
        columns: [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
            "ライセンス": "MIT",
            "主な違い": "質問を複数段階で調べ、出典を示す"
          },
          {
            "ツール": "[Vane](/ja/power-local-llm/vane-review)",
            "ライセンス": "MIT",
            "主な違い": "ウェブ検索をもとに出典付きで回答する"
          },
          {
            "ツール": "[GPT Researcher](/ja/power-local-llm/gpt-researcher-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "依頼に応じて調査レポートを書くエージェント"
          },
          {
            "ツール": "[Feeds Fun](/ja/power-local-llm/feeds-fun-review)",
            "ライセンス": "BSD-3-Clause",
            "主な違い": "記事にタグと点数を付けるニュースリーダー"
          }
        ],
        note: "定期的な要約を受け取りたいならTrendRadarが向きます。単発の質問には調査ツール、ブラウザで読むにはFeeds Funが向きます。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "TrendRadarは中国のニュース専用ですか？",
            a: "いいえ。任意のRSSを追加でき、Hacker NewsとYahoo Financeは初期状態で有効です。ただし標準のトレンド一覧は中国のもので、設定ファイルの説明も中国語です。"
          },
          {
            q: "レポートを日本語にできますか？",
            a: "できます。`ai_analysis`と`ai_translation`の`language`を`Japanese`などにします。翻訳されるのは見出しで、範囲は同じファイルで選びます。"
          },
          {
            q: "サーバーなしでGitHub上で動きますか？",
            a: "GitHub Actionsで動きます。プロジェクトは7日の周期ごとに手動のチェックインを求め、定期実行は遅れることがあります。"
          },
          {
            q: "MCPで蓄積データを調べるとAI利用料がかかりますか？",
            a: "プロジェクトのFAQによると、保存済みデータの照会は`AI_API_KEY`を使いません。MCPクライアント側の会話モデルはそちらで課金されます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "TrendRadarは、フィードを追い続けるのをやめたい人で、YAMLファイルの編集に抵抗がない人に向きます。オープンソースで、AIなしのキーワード絞り込みができ、AI処理はOllamaでも行えます。注意点は、初期設定がクラウドのモデルと中国語出力であること、トレンド一覧が外部サービス頼みであること、ウェブ検索がDeepSeek専用であることです。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[TrendRadarのリポジトリとREADME](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)：機能、導入、更新履歴、ライセンス。",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)：標準モデル、AIのオンオフ、情報源、スケジュール。",
          "[クイックスタート](https://trendradar.sandev.cc/ja/docs/quick-start/)と[AI分析](https://trendradar.sandev.cc/ja/docs/ai-analysis/)：実行方法とOllamaの設定。",
          "[公式サイト](https://trendradar.sandev.cc/ja/)：概要とバージョン6.13.0。 [FAQ](https://trendradar.sandev.cc/ja/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow)：トレンド一覧のデータサービス。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Local Deep Researchレビュー](/ja/power-local-llm/local-deep-research-review)",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review)",
          "[Feeds Funレビュー](/ja/power-local-llm/feeds-fun-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    heroImage: "/images/trendradar-review-hero-pt.webp",
    title: "TrendRadar Análise: radar de notícias próprio com resumos",
    seoTitle: "TrendRadar Análise: radar de notícias próprio e alertas",
    intro: "O TrendRadar é uma ferramenta de código aberto do usuário sansan0 no GitHub que reúne listas de tendências, feeds RSS e buscas web programadas, filtra tudo e envia um resumo. Esta análise trata de instalação, Ollama, serviços externos e alternativas com base no [repositório](https://github.com/sansan0/TrendRadar), no arquivo de configuração e na [documentação oficial](https://trendradar.sandev.cc/en/).",
    metaDescription: "O TrendRadar filtra notícias e RSS pelas suas palavras-chave no seu servidor e envia um resumo por Telegram, e-mail ou Slack. Instalação e Ollama.",
    twitterDescription: "Análise do TrendRadar: radar de notícias gratuito e auto-hospedado que filtra por palavras-chave sem IA e envia resumos por chat ou e-mail.",
    audience: "Quem quer um resumo de notícias auto-hospedado e precisa saber o que roda no próprio hardware e o que chama serviços externos.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do TrendRadar",
    targetKeywords: [
      "trendradar análise",
      "trendradar em português",
      "trendradar ollama",
      "trendradar docker",
      "trendradar servidor mcp",
      "agregador de notícias com ia auto-hospedado",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O TrendRadar reúne tendências e feeds RSS no seu próprio servidor, filtra pelas suas palavras-chave sem precisar de IA e envia um resumo por chat ou e-mail.** A análise e a tradução por IA podem rodar em um modelo local no Ollama; a configuração que vem no projeto aponta para um modelo em nuvem da DeepSeek, então esse ajuste é você quem muda.",
    quickAnswerTop: {
      pt: {
        question: "O TrendRadar funciona sem IA em nuvem?",
        answer: "Sim. O filtro por palavras-chave, padrão, não chama nenhum modelo, e a análise e a tradução podem usar o Ollama: defina o modelo como `ollama_chat/<nome>`, informe o endereço do servidor em `api_base` e qualquer texto como chave de API. A busca web ainda precisa da API da DeepSeek.",
        bullets: [
          "A configuração incluída ativa análise e tradução com um modelo em nuvem da DeepSeek.",
          "Os resumos vão para Telegram, e-mail, Slack, ntfy, webhook e outros canais.",
          "As tendências padrão vêm de plataformas chinesas; você pode adicionar qualquer feed RSS."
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
        label: "O que é o TrendRadar?",
        anchor: "what-is-trendradar"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o TrendRadar",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e software",
        anchor: "hardware-requirements"
      },
      {
        label: "Usar um modelo local",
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
        label: "O que sai da sua máquina",
        anchor: "data-flow"
      },
      {
        label: "Preço",
        anchor: "pricing"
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
        label: "Leituras relacionadas",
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
            text: "O TrendRadar é um monitor auto-hospedado que busca manchetes em várias fontes, guarda as que interessam a você e as envia."
          },
          {
            type: "plain-terms",
            text: "Você informa seus temas uma vez, e um programa no seu computador ou servidor acompanha as notícias e avisa."
          }
        ],
        items: [
          "Versão atual: 6.13.0 de 18 de dezembro de 2026, com o servidor MCP 5.0.0; o código foi atualizado pela última vez em 26 de dezembro de 2026.",
          "Licença: GPL-3.0, código no GitHub.",
          "Custo: o programa é gratuito; IA na nuvem e busca na web são cobradas pelo provedor.",
          "Formas de execução: Docker, instalação local em Python com uv ou GitHub Actions.",
          "Entrega: dez canais, entre eles Telegram, e-mail, Slack, ntfy e um webhook genérico."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o TrendRadar na prática. Esta análise se baseia no repositório, no arquivo de configuração e na documentação do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o TrendRadar",
        content: "**Abra o arquivo de configuração antes da primeira execução: ele define quais serviços externos o TrendRadar chama.**",
        items: [
          "Modelo padrão: a [configuração incluída](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) define `deepseek/deepseek-flash`, um modelo em nuvem, com análise e tradução ativadas e chinês como idioma de saída.",
          "Limite conhecido: no GitHub Actions, o projeto para o agendamento sem confirmação a cada 7 dias, e o histórico exige armazenamento remoto.",
          "Cuidado: `docker/.env` faz parte do repositório e é rastreado pelo git. Nunca faça commit nem push depois de colocar chaves ou endereços de webhook.",
          "Alternativas: [Local Deep Research](/pt/power-local-llm/local-deep-research-review), [Vane](/pt/power-local-llm/vane-review) ou [Feeds Fun](/pt/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "O que é o TrendRadar?",
        content: [
          "**O TrendRadar é um programa em Python que coleta manchetes em horários definidos, filtra e entrega um relatório.** As fontes são listas de tendências de plataformas como Zhihu, Weibo, Bilibili, Baidu e Douyin, qualquer feed RSS ou Atom e buscas na web sobre temas que você anota.",
          "A filtragem usa um arquivo de palavras-chave ou, se preferir, um classificador de IA. Os resultados vão para aplicativos de mensagem ou e-mail e para um relatório HTML, guardados em SQLite. Um servidor MCP (Model Context Protocol) separado permite que um cliente de IA como o Cherry Studio consulte o arquivo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O TrendRadar é configurado pelo terminal ou pelo GitHub; não é um aplicativo de clique duplo.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Docker",
            "Como obter": "`git clone https://github.com/sansan0/TrendRadar.git` e `docker compose up -d` em `docker/`"
          },
          {
            "Opção": "Local com uv",
            "Como obter": "`uv sync` e depois `uv run python -m trendradar`"
          },
          {
            "Opção": "GitHub Actions",
            "Como obter": "Crie uma cópia a partir do modelo e adicione suas chaves como Secrets do repositório"
          },
          {
            "Opção": "Site",
            "Como obter": "[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[Início rápido](https://trendradar.sandev.cc/en/docs/quick-start/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma página própria encontrada no site do projeto"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "A documentação recomenda Docker para uso contínuo e pede pelo menos um canal de envio configurado. A execução local requer Python 3.12 ou mais recente, que o uv pode fornecer. Um [editor de configuração](https://sansan0.github.io/TrendRadar/) no navegador ajuda nos ajustes."
      },
      setup: {
        id: "setup",
        title: "Como configurar o TrendRadar",
        content: [
          "**Para uso contínuo, a documentação recomenda o Docker.**"
        ],
        numberedItems: [
          "Clone o repositório com `git clone https://github.com/sansan0/TrendRadar.git` (ou use `uv sync` localmente, ou o modelo do GitHub para Actions).",
          "Escreva seus temas em `config/frequency_words.txt`.",
          "Configure pelo menos um canal de envio, por exemplo o token do bot e o ID do chat no Telegram, na configuração ou em variáveis de ambiente.",
          "Para a IA, ajuste a seção `ai` para o Ollama ou seu provedor e escolha o idioma do relatório.",
          "Na pasta `docker/`, execute `docker compose up -d`; `--doctor` confere os ajustes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware e software",
        content: [
          "**O TrendRadar coleta e filtra texto, então um computador, NAS ou servidor com Docker sempre ligado serve bem.**"
        ],
        items: [
          "**Docker:** para servidor ou NAS.",
          "**Execução local:** Python 3.12 ou mais recente, que o uv pode fornecer.",
          "**Sem servidor:** GitHub Actions, com armazenamento compatível com S3, como o Cloudflare R2, para o histórico.",
          "**Modelo local:** o Ollama precisa de memória e processamento próprios, conforme o modelo."
        ]
      },
      localModel: {
        id: "local-model",
        title: "Usar um modelo local",
        content: [
          "**Para manter análise e tradução no seu hardware, aponte a seção `ai` de `config/config.yaml` para o Ollama.**"
        ],
        numberedItems: [
          "Inicie o Ollama e baixe um modelo.",
          "Defina `ai.model` como `ollama_chat/` seguido do nome do modelo.",
          "Defina `ai.api_base` com o endereço do seu servidor Ollama.",
          "Preencha `ai.api_key` com qualquer texto não vazio; o TrendRadar exige.",
          "Ajuste os dois campos `language` de `ai_analysis` e `ai_translation` para o idioma que você lê."
        ],
        callouts: [
          {
            type: "note",
            text: "Variáveis de ambiente como `AI_MODEL` e `AI_API_BASE` têm prioridade sobre o arquivo, então confira também `docker/.env`. A partir do Docker, o endereço precisa ser acessível dentro do contêiner. `--doctor` verifica os ajustes, mas não envia requisição de teste ao modelo."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Acompanhar poucos temas.** Liste nomes de empresas ou produtos e receba no celular as manchetes que combinam.",
          "**Adicionar um briefing com IA.** A análise acrescenta ao resumo tendências, sentimento e sinais fracos.",
          "**Seguir suas fontes.** Adicione feeds RSS ou Atom ao lado das tendências.",
          "**Perguntar ao arquivo.** Conecte o servidor MCP a um cliente como o Cherry Studio e consulte as manchetes salvas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Um `!palavra` remove demais.** Segundo o FAQ, cada exclusão vale para todos os grupos de palavras-chave.",
          "**Palavras curtas casam dentro de outras.** `AI` também casa com “email”; o FAQ sugere `/\\bAI\\b/`.",
          "**Apagar o arquivo de palavras para receber tudo.** Deixe vazia a seção de grupos; a falta do arquivo gera erro.",
          "**Colocar chaves em `docker/.env`.** O git rastreia esse arquivo; o README sugere um `docker/.env.local` ignorado ou variáveis de ambiente.",
          "**Mudanças sem efeito no Docker.** Variáveis de ambiente prevalecem sobre `config.yaml`; reinicie o contêiner."
        ],
        note: "Fontes: [FAQ](https://trendradar.sandev.cc/en/faq/) e [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) do projeto."
      },
      privacy: {
        id: "data-flow",
        title: "O que sai da sua máquina",
        content: [
          "**O programa e o banco de dados podem rodar no seu hardware, mas várias funções chamam serviços externos.** Com os ajustes originais, análise e tradução enviam as manchetes selecionadas à API do DeepSeek, se houver uma chave.",
          "A busca na web vem desligada. Quando ativada, seus temas vão para o DeepSeek, o único provedor de busca integrado.",
          "As listas de tendências vêm da API do projeto de código aberto [newsnow](https://github.com/ourongxing/newsnow). O README pede frequência moderada de requisições, e você pode hospedar o newsnow e definir `api_url`.",
          "Os resumos passam pelo serviço de envio que você escolher.",
          "Desde o servidor MCP 5.0.0, o modo HTTP escuta por padrão em `127.0.0.1`. `MCP_HTTP_TOKEN` começa vazio, ou seja, sem autenticação; defina-o antes de colocar o servidor atrás de um proxy."
        ],
        callouts: [
          {
            type: "note",
            text: "Segundo o FAQ do projeto, os dados ficam no seu armazenamento ou bucket S3 e não são enviados a nenhuma plataforma de análise de terceiros."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preço",
        content: [
          "**O TrendRadar é gratuito sob a GPL-3.0; possíveis custos vêm dos serviços que você conectar.**"
        ],
        columns: [
          "Item",
          "Quem cobra",
          "Observação"
        ],
        rows: [
          {
            Item: "Programa",
            "Quem cobra": "Ninguém",
            "Observação": "Código aberto"
          },
          {
            Item: "Análise por IA",
            "Quem cobra": "Seu provedor de modelos",
            "Observação": "Sem taxa de provedor com um modelo local no Ollama"
          },
          {
            Item: "Busca na web",
            "Quem cobra": "DeepSeek",
            "Observação": "Exige chave de API"
          },
          {
            Item: "Servidor",
            "Quem cobra": "Sua hospedagem, se houver",
            "Observação": "Um computador doméstico ou NAS também serve"
          },
          {
            Item: "Armazenamento remoto",
            "Quem cobra": "Seu provedor",
            "Observação": "Para GitHub Actions; segundo o README, o Cloudflare R2 tem nível gratuito"
          }
        ],
        note: "Segundo o README, a Cloudflare pede uma forma de pagamento antes de ativar o R2. Preços mudam: confira na página do provedor."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Licença": "MIT",
            "Principal diferença": "Pesquisa uma pergunta em várias etapas com citações"
          },
          {
            Ferramenta: "[Vane](/pt/power-local-llm/vane-review)",
            "Licença": "MIT",
            "Principal diferença": "Responde perguntas com busca na web e fontes"
          },
          {
            Ferramenta: "[GPT Researcher](/pt/power-local-llm/gpt-researcher-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Agente que escreve relatórios de pesquisa sob pedido"
          },
          {
            Ferramenta: "[Feeds Fun](/pt/power-local-llm/feeds-fun-review)",
            "Licença": "BSD-3-Clause",
            "Principal diferença": "Leitor de notícias que marca e pontua as entradas"
          }
        ],
        note: "O TrendRadar serve a quem quer receber um resumo periódico. As ferramentas de pesquisa atendem uma pergunta pontual, e o Feeds Fun serve para ler no navegador."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O TrendRadar serve só para notícias chinesas?",
            a: "Não. Você pode incluir qualquer feed RSS, e Hacker News e Yahoo Finance vêm ativados. As listas de tendências padrão, porém, são chinesas, assim como os comentários da configuração."
          },
          {
            q: "Os relatórios podem sair em português?",
            a: "Sim. Defina o campo `language` de `ai_analysis` e `ai_translation` como `Portuguese`, por exemplo. A tradução cobre títulos, no escopo escolhido no mesmo arquivo."
          },
          {
            q: "Funciona no GitHub sem servidor?",
            a: "Sim, com GitHub Actions. O projeto exige uma confirmação manual dentro de cada ciclo de 7 dias, e execuções agendadas podem atrasar."
          },
          {
            q: "Consultar o arquivo via MCP gasta créditos de IA?",
            a: "Segundo o FAQ do projeto, consultar dados armazenados não usa `AI_API_KEY`; o modelo de conversa do seu cliente MCP é cobrado por lá."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O TrendRadar atende quem quer parar de rolar feeds e se sente à vontade para editar um arquivo YAML. É de código aberto, filtra por palavras-chave sem IA e pode rodar as etapas de IA no Ollama. Os poréns são a configuração inicial, voltada a um modelo na nuvem e a saída em chinês, listas que dependem de um serviço de terceiros e uma busca na web que só funciona com o DeepSeek."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README do TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — recursos, instalação, mudanças, licença.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — modelo padrão, chaves de IA, fontes e agenda.",
          "[Início rápido](https://trendradar.sandev.cc/en/docs/quick-start/) e [análise por IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) — formas de execução e ajustes do Ollama.",
          "[Site oficial](https://trendradar.sandev.cc/en/) — apresentação e versão 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow) — o serviço das listas de tendências."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review)",
          "[Análise do Feeds Fun](/pt/power-local-llm/feeds-fun-review)",
          "[Diretório de software de IA local](/pt/directory)"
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
    heroImage: "/images/trendradar-review-hero-ar.webp",
    title: "مراجعة TrendRadar: رادار أخبار ذاتي الاستضافة بملخصات فورية",
    seoTitle: "مراجعة TrendRadar: رادار أخبار على خادمك مع تنبيهات",
    intro: "TrendRadar أداة مفتوحة المصدر من مستخدم GitHub sansan0 تجمع قوائم الرائج وخلاصات RSS وعمليات بحث مجدولة، ثم ترشّحها وترسل لك ملخصًا. تتناول هذه المراجعة الإعداد وOllama والخدمات الخارجية والبدائل استنادًا إلى [مستودع المشروع](https://github.com/sansan0/TrendRadar) وملف الإعدادات و[الوثائق الرسمية](https://trendradar.sandev.cc/en/).",
    metaDescription: "يرشّح TrendRadar الأخبار وخلاصات RSS بكلماتك المفتاحية على خادمك ويرسل ملخصًا إلى Telegram أو البريد أو Slack. الإعداد وOllama وتدفق البيانات.",
    twitterDescription: "مراجعة TrendRadar: رادار أخبار مجاني على خادمك يرشّح بالكلمات المفتاحية دون ذكاء اصطناعي ويرسل الملخصات إلى المحادثات أو البريد.",
    audience: "من يريدون ملخص أخبار مستضافًا ذاتيًا ويحتاجون إلى معرفة ما يعمل على أجهزتهم وما يستدعي خدمات خارجية.",
    readTime: "قراءة 6 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة TrendRadar",
    targetKeywords: [
      "مراجعة trendradar",
      "trendradar بالعربية",
      "trendradar ollama",
      "trendradar docker",
      "خادم trendradar mcp",
      "مجمع أخبار بالذكاء الاصطناعي مستضاف ذاتيا",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يجمع TrendRadar قوائم الرائج وخلاصات RSS على خادمك الخاص، ويرشّحها بكلماتك المفتاحية دون حاجة إلى ذكاء اصطناعي، ويرسل ملخصًا إلى تطبيقات المحادثة أو البريد.** يمكن تشغيل التحليل والترجمة بنموذج محلي على Ollama؛ أما الإعداد المرفق فيشير إلى نموذج DeepSeek السحابي، فتغيّره بنفسك.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل TrendRadar دون ذكاء اصطناعي سحابي؟",
        answer: "نعم. الترشيح بالكلمات المفتاحية، وهو الافتراضي، لا يستدعي أي نموذج، ويمكن تشغيل التحليل والترجمة على Ollama: اضبط النموذج على `ollama_chat/<اسم النموذج>` وأدخل عنوان الخادم في `api_base` وأي نص غير فارغ مفتاحًا. ويظل البحث على الويب يحتاج API الخاص بـ DeepSeek.",
        bullets: [
          "الإعداد المرفق يفعّل التحليل والترجمة بنموذج DeepSeek سحابي.",
          "تصل الملخصات إلى Telegram والبريد وSlack وntfy وwebhook وقنوات أخرى.",
          "قوائم الرائج الافتراضية من منصات صينية، ويمكنك إضافة أي خلاصة RSS."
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
        label: "ما هو TrendRadar؟",
        anchor: "what-is-trendradar"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد TrendRadar",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والبرمجيات",
        anchor: "hardware-requirements"
      },
      {
        label: "استخدام نموذج محلي",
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
        label: "ما الذي يغادر جهازك",
        anchor: "data-flow"
      },
      {
        label: "السعر",
        anchor: "pricing"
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
        label: "قراءات ذات صلة",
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
            text: "TrendRadar أداة مراقبة مستضافة ذاتيًا تجلب العناوين من عدة مصادر، وتحتفظ بما يهمك وترسله إليك."
          },
          {
            type: "plain-terms",
            text: "تكتب موضوعاتك مرة واحدة، فيتابع برنامج على حاسوبك أو خادمك الأخبار ويبلغك بها."
          }
        ],
        items: [
          "الإصدار الحالي 6.13.0 بتاريخ 18 ديسمبر 2026 مع خادم MCP 5.0.0، وآخر تحديث للشيفرة في 26 ديسمبر 2026.",
          "الترخيص: GPL-3.0، والشيفرة على GitHub.",
          "التكلفة: البرنامج مجاني؛ والذكاء الاصطناعي السحابي والبحث على الويب يحاسب عليهما المزوّد.",
          "طرق التشغيل: Docker، أو تثبيت Python محلي عبر uv، أو GitHub Actions.",
          "الإرسال: عشر قنوات منها Telegram والبريد وSlack وntfy وwebhook عام."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة TrendRadar عمليًا. تستند هذه المراجعة إلى مستودع المشروع وملف إعداداته ووثائقه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت TrendRadar",
        content: "**افتح ملف الإعدادات قبل التشغيل الأول: فهو يحدد الخدمات الخارجية التي يستدعيها TrendRadar.**",
        items: [
          "النموذج الافتراضي: يحدد [الإعداد المرفق](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) النموذج السحابي `deepseek/deepseek-flash` مع تفعيل التحليل والترجمة والصينية لغةً للإخراج.",
          "قيد معروف: على GitHub Actions يوقف المشروع الجدولة ما لم تؤكد كل 7 أيام، ويحتاج حفظ السجل إلى تخزين بعيد.",
          "تنبيه: الملف `docker/.env` جزء من المستودع ويتتبعه git. لا تودعه ولا ترفعه بعد إضافة المفاتيح أو عناوين webhook.",
          "البدائل: [Local Deep Research](/ar/power-local-llm/local-deep-research-review) أو [Vane](/ar/power-local-llm/vane-review) أو [Feeds Fun](/ar/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "ما هو TrendRadar؟",
        content: [
          "**TrendRadar برنامج Python يجمع العناوين وفق جدول زمني ويصفّيها ويسلّم تقريرًا.** مصادره قوائم التداول في منصات مثل Zhihu وWeibo وBilibili وBaidu وDouyin، وأي خلاصة RSS أو Atom، وعمليات بحث على الويب في الموضوعات التي تكتبها.",
          "تعتمد التصفية على ملف كلمات مفتاحية، أو على مصنّف بالذكاء الاصطناعي إن شئت. تذهب النتائج إلى تطبيقات المحادثة أو البريد وإلى تقرير HTML، وتُحفظ في SQLite. ويتيح خادم MCP منفصل (Model Context Protocol) لعميل ذكاء اصطناعي مثل Cherry Studio الاستعلام من الأرشيف."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**يُعدّ TrendRadar من الطرفية أو عبر GitHub؛ وليس تطبيقًا يعمل بنقرتين.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "Docker",
            "طريقة الحصول عليه": "`git clone https://github.com/sansan0/TrendRadar.git` ثم `docker compose up -d` داخل `docker/`"
          },
          {
            "الخيار": "محليًا عبر uv",
            "طريقة الحصول عليه": "`uv sync` ثم `uv run python -m trendradar`"
          },
          {
            "الخيار": "GitHub Actions",
            "طريقة الحصول عليه": "أنشئ نسخة من القالب وأضف مفاتيحك في Secrets الخاصة بالمستودع"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول عليه": "[البدء السريع](https://trendradar.sandev.cc/en/docs/quick-start/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم نعثر على صفحة مستقلة في موقع المشروع"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "يوصي التوثيق باستخدام Docker للتشغيل الطويل ويطلب إعداد قناة إرسال واحدة على الأقل. يتطلب التشغيل المحلي Python 3.12 أو أحدث، ويمكن لـ uv توفيره. ويساعد [محرر الإعدادات](https://sansan0.github.io/TrendRadar/) في المتصفح على الضبط."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد TrendRadar",
        content: [
          "**توصي الوثائق بـ Docker للاستخدام الطويل.**"
        ],
        numberedItems: [
          "انسخ المستودع بالأمر `git clone https://github.com/sansan0/TrendRadar.git` (أو `uv sync` للتشغيل المحلي، أو قالب GitHub لـ Actions).",
          "اكتب موضوعاتك في `config/frequency_words.txt`.",
          "اضبط قناة إرسال واحدة على الأقل، مثل رمز بوت Telegram ومعرّف المحادثة، في الإعدادات أو متغيرات البيئة.",
          "لميزات الذكاء الاصطناعي اضبط قسم `ai` على Ollama أو مزوّدك واختر لغة التقرير.",
          "داخل المجلد `docker/` نفّذ `docker compose up -d`؛ ويفحص `--doctor` الإعدادات."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد والبرمجيات",
        content: [
          "**يجمع TrendRadar النصوص ويرشّحها، لذا يناسبه حاسوب أو NAS أو خادم يعمل بـ Docker ويبقى قيد التشغيل.**"
        ],
        items: [
          "**Docker:** للخادم أو NAS.",
          "**التشغيل المحلي:** Python 3.12 أو أحدث، ويمكن لـ uv توفيره.",
          "**دون خادم:** يعمل عبر GitHub Actions، مع تخزين متوافق مع S3 مثل Cloudflare R2 للسجل.",
          "**النموذج المحلي:** يحتاج Ollama إلى ذاكرة وقدرة معالجة خاصة بحسب النموذج."
        ]
      },
      localModel: {
        id: "local-model",
        title: "استخدام نموذج محلي",
        content: [
          "**لإبقاء التحليل والترجمة على عتادك، وجّه قسم `ai` في `config/config.yaml` إلى Ollama.**"
        ],
        numberedItems: [
          "شغّل Ollama ونزّل نموذجًا.",
          "اضبط `ai.model` على `ollama_chat/` متبوعًا باسم النموذج.",
          "ضع عنوان خادم Ollama في `ai.api_base`.",
          "ضع في `ai.api_key` أي قيمة غير فارغة، فالأداة تشترطها.",
          "اضبط حقلي `language` ضمن `ai_analysis` و`ai_translation` على لغة قراءتك."
        ],
        callouts: [
          {
            type: "note",
            text: "متغيرات البيئة مثل `AI_MODEL` و`AI_API_BASE` تتقدم على الملف، فافحص `docker/.env` أيضًا. ومن داخل Docker يجب أن يكون العنوان متاحًا من الحاوية. يفحص `--doctor` الإعدادات لكنه لا يرسل طلبًا تجريبيًا إلى النموذج."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**متابعة موضوعات محددة.** أدرج أسماء شركات أو منتجات لتصلك العناوين المطابقة على هاتفك.",
          "**إضافة موجز ذكي.** يضيف التحليل إلى الملخص الاتجاهات والمزاج العام والإشارات المبكرة.",
          "**متابعة مصادرك.** أضف خلاصات RSS أو Atom إلى جانب قوائم الرائج.",
          "**سؤال الأرشيف.** صِل خادم MCP بعميل مثل Cherry Studio واستعلم عن العناوين المحفوظة بالمحادثة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استبعاد `!كلمة` أكثر من اللازم.** تقول الأسئلة الشائعة إن كل استبعاد يسري على جميع مجموعات الكلمات.",
          "**الكلمات القصيرة تطابق أجزاء من كلمات.** `AI` تطابق «email» أيضًا؛ ويُقترح `/\\bAI\\b/`.",
          "**حذف ملف الكلمات لاستقبال كل شيء.** اترك قسم المجموعات فارغًا؛ فغياب الملف يسبب خطأ.",
          "**وضع المفاتيح في `docker/.env`.** يتتبع git هذا الملف؛ ويقترح README ملف `docker/.env.local` المتجاهَل أو متغيرات البيئة.",
          "**تعديلات لا تظهر في Docker.** متغيرات البيئة تتقدم على `config.yaml`؛ أعد تشغيل الحاوية."
        ],
        note: "المصدران: [الأسئلة الشائعة](https://trendradar.sandev.cc/en/faq/) و[README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) للمشروع."
      },
      privacy: {
        id: "data-flow",
        title: "ما الذي يغادر جهازك",
        content: [
          "**يمكن تشغيل البرنامج وقاعدة بياناته على عتادك، لكن عدة وظائف تستدعي خدمات خارجية.** بالإعدادات الأولية، ترسل ميزتا التحليل والترجمة العناوين المختارة إلى واجهة DeepSeek إذا وُضع مفتاح.",
          "البحث على الويب معطّل افتراضيًا. وعند تفعيله تُرسل موضوعات بحثك إلى DeepSeek، وهو مزوّد البحث المدمج الوحيد.",
          "تأتي قوائم التداول من واجهة مشروع [newsnow](https://github.com/ourongxing/newsnow) المفتوح المصدر. ويطلب README الاعتدال في تكرار الطلبات، ويمكنك استضافة newsnow بنفسك وضبط `api_url`.",
          "تمر الملخصات عبر خدمة الإرسال التي تختارها.",
          "منذ خادم MCP 5.0.0 يستمع وضع HTTP افتراضيًا على `127.0.0.1`. ويكون `MCP_HTTP_TOKEN` فارغًا في البداية، أي بلا مصادقة؛ اضبطه قبل وضع الخادم خلف وكيل."
        ],
        callouts: [
          {
            type: "note",
            text: "تقول الأسئلة الشائعة للمشروع إن البيانات تبقى في تخزينك أو في حاوية S3 الخاصة بك ولا تُرفع إلى أي منصة تحليلات خارجية."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "السعر",
        content: [
          "**TrendRadar نفسه مجاني بترخيص GPL-3.0، وأي تكلفة محتملة تأتي من الخدمات التي تربطها.**"
        ],
        columns: [
          "البند",
          "من يحاسبك",
          "ملاحظة"
        ],
        rows: [
          {
            "البند": "البرنامج",
            "من يحاسبك": "لا أحد",
            "ملاحظة": "مفتوح المصدر"
          },
          {
            "البند": "التحليل بالذكاء الاصطناعي",
            "من يحاسبك": "مزوّد النموذج",
            "ملاحظة": "لا رسوم مزوّد مع نموذج Ollama محلي"
          },
          {
            "البند": "البحث على الويب",
            "من يحاسبك": "DeepSeek",
            "ملاحظة": "يحتاج إلى مفتاح API"
          },
          {
            "البند": "الخادم",
            "من يحاسبك": "مزوّد الاستضافة إن وُجد",
            "ملاحظة": "يكفي حاسوب منزلي أو NAS"
          },
          {
            "البند": "التخزين البعيد",
            "من يحاسبك": "مزوّد التخزين",
            "ملاحظة": "مع GitHub Actions؛ ويذكر README أن Cloudflare R2 له شريحة مجانية"
          }
        ],
        note: "يذكر README أن Cloudflare تطلب وسيلة دفع قبل تفعيل R2. الأسعار تتغير، فتحقق منها في صفحة المزوّد."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "يبحث في سؤال على عدة خطوات مع ذكر المصادر"
          },
          {
            "الأداة": "[Vane](/ar/power-local-llm/vane-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "يجيب عن الأسئلة من بحث الويب مع المصادر"
          },
          {
            "الأداة": "[GPT Researcher](/ar/power-local-llm/gpt-researcher-review)",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "وكيل يكتب تقارير بحثية عند الطلب"
          },
          {
            "الأداة": "[Feeds Fun](/ar/power-local-llm/feeds-fun-review)",
            "الترخيص": "BSD-3-Clause",
            "الفرق الرئيسي": "قارئ أخبار يوسم المداخل ويقيّمها"
          }
        ],
        note: "يناسبك TrendRadar إن أردت ملخصًا دوريًا يصلك. أدوات البحث تناسب سؤالًا منفردًا، وFeeds Fun يناسب القراءة في المتصفح."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل TrendRadar للأخبار الصينية فقط؟",
            a: "لا. يمكنك إضافة أي خلاصة RSS، وHacker News وYahoo Finance مفعّلتان في الملف المرفق. غير أن قوائم التداول الافتراضية صينية، وكذلك تعليقات ملف الإعدادات."
          },
          {
            q: "هل يمكن أن تصدر التقارير بالعربية؟",
            a: "اضبط حقل `language` ضمن `ai_analysis` و`ai_translation` على `Arabic` مثلًا. تشمل الترجمة العناوين، وتحدد نطاقها في الملف نفسه، وجودتها تتوقف على النموذج."
          },
          {
            q: "هل يعمل على GitHub دون خادم؟",
            a: "نعم عبر GitHub Actions. يشترط المشروع تأكيدًا يدويًا خلال كل دورة من 7 أيام، وقد تتأخر التشغيلات المجدولة."
          },
          {
            q: "هل يستهلك الاستعلام من الأرشيف عبر MCP رصيدًا؟",
            a: "تقول صفحة الأسئلة الشائعة إن الاستعلام من البيانات المحفوظة لا يستخدم `AI_API_KEY`؛ أما نموذج المحادثة في عميل MCP فيُحاسب عليه هناك."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب TrendRadar من يريد التوقف عن تقليب الخلاصات ولا يمانع تعديل ملف YAML. إنه مفتوح المصدر، ويصفّي بالكلمات المفتاحية دون ذكاء اصطناعي، ويمكنه تشغيل خطوات الذكاء الاصطناعي على Ollama. أما المآخذ فهي إعدادات أولية تتجه إلى نموذج سحابي وإخراج بالصينية، وقوائم تداول تعتمد على خدمة خارجية، وبحث ويب لا يعمل إلا مع DeepSeek."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع TrendRadar وملف README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md): الميزات والتثبيت والتغييرات والترخيص.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml): النموذج الافتراضي ومفاتيح الذكاء الاصطناعي والمصادر والجدول.",
          "[البدء السريع](https://trendradar.sandev.cc/en/docs/quick-start/) و[التحليل بالذكاء الاصطناعي](https://trendradar.sandev.cc/en/docs/ai-analysis/): طرق التشغيل وإعدادات Ollama.",
          "[الموقع الرسمي](https://trendradar.sandev.cc/en/): نظرة عامة والإصدار 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow): خدمة بيانات قوائم التداول."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review)",
          "[مراجعة Feeds Fun](/ar/power-local-llm/feeds-fun-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    heroImage: "/images/trendradar-review-hero-zh.webp",
    title: "TrendRadar 评测：自托管热点雷达，自动推送简报",
    seoTitle: "TrendRadar 评测：自托管热点雷达与消息推送",
    intro: "TrendRadar 是 GitHub 用户 sansan0 开发的开源工具，汇集热榜、RSS 和定时网页搜索，筛选后向您推送简报。本评测依据[项目仓库](https://github.com/sansan0/TrendRadar)、配置文件和[官方文档](https://trendradar.sandev.cc/en/)，介绍部署、Ollama、外部服务和替代工具。",
    metaDescription: "TrendRadar 在自己的服务器上按关键词筛选热点与 RSS，并把简报推送到 Telegram、邮件或 Slack。本评测介绍部署步骤、Ollama 设置和数据流向。",
    twitterDescription: "TrendRadar 评测：免费自托管的热点雷达，不用 AI 即可按关键词筛选，并把简报推送到聊天软件或邮箱。",
    audience: "想自建资讯摘要、并需要清楚哪些部分在自己硬件上运行、哪些会调用外部服务的用户。",
    readTime: "阅读约 6 分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TrendRadar 评测",
    targetKeywords: [
      "trendradar 评测",
      "trendradar 部署",
      "trendradar ollama",
      "trendradar docker",
      "trendradar mcp",
      "舆情监控 开源 自建",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadar 在您自己的服务器上汇集热榜和 RSS，无需任何 AI 即可按关键词筛选，并把简报推送到聊天软件或邮箱。** AI 分析和翻译可以用本地 Ollama 模型运行；随附的配置默认指向云端 DeepSeek 模型，需要您自行修改。",
    quickAnswerTop: {
      zh: {
        question: "TrendRadar 能不用云端 AI 吗？",
        answer: "可以。默认的关键词筛选不调用任何模型，AI 分析和翻译可用 Ollama：把模型设为 `ollama_chat/<模型名>`，在 `api_base` 填写服务器地址，API key 填任意非空字符串。网页搜索仍需要 DeepSeek API。",
        bullets: [
          "随附配置默认启用分析和翻译，使用云端 DeepSeek 模型。",
          "简报可推送到 Telegram、邮件、Slack、ntfy、Webhook 等渠道。",
          "默认热榜来自中文平台，也可以添加任意 RSS 源。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "什么是 TrendRadar？",
        anchor: "what-is-trendradar"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何部署 TrendRadar",
        anchor: "setup"
      },
      {
        label: "软硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "使用本地模型",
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
        label: "哪些内容会外发",
        anchor: "data-flow"
      },
      {
        label: "价格",
        anchor: "pricing"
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
        label: "资料来源",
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
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TrendRadar 是一个自建的热点监控工具，从多个来源抓取标题，留下你关心的内容并推送给你。"
          },
          {
            type: "plain-terms",
            text: "把关注的话题写一次，电脑或服务器上的程序就会替你盯着新闻并汇报。"
          }
        ],
        items: [
          "当前版本为 2026年12月18日的 6.13.0（MCP 服务器 5.0.0）；代码最近一次更新是在 2026年12月26日。",
          "许可证：GPL-3.0，源码在 GitHub。",
          "费用：软件免费；云端 AI 和联网搜索由服务商收费。",
          "运行方式：Docker、用 uv 本地运行，或 GitHub Actions。",
          "推送渠道：10 种，包括 Telegram、邮件、Slack、ntfy 和通用 Webhook。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 TrendRadar 进行实测。本评测依据该项目的仓库、配置文件和文档。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 TrendRadar 之前",
        content: "**首次运行前先打开配置文件：调用哪些外部服务由它决定。**",
        items: [
          "默认模型：[随附配置](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)指定云端模型 `deepseek/deepseek-flash`，并启用分析和翻译，输出语言为中文。",
          "已知限制：在 GitHub Actions 上，若不每 7 天签到一次，项目会停止定时任务；保存历史还需要远程存储。",
          "请注意：`docker/.env` 是仓库的一部分，会被 git 跟踪。填入密钥或 Webhook 地址后，切勿提交或推送。",
          "替代工具：[Local Deep Research](/zh/power-local-llm/local-deep-research-review)、[Vane](/zh/power-local-llm/vane-review) 或 [Feeds Fun](/zh/power-local-llm/feeds-fun-review)。"
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "什么是 TrendRadar？",
        content: [
          "**TrendRadar 是一个 Python 程序，按时间表抓取标题、筛选并生成报告。** 来源包括知乎、微博、哔哩哔哩、百度、抖音等平台的热榜，任意 RSS 或 Atom 订阅，以及针对你所写话题的联网搜索。",
          "筛选使用关键词文件，也可选用 AI 分类。结果推送到聊天应用或邮箱，并生成 HTML 报告，数据存入 SQLite。另有 MCP（Model Context Protocol）服务器，可让 Cherry Studio 等 AI 客户端查询历史数据。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**TrendRadar 需在终端或 GitHub 上配置，不是双击即用的应用。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "Docker",
            "获取方法": "`git clone https://github.com/sansan0/TrendRadar.git`，再在 `docker/` 中运行 `docker compose up -d`"
          },
          {
            "方式": "用 uv 本地运行",
            "获取方法": "先 `uv sync`，再 `uv run python -m trendradar`"
          },
          {
            "方式": "GitHub Actions",
            "获取方法": "用模板创建副本，把密钥填入仓库 Secrets"
          },
          {
            "方式": "官方网站",
            "获取方法": "[trendradar.sandev.cc](https://trendradar.sandev.cc/zh/)"
          },
          {
            "方式": "文档",
            "获取方法": "[快速开始](https://trendradar.sandev.cc/zh/docs/quick-start/)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "项目网站上未找到单独的页面"
          },
          {
            "方式": "源代码",
            "获取方法": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar)"
          }
        ],
        note: "文档建议长期使用选 Docker，并要求至少配置一个推送渠道。本地运行需要 Python 3.12 或更高版本，uv 可自动提供。浏览器里的[配置编辑器](https://sansan0.github.io/TrendRadar/)可辅助设置。"
      },
      setup: {
        id: "setup",
        title: "如何部署 TrendRadar",
        content: [
          "**长期运行时，文档推荐使用 Docker。**"
        ],
        numberedItems: [
          "用 `git clone https://github.com/sansan0/TrendRadar.git` 克隆仓库（本地运行可用 `uv sync`，Actions 可用 GitHub 模板）。",
          "把关注的话题写入 `config/frequency_words.txt`。",
          "在配置或环境变量中设置至少一个推送渠道，例如 Telegram 机器人 token 和 chat ID。",
          "如需 AI 功能，把 `ai` 部分设为 Ollama 或您的服务商，并选择报告语言。",
          "在 `docker/` 目录运行 `docker compose up -d`；`--doctor` 可检查配置。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "软硬件要求",
        content: [
          "**TrendRadar 只做文本采集和筛选，适合放在常开的、能运行 Docker 的电脑、NAS 或服务器上。**"
        ],
        items: [
          "**Docker：** 用于服务器或 NAS。",
          "**本地运行：** Python 3.12 或更高版本，可由 uv 提供。",
          "**无服务器：** 可用 GitHub Actions，历史记录需要 Cloudflare R2 等 S3 兼容存储。",
          "**本地 AI 模型：** Ollama 需按模型另行提供内存和算力。"
        ]
      },
      localModel: {
        id: "local-model",
        title: "使用本地模型",
        content: [
          "**要让分析和翻译留在自己的硬件上，把 `config/config.yaml` 的 `ai` 部分指向 Ollama。**"
        ],
        numberedItems: [
          "启动 Ollama 并下载一个模型。",
          "把 `ai.model` 设为 `ollama_chat/` 加模型名。",
          "在 `ai.api_base` 填写 Ollama 服务器地址。",
          "在 `ai.api_key` 填任意非空占位值，TrendRadar 要求必须填写。",
          "把 `ai_analysis` 和 `ai_translation` 下的 `language` 设为你阅读的语言。"
        ],
        callouts: [
          {
            type: "note",
            text: "`AI_MODEL`、`AI_API_BASE` 等环境变量优先于配置文件，所以也要检查 `docker/.env`。在 Docker 中，该地址必须能从容器内访问。`--doctor` 只检查设置，不向模型发送测试请求。"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**盯住几个话题。** 把公司或产品名设为关键词，匹配的标题推送到手机。",
          "**加上 AI 简报。** 开启分析后，简报会加入趋势、舆情和弱信号。",
          "**跟踪自己的来源。** 在热榜之外添加 RSS 或 Atom 源。",
          "**向存档提问。** 把 MCP 服务器接到 Cherry Studio 等客户端，在对话中查询已保存的标题。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**`!词` 过滤过多。** FAQ 指出排除词对所有关键词组生效，而非仅本组。",
          "**短词匹配到单词内部。** `AI` 也会匹配“email”；FAQ 建议用 `/\\bAI\\b/`。",
          "**为接收全部而删除关键词文件。** 应保留文件、清空词组部分；缺少文件会报错。",
          "**把密钥写进 `docker/.env`。** 该文件受 git 跟踪；README 建议用被忽略的 `docker/.env.local` 或环境变量。",
          "**Docker 中修改不生效。** 环境变量优先于 `config.yaml`；修改后重启容器。"
        ],
        note: "来源：项目 [FAQ](https://trendradar.sandev.cc/en/faq/) 和 [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)。"
      },
      privacy: {
        id: "data-flow",
        title: "哪些内容会外发",
        content: [
          "**程序和数据库可以运行在自己的硬件上，但有几项功能会调用外部服务。** 按初始设置，若填写了密钥，分析和翻译会把选中的标题发送给 DeepSeek API。",
          "联网搜索默认关闭。开启后，搜索主题会发送给唯一内置的搜索服务商 DeepSeek。",
          "热榜数据来自开源项目 [newsnow](https://github.com/ourongxing/newsnow) 的 API。README 请用户控制请求频率；你也可以自行部署 newsnow 并设置 `api_url`。",
          "摘要会经过你选择的推送服务。",
          "自 MCP 服务器 5.0.0 起，HTTP 模式默认只监听 `127.0.0.1`。`MCP_HTTP_TOKEN` 初始为空，即无身份验证；放到代理后面之前请先设置。"
        ],
        callouts: [
          {
            type: "note",
            text: "项目 FAQ 称，数据保存在您自己的存储或 S3 存储桶中，不会上传到任何第三方分析平台。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "价格",
        content: [
          "**TrendRadar 本身以 GPL-3.0 免费提供，可能的费用来自你接入的服务。**"
        ],
        columns: [
          "项目",
          "收费方",
          "说明"
        ],
        rows: [
          {
            "项目": "软件",
            "收费方": "无",
            "说明": "开源"
          },
          {
            "项目": "AI 分析",
            "收费方": "模型服务商",
            "说明": "使用本地 Ollama 模型则无服务商费用"
          },
          {
            "项目": "联网搜索",
            "收费方": "DeepSeek",
            "说明": "需要 API 密钥"
          },
          {
            "项目": "服务器",
            "收费方": "托管服务商（如使用）",
            "说明": "家用电脑或 NAS 也可以"
          },
          {
            "项目": "远程存储",
            "收费方": "存储服务商",
            "说明": "用于 GitHub Actions；README 称 Cloudflare R2 有免费额度"
          }
        ],
        note: "README 称，启用 R2 前 Cloudflare 要求绑定支付方式。价格会变动，请以服务商页面为准。"
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代工具",
        columns: [
          "工具",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
            "许可证": "MIT",
            "主要区别": "分多步研究一个问题并给出引用"
          },
          {
            "工具": "[Vane](/zh/power-local-llm/vane-review)",
            "许可证": "MIT",
            "主要区别": "基于联网搜索回答问题并附来源"
          },
          {
            "工具": "[GPT Researcher](/zh/power-local-llm/gpt-researcher-review)",
            "许可证": "Apache-2.0",
            "主要区别": "按需撰写研究报告的智能体"
          },
          {
            "工具": "[Feeds Fun](/zh/power-local-llm/feeds-fun-review)",
            "许可证": "BSD-3-Clause",
            "主要区别": "为订阅条目打标签和评分的阅读器"
          }
        ],
        note: "想定期收到推送摘要，适合选 TrendRadar；一次性提问适合研究类工具；在浏览器里阅读订阅适合 Feeds Fun。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "TrendRadar 只能看中文资讯吗？",
            a: "不是。可以添加任意 RSS 订阅，Hacker News 和 Yahoo Finance 默认开启。不过默认热榜来自中国平台，配置注释也是中文。"
          },
          {
            q: "报告能用其他语言吗？",
            a: "能。把 `ai_analysis` 和 `ai_translation` 下的 `language` 设为目标语言即可。翻译对象是标题，范围在同一文件中选择。"
          },
          {
            q: "没有服务器能在 GitHub 上运行吗？",
            a: "能，使用 GitHub Actions。项目要求每个 7 天周期内手动签到一次，定时任务也可能延迟启动。"
          },
          {
            q: "通过 MCP 查询历史数据会消耗 AI 额度吗？",
            a: "项目常见问题页称，查询已存数据不使用 `AI_API_KEY`；MCP 客户端里的对话模型由该客户端一侧计费。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "TrendRadar 适合不想再反复刷信息流、又能接受编辑 YAML 文件的用户。它开源，无需 AI 即可按关键词筛选，AI 步骤也能在 Ollama 上完成。需要留意的是：初始配置指向云端模型并用中文输出，热榜依赖第三方服务，联网搜索只支持 DeepSeek。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[TrendRadar 仓库与 README](https://github.com/sansan0/TrendRadar)：功能、安装、更新记录、许可证。",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)：默认模型、AI 开关、数据源和时间表。",
          "[快速开始](https://trendradar.sandev.cc/zh/docs/quick-start/)与[AI 分析](https://trendradar.sandev.cc/zh/docs/ai-analysis/)：运行方式和 Ollama 设置。",
          "[官方网站](https://trendradar.sandev.cc/zh/)：概览和 6.13.0 版本。 [FAQ](https://trendradar.sandev.cc/zh/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow)：热榜数据服务。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Local Deep Research 评测](/zh/power-local-llm/local-deep-research-review)",
          "[Ollama 评测](/zh/power-local-llm/ollama-review)",
          "[Feeds Fun 评测](/zh/power-local-llm/feeds-fun-review)",
          "[本地 AI 软件目录](/zh/directory)"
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
    heroImage: "/images/trendradar-review-hero-ko.webp",
    title: "TrendRadar 리뷰: 요약을 보내 주는 자체 호스팅 뉴스 레이더",
    seoTitle: "TrendRadar 리뷰: 내 서버에서 돌리는 뉴스 알림 레이더",
    intro: "TrendRadar는 GitHub 사용자 sansan0이 만든 오픈소스 도구로, 인기 목록, RSS 피드, 예약 웹 검색을 모아 걸러 낸 뒤 요약을 보내 줍니다. 이 리뷰는 [프로젝트 저장소](https://github.com/sansan0/TrendRadar), 설정 파일, [공식 문서](https://trendradar.sandev.cc/en/)를 바탕으로 설치, Ollama, 외부 서비스, 대안을 다룹니다.",
    metaDescription: "TrendRadar는 내 서버에서 뉴스와 RSS를 키워드로 걸러 Telegram, 이메일, Slack으로 요약을 보냅니다. 설치 방법, Ollama 설정, 데이터 흐름을 정리했습니다.",
    twitterDescription: "TrendRadar 리뷰: AI 없이 키워드로 걸러 채팅 앱이나 이메일로 요약을 보내는 무료 자체 호스팅 뉴스 레이더.",
    audience: "직접 운영하는 뉴스 요약을 원하고, 무엇이 내 장비에서 돌고 무엇이 외부 서비스를 호출하는지 알아야 하는 사용자.",
    readTime: "6분 분량",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TrendRadar 리뷰",
    targetKeywords: [
      "trendradar 리뷰",
      "trendradar 설치",
      "trendradar ollama",
      "trendradar docker",
      "trendradar mcp 서버",
      "뉴스 모니터링 ai 셀프호스팅",
      "trendradar github"
    ],
    current_models_mentioned: [
      "DeepSeek"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TrendRadar는 내 서버에서 인기 목록과 RSS 피드를 모아 AI 없이도 키워드로 걸러 채팅 앱이나 이메일로 요약을 보냅니다.** AI 분석과 번역은 로컬 Ollama 모델로 실행할 수 있습니다. 기본 설정은 클라우드 DeepSeek 모델을 가리키므로 직접 바꿔야 합니다.",
    quickAnswerTop: {
      ko: {
        question: "TrendRadar는 클라우드 AI 없이 사용할 수 있습니까?",
        answer: "네. 기본값인 키워드 필터는 AI 모델을 호출하지 않으며, 분석과 번역은 Ollama로 실행할 수 있습니다. 모델을 `ollama_chat/<모델 이름>`으로 설정하고 `api_base`에 서버 주소를, API 키에는 아무 문자열이나 입력합니다. 웹 검색에는 여전히 DeepSeek API가 필요합니다.",
        bullets: [
          "기본 설정은 클라우드 DeepSeek 모델로 분석과 번역이 켜져 있습니다.",
          "요약은 Telegram, 이메일, Slack, ntfy, Webhook 등으로 전달됩니다.",
          "기본 인기 목록은 중국 플랫폼에서 가져오며, 한국어 RSS 피드도 추가할 수 있습니다."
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
        label: "설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "TrendRadar란?",
        anchor: "what-is-trendradar"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "TrendRadar 설정 방법",
        anchor: "setup"
      },
      {
        label: "필요 환경",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 사용",
        anchor: "local-model"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "외부로 나가는 정보",
        anchor: "data-flow"
      },
      {
        label: "가격",
        anchor: "pricing"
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
            text: "TrendRadar는 여러 출처에서 제목을 가져와 관심 있는 것만 남겨 보내주는 셀프호스팅 모니터입니다."
          },
          {
            type: "plain-terms",
            text: "관심 주제를 한 번 적어두면 내 컴퓨터나 서버의 프로그램이 뉴스를 지켜보고 알려줍니다."
          }
        ],
        items: [
          "현재 버전은 2026년 12월 18일의 6.13.0(MCP 서버 5.0.0)이며, 코드는 2026년 12월 26일에 마지막으로 업데이트되었습니다.",
          "라이선스: GPL-3.0, 소스는 GitHub에 있습니다.",
          "비용: 프로그램은 무료이며 클라우드 AI와 웹 검색은 제공사가 요금을 받습니다.",
          "실행 방식: Docker, uv를 이용한 로컬 실행, GitHub Actions.",
          "전송 채널: Telegram, 이메일, Slack, ntfy, 범용 웹훅 등 10가지."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 TrendRadar를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 설정 파일, 문서를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TrendRadar를 설치하기 전에",
        content: "**첫 실행 전에 설정 파일을 여세요. 어떤 외부 서비스를 호출할지가 거기서 정해집니다.**",
        items: [
          "기본 모델: [기본 설정 파일](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)은 클라우드 모델 `deepseek/deepseek-flash`를 지정하며, 분석과 번역이 켜져 있고 출력 언어는 중국어입니다.",
          "알려진 제약: GitHub Actions에서는 7일마다 체크인하지 않으면 예약 실행이 멈추고, 기록을 남기려면 원격 저장소가 필요합니다.",
          "주의: `docker/.env`는 저장소에 포함되어 git이 추적합니다. 키나 웹훅 주소를 넣은 뒤에는 커밋하거나 푸시하지 마세요.",
          "대안: [Local Deep Research](/ko/power-local-llm/local-deep-research-review), [Vane](/ko/power-local-llm/vane-review), [Feeds Fun](/ko/power-local-llm/feeds-fun-review)."
        ]
      },
      overview: {
        id: "what-is-trendradar",
        title: "TrendRadar란?",
        content: [
          "**TrendRadar는 정해진 시간에 제목을 모아 걸러낸 뒤 보고서를 전달하는 Python 프로그램입니다.** 출처는 Zhihu, Weibo, Bilibili, Baidu, Douyin 같은 플랫폼의 인기 목록, 임의의 RSS·Atom 피드, 직접 적은 주제의 웹 검색입니다.",
          "필터는 키워드 파일을 쓰며, 원하면 AI 분류기를 쓸 수 있습니다. 결과는 채팅 앱이나 이메일과 HTML 보고서로 나가고 SQLite에 저장됩니다. 별도의 MCP(Model Context Protocol) 서버를 통해 Cherry Studio 같은 AI 클라이언트가 보관 자료를 조회할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**TrendRadar는 터미널이나 GitHub에서 설정합니다. 두 번 클릭해 쓰는 앱이 아닙니다.**"
        ],
        columns: [
          "방법",
          "받는 절차"
        ],
        rows: [
          {
            "방법": "Docker",
            "받는 절차": "`git clone https://github.com/sansan0/TrendRadar.git` 후 `docker/`에서 `docker compose up -d`"
          },
          {
            "방법": "uv로 로컬 실행",
            "받는 절차": "`uv sync` 후 `uv run python -m trendradar`"
          },
          {
            "방법": "GitHub Actions",
            "받는 절차": "템플릿으로 사본을 만들고 키를 저장소 Secrets에 등록"
          },
          {
            "방법": "웹사이트",
            "받는 절차": "[trendradar.sandev.cc](https://trendradar.sandev.cc/ko/)"
          },
          {
            "방법": "문서",
            "받는 절차": "[빠른 시작](https://trendradar.sandev.cc/ko/docs/quick-start/)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 절차": "프로젝트 사이트에서 별도 페이지를 찾지 못했습니다"
          },
          {
            "방법": "소스 코드",
            "받는 절차": "[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)"
          }
        ],
        note: "문서는 장기 운영에 Docker를 권하며 전송 채널을 하나 이상 설정하라고 안내합니다. 로컬 실행에는 Python 3.12 이상이 필요하고 uv가 제공할 수 있습니다. 브라우저 [설정 편집기](https://sansan0.github.io/TrendRadar/)도 쓸 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "TrendRadar 설정 방법",
        content: [
          "**장기 운영에는 문서가 Docker를 권장합니다.**"
        ],
        numberedItems: [
          "`git clone https://github.com/sansan0/TrendRadar.git`으로 저장소를 받습니다(로컬 실행은 `uv sync`, Actions는 GitHub 템플릿).",
          "관심 주제를 `config/frequency_words.txt`에 적습니다.",
          "Telegram 봇 토큰과 채팅 ID처럼 알림 채널을 하나 이상 설정 파일이나 환경 변수에 지정합니다.",
          "AI 기능을 쓰려면 `ai` 항목을 Ollama나 사용하는 제공업체로 설정하고 보고서 언어를 고릅니다.",
          "`docker/` 폴더에서 `docker compose up -d`를 실행합니다. `--doctor`로 설정을 점검합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "필요 환경",
        content: [
          "**TrendRadar는 텍스트를 모아 걸러 내므로, Docker가 돌아가는 상시 켜진 컴퓨터나 NAS, 서버가 알맞습니다.**"
        ],
        items: [
          "**Docker:** 서버나 NAS용.",
          "**로컬 실행:** Python 3.12 이상(uv로 준비 가능).",
          "**서버 없이:** GitHub Actions를 쓸 수 있으며 기록 보관에는 Cloudflare R2 같은 S3 호환 저장소가 필요합니다.",
          "**로컬 AI 모델:** Ollama는 모델에 따라 별도의 메모리와 연산 능력이 필요합니다."
        ]
      },
      localModel: {
        id: "local-model",
        title: "로컬 모델 사용",
        content: [
          "**분석과 번역을 내 장비에서 처리하려면 `config/config.yaml`의 `ai` 항목을 Ollama로 지정합니다.**"
        ],
        numberedItems: [
          "Ollama를 실행하고 모델을 내려받습니다.",
          "`ai.model`을 `ollama_chat/` 뒤에 모델 이름을 붙인 값으로 합니다.",
          "`ai.api_base`에 Ollama 서버 주소를 넣습니다.",
          "`ai.api_key`에 비어 있지 않은 임의의 값을 넣습니다. TrendRadar가 요구합니다.",
          "`ai_analysis`와 `ai_translation`의 `language`를 읽을 언어로 바꿉니다."
        ],
        callouts: [
          {
            type: "note",
            text: "`AI_MODEL`, `AI_API_BASE` 같은 환경 변수는 파일보다 우선하므로 `docker/.env`도 확인하세요. Docker에서는 컨테이너 안에서 접근 가능한 주소여야 합니다. `--doctor`는 설정을 점검하지만 모델에 시험 요청을 보내지는 않습니다."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**몇 가지 주제 감시.** 회사나 제품 이름을 키워드로 등록해 해당 제목을 휴대전화로 받습니다.",
          "**AI 브리핑 추가.** 분석을 켜면 흐름, 여론, 초기 신호가 요약에 더해집니다.",
          "**내 출처 추적.** 국내 매체의 RSS나 Atom 피드를 추가합니다.",
          "**보관 자료에 질문.** MCP 서버를 Cherry Studio 같은 클라이언트에 연결해 저장된 제목을 대화로 조회합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**`!단어`가 너무 많이 걸러 냄.** FAQ에 따르면 제외어는 모든 키워드 그룹에 적용됩니다.",
          "**짧은 단어가 단어 일부와 일치함.** `AI`는 “email”에도 걸립니다. FAQ는 `/\\bAI\\b/`를 제안합니다.",
          "**모두 받으려고 키워드 파일을 삭제함.** 그룹 항목만 비워 두십시오. 파일이 없으면 오류가 납니다.",
          "**`docker/.env`에 키를 적음.** git이 추적하는 파일입니다. README는 무시되는 `docker/.env.local`이나 환경 변수를 권합니다.",
          "**Docker에서 수정이 반영되지 않음.** 환경 변수가 `config.yaml`보다 우선하므로 변경 후 컨테이너를 다시 시작합니다."
        ],
        note: "출처: 프로젝트 [FAQ](https://trendradar.sandev.cc/en/faq/)와 [README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)."
      },
      privacy: {
        id: "data-flow",
        title: "외부로 나가는 정보",
        content: [
          "**프로그램과 데이터베이스는 내 장비에서 돌릴 수 있지만 몇 가지 기능은 외부 서비스를 호출합니다.** 초기 설정에서는 키를 넣으면 분석과 번역 대상 제목이 DeepSeek API로 전송됩니다.",
          "웹 검색은 기본으로 꺼져 있습니다. 켜면 검색 주제가 유일한 내장 검색 제공사인 DeepSeek으로 갑니다.",
          "인기 목록은 오픈소스 [newsnow](https://github.com/ourongxing/newsnow) 프로젝트의 API에서 옵니다. README는 요청 빈도를 적당히 해 달라고 요청하며, newsnow를 직접 운영해 `api_url`에 지정할 수도 있습니다.",
          "요약은 선택한 전송 서비스를 거칩니다.",
          "MCP 서버 5.0.0부터 HTTP 모드는 기본적으로 `127.0.0.1`에서 대기합니다. `MCP_HTTP_TOKEN`은 처음에 비어 있어 인증이 없으므로, 프록시 뒤에 두기 전에 설정하세요."
        ],
        callouts: [
          {
            type: "note",
            text: "프로젝트 FAQ에 따르면 데이터는 자신의 저장소나 S3 버킷에 남으며 제3자 분석 플랫폼으로 업로드되지 않습니다."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "가격",
        content: [
          "**TrendRadar 자체는 GPL-3.0으로 무료이며, 비용이 생긴다면 연결한 서비스에서 발생합니다.**"
        ],
        columns: [
          "항목",
          "청구 주체",
          "비고"
        ],
        rows: [
          {
            "항목": "프로그램",
            "청구 주체": "없음",
            "비고": "오픈소스"
          },
          {
            "항목": "AI 분석",
            "청구 주체": "모델 제공사",
            "비고": "로컬 Ollama 모델이면 제공사 요금 없음"
          },
          {
            "항목": "웹 검색",
            "청구 주체": "DeepSeek",
            "비고": "API 키 필요"
          },
          {
            "항목": "서버",
            "청구 주체": "사용하는 경우 호스팅 업체",
            "비고": "가정용 컴퓨터나 NAS도 가능"
          },
          {
            "항목": "원격 저장소",
            "청구 주체": "저장소 제공사",
            "비고": "GitHub Actions에서 사용; README에 따르면 Cloudflare R2에 무료 등급이 있습니다"
          }
        ],
        note: "README에 따르면 Cloudflare는 R2를 켜기 전에 결제 수단을 요구합니다. 가격은 바뀌므로 제공사 페이지에서 확인하세요."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
            "라이선스": "MIT",
            "주요 차이": "질문을 여러 단계로 조사하고 출처를 제시"
          },
          {
            "도구": "[Vane](/ko/power-local-llm/vane-review)",
            "라이선스": "MIT",
            "주요 차이": "웹 검색을 바탕으로 출처와 함께 답변"
          },
          {
            "도구": "[GPT Researcher](/ko/power-local-llm/gpt-researcher-review)",
            "라이선스": "Apache-2.0",
            "주요 차이": "요청에 따라 조사 보고서를 쓰는 에이전트"
          },
          {
            "도구": "[Feeds Fun](/ko/power-local-llm/feeds-fun-review)",
            "라이선스": "BSD-3-Clause",
            "주요 차이": "항목에 태그와 점수를 붙이는 뉴스 리더"
          }
        ],
        note: "정기 요약을 받아보고 싶다면 TrendRadar가 맞습니다. 한 번성 질문에는 조사 도구가, 브라우저에서 읽기에는 Feeds Fun이 맞습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "TrendRadar는 중국 뉴스 전용인가요?",
            a: "아닙니다. 어떤 RSS 피드든 추가할 수 있고 Hacker News와 Yahoo Finance는 기본으로 켜져 있습니다. 다만 기본 인기 목록과 설정 파일 주석은 중국어권 중심입니다."
          },
          {
            q: "보고서를 한국어로 받을 수 있나요?",
            a: "`ai_analysis`와 `ai_translation`의 `language`를 `Korean`으로 설정하면 됩니다. 번역 대상은 제목이며 범위는 같은 파일에서 고르고, 품질은 모델에 달려 있습니다."
          },
          {
            q: "서버 없이 GitHub에서 돌아가나요?",
            a: "GitHub Actions로 가능합니다. 프로젝트는 7일 주기마다 수동 체크인을 요구하며 예약 실행은 늦어질 수 있습니다."
          },
          {
            q: "MCP로 보관 자료를 조회하면 AI 요금이 드나요?",
            a: "프로젝트 FAQ에 따르면 저장된 데이터 조회는 `AI_API_KEY`를 쓰지 않으며, MCP 클라이언트의 대화 모델 비용은 그쪽에서 청구됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "TrendRadar는 피드를 계속 넘겨보는 일을 그만두고 싶고 YAML 파일 편집이 괜찮은 사람에게 맞습니다. 오픈소스이며 AI 없이 키워드로 거를 수 있고 AI 단계는 Ollama에서도 돌릴 수 있습니다. 걸리는 점은 클라우드 모델과 중국어 출력을 가리키는 초기 설정, 외부 서비스에 의존하는 인기 목록, DeepSeek만 되는 웹 검색입니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[TrendRadar 저장소와 README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md): 기능, 설치, 변경 내역, 라이선스.",
          "[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml): 기본 모델, AI 스위치, 출처와 일정.",
          "[빠른 시작](https://trendradar.sandev.cc/ko/docs/quick-start/)과 [AI 분석](https://trendradar.sandev.cc/ko/docs/ai-analysis/): 실행 방식과 Ollama 설정.",
          "[공식 웹사이트](https://trendradar.sandev.cc/ko/): 개요와 버전 6.13.0. [FAQ](https://trendradar.sandev.cc/ko/faq/).",
          "[newsnow](https://github.com/ourongxing/newsnow): 인기 목록 데이터 서비스."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Local Deep Research 리뷰](/ko/power-local-llm/local-deep-research-review)",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review)",
          "[Feeds Fun 리뷰](/ko/power-local-llm/feeds-fun-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
