// PiBot Review: open-source desktop app where several named AI Bots work on your computer and a paired phone approves risky steps (pibotspace/PiBot)
// Slug: pibot-review
// Companion to: openclaw-review, goose-review, mindroom-review
// Sources (all read 2026-12-25, no hands-on testing): pibot.space (home, download, releases, about, privacy policy updated 2026-11-19, terms),
// github.com/pibotspace/PiBot (README raw, Apache-2.0, Releases v0.3.0 published 2026-12-18). See docs/name-search-facts/pibot.md.
// No prices stated anywhere (open source), so no currency localisation. No founder badge. HQ: not stated (maker unnamed, no imprint, policy and terms name no country) so no flag.
// Open item: release notes list a "Continue with ChatGPT" sign-in that runs OpenAI models on a ChatGPT plan; not mentioned as a feature in the review, listed in not-verified.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://pibot.space/en/privacy/",
    nugget: {
      angle: "a team of named AI Bots with phone approvals",
      fact: "PiBot is a free open-source desktop app for macOS, Windows and Linux in which several named AI Bots work on your computer, can include Claude Code or Codex, and ask approval on a paired phone.",
      sourceUrl: "https://pibot.space/en/",
      readDate: "2027-01-01"
    },
    title: "PiBot Review: Open-Source Team of AI Bots on Your PC",
    seoTitle: "PiBot Review: Open-Source Team of AI Bots on Your PC",
    intro: "PiBot (Pi Bot) is a free, open-source desktop app in which several named AI Bots work on your computer, hand tasks to each other in group chats and ask your approval on a paired phone. It is described on its [official site](https://pibot.space/en/), which names no company or maker. Version 0.4.0 added voice dictation and spoken conversation with Bots, per the [README](https://github.com/pibotspace/PiBot#readme). Commands run in a sandbox by default, per the project; on Windows you switch isolation on ([guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot is a free open-source app where several named AI Bots work on your computer, can include Claude Code or Codex, and ask approval on your phone.",
    twitterDescription: "PiBot is a free open-source app where several named AI Bots work on your computer, can include Claude Code or Codex, and ask approval on your phone.",
    audience: "People who want several AI Bots working on their own computer and need to know the requirements, command isolation and what data leaves the machine.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PiBot review",
    targetKeywords: [
      "pibot",
      "pi bot",
      "pibot review",
      "multi-bot ai assistant",
      "local ai agent team",
      "pibot ollama",
      "ai agent phone approvals"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot is a free, open-source desktop app for macOS, Windows and Linux in which several named AI Bots work on your computer, can include Claude Code or Codex, and ask approval on a paired phone; it works with local Ollama models or your own provider keys.** **Per the project, commands run in a sandbox by default; on Windows you switch on isolation through WSL2 or the Windows sandbox.**",
    quickAnswerTop: {
      en: {
        question: "Does PiBot run locally and does it collect data?",
        answer: "Per the maker, the brain runs on your computer and chats, memory and settings are stored on your devices. Requests go to the model provider you choose unless you use Ollama; the policy says update checks and the official relay keep aggregate counts.",
        bullets: [
          "Desktop apps for macOS, Windows and Linux; Android app, runner, and an iPhone beta on TestFlight.",
          "The app is free under Apache-2.0; you pay your own model provider, if you use one.",
          "The terms (16 November 2026) say the current release is still being developed and tested."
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
        label: "Before You Install PiBot",
        anchor: "before-you-install"
      },
      {
        label: "What Is PiBot?",
        anchor: "what-is-pibot"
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
        label: "How to Set Up PiBot",
        anchor: "setup"
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
            text: "PiBot is a free, open-source desktop app where named AI Bots work on your files and commands, hand work to each other and wait for your approval on risky steps."
          },
          {
            type: "plain-terms",
            text: "You set up a model, create Bots, give them tasks in chats or group plans, and approve or deny sensitive actions on the desktop or on a paired phone."
          }
        ],
        items: [
          "Maintenance: version 0.4.1 was [released](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) on 29 December 2026.",
          "Agents: Claude Code, Codex, Cursor (now Grok Build) and OpenCode can join as Bots, per the release notes; models can be local Ollama or your own keys.",
          "Licence: Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested PiBot. This review rests on the PiBot site, its repository and its user guide."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install PiBot",
        content: [
          "**Check command isolation on your system and the beta status before you give Bots access to real files.**"
        ],
        items: [
          "Windows: the [guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) says isolation uses WSL2 or the Windows native sandbox once you turn it on; without it PiBot asks more often before running commands. The [terms](https://pibot.space/en/terms/) say the current release is still being developed and tested.",
          "Limit: the iPhone app is a public beta on TestFlight, and the [download page](https://pibot.space/en/download/) says the desktop installers are notarized by Apple.",
          "Be careful: Bots read files in the folders you allow and send the context they need to the model provider you chose; use Ollama if prompts must stay on the machine. Check your provider’s terms before signing in with a ChatGPT plan or adding a coding agent.",
          "Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [Goose](/power-local-llm/goose-review) or [MindRoom](/power-local-llm/mindroom-review), compared below."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "What Is PiBot?",
        content: [
          "**PiBot is a local-first multi-agent app: you create named Bots, give them work in private chats or group plans, and review their progress, deliverables, file changes and activity logs.** Per the [about page](https://pibot.space/en/about/), installed coding agents such as Claude Code and Codex can join as Bots, and tools follow permission rules with approval cards that also appear on a paired phone.",
          "The site describes four parts: the desktop app, which works on its own once a model is set up; an Android phone or iPhone for starting tasks and handling approvals; a Runner that runs commands on another machine; and an always-on host for a Linux server, Raspberry Pi or NAS. A browser extension lets Bots work in your own browser. The site does not name who makes PiBot."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**PiBot is a free download for desktop and Android from its site and GitHub; the iPhone app is a TestFlight beta.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[Download PiBot](https://pibot.space/en/download/), DMG for Apple silicon or Intel, notarized by Apple per the site"
          },
          {
            Option: "Windows",
            "How to get it": "[Download PiBot](https://pibot.space/en/download/), EXE installer"
          },
          {
            Option: "Linux",
            "How to get it": "[Download PiBot](https://pibot.space/en/download/), AppImage (x64) or .deb (amd64)"
          },
          {
            Option: "Android",
            "How to get it": "[Download PiBot](https://pibot.space/en/download/), APK installer"
          },
          {
            Option: "iPhone",
            "How to get it": "[Download PiBot](https://pibot.space/en/download/), public beta via TestFlight"
          },
          {
            Option: "Source code",
            "How to get it": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0"
          },
          {
            Option: "Runner and host",
            "How to get it": "[Download PiBot](https://pibot.space/en/download/), runner installers and Linux resident host archives"
          }
        ],
        note: "The latest release is [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), published on 29 December 2026. Per the README, Windows releases are not yet code-signed. The [privacy policy](https://pibot.space/en/privacy/) was last updated on 19 November 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**PiBot needs a supported desktop system and a model to connect; the sources state no minimum hardware.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Desktop",
            "What the sources say": "macOS 13 or later (Apple silicon or Intel), 64-bit Windows 10 / 11, or 64-bit x86 Linux"
          },
          {
            Item: "Models",
            "What the sources say": "Local Ollama, OpenRouter or your own API keys"
          },
          {
            Item: "Phone",
            "What the sources say": "Android APK or iPhone TestFlight beta, paired with the desktop app"
          },
          {
            Item: "Command isolation",
            "What the sources say": "Windows: WSL2 or native sandbox, switched on; Linux: bubblewrap, socat"
          },
          {
            Item: "Always-on host",
            "What the sources say": "64-bit Linux device, x64 or ARM64, such as a NAS or Raspberry Pi"
          },
          {
            Item: "Internet",
            "What the sources say": "For cloud models, plugins, updates and the relay; not needed with Ollama alone"
          }
        ],
        note: "Hardware needs depend on the local model you choose; the sources state no minimum for PiBot itself."
      },
      setup: {
        id: "setup",
        title: "How to Set Up PiBot",
        content: [
          "**The order follows the [getting-started guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md).**"
        ],
        numberedItems: [
          "Download the installer for your system from the [download page](https://pibot.space/en/download/).",
          "On macOS drag the app into Applications; on Windows run the installer; on Ubuntu or Debian install the .deb.",
          "Open PiBot and choose a model: OpenRouter, a ChatGPT plan, local Ollama or your own API key.",
          "Invite a Bot for the role you need, then grant only the system permissions you want.",
          "On Windows, turn on command isolation when asked; on Linux check that bubblewrap and socat are installed.",
          "Optional: pair an Android phone or iPhone to start tasks and approve actions."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**From the project’s site, README and release notes.**"
        ],
        items: [
          "**Bot teams.** Named Bots work in private chats or group plans and hand tasks to each other; you review progress, deliverables, file changes and activity logs.",
          "**Coding agents as Bots.** Claude Code, Codex, Cursor (now Grok Build) and OpenCode can join and run in PiBot's sandbox under the same approval cards, per the release notes.",
          "**Voice.** Dictate into chat or talk to a Bot while it works; the release notes say audio stays on your computer. Voice models are a separate download.",
          "**Phone and runner.** Pair an Android phone or iPhone to start tasks and approve actions; a Runner runs commands on another machine and returns output, not the folder.",
          "**Approvals and audit.** Every tool call goes through one policy engine; approvals, commands and anything sent outward are written to an audit log, and sending, spending and permanent deletion always ask.",
          "**Models.** Local models through Ollama, OpenRouter or your own keys, with an online provider receiving the context a request needs.",
          "**Browser extension.** Chrome, Edge, Brave and Firefox extensions let Bots work in a dedicated tab group and ask before submitting a form."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**The [models guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) lists Ollama, LM Studio, oMLX (Apple silicon) and vLLM.**"
        ],
        items: [
          "Requests to a local endpoint stay on your computer, per the guide; web search and connected apps still go online.",
          "To keep helper requests local too, set the auxiliary model to follow the local main model or pick a local one.",
          "Any OpenAI-compatible gateway can be added as a custom provider."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Code and review.** Ask Claude Code or Codex to change code and another Bot to run the tests.",
          "**Files.** Have a Bot summarize PDFs in a folder you allow; changes can be reverted, per the site.",
          "**Quick ask.** Press Option+Space (Alt+Space on Windows and Linux) to ask a Bot from any app.",
          "**Routines.** Schedule a task or trigger it from a folder change."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Windows SmartScreen stops the installer.** The README says to use More info, then Run anyway; check that you downloaded from the official site.",
          "**Expecting computer use on Wayland.** Linux computer use needs an X11 session.",
          "**Leaving voice conversation mode on near other people or videos.** The release notes say it cannot tell speakers apart and may treat their words as instructions.",
          "**Moving the mouse to stop a task.** Use Stop; the release notes say typing or moving the mouse may leave it running.",
          "**Attaching the screen without looking.** Quick ask captures every window and notification visible at that moment."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the [privacy policy](https://pibot.space/en/privacy/), the PiBot brain runs on your computer and conversations, settings, memories and activity records are stored on your devices by default.** Phones and runners use end-to-end encrypted connections, and the official relay only forwards encrypted data. With a local model, requests can stay on your computer; a cloud model or a connected service receives the content it needs.",
          "The policy says website download clicks, app update checks and the relay keep aggregate counts by date, version, platform or device type, with no IP addresses or cross-click identifiers in the download statistics. The project states the app has no telemetry; the first update check each day adds a fixed marker used to count installs. The Gmail plugin uses an authorization service that temporarily handles Google’s authorization code and does not keep tokens."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements, not audit results. The policy and terms name no company, address or country."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**People who want several AI Bots on their own computer** with approvals they can handle from a phone.",
          "**Developers who use Claude Code or Codex** and want them in one group with other Bots.",
          "**Ollama users** who want a Bot team that can keep model requests on the machine."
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
            Tool: "[OpenClaw](/power-local-llm/openclaw-review)",
            "What it is": "Open-source personal agent that works through chat apps",
            "Choose it when": "you want an assistant reachable from messaging apps"
          },
          {
            Tool: "[Goose](/power-local-llm/goose-review)",
            "What it is": "Open-source agent that works on your computer with extensions",
            "Choose it when": "you want one agent with extension support"
          },
          {
            Tool: "[MindRoom](/power-local-llm/mindroom-review)",
            "What it is": "Open-source agents that live in chat rooms with shared memory",
            "Choose it when": "you want agents inside a chat system"
          }
        ],
        note: "Check current price, licence and platforms on each project’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is PiBot free?",
            a: "The app is open source under Apache-2.0 and the sources state no price or paid tier. You pay your own model provider if you use a cloud model, or use local Ollama models."
          },
          {
            q: "Can it run offline?",
            a: "Per the about page, you can use a local model through Ollama on the desktop, so model requests can stay on your computer. Cloud models, plugins and the relay need internet."
          },
          {
            q: "Are commands sandboxed?",
            a: "Yes, by default per the README. macOS and Linux use a sandbox (Linux needs bubblewrap and socat). On Windows the [guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) describes WSL2 or the native sandbox, which you switch on; without either, PiBot asks more often."
          },
          {
            q: "Who makes PiBot?",
            a: "The site and the repository do not name a company or person, and no country is stated; the privacy policy points to the website issue tracker for contact."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PiBot is an actively updated, open-source Bot team for your own computer, with Ollama support, voice input, phone approvals, notarized Mac installers and an audit log. Weigh that against an unnamed maker, an iPhone app still in beta and terms that call the release still under development. It suits technical users who will approve each risky step; anyone needing documented accountability should wait."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[PiBot site](https://pibot.space/en/), home, about and download pages, read 1 January 2027.",
          "[PiBot privacy policy](https://pibot.space/en/privacy/), last updated 19 November 2026, and [terms](https://pibot.space/en/terms/).",
          "[PiBot repository](https://github.com/pibotspace/PiBot), README and [release 0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), 29 December 2026.",
          "[User guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md), including [approvals](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) and [models](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenClaw Review](/power-local-llm/openclaw-review), a personal agent for chat apps.",
          "[Goose Review](/power-local-llm/goose-review), an open-source agent with extensions.",
          "[MindRoom Review](/power-local-llm/mindroom-review), agents in chat rooms.",
          "[Local AI Software Directory](/directory), more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PiBot Review: Open-Source Team of AI Bots on Your PC",
      description: "PiBot is a free open-source app where several named AI Bots work on your computer, can include Claude Code or Codex, and ask approval on your phone.",
      url: "https://www.promptquorum.com/power-local-llm/pibot-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People who want a team of AI Bots on their own computer with phone approvals"
      },
      about: [
        {
          "@type": "Thing",
          name: "PiBot"
        },
        {
          "@type": "Thing",
          name: "Multi-agent assistant"
        },
        {
          "@type": "Thing",
          name: "Local AI agents"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pibot-review"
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
          name: "PiBot Review",
          item: "https://www.promptquorum.com/power-local-llm/pibot-review"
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
    title: "PiBot im Check: Open-Source-Team aus KI-Bots auf Ihrem PC",
    seoTitle: "PiBot im Check: Open-Source-Team aus KI-Bots auf Ihrem PC",
    intro: "PiBot (Pi Bot) ist eine kostenlose, quelloffene Desktop-App, in der mehrere benannte KI-Bots auf Ihrem Rechner arbeiten, Aufgaben in Gruppenchats weitergeben und auf einem gekoppelten Handy um Freigabe bitten. Beschrieben wird sie auf der [offiziellen Website](https://pibot.space/en/), die keine Firma und keine Person nennt. Laut [README](https://github.com/pibotspace/PiBot#readme) kamen mit Version 0.4.0 Diktat und Sprachgespräche mit Bots hinzu. Befehle laufen laut Projekt standardmäßig in einer Sandbox; unter Windows schalten Sie die Isolation ein ([Anleitung](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot ist eine kostenlose Open-Source-App, in der mehrere KI-Bots auf Ihrem Computer arbeiten, auch Claude Code oder Codex, und per Handy Freigaben holen.",
    twitterDescription: "PiBot ist eine kostenlose Open-Source-App, in der mehrere KI-Bots auf Ihrem Computer arbeiten, auch Claude Code oder Codex, und per Handy Freigaben holen.",
    audience: "Menschen, die mehrere KI-Bots auf dem eigenen Rechner arbeiten lassen wollen und Anforderungen, Befehlsisolation und Datenfluss kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PiBot Rezension",
    targetKeywords: [
      "pibot",
      "pi bot",
      "pibot rezension",
      "multi-bot ki-assistent",
      "lokales ki-agententeam",
      "pibot ollama",
      "ki-agent handy freigabe"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot ist eine kostenlose, quelloffene Desktop-App für macOS, Windows und Linux, in der mehrere benannte KI-Bots auf Ihrem Rechner arbeiten, auch Claude Code oder Codex einbinden und auf einem gekoppelten Handy um Freigabe bitten; sie arbeitet mit lokalen Ollama-Modellen oder Ihren eigenen Anbieter-Schlüsseln.** **Laut Projekt laufen Befehle standardmäßig in einer Sandbox; unter Windows schalten Sie die Isolation über WSL2 oder die Windows-Sandbox ein.**",
    quickAnswerTop: {
      de: {
        question: "Läuft PiBot lokal und sammelt es Daten?",
        answer: "Laut Hersteller läuft das Gehirn auf Ihrem Rechner, und Chats, Gedächtnis und Einstellungen liegen auf Ihren Geräten. Anfragen gehen an den gewählten Modellanbieter, außer Sie nutzen Ollama; laut Richtlinie führen Update-Prüfungen und das offizielle Relay Zählungen in Summe.",
        bullets: [
          "Desktop-Apps für macOS, Windows und Linux; Android-App, Runner und eine iPhone-Beta über TestFlight.",
          "Die App ist kostenlos unter Apache-2.0; Sie zahlen Ihren eigenen Modellanbieter, falls Sie einen nutzen.",
          "Laut Nutzungsbedingungen (16. November 2026) wird die aktuelle Version noch entwickelt und getestet."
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
        label: "Bevor Sie PiBot installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist PiBot?",
        anchor: "what-is-pibot"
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
        label: "PiBot einrichten",
        anchor: "setup"
      },
      {
        label: "Von den Quellen bestätigte Funktionen",
        anchor: "key-features"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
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
            text: "PiBot ist eine kostenlose, quelloffene Desktop-App, in der benannte KI-Bots mit Ihren Dateien und Befehlen arbeiten, Aufgaben untereinander weitergeben und bei riskanten Schritten auf Ihre Freigabe warten."
          },
          {
            type: "plain-terms",
            text: "Sie richten ein Modell ein, legen Bots an, geben ihnen Aufgaben in Chats oder Gruppenplänen und genehmigen oder verweigern sensible Aktionen am Desktop oder auf einem gekoppelten Handy."
          }
        ],
        items: [
          "Pflege: Version 0.4.1 wurde am 29. Dezember 2026 [veröffentlicht](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1).",
          "Agenten: Claude Code, Codex, Cursor (jetzt Grok Build) und OpenCode können laut Versionshinweisen als Bots mitmachen; Modelle sind lokales Ollama oder Ihre eigenen Schlüssel.",
          "Lizenz: Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat PiBot nicht praktisch getestet. Diese Rezension stützt sich auf Website, Repository und Benutzerhandbuch."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie PiBot installieren",
        content: [
          "**Prüfen Sie die Befehlsisolation auf Ihrem System und den Beta-Status, bevor Bots Zugriff auf echte Dateien bekommen.**"
        ],
        items: [
          "Windows: Laut [Anleitung](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) nutzt die Isolation WSL2 oder die native Windows-Sandbox, sobald Sie sie einschalten; ohne sie fragt PiBot vor Befehlen häufiger nach. Laut [Nutzungsbedingungen](https://pibot.space/en/terms/) wird die aktuelle Version noch entwickelt und getestet.",
          "Einschränkung: Die iPhone-App ist eine öffentliche Beta über TestFlight, und die [Download-Seite](https://pibot.space/en/download/) sagt, die Desktop-Installer seien von Apple notarisiert.",
          "Vorsicht: Bots lesen Dateien in den freigegebenen Ordnern und senden den nötigen Kontext an den gewählten Modellanbieter; nutzen Sie Ollama, wenn Prompts auf dem Rechner bleiben sollen. Prüfen Sie die Bedingungen des Anbieters, bevor Sie sich mit einem ChatGPT-Tarif anmelden oder einen Coding-Agenten hinzufügen.",
          "Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [Goose](/de/power-local-llm/goose-review) oder [MindRoom](/de/power-local-llm/mindroom-review), unten verglichen."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "Was ist PiBot?",
        content: [
          "**PiBot ist eine lokal ausgerichtete Multi-Agenten-App: Sie legen benannte Bots an, geben ihnen Arbeit in privaten Chats oder Gruppenplänen und prüfen Fortschritt, Ergebnisse, Dateiänderungen und Aktivitätsprotokolle.** Laut [Info-Seite](https://pibot.space/en/about/) können installierte Coding-Agenten wie Claude Code und Codex als Bots mitmachen, und Werkzeuge folgen Berechtigungsregeln mit Freigabekarten, die auch auf einem gekoppelten Handy erscheinen.",
          "Die Website nennt vier Teile: die Desktop-App, die nach der Modelleinrichtung allein funktioniert; ein Android-Handy oder iPhone zum Starten von Aufgaben und für Freigaben; einen Runner, der Befehle auf einem anderen Rechner ausführt; und einen Dauerbetrieb-Host für einen Linux-Server, Raspberry Pi oder NAS. Eine Browser-Erweiterung lässt Bots im eigenen Browser arbeiten. Wer PiBot herstellt, nennt die Website nicht."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**PiBot ist ein kostenloser Download für Desktop und Android von der Website und GitHub; die iPhone-App ist eine TestFlight-Beta.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So bekommen Sie es": "[PiBot herunterladen](https://pibot.space/en/download/), DMG für Apple Silicon oder Intel, laut Website von Apple notarisiert"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "[PiBot herunterladen](https://pibot.space/en/download/), EXE-Installer"
          },
          {
            Option: "Linux",
            "So bekommen Sie es": "[PiBot herunterladen](https://pibot.space/en/download/), AppImage (x64) oder .deb (amd64)"
          },
          {
            Option: "Android",
            "So bekommen Sie es": "[PiBot herunterladen](https://pibot.space/en/download/), APK-Installer"
          },
          {
            Option: "iPhone",
            "So bekommen Sie es": "[PiBot herunterladen](https://pibot.space/en/download/), öffentliche Beta über TestFlight"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0"
          },
          {
            Option: "Runner und Host",
            "So bekommen Sie es": "[PiBot herunterladen](https://pibot.space/en/download/), Runner-Installer und Linux-Host-Archive"
          }
        ],
        note: "Die neueste Version ist [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) vom 29. Dezember 2026. Laut README sind die Windows-Versionen noch nicht signiert. Die [Datenschutzerklärung](https://pibot.space/en/privacy/) wurde zuletzt am 19. November 2026 aktualisiert."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**PiBot braucht ein unterstütztes Desktop-System und ein Modell zum Verbinden; die Quellen nennen keine Mindest-Hardware.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Desktop",
            "Laut Quellen": "macOS 13 oder neuer (Apple Silicon oder Intel), 64-Bit-Windows 10 / 11 oder 64-Bit-x86-Linux"
          },
          {
            Punkt: "Modelle",
            "Laut Quellen": "Lokales Ollama, OpenRouter oder eigene API-Schlüssel"
          },
          {
            Punkt: "Handy",
            "Laut Quellen": "Android-APK oder iPhone-TestFlight-Beta, mit der Desktop-App gekoppelt"
          },
          {
            Punkt: "Befehlsisolation",
            "Laut Quellen": "Windows: WSL2 oder native Sandbox, einzuschalten; Linux: bubblewrap, socat"
          },
          {
            Punkt: "Dauerbetrieb-Host",
            "Laut Quellen": "64-Bit-Linux-Gerät, x64 oder ARM64, etwa NAS oder Raspberry Pi"
          },
          {
            Punkt: "Internet",
            "Laut Quellen": "Für Cloud-Modelle, Plugins, Updates und das Relay; mit Ollama allein nicht nötig"
          }
        ],
        note: "Die Hardware-Anforderungen hängen vom gewählten lokalen Modell ab; die Quellen nennen für PiBot selbst keine Mindestwerte."
      },
      setup: {
        id: "setup",
        title: "PiBot einrichten",
        content: [
          "**Die Reihenfolge folgt der [Anleitung zum Einstieg](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md).**"
        ],
        numberedItems: [
          "Das Installationspaket von der [Download-Seite](https://pibot.space/en/download/) laden.",
          "Unter macOS die App nach Programme ziehen; unter Windows den Installer starten; unter Ubuntu oder Debian das .deb installieren.",
          "PiBot öffnen und ein Modell wählen: OpenRouter, ChatGPT-Tarif, lokales Ollama oder eigener API-Schlüssel.",
          "Einen Bot für die gewünschte Rolle einladen und nur die gewünschten Systemrechte erteilen.",
          "Unter Windows die Befehlsisolation einschalten, wenn gefragt; unter Linux prüfen, ob bubblewrap und socat installiert sind.",
          "Optional: Android-Handy oder iPhone koppeln, um Aufgaben zu starten und Aktionen freizugeben."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Laut Website, README und Versionshinweisen des Projekts.**"
        ],
        items: [
          "**Bot-Teams.** Benannte Bots arbeiten in privaten Chats oder Gruppenplänen und geben Aufgaben weiter; Sie prüfen Fortschritt, Ergebnisse, Dateiänderungen und Aktivitätsprotokolle.",
          "**Coding-Agenten als Bots.** Claude Code, Codex, Cursor (jetzt Grok Build) und OpenCode können laut Versionshinweisen mitmachen und laufen unter denselben Freigabekarten in der Sandbox von PiBot.",
          "**Sprache.** In den Chat diktieren oder mit einem arbeitenden Bot sprechen; laut Versionshinweisen bleibt das Audio auf Ihrem Rechner. Die Sprachmodelle werden separat geladen.",
          "**Handy und Runner.** Koppeln Sie ein Android-Handy oder iPhone, um Aufgaben zu starten und Aktionen freizugeben; ein Runner führt Befehle auf einem anderen Rechner aus und liefert Ausgabe, nicht den Ordner.",
          "**Freigaben und Protokoll.** Jeder Werkzeugaufruf läuft über eine Richtlinien-Engine; Freigaben, Befehle und alles Ausgehende werden protokolliert, und Senden, Bezahlen und endgültiges Löschen fragen immer nach.",
          "**Modelle.** Lokale Modelle über Ollama, OpenRouter oder eigene Schlüssel; ein Online-Anbieter erhält den Kontext, den eine Anfrage braucht.",
          "**Browser-Erweiterung.** Erweiterungen für Chrome, Edge, Brave und Firefox lassen Bots in einer eigenen Tab-Gruppe arbeiten und fragen vor dem Absenden eines Formulars."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Die [Modell-Anleitung](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) nennt Ollama, LM Studio, oMLX (Apple Silicon) und vLLM.**"
        ],
        items: [
          "Anfragen an einen lokalen Endpunkt bleiben laut Anleitung auf Ihrem Rechner; Websuche und verbundene Apps gehen weiterhin online.",
          "Damit auch Hilfsanfragen lokal bleiben, das Zusatzmodell dem lokalen Hauptmodell folgen lassen oder ein lokales wählen.",
          "Jedes OpenAI-kompatible Gateway lässt sich als eigener Anbieter hinzufügen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Code und Review.** Claude Code oder Codex ändern den Code, ein anderer Bot führt die Tests aus.",
          "**Dateien.** Ein Bot fasst PDFs in einem freigegebenen Ordner zusammen; laut Website lassen sich Änderungen zurücknehmen.",
          "**Schnellfrage.** Mit Option+Leertaste (Alt+Leertaste unter Windows und Linux) aus jeder App einen Bot fragen.",
          "**Routinen.** Aufgaben planen oder durch Ordneränderungen auslösen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Windows SmartScreen hält den Installer auf.** Laut README „Weitere Informationen“, dann „Trotzdem ausführen“; prüfen Sie, dass der Download von der offiziellen Website stammt.",
          "**Computersteuerung unter Wayland erwarten.** Unter Linux ist eine X11-Sitzung nötig.",
          "**Den Sprachdialog neben anderen Personen oder Videos offen lassen.** Laut Versionshinweisen unterscheidet er Sprecher nicht und kann deren Worte als Anweisung werten.",
          "**Eine Aufgabe durch Mausbewegung stoppen wollen.** „Stop“ verwenden; laut Versionshinweisen läuft sie sonst womöglich weiter.",
          "**Den Bildschirm unbedacht anhängen.** Die Schnellfrage erfasst alle gerade sichtbaren Fenster und Benachrichtigungen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzerklärung](https://pibot.space/en/privacy/) läuft das Gehirn von PiBot auf Ihrem Rechner, und Unterhaltungen, Einstellungen, Gedächtnis und Aktivitätsprotokolle liegen standardmäßig auf Ihren Geräten.** Handys und Runner nutzen Ende-zu-Ende-verschlüsselte Verbindungen, und das offizielle Relay leitet nur Verschlüsseltes weiter. Mit einem lokalen Modell können Anfragen auf Ihrem Rechner bleiben; ein Cloud-Modell oder ein verbundener Dienst erhält den nötigen Inhalt.",
          "Laut Richtlinie führen Download-Klicks der Website, Update-Prüfungen der App und das Relay Summenzählungen nach Datum, Version, Plattform oder Gerätetyp, ohne IP-Adressen oder klickübergreifende Kennungen in den Download-Statistiken. Laut Projekt hat die App keine Telemetrie; die erste Update-Prüfung des Tages enthält eine feste Markierung zum Zählen der Installationen. Das Gmail-Plugin nutzt einen Autorisierungsdienst, der Googles Autorisierungscode kurz verarbeitet und keine Token speichert."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Herstellers, keine Prüfergebnisse. Richtlinie und Bedingungen nennen weder Firma noch Adresse noch Land."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Menschen, die mehrere KI-Bots auf dem eigenen Rechner wollen**, mit Freigaben, die sich vom Handy erledigen lassen.",
          "**Entwickler, die Claude Code oder Codex nutzen** und sie mit anderen Bots in einer Gruppe haben möchten.",
          "**Ollama-Nutzer**, die ein Bot-Team wollen, das Modellanfragen auf dem Rechner halten kann."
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
            Werkzeug: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Was es ist": "Quelloffener persönlicher Agent über Chat-Apps",
            "Wählen Sie es, wenn": "Sie einen Assistenten über Messenger-Apps wollen"
          },
          {
            Werkzeug: "[Goose](/de/power-local-llm/goose-review)",
            "Was es ist": "Quelloffener Agent mit Erweiterungen auf Ihrem Rechner",
            "Wählen Sie es, wenn": "Sie einen Agenten mit Erweiterungs-Unterstützung wollen"
          },
          {
            Werkzeug: "[MindRoom](/de/power-local-llm/mindroom-review)",
            "Was es ist": "Quelloffene Agenten in Chaträumen mit gemeinsamem Gedächtnis",
            "Wählen Sie es, wenn": "Sie Agenten innerhalb eines Chatsystems wollen"
          }
        ],
        note: "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist PiBot kostenlos?",
            a: "Die App ist quelloffen unter Apache-2.0, und die Quellen nennen weder Preis noch Bezahltarif. Sie zahlen Ihren eigenen Modellanbieter, wenn Sie ein Cloud-Modell nutzen, oder verwenden lokale Ollama-Modelle."
          },
          {
            q: "Läuft es offline?",
            a: "Laut Info-Seite können Sie am Desktop ein lokales Modell über Ollama nutzen, sodass Modellanfragen auf Ihrem Rechner bleiben können. Cloud-Modelle, Plugins und das Relay brauchen Internet."
          },
          {
            q: "Laufen Befehle in einer Sandbox?",
            a: "Ja, laut README standardmäßig. macOS und Linux nutzen eine Sandbox (Linux braucht bubblewrap und socat). Für Windows beschreibt die [Anleitung](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) WSL2 oder die native Sandbox, die Sie einschalten; ohne beides fragt PiBot häufiger nach."
          },
          {
            q: "Wer steckt hinter PiBot?",
            a: "Weder Website noch Repository nennen Firma oder Person, und ein Land wird nicht angegeben; die Datenschutzerklärung verweist für Kontakt auf den Issue-Tracker der Website."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "PiBot ist ein aktiv gepflegtes, quelloffenes Bot-Team für den eigenen Rechner mit Ollama-Unterstützung, Spracheingabe, Handy-Freigaben, notarisierten Mac-Installern und Aktivitätsprotokoll. Abzuwägen sind der unbenannte Hersteller, die noch als Beta laufende iPhone-App und Bedingungen, die die Version noch in Entwicklung nennen. Geeignet für technische Nutzer, die jeden riskanten Schritt freigeben; wer dokumentierte Verantwortlichkeit braucht, sollte warten."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[PiBot-Website](https://pibot.space/en/), Start-, Info- und Download-Seite, gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://pibot.space/en/privacy/), Stand 19. November 2026, und [Nutzungsbedingungen](https://pibot.space/en/terms/).",
          "[PiBot-Repository](https://github.com/pibotspace/PiBot), README und [Release 0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), 29. Dezember 2026.",
          "[Benutzerhandbuch](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md), auch zu [Freigaben](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) und [Modellen](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenClaw Rezension](/de/power-local-llm/openclaw-review), ein persönlicher Agent für Chat-Apps.",
          "[Goose Rezension](/de/power-local-llm/goose-review), ein quelloffener Agent mit Erweiterungen.",
          "[MindRoom Rezension](/de/power-local-llm/mindroom-review), Agenten in Chaträumen.",
          "[Verzeichnis lokaler KI-Software](/de/directory), weitere lokale KI-Werkzeuge."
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
    title: "PiBot: un equipo de bots de IA de código abierto en tu PC",
    seoTitle: "PiBot: un equipo de bots de IA de código abierto en tu PC",
    intro: "PiBot (Pi Bot) es una app de escritorio gratuita y de código abierto donde varios bots de IA con nombre trabajan en tu equipo, se pasan tareas en chats de grupo y piden tu aprobación en un móvil emparejado. Se describe en su [sitio oficial](https://pibot.space/en/), que no nombra empresa ni autor. Según el [README](https://github.com/pibotspace/PiBot#readme), la versión 0.4.0 añadió dictado y conversación por voz con los bots. Según el proyecto, los comandos se ejecutan en un entorno aislado por defecto; en Windows activas el aislamiento ([guía](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot es una app gratuita de código abierto donde varios bots de IA trabajan en tu ordenador, con Claude Code o Codex, y piden aprobación en el móvil.",
    twitterDescription: "PiBot es una app gratuita de código abierto donde varios bots de IA trabajan en tu ordenador, con Claude Code o Codex, y piden aprobación en el móvil.",
    audience: "Quienes quieren varios bots de IA trabajando en su equipo y necesitan conocer los requisitos, el aislamiento de comandos y qué datos salen.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de PiBot",
    targetKeywords: [
      "pibot",
      "pi bot",
      "reseña pibot",
      "asistente de ia multibot",
      "equipo de agentes de ia local",
      "pibot ollama",
      "agente de ia aprobaciones móvil"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot es una app de escritorio gratuita y de código abierto para macOS, Windows y Linux en la que varios bots de IA con nombre trabajan en tu equipo, pueden incluir Claude Code o Codex y piden aprobación en un móvil emparejado; funciona con modelos locales de Ollama o tus propias claves de proveedor.** **Según el proyecto, los comandos se ejecutan por defecto en un entorno aislado; en Windows activas el aislamiento mediante WSL2 o el sandbox de Windows.**",
    quickAnswerTop: {
      es: {
        question: "¿PiBot se ejecuta en local y recopila datos?",
        answer: "Según el creador, el cerebro funciona en tu equipo y los chats, la memoria y los ajustes se guardan en tus dispositivos. Las solicitudes van al proveedor de modelos que elijas, salvo que uses Ollama; según la política, las comprobaciones de actualización y el relay oficial guardan recuentos agregados.",
        bullets: [
          "Apps de escritorio para macOS, Windows y Linux; app de Android, runner y una beta de iPhone en TestFlight.",
          "La app es gratuita bajo Apache-2.0; pagas a tu propio proveedor de modelos, si usas uno.",
          "Los términos (16 de noviembre de 2026) dicen que la versión actual sigue en desarrollo y pruebas."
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
        label: "Antes de instalar PiBot",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es PiBot?",
        anchor: "what-is-pibot"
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
        label: "Cómo configurar PiBot",
        anchor: "setup"
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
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
            text: "PiBot es una app de escritorio gratuita y de código abierto en la que bots de IA con nombre trabajan con tus archivos y comandos, se pasan trabajo entre sí y esperan tu aprobación en los pasos arriesgados."
          },
          {
            type: "plain-terms",
            text: "Configuras un modelo, creas bots, les das tareas en chats o planes de grupo, y apruebas o rechazas las acciones sensibles en el escritorio o en un móvil emparejado."
          }
        ],
        items: [
          "Mantenimiento: la versión 0.4.1 se [publicó](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) el 29 de diciembre de 2026.",
          "Agentes: Claude Code, Codex, Cursor (ahora Grok Build) y OpenCode pueden unirse como bots, según las notas de versión; los modelos pueden ser Ollama local o tus propias claves.",
          "Licencia: Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado PiBot de primera mano. Esta reseña se basa en el sitio, el repositorio y la guía de usuario de PiBot."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar PiBot",
        content: [
          "**Comprueba el aislamiento de comandos en tu sistema y el estado beta antes de dar a los bots acceso a archivos reales.**"
        ],
        items: [
          "Windows: según la [guía](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows), el aislamiento usa WSL2 o el sandbox nativo de Windows cuando lo activas; sin él, PiBot pregunta más a menudo antes de ejecutar comandos. Los [términos](https://pibot.space/en/terms/) dicen que la versión actual sigue en desarrollo y pruebas.",
          "Límite: la app de iPhone es una beta pública en TestFlight, y la [página de descarga](https://pibot.space/en/download/) dice que los instaladores de escritorio están notarizados por Apple.",
          "Cuidado: los bots leen los archivos de las carpetas que permites y envían el contexto necesario al proveedor de modelos elegido; usa Ollama si los prompts deben quedarse en el equipo. Revisa los términos de tu proveedor antes de iniciar sesión con un plan ChatGPT o añadir un agente de código.",
          "Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [Goose](/es/power-local-llm/goose-review) o [MindRoom](/es/power-local-llm/mindroom-review), comparadas abajo."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "¿Qué es PiBot?",
        content: [
          "**PiBot es una app multiagente centrada en lo local: creas bots con nombre, les das trabajo en chats privados o planes de grupo y revisas su progreso, entregables, cambios de archivos y registros de actividad.** Según la [página de información](https://pibot.space/en/about/), los agentes de programación instalados, como Claude Code y Codex, pueden unirse como bots, y las herramientas siguen reglas de permisos con tarjetas de aprobación que también aparecen en un móvil emparejado.",
          "El sitio describe cuatro partes: la app de escritorio, que funciona sola una vez configurado un modelo; un móvil Android o iPhone para iniciar tareas y gestionar aprobaciones; un Runner que ejecuta comandos en otra máquina; y un host siempre activo para un servidor Linux, Raspberry Pi o NAS. Una extensión de navegador permite que los bots trabajen en tu propio navegador. El sitio no nombra quién hace PiBot."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**PiBot se descarga gratis para escritorio y Android desde su sitio y GitHub; la app de iPhone es una beta en TestFlight.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[Descargar PiBot](https://pibot.space/en/download/), DMG para Apple Silicon o Intel, notarizado por Apple según el sitio"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Descargar PiBot](https://pibot.space/en/download/), instalador EXE"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[Descargar PiBot](https://pibot.space/en/download/), AppImage (x64) o .deb (amd64)"
          },
          {
            "Opción": "Android",
            "Cómo obtenerlo": "[Descargar PiBot](https://pibot.space/en/download/), instalador APK"
          },
          {
            "Opción": "iPhone",
            "Cómo obtenerlo": "[Descargar PiBot](https://pibot.space/en/download/), beta pública vía TestFlight"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0"
          },
          {
            "Opción": "Runner y host",
            "Cómo obtenerlo": "[Descargar PiBot](https://pibot.space/en/download/), instaladores de runner y archivos del host residente de Linux"
          }
        ],
        note: "La última versión es la [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), del 29 de diciembre de 2026. Según el README, las versiones de Windows aún no están firmadas. La [política de privacidad](https://pibot.space/en/privacy/) se actualizó el 19 de noviembre de 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**PiBot necesita un sistema de escritorio compatible y un modelo que conectar; las fuentes no indican hardware mínimo.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Escritorio",
            "Según las fuentes": "macOS 13 o posterior (Apple silicon o Intel), Windows 10 / 11 de 64 bits o Linux x86 de 64 bits"
          },
          {
            Elemento: "Modelos",
            "Según las fuentes": "Ollama local, OpenRouter o tus propias claves de API"
          },
          {
            Elemento: "Móvil",
            "Según las fuentes": "APK de Android o beta de iPhone en TestFlight, emparejado con la app de escritorio"
          },
          {
            Elemento: "Aislamiento de comandos",
            "Según las fuentes": "Windows: WSL2 o sandbox nativo, activado; Linux: bubblewrap, socat"
          },
          {
            Elemento: "Host siempre activo",
            "Según las fuentes": "Dispositivo Linux de 64 bits, x64 o ARM64, como un NAS o una Raspberry Pi"
          },
          {
            Elemento: "Internet",
            "Según las fuentes": "Para modelos en la nube, plugins, actualizaciones y el relay; no hace falta solo con Ollama"
          }
        ],
        note: "Los requisitos de hardware dependen del modelo local que elijas; las fuentes no indican un mínimo para PiBot en sí."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar PiBot",
        content: [
          "**El orden sigue la [guía de inicio](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md).**"
        ],
        numberedItems: [
          "Descarga el instalador desde la [página de descargas](https://pibot.space/en/download/).",
          "En macOS arrastra la app a Aplicaciones; en Windows ejecuta el instalador; en Ubuntu o Debian instala el .deb.",
          "Abre PiBot y elige un modelo: OpenRouter, plan ChatGPT, Ollama local o tu clave API.",
          "Invita a un bot para el papel que necesites y concede solo los permisos que quieras.",
          "En Windows, activa el aislamiento cuando se pida; en Linux comprueba que bubblewrap y socat están instalados.",
          "Opcional: empareja un móvil Android o un iPhone para lanzar tareas y aprobar acciones."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Según el sitio, el README y las notas de versión del proyecto.**"
        ],
        items: [
          "**Equipos de bots.** Bots con nombre trabajan en chats privados o planes de grupo y se pasan tareas; revisas progreso, entregables, cambios de archivos y registros de actividad.",
          "**Agentes de programación como bots.** Claude Code, Codex, Cursor (ahora Grok Build) y OpenCode pueden unirse y se ejecutan en el sandbox de PiBot con las mismas tarjetas de aprobación, según las notas de versión.",
          "**Voz.** Dicta en el chat o habla con un bot mientras trabaja; según las notas de versión, el audio se queda en tu equipo. Los modelos de voz se descargan aparte.",
          "**Móvil y runner.** Empareja un Android o iPhone para iniciar tareas y aprobar acciones; un Runner ejecuta comandos en otra máquina y devuelve la salida, no la carpeta.",
          "**Aprobaciones y auditoría.** Cada llamada a una herramienta pasa por un motor de políticas; aprobaciones, comandos y todo lo que sale se registran, y enviar, gastar y borrar de forma permanente siempre preguntan.",
          "**Modelos.** Modelos locales con Ollama, OpenRouter o tus propias claves; un proveedor en línea recibe el contexto que necesita la solicitud.",
          "**Extensión de navegador.** Extensiones para Chrome, Edge, Brave y Firefox dejan que los bots trabajen en un grupo de pestañas dedicado y preguntan antes de enviar un formulario."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**La [guía de modelos](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) nombra Ollama, LM Studio, oMLX (Apple silicon) y vLLM.**"
        ],
        items: [
          "Según la guía, las peticiones a un punto local se quedan en tu equipo; la búsqueda web y las apps conectadas siguen saliendo a internet.",
          "Para que las peticiones auxiliares también sean locales, haz que el modelo auxiliar siga al principal local o elige uno local.",
          "Cualquier pasarela compatible con OpenAI se puede añadir como proveedor propio."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Código y revisión.** Claude Code o Codex cambian el código y otro bot ejecuta las pruebas.",
          "**Archivos.** Un bot resume los PDF de una carpeta permitida; según el sitio, los cambios se pueden revertir.",
          "**Consulta rápida.** Opción+Espacio (Alt+Espacio en Windows y Linux) para preguntar a un bot desde cualquier app.",
          "**Rutinas.** Programa una tarea o actívala con un cambio en una carpeta."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Windows SmartScreen frena el instalador.** El README indica «Más información» y «Ejecutar de todas formas»; comprueba que lo descargaste del sitio oficial.",
          "**Esperar control del ordenador en Wayland.** En Linux hace falta una sesión X11.",
          "**Dejar la conversación por voz abierta junto a otras personas o vídeos.** Según las notas de versión, no distingue hablantes y puede tomar sus palabras como órdenes.",
          "**Mover el ratón para parar una tarea.** Usa «Stop»; según las notas de versión, puede seguir ejecutándose.",
          "**Adjuntar la pantalla sin mirar.** La consulta rápida captura todas las ventanas y notificaciones visibles en ese momento."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la [política de privacidad](https://pibot.space/en/privacy/), el cerebro de PiBot funciona en tu equipo y las conversaciones, ajustes, memorias y registros de actividad se guardan por defecto en tus dispositivos.** Los móviles y runners usan conexiones cifradas de extremo a extremo, y el relay oficial solo reenvía datos cifrados. Con un modelo local las solicitudes pueden quedarse en tu equipo; un modelo en la nube o un servicio conectado recibe el contenido necesario.",
          "La política dice que los clics de descarga del sitio, las comprobaciones de actualización y el relé guardan recuentos agregados por fecha, versión, plataforma o tipo de dispositivo, sin direcciones IP ni identificadores entre clics en las estadísticas de descarga. El proyecto afirma que la app no tiene telemetría; la primera comprobación de actualización de cada día añade una marca fija para contar instalaciones. El plugin de Gmail usa un servicio de autorización que gestiona brevemente el código de Google y no guarda tokens."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor, no resultados de auditoría. La política y los términos no nombran empresa, dirección ni país."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Personas que quieren varios bots de IA en su propio equipo** con aprobaciones que puedan gestionar desde el móvil.",
          "**Desarrolladores que usan Claude Code o Codex** y los quieren en un grupo con otros bots.",
          "**Usuarios de Ollama** que quieren un equipo de bots que pueda mantener las solicitudes de modelo en el equipo."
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
            Herramienta: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Qué es": "Agente personal de código abierto que funciona por apps de chat",
            "Elígela cuando": "quieres un asistente accesible desde apps de mensajería"
          },
          {
            Herramienta: "[Goose](/es/power-local-llm/goose-review)",
            "Qué es": "Agente de código abierto con extensiones que trabaja en tu equipo",
            "Elígela cuando": "quieres un agente con soporte de extensiones"
          },
          {
            Herramienta: "[MindRoom](/es/power-local-llm/mindroom-review)",
            "Qué es": "Agentes de código abierto que viven en salas de chat con memoria compartida",
            "Elígela cuando": "quieres agentes dentro de un sistema de chat"
          }
        ],
        note: "Comprueba precio, licencia y plataformas en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿PiBot es gratis?",
            a: "La app es de código abierto bajo Apache-2.0 y las fuentes no indican precio ni plan de pago. Pagas a tu propio proveedor de modelos si usas un modelo en la nube, o usas modelos locales de Ollama."
          },
          {
            q: "¿Funciona sin conexión?",
            a: "Según la página de información, en el escritorio puedes usar un modelo local con Ollama, de modo que las solicitudes de modelo pueden quedarse en tu equipo. Los modelos en la nube, los plugins y el relay necesitan internet."
          },
          {
            q: "¿Los comandos se ejecutan en un sandbox?",
            a: "Sí, por defecto según el README. macOS y Linux usan un entorno aislado (Linux necesita bubblewrap y socat). Para Windows, la [guía](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) describe WSL2 o el sandbox nativo, que debes activar; sin ninguno, PiBot pregunta más a menudo."
          },
          {
            q: "¿Quién hace PiBot?",
            a: "Ni el sitio ni el repositorio nombran empresa o persona, y no se indica ningún país; la política de privacidad remite al gestor de issues del sitio para contactar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "PiBot es un equipo de bots de código abierto y actualizado activamente para tu equipo, con Ollama, entrada por voz, aprobaciones desde el móvil, instaladores de Mac notarizados y registro de auditoría. En contra: autor sin nombre, app de iPhone aún en beta y términos que dicen que la versión sigue en desarrollo. Encaja con usuarios técnicos que aprueben cada paso delicado; quien necesite responsabilidad documentada puede esperar."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de PiBot](https://pibot.space/en/), páginas de inicio, información y descarga, leídas el 1 de enero de 2027.",
          "[Política de privacidad](https://pibot.space/en/privacy/), del 19 de noviembre de 2026, y [términos](https://pibot.space/en/terms/).",
          "[Repositorio de PiBot](https://github.com/pibotspace/PiBot), README y [versión 0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), 29 de diciembre de 2026.",
          "[Guía de usuario](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md), incluidas [aprobaciones](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) y [modelos](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review), un agente personal para apps de chat.",
          "[Reseña de Goose](/es/power-local-llm/goose-review), un agente de código abierto con extensiones.",
          "[Reseña de MindRoom](/es/power-local-llm/mindroom-review), agentes en salas de chat.",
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
    title: "PiBot : une équipe de bots IA open source sur votre PC",
    seoTitle: "PiBot : une équipe de bots IA open source sur votre PC",
    intro: "PiBot (Pi Bot) est une application de bureau gratuite et open source où plusieurs bots IA nommés travaillent sur votre ordinateur, se passent des tâches dans des discussions de groupe et demandent votre accord sur un téléphone jumelé. Elle est décrite sur son [site officiel](https://pibot.space/en/), qui ne nomme ni société ni auteur. Selon le [README](https://github.com/pibotspace/PiBot#readme), la version 0.4.0 a ajouté la dictée et la conversation vocale avec les bots. Selon le projet, les commandes s’exécutent dans un bac à sable par défaut ; sous Windows, vous activez l’isolation ([guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot est une appli open source gratuite où plusieurs bots IA travaillent sur votre PC, avec Claude Code ou Codex, et demandent l’accord sur mobile.",
    twitterDescription: "PiBot est une appli open source gratuite où plusieurs bots IA travaillent sur votre PC, avec Claude Code ou Codex, et demandent l’accord sur mobile.",
    audience: "Les personnes qui veulent faire travailler plusieurs bots IA sur leur ordinateur et connaître la configuration requise, l’isolation des commandes et les flux de données.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis PiBot",
    targetKeywords: [
      "pibot",
      "pi bot",
      "avis pibot",
      "assistant ia multi-bots",
      "équipe d'agents ia locale",
      "pibot ollama",
      "agent ia approbation téléphone"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot est une application de bureau gratuite et open source pour macOS, Windows et Linux où plusieurs bots IA nommés travaillent sur votre ordinateur, peuvent inclure Claude Code ou Codex et demandent votre accord sur un téléphone jumelé ; elle fonctionne avec des modèles Ollama locaux ou vos propres clés de fournisseur.** **Selon le projet, les commandes s’exécutent par défaut dans un bac à sable ; sous Windows, vous activez l’isolation via WSL2 ou le bac à sable Windows.**",
    quickAnswerTop: {
      fr: {
        question: "PiBot fonctionne-t-il en local et collecte-t-il des données ?",
        answer: "Selon le créateur, le cerveau tourne sur votre ordinateur et les conversations, la mémoire et les réglages sont stockés sur vos appareils. Les requêtes vont au fournisseur de modèles choisi, sauf avec Ollama ; selon la politique, les vérifications de mise à jour et le relais officiel conservent des comptages agrégés.",
        bullets: [
          "Applications de bureau pour macOS, Windows et Linux ; application Android, runner et bêta iPhone via TestFlight.",
          "L'application est gratuite sous Apache-2.0 ; vous payez votre propre fournisseur de modèles, si vous en utilisez un.",
          "Les conditions (16 novembre 2026) indiquent que la version actuelle est encore en développement et en test."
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
        label: "Avant d'installer PiBot",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que PiBot ?",
        anchor: "what-is-pibot"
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
        label: "Installer PiBot",
        anchor: "setup"
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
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
            text: "PiBot est une application de bureau gratuite et open source où des bots IA nommés travaillent sur vos fichiers et commandes, se transmettent du travail et attendent votre accord pour les étapes risquées."
          },
          {
            type: "plain-terms",
            text: "Vous configurez un modèle, créez des bots, leur donnez des tâches dans des discussions ou des plans de groupe, puis approuvez ou refusez les actions sensibles sur le bureau ou sur un téléphone jumelé."
          }
        ],
        items: [
          "Maintenance : la version 0.4.1 a été [publiée](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) le 29 décembre 2026.",
          "Agents : Claude Code, Codex, Cursor (désormais Grok Build) et OpenCode peuvent rejoindre comme bots, selon les notes de version ; les modèles peuvent être Ollama en local ou vos propres clés.",
          "Licence : Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé PiBot en main propre. Cet avis s’appuie sur le site, le dépôt et le guide utilisateur de PiBot."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer PiBot",
        content: [
          "**Vérifiez l’isolation des commandes sur votre système et le statut bêta avant de donner aux bots accès à de vrais fichiers.**"
        ],
        items: [
          "Windows : selon le [guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows), l’isolation utilise WSL2 ou le bac à sable natif de Windows une fois activée ; sans elle, PiBot demande plus souvent avant d’exécuter une commande. Les [conditions](https://pibot.space/en/terms/) indiquent que la version actuelle est encore en développement et en test.",
          "Limite : l'application iPhone est une bêta publique sur TestFlight, et la [page de téléchargement](https://pibot.space/en/download/) dit que les installateurs de bureau sont notarisés par Apple.",
          "Prudence : les bots lisent les fichiers des dossiers autorisés et envoient le contexte nécessaire au fournisseur de modèle choisi ; utilisez Ollama si les prompts doivent rester sur la machine. Vérifiez les conditions de votre fournisseur avant de vous connecter avec un forfait ChatGPT ou d’ajouter un agent de code.",
          "Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [Goose](/fr/power-local-llm/goose-review) ou [MindRoom](/fr/power-local-llm/mindroom-review), comparés ci-dessous."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "Qu'est-ce que PiBot ?",
        content: [
          "**PiBot est une application multi-agents orientée local : vous créez des bots nommés, leur confiez du travail dans des discussions privées ou des plans de groupe, et suivez leur progression, livrables, modifications de fichiers et journaux d'activité.** Selon la [page À propos](https://pibot.space/en/about/), des agents de code installés comme Claude Code et Codex peuvent rejoindre comme bots, et les outils suivent des règles d'autorisation avec des cartes d'approbation qui apparaissent aussi sur un téléphone jumelé.",
          "Le site décrit quatre éléments : l'application de bureau, qui fonctionne seule une fois un modèle configuré ; un téléphone Android ou un iPhone pour lancer des tâches et gérer les approbations ; un Runner qui exécute des commandes sur une autre machine ; et un hôte toujours actif pour un serveur Linux, un Raspberry Pi ou un NAS. Une extension de navigateur permet aux bots de travailler dans votre propre navigateur. Le site ne dit pas qui fabrique PiBot."
        ]
      },
      getIt: {
        id: "get-it",
        title: "L'obtenir",
        content: [
          "**PiBot se télécharge gratuitement pour le bureau et Android depuis son site et GitHub ; l'application iPhone est une bêta TestFlight.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l'obtenir": "[Télécharger PiBot](https://pibot.space/en/download/), DMG pour Apple Silicon ou Intel, notarisé par Apple selon le site"
          },
          {
            Option: "Windows",
            "Comment l'obtenir": "[Télécharger PiBot](https://pibot.space/en/download/), installateur EXE"
          },
          {
            Option: "Linux",
            "Comment l'obtenir": "[Télécharger PiBot](https://pibot.space/en/download/), AppImage (x64) ou .deb (amd64)"
          },
          {
            Option: "Android",
            "Comment l'obtenir": "[Télécharger PiBot](https://pibot.space/en/download/), installateur APK"
          },
          {
            Option: "iPhone",
            "Comment l'obtenir": "[Télécharger PiBot](https://pibot.space/en/download/), bêta publique via TestFlight"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0"
          },
          {
            Option: "Runner et hôte",
            "Comment l'obtenir": "[Télécharger PiBot](https://pibot.space/en/download/), installateurs du runner et archives de l'hôte résident Linux"
          }
        ],
        note: "La dernière version est la [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) du 29 décembre 2026. Selon le README, les versions Windows ne sont pas encore signées. La [politique de confidentialité](https://pibot.space/en/privacy/) date du 19 novembre 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**PiBot exige un système de bureau pris en charge et un modèle à connecter ; les sources n'indiquent aucun matériel minimal.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Bureau",
            "Selon les sources": "macOS 13 ou plus (Apple silicon ou Intel), Windows 10 / 11 64 bits ou Linux x86 64 bits"
          },
          {
            "Élément": "Modèles",
            "Selon les sources": "Ollama local, OpenRouter ou vos propres clés d'API"
          },
          {
            "Élément": "Téléphone",
            "Selon les sources": "APK Android ou bêta iPhone TestFlight, jumelé à l'application de bureau"
          },
          {
            "Élément": "Isolation des commandes",
            "Selon les sources": "Windows : WSL2 ou bac à sable natif, à activer ; Linux : bubblewrap, socat"
          },
          {
            "Élément": "Hôte toujours actif",
            "Selon les sources": "Appareil Linux 64 bits, x64 ou ARM64, comme un NAS ou un Raspberry Pi"
          },
          {
            "Élément": "Internet",
            "Selon les sources": "Pour les modèles cloud, plugins, mises à jour et le relais ; inutile avec Ollama seul"
          }
        ],
        note: "La configuration matérielle dépend du modèle local choisi ; les sources n'indiquent aucun minimum pour PiBot lui-même."
      },
      setup: {
        id: "setup",
        title: "Installer PiBot",
        content: [
          "**L’ordre suit le [guide de démarrage](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md).**"
        ],
        numberedItems: [
          "Téléchargez l’installeur sur la [page de téléchargement](https://pibot.space/en/download/).",
          "Sous macOS, glissez l’application dans Applications ; sous Windows, lancez l’installeur ; sous Ubuntu ou Debian, installez le .deb.",
          "Ouvrez PiBot et choisissez un modèle : OpenRouter, forfait ChatGPT, Ollama local ou votre clé d’API.",
          "Invitez un bot pour le rôle voulu et n’accordez que les autorisations souhaitées.",
          "Sous Windows, activez l’isolation quand elle est proposée ; sous Linux, vérifiez que bubblewrap et socat sont installés.",
          "Facultatif : jumelez un téléphone Android ou un iPhone pour lancer des tâches et approuver."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités",
        content: [
          "**D’après le site, le README et les notes de version du projet.**"
        ],
        items: [
          "**Équipes de bots.** Des bots nommés travaillent dans des discussions privées ou des plans de groupe et se transmettent des tâches ; vous suivez progression, livrables, modifications de fichiers et journaux d'activité.",
          "**Agents de code comme bots.** Claude Code, Codex, Cursor (désormais Grok Build) et OpenCode peuvent rejoindre et s'exécutent dans le bac à sable de PiBot avec les mêmes cartes d'approbation, selon les notes de version.",
          "**Voix.** Dictez dans la discussion ou parlez à un bot pendant qu’il travaille ; selon les notes de version, l’audio reste sur votre ordinateur. Les modèles vocaux se téléchargent à part.",
          "**Téléphone et runner.** Jumelez un téléphone Android ou un iPhone pour lancer des tâches et approuver des actions ; un Runner exécute des commandes sur une autre machine et renvoie la sortie, pas le dossier.",
          "**Approbations et audit.** Chaque appel d'outil passe par un moteur de politiques ; approbations, commandes et tout ce qui sort sont consignés, et envoyer, dépenser et supprimer définitivement demandent toujours confirmation.",
          "**Modèles.** Modèles locaux via Ollama, OpenRouter ou vos propres clés ; un fournisseur en ligne reçoit le contexte dont une requête a besoin.",
          "**Extension de navigateur.** Des extensions pour Chrome, Edge, Brave et Firefox laissent les bots travailler dans un groupe d'onglets dédié et demandent avant d'envoyer un formulaire."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Le [guide des modèles](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) cite Ollama, LM Studio, oMLX (Apple silicon) et vLLM.**"
        ],
        items: [
          "Selon le guide, les requêtes vers un point d’accès local restent sur votre ordinateur ; la recherche web et les applications connectées vont toujours en ligne.",
          "Pour garder aussi les requêtes auxiliaires en local, faites suivre le modèle principal local au modèle auxiliaire ou choisissez-en un local.",
          "Toute passerelle compatible OpenAI peut être ajoutée comme fournisseur personnalisé."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Code et relecture.** Claude Code ou Codex modifie le code, un autre bot lance les tests.",
          "**Fichiers.** Un bot résume les PDF d’un dossier autorisé ; selon le site, les changements peuvent être annulés.",
          "**Question rapide.** Option+Espace (Alt+Espace sous Windows et Linux) interroge un bot depuis n’importe quelle application.",
          "**Routines.** Planifiez une tâche ou déclenchez-la à un changement de dossier."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Windows SmartScreen bloque l’installeur.** Le README indique « Informations complémentaires » puis « Exécuter quand même » ; vérifiez que le fichier vient du site officiel.",
          "**Attendre le contrôle de l’ordinateur sous Wayland.** Sous Linux, il faut une session X11.",
          "**Laisser la conversation vocale ouverte près d’autres personnes ou de vidéos.** Selon les notes de version, elle ne distingue pas les voix et peut prendre leurs paroles pour des ordres.",
          "**Bouger la souris pour arrêter une tâche.** Utilisez « Stop » ; sinon elle peut continuer, selon les notes de version.",
          "**Joindre l’écran sans regarder.** La question rapide capture toutes les fenêtres et notifications visibles à cet instant."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la [politique de confidentialité](https://pibot.space/en/privacy/), le cerveau de PiBot tourne sur votre ordinateur et les conversations, réglages, mémoires et journaux d'activité sont stockés par défaut sur vos appareils.** Téléphones et runners utilisent des connexions chiffrées de bout en bout, et le relais officiel ne fait que transmettre des données chiffrées. Avec un modèle local, les requêtes peuvent rester sur votre ordinateur ; un modèle cloud ou un service connecté reçoit le contenu nécessaire.",
          "Selon la politique, les clics de téléchargement du site, les vérifications de mise à jour et le relais tiennent des comptes agrégés par date, version, plateforme ou type d’appareil, sans adresses IP ni identifiants entre clics dans les statistiques de téléchargement. Le projet indique que l’application n’a pas de télémétrie ; la première vérification de mise à jour du jour ajoute un marqueur fixe servant à compter les installations. Le plugin Gmail passe par un service d’autorisation qui traite brièvement le code de Google et ne conserve aucun jeton."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur, pas des résultats d’audit. La politique et les conditions ne nomment ni société, ni adresse, ni pays."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s'adresse",
        items: [
          "**Les personnes qui veulent plusieurs bots IA sur leur propre ordinateur**, avec des approbations gérables depuis un téléphone.",
          "**Les développeurs qui utilisent Claude Code ou Codex** et veulent les avoir dans un groupe avec d'autres bots.",
          "**Les utilisateurs d'Ollama** qui veulent une équipe de bots capable de garder les requêtes de modèle sur la machine."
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
            Outil: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Ce que c'est": "Agent personnel open source qui passe par des applis de messagerie",
            "À choisir si": "vous voulez un assistant joignable depuis des applis de messagerie"
          },
          {
            Outil: "[Goose](/fr/power-local-llm/goose-review)",
            "Ce que c'est": "Agent open source avec extensions qui travaille sur votre ordinateur",
            "À choisir si": "vous voulez un agent avec prise en charge d'extensions"
          },
          {
            Outil: "[MindRoom](/fr/power-local-llm/mindroom-review)",
            "Ce que c'est": "Agents open source dans des salons de discussion avec mémoire partagée",
            "À choisir si": "vous voulez des agents au sein d'un système de discussion"
          }
        ],
        note: "Vérifiez prix, licence et plateformes sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "PiBot est-il gratuit ?",
            a: "L'application est open source sous Apache-2.0 et les sources n'indiquent ni prix ni offre payante. Vous payez votre propre fournisseur de modèles si vous utilisez un modèle cloud, ou vous utilisez des modèles Ollama locaux."
          },
          {
            q: "Fonctionne-t-il hors ligne ?",
            a: "Selon la page À propos, vous pouvez utiliser un modèle local via Ollama sur le bureau, si bien que les requêtes de modèle peuvent rester sur votre ordinateur. Les modèles cloud, plugins et le relais exigent internet."
          },
          {
            q: "Les commandes sont-elles dans un bac à sable ?",
            a: "Oui, par défaut selon le README. macOS et Linux utilisent un bac à sable (Linux exige bubblewrap et socat). Pour Windows, le [guide](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) décrit WSL2 ou le bac à sable natif, à activer ; sans l’un ni l’autre, PiBot demande plus souvent."
          },
          {
            q: "Qui fait PiBot ?",
            a: "Le site et le dépôt ne nomment ni société ni personne, et aucun pays n’est indiqué ; la politique de confidentialité renvoie au suivi des issues du site pour le contact."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PiBot est une équipe de bots open source activement mise à jour, pour votre ordinateur, avec Ollama, saisie vocale, accords sur téléphone, installeurs Mac notarisés et journal d’audit. En face : un auteur non nommé, une application iPhone encore en bêta et des conditions qui disent la version toujours en développement. Elle convient aux utilisateurs techniques qui valideront chaque étape sensible ; qui a besoin d’une responsabilité documentée peut attendre."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de PiBot](https://pibot.space/en/), pages d’accueil, à propos et téléchargement, lues le 1er janvier 2027.",
          "[Politique de confidentialité](https://pibot.space/en/privacy/), du 19 novembre 2026, et [conditions](https://pibot.space/en/terms/).",
          "[Dépôt PiBot](https://github.com/pibotspace/PiBot), README et [version 0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), 29 décembre 2026.",
          "[Guide utilisateur](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md), dont [approbations](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) et [modèles](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis OpenClaw](/fr/power-local-llm/openclaw-review), un agent personnel pour applis de messagerie.",
          "[Avis Goose](/fr/power-local-llm/goose-review), un agent open source avec extensions.",
          "[Avis MindRoom](/fr/power-local-llm/mindroom-review), des agents dans des salons de discussion.",
          "[Répertoire des logiciels d'IA locale](/fr/directory), d'autres outils d'IA locale."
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
    title: "PiBot：PC上で動くAIボットチーム（オープンソース）",
    seoTitle: "PiBot：PC上で動くAIボットチーム（オープンソース）",
    intro: "PiBot（Pi Bot）は無料のオープンソースのデスクトップアプリで、名前を付けた複数のAIボットがパソコン上で働き、グループチャットでタスクを引き継ぎ、ペアリングしたスマホで承認を求めます。[公式サイト](https://pibot.space/en/)で説明されていますが、会社名や開発者名は記載されていません。[README](https://github.com/pibotspace/PiBot#readme)によると、0.4.0で音声入力とボットとの音声会話が加わりました。プロジェクトによればコマンドは既定でサンドボックス内で実行され、Windowsでは隔離を有効にします（[ガイド](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)）。",
    metaDescription: "PiBotは、名前付きの複数のAIボットがPC上で働く無料のオープンソースアプリです。Claude CodeやCodexも組み込め、承認はスマホで行えます。",
    twitterDescription: "PiBotは、名前付きの複数のAIボットがPC上で働く無料のオープンソースアプリです。Claude CodeやCodexも組み込め、承認はスマホで行えます。",
    audience: "複数のAIボットを自分のパソコンで働かせたい人で、動作条件、コマンドの隔離、外に出るデータを知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PiBot レビュー",
    targetKeywords: [
      "pibot",
      "pi bot",
      "pibot レビュー",
      "マルチボット AIアシスタント",
      "ローカル AIエージェントチーム",
      "pibot ollama",
      "スマホ承認 AIエージェント"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBotは、macOS・Windows・Linux向けの無料のオープンソースのデスクトップアプリで、名前付きの複数のAIボットがパソコン上で働き、Claude CodeやCodexも加えられ、ペアリングしたスマートフォンで承認を求めます。ローカルのOllamaモデルか自分のプロバイダーのキーで動きます。** **プロジェクトによると、コマンドは既定でサンドボックス内で実行され、WindowsではWSL2またはWindowsサンドボックスによる隔離を有効にします。**",
    quickAnswerTop: {
      ja: {
        question: "PiBotはローカルで動き、データを収集しますか？",
        answer: "作者によると、頭脳部分はあなたのパソコンで動き、チャット・メモリ・設定は端末に保存されます。Ollamaを使わない場合、リクエストは選んだモデルプロバイダーに送られます。プライバシーポリシーによると、更新確認と公式リレーは集計カウントを保持します。",
        bullets: [
          "macOS・Windows・Linux向けデスクトップアプリ、Androidアプリ、ランナー、TestFlightのiPhoneベータがあります。",
          "アプリはApache-2.0で無料です。クラウドモデルを使う場合は自分でプロバイダーに支払います。",
          "利用規約（2026年11月16日）は、現行版が開発とテストの途中だとしています。"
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
        label: "PiBotをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "PiBotとは？",
        anchor: "what-is-pibot"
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
        label: "PiBotの設定手順",
        anchor: "setup"
      },
      {
        label: "情報源で確認できた機能",
        anchor: "key-features"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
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
            text: "PiBotは、名前付きのAIボットがファイルとコマンドを扱い、互いに作業を渡し、危険な手順では承認を待つ、無料のオープンソースのデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "モデルを設定し、ボットを作り、チャットやグループの計画で作業を任せ、デスクトップまたはペアリングしたスマホで重要な操作を承認または拒否します。"
          }
        ],
        items: [
          "保守状況：2026年12月29日に0.4.1が[公開](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)されました。",
          "エージェント：リリースノートによると、Claude Code、Codex、Cursor（現 Grok Build）、OpenCodeをボットとして加えられます。モデルはローカルのOllamaか自分のキーです。",
          "ライセンス：Apache-2.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはPiBotを実機で検証していません。本レビューはPiBotのサイト、リポジトリ、ユーザーガイドに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PiBotをインストールする前に",
        content: [
          "**実際のファイルにアクセスさせる前に、お使いの環境のコマンド隔離とベータ状況を確認してください。**"
        ],
        items: [
          "Windows：[ガイド](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)によると、隔離は有効にするとWSL2かWindowsの標準サンドボックスを使います。無効のままだとコマンド実行前の確認が増えます。[利用規約](https://pibot.space/en/terms/)は現行版が開発とテストの途中だとしています。",
          "制限：iPhoneアプリはTestFlightの公開ベータで、[ダウンロードページ](https://pibot.space/en/download/)はデスクトップ版インストーラーがAppleの公証済みだと述べています。",
          "注意：ボットは許可したフォルダのファイルを読み、必要な文脈を選んだモデル提供元に送ります。プロンプトを手元に留めるならOllamaを使ってください。ChatGPTプランでのサインインやコーディングエージェントの追加の前に、提供元の規約を確認してください。",
          "代替：[OpenClaw](/ja/power-local-llm/openclaw-review)、[Goose](/ja/power-local-llm/goose-review)、[MindRoom](/ja/power-local-llm/mindroom-review)を下で比較しています。"
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "PiBotとは？",
        content: [
          "**PiBotはローカル志向のマルチエージェントアプリです。名前付きのボットを作り、個別チャットやグループの計画で作業を任せ、進捗、成果物、ファイル変更、アクティビティログを確認します。** [概要ページ](https://pibot.space/en/about/)によると、Claude CodeやCodexなどインストール済みのコーディングエージェントもボットとして加えられ、ツールは許可ルールに従い、承認カードはペアリングしたスマホにも表示されます。",
          "サイトは4つの要素を説明しています。モデルを設定すれば単独で動くデスクトップアプリ、タスクの開始と承認用のAndroidまたはiPhone、別のマシンでコマンドを実行するランナー、LinuxサーバーやRaspberry Pi、NAS向けの常時稼働ホストです。ブラウザー拡張により、ボットが自分のブラウザーで作業できます。サイトはPiBotの作者を明らかにしていません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**PiBotはサイトとGitHubからデスクトップ版とAndroid版を無料でダウンロードできます。iPhone版はTestFlightのベータです。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手先": "[PiBotをダウンロード](https://pibot.space/en/download/)、Apple SiliconまたはIntel用DMG、サイトによるとApple公証済み"
          },
          {
            "項目": "Windows",
            "入手先": "[PiBotをダウンロード](https://pibot.space/en/download/)、EXEインストーラー"
          },
          {
            "項目": "Linux",
            "入手先": "[PiBotをダウンロード](https://pibot.space/en/download/)、AppImage（x64）または.deb（amd64）"
          },
          {
            "項目": "Android",
            "入手先": "[PiBotをダウンロード](https://pibot.space/en/download/)、APKインストーラー"
          },
          {
            "項目": "iPhone",
            "入手先": "[PiBotをダウンロード](https://pibot.space/en/download/)、TestFlightの公開ベータ"
          },
          {
            "項目": "ソースコード",
            "入手先": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot)、Apache-2.0"
          },
          {
            "項目": "ランナーとホスト",
            "入手先": "[PiBotをダウンロード](https://pibot.space/en/download/)、ランナーのインストーラーとLinux常駐ホストのアーカイブ"
          }
        ],
        note: "最新版は2026年12月29日の[0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)です。READMEによると、Windows版はまだコード署名されていません。[プライバシーポリシー](https://pibot.space/en/privacy/)の最終更新は2026年11月19日です。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**PiBotには対応するデスクトップOSと接続するモデルが必要です。情報源は最低ハードウェア要件を示していません。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "デスクトップ",
            "出典の記載": "macOS 13以降（Apple siliconまたはIntel）、64ビットのWindows 10 / 11、64ビットx86のLinux"
          },
          {
            "項目": "モデル",
            "出典の記載": "ローカルのOllama、OpenRouter、または自分のAPIキー"
          },
          {
            "項目": "スマートフォン",
            "出典の記載": "AndroidのAPKまたはiPhoneのTestFlightベータ、デスクトップアプリとペアリング"
          },
          {
            "項目": "コマンド隔離",
            "出典の記載": "Windows：WSL2か標準サンドボックスを有効化。Linux：bubblewrap、socat"
          },
          {
            "項目": "常時稼働ホスト",
            "出典の記載": "64ビットLinux端末、x64またはARM64、NASやRaspberry Piなど"
          },
          {
            "項目": "インターネット",
            "出典の記載": "クラウドモデル、プラグイン、更新、リレーに必要。Ollamaのみなら不要"
          }
        ],
        note: "ハードウェア要件は選ぶローカルモデルによって異なります。PiBot自体の最低要件は情報源にありません。"
      },
      setup: {
        id: "setup",
        title: "PiBotの設定手順",
        content: [
          "**順序は[スタートガイド](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md)に沿っています。**"
        ],
        numberedItems: [
          "[ダウンロードページ](https://pibot.space/en/download/)からインストーラーを入手します。",
          "macOSはアプリケーションへドラッグ、Windowsはインストーラーを実行、UbuntuやDebianは.debを導入します。",
          "PiBotを開き、モデルを選びます（OpenRouter、ChatGPTプラン、ローカルのOllama、APIキー）。",
          "必要な役割のボットを招き、許可する権限だけを与えます。",
          "Windowsは案内が出たらコマンド隔離を有効にし、Linuxはbubblewrapとsocatの導入を確認します。",
          "任意：AndroidやiPhoneをペアリングし、タスク開始と承認に使います。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**プロジェクトのサイト、README、リリースノートに基づきます。**"
        ],
        items: [
          "**ボットチーム。** 名前付きのボットが個別チャットやグループの計画で作業し、互いにタスクを渡します。進捗、成果物、ファイル変更、アクティビティログを確認できます。",
          "**ボットとしてのコーディングエージェント。** リリースノートによると、Claude Code、Codex、Cursor（現 Grok Build）、OpenCodeを加えられ、同じ承認カードのもとでPiBotのサンドボックス内で動きます。",
          "**音声。** チャットへの音声入力や、作業中のボットとの会話ができます。リリースノートによると音声は手元に残ります。音声モデルは別途ダウンロードします。",
          "**スマホとランナー。** AndroidやiPhoneをペアリングしてタスクを始め、操作を承認します。ランナーは別のマシンでコマンドを実行し、フォルダーではなく出力を返します。",
          "**承認と監査。** すべてのツール呼び出しはポリシーエンジンを通り、承認、コマンド、外に出るものは記録されます。送信、支出、完全削除は常に確認を求めます。",
          "**モデル。** Ollama経由のローカルモデル、OpenRouter、自分のキー。オンラインのプロバイダーにはリクエストに必要な文脈が送られます。",
          "**ブラウザー拡張。** Chrome、Edge、Brave、Firefox用の拡張により、ボットは専用のタブグループで作業し、フォーム送信前に確認します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**[モデルのガイド](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)はOllama、LM Studio、oMLX（Apple silicon）、vLLMを挙げています。**"
        ],
        items: [
          "ガイドによると、ローカルのエンドポイントへの要求は手元に留まります。ウェブ検索や接続アプリは通信します。",
          "補助的な要求も手元に留めるには、補助モデルをローカルの主モデルに合わせるか、ローカルのモデルを選びます。",
          "OpenAI互換のゲートウェイは独自の提供元として追加できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**コードと確認。** Claude CodeやCodexがコードを直し、別のボットがテストを実行します。",
          "**ファイル。** 許可したフォルダのPDFを要約させます。サイトによると変更は元に戻せます。",
          "**すばやい質問。** Option+Space（WindowsとLinuxはAlt+Space）で、どのアプリからもボットに質問できます。",
          "**定型タスク。** 予定を組むか、フォルダの変化で起動します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Windows SmartScreenでインストーラーが止まる。** READMEは「詳細情報」から「実行」を案内しています。公式サイトから入手したかを確認してください。",
          "**Waylandで画面操作を期待する。** LinuxではX11セッションが必要です。",
          "**他の人や動画のそばで音声会話を開いたままにする。** リリースノートによると話者を区別できず、その言葉を指示と受け取ることがあります。",
          "**マウスを動かしてタスクを止めようとする。** 「Stop」を使います。リリースノートによると動作が続くことがあります。",
          "**確認せず画面を添付する。** すばやい質問は、その時点で見えるすべてのウィンドウと通知を取り込みます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーポリシー](https://pibot.space/en/privacy/)によると、PiBotの頭脳はあなたのパソコンで動き、会話、設定、メモリ、アクティビティログは既定で端末に保存されます。** スマホとランナーはエンドツーエンド暗号化接続を使い、公式リレーは暗号化されたデータを中継するだけです。ローカルモデルならリクエストはパソコンに留まり、クラウドモデルや連携サービスは必要な内容を受け取ります。",
          "ポリシーによると、サイトのダウンロードクリック、アプリの更新確認、中継サーバーは日付、版、OS、端末種別ごとの集計を保持し、ダウンロード統計にIPアドレスやクリック間の識別子は含みません。プロジェクトはアプリにテレメトリがないとしています。その日の最初の更新確認には、導入数を数える固定の目印が付きます。Gmailプラグインは認可サービスがGoogleの認可コードを一時的に扱い、トークンは保持しません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明であり、監査結果ではありません。ポリシーと規約に会社名、住所、国の記載はありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自分のパソコンで複数のAIボットを動かしたい方**。承認をスマホで処理できます。",
          "**Claude CodeやCodexを使う開発者**で、ほかのボットと同じグループにまとめたい方。",
          "**Ollamaを使う方**で、モデルへのリクエストを端末内に留められるボットチームが欲しい方。"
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
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "概要": "チャットアプリ経由で動くオープンソースの個人エージェント",
            "選ぶ場面": "メッセージアプリから使えるアシスタントが欲しい"
          },
          {
            "ツール": "[Goose](/ja/power-local-llm/goose-review)",
            "概要": "パソコン上で作業する拡張対応のオープンソースエージェント",
            "選ぶ場面": "拡張に対応したエージェントが欲しい"
          },
          {
            "ツール": "[MindRoom](/ja/power-local-llm/mindroom-review)",
            "概要": "共有メモリを持ちチャットルームで動くオープンソースのエージェント",
            "選ぶ場面": "チャットシステムの中でエージェントを使いたい"
          }
        ],
        note: "価格、ライセンス、対応環境は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "PiBotは無料ですか？",
            a: "アプリはApache-2.0のオープンソースで、情報源に価格や有料プランの記載はありません。クラウドモデルを使う場合は自分のモデルプロバイダーに支払うか、ローカルのOllamaモデルを使います。"
          },
          {
            q: "オフラインで動きますか？",
            a: "概要ページによると、デスクトップでOllama経由のローカルモデルを使えるため、モデルへのリクエストはパソコン内に留められます。クラウドモデル、プラグイン、リレーにはインターネットが必要です。"
          },
          {
            q: "コマンドはサンドボックスで実行されますか？",
            a: "READMEによると既定で実行されます。macOSとLinuxはサンドボックスを使います（Linuxはbubblewrapとsocatが必要）。Windowsは[ガイド](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)がWSL2か標準サンドボックスを説明しており、有効にする必要があります。どちらもなければ確認が増えます。"
          },
          {
            q: "PiBotは誰が作っていますか？",
            a: "サイトとリポジトリに会社名や個人名はなく、国も記載されていません。プライバシーポリシーは連絡先としてサイトのissueトラッカーを案内しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "PiBotは活発に更新されるオープンソースのボットチームで、Ollama、音声入力、スマホ承認、公証済みのMacインストーラー、監査ログを備えます。一方で開発者は不明、iPhoneアプリはベータ版、規約は開発途中としています。危険な操作を一つずつ承認できる技術者向けで、責任の所在が文書で必要な場合は待つのが無難です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[PiBotサイト](https://pibot.space/en/)（ホーム、概要、ダウンロード）、2027年1月1日確認。",
          "[プライバシーポリシー](https://pibot.space/en/privacy/)（2026年11月19日更新）と[利用規約](https://pibot.space/en/terms/)。",
          "[PiBotリポジトリ](https://github.com/pibotspace/PiBot)、READMEと[0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)（2026年12月29日）。",
          "[ユーザーガイド](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md)、[承認](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)と[モデル](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)の章を含む。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)、メッセージアプリ向けの個人エージェント。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review)、拡張対応のオープンソースエージェント。",
          "[MindRoomレビュー](/ja/power-local-llm/mindroom-review)、チャットルームで動くエージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory)、ほかのローカルAIツール。"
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
    title: "PiBot: uma equipe de bots de IA de código aberto no seu PC",
    seoTitle: "PiBot: uma equipe de bots de IA de código aberto no seu PC",
    intro: "O PiBot (Pi Bot) é um app de desktop gratuito e de código aberto em que vários bots de IA nomeados trabalham no seu computador, passam tarefas em conversas em grupo e pedem sua aprovação em um celular pareado. Ele é descrito no [site oficial](https://pibot.space/en/), que não nomeia empresa nem autor. Segundo o [README](https://github.com/pibotspace/PiBot#readme), a versão 0.4.0 trouxe ditado e conversa por voz com os bots. Segundo o projeto, os comandos rodam em sandbox por padrão; no Windows você liga o isolamento ([guia](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot é um app gratuito de código aberto em que vários bots de IA trabalham no seu computador, com Claude Code ou Codex, e pedem aprovação no celular.",
    twitterDescription: "PiBot é um app gratuito de código aberto em que vários bots de IA trabalham no seu computador, com Claude Code ou Codex, e pedem aprovação no celular.",
    audience: "Pessoas que querem vários bots de IA trabalhando no próprio computador e precisam conhecer requisitos, isolamento de comandos e que dados saem.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do PiBot",
    targetKeywords: [
      "pibot",
      "pi bot",
      "análise pibot",
      "assistente de ia multibot",
      "equipe de agentes de ia local",
      "pibot ollama",
      "agente de ia aprovação celular"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**O PiBot é um app de desktop gratuito e de código aberto para macOS, Windows e Linux em que vários bots de IA nomeados trabalham no seu computador, podem incluir Claude Code ou Codex e pedem aprovação em um celular pareado; funciona com modelos locais do Ollama ou suas próprias chaves de provedor.** **Segundo o projeto, os comandos rodam por padrão em um sandbox; no Windows você liga o isolamento via WSL2 ou o sandbox do Windows.**",
    quickAnswerTop: {
      pt: {
        question: "O PiBot roda localmente e coleta dados?",
        answer: "Segundo o criador, o cérebro roda no seu computador e chats, memória e configurações ficam nos seus dispositivos. As solicitações vão ao provedor de modelos escolhido, a menos que você use Ollama; segundo a política, as verificações de atualização e o relay oficial guardam contagens agregadas.",
        bullets: [
          "Apps de desktop para macOS, Windows e Linux; app Android, runner e um beta de iPhone no TestFlight.",
          "O app é gratuito sob Apache-2.0; você paga seu próprio provedor de modelos, se usar um.",
          "Os termos (16 de novembro de 2026) dizem que a versão atual ainda está em desenvolvimento e teste."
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
        label: "Antes de instalar o PiBot",
        anchor: "before-you-install"
      },
      {
        label: "O que é o PiBot?",
        anchor: "what-is-pibot"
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
        label: "Como configurar o PiBot",
        anchor: "setup"
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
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
            text: "O PiBot é um app de desktop gratuito e de código aberto em que bots de IA nomeados trabalham com seus arquivos e comandos, passam trabalho entre si e esperam sua aprovação nas etapas arriscadas."
          },
          {
            type: "plain-terms",
            text: "Você configura um modelo, cria bots, dá tarefas a eles em chats ou planos de grupo e aprova ou nega ações sensíveis no desktop ou em um celular pareado."
          }
        ],
        items: [
          "Manutenção: a versão 0.4.1 foi [lançada](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) em 29 de dezembro de 2026.",
          "Agentes: Claude Code, Codex, Cursor (agora Grok Build) e OpenCode podem entrar como bots, segundo as notas de versão; os modelos podem ser Ollama local ou suas próprias chaves.",
          "Licença: Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não fez teste prático do PiBot. Esta análise se baseia no site, no repositório e no guia do usuário do PiBot."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o PiBot",
        content: [
          "**Confira o isolamento de comandos no seu sistema e o status beta antes de dar aos bots acesso a arquivos reais.**"
        ],
        items: [
          "Windows: segundo o [guia](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows), o isolamento usa o WSL2 ou o sandbox nativo do Windows depois de ligado; sem ele, o PiBot pergunta mais vezes antes de rodar comandos. Os [termos](https://pibot.space/en/terms/) dizem que a versão atual ainda está em desenvolvimento e teste.",
          "Limite: o app de iPhone é um beta público no TestFlight, e a [página de download](https://pibot.space/en/download/) diz que os instaladores de desktop são notarizados pela Apple.",
          "Atenção: os bots leem arquivos das pastas liberadas e enviam o contexto necessário ao provedor de modelo escolhido; use o Ollama se os prompts precisarem ficar no computador. Confira os termos do provedor antes de entrar com um plano ChatGPT ou adicionar um agente de código.",
          "Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [Goose](/pt/power-local-llm/goose-review) ou [MindRoom](/pt/power-local-llm/mindroom-review), comparados abaixo."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "O que é o PiBot?",
        content: [
          "**O PiBot é um app multiagente voltado ao local: você cria bots nomeados, dá a eles trabalho em chats privados ou planos de grupo e acompanha progresso, entregas, mudanças em arquivos e registros de atividade.** Segundo a [página sobre](https://pibot.space/en/about/), agentes de código instalados, como Claude Code e Codex, podem entrar como bots, e as ferramentas seguem regras de permissão com cartões de aprovação que também aparecem em um celular pareado.",
          "O site descreve quatro partes: o app de desktop, que funciona sozinho depois de configurar um modelo; um celular Android ou iPhone para iniciar tarefas e cuidar das aprovações; um Runner que executa comandos em outra máquina; e um host sempre ligado para um servidor Linux, Raspberry Pi ou NAS. Uma extensão de navegador deixa os bots trabalharem no seu próprio navegador. O site não diz quem faz o PiBot."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O PiBot é um download gratuito para desktop e Android no site e no GitHub; o app de iPhone é um beta no TestFlight.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[Baixar o PiBot](https://pibot.space/en/download/), DMG para Apple Silicon ou Intel, notarizado pela Apple segundo o site"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Baixar o PiBot](https://pibot.space/en/download/), instalador EXE"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Baixar o PiBot](https://pibot.space/en/download/), AppImage (x64) ou .deb (amd64)"
          },
          {
            "Opção": "Android",
            "Como obter": "[Baixar o PiBot](https://pibot.space/en/download/), instalador APK"
          },
          {
            "Opção": "iPhone",
            "Como obter": "[Baixar o PiBot](https://pibot.space/en/download/), beta público via TestFlight"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0"
          },
          {
            "Opção": "Runner e host",
            "Como obter": "[Baixar o PiBot](https://pibot.space/en/download/), instaladores do runner e arquivos do host residente Linux"
          }
        ],
        note: "A versão mais recente é a [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), de 29 de dezembro de 2026. Segundo o README, as versões para Windows ainda não são assinadas. A [política de privacidade](https://pibot.space/en/privacy/) foi atualizada em 19 de novembro de 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O PiBot exige um sistema de desktop compatível e um modelo para conectar; as fontes não indicam hardware mínimo.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Desktop",
            "Segundo as fontes": "macOS 13 ou mais recente (Apple silicon ou Intel), Windows 10 / 11 de 64 bits ou Linux x86 de 64 bits"
          },
          {
            Item: "Modelos",
            "Segundo as fontes": "Ollama local, OpenRouter ou suas próprias chaves de API"
          },
          {
            Item: "Celular",
            "Segundo as fontes": "APK Android ou beta de iPhone no TestFlight, pareado com o app de desktop"
          },
          {
            Item: "Isolamento de comandos",
            "Segundo as fontes": "Windows: WSL2 ou sandbox nativo, ligado; Linux: bubblewrap, socat"
          },
          {
            Item: "Host sempre ligado",
            "Segundo as fontes": "Dispositivo Linux de 64 bits, x64 ou ARM64, como NAS ou Raspberry Pi"
          },
          {
            Item: "Internet",
            "Segundo as fontes": "Para modelos na nuvem, plugins, atualizações e o relay; não é preciso só com Ollama"
          }
        ],
        note: "Os requisitos de hardware dependem do modelo local escolhido; as fontes não indicam mínimo para o PiBot em si."
      },
      setup: {
        id: "setup",
        title: "Como configurar o PiBot",
        content: [
          "**A ordem segue o [guia de primeiros passos](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md).**"
        ],
        numberedItems: [
          "Baixe o instalador na [página de download](https://pibot.space/en/download/).",
          "No macOS arraste o app para Aplicativos; no Windows execute o instalador; no Ubuntu ou Debian instale o .deb.",
          "Abra o PiBot e escolha um modelo: OpenRouter, plano ChatGPT, Ollama local ou sua chave de API.",
          "Convide um bot para o papel desejado e conceda só as permissões que quiser.",
          "No Windows, ligue o isolamento quando solicitado; no Linux confira se bubblewrap e socat estão instalados.",
          "Opcional: pareie um celular Android ou iPhone para iniciar tarefas e aprovar ações."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Conforme o site, o README e as notas de versão do projeto.**"
        ],
        items: [
          "**Equipes de bots.** Bots nomeados trabalham em chats privados ou planos de grupo e passam tarefas entre si; você acompanha progresso, entregas, mudanças em arquivos e registros de atividade.",
          "**Agentes de código como bots.** Claude Code, Codex, Cursor (agora Grok Build) e OpenCode podem entrar e rodam no sandbox do PiBot sob os mesmos cartões de aprovação, segundo as notas de versão.",
          "**Voz.** Dite no chat ou converse com um bot enquanto ele trabalha; segundo as notas de versão, o áudio fica no computador. Os modelos de voz são baixados à parte.",
          "**Celular e runner.** Pareie um Android ou iPhone para iniciar tarefas e aprovar ações; um Runner executa comandos em outra máquina e devolve a saída, não a pasta.",
          "**Aprovações e auditoria.** Cada chamada de ferramenta passa por um mecanismo de políticas; aprovações, comandos e tudo que sai são registrados, e enviar, gastar e apagar permanentemente sempre perguntam.",
          "**Modelos.** Modelos locais via Ollama, OpenRouter ou suas próprias chaves; um provedor online recebe o contexto de que a solicitação precisa.",
          "**Extensão de navegador.** Extensões para Chrome, Edge, Brave e Firefox deixam os bots trabalharem em um grupo de abas dedicado e perguntam antes de enviar um formulário."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O [guia de modelos](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) cita Ollama, LM Studio, oMLX (Apple silicon) e vLLM.**"
        ],
        items: [
          "Segundo o guia, pedidos a um endpoint local ficam no computador; busca na web e apps conectados continuam online.",
          "Para manter também os pedidos auxiliares locais, faça o modelo auxiliar seguir o principal local ou escolha um local.",
          "Qualquer gateway compatível com OpenAI pode ser adicionado como provedor próprio."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Código e revisão.** Claude Code ou Codex alteram o código e outro bot roda os testes.",
          "**Arquivos.** Um bot resume PDFs de uma pasta liberada; segundo o site, as mudanças podem ser revertidas.",
          "**Pergunta rápida.** Option+Espaço (Alt+Espaço no Windows e Linux) para perguntar a um bot de qualquer app.",
          "**Rotinas.** Agende uma tarefa ou dispare-a por uma mudança de pasta."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**O Windows SmartScreen barra o instalador.** O README indica “Mais informações” e “Executar assim mesmo”; confirme que o arquivo veio do site oficial.",
          "**Esperar controle do computador no Wayland.** No Linux é preciso uma sessão X11.",
          "**Deixar a conversa por voz aberta perto de outras pessoas ou vídeos.** Segundo as notas de versão, ela não distingue quem fala e pode tratar essas falas como ordens.",
          "**Mexer o mouse para parar uma tarefa.** Use “Stop”; segundo as notas de versão, ela pode continuar.",
          "**Anexar a tela sem olhar.** A pergunta rápida captura todas as janelas e notificações visíveis naquele momento."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a [política de privacidade](https://pibot.space/en/privacy/), o cérebro do PiBot roda no seu computador e conversas, configurações, memórias e registros de atividade ficam, por padrão, nos seus dispositivos.** Celulares e runners usam conexões criptografadas de ponta a ponta, e o relay oficial só repassa dados criptografados. Com um modelo local as solicitações podem ficar no seu computador; um modelo na nuvem ou um serviço conectado recebe o conteúdo necessário.",
          "A política diz que cliques de download no site, verificações de atualização e o relay mantêm contagens agregadas por data, versão, plataforma ou tipo de aparelho, sem endereços IP nem identificadores entre cliques nas estatísticas de download. O projeto afirma que o app não tem telemetria; a primeira verificação de atualização do dia leva uma marca fixa para contar instalações. O plugin do Gmail usa um serviço de autorização que trata brevemente o código do Google e não guarda tokens."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor, não resultados de auditoria. A política e os termos não nomeiam empresa, endereço nem país."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Pessoas que querem vários bots de IA no próprio computador**, com aprovações que dá para resolver pelo celular.",
          "**Desenvolvedores que usam Claude Code ou Codex** e querem os dois em um grupo com outros bots.",
          "**Usuários de Ollama** que querem uma equipe de bots capaz de manter as solicitações de modelo na máquina."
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
            Ferramenta: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "O que é": "Agente pessoal de código aberto que funciona por apps de chat",
            "Escolha quando": "você quer um assistente acessível por apps de mensagens"
          },
          {
            Ferramenta: "[Goose](/pt/power-local-llm/goose-review)",
            "O que é": "Agente de código aberto com extensões que trabalha no seu computador",
            "Escolha quando": "você quer um agente com suporte a extensões"
          },
          {
            Ferramenta: "[MindRoom](/pt/power-local-llm/mindroom-review)",
            "O que é": "Agentes de código aberto que vivem em salas de chat com memória compartilhada",
            "Escolha quando": "você quer agentes dentro de um sistema de chat"
          }
        ],
        note: "Confira preço, licença e plataformas na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O PiBot é grátis?",
            a: "O app é de código aberto sob Apache-2.0 e as fontes não indicam preço nem plano pago. Você paga seu próprio provedor de modelos se usar um modelo na nuvem, ou usa modelos locais do Ollama."
          },
          {
            q: "Funciona offline?",
            a: "Segundo a página sobre, no desktop você pode usar um modelo local via Ollama, então as solicitações de modelo podem ficar no seu computador. Modelos na nuvem, plugins e o relay precisam de internet."
          },
          {
            q: "Os comandos rodam em um sandbox?",
            a: "Sim, por padrão segundo o README. macOS e Linux usam sandbox (o Linux precisa de bubblewrap e socat). Para o Windows, o [guia](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) descreve o WSL2 ou o sandbox nativo, que você liga; sem nenhum, o PiBot pergunta mais vezes."
          },
          {
            q: "Quem faz o PiBot?",
            a: "Nem o site nem o repositório nomeiam empresa ou pessoa, e nenhum país é informado; a política de privacidade indica o rastreador de issues do site para contato."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O PiBot é uma equipe de bots de código aberto, atualizada ativamente, para o próprio computador, com Ollama, entrada por voz, aprovações no celular, instaladores de Mac notarizados e registro de auditoria. Pesam contra: autor não nomeado, app de iPhone ainda em beta e termos que dizem que a versão segue em desenvolvimento. Serve a usuários técnicos que vão aprovar cada passo arriscado; quem precisa de responsabilidade documentada pode esperar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do PiBot](https://pibot.space/en/), páginas inicial, sobre e download, lidas em 1º de janeiro de 2027.",
          "[Política de privacidade](https://pibot.space/en/privacy/), de 19 de novembro de 2026, e [termos](https://pibot.space/en/terms/).",
          "[Repositório do PiBot](https://github.com/pibotspace/PiBot), README e [versão 0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1), 29 de dezembro de 2026.",
          "[Guia do usuário](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md), incluindo [aprovações](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) e [modelos](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review), um agente pessoal para apps de chat.",
          "[Análise do Goose](/pt/power-local-llm/goose-review), um agente de código aberto com extensões.",
          "[Análise do MindRoom](/pt/power-local-llm/mindroom-review), agentes em salas de chat.",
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
    title: "PiBot: فريق مفتوح المصدر من روبوتات الذكاء على جهازك",
    seoTitle: "PiBot: فريق مفتوح المصدر من روبوتات الذكاء على جهازك",
    intro: "PiBot (Pi Bot) تطبيق مكتبي مجاني ومفتوح المصدر تعمل فيه عدة بوتات ذكاء اصطناعي مسمّاة على حاسوبك، وتتبادل المهام في محادثات جماعية، وتطلب موافقتك على هاتف مقترن. يصفه [الموقع الرسمي](https://pibot.space/en/) الذي لا يذكر شركة ولا مطوّرًا. ووفق [README](https://github.com/pibotspace/PiBot#readme) أضاف الإصدار 0.4.0 الإملاء والمحادثة الصوتية مع البوتات. ويقول المشروع إن الأوامر تعمل داخل بيئة معزولة افتراضيًا؛ وعلى Windows تفعّل العزل بنفسك ([الدليل](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot تطبيق مجاني مفتوح المصدر تعمل فيه عدة روبوتات ذكاء اصطناعي مسمّاة على حاسوبك، ويمكن أن تضم Claude Code أو Codex، وتطلب الموافقة على هاتفك.",
    twitterDescription: "PiBot تطبيق مجاني مفتوح المصدر تعمل فيه عدة روبوتات ذكاء اصطناعي مسمّاة على حاسوبك، ويمكن أن تضم Claude Code أو Codex، وتطلب الموافقة على هاتفك.",
    audience: "من يريدون تشغيل عدة بوتات ذكاء اصطناعي على حاسوبهم ويحتاجون إلى معرفة المتطلبات وعزل الأوامر والبيانات الخارجة.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة PiBot",
    targetKeywords: [
      "pibot",
      "pi bot",
      "مراجعة pibot",
      "مساعد ذكاء اصطناعي متعدد البوتات",
      "فريق وكلاء ذكاء اصطناعي محلي",
      "pibot ollama",
      "وكيل ذكاء اصطناعي موافقة الهاتف"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot تطبيق مكتبي مجاني ومفتوح المصدر لأنظمة macOS وWindows وLinux، تعمل فيه عدة بوتات ذكاء اصطناعي مسمّاة على حاسوبك، ويمكن أن تضم Claude Code أو Codex، وتطلب الموافقة على هاتف مقترن؛ ويعمل مع نماذج Ollama المحلية أو مفاتيح مزوّدك الخاصة.** **وفق المشروع، تعمل الأوامر افتراضيًا داخل بيئة معزولة؛ وعلى Windows تفعّل العزل عبر WSL2 أو بيئة Windows المعزولة.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل PiBot محليًا وهل يجمع بيانات؟",
        answer: "وفق الصانع يعمل جوهر التطبيق على حاسوبك وتُحفظ المحادثات والذاكرة والإعدادات على أجهزتك. تذهب الطلبات إلى مزوّد النموذج الذي تختاره ما لم تستخدم Ollama؛ ووفق سياسة الخصوصية تحتفظ عمليات التحقق من التحديثات والمرحّل الرسمي بأعداد مجمّعة.",
        bullets: [
          "تطبيقات مكتبية لأنظمة macOS وWindows وLinux، وتطبيق Android، ومشغّل، ونسخة iPhone تجريبية عبر TestFlight.",
          "التطبيق مجاني بترخيص Apache-2.0؛ وتدفع لمزوّد النماذج الخاص بك إن استخدمت نموذجًا سحابيًا.",
          "تقول شروط الخدمة (16 نوفمبر 2026) إن الإصدار الحالي ما زال قيد التطوير والاختبار."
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
        label: "قبل تثبيت PiBot",
        anchor: "before-you-install"
      },
      {
        label: "ما هو PiBot؟",
        anchor: "what-is-pibot"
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
        label: "كيفية إعداد PiBot",
        anchor: "setup"
      },
      {
        label: "الميزات المؤكدة من المصادر",
        anchor: "key-features"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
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
            text: "PiBot تطبيق مكتبي مجاني ومفتوح المصدر تتعامل فيه بوتات ذكاء اصطناعي مسمّاة مع ملفاتك وأوامرك وتمرّر العمل بينها وتنتظر موافقتك في الخطوات الخطرة."
          },
          {
            type: "plain-terms",
            text: "تضبط نموذجًا وتنشئ بوتات وتكلّفها بمهام في محادثات أو خطط جماعية، ثم توافق على الإجراءات الحساسة أو ترفضها من سطح المكتب أو من هاتف مقترن."
          }
        ],
        items: [
          "الصيانة: [صدر](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) الإصدار 0.4.1 في 29 ديسمبر 2026.",
          "الوكلاء: وفق ملاحظات الإصدار يمكن لـ Claude Code وCodex وCursor (أصبح Grok Build) وOpenCode الانضمام كبوتات؛ والنماذج إما Ollama المحلي أو مفاتيحك.",
          "الترخيص: Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum برنامج PiBot عمليًا. تستند هذه المراجعة إلى موقع PiBot ومستودعه ودليل المستخدم."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت PiBot",
        content: [
          "**تحقّق من عزل الأوامر على نظامك ومن الحالة التجريبية قبل منح البوتات وصولًا إلى ملفات حقيقية.**"
        ],
        items: [
          "Windows: وفق [الدليل](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) يستخدم العزل WSL2 أو بيئة Windows الأصلية المعزولة بعد تفعيله؛ ودونه يسأل PiBot أكثر قبل تنفيذ الأوامر. وتقول [الشروط](https://pibot.space/en/terms/) إن الإصدار الحالي ما زال قيد التطوير والاختبار.",
          "قيد: تطبيق iPhone نسخة تجريبية عامة على TestFlight، وتقول [صفحة التنزيل](https://pibot.space/en/download/) إن مثبّتات سطح المكتب موثّقة لدى Apple.",
          "انتبه: تقرأ البوتات ملفات المجلدات التي تسمح بها وترسل السياق اللازم إلى مزوّد النموذج المختار؛ استخدم Ollama إن كان يجب أن تبقى المطالبات على الجهاز. راجع شروط المزوّد قبل تسجيل الدخول بخطة ChatGPT أو إضافة وكيل برمجة.",
          "البدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) أو [Goose](/ar/power-local-llm/goose-review) أو [MindRoom](/ar/power-local-llm/mindroom-review)، وتجد المقارنة أدناه."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "ما هو PiBot؟",
        content: [
          "**PiBot تطبيق متعدد الوكلاء يميل إلى العمل المحلي: تنشئ بوتات مسمّاة وتكلّفها بالعمل في محادثات خاصة أو خطط جماعية وتتابع التقدم والمخرجات وتغييرات الملفات وسجلات النشاط.** وفق [صفحة نبذة](https://pibot.space/en/about/) يمكن لوكلاء البرمجة المثبّتين مثل Claude Code وCodex الانضمام كبوتات، وتتبع الأدوات قواعد أذونات وتظهر بطاقات الموافقة أيضًا على هاتف مقترن.",
          "يصف الموقع أربعة أجزاء: تطبيق سطح المكتب الذي يعمل وحده بعد ضبط نموذج؛ وهاتف Android أو iPhone لبدء المهام وإدارة الموافقات؛ ومشغّل ينفّذ الأوامر على جهاز آخر؛ ومضيف دائم التشغيل لخادم Linux أو Raspberry Pi أو NAS. وتتيح إضافة المتصفح للبوتات العمل في متصفحك. ولا يذكر الموقع من يصنع PiBot."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**يتوفر PiBot للتنزيل مجانًا لسطح المكتب وAndroid من موقعه ومن GitHub؛ وتطبيق iPhone نسخة تجريبية على TestFlight.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[تنزيل PiBot](https://pibot.space/en/download/)، ملف DMG لمعالجات Apple أو Intel، وفق الموقع موثّق لدى Apple"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[تنزيل PiBot](https://pibot.space/en/download/)، مثبّت EXE"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[تنزيل PiBot](https://pibot.space/en/download/)، AppImage (x64) أو .deb (amd64)"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول": "[تنزيل PiBot](https://pibot.space/en/download/)، مثبّت APK"
          },
          {
            "الخيار": "iPhone",
            "طريقة الحصول": "[تنزيل PiBot](https://pibot.space/en/download/)، نسخة تجريبية عامة عبر TestFlight"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot)، Apache-2.0"
          },
          {
            "الخيار": "المشغّل والمضيف",
            "طريقة الحصول": "[تنزيل PiBot](https://pibot.space/en/download/)، مثبّتات المشغّل وأرشيفات مضيف Linux المقيم"
          }
        ],
        note: "أحدث إصدار هو [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) بتاريخ 29 ديسمبر 2026. ووفق README لم تُوقَّع إصدارات Windows برمجيًا بعد. حُدّثت [سياسة الخصوصية](https://pibot.space/en/privacy/) في 19 نوفمبر 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يتطلب PiBot نظام سطح مكتب مدعومًا ونموذجًا للربط؛ ولا تذكر المصادر حدًّا أدنى للعتاد.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "سطح المكتب",
            "ما تقوله المصادر": "macOS 13 أو أحدث (Apple silicon أو Intel)، أو Windows 10 / 11 بـ64 بت، أو Linux x86 بـ64 بت"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "Ollama محلي أو OpenRouter أو مفاتيح API الخاصة بك"
          },
          {
            "البند": "الهاتف",
            "ما تقوله المصادر": "APK لـ Android أو نسخة iPhone التجريبية عبر TestFlight، مقترن بتطبيق سطح المكتب"
          },
          {
            "البند": "عزل الأوامر",
            "ما تقوله المصادر": "Windows: WSL2 أو البيئة الأصلية بعد تفعيلها؛ Linux: bubblewrap وsocat"
          },
          {
            "البند": "المضيف الدائم",
            "ما تقوله المصادر": "جهاز Linux بنظام 64 بت، x64 أو ARM64، مثل NAS أو Raspberry Pi"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "للنماذج السحابية والإضافات والتحديثات والمرحّل؛ غير لازم مع Ollama وحده"
          }
        ],
        note: "يعتمد العتاد المطلوب على النموذج المحلي الذي تختاره؛ ولا تذكر المصادر حدًّا أدنى لـ PiBot نفسه."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد PiBot",
        content: [
          "**يتبع الترتيب [دليل البدء](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md).**"
        ],
        numberedItems: [
          "نزّل المثبّت من [صفحة التنزيل](https://pibot.space/en/download/).",
          "على macOS اسحب التطبيق إلى التطبيقات؛ وعلى Windows شغّل المثبّت؛ وعلى Ubuntu أو Debian ثبّت ملف .deb.",
          "افتح PiBot واختر نموذجًا: OpenRouter أو خطة ChatGPT أو Ollama المحلي أو مفتاح API.",
          "ادعُ بوتًا للدور المطلوب وامنح الأذونات التي تريدها فقط.",
          "على Windows فعّل عزل الأوامر عند الطلب؛ وعلى Linux تأكد من تثبيت bubblewrap وsocat.",
          "اختياري: اقرن هاتف Android أو iPhone لبدء المهام والموافقة عليها."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**وفق موقع المشروع وREADME وملاحظات الإصدار.**"
        ],
        items: [
          "**فرق البوتات.** تعمل بوتات مسمّاة في محادثات خاصة أو خطط جماعية وتمرّر المهام بينها؛ وتتابع التقدم والمخرجات وتغييرات الملفات وسجلات النشاط.",
          "**وكلاء البرمجة كبوتات.** وفق ملاحظات الإصدار يمكن لـ Claude Code وCodex وCursor (أصبح Grok Build) وOpenCode الانضمام والعمل داخل صندوق عزل PiBot بنفس بطاقات الموافقة.",
          "**الصوت.** أملِ في المحادثة أو تحدث إلى بوت أثناء عمله؛ وتقول ملاحظات الإصدار إن الصوت يبقى على حاسوبك. تُنزَّل نماذج الصوت منفصلة.",
          "**الهاتف والمشغّل.** اقرن هاتف Android أو iPhone لبدء المهام والموافقة على الإجراءات؛ وينفّذ المشغّل الأوامر على جهاز آخر ويعيد المخرجات لا المجلد.",
          "**الموافقات والتدقيق.** تمر كل أداة عبر محرك سياسات؛ وتُسجَّل الموافقات والأوامر وكل ما يخرج، ويطلب الإرسال والإنفاق والحذف النهائي تأكيدًا دائمًا.",
          "**النماذج.** نماذج محلية عبر Ollama أو OpenRouter أو مفاتيحك؛ ويتلقى المزوّد عبر الإنترنت السياق الذي يحتاجه الطلب.",
          "**إضافة المتصفح.** تتيح إضافات Chrome وEdge وBrave وFirefox للبوتات العمل في مجموعة علامات تبويب مخصصة وتسأل قبل إرسال أي نموذج."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يذكر [دليل النماذج](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) Ollama وLM Studio وoMLX (على Apple silicon) وvLLM.**"
        ],
        items: [
          "وفق الدليل تبقى الطلبات إلى نقطة محلية على حاسوبك؛ أما البحث والتطبيقات المتصلة فتستخدم الإنترنت.",
          "لإبقاء الطلبات المساعدة محلية أيضًا، اجعل النموذج المساعد يتبع النموذج المحلي الرئيسي أو اختر نموذجًا محليًا.",
          "يمكن إضافة أي بوابة متوافقة مع OpenAI كمزوّد مخصص."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**برمجة ومراجعة.** يعدّل Claude Code أو Codex الشيفرة ويشغّل بوت آخر الاختبارات.",
          "**الملفات.** يلخّص بوت ملفات PDF في مجلد مسموح؛ ويقول الموقع إن التغييرات قابلة للتراجع.",
          "**سؤال سريع.** Option+Space (وAlt+Space على Windows وLinux) لسؤال بوت من أي تطبيق.",
          "**المهام الدورية.** جدول مهمة أو شغّلها عند تغيّر مجلد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**يوقف Windows SmartScreen المثبّت.** يذكر README اختيار «مزيد من المعلومات» ثم «التشغيل على أي حال»؛ تأكد أن الملف من الموقع الرسمي.",
          "**توقّع التحكم بالحاسوب على Wayland.** يحتاج Linux إلى جلسة X11.",
          "**ترك المحادثة الصوتية مفتوحة قرب أشخاص آخرين أو مقاطع فيديو.** تقول ملاحظات الإصدار إنها لا تميّز المتحدثين وقد تعدّ كلامهم أوامر.",
          "**تحريك الفأرة لإيقاف مهمة.** استخدم «Stop»؛ فقد تستمر المهمة وفق ملاحظات الإصدار.",
          "**إرفاق الشاشة دون نظر.** يلتقط السؤال السريع كل النوافذ والإشعارات الظاهرة حينها."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق [سياسة الخصوصية](https://pibot.space/en/privacy/) يعمل جوهر PiBot على حاسوبك وتُخزَّن المحادثات والإعدادات والذاكرة وسجلات النشاط افتراضيًا على أجهزتك.** تستخدم الهواتف والمشغّلات اتصالات مشفّرة من طرف إلى طرف ولا يمرّر المرحّل الرسمي سوى بيانات مشفّرة. مع نموذج محلي يمكن أن تبقى الطلبات على حاسوبك؛ أما النموذج السحابي أو الخدمة المتصلة فيتلقى المحتوى اللازم.",
          "تقول السياسة إن نقرات التنزيل في الموقع وفحوص التحديث وخادم الترحيل تحتفظ بأعداد إجمالية حسب التاريخ والإصدار والمنصة ونوع الجهاز، دون عناوين IP أو معرّفات بين النقرات في إحصاءات التنزيل. ويقول المشروع إن التطبيق بلا قياس استخدام؛ وأول فحص تحديث في اليوم يحمل علامة ثابتة لإحصاء عمليات التثبيت. تستخدم إضافة Gmail خدمة تفويض تعالج رمز Google مؤقتًا ولا تحتفظ بالرموز."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر وليست نتائج تدقيق. لا تذكر السياسة والشروط شركة ولا عنوانًا ولا بلدًا."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يريد عدة بوتات ذكاء اصطناعي على حاسوبه**، مع موافقات يمكن إدارتها من الهاتف.",
          "**المطورون الذين يستخدمون Claude Code أو Codex** ويريدونهما في مجموعة مع بوتات أخرى.",
          "**مستخدمو Ollama** الذين يريدون فريق بوتات يبقي طلبات النموذج على الجهاز."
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
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "ما هي": "وكيل شخصي مفتوح المصدر يعمل عبر تطبيقات المحادثة",
            "اخترها عندما": "تريد مساعدًا يمكن الوصول إليه من تطبيقات المراسلة"
          },
          {
            "الأداة": "[Goose](/ar/power-local-llm/goose-review)",
            "ما هي": "وكيل مفتوح المصدر يدعم الإضافات ويعمل على حاسوبك",
            "اخترها عندما": "تريد وكيلًا يدعم الإضافات"
          },
          {
            "الأداة": "[MindRoom](/ar/power-local-llm/mindroom-review)",
            "ما هي": "وكلاء مفتوحو المصدر يعيشون في غرف محادثة بذاكرة مشتركة",
            "اخترها عندما": "تريد وكلاء داخل نظام محادثة"
          }
        ],
        note: "تحقّق من السعر والرخصة والمنصات في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل PiBot مجاني؟",
            a: "التطبيق مفتوح المصدر بترخيص Apache-2.0 ولا تذكر المصادر سعرًا أو خطة مدفوعة. تدفع لمزوّد النماذج الخاص بك إن استخدمت نموذجًا سحابيًا، أو تستخدم نماذج Ollama المحلية."
          },
          {
            q: "هل يعمل دون اتصال؟",
            a: "وفق صفحة نبذة يمكنك استخدام نموذج محلي عبر Ollama على سطح المكتب، فيمكن أن تبقى طلبات النموذج على حاسوبك. أما النماذج السحابية والإضافات والمرحّل فتحتاج إلى الإنترنت."
          },
          {
            q: "هل تعمل الأوامر داخل صندوق عزل؟",
            a: "نعم افتراضيًا وفق README. يستخدم macOS وLinux بيئة معزولة (يحتاج Linux إلى bubblewrap وsocat). وعلى Windows يصف [الدليل](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) WSL2 أو البيئة الأصلية، وعليك تفعيلها؛ ودون أيّ منهما يسأل PiBot أكثر."
          },
          {
            q: "من يصنع PiBot؟",
            a: "لا يذكر الموقع ولا المستودع شركة أو شخصًا، ولا يُذكر بلد؛ وتحيل سياسة الخصوصية إلى متتبع المشكلات في الموقع للتواصل."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "PiBot فريق بوتات مفتوح المصدر يُحدَّث بنشاط على حاسوبك، مع دعم Ollama وإدخال صوتي وموافقات من الهاتف ومثبّتات Mac موثّقة لدى Apple وسجل تدقيق. في المقابل: المطوّر غير مذكور، وتطبيق iPhone ما زال تجريبيًا، والشروط تقول إن الإصدار قيد التطوير. يناسب المستخدمين التقنيين الذين يوافقون على كل خطوة حساسة؛ ومن يحتاج إلى جهة مسؤولة موثّقة فلينتظر."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع PiBot](https://pibot.space/en/)، الصفحة الرئيسية وحول والتنزيل، قُرئ في 1 يناير 2027.",
          "[سياسة الخصوصية](https://pibot.space/en/privacy/) بتاريخ 19 نوفمبر 2026 و[الشروط](https://pibot.space/en/terms/).",
          "[مستودع PiBot](https://github.com/pibotspace/PiBot) وREADME و[الإصدار 0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1) بتاريخ 29 ديسمبر 2026.",
          "[دليل المستخدم](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md)، بما فيه [الموافقات](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows) و[النماذج](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review)، وكيل شخصي لتطبيقات المراسلة.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review)، وكيل مفتوح المصدر يدعم الإضافات.",
          "[مراجعة MindRoom](/ar/power-local-llm/mindroom-review)، وكلاء في غرف المحادثة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    title: "PiBot：电脑上的开源 AI 机器人团队",
    seoTitle: "PiBot：电脑上的开源 AI 机器人团队",
    intro: "PiBot（Pi Bot）是免费开源的桌面应用，多个命名的 AI 机器人在你的电脑上工作，在群聊中交接任务，并在配对的手机上请求批准。它的[官方网站](https://pibot.space/en/)有介绍，但未写明公司或开发者。据 [README](https://github.com/pibotspace/PiBot#readme)，0.4.0 版新增了语音输入和与机器人的语音对话。项目称命令默认在沙箱中运行；在 Windows 上需开启隔离（[指南](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)）。",
    metaDescription: "PiBot 是免费的开源应用，多个有名字的 AI 机器人在你的电脑上协作，可接入 Claude Code 或 Codex，并通过手机审批操作。",
    twitterDescription: "PiBot 是免费的开源应用，多个有名字的 AI 机器人在你的电脑上协作，可接入 Claude Code 或 Codex，并通过手机审批操作。",
    audience: "希望让多个 AI 机器人在自己电脑上工作，并需要了解系统要求、命令隔离和数据去向的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PiBot 评测",
    targetKeywords: [
      "pibot",
      "pi bot",
      "pibot 评测",
      "多机器人 AI 助手",
      "本地 AI 智能体团队",
      "pibot ollama",
      "手机审批 AI 智能体"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot是适用于macOS、Windows和Linux的免费开源桌面应用，多个命名的AI机器人在你的电脑上工作，可以包含Claude Code或Codex，并在配对的手机上请求批准；它可使用本地Ollama模型或你自己的服务商密钥。** **项目称命令默认在沙箱中运行；在 Windows 上需开启基于 WSL2 或 Windows 沙箱的隔离。**",
    quickAnswerTop: {
      zh: {
        question: "PiBot在本地运行吗，会收集数据吗？",
        answer: "据开发者称，核心在你的电脑上运行，聊天、记忆和设置保存在你的设备上。除非使用Ollama，请求会发送给所选的模型服务商；据隐私政策，更新检查和官方中继会保存汇总计数。",
        bullets: [
          "提供macOS、Windows和Linux桌面应用、Android应用、Runner，以及TestFlight上的iPhone测试版。",
          "应用采用Apache-2.0，免费；若使用云端模型，需向自己的服务商付费。",
          "服务条款（2026 年 11 月 16 日）称当前版本仍在开发和测试中。"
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
        label: "安装PiBot之前",
        anchor: "before-you-install"
      },
      {
        label: "PiBot是什么？",
        anchor: "what-is-pibot"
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
        label: "如何设置 PiBot",
        anchor: "setup"
      },
      {
        label: "资料证实的功能",
        anchor: "key-features"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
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
            text: "PiBot是一款免费的开源桌面应用，命名的AI机器人处理你的文件和命令、相互交接工作，并在高风险步骤前等待你的批准。"
          },
          {
            type: "plain-terms",
            text: "你配置模型、创建机器人，在聊天或群组计划中给它们分配任务，然后在桌面或配对的手机上批准或拒绝敏感操作。"
          }
        ],
        items: [
          "维护情况：0.4.1 版于 2026 年 12 月 29 日[发布](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)。",
          "智能体：据版本说明，Claude Code、Codex、Cursor（现名 Grok Build）和OpenCode可作为机器人加入；模型可以是本地Ollama或你自己的密钥。",
          "许可证：Apache-2.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未亲自动手测试 PiBot。本评测依据 PiBot 的网站、代码仓库和用户指南。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装PiBot之前",
        content: [
          "**让机器人访问真实文件前，请先确认本机的命令隔离情况和测试版状态。**"
        ],
        items: [
          "Windows：[指南](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)称，开启后隔离使用 WSL2 或 Windows 原生沙箱；未开启时，PiBot 在执行命令前会更频繁地询问。[服务条款](https://pibot.space/en/terms/)称当前版本仍在开发和测试中。",
          "限制：iPhone应用是TestFlight上的公开测试版，[下载页面](https://pibot.space/cn/download/)称桌面安装包已通过Apple公证。",
          "注意：机器人会读取你允许的文件夹中的文件，并把所需上下文发给所选模型服务商；若提示词必须留在本机，请用 Ollama。用 ChatGPT 套餐登录或添加编程代理前，请先查看服务商条款。",
          "替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[Goose](/zh/power-local-llm/goose-review)或[MindRoom](/zh/power-local-llm/mindroom-review)，下文有对比。"
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "PiBot是什么？",
        content: [
          "**PiBot是一款以本地为主的多智能体应用：你创建命名的机器人，在私聊或群组计划中分配工作，并跟踪进度、交付物、文件改动和活动日志。** 据[关于页面](https://pibot.space/cn/about/)，已安装的编程智能体（如Claude Code和Codex）可作为机器人加入，工具遵循权限规则，批准卡片也会出现在配对的手机上。",
          "网站描述了四个部分：配置模型后即可独立运行的桌面应用；用于发起任务和处理批准的Android或iPhone手机；在另一台机器上执行命令的Runner；以及面向Linux服务器、Raspberry Pi或NAS的常驻主机。浏览器扩展让机器人在你自己的浏览器中工作。网站没有说明PiBot由谁制作。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**PiBot可从其网站和GitHub免费下载桌面版和Android版；iPhone版是TestFlight测试版。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取途径": "[下载PiBot](https://pibot.space/cn/download/)，适用于Apple芯片或Intel的DMG，据网站称已通过Apple公证"
          },
          {
            "项目": "Windows",
            "获取途径": "[下载PiBot](https://pibot.space/cn/download/)，EXE安装程序"
          },
          {
            "项目": "Linux",
            "获取途径": "[下载PiBot](https://pibot.space/cn/download/)，AppImage（x64）或.deb（amd64）"
          },
          {
            "项目": "Android",
            "获取途径": "[下载PiBot](https://pibot.space/cn/download/)，APK安装包"
          },
          {
            "项目": "iPhone",
            "获取途径": "[下载PiBot](https://pibot.space/cn/download/)，通过TestFlight的公开测试版"
          },
          {
            "项目": "源代码",
            "获取途径": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot)，Apache-2.0"
          },
          {
            "项目": "Runner和主机",
            "获取途径": "[下载PiBot](https://pibot.space/cn/download/)，Runner安装包和Linux常驻主机压缩包"
          }
        ],
        note: "最新版本为 2026 年 12 月 29 日的 [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)。README 称 Windows 版本尚未进行代码签名。[隐私政策](https://pibot.space/en/privacy/)最后更新于 2026 年 11 月 19 日。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**PiBot需要受支持的桌面系统和要连接的模型；资料未给出最低硬件要求。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "桌面",
            "来源说明": "macOS 13 及以上（Apple 芯片或 Intel）、64 位 Windows 10 / 11，或 64 位 x86 Linux"
          },
          {
            "项目": "模型",
            "来源说明": "本地Ollama、OpenRouter或你自己的API密钥"
          },
          {
            "项目": "手机",
            "来源说明": "Android APK或iPhone TestFlight测试版，与桌面应用配对"
          },
          {
            "项目": "命令隔离",
            "来源说明": "Windows：开启 WSL2 或原生沙箱；Linux：bubblewrap、socat"
          },
          {
            "项目": "常驻主机",
            "来源说明": "64位Linux设备，x64或ARM64，如NAS或Raspberry Pi"
          },
          {
            "项目": "互联网",
            "来源说明": "云端模型、插件、更新和中继需要；仅用Ollama时不需要"
          }
        ],
        note: "硬件需求取决于你选择的本地模型；资料未给出PiBot本身的最低要求。"
      },
      setup: {
        id: "setup",
        title: "如何设置 PiBot",
        content: [
          "**步骤顺序依照[入门指南](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md)。**"
        ],
        numberedItems: [
          "从[下载页面](https://pibot.space/en/download/)获取安装包。",
          "macOS 把应用拖入“应用程序”；Windows 运行安装程序；Ubuntu 或 Debian 安装 .deb。",
          "打开 PiBot 选择模型：OpenRouter、ChatGPT 套餐、本地 Ollama 或自己的 API 密钥。",
          "按需要邀请一个角色的机器人，只授予你愿意给的权限。",
          "Windows 上按提示开启命令隔离；Linux 上确认已安装 bubblewrap 和 socat。",
          "可选：配对安卓手机或 iPhone，用于发起任务和审批。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**依据项目网站、README 和版本说明。**"
        ],
        items: [
          "**机器人团队。** 命名的机器人在私聊或群组计划中工作并相互交接任务；你可以跟踪进度、交付物、文件改动和活动日志。",
          "**作为机器人的编程智能体。** 据版本说明，Claude Code、Codex、Cursor（现名 Grok Build）和OpenCode可以加入，并在PiBot的沙盒中使用相同的批准卡片运行。",
          "**语音。**可在聊天中语音输入，或在机器人工作时与它对话；版本说明称音频留在本机。语音模型需另行下载。",
          "**手机和Runner。** 配对Android或iPhone来发起任务并批准操作；Runner在另一台机器上执行命令，返回输出而不是文件夹。",
          "**批准与审计。** 每次工具调用都经过策略引擎；批准、命令和一切外发内容都会被记录，发送、花钱和永久删除始终需要确认。",
          "**模型。** 通过Ollama使用本地模型、OpenRouter或你自己的密钥；在线服务商会收到请求所需的上下文。",
          "**浏览器扩展。** Chrome、Edge、Brave和Firefox的扩展让机器人在专用标签组中工作，并在提交表单前询问。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**[模型指南](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)列出 Ollama、LM Studio、oMLX（Apple 芯片）和 vLLM。**"
        ],
        items: [
          "指南称发给本地端点的请求留在本机；网页搜索和连接的应用仍需联网。",
          "若辅助请求也要留在本地，让辅助模型跟随本地主模型或选用本地模型。",
          "任何兼容 OpenAI 的网关都可添加为自定义服务商。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**写码与审查。**让 Claude Code 或 Codex 改代码，另一个机器人跑测试。",
          "**文件。**让机器人总结获准文件夹中的 PDF；网站称改动可以撤销。",
          "**快速提问。**在任何应用中按 Option+Space（Windows 和 Linux 为 Alt+Space）向机器人提问。",
          "**例行任务。**定时执行，或由文件夹变化触发。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Windows SmartScreen 拦下安装程序。**README 的做法是点“更多信息”再点“仍要运行”；请先确认文件来自官方网站。",
          "**指望在 Wayland 上操作电脑。**Linux 需要 X11 会话。",
          "**在他人或视频旁一直开着语音对话。**版本说明称它分不清说话人，可能把别人的话当成指令。",
          "**靠移动鼠标来停止任务。**请点 “Stop”；版本说明称任务可能继续运行。",
          "**不看屏幕就附带截图。**快速提问会截下当时可见的所有窗口和通知。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据[隐私政策](https://pibot.space/cn/privacy/)，PiBot的核心在你的电脑上运行，对话、设置、记忆和活动日志默认保存在你的设备上。** 手机和Runner使用端到端加密连接，官方中继只转发加密数据。使用本地模型时请求可留在你的电脑上；云端模型或已连接的服务会收到所需内容。",
          "政策称网站下载点击、应用更新检查和中继服务按日期、版本、平台或设备类型保存汇总计数，下载统计中不含 IP 地址或跨点击标识。项目称应用没有遥测；每天首次更新检查会带一个固定标记，用于统计安装量。Gmail 插件使用授权服务，临时处理 Google 授权码且不保存令牌。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说明，并非审计结果。政策和条款未写明公司、地址或国家。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**想在自己的电脑上运行多个AI机器人的人**，并可用手机处理批准。",
          "**使用Claude Code或Codex的开发者**，希望把它们与其他机器人放在同一个群组。",
          "**Ollama用户**，想要能把模型请求留在本机的机器人团队。"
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
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "定位": "通过聊天应用运行的开源个人智能体",
            "适用场景": "你想要一个能通过消息应用联系的助手"
          },
          {
            "工具": "[Goose](/zh/power-local-llm/goose-review)",
            "定位": "在你电脑上工作、支持扩展的开源智能体",
            "适用场景": "你想要支持扩展的智能体"
          },
          {
            "工具": "[MindRoom](/zh/power-local-llm/mindroom-review)",
            "定位": "生活在聊天室里、共享记忆的开源智能体",
            "适用场景": "你想要聊天系统中的智能体"
          }
        ],
        note: "价格、许可证和平台请在各项目页面核对。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "PiBot免费吗？",
            a: "该应用采用Apache-2.0开源，资料中没有价格或付费方案。若使用云端模型，需向自己的模型服务商付费，或者使用本地Ollama模型。"
          },
          {
            q: "可以离线使用吗？",
            a: "据关于页面，你可以在桌面上通过Ollama使用本地模型，因此模型请求可以留在你的电脑上。云端模型、插件和中继需要互联网。"
          },
          {
            q: "命令是在沙盒中运行吗？",
            a: "据 README，默认是。macOS 和 Linux 使用沙箱（Linux 需要 bubblewrap 和 socat）。Windows 方面，[指南](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)介绍了需手动开启的 WSL2 或原生沙箱；两者都没有时，PiBot 会更频繁地询问。"
          },
          {
            q: "PiBot是谁做的？",
            a: "网站和代码仓库未写明公司或个人，也未标明国家；隐私政策让用户通过网站的 issue 跟踪页联系。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "PiBot 是一个持续更新的开源机器人团队，支持 Ollama、语音输入、手机审批、经公证的 Mac 安装包和审计日志。需要权衡的是：开发者未署名、iPhone 应用仍在测试、条款称版本仍在开发中。适合愿意逐一批准风险操作的技术用户；需要书面责任主体的用户可以再等等。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[PiBot 网站](https://pibot.space/en/)（首页、简介、下载页），2027 年 1 月 1 日查阅。",
          "[隐私政策](https://pibot.space/en/privacy/)（2026 年 11 月 19 日）和[服务条款](https://pibot.space/en/terms/)。",
          "[PiBot 代码仓库](https://github.com/pibotspace/PiBot)、README 和 [0.4.1 版](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)（2026 年 12 月 29 日）。",
          "[用户指南](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md)，含[审批](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)和[模型](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)章节。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[OpenClaw评测](/zh/power-local-llm/openclaw-review)，面向消息应用的个人智能体。",
          "[Goose评测](/zh/power-local-llm/goose-review)，支持扩展的开源智能体。",
          "[MindRoom评测](/zh/power-local-llm/mindroom-review)，聊天室中的智能体。",
          "[本地AI软件目录](/zh/directory)，更多本地AI工具。"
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
    title: "PiBot: 내 PC에서 일하는 오픈소스 AI 봇 팀",
    seoTitle: "PiBot: 내 PC에서 일하는 오픈소스 AI 봇 팀",
    intro: "PiBot(Pi Bot)은 이름을 붙인 여러 AI 봇이 내 컴퓨터에서 일하고, 그룹 채팅에서 작업을 넘기며, 연결한 휴대폰에서 승인을 요청하는 무료 오픈소스 데스크톱 앱입니다. [공식 사이트](https://pibot.space/en/)에 소개되어 있으며 회사나 개발자 이름은 밝히지 않습니다. [README](https://github.com/pibotspace/PiBot#readme)에 따르면 0.4.0에서 음성 입력과 봇과의 음성 대화가 추가되었습니다. 프로젝트에 따르면 명령은 기본적으로 샌드박스에서 실행되며, Windows에서는 격리를 직접 켭니다([가이드](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)).",
    metaDescription: "PiBot은 이름 붙은 여러 AI 봇이 내 컴퓨터에서 함께 일하는 무료 오픈소스 앱입니다. Claude Code나 Codex도 넣을 수 있고 승인은 휴대폰으로 합니다.",
    twitterDescription: "PiBot은 이름 붙은 여러 AI 봇이 내 컴퓨터에서 함께 일하는 무료 오픈소스 앱입니다. Claude Code나 Codex도 넣을 수 있고 승인은 휴대폰으로 합니다.",
    audience: "여러 AI 봇을 자신의 컴퓨터에서 일하게 하려는 사용자로, 요구 사항, 명령 격리, 외부로 나가는 데이터를 알아야 하는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PiBot 리뷰",
    targetKeywords: [
      "pibot",
      "pi bot",
      "pibot 리뷰",
      "멀티 봇 AI 어시스턴트",
      "로컬 AI 에이전트 팀",
      "pibot ollama",
      "휴대폰 승인 AI 에이전트"
    ],
    current_models_mentioned: [
      "Ollama",
      "Claude Code",
      "Codex"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**PiBot은 macOS, Windows, Linux용 무료 오픈소스 데스크톱 앱으로, 이름이 있는 여러 AI 봇이 내 컴퓨터에서 일하고 Claude Code나 Codex도 포함할 수 있으며 연결한 휴대폰에서 승인을 요청합니다. 로컬 Ollama 모델이나 내 공급자 키로 작동합니다.** **프로젝트에 따르면 명령은 기본적으로 샌드박스에서 실행되며, Windows에서는 WSL2 또는 Windows 샌드박스 격리를 켭니다.**",
    quickAnswerTop: {
      ko: {
        question: "PiBot은 로컬에서 실행되며 데이터를 수집하나요?",
        answer: "제작자에 따르면 핵심 부분은 내 컴퓨터에서 실행되고 채팅, 메모리, 설정은 내 기기에 저장됩니다. Ollama를 쓰지 않으면 요청은 선택한 모델 공급자로 갑니다. 개인정보 처리방침에 따르면 업데이트 확인과 공식 릴레이는 집계된 횟수를 보관합니다.",
        bullets: [
          "macOS, Windows, Linux 데스크톱 앱, Android 앱, 러너, TestFlight의 iPhone 베타가 있습니다.",
          "앱은 Apache-2.0으로 무료이며, 클라우드 모델을 쓰면 직접 공급자에게 비용을 냅니다.",
          "이용 약관(2026년 11월 16일)은 현재 버전이 아직 개발과 테스트 중이라고 밝힙니다."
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
        label: "PiBot을 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "PiBot이란?",
        anchor: "what-is-pibot"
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
        label: "PiBot 설정 방법",
        anchor: "setup"
      },
      {
        label: "출처로 확인된 기능",
        anchor: "key-features"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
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
            text: "PiBot은 이름이 있는 AI 봇이 파일과 명령을 다루고 서로 작업을 넘기며 위험한 단계에서는 승인을 기다리는 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "모델을 설정하고 봇을 만들어 채팅이나 그룹 계획으로 작업을 맡긴 뒤, 데스크톱이나 연결한 휴대폰에서 민감한 동작을 승인하거나 거부합니다."
          }
        ],
        items: [
          "유지 관리: 2026년 12월 29일 0.4.1이 [출시](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)되었습니다.",
          "에이전트: 릴리스 노트에 따르면 Claude Code, Codex, Cursor(현 Grok Build), OpenCode를 봇으로 추가할 수 있으며, 모델은 로컬 Ollama나 내 키입니다.",
          "라이선스: Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 PiBot을 직접 테스트하지 않았습니다. 이 리뷰는 PiBot 사이트, 저장소, 사용 설명서를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PiBot을 설치하기 전에",
        content: [
          "**봇에게 실제 파일 접근 권한을 주기 전에 내 시스템의 명령 격리와 베타 상태를 확인하세요.**"
        ],
        items: [
          "Windows: [가이드](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)에 따르면 격리를 켜면 WSL2 또는 Windows 기본 샌드박스를 사용합니다. 켜지 않으면 PiBot이 명령 실행 전에 더 자주 묻습니다. [약관](https://pibot.space/en/terms/)은 현재 버전이 아직 개발과 테스트 중이라고 밝힙니다.",
          "제한: iPhone 앱은 TestFlight 공개 베타이며, [다운로드 페이지](https://pibot.space/en/download/)는 데스크톱 설치 파일이 Apple 공증을 받았다고 밝힙니다.",
          "주의: 봇은 허용한 폴더의 파일을 읽고 필요한 문맥을 선택한 모델 제공업체에 보냅니다. 프롬프트를 컴퓨터에 남겨야 한다면 Ollama를 쓰세요. ChatGPT 요금제로 로그인하거나 코딩 에이전트를 추가하기 전에 제공업체 약관을 확인하세요.",
          "대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [Goose](/ko/power-local-llm/goose-review), [MindRoom](/ko/power-local-llm/mindroom-review)를 아래에서 비교합니다."
        ]
      },
      overview: {
        id: "what-is-pibot",
        title: "PiBot이란?",
        content: [
          "**PiBot은 로컬 중심의 멀티 에이전트 앱입니다. 이름이 있는 봇을 만들고 개인 채팅이나 그룹 계획으로 일을 맡기며 진행 상황, 결과물, 파일 변경, 활동 로그를 확인합니다.** [소개 페이지](https://pibot.space/en/about/)에 따르면 Claude Code와 Codex 같은 설치된 코딩 에이전트도 봇으로 추가할 수 있고, 도구는 권한 규칙을 따르며 승인 카드는 연결한 휴대폰에도 표시됩니다.",
          "사이트는 네 가지 구성 요소를 설명합니다. 모델을 설정하면 단독으로 작동하는 데스크톱 앱, 작업 시작과 승인용 Android 또는 iPhone, 다른 기기에서 명령을 실행하는 러너, Linux 서버·Raspberry Pi·NAS용 상시 가동 호스트입니다. 브라우저 확장으로 봇이 내 브라우저에서 일할 수 있습니다. 사이트는 PiBot을 누가 만드는지 밝히지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**PiBot은 사이트와 GitHub에서 데스크톱과 Android용을 무료로 받을 수 있고, iPhone 앱은 TestFlight 베타입니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[PiBot 다운로드](https://pibot.space/en/download/), Apple 실리콘 또는 Intel용 DMG, 사이트에 따르면 Apple 공증"
          },
          {
            "항목": "Windows",
            "받는 방법": "[PiBot 다운로드](https://pibot.space/en/download/), EXE 설치 파일"
          },
          {
            "항목": "Linux",
            "받는 방법": "[PiBot 다운로드](https://pibot.space/en/download/), AppImage(x64) 또는 .deb(amd64)"
          },
          {
            "항목": "Android",
            "받는 방법": "[PiBot 다운로드](https://pibot.space/en/download/), APK 설치 파일"
          },
          {
            "항목": "iPhone",
            "받는 방법": "[PiBot 다운로드](https://pibot.space/en/download/), TestFlight 공개 베타"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0"
          },
          {
            "항목": "러너와 호스트",
            "받는 방법": "[PiBot 다운로드](https://pibot.space/en/download/), 러너 설치 파일과 Linux 상주 호스트 압축 파일"
          }
        ],
        note: "최신 버전은 2026년 12월 29일의 [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)입니다. README에 따르면 Windows 릴리스는 아직 코드 서명이 없습니다. [개인정보 처리방침](https://pibot.space/en/privacy/)은 2026년 11월 19일에 마지막으로 갱신되었습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**PiBot에는 지원되는 데스크톱 시스템과 연결할 모델이 필요하며, 출처는 최소 하드웨어 요건을 밝히지 않습니다.**"
        ],
        columns: [
          "항목",
          "출처 내용"
        ],
        rows: [
          {
            "항목": "데스크톱",
            "출처 내용": "macOS 13 이상(Apple silicon 또는 Intel), 64비트 Windows 10 / 11, 64비트 x86 Linux"
          },
          {
            "항목": "모델",
            "출처 내용": "로컬 Ollama, OpenRouter 또는 내 API 키"
          },
          {
            "항목": "휴대폰",
            "출처 내용": "Android APK 또는 iPhone TestFlight 베타, 데스크톱 앱과 연결"
          },
          {
            "항목": "명령 격리",
            "출처 내용": "Windows: WSL2 또는 기본 샌드박스 켜기; Linux: bubblewrap, socat"
          },
          {
            "항목": "상시 가동 호스트",
            "출처 내용": "64비트 Linux 기기, x64 또는 ARM64, NAS나 Raspberry Pi 등"
          },
          {
            "항목": "인터넷",
            "출처 내용": "클라우드 모델, 플러그인, 업데이트, 릴레이에 필요. Ollama만 쓰면 불필요"
          }
        ],
        note: "하드웨어 요건은 고른 로컬 모델에 따라 다르며, PiBot 자체의 최소 사양은 출처에 없습니다."
      },
      setup: {
        id: "setup",
        title: "PiBot 설정 방법",
        content: [
          "**순서는 [시작 가이드](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md)를 따릅니다.**"
        ],
        numberedItems: [
          "[다운로드 페이지](https://pibot.space/en/download/)에서 설치 파일을 받습니다.",
          "macOS는 앱을 응용 프로그램으로 끌고, Windows는 설치 프로그램을 실행하며, Ubuntu나 Debian은 .deb를 설치합니다.",
          "PiBot을 열고 모델을 고릅니다: OpenRouter, ChatGPT 요금제, 로컬 Ollama 또는 API 키.",
          "필요한 역할의 봇을 초대하고 원하는 권한만 허용합니다.",
          "Windows는 안내가 나오면 명령 격리를 켜고, Linux는 bubblewrap과 socat 설치를 확인합니다.",
          "선택: Android 휴대폰이나 iPhone을 연결해 작업 시작과 승인에 씁니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**프로젝트 사이트, README, 릴리스 노트 기준입니다.**"
        ],
        items: [
          "**봇 팀.** 이름이 있는 봇이 개인 채팅이나 그룹 계획에서 일하고 서로 작업을 넘깁니다. 진행 상황, 결과물, 파일 변경, 활동 로그를 볼 수 있습니다.",
          "**봇으로서의 코딩 에이전트.** 릴리스 노트에 따르면 Claude Code, Codex, Cursor(현 Grok Build), OpenCode가 참여할 수 있으며 같은 승인 카드 아래 PiBot 샌드박스에서 실행됩니다.",
          "**음성.** 채팅에 받아쓰기하거나 작업 중인 봇과 대화합니다. 릴리스 노트에 따르면 오디오는 컴퓨터에 남습니다. 음성 모델은 별도로 내려받습니다.",
          "**휴대폰과 러너.** Android나 iPhone을 연결해 작업을 시작하고 동작을 승인합니다. 러너는 다른 기기에서 명령을 실행하고 폴더가 아닌 출력을 돌려줍니다.",
          "**승인과 감사.** 모든 도구 호출은 정책 엔진을 거치며, 승인, 명령, 외부로 나가는 모든 것이 기록됩니다. 전송, 지출, 영구 삭제는 항상 확인을 요구합니다.",
          "**모델.** Ollama를 통한 로컬 모델, OpenRouter, 내 키를 사용합니다. 온라인 공급자는 요청에 필요한 맥락을 받습니다.",
          "**브라우저 확장.** Chrome, Edge, Brave, Firefox 확장으로 봇이 전용 탭 그룹에서 일하며 양식을 제출하기 전에 묻습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**[모델 가이드](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways)는 Ollama, LM Studio, oMLX(Apple silicon), vLLM을 언급합니다.**"
        ],
        items: [
          "가이드에 따르면 로컬 엔드포인트로 보내는 요청은 컴퓨터에 남습니다. 웹 검색과 연결 앱은 여전히 인터넷을 사용합니다.",
          "보조 요청도 로컬에 두려면 보조 모델이 로컬 주 모델을 따르게 하거나 로컬 모델을 고릅니다.",
          "OpenAI 호환 게이트웨이는 사용자 제공업체로 추가할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**코드와 검토.** Claude Code나 Codex가 코드를 바꾸고 다른 봇이 테스트를 실행합니다.",
          "**파일.** 허용한 폴더의 PDF를 요약시킵니다. 사이트에 따르면 변경은 되돌릴 수 있습니다.",
          "**빠른 질문.** Option+Space(Windows와 Linux는 Alt+Space)로 어느 앱에서든 봇에게 묻습니다.",
          "**정기 작업.** 일정을 정하거나 폴더 변경으로 실행합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Windows SmartScreen이 설치를 막음.** README는 “추가 정보” 후 “실행”을 안내합니다. 공식 사이트에서 받았는지 먼저 확인하세요.",
          "**Wayland에서 컴퓨터 조작을 기대하기.** Linux는 X11 세션이 필요합니다.",
          "**다른 사람이나 영상 옆에서 음성 대화를 켜 두기.** 릴리스 노트에 따르면 화자를 구분하지 못해 그 말을 지시로 받아들일 수 있습니다.",
          "**마우스를 움직여 작업을 멈추려 하기.** “Stop”을 누르세요. 릴리스 노트에 따르면 작업이 계속될 수 있습니다.",
          "**확인 없이 화면 첨부.** 빠른 질문은 그 순간 보이는 모든 창과 알림을 캡처합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 처리방침](https://pibot.space/en/privacy/)에 따르면 PiBot의 핵심은 내 컴퓨터에서 실행되며 대화, 설정, 메모리, 활동 로그는 기본적으로 내 기기에 저장됩니다.** 휴대폰과 러너는 종단 간 암호화 연결을 쓰고 공식 릴레이는 암호화된 데이터만 전달합니다. 로컬 모델을 쓰면 요청이 컴퓨터에 머물 수 있고, 클라우드 모델이나 연결된 서비스는 필요한 내용을 받습니다.",
          "처리방침에 따르면 웹사이트 다운로드 클릭, 앱 업데이트 확인, 릴레이는 날짜, 버전, 플랫폼, 기기 종류별 합계를 보관하며 다운로드 통계에는 IP 주소나 클릭 간 식별자가 없습니다. 프로젝트는 앱에 텔레메트리가 없다고 밝힙니다. 하루 첫 업데이트 확인에는 설치 수를 세는 고정 표시가 붙습니다. Gmail 플러그인은 Google 인증 코드를 잠시 처리하고 토큰은 보관하지 않는 인증 서비스를 사용합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발자의 설명이며 감사 결과가 아닙니다. 처리방침과 약관에는 회사, 주소, 국가가 적혀 있지 않습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**자기 컴퓨터에서 여러 AI 봇을 돌리고 싶은 분**, 휴대폰으로 승인을 처리할 수 있습니다.",
          "**Claude Code나 Codex를 쓰는 개발자**로 다른 봇과 한 그룹에 두고 싶은 분.",
          "**Ollama 사용자**로 모델 요청을 기기에 둘 수 있는 봇 팀을 원하는 분."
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
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "무엇인가": "채팅 앱을 통해 작동하는 오픈소스 개인 에이전트",
            "선택할 때": "메시지 앱으로 접근하는 어시스턴트를 원한다"
          },
          {
            "도구": "[Goose](/ko/power-local-llm/goose-review)",
            "무엇인가": "내 컴퓨터에서 일하는 확장 지원 오픈소스 에이전트",
            "선택할 때": "확장을 지원하는 에이전트를 원한다"
          },
          {
            "도구": "[MindRoom](/ko/power-local-llm/mindroom-review)",
            "무엇인가": "공유 메모리로 채팅방에서 사는 오픈소스 에이전트",
            "선택할 때": "채팅 시스템 안의 에이전트를 원한다"
          }
        ],
        note: "가격, 라이선스, 플랫폼은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "PiBot은 무료인가요?",
            a: "앱은 Apache-2.0 오픈소스이며 출처에 가격이나 유료 요금제 언급이 없습니다. 클라우드 모델을 쓰면 자신의 모델 공급자에게 비용을 내거나, 로컬 Ollama 모델을 씁니다."
          },
          {
            q: "오프라인에서 작동하나요?",
            a: "소개 페이지에 따르면 데스크톱에서 Ollama를 통해 로컬 모델을 쓸 수 있어 모델 요청을 컴퓨터에 둘 수 있습니다. 클라우드 모델, 플러그인, 릴레이는 인터넷이 필요합니다."
          },
          {
            q: "명령은 샌드박스에서 실행되나요?",
            a: "README에 따르면 기본값입니다. macOS와 Linux는 샌드박스를 사용합니다(Linux는 bubblewrap과 socat 필요). Windows는 [가이드](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)가 설명하는 WSL2 또는 기본 샌드박스를 켜야 하며, 둘 다 없으면 PiBot이 더 자주 묻습니다."
          },
          {
            q: "PiBot은 누가 만드나요?",
            a: "사이트와 저장소에는 회사나 개인 이름이 없고 국가도 밝히지 않습니다. 개인정보 처리방침은 연락처로 웹사이트 이슈 트래커를 안내합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "PiBot은 활발히 업데이트되는 오픈소스 봇 팀으로 Ollama, 음성 입력, 휴대폰 승인, 공증된 Mac 설치 파일, 감사 로그를 제공합니다. 반면 개발자가 밝혀지지 않았고 iPhone 앱은 베타이며 약관은 아직 개발 중이라고 합니다. 위험한 단계를 하나씩 승인할 기술 사용자에게 맞고, 문서화된 책임 주체가 필요하면 기다리는 편이 낫습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[PiBot 사이트](https://pibot.space/en/) 홈, 소개, 다운로드 페이지, 2027년 1월 1일 확인.",
          "[개인정보 처리방침](https://pibot.space/en/privacy/)(2026년 11월 19일)과 [약관](https://pibot.space/en/terms/).",
          "[PiBot 저장소](https://github.com/pibotspace/PiBot), README와 [0.4.1](https://github.com/pibotspace/PiBot/releases/tag/v0.4.1)(2026년 12월 29일).",
          "[사용 설명서](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/01-getting-started.md), [승인](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/05-approvals-and-permissions.md#command-isolation-on-windows)과 [모델](https://github.com/pibotspace/PiBot/blob/main/docs/guide/en/09-models-and-keys.md#local-models-and-custom-gateways) 장 포함."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review), 메시지 앱용 개인 에이전트.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review), 확장을 지원하는 오픈소스 에이전트.",
          "[MindRoom 리뷰](/ko/power-local-llm/mindroom-review), 채팅방의 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory), 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
