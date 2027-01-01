// Codeg Review: open-source (Apache-2.0) multi-agent coding workspace; runs vendor agent CLIs, ships no model
// Slug: codeg-review
// Sources (all read 2026-12-25, no hands-on testing): GitHub README, API, release v0.60.0, LICENSE, docs/CLIENT-PRIVACY.md and source of
// spacering-net/codeg; docs.codeg.app (installation, privacy, authentication, computer use, voice input, deployment, supported agents);
// spacering.net privacy + terms; issue #1070; Apple lookup API for "Codeg Client". Fact file: docs/name-search-facts/codeg.md.
// Last upstream update 2026-12-25 (release v0.60.0) -> no stale warning. No paid price on any storefront read, so no currency localisation.
// HQ unset. No founder badge.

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
    originalSource: "https://docs.codeg.app",
    nugget: {
      angle: "run coding agents side by side and switch mid-conversation",
      fact: "According to the project, Codeg runs 21 built-in coding agents plus any Agent Client Protocol agent in one workspace, and since 0.61.0 you can switch to another agent in the middle of a conversation.",
      sourceUrl: "https://github.com/spacering-net/codeg/releases/tag/v0.61.0",
      readDate: "2027-01-01"
    },
    heroImage: "/images/codeg-review-hero-en.webp",
    title: "Codeg Review: Run Your Coding Agents in One Workspace",
    seoTitle: "Codeg Review: Run Your Coding Agents in One Workspace",
    intro: "[Codeg](https://docs.codeg.app) is an Apache-2.0 workspace for coding agents on a desktop, your own server or Docker, with apps for phones. The latest release is 0.62.1 of 1 January 2027.",
    metaDescription: "Codeg review: run Claude Code, Codex and other coding agents side by side, switch mid-conversation, and set up local models, remote access and safety.",
    twitterDescription: "Codeg review: run Claude Code, Codex and other coding agents side by side, switch mid-conversation, and set up local models, remote access and safety.",
    audience: "Developers who use coding agents and want to know what Codeg needs, what stays on their computer and what the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg review",
    targetKeywords: [
      "codeg review",
      "codeg",
      "codeg app",
      "codeg github",
      "codeg multi agent workspace",
      "codeg docker",
      "codeg mobile app"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg is a free, open-source workspace that runs coding agents such as Claude Code, Codex and OpenCode side by side, and since version 0.61.0 you can switch to another agent in the middle of a conversation.** **You bring the agent sign-ins or API keys: Codeg ships no model of its own.**",
    quickAnswerTop: {
      en: {
        question: "Is Codeg a local AI app?",
        answer: "Partly: the workspace and your data stay on your computer or server, while each agent sends prompts and code to the model provider you set up. Since 0.61.0 that provider can be Ollama or LM Studio on your own computer for supported agents.",
        bullets: [
          "Runs many coding agents in one workspace.",
          "Free and Apache-2.0 licensed.",
          "Desktop, server, Docker, iOS and Android."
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
        label: "What Is Codeg?",
        anchor: "what-is-codeg"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Hardware Requirements",
        anchor: "requirements"
      },
      {
        label: "Setup Steps",
        anchor: "setup"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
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
            text: "Codeg is a shared workspace that imports, runs and coordinates the coding agents you already use."
          },
          {
            type: "plain-terms",
            text: "You install one app, connect agent tools to it, and manage their conversations, files and Git work in one window or from your phone."
          }
        ],
        items: [
          "Latest release: 0.62.1 of 1 January 2027, with commits the same day.",
          "Agents: the README lists 21 built in, and any agent that speaks the Agent Client Protocol can be added.",
          "Local models: Ollama and LM Studio on your own computer are listed as providers since 0.61.0.",
          "Windows: the installer has no Authenticode certificate, so SmartScreen may warn you.",
          "Telemetry: the project says the app has no analytics or tracking."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the README, documentation, releases and issue tracker, read on 1 January 2027. PromptQuorum has not installed or tested Codeg."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Codeg",
        content: "**Plan for the agents first: Codeg manages them, but it does not give you model access.**",
        items: [
          "Not a model: the [installation guide](https://docs.codeg.app/getting-started/installation) says you need at least one agent command-line tool; the npx-based ones also need Node.js.",
          "Local models: the [0.61.0 release notes](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) list Ollama and LM Studio on your own computer as providers. Your own provider now also works with Kimi Code, Cline, Grok, GitHub Copilot and ZCode.",
          "Unsigned on Windows: the [installation guide](https://docs.codeg.app/getting-started/installation) says macOS builds are signed and notarized, while the Windows installer may show an \"unknown publisher\" notice.",
          "Antivirus reports: users report detections of the Windows app since 0.41.2 in [an open issue](https://github.com/spacering-net/codeg/issues/1070). The maintainer checked 0.41.2, reported no sign of tampering and could not reproduce it; further reports followed."
        ],
        note: "A user report is not a confirmed finding. Scan the download yourself and compare it with the release page."
      },
      overview: {
        id: "what-is-codeg",
        title: "What Is Codeg?",
        content: [
          "**Codeg is a \"multi-agent coding workspace\": one interface over the separate command-line agents made by different vendors.** It reads their session histories into one searchable timeline, lets one agent delegate subtasks to another, and runs saved tasks on a schedule.",
          "The code is published at [spacering-net/codeg](https://github.com/spacering-net/codeg); older links to the xintaofei/codeg repository redirect there. The project is associated with [SpaceRing](https://spacering.net/privacy/), whose account is only needed for its hosted relay."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Codeg is a free, open-source download from GitHub Releases.**"
        ],
        itemHeadings: true,
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[Latest release](https://github.com/spacering-net/codeg/releases/latest): .dmg for Apple Silicon or Intel"
          },
          {
            Option: "Windows",
            "How to get it": "[Latest release](https://github.com/spacering-net/codeg/releases/latest): x64 or Arm64 setup .exe"
          },
          {
            Option: "Linux",
            "How to get it": "[Latest release](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm, or AppImage (x64)"
          },
          {
            Option: "Server or Docker",
            "How to get it": "[Deployment guide](https://docs.codeg.app/getting-started/deployment): install script or container"
          },
          {
            Option: "iPhone and iPad",
            "How to get it": "[Codeg Client on the App Store](https://apps.apple.com/app/codeg-client/id6785199071), free"
          },
          {
            Option: "Android",
            "How to get it": "[APK from the mobile releases](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            Option: "Website",
            "How to get it": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Privacy and security](https://docs.codeg.app/reference/privacy) and [mobile app policy](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/spacering-net/codeg), Apache-2.0"
          }
        ],
        note: "Version reviewed: 0.62.1, published on 1 January 2027 on the [release page](https://github.com/spacering-net/codeg/releases/tag/v0.62.1), which is the latest upstream update. The App Store listed version 2.4.0 of the phone app, released 30 December 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Hardware Requirements",
        content: [
          "**You need a 64-bit desktop or a server, plus at least one agent with its own sign-in or API key.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Desktop system",
            "What the sources say": "macOS, Windows 10/11 or Linux with WebKitGTK"
          },
          {
            Item: "Phone app",
            "What the sources say": "iOS or iPadOS 17.4+, Android 11+"
          },
          {
            Item: "Phone connection",
            "What the sources say": "Codeg 0.57.0 or later on your computer"
          },
          {
            Item: "Agent sign-in",
            "What the sources say": "[Subscription, API key or custom endpoint](https://docs.codeg.app/guide/authentication)"
          },
          {
            Item: "Linux libraries",
            "What the sources say": "libwebkit2gtk-4.1"
          }
        ],
        note: "The phone app does not run agents itself: files, agent tools and conversations stay on the computer running Codeg. Android push notifications need Google Play services."
      },
      setup: {
        id: "setup",
        title: "Setup Steps",
        content: "**From download to your first prompt takes five steps.**",
        numberedItems: [
          "Download the installer for your system from the [latest release](https://github.com/spacering-net/codeg/releases/latest) and open it.",
          "Set up an agent on the welcome page or in Settings → Agents: press Install and Sign in, or add an API key with Add connection.",
          "Optionally import the history of agents you already used in a terminal.",
          "Open your project folder and send a prompt.",
          "For phone access, open Settings → Remote access and connect with Codeg Client."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Codeg ships no model, but several agents can use one on your own computer.**",
        items: [
          "Since 0.61.0, Ollama and LM Studio on your own computer are among the selectable services.",
          "Your own model provider works with more agents, including Kimi Code, Cline, Grok, GitHub Copilot and ZCode.",
          "Voice input can run on your machine with a downloaded model of 253 to 850 MB.",
          "A local model changes where prompts go; the other network traffic under Data Flow and Privacy still applies."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**One workspace covers delegation, scheduled tasks, code review and remote control.**"
        ],
        items: [
          "**Delegation.** Type @ to hand a subtask to another agent and watch several run side by side.",
          "**Unattended to-dos.** Scheduled tasks run in separate Git worktrees, and you review the changes.",
          "**Built-in tools.** Code editor, diffs, merge editor, terminals and a panel for GitHub, GitLab, Gitea and Forgejo.",
          "**Remote control.** Telegram, Lark or WeChat bots can start tasks and approve permission requests.",
          "**Switch agents mid-conversation.** New in 0.61.0: pick another agent and it takes over with your next message.",
          "**Search what was said.** Since 0.61.0, Cmd+K or Ctrl+K also finds messages; the index stays on your computer.",
          "**Voice input.** New in 0.60.0: recognition on your machine with a downloaded model of 253 to 850 MB, or through a cloud provider you choose. See [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** A preview that lets an agent see and operate windows you share; it is [off by default](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical ways to work with it.**",
        items: [
          "Type @ to hand a subtask to another agent.",
          "Queue a to-do that runs in its own Git worktree, then review the diff.",
          "Run an agent from a terminal: `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "On a headless machine, run the server with Docker: `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`, then open port 3080 and enter the access token."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the documentation and release notes.**",
        items: [
          "Starting on Linux without `libwebkit2gtk-4.1` installed.",
          "Using agents that run through npx without Node.js.",
          "Updating without copying the data directory first: 0.62.1 changes the database and 0.62.0 cannot open it afterwards.",
          "Treating delete as erase: deleted conversations stay in the database.",
          "Opening direct access on a network you do not trust: it is plain HTTP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [privacy page](https://docs.codeg.app/reference/privacy) says conversations, settings and project data live on your machine, with no analytics or telemetry.** It also lists what does go out: agent calls to model providers, Git and repository services, update checks about every two hours while the app is open, and downloads you trigger.",
          "Read two points before you store keys. Model provider keys and agent environment variables are kept unencrypted in a local database, and deleting a conversation hides it instead of erasing it. If you set up configuration sync, the uploaded snapshot includes those keys and is encrypted only if you switch encryption on.",
          "Direct access for phones or browsers is off until you turn it on. It then listens on all network interfaces by default and uses plain HTTP, so the project advises a relay, HTTPS or a VPN outside a trusted network. If you enable the browser tools for an agent, the default sharing level lets it read and act on pages in Codeg's built-in browser."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers who switch between several coding agents** and want one history and one set of diffs.",
          "**People who run agents on a server** and want to follow and approve work from a phone.",
          "**Teams that already pay for agent subscriptions or API keys** and only lack a shared front end."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Emdash](/power-local-llm/emdash-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent CLIs in parallel worktrees, local or SSH"
          },
          {
            App: "[opcode](/power-local-llm/opcode-review)",
            Platforms: "Mac, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Desktop front end for Claude Code only"
          },
          {
            App: "[Orca](/power-local-llm/orca-review)",
            Platforms: "Desktop, iOS, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Parallel worktrees with phone companions"
          },
          {
            App: "[Multica](/power-local-llm/multica-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / own license",
            "Key difference": "Assign, track and review agent tasks"
          }
        ],
        note: "Choose by the workflow you need, and check each project’s current license and platforms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need an account to use Codeg?",
            a: "No. The project says an account is optional and only needed for SpaceRing's hosted relay. Your agents may still require their own sign-ins."
          },
          {
            q: "Can I reach my computer without opening a port?",
            a: "According to the project, yes, through an end-to-end encrypted relay: SpaceRing's hosted one, or one you host on a Linux server with a domain name."
          },
          {
            q: "Is it safe to upgrade an old installation?",
            a: "The installation page says upgrading from 0.56.0 or earlier migrates the database, so copy the data directory first if you might go back. The 0.62.1 update also changes the database, and 0.62.0 cannot open it afterwards."
          },
          {
            q: "Can Codeg use a local model?",
            a: "Yes, for some agents. Since 0.61.0 the release notes list Ollama and LM Studio on your own computer as providers; you still need an agent that supports your own provider."
          },
          {
            q: "Does Codeg work outside coding?",
            a: "The README also describes Office file creation with previews, research skills and personal assistants with their own memory."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Codeg is an actively developed, free way to run many coding agents behind one interface, with broad platform reach and agent switching inside a conversation. Bring your own agent access, read the privacy page before storing keys, and expect a SmartScreen notice on Windows, where the installer has no Authenticode certificate; users have also reported antivirus alerts."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README and repository](https://github.com/spacering-net/codeg) - features, supported agents and license.",
          "[Release v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - version, date and installer files.",
          "[Release 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - agent switching and local providers.",
          "[Installation guide](https://docs.codeg.app/getting-started/installation) - requirements and signing notes.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - data storage and network use.",
          "[Authentication guide](https://docs.codeg.app/guide/authentication) and [agent settings source](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - model access options.",
          "[Issue 1070](https://github.com/spacering-net/codeg/issues/1070) - antivirus reports and the maintainer's reply."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Emdash Review](/power-local-llm/emdash-review) - parallel coding agents in Git worktrees.",
          "[opcode Review](/power-local-llm/opcode-review) - a desktop front end for Claude Code.",
          "[Orca Review](/power-local-llm/orca-review) - an agent workspace with phone apps.",
          "[Multica Review](/power-local-llm/multica-review) - assigning and reviewing agent work.",
          "[Local LLM Software Directory](/directory) - the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Codeg Review: Run Your Coding Agents in One Workspace",
      description: "Codeg review: run Claude Code, Codex and other coding agents side by side, switch mid-conversation, and set up local models, remote access and safety.",
      url: "https://www.promptquorum.com/power-local-llm/codeg-review",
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
        audienceType: "Developers who use coding agents"
      },
      about: [
        {
          "@type": "Thing",
          name: "Codeg"
        },
        {
          "@type": "Thing",
          name: "Coding agents"
        },
        {
          "@type": "Thing",
          name: "Multi-agent orchestration"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/codeg-review"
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
          name: "Codeg Review",
          item: "https://www.promptquorum.com/power-local-llm/codeg-review"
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
    heroImage: "/images/codeg-review-hero-de.webp",
    title: "Codeg Rezension: Coding-Agenten in einem Arbeitsbereich",
    seoTitle: "Codeg Rezension: Coding-Agenten in einem Arbeitsbereich",
    intro: "[Codeg](https://docs.codeg.app) ist ein Arbeitsbereich unter Apache-2.0 für Coding-Agenten auf dem Desktop, eigenem Server oder per Docker, mit Apps fürs Telefon. Neueste Version ist 0.62.1 vom 1. Januar 2027.",
    metaDescription: "Codeg Rezension: Claude Code, Codex und weitere Coding-Agenten nebeneinander, Wechsel mitten im Gespräch, lokale Modelle, Fernzugriff und Sicherheit.",
    twitterDescription: "Codeg Rezension: Claude Code, Codex und weitere Coding-Agenten nebeneinander, Wechsel mitten im Gespräch, lokale Modelle, Fernzugriff und Sicherheit.",
    audience: "Entwickler, die Coding-Agenten nutzen und wissen wollen, was Codeg braucht, was auf dem Rechner bleibt und was die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg Rezension",
    targetKeywords: [
      "codeg",
      "codeg rezension",
      "codeg app",
      "codeg github",
      "coding agenten arbeitsbereich",
      "codeg docker",
      "codeg handy app"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg ist ein kostenloser Open-Source-Arbeitsbereich, in dem Coding-Agenten wie Claude Code, Codex und OpenCode nebeneinander laufen, und seit Version 0.61.0 können Sie mitten im Gespräch den Agenten wechseln.** **Anmeldungen oder API-Schlüssel bringen Sie selbst mit: Codeg enthält kein eigenes Modell.**",
    quickAnswerTop: {
      de: {
        question: "Ist Codeg eine App für lokale KI?",
        answer: "Teilweise: Arbeitsbereich und Daten bleiben auf Ihrem Rechner oder Server, während jeder Agent Eingaben und Code an den eingerichteten Anbieter sendet. Seit 0.61.0 kann das bei unterstützten Agenten Ollama oder LM Studio auf dem eigenen Rechner sein.",
        bullets: [
          "Viele Coding-Agenten in einem Arbeitsbereich.",
          "Kostenlos unter Apache-2.0.",
          "Desktop, Server, Docker, iOS und Android."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Codeg?",
        anchor: "what-is-codeg"
      },
      {
        label: "Download",
        anchor: "get-it"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "requirements"
      },
      {
        label: "Einrichtung in Schritten",
        anchor: "setup"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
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
            text: "Codeg ist ein gemeinsamer Arbeitsbereich, der die Coding-Agenten importiert, ausführt und koordiniert, die Sie bereits nutzen."
          },
          {
            type: "plain-terms",
            text: "Sie installieren eine App, verbinden Agenten-Werkzeuge damit und verwalten deren Unterhaltungen, Dateien und Git-Arbeit in einem Fenster oder vom Telefon aus."
          }
        ],
        items: [
          "Neueste Version: 0.62.1 vom 1. Januar 2027, mit Commits am selben Tag.",
          "Agenten: Das README nennt 21 eingebaute; jeder Agent mit Agent Client Protocol lässt sich ergänzen.",
          "Lokale Modelle: Seit 0.61.0 sind Ollama und LM Studio auf dem eigenen Rechner als Anbieter gelistet.",
          "Windows: Der Installer hat kein Authenticode-Zertifikat, daher kann SmartScreen warnen.",
          "Telemetrie: Laut Projekt gibt es keine Analyse oder Nachverfolgung."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind README, Dokumentation, Releases und Issue-Tracker, gelesen am 1. Januar 2027. PromptQuorum hat Codeg weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Codeg",
        content: "**Planen Sie zuerst die Agenten ein: Codeg verwaltet sie, liefert Ihnen aber keinen Modellzugang.**",
        items: [
          "Kein Modell: Laut [Installationsanleitung](https://docs.codeg.app/getting-started/installation) ist mindestens ein Agenten-Kommandozeilenwerkzeug nötig; die npx-basierten benötigen zusätzlich Node.js.",
          "Lokale Modelle: Die [Release Notes zu 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) nennen Ollama und LM Studio auf dem eigenen Rechner als Anbieter. Eigene Anbieter funktionieren nun auch mit Kimi Code, Cline, Grok, GitHub Copilot und ZCode.",
          "Unsigniert unter Windows: Laut [Installationsanleitung](https://docs.codeg.app/getting-started/installation) sind die macOS-Builds signiert und notarisiert, beim Windows-Installer kann die Meldung „unbekannter Herausgeber“ erscheinen.",
          "Virenmeldungen: Nutzer berichten in [einem offenen Issue](https://github.com/spacering-net/codeg/issues/1070) von Funden in der Windows-App seit 0.41.2. Der Maintainer prüfte 0.41.2, fand keine Hinweise auf Manipulation und konnte es nicht nachstellen; weitere Berichte folgten."
        ],
        note: "Ein Nutzerbericht ist kein bestätigter Befund. Scannen Sie den Download selbst und vergleichen Sie ihn mit der Release-Seite."
      },
      overview: {
        id: "what-is-codeg",
        title: "Was ist Codeg?",
        content: [
          "**Codeg versteht sich als „multi-agent coding workspace“: eine Oberfläche über den getrennten Kommandozeilen-Agenten verschiedener Hersteller.** Es liest deren Sitzungsverläufe in eine durchsuchbare Zeitleiste, lässt einen Agenten Teilaufgaben an einen anderen übergeben und führt gespeicherte Aufgaben nach Zeitplan aus.",
          "Der Code liegt unter [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.de.md); alte Links auf das Repository xintaofei/codeg leiten dorthin um. Das Projekt ist mit [SpaceRing](https://spacering.net/privacy/) verbunden, dessen Konto nur für das gehostete Relay nötig ist."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download",
        content: [
          "**Codeg ist ein kostenloser Open-Source-Download über GitHub Releases.**"
        ],
        itemHeadings: true,
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "macOS",
            "So erhalten Sie es": "[Neueste Version](https://github.com/spacering-net/codeg/releases/latest): .dmg für Apple Silicon oder Intel"
          },
          {
            Option: "Windows",
            "So erhalten Sie es": "[Neueste Version](https://github.com/spacering-net/codeg/releases/latest): Setup-.exe für x64 oder Arm64"
          },
          {
            Option: "Linux",
            "So erhalten Sie es": "[Neueste Version](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm oder AppImage (x64)"
          },
          {
            Option: "Server oder Docker",
            "So erhalten Sie es": "[Deployment-Anleitung](https://docs.codeg.app/getting-started/deployment): Skript oder Container"
          },
          {
            Option: "iPhone und iPad",
            "So erhalten Sie es": "[Codeg Client im App Store](https://apps.apple.com/de/app/codeg-client/id6785199071), gratis"
          },
          {
            Option: "Android",
            "So erhalten Sie es": "[APK aus den Mobile-Releases](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[Privacy and security](https://docs.codeg.app/reference/privacy) und [Richtlinie der Mobil-App](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.de.md), Apache-2.0"
          }
        ],
        note: "Geprüfte Version: 0.62.1, veröffentlicht am 1. Januar 2027 auf der [Release-Seite](https://github.com/spacering-net/codeg/releases/tag/v0.62.1); das ist das neueste Update. Der App Store führte die Telefon-App in Version 2.4.0 vom 30. Dezember 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Hardwareanforderungen",
        content: [
          "**Sie brauchen einen 64-Bit-Rechner oder einen Server und mindestens einen Agenten mit eigener Anmeldung oder eigenem API-Schlüssel.**"
        ],
        columns: [
          "Punkt",
          "Angabe der Quellen"
        ],
        rows: [
          {
            Punkt: "Desktop-System",
            "Angabe der Quellen": "macOS, Windows 10/11 oder Linux mit WebKitGTK"
          },
          {
            Punkt: "Telefon-App",
            "Angabe der Quellen": "iOS oder iPadOS 17.4+, Android 11+"
          },
          {
            Punkt: "Telefon-Verbindung",
            "Angabe der Quellen": "Codeg 0.57.0 oder neuer auf dem Rechner"
          },
          {
            Punkt: "Agenten-Anmeldung",
            "Angabe der Quellen": "[Abo, API-Schlüssel oder eigener Endpunkt](https://docs.codeg.app/guide/authentication)"
          },
          {
            Punkt: "Linux-Bibliotheken",
            "Angabe der Quellen": "libwebkit2gtk-4.1"
          }
        ],
        note: "Die Telefon-App führt selbst keine Agenten aus: Dateien, Agenten-Werkzeuge und Unterhaltungen bleiben auf dem Rechner mit Codeg. Für Android-Benachrichtigungen sind die Google-Play-Dienste nötig."
      },
      setup: {
        id: "setup",
        title: "Einrichtung in Schritten",
        content: "**Vom Download zur ersten Eingabe sind es fünf Schritte.**",
        numberedItems: [
          "Installer für Ihr System aus der [neuesten Version](https://github.com/spacering-net/codeg/releases/latest) laden und öffnen.",
          "Einen Agenten auf der Willkommensseite oder unter Settings → Agents einrichten: Install und Sign in, oder per Add connection einen API-Schlüssel hinterlegen.",
          "Optional den Verlauf von Agenten importieren, die Sie schon im Terminal genutzt haben.",
          "Projektordner öffnen und eine Eingabe senden.",
          "Für das Telefon Settings → Remote access öffnen und mit Codeg Client verbinden."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Codeg enthält kein Modell, aber mehrere Agenten können eines auf Ihrem Rechner nutzen.**",
        items: [
          "Seit 0.61.0 stehen Ollama und LM Studio auf dem eigenen Rechner zur Auswahl.",
          "Eigene Anbieter funktionieren mit mehr Agenten, darunter Kimi Code, Cline, Grok, GitHub Copilot und ZCode.",
          "Die Spracheingabe kann mit einem geladenen Modell (253 bis 850 MB) auf dem Rechner laufen.",
          "Ein lokales Modell ändert, wohin Eingaben gehen; der übrige Netzverkehr unter Datenfluss und Datenschutz bleibt."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Ein Arbeitsbereich für Delegation, geplante Aufgaben, Code-Review und Fernsteuerung.**"
        ],
        items: [
          "**Delegieren.** Mit @ übergeben Sie eine Teilaufgabe an einen anderen Agenten und sehen mehrere parallel arbeiten.",
          "**Unbeaufsichtigte Aufgaben.** Geplante Aufgaben laufen in getrennten Git-Worktrees; die Änderungen prüfen Sie selbst.",
          "**Eingebaute Werkzeuge.** Editor, Diffs, Merge-Editor, Terminals und ein Bereich für GitHub, GitLab, Gitea und Forgejo.",
          "**Fernsteuerung.** Bots für Telegram, Lark oder WeChat starten Aufgaben und bestätigen Rechteanfragen.",
          "**Agentenwechsel im Gespräch.** Neu in 0.61.0: Ein anderer Agent übernimmt ab der nächsten Nachricht.",
          "**Gesagtes durchsuchen.** Seit 0.61.0 findet Cmd+K oder Ctrl+K auch Nachrichten; der Index bleibt auf Ihrem Rechner.",
          "**Spracheingabe.** Neu in 0.60.0: Erkennung auf dem eigenen Rechner mit heruntergeladenem Modell (253 bis 850 MB) oder über einen Cloud-Anbieter Ihrer Wahl. Siehe [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer Use.** Eine Vorschaufunktion, mit der ein Agent freigegebene Fenster sieht und bedient; sie ist [standardmäßig ausgeschaltet](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Arbeitsweisen.**",
        items: [
          "Mit @ eine Teilaufgabe an einen anderen Agenten geben.",
          "Eine Aufgabe einreihen, die in eigenem Git-Worktree läuft, und danach das Diff prüfen.",
          "Einen Agenten im Terminal starten: `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "Ohne Desktop den Server per Docker starten: `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`, dann Port 3080 öffnen und das Zugriffstoken eingeben."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Hinweise aus Dokumentation und Release Notes.**",
        items: [
          "Unter Linux ohne `libwebkit2gtk-4.1` starten.",
          "Agenten über npx ohne Node.js nutzen.",
          "Aktualisieren, ohne das Datenverzeichnis zu kopieren: 0.62.1 ändert die Datenbank, und 0.62.0 kann sie danach nicht öffnen.",
          "Löschen für Entfernen halten: Gelöschte Gespräche bleiben in der Datenbank.",
          "Direktzugriff in einem nicht vertrauenswürdigen Netz öffnen: Er läuft über unverschlüsseltes HTTP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzseite](https://docs.codeg.app/reference/privacy) liegen Unterhaltungen, Einstellungen und Projektdaten auf Ihrem Rechner, ohne Analyse oder Telemetrie.** Sie nennt auch, was hinausgeht: Aufrufe der Agenten an Modellanbieter, Git- und Repository-Dienste, Update-Prüfungen etwa alle zwei Stunden bei geöffneter App und von Ihnen ausgelöste Downloads.",
          "Lesen Sie zwei Punkte, bevor Sie Schlüssel speichern. Schlüssel der Modellanbieter und Umgebungsvariablen der Agenten liegen unverschlüsselt in einer lokalen Datenbank, und das Löschen einer Unterhaltung blendet sie nur aus, statt sie zu entfernen. Bei eingerichteter Konfigurationssynchronisation enthält der hochgeladene Stand diese Schlüssel und ist nur verschlüsselt, wenn Sie die Verschlüsselung einschalten.",
          "Der Direktzugriff für Telefone oder Browser ist aus, bis Sie ihn einschalten. Dann lauscht er standardmäßig auf allen Netzwerkschnittstellen und nutzt reines HTTP; das Projekt rät außerhalb vertrauenswürdiger Netze zu Relay, HTTPS oder VPN. Aktivieren Sie die Browser-Werkzeuge für einen Agenten, darf er in der Standardstufe Seiten im eingebauten Browser lesen und bedienen."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Entwickler, die zwischen mehreren Coding-Agenten wechseln** und einen Verlauf und eine Diff-Ansicht wollen.",
          "**Wer Agenten auf einem Server laufen lässt** und die Arbeit vom Telefon aus verfolgen und freigeben will.",
          "**Teams, die bereits Agenten-Abos oder API-Schlüssel bezahlen** und nur eine gemeinsame Oberfläche brauchen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Emdash](/de/power-local-llm/emdash-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / Apache-2.0",
            Hauptunterschied: "Agenten-CLIs in parallelen Worktrees, lokal/SSH"
          },
          {
            App: "[opcode](/de/power-local-llm/opcode-review)",
            Plattformen: "Mac, Linux",
            "Preis / Lizenz": "Gratis / AGPL-3.0",
            Hauptunterschied: "Desktop-Oberfläche nur für Claude Code"
          },
          {
            App: "[Orca](/de/power-local-llm/orca-review)",
            Plattformen: "Desktop, iOS, Android",
            "Preis / Lizenz": "Gratis / MIT",
            Hauptunterschied: "Parallele Worktrees mit Telefon-Apps"
          },
          {
            App: "[Multica](/de/power-local-llm/multica-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / eigene Lizenz",
            Hauptunterschied: "Agenten-Aufgaben zuweisen und prüfen"
          }
        ],
        note: "Wählen Sie nach Ihrem Arbeitsablauf und prüfen Sie Lizenz und Plattformen beim jeweiligen Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich ein Konto für Codeg?",
            a: "Nein. Laut Projekt ist ein Konto optional und nur für das gehostete Relay von SpaceRing nötig. Ihre Agenten können eigene Anmeldungen verlangen."
          },
          {
            q: "Erreiche ich meinen Rechner ohne offenen Port?",
            a: "Laut Projekt ja, über ein Ende-zu-Ende-verschlüsseltes Relay: das gehostete von SpaceRing oder ein eigenes auf einem Linux-Server mit Domain."
          },
          {
            q: "Kann ich eine alte Installation gefahrlos aktualisieren?",
            a: "Laut Installationsseite migriert ein Update von 0.56.0 oder älter die Datenbank. Kopieren Sie vorher das Datenverzeichnis, falls Sie zurückwechseln wollen. Auch das Update auf 0.62.1 ändert die Datenbank, und 0.62.0 kann sie danach nicht öffnen."
          },
          {
            q: "Kann Codeg ein lokales Modell nutzen?",
            a: "Ja, mit bestimmten Agenten. Seit 0.61.0 nennen die Release Notes Ollama und LM Studio auf dem eigenen Rechner als Anbieter; nötig ist ein Agent, der eigene Anbieter unterstützt."
          },
          {
            q: "Kann Codeg auch anderes als Programmieren?",
            a: "Das README beschreibt außerdem das Erstellen von Office-Dateien mit Vorschau, Recherche-Skills und persönliche Assistenten mit eigenem Gedächtnis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Codeg ist ein aktiv entwickelter, kostenloser Weg, viele Coding-Agenten hinter einer Oberfläche zu nutzen, auf vielen Plattformen und mit Agentenwechsel im Gespräch. Den Modellzugang bringen Sie mit; lesen Sie die Datenschutzseite, bevor Sie Schlüssel speichern, und rechnen Sie unter Windows mit einem SmartScreen-Hinweis, da der Installer kein Authenticode-Zertifikat hat. Nutzer haben zudem Virenmeldungen berichtet."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README und Repository](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.de.md) - Funktionen, unterstützte Agenten und Lizenz.",
          "[Release v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - Version, Datum und Installationsdateien.",
          "[Release 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - Agentenwechsel und lokale Anbieter.",
          "[Installationsanleitung](https://docs.codeg.app/getting-started/installation) - Voraussetzungen und Signierung.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - Datenspeicherung und Netzwerknutzung.",
          "[Authentifizierung](https://docs.codeg.app/guide/authentication) und [Quellcode der Agenten-Einstellungen](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - Wege zum Modellzugang.",
          "[Issue 1070](https://github.com/spacering-net/codeg/issues/1070) - Virenmeldungen und Antwort des Maintainers."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Emdash im Überblick](/de/power-local-llm/emdash-review) - parallele Coding-Agenten in Git-Worktrees.",
          "[opcode im Überblick](/de/power-local-llm/opcode-review) - eine Desktop-Oberfläche für Claude Code.",
          "[Orca im Überblick](/de/power-local-llm/orca-review) - ein Agenten-Arbeitsbereich mit Telefon-Apps.",
          "[Multica im Überblick](/de/power-local-llm/multica-review) - Agentenarbeit zuweisen und prüfen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) - der vollständige Katalog lokaler KI-Werkzeuge."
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
    heroImage: "/images/codeg-review-hero-fr.webp",
    title: "Codeg Avis : vos agents de code dans un seul atelier",
    seoTitle: "Codeg Avis : vos agents de code dans un seul atelier",
    intro: "[Codeg](https://docs.codeg.app) est un espace sous licence Apache-2.0 pour agents de code, sur ordinateur, serveur personnel ou Docker, avec des applications mobiles. La dernière version est la 0.62.1 du 1 janvier 2027.",
    metaDescription: "Avis Codeg : Claude Code, Codex et d’autres agents de code côte à côte, changement en cours de conversation, modèles locaux, accès distant et sécurité.",
    twitterDescription: "Avis Codeg : Claude Code, Codex et d’autres agents de code côte à côte, changement en cours de conversation, modèles locaux, accès distant et sécurité.",
    audience: "Les développeurs qui utilisent des agents de code et veulent savoir ce que Codeg exige, ce qui reste sur leur machine et ce que les sources ne confirment pas.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg avis",
    targetKeywords: [
      "codeg",
      "codeg avis",
      "application codeg",
      "codeg github",
      "espace multi-agents de code",
      "codeg docker",
      "codeg mobile"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg est un espace de travail gratuit et open source qui fait tourner côte à côte des agents de code comme Claude Code, Codex et OpenCode, et depuis la version 0.61.0 vous pouvez changer d’agent au milieu d’une conversation.** **Vous apportez les connexions ou clés API : Codeg ne contient aucun modèle.**",
    quickAnswerTop: {
      fr: {
        question: "Codeg est-il une application d’IA locale ?",
        answer: "En partie : l’espace de travail et vos données restent sur votre ordinateur ou serveur, tandis que chaque agent envoie requêtes et code au fournisseur configuré. Depuis la 0.61.0, ce peut être Ollama ou LM Studio sur votre machine pour les agents compatibles.",
        bullets: [
          "Plusieurs agents de code dans un seul espace.",
          "Gratuit, licence Apache-2.0.",
          "Ordinateur, serveur, Docker, iOS et Android."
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
        label: "Qu’est-ce que Codeg ?",
        anchor: "what-is-codeg"
      },
      {
        label: "Obtenir Codeg",
        anchor: "get-it"
      },
      {
        label: "Configuration matérielle",
        anchor: "requirements"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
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
        label: "Pour qui ?",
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
            text: "Codeg est un espace commun qui importe, exécute et coordonne les agents de code que vous utilisez déjà."
          },
          {
            type: "plain-terms",
            text: "Vous installez une application, vous y branchez des outils d’agent, puis vous gérez leurs conversations, fichiers et travaux Git dans une seule fenêtre ou depuis votre téléphone."
          }
        ],
        items: [
          "Dernière version : 0.62.1 du 1 janvier 2027, avec des commits le même jour.",
          "Agents : le README en liste 21 intégrés, et tout agent compatible Agent Client Protocol peut être ajouté.",
          "Modèles locaux : depuis la 0.61.0, Ollama et LM Studio sur votre machine figurent parmi les fournisseurs.",
          "Windows : l’installateur n’a pas de certificat Authenticode, SmartScreen peut donc avertir.",
          "Télémétrie : le projet indique qu’il n’y a ni mesure d’audience ni pistage."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le README, la documentation, les versions et les tickets lus le 1 janvier 2027. PromptQuorum n’a ni installé ni testé Codeg."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Codeg",
        content: "**Prévoyez d’abord les agents : Codeg les pilote, mais ne vous donne aucun accès à un modèle.**",
        items: [
          "Pas un modèle : selon le [guide d’installation](https://docs.codeg.app/getting-started/installation), il faut au moins un outil d’agent en ligne de commande ; ceux qui passent par npx exigent aussi Node.js.",
          "Modèles locaux : les [notes de la 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) citent Ollama et LM Studio sur votre machine comme fournisseurs. Votre propre fournisseur fonctionne désormais aussi avec Kimi Code, Cline, Grok, GitHub Copilot et ZCode.",
          "Non signé sous Windows : selon le [guide d’installation](https://docs.codeg.app/getting-started/installation), les versions macOS sont signées et notarisées, tandis que l’installateur Windows peut afficher « éditeur inconnu ».",
          "Alertes antivirus : des utilisateurs signalent des détections sur l’application Windows depuis la 0.41.2 dans [un ticket ouvert](https://github.com/spacering-net/codeg/issues/1070). Le mainteneur a vérifié la 0.41.2, n’a vu aucun signe d’altération et n’a pas reproduit le cas ; d’autres signalements ont suivi."
        ],
        note: "Un signalement d’utilisateur n’est pas un constat établi. Analysez vous-même le téléchargement et comparez-le à la page de la version."
      },
      overview: {
        id: "what-is-codeg",
        title: "Qu’est-ce que Codeg ?",
        content: [
          "**Codeg se présente comme un « multi-agent coding workspace » : une seule interface au-dessus des agents en ligne de commande de différents éditeurs.** Il réunit leurs historiques de session dans une chronologie consultable, permet à un agent de déléguer des sous-tâches à un autre et exécute des tâches enregistrées selon un calendrier.",
          "Le code est publié sur [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.fr.md) ; les anciens liens vers le dépôt xintaofei/codeg y redirigent. Le projet est associé à [SpaceRing](https://spacering.net/privacy/), dont le compte n’est requis que pour son relais hébergé."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Codeg",
        content: [
          "**Codeg se télécharge gratuitement, en open source, depuis GitHub Releases.**"
        ],
        itemHeadings: true,
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[Dernière version](https://github.com/spacering-net/codeg/releases/latest) : .dmg Apple Silicon ou Intel"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "[Dernière version](https://github.com/spacering-net/codeg/releases/latest) : setup .exe x64 ou Arm64"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "[Dernière version](https://github.com/spacering-net/codeg/releases/latest) : .deb, .rpm ou AppImage (x64)"
          },
          {
            Option: "Serveur ou Docker",
            "Comment l’obtenir": "[Guide de déploiement](https://docs.codeg.app/getting-started/deployment) : script ou conteneur"
          },
          {
            Option: "iPhone et iPad",
            "Comment l’obtenir": "[Codeg Client sur l’App Store](https://apps.apple.com/fr/app/codeg-client/id6785199071), gratuit"
          },
          {
            Option: "Android",
            "Comment l’obtenir": "[APK des versions mobiles](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[Privacy and security](https://docs.codeg.app/reference/privacy) et [politique de l’app mobile](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.fr.md), Apache-2.0"
          }
        ],
        note: "Version examinée : 0.62.1, publiée le 1 janvier 2027 sur la [page de version](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) ; c’est la mise à jour la plus récente. L’App Store indiquait la version 2.4.0 de l’application mobile, du 30 décembre 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration matérielle",
        content: [
          "**Il faut un ordinateur 64 bits ou un serveur, et au moins un agent avec sa propre connexion ou clé API.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système de bureau",
            "Ce que disent les sources": "macOS, Windows 10/11 ou Linux avec WebKitGTK"
          },
          {
            "Élément": "Application mobile",
            "Ce que disent les sources": "iOS ou iPadOS 17.4+, Android 11+"
          },
          {
            "Élément": "Liaison téléphone",
            "Ce que disent les sources": "Codeg 0.57.0 ou plus sur l’ordinateur"
          },
          {
            "Élément": "Connexion des agents",
            "Ce que disent les sources": "[Abonnement, clé API ou point d’accès](https://docs.codeg.app/guide/authentication)"
          },
          {
            "Élément": "Bibliothèques Linux",
            "Ce que disent les sources": "libwebkit2gtk-4.1"
          }
        ],
        note: "L’application mobile n’exécute pas d’agents : fichiers, outils et conversations restent sur la machine qui fait tourner Codeg. Les notifications Android nécessitent les services Google Play."
      },
      setup: {
        id: "setup",
        title: "Installation pas à pas",
        content: "**Du téléchargement à la première requête, cinq étapes.**",
        numberedItems: [
          "Téléchargez l’installateur de votre système depuis la [dernière version](https://github.com/spacering-net/codeg/releases/latest) et ouvrez-le.",
          "Configurez un agent sur la page d’accueil ou dans Settings → Agents : Install puis Sign in, ou ajoutez une clé API avec Add connection.",
          "Importez au besoin l’historique des agents déjà utilisés en terminal.",
          "Ouvrez le dossier du projet et envoyez une requête.",
          "Pour le téléphone, ouvrez Settings → Remote access et connectez-vous avec Codeg Client."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: "**Codeg n’inclut aucun modèle, mais plusieurs agents peuvent en utiliser un sur votre machine.**",
        items: [
          "Depuis la 0.61.0, Ollama et LM Studio sur votre machine font partie des services proposés.",
          "Votre propre fournisseur fonctionne avec davantage d’agents, dont Kimi Code, Cline, Grok, GitHub Copilot et ZCode.",
          "La saisie vocale peut tourner sur votre machine avec un modèle téléchargé de 253 à 850 Mo.",
          "Un modèle local change la destination des requêtes ; les autres échanges réseau décrits dans Flux de données et confidentialité demeurent."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Un seul espace pour la délégation, les tâches planifiées, la revue de code et le contrôle à distance.**"
        ],
        items: [
          "**Délégation.** Tapez @ pour confier une sous-tâche à un autre agent et suivre plusieurs agents en parallèle.",
          "**Tâches sans surveillance.** Les tâches planifiées tournent dans des worktrees Git séparés, et vous relisez les changements.",
          "**Outils intégrés.** Éditeur, diffs, éditeur de fusion, terminaux et panneau GitHub, GitLab, Gitea et Forgejo.",
          "**Contrôle à distance.** Des bots Telegram, Lark ou WeChat lancent des tâches et approuvent les demandes d’autorisation.",
          "**Changer d’agent en cours de conversation.** Nouveau dans la 0.61.0 : un autre agent prend le relais dès le message suivant.",
          "**Chercher dans les échanges.** Depuis la 0.61.0, Cmd+K ou Ctrl+K trouve aussi les messages ; l’index reste sur votre machine.",
          "**Saisie vocale.** Nouveau en 0.60.0 : reconnaissance sur votre machine avec un modèle téléchargé de 253 à 850 Mo, ou via un fournisseur cloud au choix. Voir [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** Une fonction en préversion qui permet à un agent de voir et piloter les fenêtres partagées ; elle est [désactivée par défaut](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Façons courantes de l’utiliser.**",
        items: [
          "Tapez @ pour confier une sous-tâche à un autre agent.",
          "Mettez en file une tâche exécutée dans son propre worktree Git, puis relisez le diff.",
          "Lancez un agent en terminal : `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "Sur une machine sans écran, lancez le serveur avec Docker : `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`, puis ouvrez le port 3080 et saisissez le jeton d’accès."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Points tirés de la documentation et des notes de version.**",
        items: [
          "Démarrer sous Linux sans `libwebkit2gtk-4.1`.",
          "Utiliser des agents lancés par npx sans Node.js.",
          "Mettre à jour sans copier le dossier de données : la 0.62.1 modifie la base et la 0.62.0 ne peut plus l’ouvrir ensuite.",
          "Confondre supprimer et effacer : les conversations supprimées restent dans la base.",
          "Ouvrir l’accès direct sur un réseau non fiable : il s’agit de HTTP non chiffré."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [page confidentialité](https://docs.codeg.app/reference/privacy) indique que conversations, réglages et données de projet restent sur votre machine, sans mesure ni télémétrie.** Elle liste aussi ce qui sort : appels des agents aux fournisseurs de modèles, services Git et de dépôts, vérification des mises à jour toutes les deux heures environ quand l’application est ouverte, et les téléchargements que vous déclenchez.",
          "Deux points à lire avant d’enregistrer des clés. Les clés des fournisseurs et les variables d’environnement des agents sont stockées non chiffrées dans une base locale, et supprimer une conversation la masque au lieu de l’effacer. Si la synchronisation de configuration est activée, la copie envoyée contient ces clés et n’est chiffrée que si vous activez le chiffrement.",
          "L’accès direct pour téléphone ou navigateur reste désactivé tant que vous ne l’activez pas. Il écoute alors par défaut sur toutes les interfaces en HTTP simple ; le projet conseille un relais, HTTPS ou un VPN hors d’un réseau de confiance. Si vous activez les outils navigateur d’un agent, le niveau par défaut lui permet de lire et d’agir sur les pages du navigateur intégré."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui ?",
        items: [
          "**Les développeurs qui jonglent entre plusieurs agents de code** et veulent un historique et des diffs uniques.",
          "**Ceux qui font tourner des agents sur un serveur** et veulent suivre et valider le travail depuis un téléphone.",
          "**Les équipes qui paient déjà des abonnements ou des clés API** et cherchent seulement une interface commune."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[Emdash](/fr/power-local-llm/emdash-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "CLI d’agents en worktrees parallèles, local/SSH"
          },
          {
            Application: "[opcode](/fr/power-local-llm/opcode-review)",
            Plateformes: "Mac, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Interface de bureau pour Claude Code seul"
          },
          {
            Application: "[Orca](/fr/power-local-llm/orca-review)",
            Plateformes: "Bureau, iOS, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Worktrees parallèles avec applications mobiles"
          },
          {
            Application: "[Multica](/fr/power-local-llm/multica-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / licence propre",
            "Différence clé": "Attribuer et relire les tâches des agents"
          }
        ],
        note: "Choisissez selon votre façon de travailler et vérifiez la licence et les plateformes de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un compte pour utiliser Codeg ?",
            a: "Non. Selon le projet, le compte est facultatif et ne sert qu’au relais hébergé de SpaceRing. Vos agents peuvent exiger leur propre connexion."
          },
          {
            q: "Peut-on joindre son ordinateur sans ouvrir de port ?",
            a: "Oui selon le projet, via un relais chiffré de bout en bout : celui de SpaceRing ou le vôtre, sur un serveur Linux avec un nom de domaine."
          },
          {
            q: "Peut-on mettre à jour une ancienne installation sans risque ?",
            a: "La page d’installation précise qu’une mise à jour depuis la 0.56.0 ou antérieure migre la base : copiez le dossier de données si vous risquez de revenir en arrière. La mise à jour 0.62.1 modifie aussi la base, que la 0.62.0 ne peut plus ouvrir ensuite."
          },
          {
            q: "Codeg peut-il utiliser un modèle local ?",
            a: "Oui, avec certains agents. Depuis la 0.61.0, les notes de version citent Ollama et LM Studio sur votre machine ; il faut un agent acceptant votre propre fournisseur."
          },
          {
            q: "Codeg sert-il à autre chose qu’au code ?",
            a: "Le README décrit aussi la création de fichiers Office avec aperçu, des compétences de recherche et des assistants personnels avec mémoire."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Codeg est un moyen gratuit et activement développé de réunir de nombreux agents de code dans une interface, sur de nombreuses plateformes et avec changement d’agent en cours de conversation. Apportez votre accès aux modèles, lisez la page de confidentialité avant d’enregistrer des clés et attendez-vous à un avis SmartScreen sous Windows, l’installateur n’ayant pas de certificat Authenticode ; des utilisateurs ont aussi signalé des alertes antivirus."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README et dépôt](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.fr.md) - fonctions, agents pris en charge et licence.",
          "[Version v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - version, date et fichiers d’installation.",
          "[Version 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - changement d’agent et fournisseurs locaux.",
          "[Guide d’installation](https://docs.codeg.app/getting-started/installation) - prérequis et signature.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - stockage des données et réseau.",
          "[Guide d’authentification](https://docs.codeg.app/guide/authentication) et [code des réglages d’agents](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - accès aux modèles.",
          "[Ticket 1070](https://github.com/spacering-net/codeg/issues/1070) - alertes antivirus et réponse du mainteneur."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Revue d’Emdash](/fr/power-local-llm/emdash-review) - agents de code en parallèle dans des worktrees Git.",
          "[Revue d’opcode](/fr/power-local-llm/opcode-review) - une interface de bureau pour Claude Code.",
          "[Revue d’Orca](/fr/power-local-llm/orca-review) - un espace d’agents avec applications mobiles.",
          "[Revue de Multica](/fr/power-local-llm/multica-review) - attribuer et relire le travail des agents.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) - le catalogue complet des outils d’IA locale."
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
    heroImage: "/images/codeg-review-hero-es.webp",
    title: "Codeg Reseña: tus agentes de código en un solo espacio",
    seoTitle: "Codeg Reseña: tus agentes de código en un solo espacio",
    intro: "[Codeg](https://docs.codeg.app) es un espacio con licencia Apache-2.0 para agentes de código en el escritorio, tu propio servidor o Docker, con apps para el móvil. La versión más reciente es la 0.62.1, del 1 de enero de 2027.",
    metaDescription: "Reseña de Codeg: Claude Code, Codex y otros agentes de código en paralelo, cambio a mitad de conversación, modelos locales, acceso remoto y seguridad.",
    twitterDescription: "Reseña de Codeg: Claude Code, Codex y otros agentes de código en paralelo, cambio a mitad de conversación, modelos locales, acceso remoto y seguridad.",
    audience: "Desarrolladores que usan agentes de código y quieren saber qué necesita Codeg, qué se queda en su equipo y qué dejan sin confirmar las fuentes.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg reseña",
    targetKeywords: [
      "codeg",
      "codeg reseña",
      "codeg app",
      "codeg github",
      "espacio multiagente de programación",
      "codeg docker",
      "codeg móvil"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg es un espacio de trabajo gratuito y de código abierto que ejecuta en paralelo agentes de programación como Claude Code, Codex y OpenCode, y desde la versión 0.61.0 puedes cambiar de agente a mitad de una conversación.** **Tú aportas las cuentas o claves API: Codeg no incluye ningún modelo.**",
    quickAnswerTop: {
      es: {
        question: "¿Codeg es una app de IA local?",
        answer: "En parte: el espacio de trabajo y tus datos permanecen en tu equipo o servidor, mientras cada agente envía indicaciones y código al proveedor que configures. Desde la 0.61.0, puede ser Ollama o LM Studio en tu equipo para los agentes compatibles.",
        bullets: [
          "Muchos agentes de código en un solo espacio.",
          "Gratuito, licencia Apache-2.0.",
          "Escritorio, servidor, Docker, iOS y Android."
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
        label: "¿Qué es Codeg?",
        anchor: "what-is-codeg"
      },
      {
        label: "Descarga",
        anchor: "get-it"
      },
      {
        label: "Requisitos de hardware",
        anchor: "requirements"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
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
        label: "Datos y privacidad",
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
            text: "Codeg es un espacio común que importa, ejecuta y coordina los agentes de programación que ya usas."
          },
          {
            type: "plain-terms",
            text: "Instalas una app, le conectas herramientas de agente y gestionas sus conversaciones, archivos y trabajo con Git en una ventana o desde el móvil."
          }
        ],
        items: [
          "Última versión: 0.62.1, del 1 de enero de 2027, con commits el mismo día.",
          "Agentes: el README enumera 21 integrados y se puede añadir cualquiera compatible con Agent Client Protocol.",
          "Modelos locales: desde la 0.61.0, Ollama y LM Studio en tu equipo figuran entre los proveedores.",
          "Windows: el instalador no tiene certificado Authenticode, así que SmartScreen puede avisar.",
          "Telemetría: el proyecto afirma que no hay analítica ni rastreo."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el README, la documentación, las versiones y las incidencias leídas el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Codeg."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Codeg",
        content: "**Cuenta primero con los agentes: Codeg los gestiona, pero no te da acceso a ningún modelo.**",
        items: [
          "No es un modelo: según la [guía de instalación](https://docs.codeg.app/getting-started/installation) necesitas al menos una herramienta de agente de línea de comandos; las basadas en npx requieren además Node.js.",
          "Modelos locales: las [notas de la 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) citan Ollama y LM Studio en tu equipo como proveedores. Tu propio proveedor funciona ahora también con Kimi Code, Cline, Grok, GitHub Copilot y ZCode.",
          "Sin firma en Windows: según la [guía de instalación](https://docs.codeg.app/getting-started/installation) las versiones de macOS están firmadas y notarizadas, mientras que el instalador de Windows puede mostrar «editor desconocido».",
          "Avisos de antivirus: en [una incidencia abierta](https://github.com/spacering-net/codeg/issues/1070) hay usuarios que informan de detecciones en la app de Windows desde la 0.41.2. El responsable revisó la 0.41.2, no vio señales de manipulación y no pudo reproducirlo; después llegaron más informes."
        ],
        note: "Un informe de usuario no es un hallazgo confirmado. Analiza tú la descarga y compárala con la página de la versión."
      },
      overview: {
        id: "what-is-codeg",
        title: "¿Qué es Codeg?",
        content: [
          "**Codeg se define como un «multi-agent coding workspace»: una sola interfaz sobre los agentes de línea de comandos de distintos fabricantes.** Lee sus historiales de sesión en una cronología con búsqueda, deja que un agente delegue subtareas en otro y ejecuta tareas guardadas según un calendario.",
          "El código está en [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.es.md); los enlaces antiguos a xintaofei/codeg redirigen allí. El proyecto está asociado a [SpaceRing](https://spacering.net/privacy/), cuya cuenta solo hace falta para su relé alojado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga",
        content: [
          "**Codeg se descarga gratis, con código abierto, desde GitHub Releases.**"
        ],
        itemHeadings: true,
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[Última versión](https://github.com/spacering-net/codeg/releases/latest): .dmg para Apple Silicon o Intel"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Última versión](https://github.com/spacering-net/codeg/releases/latest): instalador .exe x64 o Arm64"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[Última versión](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm o AppImage (x64)"
          },
          {
            "Opción": "Servidor o Docker",
            "Cómo conseguirlo": "[Guía de despliegue](https://docs.codeg.app/getting-started/deployment): script o contenedor"
          },
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirlo": "[Codeg Client en la App Store](https://apps.apple.com/es/app/codeg-client/id6785199071), gratis"
          },
          {
            "Opción": "Android",
            "Cómo conseguirlo": "[APK de las versiones móviles](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Privacy and security](https://docs.codeg.app/reference/privacy) y [política de la app móvil](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.es.md), Apache-2.0"
          }
        ],
        note: "Versión revisada: 0.62.1, publicada el 1 de enero de 2027 en la [página de versiones](https://github.com/spacering-net/codeg/releases/tag/v0.62.1); es la actualización más reciente. La App Store indicaba la versión 2.4.0 de la app móvil, del 30 de diciembre de 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos de hardware",
        content: [
          "**Necesitas un equipo de 64 bits o un servidor y al menos un agente con su propio inicio de sesión o clave de API.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema de escritorio",
            "Lo que dicen las fuentes": "macOS, Windows 10/11 o Linux con WebKitGTK"
          },
          {
            Elemento: "App móvil",
            "Lo que dicen las fuentes": "iOS o iPadOS 17.4+, Android 11+"
          },
          {
            Elemento: "Conexión del móvil",
            "Lo que dicen las fuentes": "Codeg 0.57.0 o posterior en tu equipo"
          },
          {
            Elemento: "Acceso de los agentes",
            "Lo que dicen las fuentes": "[Suscripción, clave de API o endpoint](https://docs.codeg.app/guide/authentication)"
          },
          {
            Elemento: "Bibliotecas en Linux",
            "Lo que dicen las fuentes": "libwebkit2gtk-4.1"
          }
        ],
        note: "La app móvil no ejecuta agentes: archivos, herramientas y conversaciones permanecen en el equipo con Codeg. Las notificaciones en Android requieren los servicios de Google Play."
      },
      setup: {
        id: "setup",
        title: "Instalación paso a paso",
        content: "**De la descarga a la primera indicación hay cinco pasos.**",
        numberedItems: [
          "Descarga el instalador de tu sistema desde la [última versión](https://github.com/spacering-net/codeg/releases/latest) y ábrelo.",
          "Configura un agente en la página de bienvenida o en Settings → Agents: Install y Sign in, o añade una clave API con Add connection.",
          "Si quieres, importa el historial de los agentes que ya usabas en la terminal.",
          "Abre la carpeta del proyecto y envía una indicación.",
          "Para el móvil, abre Settings → Remote access y conéctate con Codeg Client."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: "**Codeg no trae modelo, pero varios agentes pueden usar uno en tu equipo.**",
        items: [
          "Desde la 0.61.0, Ollama y LM Studio en tu equipo están entre los servicios disponibles.",
          "Tu propio proveedor funciona con más agentes, como Kimi Code, Cline, Grok, GitHub Copilot y ZCode.",
          "La entrada por voz puede ejecutarse en tu equipo con un modelo descargado de 253 a 850 MB.",
          "Un modelo local cambia adónde van las indicaciones; el resto del tráfico de red de Flujo de datos y privacidad se mantiene."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Un solo espacio para delegar, programar tareas, revisar código y controlar a distancia.**"
        ],
        items: [
          "**Delegación.** Escribe @ para pasar una subtarea a otro agente y ver varios trabajando en paralelo.",
          "**Tareas sin supervisión.** Las tareas programadas corren en worktrees de Git separados y tú revisas los cambios.",
          "**Herramientas incluidas.** Editor, diffs, editor de fusiones, terminales y panel para GitHub, GitLab, Gitea y Forgejo.",
          "**Control remoto.** Bots de Telegram, Lark o WeChat inician tareas y aprueban permisos.",
          "**Cambiar de agente en la conversación.** Nuevo en la 0.61.0: otro agente toma el relevo desde tu siguiente mensaje.",
          "**Buscar en lo dicho.** Desde la 0.61.0, Cmd+K o Ctrl+K también encuentra mensajes; el índice queda en tu equipo.",
          "**Entrada por voz.** Nuevo en la 0.60.0: reconocimiento en tu equipo con un modelo descargado de 253 a 850 MB, o mediante el proveedor en la nube que elijas. Consulta [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** Una función en vista previa para que un agente vea y maneje las ventanas que compartas; está [desactivada por defecto](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Formas habituales de trabajar.**",
        items: [
          "Escribe @ para pasar una subtarea a otro agente.",
          "Deja en cola una tarea que se ejecute en su propio worktree de Git y revisa el diff.",
          "Lanza un agente desde la terminal: `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "En una máquina sin pantalla, ejecuta el servidor con Docker: `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`, abre el puerto 3080 e introduce el token de acceso."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Puntos de la documentación y las notas de versión.**",
        items: [
          "Arrancar en Linux sin `libwebkit2gtk-4.1`.",
          "Usar agentes que se ejecutan con npx sin Node.js.",
          "Actualizar sin copiar antes la carpeta de datos: la 0.62.1 cambia la base de datos y la 0.62.0 ya no puede abrirla.",
          "Confundir borrar con eliminar: las conversaciones borradas siguen en la base de datos.",
          "Abrir el acceso directo en una red poco fiable: es HTTP sin cifrar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [página de privacidad](https://docs.codeg.app/reference/privacy) dice que conversaciones, ajustes y datos de proyecto residen en tu equipo, sin analítica ni telemetría.** También enumera lo que sale: llamadas de los agentes a proveedores de modelos, servicios de Git y repositorios, comprobación de actualizaciones cada dos horas aproximadamente con la app abierta, y las descargas que tú inicies.",
          "Lee dos puntos antes de guardar claves. Las claves de proveedores y las variables de entorno de los agentes se almacenan sin cifrar en una base de datos local, y borrar una conversación la oculta en lugar de eliminarla. Si activas la sincronización de configuración, la copia subida incluye esas claves y solo va cifrada si activas el cifrado.",
          "El acceso directo para móvil o navegador está apagado hasta que lo actives. Entonces escucha por defecto en todas las interfaces de red con HTTP sin cifrar; el proyecto aconseja un relé, HTTPS o VPN fuera de una red de confianza. Si activas las herramientas de navegador de un agente, el nivel por defecto le permite leer y actuar en las páginas del navegador integrado."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores que alternan entre varios agentes** y quieren un único historial y unos mismos diffs.",
          "**Quienes ejecutan agentes en un servidor** y quieren seguir y aprobar el trabajo desde el móvil.",
          "**Equipos que ya pagan suscripciones o claves de API** y solo necesitan una interfaz común."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Emdash](/es/power-local-llm/emdash-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "CLIs de agentes en worktrees paralelos, local/SSH"
          },
          {
            App: "[opcode](/es/power-local-llm/opcode-review)",
            Plataformas: "Mac, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Interfaz de escritorio solo para Claude Code"
          },
          {
            App: "[Orca](/es/power-local-llm/orca-review)",
            Plataformas: "Escritorio, iOS, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Worktrees paralelos con apps móviles"
          },
          {
            App: "[Multica](/es/power-local-llm/multica-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / licencia propia",
            "Diferencia clave": "Asignar y revisar tareas de agentes"
          }
        ],
        note: "Elige según tu forma de trabajar y comprueba la licencia y las plataformas de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una cuenta para usar Codeg?",
            a: "No. Según el proyecto la cuenta es opcional y solo hace falta para el relé alojado de SpaceRing. Tus agentes pueden pedir su propio inicio de sesión."
          },
          {
            q: "¿Puedo llegar a mi equipo sin abrir un puerto?",
            a: "Según el proyecto, sí, con un relé cifrado de extremo a extremo: el de SpaceRing o uno propio en un servidor Linux con dominio."
          },
          {
            q: "¿Es seguro actualizar una instalación antigua?",
            a: "La página de instalación indica que actualizar desde la 0.56.0 o anterior migra la base de datos; copia antes la carpeta de datos si quizá vuelvas atrás. La actualización 0.62.1 también cambia la base de datos, y la 0.62.0 ya no puede abrirla."
          },
          {
            q: "¿Puede Codeg usar un modelo local?",
            a: "Sí, con algunos agentes. Desde la 0.61.0, las notas de versión citan Ollama y LM Studio en tu equipo; necesitas un agente que admita tu propio proveedor."
          },
          {
            q: "¿Codeg sirve para algo más que programar?",
            a: "El README describe además la creación de archivos de Office con vista previa, habilidades de investigación y asistentes personales con memoria."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Codeg es una forma gratuita y en desarrollo activo de reunir muchos agentes de código en una interfaz, en muchas plataformas y con cambio de agente dentro de la conversación. Aporta tu acceso a modelos, lee la página de privacidad antes de guardar claves y cuenta con un aviso de SmartScreen en Windows, cuyo instalador no tiene certificado Authenticode; algunos usuarios también han informado de alertas de antivirus."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README y repositorio](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.es.md) - funciones, agentes compatibles y licencia.",
          "[Versión v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - versión, fecha e instaladores.",
          "[Versión 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - cambio de agente y proveedores locales.",
          "[Guía de instalación](https://docs.codeg.app/getting-started/installation) - requisitos y firma.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - almacenamiento y uso de red.",
          "[Guía de autenticación](https://docs.codeg.app/guide/authentication) y [código de ajustes de agentes](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - acceso a modelos.",
          "[Incidencia 1070](https://github.com/spacering-net/codeg/issues/1070) - avisos de antivirus y respuesta del responsable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Emdash](/es/power-local-llm/emdash-review) - agentes de código en paralelo en worktrees de Git.",
          "[Reseña de opcode](/es/power-local-llm/opcode-review) - una interfaz de escritorio para Claude Code.",
          "[Reseña de Orca](/es/power-local-llm/orca-review) - un espacio de agentes con apps móviles.",
          "[Reseña de Multica](/es/power-local-llm/multica-review) - asignar y revisar el trabajo de agentes.",
          "[Directorio de software de IA local](/es/directory) - el catálogo completo de herramientas de IA local."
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
    heroImage: "/images/codeg-review-hero-pt.webp",
    title: "Codeg Análise: seus agentes de código em um só espaço",
    seoTitle: "Codeg Análise: seus agentes de código em um só espaço",
    intro: "[Codeg](https://docs.codeg.app) é um espaço sob licença Apache-2.0 para agentes de código no desktop, no seu servidor ou em Docker, com apps para celular. A versão mais recente é a 0.62.1, de 1 de janeiro de 2027.",
    metaDescription: "Análise do Codeg: Claude Code, Codex e outros agentes de código lado a lado, troca no meio da conversa, modelos locais, acesso remoto e segurança.",
    twitterDescription: "Análise do Codeg: Claude Code, Codex e outros agentes de código lado a lado, troca no meio da conversa, modelos locais, acesso remoto e segurança.",
    audience: "Desenvolvedores que usam agentes de código e querem saber o que o Codeg exige, o que fica no computador e o que as fontes não confirmam.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg análise",
    targetKeywords: [
      "codeg",
      "codeg análise",
      "codeg app",
      "codeg github",
      "espaço multiagente de programação",
      "codeg docker",
      "codeg celular"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Codeg é um espaço de trabalho gratuito e de código aberto que roda lado a lado agentes de programação como Claude Code, Codex e OpenCode, e desde a versão 0.61.0 você pode trocar de agente no meio de uma conversa.** **Você traz as contas ou chaves de API: o Codeg não traz modelo nenhum.**",
    quickAnswerTop: {
      pt: {
        question: "O Codeg é um app de IA local?",
        answer: "Em parte: o espaço de trabalho e seus dados ficam no seu computador ou servidor, enquanto cada agente envia prompts e código ao provedor que você configurar. Desde a 0.61.0, pode ser o Ollama ou o LM Studio no seu computador, nos agentes compatíveis.",
        bullets: [
          "Vários agentes de código em um só espaço.",
          "Gratuito, licença Apache-2.0.",
          "Desktop, servidor, Docker, iOS e Android."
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
        label: "O que é o Codeg?",
        anchor: "what-is-codeg"
      },
      {
        label: "Como baixar",
        anchor: "get-it"
      },
      {
        label: "Requisitos de hardware",
        anchor: "requirements"
      },
      {
        label: "Configuração passo a passo",
        anchor: "setup"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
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
        label: "Dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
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
        label: "Leitura relacionada",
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
            text: "O Codeg é um espaço compartilhado que importa, executa e coordena os agentes de programação que você já usa."
          },
          {
            type: "plain-terms",
            text: "Você instala um app, conecta ferramentas de agente a ele e gerencia conversas, arquivos e trabalho no Git em uma janela ou pelo celular."
          }
        ],
        items: [
          "Versão mais recente: 0.62.1, de 1 de janeiro de 2027, com commits no mesmo dia.",
          "Agentes: o README lista 21 integrados, e qualquer um compatível com Agent Client Protocol pode ser adicionado.",
          "Modelos locais: desde a 0.61.0, Ollama e LM Studio no seu computador estão entre os provedores.",
          "Windows: o instalador não tem certificado Authenticode, então o SmartScreen pode avisar.",
          "Telemetria: o projeto afirma que não há analytics nem rastreamento."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no README, na documentação, nas versões e nas issues, lidos em 1 de janeiro de 2027. A PromptQuorum não instalou nem testou o Codeg."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Codeg",
        content: "**Planeje primeiro os agentes: o Codeg os gerencia, mas não dá acesso a nenhum modelo.**",
        items: [
          "Não é um modelo: segundo o [guia de instalação](https://docs.codeg.app/getting-started/installation), é preciso pelo menos uma ferramenta de agente em linha de comando; as baseadas em npx também exigem Node.js.",
          "Modelos locais: as [notas da 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) citam Ollama e LM Studio no seu computador como provedores. Seu próprio provedor agora também funciona com Kimi Code, Cline, Grok, GitHub Copilot e ZCode.",
          "Sem assinatura no Windows: segundo o [guia de instalação](https://docs.codeg.app/getting-started/installation), as versões para macOS são assinadas e notarizadas, enquanto o instalador do Windows pode mostrar \"editor desconhecido\".",
          "Alertas de antivírus: em [uma issue aberta](https://github.com/spacering-net/codeg/issues/1070), usuários relatam detecções no app para Windows desde a 0.41.2. O mantenedor verificou a 0.41.2, não viu sinal de adulteração e não reproduziu o caso; depois vieram outros relatos."
        ],
        note: "Relato de usuário não é constatação confirmada. Verifique o download você mesmo e compare com a página da versão."
      },
      overview: {
        id: "what-is-codeg",
        title: "O que é o Codeg?",
        content: [
          "**O Codeg se define como um \"multi-agent coding workspace\": uma única interface sobre os agentes de linha de comando de diferentes fabricantes.** Ele reúne os históricos de sessão em uma linha do tempo pesquisável, permite que um agente delegue subtarefas a outro e executa tarefas salvas conforme um agendamento.",
          "O código está em [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.pt.md); links antigos para xintaofei/codeg redirecionam para lá. O projeto é ligado à [SpaceRing](https://spacering.net/privacy/), cuja conta só é necessária para o relay hospedado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como baixar",
        content: [
          "**O Codeg é baixado de graça, com código aberto, pelo GitHub Releases.**"
        ],
        itemHeadings: true,
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[Versão mais recente](https://github.com/spacering-net/codeg/releases/latest): .dmg para Apple Silicon ou Intel"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Versão mais recente](https://github.com/spacering-net/codeg/releases/latest): instalador .exe x64 ou Arm64"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Versão mais recente](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm ou AppImage (x64)"
          },
          {
            "Opção": "Servidor ou Docker",
            "Como obter": "[Guia de implantação](https://docs.codeg.app/getting-started/deployment): script ou contêiner"
          },
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[Codeg Client na App Store](https://apps.apple.com/br/app/codeg-client/id6785199071), grátis"
          },
          {
            "Opção": "Android",
            "Como obter": "[APK das versões móveis](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            "Opção": "Site",
            "Como obter": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Privacy and security](https://docs.codeg.app/reference/privacy) e [política do app móvel](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.pt.md), Apache-2.0"
          }
        ],
        note: "Versão analisada: 0.62.1, publicada em 1 de janeiro de 2027 na [página da versão](https://github.com/spacering-net/codeg/releases/tag/v0.62.1); é a atualização mais recente. A App Store listava a versão 2.4.0 do app de celular, de 30 de dezembro de 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos de hardware",
        content: [
          "**Você precisa de um computador de 64 bits ou um servidor e de pelo menos um agente com login ou chave de API própria.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema de desktop",
            "O que dizem as fontes": "macOS, Windows 10/11 ou Linux com WebKitGTK"
          },
          {
            Item: "App de celular",
            "O que dizem as fontes": "iOS ou iPadOS 17.4+, Android 11+"
          },
          {
            Item: "Conexão do celular",
            "O que dizem as fontes": "Codeg 0.57.0 ou mais novo no computador"
          },
          {
            Item: "Login dos agentes",
            "O que dizem as fontes": "[Assinatura, chave de API ou endpoint](https://docs.codeg.app/guide/authentication)"
          },
          {
            Item: "Bibliotecas no Linux",
            "O que dizem as fontes": "libwebkit2gtk-4.1"
          }
        ],
        note: "O app de celular não executa agentes: arquivos, ferramentas e conversas ficam no computador que roda o Codeg. Notificações no Android exigem os serviços do Google Play."
      },
      setup: {
        id: "setup",
        title: "Configuração passo a passo",
        content: "**Do download ao primeiro prompt são cinco passos.**",
        numberedItems: [
          "Baixe o instalador do seu sistema na [versão mais recente](https://github.com/spacering-net/codeg/releases/latest) e abra-o.",
          "Configure um agente na página de boas-vindas ou em Settings → Agents: Install e Sign in, ou adicione uma chave de API em Add connection.",
          "Se quiser, importe o histórico dos agentes que você já usava no terminal.",
          "Abra a pasta do projeto e envie um prompt.",
          "Para o celular, abra Settings → Remote access e conecte com o Codeg Client."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: "**O Codeg não traz modelo, mas vários agentes podem usar um no seu computador.**",
        items: [
          "Desde a 0.61.0, Ollama e LM Studio no seu computador estão entre os serviços disponíveis.",
          "Seu próprio provedor funciona com mais agentes, como Kimi Code, Cline, Grok, GitHub Copilot e ZCode.",
          "A entrada por voz pode rodar no seu computador com um modelo baixado de 253 a 850 MB.",
          "Um modelo local muda o destino dos prompts; o restante do tráfego descrito em Fluxo de dados e privacidade continua."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Um só espaço para delegar, agendar tarefas, revisar código e controlar à distância.**"
        ],
        items: [
          "**Delegação.** Digite @ para passar uma subtarefa a outro agente e acompanhar vários em paralelo.",
          "**Tarefas sem supervisão.** Tarefas agendadas rodam em worktrees do Git separados, e você revisa as mudanças.",
          "**Ferramentas incluídas.** Editor, diffs, editor de merge, terminais e painel para GitHub, GitLab, Gitea e Forgejo.",
          "**Controle remoto.** Bots no Telegram, Lark ou WeChat iniciam tarefas e aprovam pedidos de permissão.",
          "**Trocar de agente na conversa.** Novo na 0.61.0: outro agente assume a partir da próxima mensagem.",
          "**Pesquisar o que foi dito.** Desde a 0.61.0, Cmd+K ou Ctrl+K também encontra mensagens; o índice fica no seu computador.",
          "**Entrada por voz.** Novidade da 0.60.0: reconhecimento no seu computador com um modelo baixado de 253 a 850 MB, ou por um provedor em nuvem à sua escolha. Veja [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** Recurso em prévia que permite ao agente ver e operar janelas compartilhadas; vem [desativado por padrão](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Formas comuns de trabalhar.**",
        items: [
          "Digite @ para passar uma subtarefa a outro agente.",
          "Coloque na fila uma tarefa que roda no próprio worktree do Git e revise o diff.",
          "Rode um agente pelo terminal: `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "Em uma máquina sem tela, rode o servidor com Docker: `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`, abra a porta 3080 e informe o token de acesso."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Pontos da documentação e das notas de versão.**",
        items: [
          "Iniciar no Linux sem `libwebkit2gtk-4.1`.",
          "Usar agentes executados por npx sem Node.js.",
          "Atualizar sem copiar antes a pasta de dados: a 0.62.1 muda o banco de dados e a 0.62.0 não consegue mais abri-lo.",
          "Confundir excluir com apagar: conversas excluídas continuam no banco de dados.",
          "Abrir o acesso direto em uma rede não confiável: é HTTP sem criptografia."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [página de privacidade](https://docs.codeg.app/reference/privacy) diz que conversas, configurações e dados de projeto ficam no seu computador, sem analytics nem telemetria.** Ela também lista o que sai: chamadas dos agentes a provedores de modelos, serviços Git e de repositórios, verificação de atualização a cada duas horas aproximadamente com o app aberto e os downloads que você iniciar.",
          "Leia dois pontos antes de salvar chaves. Chaves de provedores e variáveis de ambiente dos agentes ficam sem criptografia em um banco de dados local, e excluir uma conversa apenas a oculta. Se você configurar a sincronização, a cópia enviada inclui essas chaves e só é criptografada se você ativar a criptografia.",
          "O acesso direto por celular ou navegador fica desligado até você ativar. Então ele escuta por padrão em todas as interfaces de rede, em HTTP simples; o projeto recomenda relay, HTTPS ou VPN fora de uma rede confiável. Se você ativar as ferramentas de navegador de um agente, o nível padrão permite ler e agir nas páginas do navegador embutido."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores que alternam entre vários agentes** e querem um só histórico e os mesmos diffs.",
          "**Quem roda agentes em um servidor** e quer acompanhar e aprovar o trabalho pelo celular.",
          "**Equipes que já pagam assinaturas ou chaves de API** e só precisam de uma interface comum."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Emdash](/pt/power-local-llm/emdash-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "CLIs de agentes em worktrees paralelos, local/SSH"
          },
          {
            App: "[opcode](/pt/power-local-llm/opcode-review)",
            Plataformas: "Mac, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Interface de desktop só para o Claude Code"
          },
          {
            App: "[Orca](/pt/power-local-llm/orca-review)",
            Plataformas: "Desktop, iOS, Android",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Worktrees paralelos com apps de celular"
          },
          {
            App: "[Multica](/pt/power-local-llm/multica-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / licença própria",
            "Principal diferença": "Atribuir e revisar tarefas de agentes"
          }
        ],
        note: "Escolha conforme seu fluxo de trabalho e confira a licença e as plataformas de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de conta para usar o Codeg?",
            a: "Não. Segundo o projeto, a conta é opcional e só é necessária para o relay hospedado da SpaceRing. Seus agentes podem exigir login próprio."
          },
          {
            q: "Consigo acessar meu computador sem abrir porta?",
            a: "Segundo o projeto, sim, por um relay com criptografia de ponta a ponta: o da SpaceRing ou um seu, em um servidor Linux com domínio."
          },
          {
            q: "É seguro atualizar uma instalação antiga?",
            a: "A página de instalação informa que atualizar a partir da 0.56.0 ou anterior migra o banco de dados; copie a pasta de dados antes, caso queira voltar. A atualização 0.62.1 também muda o banco de dados, e a 0.62.0 não consegue mais abri-lo."
          },
          {
            q: "O Codeg pode usar um modelo local?",
            a: "Sim, com alguns agentes. Desde a 0.61.0, as notas de versão citam Ollama e LM Studio no seu computador; é preciso um agente que aceite seu próprio provedor."
          },
          {
            q: "O Codeg serve para algo além de programar?",
            a: "O README também descreve a criação de arquivos do Office com prévia, habilidades de pesquisa e assistentes pessoais com memória."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Codeg é uma forma gratuita e em desenvolvimento ativo de reunir muitos agentes de código em uma interface, em várias plataformas e com troca de agente dentro da conversa. Traga seu acesso a modelos, leia a página de privacidade antes de guardar chaves e espere um aviso do SmartScreen no Windows, cujo instalador não tem certificado Authenticode; usuários também relataram alertas de antivírus."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README e repositório](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.pt.md) - recursos, agentes compatíveis e licença.",
          "[Versão v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - versão, data e instaladores.",
          "[Versão 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - troca de agente e provedores locais.",
          "[Guia de instalação](https://docs.codeg.app/getting-started/installation) - requisitos e assinatura.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - armazenamento e uso de rede.",
          "[Guia de autenticação](https://docs.codeg.app/guide/authentication) e [código das configurações de agentes](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - acesso a modelos.",
          "[Issue 1070](https://github.com/spacering-net/codeg/issues/1070) - alertas de antivírus e resposta do mantenedor."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Emdash](/pt/power-local-llm/emdash-review) - agentes de código em paralelo em worktrees do Git.",
          "[Análise do opcode](/pt/power-local-llm/opcode-review) - uma interface de desktop para o Claude Code.",
          "[Análise do Orca](/pt/power-local-llm/orca-review) - um espaço de agentes com apps de celular.",
          "[Análise do Multica](/pt/power-local-llm/multica-review) - atribuir e revisar o trabalho dos agentes.",
          "[Diretório de software de IA local](/pt/directory) - o catálogo completo de ferramentas de IA local."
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
    heroImage: "/images/codeg-review-hero-ja.webp",
    title: "Codegレビュー：複数のコーディングAIを一画面で",
    seoTitle: "Codegレビュー：複数のコーディングAIを一画面で",
    intro: "[Codeg](https://docs.codeg.app)はApache-2.0ライセンスのコーディングエージェント用ワークスペースで、デスクトップ、自前サーバー、Dockerで使え、スマホアプリもあります。最新版は2027年1月1日公開の0.62.1です。",
    metaDescription: "Codegレビュー。Claude CodeやCodexなどを並行実行し、会話の途中でエージェントを切り替え。ローカルモデル、リモート接続、安全面も解説。",
    twitterDescription: "Codegレビュー。Claude CodeやCodexなどを並行実行し、会話の途中でエージェントを切り替え。ローカルモデル、リモート接続、安全面も解説。",
    audience: "コーディングエージェントを使い、Codegに必要なもの、手元に残るもの、情報源で確認できない点を知りたい開発者。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg レビュー",
    targetKeywords: [
      "codeg",
      "codeg レビュー",
      "codeg アプリ",
      "codeg github",
      "コーディングエージェント 統合",
      "codeg docker",
      "codeg スマホ"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodegはClaude Code、Codex、OpenCodeなどのコーディングエージェントを並べて動かせる無料のオープンソースのワークスペースで、0.61.0からは会話の途中で別のエージェントに切り替えられます。** **ログインやAPIキーは自分で用意します。Codeg自体にモデルはありません。**",
    quickAnswerTop: {
      ja: {
        question: "CodegはローカルAIアプリですか？",
        answer: "一部はローカルです。ワークスペースとデータは自分のPCやサーバーに残り、各エージェントは設定した提供元にプロンプトとコードを送ります。0.61.0以降、対応エージェントでは提供元をPC上のOllamaやLM Studioにできます。",
        bullets: [
          "複数のコーディングエージェントを1か所で実行。",
          "Apache-2.0の無料ソフト。",
          "デスクトップ、サーバー、Docker、iOS、Android対応。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "早わかり",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Codegとは",
        anchor: "what-is-codeg"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ハードウェア要件",
        anchor: "requirements"
      },
      {
        label: "セットアップ手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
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
        label: "データの流れと安全",
        anchor: "privacy"
      },
      {
        label: "こんな人向け",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Codegは、すでに使っているコーディングエージェントを取り込み、実行し、連携させる共通の作業場です。"
          },
          {
            type: "plain-terms",
            text: "アプリを1つ入れてエージェントのツールをつなぐと、会話、ファイル、Gitの作業を1つの画面やスマートフォンから管理できます。"
          }
        ],
        items: [
          "最新版：0.62.1（2027年1月1日公開、同日にもコミットあり）。",
          "対応エージェント：READMEには内蔵21種。Agent Client Protocol対応のエージェントも追加できます。",
          "ローカルモデル：0.61.0からPC上のOllamaとLM Studioを提供元に選べます。",
          "Windows：インストーラーにAuthenticode証明書がなく、SmartScreenの警告が出ることがあります。",
          "テレメトリ：プロジェクトは解析も追跡もないとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "README、ドキュメント、リリース、Issueを2027年1月1日に確認して作成しました。PromptQuorumはCodegをインストールも検証もしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Codegを入れる前に",
        content: "**まずエージェントの用意を考えてください。Codegは管理役であり、モデルの利用権は付きません。**",
        items: [
          "モデルではない：[インストールガイド](https://docs.codeg.app/getting-started/installation)によると、エージェントのコマンドラインツールが少なくとも1つ必要で、npx型にはNode.jsも要ります。",
          "ローカルモデル：[0.61.0のリリースノート](https://github.com/spacering-net/codeg/releases/tag/v0.61.0)はPC上のOllamaとLM Studioを提供元に挙げています。独自の提供元はKimi Code、Cline、Grok、GitHub Copilot、ZCodeでも使えるようになりました。",
          "Windowsは未署名：[インストールガイド](https://docs.codeg.app/getting-started/installation)によると、macOS版は署名と公証済みですが、Windows版は「不明な発行元」と表示される場合があります。",
          "ウイルス検知：[未解決のIssue](https://github.com/spacering-net/codeg/issues/1070)に、0.41.2以降のWindows版が検知されたという利用者の報告があります。メンテナーは0.41.2を調べて改ざんの形跡はないとし、再現できなかったと回答しました。その後も報告があります。"
        ],
        note: "利用者の報告は確認された事実ではありません。ダウンロードしたファイルは自分でスキャンし、リリースページと照合してください。"
      },
      overview: {
        id: "what-is-codeg",
        title: "Codegとは",
        content: [
          "**Codegは「multi-agent coding workspace」を掲げ、各社の別々のコマンドライン型エージェントを1つの画面で扱います。** セッション履歴を検索できる時系列にまとめ、あるエージェントから別のエージェントへ小タスクを任せ、保存したタスクを予定どおり実行します。",
          "コードは[spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ja.md)で公開され、旧リポジトリxintaofei/codegへのリンクはここに転送されます。プロジェクトは[SpaceRing](https://spacering.net/privacy/)と関係があり、アカウントが必要なのは同社のホスト型リレーだけです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**CodegはGitHub Releasesから無料で入手できるオープンソースソフトです。**"
        ],
        itemHeadings: true,
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "macOS",
            "入手先": "[最新版](https://github.com/spacering-net/codeg/releases/latest)：Apple Silicon用／Intel用の.dmg"
          },
          {
            "方法": "Windows",
            "入手先": "[最新版](https://github.com/spacering-net/codeg/releases/latest)：x64／Arm64の.exe"
          },
          {
            "方法": "Linux",
            "入手先": "[最新版](https://github.com/spacering-net/codeg/releases/latest)：.deb、.rpm、AppImage（x64）"
          },
          {
            "方法": "サーバー／Docker",
            "入手先": "[デプロイガイド](https://docs.codeg.app/getting-started/deployment)：スクリプトかコンテナ"
          },
          {
            "方法": "iPhone／iPad",
            "入手先": "[App StoreのCodeg Client](https://apps.apple.com/jp/app/codeg-client/id6785199071)（無料）"
          },
          {
            "方法": "Android",
            "入手先": "[モバイル版リリースのAPK](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            "方法": "プライバシー",
            "入手先": "[Privacy and security](https://docs.codeg.app/reference/privacy)と[モバイル版の方針](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ja.md)、Apache-2.0。READMEは日本語版あり"
          }
        ],
        note: "確認したバージョンは0.62.1（2027年1月1日公開、[リリースページ](https://github.com/spacering-net/codeg/releases/tag/v0.62.1)）で、これが最新の更新です。App Storeのスマホアプリは2026年12月30日公開の2.4.0でした。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "ハードウェア要件",
        content: [
          "**64ビットのPCかサーバーと、独自のログインかAPIキーを持つエージェントが1つ以上必要です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "デスクトップOS",
            "情報源の記載": "macOS、Windows 10/11、WebKitGTKのあるLinux"
          },
          {
            "項目": "スマホアプリ",
            "情報源の記載": "iOS／iPadOS 17.4以上、Android 11以上"
          },
          {
            "項目": "スマホ接続",
            "情報源の記載": "PC側にCodeg 0.57.0以上"
          },
          {
            "項目": "エージェント認証",
            "情報源の記載": "[サブスク、APIキー、独自エンドポイント](https://docs.codeg.app/guide/authentication)"
          },
          {
            "項目": "Linuxのライブラリ",
            "情報源の記載": "libwebkit2gtk-4.1"
          }
        ],
        note: "スマートフォンアプリはエージェントを実行しません。ファイル、ツール、会話はCodegが動くPCに残ります。Androidの通知にはGoogle Play開発者サービスが必要です。"
      },
      setup: {
        id: "setup",
        title: "セットアップ手順",
        content: "**ダウンロードから最初の指示までは5ステップです。**",
        numberedItems: [
          "[最新版](https://github.com/spacering-net/codeg/releases/latest)からOSに合うインストーラーを入手して開きます。",
          "ようこそ画面かSettings → AgentsでInstallとSign inを行うか、Add connectionでAPIキーを追加します。",
          "必要なら、ターミナルで使っていたエージェントの履歴を取り込みます。",
          "プロジェクトのフォルダーを開いて指示を送ります。",
          "スマホから使う場合はSettings → Remote accessを開き、Codeg Clientで接続します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**Codegにモデルはありませんが、いくつかのエージェントはPC上のモデルを使えます。**",
        items: [
          "0.61.0からPC上のOllamaとLM Studioを選べます。",
          "独自の提供元はKimi Code、Cline、Grok、GitHub Copilot、ZCodeなど、より多くのエージェントで使えます。",
          "音声入力は253〜850MBのモデルをダウンロードしてPC上で実行できます。",
          "ローカルモデルで変わるのはプロンプトの送り先です。データの流れとプライバシーに挙げた他の通信は残ります。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**作業の委任、予約タスク、コードレビュー、遠隔操作を1か所で扱えます。**"
        ],
        items: [
          "**委任。** @を入力して小タスクを別のエージェントに任せ、複数を並行して見守れます。",
          "**自動実行タスク。** 予約したタスクは別々のGit worktreeで動き、変更は自分で確認します。",
          "**内蔵ツール。** エディター、差分、マージエディター、ターミナル、GitHubやGitLab、Gitea、Forgejo用パネル。",
          "**遠隔操作。** Telegram、Lark、WeChatのボットからタスクを開始し、許可の確認に応答できます。",
          "**会話中のエージェント切り替え。** 0.61.0の新機能で、次のメッセージから別のエージェントが引き継ぎます。",
          "**過去の発言を検索。** 0.61.0以降、Cmd+KやCtrl+Kでメッセージも検索でき、索引はPC内に残ります。",
          "**音声入力。** 0.60.0で追加。253〜850 MBのモデルを取得して手元で認識するか、選んだクラウド提供元を使います。いちばん軽いSenseVoice Smallは中国語、英語、日本語向けです。[Voice Input](https://docs.codeg.app/reference/settings/voice)を参照。",
          "**コンピュータ操作。** 共有したウィンドウをエージェントが見て操作するプレビュー機能で、[初期状態はオフ](https://docs.codeg.app/guide/computer-use)です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**よくある使い方。**",
        items: [
          "@を入力して、サブタスクを別のエージェントに任せます。",
          "専用のGit worktreeで動くタスクを登録し、後で差分を確認します。",
          "ターミナルから実行：`codeg-cli -a codex -p \"Review the latest commit\"`。",
          "画面のないマシンではDockerでサーバーを起動します：`docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`。ポート3080を開き、アクセストークンを入力します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**ドキュメントとリリースノートから分かる注意点。**",
        items: [
          "Linuxで`libwebkit2gtk-4.1`を入れずに起動する。",
          "npxで動くエージェントをNode.jsなしで使う。",
          "データフォルダーをコピーせずに更新する。0.62.1はデータベースを変更し、その後は0.62.0で開けません。",
          "削除を消去と考える。削除した会話はデータベースに残ります。",
          "信頼できないネットワークで直接アクセスを開く。暗号化されないHTTPです。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーページ](https://docs.codeg.app/reference/privacy)は、会話、設定、プロジェクトのデータは手元にあり、解析やテレメトリはないと説明しています。** 外へ出るものも列挙しています。モデル提供元へのエージェントの呼び出し、Gitとリポジトリサービス、起動中の約2時間ごとの更新確認、利用者が始めたダウンロードです。",
          "キーを保存する前に2点確認してください。モデル提供元のキーとエージェントの環境変数はローカルのデータベースに暗号化せず保存され、会話の削除は消去ではなく非表示です。設定の同期を使うと、アップロードされるスナップショットにこれらのキーが含まれ、暗号化を有効にした場合のみ暗号化されます。",
          "スマホやブラウザからの直接接続は、有効にするまでオフです。有効にすると初期設定では全ネットワークインターフェースで平文のHTTPを待ち受けるため、信頼できないネットワークではリレー、HTTPS、VPNが推奨されています。エージェントのブラウザツールを有効にすると、初期の共有レベルでは内蔵ブラウザのページを読み、操作できます。"
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "こんな人向け",
        items: [
          "**複数のコーディングエージェントを使い分ける開発者**で、履歴と差分を一元化したい人。",
          "**サーバーでエージェントを動かし**、スマートフォンから進捗確認と承認をしたい人。",
          "**すでにサブスクやAPIキーを支払っていて**、共通の画面だけが欲しいチーム。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Emdash](/ja/power-local-llm/emdash-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "CLIを並列worktreeで実行、ローカル/SSH"
          },
          {
            "アプリ": "[opcode](/ja/power-local-llm/opcode-review)",
            "対応OS": "Mac、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "Claude Code専用のデスクトップUI"
          },
          {
            "アプリ": "[Orca](/ja/power-local-llm/orca-review)",
            "対応OS": "PC、iOS、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "並列worktreeとスマホアプリ"
          },
          {
            "アプリ": "[Multica](/ja/power-local-llm/multica-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／独自",
            "主な違い": "エージェントへの割り当てとレビュー"
          }
        ],
        note: "作業の進め方に合わせて選び、ライセンスと対応OSは各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Codegを使うのにアカウントは必要ですか？",
            a: "いいえ。プロジェクトによるとアカウントは任意で、SpaceRingのホスト型リレーを使う場合だけ必要です。エージェント側のログインが要る場合はあります。"
          },
          {
            q: "ポートを開けずに自分のPCへ接続できますか？",
            a: "プロジェクトによると可能で、エンドツーエンド暗号化されたリレーを使います。SpaceRingのものか、ドメインを持つLinuxサーバーで自分で立てられます。"
          },
          {
            q: "古いバージョンから更新しても大丈夫ですか？",
            a: "インストールページによると、0.56.0以前からの更新ではデータベースが移行されます。戻す可能性があればデータフォルダを先にコピーしてください。0.62.1への更新でもデータベースが変更され、その後は0.62.0で開けません。"
          },
          {
            q: "Codegはローカルモデルを使えますか？",
            a: "一部のエージェントで使えます。0.61.0以降のリリースノートはPC上のOllamaとLM Studioを挙げています。独自の提供元に対応したエージェントが必要です。"
          },
          {
            q: "コーディング以外にも使えますか？",
            a: "READMEには、プレビュー付きのOfficeファイル作成、研究向けスキル、記憶を持つパーソナルアシスタントも挙げられています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Codegは、多くのコーディングエージェントを1つの画面にまとめられる、開発が活発な無料の選択肢です。対応環境が広く、会話中にエージェントを切り替えられます。モデルの利用環境は自分で用意し、キーを保存する前にプライバシーのページを読んでください。WindowsのインストーラーにはAuthenticode証明書がなく、SmartScreenの表示があり得ます。ウイルス対策ソフトの警告を報告した利用者もいます。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[READMEとリポジトリ](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ja.md) - 機能、対応エージェント、ライセンス。",
          "[リリースv0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - バージョン、日付、インストーラー。",
          "[リリース0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - エージェント切り替えとローカル提供元.",
          "[インストールガイド](https://docs.codeg.app/getting-started/installation) - 必要環境と署名。",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - データ保存と通信。",
          "[認証ガイド](https://docs.codeg.app/guide/authentication)と[エージェント設定のソース](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - モデル利用の方法。",
          "[Issue 1070](https://github.com/spacering-net/codeg/issues/1070) - ウイルス検知の報告とメンテナーの回答。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Emdashレビュー](/ja/power-local-llm/emdash-review) - Git worktreeで並列に動くコーディングエージェント。",
          "[opcodeレビュー](/ja/power-local-llm/opcode-review) - Claude Code用のデスクトップUI。",
          "[Orcaレビュー](/ja/power-local-llm/orca-review) - スマホアプリのあるエージェント作業場。",
          "[Multicaレビュー](/ja/power-local-llm/multica-review) - エージェントの仕事の割り当てと確認。",
          "[ローカルAIソフトウェア一覧](/ja/directory) - ローカルAIツールの総合カタログ。"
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
    heroImage: "/images/codeg-review-hero-zh.webp",
    title: "Codeg 评测：多个编程智能体，一个工作台搞定",
    seoTitle: "Codeg 评测：多个编程智能体，一个工作台搞定",
    intro: "[Codeg](https://docs.codeg.app) 是采用 Apache-2.0 许可的编程智能体工作台，可用于桌面、自有服务器或 Docker，并提供手机应用。最新版本是 2027年1月1日发布的 0.62.1。",
    metaDescription: "Codeg 评测：在一个工作台里并行运行 Claude Code、Codex 等编程智能体，对话中途可切换；并介绍本地模型、远程访问与安全要点。",
    twitterDescription: "Codeg 评测：在一个工作台里并行运行 Claude Code、Codex 等编程智能体，对话中途可切换；并介绍本地模型、远程访问与安全要点。",
    audience: "使用编程智能体、想了解 Codeg 需要什么、哪些数据留在本机以及资料中哪些内容未能确认的开发者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg 评测",
    targetKeywords: [
      "codeg",
      "codeg 评测",
      "codeg 应用",
      "codeg github",
      "多智能体编程工作台",
      "codeg docker",
      "codeg 手机版"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg 是免费的开源工作台，可以并行运行 Claude Code、Codex、OpenCode 等编程智能体，并且从 0.61.0 起能在对话中途换用另一个智能体。** **账号或 API 密钥需要你自己提供：Codeg 本身不带模型。**",
    quickAnswerTop: {
      zh: {
        question: "Codeg 是本地 AI 应用吗？",
        answer: "部分是本地的：工作台和你的数据留在自己的电脑或服务器上，各智能体把提示词和代码发给你配置的服务商。从 0.61.0 起，支持的智能体可以使用本机的 Ollama 或 LM Studio。",
        bullets: [
          "一个工作台运行多个编程智能体。",
          "免费，Apache-2.0 许可。",
          "支持桌面、服务器、Docker、iOS 和 Android。"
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
        label: "Codeg 是什么",
        anchor: "what-is-codeg"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "硬件要求",
        anchor: "requirements"
      },
      {
        label: "安装步骤",
        anchor: "setup"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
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
            text: "Codeg 是一个统一的工作台，用来导入、运行和协调你已经在用的编程智能体。"
          },
          {
            type: "plain-terms",
            text: "安装一个应用，接入智能体工具，就能在一个窗口或手机上管理它们的对话、文件和 Git 操作。"
          }
        ],
        items: [
          "最新版本：0.62.1（2027年1月1日发布），当天仍有提交。",
          "智能体：README 列出 21 个内置智能体，支持 Agent Client Protocol 的智能体也可添加。",
          "本地模型：从 0.61.0 起可选本机的 Ollama 和 LM Studio 作为服务商。",
          "Windows：安装包没有 Authenticode 证书，SmartScreen 可能提示。",
          "遥测：项目称应用没有任何分析或跟踪功能。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的 README、文档、版本说明和问题追踪整理。PromptQuorum 没有安装或测试过 Codeg。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Codeg 之前",
        content: "**先想好智能体：Codeg 负责管理它们，但不提供任何模型访问权限。**",
        items: [
          "它不是模型：[安装指南](https://docs.codeg.app/zh/getting-started/installation)说明至少需要一个命令行智能体工具，基于 npx 的工具还需要 Node.js。",
          "本地模型：[0.61.0 版本说明](https://github.com/spacering-net/codeg/releases/tag/v0.61.0)列出本机的 Ollama 和 LM Studio 作为服务商。自有服务商现在也可用于 Kimi Code、Cline、Grok、GitHub Copilot 和 ZCode。",
          "Windows 未签名：[安装指南](https://docs.codeg.app/zh/getting-started/installation)称 macOS 版本已签名并公证，而 Windows 安装程序可能显示“未知发布者”。",
          "杀毒软件报警：[一个尚未关闭的问题](https://github.com/spacering-net/codeg/issues/1070)中有用户反映，自 0.41.2 起 Windows 应用被报毒。维护者检查了 0.41.2，称未发现被篡改的迹象，也未能复现；之后仍有新的反馈。"
        ],
        note: "用户反馈并不等于已确认的结论。请自行扫描下载文件，并与发布页面核对。"
      },
      overview: {
        id: "what-is-codeg",
        title: "Codeg 是什么",
        content: [
          "**Codeg 自称“multi-agent coding workspace”，为各家独立的命令行智能体提供统一界面。** 它把各自的会话记录汇总为可搜索的时间线，让一个智能体把子任务交给另一个，并按计划运行已保存的任务。",
          "代码发布在 [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.zh-CN.md)，指向旧仓库 xintaofei/codeg 的链接会跳转到这里。该项目与 [SpaceRing](https://spacering.net/privacy/) 相关联，只有使用其托管中继时才需要账号。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Codeg 可从 GitHub Releases 免费下载，并且开源。**"
        ],
        itemHeadings: true,
        columns: [
          "方式",
          "如何获取"
        ],
        rows: [
          {
            "方式": "macOS",
            "如何获取": "[最新版本](https://github.com/spacering-net/codeg/releases/latest)：Apple Silicon 或 Intel 的 .dmg"
          },
          {
            "方式": "Windows",
            "如何获取": "[最新版本](https://github.com/spacering-net/codeg/releases/latest)：x64 或 Arm64 安装 .exe"
          },
          {
            "方式": "Linux",
            "如何获取": "[最新版本](https://github.com/spacering-net/codeg/releases/latest)：.deb、.rpm 或 AppImage（x64）"
          },
          {
            "方式": "服务器或 Docker",
            "如何获取": "[部署指南](https://docs.codeg.app/zh/getting-started/deployment)：安装脚本或容器"
          },
          {
            "方式": "iPhone 与 iPad",
            "如何获取": "[App Store 上的 Codeg Client](https://apps.apple.com/app/codeg-client/id6785199071)，免费"
          },
          {
            "方式": "Android",
            "如何获取": "[移动版发布页的 APK](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            "方式": "官网",
            "如何获取": "[docs.codeg.app](https://docs.codeg.app/zh/)"
          },
          {
            "方式": "隐私政策",
            "如何获取": "[隐私与安全](https://docs.codeg.app/zh/reference/privacy)和[移动应用政策](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            "方式": "源代码",
            "如何获取": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.zh-CN.md)，Apache-2.0，有中文 README"
          }
        ],
        note: "本次查看的版本为 0.62.1（2027年1月1日发布于[发布页](https://github.com/spacering-net/codeg/releases/tag/v0.62.1)），即最新更新。App Store 上的手机应用为 2026年12月30日发布的 2.4.0。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "硬件要求",
        content: [
          "**需要一台 64 位电脑或服务器，以及至少一个有独立登录或 API 密钥的智能体。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "桌面系统",
            "资料说明": "macOS、Windows 10/11 或带 WebKitGTK 的 Linux"
          },
          {
            "项目": "手机应用",
            "资料说明": "iOS 或 iPadOS 17.4 以上，Android 11 以上"
          },
          {
            "项目": "手机连接",
            "资料说明": "电脑端需 Codeg 0.57.0 或更高版本"
          },
          {
            "项目": "智能体登录",
            "资料说明": "[订阅、API 密钥或自定义端点](https://docs.codeg.app/zh/guide/authentication)"
          },
          {
            "项目": "Linux 依赖库",
            "资料说明": "libwebkit2gtk-4.1"
          }
        ],
        note: "手机应用本身不运行智能体：文件、智能体工具和对话都留在运行 Codeg 的电脑上。Android 推送通知需要 Google Play 服务。"
      },
      setup: {
        id: "setup",
        title: "安装步骤",
        content: "**从下载到发出第一条指令共五步。**",
        numberedItems: [
          "从[最新版本](https://github.com/spacering-net/codeg/releases/latest)下载适合你系统的安装包并打开。",
          "在欢迎页或 Settings → Agents 中设置智能体：点击 Install 和 Sign in，或用 Add connection 添加 API 密钥。",
          "如有需要，导入以前在终端里使用的智能体历史。",
          "打开项目文件夹并发送指令。",
          "要用手机访问，打开 Settings → Remote access，用 Codeg Client 连接。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**Codeg 不带模型，但多个智能体可以使用本机上的模型。**",
        items: [
          "从 0.61.0 起，可选择本机的 Ollama 和 LM Studio。",
          "自有服务商适用于更多智能体，包括 Kimi Code、Cline、Grok、GitHub Copilot 和 ZCode。",
          "语音输入可下载 253 至 850 MB 的模型在本机运行。",
          "本地模型只改变提示词的去向；“数据流向与隐私”中列出的其他网络通信仍然存在。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**任务委派、定时任务、代码审查和远程控制集中在一个工作台。**"
        ],
        items: [
          "**任务委派。** 输入 @ 即可把子任务交给另一个智能体，并同时观察多个智能体运行。",
          "**无人值守待办。** 定时任务在独立的 Git worktree 中运行，改动由你审查。",
          "**内置工具。** 代码编辑器、差异对比、合并编辑器、终端，以及 GitHub、GitLab、Gitea 和 Forgejo 面板。",
          "**远程控制。** 通过 Telegram、飞书或微信机器人发起任务并批准权限请求。",
          "**对话中途切换智能体。** 0.61.0 新增：从下一条消息起由另一个智能体接手。",
          "**搜索历史内容。** 从 0.61.0 起，Cmd+K 或 Ctrl+K 也能搜到消息，索引保存在本机。",
          "**语音输入。** 0.60.0 新增：下载 253 至 850 MB 的模型在本机识别，或使用你选择的云服务商。详见 [Voice Input](https://docs.codeg.app/zh/reference/settings/voice)。",
          "**电脑操控。** 预览功能，让智能体查看并操作你共享的窗口，[默认关闭](https://docs.codeg.app/zh/guide/computer-use)。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常见用法。**",
        items: [
          "输入 @ 把子任务交给另一个智能体。",
          "排入在独立 Git worktree 中运行的待办任务，完成后检查差异。",
          "在终端运行智能体：`codeg-cli -a codex -p \"Review the latest commit\"`。",
          "无界面的机器可用 Docker 运行服务端：`docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`，然后打开 3080 端口并输入访问令牌。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**来自文档和版本说明的注意事项。**",
        items: [
          "在 Linux 上未安装 `libwebkit2gtk-4.1` 就启动。",
          "没有 Node.js 却使用通过 npx 运行的智能体。",
          "更新前不复制数据目录：0.62.1 会改动数据库，之后 0.62.0 无法打开。",
          "以为删除就是清除：删除的对话仍保留在数据库中。",
          "在不受信任的网络上开启直接访问：它是未加密的 HTTP。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[隐私页面](https://docs.codeg.app/zh/reference/privacy)称对话、设置和项目数据都保存在你的机器上，没有分析或遥测。** 页面也列出了会外发的内容：智能体对模型服务商的调用、Git 与代码托管服务、应用打开时大约每两小时一次的更新检查，以及你主动触发的下载。",
          "保存密钥前请注意两点：模型服务商密钥和智能体环境变量以未加密形式存放在本地数据库中；删除对话只是隐藏，并非擦除。如果设置了配置同步，上传的快照包含这些密钥，只有开启加密时才会加密。",
          "手机或浏览器的直连功能在开启前处于关闭状态。开启后默认监听所有网络接口，且使用明文 HTTP，项目建议在不可信网络中使用中继、HTTPS 或 VPN。若为智能体启用浏览器工具，默认共享级别允许它读取并操作内置浏览器中的页面。"
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**在多个编程智能体之间切换的开发者**，希望统一历史记录和差异视图。",
          "**在服务器上运行智能体的人**，想用手机跟进和审批工作。",
          "**已经为订阅或 API 密钥付费的团队**，只缺一个共同界面。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Emdash](/zh/power-local-llm/emdash-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "在并行 worktree 中运行智能体，本地或 SSH"
          },
          {
            "应用": "[opcode](/zh/power-local-llm/opcode-review)",
            "平台": "Mac、Linux",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "仅面向 Claude Code 的桌面界面"
          },
          {
            "应用": "[Orca](/zh/power-local-llm/orca-review)",
            "平台": "桌面、iOS、Android",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "并行 worktree 加手机应用"
          },
          {
            "应用": "[Multica](/zh/power-local-llm/multica-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / 自有许可",
            "主要区别": "分配、跟踪和审查智能体任务"
          }
        ],
        note: "请按工作流程选择，并到各项目查看当前许可与支持的平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "使用 Codeg 需要账号吗？",
            a: "不需要。项目称账号是可选的，仅在使用 SpaceRing 托管中继时需要。你的智能体可能仍需各自登录。"
          },
          {
            q: "不开放端口能连到我的电脑吗？",
            a: "据项目说明可以，通过端到端加密的中继：可用 SpaceRing 的托管中继，也可以在带域名的 Linux 服务器上自建。"
          },
          {
            q: "旧版本直接升级安全吗？",
            a: "安装页面说明，从 0.56.0 或更早版本升级会迁移数据库；如果可能回退，请先复制数据目录。更新到 0.62.1 同样会改动数据库，之后 0.62.0 无法打开。"
          },
          {
            q: "Codeg 能使用本地模型吗？",
            a: "部分智能体可以。从 0.61.0 起，版本说明列出本机的 Ollama 和 LM Studio；你需要支持自有服务商的智能体。"
          },
          {
            q: "除了写代码还能做什么？",
            a: "README 还提到可带预览创建 Office 文件、使用研究类技能，以及带记忆的个人助手。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Codeg 开发活跃且免费，能把众多编程智能体放进同一个界面，支持平台多，还能在对话中途切换智能体。模型访问权限需自备，保存密钥前请先阅读隐私页面；Windows 安装包没有 Authenticode 证书，可能出现 SmartScreen 提示，也有用户报告过杀毒软件告警。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README 与代码仓库](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.zh-CN.md) - 功能、支持的智能体和许可。",
          "[v0.62.1 发布页](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - 版本、日期和安装包。",
          "[0.61.0 版本](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - 智能体切换与本地服务商.",
          "[安装指南](https://docs.codeg.app/zh/getting-started/installation) - 运行要求与签名说明。",
          "[隐私与安全](https://docs.codeg.app/zh/reference/privacy) - 数据存储与网络使用。",
          "[认证指南](https://docs.codeg.app/zh/guide/authentication)和[智能体设置源代码](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - 模型访问方式。",
          "[问题 1070](https://github.com/spacering-net/codeg/issues/1070) - 杀毒报警反馈与维护者回复。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Emdash 评测](/zh/power-local-llm/emdash-review) - 在 Git worktree 中并行运行编程智能体。",
          "[opcode 评测](/zh/power-local-llm/opcode-review) - Claude Code 的桌面前端。",
          "[Orca 评测](/zh/power-local-llm/orca-review) - 带手机应用的智能体工作台。",
          "[Multica 评测](/zh/power-local-llm/multica-review) - 分配和审查智能体的工作。",
          "[本地 AI 软件目录](/zh/directory) - 本地 AI 工具完整清单。"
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
    heroImage: "/images/codeg-review-hero-ar.webp",
    title: "مراجعة Codeg: وكلاء البرمجة لديك في مساحة عمل واحدة",
    seoTitle: "مراجعة Codeg: وكلاء البرمجة لديك في مساحة عمل واحدة",
    intro: "[Codeg](https://docs.codeg.app) مساحة عمل بترخيص Apache-2.0 لوكلاء البرمجة على الحاسوب أو خادمك الخاص أو Docker، مع تطبيقات للهاتف. أحدث إصدار هو 0.62.1 بتاريخ 1 يناير 2027.",
    metaDescription: "مراجعة Codeg: شغّل Claude Code وCodex ووكلاء برمجة آخرين جنبًا إلى جنب وبدّل بينهم أثناء المحادثة، مع النماذج المحلية والوصول عن بعد ونقاط الأمان.",
    twitterDescription: "مراجعة Codeg: شغّل Claude Code وCodex ووكلاء برمجة آخرين جنبًا إلى جنب وبدّل بينهم أثناء المحادثة، مع النماذج المحلية والوصول عن بعد ونقاط الأمان.",
    audience: "المطورون الذين يستخدمون وكلاء البرمجة ويريدون معرفة متطلبات Codeg وما يبقى على أجهزتهم وما لم تؤكده المصادر.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Codeg",
    targetKeywords: [
      "codeg",
      "مراجعة codeg",
      "تطبيق codeg",
      "codeg github",
      "مساحة عمل وكلاء البرمجة",
      "codeg docker",
      "تطبيق codeg للهاتف"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg مساحة عمل مجانية ومفتوحة المصدر تشغّل وكلاء برمجة مثل Claude Code وCodex وOpenCode جنبًا إلى جنب، ومنذ الإصدار 0.61.0 يمكنك التبديل إلى وكيل آخر في منتصف المحادثة.** **أنت توفّر تسجيل الدخول أو مفاتيح API، فلا يتضمن Codeg أي نموذج.**",
    quickAnswerTop: {
      ar: {
        question: "هل Codeg تطبيق ذكاء اصطناعي محلي؟",
        answer: "جزئيًا: تبقى مساحة العمل وبياناتك على حاسوبك أو خادمك، بينما يرسل كل وكيل الأوامر والشيفرة إلى المزوّد الذي تضبطه. ومنذ 0.61.0 يمكن أن يكون Ollama أو LM Studio على حاسوبك مع الوكلاء المدعومين.",
        bullets: [
          "عدة وكلاء برمجة في مساحة عمل واحدة.",
          "مجاني بترخيص Apache-2.0.",
          "الحاسوب والخادم وDocker وiOS وAndroid."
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
        label: "ما هو Codeg؟",
        anchor: "what-is-codeg"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "متطلبات العتاد",
        anchor: "requirements"
      },
      {
        label: "خطوات الإعداد",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أهم الميزات",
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
        label: "قراءة ذات صلة",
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
            text: "Codeg مساحة مشتركة تستورد وكلاء البرمجة الذين تستخدمهم وتشغّلهم وتنسّق بينهم."
          },
          {
            type: "plain-terms",
            text: "تثبّت تطبيقًا واحدًا وتربط به أدوات الوكلاء، ثم تدير محادثاتهم وملفاتهم وعمل Git من نافذة واحدة أو من هاتفك."
          }
        ],
        items: [
          "أحدث إصدار: 0.62.1 بتاريخ 1 يناير 2027، مع تعديلات في اليوم نفسه.",
          "الوكلاء: يذكر ملف README ‏21 وكيلًا مدمجًا، ويمكن إضافة أي وكيل يدعم Agent Client Protocol.",
          "النماذج المحلية: منذ 0.61.0 يُدرج Ollama وLM Studio على حاسوبك ضمن المزوّدين.",
          "Windows: لا يحمل المثبّت شهادة Authenticode، فقد يحذّرك SmartScreen.",
          "القياس عن بعد: يقول المشروع إن التطبيق بلا تحليلات أو تتبع."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى ملف README والتوثيق والإصدارات وسجل المشكلات كما قُرئت في 1 يناير 2027. لم تثبّت PromptQuorum تطبيق Codeg ولم تختبره."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Codeg",
        content: "**خطط للوكلاء أولًا: Codeg يديرهم، لكنه لا يمنحك وصولًا إلى أي نموذج.**",
        items: [
          "ليس نموذجًا: يقول [دليل التثبيت](https://docs.codeg.app/getting-started/installation) إنك تحتاج إلى أداة وكيل واحدة على الأقل من سطر الأوامر، وتحتاج الأدوات العاملة عبر npx إلى Node.js أيضًا.",
          "النماذج المحلية: تذكر [ملاحظات الإصدار 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) Ollama وLM Studio على حاسوبك ضمن المزوّدين. كما صار مزوّدك الخاص يعمل مع Kimi Code وCline وGrok وGitHub Copilot وZCode.",
          "غير موقّع على Windows: يقول [دليل التثبيت](https://docs.codeg.app/getting-started/installation) إن إصدارات macOS موقّعة وموثّقة لدى Apple، بينما قد يُظهر مثبّت Windows عبارة «ناشر غير معروف».",
          "تحذيرات مضادات الفيروسات: يبلّغ مستخدمون في [مشكلة ما تزال مفتوحة](https://github.com/spacering-net/codeg/issues/1070) عن رصد تطبيق Windows منذ 0.41.2. فحص المشرف الإصدار 0.41.2 وقال إنه لم يجد علامة على العبث ولم يتمكن من إعادة الحالة، ثم توالت بلاغات أخرى."
        ],
        note: "بلاغ المستخدم ليس نتيجة مؤكدة. افحص الملف الذي تنزّله بنفسك وقارنه بصفحة الإصدار."
      },
      overview: {
        id: "what-is-codeg",
        title: "ما هو Codeg؟",
        content: [
          "**يصف Codeg نفسه بأنه «multi-agent coding workspace»: واجهة واحدة فوق وكلاء سطر الأوامر المنفصلين من شركات مختلفة.** يجمع سجلات جلساتهم في خط زمني قابل للبحث، ويتيح لوكيل تفويض مهام فرعية إلى آخر، ويشغّل المهام المحفوظة وفق جدول زمني.",
          "الشيفرة منشورة في [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ar.md)، وتُحوَّل الروابط القديمة إلى مستودع xintaofei/codeg إليه. يرتبط المشروع بخدمة [SpaceRing](https://spacering.net/privacy/) التي لا يلزم حسابها إلا لخدمة الترحيل المستضافة لديها."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُنزَّل Codeg مجانًا من GitHub Releases وهو مفتوح المصدر.**"
        ],
        itemHeadings: true,
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "كيف تحصل عليه": "[أحدث إصدار](https://github.com/spacering-net/codeg/releases/latest): ملف .dmg لـ Apple Silicon أو Intel"
          },
          {
            "الخيار": "Windows",
            "كيف تحصل عليه": "[أحدث إصدار](https://github.com/spacering-net/codeg/releases/latest): مثبّت .exe لمعمارية x64 أو Arm64"
          },
          {
            "الخيار": "Linux",
            "كيف تحصل عليه": "[أحدث إصدار](https://github.com/spacering-net/codeg/releases/latest): .deb أو .rpm أو AppImage (x64)"
          },
          {
            "الخيار": "خادم أو Docker",
            "كيف تحصل عليه": "[دليل النشر](https://docs.codeg.app/getting-started/deployment): سكربت تثبيت أو حاوية"
          },
          {
            "الخيار": "iPhone وiPad",
            "كيف تحصل عليه": "[Codeg Client في App Store](https://apps.apple.com/sa/app/codeg-client/id6785199071)، مجانًا"
          },
          {
            "الخيار": "Android",
            "كيف تحصل عليه": "[ملف APK من إصدارات الهاتف](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "كيف تحصل عليه": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[Privacy and security](https://docs.codeg.app/reference/privacy) و[سياسة تطبيق الهاتف](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ar.md)، ترخيص Apache-2.0"
          }
        ],
        note: "الإصدار المراجَع: 0.62.1، نُشر في 1 يناير 2027 على [صفحة الإصدار](https://github.com/spacering-net/codeg/releases/tag/v0.62.1)، وهو أحدث تحديث. وعرض App Store الإصدار 2.4.0 من تطبيق الهاتف بتاريخ 30 ديسمبر 2026."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "متطلبات العتاد",
        content: [
          "**تحتاج إلى حاسوب 64 بت أو خادم، ووكيل واحد على الأقل بتسجيل دخول أو مفتاح API خاص به.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام الحاسوب",
            "ما تقوله المصادر": "macOS أو Windows 10/11 أو Linux مع WebKitGTK"
          },
          {
            "البند": "تطبيق الهاتف",
            "ما تقوله المصادر": "iOS أو iPadOS 17.4+، وAndroid 11+"
          },
          {
            "البند": "اتصال الهاتف",
            "ما تقوله المصادر": "Codeg 0.57.0 أو أحدث على الحاسوب"
          },
          {
            "البند": "دخول الوكيل",
            "ما تقوله المصادر": "[اشتراك أو مفتاح API أو نقطة وصول خاصة](https://docs.codeg.app/guide/authentication)"
          },
          {
            "البند": "مكتبات Linux",
            "ما تقوله المصادر": "libwebkit2gtk-4.1"
          }
        ],
        note: "تطبيق الهاتف لا يشغّل الوكلاء: تبقى الملفات والأدوات والمحادثات على الجهاز الذي يعمل عليه Codeg. وتتطلب إشعارات Android خدمات Google Play."
      },
      setup: {
        id: "setup",
        title: "خطوات الإعداد",
        content: "**خمس خطوات من التنزيل إلى أول أمر.**",
        numberedItems: [
          "نزّل المثبّت المناسب لنظامك من [أحدث إصدار](https://github.com/spacering-net/codeg/releases/latest) وافتحه.",
          "أعدّ وكيلًا من صفحة الترحيب أو من Settings → Agents: اضغط Install ثم Sign in، أو أضف مفتاح API عبر Add connection.",
          "إن شئت، استورد سجل الوكلاء الذين استخدمتهم في الطرفية.",
          "افتح مجلد مشروعك وأرسل أمرًا.",
          "للوصول من الهاتف افتح Settings → Remote access واتصل بتطبيق Codeg Client."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**لا يتضمن Codeg نموذجًا، لكن عدة وكلاء يستطيعون استخدام نموذج على حاسوبك.**",
        items: [
          "منذ 0.61.0 يمكن اختيار Ollama وLM Studio على حاسوبك.",
          "يعمل مزوّدك الخاص مع وكلاء أكثر، منها Kimi Code وCline وGrok وGitHub Copilot وZCode.",
          "يمكن تشغيل الإدخال الصوتي على حاسوبك بنموذج منزَّل حجمه من 253 إلى 850 ميغابايت.",
          "يغيّر النموذج المحلي وجهة الأوامر، أما بقية اتصالات الشبكة المذكورة في تدفق البيانات والخصوصية فتبقى."
        ]
      },
      features: {
        id: "key-features",
        title: "أهم الميزات",
        content: [
          "**مساحة عمل واحدة للتفويض والمهام المجدولة ومراجعة الشيفرة والتحكم عن بعد.**"
        ],
        items: [
          "**التفويض.** اكتب @ لإسناد مهمة فرعية إلى وكيل آخر ومتابعة عدة وكلاء بالتوازي.",
          "**مهام دون إشراف.** تعمل المهام المجدولة في أشجار عمل Git منفصلة، وتراجع التغييرات بنفسك.",
          "**أدوات مدمجة.** محرر شيفرة وعرض الفروقات ومحرر دمج وطرفيات ولوحة لمنصات GitHub وGitLab وGitea وForgejo.",
          "**التحكم عن بعد.** تبدأ روبوتات Telegram أو Lark أو WeChat المهام وتوافق على طلبات الأذونات.",
          "**التبديل بين الوكلاء أثناء المحادثة.** جديد في 0.61.0: يتولى وكيل آخر الأمر من رسالتك التالية.",
          "**البحث فيما قيل.** منذ 0.61.0 يعثر Cmd+K أو Ctrl+K على الرسائل أيضًا، ويبقى الفهرس على حاسوبك.",
          "**الإدخال الصوتي.** جديد في 0.60.0: تعرّف على جهازك بنموذج تنزّله بحجم 253 إلى 850 MB، أو عبر مزود سحابي تختاره. انظر [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**التحكم بالحاسوب.** ميزة تجريبية تتيح للوكيل رؤية النوافذ التي تشاركها وتشغيلها، وهي [متوقفة افتراضيًا](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**طرق شائعة للعمل.**",
        items: [
          "اكتب @ لتسليم مهمة فرعية إلى وكيل آخر.",
          "أضف مهمة تعمل في شجرة عمل Git خاصة بها ثم راجع الفروق.",
          "شغّل وكيلًا من الطرفية: `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "على جهاز بلا شاشة شغّل الخادم عبر Docker: `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest` ثم افتح المنفذ 3080 وأدخل رمز الوصول."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**نقاط من التوثيق وملاحظات الإصدارات.**",
        items: [
          "التشغيل على Linux دون تثبيت `libwebkit2gtk-4.1`.",
          "استخدام وكلاء تعمل عبر npx دون Node.js.",
          "التحديث دون نسخ مجلد البيانات أولًا: يغيّر 0.62.1 قاعدة البيانات ولا يستطيع 0.62.0 فتحها بعد ذلك.",
          "اعتبار الحذف محوًا: المحادثات المحذوفة تبقى في قاعدة البيانات.",
          "فتح الوصول المباشر على شبكة لا تثق بها: فهو HTTP غير مشفّر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [صفحة الخصوصية](https://docs.codeg.app/reference/privacy) إن المحادثات والإعدادات وبيانات المشاريع تبقى على جهازك دون تحليلات أو قياس عن بعد.** وتسرد أيضًا ما يخرج منه: استدعاءات الوكلاء لمزودي النماذج، وخدمات Git والمستودعات، وفحص التحديثات نحو كل ساعتين أثناء فتح التطبيق، والتنزيلات التي تبدأها.",
          "اقرأ نقطتين قبل حفظ المفاتيح. تُحفظ مفاتيح مزودي النماذج ومتغيرات بيئة الوكلاء غير مشفرة في قاعدة بيانات محلية، وحذف المحادثة يخفيها ولا يمحوها. وإذا فعّلت مزامنة الإعدادات فإن النسخة المرفوعة تتضمن هذه المفاتيح ولا تُشفَّر إلا إذا فعّلت التشفير.",
          "الوصول المباشر من الهاتف أو المتصفح متوقف حتى تشغّله. وعندها يستمع افتراضيًا على جميع واجهات الشبكة عبر HTTP غير مشفر، وينصح المشروع باستخدام مرحّل أو HTTPS أو VPN خارج الشبكة الموثوقة. وإذا فعّلت أدوات المتصفح لوكيل، يتيح له مستوى المشاركة الافتراضي قراءة صفحات المتصفح المدمج والتصرف فيها."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطورون الذين ينتقلون بين عدة وكلاء برمجة** ويريدون سجلًا واحدًا وعرضًا موحدًا للفروقات.",
          "**من يشغّل الوكلاء على خادم** ويريد متابعة العمل والموافقة عليه من الهاتف.",
          "**الفرق التي تدفع أصلًا اشتراكات أو مفاتيح API** وتنقصها واجهة مشتركة فقط."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Emdash](/ar/power-local-llm/emdash-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكلاء سطر الأوامر في أشجار عمل متوازية"
          },
          {
            "التطبيق": "[opcode](/ar/power-local-llm/opcode-review)",
            "المنصات": "Mac وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "واجهة مكتبية لـ Claude Code فقط"
          },
          {
            "التطبيق": "[Orca](/ar/power-local-llm/orca-review)",
            "المنصات": "الحاسوب وiOS وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "أشجار عمل متوازية مع تطبيقات هاتف"
          },
          {
            "التطبيق": "[Multica](/ar/power-local-llm/multica-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / ترخيص خاص",
            "الفرق الرئيسي": "إسناد مهام الوكلاء ومراجعتها"
          }
        ],
        note: "اختر بحسب طريقة عملك وتحقق من الترخيص والمنصات لدى كل مشروع."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل أحتاج إلى حساب لاستخدام Codeg؟",
            a: "لا. يقول المشروع إن الحساب اختياري ولا يلزم إلا لخدمة الترحيل المستضافة لدى SpaceRing. وقد تطلب وكلاؤك تسجيل دخولها الخاص."
          },
          {
            q: "هل أصل إلى حاسوبي دون فتح منفذ؟",
            a: "بحسب المشروع نعم، عبر مرحّل مشفر من طرف إلى طرف: مرحّل SpaceRing أو مرحّل تستضيفه على خادم Linux له اسم نطاق."
          },
          {
            q: "هل ترقية تثبيت قديم آمنة؟",
            a: "تذكر صفحة التثبيت أن الترقية من 0.56.0 أو أقدم تنقل قاعدة البيانات، فانسخ مجلد البيانات أولًا إن كنت قد تعود إلى الخلف. كما يغيّر التحديث إلى 0.62.1 قاعدة البيانات ولا يستطيع 0.62.0 فتحها بعد ذلك."
          },
          {
            q: "هل يستطيع Codeg استخدام نموذج محلي؟",
            a: "نعم مع بعض الوكلاء. منذ 0.61.0 تذكر ملاحظات الإصدار Ollama وLM Studio على حاسوبك، وتحتاج إلى وكيل يدعم مزوّدك الخاص."
          },
          {
            q: "هل يفيد Codeg خارج البرمجة؟",
            a: "يصف ملف README أيضًا إنشاء ملفات Office مع المعاينة ومهارات بحثية ومساعدين شخصيين لهم ذاكرة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Codeg طريقة مجانية وقيد التطوير النشط لتشغيل وكلاء برمجة كثيرين خلف واجهة واحدة، على منصات واسعة مع إمكانية تبديل الوكيل داخل المحادثة. وفّر وصولك إلى النماذج، واقرأ صفحة الخصوصية قبل حفظ المفاتيح، وتوقّع تنبيه SmartScreen على Windows لأن المثبّت بلا شهادة Authenticode، كما أبلغ مستخدمون عن تنبيهات من مضادات الفيروسات."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README والمستودع](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ar.md) - الميزات والوكلاء المدعومون والترخيص.",
          "[الإصدار v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - رقم الإصدار والتاريخ والمثبّتات.",
          "[الإصدار 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - تبديل الوكلاء والمزوّدون المحليون.",
          "[دليل التثبيت](https://docs.codeg.app/getting-started/installation) - المتطلبات والتوقيع.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - تخزين البيانات واستخدام الشبكة.",
          "[دليل المصادقة](https://docs.codeg.app/guide/authentication) و[شيفرة إعدادات الوكلاء](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - خيارات الوصول إلى النماذج.",
          "[المشكلة 1070](https://github.com/spacering-net/codeg/issues/1070) - بلاغات مضادات الفيروسات ورد المشرف."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review) - وكلاء برمجة متوازية في أشجار عمل Git.",
          "[مراجعة opcode](/ar/power-local-llm/opcode-review) - واجهة مكتبية لـ Claude Code.",
          "[مراجعة Orca](/ar/power-local-llm/orca-review) - مساحة وكلاء مع تطبيقات للهاتف.",
          "[مراجعة Multica](/ar/power-local-llm/multica-review) - إسناد عمل الوكلاء ومراجعته.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) - الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/codeg-review-hero-ko.webp",
    title: "Codeg 리뷰: 여러 코딩 에이전트를 한 작업 공간에서",
    seoTitle: "Codeg 리뷰: 여러 코딩 에이전트를 한 작업 공간에서",
    intro: "[Codeg](https://docs.codeg.app)는 Apache-2.0 라이선스의 코딩 에이전트 작업 공간으로, 데스크톱, 자체 서버, Docker에서 쓸 수 있고 휴대전화 앱도 있습니다. 최신 버전은 2027년 1월 1일에 나온 0.62.1입니다.",
    metaDescription: "Codeg 리뷰. Claude Code, Codex 등 코딩 에이전트를 나란히 실행하고 대화 중에 전환합니다. 로컬 모델, 원격 접속, 보안 주의점도 정리했습니다.",
    twitterDescription: "Codeg 리뷰. Claude Code, Codex 등 코딩 에이전트를 나란히 실행하고 대화 중에 전환합니다. 로컬 모델, 원격 접속, 보안 주의점도 정리했습니다.",
    audience: "코딩 에이전트를 사용하며 Codeg에 필요한 것, 컴퓨터에 남는 것, 자료로 확인되지 않는 점을 알고 싶은 개발자.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Codeg 리뷰",
    targetKeywords: [
      "codeg",
      "codeg 리뷰",
      "codeg 앱",
      "codeg github",
      "멀티 에이전트 코딩 작업 공간",
      "codeg docker",
      "codeg 모바일"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Codeg는 Claude Code, Codex, OpenCode 같은 코딩 에이전트를 나란히 실행하는 무료 오픈소스 작업 공간이며, 0.61.0부터는 대화 도중에 다른 에이전트로 바꿀 수 있습니다.** **로그인이나 API 키는 직접 준비합니다. Codeg에는 자체 모델이 없습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Codeg는 로컬 AI 앱입니까?",
        answer: "부분적으로 그렇습니다. 작업 공간과 데이터는 내 컴퓨터나 서버에 남고, 각 에이전트는 설정한 제공업체로 프롬프트와 코드를 보냅니다. 0.61.0부터 지원 에이전트는 내 컴퓨터의 Ollama나 LM Studio를 쓸 수 있습니다.",
        bullets: [
          "여러 코딩 에이전트를 한곳에서 실행.",
          "Apache-2.0 라이선스의 무료 소프트웨어.",
          "데스크톱, 서버, Docker, iOS, Android 지원."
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
        label: "Codeg란",
        anchor: "what-is-codeg"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "requirements"
      },
      {
        label: "설정 단계",
        anchor: "setup"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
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
            text: "Codeg는 이미 사용 중인 코딩 에이전트를 가져와 실행하고 조율하는 공용 작업 공간입니다."
          },
          {
            type: "plain-terms",
            text: "앱 하나를 설치하고 에이전트 도구를 연결하면 대화, 파일, Git 작업을 한 창이나 휴대전화에서 관리할 수 있습니다."
          }
        ],
        items: [
          "최신 버전: 0.62.1(2027년 1월 1일 공개), 같은 날에도 커밋이 있었습니다.",
          "에이전트: README에 내장 21종이 있고 Agent Client Protocol을 지원하는 에이전트를 추가할 수 있습니다.",
          "로컬 모델: 0.61.0부터 내 컴퓨터의 Ollama와 LM Studio를 제공업체로 고를 수 있습니다.",
          "Windows: 설치 파일에 Authenticode 인증서가 없어 SmartScreen 경고가 뜰 수 있습니다.",
          "원격 측정: 프로젝트는 분석이나 추적 기능이 없다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 README, 문서, 릴리스, 이슈를 바탕으로 했습니다. PromptQuorum은 Codeg를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Codeg 설치 전에 확인할 점",
        content: "**에이전트부터 계획하십시오. Codeg는 에이전트를 관리할 뿐 모델 이용 권한을 주지 않습니다.**",
        items: [
          "모델이 아닙니다: [설치 안내](https://docs.codeg.app/getting-started/installation)에 따르면 명령줄 에이전트 도구가 최소 하나 필요하며 npx 방식 도구에는 Node.js도 필요합니다.",
          "로컬 모델: [0.61.0 릴리스 노트](https://github.com/spacering-net/codeg/releases/tag/v0.61.0)는 내 컴퓨터의 Ollama와 LM Studio를 제공업체로 소개합니다. 자체 제공업체는 이제 Kimi Code, Cline, Grok, GitHub Copilot, ZCode에서도 쓸 수 있습니다.",
          "Windows 미서명: [설치 안내](https://docs.codeg.app/getting-started/installation)에 따르면 macOS 빌드는 서명과 공증을 마쳤지만 Windows 설치 프로그램에는 \"알 수 없는 게시자\" 알림이 뜰 수 있습니다.",
          "백신 경고: [아직 열려 있는 이슈](https://github.com/spacering-net/codeg/issues/1070)에 0.41.2부터 Windows 앱이 탐지된다는 사용자 보고가 있습니다. 유지 관리자는 0.41.2를 점검해 변조 흔적이 없다고 밝혔고 재현하지 못했습니다. 이후에도 보고가 이어졌습니다."
        ],
        note: "사용자 보고는 확인된 사실이 아닙니다. 내려받은 파일은 직접 검사하고 릴리스 페이지와 비교하십시오."
      },
      overview: {
        id: "what-is-codeg",
        title: "Codeg란",
        content: [
          "**Codeg는 스스로를 \"multi-agent coding workspace\"라고 소개하며, 회사마다 따로 만든 명령줄 에이전트를 하나의 화면으로 묶습니다.** 각 세션 기록을 검색 가능한 타임라인으로 모으고, 한 에이전트가 다른 에이전트에 하위 작업을 맡기며, 저장한 작업을 일정에 따라 실행합니다.",
          "코드는 [spacering-net/codeg](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ko.md)에 공개되어 있으며 이전 저장소 xintaofei/codeg 링크는 이곳으로 연결됩니다. 이 프로젝트는 [SpaceRing](https://spacering.net/privacy/)과 연관되어 있고, 계정은 호스팅 릴레이를 쓸 때만 필요합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Codeg는 GitHub Releases에서 무료로 받는 오픈소스입니다.**"
        ],
        itemHeadings: true,
        columns: [
          "방법",
          "받는 곳"
        ],
        rows: [
          {
            "방법": "macOS",
            "받는 곳": "[최신 릴리스](https://github.com/spacering-net/codeg/releases/latest): Apple Silicon 또는 Intel용 .dmg"
          },
          {
            "방법": "Windows",
            "받는 곳": "[최신 릴리스](https://github.com/spacering-net/codeg/releases/latest): x64 또는 Arm64 설치 .exe"
          },
          {
            "방법": "Linux",
            "받는 곳": "[최신 릴리스](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm, AppImage(x64)"
          },
          {
            "방법": "서버 또는 Docker",
            "받는 곳": "[배포 안내](https://docs.codeg.app/getting-started/deployment): 설치 스크립트 또는 컨테이너"
          },
          {
            "방법": "iPhone과 iPad",
            "받는 곳": "[App Store의 Codeg Client](https://apps.apple.com/kr/app/codeg-client/id6785199071), 한국 스토어에서 무료"
          },
          {
            "방법": "Android",
            "받는 곳": "[모바일 릴리스의 APK](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.4.0)"
          },
          {
            "방법": "웹사이트",
            "받는 곳": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            "방법": "개인정보 처리",
            "받는 곳": "[Privacy and security](https://docs.codeg.app/reference/privacy), [모바일 앱 정책](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ko.md), Apache-2.0, 한국어 README 있음"
          }
        ],
        note: "확인한 버전은 0.62.1(2027년 1월 1일 [릴리스 페이지](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) 공개)이며 가장 최근 업데이트입니다. App Store의 휴대전화 앱은 2026년 12월 30일에 나온 2.4.0이었습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "하드웨어 요구 사항",
        content: [
          "**64비트 컴퓨터나 서버, 그리고 자체 로그인이나 API 키가 있는 에이전트가 하나 이상 필요합니다.**"
        ],
        columns: [
          "항목",
          "자료의 설명"
        ],
        rows: [
          {
            "항목": "데스크톱 운영체제",
            "자료의 설명": "macOS, Windows 10/11, WebKitGTK가 있는 Linux"
          },
          {
            "항목": "휴대전화 앱",
            "자료의 설명": "iOS·iPadOS 17.4 이상, Android 11 이상"
          },
          {
            "항목": "휴대전화 연결",
            "자료의 설명": "컴퓨터에 Codeg 0.57.0 이상"
          },
          {
            "항목": "에이전트 로그인",
            "자료의 설명": "[구독, API 키, 맞춤 엔드포인트](https://docs.codeg.app/guide/authentication)"
          },
          {
            "항목": "Linux 라이브러리",
            "자료의 설명": "libwebkit2gtk-4.1"
          }
        ],
        note: "휴대전화 앱은 에이전트를 실행하지 않습니다. 파일, 도구, 대화는 Codeg가 실행 중인 컴퓨터에 남습니다. Android 알림에는 Google Play 서비스가 필요합니다."
      },
      setup: {
        id: "setup",
        title: "설정 단계",
        content: "**다운로드부터 첫 프롬프트까지 다섯 단계입니다.**",
        numberedItems: [
          "[최신 버전](https://github.com/spacering-net/codeg/releases/latest)에서 내 시스템용 설치 파일을 받아 엽니다.",
          "시작 화면이나 Settings → Agents에서 Install과 Sign in을 누르거나 Add connection으로 API 키를 추가합니다.",
          "원하면 터미널에서 쓰던 에이전트의 기록을 가져옵니다.",
          "프로젝트 폴더를 열고 프롬프트를 보냅니다.",
          "휴대전화에서 쓰려면 Settings → Remote access를 열고 Codeg Client로 연결합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**Codeg에는 모델이 없지만 여러 에이전트가 내 컴퓨터의 모델을 쓸 수 있습니다.**",
        items: [
          "0.61.0부터 내 컴퓨터의 Ollama와 LM Studio를 선택할 수 있습니다.",
          "자체 제공업체는 Kimi Code, Cline, Grok, GitHub Copilot, ZCode 등 더 많은 에이전트에서 작동합니다.",
          "음성 입력은 253~850MB 모델을 내려받아 내 컴퓨터에서 실행할 수 있습니다.",
          "로컬 모델은 프롬프트의 목적지를 바꿀 뿐이며, 데이터 흐름과 개인정보 항목의 다른 네트워크 통신은 그대로입니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**작업 위임, 예약 작업, 코드 리뷰, 원격 제어를 한곳에서 처리합니다.**"
        ],
        items: [
          "**위임.** @를 입력해 하위 작업을 다른 에이전트에 맡기고 여러 에이전트를 동시에 지켜봅니다.",
          "**자동 실행 작업.** 예약 작업은 별도의 Git worktree에서 실행되고 변경 사항은 직접 검토합니다.",
          "**내장 도구.** 코드 편집기, diff, 병합 편집기, 터미널, GitHub·GitLab·Gitea·Forgejo 패널이 있습니다.",
          "**원격 제어.** Telegram, Lark, WeChat 봇으로 작업을 시작하고 권한 요청을 승인합니다.",
          "**대화 중 에이전트 전환.** 0.61.0 새 기능으로, 다음 메시지부터 다른 에이전트가 이어받습니다.",
          "**지난 대화 검색.** 0.61.0부터 Cmd+K나 Ctrl+K로 메시지도 찾으며 색인은 내 컴퓨터에 남습니다.",
          "**음성 입력.** 0.60.0에서 추가되었습니다. 253~850 MB 모델을 받아 컴퓨터에서 인식하거나 원하는 클라우드 제공업체를 사용합니다. 소스 코드에 따르면 Cohere Transcribe 2 Nano와 Qwen3-ASR 모델이 한국어를 지원합니다. [Voice Input](https://docs.codeg.app/reference/settings/voice)을 참고하십시오.",
          "**컴퓨터 제어.** 공유한 창을 에이전트가 보고 조작하는 미리보기 기능이며 [기본값은 꺼짐](https://docs.codeg.app/guide/computer-use)입니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**자주 쓰는 방법.**",
        items: [
          "@를 입력해 하위 작업을 다른 에이전트에게 맡깁니다.",
          "별도의 Git worktree에서 실행되는 할 일을 등록하고 나중에 diff를 확인합니다.",
          "터미널에서 실행: `codeg-cli -a codex -p \"Review the latest commit\"`.",
          "화면 없는 컴퓨터에서는 Docker로 서버를 실행합니다: `docker run -d -p 3080:3080 -v codeg-data:/data -v codeg-home:/root ghcr.io/spacering-net/codeg:latest`. 3080 포트를 열고 접근 토큰을 입력합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**문서와 릴리스 노트에서 나온 주의점.**",
        items: [
          "Linux에서 `libwebkit2gtk-4.1` 없이 실행하기.",
          "npx로 실행되는 에이전트를 Node.js 없이 쓰기.",
          "데이터 폴더를 복사하지 않고 업데이트하기: 0.62.1은 데이터베이스를 바꾸며 이후 0.62.0은 열 수 없습니다.",
          "삭제를 완전 삭제로 여기기: 삭제한 대화는 데이터베이스에 남습니다.",
          "신뢰할 수 없는 네트워크에서 직접 접속 열기: 암호화되지 않은 HTTP입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 페이지](https://docs.codeg.app/reference/privacy)는 대화, 설정, 프로젝트 데이터가 사용자의 컴퓨터에 있고 분석이나 원격 측정이 없다고 설명합니다.** 밖으로 나가는 항목도 밝힙니다. 모델 제공업체를 향한 에이전트 호출, Git 및 저장소 서비스, 앱 실행 중 약 2시간마다의 업데이트 확인, 사용자가 시작한 다운로드입니다.",
          "키를 저장하기 전에 두 가지를 확인하십시오. 모델 제공업체 키와 에이전트 환경 변수는 로컬 데이터베이스에 암호화되지 않은 채 저장되며, 대화를 삭제하면 지워지지 않고 숨겨집니다. 설정 동기화를 켜면 업로드되는 스냅샷에 이 키가 포함되며, 암호화를 켠 경우에만 암호화됩니다.",
          "휴대전화나 브라우저의 직접 접속은 켜기 전까지 꺼져 있습니다. 켜면 기본적으로 모든 네트워크 인터페이스에서 평문 HTTP로 대기하므로, 신뢰할 수 없는 망에서는 릴레이, HTTPS, VPN을 권장합니다. 에이전트의 브라우저 도구를 켜면 기본 공유 수준에서 내장 브라우저의 페이지를 읽고 조작할 수 있습니다."
        ],
        callouts: []
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**여러 코딩 에이전트를 오가는 개발자**로서 기록과 diff를 하나로 모으려는 분.",
          "**서버에서 에이전트를 돌리며** 휴대전화로 진행 상황을 보고 승인하려는 분.",
          "**이미 구독이나 API 키 비용을 내고** 공용 화면만 필요한 팀."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Emdash](/ko/power-local-llm/emdash-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "병렬 worktree에서 에이전트 CLI, 로컬/SSH"
          },
          {
            "앱": "[opcode](/ko/power-local-llm/opcode-review)",
            "플랫폼": "Mac, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "Claude Code 전용 데스크톱 화면"
          },
          {
            "앱": "[Orca](/ko/power-local-llm/orca-review)",
            "플랫폼": "데스크톱, iOS, Android",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "병렬 worktree와 휴대전화 앱"
          },
          {
            "앱": "[Multica](/ko/power-local-llm/multica-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 무료 / 자체 라이선스",
            "주요 차이": "에이전트 작업 배정과 검토"
          }
        ],
        note: "작업 방식에 맞춰 고르고 라이선스와 지원 플랫폼은 각 프로젝트에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Codeg를 쓰려면 계정이 필요합니까?",
            a: "아닙니다. 프로젝트에 따르면 계정은 선택 사항이며 SpaceRing 호스팅 릴레이를 쓸 때만 필요합니다. 에이전트별 로그인은 필요할 수 있습니다."
          },
          {
            q: "포트를 열지 않고 내 컴퓨터에 접속할 수 있습니까?",
            a: "프로젝트에 따르면 가능하며 종단간 암호화 릴레이를 사용합니다. SpaceRing 릴레이를 쓰거나 도메인이 있는 Linux 서버에 직접 구축할 수 있습니다."
          },
          {
            q: "이전 설치본을 업그레이드해도 안전합니까?",
            a: "설치 페이지에 따르면 0.56.0 이하에서 올리면 데이터베이스가 이전됩니다. 되돌릴 가능성이 있으면 데이터 폴더를 먼저 복사하십시오. 0.62.1 업데이트도 데이터베이스를 바꾸며 이후 0.62.0은 열 수 없습니다."
          },
          {
            q: "Codeg에서 로컬 모델을 쓸 수 있습니까?",
            a: "일부 에이전트에서 가능합니다. 0.61.0부터 릴리스 노트에 내 컴퓨터의 Ollama와 LM Studio가 있으며, 자체 제공업체를 지원하는 에이전트가 필요합니다."
          },
          {
            q: "코딩 외의 용도로도 쓸 수 있습니까?",
            a: "README에는 미리보기가 있는 Office 파일 작성, 연구용 스킬, 기억 기능이 있는 개인 비서도 소개되어 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Codeg는 여러 코딩 에이전트를 하나의 화면에 모아 주는, 활발히 개발되는 무료 도구입니다. 지원 플랫폼이 넓고 대화 중에 에이전트를 바꿀 수 있습니다. 모델 이용 수단은 직접 준비하고, 키를 저장하기 전에 개인정보 페이지를 읽으십시오. Windows 설치 파일에는 Authenticode 인증서가 없어 SmartScreen 안내가 뜰 수 있으며 백신 경고를 보고한 사용자도 있습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README와 저장소](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ko.md) - 기능, 지원 에이전트, 라이선스.",
          "[릴리스 v0.62.1](https://github.com/spacering-net/codeg/releases/tag/v0.62.1) - 버전, 날짜, 설치 파일.",
          "[릴리스 0.61.0](https://github.com/spacering-net/codeg/releases/tag/v0.61.0) - 에이전트 전환과 로컬 제공업체.",
          "[설치 안내](https://docs.codeg.app/getting-started/installation) - 요구 사항과 서명.",
          "[Privacy and security](https://docs.codeg.app/reference/privacy) - 데이터 저장과 네트워크 사용.",
          "[인증 안내](https://docs.codeg.app/guide/authentication)와 [에이전트 설정 소스](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) - 모델 이용 방법.",
          "[이슈 1070](https://github.com/spacering-net/codeg/issues/1070) - 백신 경고 보고와 유지 관리자 답변."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review) - Git worktree에서 병렬로 일하는 코딩 에이전트.",
          "[opcode 리뷰](/ko/power-local-llm/opcode-review) - Claude Code용 데스크톱 화면.",
          "[Orca 리뷰](/ko/power-local-llm/orca-review) - 휴대전화 앱이 있는 에이전트 작업 공간.",
          "[Multica 리뷰](/ko/power-local-llm/multica-review) - 에이전트 작업 배정과 검토.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) - 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
