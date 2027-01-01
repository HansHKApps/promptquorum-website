// Dodaios Review: free open-source desktop workspace that writes briefs for coding agents and runs them from one chat (Dodaios/Dodaios, formerly Personal Jarvis)
// Slug: dodaios-review
// Companion to: emdash-review, opencode-review, cline-review
// Sources (all read 2026-12-25, no hands-on testing): dodaios.ai (home, architecture, FAQ, compare, code signing, macOS first launch, privacy policy updated 2026-12-06, imprint updated 2026-10-02),
// github.com/Dodaios/Dodaios (README raw, Apache-2.0, Releases v7.3.1 published 2026-12-21). See docs/name-search-facts/dodaios.md.
// Free app, no prices stated, so no currency localisation. No founder badge. HQ: Germany (imprint and privacy policy name a German operator address).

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
    theme: "Coding Assistants",
    originalSource: "https://github.com/Dodaios/Dodaios",
    nugget: {
      angle: "one assistant briefs several coding agents and checks their diffs",
      fact: "Per the README, the assistant writes repo-grounded briefs for coding CLIs such as Claude Code and Codex, runs them in parallel on your own plans, keys or local models, and for delegated runs records the commit and diff before you merge.",
      sourceUrl: "https://github.com/Dodaios/Dodaios",
      readDate: "2027-01-01"
    },
    title: "Dodaios Review: Free App That Briefs Your Coding Agents",
    seoTitle: "Dodaios Review: Free App That Briefs Your Coding Agents",
    intro: "Dodaios is a free, open-source desktop app in which one assistant writes a repo-grounded brief for each of your coding agents, runs them side by side from one chat and reports back what changed. Per its [README](https://github.com/Dodaios/Dodaios), it works with your own plans, API keys or local Ollama models and needs no Dodaios account. It was called Personal Jarvis until October 2026. Version [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) of 29 December 2026 made asking for approval the default for new chats.",
    metaDescription: "Dodaios review: a free open-source app that writes briefs for Claude Code, Codex and other coding agents, runs them side by side and works with Ollama.",
    twitterDescription: "One assistant writes a brief for each coding agent, runs them side by side and reports back. Free, open source, with local Ollama support.",
    audience: "Developers who use several coding agents and need to know the requirements, the default permission mode and what leaves the computer.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Dodaios review",
    targetKeywords: [
      "dodaios",
      "dodaios review",
      "personal jarvis dodaios",
      "coding agent workspace",
      "run claude code and codex together",
      "dodaios ollama",
      "agentic ide open source"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios is a free, open-source desktop app for Windows, macOS and Linux in which one assistant writes a brief for each coding agent, runs agents such as Claude Code and Codex side by side and checks what they changed.** **It works with your own plans, keys or local Ollama models, and since version 7.4.1 a new chat asks before acting.**",
    quickAnswerTop: {
      en: {
        question: "Is Dodaios local and does it send telemetry?",
        answer: "Per the maker, chats, memory and settings stay as local files and the app contains no telemetry, analytics or crash uploads. Prompts still go to the model provider you pick, unless you use Ollama or another local server.",
        bullets: [
          "Needs 64-bit Windows, macOS or glibc Linux, Python 3.11 to 3.14 and Git; the installer fetches what is missing.",
          "The app is free under Apache-2.0; you pay your own model or agent provider.",
          "Since version 7.4.1 new chats ask before acting; older chats and voice or scheduled work can differ."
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
        label: "Before You Install Dodaios",
        anchor: "before-you-install"
      },
      {
        label: "What Is Dodaios?",
        anchor: "what-is-dodaios"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Dodaios",
        anchor: "setup-guide"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "Dodaios is a free, open-source desktop app that writes briefs for coding agents, runs them side by side in one workspace and checks what they report back."
          },
          {
            type: "plain-terms",
            text: "You describe what you want in plain words, Dodaios writes a separate task for each agent such as Claude Code or Codex, starts them in their own Git worktrees and tells you what each one changed."
          }
        ],
        items: [
          "Maintenance: version 7.4.1 was [released](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) on 29 December 2026 and the repository's last commit is dated 1 January 2027.",
          "Agents: ten built-in coding agents, including Claude Code, Codex and OpenCode, each started through its own official command-line tool where you sign in yourself.",
          "Licence: Apache-2.0; releases up to 1.6.0 and 5.7.0 stay MIT, per the site.",
          "Operator: the [imprint](https://dodaios.ai/imprint/) names a private operator in Germany; the site credits the Dodaios contributors."
        ],
        callouts: [
          {
            type: "note",
            text: "Everything here comes from the Dodaios site and its repository. PromptQuorum has not run Dodaios, so brief quality, speed and ease of use are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Dodaios",
        content: [
          "**Check the permission mode and the installer before you let agents work on a real repository.**"
        ],
        items: [
          "Permissions: the [safety guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) says a new chat starts in Ask before acting; up to version 7.4.0 it started in Bypass permissions, and an existing chat keeps its mode. Voice, scheduled work and missions have no permission pill: for App actions their default is Bypass, where nothing asks, until you change it under Settings > Trust and privacy > Without asking.",
          "Limit: the macOS disk images are not notarized by Apple and the Windows installer is not code-signed yet, so the systems warn on first launch ([code signing policy](https://dodaios.ai/code-signing/)).",
          "Be careful: the quick install is a one-line command that pipes a script from GitHub into your shell; the releases page also offers installers and checksums you can verify first.",
          "Alternatives: [Emdash](/power-local-llm/emdash-review), [OpenCode](/power-local-llm/opencode-review) or [Cline](/power-local-llm/cline-review), compared below."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "What Is Dodaios?",
        content: [
          "**Dodaios is a desktop workspace in which an assistant turns a loose request into a brief for each coding agent, starts the agents and reports back what they changed.** Per the [home page](https://dodaios.ai/), the briefs name what to change, what to leave alone and how to tell it is done, and the result is held against what the run left behind, such as whether the tests ran.",
          "The same app offers a grid of terminals, Git worktrees, a code review view tied to GitHub, voice with a local wake word, 17 plugins, 22 command-line tools and 24 skill files, according to the site. It runs on your computer or as a headless server with `dodaios serve`, and the maker says there is no Dodaios account and no paid tier. The project was called Personal Jarvis until October 2026."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Dodaios installs with one command or from the installers on its releases page; there is no store app.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "One command",
            "How to get it": "[Install instructions](https://dodaios.ai/), shell script for macOS and Linux, PowerShell script for Windows"
          },
          {
            Option: "Windows",
            "How to get it": "[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, not code-signed yet"
          },
          {
            Option: "Mac",
            "How to get it": "[Releases](https://github.com/Dodaios/Dodaios/releases), DMG for Apple Silicon and Intel, not notarized"
          },
          {
            Option: "Linux",
            "How to get it": "[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage and .deb"
          },
          {
            Option: "Website",
            "How to get it": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            Option: "Source code",
            "How to get it": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0"
          },
          {
            Option: "Phone",
            "How to get it": "No native app; a web app served by your computer or by dodaios serve"
          }
        ],
        note: "The latest release is [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), published on 29 December 2026, with a SHA-256 checksum list and build provenance. The site says Windows 11 holds the recorded live sign-off; macOS and Linux installers ship with every release."
      },
      setup: {
        id: "setup-guide",
        title: "How to Set Up Dodaios",
        content: [
          "**Install, connect one model and one coding tool, then start on a repository you trust, following the [README quick start](https://github.com/Dodaios/Dodaios#quick-start).**"
        ],
        numberedItems: [
          "Download an installer from the [releases page](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), or use the one-line script in the [README](https://github.com/Dodaios/Dodaios#install).",
          "Verify the file against the release's SHA-256 list, or with `gh attestation verify <file> -R Dodaios/Dodaios`, as the [installation guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md) describes.",
          "Launch Dodaios and, in first-run setup, add an API key, sign in to a coding CLI such as `claude` or `codex`, or pick a local Ollama model.",
          "Open a trusted repository, or click Try safe playground repo for a sample project with a failing test.",
          "For a first read-only run on your own code, choose Plan mode and ask for a bug trace or a branch review.",
          "Under Settings > Trust and privacy > Without asking, set the permission mode for App actions to Ask if voice or scheduled work should wait for you."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Dodaios needs a 64-bit system, Python and Git, plus at least one model or coding agent to connect.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "System",
            "What the sources say": "64-bit Windows, macOS (with Xcode Command Line Tools) or glibc-based Linux"
          },
          {
            Item: "Runtime",
            "What the sources say": "Python 3.11 to 3.14 and Git; the installer fetches a missing Python and offers to install Git"
          },
          {
            Item: "Models",
            "What the sources say": "An API key, a plan you sign in to, or local Ollama or an OpenAI-compatible local server"
          },
          {
            Item: "Coding agents",
            "What the sources say": "At least one agent CLI you sign in to yourself, such as Claude Code or Codex"
          },
          {
            Item: "Voice",
            "What the sources say": "Live calls need a realtime voice provider; the wake word and dictation can run locally"
          },
          {
            Item: "Internet",
            "What the sources say": "For providers, plugins and update checks; Ollama with local speech needs no cloud AI traffic"
          }
        ],
        note: "Hardware needs depend on the local model you choose; the sources state no minimum for Dodaios itself."
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        content: [
          "**Dodaios runs its assistant on Ollama or any local OpenAI-compatible server, per the [local AI guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md).**"
        ],
        items: [
          "**One click:** Use a free local model reads your GPU memory or RAM, installs Ollama if it is missing and downloads a fitting model.",
          "**Own server:** llama.cpp, vLLM, LM Studio, Hugging Face Transformers Serve and TGI are listed; a server on another computer is self-hosted, not offline.",
          "**Speech sizes:** the guide lists about 3 GB for Whisper, 490 MB for Parakeet and 340 MB for Piper; Parakeet and Piper need no GPU.",
          "**Limits:** voice calls use a realtime provider except the experimental Local voice entry, and coding CLIs keep calling their own providers."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**Dodaios combines written briefs, ten coding agents, a workspace and result checks in one app.**"
        ],
        items: [
          "**Briefs.** An assistant writes a separate brief per agent with context and completion criteria, and you can read each brief in the agent's thread.",
          "**Ten coding agents.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness and Devin, plus custom CLIs.",
          "**Workspace.** Threads and a four-pane terminal grid, one-click Git worktrees, SSH hosts and a code review view that sends reviews to GitHub when you press the button.",
          "**Checked results.** Reported work is compared with what the run left behind; a full verdict also reads the diff and the GitHub checks.",
          "**Local model option.** Ollama or a local OpenAI-compatible server (llama.cpp, vLLM, LM Studio and others) can serve the assistant, and dictation can use [offline speech recognition](https://github.com/Dodaios/Dodaios).",
          "**Plugins and safety gate.** 17 plugins, any MCP server, 22 command-line tools behind a four-tier gate with 113 refused patterns. The site says most plugins carry a Preview badge until live checks are recorded."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**These come from the project's README and are not a test result.**"
        ],
        items: [
          "**Delegate a change:** describe it by text or voice; the assistant looks up earlier project decisions and writes the brief with file paths and test commands.",
          "**Run two tasks at once:** start parallel coding threads and compare up to four side by side.",
          "**Review before merging:** for delegated runs Dodaios records the commit and diff, scans for weakened or removed checks and fetches GitHub check status.",
          "**Follow from your phone:** pair the mobile web app by QR code to approve commands and watch progress."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the [architecture page](https://dodaios.ai/architecture/), chats, Markdown memory, documents and settings live as local files, with no Dodaios account and no cloud sync.** Prompt context goes to the model provider you select, never to a Dodaios cloud server. API keys and tokens sit in the operating system keychain.",
          "Other network use: an update check against GitHub Releases, plugins and command-line tools talking to the services you connect, and a token broker at token.personaljarvis.ai on Cloudflare that handles sign-in for Google, Slack and Figma but, per the page, never sees chats or files. The page says the app contains zero telemetry, analytics or crash uploads. The [privacy policy](https://dodaios.ai/privacy/) covers the website, which sets no cookies."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. The imprint and privacy policy give an operator address in Germany."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting every chat to ask.** Older chats keep their mode, and voice and scheduled work have their own setting.",
          "**Assuming a delegated agent follows the chat's mode.** The [safety guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) says it uses the coding tool's own default, and the README says delegated threads open with full access until you lower it; check the thread's mode.",
          "**Treating Bypass as a light setting.** The safety guide says nothing asks there and only block rules stop a call; the README lists more exceptions, so do not rely on them.",
          "**Saving broad Always allow rules.** They remove confirmation for matching calls; review them under Without asking and revoke what you do not need.",
          "**Reading an approval as a safety net.** The safety guide says approving does not guarantee success or undo a completed effect.",
          "**Skipping checksum checks when macOS calls the app damaged.** The images are not notarized; verify the file first and follow the [installation guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers who already pay for Claude Code, Codex or similar** and want briefs, worktrees and results in one window.",
          "**People who want a local Ollama option** for the assistant while keeping cloud agents for coding.",
          "**Teams that review agent work on GitHub** and want a review view next to their inbox."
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
            Tool: "[Emdash](/power-local-llm/emdash-review)",
            "What it is": "Desktop workspace that runs coding agent CLIs in parallel",
            "Choose it when": "you want a code-only multi-agent workspace"
          },
          {
            Tool: "[OpenCode](/power-local-llm/opencode-review)",
            "What it is": "Open-source terminal coding agent",
            "Choose it when": "you want one agent in the terminal, with many providers"
          },
          {
            Tool: "[Cline](/power-local-llm/cline-review)",
            "What it is": "Open-source coding agent for editors",
            "Choose it when": "you work inside VS Code and prefer an editor extension"
          }
        ],
        note: "Check current price, licence and platforms on each project's own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Dodaios free?",
            a: "The app is free and open source under Apache-2.0, with no Dodaios account and no paid tier. You pay your own model or coding-agent provider, or use local Ollama models."
          },
          {
            q: "Does it pool or resell my AI subscriptions?",
            a: "According to the FAQ, no: Dodaios sells no model access and starts each tool's official command-line program, where you sign in yourself. Your use of each provider follows that provider's own terms."
          },
          {
            q: "Can it run fully offline?",
            a: "The assistant can: the [README](https://github.com/Dodaios/Dodaios) says a downloaded Ollama model plus local speech recognition works fully offline. Voice calls run on a realtime provider unless you use the experimental Local voice entry, and the coding agents you start still call their own providers."
          },
          {
            q: "Does a new chat ask before it acts?",
            a: "Yes, since version 7.4.1: a new chat starts in Ask before acting, per the [safety guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md). Chats created with 7.4.0 or earlier keep Bypass permissions, and voice, scheduled work and missions default to Bypass for App actions."
          },
          {
            q: "Is the installer signed?",
            a: "Not yet. The code signing policy says the Windows installer is unsigned and the macOS disk images are not notarized, so Windows SmartScreen and macOS Gatekeeper may warn on first launch."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Dodaios suits developers who already use coding agents and want one assistant to write the briefs, run agents side by side and check the diffs of delegated runs, with a local Ollama option for the assistant. Plan for an active beta: check the permission modes, especially for voice and scheduled work, verify the unsigned Windows installer or non-notarized macOS image before running it, and keep in mind that cloud coding agents send context to their providers."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dodaios repository](https://github.com/Dodaios/Dodaios), README, read 1 January 2027.",
          "[Release 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), 29 December 2026.",
          "[Safety and approvals](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), last reviewed 28 December 2026.",
          "[Local AI providers](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) and [installation guide](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[Dodaios site](https://dodaios.ai/) and [architecture page](https://dodaios.ai/architecture/); the architecture page still described the older Bypass default when read.",
          "[Code signing policy](https://dodaios.ai/code-signing/) and [privacy policy](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Emdash Review](/power-local-llm/emdash-review), a multi-agent coding workspace.",
          "[OpenCode Review](/power-local-llm/opencode-review), an open-source terminal coding agent.",
          "[Cline Review](/power-local-llm/cline-review), a coding agent for editors.",
          "[Local AI Software Directory](/directory), more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Dodaios Review: Free App That Briefs Your Coding Agents",
      description: "Dodaios review: a free open-source app that writes briefs for Claude Code, Codex and other coding agents, runs them side by side and works with Ollama.",
      url: "https://www.promptquorum.com/power-local-llm/dodaios-review",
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
        audienceType: "Developers who run several coding agents and want one workspace"
      },
      about: [
        {
          "@type": "Thing",
          name: "Dodaios"
        },
        {
          "@type": "Thing",
          name: "Coding agents"
        },
        {
          "@type": "Thing",
          name: "Agentic IDE"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/dodaios-review"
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
          name: "Dodaios Review",
          item: "https://www.promptquorum.com/power-local-llm/dodaios-review"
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
    theme: "Coding Assistants",
    title: "Dodaios Review: Gratis-App brieft Ihre Coding-Agenten",
    seoTitle: "Dodaios Review: Gratis-App brieft Ihre Coding-Agenten",
    intro: "Dodaios ist eine kostenlose, quelloffene Desktop-App, in der ein Assistent für jeden Ihrer Coding-Agenten einen Auftrag mit Bezug zum Repository schreibt, die Agenten aus einem Chat nebeneinander startet und berichtet, was sich geändert hat. Laut [README](https://github.com/Dodaios/Dodaios) arbeitet sie mit Ihren eigenen Tarifen, API-Schlüsseln oder lokalen Ollama-Modellen und braucht kein Dodaios-Konto. Bis Oktober 2026 hieß sie Personal Jarvis. Seit Version [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) vom 29. Dezember 2026 fragen neue Chats standardmäßig vor dem Handeln nach.",
    metaDescription: "Dodaios Review: kostenlose Open-Source-App, die Aufträge für Claude Code, Codex und weitere Agenten schreibt, sie parallel startet und Ollama nutzt.",
    twitterDescription: "Ein Assistent schreibt jedem Coding-Agenten einen Auftrag, startet sie parallel und berichtet. Kostenlos, quelloffen, mit lokalem Ollama.",
    audience: "Entwickler, die mehrere Coding-Agenten nutzen und Voraussetzungen, Standard-Berechtigungsmodus und Datenfluss kennen wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Dodaios Rezension",
    targetKeywords: [
      "dodaios",
      "dodaios rezension",
      "personal jarvis dodaios",
      "coding agent workspace",
      "claude code und codex zusammen nutzen",
      "dodaios ollama",
      "agentic ide open source"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios ist eine kostenlose, quelloffene Desktop-App für Windows, macOS und Linux, in der ein Assistent für jeden Coding-Agenten einen Auftrag schreibt, Agenten wie Claude Code und Codex nebeneinander startet und prüft, was sie geändert haben.** **Sie arbeitet mit eigenen Tarifen, Schlüsseln oder lokalen Ollama-Modellen, und seit Version 7.4.1 fragt ein neuer Chat vor dem Handeln nach.**",
    quickAnswerTop: {
      de: {
        question: "Ist Dodaios lokal und sendet es Telemetrie?",
        answer: "Laut Hersteller bleiben Chats, Gedächtnis und Einstellungen lokale Dateien, und die App enthält keine Telemetrie, Analysen oder Absturzberichte. Prompts gehen weiterhin an den gewählten Modellanbieter, außer Sie nutzen Ollama oder einen anderen lokalen Server.",
        bullets: [
          "Braucht 64-Bit-Windows, macOS oder glibc-Linux, Python 3.11 bis 3.14 und Git; der Installer holt Fehlendes nach.",
          "Die App ist kostenlos unter Apache-2.0; Sie zahlen Ihren eigenen Modell- oder Agentenanbieter.",
          "Seit Version 7.4.1 fragen neue Chats vor dem Handeln nach; ältere Chats sowie Sprache und geplante Aufgaben können abweichen."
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
        label: "Bevor Sie Dodaios installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Dodaios?",
        anchor: "what-is-dodaios"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Dodaios einrichten",
        anchor: "setup-guide"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Von den Quellen bestätigte Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "Dodaios ist eine kostenlose, quelloffene Desktop-App, die Aufträge für Coding-Agenten schreibt, sie nebeneinander in einem Arbeitsbereich startet und prüft, was sie zurückmelden."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben in einfachen Worten, was Sie wollen, Dodaios schreibt für jeden Agenten wie Claude Code oder Codex einen eigenen Auftrag, startet ihn in einem eigenen Git-Worktree und sagt Ihnen, was jeder geändert hat."
          }
        ],
        items: [
          "Pflege: Version 7.4.1 wurde am 29. Dezember 2026 [veröffentlicht](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1); der letzte Commit im Repository stammt vom 1. Januar 2027.",
          "Agenten: zehn eingebaute Coding-Agenten, darunter Claude Code, Codex und OpenCode, jeweils über das eigene offizielle Kommandozeilenwerkzeug, bei dem Sie sich selbst anmelden.",
          "Lizenz: Apache-2.0; Versionen bis 1.6.0 und 5.7.0 bleiben laut Website unter MIT.",
          "Betreiber: Das [Impressum](https://dodaios.ai/imprint/) nennt einen privaten Betreiber in Deutschland; die Website nennt die Dodaios-Mitwirkenden."
        ],
        callouts: [
          {
            type: "note",
            text: "Alles hier stammt von der Dodaios-Website und dem Repository. PromptQuorum hat Dodaios nicht ausgeführt, daher werden Qualität der Aufträge, Tempo und Bedienbarkeit nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Dodaios installieren",
        content: [
          "**Prüfen Sie Berechtigungsmodus und Installer, bevor Agenten an einem echten Repository arbeiten.**"
        ],
        items: [
          "Berechtigungen: Laut [Sicherheitsleitfaden](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) startet ein neuer Chat im Modus Ask before acting; bis Version 7.4.0 war es Bypass permissions, und ein bestehender Chat behält seinen Modus. Sprache, geplante Aufgaben und Missionen haben keinen Berechtigungsschalter: Für App-Aktionen ist dort Bypass voreingestellt, wo nichts nachfragt, bis Sie dies unter Settings > Trust and privacy > Without asking ändern.",
          "Einschränkung: Die macOS-Images sind nicht von Apple notarisiert und der Windows-Installer ist noch nicht codesigniert, daher warnen die Systeme beim ersten Start ([Code-Signing-Richtlinie](https://dodaios.ai/code-signing/)).",
          "Vorsicht: Die Schnellinstallation ist ein Einzeiler, der ein Skript von GitHub in Ihre Shell leitet; die Releases-Seite bietet auch Installer und Prüfsummen, die Sie vorher prüfen können.",
          "Alternativen: [Emdash](/de/power-local-llm/emdash-review), [OpenCode](/de/power-local-llm/opencode-review) oder [Cline](/de/power-local-llm/cline-review), unten verglichen."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "Was ist Dodaios?",
        content: [
          "**Dodaios ist ein Desktop-Arbeitsbereich, in dem ein Assistent aus einer losen Anfrage einen Auftrag für jeden Coding-Agenten macht, die Agenten startet und berichtet, was sie geändert haben.** Laut [Startseite](https://dodaios.ai/de/) nennen die Aufträge, was zu ändern ist, was unangetastet bleibt und woran man das Ergebnis erkennt; das Resultat wird mit dem verglichen, was der Lauf hinterlassen hat, etwa ob die Tests liefen.",
          "Dieselbe App bietet laut Website ein Terminal-Raster, Git-Worktrees, eine Code-Review-Ansicht mit GitHub-Anbindung, Sprache mit lokalem Weckwort, 17 Plugins, 22 Kommandozeilenwerkzeuge und 24 Skill-Dateien. Sie läuft auf Ihrem Rechner oder als Headless-Server mit `dodaios serve`; der Hersteller nennt kein Dodaios-Konto und keinen Bezahltarif. Bis Oktober 2026 hieß das Projekt Personal Jarvis."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Dodaios installieren Sie mit einem Befehl oder über die Installer auf der Releases-Seite; eine Store-App gibt es nicht.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Ein Befehl",
            "So bekommen Sie es": "[Installationsanleitung](https://dodaios.ai/de/), Shell-Skript für macOS und Linux, PowerShell-Skript für Windows"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, noch nicht codesigniert"
          },
          {
            Option: "Mac",
            "So bekommen Sie es": "[Releases](https://github.com/Dodaios/Dodaios/releases), DMG für Apple Silicon und Intel, nicht notarisiert"
          },
          {
            Option: "Linux",
            "So bekommen Sie es": "[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage und .deb"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[dodaios.ai](https://dodaios.ai/de/)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0"
          },
          {
            Option: "Handy",
            "So bekommen Sie es": "Keine native App; eine Web-App, die Ihr Rechner oder dodaios serve bereitstellt"
          }
        ],
        note: "Die neueste Version ist [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) vom 29. Dezember 2026, mit SHA-256-Prüfsummenliste und Build-Herkunftsnachweis. Laut Website liegt die dokumentierte Live-Abnahme für Windows 11 vor; Installer für macOS und Linux erscheinen mit jedem Release."
      },
      setup: {
        id: "setup-guide",
        title: "Dodaios einrichten",
        content: [
          "**Installieren, ein Modell und ein Coding-Werkzeug verbinden und dann mit einem vertrauenswürdigen Repository beginnen, wie im [Schnellstart der README](https://github.com/Dodaios/Dodaios#quick-start).**"
        ],
        numberedItems: [
          "Laden Sie einen Installer von der [Release-Seite](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) oder nutzen Sie das Ein-Zeilen-Skript aus der [README](https://github.com/Dodaios/Dodaios#install).",
          "Prüfen Sie die Datei gegen die SHA-256-Liste des Releases oder mit `gh attestation verify <file> -R Dodaios/Dodaios`, wie in der [Installationsanleitung](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md) beschrieben.",
          "Starten Sie Dodaios und hinterlegen Sie im Erststart einen API-Schlüssel, melden Sie sich bei einem Coding-CLI wie `claude` oder `codex` an oder wählen Sie ein lokales Ollama-Modell.",
          "Öffnen Sie ein vertrauenswürdiges Repository oder klicken Sie auf Try safe playground repo für ein Beispielprojekt mit fehlschlagendem Test.",
          "Für einen ersten reinen Lesedurchlauf am eigenen Code wählen Sie Plan und lassen einen Fehler nachverfolgen oder einen Branch prüfen.",
          "Stellen Sie unter Settings > Trust and privacy > Without asking den Modus für App-Aktionen auf Ask, wenn Sprache oder geplante Aufgaben auf Sie warten sollen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Dodaios braucht ein 64-Bit-System, Python und Git sowie mindestens ein Modell oder einen Coding-Agenten zum Verbinden.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "System",
            "Laut Quellen": "64-Bit-Windows, macOS (mit Xcode Command Line Tools) oder glibc-basiertes Linux"
          },
          {
            Punkt: "Laufzeit",
            "Laut Quellen": "Python 3.11 bis 3.14 und Git; der Installer holt fehlendes Python und bietet Git an"
          },
          {
            Punkt: "Modelle",
            "Laut Quellen": "Ein API-Schlüssel, ein Tarif mit Anmeldung oder lokales Ollama bzw. ein lokaler OpenAI-kompatibler Server"
          },
          {
            Punkt: "Coding-Agenten",
            "Laut Quellen": "Mindestens ein Agenten-CLI, bei dem Sie sich selbst anmelden, etwa Claude Code oder Codex"
          },
          {
            Punkt: "Sprache",
            "Laut Quellen": "Live-Anrufe brauchen einen Echtzeit-Sprachanbieter; Weckwort und Diktat können lokal laufen"
          },
          {
            Punkt: "Internet",
            "Laut Quellen": "Für Anbieter, Plugins und Update-Prüfung; Ollama mit lokaler Sprache braucht keinen Cloud-KI-Verkehr"
          }
        ],
        note: "Die Hardware-Anforderungen hängen vom gewählten lokalen Modell ab; die Quellen nennen für Dodaios selbst keine Mindestwerte."
      },
      localModels: {
        id: "local-model-support",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Dodaios betreibt seinen Assistenten laut [Leitfaden für lokale KI](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) mit Ollama oder einem lokalen OpenAI-kompatiblen Server.**"
        ],
        items: [
          "**Ein Klick:** Use a free local model liest GPU-Speicher oder RAM, installiert bei Bedarf Ollama und lädt ein passendes Modell.",
          "**Eigener Server:** llama.cpp, vLLM, LM Studio, Hugging Face Transformers Serve und TGI sind genannt; ein Server auf einem anderen Rechner ist selbst gehostet, nicht offline.",
          "**Sprachmodelle:** Der Leitfaden nennt rund 3 GB für Whisper, 490 MB für Parakeet und 340 MB für Piper; Parakeet und Piper brauchen keine GPU.",
          "**Grenzen:** Sprachanrufe nutzen außer beim experimentellen Local voice einen Echtzeitanbieter, und Coding-CLIs rufen weiter ihre Anbieter auf."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Dodaios vereint schriftliche Aufträge, zehn Coding-Agenten, einen Arbeitsbereich und Ergebnisprüfungen in einer App.**"
        ],
        items: [
          "**Aufträge.** Ein Assistent schreibt je Agent einen eigenen Auftrag mit Kontext und Abschlusskriterien; jeden Auftrag können Sie im Thread des Agenten lesen.",
          "**Zehn Coding-Agenten.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness und Devin sowie eigene CLIs.",
          "**Arbeitsbereich.** Threads und ein Terminal-Raster mit vier Feldern, Git-Worktrees per Klick, SSH-Hosts und eine Review-Ansicht, die Reviews erst nach Ihrem Klick an GitHub sendet.",
          "**Geprüfte Ergebnisse.** Gemeldete Arbeit wird mit dem verglichen, was der Lauf hinterlassen hat; ein volles Urteil liest zusätzlich den Diff und die GitHub-Checks.",
          "**Lokale Modelle.** Ollama oder ein lokaler OpenAI-kompatibler Server (llama.cpp, vLLM, LM Studio und andere) kann den Assistenten bedienen, und das Diktat kann [Offline-Spracherkennung](https://github.com/Dodaios/Dodaios) nutzen.",
          "**Plugins und Sicherheitsschranke.** 17 Plugins, beliebige MCP-Server, 22 Kommandozeilenwerkzeuge hinter einer vierstufigen Schranke mit 113 abgelehnten Mustern. Laut Website tragen die meisten Plugins ein Preview-Zeichen, bis Live-Prüfungen dokumentiert sind."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Die Beispiele stammen aus der README des Projekts und sind kein Testergebnis.**"
        ],
        items: [
          "**Änderung delegieren:** per Text oder Sprache beschreiben; der Assistent sucht frühere Projektentscheidungen und schreibt den Auftrag mit Dateipfaden und Testbefehlen.",
          "**Zwei Aufgaben zugleich:** parallele Coding-Threads starten und bis zu vier nebeneinander vergleichen.",
          "**Vor dem Mergen prüfen:** Bei delegierten Läufen hält Dodaios Commit und Diff fest, sucht abgeschwächte oder entfernte Prüfungen und holt den GitHub-Check-Status.",
          "**Vom Handy folgen:** die mobile Web-App per QR-Code koppeln, Befehle freigeben und den Fortschritt sehen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Architekturseite](https://dodaios.ai/architecture/) liegen Chats, Markdown-Gedächtnis, Dokumente und Einstellungen als lokale Dateien vor, ohne Dodaios-Konto und ohne Cloud-Sync.** Der Prompt-Kontext geht an den gewählten Modellanbieter, nie an einen Dodaios-Cloud-Server. API-Schlüssel und Token liegen im Schlüsselbund des Betriebssystems.",
          "Weiterer Netzwerkverkehr: eine Update-Prüfung bei GitHub Releases, Plugins und Kommandozeilenwerkzeuge, die mit Ihren verbundenen Diensten sprechen, sowie ein Token-Broker unter token.personaljarvis.ai bei Cloudflare, der die Anmeldung für Google, Slack und Figma abwickelt, laut Seite aber nie Chats oder Dateien sieht. Die Seite sagt, die App enthalte keinerlei Telemetrie, Analysen oder Absturz-Uploads. Die [Datenschutzerklärung](https://dodaios.ai/privacy/) betrifft die Website, die keine Cookies setzt."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Herstellers, keine Prüfergebnisse. Impressum und Datenschutzerklärung nennen eine Betreiberadresse in Deutschland."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Erwarten, dass jeder Chat nachfragt.** Ältere Chats behalten ihren Modus, und Sprache und geplante Aufgaben haben eine eigene Einstellung.",
          "**Annehmen, ein delegierter Agent folge dem Chat-Modus.** Laut [Sicherheitsleitfaden](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) gilt die Voreinstellung des Coding-Werkzeugs, laut README öffnen delegierte Threads mit Vollzugriff, bis Sie ihn senken; prüfen Sie den Modus im Thread.",
          "**Bypass als harmlose Einstellung sehen.** Laut Sicherheitsleitfaden fragt dort nichts nach und nur Blockregeln stoppen; die README nennt mehr Ausnahmen, verlassen Sie sich nicht darauf.",
          "**Breite Always-allow-Regeln speichern.** Sie entfernen die Rückfrage für passende Aufrufe; prüfen Sie sie unter Without asking und widerrufen Sie Überflüssiges.",
          "**Eine Freigabe als Sicherheitsnetz lesen.** Laut Leitfaden garantiert sie keinen Erfolg und macht eine ausgeführte Wirkung nicht rückgängig.",
          "**Die Prüfsumme überspringen, wenn macOS die App als beschädigt meldet.** Die Images sind nicht notarisiert; prüfen Sie zuerst die Datei und folgen Sie der [Installationsanleitung](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Entwickler, die bereits Claude Code, Codex oder Ähnliches bezahlen** und Aufträge, Worktrees und Ergebnisse in einem Fenster wollen.",
          "**Menschen, die für den Assistenten eine lokale Ollama-Option wünschen** und Cloud-Agenten fürs Programmieren behalten.",
          "**Teams, die Agentenarbeit auf GitHub prüfen** und eine Review-Ansicht neben dem Posteingang möchten."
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
            Werkzeug: "[Emdash](/de/power-local-llm/emdash-review)",
            "Was es ist": "Desktop-Arbeitsbereich, der Coding-Agenten-CLIs parallel startet",
            "Wählen Sie es, wenn": "Sie einen reinen Multi-Agenten-Arbeitsbereich für Code wollen"
          },
          {
            Werkzeug: "[OpenCode](/de/power-local-llm/opencode-review)",
            "Was es ist": "Quelloffener Coding-Agent fürs Terminal",
            "Wählen Sie es, wenn": "Sie einen Agenten im Terminal mit vielen Anbietern wollen"
          },
          {
            Werkzeug: "[Cline](/de/power-local-llm/cline-review)",
            "Was es ist": "Quelloffener Coding-Agent für Editoren",
            "Wählen Sie es, wenn": "Sie in VS Code arbeiten und eine Editor-Erweiterung bevorzugen"
          }
        ],
        note: "Prüfen Sie aktuellen Preis, Lizenz und Plattformen jeweils auf der Seite des Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Dodaios kostenlos?",
            a: "Die App ist kostenlos und quelloffen unter Apache-2.0, ohne Dodaios-Konto und ohne Bezahltarif. Sie zahlen Ihren eigenen Modell- oder Coding-Agenten-Anbieter oder nutzen lokale Ollama-Modelle."
          },
          {
            q: "Bündelt oder verkauft es meine KI-Abos weiter?",
            a: "Laut FAQ nein: Dodaios verkauft keinen Modellzugang und startet das offizielle Kommandozeilenprogramm jedes Werkzeugs, bei dem Sie sich selbst anmelden. Ihre Nutzung folgt den Bedingungen des jeweiligen Anbieters."
          },
          {
            q: "Läuft es komplett offline?",
            a: "Der Assistent ja: Laut [README](https://github.com/Dodaios/Dodaios) funktioniert ein heruntergeladenes Ollama-Modell mit lokaler Spracherkennung vollständig offline. Sprachanrufe laufen über einen Echtzeitanbieter, außer Sie nutzen den experimentellen Eintrag Local voice, und die gestarteten Coding-Agenten rufen weiterhin ihre eigenen Anbieter auf."
          },
          {
            q: "Fragt ein neuer Chat vor dem Handeln nach?",
            a: "Ja, seit Version 7.4.1: Laut [Sicherheitsleitfaden](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) startet ein neuer Chat mit Ask before acting. Chats aus 7.4.0 oder früher behalten Bypass permissions, und Sprache, geplante Aufgaben und Missionen sind für App-Aktionen auf Bypass voreingestellt."
          },
          {
            q: "Ist der Installer signiert?",
            a: "Noch nicht. Die Code-Signing-Richtlinie sagt, der Windows-Installer sei unsigniert und die macOS-Images nicht notarisiert, sodass Windows SmartScreen und macOS Gatekeeper beim ersten Start warnen können."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Dodaios passt zu Entwicklern, die bereits Coding-Agenten nutzen und wollen, dass ein Assistent die Aufträge schreibt, Agenten parallel startet und die Diffs delegierter Läufe prüft, mit lokaler Ollama-Option für den Assistenten. Rechnen Sie mit einer aktiven Beta: Prüfen Sie die Berechtigungsmodi, vor allem für Sprache und geplante Aufgaben, kontrollieren Sie den unsignierten Windows-Installer oder das nicht notarisierte macOS-Image vor dem Start und beachten Sie, dass Cloud-Agenten Kontext an ihre Anbieter senden."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Dodaios-Repository](https://github.com/Dodaios/Dodaios), README, gelesen am 1. Januar 2027.",
          "[Release 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), 29. Dezember 2026.",
          "[Sicherheit und Freigaben](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), zuletzt geprüft am 28. Dezember 2026.",
          "[Lokale KI-Anbieter](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) und [Installationsanleitung](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[Dodaios-Website](https://dodaios.ai/de/) und [Architekturseite](https://dodaios.ai/architecture/); die Architekturseite beschrieb beim Lesen noch die ältere Bypass-Voreinstellung.",
          "[Code-Signing-Richtlinie](https://dodaios.ai/code-signing/) und [Datenschutzerklärung](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Emdash Rezension](/de/power-local-llm/emdash-review), ein Multi-Agenten-Arbeitsbereich für Code.",
          "[OpenCode Rezension](/de/power-local-llm/opencode-review), ein quelloffener Coding-Agent fürs Terminal.",
          "[Cline Rezension](/de/power-local-llm/cline-review), ein Coding-Agent für Editoren.",
          "[Verzeichnis lokaler KI-Software](/de/directory), weitere lokale KI-Werkzeuge."
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Dodaios Reseña: app gratis que dirige agentes de código",
    seoTitle: "Dodaios Reseña: app gratis que dirige agentes de código",
    intro: "Dodaios es una app de escritorio gratuita y de código abierto en la que un asistente escribe para cada agente de código un encargo basado en el repositorio, los ejecuta en paralelo desde un chat e informa de lo que cambiaron. Según su [README](https://github.com/Dodaios/Dodaios), funciona con sus planes, claves API o modelos locales de Ollama y no requiere cuenta de Dodaios. Hasta octubre de 2026 se llamaba Personal Jarvis. Desde la versión [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), del 29 de diciembre de 2026, los chats nuevos piden aprobación por defecto.",
    metaDescription: "Reseña de Dodaios: app gratis y de código abierto que escribe encargos para Claude Code, Codex y otros agentes, los ejecuta en paralelo y usa Ollama.",
    twitterDescription: "Un asistente escribe un encargo para cada agente de código, los ejecuta en paralelo e informa. Gratis, de código abierto y con Ollama local.",
    audience: "Desarrolladores que usan varios agentes de programación y necesitan conocer los requisitos, el modo de permisos por defecto y lo que sale del equipo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Dodaios",
    targetKeywords: [
      "dodaios",
      "reseña dodaios",
      "personal jarvis dodaios",
      "espacio de trabajo agentes de código",
      "usar claude code y codex juntos",
      "dodaios ollama",
      "ide agéntico código abierto"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios es una app de escritorio gratuita y de código abierto para Windows, macOS y Linux en la que un asistente escribe un encargo para cada agente de código, ejecuta en paralelo agentes como Claude Code y Codex y comprueba lo que cambiaron.** **Funciona con sus planes, claves o modelos locales de Ollama, y desde la versión 7.4.1 un chat nuevo pregunta antes de actuar.**",
    quickAnswerTop: {
      es: {
        question: "¿Dodaios es local y envía telemetría?",
        answer: "Según el creador, los chats, la memoria y los ajustes siguen siendo archivos locales y la app no contiene telemetría, analítica ni envíos de fallos. Los prompts siguen yendo al proveedor de modelos que elijas, salvo que uses Ollama u otro servidor local.",
        bullets: [
          "Necesita Windows, macOS o Linux con glibc de 64 bits, Python 3.11 a 3.14 y Git; el instalador obtiene lo que falte.",
          "La app es gratuita bajo Apache-2.0; pagas a tu propio proveedor de modelos o agentes.",
          "Desde la versión 7.4.1 los chats nuevos preguntan antes de actuar; los chats antiguos, la voz y las tareas programadas pueden diferir."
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
        label: "Antes de instalar Dodaios",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Dodaios?",
        anchor: "what-is-dodaios"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Dodaios",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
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
            text: "Dodaios es una app de escritorio gratuita y de código abierto que redacta encargos para agentes de programación, los ejecuta en paralelo en un mismo espacio de trabajo y revisa lo que informan."
          },
          {
            type: "plain-terms",
            text: "Describes lo que quieres con palabras sencillas, Dodaios escribe un encargo aparte para cada agente, como Claude Code o Codex, los lanza en su propio worktree de Git y te dice qué cambió cada uno."
          }
        ],
        items: [
          "Mantenimiento: la versión 7.4.1 se [publicó](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) el 29 de diciembre de 2026 y el último commit del repositorio es del 1 de enero de 2027.",
          "Agentes: diez agentes de programación integrados, entre ellos Claude Code, Codex y OpenCode, cada uno a través de su propia herramienta oficial de línea de comandos en la que inicias sesión tú.",
          "Licencia: Apache-2.0; las versiones hasta 1.6.0 y la 5.7.0 siguen bajo MIT, según el sitio.",
          "Operador: el [aviso legal](https://dodaios.ai/imprint/) nombra a un operador particular en Alemania; el sitio cita a los colaboradores de Dodaios."
        ],
        callouts: [
          {
            type: "note",
            text: "Todo lo de aquí viene del sitio de Dodaios y de su repositorio. PromptQuorum no ha ejecutado Dodaios, así que no se valoran la calidad de los encargos, la velocidad ni la facilidad de uso."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Dodaios",
        content: [
          "**Revise el modo de permisos y el instalador antes de dejar que los agentes trabajen en un repositorio real.**"
        ],
        items: [
          "Permisos: según la [guía de seguridad](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), un chat nuevo empieza en Ask before acting; hasta la versión 7.4.0 empezaba en Bypass permissions, y un chat existente conserva su modo. La voz, las tareas programadas y las misiones no tienen selector de permisos: para las acciones en aplicaciones su valor por defecto es Bypass, donde nada pregunta, hasta que lo cambie en Settings > Trust and privacy > Without asking.",
          "Límite: las imágenes de macOS no están notarizadas por Apple y el instalador de Windows aún no está firmado, así que los sistemas avisan al primer arranque ([política de firma de código](https://dodaios.ai/code-signing/)).",
          "Ten cuidado: la instalación rápida es un comando de una línea que pasa un script de GitHub a tu shell; la página de versiones también ofrece instaladores y sumas de comprobación que puedes verificar antes.",
          "Alternativas: [Emdash](/es/power-local-llm/emdash-review), [OpenCode](/es/power-local-llm/opencode-review) o [Cline](/es/power-local-llm/cline-review), comparadas abajo."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "¿Qué es Dodaios?",
        content: [
          "**Dodaios es un espacio de trabajo de escritorio en el que un asistente convierte una petición vaga en un encargo para cada agente de programación, lanza los agentes e informa de lo que cambiaron.** Según la [página de inicio](https://dodaios.ai/), los encargos indican qué cambiar, qué dejar intacto y cómo saber que está hecho, y el resultado se contrasta con lo que dejó la ejecución, por ejemplo si las pruebas se ejecutaron.",
          "La misma app ofrece, según el sitio, una cuadrícula de terminales, worktrees de Git, una vista de revisión de código conectada a GitHub, voz con palabra de activación local, 17 plugins, 22 herramientas de línea de comandos y 24 archivos de skills. Funciona en tu equipo o como servidor sin interfaz con `dodaios serve`, y el creador dice que no hay cuenta de Dodaios ni plan de pago. El proyecto se llamó Personal Jarvis hasta octubre de 2026."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Dodaios se instala con un comando o desde los instaladores de su página de versiones; no hay app de tienda.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Un comando",
            "Cómo obtenerlo": "[Instrucciones de instalación](https://dodaios.ai/), script de shell para macOS y Linux, script de PowerShell para Windows"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, aún sin firma de código"
          },
          {
            "Opción": "Mac",
            "Cómo obtenerlo": "[Releases](https://github.com/Dodaios/Dodaios/releases), DMG para Apple Silicon e Intel, sin notarizar"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage y .deb"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "Sin app nativa; una app web servida por tu equipo o por dodaios serve"
          }
        ],
        note: "La última versión es la [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), del 29 de diciembre de 2026, con lista de sumas SHA-256 y prueba de procedencia. El sitio dice que la validación en vivo registrada es la de Windows 11; los instaladores de macOS y Linux salen con cada versión."
      },
      setup: {
        id: "setup-guide",
        title: "Cómo configurar Dodaios",
        content: [
          "**Instale, conecte un modelo y una herramienta de código y empiece en un repositorio de confianza, como en el [inicio rápido del README](https://github.com/Dodaios/Dodaios#quick-start).**"
        ],
        numberedItems: [
          "Descargue un instalador de la [página de versiones](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) o use el script de una línea del [README](https://github.com/Dodaios/Dodaios#install).",
          "Verifique el archivo con la lista SHA-256 de la versión o con `gh attestation verify <file> -R Dodaios/Dodaios`, como describe la [guía de instalación](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "Abra Dodaios y, en la primera configuración, añada una clave API, inicie sesión en un CLI de código como `claude` o `codex`, o elija un modelo local de Ollama.",
          "Abra un repositorio de confianza o pulse Try safe playground repo para un proyecto de ejemplo con una prueba que falla.",
          "Para una primera pasada de solo lectura en su código, elija el modo Plan y pida rastrear un error o revisar una rama.",
          "En Settings > Trust and privacy > Without asking, ponga en Ask el modo de las acciones en aplicaciones si quiere que la voz y las tareas programadas le esperen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Dodaios necesita un sistema de 64 bits, Python y Git, y al menos un modelo o agente de programación que conectar.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema",
            "Según las fuentes": "Windows de 64 bits, macOS (con Xcode Command Line Tools) o Linux con glibc"
          },
          {
            Elemento: "Entorno",
            "Según las fuentes": "Python 3.11 a 3.14 y Git; el instalador obtiene Python si falta y ofrece instalar Git"
          },
          {
            Elemento: "Modelos",
            "Según las fuentes": "Una clave de API, un plan en el que inicias sesión, u Ollama local o un servidor local compatible con OpenAI"
          },
          {
            Elemento: "Agentes",
            "Según las fuentes": "Al menos una CLI de agente en la que inicies sesión tú, como Claude Code o Codex"
          },
          {
            Elemento: "Voz",
            "Según las fuentes": "Las llamadas en vivo necesitan un proveedor de voz en tiempo real; la palabra de activación y el dictado pueden ser locales"
          },
          {
            Elemento: "Internet",
            "Según las fuentes": "Para proveedores, plugins y comprobación de actualizaciones; Ollama con voz local no necesita tráfico de IA en la nube"
          }
        ],
        note: "Los requisitos de hardware dependen del modelo local que elijas; las fuentes no indican un mínimo para Dodaios en sí."
      },
      localModels: {
        id: "local-model-support",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Dodaios ejecuta su asistente con Ollama o un servidor local compatible con OpenAI, según la [guía de IA local](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md).**"
        ],
        items: [
          "**Un clic:** Use a free local model lee la memoria de la GPU o la RAM, instala Ollama si falta y descarga un modelo adecuado.",
          "**Servidor propio:** se citan llama.cpp, vLLM, LM Studio, Hugging Face Transformers Serve y TGI; un servidor en otro equipo es autoalojado, no sin conexión.",
          "**Tamaños de voz:** la guía indica unos 3 GB para Whisper, 490 MB para Parakeet y 340 MB para Piper; Parakeet y Piper no requieren GPU.",
          "**Límites:** las llamadas de voz usan un proveedor en tiempo real salvo Local voice (experimental), y los CLI de código siguen llamando a sus proveedores."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Dodaios reúne encargos escritos, diez agentes de código, un espacio de trabajo y comprobaciones de resultados.**"
        ],
        items: [
          "**Encargos.** Un asistente escribe un encargo por agente con contexto y criterios de finalización, y puedes leer cada encargo en el hilo del agente.",
          "**Diez agentes de programación.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness y Devin, además de CLI personalizadas.",
          "**Espacio de trabajo.** Hilos y una cuadrícula de cuatro terminales, worktrees de Git con un clic, hosts SSH y una vista de revisión que envía las revisiones a GitHub cuando pulsas el botón.",
          "**Resultados comprobados.** El trabajo informado se contrasta con lo que dejó la ejecución; un veredicto completo lee además el diff y las comprobaciones de GitHub.",
          "**Modelos locales.** Ollama o un servidor local compatible con OpenAI (llama.cpp, vLLM, LM Studio y otros) puede atender al asistente, y el dictado puede usar [reconocimiento de voz sin conexión](https://github.com/Dodaios/Dodaios).",
          "**Plugins y barrera de seguridad.** 17 plugins, cualquier servidor MCP y 22 herramientas de línea de comandos tras una barrera de cuatro niveles con 113 patrones rechazados. El sitio dice que la mayoría de los plugins llevan la etiqueta Preview hasta que se registran comprobaciones reales."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Proceden del README del proyecto y no son resultados de una prueba.**"
        ],
        items: [
          "**Delegar un cambio:** descríbalo por texto o voz; el asistente consulta decisiones anteriores y escribe el encargo con rutas de archivos y comandos de prueba.",
          "**Dos tareas a la vez:** inicie hilos de código en paralelo y compare hasta cuatro uno junto a otro.",
          "**Revisar antes de fusionar:** en las ejecuciones delegadas Dodaios registra el commit y el diff, busca comprobaciones debilitadas o eliminadas y consulta el estado de GitHub.",
          "**Seguir desde el móvil:** vincule la app web móvil con un código QR para aprobar comandos y ver el avance."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la [página de arquitectura](https://dodaios.ai/architecture/), los chats, la memoria en Markdown, los documentos y los ajustes viven como archivos locales, sin cuenta de Dodaios ni sincronización en la nube.** El contexto del prompt va al proveedor de modelos que eliges, nunca a un servidor en la nube de Dodaios. Las claves de API y los tokens están en el llavero del sistema operativo.",
          "Otro uso de red: una comprobación de actualizaciones en GitHub Releases, plugins y herramientas de línea de comandos que hablan con los servicios que conectes, y un intermediario de tokens en token.personaljarvis.ai, en Cloudflare, que gestiona el inicio de sesión de Google, Slack y Figma pero, según la página, nunca ve chats ni archivos. La página dice que la app no contiene telemetría, analítica ni envíos de fallos. La [política de privacidad](https://dodaios.ai/privacy/) cubre el sitio web, que no usa cookies."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del creador, no resultados de una auditoría. El aviso legal y la política de privacidad dan una dirección de operador en Alemania."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar que todos los chats pregunten.** Los chats antiguos conservan su modo, y la voz y las tareas programadas tienen su propio ajuste.",
          "**Suponer que un agente delegado sigue el modo del chat.** Según la [guía de seguridad](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) usa el valor por defecto de la herramienta de código, y según el README los hilos delegados se abren con acceso total hasta que lo baje; revise el modo del hilo.",
          "**Tomar Bypass como un ajuste menor.** Según la guía de seguridad nada pregunta y solo las reglas de bloqueo detienen; el README cita más excepciones, no dependa de ellas.",
          "**Guardar reglas Always allow amplias.** Quitan la confirmación para las llamadas que coincidan; revíselas en Without asking y revoque las innecesarias.",
          "**Ver la aprobación como red de seguridad.** La guía dice que no garantiza el éxito ni deshace un efecto ya ocurrido.",
          "**Saltarse la verificación cuando macOS dice que la app está dañada.** Las imágenes no están notarizadas; verifique primero el archivo y siga la [guía de instalación](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores que ya pagan Claude Code, Codex o similares** y quieren encargos, worktrees y resultados en una sola ventana.",
          "**Quienes quieren una opción local con Ollama** para el asistente y mantener agentes en la nube para programar.",
          "**Equipos que revisan el trabajo de los agentes en GitHub** y quieren una vista de revisión junto a su bandeja."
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
            Herramienta: "[Emdash](/es/power-local-llm/emdash-review)",
            "Qué es": "Espacio de escritorio que ejecuta CLI de agentes de programación en paralelo",
            "Elígela cuando": "quieres un espacio multiagente solo para código"
          },
          {
            Herramienta: "[OpenCode](/es/power-local-llm/opencode-review)",
            "Qué es": "Agente de programación de código abierto para la terminal",
            "Elígela cuando": "quieres un agente en la terminal con muchos proveedores"
          },
          {
            Herramienta: "[Cline](/es/power-local-llm/cline-review)",
            "Qué es": "Agente de programación de código abierto para editores",
            "Elígela cuando": "trabajas en VS Code y prefieres una extensión del editor"
          }
        ],
        note: "Consulte el precio, la licencia y las plataformas actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Dodaios es gratis?",
            a: "La app es gratuita y de código abierto bajo Apache-2.0, sin cuenta de Dodaios ni plan de pago. Pagas a tu propio proveedor de modelos o de agentes de programación, o usas modelos locales de Ollama."
          },
          {
            q: "¿Agrupa o revende mis suscripciones de IA?",
            a: "Según las preguntas frecuentes, no: Dodaios no vende acceso a modelos y lanza el programa oficial de línea de comandos de cada herramienta, donde inicias sesión tú. Tu uso sigue las condiciones de cada proveedor."
          },
          {
            q: "¿Funciona totalmente sin conexión?",
            a: "El asistente sí: según el [README](https://github.com/Dodaios/Dodaios), un modelo de Ollama descargado con reconocimiento de voz local funciona totalmente sin conexión. Las llamadas de voz usan un proveedor en tiempo real salvo con la entrada experimental Local voice, y los agentes de código que inicie siguen llamando a sus propios proveedores."
          },
          {
            q: "¿Un chat nuevo pregunta antes de actuar?",
            a: "Sí, desde la versión 7.4.1: según la [guía de seguridad](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), un chat nuevo empieza en Ask before acting. Los chats creados con 7.4.0 o antes conservan Bypass permissions, y la voz, las tareas programadas y las misiones usan Bypass por defecto para las acciones en aplicaciones."
          },
          {
            q: "¿El instalador está firmado?",
            a: "Todavía no. La política de firma de código dice que el instalador de Windows no está firmado y las imágenes de macOS no están notarizadas, así que Windows SmartScreen y Gatekeeper de macOS pueden avisar al primer arranque."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Dodaios conviene a desarrolladores que ya usan agentes de código y quieren que un asistente escriba los encargos, ejecute los agentes en paralelo y revise los diffs de lo delegado, con Ollama como opción local para el asistente. Cuente con una beta activa: revise los modos de permisos, sobre todo para voz y tareas programadas, verifique el instalador de Windows sin firma o la imagen de macOS sin notarizar antes de ejecutarlo y recuerde que los agentes en la nube envían contexto a sus proveedores."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio de Dodaios](https://github.com/Dodaios/Dodaios), README, leído el 1 de enero de 2027.",
          "[Versión 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), 29 de diciembre de 2026.",
          "[Seguridad y aprobaciones](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), revisado el 28 de diciembre de 2026.",
          "[Proveedores de IA local](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) y [guía de instalación](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[Sitio de Dodaios](https://dodaios.ai/) y [página de arquitectura](https://dodaios.ai/architecture/); esta aún describía el antiguo valor Bypass al leerla.",
          "[Política de firma de código](https://dodaios.ai/code-signing/) y [política de privacidad](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Emdash](/es/power-local-llm/emdash-review), un espacio multiagente de programación.",
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review), un agente de programación de código abierto para la terminal.",
          "[Reseña de Cline](/es/power-local-llm/cline-review), un agente de programación para editores.",
          "[Directorio de software de IA local](/es/directory), más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Dodaios Avis : l’appli gratuite qui briefe vos agents",
    seoTitle: "Dodaios Avis : l’appli gratuite qui briefe vos agents",
    intro: "Dodaios est une application de bureau gratuite et open source dans laquelle un assistant rédige, pour chacun de vos agents de code, une consigne ancrée dans le dépôt, les lance côte à côte depuis un chat et rapporte ce qui a changé. Selon son [README](https://github.com/Dodaios/Dodaios), elle fonctionne avec vos abonnements, vos clés API ou des modèles Ollama locaux, sans compte Dodaios. Elle s’appelait Personal Jarvis jusqu’en octobre 2026. Depuis la version [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) du 29 décembre 2026, un nouveau chat demande l’approbation par défaut.",
    metaDescription: "Avis Dodaios : appli gratuite et open source qui rédige les consignes de Claude Code, Codex et d’autres agents, les lance en parallèle, avec Ollama.",
    twitterDescription: "Un assistant rédige une consigne par agent de code, les lance en parallèle et rend compte. Gratuit, open source, avec Ollama en local.",
    audience: "Développeurs qui utilisent plusieurs agents de code et veulent connaître la configuration requise, le mode d'autorisation par défaut et ce qui quitte l'ordinateur.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Dodaios",
    targetKeywords: [
      "dodaios",
      "avis dodaios",
      "personal jarvis dodaios",
      "espace de travail agents de code",
      "utiliser claude code et codex ensemble",
      "dodaios ollama",
      "ide agentique open source"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios est une application de bureau gratuite et open source pour Windows, macOS et Linux : un assistant rédige une consigne pour chaque agent de code, lance côte à côte des agents comme Claude Code et Codex et vérifie ce qu’ils ont modifié.** **Elle fonctionne avec vos abonnements, vos clés ou des modèles Ollama locaux, et depuis la version 7.4.1 un nouveau chat demande avant d’agir.**",
    quickAnswerTop: {
      fr: {
        question: "Dodaios est-il local et envoie-t-il de la télémétrie ?",
        answer: "Selon le créateur, les conversations, la mémoire et les réglages restent des fichiers locaux et l'application ne contient ni télémétrie, ni analyse, ni envoi de rapports de plantage. Les prompts vont toutefois au fournisseur de modèles choisi, sauf avec Ollama ou un autre serveur local.",
        bullets: [
          "Il faut Windows, macOS ou Linux glibc 64 bits, Python 3.11 à 3.14 et Git ; l'installateur récupère ce qui manque.",
          "L'application est gratuite sous Apache-2.0 ; vous payez votre propre fournisseur de modèles ou d'agents.",
          "Depuis la version 7.4.1, les nouveaux chats demandent avant d’agir ; les anciens chats, la voix et les tâches planifiées peuvent différer."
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
        label: "Avant d'installer Dodaios",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Dodaios ?",
        anchor: "what-is-dodaios"
      },
      {
        label: "L'obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Dodaios",
        anchor: "setup-guide"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-model-support"
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "Dodaios est une application de bureau gratuite et open source qui rédige des consignes pour des agents de code, les lance côte à côte dans un même espace de travail et vérifie ce qu'ils rapportent."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez ce que vous voulez en mots simples, Dodaios rédige une consigne distincte pour chaque agent, comme Claude Code ou Codex, les démarre dans leur propre worktree Git et vous dit ce que chacun a modifié."
          }
        ],
        items: [
          "Maintenance : la version 7.4.1 a été [publiée](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) le 29 décembre 2026 et le dernier commit du dépôt date du 1 janvier 2027.",
          "Agents : dix agents de code intégrés, dont Claude Code, Codex et OpenCode, chacun via son propre outil officiel en ligne de commande où vous vous connectez vous-même.",
          "Licence : Apache-2.0 ; les versions jusqu'à 1.6.0 et la 5.7.0 restent sous MIT, selon le site.",
          "Exploitant : les [mentions légales](https://dodaios.ai/imprint/) nomment un exploitant privé en Allemagne ; le site cite les contributeurs de Dodaios."
        ],
        callouts: [
          {
            type: "note",
            text: "Tout ce qui suit provient du site de Dodaios et de son dépôt. PromptQuorum n'a pas exécuté Dodaios : la qualité des consignes, la vitesse et la facilité d'usage ne sont donc pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Dodaios",
        content: [
          "**Vérifiez le mode d’autorisation et l’installateur avant de laisser des agents travailler sur un vrai dépôt.**"
        ],
        items: [
          "Autorisations : selon le [guide de sécurité](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), un nouveau chat démarre en mode Ask before acting ; jusqu’à la version 7.4.0 il démarrait en Bypass permissions, et un chat existant garde son mode. La voix, les tâches planifiées et les missions n’ont pas de sélecteur : pour les actions dans les applications, Bypass y est la valeur par défaut, où rien ne demande, tant que vous ne la changez pas sous Settings > Trust and privacy > Without asking.",
          "Limite : les images macOS ne sont pas notarisées par Apple et l'installateur Windows n'est pas encore signé, si bien que les systèmes avertissent au premier lancement ([politique de signature du code](https://dodaios.ai/code-signing/)).",
          "Attention : l'installation rapide est une commande d'une ligne qui envoie un script GitHub dans votre shell ; la page des versions propose aussi des installateurs et des sommes de contrôle à vérifier avant.",
          "Alternatives : [Emdash](/fr/power-local-llm/emdash-review), [OpenCode](/fr/power-local-llm/opencode-review) ou [Cline](/fr/power-local-llm/cline-review), comparés ci-dessous."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "Qu'est-ce que Dodaios ?",
        content: [
          "**Dodaios est un espace de travail de bureau où un assistant transforme une demande floue en consigne pour chaque agent de code, lance les agents et rapporte ce qu'ils ont modifié.** Selon la [page d'accueil](https://dodaios.ai/), les consignes précisent ce qu'il faut changer, ce qu'il faut laisser intact et comment savoir que c'est fini, et le résultat est confronté à ce que l'exécution a laissé, par exemple si les tests ont tourné.",
          "Selon le site, la même application propose une grille de terminaux, des worktrees Git, une vue de revue de code reliée à GitHub, la voix avec mot d'activation local, 17 plugins, 22 outils en ligne de commande et 24 fichiers de skills. Elle tourne sur votre ordinateur ou comme serveur sans interface avec `dodaios serve`, et le créateur dit qu'il n'y a ni compte Dodaios ni offre payante. Le projet s'appelait Personal Jarvis jusqu'en octobre 2026."
        ]
      },
      getIt: {
        id: "get-it",
        title: "L'obtenir",
        content: [
          "**Dodaios s'installe avec une commande ou depuis les installateurs de sa page des versions ; il n'y a pas d'application de boutique.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Une commande",
            "Comment l'obtenir": "[Instructions d'installation](https://dodaios.ai/), script shell pour macOS et Linux, script PowerShell pour Windows"
          },
          {
            Option: "Windows",
            "Comment l'obtenir": "[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, pas encore signé"
          },
          {
            Option: "Mac",
            "Comment l'obtenir": "[Releases](https://github.com/Dodaios/Dodaios/releases), DMG pour Apple Silicon et Intel, non notarisé"
          },
          {
            Option: "Linux",
            "Comment l'obtenir": "[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage et .deb"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0"
          },
          {
            Option: "Téléphone",
            "Comment l'obtenir": "Pas d'application native ; une application web servie par votre ordinateur ou par dodaios serve"
          }
        ],
        note: "La dernière version est la [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) du 29 décembre 2026, avec liste de sommes SHA-256 et attestation de provenance. Le site indique que la validation en conditions réelles enregistrée concerne Windows 11 ; les installateurs macOS et Linux sortent avec chaque version."
      },
      setup: {
        id: "setup-guide",
        title: "Installer et configurer Dodaios",
        content: [
          "**Installez, reliez un modèle et un outil de code, puis commencez sur un dépôt de confiance, comme dans le [démarrage rapide du README](https://github.com/Dodaios/Dodaios#quick-start).**"
        ],
        numberedItems: [
          "Téléchargez un installateur sur la [page des versions](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) ou utilisez le script en une ligne du [README](https://github.com/Dodaios/Dodaios#install).",
          "Vérifiez le fichier avec la liste SHA-256 de la version ou avec `gh attestation verify <file> -R Dodaios/Dodaios`, comme le décrit le [guide d’installation](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "Lancez Dodaios et, à la première configuration, ajoutez une clé API, connectez-vous à un CLI de code comme `claude` ou `codex`, ou choisissez un modèle Ollama local.",
          "Ouvrez un dépôt de confiance, ou cliquez sur Try safe playground repo pour un projet d’exemple avec un test en échec.",
          "Pour un premier passage en lecture seule sur votre code, choisissez le mode Plan et demandez de suivre un bug ou de relire une branche.",
          "Sous Settings > Trust and privacy > Without asking, passez le mode des actions dans les applications sur Ask si la voix et les tâches planifiées doivent vous attendre."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Dodaios exige un système 64 bits, Python et Git, ainsi qu'au moins un modèle ou un agent de code à connecter.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Selon les sources": "Windows 64 bits, macOS (avec Xcode Command Line Tools) ou Linux glibc"
          },
          {
            "Élément": "Exécution",
            "Selon les sources": "Python 3.11 à 3.14 et Git ; l'installateur récupère Python s'il manque et propose d'installer Git"
          },
          {
            "Élément": "Modèles",
            "Selon les sources": "Une clé d'API, un forfait où vous vous connectez, ou Ollama local ou un serveur local compatible OpenAI"
          },
          {
            "Élément": "Agents de code",
            "Selon les sources": "Au moins une CLI d'agent où vous vous connectez vous-même, comme Claude Code ou Codex"
          },
          {
            "Élément": "Voix",
            "Selon les sources": "Les appels en direct exigent un fournisseur de voix en temps réel ; mot d'activation et dictée peuvent tourner en local"
          },
          {
            "Élément": "Internet",
            "Selon les sources": "Pour les fournisseurs, plugins et vérifications de mise à jour ; Ollama avec voix locale n'a pas de trafic d'IA dans le cloud"
          }
        ],
        note: "La configuration matérielle dépend du modèle local choisi ; les sources n'indiquent aucun minimum pour Dodaios lui-même."
      },
      localModels: {
        id: "local-model-support",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Dodaios fait tourner son assistant avec Ollama ou un serveur local compatible OpenAI, selon le [guide d’IA locale](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md).**"
        ],
        items: [
          "**En un clic :** Use a free local model lit la mémoire GPU ou la RAM, installe Ollama si besoin et télécharge un modèle adapté.",
          "**Votre serveur :** llama.cpp, vLLM, LM Studio, Hugging Face Transformers Serve et TGI sont cités ; un serveur sur un autre ordinateur est auto-hébergé, pas hors ligne.",
          "**Taille des modèles vocaux :** le guide indique environ 3 Go pour Whisper, 490 Mo pour Parakeet et 340 Mo pour Piper ; Parakeet et Piper ne demandent pas de GPU.",
          "**Limites :** les appels vocaux utilisent un fournisseur temps réel, sauf Local voice (expérimental), et les CLI de code appellent toujours leurs fournisseurs."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Dodaios réunit consignes écrites, dix agents de code, un espace de travail et des contrôles de résultats.**"
        ],
        items: [
          "**Consignes.** Un assistant rédige une consigne par agent avec contexte et critères d'achèvement, et vous pouvez lire chacune dans le fil de l'agent.",
          "**Dix agents de code.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness et Devin, plus des CLI personnalisées.",
          "**Espace de travail.** Fils et grille de quatre terminaux, worktrees Git en un clic, hôtes SSH et vue de revue qui n'envoie les revues à GitHub que lorsque vous appuyez sur le bouton.",
          "**Résultats vérifiés.** Le travail rapporté est confronté à ce que l'exécution a laissé ; un verdict complet lit aussi le diff et les vérifications GitHub.",
          "**Modèles locaux.** Ollama ou un serveur local compatible OpenAI (llama.cpp, vLLM, LM Studio, etc.) peut servir l’assistant, et la dictée peut utiliser une [reconnaissance vocale hors ligne](https://github.com/Dodaios/Dodaios).",
          "**Plugins et barrière de sécurité.** 17 plugins, tout serveur MCP, 22 outils en ligne de commande derrière une barrière à quatre niveaux avec 113 motifs refusés. Le site précise que la plupart des plugins portent un badge Preview tant que des contrôles réels ne sont pas enregistrés."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Ces exemples viennent du README du projet et ne sont pas des résultats de test.**"
        ],
        items: [
          "**Déléguer une modification :** décrivez-la par texte ou à la voix ; l’assistant retrouve les décisions antérieures et rédige la consigne avec chemins de fichiers et commandes de test.",
          "**Deux tâches à la fois :** lancez des fils de code parallèles et comparez-en jusqu’à quatre côte à côte.",
          "**Vérifier avant de fusionner :** pour les exécutions déléguées, Dodaios consigne le commit et le diff, cherche les contrôles affaiblis ou supprimés et lit l’état des contrôles GitHub.",
          "**Suivre depuis le téléphone :** associez l’application web mobile par QR code pour approuver des commandes et voir l’avancement."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la [page d'architecture](https://dodaios.ai/architecture/), les conversations, la mémoire en Markdown, les documents et les réglages sont des fichiers locaux, sans compte Dodaios ni synchronisation cloud.** Le contexte du prompt va au fournisseur de modèles choisi, jamais à un serveur cloud de Dodaios. Clés d'API et jetons sont dans le trousseau du système.",
          "Autres usages du réseau : une vérification de mise à jour auprès de GitHub Releases, des plugins et outils en ligne de commande qui parlent aux services connectés, et un courtier de jetons sur token.personaljarvis.ai, chez Cloudflare, qui gère la connexion à Google, Slack et Figma mais, selon la page, ne voit jamais conversations ni fichiers. La page dit que l'application ne contient ni télémétrie, ni analyse, ni envoi de rapports de plantage. La [politique de confidentialité](https://dodaios.ai/privacy/) couvre le site web, qui ne dépose aucun cookie."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations du créateur, pas des résultats d’audit. Les mentions légales et la politique de confidentialité donnent une adresse d’exploitant en Allemagne."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Croire que chaque chat demande.** Les anciens chats gardent leur mode, et la voix et les tâches planifiées ont leur propre réglage.",
          "**Supposer qu’un agent délégué suit le mode du chat.** Selon le [guide de sécurité](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), il suit le réglage par défaut de l’outil de code ; selon le README, les fils délégués s’ouvrent en accès complet tant que vous ne l’abaissez pas. Vérifiez le mode du fil.",
          "**Prendre Bypass pour un réglage anodin.** Selon le guide de sécurité, rien ne demande et seules les règles de blocage arrêtent ; le README cite d’autres exceptions, ne vous y fiez pas.",
          "**Enregistrer des règles Always allow trop larges.** Elles suppriment la confirmation pour les appels concernés ; relisez-les sous Without asking et révoquez le superflu.",
          "**Voir l’approbation comme un filet de sécurité.** Le guide précise qu’elle ne garantit pas la réussite et n’annule pas un effet accompli.",
          "**Sauter la vérification quand macOS dit l’application endommagée.** Les images ne sont pas notarisées ; vérifiez d’abord le fichier puis suivez le [guide d’installation](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s'adresse",
        items: [
          "**Les développeurs qui paient déjà Claude Code, Codex ou équivalent** et veulent consignes, worktrees et résultats dans une seule fenêtre.",
          "**Ceux qui veulent une option Ollama locale** pour l'assistant tout en gardant des agents cloud pour coder.",
          "**Les équipes qui relisent le travail des agents sur GitHub** et veulent une vue de revue à côté de leur boîte de réception."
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
            Outil: "[Emdash](/fr/power-local-llm/emdash-review)",
            "Ce que c'est": "Espace de bureau qui lance des CLI d'agents de code en parallèle",
            "À choisir si": "vous voulez un espace multi-agents réservé au code"
          },
          {
            Outil: "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Ce que c'est": "Agent de code open source pour le terminal",
            "À choisir si": "vous voulez un agent dans le terminal avec de nombreux fournisseurs"
          },
          {
            Outil: "[Cline](/fr/power-local-llm/cline-review)",
            "Ce que c'est": "Agent de code open source pour les éditeurs",
            "À choisir si": "vous travaillez dans VS Code et préférez une extension"
          }
        ],
        note: "Vérifiez le prix, la licence et les plateformes actuels sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Dodaios est-il gratuit ?",
            a: "L'application est gratuite et open source sous Apache-2.0, sans compte Dodaios ni offre payante. Vous payez votre propre fournisseur de modèles ou d'agents de code, ou utilisez des modèles Ollama locaux."
          },
          {
            q: "Regroupe-t-il ou revend-il mes abonnements d'IA ?",
            a: "Selon la FAQ, non : Dodaios ne vend aucun accès à des modèles et lance le programme officiel en ligne de commande de chaque outil, où vous vous connectez vous-même. Votre usage suit les conditions de chaque fournisseur."
          },
          {
            q: "Fonctionne-t-il entièrement hors ligne ?",
            a: "L’assistant, oui : selon le [README](https://github.com/Dodaios/Dodaios), un modèle Ollama téléchargé avec la reconnaissance vocale locale fonctionne entièrement hors ligne. Les appels vocaux passent par un fournisseur temps réel, sauf avec l’entrée expérimentale Local voice, et les agents de code lancés appellent toujours leurs propres fournisseurs."
          },
          {
            q: "Un nouveau chat demande-t-il avant d’agir ?",
            a: "Oui, depuis la version 7.4.1 : selon le [guide de sécurité](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), un nouveau chat démarre en Ask before acting. Les chats créés avec la 7.4.0 ou avant gardent Bypass permissions, et la voix, les tâches planifiées et les missions sont en Bypass par défaut pour les actions dans les applications."
          },
          {
            q: "L'installateur est-il signé ?",
            a: "Pas encore. La politique de signature du code indique que l'installateur Windows n'est pas signé et que les images macOS ne sont pas notarisées : Windows SmartScreen et macOS Gatekeeper peuvent donc avertir au premier lancement."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Dodaios convient aux développeurs qui utilisent déjà des agents de code et veulent qu’un assistant rédige les consignes, lance les agents en parallèle et vérifie les diffs des exécutions déléguées, avec Ollama en option pour l’assistant. Comptez sur une bêta active : vérifiez les modes d’autorisation, surtout pour la voix et les tâches planifiées, contrôlez l’installateur Windows non signé ou l’image macOS non notarisée avant de l’exécuter, et gardez à l’esprit que les agents cloud envoient du contexte à leurs fournisseurs."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt Dodaios](https://github.com/Dodaios/Dodaios), README, lu le 1 janvier 2027.",
          "[Version 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), 29 décembre 2026.",
          "[Sécurité et approbations](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), dernière relecture le 28 décembre 2026.",
          "[Fournisseurs d’IA locale](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) et [guide d’installation](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[Site Dodaios](https://dodaios.ai/) et [page d’architecture](https://dodaios.ai/architecture/) ; celle-ci décrivait encore l’ancien réglage Bypass à la lecture.",
          "[Politique de signature du code](https://dodaios.ai/code-signing/) et [politique de confidentialité](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Emdash](/fr/power-local-llm/emdash-review), un espace multi-agents pour le code.",
          "[Avis OpenCode](/fr/power-local-llm/opencode-review), un agent de code open source pour le terminal.",
          "[Avis Cline](/fr/power-local-llm/cline-review), un agent de code pour les éditeurs.",
          "[Répertoire des logiciels d'IA locale](/fr/directory), d'autres outils d'IA locale."
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Dodaiosレビュー：エージェントへの指示書を作成",
    seoTitle: "Dodaiosレビュー：エージェントへの指示書を作成",
    intro: "Dodaiosは無料のオープンソースのデスクトップアプリです。1つのアシスタントがコーディングエージェントごとにリポジトリに即した指示書を書き、1つのチャットから並行して動かし、変更内容を報告します。[README](https://github.com/Dodaios/Dodaios)によると、自分のプランやAPIキー、ローカルのOllamaモデルで使え、Dodaiosのアカウントは不要です。2026年10月まではPersonal Jarvisという名称でした。2026年12月29日の[7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)から、新しいチャットは既定で承認を求めます。",
    metaDescription: "Dodaiosレビュー。Claude CodeやCodexなどへの指示書を1つのアシスタントが書き、並行実行する無料のオープンソースアプリです。ローカルのOllamaでも使え、7.4.1から新規チャットは承認を求めます。",
    twitterDescription: "1つのアシスタントがエージェントごとに指示書を書き、並行実行して報告します。無料のオープンソースで、ローカルのOllamaに対応。",
    audience: "複数のコーディングエージェントを使う開発者で、動作環境、初期の権限モード、外部に出るデータを知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Dodaios レビュー",
    targetKeywords: [
      "dodaios",
      "dodaios レビュー",
      "personal jarvis dodaios",
      "コーディングエージェント ワークスペース",
      "claude code codex 併用",
      "dodaios ollama",
      "エージェント型IDE オープンソース"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**DodaiosはWindows、macOS、Linux向けの無料のオープンソースアプリで、1つのアシスタントがエージェントごとに指示書を書き、Claude CodeやCodexを並行して動かし、変更内容を確認します。** **自分のプランやキー、ローカルのOllamaモデルで使え、7.4.1から新しいチャットは実行前に確認します。**",
    quickAnswerTop: {
      ja: {
        question: "Dodaiosはローカルで動き、テレメトリーを送りますか？",
        answer: "作者によると、チャット、メモリ、設定はローカルのファイルとして残り、アプリにはテレメトリー、分析、クラッシュ送信がありません。ただしプロンプトは、Ollamaなどのローカルサーバーでなければ選んだモデルプロバイダーに送られます。",
        bullets: [
          "64ビットのWindows、macOS、glibc系Linux、Python 3.11〜3.14、Gitが必要で、足りないものはインストーラーが取得します。",
          "アプリはApache-2.0で無料です。費用はご自身のモデルやエージェントの提供元に払います。",
          "7.4.1から新しいチャットは実行前に確認します。以前のチャットや音声、予定タスクは異なる場合があります。"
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
        label: "Dodaiosをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Dodaiosとは",
        anchor: "what-is-dodaios"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Dodaiosの設定手順",
        anchor: "setup-guide"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "出典で確認できた機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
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
            text: "Dodaiosは、コーディングエージェント向けの指示書を書き、1つの作業スペースで並べて動かし、報告内容を確認する、無料のオープンソースのデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "やりたいことを普通の言葉で伝えると、DodaiosがClaude CodeやCodexなどエージェントごとに別々の指示を書き、それぞれ専用のGit worktreeで起動して、何を変更したかを報告します。"
          }
        ],
        items: [
          "メンテナンス：7.4.1は2026年12月29日に[公開](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)され、リポジトリの最終コミットは2027年1月1日です。",
          "エージェント：Claude Code、Codex、OpenCodeなど10個を内蔵し、それぞれ公式のコマンドラインツール経由で、ログインは自分で行います。",
          "ライセンス：Apache-2.0。サイトによると1.6.0までと5.7.0はMITのままです。",
          "運営者：[運営者情報](https://dodaios.ai/imprint/)にはドイツの個人運営者が記載され、サイトではDodaiosの貢献者がクレジットされています。"
        ],
        callouts: [
          {
            type: "note",
            text: "ここに書いた内容はDodaiosのサイトとリポジトリに基づきます。PromptQuorumはDodaiosを動かしていないため、指示書の質、速度、使いやすさは評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Dodaiosをインストールする前に",
        content: [
          "**実際のリポジトリでエージェントを動かす前に、権限モードとインストーラーを確認してください。**"
        ],
        items: [
          "権限：[安全ガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)によると、新しいチャットはAsk before actingで始まります。7.4.0まではBypass permissionsで始まり、既存のチャットはそのモードを保ちます。音声、予定タスク、ミッションには権限の切り替えがなく、アプリ操作の既定は何も確認しないBypassです。Settings > Trust and privacy > Without askingで変更できます。",
          "制限：macOS用イメージはAppleの公証を受けておらず、Windowsのインストーラーもまだコード署名がないため、初回起動時に警告が出ます（[コード署名ポリシー](https://dodaios.ai/code-signing/)）。",
          "注意：クイックインストールはGitHubのスクリプトをシェルに渡す1行のコマンドです。リリースのページにはインストーラーとチェックサムもあり、事前に確認できます。",
          "代替：[Emdash](/ja/power-local-llm/emdash-review)、[OpenCode](/ja/power-local-llm/opencode-review)、[Cline](/ja/power-local-llm/cline-review)を下で比較します。"
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "Dodaiosとは",
        content: [
          "**Dodaiosは、アシスタントがざっくりした依頼を各コーディングエージェント向けの指示書に変え、エージェントを起動して変更内容を報告するデスクトップの作業スペースです。** [トップページ](https://dodaios.ai/)によると、指示書には変えること、触れないこと、完了の見分け方が書かれ、結果はテストが実行されたかなど、実行後に残ったものと突き合わせて確認されます。",
          "サイトによると、同じアプリにターミナルのグリッド、Git worktree、GitHubと連携するコードレビュー画面、ローカルのウェイクワードによる音声、17のプラグイン、22のコマンドラインツール、24のスキルファイルがあります。パソコン上でも、`dodaios serve`によるサーバーとしても動かせ、作者はDodaiosのアカウントも有料プランもないと述べています。プロジェクトは2026年10月までPersonal Jarvisという名前でした。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Dodaiosは、1つのコマンド、またはリリースのページのインストーラーで導入します。ストアアプリはありません。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "1コマンド",
            "入手先": "[インストール手順](https://dodaios.ai/)、macOSとLinuxはシェルスクリプト、WindowsはPowerShellスクリプト"
          },
          {
            "項目": "Windows",
            "入手先": "[Releases](https://github.com/Dodaios/Dodaios/releases)、Dodaios-Setup-x64.exe、コード署名はまだありません"
          },
          {
            "項目": "Mac",
            "入手先": "[Releases](https://github.com/Dodaios/Dodaios/releases)、Apple SiliconとIntel用DMG、公証なし"
          },
          {
            "項目": "Linux",
            "入手先": "[Releases](https://github.com/Dodaios/Dodaios/releases)、AppImageと.deb"
          },
          {
            "項目": "公式サイト",
            "入手先": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios)、Apache-2.0"
          },
          {
            "項目": "スマートフォン",
            "入手先": "ネイティブアプリなし。パソコンまたはdodaios serveが配信するWebアプリ"
          }
        ],
        note: "最新版は2026年12月29日公開の[7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)で、SHA-256の一覧と来歴証明があります。サイトによると、記録された実機での確認はWindows 11で、macOSとLinuxのインストーラーは毎回のリリースに含まれます。"
      },
      setup: {
        id: "setup-guide",
        title: "Dodaiosの設定手順",
        content: [
          "**インストールし、モデルとコーディングツールを1つずつ接続し、信頼できるリポジトリで始めます。[READMEのクイックスタート](https://github.com/Dodaios/Dodaios#quick-start)の流れです。**"
        ],
        numberedItems: [
          "[リリースページ](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)からインストーラーを入手するか、[README](https://github.com/Dodaios/Dodaios#install)の1行スクリプトを使います。",
          "[インストールガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)の方法で、SHA-256一覧か`gh attestation verify <file> -R Dodaios/Dodaios`でファイルを検証します。",
          "起動し、初期設定でAPIキーを追加するか、`claude`や`codex`などのCLIにサインインするか、ローカルのOllamaモデルを選びます。",
          "信頼できるリポジトリを開くか、Try safe playground repoで失敗するテストを含むサンプルを使います。",
          "自分のコードを最初に読むだけにしたい場合はPlanモードで、バグの追跡やブランチのレビューを頼みます。",
          "音声や予定タスクで確認を挟みたい場合は、Settings > Trust and privacy > Without askingでアプリ操作のモードをAskにします。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**Dodaiosには、64ビットのシステム、PythonとGit、そして接続するモデルまたはコーディングエージェントが少なくとも1つ必要です。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "システム",
            "出典の記載": "64ビットのWindows、macOS（Xcode Command Line Toolsあり）、またはglibc系Linux"
          },
          {
            "項目": "実行環境",
            "出典の記載": "Python 3.11〜3.14とGit。Pythonが無ければインストーラーが取得し、Gitは導入を案内します"
          },
          {
            "項目": "モデル",
            "出典の記載": "APIキー、ログインするプラン、ローカルのOllama、またはOpenAI互換のローカルサーバー"
          },
          {
            "項目": "エージェント",
            "出典の記載": "Claude CodeやCodexなど、自分でログインするエージェントのCLIを1つ以上"
          },
          {
            "項目": "音声",
            "出典の記載": "ライブ通話にはリアルタイム音声のプロバイダーが必要。ウェイクワードと音声入力はローカルで動作可能"
          },
          {
            "項目": "インターネット",
            "出典の記載": "プロバイダー、プラグイン、更新確認に使用。ローカルの音声とOllamaならクラウドAI通信はなし"
          }
        ],
        note: "ハードウェア要件は選ぶローカルモデルによります。Dodaios自体の最小要件は出典に記載がありません。"
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        content: [
          "**[ローカルAIガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md)によると、アシスタントはOllamaかOpenAI互換のローカルサーバーで動かせます。**"
        ],
        items: [
          "**ワンクリック：** Use a free local modelがGPUメモリかRAMを読み取り、必要ならOllamaを導入して合うモデルを取得します。",
          "**自前サーバー：** llama.cpp、vLLM、LM Studio、Hugging Face Transformers Serve、TGIが挙げられています。別の端末のサーバーは自己ホストでありオフラインではありません。",
          "**音声モデルの容量：** ガイドはWhisper約3GB、Parakeet約490MB、Piper約340MBとし、ParakeetとPiperはGPU不要です。",
          "**制限：** 音声通話は実験的なLocal voice以外はリアルタイム事業者を使い、コーディングCLIは各社を呼び出します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**Dodaiosは指示書、10種のコーディングエージェント、作業スペース、結果の確認を1つにまとめます。**"
        ],
        items: [
          "**指示書。** アシスタントがエージェントごとに文脈と完了条件のある指示書を書き、各エージェントのスレッドで読めます。",
          "**10のコーディングエージェント。** Claude Code、Codex、Cursor CLI、OpenCode、Kimi Code、GLM Coding Plan、Grok Build、Antigravity、DeepSeek Harness、Devinと、独自のCLI。",
          "**作業スペース。** スレッドと4画面のターミナルグリッド、ワンクリックのGit worktree、SSHホスト、ボタンを押したときだけGitHubにレビューを送るレビュー画面。",
          "**確認された結果。** 報告された作業は実行後に残ったものと突き合わせられ、完全な判定ではdiffとGitHubのチェックも読みます。",
          "**ローカルモデル。** OllamaやOpenAI互換のローカルサーバー（llama.cpp、vLLM、LM Studioなど）でアシスタントを動かせ、口述入力は[オフラインの音声認識](https://github.com/Dodaios/Dodaios)を使えます。",
          "**プラグインと安全ゲート。** 17のプラグイン、任意のMCPサーバー、113の拒否パターンを持つ4段階のゲートの内側の22のコマンドラインツール。サイトによると、多くのプラグインは実機確認が記録されるまでPreview表示です。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**以下はプロジェクトのREADMEに基づく例で、テスト結果ではありません。**"
        ],
        items: [
          "**変更を任せる：** 文字か音声で説明すると、過去の決定を参照し、ファイルパスとテストコマンドを含む指示書を書きます。",
          "**2つの作業を同時に：** 並行スレッドを立て、最大4つを並べて比較します。",
          "**マージ前の確認：** 委任した実行ではコミットと差分を記録し、弱められたか削除されたチェックを探し、GitHubのチェック状況を取得します。",
          "**スマートフォンで追う：** モバイルWebアプリをQRコードで接続し、コマンドを承認して進捗を見ます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[アーキテクチャのページ](https://dodaios.ai/architecture/)によると、チャット、Markdownのメモリ、ドキュメント、設定はローカルファイルとして保存され、Dodaiosのアカウントもクラウド同期もありません。** プロンプトの文脈は選んだモデルプロバイダーに送られ、Dodaiosのクラウドサーバーには送られません。APIキーとトークンはOSのキーチェーンに保存されます。",
          "その他の通信は、GitHub Releasesでの更新確認、接続したサービスと通信するプラグインやコマンドラインツール、そしてCloudflare上のtoken.personaljarvis.aiにあるトークン中継です。中継はGoogle、Slack、Figmaのサインインを扱いますが、ページによるとチャットやファイルは見ません。ページはアプリにテレメトリー、分析、クラッシュ送信はないと述べています。[プライバシーポリシー](https://dodaios.ai/privacy/)はWebサイトに関するもので、Cookieは使いません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは作者の説明であり、監査結果ではありません。運営者情報とプライバシーポリシーには、ドイツの運営者住所が記載されています。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**すべてのチャットが確認すると思う。** 以前のチャットはモードを保ち、音声と予定タスクには別の設定があります。",
          "**委任先がチャットのモードに従うと思う。** [安全ガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)はコーディングツール自身の既定に従うとし、READMEは委任スレッドは下げるまでフルアクセスで開くとしています。スレッドのモードを確認してください。",
          "**Bypassを軽い設定だと考える。** 安全ガイドでは何も確認せず、ブロック規則だけが止めます。READMEは例外を多く挙げていますが、頼らないでください。",
          "**広いAlways allow規則を保存する。** 該当する呼び出しの確認がなくなります。Without askingで見直し、不要なものは取り消します。",
          "**承認を安全網とみなす。** ガイドによると、承認は成功を保証せず、実行済みの影響を元に戻しません。",
          "**macOSが破損と表示しても検証を省く。** イメージは公証されていません。まずファイルを検証し、[インストールガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)に従ってください。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**すでにClaude CodeやCodexなどを契約している開発者**で、指示書、worktree、結果を1つの画面で扱いたい方。",
          "**アシスタントにローカルのOllamaを使いたい方**で、コーディングはクラウドのエージェントに任せる方。",
          "**エージェントの作業をGitHubでレビューするチーム**で、受信トレイの隣にレビュー画面が欲しい方。"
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
            "ツール": "[Emdash](/ja/power-local-llm/emdash-review)",
            "概要": "コーディングエージェントのCLIを並列で動かすデスクトップの作業スペース",
            "選ぶ場面": "コード専用のマルチエージェント環境が欲しいとき"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "概要": "ターミナル用のオープンソースのコーディングエージェント",
            "選ぶ場面": "多くのプロバイダーに対応した1つのエージェントをターミナルで使いたいとき"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "概要": "エディター用のオープンソースのコーディングエージェント",
            "選ぶ場面": "VS Codeで作業し、拡張機能を好むとき"
          }
        ],
        note: "現在の価格、ライセンス、対応OSは各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Dodaiosは無料ですか？",
            a: "アプリは無料のオープンソース（Apache-2.0）で、Dodaiosのアカウントも有料プランもありません。費用は、ご自身のモデルやコーディングエージェントの提供元に払うか、ローカルのOllamaモデルを使います。"
          },
          {
            q: "私のAIサブスクリプションをまとめたり転売したりしますか？",
            a: "FAQによると、しません。Dodaiosはモデルへのアクセスを販売せず、各ツールの公式コマンドラインプログラムを起動し、ログインはご自身で行います。利用は各提供元の規約に従います。"
          },
          {
            q: "完全にオフラインで使えますか？",
            a: "アシスタントは可能です。[README](https://github.com/Dodaios/Dodaios)によると、ダウンロード済みのOllamaモデルとローカル音声認識で完全にオフラインで動きます。音声通話は実験的なLocal voice以外ではリアルタイム事業者を使い、起動したコーディングエージェントは各社のサービスを呼び出します。"
          },
          {
            q: "新しいチャットは実行前に確認しますか？",
            a: "はい、7.4.1からです。[安全ガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)によると新しいチャットはAsk before actingで始まります。7.4.0以前に作ったチャットはBypass permissionsのままで、音声、予定タスク、ミッションのアプリ操作は既定がBypassです。"
          },
          {
            q: "インストーラーは署名されていますか？",
            a: "まだです。コード署名ポリシーによると、Windowsのインストーラーは署名されておらず、macOS用イメージは公証されていないため、Windows SmartScreenやmacOSのGatekeeperが初回起動時に警告することがあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Dodaiosは、すでにコーディングエージェントを使い、指示書の作成、並行実行、委任分の差分確認を1つのアシスタントに任せたい開発者に向いています。アシスタントにはローカルのOllamaも選べます。活発なベータ版なので、特に音声と予定タスクの権限モードを確認し、未署名のWindowsインストーラーや公証されていないmacOSイメージは実行前に検証してください。クラウドのエージェントは文脈を事業者に送ります。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Dodaiosのリポジトリ](https://github.com/Dodaios/Dodaios)、README、2027年1月1日確認。",
          "[リリース7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)、2026年12月29日。",
          "[安全と承認](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)、2026年12月28日更新確認。",
          "[ローカルAIの接続先](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md)と[インストールガイド](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)。",
          "[Dodaios公式サイト](https://dodaios.ai/)と[アーキテクチャのページ](https://dodaios.ai/architecture/)。後者は確認時点で以前のBypass既定を記載していました。",
          "[コード署名の方針](https://dodaios.ai/code-signing/)と[プライバシーポリシー](https://dodaios.ai/privacy/)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Emdashレビュー](/ja/power-local-llm/emdash-review)、コード向けのマルチエージェント作業スペース。",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review)、ターミナル用のオープンソースのコーディングエージェント。",
          "[Clineレビュー](/ja/power-local-llm/cline-review)、エディター用のコーディングエージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory)、その他のローカルAIツール。"
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Dodaios Análise: app grátis que orienta seus agentes",
    seoTitle: "Dodaios Análise: app grátis que orienta seus agentes",
    intro: "O Dodaios é um app de desktop gratuito e de código aberto em que um assistente escreve para cada agente de código uma tarefa baseada no repositório, roda todos lado a lado a partir de um chat e informa o que mudou. Segundo o [README](https://github.com/Dodaios/Dodaios), ele funciona com seus planos, chaves de API ou modelos locais do Ollama e não exige conta Dodaios. Até outubro de 2026 chamava-se Personal Jarvis. Desde a versão [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), de 29 de dezembro de 2026, chats novos pedem aprovação por padrão.",
    metaDescription: "Análise do Dodaios: app grátis e de código aberto que escreve tarefas para Claude Code, Codex e outros agentes, roda em paralelo e usa Ollama.",
    twitterDescription: "Um assistente escreve uma tarefa para cada agente de código, roda todos em paralelo e informa. Grátis, código aberto e com Ollama local.",
    audience: "Desenvolvedores que usam vários agentes de código e precisam conhecer os requisitos, o modo de permissão padrão e o que sai do computador.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Dodaios",
    targetKeywords: [
      "dodaios",
      "análise dodaios",
      "personal jarvis dodaios",
      "espaço de trabalho agentes de código",
      "usar claude code e codex juntos",
      "dodaios ollama",
      "ide agêntica código aberto"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**O Dodaios é um app de desktop gratuito e de código aberto para Windows, macOS e Linux em que um assistente escreve uma tarefa para cada agente de código, roda lado a lado agentes como Claude Code e Codex e confere o que mudaram.** **Funciona com seus planos, chaves ou modelos locais do Ollama, e desde a versão 7.4.1 um chat novo pergunta antes de agir.**",
    quickAnswerTop: {
      pt: {
        question: "O Dodaios é local e envia telemetria?",
        answer: "Segundo o criador, chats, memória e configurações continuam como arquivos locais e o app não contém telemetria, análises nem envio de falhas. Os prompts ainda vão ao provedor de modelos escolhido, a menos que você use Ollama ou outro servidor local.",
        bullets: [
          "Precisa de Windows, macOS ou Linux com glibc de 64 bits, Python 3.11 a 3.14 e Git; o instalador busca o que faltar.",
          "O app é gratuito sob Apache-2.0; você paga seu próprio provedor de modelos ou agentes.",
          "Desde a versão 7.4.1 chats novos perguntam antes de agir; chats antigos, voz e tarefas agendadas podem ser diferentes."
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
        label: "Antes de instalar o Dodaios",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Dodaios?",
        anchor: "what-is-dodaios"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Dodaios",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O Dodaios é um app de desktop gratuito e de código aberto que escreve tarefas para agentes de código, roda os agentes lado a lado em um só espaço de trabalho e confere o que eles relatam."
          },
          {
            type: "plain-terms",
            text: "Você descreve o que quer com palavras simples, o Dodaios escreve uma tarefa separada para cada agente, como Claude Code ou Codex, inicia cada um em seu próprio worktree do Git e diz o que cada um mudou."
          }
        ],
        items: [
          "Manutenção: a versão 7.4.1 foi [lançada](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) em 29 de dezembro de 2026 e o último commit do repositório é de 1º de janeiro de 2027.",
          "Agentes: dez agentes de código integrados, incluindo Claude Code, Codex e OpenCode, cada um pela própria ferramenta oficial de linha de comando, onde você mesmo faz o login.",
          "Licença: Apache-2.0; as versões até 1.6.0 e a 5.7.0 continuam sob MIT, segundo o site.",
          "Operador: o [aviso legal](https://dodaios.ai/imprint/) nomeia um operador particular na Alemanha; o site cita os colaboradores do Dodaios."
        ],
        callouts: [
          {
            type: "note",
            text: "Tudo aqui vem do site do Dodaios e do repositório. A PromptQuorum não executou o Dodaios, então qualidade das tarefas, velocidade e facilidade de uso não são avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Dodaios",
        content: [
          "**Confira o modo de permissão e o instalador antes de deixar agentes trabalharem em um repositório real.**"
        ],
        items: [
          "Permissões: segundo o [guia de segurança](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), um chat novo começa em Ask before acting; até a versão 7.4.0 começava em Bypass permissions, e um chat existente mantém o modo. Voz, tarefas agendadas e missões não têm seletor de permissão: para ações em aplicativos o padrão é Bypass, em que nada pergunta, até você mudar em Settings > Trust and privacy > Without asking.",
          "Limite: as imagens do macOS não são notarizadas pela Apple e o instalador do Windows ainda não tem assinatura de código, então os sistemas avisam na primeira execução ([política de assinatura de código](https://dodaios.ai/code-signing/)).",
          "Cuidado: a instalação rápida é um comando de uma linha que passa um script do GitHub para o seu shell; a página de versões também oferece instaladores e somas de verificação para conferir antes.",
          "Alternativas: [Emdash](/pt/power-local-llm/emdash-review), [OpenCode](/pt/power-local-llm/opencode-review) ou [Cline](/pt/power-local-llm/cline-review), comparados abaixo."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "O que é o Dodaios?",
        content: [
          "**O Dodaios é um espaço de trabalho de desktop em que um assistente transforma um pedido solto em uma tarefa para cada agente de código, inicia os agentes e relata o que eles mudaram.** Segundo a [página inicial](https://dodaios.ai/), as tarefas dizem o que mudar, o que deixar intacto e como saber que acabou, e o resultado é comparado com o que a execução deixou, por exemplo se os testes rodaram.",
          "O mesmo app oferece, segundo o site, uma grade de terminais, worktrees do Git, uma visão de revisão de código ligada ao GitHub, voz com palavra de ativação local, 17 plugins, 22 ferramentas de linha de comando e 24 arquivos de skills. Roda no seu computador ou como servidor sem interface com `dodaios serve`, e o criador diz que não há conta do Dodaios nem plano pago. O projeto se chamava Personal Jarvis até outubro de 2026."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Dodaios se instala com um comando ou pelos instaladores da página de versões; não há app de loja.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Um comando",
            "Como obter": "[Instruções de instalação](https://dodaios.ai/), script de shell para macOS e Linux, script de PowerShell para Windows"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, ainda sem assinatura de código"
          },
          {
            "Opção": "Mac",
            "Como obter": "[Releases](https://github.com/Dodaios/Dodaios/releases), DMG para Apple Silicon e Intel, sem notarização"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage e .deb"
          },
          {
            "Opção": "Site",
            "Como obter": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0"
          },
          {
            "Opção": "Celular",
            "Como obter": "Sem app nativo; um app web servido pelo seu computador ou por dodaios serve"
          }
        ],
        note: "A versão mais recente é a [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), de 29 de dezembro de 2026, com lista de somas SHA-256 e atestado de origem. O site diz que a validação ao vivo registrada é a do Windows 11; os instaladores de macOS e Linux saem com cada versão."
      },
      setup: {
        id: "setup-guide",
        title: "Como configurar o Dodaios",
        content: [
          "**Instale, conecte um modelo e uma ferramenta de código e comece em um repositório confiável, como no [início rápido do README](https://github.com/Dodaios/Dodaios#quick-start).**"
        ],
        numberedItems: [
          "Baixe um instalador na [página de versões](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) ou use o script de uma linha do [README](https://github.com/Dodaios/Dodaios#install).",
          "Verifique o arquivo com a lista SHA-256 da versão ou com `gh attestation verify <file> -R Dodaios/Dodaios`, como descreve o [guia de instalação](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "Abra o Dodaios e, na primeira configuração, adicione uma chave de API, entre em um CLI de código como `claude` ou `codex` ou escolha um modelo local do Ollama.",
          "Abra um repositório confiável ou clique em Try safe playground repo para um projeto de exemplo com um teste falhando.",
          "Para uma primeira passada somente leitura no seu código, escolha o modo Plan e peça para rastrear um bug ou revisar um branch.",
          "Em Settings > Trust and privacy > Without asking, coloque em Ask o modo das ações em aplicativos se voz e tarefas agendadas devem esperar por você."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Dodaios exige um sistema de 64 bits, Python e Git, além de pelo menos um modelo ou agente de código para conectar.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Sistema",
            "Segundo as fontes": "Windows de 64 bits, macOS (com Xcode Command Line Tools) ou Linux com glibc"
          },
          {
            Item: "Ambiente",
            "Segundo as fontes": "Python 3.11 a 3.14 e Git; o instalador busca o Python se faltar e oferece instalar o Git"
          },
          {
            Item: "Modelos",
            "Segundo as fontes": "Uma chave de API, um plano com login, ou Ollama local ou servidor local compatível com OpenAI"
          },
          {
            Item: "Agentes de código",
            "Segundo as fontes": "Pelo menos uma CLI de agente em que você mesmo faz login, como Claude Code ou Codex"
          },
          {
            Item: "Voz",
            "Segundo as fontes": "Chamadas ao vivo exigem um provedor de voz em tempo real; palavra de ativação e ditado podem rodar localmente"
          },
          {
            Item: "Internet",
            "Segundo as fontes": "Para provedores, plugins e verificação de atualizações; Ollama com voz local não gera tráfego de IA na nuvem"
          }
        ],
        note: "Os requisitos de hardware dependem do modelo local escolhido; as fontes não indicam mínimo para o Dodaios em si."
      },
      localModels: {
        id: "local-model-support",
        title: "Suporte a modelos locais",
        content: [
          "**O Dodaios roda o assistente com Ollama ou um servidor local compatível com OpenAI, segundo o [guia de IA local](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md).**"
        ],
        items: [
          "**Um clique:** Use a free local model lê a memória da GPU ou a RAM, instala o Ollama se faltar e baixa um modelo adequado.",
          "**Servidor próprio:** llama.cpp, vLLM, LM Studio, Hugging Face Transformers Serve e TGI são citados; um servidor em outro computador é auto-hospedado, não offline.",
          "**Tamanhos de voz:** o guia indica cerca de 3 GB para o Whisper, 490 MB para o Parakeet e 340 MB para o Piper; Parakeet e Piper dispensam GPU.",
          "**Limites:** chamadas de voz usam um provedor em tempo real, exceto Local voice (experimental), e os CLIs de código seguem chamando seus provedores."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**O Dodaios reúne tarefas escritas, dez agentes de código, um espaço de trabalho e checagem de resultados.**"
        ],
        items: [
          "**Tarefas.** Um assistente escreve uma tarefa por agente com contexto e critérios de conclusão, e você pode ler cada uma na thread do agente.",
          "**Dez agentes de código.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness e Devin, além de CLIs personalizadas.",
          "**Espaço de trabalho.** Threads e uma grade de quatro terminais, worktrees do Git com um clique, hosts SSH e uma visão de revisão que só envia revisões ao GitHub quando você aperta o botão.",
          "**Resultados conferidos.** O trabalho relatado é comparado com o que a execução deixou; um veredicto completo lê também o diff e as verificações do GitHub.",
          "**Modelos locais.** O Ollama ou um servidor local compatível com OpenAI (llama.cpp, vLLM, LM Studio e outros) pode atender o assistente, e o ditado pode usar [reconhecimento de fala offline](https://github.com/Dodaios/Dodaios).",
          "**Plugins e barreira de segurança.** 17 plugins, qualquer servidor MCP e 22 ferramentas de linha de comando atrás de uma barreira de quatro níveis com 113 padrões recusados. O site diz que a maioria dos plugins tem o selo Preview até que verificações reais sejam registradas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Vêm do README do projeto e não são resultado de teste.**"
        ],
        items: [
          "**Delegar uma mudança:** descreva por texto ou voz; o assistente consulta decisões anteriores e escreve a tarefa com caminhos de arquivos e comandos de teste.",
          "**Duas tarefas ao mesmo tempo:** inicie conversas de código paralelas e compare até quatro lado a lado.",
          "**Revisar antes do merge:** nas execuções delegadas o Dodaios registra commit e diff, procura checagens enfraquecidas ou removidas e busca o status do GitHub.",
          "**Acompanhar pelo celular:** pareie o app web móvel por QR code para aprovar comandos e ver o andamento."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a [página de arquitetura](https://dodaios.ai/architecture/), chats, memória em Markdown, documentos e configurações ficam como arquivos locais, sem conta do Dodaios e sem sincronização na nuvem.** O contexto do prompt vai ao provedor de modelos escolhido, nunca a um servidor em nuvem do Dodaios. Chaves de API e tokens ficam no chaveiro do sistema operacional.",
          "Outro uso de rede: uma verificação de atualização no GitHub Releases, plugins e ferramentas de linha de comando que falam com os serviços conectados, e um intermediário de tokens em token.personaljarvis.ai, na Cloudflare, que trata o login do Google, Slack e Figma mas, segundo a página, nunca vê chats nem arquivos. A página diz que o app não contém telemetria, análises nem envio de falhas. A [política de privacidade](https://dodaios.ai/privacy/) cobre o site, que não usa cookies."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do criador, não resultados de auditoria. O aviso legal e a política de privacidade trazem um endereço de operador na Alemanha."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar que todo chat pergunte.** Chats antigos mantêm o modo, e voz e tarefas agendadas têm ajuste próprio.",
          "**Supor que um agente delegado segue o modo do chat.** Segundo o [guia de segurança](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), ele usa o padrão da ferramenta de código, e segundo o README as conversas delegadas abrem com acesso total até você reduzir; confira o modo da conversa.",
          "**Achar que Bypass é um ajuste leve.** Segundo o guia de segurança nada pergunta e só regras de bloqueio param; o README cita mais exceções, não conte com elas.",
          "**Salvar regras Always allow amplas.** Elas tiram a confirmação das chamadas correspondentes; revise em Without asking e revogue o que sobrar.",
          "**Tratar a aprovação como rede de segurança.** O guia diz que ela não garante sucesso nem desfaz um efeito concluído.",
          "**Pular a verificação quando o macOS diz que o app está danificado.** As imagens não são notarizadas; verifique o arquivo primeiro e siga o [guia de instalação](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Desenvolvedores que já pagam Claude Code, Codex ou similares** e querem tarefas, worktrees e resultados em uma janela.",
          "**Quem quer uma opção local com Ollama** para o assistente e mantém agentes na nuvem para programar.",
          "**Equipes que revisam o trabalho dos agentes no GitHub** e querem uma visão de revisão ao lado da caixa de entrada."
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
            Ferramenta: "[Emdash](/pt/power-local-llm/emdash-review)",
            "O que é": "Espaço de desktop que roda CLIs de agentes de código em paralelo",
            "Escolha quando": "você quer um espaço multiagente só para código"
          },
          {
            Ferramenta: "[OpenCode](/pt/power-local-llm/opencode-review)",
            "O que é": "Agente de código de código aberto para o terminal",
            "Escolha quando": "você quer um agente no terminal com muitos provedores"
          },
          {
            Ferramenta: "[Cline](/pt/power-local-llm/cline-review)",
            "O que é": "Agente de código de código aberto para editores",
            "Escolha quando": "você trabalha no VS Code e prefere uma extensão"
          }
        ],
        note: "Confira preço, licença e plataformas atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Dodaios é grátis?",
            a: "O app é gratuito e de código aberto sob Apache-2.0, sem conta do Dodaios nem plano pago. Você paga seu próprio provedor de modelos ou de agentes de código, ou usa modelos locais do Ollama."
          },
          {
            q: "Ele agrupa ou revende minhas assinaturas de IA?",
            a: "Segundo o FAQ, não: o Dodaios não vende acesso a modelos e inicia o programa oficial de linha de comando de cada ferramenta, em que você mesmo faz login. Seu uso segue os termos de cada provedor."
          },
          {
            q: "Funciona totalmente offline?",
            a: "O assistente, sim: segundo o [README](https://github.com/Dodaios/Dodaios), um modelo do Ollama baixado, com reconhecimento de fala local, funciona totalmente offline. Chamadas de voz usam um provedor em tempo real, exceto na opção experimental Local voice, e os agentes de código iniciados continuam chamando seus próprios provedores."
          },
          {
            q: "Um chat novo pergunta antes de agir?",
            a: "Sim, desde a versão 7.4.1: segundo o [guia de segurança](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), um chat novo começa em Ask before acting. Chats criados na 7.4.0 ou antes mantêm Bypass permissions, e voz, tarefas agendadas e missões usam Bypass por padrão para ações em aplicativos."
          },
          {
            q: "O instalador é assinado?",
            a: "Ainda não. A política de assinatura de código diz que o instalador do Windows não é assinado e as imagens do macOS não são notarizadas, então o Windows SmartScreen e o Gatekeeper do macOS podem avisar na primeira execução."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Dodaios serve para desenvolvedores que já usam agentes de código e querem que um assistente escreva as tarefas, rode agentes em paralelo e confira os diffs do que foi delegado, com Ollama como opção local para o assistente. Conte com um beta ativo: confira os modos de permissão, principalmente para voz e tarefas agendadas, verifique o instalador do Windows sem assinatura ou a imagem de macOS sem notarização antes de executar e lembre que agentes na nuvem enviam contexto aos provedores."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório do Dodaios](https://github.com/Dodaios/Dodaios), README, lido em 1º de janeiro de 2027.",
          "[Versão 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), 29 de dezembro de 2026.",
          "[Segurança e aprovações](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), revisado em 28 de dezembro de 2026.",
          "[Provedores de IA local](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) e [guia de instalação](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[Site do Dodaios](https://dodaios.ai/) e [página de arquitetura](https://dodaios.ai/architecture/); esta ainda descrevia o padrão Bypass antigo na leitura.",
          "[Política de assinatura de código](https://dodaios.ai/code-signing/) e [política de privacidade](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Emdash](/pt/power-local-llm/emdash-review), um espaço multiagente para código.",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review), um agente de código de código aberto para o terminal.",
          "[Análise do Cline](/pt/power-local-llm/cline-review), um agente de código para editores.",
          "[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "مراجعة Dodaios: تطبيق مجاني يوجّه وكلاء البرمجة",
    seoTitle: "مراجعة Dodaios: تطبيق مجاني يوجّه وكلاء البرمجة",
    intro: "Dodaios تطبيق مكتبي مجاني ومفتوح المصدر، يكتب فيه مساعد واحد لكل وكيل برمجة مهمة مبنية على المستودع، ويشغّل الوكلاء معًا من محادثة واحدة، ويبلّغ بما تغيّر. وبحسب [ملف README](https://github.com/Dodaios/Dodaios) يعمل باشتراكاتك أو مفاتيح API أو نماذج Ollama المحلية دون حساب Dodaios. كان يُسمّى Personal Jarvis حتى أكتوبر 2026. ومنذ الإصدار [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) في 29 ديسمبر 2026 تطلب المحادثات الجديدة الموافقة افتراضيًا.",
    metaDescription: "مراجعة Dodaios: تطبيق مجاني ومفتوح المصدر يكتب مهام Claude Code وCodex ووكلاء آخرين ويشغّلها معًا ويدعم Ollama محليًا.",
    twitterDescription: "مساعد واحد يكتب مهمة لكل وكيل برمجة ويشغّلهم معًا ويبلّغ. مجاني ومفتوح المصدر مع Ollama محليًا.",
    audience: "مطورون يستخدمون عدة وكلاء برمجة ويحتاجون إلى معرفة المتطلبات ونمط الأذونات الافتراضي وما يغادر الحاسوب.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Dodaios",
    targetKeywords: [
      "dodaios",
      "مراجعة dodaios",
      "personal jarvis dodaios",
      "مساحة عمل وكلاء البرمجة",
      "استخدام claude code و codex معًا",
      "dodaios ollama",
      "بيئة تطوير وكيلية مفتوحة المصدر"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios تطبيق مكتبي مجاني ومفتوح المصدر لأنظمة Windows وmacOS وLinux، يكتب فيه مساعد مهمة لكل وكيل برمجة، ويشغّل وكلاء مثل Claude Code وCodex معًا، ويتحقق مما غيّروه.** **يعمل باشتراكاتك أو مفاتيحك أو نماذج Ollama المحلية، ومنذ 7.4.1 تسأل المحادثة الجديدة قبل التنفيذ.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Dodaios محليًا وهل يرسل بيانات تتبّع؟",
        answer: "بحسب صانعه تبقى المحادثات والذاكرة والإعدادات ملفات محلية ولا يحتوي التطبيق على تتبّع أو تحليلات أو رفع لتقارير الأعطال. ومع ذلك تذهب الأوصاف إلى مزوّد النماذج الذي تختاره، إلا إذا استخدمت Ollama أو خادمًا محليًا آخر.",
        bullets: [
          "يحتاج إلى Windows أو macOS أو Linux بنظام glibc بمعمارية 64 بت، وPython من 3.11 إلى 3.14 وGit؛ ويجلب المثبّت ما ينقص.",
          "التطبيق مجاني بترخيص Apache-2.0؛ وتدفع لمزوّد النماذج أو الوكلاء الخاص بك.",
          "منذ 7.4.1 تسأل المحادثات الجديدة قبل التنفيذ؛ وقد تختلف المحادثات القديمة والصوت والمهام المجدولة."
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
        label: "قبل تثبيت Dodaios",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Dodaios؟",
        anchor: "what-is-dodaios"
      },
      {
        label: "الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Dodaios",
        anchor: "setup-guide"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "الميزات المؤكدة من المصادر",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "Dodaios تطبيق مكتبي مجاني ومفتوح المصدر يكتب مهامًا لوكلاء البرمجة ويشغّلهم جنبًا إلى جنب في مساحة عمل واحدة ويتحقق مما يبلغون عنه."
          },
          {
            type: "plain-terms",
            text: "تصف ما تريده بكلمات بسيطة، فيكتب Dodaios مهمة منفصلة لكل وكيل مثل Claude Code أو Codex، ويشغّل كلًا منهم في worktree خاص به في Git، ويخبرك بما غيّره كل منهم."
          }
        ],
        items: [
          "الصيانة: [صدر](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) الإصدار 7.4.1 في 29 ديسمبر 2026، وآخر التزام في المستودع بتاريخ 1 يناير 2027.",
          "الوكلاء: عشرة وكلاء برمجة مدمجة، منها Claude Code وCodex وOpenCode، كل منها عبر أداة سطر الأوامر الرسمية الخاصة به حيث تسجّل الدخول بنفسك.",
          "الترخيص: Apache-2.0؛ وتبقى الإصدارات حتى 1.6.0 والإصدار 5.7.0 بترخيص MIT بحسب الموقع.",
          "المشغّل: تذكر [صفحة البيانات القانونية](https://dodaios.ai/imprint/) مشغّلًا خاصًا في ألمانيا؛ ويذكر الموقع مساهمي Dodaios."
        ],
        callouts: [
          {
            type: "note",
            text: "كل ما هنا مأخوذ من موقع Dodaios ومستودعه. لم تشغّل PromptQuorum التطبيق، لذلك لا تُقيَّم جودة المهام ولا السرعة ولا سهولة الاستخدام."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Dodaios",
        content: [
          "**تحقق من وضع الأذونات ومن المثبّت قبل أن تدع الوكلاء يعملون على مستودع حقيقي.**"
        ],
        items: [
          "الأذونات: وفق [دليل الأمان](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) تبدأ المحادثة الجديدة في وضع Ask before acting؛ وحتى الإصدار 7.4.0 كانت تبدأ في Bypass permissions، وتحتفظ المحادثة القائمة بوضعها. ليس للصوت والمهام المجدولة والمهمات (missions) مفتاح أذونات: الوضع الافتراضي لإجراءات التطبيقات هو Bypass حيث لا يُطلب شيء، ما لم تغيّره من Settings > Trust and privacy > Without asking.",
          "قيد: صور macOS غير موثّقة من Apple ومثبّت Windows غير موقّع بعد، لذلك تحذّر الأنظمة عند أول تشغيل ([سياسة توقيع الشيفرة](https://dodaios.ai/code-signing/)).",
          "انتبه: التثبيت السريع أمر من سطر واحد يمرّر سكربتًا من GitHub إلى الصدفة لديك؛ وتتيح صفحة الإصدارات أيضًا مثبّتات وقيم تحقق يمكنك فحصها قبل ذلك.",
          "البدائل: [Emdash](/ar/power-local-llm/emdash-review) أو [OpenCode](/ar/power-local-llm/opencode-review) أو [Cline](/ar/power-local-llm/cline-review)، مقارنة أدناه."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "ما هو Dodaios؟",
        content: [
          "**Dodaios مساحة عمل مكتبية يحوّل فيها مساعد طلبًا عامًا إلى مهمة لكل وكيل برمجة، ويشغّل الوكلاء ويبلغ بما غيّروه.** بحسب [الصفحة الرئيسية](https://dodaios.ai/) تذكر المهام ما يجب تغييره وما يجب تركه وكيف يُعرف الانتهاء، ويُقارَن الناتج بما تركه التشغيل، مثل ما إذا جرت الاختبارات.",
          "بحسب الموقع يقدّم التطبيق نفسه شبكة طرفيات وworktrees في Git وعرض مراجعة شيفرة مرتبطًا بـ GitHub وصوتًا بكلمة تنبيه محلية و17 إضافة و22 أداة سطر أوامر و24 ملف مهارات. ويعمل على حاسوبك أو كخادم بلا واجهة بالأمر `dodaios serve`، ويقول صانعه إنه لا يوجد حساب Dodaios ولا خطة مدفوعة. وكان المشروع يسمى Personal Jarvis حتى أكتوبر 2026."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**يُثبَّت Dodaios بأمر واحد أو من المثبّتات في صفحة الإصدارات؛ ولا يوجد تطبيق متجر.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "أمر واحد",
            "طريقة الحصول": "[تعليمات التثبيت](https://dodaios.ai/)، سكربت صدفة لـ macOS وLinux وسكربت PowerShell لـ Windows"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[Releases](https://github.com/Dodaios/Dodaios/releases)، ‏Dodaios-Setup-x64.exe، غير موقّع بعد"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول": "[Releases](https://github.com/Dodaios/Dodaios/releases)، ‏DMG لـ Apple Silicon وIntel، غير موثّق"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[Releases](https://github.com/Dodaios/Dodaios/releases)، ‏AppImage و.deb"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios)، ‏Apache-2.0"
          },
          {
            "الخيار": "الهاتف",
            "طريقة الحصول": "لا يوجد تطبيق أصلي؛ تطبيق ويب يقدّمه حاسوبك أو dodaios serve"
          }
        ],
        note: "أحدث إصدار هو [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) بتاريخ 29 ديسمبر 2026، مع قائمة مجاميع SHA-256 وإثبات مصدر البناء. ويقول الموقع إن الاعتماد الحي المسجَّل هو لنظام Windows 11؛ وتصدر مثبّتات macOS وLinux مع كل إصدار."
      },
      setup: {
        id: "setup-guide",
        title: "كيفية إعداد Dodaios",
        content: [
          "**ثبّت التطبيق، ثم اربط نموذجًا وأداة برمجة، وابدأ على مستودع تثق به كما في [البدء السريع في README](https://github.com/Dodaios/Dodaios#quick-start).**"
        ],
        numberedItems: [
          "نزّل مثبّتًا من [صفحة الإصدارات](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) أو استخدم البرنامج النصي بسطر واحد من [README](https://github.com/Dodaios/Dodaios#install).",
          "تحقق من الملف بقائمة SHA-256 أو بالأمر `gh attestation verify <file> -R Dodaios/Dodaios` كما يصف [دليل التثبيت](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "شغّل Dodaios وفي الإعداد الأول أضف مفتاح API أو سجّل الدخول إلى أداة مثل `claude` أو `codex` أو اختر نموذج Ollama محليًا.",
          "افتح مستودعًا تثق به أو انقر Try safe playground repo لمشروع تجريبي فيه اختبار فاشل.",
          "لأول مرور للقراءة فقط على شيفرتك اختر وضع Plan واطلب تتبّع خطأ أو مراجعة فرع.",
          "من Settings > Trust and privacy > Without asking اجعل وضع إجراءات التطبيقات Ask إذا أردت أن ينتظرك الصوت والمهام المجدولة."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يحتاج Dodaios إلى نظام 64 بت وPython وGit، ونموذج أو وكيل برمجة واحد على الأقل للربط.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "النظام",
            "ما تقوله المصادر": "Windows بـ 64 بت أو macOS (مع Xcode Command Line Tools) أو Linux قائم على glibc"
          },
          {
            "البند": "بيئة التشغيل",
            "ما تقوله المصادر": "Python من 3.11 إلى 3.14 وGit؛ ويجلب المثبّت Python إن غاب ويعرض تثبيت Git"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "شفرة API أو خطة تسجّل الدخول إليها أو Ollama محلي أو خادم محلي متوافق مع OpenAI"
          },
          {
            "البند": "وكلاء البرمجة",
            "ما تقوله المصادر": "واجهة سطر أوامر لوكيل واحد على الأقل تسجّل الدخول إليه بنفسك مثل Claude Code أو Codex"
          },
          {
            "البند": "الصوت",
            "ما تقوله المصادر": "المكالمات الحية تحتاج إلى مزوّد صوت فوري؛ وكلمة التنبيه والإملاء قد يعملان محليًا"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "للمزوّدين والإضافات وفحص التحديثات؛ ومع Ollama والصوت المحلي لا توجد حركة ذكاء اصطناعي سحابية"
          }
        ],
        note: "تتوقف متطلبات العتاد على النموذج المحلي الذي تختاره؛ ولا تذكر المصادر حدًا أدنى لـ Dodaios نفسه."
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        content: [
          "**وفق [دليل الذكاء الاصطناعي المحلي](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) يعمل المساعد مع Ollama أو أي خادم محلي متوافق مع OpenAI.**"
        ],
        items: [
          "**بنقرة واحدة:** يقرأ Use a free local model ذاكرة البطاقة أو RAM ويثبّت Ollama إن لزم وينزّل نموذجًا مناسبًا.",
          "**خادمك:** يذكر الدليل llama.cpp وvLLM وLM Studio وHugging Face Transformers Serve وTGI؛ والخادم على جهاز آخر استضافة ذاتية وليس دون اتصال.",
          "**أحجام الصوت:** يذكر الدليل نحو 3 غيغابايت لـ Whisper و490 ميغابايت لـ Parakeet و340 لـ Piper؛ ولا يحتاج الأخيران إلى بطاقة رسوميات.",
          "**الحدود:** تستخدم المكالمات مزوّدًا فوريًا عدا Local voice التجريبي، وتظل أدوات البرمجة تتصل بمزوّديها."
        ]
      },
      features: {
        id: "key-features",
        title: "أبرز الميزات",
        content: [
          "**يجمع Dodaios المهام المكتوبة وعشرة وكلاء برمجة ومساحة عمل وفحص النتائج في تطبيق واحد.**"
        ],
        items: [
          "**المهام.** يكتب مساعد مهمة لكل وكيل مع السياق ومعايير الإنجاز، ويمكنك قراءة كل مهمة في سلسلة الوكيل.",
          "**عشرة وكلاء برمجة.** Claude Code وCodex وCursor CLI وOpenCode وKimi Code وGLM Coding Plan وGrok Build وAntigravity وDeepSeek Harness وDevin، إضافة إلى واجهات سطر أوامر مخصصة.",
          "**مساحة العمل.** سلاسل وشبكة طرفيات من أربع نوافذ وworktrees في Git بنقرة وخوادم SSH وعرض مراجعة لا يرسل المراجعات إلى GitHub إلا عند ضغطك الزر.",
          "**نتائج متحقَّق منها.** يُقارَن العمل المبلَّغ عنه بما تركه التشغيل؛ ويقرأ الحكم الكامل أيضًا الفروق وفحوص GitHub.",
          "**النماذج المحلية.** يمكن لـ Ollama أو خادم محلي متوافق مع OpenAI (مثل llama.cpp وvLLM وLM Studio) أن يخدم المساعد، ويمكن للإملاء استخدام [التعرّف الصوتي دون اتصال](https://github.com/Dodaios/Dodaios).",
          "**الإضافات وبوابة الأمان.** 17 إضافة وأي خادم MCP و22 أداة سطر أوامر خلف بوابة من أربعة مستويات فيها 113 نمطًا مرفوضًا. ويقول الموقع إن معظم الإضافات تحمل شارة Preview حتى تُسجَّل فحوص حية."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**هذه من ملف README للمشروع وليست نتيجة اختبار.**"
        ],
        items: [
          "**تفويض تغيير:** صفه نصًا أو صوتًا؛ فيراجع المساعد قرارات سابقة ويكتب المهمة بمسارات الملفات وأوامر الاختبار.",
          "**مهمتان معًا:** شغّل خيوط برمجة متوازية وقارن حتى أربعة جنبًا إلى جنب.",
          "**مراجعة قبل الدمج:** في التشغيلات المفوَّضة يسجّل الالتزام والفروقات ويبحث عن فحوص أُضعفت أو حُذفت ويجلب حالة فحوص GitHub.",
          "**المتابعة من الهاتف:** اربط تطبيق الويب برمز QR لتوافق على الأوامر وترى التقدم."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب [صفحة البنية](https://dodaios.ai/architecture/) تُحفظ المحادثات وذاكرة Markdown والمستندات والإعدادات ملفات محلية، دون حساب Dodaios ودون مزامنة سحابية.** ويذهب سياق الوصف إلى مزوّد النماذج الذي تختاره، لا إلى خادم سحابي تابع لـ Dodaios. وتُحفظ شفرات API والرموز في سلسلة مفاتيح نظام التشغيل.",
          "استخدامات الشبكة الأخرى: فحص تحديث لدى GitHub Releases، وإضافات وأدوات سطر أوامر تتصل بالخدمات التي تربطها، ووسيط رموز على token.personaljarvis.ai لدى Cloudflare يعالج تسجيل الدخول إلى Google وSlack وFigma لكنه لا يرى بحسب الصفحة المحادثات أو الملفات. وتقول الصفحة إن التطبيق لا يحتوي على تتبّع أو تحليلات أو رفع أعطال. وتخص [سياسة الخصوصية](https://dodaios.ai/privacy/) الموقع الذي لا يضع ملفات تعريف ارتباط."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال الصانع وليست نتائج تدقيق. وتذكر صفحة البيانات القانونية وسياسة الخصوصية عنوان مشغّل في ألمانيا."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع أن تسأل كل محادثة.** تحتفظ المحادثات القديمة بوضعها، وللصوت والمهام المجدولة إعداد خاص.",
          "**افتراض أن الوكيل المفوَّض يتبع وضع المحادثة.** يقول [دليل الأمان](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) إنه يتبع إعداد أداة البرمجة نفسها، ويقول README إن الخيوط المفوَّضة تُفتح بصلاحية كاملة حتى تخفضها؛ تحقق من وضع الخيط.",
          "**اعتبار Bypass إعدادًا بسيطًا.** وفق دليل الأمان لا يُطلب شيء ولا يوقف سوى قواعد الحظر؛ يذكر README استثناءات أكثر فلا تعتمد عليها.",
          "**حفظ قواعد Always allow واسعة.** تلغي التأكيد للاستدعاءات المطابقة؛ راجعها في Without asking وألغِ الزائد.",
          "**اعتبار الموافقة شبكة أمان.** يقول الدليل إنها لا تضمن النجاح ولا تلغي أثرًا وقع.",
          "**تخطي التحقق حين يقول macOS إن التطبيق تالف.** الصور غير موثّقة من Apple؛ تحقق من الملف أولًا ثم اتبع [دليل التثبيت](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مطورون يدفعون بالفعل لـ Claude Code أو Codex أو ما شابههما** ويريدون المهام وworktrees والنتائج في نافذة واحدة.",
          "**من يريدون خيار Ollama محليًا** للمساعد مع إبقاء وكلاء سحابيين للبرمجة.",
          "**فرق تراجع عمل الوكلاء على GitHub** وتريد عرض مراجعة بجانب صندوق الوارد."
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
            "الأداة": "[Emdash](/ar/power-local-llm/emdash-review)",
            "ما هي": "مساحة عمل مكتبية تشغّل واجهات وكلاء البرمجة بالتوازي",
            "اخترها عندما": "تريد مساحة متعددة الوكلاء للشيفرة فقط"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "ما هي": "وكيل برمجة مفتوح المصدر للطرفية",
            "اخترها عندما": "تريد وكيلًا واحدًا في الطرفية مع مزوّدين كثر"
          },
          {
            "الأداة": "[Cline](/ar/power-local-llm/cline-review)",
            "ما هي": "وكيل برمجة مفتوح المصدر للمحررات",
            "اخترها عندما": "تعمل في VS Code وتفضّل إضافة للمحرر"
          }
        ],
        note: "تحقق من السعر والترخيص والمنصات الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Dodaios مجاني؟",
            a: "التطبيق مجاني ومفتوح المصدر بترخيص Apache-2.0، دون حساب Dodaios ودون خطة مدفوعة. وتدفع لمزوّد النماذج أو وكلاء البرمجة الخاص بك، أو تستخدم نماذج Ollama المحلية."
          },
          {
            q: "هل يجمّع اشتراكاتي في الذكاء الاصطناعي أو يعيد بيعها؟",
            a: "بحسب الأسئلة الشائعة لا: لا يبيع Dodaios وصولًا إلى النماذج، ويشغّل برنامج سطر الأوامر الرسمي لكل أداة حيث تسجّل الدخول بنفسك. ويخضع استخدامك لشروط كل مزوّد."
          },
          {
            q: "هل يعمل دون اتصال كليًا؟",
            a: "المساعد نعم: وفق [README](https://github.com/Dodaios/Dodaios) يعمل نموذج Ollama المنزَّل مع التعرّف الصوتي المحلي دون اتصال تمامًا. وتمر المكالمات الصوتية عبر مزوّد فوري ما لم تستخدم خيار Local voice التجريبي، ويظل الوكلاء الذين تشغّلهم يتصلون بمزوّديهم."
          },
          {
            q: "هل تسأل المحادثة الجديدة قبل التنفيذ؟",
            a: "نعم منذ الإصدار 7.4.1: وفق [دليل الأمان](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md) تبدأ المحادثة الجديدة بوضع Ask before acting. وتحتفظ المحادثات المنشأة بالإصدار 7.4.0 أو أقدم بوضع Bypass permissions، ويكون Bypass هو الافتراضي لإجراءات التطبيقات في الصوت والمهام المجدولة والمهمات."
          },
          {
            q: "هل المثبّت موقّع؟",
            a: "ليس بعد. تقول سياسة توقيع الشيفرة إن مثبّت Windows غير موقّع وصور macOS غير موثّقة، فقد يحذّر Windows SmartScreen وGatekeeper في macOS عند أول تشغيل."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Dodaios المطورين الذين يستخدمون وكلاء البرمجة ويريدون مساعدًا يكتب المهام ويشغّل الوكلاء معًا ويراجع فروقات ما فُوِّض، مع خيار Ollama محلي للمساعد. توقّع نسخة تجريبية نشطة: راجع أوضاع الأذونات خصوصًا للصوت والمهام المجدولة، وتحقق من مثبّت Windows غير الموقّع أو صورة macOS غير الموثّقة قبل التشغيل، وتذكّر أن الوكلاء السحابيين يرسلون السياق إلى مزوّديهم."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع Dodaios](https://github.com/Dodaios/Dodaios)، ملف README، قُرئ في 1 يناير 2027.",
          "[الإصدار 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)، 29 ديسمبر 2026.",
          "[الأمان والموافقات](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)، آخر مراجعة 28 ديسمبر 2026.",
          "[مزوّدو الذكاء الاصطناعي المحلي](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md) و[دليل التثبيت](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[موقع Dodaios](https://dodaios.ai/) و[صفحة البنية](https://dodaios.ai/architecture/)؛ وكانت الأخيرة عند القراءة تصف الإعداد القديم Bypass.",
          "[سياسة توقيع الشيفرة](https://dodaios.ai/code-signing/) و[سياسة الخصوصية](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review)، مساحة عمل متعددة الوكلاء للشيفرة.",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review)، وكيل برمجة مفتوح المصدر للطرفية.",
          "[مراجعة Cline](/ar/power-local-llm/cline-review)، وكيل برمجة للمحررات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Dodaios评测：替编程智能体写任务书的免费应用",
    seoTitle: "Dodaios评测：替编程智能体写任务书的免费应用",
    intro: "Dodaios 是一款免费开源的桌面应用：一个助手为每个编程智能体写出贴合代码库的任务书，在一个对话中并行运行它们，并汇报改动内容。据其 [README](https://github.com/Dodaios/Dodaios)，它使用你自己的订阅、API 密钥或本地 Ollama 模型，无需 Dodaios 账户。2026年10月之前它叫 Personal Jarvis。自2026年12月29日的 [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1) 版起，新对话默认先征求批准。",
    metaDescription: "Dodaios评测：免费开源应用，一个助手为 Claude Code、Codex 等编程智能体写任务书并并行运行，支持本地 Ollama；7.4.1 起新对话默认先请求批准。",
    twitterDescription: "一个助手为每个编程智能体写任务书，并行运行并汇报。免费开源，支持本地 Ollama。",
    audience: "使用多个编程智能体、需要了解配置要求、默认权限模式和数据流向的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Dodaios 评测",
    targetKeywords: [
      "dodaios",
      "dodaios 评测",
      "personal jarvis dodaios",
      "编程智能体工作区",
      "同时使用 claude code 和 codex",
      "dodaios ollama",
      "开源智能体 IDE"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios 是适用于 Windows、macOS 和 Linux 的免费开源应用：一个助手为每个编程智能体写任务书，让 Claude Code、Codex 等并行工作，并核对它们的改动。** **它可使用你自己的订阅、密钥或本地 Ollama 模型，7.4.1 版起新对话在操作前先询问。**",
    quickAnswerTop: {
      zh: {
        question: "Dodaios 在本地运行吗？会发送遥测数据吗？",
        answer: "据开发者称，对话、记忆和设置都保存为本地文件，应用不含遥测、分析或崩溃上传。不过提示词仍会发送给你选择的模型提供商，除非使用 Ollama 等本地服务器。",
        bullets: [
          "需要64位 Windows、macOS 或 glibc Linux，以及 Python 3.11 至 3.14 和 Git；缺少的部分由安装程序获取。",
          "应用采用 Apache-2.0，免费；费用付给你自己的模型或智能体提供商。",
          "7.4.1 版起新对话在操作前先询问；旧对话、语音和定时任务可能不同。"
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
        label: "安装 Dodaios 之前",
        anchor: "before-you-install"
      },
      {
        label: "Dodaios 是什么？",
        anchor: "what-is-dodaios"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Dodaios",
        anchor: "setup-guide"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "来源确认的功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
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
            text: "Dodaios 是一款免费开源的桌面应用，为编程智能体撰写任务说明，在同一个工作区并排运行它们，并核对它们的回报。"
          },
          {
            type: "plain-terms",
            text: "你用平常的话说想要什么，Dodaios 为 Claude Code、Codex 等每个智能体写一份单独的任务，在各自的 Git worktree 中启动，并告诉你每个智能体改了什么。"
          }
        ],
        items: [
          "维护：7.4.1 版于2026年12月29日[发布](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)，代码库最后一次提交是2027年1月1日。",
          "智能体：内置十个编程智能体，包括 Claude Code、Codex 和 OpenCode，各自通过其官方命令行工具运行，由你自己登录。",
          "许可：Apache-2.0；据网站，1.6.0之前的版本和5.7.0仍为 MIT。",
          "运营者：[版权信息页](https://dodaios.ai/imprint/)列出一名德国的个人运营者；网站署名为 Dodaios 贡献者。"
        ],
        callouts: [
          {
            type: "note",
            text: "这里的内容全部来自 Dodaios 网站及其代码仓库。PromptQuorum 未运行 Dodaios，因此不评估任务说明的质量、速度和易用性。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Dodaios 之前",
        content: [
          "**让智能体处理真实代码库之前，请先检查权限模式和安装程序。**"
        ],
        items: [
          "权限：据[安全指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)，新对话以 Ask before acting 模式开始；7.4.0 及更早版本以 Bypass permissions 开始，已有对话保持原模式。语音、定时任务和任务（missions）没有权限开关：应用操作默认为 Bypass，即不询问任何内容，除非你在 Settings > Trust and privacy > Without asking 中修改。",
          "限制：macOS 磁盘映像未经 Apple 公证，Windows 安装程序尚未代码签名，因此系统会在首次启动时警告（[代码签名政策](https://dodaios.ai/code-signing/)）。",
          "注意：快速安装是一行命令，会把 GitHub 上的脚本交给你的 shell 执行；发布页也提供安装程序和校验和，可事先核对。",
          "替代方案：[Emdash](/zh/power-local-llm/emdash-review)、[OpenCode](/zh/power-local-llm/opencode-review)或[Cline](/zh/power-local-llm/cline-review)，见下方对比。"
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "Dodaios 是什么？",
        content: [
          "**Dodaios 是一个桌面工作区：助手把含糊的需求变成给每个编程智能体的任务说明，启动智能体，并汇报它们改了什么。** 据[首页](https://dodaios.ai/)介绍，任务说明会写明要改什么、不要动什么、如何判断完成，结果会与运行留下的内容核对，例如测试是否运行。",
          "据网站介绍，同一应用还提供终端网格、Git worktree、与 GitHub 相连的代码评审视图、带本地唤醒词的语音、17个插件、22个命令行工具和24个技能文件。它可在你的电脑上运行，也可用 `dodaios serve` 作为无界面服务器运行，开发者称没有 Dodaios 账号，也没有付费套餐。该项目在2026年10月之前叫 Personal Jarvis。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Dodaios 可用一条命令安装，或使用发布页的安装程序；没有应用商店版本。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "一条命令",
            "获取途径": "[安装说明](https://dodaios.ai/)，macOS 和 Linux 用 shell 脚本，Windows 用 PowerShell 脚本"
          },
          {
            "项目": "Windows",
            "获取途径": "[Releases](https://github.com/Dodaios/Dodaios/releases)，Dodaios-Setup-x64.exe，尚未代码签名"
          },
          {
            "项目": "Mac",
            "获取途径": "[Releases](https://github.com/Dodaios/Dodaios/releases)，Apple Silicon 和 Intel 版 DMG，未公证"
          },
          {
            "项目": "Linux",
            "获取途径": "[Releases](https://github.com/Dodaios/Dodaios/releases)，AppImage 和 .deb"
          },
          {
            "项目": "官方网站",
            "获取途径": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            "项目": "源代码",
            "获取途径": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios)，Apache-2.0"
          },
          {
            "项目": "手机",
            "获取途径": "无原生应用；由你的电脑或 dodaios serve 提供的网页应用"
          }
        ],
        note: "最新版本是2026年12月29日发布的 [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)，附有 SHA-256 校验清单和构建来源证明。网站称有记录的实机验收是 Windows 11；macOS 和 Linux 安装程序随每个版本发布。"
      },
      setup: {
        id: "setup-guide",
        title: "如何设置 Dodaios",
        content: [
          "**安装后连接一个模型和一个编程工具，再从你信任的代码库开始，步骤见 [README 快速入门](https://github.com/Dodaios/Dodaios#quick-start)。**"
        ],
        numberedItems: [
          "从[发布页](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)下载安装程序，或使用 [README](https://github.com/Dodaios/Dodaios#install) 中的单行脚本。",
          "按[安装指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)用 SHA-256 清单或 `gh attestation verify <file> -R Dodaios/Dodaios` 校验文件。",
          "启动后在首次设置中添加 API 密钥、登录 `claude` 或 `codex` 等编程 CLI，或选择本地 Ollama 模型。",
          "打开可信的代码库，或点击 Try safe playground repo 使用带一个失败测试的示例项目。",
          "首次只想读取自己的代码时，选择 Plan 模式，让它追踪错误或审查分支。",
          "若希望语音和定时任务等你确认，请在 Settings > Trust and privacy > Without asking 中把应用操作模式设为 Ask。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**Dodaios 需要64位系统、Python 和 Git，以及至少一个可连接的模型或编程智能体。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "系统",
            "来源说明": "64位 Windows、macOS（需 Xcode Command Line Tools）或基于 glibc 的 Linux"
          },
          {
            "项目": "运行环境",
            "来源说明": "Python 3.11 至 3.14 和 Git；缺少 Python 时安装程序会获取，并提示安装 Git"
          },
          {
            "项目": "模型",
            "来源说明": "API 密钥、需登录的套餐，或本地 Ollama、兼容 OpenAI 的本地服务器"
          },
          {
            "项目": "编程智能体",
            "来源说明": "至少一个由你自己登录的智能体命令行，如 Claude Code 或 Codex"
          },
          {
            "项目": "语音",
            "来源说明": "实时通话需要实时语音提供商；唤醒词和听写可在本地运行"
          },
          {
            "项目": "互联网",
            "来源说明": "用于提供商、插件和更新检查；使用 Ollama 加本地语音时没有云端AI流量"
          }
        ],
        note: "硬件要求取决于你选择的本地模型；来源未给出 Dodaios 本身的最低配置。"
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        content: [
          "**据[本地 AI 指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md)，助手可使用 Ollama 或任何兼容 OpenAI 的本地服务器。**"
        ],
        items: [
          "**一键使用：** Use a free local model 读取显存或内存，如缺少 Ollama 则安装，并下载合适的模型。",
          "**自建服务器：** 列出 llama.cpp、vLLM、LM Studio、Hugging Face Transformers Serve 和 TGI；另一台电脑上的服务器属于自托管，并非离线。",
          "**语音模型大小：** 指南列出 Whisper 约3 GB、Parakeet 约490 MB、Piper 约340 MB；Parakeet 和 Piper 无需显卡。",
          "**限制：** 除实验性 Local voice 外语音通话使用实时服务商，编程 CLI 仍调用各自服务商。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**Dodaios 把任务书、十种编程智能体、工作区和结果核对整合在一个应用中。**"
        ],
        items: [
          "**任务说明。** 助手为每个智能体写一份带背景和完成标准的任务说明，你可以在该智能体的线程里读到。",
          "**十个编程智能体。** Claude Code、Codex、Cursor CLI、OpenCode、Kimi Code、GLM Coding Plan、Grok Build、Antigravity、DeepSeek Harness 和 Devin，另可添加自定义命令行。",
          "**工作区。** 线程和四窗格终端网格、一键 Git worktree、SSH 主机，以及只在你点击按钮后才把评审发到 GitHub 的评审视图。",
          "**核对结果。** 汇报的工作会与运行留下的内容核对；完整判定还会读取 diff 和 GitHub 检查。",
          "**本地模型。** Ollama 或兼容 OpenAI 的本地服务器（llama.cpp、vLLM、LM Studio 等）可为助手提供服务，听写可使用[离线语音识别](https://github.com/Dodaios/Dodaios)。",
          "**插件与安全闸。** 17个插件、任意 MCP 服务器，以及位于四级安全闸之后、有113条拒绝规则的22个命令行工具。网站称多数插件在记录实机检查前带有 Preview 标记。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**以下示例来自项目 README，并非测试结果。**"
        ],
        items: [
          "**委派改动：** 用文字或语音描述，助手查阅以往的项目决定，写出含文件路径和测试命令的任务书。",
          "**同时做两件事：** 开启并行编程线程，最多四个并排比较。",
          "**合并前核对：** 对委派的运行记录提交和差异，查找被削弱或删除的检查，并获取 GitHub 检查状态。",
          "**用手机跟进：** 扫码连接移动网页应用，批准命令并查看进度。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据[架构页面](https://dodaios.ai/architecture/)，对话、Markdown 记忆、文档和设置均为本地文件，没有 Dodaios 账号，也没有云同步。** 提示词上下文会发给你选择的模型提供商，不会发给 Dodaios 的云服务器。API 密钥和令牌保存在操作系统的钥匙串中。",
          "其他网络用途包括：向 GitHub Releases 检查更新、插件和命令行工具与你连接的服务通信，以及位于 Cloudflare 的 token.personaljarvis.ai 令牌中转，用于 Google、Slack 和 Figma 登录，据该页面它不会看到对话或文件。页面称应用不含遥测、分析或崩溃上传。[隐私政策](https://dodaios.ai/privacy/)针对网站，网站不设置 Cookie。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是开发者的说法，不是审计结果。版权信息页和隐私政策给出了德国的运营者地址。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为每个对话都会询问。** 旧对话保持原模式，语音和定时任务另有设置。",
          "**以为委派的智能体跟随对话模式。** [安全指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)称它使用编程工具自身的默认设置，README 称委派线程在你调低前以完全访问打开；请查看线程模式。",
          "**把 Bypass 当成无关紧要的设置。** 安全指南称该模式下不询问，只有拦截规则能阻止；README 列出更多例外，请勿依赖。",
          "**保存过宽的 Always allow 规则。** 匹配的调用将不再确认；请在 Without asking 中复查并撤销多余规则。",
          "**把批准当作安全网。** 指南称批准不保证成功，也不能撤销已完成的影响。",
          "**macOS 提示应用已损坏时跳过校验。** 镜像未经公证；请先校验文件，再按[安装指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)操作。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**已经付费使用 Claude Code、Codex 等的开发者**，希望在一个窗口里处理任务说明、worktree 和结果。",
          "**想让助手使用本地 Ollama 的用户**，编程仍交给云端智能体。",
          "**在 GitHub 上评审智能体工作的团队**，希望评审视图紧邻收件箱。"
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
            "工具": "[Emdash](/zh/power-local-llm/emdash-review)",
            "定位": "并行运行编程智能体命令行的桌面工作区",
            "适用场景": "想要只面向代码的多智能体工作区时"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "定位": "面向终端的开源编程智能体",
            "适用场景": "想在终端中用一个支持众多提供商的智能体时"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "定位": "面向编辑器的开源编程智能体",
            "适用场景": "在 VS Code 中工作并偏好编辑器扩展时"
          }
        ],
        note: "当前价格、许可证和平台请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Dodaios 免费吗？",
            a: "应用免费开源，采用 Apache-2.0，没有 Dodaios 账号，也没有付费套餐。你向自己的模型或编程智能体提供商付费，或使用本地 Ollama 模型。"
          },
          {
            q: "它会合并或转售我的AI订阅吗？",
            a: "据 FAQ，不会：Dodaios 不出售模型访问，而是启动各工具官方的命令行程序，由你自己登录。你的使用遵循各提供商自己的条款。"
          },
          {
            q: "能完全离线运行吗？",
            a: "助手可以：据 [README](https://github.com/Dodaios/Dodaios)，已下载的 Ollama 模型加本地语音识别可完全离线运行。语音通话除实验性的 Local voice 外使用实时服务商，启动的编程智能体仍会调用各自的服务商。"
          },
          {
            q: "新对话会在操作前询问吗？",
            a: "会，自7.4.1版起：据[安全指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)，新对话以 Ask before acting 开始。7.4.0 及更早版本创建的对话保持 Bypass permissions；语音、定时任务和任务的应用操作默认为 Bypass。"
          },
          {
            q: "安装程序签名了吗？",
            a: "还没有。代码签名政策称 Windows 安装程序未签名，macOS 磁盘映像未公证，因此 Windows SmartScreen 和 macOS Gatekeeper 可能在首次启动时警告。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Dodaios 适合已经在用编程智能体、希望由一个助手写任务书、并行运行智能体并核对委派任务改动的开发者，助手也可选用本地 Ollama。它仍是活跃的测试版：请检查权限模式，尤其是语音和定时任务；运行未签名的 Windows 安装程序或未公证的 macOS 镜像前先校验；云端智能体会把上下文发送给各自服务商。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Dodaios 代码库](https://github.com/Dodaios/Dodaios)，README，2027年1月1日查阅。",
          "[7.4.1 版发布页](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)，2026年12月29日。",
          "[安全与批准](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)，2026年12月28日复核。",
          "[本地 AI 服务](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md)与[安装指南](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)。",
          "[Dodaios 官网](https://dodaios.ai/)与[架构页](https://dodaios.ai/architecture/)；查阅时架构页仍描述旧的 Bypass 默认值。",
          "[代码签名政策](https://dodaios.ai/code-signing/)与[隐私政策](https://dodaios.ai/privacy/)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Emdash 评测](/zh/power-local-llm/emdash-review)，面向代码的多智能体工作区。",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review)，面向终端的开源编程智能体。",
          "[Cline 评测](/zh/power-local-llm/cline-review)，面向编辑器的编程智能体。",
          "[本地AI软件目录](/zh/directory)，更多本地AI工具。"
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Dodaios 리뷰: 코딩 에이전트 지시서를 써 주는 앱",
    seoTitle: "Dodaios 리뷰: 코딩 에이전트 지시서를 써 주는 앱",
    intro: "Dodaios는 무료 오픈소스 데스크톱 앱입니다. 하나의 어시스턴트가 코딩 에이전트마다 저장소에 맞춘 지시서를 쓰고, 한 채팅에서 나란히 실행한 뒤 바뀐 내용을 알려 줍니다. [README](https://github.com/Dodaios/Dodaios)에 따르면 본인의 요금제, API 키, 로컬 Ollama 모델로 동작하며 Dodaios 계정이 필요 없습니다. 2026년 10월까지는 Personal Jarvis였습니다. 2026년 12월 29일 [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)부터 새 채팅은 기본으로 승인을 요청합니다.",
    metaDescription: "Dodaios 리뷰: Claude Code, Codex 등의 지시서를 쓰고 나란히 실행하는 무료 오픈소스 앱입니다. 로컬 Ollama를 지원하며 7.4.1부터 새 채팅은 승인을 요청합니다.",
    twitterDescription: "어시스턴트 하나가 에이전트별 지시서를 쓰고 나란히 실행해 보고합니다. 무료 오픈소스, 로컬 Ollama 지원.",
    audience: "여러 코딩 에이전트를 쓰며 요구 사양, 기본 권한 모드, 외부로 나가는 데이터를 알고 싶은 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Dodaios 리뷰",
    targetKeywords: [
      "dodaios",
      "dodaios 리뷰",
      "personal jarvis dodaios",
      "코딩 에이전트 워크스페이스",
      "claude code codex 함께 사용",
      "dodaios ollama",
      "오픈소스 에이전트 IDE"
    ],
    current_models_mentioned: [
      "Claude Code",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "Ollama"
    ],
    leadAnswerBlock: "**Dodaios는 Windows, macOS, Linux용 무료 오픈소스 앱으로, 하나의 어시스턴트가 코딩 에이전트마다 지시서를 쓰고 Claude Code와 Codex 같은 에이전트를 나란히 실행해 바뀐 내용을 확인합니다.** **본인의 요금제, 키, 로컬 Ollama 모델로 동작하며 7.4.1부터 새 채팅은 실행 전에 묻습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Dodaios는 로컬에서 동작하며 텔레메트리를 보냅니까?",
        answer: "제작자에 따르면 채팅, 메모리, 설정은 로컬 파일로 남고 앱에는 텔레메트리, 분석, 충돌 보고 전송이 없습니다. 다만 Ollama 같은 로컬 서버를 쓰지 않으면 프롬프트는 선택한 모델 제공업체로 전송됩니다.",
        bullets: [
          "64비트 Windows, macOS 또는 glibc Linux와 Python 3.11~3.14, Git이 필요하며 부족한 것은 설치 프로그램이 받습니다.",
          "앱은 Apache-2.0으로 무료이며, 비용은 내가 쓰는 모델이나 에이전트 제공업체에 냅니다.",
          "7.4.1부터 새 채팅은 실행 전에 묻습니다. 이전 채팅, 음성, 예약 작업은 다를 수 있습니다."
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
        label: "Dodaios를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Dodaios란?",
        anchor: "what-is-dodaios"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Dodaios 설정 방법",
        anchor: "setup-guide"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "출처로 확인된 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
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
            text: "Dodaios는 코딩 에이전트용 지시서를 쓰고, 하나의 작업 공간에서 나란히 실행하며, 에이전트의 보고를 확인하는 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "원하는 것을 쉬운 말로 설명하면 Dodaios가 Claude Code나 Codex 같은 에이전트마다 별도의 지시를 쓰고, 각자의 Git worktree에서 시작해 무엇을 바꿨는지 알려 줍니다."
          }
        ],
        items: [
          "유지보수: 7.4.1 버전이 2026년 12월 29일에 [공개](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)되었고 저장소의 마지막 커밋은 2027년 1월 1일입니다.",
          "에이전트: Claude Code, Codex, OpenCode 등 10개가 내장되어 있으며 각각 공식 명령줄 도구로 실행되고 로그인은 직접 합니다.",
          "라이선스: Apache-2.0이며 사이트에 따르면 1.6.0까지와 5.7.0은 MIT로 남습니다.",
          "운영자: [운영자 정보](https://dodaios.ai/imprint/)에는 독일의 개인 운영자가 나와 있고, 사이트는 Dodaios 기여자를 표기합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "여기 내용은 모두 Dodaios 사이트와 저장소에서 가져왔습니다. PromptQuorum은 Dodaios를 실행하지 않았으므로 지시서 품질, 속도, 사용 편의성은 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Dodaios를 설치하기 전에",
        content: [
          "**실제 저장소에서 에이전트를 돌리기 전에 권한 모드와 설치 파일을 확인하세요.**"
        ],
        items: [
          "권한: [안전 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)에 따르면 새 채팅은 Ask before acting으로 시작합니다. 7.4.0까지는 Bypass permissions로 시작했고, 기존 채팅은 모드를 유지합니다. 음성, 예약 작업, 미션에는 권한 전환이 없으며 앱 동작의 기본값은 아무것도 묻지 않는 Bypass입니다. Settings > Trust and privacy > Without asking에서 바꿀 수 있습니다.",
          "제한: macOS 이미지는 Apple 공증을 받지 않았고 Windows 설치 프로그램은 아직 코드 서명이 없어 처음 실행할 때 시스템이 경고합니다([코드 서명 정책](https://dodaios.ai/code-signing/)).",
          "주의: 빠른 설치는 GitHub의 스크립트를 셸에 넘기는 한 줄 명령입니다. 릴리스 페이지에는 설치 프로그램과 체크섬도 있어 미리 확인할 수 있습니다.",
          "대안: [Emdash](/ko/power-local-llm/emdash-review), [OpenCode](/ko/power-local-llm/opencode-review), [Cline](/ko/power-local-llm/cline-review)을 아래에서 비교합니다."
        ]
      },
      overview: {
        id: "what-is-dodaios",
        title: "Dodaios란?",
        content: [
          "**Dodaios는 어시스턴트가 막연한 요청을 각 코딩 에이전트용 지시서로 바꾸고, 에이전트를 실행해 변경 내용을 보고하는 데스크톱 작업 공간입니다.** [첫 화면](https://dodaios.ai/)에 따르면 지시서에는 바꿀 것, 건드리지 않을 것, 끝났는지 확인하는 방법이 적히고, 결과는 테스트가 실행됐는지처럼 실행 후 남은 것과 대조됩니다.",
          "사이트에 따르면 같은 앱에 터미널 그리드, Git worktree, GitHub와 연결된 코드 리뷰 화면, 로컬 호출어 음성, 플러그인 17개, 명령줄 도구 22개, 스킬 파일 24개가 있습니다. 내 컴퓨터에서 실행하거나 `dodaios serve`로 서버처럼 실행할 수 있으며, 제작자는 Dodaios 계정과 유료 요금제가 없다고 밝힙니다. 이 프로젝트는 2026년 10월까지 Personal Jarvis였습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Dodaios는 명령 한 줄이나 릴리스 페이지의 설치 프로그램으로 설치합니다. 스토어 앱은 없습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "명령 한 줄",
            "받는 방법": "[설치 안내](https://dodaios.ai/), macOS와 Linux는 셸 스크립트, Windows는 PowerShell 스크립트"
          },
          {
            "항목": "Windows",
            "받는 방법": "[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, 아직 코드 서명 없음"
          },
          {
            "항목": "Mac",
            "받는 방법": "[Releases](https://github.com/Dodaios/Dodaios/releases), Apple Silicon과 Intel용 DMG, 공증 없음"
          },
          {
            "항목": "Linux",
            "받는 방법": "[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage와 .deb"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[dodaios.ai](https://dodaios.ai/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0"
          },
          {
            "항목": "휴대폰",
            "받는 방법": "네이티브 앱 없음, 컴퓨터나 dodaios serve가 제공하는 웹 앱"
          }
        ],
        note: "최신 버전은 2026년 12월 29일의 [7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)이며 SHA-256 목록과 빌드 출처 증명이 함께 제공됩니다. 사이트에 따르면 기록된 실기 확인은 Windows 11이고, macOS와 Linux 설치 프로그램은 매 릴리스에 포함됩니다."
      },
      setup: {
        id: "setup-guide",
        title: "Dodaios 설정 방법",
        content: [
          "**설치한 뒤 모델과 코딩 도구를 하나씩 연결하고 신뢰하는 저장소에서 시작합니다. [README 빠른 시작](https://github.com/Dodaios/Dodaios#quick-start)의 순서입니다.**"
        ],
        numberedItems: [
          "[릴리스 페이지](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1)에서 설치 파일을 받거나 [README](https://github.com/Dodaios/Dodaios#install)의 한 줄 스크립트를 사용합니다.",
          "[설치 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)대로 SHA-256 목록이나 `gh attestation verify <file> -R Dodaios/Dodaios`로 파일을 검증합니다.",
          "실행 후 첫 설정에서 API 키를 넣거나 `claude`, `codex` 같은 코딩 CLI에 로그인하거나 로컬 Ollama 모델을 고릅니다.",
          "신뢰하는 저장소를 열거나 Try safe playground repo를 눌러 실패하는 테스트가 있는 예제 프로젝트를 씁니다.",
          "내 코드를 처음에는 읽기만 하려면 Plan 모드에서 버그 추적이나 브랜치 검토를 요청합니다.",
          "음성과 예약 작업이 확인을 기다리게 하려면 Settings > Trust and privacy > Without asking에서 앱 동작 모드를 Ask로 둡니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Dodaios에는 64비트 시스템, Python과 Git, 그리고 연결할 모델이나 코딩 에이전트가 하나 이상 필요합니다.**"
        ],
        columns: [
          "항목",
          "출처 내용"
        ],
        rows: [
          {
            "항목": "시스템",
            "출처 내용": "64비트 Windows, macOS(Xcode Command Line Tools 필요), glibc 기반 Linux"
          },
          {
            "항목": "실행 환경",
            "출처 내용": "Python 3.11~3.14와 Git, Python이 없으면 설치 프로그램이 받고 Git 설치를 안내"
          },
          {
            "항목": "모델",
            "출처 내용": "API 키, 로그인하는 요금제, 로컬 Ollama 또는 OpenAI 호환 로컬 서버"
          },
          {
            "항목": "에이전트",
            "출처 내용": "Claude Code, Codex처럼 직접 로그인하는 에이전트 CLI 하나 이상"
          },
          {
            "항목": "음성",
            "출처 내용": "라이브 통화에는 실시간 음성 제공업체 필요, 호출어와 받아쓰기는 로컬 실행 가능"
          },
          {
            "항목": "인터넷",
            "출처 내용": "제공업체, 플러그인, 업데이트 확인용. 로컬 음성과 Ollama를 쓰면 클라우드 AI 통신 없음"
          }
        ],
        note: "하드웨어 요구 사항은 고르는 로컬 모델에 따라 다르며, Dodaios 자체의 최소 사양은 출처에 없습니다."
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        content: [
          "**[로컬 AI 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md)에 따르면 어시스턴트는 Ollama나 OpenAI 호환 로컬 서버로 실행할 수 있습니다.**"
        ],
        items: [
          "**원클릭:** Use a free local model이 GPU 메모리나 RAM을 읽고, Ollama가 없으면 설치한 뒤 맞는 모델을 내려받습니다.",
          "**직접 서버:** llama.cpp, vLLM, LM Studio, Hugging Face Transformers Serve, TGI가 안내됩니다. 다른 컴퓨터의 서버는 자체 호스팅이며 오프라인이 아닙니다.",
          "**음성 모델 크기:** 안내는 Whisper 약 3GB, Parakeet 약 490MB, Piper 약 340MB를 제시하며 Parakeet와 Piper는 GPU가 필요 없습니다.",
          "**한계:** 실험적인 Local voice를 빼면 음성 통화는 실시간 제공업체를 쓰고 코딩 CLI는 각자 제공업체를 호출합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**Dodaios는 지시서, 코딩 에이전트 10종, 작업 공간, 결과 확인을 한 앱에 모았습니다.**"
        ],
        items: [
          "**지시서.** 어시스턴트가 에이전트마다 맥락과 완료 기준이 담긴 지시서를 쓰며, 각 에이전트의 스레드에서 읽을 수 있습니다.",
          "**코딩 에이전트 10개.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness, Devin과 사용자 지정 CLI.",
          "**작업 공간.** 스레드와 4분할 터미널 그리드, 클릭 한 번의 Git worktree, SSH 호스트, 버튼을 누를 때만 GitHub로 리뷰를 보내는 리뷰 화면.",
          "**확인된 결과.** 보고된 작업은 실행 후 남은 것과 대조되며, 전체 판정은 diff와 GitHub 검사도 읽습니다.",
          "**로컬 모델.** Ollama나 OpenAI 호환 로컬 서버(llama.cpp, vLLM, LM Studio 등)가 어시스턴트를 맡을 수 있고, 받아쓰기는 [오프라인 음성 인식](https://github.com/Dodaios/Dodaios)을 쓸 수 있습니다.",
          "**플러그인과 안전 게이트.** 플러그인 17개, 모든 MCP 서버, 거부 패턴 113개가 있는 4단계 게이트 뒤의 명령줄 도구 22개. 사이트에 따르면 대부분의 플러그인은 실기 확인이 기록될 때까지 Preview 표시가 붙습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**아래는 프로젝트 README의 내용이며 테스트 결과가 아닙니다.**"
        ],
        items: [
          "**변경 맡기기:** 글이나 음성으로 설명하면 이전 프로젝트 결정을 찾아 파일 경로와 테스트 명령이 담긴 지시서를 씁니다.",
          "**두 작업 동시에:** 병렬 코딩 스레드를 열고 최대 네 개를 나란히 비교합니다.",
          "**병합 전 확인:** 위임한 실행은 커밋과 diff를 기록하고 약화되거나 삭제된 검사를 찾고 GitHub 검사 상태를 가져옵니다.",
          "**휴대폰으로 확인:** 모바일 웹 앱을 QR로 연결해 명령을 승인하고 진행 상황을 봅니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[아키텍처 페이지](https://dodaios.ai/architecture/)에 따르면 채팅, Markdown 메모리, 문서, 설정은 로컬 파일이고 Dodaios 계정도 클라우드 동기화도 없습니다.** 프롬프트 맥락은 선택한 모델 제공업체로 가며 Dodaios 클라우드 서버로는 가지 않습니다. API 키와 토큰은 운영체제 키체인에 저장됩니다.",
          "그 밖의 네트워크 사용은 GitHub Releases의 업데이트 확인, 연결한 서비스와 통신하는 플러그인과 명령줄 도구, Cloudflare의 token.personaljarvis.ai 토큰 중계입니다. 중계는 Google, Slack, Figma 로그인을 처리하지만 페이지에 따르면 채팅이나 파일은 보지 않습니다. 페이지는 앱에 텔레메트리, 분석, 충돌 업로드가 없다고 합니다. [개인정보 처리방침](https://dodaios.ai/privacy/)은 웹사이트에 관한 것이며 쿠키를 쓰지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 제작자의 설명일 뿐 감사 결과가 아닙니다. 운영자 정보와 개인정보 처리방침에는 독일의 운영자 주소가 나와 있습니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**모든 채팅이 물어본다고 생각하기.** 이전 채팅은 모드를 유지하고 음성과 예약 작업은 별도 설정입니다.",
          "**위임된 에이전트가 채팅 모드를 따른다고 생각하기.** [안전 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)는 코딩 도구 자체의 기본값을 쓴다고 하고, README는 위임 스레드가 낮추기 전까지 전체 권한으로 열린다고 합니다. 스레드 모드를 확인하세요.",
          "**Bypass를 가벼운 설정으로 보기.** 안전 안내에 따르면 아무것도 묻지 않고 차단 규칙만 막습니다. README는 예외를 더 적고 있지만 의존하지 마세요.",
          "**넓은 Always allow 규칙 저장하기.** 해당 호출의 확인이 사라집니다. Without asking에서 검토하고 불필요한 것은 취소하세요.",
          "**승인을 안전망으로 여기기.** 안내에 따르면 승인은 성공을 보장하지 않으며 이미 일어난 결과를 되돌리지 않습니다.",
          "**macOS가 손상됐다고 해도 검증 건너뛰기.** 이미지는 공증되지 않았습니다. 먼저 파일을 검증한 뒤 [설치 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md)를 따르세요."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**이미 Claude Code나 Codex 등을 결제 중인 개발자**로, 지시서, worktree, 결과를 한 창에서 다루려는 분.",
          "**어시스턴트에 로컬 Ollama를 쓰고 싶은 사용자**로, 코딩은 클라우드 에이전트에 맡기는 분.",
          "**에이전트의 작업을 GitHub에서 검토하는 팀**으로, 받은편지함 옆에 리뷰 화면을 원하는 분."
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
            "도구": "[Emdash](/ko/power-local-llm/emdash-review)",
            "무엇인가": "코딩 에이전트 CLI를 병렬로 실행하는 데스크톱 작업 공간",
            "선택할 때": "코드 전용 멀티 에이전트 환경이 필요할 때"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "무엇인가": "터미널용 오픈소스 코딩 에이전트",
            "선택할 때": "여러 제공업체를 지원하는 에이전트 하나를 터미널에서 쓰고 싶을 때"
          },
          {
            "도구": "[Cline](/ko/power-local-llm/cline-review)",
            "무엇인가": "에디터용 오픈소스 코딩 에이전트",
            "선택할 때": "VS Code에서 작업하며 확장 프로그램을 선호할 때"
          }
        ],
        note: "현재 가격, 라이선스, 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Dodaios는 무료입니까?",
            a: "앱은 Apache-2.0의 무료 오픈소스이며 Dodaios 계정도 유료 요금제도 없습니다. 비용은 내가 쓰는 모델이나 코딩 에이전트 제공업체에 내거나 로컬 Ollama 모델을 씁니다."
          },
          {
            q: "내 AI 구독을 모으거나 되팔지 않습니까?",
            a: "FAQ에 따르면 그렇지 않습니다. Dodaios는 모델 접근을 팔지 않고 각 도구의 공식 명령줄 프로그램을 실행하며 로그인은 직접 합니다. 사용은 각 제공업체의 약관을 따릅니다."
          },
          {
            q: "완전히 오프라인으로 쓸 수 있습니까?",
            a: "어시스턴트는 가능합니다. [README](https://github.com/Dodaios/Dodaios)에 따르면 내려받은 Ollama 모델과 로컬 음성 인식으로 완전히 오프라인에서 동작합니다. 음성 통화는 실험적인 Local voice를 빼면 실시간 제공업체를 쓰고, 실행한 코딩 에이전트는 각자의 제공업체를 호출합니다."
          },
          {
            q: "새 채팅은 실행 전에 묻나요?",
            a: "네, 7.4.1부터입니다. [안전 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md)에 따르면 새 채팅은 Ask before acting으로 시작합니다. 7.4.0 이하에서 만든 채팅은 Bypass permissions를 유지하며, 음성, 예약 작업, 미션의 앱 동작은 기본이 Bypass입니다."
          },
          {
            q: "설치 프로그램에 서명이 있습니까?",
            a: "아직 없습니다. 코드 서명 정책에 따르면 Windows 설치 프로그램은 서명되지 않았고 macOS 이미지는 공증되지 않아, Windows SmartScreen이나 macOS Gatekeeper가 처음 실행할 때 경고할 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Dodaios는 이미 코딩 에이전트를 쓰면서 지시서 작성, 병렬 실행, 위임한 작업의 diff 확인을 어시스턴트 하나에 맡기려는 개발자에게 맞습니다. 어시스턴트는 로컬 Ollama도 선택할 수 있습니다. 활발한 베타이므로 음성과 예약 작업의 권한 모드를 확인하고, 서명 없는 Windows 설치 파일이나 공증되지 않은 macOS 이미지는 실행 전에 검증하세요. 클라우드 에이전트는 문맥을 제공업체로 보냅니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Dodaios 저장소](https://github.com/Dodaios/Dodaios), README, 2027년 1월 1일 확인.",
          "[릴리스 7.4.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1), 2026년 12월 29일.",
          "[안전과 승인](https://github.com/Dodaios/Dodaios/blob/main/docs/product/privacy-safety-and-support/safety-and-approvals.md), 2026년 12월 28일 검토.",
          "[로컬 AI 제공자](https://github.com/Dodaios/Dodaios/blob/main/docs/product/personalize-and-connect/local-ai-providers.md)와 [설치 안내](https://github.com/Dodaios/Dodaios/blob/main/docs/product/start-here/install-dodaios.md).",
          "[Dodaios 사이트](https://dodaios.ai/)와 [아키텍처 페이지](https://dodaios.ai/architecture/). 아키텍처 페이지는 확인 시점에 이전 Bypass 기본값을 설명하고 있었습니다.",
          "[코드 서명 정책](https://dodaios.ai/code-signing/)과 [개인정보 처리방침](https://dodaios.ai/privacy/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review), 코드용 멀티 에이전트 작업 공간.",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review), 터미널용 오픈소스 코딩 에이전트.",
          "[Cline 리뷰](/ko/power-local-llm/cline-review), 에디터용 코딩 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory), 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://github.com/Dodaios/Dodaios"
  }
}
