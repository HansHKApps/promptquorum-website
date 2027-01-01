// Bloks Review: free desktop app (FSL-1.1-MIT, source on GitHub) for macOS, Windows and Linux that, according to its
// maker, runs a team of AI agents on the user's own computer; each agent uses an engine the user picks (a Claude Code /
// Codex / Gemini CLI / Grok subscription, an API key or OpenRouter, or a model on the user's machine via Ollama or
// another OpenAI-compatible host). Label: hybrid (app and data local; model location depends on the engine chosen).
// Slug: bloks-review
// Facts verified 2026-12-24 against bloks.dev (home, /pricing, /privacy, /terms), github.com/hamedgitty/bloks (README,
// LICENSE, LICENSING.md, SECURITY.md, releases, GitHub API: 364 stars, created 2026-08-20, last push 2026-12-17, v3.3.0
// released 2026-12-16) and the App Store / Google Play companion listings. Not hands-on tested.
// No company name, address or country is stated on the privacy policy or terms (terms: "the operator's place of
// establishment"), so hqCountry stays unset. Stale warning OFF: last upstream update 2026-12-17, 7 days before this check.
// Freshness-tier classification: reviews one actively developed product with its own version, engine list and plans
// that will keep changing, so semi_annual with next_refresh_due 6 months out.
// Identity check: bloks.dev and hamedgitty/bloks are the same app (repo homepage field = bloks.dev, README badge links
// to bloks.dev). Unrelated: parcadei/bloks (Rust context-card tool) and AI Bloks / LLMWare.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const ST = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-en.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "People who already pay for a Claude Code, Codex or Gemini plan (or run Ollama) and want one free desktop app to organise several AI agents, schedule their work and approve actions from a phone, plus anyone comparing desktop agent apps",
    primaryTerm: "Bloks",
    title: "Bloks Review: AI Agents You Message, Approvals on Your Phone",
    seoTitle: "Bloks Review: AI Agents You Approve From Your Phone",
    intro: "Bloks ([bloks.dev](https://bloks.dev), source code at [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)) is a free desktop app for macOS, Windows and Linux that, according to its maker, is \"a team of AI agents that lives on your machine.\" It looks like a messaging app: each agent is a contact, each room is a group chat, and the agents work next to your files on an engine you choose, such as a Claude Code, Codex or Gemini subscription, an API key, or a local model through Ollama. This review covers what Bloks does, how its engines, rooms and routines work, what the maker says about privacy and security, its FSL-1.1-MIT licence and pricing, and how it compares with other agent apps in the PromptQuorum directory.",
    metaDescription: "Bloks is a free desktop app that runs a team of AI agents as chat contacts, with approvals on your phone. Engines, Ollama setup, licence, alternatives.",
    readTime: "9 min read",
    targetKeywords: [
      "Bloks review",
      "Bloks AI agents",
      "Bloks desktop app",
      "team of AI agents on your computer",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**Per its README, Bloks lets you message AI agents like contacts and answer their approval requests from your phone’s Lock Screen or wrist.** The free desktop app for macOS, Windows and Linux at [bloks.dev](https://bloks.dev) runs each agent on an engine you pick: a Claude Code, Codex, Gemini CLI or Grok subscription, an API key, or a local model through Ollama or another OpenAI-compatible host. The maker states that conversations, memory and files stay on your computer; the app ships no models, so where your prompts go depends on the engine. The current version is 3.4.1, under the FSL-1.1-MIT licence.",
    quickAnswerTop: {
      en: {
        question: "What is Bloks and how much does it cost?",
        answer: "Bloks is a desktop app that runs several AI agents on your own computer and lets you talk to them like contacts in a messaging app. According to the maker, the app is free with no account or card required, and optional paid plans add remote access, team members, a managed model and hosting. Its source code is public on GitHub under the Functional Source License (FSL-1.1-MIT), which the maker describes as free and open source; the licence file bars selling Bloks or something substantially like it and converts each release to MIT two years after it ships. Per the README, you can answer its approval requests from your phone.",
        bullets: [
          "Licence: FSL-1.1-MIT per the LICENSE file; each version becomes MIT two years after release, per the maker's LICENSING.md",
          "GitHub repository has roughly 366 stars; current release v3.4.1 (31 December 2026), last repository update 31 December 2026",
          "Ships no models: agents use a Claude Code, Codex, Gemini or Grok subscription, an API key, OpenRouter, or a local model through Ollama or an OpenAI-compatible host",
          "Per the maker, there is no backend holding your data; conversations, memory and files are stored on your own computer in plain JSON and Markdown files",
          "iPhone and Android apps pair with the desktop app; the maker states that nothing runs on the phone"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "What Is Bloks?",
        anchor: "what-is-bloks"
      },
      {
        label: "How Bloks Works: Engines, Rooms and Routines",
        anchor: "how-it-works"
      },
      {
        label: "Get Bloks",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Bloks",
        anchor: "setup"
      },
      {
        label: "Bloks Usage Examples",
        anchor: "usage"
      },
      {
        label: "Privacy and Security",
        anchor: "bloks-privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Bloks Licence and Pricing",
        anchor: "bloks-pricing-license"
      },
      {
        label: "Who Should Use Bloks?",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks vs. Other Agent Apps",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "TL;DR: Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks is a free desktop app (FSL-1.1-MIT, source on GitHub) that, according to its maker, runs a team of AI agents on your own computer, with each agent using the engine you choose: a cloud subscription, an API key or a local model through Ollama."
          },
          {
            type: "plain-terms",
            text: "Think of a messaging app where the contacts are AI agents: you message one agent or put several in a room, and they work in your folders and ask before doing anything that needs your approval. The maker says your conversations, memory and files stay on your computer, but the model behind each agent may be a cloud service or a local one depending on the engine you pick, so check that choice before using sensitive material."
          }
        ],
        items: [
          "Free desktop app for macOS, Windows and Linux, currently version 3.4.1, last upstream update 31 December 2026; iPhone and Android apps pair with it",
          "Licence FSL-1.1-MIT: the maker calls the project free and open source, and the licence file bars selling Bloks or something substantially like it, with each release turning into MIT after two years",
          "Engines per the README: Claude Code, Codex, Gemini CLI, Grok CLI and others under your own plan, API keys including OpenRouter, or Ollama and other OpenAI-compatible hosts such as vLLM and LiteLLM on your machine",
          "Privacy per the maker: no backend holds your data, and conversations, memory and files stay on your computer; what an engine receives depends on the engine you configure",
          "Optional paid plans (remote reach, team members, a managed model, hosting) are listed on the maker's pricing page; the app itself is free with no account, per the maker"
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested. This review summarises the maker’s website, README and release notes, read on 1 January 2027."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "What Is Bloks?",
        content: "Bloks describes itself as \"a team of AI agents that lives on your machine\" and as \"personal AI agents that live on your machine,\" per [bloks.dev](https://bloks.dev) and the [GitHub README](https://github.com/hamedgitty/bloks). It is a desktop app, not a model runner: every agent is a session of an engine you already have.",
        items: [
          "Core idea per the README: it looks like a messaging app, where each agent is a contact, each room is a group chat and a lead agent can coordinate the others, all running on your own computer",
          "Platforms: macOS (Apple silicon and Intel), Windows and Linux for the desktop app; the iPhone and Android apps are companions that pair with the desktop app, and the README states that nothing runs on the phone",
          "Maturity: the repository was created in August 2026, has roughly 366 GitHub stars and is on release v3.4.1, with the last repository update on 31 December 2026",
          "Maker: the LICENSE file names Hamed Rahimi (copyright 2026) and the site credits the GitHub account hamedgitty; no company name, address or country is stated on the privacy policy or terms read on 24 December 2026"
        ],
        note: "This review summarises the maker's own documentation; see [Privacy and Security](#bloks-privacy) below before pointing any agent at sensitive files."
      },
      features: {
        id: "how-it-works",
        title: "How Bloks Works: Engines, Rooms and Routines",
        content: "Per the [README](https://github.com/hamedgitty/bloks) and [bloks.dev](https://bloks.dev), Bloks's features fall into these groups.",
        items: [
          "**Engines and backups:** each agent picks its own engine, from a subscription-based CLI (Claude Code, Codex, Gemini CLI, Grok CLI, Cursor, Cline, OpenCode and others) to an API key (Gemini, Grok, Kimi, DeepSeek, Mistral, Llama, Groq or OpenRouter) or Ollama and any OpenAI-compatible host; an agent can have a backup engine that takes over when the main model hits a limit",
          "**Rooms and a lead:** a room is a group chat for agents; you can choose a lead who gathers the others' answers and gives one result, and the maker says a lead can ask for more help but nobody is added until you agree",
          "**Approvals:** you set how much an agent may do before it asks, and approval cards block until you answer, per the README; questions and approvals can reach the iPhone and Android apps",
          "**Routines and watchers:** an agent can run on a schedule or watch a folder, web page or feed; the maker notes that routines run while Bloks is open and runs missed while the computer sleeps are skipped",
          "**Memory you can read:** each agent keeps its memory as plain Markdown files, including a MEMORY.md you can open and edit, stored in the workspace folder",
          "**Workspaces and people:** separate workspaces each have their own agents, memory, keys and rooms; on the paid Bloks Team plan you can invite members with roles and per-person spending limits",
          "**Connectors and MCP:** agents can be reached through Telegram, Slack, Discord and email, and the README states that Bloks is itself an MCP server other AI apps can use, with MCP servers attachable to an agent"
        ],
        note: "Usage and cost per agent and engine are shown inside the app, and you can set a monthly spending limit on any engine that runs on your own API key, per the README."
      },
      getIt: {
        id: "get-it",
        title: "Get Bloks",
        content: "**Bloks installs with a downloaded installer on all three desktop systems**: a DMG on macOS, an EXE on Windows, and an AppImage or DEB package on Linux, per the v3.4.1 release assets read on 24 December 2026.",
        columns: [
          "Platform",
          "How to get it"
        ],
        rows: [
          {
            Platform: "macOS (Apple silicon or Intel)",
            "How to get it": "DMG from [GitHub Releases](https://github.com/hamedgitty/bloks/releases) or [bloks.dev](https://bloks.dev)"
          },
          {
            Platform: "Windows",
            "How to get it": "EXE installer from [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Platform: "Linux",
            "How to get it": "AppImage or DEB from [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Platform: "iPhone / Android",
            "How to get it": "Companion apps: [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451), [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            Platform: "Source code",
            "How to get it": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "The current version is **3.4.1** (released 31 December 2026, last repository update 31 December 2026), per [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases). The README states that the macOS build is signed and notarized while the Windows and Linux builds are unsigned, so Windows SmartScreen warns on first run."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Bloks",
        content: [
          "**The order follows the [README](https://github.com/hamedgitty/bloks).**"
        ],
        numberedItems: [
          "Download the app from [bloks.dev](https://bloks.dev) or the [releases page](https://github.com/hamedgitty/bloks/releases).",
          "In the first-run check, connect at least one engine. Several command-line engines can be installed with one button on macOS and Linux.",
          "For a local model, run Ollama; Bloks finds it on the machine or where `OLLAMA_HOST` points.",
          "Create an agent, pick its engine and set how much it may do before it asks.",
          "Optional: ask for a pairing code and connect the iPhone or Android app."
        ]
      },
      usage: {
        id: "usage",
        title: "Bloks Usage Examples",
        items: [
          "**A room with a lead.** Put several agents in one room and let a lead gather their answers into one result.",
          "**Routines and watchers.** Run an agent on a schedule, or have it watch a folder, web page or feed.",
          "**From a terminal.** With the self-hosted server, `bloks-server run Ada \"Review the open pull requests\"` hands an agent a job and prints the answer."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "Privacy and Security",
        content: "Bloks describes itself as local-first: according to its [privacy policy](https://bloks.dev/privacy) and README, conversations, keys, agent memory and working files stay on your own computer and are never sent to Bloks.",
        items: [
          "Per the privacy policy, deleting the `~/.bloks` folder removes everything Bloks knows, and the README says the project has no backend that holds your data",
          "Messages go to whichever engine and provider you configure, under that provider's own terms; the maker states that Bloks AI requests, an optional paid model, pass through its gateway, where it keeps request counts but not contents",
          "The privacy policy says bloks.dev uses Google Analytics 4 on the website since 27 October 2026, and that the apps themselves send no analytics",
          "The [SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) states that agents can read your files, use your logged-in accounts and drive a computer, and the README says approval cards block until you answer and the local server listens on loopback only unless you turn on phone access",
          "The README lists keys stored in a restricted-permission file rather than the system Keychain as its top open security item",
          "Because Bloks handles what you type and the files your agents read, check consent and the applicable data protection rules before putting other people's messages, recordings or personal data through it; this is not legal advice"
        ],
        note: "No company name, address or country is stated on the privacy policy or terms read on 24 December 2026; the terms refer only to \"the operator's place of establishment.\""
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Assuming every agent is local.** Only Ollama or a self-hosted OpenAI-compatible server keeps inference on your machine.",
          "**Expecting routines to run with the app closed.** Per the maker, runs missed while the computer sleeps are skipped.",
          "**A custom endpoint that cannot use tools.** It is chat only until you switch on \"This model can use tools\".",
          "**Being surprised by SmartScreen.** The Windows and Linux builds are unsigned; the macOS build is signed and notarized.",
          "**Staying on an old version.** The 3.4.1 release notes say agents now learn only that a password or card field is filled in, never its content; update."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Bloks Licence and Pricing",
        content: "According to the maker, the Bloks desktop app is free, with no account or card required. Optional paid plans exist; see the [pricing page](https://bloks.dev/pricing) for current terms.",
        items: [
          "Licence: Functional Source License 1.1 with an MIT future licence (FSL-1.1-MIT), per the [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE) file; the GitHub API shows it as \"Other\" because it is not an SPDX-detected licence",
          "Per the maker's [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md): internal use at any company size is permitted, you can read, fork and patch the source, but you cannot sell Bloks or something substantially like it; each version converts to MIT two years after release",
          "The maker’s site calls Bloks \"free and open source\"; because of the restriction above, this page names the licence instead of calling it plain open source.",
          "Optional paid plans, per the pricing page, add remote access from anywhere, team members, a managed AI model (Bloks AI) and private hosting; Claude Code always runs on your own Claude plan or key",
          "Running agents still costs whatever your chosen subscription or API key costs, outside Bloks"
        ],
        note: "Prices for the optional plans are on the maker's pricing page and may change; they are not repeated here."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "Who Should Use Bloks?",
        content: "Bloks fits best if you already use an agent CLI or an API and want one app to organise several agents, rather than a single self-contained local model.",
        subsections: [
          {
            title: "Use Bloks if",
            list: [
              "You already pay for Claude Code, Codex, Gemini or Grok, or run Ollama, and want several agents in one desktop app",
              "You like the idea of agents as contacts and rooms with a lead agent, with approvals you can answer from a phone",
              "You want routines and watchers that keep agents working on a schedule while the app is open",
              "You prefer an app whose maker says conversations, memory and files stay on your own computer",
              "You want the option of a local model through Ollama for some agents and a cloud engine for others"
            ]
          },
          {
            title: "Wait, or look elsewhere, if",
            list: [
              "You need every prompt to stay on your hardware: most listed engines call a cloud service, so only the Ollama or self-hosted route keeps inference local",
              "You need a named company, address and jurisdiction behind the product; none is stated on the privacy policy or terms",
              "You need plain MIT or Apache-2.0 terms from day one: FSL-1.1-MIT bars selling Bloks or something substantially like it",
              "You want an independent security audit before letting agents touch files and accounts; none is cited on the pages read"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks vs. Other Agent Apps",
        content: "Bloks is one of several desktop tools built around running AI agents; see the [Local AI Directory](/directory) for the full catalog.",
        items: [
          "**[MyAgents](https://myagents.io)**: a desktop workbench for macOS and Windows under Apache-2.0 that schedules agent tasks; its documentation showed no local-model path, while Bloks lists Ollama and OpenAI-compatible hosts in its README. See the [MyAgents review](/power-local-llm/myagents-review).",
          "**[Goose](https://goose-docs.ai)**: an Apache-2.0 agent for coding, automation and workflows, described by its maker as local-first and governed by the Linux Foundation; Bloks adds rooms with a lead agent and phone approvals per its README but is under FSL-1.1-MIT and names no organisation. See the [Goose review](/power-local-llm/goose-review).",
          "**[multica](https://multica.ai)**: a self-hosted workspace to assign, track and review work from coding agents such as Claude Code and Cursor, under a source-available licence; Bloks is a desktop app with a messaging-style interface and optional phone pairing. See the [multica review](/power-local-llm/multica-review)."
        ],
        note: "This is not an exhaustive list; the [Local AI Directory](/directory) holds the full, regularly updated catalog, including Bloks's own directory entry."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Bloks run AI models locally?",
            a: "Bloks itself ships no models. According to its README, each agent uses an engine you choose: Ollama and OpenAI-compatible hosts such as vLLM or LiteLLM can run models on your machine, while Claude Code, Codex, Gemini CLI, API keys and OpenRouter call cloud services under your own plan or key. Whether a given agent is local therefore depends on your choice."
          },
          {
            q: "Is Bloks free?",
            a: "According to the maker, yes: the desktop app is free with no account or card required, and optional paid plans add remote access, team members, a managed model and hosting. Current plan prices are on the maker's [pricing page](https://bloks.dev/pricing)."
          },
          {
            q: "Is Bloks open source?",
            a: "The maker calls it free and open source and publishes the code on GitHub. The licence is FSL-1.1-MIT, which bars selling Bloks or something substantially like it and converts each release to MIT two years after it ships, per the maker's LICENSING.md."
          },
          {
            q: "Does Bloks run on my phone?",
            a: "No. The iPhone and Android apps pair with the desktop app, and the README states that nothing runs on the phone; the phone shows the agents on your computer and lets you answer approvals."
          },
          {
            q: "Where does Bloks store my data?",
            a: "According to the maker, in a folder on your own computer (`~/.bloks` for the personal workspace), as plain JSON and Markdown files, and the project has no backend that holds your data. What an engine or connector you configure receives is governed by that provider's terms."
          },
          {
            q: "Who makes Bloks?",
            a: "The LICENSE file names Hamed Rahimi (copyright 2026) and the GitHub account is hamedgitty. No company name, address or country appears on the privacy policy or terms."
          },
          {
            q: "Which languages does Bloks support?",
            a: "Per the README, the interface is available in English, Spanish, French, German, Brazilian Portuguese, Japanese and Simplified Chinese; agents answer in whatever language you write to them, and a few server notices stay in English."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "Official homepage: product description, supported engines including Ollama, and download links."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Bloks Pricing",
            description: "The maker's plans and the statement that the desktop app is free, read on 24 December 2026."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Bloks Privacy Policy",
            description: "Data handling, third parties, website analytics and contacts, policy text dated 28 October 2026 by the maker."
          },
          {
            url: "https://bloks.dev/terms",
            title: "Bloks Terms",
            description: "Terms of service; governing law is stated as the operator's place of establishment without naming a country."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "Bloks on GitHub",
            description: "Canonical repository: README with install, engines, privacy and security sections, star count and release history."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Bloks Licensing Overview",
            description: "Plain-English summary of FSL-1.1-MIT written by the maker."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Bloks Security Policy",
            description: "The maker's trust model and reporting instructions."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Bloks GitHub Releases",
            description: "Confirms version 3.4.1, installers per platform and release history, read on 24 December 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI Directory](/directory): the full catalog of local AI tools this article belongs to, including Bloks's directory entry.",
          "[MyAgents Review](/power-local-llm/myagents-review): a desktop agent workbench that schedules agent tasks and connects agents to messaging apps.",
          "[Goose Review](/power-local-llm/goose-review): a Linux Foundation-governed, local-first AI agent for coding and automation.",
          "[multica Review](/power-local-llm/multica-review): a self-hosted workspace for assigning and reviewing work from coding agents."
        ]
      }
    },
    twitterDescription: "Message a team of AI agents on your own computer and answer their approval requests from your phone. Setup, engines, licence and alternatives.",
    originalSource: "https://bloks.dev",
    nugget: {
      angle: "approvals answered from the phone",
      fact: "The README says the phone apps show the agents on your computer and let you answer approval requests from the Lock Screen or your wrist.",
      sourceUrl: "https://github.com/hamedgitty/bloks#readme",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-de.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "Menschen, die bereits ein Claude-Code-, Codex- oder Gemini-Abo bezahlen (oder Ollama betreiben) und eine kostenlose Desktop-App suchen, um mehrere KI-Agenten zu organisieren, ihre Arbeit zu planen und Aktionen vom Smartphone aus freizugeben, sowie alle, die Desktop-Agenten-Apps vergleichen",
    primaryTerm: "Bloks",
    title: "Bloks im Überblick: KI-Agenten anschreiben, per Handy freigeben",
    seoTitle: "Bloks Rezension: KI-Agenten per Smartphone freigeben",
    intro: "Bloks ([bloks.dev](https://bloks.dev), Quellcode unter [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)) ist eine kostenlose Desktop-App für macOS, Windows und Linux, die laut Hersteller „ein Team von KI-Agenten ist, das auf Ihrem Rechner lebt\". Sie sieht aus wie eine Messaging-App: Jeder Agent ist ein Kontakt, jeder Raum ein Gruppenchat, und die Agenten arbeiten neben Ihren Dateien mit einer Engine Ihrer Wahl, etwa einem Claude-Code-, Codex- oder Gemini-Abo, einem API-Schlüssel oder einem lokalen Modell über Ollama. Diese Rezension behandelt, was Bloks leistet, wie Engines, Räume und Routinen funktionieren, was der Hersteller zu Datenschutz und Sicherheit sagt, die Lizenz FSL-1.1-MIT und die Preise sowie den Vergleich mit anderen Agenten-Apps im PromptQuorum-Verzeichnis.",
    metaDescription: "Bloks ist eine kostenlose Desktop-App mit KI-Agenten als Chat-Kontakten und Freigaben per Smartphone. Engines, Ollama, Lizenz und Alternativen.",
    readTime: "9 Min. Lesezeit",
    targetKeywords: [
      "Bloks Test",
      "Bloks KI-Agenten",
      "Bloks Desktop-App",
      "Team von KI-Agenten auf dem eigenen Rechner",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**Laut README schreiben Sie in Bloks KI-Agenten wie Kontakte an und beantworten ihre Freigabeanfragen vom Sperrbildschirm oder Handgelenk aus.** Die kostenlose Desktop-App für macOS, Windows und Linux von [bloks.dev](https://bloks.dev) betreibt jeden Agenten mit einer Engine Ihrer Wahl: Abo für Claude Code, Codex, Gemini CLI oder Grok, ein API-Schlüssel oder ein lokales Modell über Ollama oder einen anderen OpenAI-kompatiblen Host. Laut Hersteller bleiben Gespräche, Gedächtnis und Dateien auf Ihrem Rechner; da die App keine Modelle mitbringt, hängt der Weg Ihrer Prompts von der Engine ab. Aktuell ist Version 3.4.1 unter der Lizenz FSL-1.1-MIT.",
    quickAnswerTop: {
      de: {
        question: "Was ist Bloks und was kostet es?",
        answer: "Bloks ist eine Desktop-App, die mehrere KI-Agenten auf Ihrem eigenen Computer betreibt und mit der Sie wie mit Kontakten in einer Messaging-App sprechen. Laut Hersteller ist die App kostenlos, ohne Konto und ohne Karte; optionale Bezahlpläne ergänzen Fernzugriff, Teammitglieder, ein verwaltetes Modell und Hosting. Der Quellcode ist auf GitHub unter der Functional Source License (FSL-1.1-MIT) öffentlich, die der Hersteller als frei und quelloffen beschreibt; die Lizenzdatei untersagt den Verkauf von Bloks oder etwas im Wesentlichen Ähnlichem und wandelt jedes Release zwei Jahre nach Erscheinen in MIT um. Laut README beantworten Sie seine Freigabeanfragen auch vom Smartphone aus.",
        bullets: [
          "Lizenz: FSL-1.1-MIT laut LICENSE-Datei; jede Version wird zwei Jahre nach Veröffentlichung zu MIT, laut LICENSING.md des Herstellers",
          "Das GitHub-Repository hat rund 366 Sterne; aktuelles Release v3.4.1 (31. Dezember 2026), letzte Repository-Aktualisierung am 31. Dezember 2026",
          "Bringt keine Modelle mit: Agenten nutzen ein Abo für Claude Code, Codex, Gemini oder Grok, einen API-Schlüssel, OpenRouter oder ein lokales Modell über Ollama oder einen OpenAI-kompatiblen Host",
          "Laut Hersteller gibt es kein Backend, das Ihre Daten hält; Unterhaltungen, Gedächtnis und Dateien liegen als einfache JSON- und Markdown-Dateien auf Ihrem Computer",
          "iPhone- und Android-App werden mit der Desktop-App gekoppelt; der Hersteller erklärt, dass auf dem Smartphone nichts läuft"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Was ist Bloks?",
        anchor: "what-is-bloks"
      },
      {
        label: "So funktioniert Bloks: Engines, Räume und Routinen",
        anchor: "how-it-works"
      },
      {
        label: "Bloks herunterladen",
        anchor: "get-it"
      },
      {
        label: "Bloks einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Datenschutz und Sicherheit",
        anchor: "bloks-privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Bloks Lizenz und Preise",
        anchor: "bloks-pricing-license"
      },
      {
        label: "Für wen eignet sich Bloks?",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks im Vergleich zu anderen Agenten-Apps",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Inhalte",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung: Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks ist eine kostenlose Desktop-App (FSL-1.1-MIT, Quellcode auf GitHub), die laut Hersteller ein Team von KI-Agenten auf Ihrem eigenen Computer betreibt, wobei jeder Agent die gewählte Engine nutzt: ein Cloud-Abo, einen API-Schlüssel oder ein lokales Modell über Ollama."
          },
          {
            type: "plain-terms",
            text: "Stellen Sie sich eine Messaging-App vor, in der die Kontakte KI-Agenten sind: Sie schreiben einem Agenten oder setzen mehrere in einen Raum, sie arbeiten in Ihren Ordnern und fragen nach, bevor sie etwas tun, das Ihre Freigabe braucht. Der Hersteller sagt, dass Unterhaltungen, Gedächtnis und Dateien auf Ihrem Computer bleiben; das Modell hinter jedem Agenten kann aber je nach Engine ein Cloud-Dienst oder ein lokales sein, prüfen Sie diese Wahl daher vor sensiblem Material."
          }
        ],
        items: [
          "Kostenlose Desktop-App für macOS, Windows und Linux, aktuell Version 3.4.1, letzte Aktualisierung des Projekts am 31. Dezember 2026; iPhone- und Android-App werden damit gekoppelt",
          "Lizenz FSL-1.1-MIT: Der Hersteller nennt das Projekt frei und quelloffen, die Lizenzdatei untersagt den Verkauf von Bloks oder etwas im Wesentlichen Ähnlichem, und jedes Release wird nach zwei Jahren zu MIT",
          "Engines laut README: Claude Code, Codex, Gemini CLI, Grok CLI und weitere unter Ihrem eigenen Tarif, API-Schlüssel einschließlich OpenRouter oder Ollama und andere OpenAI-kompatible Hosts wie vLLM und LiteLLM auf Ihrem Rechner",
          "Datenschutz laut Hersteller: Kein Backend hält Ihre Daten, Unterhaltungen, Gedächtnis und Dateien bleiben auf Ihrem Computer; was eine Engine erhält, hängt von der konfigurierten Engine ab",
          "Optionale Bezahlpläne (Fernzugriff, Teammitglieder, verwaltetes Modell, Hosting) stehen auf der Preisseite des Herstellers; die App selbst ist laut Hersteller kostenlos und ohne Konto nutzbar"
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert. Die Rezension fasst Website, README und Release-Notizen des Herstellers zusammen, gelesen am 1. Januar 2027."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "Was ist Bloks?",
        content: "Bloks beschreibt sich als „ein Team von KI-Agenten, das auf Ihrem Rechner lebt\" und als „persönliche KI-Agenten, die auf Ihrem Rechner leben\", laut [bloks.dev](https://bloks.dev) und dem [GitHub-README](https://github.com/hamedgitty/bloks). Es ist eine Desktop-App, kein Modell-Runner: Jeder Agent ist eine Sitzung einer Engine, die Sie bereits haben.",
        items: [
          "Grundidee laut README: Es sieht aus wie eine Messaging-App, in der jeder Agent ein Kontakt und jeder Raum ein Gruppenchat ist und ein Leit-Agent die anderen koordinieren kann, alles auf Ihrem eigenen Computer",
          "Plattformen: macOS (Apple Silicon und Intel), Windows und Linux für die Desktop-App; die iPhone- und Android-Apps sind Begleit-Apps, die mit der Desktop-App gekoppelt werden, und laut README läuft auf dem Smartphone nichts",
          "Reife: Das Repository wurde im August 2026 angelegt, hat rund 366 GitHub-Sterne und steht auf Release v3.4.1, mit der letzten Repository-Aktualisierung am 31. Dezember 2026",
          "Hersteller: Die LICENSE-Datei nennt Hamed Rahimi (Copyright 2026) und die Website verweist auf das GitHub-Konto hamedgitty; Firmenname, Adresse oder Land stehen weder in der am 24. Dezember 2026 gelesenen Datenschutzerklärung noch in den Nutzungsbedingungen"
        ],
        note: "Diese Rezension fasst die eigene Dokumentation des Herstellers zusammen; lesen Sie unten [Datenschutz und Sicherheit](#bloks-privacy), bevor Sie einen Agenten auf sensible Dateien ansetzen."
      },
      features: {
        id: "how-it-works",
        title: "So funktioniert Bloks: Engines, Räume und Routinen",
        content: "Laut [README](https://github.com/hamedgitty/bloks) und [bloks.dev](https://bloks.dev) lassen sich die Funktionen von Bloks in diese Gruppen einteilen.",
        items: [
          "**Engines und Ersatz-Engines:** Jeder Agent wählt seine eigene Engine, von einer abo-basierten CLI (Claude Code, Codex, Gemini CLI, Grok CLI, Cursor, Cline, OpenCode und weitere) über einen API-Schlüssel (Gemini, Grok, Kimi, DeepSeek, Mistral, Llama, Groq oder OpenRouter) bis zu Ollama und jedem OpenAI-kompatiblen Host; ein Agent kann eine Ersatz-Engine haben, die übernimmt, wenn das Hauptmodell ein Limit erreicht",
          "**Räume und ein Leit-Agent:** Ein Raum ist ein Gruppenchat für Agenten; Sie können einen Leit-Agenten bestimmen, der die Antworten der anderen sammelt und ein Ergebnis liefert, und laut Hersteller kann er um mehr Hilfe bitten, aber niemand wird ohne Ihre Zustimmung hinzugefügt",
          "**Freigaben:** Sie legen fest, wie viel ein Agent tun darf, bevor er nachfragt, und Freigabekarten blockieren laut README, bis Sie antworten; Fragen und Freigaben können die iPhone- und Android-Apps erreichen",
          "**Routinen und Beobachter:** Ein Agent kann nach Zeitplan laufen oder einen Ordner, eine Webseite oder einen Feed beobachten; der Hersteller weist darauf hin, dass Routinen laufen, solange Bloks geöffnet ist, und Läufe, die der Computer im Ruhezustand verpasst, übersprungen werden",
          "**Lesbares Gedächtnis:** Jeder Agent speichert sein Gedächtnis als einfache Markdown-Dateien, darunter eine MEMORY.md, die Sie öffnen und bearbeiten können, im Ordner des Arbeitsbereichs",
          "**Arbeitsbereiche und Personen:** Getrennte Arbeitsbereiche haben jeweils eigene Agenten, eigenes Gedächtnis, eigene Schlüssel und Räume; im kostenpflichtigen Plan Bloks Team lassen sich Mitglieder mit Rollen und Ausgabenlimits pro Person einladen",
          "**Konnektoren und MCP:** Agenten sind über Telegram, Slack, Discord und E-Mail erreichbar, und laut README ist Bloks selbst ein MCP-Server, den andere KI-Apps nutzen können; MCP-Server lassen sich an einen Agenten anhängen"
        ],
        note: "Nutzung und Kosten pro Agent und Engine zeigt die App an, und laut README können Sie für jede Engine, die mit Ihrem eigenen API-Schlüssel läuft, ein monatliches Ausgabenlimit setzen."
      },
      getIt: {
        id: "get-it",
        title: "Bloks herunterladen",
        content: "**Bloks wird auf allen drei Desktop-Systemen mit einem heruntergeladenen Installer installiert**: einer DMG unter macOS, einer EXE unter Windows und einem AppImage oder DEB-Paket unter Linux, laut den am 24. Dezember 2026 gelesenen Release-Dateien von v3.4.1.",
        columns: [
          "Plattform",
          "Bezugsquelle"
        ],
        rows: [
          {
            Plattform: "macOS (Apple Silicon oder Intel)",
            Bezugsquelle: "DMG von [GitHub Releases](https://github.com/hamedgitty/bloks/releases) oder [bloks.dev](https://bloks.dev)"
          },
          {
            Plattform: "Windows",
            Bezugsquelle: "EXE-Installer von [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plattform: "Linux",
            Bezugsquelle: "AppImage oder DEB von [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plattform: "iPhone / Android",
            Bezugsquelle: "Begleit-Apps: [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451), [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            Plattform: "Quellcode",
            Bezugsquelle: "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "Die aktuelle Version ist **3.4.1** (veröffentlicht am 31. Dezember 2026, letzte Repository-Aktualisierung am 31. Dezember 2026), laut [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases). Laut README ist der macOS-Build signiert und notarisiert, während die Windows- und Linux-Builds unsigniert sind, weshalb Windows SmartScreen beim ersten Start warnt."
      },
      setup: {
        id: "setup",
        title: "Bloks einrichten",
        content: [
          "**Die Reihenfolge folgt der [README](https://github.com/hamedgitty/bloks).**"
        ],
        numberedItems: [
          "Laden Sie die App von [bloks.dev](https://bloks.dev) oder von der [Releases-Seite](https://github.com/hamedgitty/bloks/releases).",
          "Verbinden Sie beim ersten Start mindestens eine Engine. Mehrere Kommandozeilen-Engines lassen sich unter macOS und Linux per Knopfdruck installieren.",
          "Für ein lokales Modell starten Sie Ollama; Bloks findet es auf dem Rechner oder unter `OLLAMA_HOST`.",
          "Legen Sie einen Agenten an, wählen Sie seine Engine und bestimmen Sie, was er ohne Nachfrage darf.",
          "Optional: Kopplungscode anfordern und die iPhone- oder Android-App verbinden."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Raum mit Leitung.** Mehrere Agenten in einen Raum setzen; ein Leiter fasst ihre Antworten zu einem Ergebnis zusammen.",
          "**Routinen und Wächter.** Einen Agenten nach Zeitplan laufen oder einen Ordner, eine Webseite oder einen Feed beobachten lassen.",
          "**Vom Terminal.** Beim selbst gehosteten Server übergibt `bloks-server run Ada \"Review the open pull requests\"` einen Auftrag und gibt die Antwort aus."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "Datenschutz und Sicherheit",
        content: "Bloks beschreibt sich als Local-first: Laut [Datenschutzerklärung](https://bloks.dev/privacy) und README bleiben Unterhaltungen, Schlüssel, Agenten-Gedächtnis und Arbeitsdateien auf Ihrem eigenen Computer und werden nie an Bloks gesendet.",
        items: [
          "Laut Datenschutzerklärung entfernt das Löschen des Ordners `~/.bloks` alles, was Bloks weiß, und das README gibt an, dass das Projekt kein Backend hat, das Ihre Daten hält",
          "Nachrichten gehen an die Engine und den Anbieter, die Sie konfigurieren, nach dessen eigenen Bedingungen; der Hersteller erklärt, dass Anfragen an Bloks AI, ein optionales kostenpflichtiges Modell, über sein Gateway laufen, wo er Anfragezahlen, aber keine Inhalte speichert",
          "Die Datenschutzerklärung nennt Google Analytics 4 auf der Website bloks.dev seit dem 27. Oktober 2026 und erklärt, dass die Apps selbst keine Analysedaten senden",
          "Die [SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) stellt fest, dass Agenten Ihre Dateien lesen, Ihre angemeldeten Konten nutzen und einen Computer steuern können, und laut README blockieren Freigabekarten, bis Sie antworten, und der lokale Server lauscht nur auf Loopback, sofern Sie den Telefonzugriff nicht einschalten",
          "Das README nennt Schlüssel in einer Datei mit eingeschränkten Rechten statt im System-Schlüsselbund als wichtigsten offenen Sicherheitspunkt",
          "Da Bloks verarbeitet, was Sie eingeben, und die Dateien, die Ihre Agenten lesen, prüfen Sie Einwilligung und geltende Datenschutzvorschriften, bevor Sie Nachrichten, Aufnahmen oder personenbezogene Daten anderer Personen hindurchleiten; das ist keine Rechtsberatung"
        ],
        note: "Firmenname, Adresse oder Land stehen weder in der am 24. Dezember 2026 gelesenen Datenschutzerklärung noch in den Nutzungsbedingungen; diese verweisen nur auf „den Niederlassungsort des Betreibers\"."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Jeden Agenten für lokal halten.** Nur Ollama oder ein eigener OpenAI-kompatibler Server hält die Inferenz auf Ihrem Rechner.",
          "**Routinen bei geschlossener App erwarten.** Laut Hersteller werden während des Ruhezustands verpasste Läufe übersprungen.",
          "**Eigener Endpunkt ohne Werkzeuge.** Er kann nur chatten, bis Sie „This model can use tools“ einschalten.",
          "**Von SmartScreen überrascht sein.** Die Windows- und Linux-Builds sind unsigniert, der macOS-Build ist signiert und notarisiert.",
          "**Auf alter Version bleiben.** Laut Release-Notizen zu 3.4.1 erfahren Agenten nur noch, dass ein Passwort- oder Kartenfeld ausgefüllt ist, nie den Inhalt; aktualisieren."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Bloks Lizenz und Preise",
        content: "Laut Hersteller ist die Desktop-App Bloks kostenlos, ohne Konto und ohne Karte. Es gibt optionale Bezahlpläne; aktuelle Konditionen stehen auf der [Preisseite](https://bloks.dev/pricing).",
        items: [
          "Lizenz: Functional Source License 1.1 mit MIT-Zukunftslizenz (FSL-1.1-MIT) laut der Datei [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE); die GitHub-API zeigt „Other\", weil es keine von SPDX erkannte Lizenz ist",
          "Laut [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md) des Herstellers: Interne Nutzung in jeder Unternehmensgröße ist erlaubt, Sie können den Quellcode lesen, forken und anpassen, aber Bloks oder etwas im Wesentlichen Ähnliches nicht verkaufen; jede Version wird zwei Jahre nach Veröffentlichung zu MIT",
          "Die Website des Herstellers nennt Bloks „kostenlos und quelloffen“; wegen der genannten Einschränkung nennt diese Seite die Lizenz beim Namen, statt von schlichtem Open Source zu sprechen.",
          "Optionale Bezahlpläne ergänzen laut Preisseite Fernzugriff von überall, Teammitglieder, ein verwaltetes KI-Modell (Bloks AI) und privates Hosting; Claude Code läuft immer mit Ihrem eigenen Claude-Tarif oder Schlüssel",
          "Der Betrieb der Agenten kostet weiterhin, was Ihr gewähltes Abo oder Ihr API-Schlüssel außerhalb von Bloks kostet"
        ],
        note: "Die Preise der optionalen Pläne stehen auf der Preisseite des Herstellers und können sich ändern; sie werden hier nicht wiederholt."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "Für wen eignet sich Bloks?",
        content: "Bloks passt am besten, wenn Sie bereits eine Agenten-CLI oder eine API nutzen und eine App suchen, die mehrere Agenten organisiert, statt eines einzelnen in sich geschlossenen lokalen Modells.",
        subsections: [
          {
            title: "Bloks nutzen, wenn",
            list: [
              "Sie bereits für Claude Code, Codex, Gemini oder Grok bezahlen oder Ollama betreiben und mehrere Agenten in einer Desktop-App möchten",
              "Ihnen die Idee gefällt, Agenten als Kontakte und Räume mit einem Leit-Agenten zu führen, mit Freigaben, die Sie vom Smartphone aus beantworten können",
              "Sie Routinen und Beobachter wünschen, die Agenten nach Zeitplan arbeiten lassen, solange die App geöffnet ist",
              "Sie eine App bevorzugen, deren Hersteller sagt, dass Unterhaltungen, Gedächtnis und Dateien auf Ihrem eigenen Computer bleiben",
              "Sie für einige Agenten ein lokales Modell über Ollama und für andere eine Cloud-Engine nutzen möchten"
            ]
          },
          {
            title: "Warten oder anderswo suchen, wenn",
            list: [
              "Sie brauchen, dass jeder Prompt auf Ihrer Hardware bleibt: Die meisten aufgeführten Engines rufen einen Cloud-Dienst auf, nur der Weg über Ollama oder einen selbst betriebenen Host hält die Inferenz lokal",
              "Sie ein benanntes Unternehmen, eine Adresse und eine Rechtsordnung hinter dem Produkt benötigen; Datenschutzerklärung und Nutzungsbedingungen nennen keine",
              "Sie von Anfang an schlichte MIT- oder Apache-2.0-Bedingungen brauchen: FSL-1.1-MIT untersagt den Verkauf von Bloks oder etwas im Wesentlichen Ähnlichem",
              "Sie ein unabhängiges Sicherheitsaudit wünschen, bevor Agenten Dateien und Konten anfassen; auf den gelesenen Seiten wird keines genannt"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks im Vergleich zu anderen Agenten-Apps",
        content: "Bloks ist eines von mehreren Desktop-Werkzeugen für KI-Agenten; den ganzen Katalog zeigt das [Local AI Directory](/de/directory).",
        items: [
          "**[MyAgents](https://myagents.io)**: ein Desktop-Arbeitsbereich für macOS und Windows unter Apache-2.0, der Agenten-Aufgaben plant; seine Dokumentation zeigte keinen Weg zu lokalen Modellen, während Bloks im README Ollama und OpenAI-kompatible Hosts nennt. Siehe die [MyAgents-Rezension](/de/power-local-llm/myagents-review).",
          "**[Goose](https://goose-docs.ai)**: ein Apache-2.0-Agent für Coding, Automatisierung und Workflows, vom Hersteller als Local-first beschrieben und von der Linux Foundation getragen; Bloks ergänzt laut README Räume mit Leit-Agent und Freigaben per Smartphone, steht aber unter FSL-1.1-MIT und nennt keine Organisation. Siehe die [Goose-Rezension](/de/power-local-llm/goose-review).",
          "**[multica](https://multica.ai)**: ein selbst gehosteter Arbeitsbereich zum Zuweisen, Verfolgen und Prüfen von Arbeit von Coding-Agenten wie Claude Code und Cursor unter einer Source-available-Lizenz; Bloks ist eine Desktop-App mit Messaging-Oberfläche und optionaler Smartphone-Kopplung. Siehe die [multica-Rezension](/de/power-local-llm/multica-review)."
        ],
        note: "Dies ist keine vollständige Liste; das [Local AI Directory](/de/directory) enthält den vollständigen, regelmäßig aktualisierten Katalog, einschließlich des eigenen Verzeichniseintrags von Bloks."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Führt Bloks KI-Modelle lokal aus?",
            a: "Bloks selbst bringt keine Modelle mit. Laut README nutzt jeder Agent eine Engine Ihrer Wahl: Ollama und OpenAI-kompatible Hosts wie vLLM oder LiteLLM können Modelle auf Ihrem Rechner ausführen, während Claude Code, Codex, Gemini CLI, API-Schlüssel und OpenRouter Cloud-Dienste unter Ihrem eigenen Tarif oder Schlüssel aufrufen. Ob ein Agent lokal arbeitet, hängt also von Ihrer Wahl ab."
          },
          {
            q: "Ist Bloks kostenlos?",
            a: "Laut Hersteller ja: Die Desktop-App ist kostenlos, ohne Konto und ohne Karte, und optionale Bezahlpläne ergänzen Fernzugriff, Teammitglieder, ein verwaltetes Modell und Hosting. Aktuelle Planpreise stehen auf der [Preisseite](https://bloks.dev/pricing) des Herstellers."
          },
          {
            q: "Ist Bloks Open Source?",
            a: "Der Hersteller nennt es frei und quelloffen und veröffentlicht den Code auf GitHub. Die Lizenz ist FSL-1.1-MIT, die den Verkauf von Bloks oder etwas im Wesentlichen Ähnlichem untersagt und jedes Release zwei Jahre nach Erscheinen in MIT umwandelt, laut LICENSING.md des Herstellers."
          },
          {
            q: "Läuft Bloks auf meinem Smartphone?",
            a: "Nein. Die iPhone- und Android-Apps werden mit der Desktop-App gekoppelt, und laut README läuft auf dem Smartphone nichts; es zeigt die Agenten auf Ihrem Computer und lässt Sie Freigaben beantworten."
          },
          {
            q: "Wo speichert Bloks meine Daten?",
            a: "Laut Hersteller in einem Ordner auf Ihrem eigenen Computer (`~/.bloks` für den persönlichen Arbeitsbereich), als einfache JSON- und Markdown-Dateien, und das Projekt hat kein Backend, das Ihre Daten hält. Was eine von Ihnen konfigurierte Engine oder ein Konnektor erhält, richtet sich nach den Bedingungen dieses Anbieters."
          },
          {
            q: "Wer steht hinter Bloks?",
            a: "Die LICENSE-Datei nennt Hamed Rahimi (Copyright 2026), das GitHub-Konto ist hamedgitty. Datenschutzerklärung und Nutzungsbedingungen nennen weder Firma noch Adresse oder Land."
          },
          {
            q: "Welche Sprachen unterstützt Bloks?",
            a: "Laut README gibt es die Oberfläche auf Englisch, Spanisch, Französisch, Deutsch, brasilianischem Portugiesisch, Japanisch und vereinfachtem Chinesisch; Agenten antworten in der Sprache, in der Sie ihnen schreiben, und einige Server-Hinweise bleiben auf Englisch."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "Offizielle Homepage: Produktbeschreibung, unterstützte Engines einschließlich Ollama und Download-Links."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Bloks Preise",
            description: "Die Pläne des Herstellers und die Aussage, dass die Desktop-App kostenlos ist, gelesen am 24. Dezember 2026."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Bloks Datenschutzerklärung",
            description: "Datenverarbeitung, Dritte, Website-Analyse und Kontakte, Text der Erklärung vom Hersteller auf den 28. Oktober 2026 datiert."
          },
          {
            url: "https://bloks.dev/terms",
            title: "Bloks Nutzungsbedingungen",
            description: "Nutzungsbedingungen; das anwendbare Recht wird als Niederlassungsort des Betreibers angegeben, ohne ein Land zu nennen."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "Bloks auf GitHub",
            description: "Kanonisches Repository: README mit Abschnitten zu Installation, Engines, Datenschutz und Sicherheit, Sternezahl und Release-Historie."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Bloks Lizenzübersicht",
            description: "Vom Hersteller verfasste Zusammenfassung von FSL-1.1-MIT in einfacher Sprache."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Bloks Sicherheitsrichtlinie",
            description: "Das Vertrauensmodell des Herstellers und Hinweise zum Melden von Schwachstellen."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Bloks GitHub Releases",
            description: "Bestätigt Version 3.4.1, Installer pro Plattform und Release-Historie, gelesen am 24. Dezember 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Inhalte",
        items: [
          "[Local AI Directory](/de/directory): der vollständige Katalog lokaler KI-Tools, zu dem dieser Artikel gehört, einschließlich des Verzeichniseintrags von Bloks.",
          "[MyAgents-Rezension](/de/power-local-llm/myagents-review): ein Desktop-Agenten-Arbeitsbereich, der Agenten-Aufgaben plant und Agenten mit Messaging-Apps verbindet.",
          "[Goose-Rezension](/de/power-local-llm/goose-review): ein von der Linux Foundation getragener, Local-first-KI-Agent für Coding und Automatisierung.",
          "[multica-Rezension](/de/power-local-llm/multica-review): ein selbst gehosteter Arbeitsbereich zum Zuweisen und Prüfen der Arbeit von Coding-Agenten."
        ]
      }
    },
    twitterDescription: "Ein Team von KI-Agenten auf dem eigenen Rechner anschreiben und Freigaben vom Smartphone aus beantworten. Einrichtung, Lizenz, Alternativen.",
    originalSource: "https://bloks.dev"
  },
  fr: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-fr.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "Les personnes qui paient déjà un abonnement Claude Code, Codex ou Gemini (ou qui utilisent Ollama) et veulent une application de bureau gratuite pour organiser plusieurs agents IA, planifier leur travail et valider des actions depuis un téléphone, ainsi que celles qui comparent des applications d'agents de bureau",
    primaryTerm: "Bloks",
    title: "Avis Bloks : des agents IA à qui écrire, validés sur mobile",
    seoTitle: "Avis Bloks : valider ses agents IA depuis le téléphone",
    intro: "Bloks ([bloks.dev](https://bloks.dev), code source sur [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)) est une application de bureau gratuite pour macOS, Windows et Linux qui, selon son éditeur, est « une équipe d'agents IA qui vit sur votre machine ». Elle ressemble à une messagerie : chaque agent est un contact, chaque salon un groupe de discussion, et les agents travaillent à côté de vos fichiers avec un moteur de votre choix, par exemple un abonnement Claude Code, Codex ou Gemini, une clé API ou un modèle local via Ollama. Cet avis présente ce que fait Bloks, le fonctionnement des moteurs, des salons et des routines, ce que l'éditeur dit de la confidentialité et de la sécurité, sa licence FSL-1.1-MIT et ses tarifs, ainsi que sa place parmi les autres applications d'agents du répertoire PromptQuorum.",
    metaDescription: "Bloks est une application gratuite où des agents IA sont des contacts, avec validations sur téléphone. Moteurs, Ollama, licence et alternatives.",
    readTime: "9 min de lecture",
    targetKeywords: [
      "test Bloks",
      "Bloks agents IA",
      "Bloks application de bureau",
      "équipe d'agents IA sur son ordinateur",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**Selon son README, Bloks permet d’écrire à des agents IA comme à des contacts et de répondre à leurs demandes d’autorisation depuis l’écran verrouillé ou la montre.** Cette application de bureau gratuite pour macOS, Windows et Linux, disponible sur [bloks.dev](https://bloks.dev), fait tourner chaque agent sur le moteur de votre choix : abonnement Claude Code, Codex, Gemini CLI ou Grok, clé d’API, ou modèle local via Ollama ou un autre hôte compatible OpenAI. L’éditeur affirme que conversations, mémoire et fichiers restent sur votre ordinateur ; l’application ne fournit aucun modèle, la destination de vos requêtes dépend donc du moteur. La version actuelle est la 3.4.1, sous licence FSL-1.1-MIT.",
    quickAnswerTop: {
      fr: {
        question: "Qu'est-ce que Bloks et combien ça coûte ?",
        answer: "Bloks est une application de bureau qui exécute plusieurs agents IA sur votre propre ordinateur et vous permet de leur parler comme à des contacts dans une messagerie. Selon l'éditeur, l'application est gratuite, sans compte ni carte bancaire ; des offres payantes facultatives ajoutent l'accès à distance, des membres d'équipe, un modèle géré et de l'hébergement. Son code source est public sur GitHub sous la Functional Source License (FSL-1.1-MIT), que l'éditeur décrit comme libre et open source ; le fichier de licence interdit de vendre Bloks ou quelque chose d'essentiellement similaire et convertit chaque version en MIT deux ans après sa publication. Selon le README, vous pouvez répondre à ses demandes d’approbation depuis votre téléphone.",
        bullets: [
          "Licence : FSL-1.1-MIT d'après le fichier LICENSE ; chaque version passe sous MIT deux ans après sa publication, d'après le LICENSING.md de l'éditeur",
          "Le dépôt GitHub compte environ 366 étoiles ; version actuelle v3.4.1 (31 décembre 2026), dernière mise à jour du dépôt le 31 décembre 2026",
          "N'embarque aucun modèle : les agents utilisent un abonnement Claude Code, Codex, Gemini ou Grok, une clé API, OpenRouter, ou un modèle local via Ollama ou un hôte compatible OpenAI",
          "Selon l'éditeur, aucun serveur ne conserve vos données ; conversations, mémoire et fichiers sont stockés sur votre ordinateur sous forme de simples fichiers JSON et Markdown",
          "Les applications iPhone et Android s'associent à l'application de bureau ; l'éditeur précise que rien ne s'exécute sur le téléphone"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Qu'est-ce que Bloks ?",
        anchor: "what-is-bloks"
      },
      {
        label: "Fonctionnement de Bloks : moteurs, salons et routines",
        anchor: "how-it-works"
      },
      {
        label: "Obtenir Bloks",
        anchor: "get-it"
      },
      {
        label: "Installer Bloks",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Confidentialité et sécurité",
        anchor: "bloks-privacy"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Licence et tarifs de Bloks",
        anchor: "bloks-pricing-license"
      },
      {
        label: "À qui s'adresse Bloks ?",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks face aux autres applications d'agents",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "Points clés : Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks est une application de bureau gratuite (FSL-1.1-MIT, code source sur GitHub) qui, selon son éditeur, exécute une équipe d'agents IA sur votre propre ordinateur, chaque agent utilisant le moteur de votre choix : un abonnement cloud, une clé API ou un modèle local via Ollama."
          },
          {
            type: "plain-terms",
            text: "Imaginez une messagerie dont les contacts sont des agents IA : vous écrivez à un agent ou vous en réunissez plusieurs dans un salon, ils travaillent dans vos dossiers et demandent avant d'agir quand votre accord est nécessaire. L'éditeur affirme que vos conversations, votre mémoire et vos fichiers restent sur votre ordinateur, mais le modèle derrière chaque agent peut être un service cloud ou un modèle local selon le moteur choisi : vérifiez ce choix avant d'utiliser des contenus sensibles."
          }
        ],
        items: [
          "Application de bureau gratuite pour macOS, Windows et Linux, actuellement en version 3.4.1, dernière mise à jour du projet le 31 décembre 2026 ; les applications iPhone et Android s'y associent",
          "Licence FSL-1.1-MIT : l'éditeur qualifie le projet de libre et open source, et le fichier de licence interdit de vendre Bloks ou quelque chose d'essentiellement similaire, chaque version passant sous MIT après deux ans",
          "Moteurs d'après le README : Claude Code, Codex, Gemini CLI, Grok CLI et d'autres avec votre propre abonnement, des clés API dont OpenRouter, ou Ollama et d'autres hôtes compatibles OpenAI comme vLLM et LiteLLM sur votre machine",
          "Confidentialité selon l'éditeur : aucun serveur ne conserve vos données, et conversations, mémoire et fichiers restent sur votre ordinateur ; ce que reçoit un moteur dépend du moteur configuré",
          "Les offres payantes facultatives (accès à distance, membres d'équipe, modèle géré, hébergement) figurent sur la page tarifs de l'éditeur ; l'application elle-même est gratuite et sans compte, selon l'éditeur"
        ],
        callouts: [
          {
            type: "note",
            text: "Pas d’essai pratique de notre part. Cet avis résume le site, le README et les notes de version de l’éditeur, lus le 1er janvier 2027."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "Qu'est-ce que Bloks ?",
        content: "Bloks se décrit comme « une équipe d'agents IA qui vit sur votre machine » et comme « des agents IA personnels qui vivent sur votre machine », d'après [bloks.dev](https://bloks.dev) et le [README GitHub](https://github.com/hamedgitty/bloks). C'est une application de bureau, pas un lanceur de modèles : chaque agent est une session d'un moteur que vous avez déjà.",
        items: [
          "Idée centrale d'après le README : elle ressemble à une messagerie, où chaque agent est un contact, chaque salon un groupe de discussion et un agent principal peut coordonner les autres, le tout sur votre propre ordinateur",
          "Plateformes : macOS (Apple Silicon et Intel), Windows et Linux pour l'application de bureau ; les applications iPhone et Android sont des compagnons qui s'associent à l'application de bureau, et le README précise que rien ne s'exécute sur le téléphone",
          "Maturité : le dépôt a été créé en août 2026, compte environ 366 étoiles GitHub et en est à la version v3.4.1, avec une dernière mise à jour du dépôt le 31 décembre 2026",
          "Éditeur : le fichier LICENSE nomme Hamed Rahimi (copyright 2026) et le site renvoie au compte GitHub hamedgitty ; aucun nom d'entreprise, adresse ou pays n'apparaît dans la politique de confidentialité ni dans les conditions lues le 24 décembre 2026"
        ],
        note: "Cet avis résume la documentation propre à l'éditeur ; lisez [Confidentialité et sécurité](#bloks-privacy) ci-dessous avant de confier des fichiers sensibles à un agent."
      },
      features: {
        id: "how-it-works",
        title: "Fonctionnement de Bloks : moteurs, salons et routines",
        content: "D'après le [README](https://github.com/hamedgitty/bloks) et [bloks.dev](https://bloks.dev), les fonctions de Bloks se répartissent en ces groupes.",
        items: [
          "**Moteurs et moteurs de secours :** chaque agent choisit son propre moteur, d'une CLI sur abonnement (Claude Code, Codex, Gemini CLI, Grok CLI, Cursor, Cline, OpenCode et d'autres) à une clé API (Gemini, Grok, Kimi, DeepSeek, Mistral, Llama, Groq ou OpenRouter) ou à Ollama et tout hôte compatible OpenAI ; un agent peut avoir un moteur de secours qui prend le relais quand le modèle principal atteint une limite",
          "**Salons et agent principal :** un salon est un groupe de discussion pour agents ; vous pouvez désigner un agent principal qui rassemble les réponses des autres et donne un seul résultat, et selon l'éditeur il peut demander de l'aide supplémentaire, mais personne n'est ajouté sans votre accord",
          "**Validations :** vous réglez ce qu'un agent peut faire avant de demander, et d'après le README les cartes de validation bloquent tant que vous n'avez pas répondu ; questions et validations peuvent parvenir aux applications iPhone et Android",
          "**Routines et veilles :** un agent peut s'exécuter selon un calendrier ou surveiller un dossier, une page web ou un flux ; l'éditeur précise que les routines tournent tant que Bloks est ouvert et que les exécutions manquées pendant la mise en veille de l'ordinateur sont ignorées",
          "**Mémoire lisible :** chaque agent conserve sa mémoire dans de simples fichiers Markdown, dont un MEMORY.md que vous pouvez ouvrir et modifier, dans le dossier de l'espace de travail",
          "**Espaces de travail et personnes :** des espaces de travail distincts ont chacun leurs agents, leur mémoire, leurs clés et leurs salons ; avec l'offre payante Bloks Team, vous pouvez inviter des membres avec des rôles et des plafonds de dépense par personne",
          "**Connecteurs et MCP :** les agents sont joignables par Telegram, Slack, Discord et e-mail, et d'après le README Bloks est lui-même un serveur MCP que d'autres applications IA peuvent utiliser, des serveurs MCP pouvant être rattachés à un agent"
        ],
        note: "L'utilisation et le coût par agent et par moteur sont affichés dans l'application, et d'après le README vous pouvez fixer un plafond de dépense mensuel sur tout moteur fonctionnant avec votre propre clé API."
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Bloks",
        content: "**Bloks s'installe avec un installateur téléchargé sur les trois systèmes de bureau** : un DMG sous macOS, un EXE sous Windows et un AppImage ou paquet DEB sous Linux, d'après les fichiers de la version v3.4.1 lus le 24 décembre 2026.",
        columns: [
          "Plateforme",
          "Où l'obtenir"
        ],
        rows: [
          {
            Plateforme: "macOS (Apple Silicon ou Intel)",
            "Où l'obtenir": "DMG depuis [GitHub Releases](https://github.com/hamedgitty/bloks/releases) ou [bloks.dev](https://bloks.dev)"
          },
          {
            Plateforme: "Windows",
            "Où l'obtenir": "Installateur EXE depuis [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plateforme: "Linux",
            "Où l'obtenir": "AppImage ou DEB depuis [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plateforme: "iPhone / Android",
            "Où l'obtenir": "Applications compagnons : [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451), [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            Plateforme: "Code source",
            "Où l'obtenir": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "La version actuelle est la **3.4.1** (publiée le 31 décembre 2026, dernière mise à jour du dépôt le 31 décembre 2026), d'après [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases). Le README indique que la version macOS est signée et notariée alors que les versions Windows et Linux ne sont pas signées, si bien que Windows SmartScreen avertit au premier lancement."
      },
      setup: {
        id: "setup",
        title: "Installer Bloks",
        content: [
          "**L’ordre suit le [README](https://github.com/hamedgitty/bloks).**"
        ],
        numberedItems: [
          "Téléchargez l’application sur [bloks.dev](https://bloks.dev) ou sur la [page des versions](https://github.com/hamedgitty/bloks/releases).",
          "Au premier lancement, connectez au moins un moteur. Plusieurs moteurs en ligne de commande s’installent en un clic sur macOS et Linux.",
          "Pour un modèle local, lancez Ollama ; Bloks le trouve sur la machine ou à l’adresse `OLLAMA_HOST`.",
          "Créez un agent, choisissez son moteur et ce qu’il peut faire sans demander.",
          "Facultatif : demandez un code d’appairage et reliez l’application iPhone ou Android."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Un salon avec un responsable.** Réunissez plusieurs agents et laissez l’un d’eux synthétiser leurs réponses.",
          "**Routines et veilles.** Faites tourner un agent selon un horaire, ou surveiller un dossier, une page ou un flux.",
          "**Depuis un terminal.** Avec le serveur auto-hébergé, `bloks-server run Ada \"Review the open pull requests\"` confie une tâche et affiche la réponse."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "Confidentialité et sécurité",
        content: "Bloks se décrit comme local d'abord : d'après sa [politique de confidentialité](https://bloks.dev/privacy) et son README, les conversations, les clés, la mémoire des agents et les fichiers de travail restent sur votre propre ordinateur et ne sont jamais envoyés à Bloks.",
        items: [
          "Selon la politique de confidentialité, supprimer le dossier `~/.bloks` efface tout ce que Bloks connaît, et le README indique que le projet n'a aucun serveur conservant vos données",
          "Les messages partent vers le moteur et le fournisseur que vous configurez, selon les conditions de ce dernier ; l'éditeur précise que les requêtes vers Bloks AI, un modèle payant facultatif, transitent par sa passerelle, où il conserve le nombre de requêtes mais pas leur contenu",
          "La politique de confidentialité indique que le site bloks.dev utilise Google Analytics 4 depuis le 27 octobre 2026 et que les applications elles-mêmes n'envoient aucune mesure d'audience",
          "Le fichier [SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) indique que les agents peuvent lire vos fichiers, utiliser vos comptes connectés et piloter un ordinateur, et d'après le README les cartes de validation bloquent jusqu'à votre réponse et le serveur local n'écoute que sur la boucle locale sauf si vous activez l'accès depuis le téléphone",
          "Le README cite le stockage des clés dans un fichier à droits restreints plutôt que dans le trousseau du système comme son principal point de sécurité encore ouvert",
          "Comme Bloks traite ce que vous saisissez et les fichiers que lisent vos agents, vérifiez le consentement et les règles de protection des données applicables avant d'y faire passer des messages, des enregistrements ou des données personnelles d'autres personnes ; ceci ne constitue pas un conseil juridique"
        ],
        note: "Aucun nom d'entreprise, adresse ou pays n'apparaît dans la politique de confidentialité ni dans les conditions lues le 24 décembre 2026 ; ces dernières mentionnent seulement « le lieu d'établissement de l'exploitant »."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Croire tous les agents locaux.** Seuls Ollama ou un serveur compatible OpenAI auto-hébergé gardent l’inférence sur votre machine.",
          "**Attendre des routines application fermée.** Selon l’éditeur, les exécutions manquées pendant la veille sont ignorées.",
          "**Un point d’accès personnalisé sans outils.** Il ne fait que discuter tant que « This model can use tools » n’est pas activé.",
          "**Être surpris par SmartScreen.** Les versions Windows et Linux ne sont pas signées ; la version macOS est signée et notariée.",
          "**Rester sur une ancienne version.** D’après les notes de la 3.4.1, les agents apprennent seulement qu’un champ mot de passe ou carte est rempli, jamais son contenu ; mettez à jour."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Licence et tarifs de Bloks",
        content: "Selon l'éditeur, l'application de bureau Bloks est gratuite, sans compte ni carte bancaire. Des offres payantes facultatives existent ; consultez la [page tarifs](https://bloks.dev/pricing) pour les conditions actuelles.",
        items: [
          "Licence : Functional Source License 1.1 avec licence MIT future (FSL-1.1-MIT), d'après le fichier [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE) ; l'API GitHub l'affiche comme « Other » car ce n'est pas une licence détectée par SPDX",
          "D'après le [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md) de l'éditeur : l'usage interne est permis quelle que soit la taille de l'entreprise, vous pouvez lire, dupliquer et modifier le code, mais vous ne pouvez pas vendre Bloks ou quelque chose d'essentiellement similaire ; chaque version passe sous MIT deux ans après sa publication",
          "Le site de l’éditeur qualifie Bloks de « libre et open source » ; à cause de la restriction ci-dessus, cette page nomme la licence plutôt que de parler d’open source au sens strict.",
          "Les offres payantes facultatives ajoutent, d'après la page tarifs, l'accès à distance depuis n'importe où, des membres d'équipe, un modèle IA géré (Bloks AI) et un hébergement privé ; Claude Code fonctionne toujours avec votre propre forfait ou clé Claude",
          "Faire tourner les agents coûte toujours ce que coûtent votre abonnement ou votre clé API, en dehors de Bloks"
        ],
        note: "Les prix des offres facultatives figurent sur la page tarifs de l'éditeur et peuvent changer ; ils ne sont pas repris ici."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "À qui s'adresse Bloks ?",
        content: "Bloks convient surtout si vous utilisez déjà une CLI d'agent ou une API et voulez une application qui organise plusieurs agents, plutôt qu'un modèle local autonome unique.",
        subsections: [
          {
            title: "Utilisez Bloks si",
            list: [
              "Vous payez déjà Claude Code, Codex, Gemini ou Grok, ou vous utilisez Ollama, et voulez plusieurs agents dans une seule application de bureau",
              "L'idée d'agents comme contacts et salons avec un agent principal vous plaît, avec des validations auxquelles vous répondez depuis un téléphone",
              "Vous voulez des routines et des veilles qui font travailler les agents selon un calendrier tant que l'application est ouverte",
              "Vous préférez une application dont l'éditeur affirme que conversations, mémoire et fichiers restent sur votre propre ordinateur",
              "Vous voulez pouvoir utiliser un modèle local via Ollama pour certains agents et un moteur cloud pour d'autres"
            ]
          },
          {
            title: "Attendez, ou cherchez ailleurs, si",
            list: [
              "Vous avez besoin que chaque prompt reste sur votre matériel : la plupart des moteurs listés appellent un service cloud, seule la voie Ollama ou hôte auto-hébergé garde l'inférence en local",
              "Vous avez besoin d’une entreprise nommée, d’une adresse et d’une juridiction derrière le produit ; la politique de confidentialité et les conditions n’en indiquent aucune",
              "Vous voulez des conditions MIT ou Apache-2.0 simples dès le départ : FSL-1.1-MIT interdit de vendre Bloks ou quelque chose d'essentiellement similaire",
              "Vous voulez un audit de sécurité indépendant avant de laisser des agents toucher à des fichiers et à des comptes ; les pages lues n’en citent aucun"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks face aux autres applications d'agents",
        content: "Bloks est l’un des outils de bureau conçus pour faire travailler des agents IA ; le catalogue complet figure dans l’[annuaire d’IA locale](/fr/directory).",
        items: [
          "**[MyAgents](https://myagents.io)** : un espace de travail de bureau pour macOS et Windows sous Apache-2.0 qui planifie des tâches d’agents ; sa documentation ne montrait aucune voie vers des modèles locaux, alors que Bloks cite Ollama et des hôtes compatibles OpenAI dans son README. Voir l’[avis sur MyAgents](/fr/power-local-llm/myagents-review).",
          "**[Goose](https://goose-docs.ai)** : un agent Apache-2.0 pour le code, l'automatisation et les workflows, décrit par son éditeur comme local d'abord et géré par la Linux Foundation ; Bloks ajoute, d'après son README, des salons avec agent principal et des validations sur téléphone, mais relève de FSL-1.1-MIT et ne nomme aucune organisation. Voir l’[avis sur Goose](/fr/power-local-llm/goose-review).",
          "**[multica](https://multica.ai)** : un espace de travail auto-hébergé pour assigner, suivre et réviser le travail d'agents de code comme Claude Code et Cursor, sous une licence à code source disponible ; Bloks est une application de bureau à interface de type messagerie, avec association facultative du téléphone. Voir l’[avis sur multica](/fr/power-local-llm/multica-review)."
        ],
        note: "Cette liste n'est pas exhaustive ; le [Local AI Directory](/fr/directory) contient le catalogue complet et régulièrement mis à jour, y compris la fiche propre à Bloks."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Bloks exécute-t-il des modèles d'IA en local ?",
            a: "Bloks lui-même n'embarque aucun modèle. D'après son README, chaque agent utilise un moteur de votre choix : Ollama et les hôtes compatibles OpenAI comme vLLM ou LiteLLM peuvent exécuter des modèles sur votre machine, tandis que Claude Code, Codex, Gemini CLI, les clés API et OpenRouter appellent des services cloud avec votre propre forfait ou clé. Qu'un agent soit local dépend donc de votre choix."
          },
          {
            q: "Bloks est-il gratuit ?",
            a: "Selon l'éditeur, oui : l'application de bureau est gratuite, sans compte ni carte bancaire, et des offres payantes facultatives ajoutent l'accès à distance, des membres d'équipe, un modèle géré et de l'hébergement. Les prix actuels des offres figurent sur la [page tarifs](https://bloks.dev/pricing) de l'éditeur."
          },
          {
            q: "Bloks est-il open source ?",
            a: "L'éditeur le qualifie de libre et open source et publie le code sur GitHub. La licence est FSL-1.1-MIT, qui interdit de vendre Bloks ou quelque chose d'essentiellement similaire et convertit chaque version en MIT deux ans après sa publication, d'après le LICENSING.md de l'éditeur."
          },
          {
            q: "Bloks fonctionne-t-il sur mon téléphone ?",
            a: "Non. Les applications iPhone et Android s'associent à l'application de bureau, et le README indique que rien ne s'exécute sur le téléphone ; il affiche les agents de votre ordinateur et vous laisse répondre aux validations."
          },
          {
            q: "Où Bloks stocke-t-il mes données ?",
            a: "Selon l'éditeur, dans un dossier de votre propre ordinateur (`~/.bloks` pour l'espace de travail personnel), sous forme de simples fichiers JSON et Markdown, et le projet n'a aucun serveur conservant vos données. Ce que reçoit un moteur ou un connecteur que vous configurez relève des conditions de ce fournisseur."
          },
          {
            q: "Qui est derrière Bloks ?",
            a: "Le fichier LICENSE nomme Hamed Rahimi (copyright 2026) et le compte GitHub est hamedgitty. Ni la politique de confidentialité ni les conditions n’indiquent d’entreprise, d’adresse ou de pays."
          },
          {
            q: "Quelles langues Bloks prend-il en charge ?",
            a: "D'après le README, l'interface existe en anglais, espagnol, français, allemand, portugais du Brésil, japonais et chinois simplifié ; les agents répondent dans la langue dans laquelle vous leur écrivez, et quelques notifications du serveur restent en anglais."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "Page d'accueil officielle : description du produit, moteurs pris en charge dont Ollama et liens de téléchargement."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Tarifs de Bloks",
            description: "Les offres de l'éditeur et l'indication que l'application de bureau est gratuite, lues le 24 décembre 2026."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Politique de confidentialité de Bloks",
            description: "Traitement des données, tiers, mesure d'audience du site et contacts, texte daté par l'éditeur du 28 octobre 2026."
          },
          {
            url: "https://bloks.dev/terms",
            title: "Conditions de Bloks",
            description: "Conditions d'utilisation ; le droit applicable est indiqué comme le lieu d'établissement de l'exploitant, sans nommer de pays."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "Bloks sur GitHub",
            description: "Dépôt de référence : README avec sections installation, moteurs, confidentialité et sécurité, nombre d'étoiles et historique des versions."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Aperçu de la licence de Bloks",
            description: "Résumé en langage simple de FSL-1.1-MIT rédigé par l'éditeur."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Politique de sécurité de Bloks",
            description: "Le modèle de confiance de l'éditeur et les consignes de signalement."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Versions GitHub de Bloks",
            description: "Confirme la version 3.4.1, les installateurs par plateforme et l'historique des versions, lus le 24 décembre 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Local AI Directory](/fr/directory) : le catalogue complet des outils d'IA locale auquel appartient cet article, y compris la fiche de Bloks.",
          "[Avis sur MyAgents](/fr/power-local-llm/myagents-review) : un espace de travail d'agents de bureau qui planifie des tâches d'agents et les relie à des applications de messagerie.",
          "[Avis sur Goose](/fr/power-local-llm/goose-review) : un agent IA local d'abord, géré par la Linux Foundation, pour le code et l'automatisation.",
          "[Avis sur multica](/fr/power-local-llm/multica-review) : un espace de travail auto-hébergé pour assigner et réviser le travail d'agents de code."
        ]
      }
    },
    twitterDescription: "Écrivez à une équipe d’agents IA sur votre ordinateur et validez leurs demandes depuis votre téléphone. Installation, licence, alternatives.",
    originalSource: "https://bloks.dev"
  },
  es: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-es.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "Personas que ya pagan un plan de Claude Code, Codex o Gemini (o usan Ollama) y quieren una aplicación de escritorio gratuita para organizar varios agentes de IA, programar su trabajo y aprobar acciones desde el móvil, además de quienes comparan aplicaciones de agentes de escritorio",
    primaryTerm: "Bloks",
    title: "Reseña de Bloks: agentes de IA a los que escribir y aprobar",
    seoTitle: "Reseña de Bloks: aprueba agentes de IA desde el móvil",
    intro: "Bloks ([bloks.dev](https://bloks.dev), código fuente en [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)) es una aplicación de escritorio gratuita para macOS, Windows y Linux que, según su creador, es «un equipo de agentes de IA que vive en tu máquina». Se parece a una app de mensajería: cada agente es un contacto, cada sala es un chat de grupo y los agentes trabajan junto a tus archivos con un motor que tú eliges, como una suscripción a Claude Code, Codex o Gemini, una clave de API o un modelo local mediante Ollama. Esta reseña explica qué hace Bloks, cómo funcionan sus motores, salas y rutinas, qué dice el creador sobre privacidad y seguridad, su licencia FSL-1.1-MIT y sus precios, y cómo se compara con otras apps de agentes del directorio de PromptQuorum.",
    metaDescription: "Bloks es una app gratuita con agentes de IA como contactos y aprobaciones en el móvil. Motores, Ollama, licencia y alternativas.",
    readTime: "9 min de lectura",
    targetKeywords: [
      "reseña Bloks",
      "Bloks agentes de IA",
      "Bloks app de escritorio",
      "equipo de agentes de IA en tu equipo",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**Según su README, Bloks permite escribir a agentes de IA como a contactos y responder sus solicitudes de aprobación desde la pantalla bloqueada o el reloj.** La app de escritorio gratuita para macOS, Windows y Linux de [bloks.dev](https://bloks.dev) ejecuta cada agente con el motor que elijas: suscripción a Claude Code, Codex, Gemini CLI o Grok, una clave API o un modelo local mediante Ollama u otro host compatible con OpenAI. El creador afirma que conversaciones, memoria y archivos se quedan en tu equipo; la app no incluye modelos, así que el destino de tus prompts depende del motor. La versión actual es la 3.4.1, con licencia FSL-1.1-MIT.",
    quickAnswerTop: {
      es: {
        question: "¿Qué es Bloks y cuánto cuesta?",
        answer: "Bloks es una aplicación de escritorio que ejecuta varios agentes de IA en tu propio equipo y te permite hablar con ellos como con contactos de una app de mensajería. Según el creador, la app es gratuita, sin cuenta ni tarjeta; los planes de pago opcionales añaden acceso remoto, miembros de equipo, un modelo gestionado y alojamiento. Su código fuente es público en GitHub bajo la Functional Source License (FSL-1.1-MIT), que el creador describe como libre y de código abierto; el archivo de licencia prohíbe vender Bloks o algo sustancialmente similar y convierte cada versión a MIT dos años después de su lanzamiento. Según el README, puedes responder a sus solicitudes de aprobación desde el teléfono.",
        bullets: [
          "Licencia: FSL-1.1-MIT según el archivo LICENSE; cada versión pasa a MIT dos años después de su lanzamiento, según el LICENSING.md del creador",
          "El repositorio de GitHub tiene unas 366 estrellas; versión actual v3.4.1 (31 de diciembre de 2026), última actualización del repositorio el 31 de diciembre de 2026",
          "No incluye modelos: los agentes usan una suscripción a Claude Code, Codex, Gemini o Grok, una clave de API, OpenRouter o un modelo local mediante Ollama o un host compatible con OpenAI",
          "Según el creador, no hay ningún backend que guarde tus datos; las conversaciones, la memoria y los archivos se almacenan en tu equipo como simples archivos JSON y Markdown",
          "Las apps de iPhone y Android se emparejan con la app de escritorio; el creador afirma que en el móvil no se ejecuta nada"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "¿Qué es Bloks?",
        anchor: "what-is-bloks"
      },
      {
        label: "Cómo funciona Bloks: motores, salas y rutinas",
        anchor: "how-it-works"
      },
      {
        label: "Obtener Bloks",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Bloks",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Privacidad y seguridad",
        anchor: "bloks-privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Licencia y precios de Bloks",
        anchor: "bloks-pricing-license"
      },
      {
        label: "¿Para quién es Bloks?",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks frente a otras apps de agentes",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "Puntos clave: Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks es una aplicación de escritorio gratuita (FSL-1.1-MIT, código fuente en GitHub) que, según su creador, ejecuta un equipo de agentes de IA en tu propio equipo, y cada agente usa el motor que elijas: una suscripción en la nube, una clave de API o un modelo local mediante Ollama."
          },
          {
            type: "plain-terms",
            text: "Piensa en una app de mensajería cuyos contactos son agentes de IA: escribes a un agente o reúnes varios en una sala, trabajan en tus carpetas y preguntan antes de hacer algo que necesite tu aprobación. El creador dice que tus conversaciones, tu memoria y tus archivos permanecen en tu equipo, pero el modelo detrás de cada agente puede ser un servicio en la nube o uno local según el motor que elijas, así que revisa esa elección antes de usar material sensible."
          }
        ],
        items: [
          "Aplicación de escritorio gratuita para macOS, Windows y Linux, actualmente en la versión 3.4.1, última actualización del proyecto el 31 de diciembre de 2026; las apps de iPhone y Android se emparejan con ella",
          "Licencia FSL-1.1-MIT: el creador califica el proyecto de libre y de código abierto, y el archivo de licencia prohíbe vender Bloks o algo sustancialmente similar, con cada versión convirtiéndose en MIT tras dos años",
          "Motores según el README: Claude Code, Codex, Gemini CLI, Grok CLI y otros con tu propio plan, claves de API incluido OpenRouter, u Ollama y otros hosts compatibles con OpenAI como vLLM y LiteLLM en tu máquina",
          "Privacidad según el creador: ningún backend guarda tus datos, y las conversaciones, la memoria y los archivos permanecen en tu equipo; lo que recibe un motor depende del motor que configures",
          "Los planes de pago opcionales (acceso remoto, miembros de equipo, modelo gestionado, alojamiento) figuran en la página de precios del creador; la app en sí es gratuita y sin cuenta, según el creador"
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas prácticas propias. La reseña resume la web, el README y las notas de versión del creador, leídos el 1 de enero de 2027."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "¿Qué es Bloks?",
        content: "Bloks se describe como «un equipo de agentes de IA que vive en tu máquina» y como «agentes de IA personales que viven en tu máquina», según [bloks.dev](https://bloks.dev) y el [README de GitHub](https://github.com/hamedgitty/bloks). Es una aplicación de escritorio, no un ejecutor de modelos: cada agente es una sesión de un motor que ya tienes.",
        items: [
          "Idea central según el README: se parece a una app de mensajería, donde cada agente es un contacto, cada sala un chat de grupo y un agente líder puede coordinar a los demás, todo en tu propio equipo",
          "Plataformas: macOS (Apple Silicon e Intel), Windows y Linux para la app de escritorio; las apps de iPhone y Android son complementos que se emparejan con la app de escritorio, y el README afirma que en el móvil no se ejecuta nada",
          "Madurez: el repositorio se creó en agosto de 2026, tiene unas 366 estrellas en GitHub y está en la versión v3.4.1, con la última actualización del repositorio el 31 de diciembre de 2026",
          "Creador: el archivo LICENSE nombra a Hamed Rahimi (copyright 2026) y el sitio remite a la cuenta de GitHub hamedgitty; ni la política de privacidad ni las condiciones leídas el 24 de diciembre de 2026 indican nombre de empresa, dirección o país"
        ],
        note: "Esta reseña resume la documentación del propio creador; lee [Privacidad y seguridad](#bloks-privacy) más abajo antes de dar a un agente archivos sensibles."
      },
      features: {
        id: "how-it-works",
        title: "Cómo funciona Bloks: motores, salas y rutinas",
        content: "Según el [README](https://github.com/hamedgitty/bloks) y [bloks.dev](https://bloks.dev), las funciones de Bloks se agrupan así.",
        items: [
          "**Motores y motores de respaldo:** cada agente elige su propio motor, desde una CLI con suscripción (Claude Code, Codex, Gemini CLI, Grok CLI, Cursor, Cline, OpenCode y otros) hasta una clave de API (Gemini, Grok, Kimi, DeepSeek, Mistral, Llama, Groq u OpenRouter) u Ollama y cualquier host compatible con OpenAI; un agente puede tener un motor de respaldo que toma el relevo cuando el modelo principal alcanza un límite",
          "**Salas y un líder:** una sala es un chat de grupo para agentes; puedes designar un líder que reúne las respuestas de los demás y da un único resultado, y según el creador puede pedir más ayuda, pero nadie se añade sin tu consentimiento",
          "**Aprobaciones:** tú decides cuánto puede hacer un agente antes de preguntar, y según el README las tarjetas de aprobación bloquean hasta que respondes; las preguntas y aprobaciones pueden llegar a las apps de iPhone y Android",
          "**Rutinas y vigilancia:** un agente puede ejecutarse según un horario o vigilar una carpeta, una página web o un feed; el creador señala que las rutinas se ejecutan mientras Bloks está abierto y que se omiten las ejecuciones perdidas mientras el equipo está suspendido",
          "**Memoria legible:** cada agente guarda su memoria como simples archivos Markdown, incluido un MEMORY.md que puedes abrir y editar, en la carpeta del espacio de trabajo",
          "**Espacios de trabajo y personas:** los espacios de trabajo separados tienen cada uno sus agentes, memoria, claves y salas; con el plan de pago Bloks Team puedes invitar a miembros con roles y límites de gasto por persona",
          "**Conectores y MCP:** se puede contactar con los agentes por Telegram, Slack, Discord y correo electrónico, y según el README Bloks es en sí un servidor MCP que otras apps de IA pueden usar, y se pueden conectar servidores MCP a un agente"
        ],
        note: "La app muestra el uso y el coste por agente y por motor, y según el README puedes fijar un límite de gasto mensual en cualquier motor que funcione con tu propia clave de API."
      },
      getIt: {
        id: "get-it",
        title: "Obtener Bloks",
        content: "**Bloks se instala con un instalador descargado en los tres sistemas de escritorio**: un DMG en macOS, un EXE en Windows y un AppImage o paquete DEB en Linux, según los archivos de la versión v3.4.1 leídos el 24 de diciembre de 2026.",
        columns: [
          "Plataforma",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            Plataforma: "macOS (Apple Silicon o Intel)",
            "Cómo obtenerlo": "DMG desde [GitHub Releases](https://github.com/hamedgitty/bloks/releases) o [bloks.dev](https://bloks.dev)"
          },
          {
            Plataforma: "Windows",
            "Cómo obtenerlo": "Instalador EXE desde [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plataforma: "Linux",
            "Cómo obtenerlo": "AppImage o DEB desde [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plataforma: "iPhone / Android",
            "Cómo obtenerlo": "Apps complementarias: [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451), [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            Plataforma: "Código fuente",
            "Cómo obtenerlo": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "La versión actual es la **3.4.1** (publicada el 31 de diciembre de 2026, última actualización del repositorio el 31 de diciembre de 2026), según [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases). El README afirma que la compilación de macOS está firmada y notarizada, mientras que las de Windows y Linux no están firmadas, por lo que Windows SmartScreen avisa en el primer arranque."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Bloks",
        content: [
          "**El orden sigue el [README](https://github.com/hamedgitty/bloks).**"
        ],
        numberedItems: [
          "Descarga la app en [bloks.dev](https://bloks.dev) o en la [página de versiones](https://github.com/hamedgitty/bloks/releases).",
          "En el primer arranque conecta al menos un motor. Varios motores de línea de comandos se instalan con un botón en macOS y Linux.",
          "Para un modelo local, ejecuta Ollama; Bloks lo encuentra en el equipo o en `OLLAMA_HOST`.",
          "Crea un agente, elige su motor y define qué puede hacer sin preguntar.",
          "Opcional: pide un código de emparejamiento y conecta la app de iPhone o Android."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Una sala con líder.** Reúne varios agentes y deja que un líder combine sus respuestas en un resultado.",
          "**Rutinas y vigilantes.** Ejecuta un agente según un horario o haz que vigile una carpeta, una web o un feed.",
          "**Desde la terminal.** Con el servidor autoalojado, `bloks-server run Ada \"Review the open pull requests\"` le encarga un trabajo y muestra la respuesta."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "Privacidad y seguridad",
        content: "Bloks se describe como local primero: según su [política de privacidad](https://bloks.dev/privacy) y su README, las conversaciones, las claves, la memoria de los agentes y los archivos de trabajo permanecen en tu propio equipo y nunca se envían a Bloks.",
        items: [
          "Según la política de privacidad, borrar la carpeta `~/.bloks` elimina todo lo que Bloks sabe, y el README indica que el proyecto no tiene ningún backend que guarde tus datos",
          "Los mensajes van al motor y al proveedor que configures, bajo las condiciones de ese proveedor; el creador afirma que las solicitudes a Bloks AI, un modelo de pago opcional, pasan por su pasarela, donde conserva el número de solicitudes pero no su contenido",
          "La política de privacidad indica que el sitio bloks.dev usa Google Analytics 4 desde el 27 de octubre de 2026 y que las apps en sí no envían analítica",
          "El archivo [SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) afirma que los agentes pueden leer tus archivos, usar tus cuentas con sesión iniciada y controlar un ordenador, y según el README las tarjetas de aprobación bloquean hasta que respondes y el servidor local solo escucha en loopback salvo que actives el acceso desde el móvil",
          "El README cita las claves guardadas en un archivo de permisos restringidos en lugar del llavero del sistema como su principal punto de seguridad aún abierto",
          "Como Bloks procesa lo que escribes y los archivos que leen tus agentes, comprueba el consentimiento y las normas de protección de datos aplicables antes de pasar por él mensajes, grabaciones o datos personales de otras personas; esto no es asesoramiento jurídico"
        ],
        note: "Ni la política de privacidad ni las condiciones leídas el 24 de diciembre de 2026 indican nombre de empresa, dirección o país; las condiciones solo se refieren a «el lugar de establecimiento del operador»."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dar por local cada agente.** Solo Ollama o un servidor compatible con OpenAI propio mantienen la inferencia en tu equipo.",
          "**Esperar rutinas con la app cerrada.** Según el creador, las ejecuciones perdidas mientras el equipo duerme se omiten.",
          "**Un endpoint propio sin herramientas.** Solo chatea hasta que actives «This model can use tools».",
          "**Sorprenderse con SmartScreen.** Las compilaciones de Windows y Linux no están firmadas; la de macOS está firmada y notarizada.",
          "**Quedarse en una versión antigua.** Según las notas de la 3.4.1, los agentes solo saben que un campo de contraseña o tarjeta está relleno, nunca su contenido; actualiza."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Licencia y precios de Bloks",
        content: "Según el creador, la aplicación de escritorio Bloks es gratuita, sin cuenta ni tarjeta. Existen planes de pago opcionales; consulta la [página de precios](https://bloks.dev/pricing) para las condiciones actuales.",
        items: [
          "Licencia: Functional Source License 1.1 con licencia MIT futura (FSL-1.1-MIT), según el archivo [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE); la API de GitHub la muestra como «Other» porque no es una licencia detectada por SPDX",
          "Según el [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md) del creador: se permite el uso interno en empresas de cualquier tamaño, puedes leer, bifurcar y modificar el código, pero no vender Bloks ni algo sustancialmente similar; cada versión pasa a MIT dos años después de su lanzamiento",
          "El sitio del creador llama a Bloks «libre y de código abierto»; por la restricción anterior, esta página nombra la licencia en lugar de llamarla código abierto sin más.",
          "Los planes de pago opcionales añaden, según la página de precios, acceso remoto desde cualquier lugar, miembros de equipo, un modelo de IA gestionado (Bloks AI) y alojamiento privado; Claude Code siempre se ejecuta con tu propio plan o clave de Claude",
          "Ejecutar los agentes sigue costando lo que cueste tu suscripción o clave de API, al margen de Bloks"
        ],
        note: "Los precios de los planes opcionales están en la página de precios del creador y pueden cambiar; no se repiten aquí."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "¿Para quién es Bloks?",
        content: "Bloks encaja mejor si ya usas una CLI de agentes o una API y quieres una app que organice varios agentes, en lugar de un único modelo local autónomo.",
        subsections: [
          {
            title: "Usa Bloks si",
            list: [
              "Ya pagas Claude Code, Codex, Gemini o Grok, o usas Ollama, y quieres varios agentes en una sola app de escritorio",
              "Te gusta la idea de agentes como contactos y salas con un agente líder, con aprobaciones que puedes responder desde el móvil",
              "Quieres rutinas y vigilancia que mantengan a los agentes trabajando según un horario mientras la app está abierta",
              "Prefieres una app cuyo creador dice que las conversaciones, la memoria y los archivos permanecen en tu propio equipo",
              "Quieres la opción de un modelo local mediante Ollama para algunos agentes y un motor en la nube para otros"
            ]
          },
          {
            title: "Espera, o busca otra opción, si",
            list: [
              "Necesitas que cada prompt permanezca en tu hardware: la mayoría de los motores listados llaman a un servicio en la nube, y solo la vía de Ollama o de un host autoalojado mantiene la inferencia en local",
              "Necesitas una empresa con nombre, dirección y jurisdicción detrás del producto; la política de privacidad y las condiciones no indican ninguna",
              "Necesitas condiciones MIT o Apache-2.0 sencillas desde el primer día: FSL-1.1-MIT prohíbe vender Bloks o algo sustancialmente similar",
              "Quieres una auditoría de seguridad independiente antes de dejar que los agentes toquen archivos y cuentas; las páginas leídas no citan ninguna"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks frente a otras apps de agentes",
        content: "Bloks es una de varias herramientas de escritorio para trabajar con agentes de IA; el catálogo completo está en el [directorio de IA local](/es/directory).",
        items: [
          "**[MyAgents](https://myagents.io)**: un espacio de trabajo de escritorio para macOS y Windows bajo Apache-2.0 que programa tareas de agentes; su documentación no mostraba una vía para modelos locales, mientras que Bloks menciona Ollama y hosts compatibles con OpenAI en su README. Consulta la [reseña de MyAgents](/es/power-local-llm/myagents-review).",
          "**[Goose](https://goose-docs.ai)**: un agente Apache-2.0 para programación, automatización y flujos de trabajo, descrito por su creador como local primero y gobernado por la Linux Foundation; según su README, Bloks añade salas con agente líder y aprobaciones desde el móvil, pero está bajo FSL-1.1-MIT y no nombra ninguna organización. Consulta la [reseña de Goose](/es/power-local-llm/goose-review).",
          "**[multica](https://multica.ai)**: un espacio de trabajo autoalojado para asignar, seguir y revisar el trabajo de agentes de programación como Claude Code y Cursor, bajo una licencia de código disponible; Bloks es una app de escritorio con interfaz de tipo mensajería y emparejamiento opcional del móvil. Consulta la [reseña de multica](/es/power-local-llm/multica-review)."
        ],
        note: "Esta lista no es exhaustiva; el [Local AI Directory](/es/directory) contiene el catálogo completo y actualizado con regularidad, incluida la ficha propia de Bloks."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Bloks ejecuta modelos de IA en local?",
            a: "Bloks en sí no incluye modelos. Según su README, cada agente usa un motor que tú eliges: Ollama y los hosts compatibles con OpenAI como vLLM o LiteLLM pueden ejecutar modelos en tu máquina, mientras que Claude Code, Codex, Gemini CLI, las claves de API y OpenRouter llaman a servicios en la nube con tu propio plan o clave. Que un agente sea local depende, por tanto, de tu elección."
          },
          {
            q: "¿Bloks es gratis?",
            a: "Según el creador, sí: la app de escritorio es gratuita, sin cuenta ni tarjeta, y los planes de pago opcionales añaden acceso remoto, miembros de equipo, un modelo gestionado y alojamiento. Los precios actuales de los planes están en la [página de precios](https://bloks.dev/pricing) del creador."
          },
          {
            q: "¿Bloks es de código abierto?",
            a: "El creador lo llama libre y de código abierto y publica el código en GitHub. La licencia es FSL-1.1-MIT, que prohíbe vender Bloks o algo sustancialmente similar y convierte cada versión a MIT dos años después de su lanzamiento, según el LICENSING.md del creador."
          },
          {
            q: "¿Bloks funciona en mi móvil?",
            a: "No. Las apps de iPhone y Android se emparejan con la app de escritorio, y el README afirma que en el móvil no se ejecuta nada; el móvil muestra los agentes de tu equipo y te deja responder a las aprobaciones."
          },
          {
            q: "¿Dónde guarda Bloks mis datos?",
            a: "Según el creador, en una carpeta de tu propio equipo (`~/.bloks` para el espacio de trabajo personal), como simples archivos JSON y Markdown, y el proyecto no tiene ningún backend que guarde tus datos. Lo que recibe un motor o conector que configures se rige por las condiciones de ese proveedor."
          },
          {
            q: "¿Quién está detrás de Bloks?",
            a: "El archivo LICENSE nombra a Hamed Rahimi (copyright 2026) y la cuenta de GitHub es hamedgitty. Ni la política de privacidad ni las condiciones indican empresa, dirección o país."
          },
          {
            q: "¿Qué idiomas admite Bloks?",
            a: "Según el README, la interfaz está disponible en inglés, español, francés, alemán, portugués de Brasil, japonés y chino simplificado; los agentes responden en el idioma en que les escribas, y algunos avisos del servidor siguen en inglés."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "Página de inicio oficial: descripción del producto, motores admitidos incluido Ollama y enlaces de descarga."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Precios de Bloks",
            description: "Los planes del creador y la afirmación de que la app de escritorio es gratuita, leídos el 24 de diciembre de 2026."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Política de privacidad de Bloks",
            description: "Tratamiento de datos, terceros, analítica del sitio y contactos, texto fechado por el creador el 28 de octubre de 2026."
          },
          {
            url: "https://bloks.dev/terms",
            title: "Condiciones de Bloks",
            description: "Condiciones del servicio; la ley aplicable se indica como el lugar de establecimiento del operador, sin nombrar ningún país."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "Bloks en GitHub",
            description: "Repositorio canónico: README con secciones de instalación, motores, privacidad y seguridad, número de estrellas e historial de versiones."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Resumen de licencia de Bloks",
            description: "Resumen en lenguaje sencillo de FSL-1.1-MIT redactado por el creador."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Política de seguridad de Bloks",
            description: "El modelo de confianza del creador y las instrucciones para informar de vulnerabilidades."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Versiones de Bloks en GitHub",
            description: "Confirma la versión 3.4.1, los instaladores por plataforma y el historial de versiones, leídos el 24 de diciembre de 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Local AI Directory](/es/directory): el catálogo completo de herramientas de IA local al que pertenece este artículo, incluida la ficha de Bloks.",
          "[Reseña de MyAgents](/es/power-local-llm/myagents-review): un espacio de trabajo de agentes de escritorio que programa tareas de agentes y los conecta con apps de mensajería.",
          "[Reseña de Goose](/es/power-local-llm/goose-review): un agente de IA local primero, gobernado por la Linux Foundation, para programación y automatización.",
          "[Reseña de multica](/es/power-local-llm/multica-review): un espacio de trabajo autoalojado para asignar y revisar el trabajo de agentes de programación."
        ]
      }
    },
    twitterDescription: "Escribe a un equipo de agentes de IA en tu ordenador y responde sus solicitudes de aprobación desde el móvil. Instalación, licencia y alternativas.",
    originalSource: "https://bloks.dev"
  },
  ja: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-ja.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "Claude Code・Codex・Geminiのプランをすでに契約している（またはOllamaを使っている）人で、複数のAIエージェントを整理し、作業をスケジュールし、スマートフォンから操作を承認できる無料のデスクトップアプリを探している人、およびデスクトップ型エージェントアプリを比較している人",
    primaryTerm: "Bloks",
    title: "Bloksレビュー：AIエージェントに連絡し、スマホで承認",
    seoTitle: "Bloksレビュー：スマホで承認するAIエージェント",
    intro: "Bloks（[bloks.dev](https://bloks.dev)、ソースコードは[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)）は、macOS・Windows・Linux向けの無料デスクトップアプリで、開発元によれば「あなたのマシン上で動くAIエージェントのチーム」です。メッセージアプリのような見た目で、各エージェントは連絡先、各ルームはグループチャットにあたり、エージェントはClaude Code・Codex・Geminiのサブスクリプション、APIキー、Ollama経由のローカルモデルなど、選んだエンジンでファイルのそばで作業します。このレビューでは、Bloksができること、エンジン・ルーム・ルーティンの仕組み、プライバシーとセキュリティに関する開発元の説明、FSL-1.1-MITライセンスと料金、PromptQuorumディレクトリ内の他のエージェントアプリとの比較を扱います。以下はすべて開発元のドキュメントとGitHubリポジトリに基づきます。",
    metaDescription: "Bloksは、AIエージェントを連絡先のように扱い、スマホで承認できる無料デスクトップアプリです。エンジン、Ollama、ライセンス、代替候補を解説します。",
    readTime: "9分で読める",
    targetKeywords: [
      "Bloks レビュー",
      "Bloks AIエージェント",
      "Bloks デスクトップアプリ",
      "自分のPCで動くAIエージェントのチーム",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**READMEによると、BloksではAIエージェントに連絡先のようにメッセージを送り、承認依頼にはロック画面や手首から返答できます。** [bloks.dev](https://bloks.dev)で配布されるmacOS・Windows・Linux向けの無料デスクトップアプリで、エージェントごとにエンジンを選びます。Claude Code、Codex、Gemini CLI、Grokのサブスクリプション、APIキー、またはOllamaなどのOpenAI互換ホスト経由のローカルモデルです。開発元は会話・記憶・ファイルが手元に残るとしています。アプリにモデルは同梱されないため、プロンプトの送り先はエンジン次第です。現行版は3.4.1、ライセンスはFSL-1.1-MITです。",
    quickAnswerTop: {
      ja: {
        question: "Bloksとは何で、いくらかかりますか？",
        answer: "Bloksは、自分のパソコン上で複数のAIエージェントを動かし、メッセージアプリの連絡先のように話しかけられるデスクトップアプリです。開発元によれば、アプリは無料でアカウントもカードも不要で、任意の有料プランではリモートアクセス、チームメンバー、マネージドモデル、ホスティングが追加されます。ソースコードはFunctional Source License（FSL-1.1-MIT）でGitHubに公開されており、開発元は「無料でオープンソース」と説明しています。ライセンスファイルはBloksまたは実質的に類似したものの販売を禁じ、各リリースは公開の2年後にMITへ移行します。READMEによると、承認リクエストにはスマートフォンから回答できます。",
        bullets: [
          "ライセンス：LICENSEファイルによればFSL-1.1-MIT。開発元のLICENSING.mdによれば、各バージョンは公開から2年後にMITになる",
          "GitHubリポジトリのスター数は約366、最新リリースはv3.4.1（2026年12月31日）、リポジトリの最終更新は2026年12月31日",
          "モデルは同梱せず、エージェントはClaude Code・Codex・Gemini・Grokのサブスクリプション、APIキー、OpenRouter、OllamaまたはOpenAI互換ホスト経由のローカルモデルを使う",
          "開発元によれば、データを保持するバックエンドはなく、会話・メモリ・ファイルは自分のパソコンにプレーンなJSONとMarkdownで保存される",
          "iPhoneとAndroidのアプリはデスクトップアプリとペアリングして使い、開発元はスマートフォン上では何も動かないと述べている"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Bloksとは",
        anchor: "what-is-bloks"
      },
      {
        label: "Bloksの仕組み：エンジン、ルーム、ルーティン",
        anchor: "how-it-works"
      },
      {
        label: "Bloksを入手する",
        anchor: "get-it"
      },
      {
        label: "Bloksの導入手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "プライバシーとセキュリティ",
        anchor: "bloks-privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "Bloksのライセンスと料金",
        anchor: "bloks-pricing-license"
      },
      {
        label: "Bloksはどんな人に向いているか",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloksと他のエージェントアプリの比較",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "重要ポイント：Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloksは、開発元によれば自分のパソコン上でAIエージェントのチームを動かす無料のデスクトップアプリ（FSL-1.1-MIT、ソースはGitHub）で、各エージェントはクラウドのサブスクリプション、APIキー、Ollama経由のローカルモデルなど、選んだエンジンを使います。"
          },
          {
            type: "plain-terms",
            text: "AIエージェントが連絡先になっているメッセージアプリを想像してください。1つのエージェントにメッセージを送ることも、複数をルームに集めることもでき、エージェントはフォルダ内で作業し、承認が必要な操作の前に確認を求めます。開発元は、会話・メモリ・ファイルは自分のパソコンに残ると述べていますが、各エージェントの裏にあるモデルは、選んだエンジンによってクラウドサービスの場合もローカルの場合もあります。機密性の高い内容を扱う前に、この選択を確認してください。"
          }
        ],
        items: [
          "macOS・Windows・Linux向けの無料デスクトップアプリ。現在のバージョンは3.4.1で、プロジェクトの最終更新は2026年12月31日。iPhoneとAndroidのアプリはペアリングして使う",
          "ライセンスはFSL-1.1-MIT。開発元は「無料でオープンソース」と呼び、ライセンスファイルはBloksまたは実質的に類似したものの販売を禁じ、各リリースは2年後にMITになる",
          "READMEによるエンジン：自分のプランでのClaude Code・Codex・Gemini CLI・Grok CLIなど、OpenRouterを含むAPIキー、または自分のマシン上のOllamaやvLLM・LiteLLMなどのOpenAI互換ホスト",
          "開発元によるプライバシー：データを保持するバックエンドはなく、会話・メモリ・ファイルは自分のパソコンに残る。エンジンが受け取る内容は、設定したエンジンによって決まる",
          "任意の有料プラン（リモートアクセス、チームメンバー、マネージドモデル、ホスティング）は開発元の料金ページに掲載されている。アプリ自体は、開発元によれば無料でアカウント不要"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では使用していません。開発元の公式サイト、README、リリースノートを2027年1月1日に確認してまとめています。"
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "Bloksとは",
        content: "Bloksは、[bloks.dev](https://bloks.dev)と[GitHubのREADME](https://github.com/hamedgitty/bloks)によれば、自らを「あなたのマシン上で動くAIエージェントのチーム」「あなたのマシン上で動く個人用AIエージェント」と説明しています。モデルの実行ツールではなくデスクトップアプリで、各エージェントはすでに持っているエンジンのセッションです。",
        items: [
          "READMEによる基本の考え方：メッセージアプリのような見た目で、各エージェントが連絡先、各ルームがグループチャットにあたり、リードエージェントが他のエージェントをまとめられる。すべて自分のパソコン上で動く",
          "対応環境：デスクトップアプリはmacOS（Apple siliconとIntel）、Windows、Linux。iPhoneとAndroidのアプリはデスクトップアプリとペアリングするコンパニオンで、READMEはスマートフォン上では何も動かないと述べている",
          "成熟度：リポジトリは2026年8月に作成され、GitHubのスター数は約366、リリースはv3.4.1で、リポジトリの最終更新は2026年12月31日",
          "開発元：LICENSEファイルにはHamed Rahimi（著作権2026）の名前があり、サイトはGitHubアカウントhamedgittyを挙げている。2026年12月24日に確認したプライバシーポリシーと利用規約には、会社名・住所・国の記載がない"
        ],
        note: "このレビューは開発元自身のドキュメントを要約したものです。エージェントに機密ファイルを扱わせる前に、下の[プライバシーとセキュリティ](#bloks-privacy)をご覧ください。"
      },
      features: {
        id: "how-it-works",
        title: "Bloksの仕組み：エンジン、ルーム、ルーティン",
        content: "[README](https://github.com/hamedgitty/bloks)と[bloks.dev](https://bloks.dev)によれば、Bloksの機能は次のグループに分かれます。",
        items: [
          "**エンジンとバックアップ：** 各エージェントが自分のエンジンを選べます。サブスクリプション型のCLI（Claude Code、Codex、Gemini CLI、Grok CLI、Cursor、Cline、OpenCodeなど）、APIキー（Gemini、Grok、Kimi、DeepSeek、Mistral、Llama、Groq、OpenRouter）、Ollamaや任意のOpenAI互換ホストがあります。エージェントにはバックアップ用エンジンを設定でき、メインのモデルが上限に達したときに引き継ぎます",
          "**ルームとリード：** ルームはエージェント用のグループチャットです。他のエージェントの回答を集めて1つの結果にまとめるリードを指定でき、開発元によれば、リードは追加の助けを求められますが、あなたの同意なしには誰も追加されません",
          "**承認：** エージェントが確認を求めるまでに何をしてよいかを設定でき、READMEによれば承認カードは答えるまで処理を止めます。質問と承認はiPhoneとAndroidのアプリにも届きます",
          "**ルーティンとウォッチャー：** エージェントはスケジュールで動くほか、フォルダ、Webページ、フィードを監視できます。開発元によれば、ルーティンはBloksが開いている間に動作し、パソコンがスリープ中に逃した実行はスキップされます",
          "**読めるメモリ：** 各エージェントは、メモリをワークスペースのフォルダ内にプレーンなMarkdownファイルとして保存します。開いて編集できるMEMORY.mdも含まれます",
          "**ワークスペースと人：** 別々のワークスペースごとに、エージェント、メモリ、キー、ルームが独立します。有料のBloks Teamプランでは、役割と1人あたりの利用上限を付けてメンバーを招待できます",
          "**コネクタとMCP：** エージェントにはTelegram、Slack、Discord、メールから連絡でき、READMEによればBloks自体が他のAIアプリから使えるMCPサーバーで、エージェントにMCPサーバーを接続することもできます"
        ],
        note: "エージェントとエンジンごとの使用量とコストはアプリ内に表示され、READMEによれば、自分のAPIキーで動くエンジンには月ごとの利用上限を設定できます。"
      },
      getIt: {
        id: "get-it",
        title: "Bloksを入手する",
        content: "**Bloksは、3つのデスクトップOSのすべてでダウンロードしたインストーラーで導入できます。** macOSはDMG、WindowsはEXE、LinuxはAppImageまたはDEBパッケージで、2026年12月24日に確認したv3.4.1のリリースアセットによります。",
        columns: [
          "プラットフォーム",
          "入手方法"
        ],
        rows: [
          {
            "プラットフォーム": "macOS（Apple siliconまたはIntel）",
            "入手方法": "[GitHub Releases](https://github.com/hamedgitty/bloks/releases)または[bloks.dev](https://bloks.dev)のDMG"
          },
          {
            "プラットフォーム": "Windows",
            "入手方法": "[GitHub Releases](https://github.com/hamedgitty/bloks/releases)のEXEインストーラー"
          },
          {
            "プラットフォーム": "Linux",
            "入手方法": "[GitHub Releases](https://github.com/hamedgitty/bloks/releases)のAppImageまたはDEB"
          },
          {
            "プラットフォーム": "iPhone / Android",
            "入手方法": "コンパニオンアプリ：[App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451)、[Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            "プラットフォーム": "ソースコード",
            "入手方法": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "現在のバージョンは**3.4.1**（2026年12月31日公開、リポジトリの最終更新は2026年12月31日）で、[github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases)によります。READMEによれば、macOS版は署名と公証済みで、WindowsとLinux版は未署名のため、Windowsでは初回起動時にSmartScreenが警告を出します。"
      },
      setup: {
        id: "setup",
        title: "Bloksの導入手順",
        content: [
          "**順序は[README](https://github.com/hamedgitty/bloks)に沿っています。**"
        ],
        numberedItems: [
          "[bloks.dev](https://bloks.dev)または[リリースページ](https://github.com/hamedgitty/bloks/releases)からアプリを入手します。",
          "初回の確認画面でエンジンを少なくとも一つ接続します。macOSとLinuxでは、いくつかのCLIエンジンをボタン一つで導入できます。",
          "ローカルモデルを使う場合はOllamaを起動します。Bloksは端末内または`OLLAMA_HOST`の指定先を検出します。",
          "エージェントを作成し、エンジンと、確認なしで実行できる範囲を設定します。",
          "任意：ペアリングコードを発行してiPhoneかAndroidアプリを接続します。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**リーダーのいるルーム。** 複数のエージェントを一つのルームに入れ、リーダーに回答を一つにまとめさせます。",
          "**定期実行と監視。** スケジュールで実行したり、フォルダー、ウェブページ、フィードを監視させたりします。",
          "**ターミナルから。** 自前サーバーでは`bloks-server run Ada \"Review the open pull requests\"`で作業を渡し、回答を表示します。"
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "プライバシーとセキュリティ",
        content: "Bloksは自らをローカルファーストと説明しています。[プライバシーポリシー](https://bloks.dev/privacy)とREADMEによれば、会話、キー、エージェントのメモリ、作業ファイルは自分のパソコンに残り、Bloksには送信されません。",
        items: [
          "プライバシーポリシーによれば、`~/.bloks`フォルダを削除するとBloksが把握しているすべてが消え、READMEはデータを保持するバックエンドがないと述べています",
          "メッセージは、設定したエンジンとプロバイダーに、そのプロバイダーの規約に従って送られます。開発元によれば、任意の有料モデルであるBloks AIへのリクエストは同社のゲートウェイを通り、リクエスト数は記録されますが内容は記録されません",
          "プライバシーポリシーによれば、Webサイトbloks.devは2026年10月27日からGoogle Analytics 4を使用しており、アプリ自体は分析データを送信しません",
          "[SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md)は、エージェントがファイルを読み、ログイン済みアカウントを使い、コンピューターを操作できると明記しています。READMEによれば、承認カードは答えるまで処理を止め、ローカルサーバーはスマートフォンからのアクセスを有効にしない限りループバックのみで待ち受けます",
          "READMEは、キーをシステムのキーチェーンではなくアクセス権を制限したファイルに保存していることを、未解決のセキュリティ課題の筆頭に挙げています",
          "Bloksは入力した内容とエージェントが読むファイルを扱うため、他の人のメッセージ、録音、個人データを通す前に、同意と適用されるデータ保護の規則を確認してください。これは法的助言ではありません"
        ],
        note: "2026年12月24日に確認したプライバシーポリシーと利用規約には、会社名・住所・国の記載がありません。利用規約が触れているのは「運営者の所在地」のみです。"
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**すべてのエージェントがローカルだと思い込む。** 推論が手元で完結するのは、Ollamaか自前のOpenAI互換サーバーの場合だけです。",
          "**アプリを閉じても定期実行されると期待する。** 開発元によると、スリープ中に逃した実行はスキップされます。",
          "**独自エンドポイントでツールが使えない。** 「This model can use tools」をオンにするまではチャットのみです。",
          "**SmartScreenに驚く。** Windows版とLinux版は未署名で、macOS版は署名と公証済みです。",
          "**古い版のまま使う。** 3.4.1のリリースノートによると、エージェントにはパスワード欄やカード欄が入力済みであることだけが伝わり、内容は伝わりません。更新してください。"
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Bloksのライセンスと料金",
        content: "開発元によれば、Bloksのデスクトップアプリは無料で、アカウントもカードも不要です。任意の有料プランがあります。最新の条件は[料金ページ](https://bloks.dev/pricing)をご覧ください。",
        items: [
          "ライセンス：[LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE)ファイルによれば、MIT将来ライセンス付きのFunctional Source License 1.1（FSL-1.1-MIT）です。SPDXが検出するライセンスではないため、GitHub APIでは「Other」と表示されます",
          "開発元の[LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md)によれば、企業規模を問わず社内利用は認められ、ソースの閲覧、フォーク、修正もできますが、Bloksまたは実質的に類似したものを販売することはできません。各バージョンは公開から2年後にMITに移行します",
          "開発元のサイトはBloksを「無料でオープンソース」と呼んでいます。上記の制限があるため、このページは単純なオープンソースとは呼ばず、ライセンス名を記載します。",
          "料金ページによれば、任意の有料プランでは、どこからでもアクセスできるリモートアクセス、チームメンバー、マネージドAIモデル（Bloks AI）、プライベートホスティングが追加されます。Claude Codeは常に自分のClaudeプランまたはキーで動きます",
          "エージェントの実行には、Bloksとは別に、選んだサブスクリプションやAPIキーの費用がかかります"
        ],
        note: "任意プランの価格は開発元の料金ページに掲載されており、変更される場合があるため、ここには記載しません。"
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "Bloksはどんな人に向いているか",
        content: "すでにエージェントのCLIやAPIを使っていて、単体で完結するローカルモデルではなく、複数のエージェントを整理するアプリがほしい人に向いています。",
        subsections: [
          {
            title: "Bloksが向いている人",
            list: [
              "Claude Code、Codex、Gemini、Grokをすでに契約している、またはOllamaを使っていて、複数のエージェントを1つのデスクトップアプリで扱いたい",
              "エージェントを連絡先とルームで管理し、リードエージェントを置く考え方が好きで、承認にスマートフォンから答えたい",
              "アプリを開いている間、スケジュールでエージェントを働かせるルーティンやウォッチャーがほしい",
              "開発元が会話・メモリ・ファイルは自分のパソコンに残ると述べているアプリを選びたい",
              "一部のエージェントにはOllama経由のローカルモデルを、他にはクラウドのエンジンを使い分けたい"
            ]
          },
          {
            title: "待つか、他を探したほうがよい人",
            list: [
              "すべてのプロンプトを自分のハードウェア内にとどめたい：掲載されているエンジンの多くはクラウドサービスを呼び出し、推論をローカルにできるのはOllamaまたは自分で運用するホストの場合だけです",
              "製品の背後にある会社名、住所、管轄が必要：プライバシーポリシーと利用規約には記載がありません",
              "最初から単純なMITまたはApache-2.0の条件が必要：FSL-1.1-MITはBloksまたは実質的に類似したものの販売を禁じています",
              "エージェントにファイルやアカウントを触らせる前に独立したセキュリティ監査がほしい：確認したページには監査の記載がありません"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloksと他のエージェントアプリの比較",
        content: "BloksはAIエージェントを動かすためのデスクトップツールの一つです。全一覧は[ローカルAIディレクトリ](/ja/directory)をご覧ください。",
        items: [
          "**[MyAgents](https://myagents.io)**：macOSとWindows向けのApache-2.0のデスクトップワークベンチで、エージェントのタスクをスケジュールします。そのドキュメントにはローカルモデルへの経路が見当たりませんでしたが、BloksはREADMEでOllamaとOpenAI互換ホストを挙げています。[MyAgentsレビュー](/ja/power-local-llm/myagents-review)をご覧ください。",
          "**[Goose](https://goose-docs.ai)**：コーディング、自動化、ワークフロー向けのApache-2.0のエージェントで、開発元はローカルファーストと説明し、Linux Foundationが運営しています。READMEによれば、Bloksはリードエージェント付きのルームとスマートフォンでの承認を加えていますが、ライセンスはFSL-1.1-MITで、運営組織の名前はありません。[Gooseレビュー](/ja/power-local-llm/goose-review)をご覧ください。",
          "**[multica](https://multica.ai)**：Claude CodeやCursorなどのコーディングエージェントの作業を割り当て・追跡・レビューする、ソース公開型ライセンスのセルフホスト型ワークスペースです。Bloksはメッセージ風のインターフェースを持つデスクトップアプリで、スマートフォンとのペアリングは任意です。[multicaレビュー](/ja/power-local-llm/multica-review)をご覧ください。"
        ],
        note: "これは網羅的な一覧ではありません。[Local AI Directory](/ja/directory)には、Bloks自身のディレクトリ項目を含む、定期的に更新される完全なカタログがあります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "BloksはAIモデルをローカルで実行しますか？",
            a: "Bloks自体はモデルを同梱していません。READMEによれば、各エージェントは選んだエンジンを使います。OllamaやvLLM・LiteLLMなどのOpenAI互換ホストは自分のマシンでモデルを実行でき、Claude Code、Codex、Gemini CLI、APIキー、OpenRouterは自分のプランやキーでクラウドサービスを呼び出します。そのため、エージェントがローカルかどうかは選択次第です。"
          },
          {
            q: "Bloksは無料ですか？",
            a: "開発元によれば、はい。デスクトップアプリは無料でアカウントもカードも不要で、任意の有料プランではリモートアクセス、チームメンバー、マネージドモデル、ホスティングが追加されます。現在のプラン価格は開発元の[料金ページ](https://bloks.dev/pricing)にあります。"
          },
          {
            q: "Bloksはオープンソースですか？",
            a: "開発元は「無料でオープンソース」と呼び、コードをGitHubで公開しています。ライセンスはFSL-1.1-MITで、開発元のLICENSING.mdによれば、Bloksまたは実質的に類似したものの販売を禁じ、各リリースを公開から2年後にMITへ移行させます。"
          },
          {
            q: "Bloksはスマートフォンで動きますか？",
            a: "いいえ。iPhoneとAndroidのアプリはデスクトップアプリとペアリングして使い、READMEはスマートフォン上では何も動かないと述べています。スマートフォンはパソコン上のエージェントを表示し、承認に答えるために使います。"
          },
          {
            q: "Bloksはデータをどこに保存しますか？",
            a: "開発元によれば、自分のパソコン上のフォルダ（個人用ワークスペースでは`~/.bloks`）にプレーンなJSONとMarkdownで保存され、データを保持するバックエンドはありません。設定したエンジンやコネクタが受け取る内容は、そのプロバイダーの規約に従います。"
          },
          {
            q: "Bloksは誰が作っていますか？",
            a: "LICENSEファイルにはHamed Rahimi（著作権2026）の名前があり、GitHubアカウントはhamedgittyです。プライバシーポリシーと利用規約には会社名、住所、国の記載がありません。"
          },
          {
            q: "Bloksは日本語に対応していますか？",
            a: "READMEによれば、インターフェースは英語、スペイン語、フランス語、ドイツ語、ブラジルポルトガル語、日本語、簡体字中国語で利用でき、日本語の画面で使えます。エージェントはあなたが書いた言語で答え、サーバーからの一部の通知は英語のままです。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "公式ホームページ：製品の説明、Ollamaを含む対応エンジン、ダウンロードリンク。"
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Bloksの料金",
            description: "開発元のプランと、デスクトップアプリが無料であるという記述。2026年12月24日に確認。"
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Bloksのプライバシーポリシー",
            description: "データの取り扱い、第三者、サイトの分析、連絡先。文面の日付は開発元表記で2026年10月28日。"
          },
          {
            url: "https://bloks.dev/terms",
            title: "Bloksの利用規約",
            description: "利用規約。準拠法は国名を示さず「運営者の所在地」の法とされている。"
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "GitHubのBloks",
            description: "公式リポジトリ：インストール、エンジン、プライバシー、セキュリティの各節を含むREADME、スター数、リリース履歴。"
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Bloksのライセンス概要",
            description: "開発元によるFSL-1.1-MITの平易な要約。"
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Bloksのセキュリティポリシー",
            description: "開発元の信頼モデルと報告方法。"
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "BloksのGitHubリリース",
            description: "バージョン3.4.1、プラットフォームごとのインストーラー、リリース履歴を確認。2026年12月24日に確認。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Local AI Directory](/ja/directory)：この記事が属するローカルAIツールの完全なカタログ。Bloksのディレクトリ項目を含みます。",
          "[MyAgentsレビュー](/ja/power-local-llm/myagents-review)：エージェントのタスクをスケジュールし、メッセージアプリにつなぐデスクトップのエージェントワークベンチ。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review)：コーディングと自動化のための、Linux Foundationが運営するローカルファーストのAIエージェント。",
          "[multicaレビュー](/ja/power-local-llm/multica-review)：コーディングエージェントの作業を割り当ててレビューするセルフホスト型ワークスペース。"
        ]
      }
    },
    twitterDescription: "手元のコンピューターのAIエージェントに連絡し、承認依頼はスマホから返答。導入、ライセンス、代替候補を紹介します。",
    originalSource: "https://bloks.dev"
  },
  zh: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-zh.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "已经订阅 Claude Code、Codex 或 Gemini 套餐（或使用 Ollama），想用一款免费桌面应用来组织多个 AI 智能体、安排它们的工作并在手机上批准操作的用户，以及正在比较桌面智能体应用的人",
    primaryTerm: "Bloks",
    title: "Bloks 评测：像发消息一样指挥 AI 代理，手机上审批",
    seoTitle: "Bloks 评测：用手机审批的 AI 代理应用",
    intro: "Bloks（[bloks.dev](https://bloks.dev)，源码见 [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)）是一款适用于 macOS、Windows 和 Linux 的免费桌面应用，据开发者介绍，它是“生活在你机器上的一支 AI 智能体团队”。它看起来像一个消息应用：每个智能体是一个联系人，每个房间是一个群聊，智能体用你选择的引擎在你的文件旁工作，例如 Claude Code、Codex 或 Gemini 订阅、API 密钥，或通过 Ollama 使用的本地模型。本评测涵盖 Bloks 的功能、引擎、房间和例行任务的工作方式、开发者关于隐私与安全的说明、FSL-1.1-MIT 许可证与定价，以及它与 PromptQuorum 目录中其他智能体应用的比较。",
    metaDescription: "Bloks 是一款免费桌面应用，把 AI 代理当作聊天联系人，并可在手机上审批。本文介绍引擎、Ollama、许可证和替代方案。",
    readTime: "阅读约9分钟",
    targetKeywords: [
      "Bloks 评测",
      "Bloks AI 智能体",
      "Bloks 桌面应用",
      "在自己电脑上运行 AI 智能体团队",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**据其 README，在 Bloks 中你可以像给联系人发消息一样指挥 AI 代理，并在锁屏或手表上回应它们的审批请求。** 这款面向 macOS、Windows 和 Linux 的免费桌面应用可从 [bloks.dev](https://bloks.dev) 获取，每个代理使用你指定的引擎：Claude Code、Codex、Gemini CLI 或 Grok 订阅、API 密钥，或通过 Ollama 等兼容 OpenAI 的主机运行的本地模型。开发者称对话、记忆和文件保存在你的电脑上；应用不自带模型，提示词发往何处取决于引擎。当前版本为 3.4.1，许可证为 FSL-1.1-MIT。",
    quickAnswerTop: {
      zh: {
        question: "Bloks 是什么，价格如何？",
        answer: "Bloks 是一款在你自己的电脑上运行多个 AI 智能体的桌面应用，你可以像和消息应用中的联系人一样与它们对话。据开发者介绍，该应用免费，无需账号或银行卡；可选的付费方案增加远程访问、团队成员、托管模型和托管服务。源码以 Functional Source License（FSL-1.1-MIT）在 GitHub 公开，开发者称其“免费且开源”；许可证文件禁止销售 Bloks 或本质上类似的产品，并在每个版本发布两年后转为 MIT。据 README，你可以在手机上回复它的审批请求。",
        bullets: [
          "许可证：据 LICENSE 文件为 FSL-1.1-MIT；据开发者的 LICENSING.md，每个版本在发布两年后转为 MIT",
          "GitHub 仓库约有 366 颗星，当前版本 v3.4.1（2026 年 12 月 31 日），仓库最近一次更新为 2026 年 12 月 31 日",
          "不附带模型：智能体使用 Claude Code、Codex、Gemini 或 Grok 订阅、API 密钥、OpenRouter，或通过 Ollama 或兼容 OpenAI 的主机使用的本地模型",
          "据开发者介绍，没有保存你数据的后端；对话、记忆和文件以普通 JSON 和 Markdown 文件存放在你自己的电脑上",
          "iPhone 和 Android 应用与桌面应用配对使用；开发者表示手机上不运行任何内容"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Bloks 是什么？",
        anchor: "what-is-bloks"
      },
      {
        label: "Bloks 如何工作：引擎、房间与例行任务",
        anchor: "how-it-works"
      },
      {
        label: "获取 Bloks",
        anchor: "get-it"
      },
      {
        label: "如何安装和设置 Bloks",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "隐私与安全",
        anchor: "bloks-privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "Bloks 许可证与定价",
        anchor: "bloks-pricing-license"
      },
      {
        label: "谁适合使用 Bloks？",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks 与其他智能体应用的比较",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "来源",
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
        title: "核心要点：Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks 是一款免费桌面应用（FSL-1.1-MIT，源码在 GitHub），据开发者介绍，它在你自己的电脑上运行一支 AI 智能体团队，每个智能体使用你选择的引擎：云订阅、API 密钥，或通过 Ollama 使用的本地模型。"
          },
          {
            type: "plain-terms",
            text: "可以把它想象成联系人都是 AI 智能体的消息应用：你可以给一个智能体发消息，也可以把几个智能体放进一个房间，它们在你的文件夹里工作，并在需要你批准的操作之前先询问。开发者表示你的对话、记忆和文件保留在你的电脑上，但每个智能体背后的模型可能是云服务，也可能是本地模型，取决于你选择的引擎，因此在处理敏感内容之前请先确认这一选择。"
          }
        ],
        items: [
          "适用于 macOS、Windows 和 Linux 的免费桌面应用，当前版本 3.4.1，项目最近一次更新为 2026 年 12 月 31 日；iPhone 和 Android 应用可与之配对",
          "许可证为 FSL-1.1-MIT：开发者称项目免费且开源，许可证文件禁止销售 Bloks 或本质上类似的产品，每个版本在两年后转为 MIT",
          "据 README，引擎包括：使用你自己套餐的 Claude Code、Codex、Gemini CLI、Grok CLI 等，包括 OpenRouter 在内的 API 密钥，或你机器上的 Ollama 及 vLLM、LiteLLM 等兼容 OpenAI 的主机",
          "据开发者介绍的隐私情况：没有后端保存你的数据，对话、记忆和文件保留在你的电脑上；引擎收到什么取决于你配置的引擎",
          "可选的付费方案（远程访问、团队成员、托管模型、托管服务）列在开发者的价格页面上；据开发者介绍，应用本身免费且无需账号"
        ],
        callouts: [
          {
            type: "note",
            text: "我们未实际上手使用。本文汇总开发者的官网、README 和发布说明（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "Bloks 是什么？",
        content: "据 [bloks.dev](https://bloks.dev) 和 [GitHub README](https://github.com/hamedgitty/bloks)，Bloks 自称是“生活在你机器上的一支 AI 智能体团队”，以及“生活在你机器上的个人 AI 智能体”。它是一款桌面应用，而不是模型运行器：每个智能体都是你已有引擎的一个会话。",
        items: [
          "据 README 的核心理念：它看起来像消息应用，每个智能体是联系人，每个房间是群聊，一个负责人智能体可以协调其他智能体，一切都在你自己的电脑上运行",
          "平台：桌面应用支持 macOS（Apple 芯片和 Intel）、Windows 和 Linux；iPhone 和 Android 应用是与桌面应用配对的配套应用，README 表示手机上不运行任何内容",
          "成熟度：仓库创建于 2026 年 8 月，约有 366 颗 GitHub 星，当前版本为 v3.4.1，仓库最近一次更新为 2026 年 12 月 31 日",
          "开发者：LICENSE 文件署名 Hamed Rahimi（版权 2026），网站指向 GitHub 账号 hamedgitty；2026 年 12 月 24 日查阅的隐私政策和条款中均未给出公司名称、地址或国家"
        ],
        note: "本评测概述的是开发者自己的文档；在让智能体处理敏感文件之前，请先阅读下文的[隐私与安全](#bloks-privacy)。"
      },
      features: {
        id: "how-it-works",
        title: "Bloks 如何工作：引擎、房间与例行任务",
        content: "据 [README](https://github.com/hamedgitty/bloks) 和 [bloks.dev](https://bloks.dev)，Bloks 的功能分为以下几组。",
        items: [
          "**引擎与备用引擎：** 每个智能体选择自己的引擎，可以是基于订阅的 CLI（Claude Code、Codex、Gemini CLI、Grok CLI、Cursor、Cline、OpenCode 等），也可以是 API 密钥（Gemini、Grok、Kimi、DeepSeek、Mistral、Llama、Groq 或 OpenRouter），或 Ollama 与任何兼容 OpenAI 的主机；智能体可以设置备用引擎，在主模型达到限额时接手",
          "**房间与负责人：** 房间是智能体的群聊；你可以指定一个负责人来汇总其他智能体的回答并给出一个结果，据开发者介绍，负责人可以请求更多协助，但未经你同意不会添加任何人",
          "**批准：** 你设定智能体在询问之前可以做多少事，据 README，批准卡片会一直阻塞到你回答；问题和批准请求可以送达 iPhone 和 Android 应用",
          "**例行任务与监视：** 智能体可以按计划运行，或监视文件夹、网页或订阅源；开发者指出，例行任务在 Bloks 打开期间运行，电脑休眠期间错过的运行会被跳过",
          "**可读的记忆：** 每个智能体以普通 Markdown 文件保存记忆，包括一个你可以打开和编辑的 MEMORY.md，存放在工作区文件夹中",
          "**工作区与人员：** 各个独立工作区拥有各自的智能体、记忆、密钥和房间；在付费的 Bloks Team 方案中，你可以邀请带有角色和每人支出上限的成员",
          "**连接器与 MCP：** 可以通过 Telegram、Slack、Discord 和电子邮件联系智能体，据 README，Bloks 本身就是一个其他 AI 应用可以使用的 MCP 服务器，也可以把 MCP 服务器接入智能体"
        ],
        note: "应用内会显示每个智能体和每个引擎的用量与成本，据 README，你可以为任何使用你自己 API 密钥的引擎设置每月支出上限。"
      },
      getIt: {
        id: "get-it",
        title: "获取 Bloks",
        content: "**Bloks 在全部三个桌面系统上都通过下载的安装程序安装**：macOS 为 DMG，Windows 为 EXE，Linux 为 AppImage 或 DEB 包，依据是 2026 年 12 月 24 日查阅的 v3.4.1 发布资源。",
        columns: [
          "平台",
          "获取方式"
        ],
        rows: [
          {
            "平台": "macOS（Apple 芯片或 Intel）",
            "获取方式": "来自 [GitHub Releases](https://github.com/hamedgitty/bloks/releases) 或 [bloks.dev](https://bloks.dev) 的 DMG"
          },
          {
            "平台": "Windows",
            "获取方式": "来自 [GitHub Releases](https://github.com/hamedgitty/bloks/releases) 的 EXE 安装程序"
          },
          {
            "平台": "Linux",
            "获取方式": "来自 [GitHub Releases](https://github.com/hamedgitty/bloks/releases) 的 AppImage 或 DEB"
          },
          {
            "平台": "iPhone / Android",
            "获取方式": "配套应用：[App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451)、[Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            "平台": "源码",
            "获取方式": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "当前版本为 **3.4.1**（2026 年 12 月 31 日发布，仓库最近一次更新为 2026 年 12 月 31 日），依据 [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases)。据 README，macOS 版本已签名并通过公证，而 Windows 和 Linux 版本未签名，因此 Windows SmartScreen 会在首次运行时发出警告。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 Bloks",
        content: [
          "**步骤依据 [README](https://github.com/hamedgitty/bloks)。**"
        ],
        numberedItems: [
          "从 [bloks.dev](https://bloks.dev) 或[发布页](https://github.com/hamedgitty/bloks/releases)下载应用。",
          "在首次启动检查中至少连接一个引擎。在 macOS 和 Linux 上，多个命令行引擎可一键安装。",
          "使用本地模型时启动 Ollama；Bloks 会在本机或 `OLLAMA_HOST` 指向处找到它。",
          "创建代理，选择引擎，并设定它无需询问即可执行的范围。",
          "可选：申请配对码，连接 iPhone 或 Android 应用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**带负责人的房间。** 把多个代理放进一个房间，由负责人把各自回答汇总成一个结果。",
          "**定时任务与监视。** 让代理按计划运行，或监视文件夹、网页或订阅源。",
          "**从终端调用。** 自托管服务器上，`bloks-server run Ada \"Review the open pull requests\"` 交办任务并打印答复。"
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "隐私与安全",
        content: "Bloks 自称本地优先：据其[隐私政策](https://bloks.dev/privacy)和 README，对话、密钥、智能体记忆和工作文件保留在你自己的电脑上，不会发送给 Bloks。",
        items: [
          "据隐私政策，删除 `~/.bloks` 文件夹会移除 Bloks 所知的全部内容，README 表示项目没有保存你数据的后端",
          "消息会发送给你配置的引擎和提供商，适用该提供商自己的条款；开发者表示，发往 Bloks AI（一种可选的付费模型）的请求会经过其网关，网关记录请求次数但不记录内容",
          "隐私政策称，bloks.dev 网站自 2026 年 10 月 27 日起使用 Google Analytics 4，应用本身不发送分析数据",
          "[SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) 明确指出，智能体可以读取你的文件、使用你已登录的账号并操作电脑；据 README，批准卡片会阻塞到你回答，且除非你开启手机访问，否则本地服务器只监听回环地址",
          "README 将密钥存放在受限权限的文件而非系统钥匙串中列为其最主要的未解决安全事项",
          "由于 Bloks 会处理你输入的内容和智能体读取的文件，在把他人的消息、录音或个人数据交给它处理之前，请先确认同意情况和适用的数据保护规定；这不构成法律意见"
        ],
        note: "2026 年 12 月 24 日查阅的隐私政策和条款中均未给出公司名称、地址或国家；条款只提到“运营方所在地”。"
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为每个代理都在本地运行。** 只有 Ollama 或自托管的兼容 OpenAI 服务器能让推理留在本机。",
          "**指望关掉应用后定时任务照跑。** 开发者称电脑休眠时错过的运行会被跳过。",
          "**自定义端点用不了工具。** 在打开 \"This model can use tools\" 之前只能聊天。",
          "**对 SmartScreen 感到意外。** Windows 和 Linux 版本未签名；macOS 版本已签名并公证。",
          "**停留在旧版本。** 3.4.1 发布说明称，代理只会得知密码或银行卡字段已填写，看不到内容；请更新。"
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Bloks 许可证与定价",
        content: "据开发者介绍，Bloks 桌面应用免费，无需账号或银行卡。另有可选的付费方案；最新条款请见[价格页面](https://bloks.dev/pricing)。",
        items: [
          "许可证：据 [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE) 文件，为带有 MIT 未来许可的 Functional Source License 1.1（FSL-1.1-MIT）；由于它不是 SPDX 能识别的许可证，GitHub API 显示为“Other”",
          "据开发者的 [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md)：允许任意规模的公司内部使用，你可以阅读、复刻和修改源码，但不能销售 Bloks 或本质上类似的产品；每个版本在发布两年后转为 MIT",
          "开发者网站称 Bloks“免费且开源”；由于上述限制，本页标注许可证名称，而不称其为普通开源。",
          "据价格页面，可选的付费方案增加随处访问的远程访问、团队成员、托管 AI 模型（Bloks AI）和私有托管；Claude Code 始终使用你自己的 Claude 套餐或密钥运行",
          "运行智能体仍需承担你所选订阅或 API 密钥在 Bloks 之外的费用"
        ],
        note: "可选方案的价格列在开发者的价格页面上，可能变动，此处不再重复。"
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "谁适合使用 Bloks？",
        content: "如果你已经在使用智能体 CLI 或 API，并想要一款能组织多个智能体的应用，而不是单个自包含的本地模型，Bloks 最为合适。",
        subsections: [
          {
            title: "适合使用 Bloks 的情况",
            list: [
              "你已订阅 Claude Code、Codex、Gemini 或 Grok，或在运行 Ollama，并希望在一款桌面应用中管理多个智能体",
              "你喜欢把智能体当作联系人和房间、并设置负责人智能体的思路，并希望在手机上回复批准请求",
              "你希望应用打开期间，例行任务和监视功能能按计划让智能体持续工作",
              "你更倾向于开发者表示对话、记忆和文件保留在你自己电脑上的应用",
              "你希望部分智能体通过 Ollama 使用本地模型，其他智能体使用云端引擎"
            ]
          },
          {
            title: "建议再等等或另寻他处的情况",
            list: [
              "你需要每条提示词都留在自己的硬件上：列出的大多数引擎会调用云服务，只有 Ollama 或自建主机这条路径才能让推理保持在本地",
              "你需要产品背后有明确的公司名称、地址和管辖地；隐私政策和条款均未给出",
              "你需要从一开始就是简单的 MIT 或 Apache-2.0 条款：FSL-1.1-MIT 禁止销售 Bloks 或本质上类似的产品",
              "你希望在让代理接触文件和账号之前先有独立的安全审计；所查页面未提及任何审计"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks 与其他智能体应用的比较",
        content: "Bloks 是围绕 AI 代理打造的桌面工具之一；完整目录见[本地 AI 目录](/zh/directory)。",
        items: [
          "**[MyAgents](https://myagents.io)**：适用于 macOS 和 Windows 的 Apache-2.0 桌面工作台，可安排代理任务；其文档中未见使用本地模型的途径，而 Bloks 在 README 中列出了 Ollama 和兼容 OpenAI 的主机。参见 [MyAgents 评测](/zh/power-local-llm/myagents-review)。",
          "**[Goose](https://goose-docs.ai)**：面向编程、自动化和工作流的 Apache-2.0 智能体，开发者称其为本地优先，并由 Linux 基金会管理；据其 README，Bloks 增加了带负责人智能体的房间和手机批准，但采用 FSL-1.1-MIT，且未指明任何组织。参见 [Goose 评测](/zh/power-local-llm/goose-review)。",
          "**[multica](https://multica.ai)**：自托管工作空间，用于分配、跟踪和审查 Claude Code、Cursor 等编程智能体的工作，采用源码可见的许可证；Bloks 是带有消息式界面的桌面应用，可选择与手机配对。参见 [multica 评测](/zh/power-local-llm/multica-review)。"
        ],
        note: "这不是详尽的列表；[Local AI Directory](/zh/directory) 收录了完整且定期更新的目录，包括 Bloks 自己的目录条目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Bloks 会在本地运行 AI 模型吗？",
            a: "Bloks 本身不附带模型。据其 README，每个智能体使用你选择的引擎：Ollama 以及 vLLM、LiteLLM 等兼容 OpenAI 的主机可以在你的机器上运行模型，而 Claude Code、Codex、Gemini CLI、API 密钥和 OpenRouter 则使用你自己的套餐或密钥调用云服务。因此，某个智能体是否本地运行取决于你的选择。"
          },
          {
            q: "Bloks 免费吗？",
            a: "据开发者介绍，是的：桌面应用免费，无需账号或银行卡，可选的付费方案增加远程访问、团队成员、托管模型和托管服务。当前方案价格见开发者的[价格页面](https://bloks.dev/pricing)。"
          },
          {
            q: "Bloks 是开源的吗？",
            a: "开发者称其免费且开源，并在 GitHub 公开代码。许可证为 FSL-1.1-MIT，据开发者的 LICENSING.md，它禁止销售 Bloks 或本质上类似的产品，并在每个版本发布两年后转为 MIT。"
          },
          {
            q: "Bloks 能在手机上运行吗？",
            a: "不能。iPhone 和 Android 应用与桌面应用配对使用，README 表示手机上不运行任何内容；手机用于显示你电脑上的智能体并让你回复批准请求。"
          },
          {
            q: "Bloks 把我的数据存放在哪里？",
            a: "据开发者介绍，存放在你自己电脑上的文件夹中（个人工作区为 `~/.bloks`），以普通 JSON 和 Markdown 文件保存，项目没有保存你数据的后端。你所配置的引擎或连接器收到什么，受该提供商条款约束。"
          },
          {
            q: "谁在开发 Bloks？",
            a: "LICENSE 文件署名 Hamed Rahimi（版权 2026），GitHub 账号为 hamedgitty。隐私政策和条款中均未列出公司名称、地址或国家。"
          },
          {
            q: "Bloks 支持哪些语言？",
            a: "据 README，界面提供英语、西班牙语、法语、德语、巴西葡萄牙语、日语和简体中文，可使用简体中文界面；智能体会用你书写的语言回答，服务器发出的少数通知仍为英文。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "官方主页：产品介绍、包括 Ollama 在内的受支持引擎以及下载链接。"
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Bloks 价格",
            description: "开发者的方案，以及桌面应用免费的说明，查阅于 2026 年 12 月 24 日。"
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Bloks 隐私政策",
            description: "数据处理、第三方、网站分析与联系方式，文本由开发者标注日期为 2026 年 10 月 28 日。"
          },
          {
            url: "https://bloks.dev/terms",
            title: "Bloks 条款",
            description: "服务条款；适用法律表述为运营方所在地的法律，未指明国家。"
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "GitHub 上的 Bloks",
            description: "官方仓库：包含安装、引擎、隐私和安全章节的 README、星标数和发布历史。"
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Bloks 许可证概述",
            description: "开发者撰写的 FSL-1.1-MIT 通俗摘要。"
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Bloks 安全政策",
            description: "开发者的信任模型和漏洞报告方式。"
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Bloks GitHub 发布页",
            description: "确认版本 3.4.1、各平台安装程序和发布历史，查阅于 2026 年 12 月 24 日。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Local AI Directory](/zh/directory)：本文所属的本地 AI 工具完整目录，包括 Bloks 的目录条目。",
          "[MyAgents 评测](/zh/power-local-llm/myagents-review)：可安排智能体任务并将智能体连接到消息应用的桌面智能体工作台。",
          "[Goose 评测](/zh/power-local-llm/goose-review)：由 Linux 基金会管理、面向编程和自动化的本地优先 AI 智能体。",
          "[multica 评测](/zh/power-local-llm/multica-review)：用于分配和审查编程智能体工作的自托管工作空间。"
        ]
      }
    },
    twitterDescription: "在自己的电脑上给一组 AI 代理发消息，用手机回应审批请求。安装、许可证与替代方案。",
    originalSource: "https://bloks.dev"
  },
  pt: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-pt.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "Pessoas que já pagam um plano do Claude Code, Codex ou Gemini (ou usam o Ollama) e querem um aplicativo de desktop gratuito para organizar vários agentes de IA, agendar o trabalho deles e aprovar ações pelo celular, além de quem compara aplicativos de agentes de desktop",
    primaryTerm: "Bloks",
    title: "Análise do Bloks: agentes de IA para conversar e aprovar",
    seoTitle: "Análise do Bloks: aprove agentes de IA pelo celular",
    intro: "O Bloks ([bloks.dev](https://bloks.dev), código-fonte em [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)) é um aplicativo de desktop gratuito para macOS, Windows e Linux que, segundo o criador, é \"uma equipe de agentes de IA que vive na sua máquina\". Ele parece um app de mensagens: cada agente é um contato, cada sala é um chat em grupo, e os agentes trabalham ao lado dos seus arquivos com um mecanismo que você escolhe, como uma assinatura do Claude Code, Codex ou Gemini, uma chave de API ou um modelo local via Ollama. Esta análise cobre o que o Bloks faz, como funcionam seus mecanismos, salas e rotinas, o que o criador diz sobre privacidade e segurança, sua licença FSL-1.1-MIT e preços, e como ele se compara a outros apps de agentes do diretório da PromptQuorum.",
    metaDescription: "O Bloks é um app gratuito com agentes de IA como contatos e aprovações no celular. Motores, Ollama, licença e alternativas.",
    readTime: "9 min de leitura",
    targetKeywords: [
      "análise Bloks",
      "Bloks agentes de IA",
      "Bloks app de desktop",
      "equipe de agentes de IA no seu computador",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**Segundo o README, no Bloks você escreve para agentes de IA como para contatos e responde aos pedidos de aprovação pela tela bloqueada ou pelo relógio.** O app de desktop gratuito para macOS, Windows e Linux de [bloks.dev](https://bloks.dev) roda cada agente com o motor que você escolher: assinatura do Claude Code, Codex, Gemini CLI ou Grok, uma chave de API ou um modelo local via Ollama ou outro host compatível com a OpenAI. O criador afirma que conversas, memória e arquivos ficam no seu computador; o app não traz modelos, então o destino dos seus prompts depende do motor. A versão atual é a 3.4.1, sob a licença FSL-1.1-MIT.",
    quickAnswerTop: {
      pt: {
        question: "O que é o Bloks e quanto custa?",
        answer: "O Bloks é um aplicativo de desktop que executa vários agentes de IA no seu próprio computador e permite conversar com eles como com contatos de um app de mensagens. Segundo o criador, o app é gratuito, sem conta nem cartão; planos pagos opcionais acrescentam acesso remoto, membros de equipe, um modelo gerenciado e hospedagem. O código-fonte é público no GitHub sob a Functional Source License (FSL-1.1-MIT), que o criador descreve como livre e de código aberto; o arquivo de licença proíbe vender o Bloks ou algo substancialmente semelhante e converte cada versão para MIT dois anos após o lançamento. Segundo o README, dá para responder aos pedidos de aprovação pelo celular.",
        bullets: [
          "Licença: FSL-1.1-MIT conforme o arquivo LICENSE; cada versão vira MIT dois anos após o lançamento, segundo o LICENSING.md do criador",
          "O repositório do GitHub tem cerca de 366 estrelas; versão atual v3.4.1 (31 de dezembro de 2026), última atualização do repositório em 31 de dezembro de 2026",
          "Não traz modelos: os agentes usam uma assinatura do Claude Code, Codex, Gemini ou Grok, uma chave de API, OpenRouter ou um modelo local via Ollama ou um host compatível com a OpenAI",
          "Segundo o criador, não há backend que guarde seus dados; conversas, memória e arquivos ficam no seu computador como simples arquivos JSON e Markdown",
          "Os apps de iPhone e Android são pareados com o app de desktop; o criador afirma que nada roda no celular"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "O que é o Bloks?",
        anchor: "what-is-bloks"
      },
      {
        label: "Como o Bloks funciona: mecanismos, salas e rotinas",
        anchor: "how-it-works"
      },
      {
        label: "Obter o Bloks",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Bloks",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Privacidade e segurança",
        anchor: "bloks-privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Licença e preços do Bloks",
        anchor: "bloks-pricing-license"
      },
      {
        label: "Para quem é o Bloks?",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks versus outros apps de agentes",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "Pontos principais: Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Bloks é um aplicativo de desktop gratuito (FSL-1.1-MIT, código-fonte no GitHub) que, segundo o criador, executa uma equipe de agentes de IA no seu próprio computador, e cada agente usa o mecanismo que você escolher: uma assinatura na nuvem, uma chave de API ou um modelo local via Ollama."
          },
          {
            type: "plain-terms",
            text: "Pense em um app de mensagens em que os contatos são agentes de IA: você escreve para um agente ou reúne vários em uma sala, eles trabalham nas suas pastas e perguntam antes de fazer algo que precise da sua aprovação. O criador diz que suas conversas, sua memória e seus arquivos ficam no seu computador, mas o modelo por trás de cada agente pode ser um serviço na nuvem ou um modelo local, conforme o mecanismo escolhido; confira essa escolha antes de usar material sensível."
          }
        ],
        items: [
          "Aplicativo de desktop gratuito para macOS, Windows e Linux, atualmente na versão 3.4.1, última atualização do projeto em 31 de dezembro de 2026; os apps de iPhone e Android são pareados com ele",
          "Licença FSL-1.1-MIT: o criador chama o projeto de livre e de código aberto, e o arquivo de licença proíbe vender o Bloks ou algo substancialmente semelhante, com cada versão virando MIT após dois anos",
          "Mecanismos segundo o README: Claude Code, Codex, Gemini CLI, Grok CLI e outros com o seu próprio plano, chaves de API incluindo OpenRouter, ou Ollama e outros hosts compatíveis com a OpenAI, como vLLM e LiteLLM, na sua máquina",
          "Privacidade segundo o criador: nenhum backend guarda seus dados, e conversas, memória e arquivos ficam no seu computador; o que um mecanismo recebe depende do mecanismo configurado",
          "Os planos pagos opcionais (acesso remoto, membros de equipe, modelo gerenciado, hospedagem) estão na página de preços do criador; o app em si é gratuito e sem conta, segundo o criador"
        ],
        callouts: [
          {
            type: "note",
            text: "Não foi usado na prática por nós. A análise resume o site, o README e as notas de versão do criador, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "O que é o Bloks?",
        content: "O Bloks se descreve como \"uma equipe de agentes de IA que vive na sua máquina\" e como \"agentes de IA pessoais que vivem na sua máquina\", segundo o [bloks.dev](https://bloks.dev) e o [README do GitHub](https://github.com/hamedgitty/bloks). É um aplicativo de desktop, não um executor de modelos: cada agente é uma sessão de um mecanismo que você já tem.",
        items: [
          "Ideia central segundo o README: parece um app de mensagens, em que cada agente é um contato, cada sala é um chat em grupo e um agente líder pode coordenar os demais, tudo no seu próprio computador",
          "Plataformas: macOS (Apple silicon e Intel), Windows e Linux para o app de desktop; os apps de iPhone e Android são complementos pareados com o app de desktop, e o README afirma que nada roda no celular",
          "Maturidade: o repositório foi criado em agosto de 2026, tem cerca de 366 estrelas no GitHub e está na versão v3.4.1, com a última atualização do repositório em 31 de dezembro de 2026",
          "Criador: o arquivo LICENSE cita Hamed Rahimi (copyright 2026) e o site aponta para a conta do GitHub hamedgitty; nem a política de privacidade nem os termos lidos em 24 de dezembro de 2026 indicam nome de empresa, endereço ou país"
        ],
        note: "Esta análise resume a documentação do próprio criador; leia [Privacidade e segurança](#bloks-privacy) abaixo antes de apontar um agente para arquivos sensíveis."
      },
      features: {
        id: "how-it-works",
        title: "Como o Bloks funciona: mecanismos, salas e rotinas",
        content: "Segundo o [README](https://github.com/hamedgitty/bloks) e o [bloks.dev](https://bloks.dev), os recursos do Bloks se dividem nestes grupos.",
        items: [
          "**Mecanismos e reservas:** cada agente escolhe seu próprio mecanismo, de uma CLI por assinatura (Claude Code, Codex, Gemini CLI, Grok CLI, Cursor, Cline, OpenCode e outras) a uma chave de API (Gemini, Grok, Kimi, DeepSeek, Mistral, Llama, Groq ou OpenRouter) ou ao Ollama e qualquer host compatível com a OpenAI; um agente pode ter um mecanismo reserva que assume quando o modelo principal atinge um limite",
          "**Salas e um líder:** uma sala é um chat em grupo para agentes; você pode escolher um líder que reúne as respostas dos outros e entrega um único resultado, e, segundo o criador, ele pode pedir mais ajuda, mas ninguém é adicionado sem a sua concordância",
          "**Aprovações:** você define quanto um agente pode fazer antes de perguntar, e, segundo o README, os cartões de aprovação bloqueiam até você responder; perguntas e aprovações podem chegar aos apps de iPhone e Android",
          "**Rotinas e vigias:** um agente pode rodar em um horário ou vigiar uma pasta, uma página da web ou um feed; o criador observa que as rotinas rodam enquanto o Bloks está aberto e que execuções perdidas com o computador em repouso são ignoradas",
          "**Memória legível:** cada agente guarda sua memória em simples arquivos Markdown, incluindo um MEMORY.md que você pode abrir e editar, na pasta do espaço de trabalho",
          "**Espaços de trabalho e pessoas:** espaços de trabalho separados têm cada um seus agentes, memória, chaves e salas; no plano pago Bloks Team, você pode convidar membros com funções e limites de gasto por pessoa",
          "**Conectores e MCP:** os agentes podem ser acessados por Telegram, Slack, Discord e e-mail, e, segundo o README, o próprio Bloks é um servidor MCP que outros apps de IA podem usar, com servidores MCP que podem ser anexados a um agente"
        ],
        note: "O app mostra o uso e o custo por agente e por mecanismo, e, segundo o README, você pode definir um limite de gasto mensal em qualquer mecanismo que rode com a sua própria chave de API."
      },
      getIt: {
        id: "get-it",
        title: "Obter o Bloks",
        content: "**O Bloks é instalado com um instalador baixado nos três sistemas de desktop**: um DMG no macOS, um EXE no Windows e um AppImage ou pacote DEB no Linux, segundo os arquivos da versão v3.4.1 lidos em 24 de dezembro de 2026.",
        columns: [
          "Plataforma",
          "Como obter"
        ],
        rows: [
          {
            Plataforma: "macOS (Apple silicon ou Intel)",
            "Como obter": "DMG do [GitHub Releases](https://github.com/hamedgitty/bloks/releases) ou do [bloks.dev](https://bloks.dev)"
          },
          {
            Plataforma: "Windows",
            "Como obter": "Instalador EXE do [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plataforma: "Linux",
            "Como obter": "AppImage ou DEB do [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            Plataforma: "iPhone / Android",
            "Como obter": "Apps complementares: [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451), [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            Plataforma: "Código-fonte",
            "Como obter": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "A versão atual é a **3.4.1** (lançada em 31 de dezembro de 2026, última atualização do repositório em 31 de dezembro de 2026), segundo [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases). O README afirma que a versão para macOS é assinada e notarizada, enquanto as de Windows e Linux não são assinadas, por isso o Windows SmartScreen avisa na primeira execução."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Bloks",
        content: [
          "**A ordem segue o [README](https://github.com/hamedgitty/bloks).**"
        ],
        numberedItems: [
          "Baixe o app em [bloks.dev](https://bloks.dev) ou na [página de versões](https://github.com/hamedgitty/bloks/releases).",
          "Na primeira execução, conecte pelo menos um motor. Vários motores de linha de comando instalam-se com um botão no macOS e no Linux.",
          "Para um modelo local, rode o Ollama; o Bloks o encontra na máquina ou no `OLLAMA_HOST`.",
          "Crie um agente, escolha o motor e defina o que ele pode fazer sem perguntar.",
          "Opcional: peça um código de pareamento e conecte o app de iPhone ou Android."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Uma sala com líder.** Reúna vários agentes e deixe um líder juntar as respostas em um resultado.",
          "**Rotinas e observadores.** Rode um agente em horário marcado ou faça-o vigiar uma pasta, página ou feed.",
          "**Pelo terminal.** No servidor auto-hospedado, `bloks-server run Ada \"Review the open pull requests\"` entrega uma tarefa e imprime a resposta."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "Privacidade e segurança",
        content: "O Bloks se descreve como local primeiro: segundo a sua [política de privacidade](https://bloks.dev/privacy) e o README, conversas, chaves, memória dos agentes e arquivos de trabalho ficam no seu próprio computador e nunca são enviados ao Bloks.",
        items: [
          "Segundo a política de privacidade, apagar a pasta `~/.bloks` remove tudo o que o Bloks sabe, e o README informa que o projeto não tem backend que guarde seus dados",
          "As mensagens vão para o mecanismo e o provedor que você configurar, sob os termos desse provedor; o criador afirma que as solicitações ao Bloks AI, um modelo pago opcional, passam pelo gateway dele, onde ele guarda a contagem de solicitações, mas não o conteúdo",
          "A política de privacidade diz que o site bloks.dev usa o Google Analytics 4 desde 27 de outubro de 2026 e que os apps em si não enviam análises",
          "O arquivo [SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) afirma que os agentes podem ler seus arquivos, usar suas contas conectadas e operar um computador, e, segundo o README, os cartões de aprovação bloqueiam até você responder e o servidor local escuta apenas no loopback, a menos que você ative o acesso pelo celular",
          "O README cita as chaves guardadas em um arquivo de permissões restritas, em vez do chaveiro do sistema, como seu principal item de segurança em aberto",
          "Como o Bloks processa o que você digita e os arquivos que seus agentes leem, verifique o consentimento e as regras de proteção de dados aplicáveis antes de passar por ele mensagens, gravações ou dados pessoais de outras pessoas; isto não é aconselhamento jurídico"
        ],
        note: "Nem a política de privacidade nem os termos lidos em 24 de dezembro de 2026 indicam nome de empresa, endereço ou país; os termos mencionam apenas \"o local de estabelecimento do operador\"."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Achar que todo agente é local.** Só o Ollama ou um servidor próprio compatível com a OpenAI mantêm a inferência na sua máquina.",
          "**Esperar rotinas com o app fechado.** Segundo o criador, execuções perdidas com o computador suspenso são puladas.",
          "**Um endpoint próprio sem ferramentas.** Ele só conversa até você ativar \"This model can use tools\".",
          "**Surpreender-se com o SmartScreen.** As versões de Windows e Linux não são assinadas; a do macOS é assinada e notarizada.",
          "**Ficar em versão antiga.** Segundo as notas da 3.4.1, os agentes só sabem que um campo de senha ou cartão está preenchido, nunca o conteúdo; atualize."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Licença e preços do Bloks",
        content: "Segundo o criador, o aplicativo de desktop Bloks é gratuito, sem conta nem cartão. Há planos pagos opcionais; veja a [página de preços](https://bloks.dev/pricing) para as condições atuais.",
        items: [
          "Licença: Functional Source License 1.1 com licença MIT futura (FSL-1.1-MIT), conforme o arquivo [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE); a API do GitHub a mostra como \"Other\" porque não é uma licença detectada pelo SPDX",
          "Segundo o [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md) do criador: o uso interno é permitido em empresas de qualquer porte, você pode ler, fazer fork e alterar o código, mas não pode vender o Bloks nem algo substancialmente semelhante; cada versão vira MIT dois anos após o lançamento",
          "O site do criador chama o Bloks de \"livre e de código aberto\"; por causa da restrição acima, esta página nomeia a licença em vez de chamá-lo simplesmente de código aberto.",
          "Os planos pagos opcionais acrescentam, segundo a página de preços, acesso remoto de qualquer lugar, membros de equipe, um modelo de IA gerenciado (Bloks AI) e hospedagem privada; o Claude Code sempre roda com o seu próprio plano ou chave do Claude",
          "Executar os agentes continua custando o que custar a sua assinatura ou chave de API, fora do Bloks"
        ],
        note: "Os preços dos planos opcionais estão na página de preços do criador e podem mudar; não são repetidos aqui."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "Para quem é o Bloks?",
        content: "O Bloks serve melhor se você já usa uma CLI de agente ou uma API e quer um app que organize vários agentes, em vez de um único modelo local autônomo.",
        subsections: [
          {
            title: "Use o Bloks se",
            list: [
              "Você já paga o Claude Code, Codex, Gemini ou Grok, ou roda o Ollama, e quer vários agentes em um único app de desktop",
              "Você gosta da ideia de agentes como contatos e salas com um agente líder, com aprovações que pode responder pelo celular",
              "Você quer rotinas e vigias que mantenham os agentes trabalhando em um horário enquanto o app estiver aberto",
              "Você prefere um app cujo criador diz que conversas, memória e arquivos ficam no seu próprio computador",
              "Você quer a opção de um modelo local via Ollama para alguns agentes e um mecanismo na nuvem para outros"
            ]
          },
          {
            title: "Espere, ou procure outra opção, se",
            list: [
              "Você precisa que cada prompt fique no seu hardware: a maioria dos mecanismos listados chama um serviço na nuvem, e só o caminho do Ollama ou de um host autohospedado mantém a inferência local",
              "Você precisa de uma empresa com nome, endereço e jurisdição por trás do produto; a política de privacidade e os termos não indicam nenhuma",
              "Você precisa de termos MIT ou Apache-2.0 simples desde o primeiro dia: a FSL-1.1-MIT proíbe vender o Bloks ou algo substancialmente semelhante",
              "Você quer uma auditoria de segurança independente antes de deixar agentes tocarem em arquivos e contas; as páginas lidas não citam nenhuma"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks versus outros apps de agentes",
        content: "O Bloks é uma de várias ferramentas de desktop para trabalhar com agentes de IA; o catálogo completo está no [diretório de IA local](/pt/directory).",
        items: [
          "**[MyAgents](https://myagents.io)**: uma bancada de desktop para macOS e Windows sob Apache-2.0 que agenda tarefas de agentes; a documentação dele não mostrava um caminho para modelos locais, enquanto o Bloks cita o Ollama e hosts compatíveis com a OpenAI no README. Veja a [análise do MyAgents](/pt/power-local-llm/myagents-review).",
          "**[Goose](https://goose-docs.ai)**: um agente Apache-2.0 para programação, automação e fluxos de trabalho, descrito pelo criador como local primeiro e administrado pela Linux Foundation; segundo o README dele, o Bloks acrescenta salas com agente líder e aprovações pelo celular, mas está sob FSL-1.1-MIT e não cita nenhuma organização. Veja a [análise do Goose](/pt/power-local-llm/goose-review).",
          "**[multica](https://multica.ai)**: um espaço de trabalho autohospedado para atribuir, acompanhar e revisar o trabalho de agentes de programação como Claude Code e Cursor, sob uma licença de código disponível; o Bloks é um app de desktop com interface no estilo de mensagens e pareamento opcional com o celular. Veja a [análise do multica](/pt/power-local-llm/multica-review)."
        ],
        note: "Esta lista não é exaustiva; o [Local AI Directory](/pt/directory) reúne o catálogo completo e atualizado regularmente, incluindo a entrada própria do Bloks."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Bloks executa modelos de IA localmente?",
            a: "O Bloks em si não traz modelos. Segundo o README, cada agente usa um mecanismo que você escolhe: o Ollama e hosts compatíveis com a OpenAI, como vLLM ou LiteLLM, podem executar modelos na sua máquina, enquanto Claude Code, Codex, Gemini CLI, chaves de API e OpenRouter chamam serviços na nuvem com o seu próprio plano ou chave. Se um agente é local depende, portanto, da sua escolha."
          },
          {
            q: "O Bloks é gratuito?",
            a: "Segundo o criador, sim: o app de desktop é gratuito, sem conta nem cartão, e planos pagos opcionais acrescentam acesso remoto, membros de equipe, um modelo gerenciado e hospedagem. Os preços atuais dos planos estão na [página de preços](https://bloks.dev/pricing) do criador."
          },
          {
            q: "O Bloks é de código aberto?",
            a: "O criador o chama de livre e de código aberto e publica o código no GitHub. A licença é a FSL-1.1-MIT, que proíbe vender o Bloks ou algo substancialmente semelhante e converte cada versão para MIT dois anos após o lançamento, segundo o LICENSING.md do criador."
          },
          {
            q: "O Bloks roda no meu celular?",
            a: "Não. Os apps de iPhone e Android são pareados com o app de desktop, e o README afirma que nada roda no celular; o celular mostra os agentes do seu computador e permite responder às aprovações."
          },
          {
            q: "Onde o Bloks guarda meus dados?",
            a: "Segundo o criador, em uma pasta no seu próprio computador (`~/.bloks` para o espaço de trabalho pessoal), como simples arquivos JSON e Markdown, e o projeto não tem backend que guarde seus dados. O que um mecanismo ou conector configurado por você recebe é regido pelos termos desse provedor."
          },
          {
            q: "Quem faz o Bloks?",
            a: "O arquivo LICENSE cita Hamed Rahimi (copyright 2026) e a conta do GitHub é hamedgitty. Nem a política de privacidade nem os termos indicam empresa, endereço ou país."
          },
          {
            q: "Quais idiomas o Bloks aceita?",
            a: "Segundo o README, a interface está disponível em inglês, espanhol, francês, alemão, português do Brasil, japonês e chinês simplificado; os agentes respondem no idioma em que você escrever, e alguns avisos do servidor continuam em inglês."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "Página inicial oficial: descrição do produto, mecanismos compatíveis, incluindo o Ollama, e links de download."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Preços do Bloks",
            description: "Os planos do criador e a afirmação de que o app de desktop é gratuito, lidos em 24 de dezembro de 2026."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Política de privacidade do Bloks",
            description: "Tratamento de dados, terceiros, análise do site e contatos, texto datado pelo criador em 28 de outubro de 2026."
          },
          {
            url: "https://bloks.dev/terms",
            title: "Termos do Bloks",
            description: "Termos de serviço; a lei aplicável é indicada como o local de estabelecimento do operador, sem citar um país."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "Bloks no GitHub",
            description: "Repositório canônico: README com seções de instalação, mecanismos, privacidade e segurança, número de estrelas e histórico de versões."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Visão geral da licença do Bloks",
            description: "Resumo em linguagem simples da FSL-1.1-MIT escrito pelo criador."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Política de segurança do Bloks",
            description: "O modelo de confiança do criador e as instruções para reportar vulnerabilidades."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Versões do Bloks no GitHub",
            description: "Confirma a versão 3.4.1, os instaladores por plataforma e o histórico de versões, lidos em 24 de dezembro de 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Local AI Directory](/pt/directory): o catálogo completo de ferramentas de IA local a que este artigo pertence, incluindo a entrada do Bloks.",
          "[Análise do MyAgents](/pt/power-local-llm/myagents-review): uma bancada de agentes de desktop que agenda tarefas de agentes e os conecta a apps de mensagens.",
          "[Análise do Goose](/pt/power-local-llm/goose-review): um agente de IA local primeiro, administrado pela Linux Foundation, para programação e automação.",
          "[Análise do multica](/pt/power-local-llm/multica-review): um espaço de trabalho autohospedado para atribuir e revisar o trabalho de agentes de programação."
        ]
      }
    },
    twitterDescription: "Converse com uma equipe de agentes de IA no seu computador e responda às aprovações pelo celular. Instalação, licença e alternativas.",
    originalSource: "https://bloks.dev"
  },
  ar: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-ar.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "من يدفعون بالفعل اشتراك Claude Code أو Codex أو Gemini (أو يشغّلون Ollama) ويريدون تطبيق سطح مكتب مجانياً لتنظيم عدة وكلاء ذكاء اصطناعي وجدولة عملهم والموافقة على الإجراءات من الهاتف، إضافة إلى من يقارنون تطبيقات الوكلاء لسطح المكتب",
    primaryTerm: "Bloks",
    title: "مراجعة Bloks: راسل وكلاء الذكاء الاصطناعي ووافق من هاتفك",
    seoTitle: "مراجعة Bloks: وكلاء توافق عليهم من هاتفك",
    intro: "Bloks ([bloks.dev](https://bloks.dev)، والشيفرة المصدرية في [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)) تطبيق سطح مكتب مجاني لأنظمة macOS وWindows وLinux، وهو بحسب الجهة المطوِّرة «فريق من وكلاء الذكاء الاصطناعي يعيش على جهازك». يبدو كتطبيق مراسلة: كل وكيل جهة اتصال، وكل غرفة محادثة جماعية، ويعمل الوكلاء بجوار ملفاتك بمحرك تختاره، مثل اشتراك Claude Code أو Codex أو Gemini، أو مفتاح API، أو نموذج محلي عبر Ollama. تغطي هذه المراجعة ما يفعله Bloks، وكيف تعمل المحركات والغرف والمهام الدورية، وما تقوله الجهة المطوِّرة عن الخصوصية والأمان، وترخيص FSL-1.1-MIT والأسعار، ومقارنته بتطبيقات الوكلاء الأخرى في دليل PromptQuorum.",
    metaDescription: "Bloks تطبيق سطح مكتب مجاني يعرض وكلاء الذكاء الاصطناعي جهاتِ اتصال مع موافقات على الهاتف. المحركات وOllama والرخصة والبدائل.",
    readTime: "9 دقائق للقراءة",
    targetKeywords: [
      "مراجعة Bloks",
      "وكلاء ذكاء اصطناعي Bloks",
      "تطبيق Bloks لسطح المكتب",
      "فريق وكلاء ذكاء اصطناعي على حاسوبك",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**بحسب README، تراسل في Bloks وكلاء الذكاء الاصطناعي كجهات اتصال وترد على طلبات موافقتهم من شاشة القفل أو من معصمك.** التطبيق المجاني لأنظمة macOS وWindows وLinux من [bloks.dev](https://bloks.dev) يشغّل كل وكيل بالمحرك الذي تختاره: اشتراك Claude Code أو Codex أو Gemini CLI أو Grok، أو مفتاح API، أو نموذج محلي عبر Ollama أو مضيف آخر متوافق مع OpenAI. ويذكر المطوّر أن المحادثات والذاكرة والملفات تبقى على جهازك؛ ولأن التطبيق لا يأتي بنماذج، فإن وجهة طلباتك تعتمد على المحرك. الإصدار الحالي 3.4.1 برخصة FSL-1.1-MIT.",
    quickAnswerTop: {
      ar: {
        question: "ما هو Bloks وكم تبلغ تكلفته؟",
        answer: "Bloks تطبيق سطح مكتب يشغّل عدة وكلاء ذكاء اصطناعي على حاسوبك الخاص ويتيح لك مخاطبتهم كجهات اتصال في تطبيق مراسلة. بحسب الجهة المطوِّرة، التطبيق مجاني دون حساب أو بطاقة، وتضيف خطط مدفوعة اختيارية الوصول عن بُعد وأعضاء الفريق ونموذجاً مُدارًا واستضافة. شيفرته المصدرية عامة على GitHub بموجب Functional Source License (FSL-1.1-MIT)، وتصفها الجهة المطوِّرة بأنها مجانية ومفتوحة المصدر؛ ويمنع ملف الترخيص بيع Bloks أو ما يشبهه في جوهره، ويحوّل كل إصدار إلى MIT بعد سنتين من صدوره. وبحسب README، يمكنك الرد على طلبات الموافقة من هاتفك.",
        bullets: [
          "الترخيص: FSL-1.1-MIT بحسب ملف LICENSE؛ ويتحول كل إصدار إلى MIT بعد سنتين من صدوره، بحسب ملف LICENSING.md لدى الجهة المطوِّرة",
          "يملك مستودع GitHub نحو 366 نجمة؛ والإصدار الحالي v3.4.1 (31 ديسمبر 2026)، وآخر تحديث للمستودع في 31 ديسمبر 2026",
          "لا يأتي بنماذج: يستخدم الوكلاء اشتراك Claude Code أو Codex أو Gemini أو Grok، أو مفتاح API، أو OpenRouter، أو نموذجاً محلياً عبر Ollama أو مضيف متوافق مع OpenAI",
          "بحسب الجهة المطوِّرة، لا توجد خادمة خلفية تحتفظ ببياناتك؛ فالمحادثات والذاكرة والملفات تُخزَّن على حاسوبك كملفات JSON وMarkdown عادية",
          "يُقرن تطبيقا iPhone وAndroid بتطبيق سطح المكتب؛ وتذكر الجهة المطوِّرة أنه لا يعمل شيء على الهاتف"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "ما هو Bloks؟",
        anchor: "what-is-bloks"
      },
      {
        label: "كيف يعمل Bloks: المحركات والغرف والمهام الدورية",
        anchor: "how-it-works"
      },
      {
        label: "الحصول على Bloks",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Bloks",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الخصوصية والأمان",
        anchor: "bloks-privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "ترخيص Bloks وأسعاره",
        anchor: "bloks-pricing-license"
      },
      {
        label: "لمن يناسب Bloks؟",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks مقابل تطبيقات الوكلاء الأخرى",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "النقاط الرئيسية: Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks تطبيق سطح مكتب مجاني (FSL-1.1-MIT، والشيفرة المصدرية على GitHub) يشغّل، بحسب الجهة المطوِّرة، فريقاً من وكلاء الذكاء الاصطناعي على حاسوبك الخاص، ويستخدم كل وكيل المحرك الذي تختاره: اشتراكاً سحابياً أو مفتاح API أو نموذجاً محلياً عبر Ollama."
          },
          {
            type: "plain-terms",
            text: "تخيّل تطبيق مراسلة جهات اتصاله وكلاء ذكاء اصطناعي: تراسل وكيلاً واحداً أو تضع عدة وكلاء في غرفة، فيعملون في مجلداتك ويسألون قبل أي إجراء يحتاج موافقتك. تقول الجهة المطوِّرة إن محادثاتك وذاكرتك وملفاتك تبقى على حاسوبك، لكن النموذج خلف كل وكيل قد يكون خدمة سحابية أو نموذجاً محلياً بحسب المحرك الذي تختاره، فتحقق من هذا الاختيار قبل استخدام مواد حساسة."
          }
        ],
        items: [
          "تطبيق سطح مكتب مجاني لأنظمة macOS وWindows وLinux، والإصدار الحالي 3.4.1، وآخر تحديث للمشروع في 31 ديسمبر 2026؛ ويُقرن به تطبيقا iPhone وAndroid",
          "الترخيص FSL-1.1-MIT: تصف الجهة المطوِّرة المشروع بأنه مجاني ومفتوح المصدر، ويمنع ملف الترخيص بيع Bloks أو ما يشبهه في جوهره، ويتحول كل إصدار إلى MIT بعد سنتين",
          "المحركات بحسب README: Claude Code وCodex وGemini CLI وGrok CLI وغيرها بخطتك الخاصة، ومفاتيح API بما فيها OpenRouter، أو Ollama ومضيفات أخرى متوافقة مع OpenAI مثل vLLM وLiteLLM على جهازك",
          "الخصوصية بحسب الجهة المطوِّرة: لا توجد خادمة خلفية تحتفظ ببياناتك، وتبقى المحادثات والذاكرة والملفات على حاسوبك؛ أما ما يتلقاه المحرك فيعتمد على المحرك الذي تضبطه",
          "الخطط المدفوعة الاختيارية (الوصول عن بُعد، أعضاء الفريق، نموذج مُدار، استضافة) مذكورة في صفحة الأسعار لدى الجهة المطوِّرة؛ والتطبيق نفسه مجاني دون حساب بحسب الجهة المطوِّرة"
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا. تلخّص المراجعة موقع المطوّر وملف README وملاحظات الإصدار، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "ما هو Bloks؟",
        content: "يصف Bloks نفسه بأنه «فريق من وكلاء الذكاء الاصطناعي يعيش على جهازك» وبأنه «وكلاء ذكاء اصطناعي شخصيون يعيشون على جهازك»، بحسب [bloks.dev](https://bloks.dev) وملف [README على GitHub](https://github.com/hamedgitty/bloks). إنه تطبيق سطح مكتب لا مشغّل نماذج: كل وكيل هو جلسة لمحرك تملكه بالفعل.",
        items: [
          "الفكرة الأساسية بحسب README: يبدو كتطبيق مراسلة، حيث كل وكيل جهة اتصال وكل غرفة محادثة جماعية، ويمكن لوكيل قائد تنسيق عمل الآخرين، وكل ذلك على حاسوبك الخاص",
          "المنصات: macOS (معالجات Apple وIntel) وWindows وLinux لتطبيق سطح المكتب؛ أما تطبيقا iPhone وAndroid فهما تطبيقان مرافقان يُقرنان بتطبيق سطح المكتب، ويذكر README أنه لا يعمل شيء على الهاتف",
          "النضج: أُنشئ المستودع في أغسطس 2026، وله نحو 366 نجمة على GitHub، وهو على الإصدار v3.4.1، وآخر تحديث للمستودع في 31 ديسمبر 2026",
          "الجهة المطوِّرة: يذكر ملف LICENSE اسم Hamed Rahimi (حقوق النشر 2026) ويشير الموقع إلى حساب GitHub باسم hamedgitty؛ ولا يرد اسم شركة أو عنوان أو دولة في سياسة الخصوصية أو الشروط اللتين قُرئتا في 24 ديسمبر 2026"
        ],
        note: "تلخّص هذه المراجعة وثائق الجهة المطوِّرة نفسها؛ اقرأ [الخصوصية والأمان](#bloks-privacy) أدناه قبل توجيه أي وكيل إلى ملفات حساسة."
      },
      features: {
        id: "how-it-works",
        title: "كيف يعمل Bloks: المحركات والغرف والمهام الدورية",
        content: "بحسب [README](https://github.com/hamedgitty/bloks) وموقع [bloks.dev](https://bloks.dev)، تنقسم ميزات Bloks إلى هذه المجموعات.",
        items: [
          "**المحركات والمحركات الاحتياطية:** يختار كل وكيل محركه الخاص، من واجهة سطر أوامر باشتراك (Claude Code وCodex وGemini CLI وGrok CLI وCursor وCline وOpenCode وغيرها) إلى مفتاح API (Gemini وGrok وKimi وDeepSeek وMistral وLlama وGroq أو OpenRouter) أو Ollama وأي مضيف متوافق مع OpenAI؛ ويمكن أن يكون للوكيل محرك احتياطي يتولى العمل عندما يبلغ النموذج الرئيسي حداً ما",
          "**الغرف والقائد:** الغرفة محادثة جماعية للوكلاء؛ ويمكنك تعيين قائد يجمع إجابات الآخرين ويقدّم نتيجة واحدة، وبحسب الجهة المطوِّرة يمكن للقائد طلب مزيد من المساعدة، لكن لا يُضاف أحد دون موافقتك",
          "**الموافقات:** تحدد مقدار ما يستطيع الوكيل فعله قبل أن يسأل، وبحسب README تُوقف بطاقات الموافقة العمل حتى تجيب؛ ويمكن أن تصل الأسئلة والموافقات إلى تطبيقي iPhone وAndroid",
          "**المهام الدورية والمراقبة:** يمكن للوكيل العمل وفق جدول أو مراقبة مجلد أو صفحة ويب أو خلاصة؛ وتشير الجهة المطوِّرة إلى أن المهام الدورية تعمل أثناء فتح Bloks وأن عمليات التشغيل الفائتة أثناء سكون الحاسوب تُتجاوز",
          "**ذاكرة قابلة للقراءة:** يحفظ كل وكيل ذاكرته في ملفات Markdown عادية، منها ملف MEMORY.md يمكنك فتحه وتحريره، داخل مجلد مساحة العمل",
          "**مساحات العمل والأشخاص:** لكل مساحة عمل منفصلة وكلاؤها وذاكرتها ومفاتيحها وغرفها؛ وفي خطة Bloks Team المدفوعة يمكنك دعوة أعضاء بأدوار وحدود إنفاق لكل شخص",
          "**الموصلات وMCP:** يمكن الوصول إلى الوكلاء عبر Telegram وSlack وDiscord والبريد الإلكتروني، وبحسب README فإن Bloks نفسه خادم MCP يمكن لتطبيقات ذكاء اصطناعي أخرى استخدامه، كما يمكن إرفاق خوادم MCP بأي وكيل"
        ],
        note: "يعرض التطبيق الاستخدام والتكلفة لكل وكيل ولكل محرك، وبحسب README يمكنك تحديد سقف إنفاق شهري لأي محرك يعمل بمفتاح API الخاص بك."
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Bloks",
        content: "**يُثبَّت Bloks بمثبّت يُنزَّل على أنظمة سطح المكتب الثلاثة جميعها**: ملف DMG على macOS وملف EXE على Windows وحزمة AppImage أو DEB على Linux، بحسب ملفات الإصدار v3.4.1 التي قُرئت في 24 ديسمبر 2026.",
        columns: [
          "المنصة",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "المنصة": "macOS (معالجات Apple أو Intel)",
            "طريقة الحصول عليه": "ملف DMG من [GitHub Releases](https://github.com/hamedgitty/bloks/releases) أو من [bloks.dev](https://bloks.dev)"
          },
          {
            "المنصة": "Windows",
            "طريقة الحصول عليه": "مثبّت EXE من [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            "المنصة": "Linux",
            "طريقة الحصول عليه": "AppImage أو DEB من [GitHub Releases](https://github.com/hamedgitty/bloks/releases)"
          },
          {
            "المنصة": "iPhone / Android",
            "طريقة الحصول عليه": "تطبيقان مرافقان: [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451)، [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            "المنصة": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "الإصدار الحالي هو **3.4.1** (صدر في 31 ديسمبر 2026، وآخر تحديث للمستودع في 31 ديسمبر 2026)، بحسب [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases). ويذكر README أن نسخة macOS موقَّعة ومعتمدة، بينما نسختا Windows وLinux غير موقَّعتين، ولذلك يحذّر Windows SmartScreen عند التشغيل الأول."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Bloks",
        content: [
          "**يتبع الترتيب ملف [README](https://github.com/hamedgitty/bloks).**"
        ],
        numberedItems: [
          "نزّل التطبيق من [bloks.dev](https://bloks.dev) أو من [صفحة الإصدارات](https://github.com/hamedgitty/bloks/releases).",
          "في فحص التشغيل الأول اربط محركًا واحدًا على الأقل. ويمكن تثبيت عدة محركات سطر أوامر بزر واحد على macOS وLinux.",
          "لنموذج محلي شغّل Ollama؛ يعثر عليه Bloks على الجهاز أو حيث يشير `OLLAMA_HOST`.",
          "أنشئ وكيلًا واختر محركه وحدد ما يمكنه فعله دون سؤال.",
          "اختياري: اطلب رمز إقران واربط تطبيق iPhone أو Android."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**غرفة بقائد.** ضع عدة وكلاء في غرفة واحدة ودع قائدًا يجمع إجاباتهم في نتيجة واحدة.",
          "**المهام الدورية والمراقبة.** شغّل وكيلًا وفق جدول، أو دعه يراقب مجلدًا أو صفحة ويب أو خلاصة.",
          "**من الطرفية.** مع الخادم المستضاف ذاتيًا يسلّم `bloks-server run Ada \"Review the open pull requests\"` مهمة ويطبع الإجابة."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "الخصوصية والأمان",
        content: "يصف Bloks نفسه بأنه محلي أولاً: بحسب [سياسة الخصوصية](https://bloks.dev/privacy) وREADME، تبقى المحادثات والمفاتيح وذاكرة الوكلاء وملفات العمل على حاسوبك الخاص ولا تُرسل إلى Bloks أبداً.",
        items: [
          "بحسب سياسة الخصوصية، يؤدي حذف المجلد `~/.bloks` إلى إزالة كل ما يعرفه Bloks، ويذكر README أن المشروع لا يملك خادمة خلفية تحتفظ ببياناتك",
          "تذهب الرسائل إلى المحرك والمزوّد اللذين تضبطهما، وفق شروط ذلك المزوّد؛ وتذكر الجهة المطوِّرة أن الطلبات الموجهة إلى Bloks AI، وهو نموذج مدفوع اختياري، تمر عبر بوابتها حيث تحتفظ بعدد الطلبات دون محتواها",
          "تذكر سياسة الخصوصية أن موقع bloks.dev يستخدم Google Analytics 4 منذ 27 أكتوبر 2026، وأن التطبيقات نفسها لا ترسل بيانات تحليلية",
          "يذكر ملف [SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md) صراحةً أن الوكلاء يستطيعون قراءة ملفاتك واستخدام حساباتك المسجَّل دخولها والتحكم في حاسوب، وبحسب README تُوقف بطاقات الموافقة العمل حتى تجيب، ويستمع الخادم المحلي إلى واجهة loopback فقط ما لم تفعّل الوصول من الهاتف",
          "يذكر README أن حفظ المفاتيح في ملف بأذونات مقيّدة بدلًا من سلسلة مفاتيح النظام هو أبرز بند أمني لا يزال مفتوحًا",
          "لأن Bloks يعالج ما تكتبه والملفات التي يقرؤها وكلاؤك، تحقق من الموافقة وقواعد حماية البيانات المعمول بها قبل تمرير رسائل أشخاص آخرين أو تسجيلاتهم أو بياناتهم الشخصية عبره؛ وهذا ليس استشارة قانونية"
        ],
        note: "لا يرد اسم شركة أو عنوان أو دولة في سياسة الخصوصية أو الشروط اللتين قُرئتا في 24 ديسمبر 2026؛ وتشير الشروط فقط إلى «مكان تأسيس المشغّل»."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**افتراض أن كل وكيل محلي.** لا يبقي الاستدلال على جهازك إلا Ollama أو خادم متوافق مع OpenAI تستضيفه بنفسك.",
          "**توقّع تشغيل المهام والتطبيق مغلق.** بحسب المطوّر، تُتخطى عمليات التشغيل الفائتة أثناء سكون الجهاز.",
          "**نقطة نهاية مخصصة بلا أدوات.** تقتصر على المحادثة حتى تفعّل \"This model can use tools\".",
          "**المفاجأة من SmartScreen.** إصدارا Windows وLinux غير موقّعين؛ وإصدار macOS موقّع وموثّق.",
          "**البقاء على إصدار قديم.** تقول ملاحظات 3.4.1 إن الوكيل لا يعرف إلا أن حقل كلمة المرور أو البطاقة ممتلئ دون محتواه؛ حدّث التطبيق."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "ترخيص Bloks وأسعاره",
        content: "بحسب الجهة المطوِّرة، تطبيق Bloks لسطح المكتب مجاني دون حساب أو بطاقة. وتوجد خطط مدفوعة اختيارية؛ راجع [صفحة الأسعار](https://bloks.dev/pricing) للاطلاع على الشروط الحالية.",
        items: [
          "الترخيص: Functional Source License 1.1 مع ترخيص MIT مستقبلي (FSL-1.1-MIT) بحسب ملف [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE)؛ وتعرضه واجهة GitHub API بوصفه «Other» لأنه ليس ترخيصاً يتعرف عليه SPDX",
          "بحسب ملف [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md) لدى الجهة المطوِّرة: يُسمح بالاستخدام الداخلي في شركة بأي حجم، ويمكنك قراءة الشيفرة المصدرية وتفريعها وتعديلها، لكن لا يمكنك بيع Bloks أو ما يشبهه في جوهره؛ ويتحول كل إصدار إلى MIT بعد سنتين من صدوره",
          "يصف موقع المطوّر Bloks بأنه «مجاني ومفتوح المصدر»؛ وبسبب القيد المذكور تذكر هذه الصفحة اسم الرخصة بدلًا من وصفه بأنه مفتوح المصدر ببساطة.",
          "تضيف الخطط المدفوعة الاختيارية، بحسب صفحة الأسعار، الوصول عن بُعد من أي مكان وأعضاء الفريق ونموذج ذكاء اصطناعي مُداراً (Bloks AI) واستضافة خاصة؛ ويعمل Claude Code دائماً بخطة Claude الخاصة بك أو مفتاحك",
          "يظل تشغيل الوكلاء يكلّف ما يكلّفه اشتراكك أو مفتاح API الذي اخترته، خارج Bloks"
        ],
        note: "أسعار الخطط الاختيارية موجودة في صفحة الأسعار لدى الجهة المطوِّرة وقد تتغير؛ ولا تُكرَّر هنا."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "لمن يناسب Bloks؟",
        content: "يناسب Bloks أكثر من يستخدمون بالفعل واجهة أوامر لوكيل أو واجهة API ويريدون تطبيقاً ينظّم عدة وكلاء، بدلاً من نموذج محلي مستقل واحد.",
        subsections: [
          {
            title: "استخدم Bloks إذا",
            list: [
              "كنت تدفع بالفعل لـ Claude Code أو Codex أو Gemini أو Grok، أو تشغّل Ollama، وتريد عدة وكلاء في تطبيق سطح مكتب واحد",
              "أعجبتك فكرة الوكلاء كجهات اتصال وغرف مع وكيل قائد، مع موافقات يمكنك الرد عليها من الهاتف",
              "أردت مهاماً دورية ومراقبة تُبقي الوكلاء يعملون وفق جدول أثناء فتح التطبيق",
              "فضّلت تطبيقاً تقول جهته المطوِّرة إن المحادثات والذاكرة والملفات تبقى على حاسوبك الخاص",
              "أردت خيار نموذج محلي عبر Ollama لبعض الوكلاء ومحرك سحابي لآخرين"
            ]
          },
          {
            title: "انتظر، أو ابحث في مكان آخر، إذا",
            list: [
              "احتجت أن يبقى كل طلب على جهازك: تستدعي معظم المحركات المذكورة خدمة سحابية، ولا يُبقي الاستدلال محلياً إلا مسار Ollama أو مضيف تديره بنفسك",
              "احتجت إلى شركة معروفة الاسم وعنوان وولاية قضائية خلف المنتج؛ فسياسة الخصوصية والشروط لا تذكر شيئًا من ذلك",
              "احتجت شروط MIT أو Apache-2.0 البسيطة منذ اليوم الأول: فترخيص FSL-1.1-MIT يمنع بيع Bloks أو ما يشبهه في جوهره",
              "أردت تدقيقًا أمنيًا مستقلًا قبل السماح للوكلاء بلمس الملفات والحسابات؛ فالصفحات المقروءة لا تذكر أي تدقيق"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks مقابل تطبيقات الوكلاء الأخرى",
        content: "Bloks أحد أدوات سطح المكتب المبنية حول تشغيل وكلاء الذكاء الاصطناعي؛ والفهرس الكامل في [دليل الذكاء الاصطناعي المحلي](/ar/directory).",
        items: [
          "**[MyAgents](https://myagents.io)**: منصة عمل لسطح المكتب على macOS وWindows برخصة Apache-2.0 تجدول مهام الوكلاء؛ ولم تُظهر وثائقه طريقًا إلى النماذج المحلية، بينما يذكر Bloks في README الخاص به Ollama والمضيفات المتوافقة مع OpenAI. راجع [مراجعة MyAgents](/ar/power-local-llm/myagents-review).",
          "**[Goose](https://goose-docs.ai)**: وكيل بترخيص Apache-2.0 للبرمجة والأتمتة وسير العمل، تصفه جهته المطوِّرة بأنه محلي أولاً وتديره مؤسسة Linux Foundation؛ ويضيف Bloks بحسب README غرفاً بوكيل قائد وموافقات من الهاتف، لكنه بترخيص FSL-1.1-MIT ولا يذكر أي منظمة. راجع [مراجعة Goose](/ar/power-local-llm/goose-review).",
          "**[multica](https://multica.ai)**: مساحة عمل مستضافة ذاتياً لإسناد عمل وكلاء البرمجة مثل Claude Code وCursor ومتابعته ومراجعته، بترخيص متاح المصدر؛ أما Bloks فتطبيق سطح مكتب بواجهة تشبه المراسلة وإقران اختياري بالهاتف. راجع [مراجعة multica](/ar/power-local-llm/multica-review)."
        ],
        note: "هذه ليست قائمة شاملة؛ ويضم [Local AI Directory](/ar/directory) الفهرس الكامل المحدَّث بانتظام، بما في ذلك إدخال Bloks نفسه."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يشغّل Bloks نماذج الذكاء الاصطناعي محلياً؟",
            a: "لا يأتي Bloks نفسه بنماذج. بحسب README، يستخدم كل وكيل محركاً تختاره: يمكن لـ Ollama والمضيفات المتوافقة مع OpenAI مثل vLLM أو LiteLLM تشغيل النماذج على جهازك، بينما تستدعي Claude Code وCodex وGemini CLI ومفاتيح API وOpenRouter خدمات سحابية بخطتك أو مفتاحك. لذا يعتمد كون الوكيل محلياً على اختيارك."
          },
          {
            q: "هل Bloks مجاني؟",
            a: "بحسب الجهة المطوِّرة، نعم: تطبيق سطح المكتب مجاني دون حساب أو بطاقة، وتضيف الخطط المدفوعة الاختيارية الوصول عن بُعد وأعضاء الفريق ونموذجاً مُداراً واستضافة. أسعار الخطط الحالية في [صفحة الأسعار](https://bloks.dev/pricing) لدى الجهة المطوِّرة."
          },
          {
            q: "هل Bloks مفتوح المصدر؟",
            a: "تصفه الجهة المطوِّرة بأنه مجاني ومفتوح المصدر وتنشر شيفرته على GitHub. والترخيص هو FSL-1.1-MIT الذي يمنع بيع Bloks أو ما يشبهه في جوهره ويحوّل كل إصدار إلى MIT بعد سنتين من صدوره، بحسب ملف LICENSING.md لدى الجهة المطوِّرة."
          },
          {
            q: "هل يعمل Bloks على هاتفي؟",
            a: "لا. يُقرن تطبيقا iPhone وAndroid بتطبيق سطح المكتب، ويذكر README أنه لا يعمل شيء على الهاتف؛ فالهاتف يعرض الوكلاء الموجودين على حاسوبك ويتيح لك الرد على الموافقات."
          },
          {
            q: "أين يخزّن Bloks بياناتي؟",
            a: "بحسب الجهة المطوِّرة، في مجلد على حاسوبك الخاص (`~/.bloks` لمساحة العمل الشخصية)، كملفات JSON وMarkdown عادية، ولا يملك المشروع خادمة خلفية تحتفظ ببياناتك. وما يتلقاه محرك أو موصّل تضبطه تحكمه شروط ذلك المزوّد."
          },
          {
            q: "من يصنع Bloks؟",
            a: "يذكر ملف LICENSE اسم Hamed Rahimi (حقوق النشر 2026) واسم حساب GitHub هو hamedgitty. ولا تذكر سياسة الخصوصية ولا الشروط اسم شركة أو عنوانًا أو دولة."
          },
          {
            q: "ما اللغات التي يدعمها Bloks؟",
            a: "بحسب README، تتوفر الواجهة بالإنجليزية والإسبانية والفرنسية والألمانية والبرتغالية البرازيلية واليابانية والصينية المبسطة، والعربية ليست بينها؛ ويجيب الوكلاء باللغة التي تكتب بها إليهم، وتبقى بعض إشعارات الخادم بالإنجليزية."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "الصفحة الرئيسية الرسمية: وصف المنتج والمحركات المدعومة بما فيها Ollama وروابط التنزيل."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "أسعار Bloks",
            description: "خطط الجهة المطوِّرة وبيان أن تطبيق سطح المكتب مجاني، قُرئت في 24 ديسمبر 2026."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "سياسة خصوصية Bloks",
            description: "معالجة البيانات والأطراف الثالثة وتحليلات الموقع وجهات الاتصال، ونص السياسة مؤرخ من الجهة المطوِّرة بتاريخ 28 أكتوبر 2026."
          },
          {
            url: "https://bloks.dev/terms",
            title: "شروط Bloks",
            description: "شروط الخدمة؛ والقانون الواجب التطبيق مذكور بوصفه مكان تأسيس المشغّل دون ذكر دولة."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "Bloks على GitHub",
            description: "المستودع الأساسي: README بأقسام التثبيت والمحركات والخصوصية والأمان وعدد النجوم وسجل الإصدارات."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "نظرة عامة على ترخيص Bloks",
            description: "ملخص مبسط لترخيص FSL-1.1-MIT كتبته الجهة المطوِّرة."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "سياسة أمان Bloks",
            description: "نموذج الثقة لدى الجهة المطوِّرة وتعليمات الإبلاغ."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "إصدارات Bloks على GitHub",
            description: "تؤكد الإصدار 3.4.1 والمثبّتات لكل منصة وسجل الإصدارات، قُرئت في 24 ديسمبر 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Local AI Directory](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي الذي ينتمي إليه هذا المقال، بما في ذلك إدخال Bloks.",
          "[مراجعة MyAgents](/ar/power-local-llm/myagents-review): منصة عمل وكلاء لسطح المكتب تجدول مهام الوكلاء وتربطهم بتطبيقات المراسلة.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review): وكيل ذكاء اصطناعي محلي أولاً تديره مؤسسة Linux Foundation للبرمجة والأتمتة.",
          "[مراجعة multica](/ar/power-local-llm/multica-review): مساحة عمل مستضافة ذاتياً لإسناد عمل وكلاء البرمجة ومراجعته."
        ]
      }
    },
    twitterDescription: "راسل فريقًا من الوكلاء على جهازك ورُدّ على طلبات الموافقة من هاتفك. الإعداد والرخصة والبدائل.",
    originalSource: "https://bloks.dev"
  },
  ko: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/bloks-review-hero-ko.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Intermediate",
    audience: "Claude Code, Codex 또는 Gemini 요금제를 이미 사용 중이거나 Ollama를 운영하면서, 여러 AI 에이전트를 정리하고 작업을 예약하며 휴대폰에서 작업을 승인할 수 있는 무료 데스크톱 앱을 찾는 사용자, 그리고 데스크톱 에이전트 앱을 비교하는 사용자",
    primaryTerm: "Bloks",
    title: "Bloks 리뷰: AI 에이전트에게 메시지하고 휴대폰으로 승인",
    seoTitle: "Bloks 리뷰: 휴대폰으로 승인하는 AI 에이전트",
    intro: "Bloks([bloks.dev](https://bloks.dev), 소스 코드는 [github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks))는 macOS, Windows, Linux용 무료 데스크톱 앱으로, 개발자에 따르면 \"내 컴퓨터에 사는 AI 에이전트 팀\"입니다. 메시지 앱처럼 보이며, 각 에이전트는 연락처, 각 룸은 그룹 채팅이고, 에이전트는 Claude Code, Codex, Gemini 구독, API 키, Ollama를 통한 로컬 모델 등 선택한 엔진으로 내 파일 곁에서 작업합니다. 이 리뷰는 Bloks가 하는 일, 엔진·룸·루틴의 작동 방식, 개발자가 밝힌 개인정보 보호와 보안, FSL-1.1-MIT 라이선스와 가격, PromptQuorum 디렉터리의 다른 에이전트 앱과의 비교를 다룹니다.",
    metaDescription: "Bloks는 AI 에이전트를 채팅 연락처처럼 쓰고 휴대폰에서 승인하는 무료 데스크톱 앱입니다. 엔진, Ollama, 라이선스, 대안을 정리했습니다.",
    readTime: "9분 읽기",
    targetKeywords: [
      "Bloks 리뷰",
      "Bloks AI 에이전트",
      "Bloks 데스크톱 앱",
      "내 컴퓨터에서 운영하는 AI 에이전트 팀",
      "Bloks Ollama"
    ],
    leadAnswerBlock: "**README에 따르면 Bloks에서는 AI 에이전트에게 연락처처럼 메시지를 보내고, 승인 요청에는 잠금 화면이나 손목에서 답할 수 있습니다.** [bloks.dev](https://bloks.dev)에서 받는 macOS, Windows, Linux용 무료 데스크톱 앱으로, 에이전트마다 엔진을 고릅니다. Claude Code, Codex, Gemini CLI, Grok 구독, API 키, 또는 Ollama나 다른 OpenAI 호환 호스트를 통한 로컬 모델입니다. 개발사는 대화, 메모리, 파일이 컴퓨터에 남는다고 밝힙니다. 앱에 모델이 없으므로 프롬프트가 어디로 가는지는 엔진에 달려 있습니다. 현재 버전은 3.4.1, 라이선스는 FSL-1.1-MIT입니다.",
    quickAnswerTop: {
      ko: {
        question: "Bloks란 무엇이며 비용은 얼마입니까?",
        answer: "Bloks는 내 컴퓨터에서 여러 AI 에이전트를 실행하고, 메시지 앱의 연락처처럼 대화할 수 있게 해 주는 데스크톱 앱입니다. 개발자에 따르면 앱은 계정이나 카드 없이 무료이며, 선택형 유료 플랜은 원격 접근, 팀 구성원, 관리형 모델, 호스팅을 추가합니다. 소스 코드는 Functional Source License(FSL-1.1-MIT)로 GitHub에 공개되어 있고 개발자는 이를 무료 오픈소스라고 설명합니다. 라이선스 파일은 Bloks 또는 본질적으로 유사한 제품의 판매를 금지하며, 각 릴리스를 출시 2년 후 MIT로 전환합니다. README에 따르면 승인 요청에는 휴대폰에서 답할 수 있습니다.",
        bullets: [
          "라이선스: LICENSE 파일 기준 FSL-1.1-MIT이며, 개발자의 LICENSING.md에 따르면 각 버전은 출시 2년 후 MIT가 됨",
          "GitHub 저장소의 별은 약 366개이며, 현재 릴리스는 v3.4.1(2026년 12월 31일), 저장소 마지막 업데이트는 2026년 12월 31일",
          "모델을 포함하지 않으며, 에이전트는 Claude Code, Codex, Gemini, Grok 구독, API 키, OpenRouter, 또는 Ollama나 OpenAI 호환 호스트를 통한 로컬 모델을 사용",
          "개발자에 따르면 데이터를 보관하는 백엔드가 없으며, 대화·메모리·파일은 내 컴퓨터에 일반 JSON과 Markdown 파일로 저장됨",
          "iPhone과 Android 앱은 데스크톱 앱과 페어링하며, 개발자는 휴대폰에서는 아무것도 실행되지 않는다고 밝힘"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Bloks란 무엇입니까?",
        anchor: "what-is-bloks"
      },
      {
        label: "Bloks의 작동 방식: 엔진, 룸, 루틴",
        anchor: "how-it-works"
      },
      {
        label: "Bloks 받기",
        anchor: "get-it"
      },
      {
        label: "Bloks 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예시",
        anchor: "usage"
      },
      {
        label: "개인정보 보호와 보안",
        anchor: "bloks-privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "Bloks 라이선스와 가격",
        anchor: "bloks-pricing-license"
      },
      {
        label: "Bloks는 누구에게 적합합니까?",
        anchor: "who-should-use-bloks"
      },
      {
        label: "Bloks와 다른 에이전트 앱 비교",
        anchor: "bloks-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "핵심 내용: Bloks",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bloks는 개발자에 따르면 내 컴퓨터에서 AI 에이전트 팀을 운영하는 무료 데스크톱 앱(FSL-1.1-MIT, 소스는 GitHub)이며, 각 에이전트는 클라우드 구독, API 키, Ollama를 통한 로컬 모델 중 선택한 엔진을 사용합니다."
          },
          {
            type: "plain-terms",
            text: "AI 에이전트가 연락처인 메시지 앱을 떠올려 보십시오. 에이전트 하나에게 메시지를 보내거나 여러 에이전트를 룸에 모을 수 있고, 에이전트는 내 폴더에서 작업하며 승인이 필요한 일을 하기 전에 먼저 묻습니다. 개발자는 대화, 메모리, 파일이 내 컴퓨터에 남는다고 밝혔지만, 각 에이전트 뒤의 모델은 선택한 엔진에 따라 클라우드 서비스일 수도 로컬 모델일 수도 있으므로 민감한 자료를 쓰기 전에 이 선택을 확인하십시오."
          }
        ],
        items: [
          "macOS, Windows, Linux용 무료 데스크톱 앱이며 현재 버전은 3.4.1, 프로젝트 마지막 업데이트는 2026년 12월 31일이고, iPhone과 Android 앱이 페어링됨",
          "라이선스는 FSL-1.1-MIT: 개발자는 프로젝트를 무료 오픈소스라고 부르며, 라이선스 파일은 Bloks 또는 본질적으로 유사한 제품의 판매를 금지하고 각 릴리스는 2년 후 MIT가 됨",
          "README 기준 엔진: 본인 요금제로 쓰는 Claude Code, Codex, Gemini CLI, Grok CLI 등, OpenRouter를 포함한 API 키, 또는 내 기기의 Ollama와 vLLM, LiteLLM 같은 OpenAI 호환 호스트",
          "개발자가 밝힌 개인정보 보호: 데이터를 보관하는 백엔드가 없고 대화·메모리·파일은 내 컴퓨터에 남으며, 엔진이 받는 내용은 설정한 엔진에 따라 달라짐",
          "선택형 유료 플랜(원격 접근, 팀 구성원, 관리형 모델, 호스팅)은 개발자의 가격 페이지에 있으며, 앱 자체는 개발자에 따르면 계정 없이 무료"
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 개발사의 웹사이트, README, 릴리스 노트를 2027년 1월 1일에 확인해 정리했습니다."
          }
        ]
      },
      overview: {
        id: "what-is-bloks",
        title: "Bloks란 무엇입니까?",
        content: "[bloks.dev](https://bloks.dev)와 [GitHub README](https://github.com/hamedgitty/bloks)에 따르면 Bloks는 스스로를 \"내 컴퓨터에 사는 AI 에이전트 팀\", \"내 컴퓨터에 사는 개인용 AI 에이전트\"라고 설명합니다. 모델 실행기가 아니라 데스크톱 앱이며, 각 에이전트는 이미 가지고 있는 엔진의 세션입니다.",
        items: [
          "README 기준 핵심 아이디어: 메시지 앱처럼 보이며 각 에이전트는 연락처, 각 룸은 그룹 채팅이고 리드 에이전트가 다른 에이전트를 조율할 수 있으며, 모두 내 컴퓨터에서 실행됨",
          "플랫폼: 데스크톱 앱은 macOS(Apple 실리콘 및 Intel), Windows, Linux를 지원하며, iPhone과 Android 앱은 데스크톱 앱과 페어링하는 보조 앱이고 README는 휴대폰에서 아무것도 실행되지 않는다고 밝힘",
          "성숙도: 저장소는 2026년 8월에 만들어졌고 GitHub 별은 약 366개이며 릴리스는 v3.4.1이고, 저장소 마지막 업데이트는 2026년 12월 31일",
          "개발자: LICENSE 파일에 Hamed Rahimi(저작권 2026)가 적혀 있고 사이트는 GitHub 계정 hamedgitty를 가리키며, 2026년 12월 24일에 확인한 개인정보처리방침과 이용약관에는 회사명, 주소, 국가가 적혀 있지 않음"
        ],
        note: "이 리뷰는 개발자 자신의 문서를 요약한 것이며, 에이전트가 민감한 파일을 다루게 하기 전에 아래 [개인정보 보호와 보안](#bloks-privacy)을 확인하십시오."
      },
      features: {
        id: "how-it-works",
        title: "Bloks의 작동 방식: 엔진, 룸, 루틴",
        content: "[README](https://github.com/hamedgitty/bloks)와 [bloks.dev](https://bloks.dev)에 따르면 Bloks의 기능은 다음 그룹으로 나뉩니다.",
        items: [
          "**엔진과 백업 엔진:** 각 에이전트가 자신의 엔진을 고릅니다. 구독 기반 CLI(Claude Code, Codex, Gemini CLI, Grok CLI, Cursor, Cline, OpenCode 등)부터 API 키(Gemini, Grok, Kimi, DeepSeek, Mistral, Llama, Groq, OpenRouter), Ollama와 모든 OpenAI 호환 호스트까지 가능하며, 에이전트에 백업 엔진을 지정하면 주 모델이 한도에 도달했을 때 이어받습니다",
          "**룸과 리드:** 룸은 에이전트용 그룹 채팅입니다. 다른 에이전트의 답을 모아 하나의 결과로 내놓는 리드를 지정할 수 있으며, 개발자에 따르면 리드는 추가 도움을 요청할 수 있지만 내 동의 없이는 누구도 추가되지 않습니다",
          "**승인:** 에이전트가 묻기 전에 얼마나 할 수 있는지 설정하며, README에 따르면 승인 카드는 내가 답할 때까지 작업을 멈춥니다. 질문과 승인은 iPhone과 Android 앱으로도 전달될 수 있습니다",
          "**루틴과 감시:** 에이전트는 일정에 따라 실행되거나 폴더, 웹 페이지, 피드를 감시할 수 있습니다. 개발자는 루틴이 Bloks가 열려 있는 동안 실행되며 컴퓨터가 절전 상태일 때 놓친 실행은 건너뛴다고 밝혔습니다",
          "**읽을 수 있는 메모리:** 각 에이전트는 메모리를 워크스페이스 폴더 안에 일반 Markdown 파일로 저장하며, 열어서 편집할 수 있는 MEMORY.md도 포함됩니다",
          "**워크스페이스와 사람:** 분리된 워크스페이스마다 에이전트, 메모리, 키, 룸이 따로 있으며, 유료 Bloks Team 플랜에서는 역할과 1인당 지출 한도를 정해 구성원을 초대할 수 있습니다",
          "**커넥터와 MCP:** 에이전트에는 Telegram, Slack, Discord, 이메일로 연락할 수 있고, README에 따르면 Bloks 자체가 다른 AI 앱이 쓸 수 있는 MCP 서버이며 에이전트에 MCP 서버를 연결할 수도 있습니다"
        ],
        note: "에이전트와 엔진별 사용량과 비용은 앱 안에 표시되며, README에 따르면 내 API 키로 동작하는 모든 엔진에 월별 지출 한도를 설정할 수 있습니다."
      },
      getIt: {
        id: "get-it",
        title: "Bloks 받기",
        content: "**Bloks는 세 가지 데스크톱 시스템 모두에서 내려받은 설치 프로그램으로 설치합니다.** macOS는 DMG, Windows는 EXE, Linux는 AppImage 또는 DEB 패키지이며, 2026년 12월 24일에 확인한 v3.4.1 릴리스 파일에 근거합니다.",
        columns: [
          "플랫폼",
          "받는 방법"
        ],
        rows: [
          {
            "플랫폼": "macOS(Apple 실리콘 또는 Intel)",
            "받는 방법": "[GitHub Releases](https://github.com/hamedgitty/bloks/releases) 또는 [bloks.dev](https://bloks.dev)의 DMG"
          },
          {
            "플랫폼": "Windows",
            "받는 방법": "[GitHub Releases](https://github.com/hamedgitty/bloks/releases)의 EXE 설치 프로그램"
          },
          {
            "플랫폼": "Linux",
            "받는 방법": "[GitHub Releases](https://github.com/hamedgitty/bloks/releases)의 AppImage 또는 DEB"
          },
          {
            "플랫폼": "iPhone / Android",
            "받는 방법": "보조 앱: [App Store](https://apps.apple.com/app/bloks-ai-agents/id6804453451), [Google Play](https://play.google.com/store/apps/details?id=dev.bloks.app)"
          },
          {
            "플랫폼": "소스 코드",
            "받는 방법": "[github.com/hamedgitty/bloks](https://github.com/hamedgitty/bloks)"
          }
        ],
        note: "현재 버전은 **3.4.1**(2026년 12월 31일 출시, 저장소 마지막 업데이트는 2026년 12월 31일)이며 [github.com/hamedgitty/bloks/releases](https://github.com/hamedgitty/bloks/releases)에 근거합니다. README에 따르면 macOS 빌드는 서명과 공증이 되어 있고 Windows와 Linux 빌드는 서명되지 않아, Windows에서는 첫 실행 시 SmartScreen이 경고합니다."
      },
      setup: {
        id: "setup",
        title: "Bloks 설치와 설정 방법",
        content: [
          "**순서는 [README](https://github.com/hamedgitty/bloks)를 따릅니다.**"
        ],
        numberedItems: [
          "[bloks.dev](https://bloks.dev) 또는 [릴리스 페이지](https://github.com/hamedgitty/bloks/releases)에서 앱을 받습니다.",
          "첫 실행 점검에서 엔진을 하나 이상 연결합니다. macOS와 Linux에서는 여러 CLI 엔진을 버튼 하나로 설치할 수 있습니다.",
          "로컬 모델을 쓰려면 Ollama를 실행합니다. Bloks가 컴퓨터 또는 `OLLAMA_HOST` 위치에서 찾습니다.",
          "에이전트를 만들고 엔진과, 묻지 않고 할 수 있는 범위를 정합니다.",
          "선택 사항: 페어링 코드를 받아 iPhone 또는 Android 앱을 연결합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예시",
        items: [
          "**리더가 있는 방.** 여러 에이전트를 한 방에 넣고 리더가 답을 하나로 모으게 합니다.",
          "**루틴과 감시.** 일정에 따라 실행하거나 폴더, 웹 페이지, 피드를 지켜보게 합니다.",
          "**터미널에서.** 자체 호스팅 서버에서는 `bloks-server run Ada \"Review the open pull requests\"`로 작업을 맡기고 답을 출력합니다."
        ]
      },
      privacy: {
        id: "bloks-privacy",
        title: "개인정보 보호와 보안",
        content: "Bloks는 스스로를 로컬 우선이라고 설명합니다. [개인정보처리방침](https://bloks.dev/privacy)과 README에 따르면 대화, 키, 에이전트 메모리, 작업 파일은 내 컴퓨터에 남고 Bloks로 전송되지 않습니다.",
        items: [
          "개인정보처리방침에 따르면 `~/.bloks` 폴더를 삭제하면 Bloks가 아는 모든 것이 지워지며, README는 프로젝트에 데이터를 보관하는 백엔드가 없다고 밝힙니다",
          "메시지는 내가 설정한 엔진과 제공업체로 해당 제공업체의 약관에 따라 전달됩니다. 개발자는 선택형 유료 모델인 Bloks AI에 대한 요청이 자사 게이트웨이를 거치며 요청 횟수는 보관하지만 내용은 보관하지 않는다고 밝혔습니다",
          "개인정보처리방침에 따르면 웹사이트 bloks.dev는 2026년 10월 27일부터 Google Analytics 4를 사용하며, 앱 자체는 분석 데이터를 보내지 않습니다",
          "[SECURITY.md](https://github.com/hamedgitty/bloks/blob/main/SECURITY.md)는 에이전트가 파일을 읽고, 로그인된 계정을 사용하고, 컴퓨터를 조작할 수 있다고 명시합니다. README에 따르면 승인 카드는 답할 때까지 작업을 멈추고, 휴대폰 접근을 켜지 않는 한 로컬 서버는 루프백에서만 수신합니다",
          "README는 키를 시스템 키체인이 아닌 권한을 제한한 파일에 저장하는 것을 아직 해결되지 않은 최우선 보안 과제로 꼽습니다",
          "Bloks는 내가 입력한 내용과 에이전트가 읽는 파일을 다루므로, 다른 사람의 메시지, 녹음, 개인 정보를 거치게 하기 전에 동의 여부와 적용되는 개인정보 보호 규정을 확인하십시오. 이는 법률 자문이 아닙니다"
        ],
        note: "2026년 12월 24일에 확인한 개인정보처리방침과 이용약관에는 회사명, 주소, 국가가 적혀 있지 않으며, 약관은 \"운영자의 설립지\"만 언급합니다."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**모든 에이전트가 로컬이라고 생각하기.** 추론이 컴퓨터에 머무는 것은 Ollama나 직접 운영하는 OpenAI 호환 서버뿐입니다.",
          "**앱을 닫아도 루틴이 돌 것이라 기대하기.** 개발사에 따르면 절전 중 놓친 실행은 건너뜁니다.",
          "**도구를 못 쓰는 사용자 지정 엔드포인트.** \"This model can use tools\"를 켜기 전에는 채팅만 됩니다.",
          "**SmartScreen에 당황하기.** Windows와 Linux 빌드는 서명되지 않았고 macOS 빌드는 서명과 공증을 받았습니다.",
          "**옛 버전에 머무르기.** 3.4.1 릴리스 노트에 따르면 에이전트는 비밀번호나 카드 칸이 채워졌다는 것만 알고 내용은 알 수 없습니다. 업데이트하십시오."
        ]
      },
      pricingLicense: {
        id: "bloks-pricing-license",
        title: "Bloks 라이선스와 가격",
        content: "개발자에 따르면 Bloks 데스크톱 앱은 계정이나 카드 없이 무료입니다. 선택형 유료 플랜이 있으며, 현재 조건은 [가격 페이지](https://bloks.dev/pricing)를 확인하십시오.",
        items: [
          "라이선스: [LICENSE](https://github.com/hamedgitty/bloks/blob/main/LICENSE) 파일 기준 MIT 미래 라이선스가 붙은 Functional Source License 1.1(FSL-1.1-MIT)이며, SPDX가 인식하는 라이선스가 아니어서 GitHub API에는 \"Other\"로 표시됩니다",
          "개발자의 [LICENSING.md](https://github.com/hamedgitty/bloks/blob/main/LICENSING.md)에 따르면 기업 규모와 관계없이 내부 사용이 허용되고, 소스를 읽고 포크하고 수정할 수 있지만 Bloks 또는 본질적으로 유사한 제품은 판매할 수 없으며, 각 버전은 출시 2년 후 MIT로 전환됩니다",
          "개발사 사이트는 Bloks를 \"무료 오픈소스\"라고 부릅니다. 위의 제한 때문에 이 페이지는 단순한 오픈소스라고 부르지 않고 라이선스 이름을 표기합니다.",
          "가격 페이지에 따르면 선택형 유료 플랜은 어디서나 접근하는 원격 접근, 팀 구성원, 관리형 AI 모델(Bloks AI), 비공개 호스팅을 추가하며, Claude Code는 항상 본인의 Claude 요금제 또는 키로 실행됩니다",
          "에이전트를 실행하는 비용은 Bloks와 별개로 선택한 구독이나 API 키의 비용이 그대로 듭니다"
        ],
        note: "선택형 플랜의 가격은 개발자의 가격 페이지에 있으며 변경될 수 있어 여기에는 반복하지 않습니다."
      },
      whoShouldUse: {
        id: "who-should-use-bloks",
        title: "Bloks는 누구에게 적합합니까?",
        content: "이미 에이전트 CLI나 API를 쓰고 있고, 단일한 독립형 로컬 모델보다 여러 에이전트를 정리해 주는 앱을 원한다면 Bloks가 가장 잘 맞습니다.",
        subsections: [
          {
            title: "Bloks를 쓰면 좋은 경우",
            list: [
              "Claude Code, Codex, Gemini, Grok을 이미 결제하고 있거나 Ollama를 운영하며, 여러 에이전트를 하나의 데스크톱 앱에서 다루고 싶은 경우",
              "에이전트를 연락처와 룸으로 두고 리드 에이전트를 세우는 방식이 마음에 들며, 승인에 휴대폰으로 답하고 싶은 경우",
              "앱이 열려 있는 동안 일정에 따라 에이전트가 계속 일하게 하는 루틴과 감시가 필요한 경우",
              "개발자가 대화, 메모리, 파일이 내 컴퓨터에 남는다고 밝힌 앱을 선호하는 경우",
              "일부 에이전트에는 Ollama를 통한 로컬 모델을, 다른 에이전트에는 클라우드 엔진을 쓰고 싶은 경우"
            ]
          },
          {
            title: "기다리거나 다른 곳을 찾아보아야 하는 경우",
            list: [
              "모든 프롬프트가 내 하드웨어에 머물러야 하는 경우: 나열된 엔진 대부분은 클라우드 서비스를 호출하며, 추론을 로컬로 유지하는 것은 Ollama 또는 직접 운영하는 호스트 경로뿐입니다",
              "제품 뒤에 이름이 알려진 회사, 주소, 관할이 필요한 경우: 개인정보처리방침과 이용약관에는 적혀 있지 않습니다",
              "처음부터 단순한 MIT 또는 Apache-2.0 조건이 필요한 경우: FSL-1.1-MIT는 Bloks 또는 본질적으로 유사한 제품의 판매를 금지합니다",
              "에이전트가 파일과 계정을 다루기 전에 독립적인 보안 감사를 원하는 경우: 확인한 페이지에는 감사가 언급되어 있지 않습니다"
            ]
          }
        ]
      },
      competitors: {
        id: "bloks-competitors",
        title: "Bloks와 다른 에이전트 앱 비교",
        content: "Bloks는 AI 에이전트 운영을 위한 데스크톱 도구 중 하나입니다. 전체 목록은 [로컬 AI 디렉터리](/ko/directory)에 있습니다.",
        items: [
          "**[MyAgents](https://myagents.io)**: macOS와 Windows용 Apache-2.0 데스크톱 워크벤치로 에이전트 작업을 예약합니다. 문서에는 로컬 모델 경로가 보이지 않았으나, Bloks는 README에서 Ollama와 OpenAI 호환 호스트를 명시합니다. [MyAgents 리뷰](/ko/power-local-llm/myagents-review)를 참조하십시오.",
          "**[Goose](https://goose-docs.ai)**: 코딩, 자동화, 워크플로를 위한 Apache-2.0 에이전트로, 개발자가 로컬 우선이라고 설명하며 Linux Foundation이 관리합니다. README에 따르면 Bloks는 리드 에이전트가 있는 룸과 휴대폰 승인을 더하지만 FSL-1.1-MIT이며 어떤 조직도 밝히지 않습니다. [Goose 리뷰](/ko/power-local-llm/goose-review)를 참조하십시오.",
          "**[multica](https://multica.ai)**: Claude Code, Cursor 같은 코딩 에이전트의 작업을 배정·추적·검토하는 셀프호스팅 워크스페이스로, 소스 공개형 라이선스입니다. Bloks는 메시지 형태의 인터페이스를 가진 데스크톱 앱이며 휴대폰 페어링은 선택 사항입니다. [multica 리뷰](/ko/power-local-llm/multica-review)를 참조하십시오."
        ],
        note: "이 목록이 전부는 아닙니다. [Local AI Directory](/ko/directory)에는 Bloks 자체의 디렉터리 항목을 포함해 정기적으로 갱신되는 전체 목록이 있습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Bloks는 AI 모델을 로컬에서 실행합니까?",
            a: "Bloks 자체에는 모델이 포함되어 있지 않습니다. README에 따르면 각 에이전트는 선택한 엔진을 사용합니다. Ollama와 vLLM, LiteLLM 같은 OpenAI 호환 호스트는 내 기기에서 모델을 실행할 수 있고, Claude Code, Codex, Gemini CLI, API 키, OpenRouter는 본인의 요금제나 키로 클라우드 서비스를 호출합니다. 따라서 에이전트가 로컬인지는 선택에 달려 있습니다."
          },
          {
            q: "Bloks는 무료입니까?",
            a: "개발자에 따르면 그렇습니다. 데스크톱 앱은 계정이나 카드 없이 무료이며, 선택형 유료 플랜은 원격 접근, 팀 구성원, 관리형 모델, 호스팅을 추가합니다. 현재 플랜 가격은 개발자의 [가격 페이지](https://bloks.dev/pricing)에 있습니다."
          },
          {
            q: "Bloks는 오픈소스입니까?",
            a: "개발자는 무료 오픈소스라고 부르며 코드를 GitHub에 공개합니다. 라이선스는 FSL-1.1-MIT로, 개발자의 LICENSING.md에 따르면 Bloks 또는 본질적으로 유사한 제품의 판매를 금지하고 각 릴리스를 출시 2년 후 MIT로 전환합니다."
          },
          {
            q: "Bloks는 휴대폰에서 실행됩니까?",
            a: "아니요. iPhone과 Android 앱은 데스크톱 앱과 페어링하며, README는 휴대폰에서 아무것도 실행되지 않는다고 밝힙니다. 휴대폰은 컴퓨터의 에이전트를 보여 주고 승인에 답할 수 있게 해 줍니다."
          },
          {
            q: "Bloks는 내 데이터를 어디에 저장합니까?",
            a: "개발자에 따르면 내 컴퓨터의 폴더(개인 워크스페이스는 `~/.bloks`)에 일반 JSON과 Markdown 파일로 저장되며, 프로젝트에는 데이터를 보관하는 백엔드가 없습니다. 내가 설정한 엔진이나 커넥터가 받는 내용은 해당 제공업체의 약관을 따릅니다."
          },
          {
            q: "Bloks는 누가 만듭니까?",
            a: "LICENSE 파일에 Hamed Rahimi(저작권 2026)가 적혀 있고 GitHub 계정은 hamedgitty입니다. 개인정보처리방침과 이용약관에는 회사명, 주소, 국가가 없습니다."
          },
          {
            q: "Bloks는 한국어를 지원합니까?",
            a: "README에 따르면 인터페이스는 영어, 스페인어, 프랑스어, 독일어, 브라질 포르투갈어, 일본어, 중국어 간체로 제공되며 한국어는 이 목록에 없습니다. 에이전트는 사용자가 쓴 언어로 답하므로 한국어로 질문할 수 있고, 서버가 보내는 일부 알림은 영어로 남습니다."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        links: [
          {
            url: "https://bloks.dev",
            title: "Bloks",
            description: "공식 홈페이지: 제품 설명, Ollama를 포함한 지원 엔진, 다운로드 링크."
          },
          {
            url: "https://bloks.dev/pricing",
            title: "Bloks 가격",
            description: "개발자의 플랜과 데스크톱 앱이 무료라는 설명, 2026년 12월 24일에 확인."
          },
          {
            url: "https://bloks.dev/privacy",
            title: "Bloks 개인정보처리방침",
            description: "데이터 처리, 제3자, 웹사이트 분석, 연락처이며 개발자가 표기한 문서 날짜는 2026년 10월 28일."
          },
          {
            url: "https://bloks.dev/terms",
            title: "Bloks 이용약관",
            description: "서비스 약관이며 준거법은 국가를 밝히지 않은 채 운영자의 설립지 법률로 표기됨."
          },
          {
            url: "https://github.com/hamedgitty/bloks",
            title: "GitHub의 Bloks",
            description: "공식 저장소: 설치, 엔진, 개인정보 보호, 보안 섹션이 있는 README, 별 수, 릴리스 이력."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/LICENSING.md",
            title: "Bloks 라이선스 개요",
            description: "개발자가 작성한 FSL-1.1-MIT의 쉬운 요약."
          },
          {
            url: "https://github.com/hamedgitty/bloks/blob/main/SECURITY.md",
            title: "Bloks 보안 정책",
            description: "개발자의 신뢰 모델과 취약점 신고 방법."
          },
          {
            url: "https://github.com/hamedgitty/bloks/releases",
            title: "Bloks GitHub 릴리스",
            description: "버전 3.4.1, 플랫폼별 설치 프로그램, 릴리스 이력을 확인, 2026년 12월 24일에 확인."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Local AI Directory](/ko/directory): 이 글이 속한 로컬 AI 도구 전체 목록으로, Bloks의 디렉터리 항목을 포함합니다.",
          "[MyAgents 리뷰](/ko/power-local-llm/myagents-review): 에이전트 작업을 예약하고 에이전트를 메시지 앱에 연결하는 데스크톱 에이전트 워크벤치.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review): 코딩과 자동화를 위한, Linux Foundation이 관리하는 로컬 우선 AI 에이전트.",
          "[multica 리뷰](/ko/power-local-llm/multica-review): 코딩 에이전트의 작업을 배정하고 검토하는 셀프호스팅 워크스페이스."
        ]
      }
    },
    twitterDescription: "내 컴퓨터의 AI 에이전트 팀에게 메시지를 보내고 휴대폰에서 승인 요청에 답합니다. 설치, 라이선스, 대안.",
    originalSource: "https://bloks.dev"
  }
}
