// 1Panel Review: open-source Linux server panel with local AI management (FIT2CLOUD, LXware)
// Slug: 1panel-review
// Sources (all read 2026-12-25, no hands-on testing): 1panel.pro, 1panel.pro/docs/v2 (installation, AI model / vLLM / gateway /
// skills hub / agent / MCP / GPU pages, OpenClaw FAQ), github.com/1Panel-dev/1Panel (README, releases, security advisories,
// issue 12517), lxware.hk privacy policy and terms of service. Pro price ($80/year) is vendor-billed USD. No founder badge.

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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-en.webp",
    originalSource: "https://1panel.pro",
    nugget: {
      angle: "Ollama and AI agents in a server panel",
      fact: "The documentation shows Ollama installed from the 1Panel App Store, models added and run from the panel, and OpenClaw agents that can use a local Ollama model.",
      sourceUrl: "https://1panel.pro/docs/v2/user_manual/ai/model/",
      readDate: "2027-01-01"
    },
    title: "1Panel Review: Ollama and AI Agents on Your Own Linux Server",
    seoTitle: "1Panel Review: Ollama and AI Agents on Your Server",
    intro: "1Panel is an open-source web panel for Linux servers that also manages local AI: it can install [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), pull models and deploy agents such as OpenClaw. This review covers setup, editions, data flow and alternatives.",
    metaDescription: "1Panel is a free GPL-3.0 Linux server panel: install Ollama, add models and run AI agents from a browser. Setup, editions and security notes.",
    twitterDescription: "1Panel review: a free, open-source Linux server panel that installs Ollama and AI agents from the browser.",
    audience: "Self-hosters with a Linux server who want to run local models and agents from a browser and need to know what the free edition includes.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "1Panel review",
    targetKeywords: [
      "1panel",
      "1panel review",
      "1panel ollama",
      "1panel ai",
      "1panel pro vs free",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**1Panel lets you install Ollama, pull models and run AI agents from a browser on your own Linux server, next to websites, databases and containers, in a free GPL-3.0 edition.** AI Gateway and Skills Hub belong to the Enterprise edition, and vLLM management to Pro or Enterprise.",
    quickAnswerTop: {
      en: {
        question: "Can 1Panel run AI models locally?",
        answer: "Yes, through other software it installs. The documentation shows Ollama being installed from the built-in App Store, after which you add and run models from the panel. The draw is that the same panel also runs your websites, databases and containers.",
        bullets: [
          "Linux server only, operated from a browser.",
          "The open-source edition is free.",
          "Agents can also use cloud model providers, which sends prompts off your server."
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
        label: "Before You Install 1Panel",
        anchor: "before-you-install"
      },
      {
        label: "What Is 1Panel?",
        anchor: "what-is-1panel"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up 1Panel With Ollama",
        anchor: "setup"
      },
      {
        label: "AI Features by Edition",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "1Panel is an open-source Linux server panel that installs and manages local AI services next to websites, databases and containers."
          },
          {
            type: "plain-terms",
            text: "You install it on a server, open it in a browser and click to add Ollama, models or an AI agent instead of typing Docker commands."
          }
        ],
        items: [
          "One panel: Ollama, AI agents, websites, databases and containers, per the project’s pages.",
          "Latest release: [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), published on 25 December 2026.",
          "Licence: GPL-3.0, with paid Pro and Enterprise editions on top.",
          "Editions: Ollama and agents in the free edition; vLLM management in Pro or Enterprise; AI Gateway and Skills Hub in Enterprise.",
          "Maker: an open-source project by FIT2CLOUD, commercially supported by LXware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested 1Panel. This review rests on the project’s website, documentation and GitHub repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install 1Panel",
        content: [
          "**Check which edition has the AI feature you want before you set up a server for it.**"
        ],
        items: [
          "Editions: the [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) and benchmark testing require an Enterprise licence, and [vLLM management](https://1panel.pro/docs/v2/user_manual/ai/vllm/) requires Pro or Enterprise.",
          "Limit: the [README](https://github.com/1Panel-dev/1Panel) edition table gives the free edition 5 AI agents (OpenClaw); Pro is unlimited.",
          "Be careful: the panel controls files, containers and terminals, so its login is effectively access to the server. GitHub lists [security advisories](https://github.com/1Panel-dev/1Panel/security/advisories) from earlier releases with patched versions; keep it updated and do not leave the port open to the whole internet.",
          "Alternatives: [Olares](/power-local-llm/olares-review), [Pinokio](/power-local-llm/pinokio-review) or plain [Ollama](/power-local-llm/ollama-review), compared below."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-1panel",
        title: "What Is 1Panel?",
        content: [
          "**1Panel is a web interface for running a Linux server, and its makers also describe it as a lightweight AI management platform.** Outside AI, the project lists host monitoring, file and database management, container management, website deployment with SSL certificates, backups and an app store.",
          "The AI menu is where local AI comes in. According to the documentation it manages [Ollama models](https://1panel.pro/docs/v2/user_manual/ai/model/), creates [agents](https://1panel.pro/docs/v2/user_manual/ai/agent/), publishes [MCP servers](https://1panel.pro/docs/v2/user_manual/ai/mcp/) from containers and shows [GPU use](https://1panel.pro/docs/v2/user_manual/ai/gpu/). The models themselves run in Ollama or vLLM, not inside 1Panel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**1Panel installs on the server with one script, documented in the [online install guide](https://1panel.pro/docs/v2/installation/online_installation/).** Run `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"`, then open the address the script prints."
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Linux server",
            "How to get it": "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/), one script"
          },
          {
            Option: "Website",
            "How to get it": "[1panel.pro](https://1panel.pro)"
          },
          {
            Option: "Source code",
            "How to get it": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel), GPL-3.0"
          },
          {
            Option: "Open-source edition",
            "How to get it": "Free"
          },
          {
            Option: "Pro edition",
            "How to get it": "Paid licence, from $80 per year per the docs"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[LXware privacy policy](https://www.lxware.hk/policies/privacy-policy), covers its website and shop"
          }
        ],
        note: "The privacy policy is written for the LXware website and store; PromptQuorum found no separate statement about what the installed panel sends."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The panel itself is light; the models you add are what need memory and a graphics card.**"
        ],
        columns: [
          "Item",
          "What the documentation says"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the documentation says": "Mainstream Linux distributions (Debian or Red Hat based)"
          },
          {
            Item: "Processor",
            "What the documentation says": "x86_64, aarch64, armv7l, ppc64le, s390x, riscv64"
          },
          {
            Item: "Memory",
            "What the documentation says": "1 GB or more available, recommended for the panel"
          },
          {
            Item: "Internet",
            "What the documentation says": "Required for installation"
          },
          {
            Item: "GPU monitoring",
            "What the documentation says": "Reads NVIDIA cards through nvidia-smi; other accelerators are listed in releases"
          }
        ],
        note: "Windows and macOS are not listed as server systems; you can reach the panel from their browsers."
      },
      setup: {
        id: "setup",
        title: "How to Set Up 1Panel With Ollama",
        content: [
          "**Run the install script on a Linux server, sign in from a browser, then add Ollama from the App Store.** The order follows the [install guide](https://1panel.pro/docs/v2/installation/online_installation/) and the [model page](https://1panel.pro/docs/v2/user_manual/ai/model/)."
        ],
        numberedItems: [
          "On the server, run `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` and follow the prompts. Read a script from the internet before you run it.",
          "Note the address the script prints: server IP, port and security entrance.",
          "On a cloud server, open that port in the security group, ideally only for your own IP address.",
          "Sign in from a browser, then install Ollama from the App Store.",
          "On the Model page, click Add Model, enter a model name and add it; 1Panel pulls it from the Ollama library.",
          "Click Run on the model to chat with it in the online terminal."
        ]
      },
      features: {
        id: "key-features",
        title: "AI Features by Edition",
        content: [
          "**What you get depends on the edition, and the documentation says so page by page.**"
        ],
        items: [
          "**Free:** install Ollama from the App Store, add and run models in an online terminal, and view connection details; the model page names no licence requirement.",
          "**Free, with a limit:** OpenClaw agents, which can use cloud model accounts or a [local Ollama model](https://1panel.pro/docs/v2/faq/openclaw/).",
          "**Pro or Enterprise:** create and maintain vLLM services from the model page.",
          "**Enterprise only:** AI Gateway (accounts, API keys, quotas, routing), Skills Hub and benchmark testing."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Typical jobs are model management, agents and connecting other apps.**"
        ],
        items: [
          "Chat with a model in the online terminal, or copy its connection information into another app.",
          "Put a reverse proxy in front of Ollama with a domain, HTTPS and an IP allow-list, which the [model page](https://1panel.pro/docs/v2/user_manual/ai/model/) calls AI proxy enhancement.",
          "Deploy an OpenClaw agent from the App Store and point it at your local Ollama model, as the [OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) describes.",
          "Publish MCP servers from containers, and watch GPU use from the AI menu."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**Most mistakes concern access to the panel and where prompts go.**"
        ],
        items: [
          "Losing the security entrance: run `1pctl user-info` on the server to see it.",
          "Forgetting the security group on a cloud server, so the panel cannot be reached.",
          "Leaving the panel port open to the whole internet; the login gives access to files, containers and terminals.",
          "Skipping updates: GitHub lists [security advisories](https://github.com/1Panel-dev/1Panel/security/advisories) for earlier releases with patched versions.",
          "Following the agent guide’s DeepSeek example and assuming prompts stay local: that account is a hosted API."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Whether your prompts stay on your server depends on the model account you pick.** With an Ollama model on the same machine, inference happens there. The [agent guide](https://1panel.pro/docs/v2/user_manual/ai/agent/) uses DeepSeek, a hosted API, as its example, and an agent set up that way sends requests to that provider.",
          "Agents can also be connected to chat services such as Discord, which then carry the conversation. Check each account and channel before giving an agent access to private files."
        ],
        callouts: [
          {
            type: "note",
            text: "This describes the documented setup."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Home-lab and small-server owners** who already run Linux and want models, websites and containers in one panel.",
          "**Teams** that are ready to pay for the Enterprise edition if they need a shared gateway with keys and quotas.",
          "**Not for desktop users:** anyone who only wants to chat on a laptop is better served by a desktop app."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "What it is",
          "Choose it when"
        ],
        rows: [
          {
            Tool: "[Olares](/power-local-llm/olares-review)",
            "What it is": "Personal cloud OS with a local AI stack",
            "Choose it when": "you can dedicate a whole machine to it"
          },
          {
            Tool: "[Pinokio](/power-local-llm/pinokio-review)",
            "What it is": "Desktop launcher that installs AI apps",
            "Choose it when": "you work on your own computer, not a server"
          },
          {
            Tool: "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "What it is": "Platform for AI apps and workflows",
            "Choose it when": "you want to build apps, not manage a server"
          }
        ],
        note: "These overlap only partly with 1Panel. Check current licence and price on each project's own pages."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is 1Panel free?",
            a: "The open-source edition is free under GPL-3.0. Some features, including several AI ones, need a paid Pro or Enterprise licence."
          },
          {
            q: "Do I need a GPU for 1Panel?",
            a: "Not for the panel. Whether a local model runs acceptably without one depends on the model and on Ollama or vLLM."
          },
          {
            q: "Can 1Panel manage llama.cpp?",
            a: "The AI documentation covers Ollama and vLLM. A request to add llama.cpp to the AI menu was open on [GitHub](https://github.com/1Panel-dev/1Panel/issues/12517)."
          },
          {
            q: "Is there a Chinese site?",
            a: "Yes, the repository links 1panel.cn as its homepage; the English documentation is on 1panel.pro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "1Panel makes sense when you want one browser panel for a Linux server and local AI is one job among several. The free edition is enough for Ollama and a few agents. Plan for a paid licence if your reason to choose it is the gateway, the skills library or vLLM management, and treat the panel login as carefully as root access."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[1Panel website](https://1panel.pro), product description.",
          "[1Panel repository](https://github.com/1Panel-dev/1Panel), README, edition table and licence.",
          "[Documentation: models](https://1panel.pro/docs/v2/user_manual/ai/model/), [vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[Release v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), 25 December 2026.",
          "[Security advisories](https://github.com/1Panel-dev/1Panel/security/advisories) on GitHub.",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Ollama Review](/power-local-llm/ollama-review), the model runner 1Panel installs.",
          "[OpenClaw Review](/power-local-llm/openclaw-review), the agent it can deploy.",
          "[Olares Review](/power-local-llm/olares-review), a fuller self-hosted platform.",
          "[Local AI Software Directory](/directory), more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "1Panel Review: Ollama and AI Agents on Your Own Linux Server",
      description: "1Panel is a free GPL-3.0 Linux server panel: install Ollama, add models and run AI agents from a browser. Setup, editions and security notes.",
      url: "https://www.promptquorum.com/power-local-llm/1panel-review",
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
        audienceType: "Self-hosters evaluating a Linux server panel for local AI"
      },
      about: [
        {
          "@type": "Thing",
          name: "1Panel"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        },
        {
          "@type": "Thing",
          name: "Linux server management"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/1panel-review"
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
          name: "1Panel Review",
          item: "https://www.promptquorum.com/power-local-llm/1panel-review"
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-de.webp",
    title: "1Panel Review: Ollama und KI-Agenten auf Ihrem Linux-Server",
    seoTitle: "1Panel Review: Ollama und Agenten auf dem Server",
    intro: "1Panel ist ein quelloffenes Web-Panel für Linux-Server, das auch lokale KI verwaltet: Es kann [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/) installieren, Modelle laden und Agenten wie OpenClaw bereitstellen. Diese Rezension behandelt Einrichtung, Editionen, Datenfluss und Alternativen.",
    metaDescription: "1Panel ist ein kostenloses Linux-Server-Panel (GPL-3.0): Ollama installieren, Modelle laden und KI-Agenten im Browser betreiben. Setup und Sicherheit.",
    twitterDescription: "1Panel: kostenloses, quelloffenes Server-Panel für Linux, das Ollama und KI-Agenten aus dem Browser installiert.",
    audience: "Selbsthoster mit Linux-Server, die lokale Modelle und Agenten im Browser verwalten möchten und wissen wollen, was die kostenlose Edition enthält.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "1Panel Test",
    targetKeywords: [
      "1panel",
      "1panel erfahrungen",
      "1panel ollama",
      "1panel ki",
      "1panel pro kostenlos",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**Mit 1Panel installieren Sie Ollama, laden Modelle und betreiben KI-Agenten im Browser auf Ihrem eigenen Linux-Server, neben Websites, Datenbanken und Containern, in einer kostenlosen GPL-3.0-Edition.** AI Gateway und Skills Hub gehören zur Enterprise-Edition, die vLLM-Verwaltung zu Pro oder Enterprise.",
    quickAnswerTop: {
      de: {
        question: "Kann 1Panel KI-Modelle lokal ausführen?",
        answer: "Ja, über Software, die es installiert. Die Dokumentation zeigt, wie Ollama aus dem integrierten App Store installiert wird; danach fügen Sie Modelle im Panel hinzu und starten sie. Der Reiz: Dasselbe Panel verwaltet auch Ihre Websites, Datenbanken und Container.",
        bullets: [
          "Nur für Linux-Server, Bedienung im Browser.",
          "Die Open-Source-Edition ist kostenlos.",
          "Agenten können auch Cloud-Anbieter nutzen; dann verlassen Prompts Ihren Server."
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
        label: "Bevor Sie 1Panel installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist 1Panel?",
        anchor: "what-is-1panel"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "1Panel mit Ollama einrichten",
        anchor: "setup"
      },
      {
        label: "KI-Funktionen nach Edition",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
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
            text: "1Panel ist ein quelloffenes Linux-Serverpanel, das lokale KI-Dienste neben Websites, Datenbanken und Containern installiert und verwaltet."
          },
          {
            type: "plain-terms",
            text: "Sie installieren es auf einem Server, öffnen es im Browser und fügen Ollama, Modelle oder einen KI-Agenten per Klick hinzu, statt Docker-Befehle zu tippen."
          }
        ],
        items: [
          "Ein Panel: Ollama, KI-Agenten, Websites, Datenbanken und Container, laut Projektseiten.",
          "Neueste Version: [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), erschienen am 25. Dezember 2026.",
          "Lizenz: GPL-3.0, darüber kostenpflichtige Pro- und Enterprise-Editionen.",
          "Editionen: Ollama und Agenten in der kostenlosen Edition; vLLM-Verwaltung in Pro oder Enterprise; AI Gateway und Skills Hub in Enterprise.",
          "Anbieter: ein Open-Source-Projekt von FIT2CLOUD, kommerziell betreut von LXware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat 1Panel nicht selbst getestet. Diese Rezension stützt sich auf Website, Dokumentation und GitHub-Repository des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie 1Panel installieren",
        content: [
          "**Prüfen Sie, in welcher Edition die gewünschte KI-Funktion steckt, bevor Sie dafür einen Server einrichten.**"
        ],
        items: [
          "Editionen: [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) und Benchmark-Tests verlangen eine Enterprise-Lizenz, die [vLLM-Verwaltung](https://1panel.pro/docs/v2/user_manual/ai/vllm/) Pro oder Enterprise.",
          "Grenze: Die Editionstabelle im [README](https://github.com/1Panel-dev/1Panel) nennt für die kostenlose Edition 5 KI-Agenten (OpenClaw); Pro ist unbegrenzt.",
          "Vorsicht: Das Panel steuert Dateien, Container und Terminals, sein Login ist also faktisch Zugriff auf den Server. GitHub listet [Sicherheitshinweise](https://github.com/1Panel-dev/1Panel/security/advisories) zu früheren Versionen samt korrigierten Ständen; halten Sie es aktuell und öffnen Sie den Port nicht für das ganze Internet.",
          "Alternativen: [Olares](/de/power-local-llm/olares-review), [Pinokio](/de/power-local-llm/pinokio-review) oder [Ollama](/de/power-local-llm/ollama-review) allein, unten verglichen."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-1panel",
        title: "Was ist 1Panel?",
        content: [
          "**1Panel ist eine Weboberfläche zum Betrieb eines Linux-Servers; die Macher beschreiben es auch als schlanke Plattform zur KI-Verwaltung.** Abseits der KI nennt das Projekt Host-Monitoring, Datei- und Datenbankverwaltung, Containerverwaltung, Website-Bereitstellung mit SSL-Zertifikaten, Backups und einen App Store.",
          "Lokale KI steckt im KI-Menü. Laut Dokumentation verwaltet es [Ollama-Modelle](https://1panel.pro/docs/v2/user_manual/ai/model/), legt [Agenten](https://1panel.pro/docs/v2/user_manual/ai/agent/) an, stellt [MCP-Server](https://1panel.pro/docs/v2/user_manual/ai/mcp/) aus Containern bereit und zeigt die [GPU-Auslastung](https://1panel.pro/docs/v2/user_manual/ai/gpu/). Die Modelle selbst laufen in Ollama oder vLLM, nicht in 1Panel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**1Panel wird mit einem Skript auf dem Server installiert, beschrieben in der [Online-Installationsanleitung](https://1panel.pro/docs/v2/installation/online_installation/).** Führen Sie `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` aus und öffnen Sie die ausgegebene Adresse."
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Linux-Server",
            "So bekommen Sie es": "[Installationsanleitung](https://1panel.pro/docs/v2/installation/online_installation/), ein Skript"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[1panel.pro](https://1panel.pro/de)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel), GPL-3.0"
          },
          {
            Option: "Open-Source-Edition",
            "So bekommen Sie es": "Kostenlos"
          },
          {
            Option: "Pro-Edition",
            "So bekommen Sie es": "Bezahllizenz, laut Doku ab $80 pro Jahr"
          },
          {
            Option: "Datenschutz",
            "So bekommen Sie es": "[Datenschutzerklärung LXware](https://www.lxware.hk/policies/privacy-policy), für Website und Shop"
          }
        ],
        note: "Preise in US-Dollar; die Preise in Deutschland können abweichen. Die Datenschutzerklärung gilt für Website und Shop von LXware; eine eigene Angabe dazu, was das installierte Panel sendet, hat PromptQuorum nicht gefunden."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Das Panel selbst ist genügsam; Speicher und Grafikkarte brauchen die Modelle, die Sie hinzufügen.**"
        ],
        columns: [
          "Punkt",
          "Laut Dokumentation"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Laut Dokumentation": "Gängige Linux-Distributionen (Debian- oder Red-Hat-basiert)"
          },
          {
            Punkt: "Prozessor",
            "Laut Dokumentation": "x86_64, aarch64, armv7l, ppc64le, s390x, riscv64"
          },
          {
            Punkt: "Arbeitsspeicher",
            "Laut Dokumentation": "1 GB oder mehr frei, empfohlen für das Panel"
          },
          {
            Punkt: "Internet",
            "Laut Dokumentation": "Für die Installation erforderlich"
          },
          {
            Punkt: "GPU-Monitoring",
            "Laut Dokumentation": "Liest NVIDIA-Karten über nvidia-smi; weitere Beschleuniger stehen in den Releases"
          }
        ],
        note: "Windows und macOS sind nicht als Serversysteme genannt; per Browser erreichen Sie das Panel von dort."
      },
      setup: {
        id: "setup",
        title: "1Panel mit Ollama einrichten",
        content: [
          "**Führen Sie das Installationsskript auf einem Linux-Server aus, melden Sie sich im Browser an und fügen Sie Ollama aus dem App Store hinzu.** Die Reihenfolge folgt der [Installationsanleitung](https://1panel.pro/docs/v2/installation/online_installation/) und der [Modellseite](https://1panel.pro/docs/v2/user_manual/ai/model/)."
        ],
        numberedItems: [
          "Führen Sie auf dem Server `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` aus und folgen Sie den Abfragen. Lesen Sie ein Skript aus dem Internet, bevor Sie es ausführen.",
          "Notieren Sie die ausgegebene Adresse: Server-IP, Port und Sicherheitseingang.",
          "Öffnen Sie bei einem Cloud-Server den Port in der Sicherheitsgruppe, möglichst nur für Ihre eigene IP-Adresse.",
          "Melden Sie sich im Browser an und installieren Sie Ollama aus dem App Store.",
          "Klicken Sie auf der Modellseite auf „Modell hinzufügen“, geben Sie einen Modellnamen ein und fügen Sie es hinzu; 1Panel lädt es aus der Ollama-Bibliothek.",
          "Mit „Run“ beim Modell chatten Sie im Online-Terminal."
        ]
      },
      features: {
        id: "key-features",
        title: "KI-Funktionen nach Edition",
        content: [
          "**Was Sie bekommen, hängt von der Edition ab, und die Dokumentation sagt es Seite für Seite.**"
        ],
        items: [
          "**Kostenlos:** Ollama aus dem App Store installieren, Modelle hinzufügen und im Online-Terminal nutzen, Verbindungsdaten ansehen; die Modellseite nennt keine Lizenzpflicht.",
          "**Kostenlos mit Grenze:** OpenClaw-Agenten mit Cloud-Modellkonten oder einem [lokalen Ollama-Modell](https://1panel.pro/docs/v2/faq/openclaw/).",
          "**Pro oder Enterprise:** vLLM-Dienste auf der Modellseite anlegen und pflegen.",
          "**Nur Enterprise:** AI Gateway (Konten, API-Schlüssel, Kontingente, Routing), Skills Hub und Benchmark-Tests."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Typische Aufgaben sind Modellverwaltung, Agenten und die Anbindung anderer Apps.**"
        ],
        items: [
          "Mit einem Modell im Online-Terminal chatten oder dessen Verbindungsdaten in eine andere App übernehmen.",
          "Ollama hinter einen Reverse-Proxy mit Domain, HTTPS und IP-Zulassungsliste stellen, auf der [Modellseite](https://1panel.pro/docs/v2/user_manual/ai/model/) als AI-Proxy-Erweiterung beschrieben.",
          "Einen OpenClaw-Agenten aus dem App Store bereitstellen und auf Ihr lokales Ollama-Modell richten, wie die [OpenClaw-FAQ](https://1panel.pro/docs/v2/faq/openclaw/) beschreibt.",
          "MCP-Server aus Containern veröffentlichen und die GPU-Auslastung im KI-Menü verfolgen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Die meisten Fehler betreffen den Zugang zum Panel und den Weg der Prompts.**"
        ],
        items: [
          "Den Sicherheitseingang verlieren: `1pctl user-info` auf dem Server zeigt ihn an.",
          "Bei einem Cloud-Server die Sicherheitsgruppe vergessen, sodass das Panel nicht erreichbar ist.",
          "Den Panel-Port für das ganze Internet offen lassen; die Anmeldung gibt Zugriff auf Dateien, Container und Terminals.",
          "Updates auslassen: GitHub führt [Sicherheitshinweise](https://github.com/1Panel-dev/1Panel/security/advisories) zu früheren Versionen mit korrigierten Fassungen.",
          "Dem DeepSeek-Beispiel der Agenten-Anleitung folgen und annehmen, Prompts blieben lokal: Dieses Konto ist eine gehostete API."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Ob Ihre Prompts auf dem Server bleiben, hängt vom gewählten Modellkonto ab.** Mit einem Ollama-Modell auf demselben Rechner findet die Inferenz dort statt. Die [Agenten-Anleitung](https://1panel.pro/docs/v2/user_manual/ai/agent/) nutzt als Beispiel DeepSeek, eine gehostete API; ein so eingerichteter Agent sendet Anfragen an diesen Anbieter.",
          "Agenten lassen sich außerdem an Chatdienste wie Discord anbinden, die dann das Gespräch transportieren. Prüfen Sie jedes Konto und jeden Kanal, bevor ein Agent an private Dateien darf."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies beschreibt die dokumentierte Einrichtung."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Betreiber von Home-Labs und kleinen Servern**, die Linux schon nutzen und Modelle, Websites und Container in einem Panel wollen.",
          "**Teams**, die für die Enterprise-Edition zahlen, falls sie ein gemeinsames Gateway mit Schlüsseln und Kontingenten brauchen.",
          "**Nicht für Desktop-Nutzer:** Wer nur am Laptop chatten will, ist mit einer Desktop-App besser bedient."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "Werkzeug",
          "Was es ist",
          "Wählen Sie es, wenn"
        ],
        rows: [
          {
            Werkzeug: "[Olares](/de/power-local-llm/olares-review)",
            "Was es ist": "Persönliches Cloud-Betriebssystem mit lokaler KI",
            "Wählen Sie es, wenn": "Sie einen ganzen Rechner dafür einsetzen können"
          },
          {
            Werkzeug: "[Pinokio](/de/power-local-llm/pinokio-review)",
            "Was es ist": "Desktop-Launcher, der KI-Apps installiert",
            "Wählen Sie es, wenn": "Sie am eigenen Computer statt am Server arbeiten"
          },
          {
            Werkzeug: "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Was es ist": "Plattform für KI-Apps und Workflows",
            "Wählen Sie es, wenn": "Sie Apps bauen statt einen Server verwalten"
          }
        ],
        note: "Die Werkzeuge überschneiden sich nur teilweise mit 1Panel. Prüfen Sie Lizenz und Preis auf den Seiten der Projekte."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist 1Panel kostenlos?",
            a: "Die Open-Source-Edition ist unter GPL-3.0 kostenlos. Einige Funktionen, darunter mehrere KI-Funktionen, brauchen eine bezahlte Pro- oder Enterprise-Lizenz."
          },
          {
            q: "Brauche ich für 1Panel eine GPU?",
            a: "Für das Panel nicht. Ob ein lokales Modell ohne GPU brauchbar läuft, hängt vom Modell und von Ollama oder vLLM ab."
          },
          {
            q: "Kann 1Panel llama.cpp verwalten?",
            a: "Die KI-Dokumentation behandelt Ollama und vLLM. Eine Anfrage, llama.cpp ins KI-Menü aufzunehmen, war auf [GitHub](https://github.com/1Panel-dev/1Panel/issues/12517) offen."
          },
          {
            q: "Gibt es eine chinesische Seite?",
            a: "Ja, das Repository verlinkt 1panel.cn als Startseite; die englische Dokumentation liegt auf 1panel.pro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "1Panel passt, wenn Sie ein Browser-Panel für einen Linux-Server suchen und lokale KI eine Aufgabe unter mehreren ist. Für Ollama und einige Agenten genügt die kostenlose Edition. Planen Sie eine Lizenz ein, wenn Gateway, Skill-Bibliothek oder vLLM-Verwaltung der Grund für Ihre Wahl sind, und schützen Sie das Panel-Login so sorgfältig wie einen Root-Zugang."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[1Panel-Website](https://1panel.pro/de), Produktbeschreibung.",
          "[1Panel-Repository](https://github.com/1Panel-dev/1Panel), README, Editionstabelle und Lizenz.",
          "[Doku: Modelle](https://1panel.pro/docs/v2/user_manual/ai/model/), [vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[Release v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), 25. Dezember 2026.",
          "[Sicherheitshinweise](https://github.com/1Panel-dev/1Panel/security/advisories) auf GitHub.",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review), der Modell-Runner, den 1Panel installiert.",
          "[OpenClaw-Rezension](/de/power-local-llm/openclaw-review), der Agent, den es bereitstellen kann.",
          "[Olares-Rezension](/de/power-local-llm/olares-review), eine umfassendere selbst gehostete Plattform.",
          "[Verzeichnis für lokale KI-Software](/de/directory), weitere Werkzeuge für lokale KI."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-es.webp",
    title: "Reseña de 1Panel: Ollama y agentes de IA en tu servidor Linux",
    seoTitle: "1Panel, reseña: Ollama y agentes en tu servidor",
    intro: "1Panel es un panel web de código abierto para servidores Linux que también gestiona IA local: puede instalar [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), descargar modelos y desplegar agentes como OpenClaw. Esta reseña cubre instalación, ediciones, flujo de datos y alternativas.",
    metaDescription: "1Panel es un panel gratuito para servidores Linux (GPL-3.0): instala Ollama, añade modelos y ejecuta agentes de IA desde el navegador.",
    twitterDescription: "Reseña de 1Panel: panel de servidor Linux gratuito y de código abierto que instala Ollama y agentes de IA desde el navegador.",
    audience: "Personas que alojan sus servicios en Linux, quieren gestionar modelos y agentes locales desde el navegador y necesitan saber qué incluye la edición gratuita.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de 1Panel",
    targetKeywords: [
      "1panel",
      "1panel opiniones",
      "1panel ollama",
      "1panel ia",
      "1panel pro o gratis",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**Con 1Panel instalas Ollama, descargas modelos y ejecutas agentes de IA desde el navegador en tu propio servidor Linux, junto a webs, bases de datos y contenedores, en una edición gratuita GPL-3.0.** AI Gateway y Skills Hub pertenecen a la edición Enterprise, y la gestión de vLLM a Pro o Enterprise.",
    quickAnswerTop: {
      es: {
        question: "¿Puede 1Panel ejecutar modelos de IA en local?",
        answer: "Sí, mediante software que instala. La documentación muestra cómo instalar Ollama desde su App Store integrada y luego añadir y ejecutar modelos desde el panel. Su atractivo: el mismo panel gestiona también tus webs, bases de datos y contenedores.",
        bullets: [
          "Solo para servidores Linux, se maneja desde el navegador.",
          "La edición de código abierto es gratuita.",
          "Los agentes también pueden usar proveedores en la nube, y entonces los prompts salen de tu servidor."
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
        label: "Antes de instalar 1Panel",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es 1Panel?",
        anchor: "what-is-1panel"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar 1Panel con Ollama",
        anchor: "setup"
      },
      {
        label: "Funciones de IA por edición",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "1Panel es un panel de servidor Linux de código abierto que instala y gestiona servicios de IA local junto a sitios web, bases de datos y contenedores."
          },
          {
            type: "plain-terms",
            text: "Lo instalas en un servidor, lo abres en el navegador y añades Ollama, modelos o un agente de IA con clics en lugar de escribir comandos de Docker."
          }
        ],
        items: [
          "Un solo panel: Ollama, agentes de IA, webs, bases de datos y contenedores, según las páginas del proyecto.",
          "Última versión: [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), publicada el 25 de diciembre de 2026.",
          "Licencia: GPL-3.0, con ediciones de pago Pro y Enterprise.",
          "Ediciones: Ollama y agentes en la edición gratuita; gestión de vLLM en Pro o Enterprise; AI Gateway y Skills Hub en Enterprise.",
          "Autor: proyecto de código abierto de FIT2CLOUD, con soporte comercial de LXware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado 1Panel en la práctica. Esta reseña se basa en el sitio, la documentación y el repositorio de GitHub del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar 1Panel",
        content: [
          "**Comprueba en qué edición está la función de IA que buscas antes de preparar un servidor para ella.**"
        ],
        items: [
          "Ediciones: [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) y las pruebas de rendimiento exigen licencia Enterprise; la [gestión de vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), Pro o Enterprise.",
          "Límite: la tabla de ediciones del [README](https://github.com/1Panel-dev/1Panel) da a la edición gratuita 5 agentes de IA (OpenClaw); Pro no tiene límite.",
          "Cuidado: el panel controla archivos, contenedores y terminales, así que su acceso equivale a acceder al servidor. GitHub recoge [avisos de seguridad](https://github.com/1Panel-dev/1Panel/security/advisories) de versiones anteriores con sus versiones corregidas; mantenlo actualizado y no dejes el puerto abierto a todo internet.",
          "Alternativas: [Olares](/es/power-local-llm/olares-review), [Pinokio](/es/power-local-llm/pinokio-review) u [Ollama](/es/power-local-llm/ollama-review) a secas, comparados abajo."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-1panel",
        title: "¿Qué es 1Panel?",
        content: [
          "**1Panel es una interfaz web para administrar un servidor Linux y sus autores lo describen además como una plataforma ligera de gestión de IA.** Fuera de la IA, el proyecto cita monitorización del equipo, gestión de archivos y bases de datos, contenedores, despliegue de sitios con certificados SSL, copias de seguridad y una tienda de aplicaciones.",
          "La IA local está en el menú de IA. Según la documentación, gestiona [modelos de Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), crea [agentes](https://1panel.pro/docs/v2/user_manual/ai/agent/), publica [servidores MCP](https://1panel.pro/docs/v2/user_manual/ai/mcp/) desde contenedores y muestra el [uso de la GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/). Los modelos se ejecutan en Ollama o vLLM, no dentro de 1Panel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**1Panel se instala en el servidor con un script, explicado en la [guía de instalación en línea](https://1panel.pro/docs/v2/installation/online_installation/).** Ejecuta `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` y abre la dirección que muestra el script."
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Servidor Linux",
            "Cómo obtenerlo": "[Guía de instalación](https://1panel.pro/docs/v2/installation/online_installation/), un script"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[1panel.pro](https://1panel.pro/es)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel), GPL-3.0"
          },
          {
            "Opción": "Edición abierta",
            "Cómo obtenerlo": "Gratis"
          },
          {
            "Opción": "Edición Pro",
            "Cómo obtenerlo": "Licencia de pago, desde $80 al año según la documentación"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Política de LXware](https://www.lxware.hk/policies/privacy-policy), para su web y tienda"
          }
        ],
        note: "Los precios en tu país pueden variar según impuestos locales. La política de privacidad se refiere a la web y la tienda de LXware; PromptQuorum no encontró una declaración aparte sobre lo que envía el panel instalado."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**El panel es ligero; la memoria y la tarjeta gráfica las exigen los modelos que añadas.**"
        ],
        columns: [
          "Elemento",
          "Según la documentación"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Según la documentación": "Distribuciones Linux habituales (base Debian o Red Hat)"
          },
          {
            Elemento: "Procesador",
            "Según la documentación": "x86_64, aarch64, armv7l, ppc64le, s390x, riscv64"
          },
          {
            Elemento: "Memoria",
            "Según la documentación": "1 GB o más disponible, recomendado para el panel"
          },
          {
            Elemento: "Internet",
            "Según la documentación": "Necesario para instalar"
          },
          {
            Elemento: "Monitor de GPU",
            "Según la documentación": "Lee tarjetas NVIDIA con nvidia-smi; las versiones citan otros aceleradores"
          }
        ],
        note: "Windows y macOS no figuran como sistemas de servidor; puedes entrar al panel desde sus navegadores."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar 1Panel con Ollama",
        content: [
          "**Ejecuta el script de instalación en un servidor Linux, entra desde el navegador y añade Ollama desde la App Store.** El orden sigue la [guía de instalación](https://1panel.pro/docs/v2/installation/online_installation/) y la [página de modelos](https://1panel.pro/docs/v2/user_manual/ai/model/)."
        ],
        numberedItems: [
          "En el servidor, ejecuta `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` y sigue las indicaciones. Lee un script de Internet antes de ejecutarlo.",
          "Anota la dirección que muestra: IP del servidor, puerto y entrada de seguridad.",
          "En un servidor en la nube, abre ese puerto en el grupo de seguridad, a ser posible solo para tu IP.",
          "Entra desde el navegador e instala Ollama desde la App Store.",
          "En la página de modelos, pulsa añadir modelo e introduce su nombre; 1Panel lo descarga de la biblioteca de Ollama.",
          "Pulsa «Run» para chatear con el modelo en el terminal en línea."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones de IA por edición",
        content: [
          "**Lo que obtienes depende de la edición, y la documentación lo indica página por página.**"
        ],
        items: [
          "**Gratis:** instalar Ollama desde la App Store, añadir modelos, ejecutarlos en un terminal web y ver los datos de conexión; la página de modelos no exige licencia.",
          "**Gratis con límite:** agentes OpenClaw con cuentas de modelos en la nube o con un [modelo local de Ollama](https://1panel.pro/docs/v2/faq/openclaw/).",
          "**Pro o Enterprise:** crear y mantener servicios vLLM desde la página de modelos.",
          "**Solo Enterprise:** AI Gateway (cuentas, claves API, cuotas, enrutado), Skills Hub y pruebas de rendimiento."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Las tareas habituales son gestionar modelos y agentes y conectar otras apps.**"
        ],
        items: [
          "Chatear con un modelo en el terminal en línea o copiar sus datos de conexión a otra app.",
          "Poner Ollama detrás de un proxy inverso con dominio, HTTPS y lista de IP permitidas, descrito en la [página de modelos](https://1panel.pro/docs/v2/user_manual/ai/model/).",
          "Desplegar un agente OpenClaw desde la App Store y apuntarlo a tu modelo local de Ollama, como explica la [FAQ de OpenClaw](https://1panel.pro/docs/v2/faq/openclaw/).",
          "Publicar servidores MCP desde contenedores y vigilar el uso de la GPU en el menú de IA."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**La mayoría tienen que ver con el acceso al panel y el destino de los prompts.**"
        ],
        items: [
          "Perder la entrada de seguridad: `1pctl user-info` en el servidor la muestra.",
          "Olvidar el grupo de seguridad de un servidor en la nube, y el panel queda inaccesible.",
          "Dejar el puerto del panel abierto a todo Internet; el acceso da control de archivos, contenedores y terminales.",
          "No actualizar: GitHub lista [avisos de seguridad](https://github.com/1Panel-dev/1Panel/security/advisories) de versiones anteriores con sus correcciones.",
          "Seguir el ejemplo de DeepSeek de la guía de agentes creyendo que los prompts son locales: esa cuenta es una API alojada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Que tus prompts se queden en el servidor depende de la cuenta de modelo que elijas.** Con un modelo de Ollama en el mismo equipo, la inferencia ocurre allí. La [guía de agentes](https://1panel.pro/docs/v2/user_manual/ai/agent/) usa como ejemplo DeepSeek, una API alojada, y un agente configurado así envía peticiones a ese proveedor.",
          "Los agentes también pueden conectarse a servicios de chat como Discord, por donde pasa entonces la conversación. Revisa cada cuenta y canal antes de dar a un agente acceso a archivos privados."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto describe la configuración documentada."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Dueños de home labs y servidores pequeños** que ya usan Linux y quieren modelos, webs y contenedores en un solo panel.",
          "**Equipos** dispuestos a pagar la edición Enterprise si necesitan una pasarela común con claves y cuotas.",
          "**No para usuarios de escritorio:** quien solo quiera chatear en un portátil estará mejor con una app de escritorio."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Qué es",
          "Elígela cuando"
        ],
        rows: [
          {
            Herramienta: "[Olares](/es/power-local-llm/olares-review)",
            "Qué es": "Sistema de nube personal con IA local",
            "Elígela cuando": "puedas dedicarle un equipo entero"
          },
          {
            Herramienta: "[Pinokio](/es/power-local-llm/pinokio-review)",
            "Qué es": "Lanzador de escritorio que instala apps de IA",
            "Elígela cuando": "trabajes en tu ordenador, no en un servidor"
          },
          {
            Herramienta: "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Qué es": "Plataforma para apps y flujos de IA",
            "Elígela cuando": "quieras crear apps, no administrar un servidor"
          }
        ],
        note: "Solo se solapan en parte con 1Panel. Consulta licencia y precio en las páginas de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿1Panel es gratis?",
            a: "La edición de código abierto es gratuita bajo GPL-3.0. Algunas funciones, entre ellas varias de IA, requieren licencia de pago Pro o Enterprise."
          },
          {
            q: "¿Necesito GPU para 1Panel?",
            a: "Para el panel no. Que un modelo local funcione bien sin ella depende del modelo y de Ollama o vLLM."
          },
          {
            q: "¿Puede 1Panel gestionar llama.cpp?",
            a: "La documentación de IA cubre Ollama y vLLM. En [GitHub](https://github.com/1Panel-dev/1Panel/issues/12517) había abierta una petición para añadir llama.cpp al menú de IA."
          },
          {
            q: "¿Hay un sitio en chino?",
            a: "Sí, el repositorio enlaza 1panel.cn como página principal; la documentación en inglés está en 1panel.pro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "1Panel tiene sentido si quieres un panel en el navegador para un servidor Linux y la IA local es una tarea entre varias. Para Ollama y unos pocos agentes basta la edición gratuita. Prevé una licencia si lo eliges por la pasarela, la biblioteca de skills o la gestión de vLLM, y protege el acceso al panel como protegerías el de root."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de 1Panel](https://1panel.pro/es), descripción del producto.",
          "[Repositorio de 1Panel](https://github.com/1Panel-dev/1Panel), README, tabla de ediciones y licencia.",
          "[Documentación: modelos](https://1panel.pro/docs/v2/user_manual/ai/model/), [vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[Versión v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), 25 de diciembre de 2026.",
          "[Avisos de seguridad](https://github.com/1Panel-dev/1Panel/security/advisories) en GitHub.",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Ollama](/es/power-local-llm/ollama-review), el ejecutor de modelos que instala 1Panel.",
          "[Análisis de OpenClaw](/es/power-local-llm/openclaw-review), el agente que puede desplegar.",
          "[Análisis de Olares](/es/power-local-llm/olares-review), una plataforma autoalojada más amplia.",
          "[Directorio de software de IA local](/es/directory), más herramientas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-fr.webp",
    title: "Avis 1Panel : Ollama et agents IA sur votre serveur Linux",
    seoTitle: "Avis 1Panel : Ollama et agents sur serveur",
    intro: "1Panel est un panneau web open source pour serveurs Linux qui gère aussi l’IA locale : il peut installer [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), télécharger des modèles et déployer des agents comme OpenClaw. Cet avis couvre l’installation, les éditions, les flux de données et les alternatives.",
    metaDescription: "1Panel est un panneau serveur Linux gratuit (GPL-3.0) : installez Ollama, ajoutez des modèles et lancez des agents IA depuis le navigateur.",
    twitterDescription: "Avis 1Panel : panneau serveur Linux gratuit et open source qui installe Ollama et des agents IA depuis le navigateur.",
    audience: "Auto-hébergeurs sous Linux qui veulent piloter des modèles et des agents locaux depuis un navigateur et savoir ce que contient l'édition gratuite.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis 1Panel",
    targetKeywords: [
      "1panel",
      "1panel avis",
      "1panel ollama",
      "1panel ia",
      "1panel pro ou gratuit",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**1Panel permet d’installer Ollama, de télécharger des modèles et de lancer des agents IA depuis un navigateur sur votre propre serveur Linux, à côté de sites, bases de données et conteneurs, dans une édition gratuite sous GPL-3.0.** AI Gateway et Skills Hub relèvent de l’édition Enterprise, la gestion de vLLM de Pro ou Enterprise.",
    quickAnswerTop: {
      fr: {
        question: "1Panel peut-il exécuter des modèles d'IA en local ?",
        answer: "Oui, via des logiciels qu'il installe. La documentation montre l'installation d'Ollama depuis l'App Store intégré, puis l'ajout et le lancement de modèles depuis le panneau. Son atout : le même panneau gère aussi vos sites, bases de données et conteneurs.",
        bullets: [
          "Serveur Linux uniquement, piloté depuis un navigateur.",
          "L'édition open source est gratuite.",
          "Les agents peuvent aussi utiliser des fournisseurs cloud : les prompts quittent alors votre serveur."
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
        label: "Avant d'installer 1Panel",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que 1Panel ?",
        anchor: "what-is-1panel"
      },
      {
        label: "L'obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer 1Panel avec Ollama",
        anchor: "setup"
      },
      {
        label: "Fonctions d'IA selon l'édition",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s'adresse",
        anchor: "who-should-use"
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
            text: "1Panel est un panneau de serveur Linux open source qui installe et gère des services d'IA locale à côté des sites, bases de données et conteneurs."
          },
          {
            type: "plain-terms",
            text: "Vous l'installez sur un serveur, l'ouvrez dans un navigateur et ajoutez Ollama, des modèles ou un agent IA en quelques clics, sans commandes Docker."
          }
        ],
        items: [
          "Un seul panneau : Ollama, agents IA, sites, bases de données et conteneurs, selon les pages du projet.",
          "Dernière version : [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), publiée le 25 décembre 2026.",
          "Licence : GPL-3.0, avec des éditions payantes Pro et Enterprise en plus.",
          "Éditions : Ollama et agents dans l’édition gratuite ; gestion de vLLM en Pro ou Enterprise ; AI Gateway et Skills Hub en Enterprise.",
          "Éditeur : un projet open source de FIT2CLOUD, soutenu commercialement par LXware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé 1Panel en conditions réelles. Cet avis s’appuie sur le site, la documentation et le dépôt GitHub du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer 1Panel",
        content: [
          "**Vérifiez dans quelle édition se trouve la fonction d'IA voulue avant de préparer un serveur pour elle.**"
        ],
        items: [
          "Éditions : [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) et les tests de performance exigent une licence Enterprise ; la [gestion de vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/) exige Pro ou Enterprise.",
          "Limite : le tableau des éditions du [README](https://github.com/1Panel-dev/1Panel) accorde 5 agents IA (OpenClaw) à l'édition gratuite ; Pro est illimitée.",
          "Prudence : le panneau contrôle fichiers, conteneurs et terminaux, sa connexion vaut donc un accès au serveur. GitHub publie des [avis de sécurité](https://github.com/1Panel-dev/1Panel/security/advisories) sur d'anciennes versions, avec les versions corrigées ; mettez-le à jour et n'ouvrez pas le port à tout Internet.",
          "Alternatives : [Olares](/fr/power-local-llm/olares-review), [Pinokio](/fr/power-local-llm/pinokio-review) ou [Ollama](/fr/power-local-llm/ollama-review) seul, comparés plus bas."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is-1panel",
        title: "Qu'est-ce que 1Panel ?",
        content: [
          "**1Panel est une interface web pour administrer un serveur Linux ; ses auteurs le décrivent aussi comme une plateforme légère de gestion de l'IA.** Hors IA, le projet cite la supervision, la gestion des fichiers et bases de données, les conteneurs, le déploiement de sites avec certificats SSL, les sauvegardes et une boutique d'applications.",
          "L'IA locale se trouve dans le menu IA. Selon la documentation, il gère les [modèles Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), crée des [agents](https://1panel.pro/docs/v2/user_manual/ai/agent/), publie des [serveurs MCP](https://1panel.pro/docs/v2/user_manual/ai/mcp/) depuis des conteneurs et affiche l'[usage du GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/). Les modèles s'exécutent dans Ollama ou vLLM, pas dans 1Panel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "L'obtenir",
        content: [
          "**1Panel s'installe sur le serveur avec un script, décrit dans le [guide d'installation en ligne](https://1panel.pro/docs/v2/installation/online_installation/).** Lancez `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"`, puis ouvrez l'adresse affichée."
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Serveur Linux",
            "Comment l'obtenir": "[Guide d'installation](https://1panel.pro/docs/v2/installation/online_installation/), un script"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[1panel.pro](https://1panel.pro)"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel), GPL-3.0"
          },
          {
            Option: "Édition open source",
            "Comment l'obtenir": "Gratuite"
          },
          {
            Option: "Édition Pro",
            "Comment l'obtenir": "Licence payante, dès $80 par an selon la doc"
          },
          {
            Option: "Confidentialité",
            "Comment l'obtenir": "[Politique de LXware](https://www.lxware.hk/policies/privacy-policy), pour son site et sa boutique"
          }
        ],
        note: "Prix en dollars US ; les prix en France peuvent varier. La politique de confidentialité porte sur le site et la boutique de LXware ; PromptQuorum n'a pas trouvé de déclaration distincte sur ce qu'envoie le panneau installé."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Le panneau est léger ; ce sont les modèles ajoutés qui demandent mémoire et carte graphique.**"
        ],
        columns: [
          "Élément",
          "Selon la documentation"
        ],
        rows: [
          {
            "Élément": "Système",
            "Selon la documentation": "Distributions Linux courantes (base Debian ou Red Hat)"
          },
          {
            "Élément": "Processeur",
            "Selon la documentation": "x86_64, aarch64, armv7l, ppc64le, s390x, riscv64"
          },
          {
            "Élément": "Mémoire",
            "Selon la documentation": "1 Go ou plus disponible, conseillé pour le panneau"
          },
          {
            "Élément": "Internet",
            "Selon la documentation": "Nécessaire à l'installation"
          },
          {
            "Élément": "Suivi GPU",
            "Selon la documentation": "Lit les cartes NVIDIA via nvidia-smi ; d'autres accélérateurs figurent dans les versions"
          }
        ],
        note: "Windows et macOS ne sont pas cités comme systèmes serveur ; leurs navigateurs permettent d'accéder au panneau."
      },
      setup: {
        id: "setup",
        title: "Installer 1Panel avec Ollama",
        content: [
          "**Exécutez le script d’installation sur un serveur Linux, connectez-vous depuis un navigateur, puis ajoutez Ollama depuis l’App Store.** L’ordre suit le [guide d’installation](https://1panel.pro/docs/v2/installation/online_installation/) et la [page des modèles](https://1panel.pro/docs/v2/user_manual/ai/model/)."
        ],
        numberedItems: [
          "Sur le serveur, exécutez `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` et suivez les invites. Lisez un script venu d’Internet avant de l’exécuter.",
          "Notez l’adresse affichée : IP du serveur, port et entrée de sécurité.",
          "Sur un serveur cloud, ouvrez ce port dans le groupe de sécurité, idéalement pour votre seule adresse IP.",
          "Connectez-vous depuis un navigateur et installez Ollama depuis l’App Store.",
          "Sur la page des modèles, cliquez sur l’ajout de modèle et saisissez son nom ; 1Panel le télécharge depuis la bibliothèque Ollama.",
          "Cliquez sur « Run » pour discuter avec le modèle dans le terminal en ligne."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions d'IA selon l'édition",
        content: [
          "**Ce que vous obtenez dépend de l'édition, et la documentation le précise page par page.**"
        ],
        items: [
          "**Gratuit :** installer Ollama depuis l'App Store, ajouter des modèles, les lancer dans un terminal web et voir les informations de connexion ; la page des modèles ne mentionne aucune licence.",
          "**Gratuit avec limite :** agents OpenClaw avec des comptes de modèles cloud ou un [modèle Ollama local](https://1panel.pro/docs/v2/faq/openclaw/).",
          "**Pro ou Enterprise :** créer et maintenir des services vLLM depuis la page des modèles.",
          "**Enterprise uniquement :** AI Gateway (comptes, clés API, quotas, routage), Skills Hub et tests de performance."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Les usages courants : gérer des modèles, des agents et relier d’autres applis.**"
        ],
        items: [
          "Discuter avec un modèle dans le terminal en ligne, ou reprendre ses informations de connexion dans une autre appli.",
          "Placer Ollama derrière un reverse proxy avec domaine, HTTPS et liste d’IP autorisées, décrit sur la [page des modèles](https://1panel.pro/docs/v2/user_manual/ai/model/).",
          "Déployer un agent OpenClaw depuis l’App Store et le diriger vers votre modèle Ollama local, comme l’explique la [FAQ OpenClaw](https://1panel.pro/docs/v2/faq/openclaw/).",
          "Publier des serveurs MCP depuis des conteneurs et suivre l’usage du GPU dans le menu IA."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**La plupart concernent l’accès au panneau et le trajet des prompts.**"
        ],
        items: [
          "Perdre l’entrée de sécurité : `1pctl user-info` sur le serveur l’affiche.",
          "Oublier le groupe de sécurité d’un serveur cloud, ce qui rend le panneau injoignable.",
          "Laisser le port du panneau ouvert à tout Internet ; la connexion donne accès aux fichiers, conteneurs et terminaux.",
          "Négliger les mises à jour : GitHub liste des [avis de sécurité](https://github.com/1Panel-dev/1Panel/security/advisories) sur d’anciennes versions, avec les correctifs.",
          "Suivre l’exemple DeepSeek du guide des agents en croyant que les prompts restent locaux : ce compte est une API hébergée."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Que vos prompts restent sur le serveur dépend du compte de modèle choisi.** Avec un modèle Ollama sur la même machine, l'inférence s'y déroule. Le [guide des agents](https://1panel.pro/docs/v2/user_manual/ai/agent/) prend pour exemple DeepSeek, une API hébergée : un agent ainsi configuré envoie ses requêtes à ce fournisseur.",
          "Les agents peuvent aussi être reliés à des messageries comme Discord, qui transportent alors la conversation. Vérifiez chaque compte et canal avant d'ouvrir des fichiers privés à un agent."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s’agit de la configuration documentée."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s'adresse",
        items: [
          "**Propriétaires de home labs et de petits serveurs** déjà sous Linux, qui veulent modèles, sites et conteneurs dans un seul panneau.",
          "**Équipes** prêtes à payer l'édition Enterprise s'il leur faut une passerelle partagée avec clés et quotas.",
          "**Pas pour le poste de travail :** pour simplement discuter sur un portable, une application de bureau convient mieux."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Ce que c'est",
          "À choisir si"
        ],
        rows: [
          {
            Outil: "[Olares](/fr/power-local-llm/olares-review)",
            "Ce que c'est": "Système cloud personnel avec IA locale",
            "À choisir si": "vous pouvez lui consacrer une machine"
          },
          {
            Outil: "[Pinokio](/fr/power-local-llm/pinokio-review)",
            "Ce que c'est": "Lanceur de bureau qui installe des apps IA",
            "À choisir si": "vous travaillez sur votre ordinateur"
          },
          {
            Outil: "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "Ce que c'est": "Plateforme d'applications et de workflows IA",
            "À choisir si": "vous voulez créer des apps, pas gérer un serveur"
          }
        ],
        note: "Ces outils ne recoupent 1Panel qu'en partie. Vérifiez licence et prix sur les pages de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "1Panel est-il gratuit ?",
            a: "L'édition open source est gratuite sous GPL-3.0. Certaines fonctions, dont plusieurs liées à l'IA, demandent une licence Pro ou Enterprise payante."
          },
          {
            q: "Faut-il un GPU pour 1Panel ?",
            a: "Pas pour le panneau. Qu'un modèle local tourne correctement sans GPU dépend du modèle et d'Ollama ou vLLM."
          },
          {
            q: "1Panel gère-t-il llama.cpp ?",
            a: "La documentation IA couvre Ollama et vLLM. Une demande d'ajout de llama.cpp au menu IA était ouverte sur [GitHub](https://github.com/1Panel-dev/1Panel/issues/12517)."
          },
          {
            q: "Existe-t-il un site chinois ?",
            a: "Oui, le dépôt indique 1panel.cn comme page d'accueil ; la documentation anglaise est sur 1panel.pro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "1Panel a du sens si vous voulez un panneau web pour un serveur Linux et que l'IA locale n'est qu'une tâche parmi d'autres. L'édition gratuite suffit pour Ollama et quelques agents. Prévoyez une licence si vous le choisissez pour la passerelle, la bibliothèque de skills ou la gestion de vLLM, et protégez sa connexion comme un accès root."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de 1Panel](https://1panel.pro), description du produit.",
          "[Dépôt 1Panel](https://github.com/1Panel-dev/1Panel), README, tableau des éditions et licence.",
          "[Documentation : modèles](https://1panel.pro/docs/v2/user_manual/ai/model/), [vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[Version v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), 25 décembre 2026.",
          "[Avis de sécurité](https://github.com/1Panel-dev/1Panel/security/advisories) sur GitHub.",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review), le moteur de modèles qu'installe 1Panel.",
          "[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review), l'agent qu'il peut déployer.",
          "[Avis sur Olares](/fr/power-local-llm/olares-review), une plateforme auto-hébergée plus complète.",
          "[Annuaire des logiciels d'IA locale](/fr/directory), d'autres outils d'IA locale."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-ja.webp",
    title: "1Panelレビュー：自分のLinuxサーバーでOllamaとAIエージェント",
    seoTitle: "1Panelレビュー：サーバーでOllama管理",
    intro: "1PanelはLinuxサーバー向けのオープンソースWebパネルで、ローカルAIの管理にも対応します。[Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/)の導入、モデルの取得、OpenClawなどのエージェント配備ができます。このレビューでは導入、エディション、データの流れ、代替候補を扱います。",
    metaDescription: "1Panelは無料でGPL-3.0のLinuxサーバーパネル。ブラウザからOllamaを導入し、モデルの追加やAIエージェントの運用ができます。導入手順と注意点。",
    twitterDescription: "1Panelレビュー：ブラウザからOllamaやAIエージェントを導入できる、無料でオープンソースのLinuxサーバーパネル。",
    audience: "Linuxサーバーを持ち、ローカルのモデルやエージェントをブラウザから管理したい人で、無料版の範囲を知りたい人。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "1Panel レビュー",
    targetKeywords: [
      "1panel",
      "1panel レビュー",
      "1panel ollama",
      "1panel ai",
      "1panel pro 無料版 違い",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**1Panelを使うと、自分のLinuxサーバーでブラウザからOllamaを導入し、モデルを取得してAIエージェントを動かせます。Webサイト、データベース、コンテナと同じ画面で扱え、GPL-3.0の無料版があります。** AI GatewayとSkills HubはEnterprise版、vLLM管理はProまたはEnterprise版の機能です。",
    quickAnswerTop: {
      ja: {
        question: "1PanelでAIモデルをローカル実行できますか？",
        answer: "はい、1Panelが導入するソフトウェアを通じて実行できます。ドキュメントでは内蔵App StoreからOllamaを入れ、パネル上でモデルを追加・実行する手順が示されています。魅力は、同じパネルでWebサイト、データベース、コンテナも管理できる点です。",
        bullets: [
          "対象はLinuxサーバーで、ブラウザから操作します。",
          "オープンソース版は無料です。",
          "エージェントはクラウドのモデルも使えます。その場合、プロンプトはサーバーの外に送られます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "1Panelを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "1Panelとは",
        anchor: "what-is-1panel"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "1PanelとOllamaの導入手順",
        anchor: "setup"
      },
      {
        label: "版ごとのAI機能",
        anchor: "key-features"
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
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替候補",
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
            text: "1Panelは、Webサイトやデータベース、コンテナと並べてローカルAIサービスを導入・管理できるオープンソースのLinuxサーバーパネルです。"
          },
          {
            type: "plain-terms",
            text: "サーバーに入れてブラウザで開けば、Dockerコマンドを打たずにOllamaやモデル、AIエージェントをクリックで追加できます。"
          }
        ],
        items: [
          "1つのパネル：公式ページによると、Ollama、AIエージェント、Webサイト、データベース、コンテナを扱えます。",
          "最新リリース：[v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2)（2026年12月25日公開）。",
          "ライセンス：GPL-3.0。有料のPro版とEnterprise版があります。",
          "エディション：Ollamaとエージェントは無料版、vLLM管理はProかEnterprise、AI GatewayとSkills HubはEnterpriseです。",
          "開発元：FIT2CLOUDのオープンソースプロジェクトで、LXwareが商用サポートします。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumは1Panelを実機で試していません。本レビューは公式サイト、ドキュメント、GitHubリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "1Panelを入れる前に",
        content: [
          "**目的のAI機能がどの版にあるかを、サーバーを用意する前に確認してください。**"
        ],
        items: [
          "エディション：[AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/)、[Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/)、ベンチマーク機能はEnterpriseライセンス、[vLLM管理](https://1panel.pro/docs/v2/user_manual/ai/vllm/)はProまたはEnterpriseが必要です。",
          "制限：[README](https://github.com/1Panel-dev/1Panel)の版比較表では、無料版のAIエージェント（OpenClaw）は5件まで、Proは無制限です。",
          "注意：パネルはファイル、コンテナ、端末を操作できるため、ログインはサーバーへのアクセスそのものです。GitHubには過去の版の[セキュリティ勧告](https://github.com/1Panel-dev/1Panel/security/advisories)と修正版が掲載されています。更新を続け、ポートをインターネット全体に公開しないでください。",
          "代替候補：[Olares](/ja/power-local-llm/olares-review)、[Pinokio](/ja/power-local-llm/pinokio-review)、[Ollama](/ja/power-local-llm/ollama-review)単体。下で比較します。"
        ],
        note: "2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-1panel",
        title: "1Panelとは",
        content: [
          "**1PanelはLinuxサーバーを運用するためのWeb画面で、開発元は軽量なAI管理基盤とも説明しています。** AI以外では、ホスト監視、ファイル・データベース管理、コンテナ管理、SSL証明書付きのサイト公開、バックアップ、アプリストアが挙げられています。",
          "ローカルAIはAIメニューにあります。ドキュメントによると、[Ollamaのモデル](https://1panel.pro/docs/v2/user_manual/ai/model/)管理、[エージェント](https://1panel.pro/docs/v2/user_manual/ai/agent/)作成、コンテナでの[MCPサーバー](https://1panel.pro/docs/v2/user_manual/ai/mcp/)公開、[GPU使用状況](https://1panel.pro/docs/v2/user_manual/ai/gpu/)の表示ができます。モデルが動くのはOllamaやvLLMで、1Panelの内部ではありません。日本の利用者向けには[日本語版の公式トップ](https://1panel.pro/ja)がありますが、リンク先の詳細ドキュメントは英語です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**1Panelはスクリプト1本でサーバーに導入します。手順は[オンラインインストールガイド](https://1panel.pro/docs/v2/installation/online_installation/)にあります。** `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` を実行し、表示されたアドレスを開きます。"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "Linuxサーバー",
            "入手先": "[インストールガイド](https://1panel.pro/docs/v2/installation/online_installation/)、スクリプト1本"
          },
          {
            "項目": "公式サイト",
            "入手先": "[1panel.pro](https://1panel.pro/ja)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel)、GPL-3.0"
          },
          {
            "項目": "オープンソース版",
            "入手先": "無料"
          },
          {
            "項目": "Pro版",
            "入手先": "有料ライセンス。ドキュメントでは年$80から"
          },
          {
            "項目": "プライバシー",
            "入手先": "[LXwareの方針](https://www.lxware.hk/policies/privacy-policy)、サイトと販売ページ向け"
          }
        ],
        note: "価格は米ドル表記です。日本での価格は地域や販売店によって異なります。プライバシーポリシーはLXwareのサイトと販売ページを対象としており、導入後のパネルが何を送信するかの独立した説明は見つかりませんでした。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**パネル自体は軽量です。メモリやGPUを必要とするのは追加するモデルです。**"
        ],
        columns: [
          "項目",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "項目": "OS",
            "ドキュメントの記載": "主要なLinuxディストリビューション（Debian系・Red Hat系）"
          },
          {
            "項目": "CPU",
            "ドキュメントの記載": "x86_64、aarch64、armv7l、ppc64le、s390x、riscv64"
          },
          {
            "項目": "メモリ",
            "ドキュメントの記載": "パネル用に空き1 GB以上を推奨"
          },
          {
            "項目": "インターネット",
            "ドキュメントの記載": "インストールに必要"
          },
          {
            "項目": "GPU監視",
            "ドキュメントの記載": "NVIDIAはnvidia-smiで取得。他のアクセラレータはリリース情報に記載"
          }
        ],
        note: "WindowsとmacOSはサーバーOSとして挙げられていません。ブラウザからの操作は可能です。"
      },
      setup: {
        id: "setup",
        title: "1PanelとOllamaの導入手順",
        content: [
          "**Linuxサーバーで導入スクリプトを実行し、ブラウザからログインして、App StoreでOllamaを追加します。** 順序は[インストールガイド](https://1panel.pro/docs/v2/installation/online_installation/)と[モデルのページ](https://1panel.pro/docs/v2/user_manual/ai/model/)に沿っています。"
        ],
        numberedItems: [
          "サーバーで `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` を実行し、案内に従います。インターネット上のスクリプトは実行前に内容を読んでください。",
          "表示されるアドレス（サーバーIP、ポート、セキュリティ入口）を控えます。",
          "クラウドサーバーではセキュリティグループでそのポートを開けます。できれば自分のIPだけに限定します。",
          "ブラウザでログインし、App StoreからOllamaを導入します。",
          "モデルのページで「モデルを追加」を押して名前を入力すると、1PanelがOllamaのライブラリから取得します。",
          "モデルの「Run」を押すと、オンラインターミナルで会話できます。"
        ]
      },
      features: {
        id: "key-features",
        title: "版ごとのAI機能",
        content: [
          "**使える機能は版で決まり、ドキュメントの各ページに明記されています。**"
        ],
        items: [
          "**無料：** App StoreからOllamaを導入し、モデルを追加してWeb端末で実行、接続情報を確認。モデルのページにライセンス要件の記載はありません。",
          "**無料（制限あり）：** OpenClawエージェント。クラウドのモデルアカウントか[ローカルのOllamaモデル](https://1panel.pro/docs/v2/faq/openclaw/)を利用。",
          "**ProまたはEnterprise：** モデル画面でvLLMサービスを作成・管理。",
          "**Enterpriseのみ：** AI Gateway（アカウント、APIキー、割り当て、ルーティング）、Skills Hub、ベンチマーク。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: [
          "**主な用途はモデル管理、エージェント、ほかのアプリとの接続です。**"
        ],
        items: [
          "オンラインターミナルでモデルと会話するか、接続情報をほかのアプリに設定します。",
          "ドメイン、HTTPS、IP許可リストを備えたリバースプロキシの後ろにOllamaを置きます（[モデルのページ](https://1panel.pro/docs/v2/user_manual/ai/model/)に記載）。",
          "App StoreからOpenClawエージェントを配備し、[OpenClawのFAQ](https://1panel.pro/docs/v2/faq/openclaw/)の説明どおりローカルのOllamaモデルにつなぎます。",
          "コンテナからMCPサーバーを公開し、AIメニューでGPUの使用状況を確認します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**多くはパネルへのアクセスと、プロンプトの送り先に関するものです。**"
        ],
        items: [
          "セキュリティ入口を忘れる：サーバーで `1pctl user-info` を実行すると確認できます。",
          "クラウドサーバーのセキュリティグループを忘れ、パネルに接続できない。",
          "パネルのポートをインターネット全体に開けたままにする。ログインするとファイル、コンテナ、ターミナルを操作できます。",
          "更新しない：GitHubには過去の版の[セキュリティアドバイザリ](https://github.com/1Panel-dev/1Panel/security/advisories)と修正版が掲載されています。",
          "エージェントガイドのDeepSeekの例に従いながら、プロンプトがローカルに残ると思い込む。そのアカウントはホスト型APIです。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プロンプトがサーバー内にとどまるかは、選ぶモデルアカウント次第です。** 同じマシンのOllamaモデルを使えば推論はそこで行われます。[エージェントのガイド](https://1panel.pro/docs/v2/user_manual/ai/agent/)は例としてホスト型APIのDeepSeekを使っており、この設定ではリクエストがその事業者に送られます。",
          "エージェントはDiscordなどのチャットサービスにも接続でき、その場合は会話がそのサービスを経由します。非公開ファイルへのアクセスを与える前に、アカウントと接続先を確認してください。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはドキュメントに記載された構成の説明です。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自宅ラボや小規模サーバーの運用者。** Linuxを使っていて、モデル、サイト、コンテナを一つの画面で扱いたい人。",
          "**チーム。** キーと割り当て付きの共有ゲートウェイが必要で、Enterprise版の費用を払える場合。",
          "**デスクトップ利用には不向き。** ノートPCでチャットしたいだけなら、デスクトップアプリが適しています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "ツール",
          "概要",
          "選ぶ場面"
        ],
        rows: [
          {
            "ツール": "[Olares](/ja/power-local-llm/olares-review)",
            "概要": "ローカルAI付きの個人向けクラウドOS",
            "選ぶ場面": "マシン1台を専用にできる"
          },
          {
            "ツール": "[Pinokio](/ja/power-local-llm/pinokio-review)",
            "概要": "AIアプリを導入するデスクトップランチャー",
            "選ぶ場面": "サーバーでなく手元のPCで使う"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "概要": "AIアプリとワークフローの基盤",
            "選ぶ場面": "サーバー管理よりアプリ開発が目的"
          }
        ],
        note: "いずれも1Panelと重なるのは一部です。ライセンスと価格は各公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "1Panelは無料ですか？",
            a: "オープンソース版はGPL-3.0で無料です。AI関連を含む一部の機能には有料のProまたはEnterpriseライセンスが必要です。"
          },
          {
            q: "1PanelにGPUは必要ですか？",
            a: "パネルには不要です。GPUなしでローカルモデルが実用的に動くかは、モデルとOllamaやvLLMによります。"
          },
          {
            q: "llama.cppは管理できますか？",
            a: "AIのドキュメントが扱うのはOllamaとvLLMです。AIメニューへのllama.cpp追加を求める[GitHubの要望](https://github.com/1Panel-dev/1Panel/issues/12517)は未解決でした。"
          },
          {
            q: "中国語版のサイトはありますか？",
            a: "あります。リポジトリは1panel.cnをホームページとしています。英語ドキュメントは1panel.proにあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Linuxサーバー全体をブラウザで管理し、ローカルAIはその仕事の一つという場合に1Panelは適しています。Ollamaと少数のエージェントなら無料版で足ります。ゲートウェイ、スキル管理、vLLM管理が目的ならライセンス費用を見込み、パネルのログインはroot権限と同じ慎重さで守ってください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[1Panel公式サイト](https://1panel.pro/ja)：製品説明。",
          "[1Panelリポジトリ](https://github.com/1Panel-dev/1Panel)：README、版比較表、ライセンス。",
          "[ドキュメント：モデル](https://1panel.pro/docs/v2/user_manual/ai/model/)、[vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/)、[AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/)、[Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/)。",
          "[リリースv2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2)：2026年12月25日。",
          "GitHubの[セキュリティ勧告](https://github.com/1Panel-dev/1Panel/security/advisories)。",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review)：1Panelが導入するモデル実行ソフト。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)：配備できるエージェント。",
          "[Olaresレビュー](/ja/power-local-llm/olares-review)：より広範なセルフホスト基盤。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：その他のローカルAIツール。"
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-pt.webp",
    title: "Análise do 1Panel: Ollama e agentes de IA no seu servidor Linux",
    seoTitle: "1Panel, análise: Ollama e agentes no seu servidor",
    intro: "O 1Panel é um painel web de código aberto para servidores Linux que também gerencia IA local: ele instala o [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), baixa modelos e implanta agentes como o OpenClaw. Esta análise cobre instalação, edições, fluxo de dados e alternativas.",
    metaDescription: "O 1Panel é um painel gratuito para servidores Linux (GPL-3.0): instale o Ollama, adicione modelos e rode agentes de IA pelo navegador.",
    twitterDescription: "Análise do 1Panel: painel de servidor Linux gratuito e de código aberto que instala Ollama e agentes de IA pelo navegador.",
    audience: "Quem hospeda serviços em Linux, quer gerenciar modelos e agentes locais pelo navegador e precisa saber o que a edição gratuita inclui.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do 1Panel",
    targetKeywords: [
      "1panel",
      "1panel vale a pena",
      "1panel ollama",
      "1panel ia",
      "1panel pro ou grátis",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**Com o 1Panel você instala o Ollama, baixa modelos e roda agentes de IA pelo navegador no seu próprio servidor Linux, ao lado de sites, bancos de dados e contêineres, em uma edição gratuita GPL-3.0.** AI Gateway e Skills Hub pertencem à edição Enterprise, e o gerenciamento de vLLM à Pro ou Enterprise.",
    quickAnswerTop: {
      pt: {
        question: "O 1Panel roda modelos de IA localmente?",
        answer: "Sim, por meio de programas que ele instala. A documentação mostra a instalação do Ollama pela App Store interna e, depois, a adição e execução de modelos pelo painel. O atrativo: o mesmo painel cuida também dos seus sites, bancos de dados e contêineres.",
        bullets: [
          "Somente servidores Linux, operado pelo navegador.",
          "A edição de código aberto é gratuita.",
          "Os agentes também podem usar provedores na nuvem, e aí os prompts saem do seu servidor."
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
        label: "Antes de instalar o 1Panel",
        anchor: "before-you-install"
      },
      {
        label: "O que é o 1Panel?",
        anchor: "what-is-1panel"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o 1Panel com Ollama",
        anchor: "setup"
      },
      {
        label: "Recursos de IA por edição",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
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
            text: "O 1Panel é um painel de servidor Linux de código aberto que instala e gerencia serviços de IA local ao lado de sites, bancos de dados e contêineres."
          },
          {
            type: "plain-terms",
            text: "Você instala em um servidor, abre no navegador e adiciona Ollama, modelos ou um agente de IA com cliques, sem digitar comandos do Docker."
          }
        ],
        items: [
          "Um só painel: Ollama, agentes de IA, sites, bancos de dados e contêineres, segundo as páginas do projeto.",
          "Versão mais recente: [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), publicada em 25 de dezembro de 2026.",
          "Licença: GPL-3.0, com edições pagas Pro e Enterprise.",
          "Edições: Ollama e agentes na edição gratuita; gerenciamento de vLLM na Pro ou Enterprise; AI Gateway e Skills Hub na Enterprise.",
          "Autor: projeto de código aberto da FIT2CLOUD, com suporte comercial da LXware."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o 1Panel na prática. Esta análise se baseia no site, na documentação e no repositório do GitHub do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o 1Panel",
        content: [
          "**Veja em qual edição está o recurso de IA desejado antes de preparar um servidor para ele.**"
        ],
        items: [
          "Edições: [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) e os testes de desempenho exigem licença Enterprise; o [gerenciamento de vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), Pro ou Enterprise.",
          "Limite: a tabela de edições do [README](https://github.com/1Panel-dev/1Panel) dá à edição gratuita 5 agentes de IA (OpenClaw); a Pro é ilimitada.",
          "Cuidado: o painel controla arquivos, contêineres e terminais, então o login equivale a acesso ao servidor. O GitHub lista [alertas de segurança](https://github.com/1Panel-dev/1Panel/security/advisories) de versões anteriores com as versões corrigidas; mantenha-o atualizado e não deixe a porta aberta para toda a internet.",
          "Alternativas: [Olares](/pt/power-local-llm/olares-review), [Pinokio](/pt/power-local-llm/pinokio-review) ou só o [Ollama](/pt/power-local-llm/ollama-review), comparados abaixo."
        ],
        note: "Consultado em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-1panel",
        title: "O que é o 1Panel?",
        content: [
          "**O 1Panel é uma interface web para administrar um servidor Linux e seus criadores também o descrevem como uma plataforma leve de gestão de IA.** Fora da IA, o projeto cita monitoramento da máquina, gestão de arquivos e bancos de dados, contêineres, publicação de sites com certificados SSL, backups e uma loja de aplicativos.",
          "A IA local fica no menu de IA. Segundo a documentação, ele gerencia [modelos do Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/), cria [agentes](https://1panel.pro/docs/v2/user_manual/ai/agent/), publica [servidores MCP](https://1panel.pro/docs/v2/user_manual/ai/mcp/) a partir de contêineres e mostra o [uso da GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/). Os modelos rodam no Ollama ou no vLLM, não dentro do 1Panel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O 1Panel é instalado no servidor com um script, descrito no [guia de instalação online](https://1panel.pro/docs/v2/installation/online_installation/).** Execute `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` e abra o endereço que o script mostrar."
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Servidor Linux",
            "Como obter": "[Guia de instalação](https://1panel.pro/docs/v2/installation/online_installation/), um script"
          },
          {
            "Opção": "Site",
            "Como obter": "[1panel.pro](https://1panel.pro/pt)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel), GPL-3.0"
          },
          {
            "Opção": "Edição aberta",
            "Como obter": "Grátis"
          },
          {
            "Opção": "Edição Pro",
            "Como obter": "Licença paga, a partir de $80 por ano segundo a documentação"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política da LXware](https://www.lxware.hk/policies/privacy-policy), para o site e a loja"
          }
        ],
        note: "Os preços no Brasil podem variar bastante devido a impostos de importação. A política de privacidade trata do site e da loja da LXware; o PromptQuorum não encontrou declaração separada sobre o que o painel instalado envia."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O painel é leve; quem exige memória e placa de vídeo são os modelos adicionados.**"
        ],
        columns: [
          "Item",
          "Segundo a documentação"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "Segundo a documentação": "Distribuições Linux comuns (base Debian ou Red Hat)"
          },
          {
            Item: "Processador",
            "Segundo a documentação": "x86_64, aarch64, armv7l, ppc64le, s390x, riscv64"
          },
          {
            Item: "Memória",
            "Segundo a documentação": "1 GB ou mais disponível, recomendado para o painel"
          },
          {
            Item: "Internet",
            "Segundo a documentação": "Necessária na instalação"
          },
          {
            Item: "Monitor de GPU",
            "Segundo a documentação": "Lê placas NVIDIA via nvidia-smi; as versões citam outros aceleradores"
          }
        ],
        note: "Windows e macOS não aparecem como sistemas de servidor; pelo navegador deles dá para acessar o painel."
      },
      setup: {
        id: "setup",
        title: "Como instalar o 1Panel com Ollama",
        content: [
          "**Execute o script de instalação em um servidor Linux, entre pelo navegador e adicione o Ollama pela App Store.** A ordem segue o [guia de instalação](https://1panel.pro/docs/v2/installation/online_installation/) e a [página de modelos](https://1panel.pro/docs/v2/user_manual/ai/model/)."
        ],
        numberedItems: [
          "No servidor, execute `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` e siga as instruções. Leia um script da internet antes de executá-lo.",
          "Anote o endereço exibido: IP do servidor, porta e entrada de segurança.",
          "Em um servidor na nuvem, abra essa porta no grupo de segurança, de preferência só para o seu IP.",
          "Entre pelo navegador e instale o Ollama pela App Store.",
          "Na página de modelos, clique em adicionar modelo e informe o nome; o 1Panel o baixa da biblioteca do Ollama.",
          "Clique em “Run” para conversar com o modelo no terminal on-line."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos de IA por edição",
        content: [
          "**O que você recebe depende da edição, e a documentação informa isso página por página.**"
        ],
        items: [
          "**Grátis:** instalar o Ollama pela App Store, adicionar modelos, usá-los em um terminal web e ver os dados de conexão; a página de modelos não cita licença.",
          "**Grátis com limite:** agentes OpenClaw com contas de modelos na nuvem ou com um [modelo local do Ollama](https://1panel.pro/docs/v2/faq/openclaw/).",
          "**Pro ou Enterprise:** criar e manter serviços vLLM pela página de modelos.",
          "**Somente Enterprise:** AI Gateway (contas, chaves de API, cotas, roteamento), Skills Hub e testes de desempenho."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**As tarefas típicas são gerenciar modelos e agentes e conectar outros apps.**"
        ],
        items: [
          "Conversar com um modelo no terminal on-line ou copiar os dados de conexão para outro app.",
          "Colocar o Ollama atrás de um proxy reverso com domínio, HTTPS e lista de IPs permitidos, descrito na [página de modelos](https://1panel.pro/docs/v2/user_manual/ai/model/).",
          "Implantar um agente OpenClaw pela App Store e apontá-lo para o seu modelo local do Ollama, como explica a [FAQ do OpenClaw](https://1panel.pro/docs/v2/faq/openclaw/).",
          "Publicar servidores MCP a partir de contêineres e acompanhar o uso da GPU no menu de IA."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**A maioria envolve o acesso ao painel e o destino dos prompts.**"
        ],
        items: [
          "Perder a entrada de segurança: `1pctl user-info` no servidor a mostra.",
          "Esquecer o grupo de segurança de um servidor na nuvem, e o painel fica inacessível.",
          "Deixar a porta do painel aberta para toda a internet; o login dá acesso a arquivos, contêineres e terminais.",
          "Pular atualizações: o GitHub lista [avisos de segurança](https://github.com/1Panel-dev/1Panel/security/advisories) de versões anteriores com as correções.",
          "Seguir o exemplo do DeepSeek no guia de agentes achando que os prompts ficam locais: essa conta é uma API hospedada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Se os prompts ficam no servidor depende da conta de modelo escolhida.** Com um modelo do Ollama na mesma máquina, a inferência acontece ali. O [guia de agentes](https://1panel.pro/docs/v2/user_manual/ai/agent/) usa como exemplo o DeepSeek, uma API hospedada, e um agente configurado assim envia pedidos a esse provedor.",
          "Os agentes também podem ser ligados a serviços de conversa como o Discord, por onde o diálogo passa. Revise cada conta e canal antes de dar a um agente acesso a arquivos privados."
        ],
        callouts: [
          {
            type: "note",
            text: "Isto descreve a configuração documentada."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Donos de home lab e de servidores pequenos** que já usam Linux e querem modelos, sites e contêineres em um só painel.",
          "**Equipes** dispostas a pagar a edição Enterprise se precisarem de um gateway compartilhado com chaves e cotas.",
          "**Não é para uso de mesa:** quem só quer conversar no notebook fica melhor com um aplicativo de desktop."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "O que é",
          "Escolha quando"
        ],
        rows: [
          {
            Ferramenta: "[Olares](/pt/power-local-llm/olares-review)",
            "O que é": "Sistema de nuvem pessoal com IA local",
            "Escolha quando": "puder dedicar uma máquina a ele"
          },
          {
            Ferramenta: "[Pinokio](/pt/power-local-llm/pinokio-review)",
            "O que é": "Inicializador de desktop que instala apps de IA",
            "Escolha quando": "trabalhar no seu computador, não em servidor"
          },
          {
            Ferramenta: "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "O que é": "Plataforma para apps e fluxos de IA",
            "Escolha quando": "quiser criar apps, não administrar servidor"
          }
        ],
        note: "Elas coincidem só em parte com o 1Panel. Confira licença e preço nas páginas de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O 1Panel é grátis?",
            a: "A edição de código aberto é gratuita sob GPL-3.0. Alguns recursos, inclusive vários de IA, pedem licença paga Pro ou Enterprise."
          },
          {
            q: "Preciso de GPU para o 1Panel?",
            a: "Para o painel, não. Um modelo local rodar bem sem GPU depende do modelo e do Ollama ou vLLM."
          },
          {
            q: "O 1Panel gerencia llama.cpp?",
            a: "A documentação de IA cobre Ollama e vLLM. Um pedido para incluir o llama.cpp no menu de IA estava aberto no [GitHub](https://github.com/1Panel-dev/1Panel/issues/12517)."
          },
          {
            q: "Existe um site em chinês?",
            a: "Sim, o repositório indica 1panel.cn como página inicial; a documentação em inglês fica em 1panel.pro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O 1Panel faz sentido quando você quer um painel no navegador para um servidor Linux e a IA local é uma tarefa entre várias. Para Ollama e alguns agentes, a edição gratuita basta. Conte com uma licença se o motivo da escolha for o gateway, a biblioteca de skills ou a gestão de vLLM, e proteja o login do painel como protegeria o root."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do 1Panel](https://1panel.pro/pt), descrição do produto.",
          "[Repositório do 1Panel](https://github.com/1Panel-dev/1Panel), README, tabela de edições e licença.",
          "[Documentação: modelos](https://1panel.pro/docs/v2/user_manual/ai/model/), [vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[Versão v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), 25 de dezembro de 2026.",
          "[Alertas de segurança](https://github.com/1Panel-dev/1Panel/security/advisories) no GitHub.",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review), o executor de modelos que o 1Panel instala.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review), o agente que ele implanta.",
          "[Análise do Olares](/pt/power-local-llm/olares-review), uma plataforma auto-hospedada mais completa.",
          "[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-ar.webp",
    title: "مراجعة 1Panel: ‏Ollama ووكلاء الذكاء الاصطناعي على خادم Linux لديك",
    seoTitle: "مراجعة 1Panel: ‏Ollama والوكلاء على خادمك",
    intro: "1Panel لوحة ويب مفتوحة المصدر لخوادم Linux تدير أيضاً الذكاء الاصطناعي المحلي: إذ يمكنها تثبيت [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/) وتنزيل النماذج ونشر وكلاء مثل OpenClaw. تغطي هذه المراجعة الإعداد والإصدارات المدفوعة ومسار البيانات والبدائل.",
    metaDescription: "1Panel لوحة خادم Linux مجانية برخصة GPL-3.0: ثبّت Ollama وأضف النماذج وشغّل وكلاء الذكاء الاصطناعي من المتصفح. الإعداد والأمان.",
    twitterDescription: "مراجعة 1Panel: لوحة خادم Linux مجانية ومفتوحة المصدر تثبّت Ollama ووكلاء الذكاء الاصطناعي من المتصفح.",
    audience: "من يستضيف خدماته على Linux ويريد إدارة النماذج والوكلاء المحليين من المتصفح ومعرفة ما يتضمنه الإصدار المجاني.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة 1Panel",
    targetKeywords: [
      "1panel",
      "مراجعة 1panel",
      "1panel ollama",
      "1panel ذكاء اصطناعي",
      "الفرق بين 1panel pro والمجاني",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**تتيح لك 1Panel تثبيت Ollama وتنزيل النماذج وتشغيل وكلاء الذكاء الاصطناعي من المتصفح على خادم Linux لديك، إلى جانب المواقع وقواعد البيانات والحاويات، في نسخة مجانية برخصة GPL-3.0.** أما AI Gateway وSkills Hub فمن ميزات نسخة Enterprise، وإدارة vLLM من Pro أو Enterprise.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل 1Panel نماذج الذكاء الاصطناعي محليًا؟",
        answer: "نعم، عبر برامج يثبّتها. يوضح التوثيق تثبيت Ollama من متجر التطبيقات المدمج ثم إضافة النماذج وتشغيلها من اللوحة. وميزتها أن اللوحة نفسها تدير أيضاً مواقعك وقواعد بياناتك وحاوياتك.",
        bullets: [
          "لخوادم Linux فقط ويُدار من المتصفح.",
          "الإصدار مفتوح المصدر مجاني.",
          "يمكن للوكلاء استخدام مزودين سحابيين أيضًا، وعندها تغادر المطالبات خادمك."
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
        label: "قبل تثبيت 1Panel",
        anchor: "before-you-install"
      },
      {
        label: "ما هو 1Panel؟",
        anchor: "what-is-1panel"
      },
      {
        label: "الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد 1Panel مع Ollama",
        anchor: "setup"
      },
      {
        label: "ميزات الذكاء الاصطناعي حسب الإصدار",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "المنافسون والبدائل",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "1Panel لوحة خوادم Linux مفتوحة المصدر تثبّت خدمات الذكاء الاصطناعي المحلي وتديرها إلى جانب المواقع وقواعد البيانات والحاويات."
          },
          {
            type: "plain-terms",
            text: "تثبّتها على خادم وتفتحها في المتصفح ثم تضيف Ollama أو النماذج أو وكيلًا بالنقر بدلًا من كتابة أوامر Docker."
          }
        ],
        items: [
          "لوحة واحدة: Ollama ووكلاء ومواقع وقواعد بيانات وحاويات، حسب صفحات المشروع.",
          "أحدث إصدار: [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2) بتاريخ 25 ديسمبر 2026.",
          "الرخصة: GPL-3.0، مع نسختي Pro وEnterprise المدفوعتين.",
          "النسخ: Ollama والوكلاء في النسخة المجانية؛ إدارة vLLM في Pro أو Enterprise؛ وAI Gateway وSkills Hub في Enterprise.",
          "المطوّر: مشروع مفتوح المصدر من FIT2CLOUD بدعم تجاري من LXware."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum لوحة 1Panel عملياً. تستند هذه المراجعة إلى موقع المشروع وتوثيقه ومستودعه على GitHub."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت 1Panel",
        content: [
          "**تأكد من الإصدار الذي يضم ميزة الذكاء الاصطناعي التي تريدها قبل إعداد خادم لها.**"
        ],
        items: [
          "النسخ: تتطلب [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/) و[Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) واختبارات الأداء رخصة Enterprise، وتتطلب [إدارة vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/) نسخة Pro أو Enterprise.",
          "حد: يمنح جدول الإصدارات في [README](https://github.com/1Panel-dev/1Panel) الإصدار المجاني 5 وكلاء (OpenClaw)، وPro بلا حد.",
          "تنبيه: تتحكم اللوحة في الملفات والحاويات والطرفيات، فتسجيل الدخول إليها يعادل الوصول إلى الخادم. يسرد GitHub [تنبيهات أمنية](https://github.com/1Panel-dev/1Panel/security/advisories) لإصدارات سابقة مع الإصدارات المصححة؛ حدّثها ولا تفتح المنفذ للإنترنت كله.",
          "البدائل: [Olares](/ar/power-local-llm/olares-review) أو [Pinokio](/ar/power-local-llm/pinokio-review) أو [Ollama](/ar/power-local-llm/ollama-review) وحدها، وتقارَن أدناه."
        ],
        note: "تمت القراءة في 1 يناير 2027."
      },
      overview: {
        id: "what-is-1panel",
        title: "ما هو 1Panel؟",
        content: [
          "**1Panel واجهة ويب لتشغيل خادم Linux، ويصفه مطوّروه أيضًا بأنه منصة خفيفة لإدارة الذكاء الاصطناعي.** وخارج الذكاء الاصطناعي يذكر المشروع مراقبة المضيف وإدارة الملفات وقواعد البيانات والحاويات ونشر المواقع بشهادات SSL والنسخ الاحتياطي ومتجر تطبيقات.",
          "يوجد الذكاء الاصطناعي المحلي في قائمة AI. وبحسب التوثيق تدير [نماذج Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/) وتنشئ [الوكلاء](https://1panel.pro/docs/v2/user_manual/ai/agent/) وتنشر [خوادم MCP](https://1panel.pro/docs/v2/user_manual/ai/mcp/) من الحاويات وتعرض [استخدام GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/). وتعمل النماذج داخل Ollama أو vLLM لا داخل 1Panel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**يُثبَّت 1Panel على الخادم بسكربت واحد موثق في [دليل التثبيت عبر الإنترنت](https://1panel.pro/docs/v2/installation/online_installation/).** شغّل `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` ثم افتح العنوان الذي يطبعه السكربت."
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "خادم Linux",
            "طريقة الحصول": "[دليل التثبيت](https://1panel.pro/docs/v2/installation/online_installation/)، سكربت واحد"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[1panel.pro](https://1panel.pro)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel)، GPL-3.0"
          },
          {
            "الخيار": "الإصدار المفتوح",
            "طريقة الحصول": "مجاني"
          },
          {
            "الخيار": "إصدار Pro",
            "طريقة الحصول": "ترخيص مدفوع، من $80 سنويًا بحسب التوثيق"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[سياسة LXware](https://www.lxware.hk/policies/privacy-policy)، لموقعها ومتجرها"
          }
        ],
        note: "تخص سياسة الخصوصية موقع LXware ومتجرها؛ ولم يجد PromptQuorum بيانًا منفصلًا عما ترسله اللوحة المثبّتة."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**اللوحة نفسها خفيفة، والنماذج التي تضيفها هي ما يحتاج الذاكرة وبطاقة الرسوميات.**"
        ],
        columns: [
          "البند",
          "ما يقوله التوثيق"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما يقوله التوثيق": "توزيعات Linux الشائعة (المبنية على Debian أو Red Hat)"
          },
          {
            "البند": "المعالج",
            "ما يقوله التوثيق": "x86_64 وaarch64 وarmv7l وppc64le وs390x وriscv64"
          },
          {
            "البند": "الذاكرة",
            "ما يقوله التوثيق": "يُنصح بتوفر 1 GB أو أكثر للوحة"
          },
          {
            "البند": "الإنترنت",
            "ما يقوله التوثيق": "مطلوب للتثبيت"
          },
          {
            "البند": "مراقبة GPU",
            "ما يقوله التوثيق": "تقرأ بطاقات NVIDIA عبر nvidia-smi، وتذكر الإصدارات مسرّعات أخرى"
          }
        ],
        note: "لا يُذكر Windows وmacOS كأنظمة خادم، لكن يمكن فتح اللوحة من متصفحيهما."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد 1Panel مع Ollama",
        content: [
          "**شغّل نص التثبيت على خادم Linux، وسجّل الدخول من المتصفح، ثم أضف Ollama من متجر التطبيقات.** يتبع الترتيب [دليل التثبيت](https://1panel.pro/docs/v2/installation/online_installation/) و[صفحة النماذج](https://1panel.pro/docs/v2/user_manual/ai/model/)."
        ],
        numberedItems: [
          "على الخادم نفّذ `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` واتبع التعليمات. اقرأ أي نص برمجي من الإنترنت قبل تشغيله.",
          "سجّل العنوان الذي يظهر: عنوان IP للخادم والمنفذ ومدخل الأمان.",
          "في الخادم السحابي افتح المنفذ في مجموعة الأمان، ويفضّل لعنوانك فقط.",
          "سجّل الدخول من المتصفح وثبّت Ollama من متجر التطبيقات.",
          "في صفحة النماذج اضغط إضافة نموذج واكتب اسمه، فينزّله 1Panel من مكتبة Ollama.",
          "اضغط «Run» للدردشة مع النموذج في الطرفية المدمجة."
        ]
      },
      features: {
        id: "key-features",
        title: "ميزات الذكاء الاصطناعي حسب الإصدار",
        content: [
          "**ما تحصل عليه يعتمد على الإصدار، والتوثيق ينص على ذلك صفحة بصفحة.**"
        ],
        items: [
          "**مجانًا:** تثبيت Ollama من متجر التطبيقات وإضافة النماذج وتشغيلها في طرفية على الويب وعرض بيانات الاتصال؛ ولا تذكر صفحة النماذج اشتراط ترخيص.",
          "**مجانًا بحد:** وكلاء OpenClaw بحسابات نماذج سحابية أو [بنموذج Ollama محلي](https://1panel.pro/docs/v2/faq/openclaw/).",
          "**Pro أو Enterprise:** إنشاء خدمات vLLM وصيانتها من صفحة النماذج.",
          "**Enterprise فقط:** AI Gateway (الحسابات ومفاتيح API والحصص والتوجيه) وSkills Hub واختبارات الأداء."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**أبرز المهام إدارة النماذج والوكلاء وربط التطبيقات الأخرى.**"
        ],
        items: [
          "الدردشة مع نموذج في الطرفية المدمجة أو نقل بيانات الاتصال إلى تطبيق آخر.",
          "وضع Ollama خلف وكيل عكسي مع نطاق وHTTPS وقائمة عناوين مسموحة كما تصف [صفحة النماذج](https://1panel.pro/docs/v2/user_manual/ai/model/).",
          "نشر وكيل OpenClaw من متجر التطبيقات وتوجيهه إلى نموذج Ollama المحلي كما تشرح [أسئلة OpenClaw](https://1panel.pro/docs/v2/faq/openclaw/).",
          "نشر خوادم MCP من الحاويات ومتابعة استخدام GPU من قائمة الذكاء الاصطناعي."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**معظمها يتعلق بالوصول إلى اللوحة ووجهة الأوامر النصية.**"
        ],
        items: [
          "ضياع مدخل الأمان: يعرضه الأمر `1pctl user-info` على الخادم.",
          "نسيان مجموعة الأمان في الخادم السحابي فلا يمكن الوصول إلى اللوحة.",
          "ترك منفذ اللوحة مفتوحاً للإنترنت كله؛ فتسجيل الدخول يمنح الوصول إلى الملفات والحاويات والطرفيات.",
          "إهمال التحديثات: يعرض GitHub [تنبيهات أمنية](https://github.com/1Panel-dev/1Panel/security/advisories) لإصدارات سابقة مع النسخ المصححة.",
          "اتباع مثال DeepSeek في دليل الوكلاء مع الظن أن الأوامر تبقى محلية: فهذا الحساب واجهة مستضافة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بقاء مطالباتك على الخادم يتوقف على حساب النموذج الذي تختاره.** مع نموذج Ollama على الجهاز نفسه يجري الاستدلال هناك. ويستخدم [دليل الوكلاء](https://1panel.pro/docs/v2/user_manual/ai/agent/) مثالًا DeepSeek، وهي واجهة API مستضافة، والوكيل المعدّ بهذه الطريقة يرسل الطلبات إلى ذلك المزود.",
          "يمكن أيضًا ربط الوكلاء بخدمات محادثة مثل Discord فتمر المحادثة عبرها. راجع كل حساب وقناة قبل منح وكيل الوصول إلى ملفات خاصة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا وصف للإعداد كما يرد في التوثيق."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**أصحاب المختبرات المنزلية والخوادم الصغيرة** ممن يستخدمون Linux ويريدون النماذج والمواقع والحاويات في لوحة واحدة.",
          "**الفرق** المستعدة للدفع مقابل Enterprise إذا احتاجت إلى بوابة مشتركة بمفاتيح وحصص.",
          "**لا يناسب مستخدمي سطح المكتب:** من يريد الدردشة على حاسوب محمول فقط يناسبه تطبيق سطح مكتب أكثر."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "ما هي",
          "اخترها عندما"
        ],
        rows: [
          {
            "الأداة": "[Olares](/ar/power-local-llm/olares-review)",
            "ما هي": "نظام سحابة شخصية مع ذكاء اصطناعي محلي",
            "اخترها عندما": "يمكنك تخصيص جهاز كامل لها"
          },
          {
            "الأداة": "[Pinokio](/ar/power-local-llm/pinokio-review)",
            "ما هي": "مشغّل سطح مكتب يثبّت تطبيقات الذكاء الاصطناعي",
            "اخترها عندما": "تعمل على حاسوبك لا على خادم"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "ما هي": "منصة لتطبيقات وسير عمل الذكاء الاصطناعي",
            "اخترها عندما": "تريد بناء تطبيقات لا إدارة خادم"
          }
        ],
        note: "تتقاطع هذه الأدوات مع 1Panel جزئيًا فقط. راجع الرخصة والسعر في صفحات كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل 1Panel مجاني؟",
            a: "الإصدار مفتوح المصدر مجاني برخصة GPL-3.0، وبعض الميزات ومنها عدة ميزات ذكاء اصطناعي تتطلب ترخيص Pro أو Enterprise مدفوعًا."
          },
          {
            q: "هل أحتاج إلى GPU من أجل 1Panel؟",
            a: "ليس للوحة نفسها. أما عمل نموذج محلي بشكل مقبول دونها فيتوقف على النموذج وعلى Ollama أو vLLM."
          },
          {
            q: "هل يدير 1Panel أداة llama.cpp؟",
            a: "يغطي توثيق الذكاء الاصطناعي Ollama وvLLM. وكان طلب إضافة llama.cpp إلى قائمة AI مفتوحًا على [GitHub](https://github.com/1Panel-dev/1Panel/issues/12517)."
          },
          {
            q: "هل يوجد موقع صيني؟",
            a: "نعم، يشير المستودع إلى 1panel.cn صفحةً رئيسية، والتوثيق الإنجليزي على 1panel.pro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك 1Panel إذا أردت لوحة في المتصفح لخادم Linux وكان الذكاء الاصطناعي المحلي مهمة ضمن عدة مهام. يكفي الإصدار المجاني لتشغيل Ollama وبضعة وكلاء. احسب كلفة الترخيص إن كان سبب اختيارك البوابة أو مكتبة المهارات أو إدارة vLLM، واحمِ تسجيل الدخول إلى اللوحة كما تحمي صلاحية root."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع 1Panel](https://1panel.pro): وصف المنتج.",
          "[مستودع 1Panel](https://github.com/1Panel-dev/1Panel): ملف README وجدول الإصدارات والرخصة.",
          "[التوثيق: النماذج](https://1panel.pro/docs/v2/user_manual/ai/model/) و[vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/) و[AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/) و[Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[الإصدار v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2): 25 ديسمبر 2026.",
          "[التنبيهات الأمنية](https://github.com/1Panel-dev/1Panel/security/advisories) على GitHub.",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review): مشغّل النماذج الذي يثبّته 1Panel.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review): الوكيل الذي يمكنه نشره.",
          "[مراجعة Olares](/ar/power-local-llm/olares-review): منصة استضافة ذاتية أوسع.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-zh.webp",
    title: "1Panel 评测：在自己的 Linux 服务器上运行 Ollama 与 AI 智能体",
    seoTitle: "1Panel 评测：服务器上的 Ollama 面板",
    intro: "1Panel 是一款开源的 Linux 服务器 Web 面板，也能管理本地 AI：可安装 [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/)、拉取模型并部署 OpenClaw 等智能体。本评测介绍安装、版本、数据流向和同类工具。",
    metaDescription: "1Panel 是免费的 GPL-3.0 Linux 服务器面板：在浏览器中安装 Ollama、添加模型并运行 AI 智能体。含安装步骤、版本差异和安全提示。",
    twitterDescription: "1Panel 评测：免费开源的 Linux 服务器面板，可在浏览器中安装 Ollama 和 AI 智能体。",
    audience: "拥有 Linux 服务器、希望在浏览器中管理本地模型和智能体，并想了解免费版包含什么的自托管用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "1Panel 评测",
    targetKeywords: [
      "1panel",
      "1panel 评测",
      "1panel ollama",
      "1panel ai",
      "1panel 专业版 区别",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**用 1Panel 可以在自己的 Linux 服务器上通过浏览器安装 Ollama、拉取模型并运行 AI 智能体，与网站、数据库和容器放在同一面板中管理，免费版采用 GPL-3.0。** AI Gateway 和 Skills Hub 属于企业版，vLLM 管理属于专业版或企业版。",
    quickAnswerTop: {
      zh: {
        question: "1Panel 能在本地运行 AI 模型吗？",
        answer: "可以，通过它安装的软件实现。文档展示了从内置应用商店安装 Ollama，然后在面板中添加并运行模型。它的看点是：同一个面板还能管理你的网站、数据库和容器。",
        bullets: [
          "仅面向 Linux 服务器，通过浏览器操作。",
          "开源版免费。",
          "智能体也可使用云端模型服务商，此时提示词会离开你的服务器。"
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
        label: "安装 1Panel 之前",
        anchor: "before-you-install"
      },
      {
        label: "1Panel 是什么",
        anchor: "what-is-1panel"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "如何安装 1Panel 并接入 Ollama",
        anchor: "setup"
      },
      {
        label: "各版本的 AI 功能",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "竞品与替代方案",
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
            text: "1Panel 是开源 Linux 服务器面板，可在网站、数据库和容器之外安装并管理本地 AI 服务。"
          },
          {
            type: "plain-terms",
            text: "装到服务器上，用浏览器打开，点几下就能添加 Ollama、模型或 AI 智能体，不必手敲 Docker 命令。"
          }
        ],
        items: [
          "一个面板：据项目页面，可管理 Ollama、AI 智能体、网站、数据库和容器。",
          "最新版本：[v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2)，发布于 2026年12月25日。",
          "许可证：GPL-3.0，另有付费的专业版和企业版。",
          "版本：免费版含 Ollama 和智能体；vLLM 管理需专业版或企业版；AI Gateway 和 Skills Hub 需企业版。",
          "开发方：FIT2CLOUD 的开源项目，由 LXware 提供商业支持。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 1Panel 进行实测。本评测依据该项目的官网、文档和 GitHub 仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 1Panel 之前",
        content: [
          "**为某项 AI 功能准备服务器之前，先确认它属于哪个版本。**"
        ],
        items: [
          "版本：[AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/)、[Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/) 和基准测试需要企业版授权，[vLLM 管理](https://1panel.pro/docs/v2/user_manual/ai/vllm/) 需要专业版或企业版。",
          "限制：[README](https://github.com/1Panel-dev/1Panel) 版本对比表给免费版 5 个 AI 智能体（OpenClaw），专业版不限。",
          "注意：面板可操作文件、容器和终端，登录它基本等于访问服务器。GitHub 列出了旧版本的[安全公告](https://github.com/1Panel-dev/1Panel/security/advisories)及修复版本；请保持更新，不要把端口向整个互联网开放。",
          "替代方案：[Olares](/zh/power-local-llm/olares-review)、[Pinokio](/zh/power-local-llm/pinokio-review) 或单独使用 [Ollama](/zh/power-local-llm/ollama-review)，见下文对比。"
        ],
        note: "查阅日期：2027年1月1日。"
      },
      overview: {
        id: "what-is-1panel",
        title: "1Panel 是什么",
        content: [
          "**1Panel 是用于运维 Linux 服务器的网页界面，开发方也称它为轻量级 AI 管理平台。** AI 之外，项目列出了主机监控、文件与数据库管理、容器管理、带 SSL 证书的网站部署、备份和应用商店。",
          "本地 AI 集中在 AI 菜单。文档显示它可管理 [Ollama 模型](https://1panel.pro/docs/v2/user_manual/ai/model/)、创建[智能体](https://1panel.pro/docs/v2/user_manual/ai/agent/)、用容器发布 [MCP 服务器](https://1panel.pro/docs/v2/user_manual/ai/mcp/)并查看 [GPU 使用情况](https://1panel.pro/docs/v2/user_manual/ai/gpu/)。模型实际运行在 Ollama 或 vLLM 中，而不是 1Panel 内部。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**1Panel 用一条脚本安装到服务器，步骤见[在线安装指南](https://1panel.pro/docs/v2/installation/online_installation/)。** 执行 `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"`，然后打开脚本显示的地址。"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "Linux 服务器",
            "获取途径": "[安装指南](https://1panel.pro/docs/v2/installation/online_installation/)，一条脚本"
          },
          {
            "项目": "官网",
            "获取途径": "[1panel.pro](https://1panel.pro)"
          },
          {
            "项目": "源代码",
            "获取途径": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel)，GPL-3.0"
          },
          {
            "项目": "开源版",
            "获取途径": "免费"
          },
          {
            "项目": "专业版",
            "获取途径": "付费授权，文档标明每年 $80 起"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[LXware 隐私政策](https://www.lxware.hk/policies/privacy-policy)，针对其网站与商店"
          }
        ],
        note: "该隐私政策针对 LXware 的网站和商店；PromptQuorum 未找到关于安装后的面板会发送哪些数据的单独说明。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**面板本身很轻；吃内存和显卡的是你添加的模型。**"
        ],
        columns: [
          "项目",
          "文档说明"
        ],
        rows: [
          {
            "项目": "操作系统",
            "文档说明": "主流 Linux 发行版（Debian 系或 Red Hat 系）"
          },
          {
            "项目": "处理器",
            "文档说明": "x86_64、aarch64、armv7l、ppc64le、s390x、riscv64"
          },
          {
            "项目": "内存",
            "文档说明": "建议为面板预留 1 GB 以上可用内存"
          },
          {
            "项目": "网络",
            "文档说明": "安装时需要"
          },
          {
            "项目": "GPU 监控",
            "文档说明": "通过 nvidia-smi 读取 NVIDIA 显卡；其他加速卡见版本说明"
          }
        ],
        note: "Windows 和 macOS 未列为服务器系统，但可用其浏览器访问面板。"
      },
      setup: {
        id: "setup",
        title: "如何安装 1Panel 并接入 Ollama",
        content: [
          "**在 Linux 服务器上运行安装脚本，用浏览器登录，然后从应用商店添加 Ollama。** 顺序依据[安装指南](https://1panel.pro/docs/v2/installation/online_installation/)和[模型页面](https://1panel.pro/docs/v2/user_manual/ai/model/)。"
        ],
        numberedItems: [
          "在服务器上运行 `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` 并按提示操作。来自网络的脚本请先阅读再执行。",
          "记下输出的地址：服务器 IP、端口和安全入口。",
          "云服务器需在安全组中放行该端口，最好只允许你自己的 IP。",
          "用浏览器登录，从应用商店安装 Ollama。",
          "在模型页面点击添加模型并输入名称，1Panel 会从 Ollama 模型库拉取。",
          "点击模型的“Run”即可在在线终端中对话。"
        ]
      },
      features: {
        id: "key-features",
        title: "各版本的 AI 功能",
        content: [
          "**能用什么取决于版本，文档逐页作了标注。**"
        ],
        items: [
          "**免费：** 从应用商店安装 Ollama，添加模型并在网页终端运行，查看连接信息；模型页面未提授权要求。",
          "**免费但有限额：** OpenClaw 智能体，可接云端模型账号或[本地 Ollama 模型](https://1panel.pro/docs/v2/faq/openclaw/)。",
          "**专业版或企业版：** 在模型页面创建和维护 vLLM 服务。",
          "**仅企业版：** AI Gateway（账号、API Key、配额、路由）、Skills Hub 和基准测试。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**常见用途是管理模型、运行智能体和连接其他应用。**"
        ],
        items: [
          "在在线终端中与模型对话，或把连接信息填到其他应用。",
          "为 Ollama 配置带域名、HTTPS 和 IP 白名单的反向代理（见[模型页面](https://1panel.pro/docs/v2/user_manual/ai/model/)）。",
          "从应用商店部署 OpenClaw 智能体，按 [OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) 连接本地 Ollama 模型。",
          "从容器发布 MCP 服务器，并在 AI 菜单中查看 GPU 使用情况。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**多数问题与面板访问和提示词去向有关。**"
        ],
        items: [
          "忘记安全入口：在服务器上运行 `1pctl user-info` 可查看。",
          "忘记在云服务器安全组中放行，导致无法访问面板。",
          "把面板端口向整个互联网开放；登录后即可访问文件、容器和终端。",
          "不更新：GitHub 列出了旧版本的[安全公告](https://github.com/1Panel-dev/1Panel/security/advisories)及修复版本。",
          "照智能体指南中的 DeepSeek 示例配置，却以为提示词留在本地：该账户是托管 API。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**提示词是否留在服务器上，取决于你选的模型账号。** 使用同一台机器上的 Ollama 模型时，推理在本机完成。[智能体指南](https://1panel.pro/docs/v2/user_manual/ai/agent/)以托管 API DeepSeek 为例，按此配置的智能体会把请求发给该服务商。",
          "智能体还可接入 Discord 等聊天服务，对话便会经由这些服务。让智能体接触私密文件之前，请逐一检查账号和渠道。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是文档所述的配置方式。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**家庭实验室和小型服务器用户：** 已在用 Linux，希望在一个面板里管理模型、网站和容器。",
          "**团队：** 需要带密钥和配额的共享网关，并愿意为企业版付费。",
          "**不适合桌面用户：** 只想在笔记本上聊天，用桌面应用更合适。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "定位",
          "适用场景"
        ],
        rows: [
          {
            "工具": "[Olares](/zh/power-local-llm/olares-review)",
            "定位": "带本地 AI 的个人云操作系统",
            "适用场景": "能拿出整台机器"
          },
          {
            "工具": "[Pinokio](/zh/power-local-llm/pinokio-review)",
            "定位": "安装 AI 应用的桌面启动器",
            "适用场景": "在自己的电脑上用"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "定位": "AI 应用与工作流平台",
            "适用场景": "要做应用而非管服务器"
          }
        ],
        note: "它们与 1Panel 只有部分重叠。许可证和价格请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "1Panel 免费吗？",
            a: "开源版按 GPL-3.0 免费。包括多项 AI 功能在内的部分能力需要付费的专业版或企业版授权。"
          },
          {
            q: "用 1Panel 需要 GPU 吗？",
            a: "面板本身不需要。没有 GPU 时本地模型跑得如何，取决于模型以及 Ollama 或 vLLM。"
          },
          {
            q: "1Panel 能管理 llama.cpp 吗？",
            a: "AI 文档只涵盖 Ollama 和 vLLM。[GitHub](https://github.com/1Panel-dev/1Panel/issues/12517) 上把 llama.cpp 加入 AI 菜单的请求尚未关闭。"
          },
          {
            q: "有中文网站吗？",
            a: "有，仓库把 1panel.cn 列为主页；本文引用的英文文档在 1panel.pro。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想用一个浏览器面板管理 Linux 服务器，而本地 AI 只是任务之一，1Panel 是合适的选择。跑 Ollama 和少量智能体用免费版即可。若看中的是网关、技能库或 vLLM 管理，就要把授权费用算进去；面板登录应像 root 权限一样谨慎保护。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[1Panel 官网](https://1panel.pro)：产品介绍。",
          "[1Panel 仓库](https://github.com/1Panel-dev/1Panel)：README、版本对比表和许可证。",
          "[文档：模型](https://1panel.pro/docs/v2/user_manual/ai/model/)、[vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/)、[AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/)、[Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/)。",
          "[v2.6.2 版本](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2)：2026年12月25日。",
          "GitHub [安全公告](https://github.com/1Panel-dev/1Panel/security/advisories)。",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Ollama 评测](/zh/power-local-llm/ollama-review)：1Panel 安装的模型运行器。",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)：它可部署的智能体。",
          "[Olares 评测](/zh/power-local-llm/olares-review)：功能更全的自托管平台。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/1panel-review-hero-ko.webp",
    title: "1Panel 리뷰: 내 Linux 서버에서 Ollama와 AI 에이전트",
    seoTitle: "1Panel 리뷰: 서버에서 Ollama 관리",
    intro: "1Panel은 로컬 AI도 관리하는 Linux 서버용 오픈소스 웹 패널로, [Ollama](https://1panel.pro/docs/v2/user_manual/ai/model/)를 설치하고 모델을 내려받고 OpenClaw 같은 에이전트를 배포합니다. 이 리뷰는 설치, 에디션, 데이터 흐름, 대안을 다룹니다.",
    metaDescription: "1Panel은 무료 GPL-3.0 Linux 서버 패널로, 브라우저에서 Ollama를 설치하고 모델을 추가해 AI 에이전트를 운영합니다. 설치와 보안 안내.",
    twitterDescription: "1Panel 리뷰: 브라우저에서 Ollama와 AI 에이전트를 설치하는 무료 오픈소스 Linux 서버 패널.",
    audience: "Linux 서버에서 로컬 모델과 에이전트를 브라우저로 관리하고 싶고 무료 에디션의 범위를 알아야 하는 셀프 호스팅 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "1Panel 리뷰",
    targetKeywords: [
      "1panel",
      "1panel 리뷰",
      "1panel ollama",
      "1panel ai",
      "1panel pro 무료 차이",
      "1panel openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**1Panel을 쓰면 내 Linux 서버에서 브라우저로 Ollama를 설치하고 모델을 내려받아 AI 에이전트를 실행할 수 있으며, 웹사이트·데이터베이스·컨테이너와 한 화면에서 관리합니다. 무료 에디션은 GPL-3.0입니다.** AI Gateway와 Skills Hub는 Enterprise, vLLM 관리는 Pro 또는 Enterprise 기능입니다.",
    quickAnswerTop: {
      ko: {
        question: "1Panel로 AI 모델을 로컬에서 실행할 수 있습니까?",
        answer: "예, 1Panel이 설치하는 소프트웨어를 통해 가능합니다. 문서는 내장 App Store에서 Ollama를 설치한 뒤 패널에서 모델을 추가하고 실행하는 방법을 안내합니다. 매력은 같은 패널에서 웹사이트, 데이터베이스, 컨테이너까지 관리한다는 점입니다.",
        bullets: [
          "Linux 서버 전용이며 브라우저로 조작합니다.",
          "오픈 소스 에디션은 무료입니다.",
          "에이전트는 클라우드 모델 제공업체도 쓸 수 있으며, 그 경우 프롬프트가 서버 밖으로 나갑니다."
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
        label: "1Panel 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "1Panel이란",
        anchor: "what-is-1panel"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "1Panel과 Ollama 설치 방법",
        anchor: "setup"
      },
      {
        label: "에디션별 AI 기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "추천 대상",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 제품과 대안",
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
            text: "1Panel은 웹사이트, 데이터베이스, 컨테이너와 함께 로컬 AI 서비스를 설치하고 관리하는 오픈 소스 Linux 서버 패널입니다."
          },
          {
            type: "plain-terms",
            text: "서버에 설치해 브라우저로 열면 Docker 명령 없이 클릭으로 Ollama, 모델, AI 에이전트를 추가할 수 있습니다."
          }
        ],
        items: [
          "하나의 패널: 프로젝트 페이지에 따르면 Ollama, AI 에이전트, 웹사이트, 데이터베이스, 컨테이너를 다룹니다.",
          "최신 릴리스: [v2.6.2](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2), 2026년 12월 25일 공개.",
          "라이선스: GPL-3.0이며 유료 Pro·Enterprise 에디션이 있습니다.",
          "에디션: Ollama와 에이전트는 무료, vLLM 관리는 Pro 또는 Enterprise, AI Gateway와 Skills Hub는 Enterprise입니다.",
          "개발: FIT2CLOUD의 오픈소스 프로젝트로 LXware가 상업 지원합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 1Panel을 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 웹사이트, 문서, GitHub 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "1Panel 설치 전 확인",
        content: [
          "**원하는 AI 기능이 어느 에디션에 있는지 서버를 준비하기 전에 확인하십시오.**"
        ],
        items: [
          "에디션: [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/), 벤치마크 기능은 Enterprise 라이선스가, [vLLM 관리](https://1panel.pro/docs/v2/user_manual/ai/vllm/)는 Pro 또는 Enterprise가 필요합니다.",
          "제한: [README](https://github.com/1Panel-dev/1Panel)의 에디션 표에서 무료 에디션의 AI 에이전트(OpenClaw)는 5개이며 Pro는 무제한입니다.",
          "주의: 패널은 파일, 컨테이너, 터미널을 제어하므로 로그인 정보는 사실상 서버 접근 권한입니다. GitHub에는 이전 버전의 [보안 권고](https://github.com/1Panel-dev/1Panel/security/advisories)와 수정 버전이 올라 있습니다. 최신 상태를 유지하고 포트를 인터넷 전체에 열지 마십시오.",
          "대안: [Olares](/ko/power-local-llm/olares-review), [Pinokio](/ko/power-local-llm/pinokio-review), 또는 [Ollama](/ko/power-local-llm/ollama-review) 단독 사용. 아래에서 비교합니다."
        ],
        note: "2027년 1월 1일 확인."
      },
      overview: {
        id: "what-is-1panel",
        title: "1Panel이란",
        content: [
          "**1Panel은 Linux 서버를 운영하는 웹 인터페이스이며, 개발사는 경량 AI 관리 플랫폼으로도 소개합니다.** AI 외에 호스트 모니터링, 파일·데이터베이스 관리, 컨테이너 관리, SSL 인증서를 포함한 웹사이트 배포, 백업, 앱 스토어를 제공한다고 설명합니다.",
          "로컬 AI 기능은 AI 메뉴에 있습니다. 문서에 따르면 [Ollama 모델](https://1panel.pro/docs/v2/user_manual/ai/model/) 관리, [에이전트](https://1panel.pro/docs/v2/user_manual/ai/agent/) 생성, 컨테이너 기반 [MCP 서버](https://1panel.pro/docs/v2/user_manual/ai/mcp/) 게시, [GPU 사용량](https://1panel.pro/docs/v2/user_manual/ai/gpu/) 표시가 가능합니다. 모델은 1Panel 내부가 아니라 Ollama나 vLLM에서 실행됩니다. [한국어 공식 첫 화면](https://1panel.pro/ko)은 있지만 여기서 연결한 상세 문서는 영어입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**1Panel은 스크립트 하나로 서버에 설치하며, 절차는 [온라인 설치 안내](https://1panel.pro/docs/v2/installation/online_installation/)에 있습니다.** `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"` 를 실행한 뒤 출력된 주소를 여십시오."
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Linux 서버",
            "받는 방법": "[설치 안내](https://1panel.pro/docs/v2/installation/online_installation/), 스크립트 하나"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[1panel.pro](https://1panel.pro/ko)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel), GPL-3.0"
          },
          {
            "항목": "오픈 소스 에디션",
            "받는 방법": "무료"
          },
          {
            "항목": "Pro 에디션",
            "받는 방법": "유료 라이선스, 문서 기준 연 $80부터"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[LXware 방침](https://www.lxware.hk/policies/privacy-policy), 자사 사이트·스토어 대상"
          }
        ],
        note: "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 개인정보 처리방침은 LXware의 웹사이트와 스토어를 대상으로 하며, 설치된 패널이 무엇을 전송하는지에 관한 별도 설명은 찾지 못했습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**패널 자체는 가볍고, 메모리와 그래픽 카드가 필요한 것은 추가하는 모델입니다.**"
        ],
        columns: [
          "항목",
          "문서 내용"
        ],
        rows: [
          {
            "항목": "운영 체제",
            "문서 내용": "주요 Linux 배포판(Debian 또는 Red Hat 계열)"
          },
          {
            "항목": "프로세서",
            "문서 내용": "x86_64, aarch64, armv7l, ppc64le, s390x, riscv64"
          },
          {
            "항목": "메모리",
            "문서 내용": "패널용으로 여유 1 GB 이상 권장"
          },
          {
            "항목": "인터넷",
            "문서 내용": "설치 시 필요"
          },
          {
            "항목": "GPU 모니터링",
            "문서 내용": "NVIDIA 카드는 nvidia-smi로 읽고, 다른 가속기는 릴리스에 안내"
          }
        ],
        note: "Windows와 macOS는 서버 운영 체제로 언급되지 않습니다. 해당 브라우저에서 패널에 접속할 수는 있습니다."
      },
      setup: {
        id: "setup",
        title: "1Panel과 Ollama 설치 방법",
        content: [
          "**Linux 서버에서 설치 스크립트를 실행하고 브라우저로 로그인한 뒤 App Store에서 Ollama를 추가합니다.** 순서는 [설치 가이드](https://1panel.pro/docs/v2/installation/online_installation/)와 [모델 페이지](https://1panel.pro/docs/v2/user_manual/ai/model/)를 따릅니다."
        ],
        numberedItems: [
          "서버에서 `bash -c \"$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)\"`를 실행하고 안내를 따릅니다. 인터넷에서 받은 스크립트는 실행 전에 읽어 보십시오.",
          "출력된 주소(서버 IP, 포트, 보안 입구)를 기록합니다.",
          "클라우드 서버라면 보안 그룹에서 해당 포트를 열되, 가능하면 본인 IP만 허용합니다.",
          "브라우저로 로그인해 App Store에서 Ollama를 설치합니다.",
          "모델 페이지에서 모델 추가를 누르고 이름을 입력하면 1Panel이 Ollama 라이브러리에서 내려받습니다.",
          "모델의 Run을 누르면 온라인 터미널에서 대화할 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "에디션별 AI 기능",
        content: [
          "**쓸 수 있는 기능은 에디션에 따라 다르며, 문서가 페이지별로 명시합니다.**"
        ],
        items: [
          "**무료:** App Store에서 Ollama 설치, 모델 추가와 웹 터미널 실행, 연결 정보 확인. 모델 페이지에는 라이선스 요건이 없습니다.",
          "**무료(제한):** 클라우드 모델 계정이나 [로컬 Ollama 모델](https://1panel.pro/docs/v2/faq/openclaw/)을 쓰는 OpenClaw 에이전트.",
          "**Pro 또는 Enterprise:** 모델 페이지에서 vLLM 서비스 생성과 관리.",
          "**Enterprise 전용:** AI Gateway(계정, API 키, 할당량, 라우팅), Skills Hub, 벤치마크 테스트."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**주된 작업은 모델 관리, 에이전트 실행, 다른 앱 연결입니다.**"
        ],
        items: [
          "온라인 터미널에서 모델과 대화하거나 연결 정보를 다른 앱에 입력합니다.",
          "도메인, HTTPS, IP 허용 목록을 갖춘 리버스 프록시 뒤에 Ollama를 둡니다([모델 페이지](https://1panel.pro/docs/v2/user_manual/ai/model/) 참고).",
          "App Store에서 OpenClaw 에이전트를 배포하고 [OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) 설명대로 로컬 Ollama 모델에 연결합니다.",
          "컨테이너에서 MCP 서버를 게시하고 AI 메뉴에서 GPU 사용량을 확인합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**대부분 패널 접근과 프롬프트가 어디로 가는지에 관한 것입니다.**"
        ],
        items: [
          "보안 입구를 잊어버리기: 서버에서 `1pctl user-info`로 확인합니다.",
          "클라우드 서버의 보안 그룹을 빠뜨려 패널에 접속하지 못하기.",
          "패널 포트를 인터넷 전체에 열어 두기. 로그인하면 파일, 컨테이너, 터미널에 접근할 수 있습니다.",
          "업데이트 건너뛰기: GitHub에는 이전 버전의 [보안 권고](https://github.com/1Panel-dev/1Panel/security/advisories)와 수정 버전이 올라와 있습니다.",
          "에이전트 가이드의 DeepSeek 예시를 따르면서 프롬프트가 로컬에 남는다고 생각하기: 해당 계정은 호스팅 API입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프롬프트가 서버에 남는지는 선택한 모델 계정에 달려 있습니다.** 같은 장비의 Ollama 모델을 쓰면 추론은 그곳에서 이뤄집니다. [에이전트 안내](https://1panel.pro/docs/v2/user_manual/ai/agent/)는 호스팅 API인 DeepSeek를 예로 들며, 이렇게 설정한 에이전트는 해당 업체에 요청을 보냅니다.",
          "에이전트는 Discord 같은 채팅 서비스에도 연결할 수 있고, 그러면 대화가 그 서비스를 거칩니다. 비공개 파일 접근을 허용하기 전에 계정과 채널을 확인하십시오."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 문서에 설명된 구성입니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**홈랩과 소형 서버 운영자:** Linux를 이미 쓰며 모델, 웹사이트, 컨테이너를 한 패널에서 다루려는 사람.",
          "**팀:** 키와 할당량이 있는 공유 게이트웨이가 필요하고 Enterprise 비용을 낼 수 있는 경우.",
          "**데스크톱 사용자에게는 부적합:** 노트북에서 채팅만 하려면 데스크톱 앱이 낫습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "도구",
          "무엇인가",
          "선택할 때"
        ],
        rows: [
          {
            "도구": "[Olares](/ko/power-local-llm/olares-review)",
            "무엇인가": "로컬 AI를 갖춘 개인 클라우드 OS",
            "선택할 때": "장비 한 대를 전용할 수 있을 때"
          },
          {
            "도구": "[Pinokio](/ko/power-local-llm/pinokio-review)",
            "무엇인가": "AI 앱을 설치하는 데스크톱 런처",
            "선택할 때": "서버가 아닌 내 PC에서 쓸 때"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "무엇인가": "AI 앱·워크플로 플랫폼",
            "선택할 때": "서버 관리보다 앱 제작이 목적일 때"
          }
        ],
        note: "1Panel과는 일부만 겹칩니다. 라이선스와 가격은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "1Panel은 무료입니까?",
            a: "오픈 소스 에디션은 GPL-3.0으로 무료입니다. 여러 AI 기능을 포함한 일부 기능은 유료 Pro 또는 Enterprise 라이선스가 필요합니다."
          },
          {
            q: "1Panel에 GPU가 필요합니까?",
            a: "패널에는 필요 없습니다. GPU 없이 로컬 모델이 쓸 만한지는 모델과 Ollama 또는 vLLM에 달려 있습니다."
          },
          {
            q: "llama.cpp도 관리합니까?",
            a: "AI 문서는 Ollama와 vLLM을 다룹니다. AI 메뉴에 llama.cpp를 추가해 달라는 [GitHub 요청](https://github.com/1Panel-dev/1Panel/issues/12517)은 열려 있었습니다."
          },
          {
            q: "중국어 사이트가 있습니까?",
            a: "있습니다. 저장소는 1panel.cn을 홈페이지로 연결하며, 영어 문서는 1panel.pro에 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Linux 서버를 브라우저 패널 하나로 운영하고 로컬 AI가 여러 작업 중 하나라면 1Panel이 적합합니다. Ollama와 소수의 에이전트에는 무료 에디션으로 충분합니다. 게이트웨이, 스킬 라이브러리, vLLM 관리가 선택 이유라면 라이선스 비용을 고려하고, 패널 로그인은 root 권한처럼 보호하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[1Panel 웹사이트](https://1panel.pro/ko): 제품 설명.",
          "[1Panel 저장소](https://github.com/1Panel-dev/1Panel): README, 에디션 표, 라이선스.",
          "[문서: 모델](https://1panel.pro/docs/v2/user_manual/ai/model/), [vLLM](https://1panel.pro/docs/v2/user_manual/ai/vllm/), [AI Gateway](https://1panel.pro/docs/v2/user_manual/ai/gateway/), [Skills Hub](https://1panel.pro/docs/v2/user_manual/ai/skills_hub/).",
          "[v2.6.2 릴리스](https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2): 2026년 12월 25일.",
          "GitHub [보안 권고](https://github.com/1Panel-dev/1Panel/security/advisories).",
          "[Install guide](https://1panel.pro/docs/v2/installation/online_installation/) — 1panel.pro",
          "[Model page](https://1panel.pro/docs/v2/user_manual/ai/model/) — 1panel.pro",
          "[OpenClaw FAQ](https://1panel.pro/docs/v2/faq/openclaw/) — 1panel.pro"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review): 1Panel이 설치하는 모델 실행기.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review): 배포할 수 있는 에이전트.",
          "[Olares 리뷰](/ko/power-local-llm/olares-review): 더 폭넓은 셀프 호스팅 플랫폼.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
