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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://docs.codeg.app",
    nugget: {
      angle: "bring your own coding agents",
      fact: "Codeg has no model of its own: you need at least one coding-agent CLI installed, and it calls the model provider you configure with your prompt and code context.",
      sourceUrl: "https://docs.codeg.app/reference/privacy",
      readDate: "2026-12-25"
    },
    heroImage: "/images/codeg-review-hero-en.webp",
    title: "Codeg Review: Bring Your Own Coding Agents",
    seoTitle: "Codeg Review: Bring Your Own Coding Agents and Models",
    intro: "Codeg is a free, open-source (Apache-2.0) workspace that runs coding agents such as Claude Code, Codex and OpenCode side by side on a desktop, your own server or Docker, with apps for phones. It contains no model, so the agents and their model access are yours to supply. This review is based on the project's README, documentation, source code and issue tracker; PromptQuorum has not installed or tested Codeg.",
    metaDescription: "Codeg is a free Apache-2.0 workspace for coding agents with no model of its own. What you must install, what leaves your computer and known limits.",
    twitterDescription: "Codeg review: one free workspace for many coding agents. It ships no model, so check what you need to bring and what your agents send out.",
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
    leadAnswerBlock: "**Codeg is a free workspace for running several coding agents together, not an AI model.** **Before it can do anything you need at least one agent command-line tool and a way to pay for or host its model.**",
    quickAnswerTop: {
      en: {
        question: "Is Codeg a local AI app?",
        answer: "Partly. According to the project, the workspace, your sessions and your project data stay on your computer or server, but each agent sends prompts and code context to whichever model provider you set up for it.",
        bullets: [
          "Ships no model of its own.",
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
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Features in the Sources",
        anchor: "key-features"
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
        label: "What We Could Not Verify",
        anchor: "who-should-not-use"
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
          "Maintenance: version 0.60.0 was released on 25 December 2026, so no stale-project warning applies.",
          "Agents: the README lists twenty built in, and any agent that speaks the Agent Client Protocol can be added.",
          "Windows: the installer has no Authenticode certificate, so SmartScreen may warn you.",
          "Telemetry: the project says the app has no analytics or tracking."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, run or benchmarked Codeg. Statements about behaviour come from the project's own documents and source code."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Codeg",
        content: "**Plan for the agents first: Codeg manages them, but it does not give you model access.**",
        items: [
          "Not a model: the [installation guide](https://docs.codeg.app/getting-started/installation) says you need at least one agent command-line tool; the npx-based ones also need Node.js.",
          "Local models: the [source code](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) lists Ollama and LM Studio as providers for the Cline agent, but we found no setup guide for this in the pages we read, and we did not test it.",
          "Unsigned on Windows: the [installation guide](https://docs.codeg.app/getting-started/installation) says macOS builds are signed and notarized, while the Windows installer may show an \"unknown publisher\" notice.",
          "Antivirus reports: users report detections of the Windows app since 0.41.2 in [an open issue](https://github.com/spacering-net/codeg/issues/1070). The maintainer checked 0.41.2, reported no sign of tampering and could not reproduce it; further reports followed.",
          "What this page adds: requirements, data flow, installer warnings and alternatives in one place."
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
          "**Codeg is a free download from GitHub Releases; no paid tier was found on the pages we read.**"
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
            "How to get it": "[APK from the mobile releases](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "Version reviewed: 0.60.0, published on 25 December 2026 on the [release page](https://github.com/spacering-net/codeg/releases/tag/v0.60.0), which is also the latest upstream update at the time of checking. The App Store listed version 2.1.1 of the phone app."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "What You Need to Run It",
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
            Item: "Memory and disk",
            "What the sources say": "No minimum found in the pages we read"
          }
        ],
        note: "The phone app does not run agents itself: files, agent tools and conversations stay on the computer running Codeg. Android push notifications need Google Play services."
      },
      features: {
        id: "key-features",
        title: "Features in the Sources",
        content: [
          "**Every item below comes from the README or documentation; none has been tested.**"
        ],
        items: [
          "**Delegation.** Type @ to hand a subtask to another agent and watch several run side by side.",
          "**Unattended to-dos.** Scheduled tasks run in separate Git worktrees, and you review the changes.",
          "**Built-in tools.** Code editor, diffs, merge editor, terminals and a panel for GitHub, GitLab, Gitea and Forgejo.",
          "**Remote control.** Telegram, Lark or WeChat bots can start tasks and approve permission requests.",
          "**Voice input.** New in 0.60.0: recognition on your machine with a downloaded model of 253 to 850 MB, or through a cloud provider you choose. See [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** A preview that lets an agent see and operate windows you share; it is [off by default](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [privacy page](https://docs.codeg.app/reference/privacy) says conversations, settings and project data live on your machine, with no analytics or telemetry.** It also lists what does go out: agent calls to model providers, Git and repository services, update checks about every two hours while the app is open, and downloads you trigger.",
          "Read two points before you store keys. Model provider keys and agent environment variables are kept unencrypted in a local database, and deleting a conversation hides it instead of erasing it.",
          "Direct access for phones or browsers is off until you turn it on. It then listens on all network interfaces by default and uses plain HTTP, so the project advises a relay, HTTPS or a VPN outside a trusted network. If you enable the browser tools for an agent, the default sharing level lets it read and act on pages in Codeg's built-in browser."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the project's own statements. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Stability.** Releases arrive very often and PromptQuorum ran none of them.",
          "**Antivirus reports.** We could not determine whether the detections reported by users are false positives.",
          "**Local-only use.** We did not test Codeg with a model running on the same machine.",
          "**Company behind it.** No company address or imprint was found, so no headquarters flag is shown."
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
        note: "Choose by the workflow you need; check each project's current license and platforms. None was tested against Codeg."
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
            a: "The installation page says upgrading from 0.56.0 or earlier migrates the database, so copy the data directory first if you might go back."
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
        content: "Codeg is an actively developed, free way to put many coding agents behind one interface, with broad platform reach. It adds no model of its own, the Windows installer is unsigned, and users have reported antivirus alerts. It fits developers who already have agent access and will read the privacy page before storing keys; if you want a self-contained offline assistant, this is not it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README and repository](https://github.com/spacering-net/codeg) - features, supported agents and license.",
          "[Release v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - version, date and installer files.",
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
      headline: "Codeg Review: Bring Your Own Coding Agents",
      description: "Codeg is a free Apache-2.0 workspace for coding agents with no model of its own. What you must install, what leaves your computer and known limits.",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-de.webp",
    title: "Codeg-Rezension: Die Coding-Agenten bringen Sie selbst mit",
    seoTitle: "Codeg-Rezension: Coding-Agenten und Modelle selbst stellen",
    intro: "Codeg ist ein kostenloser Open-Source-Arbeitsbereich (Apache-2.0), der Coding-Agenten wie Claude Code, Codex und OpenCode nebeneinander auf dem Desktop, einem eigenen Server oder per Docker ausführt, mit Apps fürs Telefon. Ein Modell ist nicht enthalten: Die Agenten und ihren Modellzugang stellen Sie selbst. Grundlage sind README, Dokumentation, Quellcode und Issue-Tracker des Projekts; PromptQuorum hat Codeg weder installiert noch getestet.",
    metaDescription: "Codeg ist ein kostenloser Arbeitsbereich (Apache-2.0) für Coding-Agenten ohne eigenes Modell. Was Sie installieren, was den Rechner verlässt, Grenzen.",
    twitterDescription: "Codeg im Überblick: ein kostenloser Arbeitsbereich für viele Coding-Agenten, ohne eigenes Modell. Was Sie mitbringen müssen und was Agenten senden.",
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
    leadAnswerBlock: "**Codeg ist ein kostenloser Arbeitsbereich, in dem mehrere Coding-Agenten zusammenlaufen, und kein KI-Modell.** **Bevor etwas passiert, brauchen Sie mindestens ein Agenten-Kommandozeilenwerkzeug und eine Möglichkeit, dessen Modell zu bezahlen oder selbst zu betreiben.**",
    quickAnswerTop: {
      de: {
        question: "Ist Codeg eine App für lokale KI?",
        answer: "Teilweise. Laut Projekt bleiben Arbeitsbereich, Sitzungen und Projektdaten auf Ihrem Rechner oder Server, doch jeder Agent sendet Prompts und Code-Kontext an den Modellanbieter, den Sie für ihn eingerichtet haben.",
        bullets: [
          "Bringt kein eigenes Modell mit.",
          "Kostenlos, Lizenz Apache-2.0.",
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
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Funktionen laut Quellen",
        anchor: "key-features"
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
        label: "Was wir nicht prüfen konnten",
        anchor: "who-should-not-use"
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
          "Pflege: Version 0.60.0 erschien am 25. Dezember 2026; eine Warnung wegen eines ruhenden Projekts entfällt.",
          "Agenten: Das README nennt zwanzig eingebaute, weitere mit Unterstützung für das Agent Client Protocol lassen sich ergänzen.",
          "Windows: Der Installer hat kein Authenticode-Zertifikat, SmartScreen kann daher warnen.",
          "Telemetrie: Laut Projekt enthält die App weder Analyse noch Tracking."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Codeg nicht installiert, ausgeführt oder gemessen. Angaben zum Verhalten stammen aus Dokumenten und Quellcode des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Codeg",
        content: "**Planen Sie zuerst die Agenten ein: Codeg verwaltet sie, liefert Ihnen aber keinen Modellzugang.**",
        items: [
          "Kein Modell: Laut [Installationsanleitung](https://docs.codeg.app/getting-started/installation) ist mindestens ein Agenten-Kommandozeilenwerkzeug nötig; die npx-basierten benötigen zusätzlich Node.js.",
          "Lokale Modelle: Der [Quellcode](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) führt Ollama und LM Studio als Anbieter für den Agenten Cline auf; eine Anleitung dazu haben wir auf den gelesenen Seiten nicht gefunden und es nicht getestet.",
          "Unsigniert unter Windows: Laut [Installationsanleitung](https://docs.codeg.app/getting-started/installation) sind die macOS-Builds signiert und notarisiert, beim Windows-Installer kann die Meldung „unbekannter Herausgeber“ erscheinen.",
          "Virenmeldungen: Nutzer berichten in [einem offenen Issue](https://github.com/spacering-net/codeg/issues/1070) von Funden in der Windows-App seit 0.41.2. Der Maintainer prüfte 0.41.2, fand keine Hinweise auf Manipulation und konnte es nicht nachstellen; weitere Berichte folgten.",
          "Was diese Seite ergänzt: Voraussetzungen, Datenfluss, Installer-Warnungen und Alternativen an einem Ort."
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
          "**Codeg ist ein kostenloser Download über GitHub Releases; einen kostenpflichtigen Tarif haben wir auf den gelesenen Seiten nicht gefunden.**"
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
            "So erhalten Sie es": "[APK aus den Mobile-Releases](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "Geprüfte Version: 0.60.0, veröffentlicht am 25. Dezember 2026 auf der [Release-Seite](https://github.com/spacering-net/codeg/releases/tag/v0.60.0); das ist zugleich das neueste Update zum Prüfzeitpunkt. Der App Store führte die Telefon-App in Version 2.1.1."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Was Sie zum Betrieb brauchen",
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
            Punkt: "RAM und Speicher",
            "Angabe der Quellen": "Kein Minimum auf den gelesenen Seiten gefunden"
          }
        ],
        note: "Die Telefon-App führt selbst keine Agenten aus: Dateien, Agenten-Werkzeuge und Unterhaltungen bleiben auf dem Rechner mit Codeg. Für Android-Benachrichtigungen sind die Google-Play-Dienste nötig."
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Quellen",
        content: [
          "**Alle Punkte stammen aus README oder Dokumentation; keiner wurde getestet.**"
        ],
        items: [
          "**Delegieren.** Mit @ übergeben Sie eine Teilaufgabe an einen anderen Agenten und sehen mehrere parallel arbeiten.",
          "**Unbeaufsichtigte Aufgaben.** Geplante Aufgaben laufen in getrennten Git-Worktrees; die Änderungen prüfen Sie selbst.",
          "**Eingebaute Werkzeuge.** Editor, Diffs, Merge-Editor, Terminals und ein Bereich für GitHub, GitLab, Gitea und Forgejo.",
          "**Fernsteuerung.** Bots für Telegram, Lark oder WeChat starten Aufgaben und bestätigen Rechteanfragen.",
          "**Spracheingabe.** Neu in 0.60.0: Erkennung auf dem eigenen Rechner mit heruntergeladenem Modell (253 bis 850 MB) oder über einen Cloud-Anbieter Ihrer Wahl. Siehe [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer Use.** Eine Vorschaufunktion, mit der ein Agent freigegebene Fenster sieht und bedient; sie ist [standardmäßig ausgeschaltet](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzseite](https://docs.codeg.app/reference/privacy) liegen Unterhaltungen, Einstellungen und Projektdaten auf Ihrem Rechner, ohne Analyse oder Telemetrie.** Sie nennt auch, was hinausgeht: Aufrufe der Agenten an Modellanbieter, Git- und Repository-Dienste, Update-Prüfungen etwa alle zwei Stunden bei geöffneter App und von Ihnen ausgelöste Downloads.",
          "Lesen Sie zwei Punkte, bevor Sie Schlüssel speichern. Schlüssel der Modellanbieter und Umgebungsvariablen der Agenten liegen unverschlüsselt in einer lokalen Datenbank, und das Löschen einer Unterhaltung blendet sie nur aus, statt sie zu entfernen.",
          "Der Direktzugriff für Telefone oder Browser ist aus, bis Sie ihn einschalten. Dann lauscht er standardmäßig auf allen Netzwerkschnittstellen und nutzt reines HTTP; das Projekt rät außerhalb vertrauenswürdiger Netze zu Relay, HTTPS oder VPN. Aktivieren Sie die Browser-Werkzeuge für einen Agenten, darf er in der Standardstufe Seiten im eingebauten Browser lesen und bedienen."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Projekts. PromptQuorum hat weder den Netzwerkverkehr untersucht noch den Code auditiert."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht prüfen konnten",
        items: [
          "**Stabilität.** Releases erscheinen sehr häufig, PromptQuorum hat keines ausgeführt.",
          "**Virenmeldungen.** Ob die von Nutzern gemeldeten Funde Fehlalarme sind, konnten wir nicht klären.",
          "**Rein lokaler Betrieb.** Codeg mit einem Modell auf demselben Rechner haben wir nicht getestet.",
          "**Firma dahinter.** Weder Firmenanschrift noch Impressum gefunden, daher ohne Länderflagge."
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
        note: "Wählen Sie nach Ihrem Arbeitsablauf und prüfen Sie Lizenz und Plattformen beim jeweiligen Projekt. Keines wurde gegen Codeg getestet."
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
            a: "Laut Installationsseite migriert ein Update von 0.56.0 oder älter die Datenbank. Kopieren Sie vorher das Datenverzeichnis, falls Sie zurückwechseln wollen."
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
        content: "Codeg ist ein aktiv entwickelter, kostenloser Weg, viele Coding-Agenten hinter einer Oberfläche zu bündeln, mit breiter Plattformabdeckung. Ein eigenes Modell bringt es nicht mit, der Windows-Installer ist unsigniert, und Nutzer haben Virenwarnungen gemeldet. Es passt für Entwickler, die bereits Agentenzugang haben und vor dem Speichern von Schlüsseln die Datenschutzseite lesen; wer einen in sich geschlossenen Offline-Assistenten sucht, liegt hier falsch."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README und Repository](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.de.md) - Funktionen, unterstützte Agenten und Lizenz.",
          "[Release v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - Version, Datum und Installationsdateien.",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-fr.webp",
    title: "Codeg en revue : vous apportez vos propres agents de code",
    seoTitle: "Codeg : un espace pour agents de code, sans modèle fourni",
    intro: "Codeg est un espace de travail gratuit et open source (Apache-2.0) qui exécute côte à côte des agents de code comme Claude Code, Codex et OpenCode, sur ordinateur, sur votre serveur ou avec Docker, avec des applications mobiles. Il ne contient aucun modèle : les agents et leur accès aux modèles restent à votre charge. Cette revue s’appuie sur le README, la documentation, le code source et les tickets du projet ; PromptQuorum n’a ni installé ni testé Codeg.",
    metaDescription: "Codeg est un espace gratuit (Apache-2.0) pour agents de code, sans modèle propre. Ce qu’il faut installer, ce qui quitte votre ordinateur et ses limites.",
    twitterDescription: "Codeg : un espace gratuit pour plusieurs agents de code, sans modèle fourni. Vérifiez ce que vous devez apporter et ce que les agents envoient.",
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
    leadAnswerBlock: "**Codeg est un espace de travail gratuit pour faire travailler plusieurs agents de code ensemble, pas un modèle d’IA.** **Avant toute chose, il vous faut au moins un outil d’agent en ligne de commande et un moyen de payer ou d’héberger son modèle.**",
    quickAnswerTop: {
      fr: {
        question: "Codeg est-il une application d’IA locale ?",
        answer: "En partie. Selon le projet, l’espace de travail, vos sessions et les données de vos projets restent sur votre ordinateur ou serveur, mais chaque agent envoie prompts et contexte de code au fournisseur de modèle que vous avez configuré.",
        bullets: [
          "Aucun modèle inclus.",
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
        label: "Ce qu’il faut",
        anchor: "requirements"
      },
      {
        label: "Fonctions citées",
        anchor: "key-features"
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
        label: "Ce que nous n’avons pas vérifié",
        anchor: "who-should-not-use"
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
          "Suivi : la version 0.60.0 est sortie le 25 décembre 2026, aucune alerte de projet inactif ne s’applique.",
          "Agents : le README en annonce vingt intégrés, et tout agent compatible Agent Client Protocol peut être ajouté.",
          "Windows : l’installateur n’a pas de certificat Authenticode, SmartScreen peut donc avertir.",
          "Télémétrie : le projet indique que l’application ne contient ni mesure d’audience ni pistage."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Codeg. Les comportements décrits viennent des documents et du code du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Codeg",
        content: "**Prévoyez d’abord les agents : Codeg les pilote, mais ne vous donne aucun accès à un modèle.**",
        items: [
          "Pas un modèle : selon le [guide d’installation](https://docs.codeg.app/getting-started/installation), il faut au moins un outil d’agent en ligne de commande ; ceux qui passent par npx exigent aussi Node.js.",
          "Modèles locaux : le [code source](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) propose Ollama et LM Studio comme fournisseurs pour l’agent Cline ; nous n’avons trouvé aucun guide à ce sujet dans les pages lues et ne l’avons pas testé.",
          "Non signé sous Windows : selon le [guide d’installation](https://docs.codeg.app/getting-started/installation), les versions macOS sont signées et notarisées, tandis que l’installateur Windows peut afficher « éditeur inconnu ».",
          "Alertes antivirus : des utilisateurs signalent des détections sur l’application Windows depuis la 0.41.2 dans [un ticket ouvert](https://github.com/spacering-net/codeg/issues/1070). Le mainteneur a vérifié la 0.41.2, n’a vu aucun signe d’altération et n’a pas reproduit le cas ; d’autres signalements ont suivi.",
          "Ce que cette page ajoute : prérequis, flux de données, avertissements d’installation et alternatives au même endroit."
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
          "**Codeg se télécharge gratuitement depuis GitHub Releases ; aucune offre payante n’apparaît dans les pages lues.**"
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
            "Comment l’obtenir": "[APK des versions mobiles](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "Version examinée : 0.60.0, publiée le 25 décembre 2026 sur la [page de la version](https://github.com/spacering-net/codeg/releases/tag/v0.60.0), soit la dernière mise à jour au moment de la vérification. L’App Store affichait la version 2.1.1 de l’application mobile."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Ce qu’il faut pour l’utiliser",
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
            "Élément": "Mémoire et disque",
            "Ce que disent les sources": "Aucun minimum trouvé dans les pages lues"
          }
        ],
        note: "L’application mobile n’exécute pas d’agents : fichiers, outils et conversations restent sur la machine qui fait tourner Codeg. Les notifications Android nécessitent les services Google Play."
      },
      features: {
        id: "key-features",
        title: "Fonctions citées par les sources",
        content: [
          "**Chaque point provient du README ou de la documentation ; aucun n’a été testé.**"
        ],
        items: [
          "**Délégation.** Tapez @ pour confier une sous-tâche à un autre agent et suivre plusieurs agents en parallèle.",
          "**Tâches sans surveillance.** Les tâches planifiées tournent dans des worktrees Git séparés, et vous relisez les changements.",
          "**Outils intégrés.** Éditeur, diffs, éditeur de fusion, terminaux et panneau GitHub, GitLab, Gitea et Forgejo.",
          "**Contrôle à distance.** Des bots Telegram, Lark ou WeChat lancent des tâches et approuvent les demandes d’autorisation.",
          "**Saisie vocale.** Nouveau en 0.60.0 : reconnaissance sur votre machine avec un modèle téléchargé de 253 à 850 Mo, ou via un fournisseur cloud au choix. Voir [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** Une fonction en préversion qui permet à un agent de voir et piloter les fenêtres partagées ; elle est [désactivée par défaut](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [page confidentialité](https://docs.codeg.app/reference/privacy) indique que conversations, réglages et données de projet restent sur votre machine, sans mesure ni télémétrie.** Elle liste aussi ce qui sort : appels des agents aux fournisseurs de modèles, services Git et de dépôts, vérification des mises à jour toutes les deux heures environ quand l’application est ouverte, et les téléchargements que vous déclenchez.",
          "Deux points à lire avant d’enregistrer des clés. Les clés des fournisseurs et les variables d’environnement des agents sont stockées non chiffrées dans une base locale, et supprimer une conversation la masque au lieu de l’effacer.",
          "L’accès direct pour téléphone ou navigateur reste désactivé tant que vous ne l’activez pas. Il écoute alors par défaut sur toutes les interfaces en HTTP simple ; le projet conseille un relais, HTTPS ou un VPN hors d’un réseau de confiance. Si vous activez les outils navigateur d’un agent, le niveau par défaut lui permet de lire et d’agir sur les pages du navigateur intégré."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations du projet. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n’avons pas pu vérifier",
        items: [
          "**Stabilité.** Les versions se succèdent très vite et PromptQuorum n’en a exécuté aucune.",
          "**Alertes antivirus.** Nous n’avons pas pu établir si les détections signalées sont des faux positifs.",
          "**Usage entièrement local.** Nous n’avons pas testé Codeg avec un modèle sur la même machine.",
          "**Société éditrice.** Ni adresse ni mentions légales trouvées, d’où l’absence de drapeau."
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
        note: "Choisissez selon votre méthode de travail et vérifiez licence et plateformes auprès de chaque projet. Aucun n’a été comparé à Codeg en test."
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
            a: "La page d’installation précise qu’une mise à jour depuis la 0.56.0 ou antérieure migre la base : copiez le dossier de données si vous risquez de revenir en arrière."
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
        content: "Codeg est un moyen gratuit et activement développé de réunir de nombreux agents de code derrière une seule interface, avec une large couverture de plateformes. Il n’apporte aucun modèle propre, l’installateur Windows n’est pas signé et des utilisateurs ont signalé des alertes antivirus. Il convient à qui dispose déjà d’accès aux agents et lira la page confidentialité avant d’enregistrer des clés ; si vous voulez un assistant autonome hors ligne, ce n’est pas celui-ci."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README et dépôt](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.fr.md) - fonctions, agents pris en charge et licence.",
          "[Version v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - version, date et fichiers d’installation.",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-es.webp",
    title: "Codeg a fondo: los agentes de programación los pones tú",
    seoTitle: "Codeg: reúne tus agentes de código, pero sin modelo propio",
    intro: "Codeg es un espacio de trabajo gratuito y de código abierto (Apache-2.0) que ejecuta agentes de programación como Claude Code, Codex y OpenCode en paralelo, en el escritorio, en tu propio servidor o con Docker, con apps para el móvil. No incluye ningún modelo: los agentes y su acceso a modelos corren por tu cuenta. Esta reseña se basa en el README, la documentación, el código fuente y las incidencias del proyecto; PromptQuorum no ha instalado ni probado Codeg.",
    metaDescription: "Codeg es un espacio gratuito (Apache-2.0) para agentes de código sin modelo propio. Qué debes instalar, qué sale de tu equipo y cuáles son sus límites.",
    twitterDescription: "Codeg: un espacio gratuito para muchos agentes de código, sin modelo incluido. Revisa qué tienes que aportar y qué envían tus agentes.",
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
    leadAnswerBlock: "**Codeg es un espacio de trabajo gratuito para usar varios agentes de programación juntos, no un modelo de IA.** **Antes de que haga nada necesitas al menos una herramienta de agente de línea de comandos y una forma de pagar o alojar su modelo.**",
    quickAnswerTop: {
      es: {
        question: "¿Codeg es una app de IA local?",
        answer: "En parte. Según el proyecto, el espacio de trabajo, tus sesiones y los datos del proyecto se quedan en tu equipo o servidor, pero cada agente envía prompts y contexto de código al proveedor de modelos que le hayas configurado.",
        bullets: [
          "No trae modelo propio.",
          "Gratis, con licencia Apache-2.0.",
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
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Funciones según las fuentes",
        anchor: "key-features"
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
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use"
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
          "Mantenimiento: la versión 0.60.0 se publicó el 25 de diciembre de 2026, así que no procede ningún aviso de proyecto parado.",
          "Agentes: el README cita veinte integrados y permite añadir cualquiera compatible con Agent Client Protocol.",
          "Windows: el instalador no tiene certificado Authenticode, por lo que SmartScreen puede avisarte.",
          "Telemetría: el proyecto afirma que la app no tiene analítica ni rastreo."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, ejecutado ni medido Codeg. Lo que se dice sobre su comportamiento procede de documentos y código del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Codeg",
        content: "**Cuenta primero con los agentes: Codeg los gestiona, pero no te da acceso a ningún modelo.**",
        items: [
          "No es un modelo: según la [guía de instalación](https://docs.codeg.app/getting-started/installation) necesitas al menos una herramienta de agente de línea de comandos; las basadas en npx requieren además Node.js.",
          "Modelos locales: el [código fuente](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) incluye Ollama y LM Studio como proveedores del agente Cline; no hallamos guía sobre ello en las páginas leídas ni lo hemos probado.",
          "Sin firma en Windows: según la [guía de instalación](https://docs.codeg.app/getting-started/installation) las versiones de macOS están firmadas y notarizadas, mientras que el instalador de Windows puede mostrar «editor desconocido».",
          "Avisos de antivirus: en [una incidencia abierta](https://github.com/spacering-net/codeg/issues/1070) hay usuarios que informan de detecciones en la app de Windows desde la 0.41.2. El responsable revisó la 0.41.2, no vio señales de manipulación y no pudo reproducirlo; después llegaron más informes.",
          "Lo que aporta esta página: requisitos, flujo de datos, avisos del instalador y alternativas en un solo sitio."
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
          "**Codeg se descarga gratis desde GitHub Releases; no encontramos ningún plan de pago en las páginas leídas.**"
        ],
        itemHeadings: true,
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            Opción: "macOS",
            "Cómo conseguirlo": "[Última versión](https://github.com/spacering-net/codeg/releases/latest): .dmg para Apple Silicon o Intel"
          },
          {
            Opción: "Windows",
            "Cómo conseguirlo": "[Última versión](https://github.com/spacering-net/codeg/releases/latest): instalador .exe x64 o Arm64"
          },
          {
            Opción: "Linux",
            "Cómo conseguirlo": "[Última versión](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm o AppImage (x64)"
          },
          {
            Opción: "Servidor o Docker",
            "Cómo conseguirlo": "[Guía de despliegue](https://docs.codeg.app/getting-started/deployment): script o contenedor"
          },
          {
            Opción: "iPhone y iPad",
            "Cómo conseguirlo": "[Codeg Client en la App Store](https://apps.apple.com/es/app/codeg-client/id6785199071), gratis"
          },
          {
            Opción: "Android",
            "Cómo conseguirlo": "[APK de las versiones móviles](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
          },
          {
            Opción: "Sitio web",
            "Cómo conseguirlo": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            Opción: "Privacidad",
            "Cómo conseguirlo": "[Privacy and security](https://docs.codeg.app/reference/privacy) y [política de la app móvil](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            Opción: "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.es.md), Apache-2.0"
          }
        ],
        note: "Versión revisada: 0.60.0, publicada el 25 de diciembre de 2026 en la [página de la versión](https://github.com/spacering-net/codeg/releases/tag/v0.60.0); es también la última actualización en el momento de la comprobación. La App Store mostraba la versión 2.1.1 de la app móvil."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Qué necesitas para usarlo",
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
            Elemento: "Memoria y disco",
            "Lo que dicen las fuentes": "Sin mínimo en las páginas leídas"
          }
        ],
        note: "La app móvil no ejecuta agentes: archivos, herramientas y conversaciones permanecen en el equipo con Codeg. Las notificaciones en Android requieren los servicios de Google Play."
      },
      features: {
        id: "key-features",
        title: "Funciones según las fuentes",
        content: [
          "**Cada punto procede del README o de la documentación; ninguno se ha probado.**"
        ],
        items: [
          "**Delegación.** Escribe @ para pasar una subtarea a otro agente y ver varios trabajando en paralelo.",
          "**Tareas sin supervisión.** Las tareas programadas corren en worktrees de Git separados y tú revisas los cambios.",
          "**Herramientas incluidas.** Editor, diffs, editor de fusiones, terminales y panel para GitHub, GitLab, Gitea y Forgejo.",
          "**Control remoto.** Bots de Telegram, Lark o WeChat inician tareas y aprueban permisos.",
          "**Entrada por voz.** Nuevo en la 0.60.0: reconocimiento en tu equipo con un modelo descargado de 253 a 850 MB, o mediante el proveedor en la nube que elijas. Consulta [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** Una función en vista previa para que un agente vea y maneje las ventanas que compartas; está [desactivada por defecto](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [página de privacidad](https://docs.codeg.app/reference/privacy) dice que conversaciones, ajustes y datos de proyecto residen en tu equipo, sin analítica ni telemetría.** También enumera lo que sale: llamadas de los agentes a proveedores de modelos, servicios de Git y repositorios, comprobación de actualizaciones cada dos horas aproximadamente con la app abierta, y las descargas que tú inicies.",
          "Lee dos puntos antes de guardar claves. Las claves de proveedores y las variables de entorno de los agentes se almacenan sin cifrar en una base de datos local, y borrar una conversación la oculta en lugar de eliminarla.",
          "El acceso directo para móvil o navegador está apagado hasta que lo actives. Entonces escucha por defecto en todas las interfaces de red con HTTP sin cifrar; el proyecto aconseja un relé, HTTPS o VPN fuera de una red de confianza. Si activas las herramientas de navegador de un agente, el nivel por defecto le permite leer y actuar en las páginas del navegador integrado."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del propio proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Estabilidad.** Las versiones se suceden muy deprisa y PromptQuorum no ejecutó ninguna.",
          "**Avisos de antivirus.** No pudimos determinar si las detecciones comunicadas son falsos positivos.",
          "**Uso solo local.** No probamos Codeg con un modelo en el mismo equipo.",
          "**Empresa detrás.** No hallamos dirección ni aviso legal, por eso no mostramos bandera de país."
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
        note: "Elige según tu forma de trabajar y comprueba licencia y plataformas en cada proyecto. Ninguno se probó frente a Codeg."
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
            a: "La página de instalación indica que actualizar desde la 0.56.0 o anterior migra la base de datos; copia antes la carpeta de datos si quizá vuelvas atrás."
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
        content: "Codeg es una vía gratuita y en desarrollo activo para reunir muchos agentes de código en una sola interfaz, con una amplia cobertura de plataformas. No aporta un modelo propio, el instalador de Windows no está firmado y hay usuarios que han informado de avisos de antivirus. Encaja si ya tienes acceso a agentes y lees la página de privacidad antes de guardar claves; si buscas un asistente autónomo sin conexión, no es este."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README y repositorio](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.es.md) - funciones, agentes compatibles y licencia.",
          "[Versión v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - versión, fecha e instaladores.",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-pt.webp",
    title: "Codeg em análise: os agentes de programação são seus",
    seoTitle: "Codeg: vários agentes de código, mas sem modelo próprio",
    intro: "Codeg é um espaço de trabalho gratuito e de código aberto (Apache-2.0) que roda agentes de programação como Claude Code, Codex e OpenCode lado a lado, no desktop, no seu servidor ou em Docker, com apps para celular. Ele não traz modelo nenhum: os agentes e o acesso deles a modelos ficam por sua conta. Esta análise se baseia no README, na documentação, no código-fonte e nas issues do projeto; a PromptQuorum não instalou nem testou o Codeg.",
    metaDescription: "Codeg é um espaço gratuito (Apache-2.0) para agentes de código, sem modelo próprio. Veja o que instalar, o que sai do seu computador e quais os limites.",
    twitterDescription: "Codeg: um espaço gratuito para vários agentes de código, sem modelo incluído. Veja o que você precisa trazer e o que os agentes enviam.",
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
    leadAnswerBlock: "**Codeg é um espaço de trabalho gratuito para usar vários agentes de programação juntos, e não um modelo de IA.** **Antes de fazer qualquer coisa, você precisa de pelo menos uma ferramenta de agente em linha de comando e de um jeito de pagar ou hospedar o modelo dela.**",
    quickAnswerTop: {
      pt: {
        question: "O Codeg é um app de IA local?",
        answer: "Em parte. Segundo o projeto, o espaço de trabalho, suas sessões e os dados dos projetos ficam no seu computador ou servidor, mas cada agente envia prompts e contexto de código ao provedor de modelos que você configurou.",
        bullets: [
          "Não traz modelo próprio.",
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
        label: "O que é necessário",
        anchor: "requirements"
      },
      {
        label: "Recursos nas fontes",
        anchor: "key-features"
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
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use"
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
          "Manutenção: a versão 0.60.0 saiu em 25 de dezembro de 2026, então não se aplica aviso de projeto parado.",
          "Agentes: o README cita vinte integrados, e qualquer agente compatível com o Agent Client Protocol pode ser adicionado.",
          "Windows: o instalador não tem certificado Authenticode, por isso o SmartScreen pode alertar.",
          "Telemetria: o projeto afirma que o app não tem analytics nem rastreamento."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, executou nem mediu o Codeg. O que se diz sobre o comportamento vem de documentos e do código do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Codeg",
        content: "**Planeje primeiro os agentes: o Codeg os gerencia, mas não dá acesso a nenhum modelo.**",
        items: [
          "Não é um modelo: segundo o [guia de instalação](https://docs.codeg.app/getting-started/installation), é preciso pelo menos uma ferramenta de agente em linha de comando; as baseadas em npx também exigem Node.js.",
          "Modelos locais: o [código-fonte](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) lista Ollama e LM Studio como provedores do agente Cline; não achamos guia sobre isso nas páginas lidas e não testamos.",
          "Sem assinatura no Windows: segundo o [guia de instalação](https://docs.codeg.app/getting-started/installation), as versões para macOS são assinadas e notarizadas, enquanto o instalador do Windows pode mostrar \"editor desconhecido\".",
          "Alertas de antivírus: em [uma issue aberta](https://github.com/spacering-net/codeg/issues/1070), usuários relatam detecções no app para Windows desde a 0.41.2. O mantenedor verificou a 0.41.2, não viu sinal de adulteração e não reproduziu o caso; depois vieram outros relatos.",
          "O que esta página acrescenta: requisitos, fluxo de dados, avisos do instalador e alternativas em um só lugar."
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
          "**O Codeg é um download gratuito pelo GitHub Releases; não encontramos plano pago nas páginas lidas.**"
        ],
        itemHeadings: true,
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            Opção: "macOS",
            "Como obter": "[Versão mais recente](https://github.com/spacering-net/codeg/releases/latest): .dmg para Apple Silicon ou Intel"
          },
          {
            Opção: "Windows",
            "Como obter": "[Versão mais recente](https://github.com/spacering-net/codeg/releases/latest): instalador .exe x64 ou Arm64"
          },
          {
            Opção: "Linux",
            "Como obter": "[Versão mais recente](https://github.com/spacering-net/codeg/releases/latest): .deb, .rpm ou AppImage (x64)"
          },
          {
            Opção: "Servidor ou Docker",
            "Como obter": "[Guia de implantação](https://docs.codeg.app/getting-started/deployment): script ou contêiner"
          },
          {
            Opção: "iPhone e iPad",
            "Como obter": "[Codeg Client na App Store](https://apps.apple.com/br/app/codeg-client/id6785199071), grátis"
          },
          {
            Opção: "Android",
            "Como obter": "[APK das versões móveis](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
          },
          {
            Opção: "Site",
            "Como obter": "[docs.codeg.app](https://docs.codeg.app)"
          },
          {
            Opção: "Privacidade",
            "Como obter": "[Privacy and security](https://docs.codeg.app/reference/privacy) e [política do app móvel](https://github.com/spacering-net/codeg/blob/main/docs/CLIENT-PRIVACY.md)"
          },
          {
            Opção: "Código-fonte",
            "Como obter": "[GitHub](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.pt.md), Apache-2.0"
          }
        ],
        note: "Versão analisada: 0.60.0, publicada em 25 de dezembro de 2026 na [página da versão](https://github.com/spacering-net/codeg/releases/tag/v0.60.0); é também a atualização mais recente no momento da checagem. A App Store exibia a versão 2.1.1 do app de celular."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "O que é preciso para rodar",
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
            Item: "Memória e disco",
            "O que dizem as fontes": "Nenhum mínimo nas páginas lidas"
          }
        ],
        note: "O app de celular não executa agentes: arquivos, ferramentas e conversas ficam no computador que roda o Codeg. Notificações no Android exigem os serviços do Google Play."
      },
      features: {
        id: "key-features",
        title: "Recursos descritos nas fontes",
        content: [
          "**Todos os itens vêm do README ou da documentação; nenhum foi testado.**"
        ],
        items: [
          "**Delegação.** Digite @ para passar uma subtarefa a outro agente e acompanhar vários em paralelo.",
          "**Tarefas sem supervisão.** Tarefas agendadas rodam em worktrees do Git separados, e você revisa as mudanças.",
          "**Ferramentas incluídas.** Editor, diffs, editor de merge, terminais e painel para GitHub, GitLab, Gitea e Forgejo.",
          "**Controle remoto.** Bots no Telegram, Lark ou WeChat iniciam tarefas e aprovam pedidos de permissão.",
          "**Entrada por voz.** Novidade da 0.60.0: reconhecimento no seu computador com um modelo baixado de 253 a 850 MB, ou por um provedor em nuvem à sua escolha. Veja [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**Computer use.** Recurso em prévia que permite ao agente ver e operar janelas compartilhadas; vem [desativado por padrão](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [página de privacidade](https://docs.codeg.app/reference/privacy) diz que conversas, configurações e dados de projeto ficam no seu computador, sem analytics nem telemetria.** Ela também lista o que sai: chamadas dos agentes a provedores de modelos, serviços Git e de repositórios, verificação de atualização a cada duas horas aproximadamente com o app aberto e os downloads que você iniciar.",
          "Leia dois pontos antes de salvar chaves. Chaves de provedores e variáveis de ambiente dos agentes ficam sem criptografia em um banco de dados local, e excluir uma conversa apenas a oculta.",
          "O acesso direto por celular ou navegador fica desligado até você ativar. Então ele escuta por padrão em todas as interfaces de rede, em HTTP simples; o projeto recomenda relay, HTTPS ou VPN fora de uma rede confiável. Se você ativar as ferramentas de navegador de um agente, o nível padrão permite ler e agir nas páginas do navegador embutido."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do próprio projeto. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Estabilidade.** As versões saem com muita frequência e a PromptQuorum não executou nenhuma.",
          "**Alertas de antivírus.** Não conseguimos determinar se as detecções relatadas são falsos positivos.",
          "**Uso só local.** Não testamos o Codeg com um modelo no mesmo computador.",
          "**Empresa responsável.** Não achamos endereço nem aviso legal, por isso não há bandeira de país."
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
        note: "Escolha pelo seu fluxo de trabalho e confira licença e plataformas em cada projeto. Nenhum foi testado contra o Codeg."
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
            a: "A página de instalação informa que atualizar a partir da 0.56.0 ou anterior migra o banco de dados; copie a pasta de dados antes, caso queira voltar."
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
        content: "O Codeg é uma forma gratuita e em desenvolvimento ativo de reunir muitos agentes de código em uma só interface, com um amplo alcance de plataformas. Ele não traz modelo próprio, o instalador do Windows não é assinado e usuários relataram alertas de antivírus. Serve para quem já tem acesso a agentes e vai ler a página de privacidade antes de salvar chaves; se você quer um assistente autônomo offline, não é este."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README e repositório](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.pt.md) - recursos, agentes compatíveis e licença.",
          "[Versão v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - versão, data e instaladores.",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-ja.webp",
    title: "Codegレビュー：コーディングエージェントは自分で用意する",
    seoTitle: "Codegレビュー：エージェントとモデルは自分で用意する",
    intro: "Codegは、Claude Code、Codex、OpenCodeなどのコーディングエージェントを並べて動かす、無料のオープンソース（Apache-2.0）ワークスペースです。デスクトップ、自前サーバー、Dockerで使え、スマートフォン用アプリもあります。モデルは含まれないため、エージェントとモデルの利用環境は利用者側で用意します。本記事はREADME、ドキュメント、ソースコード、Issueを基にしており、PromptQuorumはCodegをインストールも検証もしていません。",
    metaDescription: "Codegは独自モデルを持たない無料（Apache-2.0）のコーディングエージェント用ワークスペースです。必要な準備、外部に送られる情報、注意点を整理しました。",
    twitterDescription: "Codegレビュー：多数のコーディングエージェントをまとめる無料ツール。モデルは付属しないため、必要な準備と送信される内容を確認してください。",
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
    leadAnswerBlock: "**Codegは複数のコーディングエージェントをまとめて使う無料のワークスペースで、AIモデルではありません。** **使い始めるには、少なくとも1つのエージェントのコマンドラインツールと、そのモデルを契約するか自分で動かす手段が必要です。**",
    quickAnswerTop: {
      ja: {
        question: "CodegはローカルAIアプリですか？",
        answer: "一部はそうです。プロジェクトによると、ワークスペース、セッション、プロジェクトのデータは手元のPCやサーバーに残りますが、各エージェントは設定したモデル提供元にプロンプトとコードの文脈を送ります。",
        bullets: [
          "独自モデルは付属しません。",
          "無料、Apache-2.0ライセンス。",
          "デスクトップ、サーバー、Docker、iOS、Android。"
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
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "情報源にある機能",
        anchor: "key-features"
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
        label: "確認できなかった点",
        anchor: "who-should-not-use"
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
          "メンテナンス：バージョン0.60.0は2026年12月25日公開のため、更新停止の警告は該当しません。",
          "エージェント：READMEによると20種類が内蔵され、Agent Client Protocol対応のものは追加できます。",
          "Windows：インストーラーにAuthenticode証明書がなく、SmartScreenが警告する場合があります。",
          "テレメトリ：プロジェクトは、アプリに解析や追跡はないとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはCodegをインストール、実行、計測していません。動作の説明はプロジェクトの文書とソースコードに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Codegを入れる前に",
        content: "**まずエージェントの用意を考えてください。Codegは管理役であり、モデルの利用権は付きません。**",
        items: [
          "モデルではない：[インストールガイド](https://docs.codeg.app/getting-started/installation)によると、エージェントのコマンドラインツールが少なくとも1つ必要で、npx型にはNode.jsも要ります。",
          "ローカルモデル：[ソースコード](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx)にはCline用の提供元としてOllamaとLM Studioがあります。読んだページに手順は見当たらず、検証もしていません。",
          "Windowsは未署名：[インストールガイド](https://docs.codeg.app/getting-started/installation)によると、macOS版は署名と公証済みですが、Windows版は「不明な発行元」と表示される場合があります。",
          "ウイルス検知：[未解決のIssue](https://github.com/spacering-net/codeg/issues/1070)に、0.41.2以降のWindows版が検知されたという利用者の報告があります。メンテナーは0.41.2を調べて改ざんの形跡はないとし、再現できなかったと回答しました。その後も報告があります。",
          "本ページの役割：必要環境、データの流れ、インストール時の警告、代替案を1か所にまとめます。"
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
          "**CodegはGitHub Releasesから無料でダウンロードできます。読んだページに有料プランは見当たりませんでした。**"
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
            "入手先": "[モバイル版リリースのAPK](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "確認したバージョンは0.60.0（2026年12月25日公開、[リリースページ](https://github.com/spacering-net/codeg/releases/tag/v0.60.0)）で、確認時点の最新更新でもあります。App Storeのスマートフォン版は2.1.1でした。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動かすのに必要なもの",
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
            "項目": "メモリと容量",
            "情報源の記載": "読んだページに最低要件の記載なし"
          }
        ],
        note: "スマートフォンアプリはエージェントを実行しません。ファイル、ツール、会話はCodegが動くPCに残ります。Androidの通知にはGoogle Play開発者サービスが必要です。"
      },
      features: {
        id: "key-features",
        title: "情報源で確認できる機能",
        content: [
          "**以下はすべてREADMEかドキュメントの記載で、検証はしていません。**"
        ],
        items: [
          "**委任。** @を入力して小タスクを別のエージェントに任せ、複数を並行して見守れます。",
          "**自動実行タスク。** 予約したタスクは別々のGit worktreeで動き、変更は自分で確認します。",
          "**内蔵ツール。** エディター、差分、マージエディター、ターミナル、GitHubやGitLab、Gitea、Forgejo用パネル。",
          "**遠隔操作。** Telegram、Lark、WeChatのボットからタスクを開始し、許可の確認に応答できます。",
          "**音声入力。** 0.60.0で追加。253〜850 MBのモデルを取得して手元で認識するか、選んだクラウド提供元を使います。いちばん軽いSenseVoice Smallは中国語、英語、日本語向けです。[Voice Input](https://docs.codeg.app/reference/settings/voice)を参照。",
          "**コンピュータ操作。** 共有したウィンドウをエージェントが見て操作するプレビュー機能で、[初期状態はオフ](https://docs.codeg.app/guide/computer-use)です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーページ](https://docs.codeg.app/reference/privacy)は、会話、設定、プロジェクトのデータは手元にあり、解析やテレメトリはないと説明しています。** 外へ出るものも列挙しています。モデル提供元へのエージェントの呼び出し、Gitとリポジトリサービス、起動中の約2時間ごとの更新確認、利用者が始めたダウンロードです。",
          "キーを保存する前に2点確認してください。モデル提供元のキーとエージェントの環境変数はローカルのデータベースに暗号化せず保存され、会話の削除は消去ではなく非表示です。",
          "スマホやブラウザからの直接接続は、有効にするまでオフです。有効にすると初期設定では全ネットワークインターフェースで平文のHTTPを待ち受けるため、信頼できないネットワークではリレー、HTTPS、VPNが推奨されています。エージェントのブラウザツールを有効にすると、初期の共有レベルでは内蔵ブラウザのページを読み、操作できます。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはプロジェクト自身の説明です。PromptQuorumは通信を調べておらず、コードの監査もしていません。"
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**安定性。** リリースが非常に頻繁で、PromptQuorumはどれも実行していません。",
          "**ウイルス検知。** 利用者の報告が誤検知かどうかは判断できませんでした。",
          "**完全ローカル運用。** 同じPC上のモデルとCodegの組み合わせは未検証です。",
          "**運営会社。** 所在地や特商法表記などは見つからず、国旗は表示していません。"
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
        note: "作業の進め方に合わせて選び、ライセンスと対応OSは各プロジェクトで確認してください。Codegとの比較検証はしていません。"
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
            a: "インストールページによると、0.56.0以前からの更新ではデータベースが移行されます。戻す可能性があればデータフォルダを先にコピーしてください。"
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
        content: "Codegは活発に開発されている無料の選択肢で、多くのコーディングエージェントを1つの画面にまとめ、対応環境が広いのが特徴です。一方で独自のモデルはなく、Windowsインストーラーは未署名で、ウイルス検知の報告もあります。すでにエージェントを使える環境があり、キー保存前にプライバシーページを読む開発者向きです。単体で完結するオフラインの支援ツールを求める人には向きません。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[READMEとリポジトリ](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ja.md) - 機能、対応エージェント、ライセンス。",
          "[リリースv0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - バージョン、日付、インストーラー。",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-zh.webp",
    title: "Codeg 评测：编程智能体需要你自己带来",
    seoTitle: "Codeg 评测：编程智能体与模型访问权限都要自己准备",
    intro: "Codeg 是一个免费开源（Apache-2.0）的工作台，可在桌面、自有服务器或 Docker 上并行运行 Claude Code、Codex、OpenCode 等编程智能体，并提供手机应用。它不含任何模型，智能体及其模型访问权限需要你自己准备。本文依据项目的 README、文档、源代码和问题追踪整理；PromptQuorum 没有安装或测试过 Codeg。",
    metaDescription: "Codeg 是免费的 Apache-2.0 编程智能体工作台，自身不带模型。本文整理需要安装什么、哪些数据会离开电脑、Windows 安装包提醒以及可替代的工具。",
    twitterDescription: "Codeg 评测：一个免费工作台管理多个编程智能体，不附带模型。先看清你需要准备什么，以及智能体会发送哪些内容。",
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
    leadAnswerBlock: "**Codeg 是让多个编程智能体协同工作的免费工作台，而不是 AI 模型。** **开始使用前，你至少需要一个命令行智能体工具，并能为其模型付费或自行托管模型。**",
    quickAnswerTop: {
      zh: {
        question: "Codeg 是本地 AI 应用吗？",
        answer: "部分是。据项目说明，工作台、会话和项目数据保存在你的电脑或服务器上，但每个智能体会把提示词和代码上下文发送给你为它配置的模型服务商。",
        bullets: [
          "不附带任何模型。",
          "免费，Apache-2.0 许可。",
          "桌面、服务器、Docker、iOS 和 Android。"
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
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "资料中的功能",
        anchor: "key-features"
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
        label: "我们无法核实的内容",
        anchor: "who-should-not-use"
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
          "维护情况：0.60.0 版发布于 2026年12月25日，因此不适用停更提醒。",
          "智能体：README 称内置二十个，支持 Agent Client Protocol 的智能体都可以添加。",
          "Windows：安装程序没有 Authenticode 证书，SmartScreen 可能会提示风险。",
          "遥测：项目称应用没有任何分析或跟踪功能。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 没有安装、运行或实测 Codeg，关于其行为的描述来自项目自身的文档和源代码。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Codeg 之前",
        content: "**先想好智能体：Codeg 负责管理它们，但不提供任何模型访问权限。**",
        items: [
          "它不是模型：[安装指南](https://docs.codeg.app/zh/getting-started/installation)说明至少需要一个命令行智能体工具，基于 npx 的工具还需要 Node.js。",
          "本地模型：[源代码](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx)中为 Cline 智能体列出了 Ollama 和 LM Studio 两种服务商；我们在读过的页面里没找到配置说明，也没有测试。",
          "Windows 未签名：[安装指南](https://docs.codeg.app/zh/getting-started/installation)称 macOS 版本已签名并公证，而 Windows 安装程序可能显示“未知发布者”。",
          "杀毒软件报警：[一个尚未关闭的问题](https://github.com/spacering-net/codeg/issues/1070)中有用户反映，自 0.41.2 起 Windows 应用被报毒。维护者检查了 0.41.2，称未发现被篡改的迹象，也未能复现；之后仍有新的反馈。",
          "本页的补充价值：把运行要求、数据流向、安装提醒和替代方案放在一处。"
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
          "**Codeg 可从 GitHub Releases 免费下载；我们读过的页面里没有发现付费方案。**"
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
            "如何获取": "[移动版发布页的 APK](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "评测版本：0.60.0，于 2026年12月25日发布在[发布页面](https://github.com/spacering-net/codeg/releases/tag/v0.60.0)，也是核查时最新的一次更新。App Store 上的手机应用版本为 2.1.1。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行它需要什么",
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
            "项目": "内存与磁盘",
            "资料说明": "读过的页面未给出最低要求"
          }
        ],
        note: "手机应用本身不运行智能体：文件、智能体工具和对话都留在运行 Codeg 的电脑上。Android 推送通知需要 Google Play 服务。"
      },
      features: {
        id: "key-features",
        title: "资料中确认的功能",
        content: [
          "**以下内容均来自 README 或文档，均未经测试。**"
        ],
        items: [
          "**任务委派。** 输入 @ 即可把子任务交给另一个智能体，并同时观察多个智能体运行。",
          "**无人值守待办。** 定时任务在独立的 Git worktree 中运行，改动由你审查。",
          "**内置工具。** 代码编辑器、差异对比、合并编辑器、终端，以及 GitHub、GitLab、Gitea 和 Forgejo 面板。",
          "**远程控制。** 通过 Telegram、飞书或微信机器人发起任务并批准权限请求。",
          "**语音输入。** 0.60.0 新增：下载 253 至 850 MB 的模型在本机识别，或使用你选择的云服务商。详见 [Voice Input](https://docs.codeg.app/zh/reference/settings/voice)。",
          "**电脑操控。** 预览功能，让智能体查看并操作你共享的窗口，[默认关闭](https://docs.codeg.app/zh/guide/computer-use)。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[隐私页面](https://docs.codeg.app/zh/reference/privacy)称对话、设置和项目数据都保存在你的机器上，没有分析或遥测。** 页面也列出了会外发的内容：智能体对模型服务商的调用、Git 与代码托管服务、应用打开时大约每两小时一次的更新检查，以及你主动触发的下载。",
          "保存密钥前请注意两点：模型服务商密钥和智能体环境变量以未加密形式存放在本地数据库中；删除对话只是隐藏，并非擦除。",
          "手机或浏览器的直连功能在开启前处于关闭状态。开启后默认监听所有网络接口，且使用明文 HTTP，项目建议在不可信网络中使用中继、HTTPS 或 VPN。若为智能体启用浏览器工具，默认共享级别允许它读取并操作内置浏览器中的页面。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是项目自身的说明。PromptQuorum 没有检查网络流量，也没有审计代码。"
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们无法核实的内容",
        items: [
          "**稳定性。** 版本发布非常频繁，PromptQuorum 一个也没有运行过。",
          "**杀毒报警。** 我们无法判断用户反映的检测是否为误报。",
          "**纯本地使用。** 我们没有测试 Codeg 配合同一台机器上的模型。",
          "**背后公司。** 未找到公司地址或法律声明，因此不显示国旗。"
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
        note: "请按自己的工作方式选择，并向各项目确认当前许可和平台。上述工具均未与 Codeg 做过对比测试。"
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
            a: "安装页面说明，从 0.56.0 或更早版本升级会迁移数据库；如果可能回退，请先复制数据目录。"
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
        content: "Codeg 更新活跃且免费，把众多编程智能体放进同一个界面，平台覆盖面广。它不提供自有模型，Windows 安装包未签名，还有用户反映杀毒软件报警。适合已经有智能体访问权限、并愿意在保存密钥前阅读隐私页面的开发者；如果你想要开箱即用的离线助手，它并不合适。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README 与代码仓库](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.zh-CN.md) - 功能、支持的智能体和许可。",
          "[v0.60.0 发布页](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - 版本、日期和安装包。",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-ar.webp",
    title: "مراجعة Codeg: وكلاء البرمجة تحضرهم أنت",
    seoTitle: "مراجعة Codeg: عليك إحضار وكلاء البرمجة والنماذج بنفسك",
    intro: "Codeg مساحة عمل مجانية ومفتوحة المصدر (Apache-2.0) تشغّل وكلاء برمجة مثل Claude Code وCodex وOpenCode جنبًا إلى جنب على الحاسوب أو على خادمك الخاص أو عبر Docker، مع تطبيقات للهاتف. لا تتضمن أي نموذج، فالوكلاء ووصولهم إلى النماذج مسؤوليتك. تعتمد هذه المراجعة على ملف README والتوثيق والشيفرة المصدرية وسجل المشكلات؛ ولم تثبّت PromptQuorum تطبيق Codeg ولم تختبره.",
    metaDescription: "Codeg مساحة عمل مجانية (Apache-2.0) لوكلاء البرمجة دون نموذج خاص. ما الذي يجب تثبيته، وما الذي يغادر جهازك، وحدوده المعروفة والبدائل.",
    twitterDescription: "مراجعة Codeg: مساحة عمل مجانية لعدة وكلاء برمجة دون نموذج مدمج. تحقق مما يجب أن توفره وما يرسله الوكلاء.",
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
    leadAnswerBlock: "**Codeg مساحة عمل مجانية لتشغيل عدة وكلاء برمجة معًا، وليس نموذج ذكاء اصطناعي.** **قبل أن يفعل أي شيء تحتاج إلى أداة وكيل واحدة على الأقل تعمل من سطر الأوامر، وإلى طريقة لدفع ثمن نموذجها أو استضافته.**",
    quickAnswerTop: {
      ar: {
        question: "هل Codeg تطبيق ذكاء اصطناعي محلي؟",
        answer: "جزئيًا. بحسب المشروع، تبقى مساحة العمل وجلساتك وبيانات مشاريعك على جهازك أو خادمك، لكن كل وكيل يرسل الأوامر النصية وسياق الشيفرة إلى مزود النموذج الذي أعددته له.",
        bullets: [
          "لا يأتي بنموذج خاص.",
          "مجاني بترخيص Apache-2.0.",
          "للحاسوب والخادم وDocker وiOS وAndroid."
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
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "الميزات في المصادر",
        anchor: "key-features"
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
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use"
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
          "الصيانة: صدر الإصدار 0.60.0 في 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الوكلاء: يذكر ملف README عشرين وكيلًا مدمجًا، ويمكن إضافة أي وكيل يدعم Agent Client Protocol.",
          "Windows: لا يحمل المثبّت شهادة Authenticode، لذا قد يحذّرك SmartScreen.",
          "القياس عن بعد: يقول المشروع إن التطبيق خالٍ من التحليلات والتتبع."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تثبّت PromptQuorum تطبيق Codeg ولم تشغّله ولم تقسه. ما يرد عن سلوكه مصدره وثائق المشروع وشيفرته."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Codeg",
        content: "**خطط للوكلاء أولًا: Codeg يديرهم، لكنه لا يمنحك وصولًا إلى أي نموذج.**",
        items: [
          "ليس نموذجًا: يقول [دليل التثبيت](https://docs.codeg.app/getting-started/installation) إنك تحتاج إلى أداة وكيل واحدة على الأقل من سطر الأوامر، وتحتاج الأدوات العاملة عبر npx إلى Node.js أيضًا.",
          "النماذج المحلية: تدرج [الشيفرة المصدرية](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx) Ollama وLM Studio مزوّدين للوكيل Cline، ولم نجد دليلًا لذلك في الصفحات التي قرأناها ولم نختبره.",
          "غير موقّع على Windows: يقول [دليل التثبيت](https://docs.codeg.app/getting-started/installation) إن إصدارات macOS موقّعة وموثّقة لدى Apple، بينما قد يُظهر مثبّت Windows عبارة «ناشر غير معروف».",
          "تحذيرات مضادات الفيروسات: يبلّغ مستخدمون في [مشكلة ما تزال مفتوحة](https://github.com/spacering-net/codeg/issues/1070) عن رصد تطبيق Windows منذ 0.41.2. فحص المشرف الإصدار 0.41.2 وقال إنه لم يجد علامة على العبث ولم يتمكن من إعادة الحالة، ثم توالت بلاغات أخرى.",
          "ما تضيفه هذه الصفحة: المتطلبات وتدفق البيانات وتحذيرات التثبيت والبدائل في مكان واحد."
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
          "**تنزيل Codeg مجاني من GitHub Releases، ولم نجد خطة مدفوعة في الصفحات التي قرأناها.**"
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
            "كيف تحصل عليه": "[ملف APK من إصدارات الهاتف](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "الإصدار المراجَع: 0.60.0، نُشر في 25 ديسمبر 2026 على [صفحة الإصدار](https://github.com/spacering-net/codeg/releases/tag/v0.60.0)، وهو أيضًا أحدث تحديث وقت التحقق. وعرض App Store الإصدار 2.1.1 من تطبيق الهاتف."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "ما الذي تحتاجه لتشغيله",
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
            "البند": "الذاكرة والمساحة",
            "ما تقوله المصادر": "لا حد أدنى في الصفحات المقروءة"
          }
        ],
        note: "تطبيق الهاتف لا يشغّل الوكلاء: تبقى الملفات والأدوات والمحادثات على الجهاز الذي يعمل عليه Codeg. وتتطلب إشعارات Android خدمات Google Play."
      },
      features: {
        id: "key-features",
        title: "ميزات تؤكدها المصادر",
        content: [
          "**كل البنود التالية من ملف README أو التوثيق، ولم يُختبر أي منها.**"
        ],
        items: [
          "**التفويض.** اكتب @ لإسناد مهمة فرعية إلى وكيل آخر ومتابعة عدة وكلاء بالتوازي.",
          "**مهام دون إشراف.** تعمل المهام المجدولة في أشجار عمل Git منفصلة، وتراجع التغييرات بنفسك.",
          "**أدوات مدمجة.** محرر شيفرة وعرض الفروقات ومحرر دمج وطرفيات ولوحة لمنصات GitHub وGitLab وGitea وForgejo.",
          "**التحكم عن بعد.** تبدأ روبوتات Telegram أو Lark أو WeChat المهام وتوافق على طلبات الأذونات.",
          "**الإدخال الصوتي.** جديد في 0.60.0: تعرّف على جهازك بنموذج تنزّله بحجم 253 إلى 850 MB، أو عبر مزود سحابي تختاره. انظر [Voice Input](https://docs.codeg.app/reference/settings/voice).",
          "**التحكم بالحاسوب.** ميزة تجريبية تتيح للوكيل رؤية النوافذ التي تشاركها وتشغيلها، وهي [متوقفة افتراضيًا](https://docs.codeg.app/guide/computer-use)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [صفحة الخصوصية](https://docs.codeg.app/reference/privacy) إن المحادثات والإعدادات وبيانات المشاريع تبقى على جهازك دون تحليلات أو قياس عن بعد.** وتسرد أيضًا ما يخرج منه: استدعاءات الوكلاء لمزودي النماذج، وخدمات Git والمستودعات، وفحص التحديثات نحو كل ساعتين أثناء فتح التطبيق، والتنزيلات التي تبدأها.",
          "اقرأ نقطتين قبل حفظ المفاتيح. تُحفظ مفاتيح مزودي النماذج ومتغيرات بيئة الوكلاء غير مشفرة في قاعدة بيانات محلية، وحذف المحادثة يخفيها ولا يمحوها.",
          "الوصول المباشر من الهاتف أو المتصفح متوقف حتى تشغّله. وعندها يستمع افتراضيًا على جميع واجهات الشبكة عبر HTTP غير مشفر، وينصح المشروع باستخدام مرحّل أو HTTPS أو VPN خارج الشبكة الموثوقة. وإذا فعّلت أدوات المتصفح لوكيل، يتيح له مستوى المشاركة الافتراضي قراءة صفحات المتصفح المدمج والتصرف فيها."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**الاستقرار.** تتوالى الإصدارات بسرعة ولم تشغّل PromptQuorum أيًا منها.",
          "**تحذيرات الفيروسات.** لم نستطع تحديد ما إذا كانت البلاغات إنذارات كاذبة.",
          "**الاستخدام المحلي الكامل.** لم نختبر Codeg مع نموذج على الجهاز نفسه.",
          "**الشركة المشغّلة.** لم نجد عنوانًا أو بيانات قانونية، لذا لا نعرض علم دولة."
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
        note: "اختر بحسب طريقة عملك وتحقق من الترخيص والمنصات لدى كل مشروع. لم يُختبر أي منها مقابل Codeg."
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
            a: "تذكر صفحة التثبيت أن الترقية من 0.56.0 أو أقدم تنقل قاعدة البيانات، فانسخ مجلد البيانات أولًا إن كنت قد تعود إلى الخلف."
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
        content: "Codeg وسيلة مجانية ونشطة التطوير لجمع وكلاء برمجة كثيرين خلف واجهة واحدة، مع تغطية واسعة للمنصات. لا يضيف نموذجًا خاصًا به، ومثبّت Windows غير موقّع، وقد أبلغ مستخدمون عن تحذيرات من مضادات الفيروسات. يناسب من لديه وصول إلى الوكلاء ويقرأ صفحة الخصوصية قبل حفظ المفاتيح؛ أما من يريد مساعدًا مكتفيًا يعمل دون اتصال فليس هذا ما يبحث عنه."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README والمستودع](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ar.md) - الميزات والوكلاء المدعومون والترخيص.",
          "[الإصدار v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - رقم الإصدار والتاريخ والمثبّتات.",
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
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/codeg-review-hero-ko.webp",
    title: "Codeg 리뷰: 코딩 에이전트는 직접 준비해야 합니다",
    seoTitle: "Codeg 리뷰: 에이전트와 모델은 직접 준비해야 합니다",
    intro: "Codeg는 Claude Code, Codex, OpenCode 같은 코딩 에이전트를 데스크톱, 자체 서버, Docker에서 나란히 실행하는 무료 오픈소스(Apache-2.0) 작업 공간이며 휴대전화 앱도 있습니다. 모델은 포함되어 있지 않으므로 에이전트와 모델 이용 수단은 사용자가 마련해야 합니다. 이 리뷰는 프로젝트의 README, 문서, 소스 코드, 이슈를 바탕으로 했으며 PromptQuorum은 Codeg를 설치하거나 시험하지 않았습니다.",
    metaDescription: "Codeg는 자체 모델이 없는 무료(Apache-2.0) 코딩 에이전트 작업 공간입니다. 설치할 것, 컴퓨터 밖으로 나가는 정보, 알려진 한계와 대안을 정리했습니다.",
    twitterDescription: "Codeg 리뷰: 여러 코딩 에이전트를 묶는 무료 작업 공간이며 모델은 없습니다. 직접 준비할 것과 에이전트가 보내는 내용을 확인하세요.",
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
    leadAnswerBlock: "**Codeg는 여러 코딩 에이전트를 함께 쓰는 무료 작업 공간이며 AI 모델이 아닙니다.** **사용하려면 최소 하나의 명령줄 에이전트 도구와 그 모델의 요금을 내거나 직접 구동할 수단이 필요합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Codeg는 로컬 AI 앱입니까?",
        answer: "일부만 그렇습니다. 프로젝트에 따르면 작업 공간, 세션, 프로젝트 데이터는 사용자의 컴퓨터나 서버에 남지만 각 에이전트는 설정한 모델 제공업체로 프롬프트와 코드 맥락을 보냅니다.",
        bullets: [
          "자체 모델이 없습니다.",
          "무료이며 Apache-2.0 라이선스입니다.",
          "데스크톱, 서버, Docker, iOS, Android를 지원합니다."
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
        label: "필요한 환경",
        anchor: "requirements"
      },
      {
        label: "자료로 확인한 기능",
        anchor: "key-features"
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
        label: "확인하지 못한 점",
        anchor: "who-should-not-use"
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
          "유지 관리: 0.60.0 버전이 2026년 12월 25일에 공개되어 방치 프로젝트 경고는 해당하지 않습니다.",
          "에이전트: README는 20개가 내장되어 있다고 하며 Agent Client Protocol을 지원하는 에이전트를 추가할 수 있습니다.",
          "Windows: 설치 프로그램에 Authenticode 인증서가 없어 SmartScreen이 경고할 수 있습니다.",
          "원격 측정: 프로젝트는 앱에 분석이나 추적 기능이 없다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Codeg를 설치, 실행, 측정하지 않았습니다. 동작에 관한 설명은 프로젝트 문서와 소스 코드에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Codeg 설치 전에 확인할 점",
        content: "**에이전트부터 계획하십시오. Codeg는 에이전트를 관리할 뿐 모델 이용 권한을 주지 않습니다.**",
        items: [
          "모델이 아닙니다: [설치 안내](https://docs.codeg.app/getting-started/installation)에 따르면 명령줄 에이전트 도구가 최소 하나 필요하며 npx 방식 도구에는 Node.js도 필요합니다.",
          "로컬 모델: [소스 코드](https://github.com/spacering-net/codeg/blob/main/src/components/settings/acp-agent-settings.tsx)에는 Cline 에이전트의 제공업체로 Ollama와 LM Studio가 있습니다. 읽은 페이지에서 설정 안내는 찾지 못했고 시험하지도 않았습니다.",
          "Windows 미서명: [설치 안내](https://docs.codeg.app/getting-started/installation)에 따르면 macOS 빌드는 서명과 공증을 마쳤지만 Windows 설치 프로그램에는 \"알 수 없는 게시자\" 알림이 뜰 수 있습니다.",
          "백신 경고: [아직 열려 있는 이슈](https://github.com/spacering-net/codeg/issues/1070)에 0.41.2부터 Windows 앱이 탐지된다는 사용자 보고가 있습니다. 유지 관리자는 0.41.2를 점검해 변조 흔적이 없다고 밝혔고 재현하지 못했습니다. 이후에도 보고가 이어졌습니다.",
          "이 페이지의 역할: 요구 사항, 데이터 흐름, 설치 경고, 대안을 한곳에 모았습니다."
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
          "**Codeg는 GitHub Releases에서 무료로 내려받습니다. 읽은 페이지에서 유료 요금제는 찾지 못했습니다.**"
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
            "받는 곳": "[모바일 릴리스의 APK](https://github.com/spacering-net/codeg/releases/tag/mobile-v2.3.0)"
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
        note: "검토한 버전은 0.60.0으로 2026년 12월 25일 [릴리스 페이지](https://github.com/spacering-net/codeg/releases/tag/v0.60.0)에 공개되었으며 확인 시점의 최신 업데이트입니다. App Store의 휴대전화 앱 버전은 2.1.1이었습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "실행에 필요한 것",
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
            "항목": "메모리와 저장 공간",
            "자료의 설명": "읽은 페이지에 최소 사양 없음"
          }
        ],
        note: "휴대전화 앱은 에이전트를 실행하지 않습니다. 파일, 도구, 대화는 Codeg가 실행 중인 컴퓨터에 남습니다. Android 알림에는 Google Play 서비스가 필요합니다."
      },
      features: {
        id: "key-features",
        title: "자료로 확인한 기능",
        content: [
          "**아래 항목은 모두 README나 문서에서 가져온 것이며 시험하지 않았습니다.**"
        ],
        items: [
          "**위임.** @를 입력해 하위 작업을 다른 에이전트에 맡기고 여러 에이전트를 동시에 지켜봅니다.",
          "**자동 실행 작업.** 예약 작업은 별도의 Git worktree에서 실행되고 변경 사항은 직접 검토합니다.",
          "**내장 도구.** 코드 편집기, diff, 병합 편집기, 터미널, GitHub·GitLab·Gitea·Forgejo 패널이 있습니다.",
          "**원격 제어.** Telegram, Lark, WeChat 봇으로 작업을 시작하고 권한 요청을 승인합니다.",
          "**음성 입력.** 0.60.0에서 추가되었습니다. 253~850 MB 모델을 받아 컴퓨터에서 인식하거나 원하는 클라우드 제공업체를 사용합니다. 소스 코드에 따르면 Cohere Transcribe 2 Nano와 Qwen3-ASR 모델이 한국어를 지원합니다. [Voice Input](https://docs.codeg.app/reference/settings/voice)을 참고하십시오.",
          "**컴퓨터 제어.** 공유한 창을 에이전트가 보고 조작하는 미리보기 기능이며 [기본값은 꺼짐](https://docs.codeg.app/guide/computer-use)입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 페이지](https://docs.codeg.app/reference/privacy)는 대화, 설정, 프로젝트 데이터가 사용자의 컴퓨터에 있고 분석이나 원격 측정이 없다고 설명합니다.** 밖으로 나가는 항목도 밝힙니다. 모델 제공업체를 향한 에이전트 호출, Git 및 저장소 서비스, 앱 실행 중 약 2시간마다의 업데이트 확인, 사용자가 시작한 다운로드입니다.",
          "키를 저장하기 전에 두 가지를 확인하십시오. 모델 제공업체 키와 에이전트 환경 변수는 로컬 데이터베이스에 암호화되지 않은 채 저장되며, 대화를 삭제하면 지워지지 않고 숨겨집니다.",
          "휴대전화나 브라우저의 직접 접속은 켜기 전까지 꺼져 있습니다. 켜면 기본적으로 모든 네트워크 인터페이스에서 평문 HTTP로 대기하므로, 신뢰할 수 없는 망에서는 릴레이, HTTPS, VPN을 권장합니다. 에이전트의 브라우저 도구를 켜면 기본 공유 수준에서 내장 브라우저의 페이지를 읽고 조작할 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 프로젝트 측의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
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
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 점",
        items: [
          "**안정성.** 릴리스가 매우 잦으며 PromptQuorum은 어느 것도 실행하지 않았습니다.",
          "**백신 경고.** 사용자가 보고한 탐지가 오탐인지 판단할 수 없었습니다.",
          "**완전 로컬 사용.** 같은 컴퓨터의 모델과 함께 쓰는 구성은 시험하지 않았습니다.",
          "**운영 회사.** 회사 주소나 법적 고지를 찾지 못해 국가 국기를 표시하지 않습니다."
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
        note: "작업 방식에 맞춰 선택하고 라이선스와 플랫폼은 각 프로젝트에서 확인하십시오. Codeg와 비교 시험한 도구는 없습니다."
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
            a: "설치 페이지에 따르면 0.56.0 이하에서 올리면 데이터베이스가 이전됩니다. 되돌릴 가능성이 있으면 데이터 폴더를 먼저 복사하십시오."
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
        content: "Codeg는 활발히 개발되는 무료 도구로, 여러 코딩 에이전트를 하나의 화면에 모으며 지원 플랫폼이 넓습니다. 자체 모델은 제공하지 않고 Windows 설치 프로그램은 서명되지 않았으며 백신 경고를 보고한 사용자도 있습니다. 이미 에이전트를 이용할 수 있고 키를 저장하기 전에 개인정보 페이지를 읽을 개발자에게 맞습니다. 그 자체로 완결된 오프라인 비서를 원한다면 적합하지 않습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README와 저장소](https://github.com/spacering-net/codeg/blob/main/docs/readme/README.ko.md) - 기능, 지원 에이전트, 라이선스.",
          "[릴리스 v0.60.0](https://github.com/spacering-net/codeg/releases/tag/v0.60.0) - 버전, 날짜, 설치 파일.",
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
  },
}
