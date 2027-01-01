// DeskDive Review: unsigned builds, no paid audit, local Ollama use and data flow (FeatureAppPost)
// Slug: deskdive-review
// Companion to: cua-review, usecomputer-review, open-interpreter-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): deskdive.dev (home, /local-first/, /what-leaves-your-computer/; robots.txt allows all agents; /about and /privacy return 404),
// the lymvista/DeskDive GitHub repository (README, LICENSE-MIT and LICENSE-APACHE, GOVERNANCE.md, SECURITY.md signing and audit status, docs/macos.md,
// release v0.5.1 published 2026-12-25 with assets and SHA256SUMS). The README comparison table against OpenAI Skydive and the README benchmark numbers are
// deliberately not repeated. No price page or paid plan: free. No operator named beyond a GitHub account: no HQ country, no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. No currency figures, so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://deskdive.dev/",
    "nugget": {
      "angle": "your own mouse or keyboard pauses the agent",
      "fact": "The README says moving the mouse or pressing a key pauses automation immediately and high-risk actions wait at a local Confirm dialog that MCP tools cannot click.",
      "sourceUrl": "https://github.com/lymvista/DeskDive/blob/main/README.md",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive Review: AI Desktop Control That Pauses for You",
    "seoTitle": "DeskDive Review: AI Desktop Control That Pauses for You",
    "intro": "DeskDive is a free Rust program that, per its maker, lets an AI model or coding agent see your screen and use the mouse and keyboard on Linux, macOS and Windows. This review reflects its website, README, security page and release notes read on 1 January 2027.",
    "metaDescription": "DeskDive review: free open-source Rust tool for AI desktop control that pauses when you touch mouse or keyboard, per its maker. Local Ollama works.",
    "twitterDescription": "DeskDive review: free Rust desktop control for AI agents. Per the README, your mouse or keyboard pauses a run and risky steps wait for your local Confirm click.",
    "audience": "People who want to know whether DeskDive can run with a local model, what its unsigned downloads and missing audit mean, what leaves the computer, and which claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeskDive review",
    "targetKeywords": [
      "deskdive review",
      "deskdive ai",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive unsigned",
      "deskdive desktop control agent"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDive lets an AI model or coding agent use your desktop while you stay in charge: per its README, moving your mouse or pressing a key pauses the automation at once, and high-risk actions wait for a Confirm click that MCP tools cannot make.** It is free (MIT or Apache-2.0), a single Rust binary under 25 MiB per the maker, and can run with a local Ollama model. Per the maker’s security page, macOS builds are unsigned and not notarized and Windows releases currently ship unsigned.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes DeskDive worth trying?",
        "answer": "Control stays with you: per the README, your own mouse or keyboard input pauses a run, and high-risk actions stop at a local Confirm dialog that MCP tools cannot click. It also plugs into six coding agents and works with local Ollama.",
        "bullets": [
          "One binary under 25 MiB with no GPU needed by default, per the README.",
          "Connects to Claude Code, Codex, OpenCode, Cursor, Antigravity or GitHub Copilot CLI over MCP.",
          "With Ollama and Whisper on 127.0.0.1, the maker says nothing leaves the machine.",
          "Free and open source under MIT or Apache-2.0."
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
        "label": "Before You Install DeskDive",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is DeskDive?",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up DeskDive",
        "anchor": "how-to-set-up"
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
            "text": "DeskDive is a Rust program that lets a model or coding agent look at the screen and use the mouse and keyboard, with local or cloud models."
          },
          {
            "type": "plain-terms",
            "text": "You install one binary, connect Ollama or a cloud provider, and either run its terminal console or let a coding agent call it over MCP."
          }
        ],
        "items": [
          "Maintenance: version 0.5.2 was published on 26 December 2026 and the repository was updated on 29 December; GitHub lists it as created on 15 December 2026.",
          "Setup: one install script or one archive per platform; no model is connected by default.",
          "Models: Ollama on loopback for local use, or DeepSeek, Gemini, Qwen, Anthropic and OpenAI-compatible endpoints you configure.",
          "Maker: a GitHub user account; the site has no about or privacy page, and GOVERNANCE.md says it is maintained by its creator."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked DeskDive. Speed, safety and privacy statements below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install DeskDive",
        "content": "**DeskDive controls your mouse and keyboard and can send screenshots to a cloud provider, so read its unsigned-build and data-flow notes before you run it.**",
        "items": [
          "Per the [security page](https://deskdive.dev/what-leaves-your-computer/) and [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), macOS archives are unsigned and not notarized, Windows archives currently ship unsigned while the certificate is pending, and no paid independent penetration test has been completed.",
          "Known limits: the README says Wayland support is capture-only pending hardware verification and that X11 is the full-featured Linux path.",
          "Be careful: a model with screen and input access can act on what it sees, and the maker states that no desktop agent can guarantee full immunity from instructions hidden in web pages or app text. Per the security page, a non-loopback address, including one on your home network, sends screen data off the computer.",
          "Alternatives: [Cua](/power-local-llm/cua-review), [usecomputer](/power-local-llm/usecomputer-review) or [Open Interpreter](/power-local-llm/open-interpreter-review), depending on whether you want sandboxes, a plain command-line layer or a code-running agent."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "What Is DeskDive?",
        "content": [
          "**DeskDive is a single Rust binary (the maker sets a 25 MiB ceiling) that runs a local daemon and a command-line interface so a model can observe the screen and operate the desktop.** Per the README, you can use it standalone through a terminal console with voice and on-screen annotations, or connect it to coding agents over stdio MCP with `deskdive connect`.",
          "The project is published on GitHub as [lymvista/DeskDive](https://github.com/lymvista/DeskDive) and on [deskdive.dev](https://deskdive.dev/), whose pages are in English with translated READMEs. The README describes it as an alternative to OpenAI’s Skydive. The site names no company or person as operator, and its about and privacy addresses return a not-found page."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**DeskDive is downloaded as one archive per platform from GitHub Releases, or installed with a script from deskdive.dev.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "How to get it": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Option": "Linux ARM64",
            "How to get it": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Option": "Mac, Apple Silicon",
            "How to get it": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "Option": "Mac, Intel",
            "How to get it": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "Option": "Windows (x64)",
            "How to get it": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "Option": "Install script (Linux, Mac)",
            "How to get it": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "Option": "Install script (Windows)",
            "How to get it": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "Option": "Checksums",
            "How to get it": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "Option": "Website",
            "How to get it": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "Option": "Privacy and security",
            "How to get it": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "Version reviewed: 0.5.2, published on 26 December 2026 per the GitHub release page. The maker says to verify downloads against SHA256SUMS, and the install scripts run code piped from the web, so read them first. The project is free; no paid plan was found."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "How to Set Up DeskDive",
        "content": [
          "**The order follows the README quick start.**"
        ],
        "numberedItems": [
          "Install with the script from the [README quick start](https://github.com/lymvista/DeskDive#quick-start) (`curl` on Linux and macOS, `irm` on Windows) or download the archive for your system.",
          "Check the download against SHA256SUMS.",
          "Run `deskdive self-check` (offline) and `deskdive doctor --json` to see what still needs setting up.",
          "On macOS, grant Screen Recording and Accessibility, then restart your terminal or agent.",
          "Connect your agent with `deskdive connect claude-code` (or another supported host), or open the console with `deskdive ui`.",
          "For a first run, use Guide mode: it observes and annotates without sending input."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**DeskDive needs no GPU by default; what you need depends on the model you connect and on your desktop.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Linux",
            "What the sources say": "X11 is full-featured; Wayland is capture-only; GLIBC 2.39 or newer"
          },
          {
            "Item": "macOS",
            "What the sources say": "Apple Silicon or Intel; Screen Recording and Accessibility permissions"
          },
          {
            "Item": "Windows",
            "What the sources say": "x64 archive"
          },
          {
            "Item": "Local model",
            "What the sources say": "Ollama on 127.0.0.1 with a model you choose"
          },
          {
            "Item": "Local speech",
            "What the sources say": "An OpenAI-compatible Whisper server on loopback"
          },
          {
            "Item": "Source build",
            "What the sources say": "Rust 1.89 or newer"
          }
        ],
        "note": "No GPU is required by default, per the README."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Per the maker’s [local-first page](https://deskdive.dev/local-first/), you can keep every role on your own computer.**"
        ],
        "columns": [
          "Role",
          "Local setting",
          "Note"
        ],
        "rows": [
          {
            "Role": "Brain",
            "Local setting": "Ollama on 127.0.0.1",
            "Note": "You choose the vision model"
          },
          {
            "Role": "Speech",
            "Local setting": "Whisper server on loopback",
            "Note": "OpenAI-compatible"
          },
          {
            "Role": "Decide / Motor",
            "Local setting": "`local` / `direct`",
            "Note": "Direct makes no network calls"
          },
          {
            "Role": "Verify",
            "Local setting": "`os`",
            "Note": "Stays on the machine"
          }
        ],
        "note": "Only 127.0.0.1, ::1 and localhost count as local. The maker’s sample configuration uses a placeholder model name."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or the project’s pages.**"
        ],
        "items": [
          "**MCP for coding agents.** `deskdive connect` registers it with Claude Code, Codex, OpenCode, Cursor, Antigravity or GitHub Copilot CLI and exposes six stdio tools.",
          "**Standalone console.** `deskdive ui` opens a terminal console with voice, on-screen annotations and eight interface languages.",
          "**Safety modes.** Standard asks before risky steps, Reduced and Unattended skip some prompts, and Guide only annotates without sending input.",
          "**Human takeover.** Physical mouse or keyboard input, or pressing Esc twice, pauses a run; the Confirm button must be clicked on the desktop and cannot be approved over MCP.",
          "**Model roles.** Separate settings for speech, brain, decide, motor and verify, with a spending cap per session for cloud providers.",
          "**Launching other agents.** It can start installed agent command-line tools such as Claude Code or Codex from its own console."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**UI bug check.** The README example: ask your agent to look at the open browser tab, find why a sidebar overlaps and fix the CSS.",
          "**Walk through a dialog.** Ask it to go through an export flow and report broken controls.",
          "**Show, do not click.** Use Guide mode to highlight where to configure proxy rules.",
          "**Watch a build.** Ask it to tell you when a terminal build finishes or fails."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Pointing it at Ollama on another machine.** A LAN address such as 192.168.x.x sends screen data off this computer.",
          "**Expecting Stop to undo.** Per SECURITY.md, Stop cancels pending work but cannot undo a click or recall data already sent.",
          "**Assuming a pause ends recording.** An ordinary pause can leave Watch or recording running; use `deskdive record stop`.",
          "**Skipping the restart on macOS.** New permissions apply only after you reopen the terminal or agent host.",
          "**Typing into Calculator on macOS.** A user report ([issue #440](https://github.com/lymvista/DeskDive/issues/440), open when read) says `type_text` drops text in some apps."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker, DeskDive has no built-in analytics or crash uploader, and with Ollama and Whisper on 127.0.0.1 nothing leaves the machine.** The security page lists what each role sends when it points to a remote host: screen frames, prompts and optional microphone audio go to the provider you configure, and a private network address counts as outside the computer.",
          "Per the same page, local files include plaintext API keys in a private config folder, usage logs, optional memory notes and opt-in recordings; the page says log files hold diagnostics without prompts, screenshots or keys. It also says clearing memory is not guaranteed in every case. The site has no separate privacy policy page."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maintainers’ statements, not audit results."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who already use a coding agent** and want it to see and operate a desktop through MCP.",
          "**People who run Ollama** and want a local vision model to drive a desktop on their own machine.",
          "**Linux X11 users**, where the README calls the project full-featured."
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
            "App": "[Cua](/power-local-llm/cua-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free tools, paid hosted plans / MIT (parts FSL-1.1-MIT)",
            "Key difference": "Open-source tools and sandboxes that let agents operate desktop apps"
          },
          {
            "App": "[usecomputer](/power-local-llm/usecomputer-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line tool for screenshots, clicks and typing; no model included"
          },
          {
            "App": "[Open Interpreter](/power-local-llm/open-interpreter-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Lets a model run code and control the computer"
          },
          {
            "App": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Orchestration framework for agent workflows"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can DeskDive work without internet?",
            "a": "The docs say a setup with Ollama and Whisper on loopback keeps data on the machine, and the README says local Ollama works offline."
          },
          {
            "q": "Does DeskDive replace my coding agent?",
            "a": "No. Per the README, the agent keeps its own providers and calls DeskDive as a tool, or DeskDive launches an installed agent command-line tool."
          },
          {
            "q": "Is it safe to let it control my computer?",
            "a": "The maker built a local Confirm click and physical takeover for this, but says no agent can be fully immune to hidden instructions. Start with Guide mode, which per the README only observes and annotates. This is not security advice."
          },
          {
            "q": "Is deskdive.org the official site?",
            "a": "No. The README and website say official downloads are only on deskdive.dev and GitHub Releases, and that deskdive.org is unaffiliated."
          },
          {
            "q": "Who makes DeskDive, and what is the latest version?",
            "a": "GOVERNANCE.md says it is maintained by its creator, whose GitHub account is lymvista; no company or country is given, so the directory shows no headquarters flag. The latest release is [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2), published on 26 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Try DeskDive if you want a coding agent or a local model to work on your desktop while you keep the last word: your input pauses it and risky steps wait for a local click. Verify the checksums, start in Guide mode and keep screen-sharing providers off sensitive work; the maker reports unsigned macOS and Windows builds, no paid independent audit yet and capture-only Wayland."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[DeskDive website](https://deskdive.dev/) — product summary, checked 25 December 2026.",
          "[Local-first setup](https://deskdive.dev/local-first/) — loopback and hybrid configuration examples.",
          "[What leaves your computer](https://deskdive.dev/what-leaves-your-computer/) — data flow by role, local files and signing status.",
          "[DeskDive on GitHub](https://github.com/lymvista/DeskDive) — README, license files, GOVERNANCE.md and release v0.5.2.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — signing and audit status."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Cua Review](/power-local-llm/cua-review) — open-source tools that let agents operate desktop apps.",
          "[usecomputer Review](/power-local-llm/usecomputer-review) — a command-line layer for screenshots and input.",
          "[Open Interpreter Review](/power-local-llm/open-interpreter-review) — a model that runs code and controls the computer.",
          "[OpenClaw Review](/power-local-llm/openclaw-review) — an orchestration framework for agent workflows."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "DeskDive Review: AI Desktop Control That Pauses for You",
      "description": "DeskDive review: free open-source Rust tool for AI desktop control that pauses when you touch mouse or keyboard, per its maker. Local Ollama works.",
      "url": "https://www.promptquorum.com/power-local-llm/deskdive-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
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
        "audienceType": "People evaluating a desktop-control agent tool that can use local models"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "DeskDive",
          "url": "https://deskdive.dev/",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.5.2",
          "license": [
            "https://opensource.org/license/mit",
            "https://www.apache.org/licenses/LICENSE-2.0"
          ],
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/deskdive-review"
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
          "name": "DeskDive Review",
          "item": "https://www.promptquorum.com/power-local-llm/deskdive-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive Review: KI-Desktopsteuerung mit Maus-Pause",
    "seoTitle": "DeskDive Review: KI-Desktopsteuerung mit Maus-Pause",
    "intro": "DeskDive ist ein kostenloses Rust-Programm, das laut Hersteller ein KI-Modell oder einen Coding-Agenten Ihren Bildschirm sehen und Maus und Tastatur nutzen lässt, unter Linux, macOS und Windows. Diese Rezension gibt Website, README, Sicherheitsseite und Release Notes wieder, gelesen am 1. Januar 2027.",
    "metaDescription": "DeskDive Review: kostenlose Open-Source-Rust-Software zur KI-Desktopsteuerung, die laut Hersteller bei Maus- oder Tasteneingabe pausiert. Mit Ollama.",
    "twitterDescription": "DeskDive Review: freie Rust-Desktopsteuerung für KI-Agenten. Laut README pausiert Ihre Eingabe den Lauf, riskante Schritte warten auf Ihren Klick auf Confirm.",
    "audience": "Menschen, die wissen möchten, ob DeskDive mit einem lokalen Modell läuft, was unsignierte Downloads und das fehlende Audit bedeuten, was den Rechner verlässt und welche Angaben die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeskDive Rezension",
    "targetKeywords": [
      "deskdive rezension",
      "deskdive ki",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive unsigniert",
      "deskdive desktop steuerung agent"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDive lässt ein KI-Modell oder einen Coding-Agenten Ihren Desktop bedienen, während Sie die Kontrolle behalten: Laut README pausiert jede Maus- oder Tasteneingabe die Automatisierung sofort, und riskante Aktionen warten auf einen Confirm-Klick, den MCP-Werkzeuge nicht ausführen können.** Es ist kostenlos (MIT oder Apache-2.0), laut Hersteller eine einzelne Rust-Binärdatei unter 25 MiB und läuft auch mit einem lokalen Ollama-Modell. Laut Sicherheitsseite sind macOS-Builds unsigniert und nicht notarisiert, Windows-Releases derzeit unsigniert.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich ein Blick auf DeskDive?",
        "answer": "Die Kontrolle bleibt bei Ihnen: Laut README pausiert Ihre eigene Maus- oder Tasteneingabe den Lauf, und riskante Aktionen halten an einem lokalen Confirm-Dialog, den MCP-Werkzeuge nicht anklicken können. Es verbindet sich mit sechs Coding-Agenten und arbeitet mit lokalem Ollama.",
        "bullets": [
          "Eine Binärdatei unter 25 MiB, standardmäßig ohne GPU, laut README.",
          "Verbindet sich per MCP mit Claude Code, Codex, OpenCode, Cursor, Antigravity oder GitHub Copilot CLI.",
          "Mit Ollama und Whisper auf 127.0.0.1 verlässt laut Hersteller nichts den Rechner.",
          "Kostenlos und Open Source unter MIT oder Apache-2.0."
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
        "label": "Bevor Sie DeskDive installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist DeskDive?",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "DeskDive einrichten",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung für lokale Modelle",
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
            "text": "DeskDive ist ein Rust-Programm, mit dem ein Modell oder Coding-Agent den Bildschirm ansieht und Maus und Tastatur bedient, mit lokalen oder Cloud-Modellen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine Binärdatei, verbinden Ollama oder einen Cloud-Anbieter und nutzen entweder die Terminalkonsole oder lassen einen Coding-Agenten sie per MCP aufrufen."
          }
        ],
        "items": [
          "Wartung: Version 0.5.2 erschien am 26. Dezember 2026, das Repository wurde am 29. Dezember aktualisiert; GitHub nennt den 15. Dezember 2026 als Erstellungsdatum.",
          "Einrichtung: ein Installationsskript oder ein Archiv pro Plattform; standardmäßig ist kein Modell verbunden.",
          "Modelle: Ollama über Loopback für den lokalen Betrieb, oder DeepSeek, Gemini, Qwen, Anthropic und OpenAI-kompatible Endpunkte, die Sie einrichten.",
          "Hersteller: ein GitHub-Konto; die Website hat keine Über-uns- oder Datenschutzseite, und GOVERNANCE.md nennt den Ersteller als Betreuer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat DeskDive weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Sicherheit und Datenschutz unten sind die des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie DeskDive installieren",
        "content": "**DeskDive steuert Maus und Tastatur und kann Screenshots an einen Cloud-Anbieter senden. Lesen Sie daher die Hinweise zu unsignierten Builds und zum Datenfluss, bevor Sie es starten.**",
        "items": [
          "Laut [Sicherheitsseite](https://deskdive.dev/what-leaves-your-computer/) und [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) sind macOS-Archive unsigniert und nicht notarisiert, Windows-Archive derzeit unsigniert, solange das Zertifikat aussteht, und ein bezahlter unabhängiger Penetrationstest wurde nicht abgeschlossen.",
          "Bekannte Grenzen: Laut README ist die Wayland-Unterstützung nur Bildaufnahme und wartet auf Hardware-Prüfung, X11 ist der vollständige Linux-Weg.",
          "Vorsicht: Ein Modell mit Bildschirm- und Eingabezugriff kann auf das reagieren, was es sieht, und der Hersteller betont, dass kein Desktop-Agent vollständig gegen versteckte Anweisungen in Webseiten oder App-Texten gefeit ist. Laut Sicherheitsseite sendet eine Adresse außerhalb von Loopback, auch im Heimnetz, Bildschirmdaten vom Rechner weg.",
          "Alternativen: [Cua](/de/power-local-llm/cua-review), [usecomputer](/de/power-local-llm/usecomputer-review) oder [Open Interpreter](/de/power-local-llm/open-interpreter-review), je nachdem, ob Sie Sandboxes, eine schlanke Kommandozeilenschicht oder einen Code ausführenden Agenten wollen."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "Was ist DeskDive?",
        "content": [
          "**DeskDive ist eine einzelne Rust-Binärdatei (der Hersteller nennt eine Obergrenze von 25 MiB), die einen lokalen Daemon und eine Kommandozeilenschnittstelle startet, damit ein Modell den Bildschirm beobachten und den Desktop bedienen kann.** Laut README nutzen Sie es eigenständig über eine Terminalkonsole mit Sprache und Bildschirmmarkierungen oder verbinden es mit `deskdive connect` per stdio-MCP mit Coding-Agenten.",
          "Das Projekt liegt bei GitHub als [lymvista/DeskDive](https://github.com/lymvista/DeskDive) und auf [deskdive.dev](https://deskdive.dev/), deren Seiten englisch sind, mit übersetzten READMEs. Die README beschreibt es als Alternative zu OpenAIs Skydive. Die Website nennt weder Firma noch Person als Betreiber, und ihre Adressen für „Über uns“ und Datenschutz liefern eine Fehlerseite."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**DeskDive wird als ein Archiv pro Plattform von GitHub Releases geladen oder mit einem Skript von deskdive.dev installiert.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "So erhalten Sie es": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Option": "Linux ARM64",
            "So erhalten Sie es": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Option": "Mac, Apple Silicon",
            "So erhalten Sie es": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "Option": "Mac, Intel",
            "So erhalten Sie es": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "Option": "Windows (x64)",
            "So erhalten Sie es": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "Option": "Installationsskript (Linux, Mac)",
            "So erhalten Sie es": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "Option": "Installationsskript (Windows)",
            "So erhalten Sie es": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "Option": "Prüfsummen",
            "So erhalten Sie es": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "Option": "Datenschutz und Sicherheit",
            "So erhalten Sie es": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "Geprüfte Version: 0.5.2, laut GitHub-Release-Seite am 26. Dezember 2026 veröffentlicht. Der Hersteller rät, Downloads gegen SHA256SUMS zu prüfen; die Installationsskripte führen Code aus dem Netz aus, lesen Sie sie vorher. Das Projekt ist kostenlos; ein Bezahlplan wurde nicht gefunden."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "DeskDive einrichten",
        "content": [
          "**Die Reihenfolge folgt dem Schnellstart der README.**"
        ],
        "numberedItems": [
          "Mit dem Skript aus dem [README-Schnellstart](https://github.com/lymvista/DeskDive#quick-start) installieren (`curl` unter Linux und macOS, `irm` unter Windows) oder das Archiv für Ihr System laden.",
          "Den Download gegen SHA256SUMS prüfen.",
          "`deskdive self-check` (offline) und `deskdive doctor --json` ausführen, um offene Einrichtung zu sehen.",
          "Unter macOS Bildschirmaufnahme und Bedienungshilfen erlauben, dann Terminal oder Agent neu starten.",
          "Den Agenten mit `deskdive connect claude-code` (oder einem anderen Host) verbinden oder die Konsole mit `deskdive ui` öffnen.",
          "Beim ersten Mal den Guide-Modus nutzen: Er beobachtet und markiert, ohne Eingaben zu senden."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**DeskDive braucht standardmäßig keine GPU; was Sie brauchen, hängt vom verbundenen Modell und Ihrem Desktop ab.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "Linux",
            "Das sagen die Quellen": "X11 vollständig; Wayland nur Bildaufnahme; GLIBC 2.39 oder neuer"
          },
          {
            "Punkt": "macOS",
            "Das sagen die Quellen": "Apple Silicon oder Intel; Rechte für Bildschirmaufnahme und Bedienungshilfen"
          },
          {
            "Punkt": "Windows",
            "Das sagen die Quellen": "x64-Archiv"
          },
          {
            "Punkt": "Lokales Modell",
            "Das sagen die Quellen": "Ollama unter 127.0.0.1 mit einem Modell Ihrer Wahl"
          },
          {
            "Punkt": "Lokale Sprache",
            "Das sagen die Quellen": "Ein OpenAI-kompatibler Whisper-Server über Loopback"
          },
          {
            "Punkt": "Build aus Quellen",
            "Das sagen die Quellen": "Rust 1.89 oder neuer"
          }
        ],
        "note": "Standardmäßig ist laut README keine GPU nötig."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "content": [
          "**Laut [Local-first-Seite](https://deskdive.dev/local-first/) des Herstellers können alle Rollen auf Ihrem Rechner bleiben.**"
        ],
        "columns": [
          "Rolle",
          "Lokale Einstellung",
          "Hinweis"
        ],
        "rows": [
          {
            "Rolle": "Brain",
            "Lokale Einstellung": "Ollama auf 127.0.0.1",
            "Hinweis": "Vision-Modell wählen Sie"
          },
          {
            "Rolle": "Sprache",
            "Lokale Einstellung": "Whisper-Server auf Loopback",
            "Hinweis": "OpenAI-kompatibel"
          },
          {
            "Rolle": "Decide / Motor",
            "Lokale Einstellung": "`local` / `direct`",
            "Hinweis": "Direct ohne Netzzugriff"
          },
          {
            "Rolle": "Verify",
            "Lokale Einstellung": "`os`",
            "Hinweis": "Bleibt auf dem Rechner"
          }
        ],
        "note": "Nur 127.0.0.1, ::1 und localhost gelten als lokal. Die Beispielkonfiguration des Herstellers enthält einen Platzhalter als Modellnamen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle Punkte unten stammen aus der README oder den Seiten des Projekts.**"
        ],
        "items": [
          "**MCP für Coding-Agenten.** `deskdive connect` richtet es für Claude Code, Codex, OpenCode, Cursor, Antigravity oder GitHub Copilot CLI ein und stellt sechs stdio-Werkzeuge bereit.",
          "**Eigenständige Konsole.** `deskdive ui` öffnet eine Terminalkonsole mit Sprache, Bildschirmmarkierungen und acht Oberflächensprachen.",
          "**Sicherheitsmodi.** Standard fragt vor riskanten Schritten, Reduced und Unattended überspringen einige Abfragen, und Guide markiert nur, ohne Eingaben zu senden.",
          "**Menschliche Übernahme.** Physische Maus- oder Tastatureingaben oder zweimal Esc pausieren einen Lauf; die Bestätigung muss am Desktop angeklickt werden und lässt sich nicht über MCP erteilen.",
          "**Modellrollen.** Getrennte Einstellungen für Sprache, brain, decide, motor und verify, mit einem Ausgabenlimit pro Sitzung für Cloud-Anbieter.",
          "**Andere Agenten starten.** Es kann installierte Agenten-Kommandozeilenwerkzeuge wie Claude Code oder Codex aus der eigenen Konsole starten."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**UI-Fehler prüfen.** Beispiel der README: Der Agent soll den offenen Browser-Tab ansehen, die Überlappung einer Seitenleiste finden und das CSS korrigieren.",
          "**Dialog durchgehen.** Einen Exportablauf durchlaufen und defekte Bedienelemente melden lassen.",
          "**Zeigen statt klicken.** Im Guide-Modus markieren lassen, wo Proxy-Regeln eingestellt werden.",
          "**Build beobachten.** Sich melden lassen, wenn ein Build im Terminal fertig ist oder fehlschlägt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ollama auf einem anderen Rechner ansprechen.** Eine LAN-Adresse wie 192.168.x.x schickt Bildschirmdaten von diesem Rechner weg.",
          "**Erwarten, dass Stop rückgängig macht.** Laut SECURITY.md bricht Stop Ausstehendes ab, kann aber keinen Klick zurücknehmen und gesendete Daten nicht zurückholen.",
          "**Glauben, eine Pause beende die Aufnahme.** Eine normale Pause kann Watch oder Aufnahme weiterlaufen lassen; `deskdive record stop` nutzen.",
          "**Unter macOS nicht neu starten.** Neue Berechtigungen gelten erst nach dem erneuten Öffnen von Terminal oder Agent.",
          "**Tippen in den Rechner unter macOS.** Ein Nutzerbericht ([Issue #440](https://github.com/lymvista/DeskDive/issues/440), beim Lesen offen) meldet, dass `type_text` in manchen Apps Text verliert."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Hersteller hat DeskDive keine eingebaute Analyse und keinen Absturzbericht-Upload, und mit Ollama und Whisper unter 127.0.0.1 verlässt nichts den Rechner.** Die Sicherheitsseite listet, was jede Rolle sendet, wenn sie auf einen entfernten Host zeigt: Bildschirmbilder, Eingaben und optional Mikrofonaudio gehen an den von Ihnen eingerichteten Anbieter, und eine Adresse im privaten Netz gilt als außerhalb des Rechners.",
          "Laut derselben Seite sind lokale Dateien unter anderem API-Schlüssel im Klartext in einem privaten Konfigurationsordner, Nutzungsprotokolle, optionale Gedächtnisnotizen und Aufnahmen auf Wunsch; laut Seite enthalten Logdateien Diagnosedaten ohne Eingaben, Screenshots oder Schlüssel. Sie sagt auch, dass das Löschen des Speichers nicht in jedem Fall garantiert ist. Eine eigene Datenschutzerklärung hat die Website nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben der Maintainer, keine Prüfergebnisse."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Entwicklerinnen und Entwickler, die schon einen Coding-Agenten nutzen** und ihn per MCP einen Desktop sehen und bedienen lassen wollen.",
          "**Menschen, die Ollama betreiben** und ein lokales Vision-Modell den Desktop auf dem eigenen Rechner steuern lassen möchten.",
          "**Linux-X11-Nutzer**, für die die README das Projekt als vollständig bezeichnet."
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
            "App": "[Cua](/de/power-local-llm/cua-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlose Werkzeuge, bezahlte Hosting-Tarife / MIT (Teile FSL-1.1-MIT)",
            "Wichtigster Unterschied": "Quelloffene Werkzeuge und Sandboxes, mit denen Agenten Desktop-Apps bedienen"
          },
          {
            "App": "[usecomputer](/de/power-local-llm/usecomputer-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kommandozeilenwerkzeug für Screenshots, Klicks und Eingaben; kein Modell enthalten"
          },
          {
            "App": "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Lässt ein Modell Code ausführen und den Computer steuern"
          },
          {
            "App": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Orchestrierungs-Framework für Agenten-Workflows"
          }
        ],
        "note": "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert DeskDive ohne Internet?",
            "a": "Laut Dokumentation bleiben die Daten mit Ollama und Whisper auf Loopback auf dem Rechner, und laut README funktioniert lokales Ollama offline."
          },
          {
            "q": "Ersetzt DeskDive meinen Coding-Agenten?",
            "a": "Nein. Laut README behält der Agent seine eigenen Anbieter und ruft DeskDive als Werkzeug auf, oder DeskDive startet ein installiertes Agenten-Kommandozeilenwerkzeug."
          },
          {
            "q": "Ist es sicher, ihm meinen Computer zu überlassen?",
            "a": "Der Hersteller hat dafür einen lokalen Bestätigungsklick und physische Übernahme gebaut, sagt aber, dass kein Agent vollständig gegen versteckte Anweisungen gefeit ist. Beginnen Sie mit dem Guide-Modus, der laut README nur beobachtet und markiert. Das ist keine Sicherheitsberatung."
          },
          {
            "q": "Ist deskdive.org die offizielle Seite?",
            "a": "Nein. README und Website sagen, offizielle Downloads gibt es nur auf deskdive.dev und bei GitHub Releases, und deskdive.org gehöre nicht dazu."
          },
          {
            "q": "Wer steckt hinter DeskDive, und was ist die neueste Version?",
            "a": "Laut GOVERNANCE.md pflegt der Ersteller mit dem GitHub-Konto lymvista das Projekt; Firma oder Land sind nicht genannt, daher zeigt das Verzeichnis keine Standortflagge. Das neueste Release ist [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2) vom 26. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Probieren Sie DeskDive, wenn ein Coding-Agent oder ein lokales Modell auf Ihrem Desktop arbeiten soll und Sie das letzte Wort behalten wollen: Ihre Eingabe pausiert, riskante Schritte warten auf einen lokalen Klick. Prüfen Sie die Prüfsummen, beginnen Sie im Guide-Modus und halten Sie Anbieter mit Bildschirmzugriff von Sensiblem fern; laut Hersteller sind macOS- und Windows-Builds unsigniert, ein bezahltes unabhängiges Audit steht aus und Wayland ist nur Bildaufnahme."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[DeskDive-Website](https://deskdive.dev/) — Produktüberblick, geprüft am 25. Dezember 2026.",
          "[Local-first-Einrichtung](https://deskdive.dev/local-first/) — Beispielkonfigurationen für Loopback und Hybridbetrieb.",
          "[Was den Rechner verlässt](https://deskdive.dev/what-leaves-your-computer/) — Datenfluss je Rolle, lokale Dateien und Signaturstatus.",
          "[DeskDive auf GitHub](https://github.com/lymvista/DeskDive) — README, Lizenzdateien, GOVERNANCE.md und Release v0.5.2.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — Signatur- und Audit-Status."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Cua-Rezension](/de/power-local-llm/cua-review) — quelloffene Werkzeuge, mit denen Agenten Desktop-Apps bedienen.",
          "[usecomputer-Rezension](/de/power-local-llm/usecomputer-review) — eine Kommandozeilenschicht für Screenshots und Eingaben.",
          "[Open-Interpreter-Rezension](/de/power-local-llm/open-interpreter-review) — ein Modell, das Code ausführt und den Computer steuert.",
          "[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Orchestrierungs-Framework für Agenten-Workflows."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive Review: control por IA que tú puedes pausar",
    "seoTitle": "DeskDive Review: control por IA que tú puedes pausar",
    "intro": "DeskDive es un programa gratuito en Rust que, según su creador, permite a un modelo de IA o a un agente de código ver tu pantalla y usar ratón y teclado en Linux, macOS y Windows. Esta reseña recoge su sitio web, README, página de seguridad y notas de versión, leídos el 1 de enero de 2027.",
    "metaDescription": "DeskDive Review: herramienta Rust libre y gratuita para controlar el escritorio con IA que se pausa al usar ratón o teclado, según el creador. Con Ollama.",
    "twitterDescription": "DeskDive Review: control de escritorio en Rust para agentes de IA. Según el README, tu entrada pausa la ejecución y lo arriesgado espera tu clic en Confirm.",
    "audience": "Personas que quieren saber si DeskDive puede funcionar con un modelo local, qué implican sus descargas sin firmar y la falta de auditoría, qué datos salen del equipo y qué afirmaciones las fuentes no confirman.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de DeskDive",
    "targetKeywords": [
      "reseña de deskdive",
      "deskdive ia",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive sin firmar",
      "deskdive agente de control de escritorio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDive permite que un modelo de IA o un agente de código use tu escritorio sin quitarte el mando: según el README, mover el ratón o pulsar una tecla pausa la automatización al instante, y las acciones de alto riesgo esperan un clic en Confirm que las herramientas MCP no pueden dar.** Es gratis (MIT o Apache-2.0), un único binario en Rust de menos de 25 MiB según el creador, y puede usar un modelo local de Ollama. Según la página de seguridad, las compilaciones de macOS no están firmadas ni notarizadas y las de Windows se publican ahora sin firma.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar DeskDive?",
        "answer": "El mando sigue siendo tuyo: según el README, tu propio ratón o teclado pausa la ejecución, y las acciones arriesgadas se detienen en un diálogo Confirm local que MCP no puede pulsar. Se conecta con seis agentes de código y funciona con Ollama en local.",
        "bullets": [
          "Un binario de menos de 25 MiB, sin GPU por defecto, según el README.",
          "Se conecta por MCP con Claude Code, Codex, OpenCode, Cursor, Antigravity o GitHub Copilot CLI.",
          "Con Ollama y Whisper en 127.0.0.1, el creador afirma que nada sale del equipo.",
          "Gratis y de código abierto bajo MIT o Apache-2.0."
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
        "label": "Antes de instalar DeskDive",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es DeskDive?",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar DeskDive",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales compatibles",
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
            "text": "DeskDive es un programa en Rust con el que un modelo o agente de programación mira la pantalla y usa el ratón y el teclado, con modelos locales o en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un binario, conectas Ollama o un proveedor en la nube, y usas su consola de terminal o dejas que un agente de programación lo llame por MCP."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.5.2 se publicó el 26 de diciembre de 2026 y el repositorio se actualizó el 29 de diciembre; GitHub indica que se creó el 15 de diciembre de 2026.",
          "Instalación: un script de instalación o un archivo por plataforma; por defecto no hay ningún modelo conectado.",
          "Modelos: Ollama en loopback para uso local, o endpoints de DeepSeek, Gemini, Qwen, Anthropic y compatibles con OpenAI que tú configures.",
          "Creador: una cuenta de GitHub; el sitio no tiene página de acerca de ni de privacidad, y GOVERNANCE.md dice que lo mantiene su autor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido DeskDive. Las afirmaciones de velocidad, seguridad y privacidad de abajo son del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar DeskDive",
        "content": "**DeskDive controla tu ratón y teclado y puede enviar capturas a un proveedor en la nube, así que lee sus notas sobre compilaciones sin firmar y flujo de datos antes de ejecutarlo.**",
        "items": [
          "Lo que el sitio no destaca: según la [página de seguridad](https://deskdive.dev/what-leaves-your-computer/) y [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), los archivos de macOS no están firmados ni notarizados, los de Windows se publican ahora sin firmar mientras llega el certificado, y no se ha completado una prueba de penetración independiente de pago.",
          "Límites conocidos: el README dice que el soporte de Wayland es solo de captura a la espera de verificación en hardware y que X11 es la vía completa en Linux.",
          "Ten cuidado: un modelo con acceso a pantalla y entrada puede actuar según lo que ve, y el creador afirma que ningún agente de escritorio puede garantizar inmunidad total ante instrucciones ocultas en páginas web o textos de apps. Según la página de seguridad, una dirección que no sea loopback, incluso en tu red doméstica, envía datos de pantalla fuera del equipo.",
          "Alternativas: [Cua](/es/power-local-llm/cua-review), [usecomputer](/es/power-local-llm/usecomputer-review) u [Open Interpreter](/es/power-local-llm/open-interpreter-review), según busques sandboxes, una capa de línea de comandos sencilla o un agente que ejecuta código."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "¿Qué es DeskDive?",
        "content": [
          "**DeskDive es un único binario en Rust (el creador fija un límite de 25 MiB) que ejecuta un demonio local y una interfaz de línea de comandos para que un modelo observe la pantalla y maneje el escritorio.** Según el README, puedes usarlo por su cuenta con una consola de terminal con voz y anotaciones en pantalla, o conectarlo a agentes de programación por MCP stdio con `deskdive connect`.",
          "El proyecto está en GitHub como [lymvista/DeskDive](https://github.com/lymvista/DeskDive) y en [deskdive.dev](https://deskdive.dev/), cuyas páginas están en inglés con READMEs traducidos. El README lo presenta como alternativa a Skydive de OpenAI. El sitio no nombra ninguna empresa ni persona como responsable, y sus direcciones de «acerca de» y privacidad devuelven una página de error."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**DeskDive se descarga como un archivo por plataforma desde GitHub Releases o se instala con un script de deskdive.dev.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Linux x86-64",
            "Cómo conseguirlo": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Opción": "Linux ARM64",
            "Cómo conseguirlo": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Opción": "Mac, Apple Silicon",
            "Cómo conseguirlo": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "Opción": "Mac, Intel",
            "Cómo conseguirlo": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "Opción": "Windows (x64)",
            "Cómo conseguirlo": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "Opción": "Script de instalación (Linux, Mac)",
            "Cómo conseguirlo": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "Opción": "Script de instalación (Windows)",
            "Cómo conseguirlo": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "Opción": "Sumas de verificación",
            "Cómo conseguirlo": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "Opción": "Privacidad y seguridad",
            "Cómo conseguirlo": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "Versión revisada: 0.5.2, publicada el 26 de diciembre de 2026 según la página de versiones de GitHub. El creador pide comprobar las descargas con SHA256SUMS; los scripts de instalación ejecutan código de la web, así que léelos antes. El proyecto es gratuito; no se encontró plan de pago."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Cómo instalar DeskDive",
        "content": [
          "**El orden sigue el inicio rápido del README.**"
        ],
        "numberedItems": [
          "Instala con el script del [inicio rápido](https://github.com/lymvista/DeskDive#quick-start) (`curl` en Linux y macOS, `irm` en Windows) o descarga el archivo de tu sistema.",
          "Comprueba la descarga con SHA256SUMS.",
          "Ejecuta `deskdive self-check` (sin conexión) y `deskdive doctor --json` para ver qué falta configurar.",
          "En macOS concede Grabación de pantalla y Accesibilidad y reinicia la terminal o el agente.",
          "Conecta tu agente con `deskdive connect claude-code` (u otro anfitrión) o abre la consola con `deskdive ui`.",
          "La primera vez usa el modo Guide: observa y anota sin enviar entradas."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**DeskDive no necesita GPU por defecto; lo que necesitas depende del modelo que conectes y de tu escritorio.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Linux",
            "Lo que dicen las fuentes": "X11 completo; Wayland solo captura; GLIBC 2.39 o superior"
          },
          {
            "Elemento": "macOS",
            "Lo que dicen las fuentes": "Apple Silicon o Intel; permisos de grabación de pantalla y accesibilidad"
          },
          {
            "Elemento": "Windows",
            "Lo que dicen las fuentes": "Archivo x64"
          },
          {
            "Elemento": "Modelo local",
            "Lo que dicen las fuentes": "Ollama en 127.0.0.1 con el modelo que elijas"
          },
          {
            "Elemento": "Voz local",
            "Lo que dicen las fuentes": "Un servidor Whisper compatible con OpenAI en loopback"
          },
          {
            "Elemento": "Compilar desde código",
            "Lo que dicen las fuentes": "Rust 1.89 o superior"
          }
        ],
        "note": "No hace falta GPU por defecto, según el README."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "content": [
          "**Según la página [local-first](https://deskdive.dev/local-first/) del creador, todos los roles pueden quedarse en tu equipo.**"
        ],
        "columns": [
          "Rol",
          "Ajuste local",
          "Nota"
        ],
        "rows": [
          {
            "Rol": "Brain",
            "Ajuste local": "Ollama en 127.0.0.1",
            "Nota": "Tú eliges el modelo de visión"
          },
          {
            "Rol": "Voz",
            "Ajuste local": "Servidor Whisper en local",
            "Nota": "Compatible con OpenAI"
          },
          {
            "Rol": "Decide / Motor",
            "Ajuste local": "`local` / `direct`",
            "Nota": "Direct sin llamadas de red"
          },
          {
            "Rol": "Verify",
            "Ajuste local": "`os`",
            "Nota": "Se queda en el equipo"
          }
        ],
        "note": "Solo 127.0.0.1, ::1 y localhost cuentan como local. La configuración de ejemplo del creador usa un nombre de modelo ficticio."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto siguiente procede del README o de las páginas del proyecto.**"
        ],
        "items": [
          "**MCP para agentes de programación.** `deskdive connect` lo registra en Claude Code, Codex, OpenCode, Cursor, Antigravity o GitHub Copilot CLI y expone seis herramientas stdio.",
          "**Consola independiente.** `deskdive ui` abre una consola de terminal con voz, anotaciones en pantalla y ocho idiomas de interfaz.",
          "**Modos de seguridad.** Standard pregunta antes de pasos arriesgados, Reduced y Unattended omiten algunas preguntas, y Guide solo anota sin enviar entradas.",
          "**Toma de control humana.** Una entrada física de ratón o teclado, o pulsar Esc dos veces, pausa una ejecución; el botón Confirm debe pulsarse en el escritorio y no puede aprobarse por MCP.",
          "**Roles del modelo.** Ajustes separados para voz, brain, decide, motor y verify, con un límite de gasto por sesión para proveedores en la nube.",
          "**Lanzar otros agentes.** Puede iniciar desde su consola herramientas de línea de comandos de agentes ya instaladas, como Claude Code o Codex."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Revisar un fallo de interfaz.** Ejemplo del README: pedir al agente que mire la pestaña abierta, encuentre por qué se solapa una barra lateral y corrija el CSS.",
          "**Recorrer un diálogo.** Que haga un flujo de exportación e informe de controles rotos.",
          "**Mostrar sin pulsar.** En modo Guide, resaltar dónde configurar las reglas de proxy.",
          "**Vigilar una compilación.** Que avise cuando un build en la terminal termine o falle."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Apuntar a Ollama en otro equipo.** Una dirección de red local como 192.168.x.x saca los datos de pantalla de tu equipo.",
          "**Esperar que Stop deshaga.** Según SECURITY.md, Stop cancela lo pendiente, pero no deshace un clic ni recupera datos ya enviados.",
          "**Creer que una pausa detiene la grabación.** Una pausa normal puede dejar Watch o la grabación activos; usa `deskdive record stop`.",
          "**No reiniciar en macOS.** Los permisos nuevos solo se aplican al volver a abrir la terminal o el agente.",
          "**Escribir en la Calculadora en macOS.** Un informe de usuario ([incidencia #440](https://github.com/lymvista/DeskDive/issues/440), abierta al leerla) dice que `type_text` pierde texto en algunas apps."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el creador, DeskDive no tiene analítica integrada ni envío de informes de fallos, y con Ollama y Whisper en 127.0.0.1 nada sale del equipo.** La página de seguridad enumera lo que envía cada rol cuando apunta a un host remoto: imágenes de pantalla, peticiones y, opcionalmente, audio del micrófono van al proveedor que configures, y una dirección de red privada cuenta como fuera del equipo.",
          "Según la misma página, los archivos locales incluyen claves de API en texto plano en una carpeta de configuración privada, registros de uso, notas de memoria opcionales y grabaciones si las activas; según la página, los registros contienen diagnósticos sin peticiones, capturas ni claves. También dice que borrar la memoria no está garantizado en todos los casos. El sitio no tiene una página de política de privacidad aparte."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones de los mantenedores, no resultados de una auditoría."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que ya usan un agente de programación** y quieren que vea y maneje un escritorio por MCP.",
          "**Personas que ejecutan Ollama** y quieren que un modelo de visión local maneje el escritorio de su propio equipo.",
          "**Usuarios de Linux con X11**, donde el README describe el proyecto como completo."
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
            "App": "[Cua](/es/power-local-llm/cua-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Herramientas gratuitas, planes alojados de pago / MIT (partes FSL-1.1-MIT)",
            "Diferencia clave": "Herramientas de código abierto y sandboxes para que los agentes manejen apps de escritorio"
          },
          {
            "App": "[usecomputer](/es/power-local-llm/usecomputer-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Herramienta de línea de comandos para capturas, clics y escritura; sin modelo incluido"
          },
          {
            "App": "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Deja que un modelo ejecute código y controle el equipo"
          },
          {
            "App": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Marco de orquestación para flujos de trabajo de agentes"
          }
        ],
        "note": "Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en la página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona DeskDive sin internet?",
            "a": "La documentación dice que con Ollama y Whisper en local los datos se quedan en el equipo, y el README dice que Ollama local funciona sin conexión."
          },
          {
            "q": "¿Sustituye DeskDive a mi agente de programación?",
            "a": "No. Según el README, el agente conserva sus propios proveedores y llama a DeskDive como herramienta, o DeskDive lanza una herramienta de línea de comandos de agente ya instalada."
          },
          {
            "q": "¿Es seguro dejarle controlar mi equipo?",
            "a": "El creador diseñó un clic de confirmación local y la toma de control física para ello, pero dice que ningún agente es totalmente inmune a instrucciones ocultas. Empieza con el modo Guide, que según el README solo observa y anota. Esto no es asesoramiento de seguridad."
          },
          {
            "q": "¿Es deskdive.org el sitio oficial?",
            "a": "No. El README y el sitio web dicen que las descargas oficiales están solo en deskdive.dev y en GitHub Releases, y que deskdive.org no está afiliado."
          },
          {
            "q": "¿Quién hace DeskDive y cuál es la última versión?",
            "a": "GOVERNANCE.md indica que lo mantiene su creador, con la cuenta de GitHub lymvista; no se menciona empresa ni país, por lo que el directorio no muestra bandera de sede. La última versión es [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2), publicada el 26 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Prueba DeskDive si quieres que un agente de código o un modelo local trabaje en tu escritorio y tener tú la última palabra: tu entrada lo pausa y los pasos arriesgados esperan un clic local. Verifica las sumas de control, empieza en modo Guide y mantén a los proveedores que ven la pantalla lejos del trabajo sensible; el creador informa de compilaciones de macOS y Windows sin firma, sin auditoría independiente de pago todavía y con Wayland solo de captura."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de DeskDive](https://deskdive.dev/) — resumen del producto, consultado el 25 de diciembre de 2026.",
          "[Configuración local-first](https://deskdive.dev/local-first/) — ejemplos de configuración en loopback e híbrida.",
          "[Qué sale de tu equipo](https://deskdive.dev/what-leaves-your-computer/) — flujo de datos por rol, archivos locales y estado de la firma.",
          "[DeskDive en GitHub](https://github.com/lymvista/DeskDive) — README, archivos de licencia, GOVERNANCE.md y versión v0.5.2.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — estado de la firma y de la auditoría."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Cua](/es/power-local-llm/cua-review) — herramientas de código abierto para que los agentes manejen apps de escritorio.",
          "[Reseña de usecomputer](/es/power-local-llm/usecomputer-review) — una capa de línea de comandos para capturas y entradas.",
          "[Reseña de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un modelo que ejecuta código y controla el equipo.",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un marco de orquestación para flujos de trabajo de agentes."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive Review : l’IA au bureau, vous gardez la main",
    "seoTitle": "DeskDive Review : l’IA au bureau, vous gardez la main",
    "intro": "DeskDive est un programme Rust gratuit qui, selon son éditeur, permet à un modèle d’IA ou à un agent de code de voir votre écran et d’utiliser souris et clavier sous Linux, macOS et Windows. Cet avis reprend son site, son README, sa page de sécurité et ses notes de version, lus le 1er janvier 2027.",
    "metaDescription": "DeskDive Review : outil Rust libre et gratuit de contrôle du bureau par IA, qui s’arrête à votre saisie selon l’éditeur. Ollama local pris en charge.",
    "twitterDescription": "DeskDive Review : contrôle du bureau en Rust pour agents IA. Selon le README, votre saisie met en pause et les actions risquées attendent votre clic Confirm.",
    "audience": "Les personnes qui veulent savoir si DeskDive peut tourner avec un modèle local, ce que signifient ses téléchargements non signés et l’absence d’audit, ce qui quitte l’ordinateur et quelles affirmations les sources ne confirment pas.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis DeskDive",
    "targetKeywords": [
      "avis deskdive",
      "deskdive ia",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive non signé",
      "deskdive agent de contrôle du bureau"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDive permet à un modèle d’IA ou à un agent de code d’utiliser votre bureau sans vous en retirer la maîtrise : selon le README, bouger la souris ou appuyer sur une touche met aussitôt l’automatisation en pause, et les actions à risque attendent un clic Confirm que les outils MCP ne peuvent pas faire.** C’est gratuit (MIT ou Apache-2.0), un seul binaire Rust de moins de 25 MiB selon l’éditeur, et cela fonctionne avec un modèle Ollama local. Selon la page de sécurité, les versions macOS ne sont ni signées ni notariées et les versions Windows sont actuellement non signées.",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu’est-ce qui donne envie d’essayer DeskDive ?",
        "answer": "La maîtrise reste chez vous : selon le README, votre propre saisie met le travail en pause, et les actions à risque s’arrêtent sur une boîte Confirm locale que les outils MCP ne peuvent pas cliquer. Il se connecte à six agents de code et fonctionne avec Ollama en local.",
        "bullets": [
          "Un binaire de moins de 25 MiB, sans GPU par défaut, selon le README.",
          "Se connecte via MCP à Claude Code, Codex, OpenCode, Cursor, Antigravity ou GitHub Copilot CLI.",
          "Avec Ollama et Whisper sur 127.0.0.1, l’éditeur indique que rien ne quitte la machine.",
          "Gratuit et open source sous MIT ou Apache-2.0."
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
        "label": "Avant d’installer DeskDive",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que DeskDive ?",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer DeskDive",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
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
            "text": "DeskDive est un programme en Rust qui permet à un modèle ou à un agent de programmation de regarder l’écran et d’utiliser la souris et le clavier, avec des modèles locaux ou cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un binaire, connectez Ollama ou un fournisseur cloud, puis vous utilisez sa console de terminal ou laissez un agent de programmation l’appeler par MCP."
          }
        ],
        "items": [
          "Maintenance : la version 0.5.2 est parue le 26 décembre 2026 et le dépôt a été mis à jour le 29 décembre ; GitHub indique une création le 15 décembre 2026.",
          "Installation : un script d’installation ou une archive par plateforme ; aucun modèle n’est connecté par défaut.",
          "Modèles : Ollama en boucle locale pour un usage local, ou des points d’accès DeepSeek, Gemini, Qwen, Anthropic et compatibles OpenAI que vous configurez.",
          "Éditeur : un compte GitHub ; le site n’a ni page À propos ni page de confidentialité, et GOVERNANCE.md dit qu’il est maintenu par son créateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré DeskDive. Les affirmations de vitesse, de sécurité et de confidentialité ci-dessous sont celles du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer DeskDive",
        "content": "**DeskDive contrôle votre souris et votre clavier et peut envoyer des captures à un fournisseur cloud ; lisez donc ses notes sur les versions non signées et le flux de données avant de le lancer.**",
        "items": [
          "Selon la [page de sécurité](https://deskdive.dev/what-leaves-your-computer/) et [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), les archives macOS ne sont ni signées ni notarisées, les archives Windows sont pour l’instant publiées sans signature en attendant le certificat, et aucun test d’intrusion indépendant payant n’a été mené à bien.",
          "Limites connues : le README indique que la prise en charge de Wayland se limite à la capture, dans l’attente d’une vérification sur matériel, et que X11 est la voie complète sous Linux.",
          "À surveiller : un modèle ayant accès à l’écran et aux entrées peut agir sur ce qu’il voit, et l’éditeur affirme qu’aucun agent de bureau ne peut garantir une immunité totale face aux instructions cachées dans des pages web ou des textes d’application. Selon la page de sécurité, une adresse hors boucle locale, même sur votre réseau domestique, envoie des données d’écran hors de l’ordinateur.",
          "Alternatives : [Cua](/fr/power-local-llm/cua-review), [usecomputer](/fr/power-local-llm/usecomputer-review) ou [Open Interpreter](/fr/power-local-llm/open-interpreter-review), selon que vous voulez des bacs à sable, une couche simple en ligne de commande ou un agent qui exécute du code."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "Qu’est-ce que DeskDive ?",
        "content": [
          "**DeskDive est un unique binaire Rust (l’éditeur fixe un plafond de 25 MiB) qui lance un démon local et une interface en ligne de commande pour qu’un modèle puisse observer l’écran et manipuler le bureau.** Selon le README, vous l’utilisez seul via une console de terminal avec voix et annotations à l’écran, ou vous le reliez à des agents de programmation par MCP stdio avec `deskdive connect`.",
          "Le projet est publié sur GitHub sous [lymvista/DeskDive](https://github.com/lymvista/DeskDive) et sur [deskdive.dev](https://deskdive.dev/), dont les pages sont en anglais avec des README traduits. Le README le présente comme une alternative à Skydive d’OpenAI. Le site ne nomme ni entreprise ni personne comme exploitant, et ses adresses « à propos » et confidentialité renvoient une page d’erreur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**DeskDive se télécharge sous forme d’une archive par plateforme sur GitHub Releases, ou s’installe avec un script de deskdive.dev.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "Comment l’obtenir": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Option": "Linux ARM64",
            "Comment l’obtenir": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Option": "Mac, Apple Silicon",
            "Comment l’obtenir": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "Option": "Mac, Intel",
            "Comment l’obtenir": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "Option": "Windows (x64)",
            "Comment l’obtenir": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "Option": "Script d’installation (Linux, Mac)",
            "Comment l’obtenir": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "Option": "Script d’installation (Windows)",
            "Comment l’obtenir": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "Option": "Sommes de contrôle",
            "Comment l’obtenir": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "Option": "Confidentialité et sécurité",
            "Comment l’obtenir": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "Version examinée : 0.5.2, publiée le 26 décembre 2026 selon la page de version GitHub. L’éditeur recommande de vérifier les téléchargements avec SHA256SUMS ; les scripts d’installation exécutent du code venu du web, lisez-les avant. Le projet est gratuit ; aucune offre payante n’a été trouvée."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Installer DeskDive",
        "content": [
          "**L’ordre suit le démarrage rapide du README.**"
        ],
        "numberedItems": [
          "Installez avec le script du [démarrage rapide](https://github.com/lymvista/DeskDive#quick-start) (`curl` sous Linux et macOS, `irm` sous Windows) ou téléchargez l’archive de votre système.",
          "Vérifiez le téléchargement avec SHA256SUMS.",
          "Lancez `deskdive self-check` (hors ligne) et `deskdive doctor --json` pour voir ce qu’il reste à configurer.",
          "Sous macOS, autorisez l’enregistrement d’écran et l’accessibilité, puis redémarrez le terminal ou l’agent.",
          "Connectez votre agent avec `deskdive connect claude-code` (ou un autre hôte), ou ouvrez la console avec `deskdive ui`.",
          "Pour un premier essai, utilisez le mode Guide : il observe et annote sans envoyer d’entrées."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**DeskDive n’exige pas de GPU par défaut ; ce qu’il vous faut dépend du modèle connecté et de votre bureau.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Linux",
            "Ce que disent les sources": "X11 complet ; Wayland en capture seule ; GLIBC 2.39 ou plus"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "Apple Silicon ou Intel ; droits d’enregistrement d’écran et d’accessibilité"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Archive x64"
          },
          {
            "Élément": "Modèle local",
            "Ce que disent les sources": "Ollama sur 127.0.0.1 avec le modèle de votre choix"
          },
          {
            "Élément": "Voix locale",
            "Ce que disent les sources": "Un serveur Whisper compatible OpenAI en boucle locale"
          },
          {
            "Élément": "Compilation",
            "Ce que disent les sources": "Rust 1.89 ou plus"
          }
        ],
        "note": "Aucun GPU n’est requis par défaut, selon le README."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "content": [
          "**Selon la page [local-first](https://deskdive.dev/local-first/) de l’éditeur, tous les rôles peuvent rester sur votre ordinateur.**"
        ],
        "columns": [
          "Rôle",
          "Réglage local",
          "Remarque"
        ],
        "rows": [
          {
            "Rôle": "Brain",
            "Réglage local": "Ollama sur 127.0.0.1",
            "Remarque": "Vous choisissez le modèle vision"
          },
          {
            "Rôle": "Voix",
            "Réglage local": "Serveur Whisper en boucle locale",
            "Remarque": "Compatible OpenAI"
          },
          {
            "Rôle": "Decide / Motor",
            "Réglage local": "`local` / `direct`",
            "Remarque": "Direct sans appel réseau"
          },
          {
            "Rôle": "Verify",
            "Réglage local": "`os`",
            "Remarque": "Reste sur la machine"
          }
        ],
        "note": "Seuls 127.0.0.1, ::1 et localhost sont locaux. La configuration d’exemple de l’éditeur utilise un nom de modèle fictif."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du README ou des pages du projet.**"
        ],
        "items": [
          "**MCP pour agents de programmation.** `deskdive connect` l’enregistre auprès de Claude Code, Codex, OpenCode, Cursor, Antigravity ou GitHub Copilot CLI et expose six outils stdio.",
          "**Console autonome.** `deskdive ui` ouvre une console de terminal avec voix, annotations à l’écran et huit langues d’interface.",
          "**Modes de sécurité.** Standard demande avant les étapes risquées, Reduced et Unattended sautent certaines demandes, et Guide annote seulement sans envoyer de saisie.",
          "**Reprise en main humaine.** Une saisie physique à la souris ou au clavier, ou deux appuis sur Échap, met une exécution en pause ; le bouton Confirm doit être cliqué sur le bureau et ne peut pas être validé par MCP.",
          "**Rôles du modèle.** Réglages séparés pour la voix, brain, decide, motor et verify, avec un plafond de dépense par session pour les fournisseurs cloud.",
          "**Lancer d’autres agents.** Il peut démarrer depuis sa console des outils en ligne de commande d’agents déjà installés, comme Claude Code ou Codex."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Vérifier un bug d’interface.** Exemple du README : demander à l’agent de regarder l’onglet ouvert, de trouver pourquoi une barre latérale chevauche et de corriger le CSS.",
          "**Parcourir une boîte de dialogue.** Faire le parcours d’export et signaler les commandes cassées.",
          "**Montrer sans cliquer.** En mode Guide, faire surligner où régler les règles de proxy.",
          "**Surveiller une compilation.** Être prévenu quand un build dans le terminal se termine ou échoue."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Viser Ollama sur une autre machine.** Une adresse LAN comme 192.168.x.x envoie les données d’écran hors de cet ordinateur.",
          "**Attendre que Stop annule.** Selon SECURITY.md, Stop annule le travail en attente mais ne défait pas un clic et ne rappelle pas des données envoyées.",
          "**Croire qu’une pause arrête l’enregistrement.** Une pause simple peut laisser Watch ou l’enregistrement actifs ; utilisez `deskdive record stop`.",
          "**Ne pas redémarrer sous macOS.** Les nouvelles autorisations ne s’appliquent qu’après réouverture du terminal ou de l’agent.",
          "**Saisie dans la Calculatrice sous macOS.** Un signalement d’utilisateur ([ticket #440](https://github.com/lymvista/DeskDive/issues/440), ouvert à la lecture) indique que `type_text` perd du texte dans certaines apps."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’éditeur, DeskDive n’a ni analyse intégrée ni envoi de rapports de plantage, et avec Ollama et Whisper sur 127.0.0.1 rien ne quitte la machine.** La page de sécurité énumère ce que chaque rôle envoie lorsqu’il pointe vers un hôte distant : images d’écran, requêtes et, en option, audio du micro partent vers le fournisseur que vous configurez, et une adresse de réseau privé compte comme extérieure à l’ordinateur.",
          "Selon la même page, les fichiers locaux comprennent des clés d’API en clair dans un dossier de configuration privé, des journaux d’utilisation, des notes de mémoire facultatives et des enregistrements sur demande ; selon la page, les journaux contiennent des diagnostics sans requêtes, captures ni clés. Elle précise aussi que l’effacement de la mémoire n’est pas garanti dans tous les cas. Le site n’a pas de page de politique de confidentialité distincte."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations des mainteneurs, pas des résultats d’audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les développeurs qui utilisent déjà un agent de programmation** et veulent qu’il voie et manipule un bureau par MCP.",
          "**Les personnes qui font tourner Ollama** et veulent qu’un modèle de vision local pilote le bureau de leur propre machine.",
          "**Les utilisateurs de Linux avec X11**, pour qui le README décrit le projet comme complet."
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
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[Cua](/fr/power-local-llm/cua-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Outils gratuits, offres hébergées payantes / MIT (parties FSL-1.1-MIT)",
            "Différence clé": "Outils open source et bacs à sable pour que les agents pilotent des applications de bureau"
          },
          {
            "App": "[usecomputer](/fr/power-local-llm/usecomputer-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Outil en ligne de commande pour captures, clics et saisie ; aucun modèle inclus"
          },
          {
            "App": "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Laisse un modèle exécuter du code et contrôler l’ordinateur"
          },
          {
            "App": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Cadre d’orchestration pour des flux de travail d’agents"
          }
        ],
        "note": "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur la page de chaque app."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DeskDive fonctionne-t-il sans internet ?",
            "a": "La documentation indique qu’avec Ollama et Whisper en boucle locale les données restent sur la machine, et le README dit qu’Ollama local fonctionne hors ligne."
          },
          {
            "q": "DeskDive remplace-t-il mon agent de programmation ?",
            "a": "Non. Selon le README, l’agent garde ses propres fournisseurs et appelle DeskDive comme outil, ou DeskDive lance un outil en ligne de commande d’agent déjà installé."
          },
          {
            "q": "Est-il prudent de lui laisser contrôler mon ordinateur ?",
            "a": "L’éditeur a prévu pour cela un clic de confirmation local et une reprise en main physique, mais dit qu’aucun agent n’est totalement à l’abri d’instructions cachées. Commencez par le mode Guide, qui selon le README ne fait qu’observer et annoter. Ce n’est pas un conseil de sécurité."
          },
          {
            "q": "deskdive.org est-il le site officiel ?",
            "a": "Non. Le README et le site disent que les téléchargements officiels se trouvent uniquement sur deskdive.dev et GitHub Releases, et que deskdive.org n’y est pas affilié."
          },
          {
            "q": "Qui est derrière DeskDive, et quelle est la dernière version ?",
            "a": "GOVERNANCE.md indique que le créateur, sous le compte GitHub lymvista, maintient le projet ; aucune société ni aucun pays n’est cité, donc l’annuaire n’affiche pas de drapeau de siège. La dernière version est [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2), publiée le 26 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Essayez DeskDive si vous voulez qu’un agent de code ou un modèle local travaille sur votre bureau tout en gardant le dernier mot : votre saisie le met en pause et les étapes à risque attendent un clic local. Vérifiez les sommes de contrôle, commencez en mode Guide et écartez les fournisseurs qui voient l’écran des travaux sensibles ; l’éditeur signale des versions macOS et Windows non signées, pas encore d’audit indépendant payant et un Wayland limité à la capture."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web de DeskDive](https://deskdive.dev/) — présentation du produit, consultée le 25 décembre 2026.",
          "[Configuration local-first](https://deskdive.dev/local-first/) — exemples de configuration en boucle locale et hybride.",
          "[Ce qui quitte votre ordinateur](https://deskdive.dev/what-leaves-your-computer/) — flux de données par rôle, fichiers locaux et état de la signature.",
          "[DeskDive sur GitHub](https://github.com/lymvista/DeskDive) — README, fichiers de licence, GOVERNANCE.md et version v0.5.2.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — état de la signature et de l’audit."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Cua](/fr/power-local-llm/cua-review) — des outils open source pour que les agents pilotent des applications de bureau.",
          "[Avis sur usecomputer](/fr/power-local-llm/usecomputer-review) — une couche en ligne de commande pour captures et saisies.",
          "[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un modèle qui exécute du code et contrôle l’ordinateur.",
          "[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — un cadre d’orchestration pour des flux de travail d’agents."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDiveレビュー：マウスを動かせば一時停止するAI操作",
    "seoTitle": "DeskDiveレビュー：マウスを動かせば一時停止するAI操作",
    "intro": "DeskDiveは無料のRust製プログラムで、開発元によると、AIモデルやコーディングエージェントが画面を見てマウスとキーボードを使えます（Linux、macOS、Windows）。本レビューは2027年1月1日に確認した公式サイト、README、セキュリティページ、リリースノートに基づきます。",
    "metaDescription": "DeskDiveレビュー：AIがデスクトップを操作する無料のRust製OSS。開発元によるとマウスやキー入力で一時停止し、ローカルOllamaも使えます。",
    "twitterDescription": "DeskDiveレビュー：AIエージェント向けRust製デスクトップ操作。READMEによると自分の入力で一時停止し、危険な操作はConfirmのクリックを待ちます。",
    "audience": "DeskDiveがローカルモデルで動くか、未署名のダウンロードと監査がないことが何を意味するか、何が端末の外へ出るか、情報源で確認できなかった主張は何かを知りたい人。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeskDive レビュー",
    "targetKeywords": [
      "deskdive レビュー",
      "deskdive ai",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive 未署名",
      "deskdive デスクトップ操作 エージェント"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDiveはAIモデルやコーディングエージェントにデスクトップを操作させつつ、主導権は手元に残ります。READMEによると、マウスを動かすかキーを押すと自動操作はすぐ一時停止し、高リスクの操作はMCPツールには押せないConfirmのクリックを待ちます。** 無料（MITまたはApache-2.0）で、開発元によると25 MiB未満の単一Rustバイナリ、ローカルのOllamaモデルでも動きます。セキュリティページによると、macOS版は未署名かつ未公証、Windows版は現在未署名です。",
    "quickAnswerTop": {
      "ja": {
        "question": "DeskDiveを試す価値はどこにありますか。",
        "answer": "主導権は手元にあります。READMEによると自分のマウスやキー入力で実行が一時停止し、危険な操作はMCPツールが押せないローカルのConfirmダイアログで止まります。6種のコーディングエージェントに接続でき、ローカルのOllamaでも動きます。",
        "bullets": [
          "25 MiB未満の単一バイナリで、標準ではGPU不要（README）。",
          "MCPでClaude Code、Codex、OpenCode、Cursor、Antigravity、GitHub Copilot CLIに接続。",
          "OllamaとWhisperを127.0.0.1で使えば端末外に何も出ないと開発元は説明。",
          "MITまたはApache-2.0の無料オープンソース。"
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
        "label": "DeskDiveをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "DeskDiveとは",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "DeskDiveの導入手順",
        "anchor": "how-to-set-up"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデルの対応",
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
        "label": "よくある失敗",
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
            "text": "DeskDiveは、モデルやコーディングエージェントが画面を見てマウスとキーボードを操作できるRust製プログラムで、ローカルまたはクラウドのモデルを使えます。"
          },
          {
            "type": "plain-terms",
            "text": "バイナリを1つインストールし、Ollamaやクラウド事業者を接続して、ターミナルコンソールを使うか、コーディングエージェントからMCP経由で呼び出します。"
          }
        ],
        "items": [
          "メンテナンス：2026年12月26日にバージョン0.5.2が公開され、リポジトリは12月29日に更新されました。GitHubの作成日は2026年12月15日です。",
          "導入：プラットフォームごとにインストールスクリプトかアーカイブが1つあり、初期設定ではモデルは接続されていません。",
          "モデル：ローカル利用ではループバックのOllama、または自分で設定するDeepSeek、Gemini、Qwen、Anthropic、OpenAI互換のエンドポイント。",
          "開発元：GitHubのアカウント。サイトに会社概要やプライバシーのページはなく、GOVERNANCE.mdは作者が保守していると述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはDeskDiveをインストールも実行も計測もしていません。以下の速度・安全性・プライバシーに関する記述はプロジェクト自身のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DeskDiveをインストールする前に",
        "content": "**DeskDiveはマウスとキーボードを操作し、スクリーンショットをクラウド事業者に送ることもできます。実行する前に、未署名ビルドとデータの流れの注意点を読んでください。**",
        "items": [
          "[セキュリティページ](https://deskdive.dev/what-leaves-your-computer/)と[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)によると、macOSのアーカイブは署名も公証もされておらず、Windowsのアーカイブは証明書の発行待ちのため現在未署名で、有償の独立したペネトレーションテストは完了していません。",
          "既知の制限：READMEによると、Waylandへの対応は画面キャプチャのみで実機での検証待ちであり、Linuxで全機能が使えるのはX11です。",
          "注意点：画面と入力に触れるモデルは、見たものに基づいて動作します。開発元は、ウェブページやアプリ内の文章に仕込まれた指示への完全な耐性をどのデスクトップエージェントも保証できないと述べています。セキュリティページによると、自宅LANを含め、ループバック以外のアドレスは画面データを端末の外へ送ります。",
          "代替ツール：サンドボックスなら[Cua](/ja/power-local-llm/cua-review)、シンプルなコマンドライン層なら[usecomputer](/ja/power-local-llm/usecomputer-review)、コードを実行するエージェントなら[Open Interpreter](/ja/power-local-llm/open-interpreter-review)。"
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "DeskDiveとは",
        "content": [
          "**DeskDiveは、ローカルのデーモンとコマンドラインインターフェースを動かし、モデルが画面を観察してデスクトップを操作できるようにする単一のRustバイナリです（開発元は25 MiBを上限としています）。** READMEによると、音声と画面上の注釈を備えたターミナルコンソールとして単独で使うか、`deskdive connect`でstdio MCP経由のコーディングエージェントに接続できます。",
          "プロジェクトはGitHubの[lymvista/DeskDive](https://github.com/lymvista/DeskDive)と[deskdive.dev](https://deskdive.dev/)で公開されています。サイトは英語で、READMEには翻訳版があります。READMEは自らをOpenAIのSkydiveの代替と説明しています。サイトは運営者として会社も個人も挙げておらず、会社概要とプライバシーのアドレスはエラーページを返します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**DeskDiveはGitHub Releasesからプラットフォームごとのアーカイブをダウンロードするか、deskdive.devのスクリプトでインストールします。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Linux（x86-64）",
            "入手方法": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "項目": "Linux（ARM64）",
            "入手方法": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "項目": "Mac（Apple Silicon）",
            "入手方法": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "項目": "Mac（Intel）",
            "入手方法": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "項目": "Windows（x64）",
            "入手方法": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "項目": "インストールスクリプト（Linux・Mac）",
            "入手方法": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "項目": "インストールスクリプト（Windows）",
            "入手方法": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "項目": "チェックサム",
            "入手方法": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "項目": "プライバシーとセキュリティ",
            "入手方法": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "確認したバージョン：0.5.2（GitHubのリリースページでは2026年12月26日公開）。開発元はSHA256SUMSでの検証を勧めています。インストールスクリプトはWebから取得したコードを実行するため、先に内容を読んでください。無料で、有料プランは見つかりませんでした。"
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "DeskDiveの導入手順",
        "content": [
          "**手順はREADMEのクイックスタートに沿っています。**"
        ],
        "numberedItems": [
          "[READMEのクイックスタート](https://github.com/lymvista/DeskDive#quick-start)のスクリプトで導入するか（LinuxとmacOSは`curl`、Windowsは`irm`）、お使いの環境のアーカイブを取得します。",
          "SHA256SUMSで検証します。",
          "`deskdive self-check`（オフライン）と`deskdive doctor --json`で未設定の項目を確認します。",
          "macOSでは画面収録とアクセシビリティを許可し、ターミナルやエージェントを再起動します。",
          "`deskdive connect claude-code`（または他のホスト）で接続するか、`deskdive ui`でコンソールを開きます。",
          "最初はGuideモードがおすすめです。入力を送らず、観察と注釈だけを行います。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**DeskDiveは初期設定ではGPUを必要としません。必要な環境は、接続するモデルとお使いのデスクトップで決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Linux",
            "情報源の記載": "X11は全機能、Waylandはキャプチャのみ。GLIBC 2.39以降"
          },
          {
            "項目": "macOS",
            "情報源の記載": "Apple SiliconまたはIntel。画面収録とアクセシビリティの許可"
          },
          {
            "項目": "Windows",
            "情報源の記載": "x64アーカイブ"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "127.0.0.1のOllamaと、選んだモデル"
          },
          {
            "項目": "ローカル音声",
            "情報源の記載": "ループバックのOpenAI互換Whisperサーバー"
          },
          {
            "項目": "ソースからのビルド",
            "情報源の記載": "Rust 1.89以降"
          }
        ],
        "note": "READMEによると、標準ではGPUは不要です。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルの対応",
        "content": [
          "**開発元の[local-firstページ](https://deskdive.dev/local-first/)によると、すべての役割を自分のPC上に置けます。**"
        ],
        "columns": [
          "役割",
          "ローカル設定",
          "補足"
        ],
        "rows": [
          {
            "役割": "Brain",
            "ローカル設定": "127.0.0.1のOllama",
            "補足": "画像対応モデルを選択"
          },
          {
            "役割": "音声",
            "ローカル設定": "ループバックのWhisperサーバー",
            "補足": "OpenAI互換"
          },
          {
            "役割": "Decide / Motor",
            "ローカル設定": "`local` / `direct`",
            "補足": "directは通信なし"
          },
          {
            "役割": "Verify",
            "ローカル設定": "`os`",
            "補足": "端末内で完結"
          }
        ],
        "note": "ローカル扱いは127.0.0.1、::1、localhostのみです。開発元の設定例のモデル名は仮のものです。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の項目はすべてREADMEまたはプロジェクトのページに基づきます。**"
        ],
        "items": [
          "**コーディングエージェント向けMCP。** `deskdive connect`でClaude Code、Codex、OpenCode、Cursor、Antigravity、GitHub Copilot CLIに登録し、6つのstdioツールを公開します。",
          "**単独のコンソール。** `deskdive ui`で、音声、画面上の注釈、8言語のインターフェースを備えたターミナルコンソールを開きます。",
          "**安全モード。** Standardは危険な操作の前に確認し、ReducedとUnattendedは一部の確認を省き、Guideは入力を送らずに注釈だけを表示します。",
          "**人間による操作の優先。** 物理的なマウスやキーボードの入力、またはEscを2回押すと実行が一時停止します。Confirmボタンはデスクトップ上でクリックする必要があり、MCP経由では承認できません。",
          "**モデルの役割。** 音声、brain、decide、motor、verifyを個別に設定でき、クラウド事業者にはセッションごとの支出上限を設定できます。",
          "**他のエージェントの起動。** Claude CodeやCodexなど、インストール済みのエージェントのコマンドラインツールを自分のコンソールから起動できます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**UIの不具合を確認。** READMEの例：開いているタブを見て、サイドバーが重なる原因を調べ、CSSを直すよう頼みます。",
          "**ダイアログを通しで確認。** 書き出しの手順を進め、壊れた操作部品を報告させます。",
          "**クリックせず示す。** Guideモードでプロキシ設定の場所をハイライトさせます。",
          "**ビルドを見守る。** ターミナルのビルドが終わるか失敗したら知らせてもらいます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**別のPCのOllamaを指定する。** 192.168.x.xのようなLANアドレスは画面データを端末外に送ります。",
          "**Stopで取り消せると思う。** SECURITY.mdによると、Stopは未実行の作業を中止しますが、クリックや送信済みデータは戻せません。",
          "**一時停止で録画も止まると思う。** 通常の一時停止ではWatchや録画が続くことがあります。`deskdive record stop`を使います。",
          "**macOSで再起動しない。** 新しい権限はターミナルやエージェントを開き直すまで有効になりません。",
          "**macOSの計算機への入力。** ユーザー報告（[issue #440](https://github.com/lymvista/DeskDive/issues/440)、確認時点で未解決）では、一部のアプリで`type_text`の文字が欠けるとされています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によると、DeskDiveには組み込みの分析機能もクラッシュレポートの送信機能もなく、127.0.0.1のOllamaとWhisperを使えば何も端末の外へ出ません。** セキュリティページには、各ロールがリモートのホストを指す場合に送るものが一覧されています。画面のフレーム、プロンプト、任意でマイク音声が設定した事業者へ送られ、プライベートネットワークのアドレスもコンピューターの外と数えられます。",
          "同ページによると、ローカルのファイルには、専用の設定フォルダー内の平文のAPIキー、利用ログ、任意のメモリノート、選択した場合の録画が含まれます。ページによると、ログファイルにはプロンプト、スクリーンショット、キーを含まない診断情報が記録されます。メモリの消去がすべての場合に保証されるわけではないとも記されています。サイトに独立したプライバシーポリシーのページはありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは保守者の説明であり、監査結果ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**すでにコーディングエージェントを使っている開発者**で、MCP経由でデスクトップを見て操作させたい人。",
          "**Ollamaを動かしている人**で、ローカルのビジョンモデルに自分のPCのデスクトップを操作させたい人。",
          "**LinuxのX11利用者**。READMEは全機能に対応していると説明しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "料金／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Cua](/ja/power-local-llm/cua-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "ツールは無料、ホスト型は有料／MIT（一部FSL-1.1-MIT）",
            "主な違い": "エージェントがデスクトップアプリを操作するためのオープンソースのツールとサンドボックス"
          },
          {
            "アプリ": "[usecomputer](/ja/power-local-llm/usecomputer-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "スクリーンショット、クリック、入力のためのコマンドラインツール。モデルは含まれない"
          },
          {
            "アプリ": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "モデルにコードを実行させ、コンピューターを操作させる"
          },
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "エージェントのワークフロー向けオーケストレーションフレームワーク"
          }
        ],
        "note": "競合の情報は変わりやすいため、価格・ライセンス・対応環境は各アプリのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "DeskDiveはインターネットなしで動きますか？",
            "a": "ドキュメントによると、OllamaとWhisperをループバックで使えばデータは端末内に留まり、READMEはローカルOllamaがオフラインで動くとしています。"
          },
          {
            "q": "DeskDiveは今使っているコーディングエージェントの代わりになりますか？",
            "a": "いいえ。READMEによると、エージェントは自分のプロバイダー設定のままDeskDiveをツールとして呼び出すか、DeskDiveがインストール済みのエージェントのコマンドラインツールを起動します。"
          },
          {
            "q": "パソコンの操作を任せても安全ですか？",
            "a": "開発元はそのためにローカルの確認クリックと物理的な操作の優先を用意していますが、隠された指示への完全な耐性はどのエージェントにもないと述べています。まずは、READMEで観察と注釈のみとされているGuideモードから始めてください。これはセキュリティ上の助言ではありません。"
          },
          {
            "q": "deskdive.orgは公式サイトですか？",
            "a": "いいえ。READMEとサイトは、公式のダウンロードはdeskdive.devとGitHub Releasesのみで、deskdive.orgは無関係だと述べています。"
          },
          {
            "q": "DeskDiveの開発元と最新バージョンは？",
            "a": "GOVERNANCE.mdによると、GitHubアカウントlymvistaの作成者が保守しています。会社や国の記載がないため、ディレクトリに本社の国旗はありません。最新リリースは[v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2)（2026年12月26日公開）です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "コーディングエージェントやローカルモデルにデスクトップ作業を任せつつ、最終判断は自分で下したい人はDeskDiveを試す価値があります。入力すれば一時停止し、危険な手順はローカルのクリックを待ちます。チェックサムを確認し、Guideモードから始め、画面を送る提供元は機密作業から遠ざけてください。開発元によるとmacOSとWindows版は未署名、有償の第三者監査は未実施、Waylandは画面取得のみです。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[DeskDive公式サイト](https://deskdive.dev/) — 製品概要。2026年12月25日に確認。",
          "[ローカルファースト設定](https://deskdive.dev/local-first/) — ループバックとハイブリッド構成の設定例。",
          "[端末の外へ出るもの](https://deskdive.dev/what-leaves-your-computer/) — ロールごとのデータの流れ、ローカルファイル、署名の状況。",
          "[GitHubのDeskDive](https://github.com/lymvista/DeskDive) — README、ライセンスファイル、GOVERNANCE.md、リリースv0.5.2。",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — 署名と監査の状況。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Cuaレビュー](/ja/power-local-llm/cua-review) — エージェントにデスクトップアプリを操作させるオープンソースのツール。",
          "[usecomputerレビュー](/ja/power-local-llm/usecomputer-review) — スクリーンショットと入力のためのコマンドライン層。",
          "[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — コードを実行しコンピューターを操作するモデル。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — エージェントのワークフロー向けオーケストレーションフレームワーク。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive Review: controle do desktop por IA que pausa",
    "seoTitle": "DeskDive Review: controle do desktop por IA que pausa",
    "intro": "O DeskDive é um programa gratuito em Rust que, segundo o criador, permite a um modelo de IA ou agente de código ver sua tela e usar mouse e teclado no Linux, macOS e Windows. Esta análise reflete o site, o README, a página de segurança e as notas de versão, lidos em 1º de janeiro de 2027.",
    "metaDescription": "DeskDive Review: ferramenta Rust livre e gratuita para a IA controlar o desktop, que pausa quando você usa mouse ou teclado, segundo o criador. Com Ollama.",
    "twitterDescription": "DeskDive Review: controle de desktop em Rust para agentes de IA. Segundo o README, sua entrada pausa a execução e o que é arriscado espera seu Confirm.",
    "audience": "Pessoas que querem saber se o DeskDive funciona com um modelo local, o que significam os downloads sem assinatura e a falta de auditoria, o que sai do computador e quais afirmações as fontes não confirmam.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do DeskDive",
    "targetKeywords": [
      "análise do deskdive",
      "deskdive ia",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive sem assinatura",
      "deskdive agente de controle do desktop"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O DeskDive deixa um modelo de IA ou um agente de código usar seu desktop sem tirar o comando de você: segundo o README, mexer o mouse ou apertar uma tecla pausa a automação na hora, e ações de alto risco esperam um clique em Confirm que as ferramentas MCP não conseguem dar.** É gratuito (MIT ou Apache-2.0), um único binário em Rust com menos de 25 MiB segundo o criador, e pode usar um modelo Ollama local. Segundo a página de segurança, os builds de macOS não são assinados nem notarizados e os de Windows hoje saem sem assinatura.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena experimentar o DeskDive?",
        "answer": "O comando fica com você: segundo o README, sua própria entrada pausa a execução, e ações arriscadas param em um diálogo Confirm local que o MCP não consegue clicar. Ele se conecta a seis agentes de código e funciona com Ollama local.",
        "bullets": [
          "Um binário com menos de 25 MiB, sem GPU por padrão, segundo o README.",
          "Conecta por MCP ao Claude Code, Codex, OpenCode, Cursor, Antigravity ou GitHub Copilot CLI.",
          "Com Ollama e Whisper em 127.0.0.1, o criador diz que nada sai da máquina.",
          "Gratuito e de código aberto sob MIT ou Apache-2.0."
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
        "label": "Antes de instalar o DeskDive",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o DeskDive?",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o DeskDive",
        "anchor": "how-to-set-up"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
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
            "text": "O DeskDive é um programa em Rust com o qual um modelo ou agente de programação olha a tela e usa o mouse e o teclado, com modelos locais ou na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um binário, conecta o Ollama ou um provedor na nuvem e usa o console de terminal ou deixa um agente de programação chamá-lo por MCP."
          }
        ],
        "items": [
          "Manutenção: a versão 0.5.2 saiu em 26 de dezembro de 2026 e o repositório foi atualizado em 29 de dezembro; o GitHub mostra criação em 15 de dezembro de 2026.",
          "Instalação: um script de instalação ou um arquivo por plataforma; por padrão nenhum modelo vem conectado.",
          "Modelos: Ollama em loopback para uso local, ou endpoints do DeepSeek, Gemini, Qwen, Anthropic e compatíveis com OpenAI que você configurar.",
          "Criador: uma conta do GitHub; o site não tem página de sobre nem de privacidade, e o GOVERNANCE.md diz que é mantido pelo criador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o DeskDive. As afirmações de velocidade, segurança e privacidade abaixo são do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o DeskDive",
        "content": "**O DeskDive controla seu mouse e teclado e pode enviar capturas de tela a um provedor na nuvem; leia as notas sobre builds sem assinatura e fluxo de dados antes de executá-lo.**",
        "items": [
          "Segundo a [página de segurança](https://deskdive.dev/what-leaves-your-computer/) e o [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), os arquivos de macOS não são assinados nem notarizados, os de Windows saem por ora sem assinatura enquanto o certificado não chega, e nenhum teste de invasão independente pago foi concluído.",
          "Limites conhecidos: o README diz que o suporte a Wayland é só de captura, à espera de verificação em hardware, e que o X11 é o caminho completo no Linux.",
          "Cuidado: um modelo com acesso à tela e às entradas pode agir sobre o que vê, e o criador afirma que nenhum agente de desktop garante imunidade total a instruções escondidas em páginas web ou textos de apps. Segundo a página de segurança, um endereço fora do loopback, mesmo na sua rede doméstica, envia dados da tela para fora do computador.",
          "Alternativas: [Cua](/pt/power-local-llm/cua-review), [usecomputer](/pt/power-local-llm/usecomputer-review) ou [Open Interpreter](/pt/power-local-llm/open-interpreter-review), conforme você queira sandboxes, uma camada simples de linha de comando ou um agente que executa código."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "O que é o DeskDive?",
        "content": [
          "**O DeskDive é um único binário em Rust (o criador define um teto de 25 MiB) que executa um daemon local e uma interface de linha de comando para que um modelo observe a tela e opere o desktop.** Segundo o README, você pode usá-lo sozinho, por um console de terminal com voz e anotações na tela, ou conectá-lo a agentes de programação por MCP stdio com `deskdive connect`.",
          "O projeto está no GitHub como [lymvista/DeskDive](https://github.com/lymvista/DeskDive) e em [deskdive.dev](https://deskdive.dev/), cujas páginas são em inglês, com READMEs traduzidos. O README o descreve como alternativa ao Skydive da OpenAI. O site não nomeia empresa nem pessoa como responsável, e seus endereços de «sobre» e de privacidade retornam uma página de erro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O DeskDive é baixado como um arquivo por plataforma no GitHub Releases ou instalado com um script do deskdive.dev.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Linux x86-64",
            "Como obter": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Opção": "Linux ARM64",
            "Como obter": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "Opção": "Mac, Apple Silicon",
            "Como obter": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "Opção": "Mac, Intel",
            "Como obter": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "Opção": "Windows (x64)",
            "Como obter": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "Opção": "Script de instalação (Linux, Mac)",
            "Como obter": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "Opção": "Script de instalação (Windows)",
            "Como obter": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "Opção": "Somas de verificação",
            "Como obter": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "Opção": "Site",
            "Como obter": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "Opção": "Privacidade e segurança",
            "Como obter": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "Versão analisada: 0.5.2, publicada em 26 de dezembro de 2026 segundo a página de versões do GitHub. O criador orienta conferir os downloads com SHA256SUMS; os scripts de instalação executam código vindo da web, leia-os antes. O projeto é gratuito; não foi encontrado plano pago."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Como configurar o DeskDive",
        "content": [
          "**A ordem segue o início rápido do README.**"
        ],
        "numberedItems": [
          "Instale com o script do [início rápido](https://github.com/lymvista/DeskDive#quick-start) (`curl` no Linux e macOS, `irm` no Windows) ou baixe o arquivo do seu sistema.",
          "Confira o download com SHA256SUMS.",
          "Rode `deskdive self-check` (offline) e `deskdive doctor --json` para ver o que falta configurar.",
          "No macOS, libere Gravação de Tela e Acessibilidade e reinicie o terminal ou o agente.",
          "Conecte o agente com `deskdive connect claude-code` (ou outro host) ou abra o console com `deskdive ui`.",
          "Na primeira vez, use o modo Guide: ele observa e anota sem enviar entradas."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**O DeskDive não exige GPU por padrão; o que você precisa depende do modelo conectado e do seu desktop.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Linux",
            "O que dizem as fontes": "X11 completo; Wayland só captura; GLIBC 2.39 ou superior"
          },
          {
            "Item": "macOS",
            "O que dizem as fontes": "Apple Silicon ou Intel; permissões de gravação de tela e acessibilidade"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "Arquivo x64"
          },
          {
            "Item": "Modelo local",
            "O que dizem as fontes": "Ollama em 127.0.0.1 com o modelo que você escolher"
          },
          {
            "Item": "Voz local",
            "O que dizem as fontes": "Um servidor Whisper compatível com OpenAI em loopback"
          },
          {
            "Item": "Compilar do código",
            "O que dizem as fontes": "Rust 1.89 ou superior"
          }
        ],
        "note": "Nenhuma GPU é exigida por padrão, segundo o README."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Segundo a página [local-first](https://deskdive.dev/local-first/) do criador, todos os papéis podem ficar no seu computador.**"
        ],
        "columns": [
          "Papel",
          "Ajuste local",
          "Observação"
        ],
        "rows": [
          {
            "Papel": "Brain",
            "Ajuste local": "Ollama em 127.0.0.1",
            "Observação": "Você escolhe o modelo de visão"
          },
          {
            "Papel": "Voz",
            "Ajuste local": "Servidor Whisper local",
            "Observação": "Compatível com OpenAI"
          },
          {
            "Papel": "Decide / Motor",
            "Ajuste local": "`local` / `direct`",
            "Observação": "Direct sem chamadas de rede"
          },
          {
            "Papel": "Verify",
            "Ajuste local": "`os`",
            "Observação": "Fica na máquina"
          }
        ],
        "note": "Só 127.0.0.1, ::1 e localhost contam como local. A configuração de exemplo do criador usa um nome de modelo fictício."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do README ou das páginas do projeto.**"
        ],
        "items": [
          "**MCP para agentes de programação.** `deskdive connect` o registra no Claude Code, Codex, OpenCode, Cursor, Antigravity ou GitHub Copilot CLI e expõe seis ferramentas stdio.",
          "**Console independente.** `deskdive ui` abre um console de terminal com voz, anotações na tela e oito idiomas de interface.",
          "**Modos de segurança.** Standard pergunta antes de passos arriscados, Reduced e Unattended pulam algumas perguntas, e Guide só anota, sem enviar entradas.",
          "**Retomada humana.** Uma entrada física de mouse ou teclado, ou pressionar Esc duas vezes, pausa uma execução; o botão Confirm precisa ser clicado no desktop e não pode ser aprovado por MCP.",
          "**Papéis do modelo.** Configurações separadas para voz, brain, decide, motor e verify, com limite de gasto por sessão para provedores na nuvem.",
          "**Iniciar outros agentes.** Pode abrir, a partir do próprio console, ferramentas de linha de comando de agentes já instaladas, como Claude Code ou Codex."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Checar um bug de interface.** Exemplo do README: pedir que o agente olhe a aba aberta, descubra por que uma barra lateral se sobrepõe e corrija o CSS.",
          "**Percorrer um diálogo.** Fazer um fluxo de exportação e relatar controles quebrados.",
          "**Mostrar sem clicar.** No modo Guide, destacar onde configurar regras de proxy.",
          "**Acompanhar um build.** Pedir aviso quando o build no terminal terminar ou falhar."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Apontar para Ollama em outro computador.** Um endereço de rede como 192.168.x.x manda dados de tela para fora da máquina.",
          "**Esperar que Stop desfaça.** Segundo o SECURITY.md, Stop cancela o pendente, mas não desfaz um clique nem recupera dados enviados.",
          "**Achar que a pausa encerra a gravação.** Uma pausa comum pode deixar Watch ou gravação ativos; use `deskdive record stop`.",
          "**Não reiniciar no macOS.** Novas permissões só valem depois de reabrir o terminal ou o agente.",
          "**Digitar na Calculadora no macOS.** Um relato de usuário ([issue #440](https://github.com/lymvista/DeskDive/issues/440), aberta na leitura) diz que `type_text` perde texto em alguns apps."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o criador, o DeskDive não tem análise embutida nem envio de relatórios de falha, e com Ollama e Whisper em 127.0.0.1 nada sai da máquina.** A página de segurança lista o que cada papel envia quando aponta para um host remoto: imagens da tela, pedidos e, opcionalmente, áudio do microfone vão ao provedor que você configurar, e um endereço de rede privada conta como fora do computador.",
          "Segundo a mesma página, os arquivos locais incluem chaves de API em texto simples numa pasta de configuração privada, registros de uso, notas de memória opcionais e gravações se você ativar; segundo a página, os registros contêm diagnósticos sem pedidos, capturas ou chaves. Ela também diz que limpar a memória não é garantido em todos os casos. O site não tem uma página de política de privacidade separada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações dos mantenedores, não resultados de auditoria."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores que já usam um agente de programação** e querem que ele veja e opere um desktop por MCP.",
          "**Quem roda o Ollama** e quer que um modelo de visão local opere o desktop do próprio computador.",
          "**Usuários de Linux com X11**, onde o README descreve o projeto como completo."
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
            "App": "[Cua](/pt/power-local-llm/cua-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Ferramentas gratuitas, planos hospedados pagos / MIT (partes FSL-1.1-MIT)",
            "Diferença principal": "Ferramentas de código aberto e sandboxes para agentes operarem apps de desktop"
          },
          {
            "App": "[usecomputer](/pt/power-local-llm/usecomputer-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Ferramenta de linha de comando para capturas, cliques e digitação; sem modelo incluído"
          },
          {
            "App": "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Deixa um modelo executar código e controlar o computador"
          },
          {
            "App": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Framework de orquestração para fluxos de trabalho de agentes"
          }
        ],
        "note": "Dados de concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O DeskDive funciona sem internet?",
            "a": "A documentação diz que com Ollama e Whisper locais os dados ficam na máquina, e o README diz que o Ollama local funciona offline."
          },
          {
            "q": "O DeskDive substitui meu agente de programação?",
            "a": "Não. Segundo o README, o agente mantém seus próprios provedores e chama o DeskDive como ferramenta, ou o DeskDive inicia uma ferramenta de linha de comando de agente já instalada."
          },
          {
            "q": "É seguro deixá-lo controlar meu computador?",
            "a": "O criador construiu para isso um clique de confirmação local e a retomada física, mas diz que nenhum agente é totalmente imune a instruções escondidas. Comece pelo modo Guide, que segundo o README só observa e anota. Isto não é consultoria de segurança."
          },
          {
            "q": "O deskdive.org é o site oficial?",
            "a": "Não. O README e o site dizem que os downloads oficiais ficam só em deskdive.dev e no GitHub Releases, e que o deskdive.org não é afiliado."
          },
          {
            "q": "Quem faz o DeskDive e qual é a versão mais recente?",
            "a": "O GOVERNANCE.md diz que o criador, na conta GitHub lymvista, mantém o projeto; não há empresa nem país informados, por isso o diretório não mostra bandeira de sede. A versão mais recente é a [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2), de 26 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Experimente o DeskDive se quer que um agente de código ou um modelo local trabalhe no seu desktop com a última palavra sendo sua: sua entrada o pausa e passos arriscados esperam um clique local. Confira os checksums, comece no modo Guide e mantenha provedores que veem a tela longe de trabalho sensível; o criador informa builds de macOS e Windows sem assinatura, ainda sem auditoria independente paga e Wayland só de captura."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do DeskDive](https://deskdive.dev/) — resumo do produto, consultado em 25 de dezembro de 2026.",
          "[Configuração local-first](https://deskdive.dev/local-first/) — exemplos de configuração em loopback e híbrida.",
          "[O que sai do seu computador](https://deskdive.dev/what-leaves-your-computer/) — fluxo de dados por papel, arquivos locais e situação da assinatura.",
          "[DeskDive no GitHub](https://github.com/lymvista/DeskDive) — README, arquivos de licença, GOVERNANCE.md e versão v0.5.2.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — situação da assinatura e da auditoria."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Cua](/pt/power-local-llm/cua-review) — ferramentas de código aberto para agentes operarem apps de desktop.",
          "[Análise do usecomputer](/pt/power-local-llm/usecomputer-review) — uma camada de linha de comando para capturas e entradas.",
          "[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um modelo que executa código e controla o computador.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de orquestração para fluxos de trabalho de agentes."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة DeskDive: تحكم ذكي بسطح المكتب يتوقف حين تتحرك",
    "seoTitle": "مراجعة DeskDive: تحكم ذكي بسطح المكتب يتوقف حين تتحرك",
    "intro": "DeskDive برنامج Rust مجاني يتيح، وفق مطوّره، لنموذج ذكاء اصطناعي أو وكيل برمجي رؤية شاشتك واستخدام الفأرة ولوحة المفاتيح على Linux وmacOS وWindows. تعتمد هذه المراجعة على موقعه وREADME وصفحة الأمان وملاحظات الإصدار المقروءة في 1 يناير 2027.",
    "metaDescription": "مراجعة DeskDive: أداة Rust مجانية مفتوحة المصدر للتحكم بسطح المكتب بالذكاء الاصطناعي، تتوقف مؤقتًا عند استخدامك للفأرة وفق المطوّر.",
    "twitterDescription": "مراجعة DeskDive: تحكم بسطح المكتب لوكلاء الذكاء الاصطناعي. وفق README يوقفه إدخالك وتنتظر الخطوات الخطرة ضغطك على Confirm.",
    "audience": "من يريد معرفة ما إذا كان DeskDive يعمل مع نموذج محلي، وما معنى التنزيلات غير الموقّعة وغياب التدقيق، وما يغادر الجهاز، وما لم تؤكده المصادر.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة DeskDive",
    "targetKeywords": [
      "مراجعة deskdive",
      "deskdive ai",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive غير موقّع",
      "وكيل deskdive للتحكم بسطح المكتب"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**يتيح DeskDive لنموذج ذكاء اصطناعي أو وكيل برمجي استخدام سطح مكتبك مع بقاء القرار بيدك: وفق README، تحريك الفأرة أو ضغط مفتاح يوقف الأتمتة مؤقتًا فورًا، والإجراءات عالية الخطورة تنتظر ضغطة Confirm لا تستطيع أدوات MCP تنفيذها.** وهو مجاني (MIT أو Apache-2.0)، وملف Rust واحد أصغر من 25 MiB وفق المطوّر، ويعمل مع نموذج Ollama محلي. وبحسب صفحة الأمان، إصدارات macOS غير موقّعة وغير موثّقة، وإصدارات Windows تُنشر حاليًا دون توقيع.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجعل DeskDive يستحق التجربة؟",
        "answer": "القرار يبقى بيدك: وفق README يوقف إدخالك التشغيل، وتتوقف الإجراءات الخطرة عند نافذة Confirm محلية لا تستطيع أدوات MCP النقر عليها. ويتصل بستة وكلاء برمجيين ويعمل مع Ollama المحلي.",
        "bullets": [
          "ملف واحد أصغر من 25 MiB دون حاجة إلى GPU افتراضيًا (وفق README).",
          "يتصل عبر MCP مع Claude Code وCodex وOpenCode وCursor وAntigravity وGitHub Copilot CLI.",
          "مع Ollama وWhisper على 127.0.0.1 يقول المطوّر إن لا شيء يغادر الجهاز.",
          "مجاني ومفتوح المصدر برخصة MIT أو Apache-2.0."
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
        "label": "قبل تثبيت DeskDive",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو DeskDive؟",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد DeskDive",
        "anchor": "how-to-set-up"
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
            "text": "DeskDive برنامج Rust يتيح لنموذج أو وكيل برمجة النظر إلى الشاشة واستخدام الفأرة ولوحة المفاتيح، بنماذج محلية أو سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت ملفًا تنفيذيًا واحدًا وتصل Ollama أو مزوّدًا سحابيًا، ثم تستخدم وحدة التحكم في الطرفية أو تدع وكيل برمجة يستدعيه عبر MCP."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.5.2 في 26 ديسمبر 2026 وحُدّث المستودع في 29 ديسمبر؛ ويذكر GitHub أنه أُنشئ في 15 ديسمبر 2026.",
          "الإعداد: سكربت تثبيت أو أرشيف واحد لكل منصة؛ ولا يوجد نموذج متصل افتراضيًا.",
          "النماذج: Ollama عبر loopback للاستخدام المحلي، أو نقاط نهاية DeepSeek وGemini وQwen وAnthropic وأي نقاط متوافقة مع OpenAI تضبطها بنفسك.",
          "المطوّر: حساب على GitHub؛ لا توجد في الموقع صفحة تعريف أو خصوصية، وتقول GOVERNANCE.md إن صانعه يتولى صيانته."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum البرنامج ولم تشغّله ولم تقِس أداءه. أقوال السرعة والأمان والخصوصية أدناه هي أقوال المشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت DeskDive",
        "content": "**يتحكم DeskDive بالفأرة ولوحة المفاتيح وقد يرسل لقطات الشاشة إلى مزوّد سحابي، لذا اقرأ ملاحظاته عن الإصدارات غير الموقّعة وتدفق البيانات قبل تشغيله.**",
        "items": [
          "ما لا يبرزه الموقع: بحسب [صفحة الأمان](https://deskdive.dev/what-leaves-your-computer/) وملف [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)، أرشيفات macOS غير موقّعة وغير موثّقة، وأرشيفات Windows تُنشر حاليًا بلا توقيع ريثما تصدر الشهادة، ولم يكتمل اختبار اختراق مستقل مدفوع.",
          "حدود معروفة: يقول README إن دعم Wayland للالتقاط فقط في انتظار التحقق على أجهزة فعلية، وإن X11 هو المسار الكامل على Linux.",
          "احذر: قد يتصرف نموذج يصل إلى الشاشة والإدخال بناءً على ما يراه، ويقول المطوّر إن أي وكيل لسطح المكتب لا يستطيع ضمان مناعة كاملة من تعليمات مخفية في صفحات الويب أو نصوص التطبيقات. وبحسب صفحة الأمان فإن أي عنوان غير loopback، حتى في شبكتك المنزلية، يرسل بيانات الشاشة خارج الحاسوب.",
          "البدائل: [Cua](/ar/power-local-llm/cua-review) أو [usecomputer](/ar/power-local-llm/usecomputer-review) أو [Open Interpreter](/ar/power-local-llm/open-interpreter-review)، بحسب ما إذا كنت تريد بيئات معزولة أو طبقة بسيطة لسطر الأوامر أو وكيلًا ينفّذ الشيفرة."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "ما هو DeskDive؟",
        "content": [
          "**DeskDive ملف تنفيذي واحد بلغة Rust (يضع المطوّر سقفًا قدره 25 MiB) يشغّل خدمة محلية وواجهة سطر أوامر ليتمكن النموذج من مراقبة الشاشة وتشغيل سطح المكتب.** بحسب README، يمكنك استخدامه بمفرده عبر وحدة تحكم في الطرفية مع صوت وتعليقات على الشاشة، أو ربطه بوكلاء البرمجة عبر MCP على stdio بالأمر `deskdive connect`.",
          "المشروع منشور على GitHub باسم [lymvista/DeskDive](https://github.com/lymvista/DeskDive) وعلى [deskdive.dev](https://deskdive.dev/)، وصفحاته بالإنجليزية مع ملفات README مترجمة. يصفه README بأنه بديل لـ Skydive من OpenAI. لا يذكر الموقع شركة ولا شخصًا كجهة مشغّلة، وعنواناه الخاصان بصفحة التعريف والخصوصية يعيدان صفحة خطأ."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُنزَّل DeskDive كأرشيف واحد لكل منصة من GitHub Releases، أو يُثبَّت بسكربت من deskdive.dev.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Linux (x86-64)",
            "طريقة الحصول عليه": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "الخيار": "Linux (ARM64)",
            "طريقة الحصول عليه": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "الخيار": "Mac (Apple Silicon)",
            "طريقة الحصول عليه": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "الخيار": "Mac (Intel)",
            "طريقة الحصول عليه": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "الخيار": "Windows (x64)",
            "طريقة الحصول عليه": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "الخيار": "سكربت التثبيت (Linux وMac)",
            "طريقة الحصول عليه": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "الخيار": "سكربت التثبيت (Windows)",
            "طريقة الحصول عليه": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "الخيار": "المجاميع الاختبارية",
            "طريقة الحصول عليه": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "الخيار": "الخصوصية والأمان",
            "طريقة الحصول عليه": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "الإصدار المُراجَع: 0.5.2، ونُشر في 26 ديسمبر 2026 وفق صفحة الإصدارات على GitHub. يوصي المطوّر بالتحقق من التنزيلات عبر SHA256SUMS؛ وسكربتات التثبيت تشغّل شيفرة من الويب فاقرأها أولًا. المشروع مجاني ولم يُعثر على خطة مدفوعة."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "كيفية إعداد DeskDive",
        "content": [
          "**يتبع الترتيب البدء السريع في README.**"
        ],
        "numberedItems": [
          "ثبّت بالسكربت من [البدء السريع](https://github.com/lymvista/DeskDive#quick-start) (`curl` على Linux وmacOS و`irm` على Windows) أو نزّل الأرشيف المناسب لنظامك.",
          "تحقّق من التنزيل عبر SHA256SUMS.",
          "شغّل `deskdive self-check` (دون اتصال) و`deskdive doctor --json` لمعرفة ما يحتاج إلى إعداد.",
          "على macOS امنح إذني تسجيل الشاشة وإمكانية الوصول ثم أعد تشغيل الطرفية أو الوكيل.",
          "صِل الوكيل بـ `deskdive connect claude-code` (أو مضيف آخر) أو افتح الواجهة بـ `deskdive ui`.",
          "في المرة الأولى استخدم وضع Guide: يراقب ويؤشّر دون إرسال أي إدخال."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**لا يحتاج DeskDive إلى وحدة معالجة رسومية افتراضيًا؛ وما تحتاجه يعتمد على النموذج الذي تصله وعلى سطح مكتبك.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Linux",
            "ما تقوله المصادر": "X11 كامل؛ Wayland للالتقاط فقط؛ GLIBC 2.39 أو أحدث"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "Apple Silicon أو Intel؛ إذن تسجيل الشاشة وإمكانية الوصول"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "أرشيف x64"
          },
          {
            "البند": "النموذج المحلي",
            "ما تقوله المصادر": "Ollama على 127.0.0.1 مع النموذج الذي تختاره"
          },
          {
            "البند": "الصوت المحلي",
            "ما تقوله المصادر": "خادم Whisper متوافق مع OpenAI على loopback"
          },
          {
            "البند": "البناء من المصدر",
            "ما تقوله المصادر": "Rust 1.89 أو أحدث"
          }
        ],
        "note": "وفق README لا حاجة إلى GPU افتراضيًا."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**وفق صفحة [local-first](https://deskdive.dev/local-first/) لدى المطوّر يمكن إبقاء كل الأدوار على حاسوبك.**"
        ],
        "columns": [
          "الدور",
          "الإعداد المحلي",
          "ملاحظة"
        ],
        "rows": [
          {
            "الدور": "Brain",
            "الإعداد المحلي": "Ollama على 127.0.0.1",
            "ملاحظة": "تختار نموذج الرؤية"
          },
          {
            "الدور": "الصوت",
            "الإعداد المحلي": "خادم Whisper محلي",
            "ملاحظة": "متوافق مع OpenAI"
          },
          {
            "الدور": "Decide / Motor",
            "الإعداد المحلي": "`local` / `direct`",
            "ملاحظة": "direct بلا اتصال شبكي"
          },
          {
            "الدور": "Verify",
            "الإعداد المحلي": "`os`",
            "ملاحظة": "يبقى على الجهاز"
          }
        ],
        "note": "لا يُعد محليًا إلا 127.0.0.1 و::1 وlocalhost. واسم النموذج في إعداد المثال لدى المطوّر مجرد عنصر نائب."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مأخوذ من README أو صفحات المشروع.**"
        ],
        "items": [
          "**MCP لوكلاء البرمجة.** يسجّله الأمر `deskdive connect` مع Claude Code وCodex وOpenCode وCursor وAntigravity وGitHub Copilot CLI ويتيح ست أدوات على stdio.",
          "**وحدة تحكم مستقلة.** يفتح `deskdive ui` وحدة تحكم في الطرفية مع صوت وتعليقات على الشاشة وثماني لغات للواجهة.",
          "**أوضاع الأمان.** يسأل Standard قبل الخطوات الخطرة، ويتجاوز Reduced وUnattended بعض الأسئلة، ويكتفي Guide بالتعليق دون إرسال إدخال.",
          "**استلام بشري.** يوقف أي إدخال فعلي من الفأرة أو لوحة المفاتيح، أو الضغط على Esc مرتين، التشغيل مؤقتًا؛ ويجب النقر على زر Confirm في سطح المكتب ولا يمكن الموافقة عليه عبر MCP.",
          "**أدوار النموذج.** إعدادات منفصلة للصوت وbrain وdecide وmotor وverify، مع سقف إنفاق لكل جلسة لمزوّدي السحابة.",
          "**تشغيل وكلاء آخرين.** يمكنه تشغيل أدوات سطر أوامر لوكلاء مثبّتين، مثل Claude Code أو Codex، من وحدة التحكم الخاصة به."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**فحص خلل في الواجهة.** مثال README: اطلب من الوكيل النظر إلى علامة التبويب المفتوحة ومعرفة سبب تداخل الشريط الجانبي وإصلاح CSS.",
          "**المرور على نافذة حوار.** اجعله ينفّذ مسار التصدير ويبلّغ عن العناصر المعطلة.",
          "**الإشارة دون نقر.** في وضع Guide يبرز أين تُضبط قواعد الوكيل الوسيط.",
          "**مراقبة عملية البناء.** ينبهك عند انتهاء البناء في الطرفية أو فشله."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توجيهه إلى Ollama على جهاز آخر.** عنوان شبكة محلية مثل 192.168.x.x يرسل بيانات الشاشة خارج هذا الحاسوب.",
          "**توقّع أن Stop يتراجع.** وفق SECURITY.md يلغي Stop العمل المعلّق لكنه لا يتراجع عن نقرة ولا يسترجع بيانات أُرسلت.",
          "**الظن بأن الإيقاف المؤقت يوقف التسجيل.** قد يبقى Watch أو التسجيل عاملًا؛ استخدم `deskdive record stop`.",
          "**عدم إعادة التشغيل على macOS.** لا تسري الأذونات الجديدة إلا بعد إعادة فتح الطرفية أو الوكيل.",
          "**الكتابة في الآلة الحاسبة على macOS.** يذكر بلاغ مستخدم ([issue #440](https://github.com/lymvista/DeskDive/issues/440)، مفتوح عند القراءة) أن `type_text` يُسقط نصًا في بعض التطبيقات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المطوّر، لا يتضمن DeskDive تحليلات مدمجة ولا رفع تقارير أعطال، ومع Ollama وWhisper على 127.0.0.1 لا يغادر شيء الجهاز.** تسرد صفحة الأمان ما يرسله كل دور حين يشير إلى مضيف بعيد: إطارات الشاشة والمطالبات وصوت الميكروفون الاختياري تذهب إلى المزوّد الذي تضبطه، ويُحتسب عنوان الشبكة الخاصة خارج الحاسوب.",
          "وبحسب الصفحة نفسها تشمل الملفات المحلية مفاتيح API بنص صريح في مجلد إعدادات خاص، وسجلات استخدام، وملاحظات ذاكرة اختيارية، وتسجيلات عند تفعيلها؛ وتقول الصفحة إن ملفات السجل تحوي معلومات تشخيصية دون مطالبات أو لقطات شاشة أو مفاتيح. وتذكر أيضًا أن مسح الذاكرة غير مضمون في كل الحالات. وليس للموقع صفحة سياسة خصوصية مستقلة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المشرفين وليست نتائج تدقيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون الذين يستخدمون وكيل برمجة بالفعل** ويريدون أن يرى سطح المكتب ويشغّله عبر MCP.",
          "**من يشغّلون Ollama** ويريدون أن يدير نموذج رؤية محلي سطح المكتب على حاسوبهم.",
          "**مستخدمو Linux مع X11**، حيث يصف README المشروع بأنه كامل الميزات."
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
            "التطبيق": "[Cua](/ar/power-local-llm/cua-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "أدوات مجانية وخطط استضافة مدفوعة / MIT (أجزاء FSL-1.1-MIT)",
            "الفرق الرئيسي": "أدوات مفتوحة المصدر وبيئات معزولة تتيح للوكلاء تشغيل تطبيقات سطح المكتب"
          },
          {
            "التطبيق": "[usecomputer](/ar/power-local-llm/usecomputer-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "أداة سطر أوامر للقطات الشاشة والنقر والكتابة؛ دون نموذج"
          },
          {
            "التطبيق": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "يتيح لنموذج تنفيذ الشيفرة والتحكم في الحاسوب"
          },
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "إطار تنسيق لسير عمل الوكلاء"
          }
        ],
        "note": "تتغير بيانات المنافسين كثيرًا؛ تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل DeskDive دون إنترنت؟",
            "a": "تقول الوثائق إن إعداد Ollama وWhisper على العنوان المحلي يُبقي البيانات في الجهاز، ويقول README إن Ollama المحلي يعمل دون اتصال."
          },
          {
            "q": "هل يحل DeskDive محل وكيل البرمجة لديّ؟",
            "a": "لا. بحسب README، يحتفظ الوكيل بمزوّديه ويستدعي DeskDive كأداة، أو يشغّل DeskDive أداة سطر أوامر لوكيل مثبّت."
          },
          {
            "q": "هل من الآمن تركه يتحكم في حاسوبي؟",
            "a": "أنشأ المطوّر لذلك نقرة تأكيد محلية واستلامًا فعليًا، لكنه يقول إن أي وكيل ليس محصنًا تمامًا من التعليمات المخفية. ابدأ بوضع Guide الذي يقتصر بحسب README على المراقبة والتعليق. هذه ليست نصيحة أمنية."
          },
          {
            "q": "هل deskdive.org هو الموقع الرسمي؟",
            "a": "لا. يقول README والموقع إن التنزيلات الرسمية على deskdive.dev وGitHub Releases فقط، وإن deskdive.org غير تابع للمشروع."
          },
          {
            "q": "من يصنع DeskDive وما أحدث إصدار؟",
            "a": "تقول GOVERNANCE.md إن منشئه صاحب حساب GitHub‏ lymvista يصونه؛ ولا تُذكر شركة أو دولة، لذا لا يعرض الدليل علم المقر. أحدث إصدار [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2) بتاريخ 26 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "جرّب DeskDive إذا أردت أن يعمل وكيل برمجي أو نموذج محلي على سطح مكتبك مع بقاء الكلمة الأخيرة لك: إدخالك يوقفه والخطوات الخطرة تنتظر نقرة محلية. تحقّق من المجاميع الاختبارية، وابدأ بوضع Guide، وأبعد المزوّدين الذين تصلهم الشاشة عن العمل الحساس؛ ويذكر المطوّر أن إصدارات macOS وWindows غير موقّعة، ولا تدقيق مستقلًا مدفوعًا بعد، وأن Wayland للالتقاط فقط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع DeskDive](https://deskdive.dev/) — ملخص المنتج، رُوجع في 25 ديسمبر 2026.",
          "[الإعداد المحلي أولًا](https://deskdive.dev/local-first/) — أمثلة إعداد loopback والإعداد الهجين.",
          "[ما يغادر حاسوبك](https://deskdive.dev/what-leaves-your-computer/) — تدفق البيانات لكل دور والملفات المحلية وحالة التوقيع.",
          "[DeskDive على GitHub](https://github.com/lymvista/DeskDive) — README وملفات الترخيص وGOVERNANCE.md والإصدار v0.5.2.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — حالة التوقيع والتدقيق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Cua](/ar/power-local-llm/cua-review) — أدوات مفتوحة المصدر تتيح للوكلاء تشغيل تطبيقات سطح المكتب.",
          "[مراجعة usecomputer](/ar/power-local-llm/usecomputer-review) — طبقة سطر أوامر للقطات الشاشة والإدخال.",
          "[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — نموذج ينفّذ الشيفرة ويتحكم في الحاسوب.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار تنسيق لسير عمل الوكلاء."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive 评测：一动鼠标即暂停的 AI 桌面控制",
    "seoTitle": "DeskDive 评测：一动鼠标即暂停的 AI 桌面控制",
    "intro": "DeskDive 是一款免费的 Rust 程序，据开发方称可让 AI 模型或编程代理查看屏幕并使用鼠标键盘，支持 Linux、macOS 和 Windows。本文依据 2027 年 1 月 1 日阅读的官网、README、安全页面和发布说明。",
    "metaDescription": "DeskDive 评测：免费开源的 Rust AI 桌面控制工具，据开发方称，鼠标或键盘一动即暂停，支持本地 Ollama。",
    "twitterDescription": "DeskDive 评测：面向 AI 代理的 Rust 桌面控制。README 称你的输入会暂停运行，高风险操作需你点击 Confirm。",
    "audience": "想了解 DeskDive 能否配合本地模型运行、未签名下载和缺少审计意味着什么、哪些数据会离开本机，以及哪些说法来源未能证实的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeskDive 点评",
    "targetKeywords": [
      "deskdive 点评",
      "deskdive ai",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive 未签名",
      "deskdive 桌面控制 智能体"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDive 让 AI 模型或编程代理操作你的桌面，主导权仍在你手里：README 称，移动鼠标或按键会立即暂停自动操作，高风险动作会等待 MCP 工具无法点击的 Confirm 确认。** 它免费（MIT 或 Apache-2.0），据开发方称是小于 25 MiB 的单一 Rust 可执行文件，也可搭配本地 Ollama 模型。据安全页面，macOS 版本未签名且未公证，Windows 版本目前未签名。",
    "quickAnswerTop": {
      "zh": {
        "question": "DeskDive 为什么值得一试？",
        "answer": "主导权在你手里：README 称你自己的鼠标或键盘输入会暂停运行，高风险操作停在 MCP 工具无法点击的本地 Confirm 对话框。它可连接六种编程代理，并能使用本地 Ollama。",
        "bullets": [
          "单一可执行文件小于 25 MiB，默认无需 GPU（据 README）。",
          "通过 MCP 连接 Claude Code、Codex、OpenCode、Cursor、Antigravity 或 GitHub Copilot CLI。",
          "开发方称 Ollama 与 Whisper 运行在 127.0.0.1 时，数据不会离开本机。",
          "MIT 或 Apache-2.0 许可的免费开源软件。"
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
        "label": "安装 DeskDive 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "DeskDive 是什么？",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "DeskDive 安装步骤",
        "anchor": "how-to-set-up"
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
            "text": "DeskDive 是一款 Rust 程序，让模型或编程智能体查看屏幕并操作鼠标键盘，可使用本地或云端模型。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个可执行文件，连接 Ollama 或云端服务商，然后使用它的终端控制台，或让编程智能体通过 MCP 调用它。"
          }
        ],
        "items": [
          "维护情况：0.5.2 版发布于 2026 年 12 月 26 日，仓库于 12 月 29 日更新；GitHub 显示创建于 2026 年 12 月 15 日。",
          "安装：每个平台一个安装脚本或压缩包；默认没有连接任何模型。",
          "模型：本地使用时走回环地址上的 Ollama，或使用你自行配置的 DeepSeek、Gemini、Qwen、Anthropic 与 OpenAI 兼容端点。",
          "开发方：一个 GitHub 账号；网站没有关于页面和隐私页面，GOVERNANCE.md 称由其创建者维护。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装、运行或测试 DeskDive。下文关于速度、安全和隐私的说法均为项目自己的说法。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 DeskDive 之前",
        "content": "**DeskDive 会操控你的鼠标键盘，并可能把屏幕截图发给云端服务商，运行前请先阅读它关于未签名构建和数据流向的说明。**",
        "items": [
          "官网没有突出的内容：据[安全页面](https://deskdive.dev/what-leaves-your-computer/)和 [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)，macOS 压缩包未签名也未公证，Windows 压缩包在证书办理期间目前未签名，且尚未完成付费的独立渗透测试。",
          "已知限制：README 称 Wayland 仅支持屏幕捕获，仍待真实硬件验证，Linux 上功能完整的是 X11。",
          "需要小心：能访问屏幕和输入的模型可能根据所见内容行动，开发方也表示没有任何桌面智能体能保证完全不受网页或应用文字中隐藏指令的影响。据安全页面，任何非回环地址（包括家庭局域网内的地址）都会把屏幕数据送出这台电脑。",
          "替代方案：需要沙盒可看 [Cua](/zh/power-local-llm/cua-review)，需要简单的命令行层可看 [usecomputer](/zh/power-local-llm/usecomputer-review)，需要能执行代码的智能体可看 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)。"
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "DeskDive 是什么？",
        "content": [
          "**DeskDive 是一个单一的 Rust 可执行文件（开发方设定的体积上限为 25 MiB），运行本地守护进程和命令行界面，让模型观察屏幕并操作桌面。** 据 README，你可以通过带语音和屏幕标注的终端控制台单独使用它，也可以用 `deskdive connect` 通过 stdio MCP 把它接入编程智能体。",
          "项目发布在 GitHub 的 [lymvista/DeskDive](https://github.com/lymvista/DeskDive) 和 [deskdive.dev](https://deskdive.dev/)，网站为英文，README 有翻译版。README 称它是 OpenAI Skydive 的替代品。网站没有写明运营方的公司或个人，其“关于”和隐私页面的地址返回错误页。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**DeskDive 从 GitHub Releases 按平台下载压缩包，或用 deskdive.dev 提供的脚本安装。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Linux（x86-64）",
            "获取方式": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "选项": "Linux（ARM64）",
            "获取方式": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "选项": "Mac（Apple Silicon）",
            "获取方式": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "选项": "Mac（Intel）",
            "获取方式": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "选项": "Windows（x64）",
            "获取方式": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "选项": "安装脚本（Linux、Mac）",
            "获取方式": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "选项": "安装脚本（Windows）",
            "获取方式": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "选项": "校验文件",
            "获取方式": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "选项": "官网",
            "获取方式": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "选项": "隐私与安全",
            "获取方式": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "评测版本：0.5.2，GitHub 发布页显示于 2026 年 12 月 26 日发布。开发方建议用 SHA256SUMS 校验下载；安装脚本会执行来自网络的代码，请先阅读。项目免费，未发现付费方案。"
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "DeskDive 安装步骤",
        "content": [
          "**步骤依据 README 的快速开始。**"
        ],
        "numberedItems": [
          "使用 [README 快速开始](https://github.com/lymvista/DeskDive#quick-start) 中的脚本安装（Linux 和 macOS 用 `curl`，Windows 用 `irm`），或下载对应系统的压缩包。",
          "用 SHA256SUMS 校验下载。",
          "运行 `deskdive self-check`（离线）和 `deskdive doctor --json`，查看还需配置什么。",
          "在 macOS 上授予屏幕录制和辅助功能权限，然后重启终端或代理。",
          "用 `deskdive connect claude-code`（或其他宿主）连接代理，或用 `deskdive ui` 打开控制台。",
          "首次使用建议 Guide 模式：只观察和标注，不发送输入。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**DeskDive 默认不需要 GPU；所需配置取决于你连接的模型和你的桌面环境。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "Linux",
            "来源所述": "X11 功能完整；Wayland 仅捕获；GLIBC 2.39 或更高"
          },
          {
            "项目": "macOS",
            "来源所述": "Apple Silicon 或 Intel；屏幕录制和辅助功能权限"
          },
          {
            "项目": "Windows",
            "来源所述": "x64 压缩包"
          },
          {
            "项目": "本地模型",
            "来源所述": "127.0.0.1 上的 Ollama 和你选择的模型"
          },
          {
            "项目": "本地语音",
            "来源所述": "回环地址上兼容 OpenAI 的 Whisper 服务"
          },
          {
            "项目": "源码构建",
            "来源所述": "Rust 1.89 或更高"
          }
        ],
        "note": "据 README，默认无需 GPU。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**据开发方的 [local-first 页面](https://deskdive.dev/local-first/)，所有角色都可以留在你的电脑上。**"
        ],
        "columns": [
          "角色",
          "本地设置",
          "说明"
        ],
        "rows": [
          {
            "角色": "Brain",
            "本地设置": "127.0.0.1 上的 Ollama",
            "说明": "视觉模型自行选择"
          },
          {
            "角色": "语音",
            "本地设置": "本机回环的 Whisper 服务",
            "说明": "兼容 OpenAI"
          },
          {
            "角色": "Decide / Motor",
            "本地设置": "`local` / `direct`",
            "说明": "direct 不联网"
          },
          {
            "角色": "Verify",
            "本地设置": "`os`",
            "说明": "留在本机"
          }
        ],
        "note": "只有 127.0.0.1、::1 和 localhost 算本机。开发方示例配置里的模型名是占位符。"
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下各项均来自 README 或项目页面。**"
        ],
        "items": [
          "**面向编程智能体的 MCP。** `deskdive connect` 可将其注册到 Claude Code、Codex、OpenCode、Cursor、Antigravity 或 GitHub Copilot CLI，并提供六个 stdio 工具。",
          "**独立控制台。** `deskdive ui` 打开终端控制台，带语音、屏幕标注和八种界面语言。",
          "**安全模式。** Standard 在高风险步骤前询问，Reduced 和 Unattended 会跳过部分提示，Guide 只做标注，不发送输入。",
          "**人工接管。** 物理鼠标或键盘输入，或连按两次 Esc，会暂停运行；Confirm 按钮必须在桌面上点击，无法通过 MCP 批准。",
          "**模型角色。** 语音、brain、decide、motor 和 verify 可分别设置，云端服务商可设每次会话的花费上限。",
          "**启动其他智能体。** 可从自己的控制台启动已安装的智能体命令行工具，如 Claude Code 或 Codex。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**检查界面问题。** README 示例：让代理查看打开的浏览器标签页，找出侧边栏重叠原因并修改 CSS。",
          "**走一遍对话框。** 执行导出流程并报告失效控件。",
          "**只指不点。** 在 Guide 模式下高亮代理规则的设置位置。",
          "**盯构建。** 终端构建完成或出错时通知你。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**指向另一台机器上的 Ollama。** 192.168.x.x 之类的局域网地址会把屏幕数据发出本机。",
          "**以为 Stop 能撤销。** SECURITY.md 称 Stop 会取消待执行任务，但无法撤销点击或收回已发送的数据。",
          "**以为暂停会停止录制。** 普通暂停可能让 Watch 或录制继续运行，请用 `deskdive record stop`。",
          "**macOS 授权后不重启。** 新权限要重新打开终端或代理宿主后才生效。",
          "**在 macOS 计算器中输入。** 有用户报告（[issue #440](https://github.com/lymvista/DeskDive/issues/440)，阅读时仍未关闭）称 `type_text` 在部分应用中丢字。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据开发方称，DeskDive 没有内置分析或崩溃上传，使用 127.0.0.1 上的 Ollama 和 Whisper 时没有数据离开本机。** 安全页面列出了各角色指向远程主机时会发送的内容：屏幕画面、提示词以及可选的麦克风音频会发给你配置的服务商，私有网络地址同样算作在电脑之外。",
          "同一页面称，本地文件包括私有配置文件夹中的明文 API 密钥、使用日志、可选的记忆笔记和按需开启的录制；页面称日志文件只含诊断信息，不含提示词、屏幕截图或密钥。页面还说明，清除内存并非在所有情况下都有保证。网站没有单独的隐私政策页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是维护者的说明，并非审计结果。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**已在使用编程智能体的开发者**，想通过 MCP 让它查看并操作桌面。",
          "**运行 Ollama 的用户**，想让本地视觉模型操作自己电脑的桌面。",
          "**Linux X11 用户**，README 称项目在该环境下功能完整。"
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
            "应用": "[Cua](/zh/power-local-llm/cua-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "工具免费，托管方案付费 / MIT（部分 FSL-1.1-MIT）",
            "主要区别": "让智能体操作桌面应用的开源工具和沙盒"
          },
          {
            "应用": "[usecomputer](/zh/power-local-llm/usecomputer-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "用于截图、点击和输入的命令行工具；不含模型"
          },
          {
            "应用": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "让模型运行代码并控制电脑"
          },
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "面向智能体工作流的编排框架"
          }
        ],
        "note": "竞品信息变化较快，价格、许可和平台请以各应用页面为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "DeskDive 能离线使用吗？",
            "a": "文档称 Ollama 与 Whisper 走本机回环时数据留在本机，README 称本地 Ollama 可离线使用。"
          },
          {
            "q": "DeskDive 会取代我的编程智能体吗？",
            "a": "不会。据 README，智能体保留自己的服务商设置，并把 DeskDive 当作工具调用；或者由 DeskDive 启动已安装的智能体命令行工具。"
          },
          {
            "q": "让它控制我的电脑安全吗？",
            "a": "开发方为此设计了本地确认点击和物理接管，但表示没有任何智能体能完全免疫隐藏指令。建议先用 Guide 模式，据 README 它只观察和标注。这不是安全建议。"
          },
          {
            "q": "deskdive.org 是官方网站吗？",
            "a": "不是。README 和官网称，官方下载只在 deskdive.dev 和 GitHub Releases，deskdive.org 与其无关。"
          },
          {
            "q": "DeskDive 是谁做的，最新版本是什么？",
            "a": "GOVERNANCE.md 称由创建者维护，其 GitHub 账号为 lymvista；未给出公司或国家，因此目录不显示总部国旗。最新版本为 [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2)，发布于 2026 年 12 月 26 日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想让编程代理或本地模型在桌面上干活，同时保留最后决定权，可以试试 DeskDive：你一输入它就暂停，风险步骤需本地点击确认。请核对校验和，先用 Guide 模式，让会接收屏幕画面的服务商远离敏感工作；开发方称 macOS 和 Windows 版本未签名，尚无付费独立审计，Wayland 仅支持截取画面。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[DeskDive 官网](https://deskdive.dev/) — 产品概述，2026 年 12 月 25 日查阅。",
          "[本地优先配置](https://deskdive.dev/local-first/) — 回环和混合配置示例。",
          "[哪些数据会离开你的电脑](https://deskdive.dev/what-leaves-your-computer/) — 各角色的数据流向、本地文件和签名状态。",
          "[GitHub 上的 DeskDive](https://github.com/lymvista/DeskDive) — README、许可证文件、GOVERNANCE.md 和 v0.5.2 发布。",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — 签名与审计状态。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Cua 点评](/zh/power-local-llm/cua-review) — 让智能体操作桌面应用的开源工具。",
          "[usecomputer 点评](/zh/power-local-llm/usecomputer-review) — 用于截图和输入的命令行层。",
          "[Open Interpreter 点评](/zh/power-local-llm/open-interpreter-review) — 能运行代码并控制电脑的模型。",
          "[OpenClaw 点评](/zh/power-local-llm/openclaw-review) — 面向智能体工作流的编排框架。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "DeskDive 리뷰: 마우스를 움직이면 멈추는 AI 데스크톱 제어",
    "seoTitle": "DeskDive 리뷰: 마우스를 움직이면 멈추는 AI 데스크톱 제어",
    "intro": "DeskDive는 개발 측에 따르면 AI 모델이나 코딩 에이전트가 화면을 보고 마우스와 키보드를 쓰게 하는 무료 Rust 프로그램입니다(Linux, macOS, Windows). 이 리뷰는 2027년 1월 1일에 읽은 공식 사이트, README, 보안 페이지, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "DeskDive 리뷰: AI가 데스크톱을 조작하는 무료 오픈소스 Rust 도구. 개발 측에 따르면 마우스나 키 입력 시 일시 중지되며 로컬 Ollama를 지원합니다.",
    "twitterDescription": "DeskDive 리뷰: AI 에이전트용 Rust 데스크톱 제어. README에 따르면 내 입력이 실행을 멈추고 위험한 작업은 Confirm 클릭을 기다립니다.",
    "audience": "DeskDive가 로컬 모델로 동작하는지, 서명 없는 다운로드와 감사 부재가 무엇을 뜻하는지, 무엇이 기기 밖으로 나가는지, 출처로 확인하지 못한 주장이 무엇인지 알고 싶은 사람.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeskDive 리뷰",
    "targetKeywords": [
      "deskdive 리뷰",
      "deskdive ai",
      "deskdive ollama",
      "deskdive.dev",
      "deskdive mcp",
      "deskdive 서명 없음",
      "deskdive 데스크톱 제어 에이전트"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**DeskDive는 AI 모델이나 코딩 에이전트가 데스크톱을 쓰게 하면서 주도권은 사용자에게 남깁니다. README에 따르면 마우스를 움직이거나 키를 누르면 자동 작업이 즉시 일시 중지되고, 위험한 작업은 MCP 도구가 누를 수 없는 Confirm 클릭을 기다립니다.** 무료(MIT 또는 Apache-2.0)이며, 개발 측에 따르면 25 MiB 미만의 단일 Rust 실행 파일이고 로컬 Ollama 모델로도 동작합니다. 보안 페이지에 따르면 macOS 빌드는 서명·공증되지 않았고 Windows 릴리스는 현재 서명 없이 배포됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "DeskDive를 써 볼 만한 이유는 무엇입니까?",
        "answer": "주도권은 사용자에게 있습니다. README에 따르면 직접 입력한 마우스나 키가 실행을 멈추고, 위험한 작업은 MCP 도구가 누를 수 없는 로컬 Confirm 창에서 멈춥니다. 여섯 가지 코딩 에이전트에 연결되고 로컬 Ollama도 씁니다.",
        "bullets": [
          "25 MiB 미만의 단일 실행 파일, 기본 설정에서는 GPU 불필요(README).",
          "MCP로 Claude Code, Codex, OpenCode, Cursor, Antigravity, GitHub Copilot CLI에 연결.",
          "개발 측은 Ollama와 Whisper를 127.0.0.1에서 쓰면 아무것도 기기를 벗어나지 않는다고 설명.",
          "MIT 또는 Apache-2.0의 무료 오픈소스."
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
        "label": "DeskDive를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "DeskDive란?",
        "anchor": "what-is-deskdive"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "DeskDive 설치 방법",
        "anchor": "how-to-set-up"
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
        "label": "자주 하는 실수",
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
            "text": "DeskDive는 모델이나 코딩 에이전트가 화면을 보고 마우스와 키보드를 조작하게 하는 Rust 프로그램으로, 로컬 또는 클라우드 모델을 쓸 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "실행 파일 하나를 설치하고 Ollama나 클라우드 제공업체를 연결한 뒤, 터미널 콘솔을 쓰거나 코딩 에이전트가 MCP로 호출하게 합니다."
          }
        ],
        "items": [
          "유지보수: 2026년 12월 26일에 버전 0.5.2가 공개되었고 12월 29일에 저장소가 갱신되었습니다. GitHub의 생성일은 2026년 12월 15일입니다.",
          "설치: 플랫폼마다 설치 스크립트나 압축 파일이 하나씩 있으며, 기본 설정에는 연결된 모델이 없습니다.",
          "모델: 로컬 사용은 루프백의 Ollama, 또는 직접 설정하는 DeepSeek, Gemini, Qwen, Anthropic, OpenAI 호환 엔드포인트.",
          "개발 주체: GitHub 계정 하나이며, 사이트에는 소개나 개인정보 페이지가 없고 GOVERNANCE.md는 제작자가 유지 관리한다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 DeskDive를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 안전, 개인정보 관련 설명은 프로젝트 자체의 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DeskDive를 설치하기 전에",
        "content": "**DeskDive는 마우스와 키보드를 제어하고 스크린샷을 클라우드 제공업체에 보낼 수 있으므로, 실행하기 전에 서명 없는 빌드와 데이터 흐름에 관한 설명을 읽어 보세요.**",
        "items": [
          "공식 사이트가 앞세우지 않는 점: [보안 페이지](https://deskdive.dev/what-leaves-your-computer/)와 [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)에 따르면 macOS 압축 파일은 서명도 공증도 되어 있지 않고, Windows 압축 파일은 인증서 발급 대기 중이라 현재 서명이 없으며, 유료 독립 침투 테스트는 완료되지 않았습니다.",
          "알려진 제한: README에 따르면 Wayland는 화면 캡처만 지원하며 실제 하드웨어 검증을 기다리고 있고, Linux에서 모든 기능이 되는 환경은 X11입니다.",
          "주의할 점: 화면과 입력에 접근하는 모델은 화면에 보이는 내용에 따라 행동할 수 있으며, 개발 측은 어떤 데스크톱 에이전트도 웹 페이지나 앱 텍스트에 숨은 지시에 대한 완전한 면역을 보장할 수 없다고 밝힙니다. 보안 페이지에 따르면 집 안 네트워크를 포함해 루프백이 아닌 주소는 화면 데이터를 컴퓨터 밖으로 보냅니다.",
          "대안: 샌드박스가 필요하면 [Cua](/ko/power-local-llm/cua-review), 단순한 명령줄 계층이 필요하면 [usecomputer](/ko/power-local-llm/usecomputer-review), 코드를 실행하는 에이전트가 필요하면 [Open Interpreter](/ko/power-local-llm/open-interpreter-review)."
        ]
      },
      "overview": {
        "id": "what-is-deskdive",
        "title": "DeskDive란?",
        "content": [
          "**DeskDive는 로컬 데몬과 명령줄 인터페이스를 실행해 모델이 화면을 관찰하고 데스크톱을 조작하게 하는 단일 Rust 실행 파일입니다(개발 측은 25 MiB 상한을 둡니다).** README에 따르면 음성과 화면 주석을 갖춘 터미널 콘솔로 단독 사용하거나, `deskdive connect`로 stdio MCP를 통해 코딩 에이전트에 연결할 수 있습니다.",
          "프로젝트는 GitHub의 [lymvista/DeskDive](https://github.com/lymvista/DeskDive)와 [deskdive.dev](https://deskdive.dev/)에 공개되어 있습니다. 사이트는 영어이며 README에는 번역본이 있습니다. README는 스스로를 OpenAI Skydive의 대안으로 설명합니다. 사이트는 운영 주체로 회사나 개인을 밝히지 않고, 소개 및 개인정보 주소는 오류 페이지를 반환합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**DeskDive는 GitHub Releases에서 플랫폼별 압축 파일을 받거나 deskdive.dev의 스크립트로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "Linux(x86-64)",
            "입수 방법": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-unknown-linux-gnu.tar.gz)"
          },
          {
            "항목": "Linux(ARM64)",
            "입수 방법": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-unknown-linux-gnu.tar.gz)"
          },
          {
            "항목": "Mac(Apple Silicon)",
            "입수 방법": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-aarch64-apple-darwin.tar.gz)"
          },
          {
            "항목": "Mac(Intel)",
            "입수 방법": "[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-apple-darwin.tar.gz)"
          },
          {
            "항목": "Windows(x64)",
            "입수 방법": "[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/deskdive-x86_64-pc-windows-msvc.zip)"
          },
          {
            "항목": "설치 스크립트(Linux, Mac)",
            "입수 방법": "[install.sh](https://deskdive.dev/install.sh)"
          },
          {
            "항목": "설치 스크립트(Windows)",
            "입수 방법": "[install.ps1](https://deskdive.dev/install.ps1)"
          },
          {
            "항목": "체크섬",
            "입수 방법": "[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.2/SHA256SUMS)"
          },
          {
            "항목": "공식 사이트",
            "입수 방법": "[deskdive.dev](https://deskdive.dev/)"
          },
          {
            "항목": "개인정보 및 보안",
            "입수 방법": "[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)"
          }
        ],
        "note": "검토한 버전: 0.5.2(GitHub 릴리스 페이지 기준 2026년 12월 26일 공개). 개발 측은 SHA256SUMS로 다운로드를 검증하라고 안내합니다. 설치 스크립트는 웹에서 받은 코드를 실행하므로 먼저 읽어 보십시오. 프로젝트는 무료이며 유료 요금제는 찾지 못했습니다."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "DeskDive 설치 방법",
        "content": [
          "**순서는 README의 빠른 시작을 따릅니다.**"
        ],
        "numberedItems": [
          "[README 빠른 시작](https://github.com/lymvista/DeskDive#quick-start)의 스크립트로 설치하거나(Linux·macOS는 `curl`, Windows는 `irm`) 운영체제에 맞는 압축 파일을 받습니다.",
          "SHA256SUMS로 검증합니다.",
          "`deskdive self-check`(오프라인)와 `deskdive doctor --json`으로 남은 설정을 확인합니다.",
          "macOS에서는 화면 기록과 손쉬운 사용 권한을 허용한 뒤 터미널이나 에이전트를 다시 시작합니다.",
          "`deskdive connect claude-code`(또는 다른 호스트)로 연결하거나 `deskdive ui`로 콘솔을 엽니다.",
          "처음에는 Guide 모드를 쓰십시오. 입력을 보내지 않고 관찰과 표시만 합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**DeskDive는 기본적으로 GPU가 필요하지 않으며, 필요한 사양은 연결하는 모델과 데스크톱 환경에 따라 달라집니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Linux",
            "출처의 설명": "X11은 전체 기능, Wayland는 캡처만. GLIBC 2.39 이상"
          },
          {
            "항목": "macOS",
            "출처의 설명": "Apple Silicon 또는 Intel. 화면 기록과 손쉬운 사용 권한"
          },
          {
            "항목": "Windows",
            "출처의 설명": "x64 압축 파일"
          },
          {
            "항목": "로컬 모델",
            "출처의 설명": "127.0.0.1의 Ollama와 직접 고른 모델"
          },
          {
            "항목": "로컬 음성",
            "출처의 설명": "루프백의 OpenAI 호환 Whisper 서버"
          },
          {
            "항목": "소스 빌드",
            "출처의 설명": "Rust 1.89 이상"
          }
        ],
        "note": "README에 따르면 기본 설정에서는 GPU가 필요하지 않습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**개발 측 [local-first 페이지](https://deskdive.dev/local-first/)에 따르면 모든 역할을 내 컴퓨터에 둘 수 있습니다.**"
        ],
        "columns": [
          "역할",
          "로컬 설정",
          "비고"
        ],
        "rows": [
          {
            "역할": "Brain",
            "로컬 설정": "127.0.0.1의 Ollama",
            "비고": "비전 모델은 직접 선택"
          },
          {
            "역할": "음성",
            "로컬 설정": "루프백 Whisper 서버",
            "비고": "OpenAI 호환"
          },
          {
            "역할": "Decide / Motor",
            "로컬 설정": "`local` / `direct`",
            "비고": "direct는 통신 없음"
          },
          {
            "역할": "Verify",
            "로컬 설정": "`os`",
            "비고": "기기에 남음"
          }
        ],
        "note": "127.0.0.1, ::1, localhost만 로컬입니다. 개발 측 예시 설정의 모델 이름은 자리표시자입니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 README 또는 프로젝트 페이지에서 가져왔습니다.**"
        ],
        "items": [
          "**코딩 에이전트용 MCP.** `deskdive connect`로 Claude Code, Codex, OpenCode, Cursor, Antigravity, GitHub Copilot CLI에 등록하고 stdio 도구 6개를 제공합니다.",
          "**단독 콘솔.** `deskdive ui`로 음성, 화면 주석, 8개 인터페이스 언어를 갖춘 터미널 콘솔을 엽니다.",
          "**안전 모드.** Standard는 위험한 단계 전에 묻고, Reduced와 Unattended는 일부 확인을 생략하며, Guide는 입력을 보내지 않고 주석만 표시합니다.",
          "**사람의 우선 제어.** 물리적인 마우스나 키보드 입력, 또는 Esc 두 번으로 실행이 일시 중지됩니다. Confirm 버튼은 데스크톱에서 직접 눌러야 하며 MCP로는 승인할 수 없습니다.",
          "**모델 역할.** 음성, brain, decide, motor, verify를 따로 설정할 수 있고, 클라우드 제공업체에는 세션별 지출 한도를 둘 수 있습니다.",
          "**다른 에이전트 실행.** Claude Code나 Codex처럼 이미 설치된 에이전트의 명령줄 도구를 자체 콘솔에서 시작할 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**UI 문제 확인.** README 예시: 열린 브라우저 탭을 보고 사이드바가 겹치는 이유를 찾아 CSS를 고치라고 요청합니다.",
          "**대화상자 점검.** 내보내기 흐름을 따라가며 고장 난 컨트롤을 보고하게 합니다.",
          "**클릭 없이 안내.** Guide 모드에서 프록시 규칙 설정 위치를 강조하게 합니다.",
          "**빌드 지켜보기.** 터미널 빌드가 끝나거나 실패하면 알려 달라고 합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**다른 컴퓨터의 Ollama를 지정함.** 192.168.x.x 같은 LAN 주소는 화면 데이터를 이 컴퓨터 밖으로 보냅니다.",
          "**Stop이 되돌린다고 생각함.** SECURITY.md에 따르면 Stop은 대기 작업을 취소할 뿐 클릭을 되돌리거나 보낸 데이터를 회수하지 못합니다.",
          "**일시 중지가 녹화도 멈춘다고 생각함.** 일반 일시 중지에서는 Watch나 녹화가 계속될 수 있으니 `deskdive record stop`을 쓰십시오.",
          "**macOS에서 다시 시작하지 않음.** 새 권한은 터미널이나 에이전트를 다시 열어야 적용됩니다.",
          "**macOS 계산기 입력.** 사용자 보고([issue #440](https://github.com/lymvista/DeskDive/issues/440), 확인 시점에 미해결)에 따르면 일부 앱에서 `type_text`가 글자를 빠뜨립니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**개발 측에 따르면 DeskDive에는 내장 분석이나 충돌 보고 업로더가 없으며, 127.0.0.1의 Ollama와 Whisper를 쓰면 아무것도 기기 밖으로 나가지 않습니다.** 보안 페이지는 각 역할이 원격 호스트를 가리킬 때 보내는 내용을 정리합니다. 화면 프레임, 프롬프트, 선택적으로 마이크 오디오가 설정한 제공업체로 전송되며, 사설 네트워크 주소도 컴퓨터 밖으로 간주됩니다.",
          "같은 페이지에 따르면 로컬 파일에는 비공개 설정 폴더의 평문 API 키, 사용 로그, 선택적 메모리 노트, 켠 경우의 녹화가 포함됩니다. 페이지에 따르면 로그 파일에는 프롬프트, 스크린샷, 키가 없는 진단 정보만 담깁니다. 메모리 삭제가 모든 경우에 보장되지는 않는다고도 밝힙니다. 사이트에는 별도의 개인정보 처리방침 페이지가 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 유지 관리자의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**이미 코딩 에이전트를 쓰는 개발자**로, MCP를 통해 데스크톱을 보고 조작하게 하고 싶은 분.",
          "**Ollama를 실행하는 분**으로, 로컬 비전 모델이 자기 컴퓨터의 데스크톱을 조작하게 하고 싶은 분.",
          "**Linux X11 사용자**. README는 이 환경에서 기능이 완전하다고 설명합니다."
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
            "앱": "[Cua](/ko/power-local-llm/cua-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "도구는 무료, 호스팅 요금제는 유료 / MIT(일부 FSL-1.1-MIT)",
            "핵심 차이": "에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구와 샌드박스"
          },
          {
            "앱": "[usecomputer](/ko/power-local-llm/usecomputer-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "스크린샷, 클릭, 입력을 위한 명령줄 도구. 모델은 포함되지 않음"
          },
          {
            "앱": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "모델이 코드를 실행하고 컴퓨터를 제어하게 함"
          },
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "에이전트 워크플로를 위한 오케스트레이션 프레임워크"
          }
        ],
        "note": "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "DeskDive는 인터넷 없이 동작하나요?",
            "a": "문서에 따르면 Ollama와 Whisper를 루프백에서 쓰면 데이터가 기기에 남고, README는 로컬 Ollama가 오프라인에서 동작한다고 합니다."
          },
          {
            "q": "DeskDive가 제 코딩 에이전트를 대체하나요?",
            "a": "아니요. README에 따르면 에이전트는 자체 제공업체 설정을 유지한 채 DeskDive를 도구로 호출하거나, DeskDive가 이미 설치된 에이전트의 명령줄 도구를 실행합니다."
          },
          {
            "q": "제 컴퓨터를 맡겨도 안전한가요?",
            "a": "개발 측은 이를 위해 로컬 확인 클릭과 물리적 제어 우선 기능을 만들었지만, 어떤 에이전트도 숨은 지시에 완전히 면역일 수 없다고 밝힙니다. README에서 관찰과 주석만 한다고 설명하는 Guide 모드로 시작하세요. 이는 보안 조언이 아닙니다."
          },
          {
            "q": "deskdive.org는 공식 사이트인가요?",
            "a": "아니요. README와 사이트는 공식 다운로드가 deskdive.dev와 GitHub Releases에만 있으며 deskdive.org는 관련이 없다고 밝힙니다."
          },
          {
            "q": "DeskDive는 누가 만들고 최신 버전은 무엇인가요?",
            "a": "GOVERNANCE.md에 따르면 GitHub 계정 lymvista의 제작자가 유지합니다. 회사나 국가가 없어 디렉터리에는 본사 국기가 표시되지 않습니다. 최신 릴리스는 2026년 12월 26일 공개된 [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2)입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "코딩 에이전트나 로컬 모델에 데스크톱 작업을 맡기되 마지막 결정은 직접 하고 싶다면 DeskDive를 써 보십시오. 입력하면 멈추고 위험한 단계는 로컬 클릭을 기다립니다. 체크섬을 확인하고 Guide 모드로 시작하며 화면이 전송되는 제공자는 민감한 작업에서 멀리하십시오. 개발 측에 따르면 macOS와 Windows 빌드는 서명이 없고, 유료 독립 감사는 아직 없으며, Wayland는 캡처 전용입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[DeskDive 공식 사이트](https://deskdive.dev/) — 제품 개요, 2026년 12월 25일 확인.",
          "[로컬 우선 설정](https://deskdive.dev/local-first/) — 루프백 및 하이브리드 구성 예시.",
          "[컴퓨터 밖으로 나가는 것](https://deskdive.dev/what-leaves-your-computer/) — 역할별 데이터 흐름, 로컬 파일, 서명 상태.",
          "[GitHub의 DeskDive](https://github.com/lymvista/DeskDive) — README, 라이선스 파일, GOVERNANCE.md, v0.5.2 릴리스.",
          "[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — 서명 및 감사 상태."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Cua 리뷰](/ko/power-local-llm/cua-review) — 에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구.",
          "[usecomputer 리뷰](/ko/power-local-llm/usecomputer-review) — 스크린샷과 입력을 위한 명령줄 계층.",
          "[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 코드를 실행하고 컴퓨터를 제어하는 모델.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 워크플로를 위한 오케스트레이션 프레임워크."
        ]
      }
    }
  }
}
