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
  en: {
    originalSource: 'https://deskdive.dev/',
    nugget: {
      angle: 'unsigned builds, no paid audit',
      fact: 'Per the maker’s security page, macOS archives are unsigned and not notarized, Windows archives currently ship unsigned while the signing certificate is pending, and no paid independent penetration test has been completed.',
      sourceUrl: 'https://github.com/lymvista/DeskDive/blob/main/SECURITY.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeskDive Review: Unsigned Builds and No Paid Audit Yet',
    seoTitle: 'DeskDive Review: Unsigned Builds, No Paid Audit Yet',
    intro: 'DeskDive is a free Rust program that, per its maker, lets an AI model or coding agent see your screen and use the mouse and keyboard on Linux, macOS and Windows. This review reflects its website, README, security page and release notes read on 25 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'DeskDive lets AI agents control your desktop and can use local Ollama. Per its maker, macOS and Windows builds are unsigned. Data flow, license, setup.',
    twitterDescription: 'DeskDive lets AI agents control your desktop and can use local Ollama. Per its maker, macOS and Windows builds are unsigned. Data flow, license, setup.',
    audience: 'People who want to know whether DeskDive can run with a local model, what its unsigned downloads and missing audit mean, what leaves the computer, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeskDive review',
    targetKeywords: [
      'deskdive review',
      'deskdive ai',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive unsigned',
      'deskdive desktop control agent',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive (version 0.5.1, released 25 December 2026) is a free command-line and terminal program under an MIT-or-Apache-2.0 license that gives a model screen access and mouse and keyboard control; per the maker’s security page, its macOS builds are unsigned and not notarized, its Windows releases currently ship unsigned, and no paid independent penetration test has been done.** It can use a local Ollama model, and every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Can DeskDive run with a local model?',
        answer: 'Yes, per its documentation: you point the brain role at Ollama on 127.0.0.1 and the project says nothing then leaves the machine. Cloud providers are optional, and any address other than loopback counts as outside the computer.',
        bullets: [
          'It installs from a script or from release archives for Linux, macOS and Windows.',
          'It can also attach to coding agents such as Claude Code or Codex as a local MCP server.',
          'Per the README, a physical mouse or keyboard input pauses a run, and the Confirm button can only be clicked locally.',
          'The default setup has no model connected; you add one.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install DeskDive',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is DeskDive?',
        anchor: 'what-is-deskdive',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive is a Rust program that lets a model or coding agent look at the screen and use the mouse and keyboard, with local or cloud models.',
          },
          {
            type: 'plain-terms',
            text: 'You install one binary, connect Ollama or a cloud provider, and either run its terminal console or let a coding agent call it over MCP.',
          },
        ],
        items: [
          'Maintenance: version 0.5.1 was published on 25 December 2026, after v0.5.0 the same day, and GitHub lists the repository as created on 15 December 2026; no stale-project warning applies.',
          'Setup: one install script or one archive per platform; no model is connected by default.',
          'Models: Ollama on loopback for local use, or DeepSeek, Gemini, Qwen, Anthropic and OpenAI-compatible endpoints you configure.',
          'Maker: a GitHub user account; the site has no about or privacy page, and GOVERNANCE.md says it is maintained by its creator.',
          'Basis: website, README, SECURITY.md and release notes, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked DeskDive. Speed, safety and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install DeskDive',
        content: '**DeskDive controls your mouse and keyboard and can send screenshots to a cloud provider, so read its unsigned-build and data-flow notes before you run it.**',
        items: [
          'What the website does not lead with: per the [security page](https://deskdive.dev/what-leaves-your-computer/) and [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), macOS archives are unsigned and not notarized, Windows archives currently ship unsigned while the certificate is pending, and no paid independent penetration test has been completed.',
          'Known limits: the README says Wayland support is capture-only pending hardware verification and that X11 is the full-featured Linux path; a user-reported issue about local grounding models was open at the time of reading.',
          'Be careful: a model with screen and input access can act on what it sees, and the maker states that no desktop agent can guarantee full immunity from instructions hidden in web pages or app text. Per the security page, a non-loopback address, including one on your home network, sends screen data off the computer.',
          'Alternatives: [Cua](/power-local-llm/cua-review), [usecomputer](/power-local-llm/usecomputer-review) or [Open Interpreter](/power-local-llm/open-interpreter-review), depending on whether you want sandboxes, a plain command-line layer or a code-running agent.',
          'What this page adds: unsigned-build, audit, local-model and data-flow facts in one place; the maker says deskdive.org is an unofficial site.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested DeskDive.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'What Is DeskDive?',
        content: [
          '**DeskDive is a single Rust binary (the maker sets a 21 MiB ceiling) that runs a local daemon and a command-line interface so a model can observe the screen and operate the desktop.** Per the README, you can use it standalone through a terminal console with voice and on-screen annotations, or connect it to coding agents over stdio MCP with `deskdive connect`.',
          'The project is published on GitHub as [lymvista/DeskDive](https://github.com/lymvista/DeskDive) and on [deskdive.dev](https://deskdive.dev/), whose pages are in English with translated READMEs. The README describes it as an alternative to OpenAI’s Skydive; PromptQuorum has not compared them. The site names no company or person as operator, and its about and privacy addresses return a not-found page.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**DeskDive is downloaded as one archive per platform from GitHub Releases, or installed with a script from deskdive.dev.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Linux x86-64',
            'How to get it': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            Option: 'Linux ARM64',
            'How to get it': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            Option: 'Mac, Apple Silicon',
            'How to get it': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            Option: 'Mac, Intel',
            'How to get it': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            Option: 'Windows (x64)',
            'How to get it': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            Option: 'Install script (Linux, Mac)',
            'How to get it': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            Option: 'Install script (Windows)',
            'How to get it': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            Option: 'Checksums',
            'How to get it': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            Option: 'Website',
            'How to get it': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            Option: 'Privacy and security',
            'How to get it': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: 'Version reviewed: 0.5.1, published on 25 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The maker says to verify downloads against SHA256SUMS, and the install scripts run code piped from the web, so read them first. The project is free; no paid plan was found. PromptQuorum did not download or run it.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**DeskDive needs no GPU by default; what you need depends on the model you connect and on your desktop.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Linux',
            'What the sources say': 'X11 is full-featured; Wayland is capture-only; GLIBC 2.39 or newer',
          },
          {
            Item: 'macOS',
            'What the sources say': 'Apple Silicon or Intel; Screen Recording and Accessibility permissions',
          },
          {
            Item: 'Windows',
            'What the sources say': 'x64 archive',
          },
          {
            Item: 'Local model',
            'What the sources say': 'Ollama on 127.0.0.1 with a model you choose',
          },
          {
            Item: 'Local speech',
            'What the sources say': 'An OpenAI-compatible Whisper server on loopback',
          },
          {
            Item: 'Source build',
            'What the sources say': 'Rust 1.89 or newer',
          },
        ],
        note: 'No minimum RAM or disk figure was found, so speed on your computer is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the README or the project’s pages; none has been tested.**',
        ],
        items: [
          '**MCP for coding agents.** `deskdive connect` registers it with Claude Code, Codex, OpenCode, Cursor, Antigravity or GitHub Copilot CLI and exposes six stdio tools.',
          '**Standalone console.** `deskdive ui` opens a terminal console with voice, on-screen annotations and eight interface languages.',
          '**Safety modes.** Standard asks before risky steps, Reduced and Unattended skip some prompts, and Guide only annotates without sending input.',
          '**Human takeover.** Physical mouse or keyboard input, or pressing Esc twice, pauses a run; the Confirm button must be clicked on the desktop and cannot be approved over MCP.',
          '**Model roles.** Separate settings for speech, brain, decide, motor and verify, with a spending cap per session for cloud providers.',
          '**Launching other agents.** It can start installed agent command-line tools such as Claude Code or Codex from its own console.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the maker, DeskDive has no built-in analytics or crash uploader, and with Ollama and Whisper on 127.0.0.1 nothing leaves the machine.** The security page lists what each role sends when it points to a remote host: screen frames, prompts and optional microphone audio go to the provider you configure, and a private network address counts as outside the computer.',
          'Per the same page, local files include plaintext API keys in a private config folder, usage logs, optional memory notes and opt-in recordings; the page says log files hold diagnostics without prompts, screenshots or keys. It also says clearing memory is not guaranteed in every case. The site has no separate privacy policy page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainers’ statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who already use a coding agent** and want it to see and operate a desktop through MCP.',
          '**People who run Ollama** and want a local vision model to drive a desktop on their own machine.',
          '**Linux X11 users**, where the README calls the project full-featured.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Reliability and speed.** The timings in the README are the maker’s; PromptQuorum ran no tasks.',
          '**Privacy and safety claims.** The no-telemetry and local-only statements were not checked against the code or network traffic.',
          '**Local model fit.** The pages read name no specific local vision model, so quality with Ollama is unknown.',
          '**Maturity.** GitHub shows a repository created on 15 December 2026 and two releases on 25 December, and GOVERNANCE.md says one creator maintains it.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Cua](/power-local-llm/cua-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free tools, paid hosted plans / MIT (parts FSL-1.1-MIT)',
            'Key difference': 'Open-source tools and sandboxes that let agents operate desktop apps',
          },
          {
            App: '[usecomputer](/power-local-llm/usecomputer-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Command-line tool for screenshots, clicks and typing; no model included',
          },
          {
            App: '[Open Interpreter](/power-local-llm/open-interpreter-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Lets a model run code and control the computer',
          },
          {
            App: '[OpenClaw](/power-local-llm/openclaw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Orchestration framework for agent workflows',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against DeskDive.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can DeskDive work without internet?',
            a: 'The docs say a setup with Ollama and Whisper on loopback keeps data on the machine. PromptQuorum has not tested DeskDive with the network off.',
          },
          {
            q: 'Does DeskDive replace my coding agent?',
            a: 'No. Per the README, the agent keeps its own providers and calls DeskDive as a tool, or DeskDive launches an installed agent command-line tool.',
          },
          {
            q: 'Is it safe to let it control my computer?',
            a: 'The maker built a local Confirm click and physical takeover for this, but says no agent can be fully immune to hidden instructions. Start with Guide mode, which per the README only observes and annotates. This is not security advice.',
          },
          {
            q: 'Is deskdive.org the official site?',
            a: 'No. The README and website say official downloads are only on deskdive.dev and GitHub Releases, and that deskdive.org is unaffiliated.',
          },
          {
            q: 'Who makes DeskDive, and what is the latest version?',
            a: 'GOVERNANCE.md says it is maintained by its creator, whose GitHub account is lymvista; no company or country is given, so the directory shows no headquarters flag. The latest release is [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1), published on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DeskDive is a fast-moving, free program that, per its maker, lets models and coding agents operate a desktop and works with a local Ollama model. Against that, the maker reports that its macOS and Windows builds are unsigned and that no paid independent audit has been done, Wayland is capture-only, no hardware or local-model guidance was found, and none of its safety, privacy or speed claims was tested here. Verify the checksums, start in Guide mode, and keep screen-sharing providers off sensitive work.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[DeskDive website](https://deskdive.dev/) — product summary, checked 25 December 2026.',
          '[Local-first setup](https://deskdive.dev/local-first/) — loopback and hybrid configuration examples.',
          '[What leaves your computer](https://deskdive.dev/what-leaves-your-computer/) — data flow by role, local files and signing status.',
          '[DeskDive on GitHub](https://github.com/lymvista/DeskDive) — README, license files, GOVERNANCE.md and release v0.5.1.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — signing and audit status.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Cua Review](/power-local-llm/cua-review) — open-source tools that let agents operate desktop apps.',
          '[usecomputer Review](/power-local-llm/usecomputer-review) — a command-line layer for screenshots and input.',
          '[Open Interpreter Review](/power-local-llm/open-interpreter-review) — a model that runs code and controls the computer.',
          '[OpenClaw Review](/power-local-llm/openclaw-review) — an orchestration framework for agent workflows.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeskDive Review: Unsigned Builds and No Paid Audit Yet',
      description: 'DeskDive review: Rust program that lets models and coding agents control a desktop, with local Ollama support. Unsigned builds, audit status, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/deskdive-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a desktop-control agent tool that can use local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'DeskDive',
          url: 'https://deskdive.dev/',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, Windows, Linux',
          softwareVersion: '0.5.1',
          license: [
            'https://opensource.org/license/mit',
            'https://www.apache.org/licenses/LICENSE-2.0',
          ],
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/deskdive-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'DeskDive Review',
          item: 'https://www.promptquorum.com/power-local-llm/deskdive-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeskDive-Rezension: Unsignierte Builds und noch kein bezahltes Audit',
    seoTitle: 'DeskDive-Rezension: Unsigniert, kein bezahltes Audit',
    intro: 'DeskDive ist ein kostenloses Rust-Programm, mit dem laut Hersteller ein KI-Modell oder Coding-Agent Ihren Bildschirm sieht und Maus und Tastatur unter Linux, macOS und Windows bedient. Diese Rezension gibt Website, README, Sicherheitsseite und Release-Notizen wieder, gelesen am 25. Dezember 2026; PromptQuorum hat DeskDive weder installiert noch ausgeführt.',
    metaDescription: 'DeskDive lässt KI-Agenten den Desktop steuern und nutzt lokales Ollama. Laut Hersteller sind macOS- und Windows-Builds unsigniert. Datenfluss, Lizenz.',
    twitterDescription: 'DeskDive lässt KI-Agenten den Desktop steuern und nutzt lokales Ollama. Laut Hersteller sind macOS- und Windows-Builds unsigniert. Datenfluss, Lizenz.',
    audience: 'Menschen, die wissen möchten, ob DeskDive mit einem lokalen Modell läuft, was unsignierte Downloads und das fehlende Audit bedeuten, was den Rechner verlässt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeskDive Rezension',
    targetKeywords: [
      'deskdive rezension',
      'deskdive ki',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive unsigniert',
      'deskdive desktop steuerung agent',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive (Version 0.5.1, veröffentlicht am 25. Dezember 2026) ist ein kostenloses Kommandozeilen- und Terminalprogramm unter MIT-oder-Apache-2.0-Lizenz, das einem Modell Bildschirmzugriff sowie Maus- und Tastatursteuerung gibt; laut Sicherheitsseite des Herstellers sind die macOS-Builds unsigniert und nicht notarisiert, die Windows-Releases erscheinen derzeit unsigniert, und ein bezahlter unabhängiger Penetrationstest wurde nicht durchgeführt.** Es kann ein lokales Ollama-Modell nutzen, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Kann DeskDive mit einem lokalen Modell laufen?',
        answer: 'Ja, laut Dokumentation: Sie richten die Rolle „brain“ auf Ollama unter 127.0.0.1, und dann verlässt laut Projekt nichts den Rechner. Cloud-Anbieter sind optional, und jede Adresse außerhalb von Loopback gilt als außerhalb des Rechners.',
        bullets: [
          'Es lässt sich per Skript oder aus Release-Archiven für Linux, macOS und Windows installieren.',
          'Es kann auch als lokaler MCP-Server an Coding-Agenten wie Claude Code oder Codex andocken.',
          'Laut README pausiert jede physische Maus- oder Tastatureingabe einen Lauf, und die Bestätigung ist nur lokal per Klick möglich.',
          'In der Standardeinrichtung ist kein Modell verbunden; Sie fügen eines hinzu.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Bevor Sie DeskDive installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist DeskDive?',
        anchor: 'what-is-deskdive',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive ist ein Rust-Programm, mit dem ein Modell oder Coding-Agent den Bildschirm ansieht und Maus und Tastatur bedient, mit lokalen oder Cloud-Modellen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine Binärdatei, verbinden Ollama oder einen Cloud-Anbieter und nutzen entweder die Terminalkonsole oder lassen einen Coding-Agenten sie per MCP aufrufen.',
          },
        ],
        items: [
          'Pflege: Version 0.5.1 erschien am 25. Dezember 2026, nach v0.5.0 am selben Tag, und GitHub nennt den 15. Dezember 2026 als Erstellungsdatum des Repositorys; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Einrichtung: ein Installationsskript oder ein Archiv pro Plattform; standardmäßig ist kein Modell verbunden.',
          'Modelle: Ollama über Loopback für den lokalen Betrieb, oder DeepSeek, Gemini, Qwen, Anthropic und OpenAI-kompatible Endpunkte, die Sie einrichten.',
          'Hersteller: ein GitHub-Konto; die Website hat keine Über-uns- oder Datenschutzseite, und GOVERNANCE.md nennt den Ersteller als Betreuer.',
          'Grundlage: Website, README, SECURITY.md und Release-Notizen, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat DeskDive weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Sicherheit und Datenschutz unten sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie DeskDive installieren',
        content: '**DeskDive steuert Maus und Tastatur und kann Screenshots an einen Cloud-Anbieter senden. Lesen Sie daher die Hinweise zu unsignierten Builds und zum Datenfluss, bevor Sie es starten.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Laut [Sicherheitsseite](https://deskdive.dev/what-leaves-your-computer/) und [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) sind macOS-Archive unsigniert und nicht notarisiert, Windows-Archive derzeit unsigniert, solange das Zertifikat aussteht, und ein bezahlter unabhängiger Penetrationstest wurde nicht abgeschlossen.',
          'Bekannte Grenzen: Laut README ist die Wayland-Unterstützung nur Bildaufnahme und wartet auf Hardware-Prüfung, X11 ist der vollständige Linux-Weg; ein von Nutzern gemeldetes Problem mit lokalen Grounding-Modellen war zum Lesezeitpunkt offen.',
          'Vorsicht: Ein Modell mit Bildschirm- und Eingabezugriff kann auf das reagieren, was es sieht, und der Hersteller betont, dass kein Desktop-Agent vollständig gegen versteckte Anweisungen in Webseiten oder App-Texten gefeit ist. Laut Sicherheitsseite sendet eine Adresse außerhalb von Loopback, auch im Heimnetz, Bildschirmdaten vom Rechner weg.',
          'Alternativen: [Cua](/de/power-local-llm/cua-review), [usecomputer](/de/power-local-llm/usecomputer-review) oder [Open Interpreter](/de/power-local-llm/open-interpreter-review), je nachdem, ob Sie Sandboxes, eine schlanke Kommandozeilenschicht oder einen Code ausführenden Agenten wollen.',
          'Was diese Seite ergänzt: Fakten zu unsignierten Builds, Audit, lokalem Modell und Datenfluss an einer Stelle; laut Hersteller ist deskdive.org keine offizielle Seite.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat DeskDive nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'Was ist DeskDive?',
        content: [
          '**DeskDive ist eine einzelne Rust-Binärdatei (der Hersteller nennt eine Obergrenze von 21 MiB), die einen lokalen Daemon und eine Kommandozeilenschnittstelle startet, damit ein Modell den Bildschirm beobachten und den Desktop bedienen kann.** Laut README nutzen Sie es eigenständig über eine Terminalkonsole mit Sprache und Bildschirmmarkierungen oder verbinden es mit `deskdive connect` per stdio-MCP mit Coding-Agenten.',
          'Das Projekt liegt bei GitHub als [lymvista/DeskDive](https://github.com/lymvista/DeskDive) und auf [deskdive.dev](https://deskdive.dev/), deren Seiten englisch sind, mit übersetzten READMEs. Die README beschreibt es als Alternative zu OpenAIs Skydive; PromptQuorum hat beide nicht verglichen. Die Website nennt weder Firma noch Person als Betreiber, und ihre Adressen für „Über uns“ und Datenschutz liefern eine Fehlerseite.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**DeskDive wird als ein Archiv pro Plattform von GitHub Releases geladen oder mit einem Skript von deskdive.dev installiert.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Linux x86-64',
            'So erhalten Sie es': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            Option: 'Linux ARM64',
            'So erhalten Sie es': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            Option: 'Mac, Apple Silicon',
            'So erhalten Sie es': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            Option: 'Mac, Intel',
            'So erhalten Sie es': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            Option: 'Windows (x64)',
            'So erhalten Sie es': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            Option: 'Installationsskript (Linux, Mac)',
            'So erhalten Sie es': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            Option: 'Installationsskript (Windows)',
            'So erhalten Sie es': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            Option: 'Prüfsummen',
            'So erhalten Sie es': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            Option: 'Datenschutz und Sicherheit',
            'So erhalten Sie es': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: 'Geprüfte Version: 0.5.1, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht und damit das neueste Upstream-Update zum Prüfzeitpunkt. Der Hersteller rät, Downloads mit SHA256SUMS zu prüfen; die Installationsskripte führen aus dem Netz geladenen Code aus, lesen Sie sie also vorher. Das Projekt ist kostenlos; ein Bezahlplan wurde nicht gefunden. PromptQuorum hat es nicht heruntergeladen oder ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**DeskDive braucht standardmäßig keine GPU; was Sie brauchen, hängt vom verbundenen Modell und Ihrem Desktop ab.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Linux',
            'Das sagen die Quellen': 'X11 vollständig; Wayland nur Bildaufnahme; GLIBC 2.39 oder neuer',
          },
          {
            Punkt: 'macOS',
            'Das sagen die Quellen': 'Apple Silicon oder Intel; Rechte für Bildschirmaufnahme und Bedienungshilfen',
          },
          {
            Punkt: 'Windows',
            'Das sagen die Quellen': 'x64-Archiv',
          },
          {
            Punkt: 'Lokales Modell',
            'Das sagen die Quellen': 'Ollama unter 127.0.0.1 mit einem Modell Ihrer Wahl',
          },
          {
            Punkt: 'Lokale Sprache',
            'Das sagen die Quellen': 'Ein OpenAI-kompatibler Whisper-Server über Loopback',
          },
          {
            Punkt: 'Build aus Quellen',
            'Das sagen die Quellen': 'Rust 1.89 oder neuer',
          },
        ],
        note: 'Eine Mindestangabe für RAM oder Speicher wurde nicht gefunden; die Geschwindigkeit auf Ihrem Rechner ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle Punkte unten stammen aus der README oder den Seiten des Projekts; keiner wurde getestet.**',
        ],
        items: [
          '**MCP für Coding-Agenten.** `deskdive connect` richtet es für Claude Code, Codex, OpenCode, Cursor, Antigravity oder GitHub Copilot CLI ein und stellt sechs stdio-Werkzeuge bereit.',
          '**Eigenständige Konsole.** `deskdive ui` öffnet eine Terminalkonsole mit Sprache, Bildschirmmarkierungen und acht Oberflächensprachen.',
          '**Sicherheitsmodi.** Standard fragt vor riskanten Schritten, Reduced und Unattended überspringen einige Abfragen, und Guide markiert nur, ohne Eingaben zu senden.',
          '**Menschliche Übernahme.** Physische Maus- oder Tastatureingaben oder zweimal Esc pausieren einen Lauf; die Bestätigung muss am Desktop angeklickt werden und lässt sich nicht über MCP erteilen.',
          '**Modellrollen.** Getrennte Einstellungen für Sprache, brain, decide, motor und verify, mit einem Ausgabenlimit pro Sitzung für Cloud-Anbieter.',
          '**Andere Agenten starten.** Es kann installierte Agenten-Kommandozeilenwerkzeuge wie Claude Code oder Codex aus der eigenen Konsole starten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller hat DeskDive keine eingebaute Analyse und keinen Absturzbericht-Upload, und mit Ollama und Whisper unter 127.0.0.1 verlässt nichts den Rechner.** Die Sicherheitsseite listet, was jede Rolle sendet, wenn sie auf einen entfernten Host zeigt: Bildschirmbilder, Eingaben und optional Mikrofonaudio gehen an den von Ihnen eingerichteten Anbieter, und eine Adresse im privaten Netz gilt als außerhalb des Rechners.',
          'Laut derselben Seite sind lokale Dateien unter anderem API-Schlüssel im Klartext in einem privaten Konfigurationsordner, Nutzungsprotokolle, optionale Gedächtnisnotizen und Aufnahmen auf Wunsch; laut Seite enthalten Logdateien Diagnosedaten ohne Eingaben, Screenshots oder Schlüssel. Sie sagt auch, dass das Löschen des Speichers nicht in jedem Fall garantiert ist. Eine eigene Datenschutzerklärung hat die Website nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen der Betreuer, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht tiefgehend gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Entwicklerinnen und Entwickler, die schon einen Coding-Agenten nutzen** und ihn per MCP einen Desktop sehen und bedienen lassen wollen.',
          '**Menschen, die Ollama betreiben** und ein lokales Vision-Modell den Desktop auf dem eigenen Rechner steuern lassen möchten.',
          '**Linux-X11-Nutzer**, für die die README das Projekt als vollständig bezeichnet.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Zuverlässigkeit und Geschwindigkeit.** Die Zeitangaben der README stammen vom Hersteller; PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutz- und Sicherheitsangaben.** Die Aussagen zu fehlender Telemetrie und rein lokalem Betrieb wurden nicht mit Code oder Netzwerkverkehr abgeglichen.',
          '**Eignung lokaler Modelle.** Die gelesenen Seiten nennen kein bestimmtes lokales Vision-Modell, daher ist die Qualität mit Ollama unbekannt.',
          '**Reife.** GitHub zeigt ein am 15. Dezember 2026 angelegtes Repository und zwei Releases am 25. Dezember, und GOVERNANCE.md sagt, ein Ersteller betreue es.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Cua](/de/power-local-llm/cua-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlose Werkzeuge, bezahlte Hosting-Tarife / MIT (Teile FSL-1.1-MIT)',
            'Wichtigster Unterschied': 'Quelloffene Werkzeuge und Sandboxes, mit denen Agenten Desktop-Apps bedienen',
          },
          {
            App: '[usecomputer](/de/power-local-llm/usecomputer-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Kommandozeilenwerkzeug für Screenshots, Klicks und Eingaben; kein Modell enthalten',
          },
          {
            App: '[Open Interpreter](/de/power-local-llm/open-interpreter-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Lässt ein Modell Code ausführen und den Computer steuern',
          },
          {
            App: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Orchestrierungs-Framework für Agenten-Workflows',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite. Keine wurde mit DeskDive verglichen oder getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert DeskDive ohne Internet?',
            a: 'Laut Dokumentation hält eine Einrichtung mit Ollama und Whisper über Loopback die Daten auf dem Rechner. PromptQuorum hat DeskDive nicht bei abgeschaltetem Netz getestet.',
          },
          {
            q: 'Ersetzt DeskDive meinen Coding-Agenten?',
            a: 'Nein. Laut README behält der Agent seine eigenen Anbieter und ruft DeskDive als Werkzeug auf, oder DeskDive startet ein installiertes Agenten-Kommandozeilenwerkzeug.',
          },
          {
            q: 'Ist es sicher, ihm meinen Computer zu überlassen?',
            a: 'Der Hersteller hat dafür einen lokalen Bestätigungsklick und physische Übernahme gebaut, sagt aber, dass kein Agent vollständig gegen versteckte Anweisungen gefeit ist. Beginnen Sie mit dem Guide-Modus, der laut README nur beobachtet und markiert. Das ist keine Sicherheitsberatung.',
          },
          {
            q: 'Ist deskdive.org die offizielle Seite?',
            a: 'Nein. README und Website sagen, offizielle Downloads gibt es nur auf deskdive.dev und bei GitHub Releases, und deskdive.org gehöre nicht dazu.',
          },
          {
            q: 'Wer steckt hinter DeskDive, und was ist die neueste Version?',
            a: 'GOVERNANCE.md sagt, der Ersteller betreue es; sein GitHub-Konto ist lymvista, eine Firma oder ein Land wird nicht genannt, daher zeigt das Verzeichnis keine Länderflagge. Das neueste Release ist [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1), veröffentlicht am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'DeskDive ist ein schnell wachsendes, kostenloses Programm, mit dem laut Hersteller Modelle und Coding-Agenten einen Desktop bedienen und das mit einem lokalen Ollama-Modell läuft. Dagegen sind laut Hersteller die macOS- und Windows-Builds unsigniert und ein bezahltes unabhängiges Audit fehlt; Wayland ist nur Bildaufnahme, Hardware- und Modellhinweise fehlen, und keine Aussage zu Sicherheit, Datenschutz oder Geschwindigkeit wurde hier getestet. Prüfen Sie die Prüfsummen, beginnen Sie im Guide-Modus und halten Sie Bildschirm-Anbieter aus sensiblen Arbeiten heraus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[DeskDive-Website](https://deskdive.dev/) — Produktüberblick, geprüft am 25. Dezember 2026.',
          '[Local-first-Einrichtung](https://deskdive.dev/local-first/) — Beispielkonfigurationen für Loopback und Hybridbetrieb.',
          '[Was den Rechner verlässt](https://deskdive.dev/what-leaves-your-computer/) — Datenfluss je Rolle, lokale Dateien und Signaturstatus.',
          '[DeskDive auf GitHub](https://github.com/lymvista/DeskDive) — README, Lizenzdateien, GOVERNANCE.md und Release v0.5.1.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — Signatur- und Audit-Status.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Cua-Rezension](/de/power-local-llm/cua-review) — quelloffene Werkzeuge, mit denen Agenten Desktop-Apps bedienen.',
          '[usecomputer-Rezension](/de/power-local-llm/usecomputer-review) — eine Kommandozeilenschicht für Screenshots und Eingaben.',
          '[Open-Interpreter-Rezension](/de/power-local-llm/open-interpreter-review) — ein Modell, das Code ausführt und den Computer steuert.',
          '[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Orchestrierungs-Framework für Agenten-Workflows.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Reseña de DeskDive: compilaciones sin firmar y sin auditoría de pago',
    seoTitle: 'Reseña de DeskDive: sin firmar y sin auditoría de pago',
    intro: 'DeskDive es un programa gratuito en Rust que, según su creador, permite que un modelo de IA o un agente de programación vea tu pantalla y use el ratón y el teclado en Linux, macOS y Windows. Esta reseña recoge su sitio web, README, página de seguridad y notas de versión, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'DeskDive deja que agentes de IA controlen tu escritorio y puede usar Ollama local. Según su creador, las versiones de macOS y Windows no están firmadas.',
    twitterDescription: 'DeskDive deja que agentes de IA controlen tu escritorio y puede usar Ollama local. Según su creador, las versiones de macOS y Windows no están firmadas.',
    audience: 'Personas que quieren saber si DeskDive puede funcionar con un modelo local, qué implican sus descargas sin firmar y la falta de auditoría, qué datos salen del equipo y qué afirmaciones las fuentes no confirman.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de DeskDive',
    targetKeywords: [
      'reseña de deskdive',
      'deskdive ia',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive sin firmar',
      'deskdive agente de control de escritorio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive (versión 0.5.1, publicada el 25 de diciembre de 2026) es un programa gratuito de línea de comandos y terminal, con licencia MIT o Apache-2.0, que da a un modelo acceso a la pantalla y control del ratón y el teclado; según la página de seguridad de su creador, las compilaciones de macOS no están firmadas ni notarizadas, las versiones de Windows se publican por ahora sin firmar y no se ha hecho una prueba de penetración independiente de pago.** Puede usar un modelo local de Ollama, y todo lo descrito aquí son afirmaciones del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Puede DeskDive funcionar con un modelo local?',
        answer: 'Sí, según su documentación: apuntas el rol «brain» a Ollama en 127.0.0.1 y, según el proyecto, nada sale del equipo. Los proveedores en la nube son opcionales, y cualquier dirección que no sea loopback cuenta como fuera del equipo.',
        bullets: [
          'Se instala con un script o con los archivos de versión para Linux, macOS y Windows.',
          'También puede conectarse como servidor MCP local a agentes de programación como Claude Code o Codex.',
          'Según el README, cualquier entrada física de ratón o teclado pausa una ejecución, y el botón Confirm solo se pulsa en local.',
          'La configuración por defecto no trae ningún modelo conectado; tú añades uno.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar DeskDive',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es DeskDive?',
        anchor: 'what-is-deskdive',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive es un programa en Rust con el que un modelo o agente de programación mira la pantalla y usa el ratón y el teclado, con modelos locales o en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas un binario, conectas Ollama o un proveedor en la nube, y usas su consola de terminal o dejas que un agente de programación lo llame por MCP.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.5.1 se publicó el 25 de diciembre de 2026, después de la v0.5.0 el mismo día, y GitHub indica que el repositorio se creó el 15 de diciembre de 2026; no se aplica aviso de proyecto obsoleto.',
          'Instalación: un script de instalación o un archivo por plataforma; por defecto no hay ningún modelo conectado.',
          'Modelos: Ollama en loopback para uso local, o endpoints de DeepSeek, Gemini, Qwen, Anthropic y compatibles con OpenAI que tú configures.',
          'Creador: una cuenta de GitHub; el sitio no tiene página de acerca de ni de privacidad, y GOVERNANCE.md dice que lo mantiene su autor.',
          'Base: sitio web, README, SECURITY.md y notas de versión, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido DeskDive. Las afirmaciones de velocidad, seguridad y privacidad de abajo son del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar DeskDive',
        content: '**DeskDive controla tu ratón y teclado y puede enviar capturas a un proveedor en la nube, así que lee sus notas sobre compilaciones sin firmar y flujo de datos antes de ejecutarlo.**',
        items: [
          'Lo que el sitio no destaca: según la [página de seguridad](https://deskdive.dev/what-leaves-your-computer/) y [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), los archivos de macOS no están firmados ni notarizados, los de Windows se publican ahora sin firmar mientras llega el certificado, y no se ha completado una prueba de penetración independiente de pago.',
          'Límites conocidos: el README dice que el soporte de Wayland es solo de captura a la espera de verificación en hardware y que X11 es la vía completa en Linux; una incidencia de usuarios sobre modelos de anclaje locales estaba abierta al leerlo.',
          'Ten cuidado: un modelo con acceso a pantalla y entrada puede actuar según lo que ve, y el creador afirma que ningún agente de escritorio puede garantizar inmunidad total ante instrucciones ocultas en páginas web o textos de apps. Según la página de seguridad, una dirección que no sea loopback, incluso en tu red doméstica, envía datos de pantalla fuera del equipo.',
          'Alternativas: [Cua](/es/power-local-llm/cua-review), [usecomputer](/es/power-local-llm/usecomputer-review) u [Open Interpreter](/es/power-local-llm/open-interpreter-review), según busques sandboxes, una capa de línea de comandos sencilla o un agente que ejecuta código.',
          'Lo que añade esta página: datos sobre compilaciones sin firmar, auditoría, modelo local y flujo de datos en un solo lugar; según el creador, deskdive.org no es un sitio oficial.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado DeskDive.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: '¿Qué es DeskDive?',
        content: [
          '**DeskDive es un único binario en Rust (el creador fija un límite de 21 MiB) que ejecuta un demonio local y una interfaz de línea de comandos para que un modelo observe la pantalla y maneje el escritorio.** Según el README, puedes usarlo por su cuenta con una consola de terminal con voz y anotaciones en pantalla, o conectarlo a agentes de programación por MCP stdio con `deskdive connect`.',
          'El proyecto está en GitHub como [lymvista/DeskDive](https://github.com/lymvista/DeskDive) y en [deskdive.dev](https://deskdive.dev/), cuyas páginas están en inglés con READMEs traducidos. El README lo presenta como alternativa a Skydive de OpenAI; PromptQuorum no los ha comparado. El sitio no nombra ninguna empresa ni persona como responsable, y sus direcciones de «acerca de» y privacidad devuelven una página de error.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**DeskDive se descarga como un archivo por plataforma desde GitHub Releases o se instala con un script de deskdive.dev.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Linux x86-64',
            'Cómo conseguirlo': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            'Opción': 'Linux ARM64',
            'Cómo conseguirlo': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            'Opción': 'Mac, Apple Silicon',
            'Cómo conseguirlo': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            'Opción': 'Mac, Intel',
            'Cómo conseguirlo': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            'Opción': 'Windows (x64)',
            'Cómo conseguirlo': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            'Opción': 'Script de instalación (Linux, Mac)',
            'Cómo conseguirlo': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            'Opción': 'Script de instalación (Windows)',
            'Cómo conseguirlo': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            'Opción': 'Sumas de verificación',
            'Cómo conseguirlo': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            'Opción': 'Privacidad y seguridad',
            'Cómo conseguirlo': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: 'Versión revisada: 0.5.1, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub, que es la última actualización del proyecto en el momento de la comprobación. El creador recomienda verificar las descargas con SHA256SUMS, y los scripts de instalación ejecutan código descargado de la red, así que léelos antes. El proyecto es gratuito; no se encontró ningún plan de pago. PromptQuorum no lo descargó ni lo ejecutó.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**DeskDive no necesita GPU por defecto; lo que necesitas depende del modelo que conectes y de tu escritorio.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Linux',
            'Lo que dicen las fuentes': 'X11 completo; Wayland solo captura; GLIBC 2.39 o superior',
          },
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': 'Apple Silicon o Intel; permisos de grabación de pantalla y accesibilidad',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'Archivo x64',
          },
          {
            Elemento: 'Modelo local',
            'Lo que dicen las fuentes': 'Ollama en 127.0.0.1 con el modelo que elijas',
          },
          {
            Elemento: 'Voz local',
            'Lo que dicen las fuentes': 'Un servidor Whisper compatible con OpenAI en loopback',
          },
          {
            Elemento: 'Compilar desde código',
            'Lo que dicen las fuentes': 'Rust 1.89 o superior',
          },
        ],
        note: 'No se encontró una cifra mínima de RAM ni de disco, así que se desconoce la velocidad en tu equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del README o de las páginas del proyecto; nada se ha probado.**',
        ],
        items: [
          '**MCP para agentes de programación.** `deskdive connect` lo registra en Claude Code, Codex, OpenCode, Cursor, Antigravity o GitHub Copilot CLI y expone seis herramientas stdio.',
          '**Consola independiente.** `deskdive ui` abre una consola de terminal con voz, anotaciones en pantalla y ocho idiomas de interfaz.',
          '**Modos de seguridad.** Standard pregunta antes de pasos arriesgados, Reduced y Unattended omiten algunas preguntas, y Guide solo anota sin enviar entradas.',
          '**Toma de control humana.** Una entrada física de ratón o teclado, o pulsar Esc dos veces, pausa una ejecución; el botón Confirm debe pulsarse en el escritorio y no puede aprobarse por MCP.',
          '**Roles del modelo.** Ajustes separados para voz, brain, decide, motor y verify, con un límite de gasto por sesión para proveedores en la nube.',
          '**Lanzar otros agentes.** Puede iniciar desde su consola herramientas de línea de comandos de agentes ya instaladas, como Claude Code o Codex.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el creador, DeskDive no tiene analítica integrada ni envío de informes de fallos, y con Ollama y Whisper en 127.0.0.1 nada sale del equipo.** La página de seguridad enumera lo que envía cada rol cuando apunta a un host remoto: imágenes de pantalla, peticiones y, opcionalmente, audio del micrófono van al proveedor que configures, y una dirección de red privada cuenta como fuera del equipo.',
          'Según la misma página, los archivos locales incluyen claves de API en texto plano en una carpeta de configuración privada, registros de uso, notas de memoria opcionales y grabaciones si las activas; según la página, los registros contienen diagnósticos sin peticiones, capturas ni claves. También dice que borrar la memoria no está garantizado en todos los casos. El sitio no tiene una página de política de privacidad aparte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones de los responsables, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que ya usan un agente de programación** y quieren que vea y maneje un escritorio por MCP.',
          '**Personas que ejecutan Ollama** y quieren que un modelo de visión local maneje el escritorio de su propio equipo.',
          '**Usuarios de Linux con X11**, donde el README describe el proyecto como completo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Fiabilidad y velocidad.** Los tiempos del README son del creador; PromptQuorum no ejecutó tareas.',
          '**Afirmaciones de privacidad y seguridad.** Las afirmaciones de ausencia de telemetría y uso solo local no se contrastaron con el código ni con el tráfico de red.',
          '**Idoneidad de los modelos locales.** Las páginas leídas no nombran ningún modelo de visión local concreto, así que se desconoce la calidad con Ollama.',
          '**Madurez.** GitHub muestra un repositorio creado el 15 de diciembre de 2026 y dos versiones el 25 de diciembre, y GOVERNANCE.md dice que lo mantiene un solo autor.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Cua](/es/power-local-llm/cua-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Herramientas gratuitas, planes alojados de pago / MIT (partes FSL-1.1-MIT)',
            'Diferencia clave': 'Herramientas de código abierto y sandboxes para que los agentes manejen apps de escritorio',
          },
          {
            App: '[usecomputer](/es/power-local-llm/usecomputer-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Herramienta de línea de comandos para capturas, clics y escritura; sin modelo incluido',
          },
          {
            App: '[Open Interpreter](/es/power-local-llm/open-interpreter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Deja que un modelo ejecute código y controle el equipo',
          },
          {
            App: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Marco de orquestación para flujos de trabajo de agentes',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha. Ninguna se probó frente a DeskDive.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona DeskDive sin internet?',
            a: 'Según su documentación, una configuración con Ollama y Whisper en loopback mantiene los datos en el equipo. PromptQuorum no ha probado DeskDive con la red desconectada.',
          },
          {
            q: '¿Sustituye DeskDive a mi agente de programación?',
            a: 'No. Según el README, el agente conserva sus propios proveedores y llama a DeskDive como herramienta, o DeskDive lanza una herramienta de línea de comandos de agente ya instalada.',
          },
          {
            q: '¿Es seguro dejarle controlar mi equipo?',
            a: 'El creador diseñó un clic de confirmación local y la toma de control física para ello, pero dice que ningún agente es totalmente inmune a instrucciones ocultas. Empieza con el modo Guide, que según el README solo observa y anota. Esto no es asesoramiento de seguridad.',
          },
          {
            q: '¿Es deskdive.org el sitio oficial?',
            a: 'No. El README y el sitio web dicen que las descargas oficiales están solo en deskdive.dev y en GitHub Releases, y que deskdive.org no está afiliado.',
          },
          {
            q: '¿Quién hace DeskDive y cuál es la última versión?',
            a: 'GOVERNANCE.md dice que lo mantiene su autor, cuya cuenta de GitHub es lymvista; no se indica empresa ni país, así que el directorio no muestra bandera de sede. La última versión es [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1), publicada el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'DeskDive es un programa gratuito y de rápida evolución que, según su creador, permite que modelos y agentes de programación manejen un escritorio y funciona con un modelo local de Ollama. En contra, según el creador, sus compilaciones de macOS y Windows no están firmadas y no hay auditoría independiente de pago, Wayland es solo captura, no se encontró orientación sobre hardware ni modelos locales, y ninguna de sus afirmaciones de seguridad, privacidad o velocidad se probó aquí. Verifica las sumas, empieza en modo Guide y mantén a los proveedores que ven la pantalla fuera del trabajo sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de DeskDive](https://deskdive.dev/) — resumen del producto, consultado el 25 de diciembre de 2026.',
          '[Configuración local-first](https://deskdive.dev/local-first/) — ejemplos de configuración en loopback e híbrida.',
          '[Qué sale de tu equipo](https://deskdive.dev/what-leaves-your-computer/) — flujo de datos por rol, archivos locales y estado de la firma.',
          '[DeskDive en GitHub](https://github.com/lymvista/DeskDive) — README, archivos de licencia, GOVERNANCE.md y versión v0.5.1.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — estado de la firma y de la auditoría.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Cua](/es/power-local-llm/cua-review) — herramientas de código abierto para que los agentes manejen apps de escritorio.',
          '[Reseña de usecomputer](/es/power-local-llm/usecomputer-review) — una capa de línea de comandos para capturas y entradas.',
          '[Reseña de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un modelo que ejecuta código y controla el equipo.',
          '[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un marco de orquestación para flujos de trabajo de agentes.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Avis sur DeskDive : versions non signées et pas d’audit payant',
    seoTitle: 'Avis sur DeskDive : non signé, sans audit payant',
    intro: 'DeskDive est un programme gratuit en Rust qui, selon son éditeur, permet à un modèle d’IA ou à un agent de programmation de voir votre écran et d’utiliser la souris et le clavier sous Linux, macOS et Windows. Cet avis reprend son site, son README, sa page de sécurité et ses notes de version, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'DeskDive laisse des agents IA piloter votre bureau et peut utiliser Ollama en local. Selon son éditeur, les versions macOS et Windows sont non signées.',
    twitterDescription: 'DeskDive laisse des agents IA piloter votre bureau et peut utiliser Ollama en local. Selon son éditeur, les versions macOS et Windows sont non signées.',
    audience: 'Les personnes qui veulent savoir si DeskDive peut tourner avec un modèle local, ce que signifient ses téléchargements non signés et l’absence d’audit, ce qui quitte l’ordinateur et quelles affirmations les sources ne confirment pas.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis DeskDive',
    targetKeywords: [
      'avis deskdive',
      'deskdive ia',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive non signé',
      'deskdive agent de contrôle du bureau',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive (version 0.5.1, publiée le 25 décembre 2026) est un programme gratuit en ligne de commande et en terminal, sous licence MIT ou Apache-2.0, qui donne à un modèle l’accès à l’écran et le contrôle de la souris et du clavier ; selon la page de sécurité de l’éditeur, ses versions macOS ne sont ni signées ni notarisées, ses versions Windows sont pour l’instant publiées sans signature et aucun test d’intrusion indépendant payant n’a été réalisé.** Il peut utiliser un modèle Ollama local, et tout ce qui est décrit ici relève des déclarations du projet lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'DeskDive peut-il fonctionner avec un modèle local ?',
        answer: 'Oui, selon sa documentation : vous orientez le rôle « brain » vers Ollama sur 127.0.0.1 et, selon le projet, rien ne quitte alors la machine. Les fournisseurs cloud sont facultatifs, et toute adresse hors boucle locale compte comme extérieure à l’ordinateur.',
        bullets: [
          'Il s’installe par script ou depuis des archives de version pour Linux, macOS et Windows.',
          'Il peut aussi se connecter comme serveur MCP local à des agents de programmation tels que Claude Code ou Codex.',
          'Selon le README, toute saisie physique à la souris ou au clavier met une exécution en pause, et le bouton Confirm ne se clique qu’en local.',
          'La configuration par défaut n’a aucun modèle connecté ; vous en ajoutez un.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer DeskDive',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que DeskDive ?',
        anchor: 'what-is-deskdive',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Lectures associées',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive est un programme en Rust qui permet à un modèle ou à un agent de programmation de regarder l’écran et d’utiliser la souris et le clavier, avec des modèles locaux ou cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez un binaire, connectez Ollama ou un fournisseur cloud, puis vous utilisez sa console de terminal ou laissez un agent de programmation l’appeler par MCP.',
          },
        ],
        items: [
          'Maintenance : la version 0.5.1 a été publiée le 25 décembre 2026, après la v0.5.0 le même jour, et GitHub indique que le dépôt a été créé le 15 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Installation : un script d’installation ou une archive par plateforme ; aucun modèle n’est connecté par défaut.',
          'Modèles : Ollama en boucle locale pour un usage local, ou des points d’accès DeepSeek, Gemini, Qwen, Anthropic et compatibles OpenAI que vous configurez.',
          'Éditeur : un compte GitHub ; le site n’a ni page À propos ni page de confidentialité, et GOVERNANCE.md dit qu’il est maintenu par son créateur.',
          'Base : site web, README, SECURITY.md et notes de version, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré DeskDive. Les affirmations de vitesse, de sécurité et de confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer DeskDive',
        content: '**DeskDive contrôle votre souris et votre clavier et peut envoyer des captures à un fournisseur cloud ; lisez donc ses notes sur les versions non signées et le flux de données avant de le lancer.**',
        items: [
          'Ce que le site ne met pas en avant : selon la [page de sécurité](https://deskdive.dev/what-leaves-your-computer/) et [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), les archives macOS ne sont ni signées ni notarisées, les archives Windows sont pour l’instant publiées sans signature en attendant le certificat, et aucun test d’intrusion indépendant payant n’a été mené à bien.',
          'Limites connues : le README indique que la prise en charge de Wayland se limite à la capture, dans l’attente d’une vérification sur matériel, et que X11 est la voie complète sous Linux ; un problème signalé par des utilisateurs à propos des modèles d’ancrage locaux était ouvert lors de la lecture.',
          'À surveiller : un modèle ayant accès à l’écran et aux entrées peut agir sur ce qu’il voit, et l’éditeur affirme qu’aucun agent de bureau ne peut garantir une immunité totale face aux instructions cachées dans des pages web ou des textes d’application. Selon la page de sécurité, une adresse hors boucle locale, même sur votre réseau domestique, envoie des données d’écran hors de l’ordinateur.',
          'Alternatives : [Cua](/fr/power-local-llm/cua-review), [usecomputer](/fr/power-local-llm/usecomputer-review) ou [Open Interpreter](/fr/power-local-llm/open-interpreter-review), selon que vous voulez des bacs à sable, une couche simple en ligne de commande ou un agent qui exécute du code.',
          'Ce que cette page apporte : les faits sur les versions non signées, l’audit, le modèle local et le flux de données au même endroit ; selon l’éditeur, deskdive.org n’est pas un site officiel.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé DeskDive.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'Qu’est-ce que DeskDive ?',
        content: [
          '**DeskDive est un unique binaire Rust (l’éditeur fixe un plafond de 21 MiB) qui lance un démon local et une interface en ligne de commande pour qu’un modèle puisse observer l’écran et manipuler le bureau.** Selon le README, vous l’utilisez seul via une console de terminal avec voix et annotations à l’écran, ou vous le reliez à des agents de programmation par MCP stdio avec `deskdive connect`.',
          'Le projet est publié sur GitHub sous [lymvista/DeskDive](https://github.com/lymvista/DeskDive) et sur [deskdive.dev](https://deskdive.dev/), dont les pages sont en anglais avec des README traduits. Le README le présente comme une alternative à Skydive d’OpenAI ; PromptQuorum ne les a pas comparés. Le site ne nomme ni entreprise ni personne comme exploitant, et ses adresses « à propos » et confidentialité renvoient une page d’erreur.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**DeskDive se télécharge sous forme d’une archive par plateforme sur GitHub Releases, ou s’installe avec un script de deskdive.dev.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Linux x86-64',
            'Comment l’obtenir': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            Option: 'Linux ARM64',
            'Comment l’obtenir': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            Option: 'Mac, Apple Silicon',
            'Comment l’obtenir': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            Option: 'Mac, Intel',
            'Comment l’obtenir': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            Option: 'Windows (x64)',
            'Comment l’obtenir': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            Option: 'Script d’installation (Linux, Mac)',
            'Comment l’obtenir': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            Option: 'Script d’installation (Windows)',
            'Comment l’obtenir': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            Option: 'Sommes de contrôle',
            'Comment l’obtenir': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            Option: 'Confidentialité et sécurité',
            'Comment l’obtenir': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: 'Version examinée : 0.5.1, publiée le 25 décembre 2026 selon la page de version GitHub, soit la dernière mise à jour du projet au moment de la vérification. L’éditeur conseille de vérifier les téléchargements avec SHA256SUMS, et les scripts d’installation exécutent du code récupéré sur le web : lisez-les d’abord. Le projet est gratuit ; aucun forfait payant n’a été trouvé. PromptQuorum ne l’a ni téléchargé ni exécuté.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**DeskDive n’exige pas de GPU par défaut ; ce qu’il vous faut dépend du modèle connecté et de votre bureau.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'X11 complet ; Wayland en capture seule ; GLIBC 2.39 ou plus',
          },
          {
            'Élément': 'macOS',
            'Ce que disent les sources': 'Apple Silicon ou Intel ; droits d’enregistrement d’écran et d’accessibilité',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Archive x64',
          },
          {
            'Élément': 'Modèle local',
            'Ce que disent les sources': 'Ollama sur 127.0.0.1 avec le modèle de votre choix',
          },
          {
            'Élément': 'Voix locale',
            'Ce que disent les sources': 'Un serveur Whisper compatible OpenAI en boucle locale',
          },
          {
            'Élément': 'Compilation',
            'Ce que disent les sources': 'Rust 1.89 ou plus',
          },
        ],
        note: 'Aucun minimum de RAM ou de disque n’a été trouvé ; la vitesse sur votre ordinateur est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du README ou des pages du projet ; rien n’a été testé.**',
        ],
        items: [
          '**MCP pour agents de programmation.** `deskdive connect` l’enregistre auprès de Claude Code, Codex, OpenCode, Cursor, Antigravity ou GitHub Copilot CLI et expose six outils stdio.',
          '**Console autonome.** `deskdive ui` ouvre une console de terminal avec voix, annotations à l’écran et huit langues d’interface.',
          '**Modes de sécurité.** Standard demande avant les étapes risquées, Reduced et Unattended sautent certaines demandes, et Guide annote seulement sans envoyer de saisie.',
          '**Reprise en main humaine.** Une saisie physique à la souris ou au clavier, ou deux appuis sur Échap, met une exécution en pause ; le bouton Confirm doit être cliqué sur le bureau et ne peut pas être validé par MCP.',
          '**Rôles du modèle.** Réglages séparés pour la voix, brain, decide, motor et verify, avec un plafond de dépense par session pour les fournisseurs cloud.',
          '**Lancer d’autres agents.** Il peut démarrer depuis sa console des outils en ligne de commande d’agents déjà installés, comme Claude Code ou Codex.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon l’éditeur, DeskDive n’a ni analyse intégrée ni envoi de rapports de plantage, et avec Ollama et Whisper sur 127.0.0.1 rien ne quitte la machine.** La page de sécurité énumère ce que chaque rôle envoie lorsqu’il pointe vers un hôte distant : images d’écran, requêtes et, en option, audio du micro partent vers le fournisseur que vous configurez, et une adresse de réseau privé compte comme extérieure à l’ordinateur.',
          'Selon la même page, les fichiers locaux comprennent des clés d’API en clair dans un dossier de configuration privé, des journaux d’utilisation, des notes de mémoire facultatives et des enregistrements sur demande ; selon la page, les journaux contiennent des diagnostics sans requêtes, captures ni clés. Elle précise aussi que l’effacement de la mémoire n’est pas garanti dans tous les cas. Le site n’a pas de page de politique de confidentialité distincte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations des mainteneurs, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en profondeur ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les développeurs qui utilisent déjà un agent de programmation** et veulent qu’il voie et manipule un bureau par MCP.',
          '**Les personnes qui font tourner Ollama** et veulent qu’un modèle de vision local pilote le bureau de leur propre machine.',
          '**Les utilisateurs de Linux avec X11**, pour qui le README décrit le projet comme complet.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Fiabilité et vitesse.** Les temps du README sont ceux de l’éditeur ; PromptQuorum n’a exécuté aucune tâche.',
          '**Affirmations de confidentialité et de sécurité.** L’absence de télémétrie et l’usage purement local n’ont pas été vérifiés dans le code ni dans le trafic réseau.',
          '**Adéquation des modèles locaux.** Les pages lues ne citent aucun modèle de vision local précis ; la qualité avec Ollama est donc inconnue.',
          '**Maturité.** GitHub montre un dépôt créé le 15 décembre 2026 et deux versions le 25 décembre, et GOVERNANCE.md dit qu’un seul créateur le maintient.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[Cua](/fr/power-local-llm/cua-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Outils gratuits, offres hébergées payantes / MIT (parties FSL-1.1-MIT)',
            'Différence clé': 'Outils open source et bacs à sable pour que les agents pilotent des applications de bureau',
          },
          {
            App: '[usecomputer](/fr/power-local-llm/usecomputer-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Outil en ligne de commande pour captures, clics et saisie ; aucun modèle inclus',
          },
          {
            App: '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Laisse un modèle exécuter du code et contrôler l’ordinateur',
          },
          {
            App: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Cadre d’orchestration pour des flux de travail d’agents',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque application sur sa propre fiche. Aucune n’a été testée face à DeskDive.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'DeskDive fonctionne-t-il sans internet ?',
            a: 'Selon sa documentation, une configuration avec Ollama et Whisper en boucle locale garde les données sur la machine. PromptQuorum n’a pas testé DeskDive réseau coupé.',
          },
          {
            q: 'DeskDive remplace-t-il mon agent de programmation ?',
            a: 'Non. Selon le README, l’agent garde ses propres fournisseurs et appelle DeskDive comme outil, ou DeskDive lance un outil en ligne de commande d’agent déjà installé.',
          },
          {
            q: 'Est-il prudent de lui laisser contrôler mon ordinateur ?',
            a: 'L’éditeur a prévu pour cela un clic de confirmation local et une reprise en main physique, mais dit qu’aucun agent n’est totalement à l’abri d’instructions cachées. Commencez par le mode Guide, qui selon le README ne fait qu’observer et annoter. Ce n’est pas un conseil de sécurité.',
          },
          {
            q: 'deskdive.org est-il le site officiel ?',
            a: 'Non. Le README et le site disent que les téléchargements officiels se trouvent uniquement sur deskdive.dev et GitHub Releases, et que deskdive.org n’y est pas affilié.',
          },
          {
            q: 'Qui est derrière DeskDive, et quelle est la dernière version ?',
            a: 'GOVERNANCE.md dit qu’il est maintenu par son créateur, dont le compte GitHub est lymvista ; aucune entreprise ni aucun pays n’est indiqué, donc l’annuaire n’affiche pas de drapeau de siège. La dernière version est [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1), publiée le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DeskDive est un programme gratuit et en évolution rapide qui, selon son éditeur, permet à des modèles et à des agents de programmation de manipuler un bureau et fonctionne avec un modèle Ollama local. En revanche, selon l’éditeur, ses versions macOS et Windows ne sont pas signées et aucun audit indépendant payant n’a eu lieu, Wayland se limite à la capture, aucune indication sur le matériel ou les modèles locaux n’a été trouvée, et aucune de ses affirmations de sécurité, de confidentialité ou de vitesse n’a été testée ici. Vérifiez les sommes de contrôle, commencez en mode Guide et gardez les fournisseurs qui voient l’écran à l’écart des tâches sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de DeskDive](https://deskdive.dev/) — présentation du produit, consultée le 25 décembre 2026.',
          '[Configuration local-first](https://deskdive.dev/local-first/) — exemples de configuration en boucle locale et hybride.',
          '[Ce qui quitte votre ordinateur](https://deskdive.dev/what-leaves-your-computer/) — flux de données par rôle, fichiers locaux et état de la signature.',
          '[DeskDive sur GitHub](https://github.com/lymvista/DeskDive) — README, fichiers de licence, GOVERNANCE.md et version v0.5.1.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — état de la signature et de l’audit.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Cua](/fr/power-local-llm/cua-review) — des outils open source pour que les agents pilotent des applications de bureau.',
          '[Avis sur usecomputer](/fr/power-local-llm/usecomputer-review) — une couche en ligne de commande pour captures et saisies.',
          '[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un modèle qui exécute du code et contrôle l’ordinateur.',
          '[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — un cadre d’orchestration pour des flux de travail d’agents.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeskDiveレビュー：未署名ビルドで有償の第三者監査もまだなし',
    seoTitle: 'DeskDiveレビュー：未署名ビルドと有償監査なし',
    intro: 'DeskDiveは無料のRust製プログラムで、開発元によると、AIモデルやコーディングエージェントがLinux・macOS・Windowsで画面を見て、マウスとキーボードを操作できるようにします。本レビューは2026年12月25日に確認した公式サイト、README、セキュリティページ、リリースノートに基づいており、PromptQuorumはDeskDiveをインストールも実行もしていません。',
    metaDescription: 'AIエージェントにデスクトップを操作させるDeskDiveは、ローカルのOllamaも使えます。開発元によるとmacOS版とWindows版は未署名です。データの流れ、ライセンスを解説します。',
    twitterDescription: 'AIエージェントにデスクトップを操作させるDeskDiveは、ローカルのOllamaも使えます。開発元によるとmacOS版とWindows版は未署名です。データの流れ、ライセンスを解説します。',
    audience: 'DeskDiveがローカルモデルで動くか、未署名のダウンロードと監査がないことが何を意味するか、何が端末の外へ出るか、情報源で確認できなかった主張は何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeskDive レビュー',
    targetKeywords: [
      'deskdive レビュー',
      'deskdive ai',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive 未署名',
      'deskdive デスクトップ操作 エージェント',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive（バージョン0.5.1、2026年12月25日公開）は、MITまたはApache-2.0ライセンスの無料のコマンドライン／ターミナル向けプログラムで、モデルに画面の閲覧とマウス・キーボードの操作を任せられます。開発元のセキュリティページによると、macOS版は署名も公証もされておらず、Windows版は現在未署名で公開され、有償の独立したペネトレーションテストは行われていません。** ローカルのOllamaモデルを使えますが、ここに書いた動作はすべてプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'DeskDiveはローカルモデルで動きますか？',
        answer: 'ドキュメントによると動きます。brainロールを127.0.0.1のOllamaに向ければ、プロジェクトによれば何も端末の外へ出ません。クラウド事業者は任意で、ループバック以外のアドレスはすべてコンピューターの外と数えられます。',
        bullets: [
          'スクリプト、またはLinux・macOS・Windows向けのリリースアーカイブでインストールします。',
          'Claude CodeやCodexなどのコーディングエージェントに、ローカルのMCPサーバーとして接続することもできます。',
          'READMEによると、物理的なマウスやキーボードの入力で実行が一時停止し、Confirmボタンはローカルでしかクリックできません。',
          '初期設定ではモデルは接続されておらず、自分で追加します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'DeskDiveをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'DeskDiveとは',
        anchor: 'what-is-deskdive',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDiveは、モデルやコーディングエージェントが画面を見てマウスとキーボードを操作できるRust製プログラムで、ローカルまたはクラウドのモデルを使えます。',
          },
          {
            type: 'plain-terms',
            text: 'バイナリを1つインストールし、Ollamaやクラウド事業者を接続して、ターミナルコンソールを使うか、コーディングエージェントからMCP経由で呼び出します。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.5.1は同日のv0.5.0に続いて2026年12月25日に公開され、GitHubではリポジトリの作成日が2026年12月15日となっています。更新停止の警告は該当しません。',
          '導入：プラットフォームごとにインストールスクリプトかアーカイブが1つあり、初期設定ではモデルは接続されていません。',
          'モデル：ローカル利用ではループバックのOllama、または自分で設定するDeepSeek、Gemini、Qwen、Anthropic、OpenAI互換のエンドポイント。',
          '開発元：GitHubのアカウント。サイトに会社概要やプライバシーのページはなく、GOVERNANCE.mdは作者が保守していると述べています。',
          '根拠：公式サイト、README、SECURITY.md、リリースノート（2026年12月25日に確認）。動作テストは行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはDeskDiveをインストールも実行も計測もしていません。以下の速度・安全性・プライバシーに関する記述はプロジェクト自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DeskDiveをインストールする前に',
        content: '**DeskDiveはマウスとキーボードを操作し、スクリーンショットをクラウド事業者に送ることもできます。実行する前に、未署名ビルドとデータの流れの注意点を読んでください。**',
        items: [
          '公式サイトが前面に出していない点：[セキュリティページ](https://deskdive.dev/what-leaves-your-computer/)と[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)によると、macOSのアーカイブは署名も公証もされておらず、Windowsのアーカイブは証明書の発行待ちのため現在未署名で、有償の独立したペネトレーションテストは完了していません。',
          '既知の制限：READMEによると、Waylandへの対応は画面キャプチャのみで実機での検証待ちであり、Linuxで全機能が使えるのはX11です。確認時点では、ローカルのグラウンディングモデルに関するユーザー報告のissueが開いていました。',
          '注意点：画面と入力に触れるモデルは、見たものに基づいて動作します。開発元は、ウェブページやアプリ内の文章に仕込まれた指示への完全な耐性をどのデスクトップエージェントも保証できないと述べています。セキュリティページによると、自宅LANを含め、ループバック以外のアドレスは画面データを端末の外へ送ります。',
          '代替ツール：サンドボックスなら[Cua](/ja/power-local-llm/cua-review)、シンプルなコマンドライン層なら[usecomputer](/ja/power-local-llm/usecomputer-review)、コードを実行するエージェントなら[Open Interpreter](/ja/power-local-llm/open-interpreter-review)。',
          '本ページが補うもの：未署名ビルド、監査、ローカルモデル、データの流れを1か所にまとめています。開発元によると、deskdive.orgは公式サイトではありません。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはDeskDiveをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'DeskDiveとは',
        content: [
          '**DeskDiveは、ローカルのデーモンとコマンドラインインターフェースを動かし、モデルが画面を観察してデスクトップを操作できるようにする単一のRustバイナリです（開発元は21 MiBを上限としています）。** READMEによると、音声と画面上の注釈を備えたターミナルコンソールとして単独で使うか、`deskdive connect`でstdio MCP経由のコーディングエージェントに接続できます。',
          'プロジェクトはGitHubの[lymvista/DeskDive](https://github.com/lymvista/DeskDive)と[deskdive.dev](https://deskdive.dev/)で公開されています。サイトは英語で、READMEには翻訳版があります。READMEは自らをOpenAIのSkydiveの代替と説明しており、PromptQuorumは両者を比較していません。サイトは運営者として会社も個人も挙げておらず、会社概要とプライバシーのアドレスはエラーページを返します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**DeskDiveはGitHub Releasesからプラットフォームごとのアーカイブをダウンロードするか、deskdive.devのスクリプトでインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Linux（x86-64）',
            '入手方法': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            '項目': 'Linux（ARM64）',
            '入手方法': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            '項目': 'Mac（Apple Silicon）',
            '入手方法': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            '項目': 'Mac（Intel）',
            '入手方法': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            '項目': 'Windows（x64）',
            '入手方法': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            '項目': 'インストールスクリプト（Linux・Mac）',
            '入手方法': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            '項目': 'インストールスクリプト（Windows）',
            '入手方法': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            '項目': 'チェックサム',
            '入手方法': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            '項目': 'プライバシーとセキュリティ',
            '入手方法': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: '確認したバージョン：0.5.1。GitHubのリリースページによると2026年12月25日に公開されており、確認時点での最新のアップストリーム更新です。開発元はダウンロードをSHA256SUMSで検証するよう案内しています。インストールスクリプトはウェブから取得したコードを実行するため、先に内容を読んでください。プロジェクトは無料で、有料プランは見つかりませんでした。PromptQuorumはダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**DeskDiveは初期設定ではGPUを必要としません。必要な環境は、接続するモデルとお使いのデスクトップで決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Linux',
            '情報源の記載': 'X11は全機能、Waylandはキャプチャのみ。GLIBC 2.39以降',
          },
          {
            '項目': 'macOS',
            '情報源の記載': 'Apple SiliconまたはIntel。画面収録とアクセシビリティの許可',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'x64アーカイブ',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': '127.0.0.1のOllamaと、選んだモデル',
          },
          {
            '項目': 'ローカル音声',
            '情報源の記載': 'ループバックのOpenAI互換Whisperサーバー',
          },
          {
            '項目': 'ソースからのビルド',
            '情報源の記載': 'Rust 1.89以降',
          },
        ],
        note: '最小RAMやディスク容量の記載は見つからなかったため、お使いのPCでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてREADMEまたはプロジェクトのページに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          '**コーディングエージェント向けMCP。** `deskdive connect`でClaude Code、Codex、OpenCode、Cursor、Antigravity、GitHub Copilot CLIに登録し、6つのstdioツールを公開します。',
          '**単独のコンソール。** `deskdive ui`で、音声、画面上の注釈、8言語のインターフェースを備えたターミナルコンソールを開きます。',
          '**安全モード。** Standardは危険な操作の前に確認し、ReducedとUnattendedは一部の確認を省き、Guideは入力を送らずに注釈だけを表示します。',
          '**人間による操作の優先。** 物理的なマウスやキーボードの入力、またはEscを2回押すと実行が一時停止します。Confirmボタンはデスクトップ上でクリックする必要があり、MCP経由では承認できません。',
          '**モデルの役割。** 音声、brain、decide、motor、verifyを個別に設定でき、クラウド事業者にはセッションごとの支出上限を設定できます。',
          '**他のエージェントの起動。** Claude CodeやCodexなど、インストール済みのエージェントのコマンドラインツールを自分のコンソールから起動できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元によると、DeskDiveには組み込みの分析機能もクラッシュレポートの送信機能もなく、127.0.0.1のOllamaとWhisperを使えば何も端末の外へ出ません。** セキュリティページには、各ロールがリモートのホストを指す場合に送るものが一覧されています。画面のフレーム、プロンプト、任意でマイク音声が設定した事業者へ送られ、プライベートネットワークのアドレスもコンピューターの外と数えられます。',
          '同ページによると、ローカルのファイルには、専用の設定フォルダー内の平文のAPIキー、利用ログ、任意のメモリノート、選択した場合の録画が含まれます。ページによると、ログファイルにはプロンプト、スクリーンショット、キーを含まない診断情報が記録されます。メモリの消去がすべての場合に保証されるわけではないとも記されています。サイトに独立したプライバシーポリシーのページはありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは保守担当者の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**すでにコーディングエージェントを使っている開発者**で、MCP経由でデスクトップを見て操作させたい人。',
          '**Ollamaを動かしている人**で、ローカルのビジョンモデルに自分のPCのデスクトップを操作させたい人。',
          '**LinuxのX11利用者**。READMEは全機能に対応していると説明しています。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**信頼性と速度。** READMEの計測値は開発元によるもので、PromptQuorumはタスクを実行していません。',
          '**プライバシーと安全性の主張。** テレメトリがないこと、ローカルのみで動くことは、コードやネットワーク通信と照合していません。',
          '**ローカルモデルの適合性。** 確認したページには特定のローカルビジョンモデルの記載がなく、Ollamaでの品質は不明です。',
          '**成熟度。** GitHubではリポジトリの作成日が2026年12月15日で、12月25日に2回リリースされています。GOVERNANCE.mdは作者1人が保守していると述べています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Cua](/ja/power-local-llm/cua-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': 'ツールは無料、ホスト型は有料／MIT（一部FSL-1.1-MIT）',
            '主な違い': 'エージェントがデスクトップアプリを操作するためのオープンソースのツールとサンドボックス',
          },
          {
            'アプリ': '[usecomputer](/ja/power-local-llm/usecomputer-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'スクリーンショット、クリック、入力のためのコマンドラインツール。モデルは含まれない',
          },
          {
            'アプリ': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／Apache-2.0',
            '主な違い': 'モデルにコードを実行させ、コンピューターを操作させる',
          },
          {
            'アプリ': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'エージェントのワークフロー向けオーケストレーションフレームワーク',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の料金、ライセンス、対応OSは公式ページで確認してください。いずれもDeskDiveとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'DeskDiveはインターネットなしで動きますか？',
            a: 'ドキュメントによると、ループバックのOllamaとWhisperを使う構成ではデータが端末内にとどまります。PromptQuorumはネットワークを切った状態でDeskDiveを試していません。',
          },
          {
            q: 'DeskDiveは今使っているコーディングエージェントの代わりになりますか？',
            a: 'いいえ。READMEによると、エージェントは自分のプロバイダー設定のままDeskDiveをツールとして呼び出すか、DeskDiveがインストール済みのエージェントのコマンドラインツールを起動します。',
          },
          {
            q: 'パソコンの操作を任せても安全ですか？',
            a: '開発元はそのためにローカルの確認クリックと物理的な操作の優先を用意していますが、隠された指示への完全な耐性はどのエージェントにもないと述べています。まずは、READMEで観察と注釈のみとされているGuideモードから始めてください。これはセキュリティ上の助言ではありません。',
          },
          {
            q: 'deskdive.orgは公式サイトですか？',
            a: 'いいえ。READMEとサイトは、公式のダウンロードはdeskdive.devとGitHub Releasesのみで、deskdive.orgは無関係だと述べています。',
          },
          {
            q: 'DeskDiveの開発元と最新バージョンは？',
            a: 'GOVERNANCE.mdは作者が保守していると述べており、GitHubアカウントはlymvistaです。会社も国も記載がないため、ディレクトリには本社国の旗を表示していません。最新リリースは2026年12月25日公開の[v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1)です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'DeskDiveは、開発元によればモデルやコーディングエージェントにデスクトップを操作させられ、ローカルのOllamaモデルでも動く、更新の速い無料のプログラムです。一方で、開発元によればmacOS版とWindows版は未署名で、有償の独立した監査はなく、Waylandはキャプチャのみです。ハードウェアやローカルモデルの目安は見つからず、安全性・プライバシー・速度に関する主張もここでは試していません。チェックサムを確認し、Guideモードから始め、画面を扱う事業者は機密性の高い作業から遠ざけてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[DeskDive公式サイト](https://deskdive.dev/) — 製品概要。2026年12月25日に確認。',
          '[ローカルファースト設定](https://deskdive.dev/local-first/) — ループバックとハイブリッド構成の設定例。',
          '[端末の外へ出るもの](https://deskdive.dev/what-leaves-your-computer/) — ロールごとのデータの流れ、ローカルファイル、署名の状況。',
          '[GitHubのDeskDive](https://github.com/lymvista/DeskDive) — README、ライセンスファイル、GOVERNANCE.md、リリースv0.5.1。',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — 署名と監査の状況。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Cuaレビュー](/ja/power-local-llm/cua-review) — エージェントにデスクトップアプリを操作させるオープンソースのツール。',
          '[usecomputerレビュー](/ja/power-local-llm/usecomputer-review) — スクリーンショットと入力のためのコマンドライン層。',
          '[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — コードを実行しコンピューターを操作するモデル。',
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — エージェントのワークフロー向けオーケストレーションフレームワーク。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Análise do DeskDive: builds sem assinatura e sem auditoria paga',
    seoTitle: 'Análise do DeskDive: sem assinatura e sem auditoria paga',
    intro: 'O DeskDive é um programa gratuito em Rust que, segundo o criador, permite que um modelo de IA ou um agente de programação veja a sua tela e use o mouse e o teclado no Linux, macOS e Windows. Esta análise reflete o site, o README, a página de segurança e as notas de versão, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O DeskDive deixa agentes de IA controlarem o desktop e pode usar o Ollama local. Segundo o criador, os builds de macOS e Windows não são assinados.',
    twitterDescription: 'O DeskDive deixa agentes de IA controlarem o desktop e pode usar o Ollama local. Segundo o criador, os builds de macOS e Windows não são assinados.',
    audience: 'Pessoas que querem saber se o DeskDive funciona com um modelo local, o que significam os downloads sem assinatura e a falta de auditoria, o que sai do computador e quais afirmações as fontes não confirmam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do DeskDive',
    targetKeywords: [
      'análise do deskdive',
      'deskdive ia',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive sem assinatura',
      'deskdive agente de controle do desktop',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**O DeskDive (versão 0.5.1, publicada em 25 de dezembro de 2026) é um programa gratuito de linha de comando e terminal, com licença MIT ou Apache-2.0, que dá a um modelo acesso à tela e controle do mouse e do teclado; segundo a página de segurança do criador, os builds de macOS não são assinados nem notarizados, as versões de Windows saem por ora sem assinatura e não foi feito um teste de invasão independente pago.** Ele pode usar um modelo local do Ollama, e tudo o que se descreve aqui são afirmações do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O DeskDive pode funcionar com um modelo local?',
        answer: 'Sim, segundo a documentação: você aponta o papel «brain» para o Ollama em 127.0.0.1 e, segundo o projeto, nada sai da máquina. Provedores na nuvem são opcionais, e qualquer endereço fora do loopback conta como fora do computador.',
        bullets: [
          'Ele se instala por script ou pelos arquivos de versão para Linux, macOS e Windows.',
          'Também pode se conectar como servidor MCP local a agentes de programação como Claude Code ou Codex.',
          'Segundo o README, qualquer entrada física de mouse ou teclado pausa uma execução, e o botão Confirm só é clicado localmente.',
          'A configuração padrão não vem com modelo conectado; você adiciona um.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o DeskDive',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o DeskDive?',
        anchor: 'what-is-deskdive',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O DeskDive é um programa em Rust com o qual um modelo ou agente de programação olha a tela e usa o mouse e o teclado, com modelos locais ou na nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um binário, conecta o Ollama ou um provedor na nuvem e usa o console de terminal ou deixa um agente de programação chamá-lo por MCP.',
          },
        ],
        items: [
          'Manutenção: a versão 0.5.1 foi publicada em 25 de dezembro de 2026, depois da v0.5.0 no mesmo dia, e o GitHub indica que o repositório foi criado em 15 de dezembro de 2026; não se aplica aviso de projeto abandonado.',
          'Instalação: um script de instalação ou um arquivo por plataforma; por padrão nenhum modelo vem conectado.',
          'Modelos: Ollama em loopback para uso local, ou endpoints do DeepSeek, Gemini, Qwen, Anthropic e compatíveis com OpenAI que você configurar.',
          'Criador: uma conta do GitHub; o site não tem página de sobre nem de privacidade, e o GOVERNANCE.md diz que é mantido pelo criador.',
          'Base: site, README, SECURITY.md e notas de versão, lidos em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o DeskDive. As afirmações de velocidade, segurança e privacidade abaixo são do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o DeskDive',
        content: '**O DeskDive controla seu mouse e teclado e pode enviar capturas de tela a um provedor na nuvem; leia as notas sobre builds sem assinatura e fluxo de dados antes de executá-lo.**',
        items: [
          'O que o site não destaca: segundo a [página de segurança](https://deskdive.dev/what-leaves-your-computer/) e o [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md), os arquivos de macOS não são assinados nem notarizados, os de Windows saem por ora sem assinatura enquanto o certificado não chega, e nenhum teste de invasão independente pago foi concluído.',
          'Limites conhecidos: o README diz que o suporte a Wayland é só de captura, à espera de verificação em hardware, e que o X11 é o caminho completo no Linux; um problema relatado por usuários sobre modelos locais de ancoragem estava aberto na hora da leitura.',
          'Cuidado: um modelo com acesso à tela e às entradas pode agir sobre o que vê, e o criador afirma que nenhum agente de desktop garante imunidade total a instruções escondidas em páginas web ou textos de apps. Segundo a página de segurança, um endereço fora do loopback, mesmo na sua rede doméstica, envia dados da tela para fora do computador.',
          'Alternativas: [Cua](/pt/power-local-llm/cua-review), [usecomputer](/pt/power-local-llm/usecomputer-review) ou [Open Interpreter](/pt/power-local-llm/open-interpreter-review), conforme você queira sandboxes, uma camada simples de linha de comando ou um agente que executa código.',
          'O que esta página acrescenta: fatos sobre builds sem assinatura, auditoria, modelo local e fluxo de dados em um só lugar; segundo o criador, deskdive.org não é um site oficial.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o DeskDive.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'O que é o DeskDive?',
        content: [
          '**O DeskDive é um único binário em Rust (o criador define um teto de 21 MiB) que executa um daemon local e uma interface de linha de comando para que um modelo observe a tela e opere o desktop.** Segundo o README, você pode usá-lo sozinho, por um console de terminal com voz e anotações na tela, ou conectá-lo a agentes de programação por MCP stdio com `deskdive connect`.',
          'O projeto está no GitHub como [lymvista/DeskDive](https://github.com/lymvista/DeskDive) e em [deskdive.dev](https://deskdive.dev/), cujas páginas são em inglês, com READMEs traduzidos. O README o descreve como alternativa ao Skydive da OpenAI; a PromptQuorum não os comparou. O site não nomeia empresa nem pessoa como responsável, e seus endereços de «sobre» e de privacidade retornam uma página de erro.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O DeskDive é baixado como um arquivo por plataforma no GitHub Releases ou instalado com um script do deskdive.dev.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Linux x86-64',
            'Como obter': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            'Opção': 'Linux ARM64',
            'Como obter': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            'Opção': 'Mac, Apple Silicon',
            'Como obter': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            'Opção': 'Mac, Intel',
            'Como obter': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            'Opção': 'Windows (x64)',
            'Como obter': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            'Opção': 'Script de instalação (Linux, Mac)',
            'Como obter': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            'Opção': 'Script de instalação (Windows)',
            'Como obter': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            'Opção': 'Somas de verificação',
            'Como obter': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            'Opção': 'Privacidade e segurança',
            'Como obter': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: 'Versão analisada: 0.5.1, publicada em 25 de dezembro de 2026 segundo a página de versões do GitHub, que é a atualização mais recente do projeto no momento da verificação. O criador recomenda conferir os downloads com o SHA256SUMS, e os scripts de instalação executam código baixado da web, então leia-os antes. O projeto é gratuito; nenhum plano pago foi encontrado. A PromptQuorum não o baixou nem o executou.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O DeskDive não exige GPU por padrão; o que você precisa depende do modelo conectado e do seu desktop.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Linux',
            'O que dizem as fontes': 'X11 completo; Wayland só captura; GLIBC 2.39 ou superior',
          },
          {
            Item: 'macOS',
            'O que dizem as fontes': 'Apple Silicon ou Intel; permissões de gravação de tela e acessibilidade',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Arquivo x64',
          },
          {
            Item: 'Modelo local',
            'O que dizem as fontes': 'Ollama em 127.0.0.1 com o modelo que você escolher',
          },
          {
            Item: 'Voz local',
            'O que dizem as fontes': 'Um servidor Whisper compatível com OpenAI em loopback',
          },
          {
            Item: 'Compilar do código',
            'O que dizem as fontes': 'Rust 1.89 ou superior',
          },
        ],
        note: 'Não foi encontrado valor mínimo de RAM ou disco, então a velocidade no seu computador é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do README ou das páginas do projeto; nada foi testado.**',
        ],
        items: [
          '**MCP para agentes de programação.** `deskdive connect` o registra no Claude Code, Codex, OpenCode, Cursor, Antigravity ou GitHub Copilot CLI e expõe seis ferramentas stdio.',
          '**Console independente.** `deskdive ui` abre um console de terminal com voz, anotações na tela e oito idiomas de interface.',
          '**Modos de segurança.** Standard pergunta antes de passos arriscados, Reduced e Unattended pulam algumas perguntas, e Guide só anota, sem enviar entradas.',
          '**Retomada humana.** Uma entrada física de mouse ou teclado, ou pressionar Esc duas vezes, pausa uma execução; o botão Confirm precisa ser clicado no desktop e não pode ser aprovado por MCP.',
          '**Papéis do modelo.** Configurações separadas para voz, brain, decide, motor e verify, com limite de gasto por sessão para provedores na nuvem.',
          '**Iniciar outros agentes.** Pode abrir, a partir do próprio console, ferramentas de linha de comando de agentes já instaladas, como Claude Code ou Codex.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o criador, o DeskDive não tem análise embutida nem envio de relatórios de falha, e com Ollama e Whisper em 127.0.0.1 nada sai da máquina.** A página de segurança lista o que cada papel envia quando aponta para um host remoto: imagens da tela, pedidos e, opcionalmente, áudio do microfone vão ao provedor que você configurar, e um endereço de rede privada conta como fora do computador.',
          'Segundo a mesma página, os arquivos locais incluem chaves de API em texto simples numa pasta de configuração privada, registros de uso, notas de memória opcionais e gravações se você ativar; segundo a página, os registros contêm diagnósticos sem pedidos, capturas ou chaves. Ela também diz que limpar a memória não é garantido em todos os casos. O site não tem uma página de política de privacidade separada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações dos mantenedores, não resultados de auditoria. A PromptQuorum não leu o código-fonte em profundidade nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que já usam um agente de programação** e querem que ele veja e opere um desktop por MCP.',
          '**Quem roda o Ollama** e quer que um modelo de visão local opere o desktop do próprio computador.',
          '**Usuários de Linux com X11**, onde o README descreve o projeto como completo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Confiabilidade e velocidade.** Os tempos do README são do criador; a PromptQuorum não executou tarefas.',
          '**Afirmações de privacidade e segurança.** A ausência de telemetria e o uso apenas local não foram conferidos no código nem no tráfego de rede.',
          '**Adequação dos modelos locais.** As páginas lidas não citam um modelo de visão local específico, então a qualidade com o Ollama é desconhecida.',
          '**Maturidade.** O GitHub mostra um repositório criado em 15 de dezembro de 2026 e duas versões em 25 de dezembro, e o GOVERNANCE.md diz que um único criador o mantém.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Cua](/pt/power-local-llm/cua-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Ferramentas gratuitas, planos hospedados pagos / MIT (partes FSL-1.1-MIT)',
            'Diferença principal': 'Ferramentas de código aberto e sandboxes para agentes operarem apps de desktop',
          },
          {
            App: '[usecomputer](/pt/power-local-llm/usecomputer-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Ferramenta de linha de comando para capturas, cliques e digitação; sem modelo incluído',
          },
          {
            App: '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Deixa um modelo executar código e controlar o computador',
          },
          {
            App: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Framework de orquestração para fluxos de trabalho de agentes',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página. Nenhum foi testado em comparação com o DeskDive.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O DeskDive funciona sem internet?',
            a: 'Segundo a documentação, uma configuração com Ollama e Whisper em loopback mantém os dados na máquina. A PromptQuorum não testou o DeskDive com a rede desligada.',
          },
          {
            q: 'O DeskDive substitui meu agente de programação?',
            a: 'Não. Segundo o README, o agente mantém seus próprios provedores e chama o DeskDive como ferramenta, ou o DeskDive inicia uma ferramenta de linha de comando de agente já instalada.',
          },
          {
            q: 'É seguro deixá-lo controlar meu computador?',
            a: 'O criador construiu para isso um clique de confirmação local e a retomada física, mas diz que nenhum agente é totalmente imune a instruções escondidas. Comece pelo modo Guide, que segundo o README só observa e anota. Isto não é consultoria de segurança.',
          },
          {
            q: 'O deskdive.org é o site oficial?',
            a: 'Não. O README e o site dizem que os downloads oficiais ficam só em deskdive.dev e no GitHub Releases, e que o deskdive.org não é afiliado.',
          },
          {
            q: 'Quem faz o DeskDive e qual é a versão mais recente?',
            a: 'O GOVERNANCE.md diz que é mantido pelo criador, cuja conta no GitHub é lymvista; nenhuma empresa nem país é informado, então o diretório não mostra bandeira de sede. A versão mais recente é a [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1), publicada em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O DeskDive é um programa gratuito e de evolução rápida que, segundo o criador, permite que modelos e agentes de programação operem um desktop e funciona com um modelo local do Ollama. Em contrapartida, segundo o criador, os builds de macOS e Windows não são assinados e não houve auditoria independente paga, o Wayland é só captura, não se encontrou orientação sobre hardware nem modelos locais, e nenhuma afirmação de segurança, privacidade ou velocidade foi testada aqui. Confira as somas, comece no modo Guide e mantenha provedores que veem a tela longe de trabalhos sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do DeskDive](https://deskdive.dev/) — resumo do produto, consultado em 25 de dezembro de 2026.',
          '[Configuração local-first](https://deskdive.dev/local-first/) — exemplos de configuração em loopback e híbrida.',
          '[O que sai do seu computador](https://deskdive.dev/what-leaves-your-computer/) — fluxo de dados por papel, arquivos locais e situação da assinatura.',
          '[DeskDive no GitHub](https://github.com/lymvista/DeskDive) — README, arquivos de licença, GOVERNANCE.md e versão v0.5.1.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — situação da assinatura e da auditoria.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Cua](/pt/power-local-llm/cua-review) — ferramentas de código aberto para agentes operarem apps de desktop.',
          '[Análise do usecomputer](/pt/power-local-llm/usecomputer-review) — uma camada de linha de comando para capturas e entradas.',
          '[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um modelo que executa código e controla o computador.',
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de orquestração para fluxos de trabalho de agentes.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة DeskDive: إصدارات غير موقّعة ولا تدقيق مدفوع بعد',
    seoTitle: 'مراجعة DeskDive: إصدارات غير موقّعة وبلا تدقيق مدفوع',
    intro: 'DeskDive برنامج مجاني مكتوب بلغة Rust يتيح بحسب مطوّره لنموذج ذكاء اصطناعي أو لوكيل برمجة رؤية شاشتك واستخدام الفأرة ولوحة المفاتيح على Linux وmacOS وWindows. تعتمد هذه المراجعة على موقعه وملف README وصفحة الأمان وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum البرنامج ولم تشغّله.',
    metaDescription: 'يتيح DeskDive لوكلاء الذكاء الاصطناعي التحكم في سطح المكتب ويعمل مع Ollama محليًا. بحسب مطوّره، إصدارات macOS وWindows غير موقّعة. تدفق البيانات.',
    twitterDescription: 'يتيح DeskDive لوكلاء الذكاء الاصطناعي التحكم في سطح المكتب ويعمل مع Ollama محليًا. بحسب مطوّره، إصدارات macOS وWindows غير موقّعة. تدفق البيانات.',
    audience: 'من يريد معرفة ما إذا كان DeskDive يعمل مع نموذج محلي، وما معنى التنزيلات غير الموقّعة وغياب التدقيق، وما يغادر الجهاز، وما لم تؤكده المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة DeskDive',
    targetKeywords: [
      'مراجعة deskdive',
      'deskdive ai',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive غير موقّع',
      'وكيل deskdive للتحكم بسطح المكتب',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive (الإصدار 0.5.1، المنشور في 25 ديسمبر 2026) برنامج مجاني لسطر الأوامر والطرفية بترخيص MIT أو Apache-2.0، يمنح النموذج وصولًا إلى الشاشة وتحكمًا بالفأرة ولوحة المفاتيح؛ وبحسب صفحة الأمان لدى مطوّره، إصدارات macOS غير موقّعة وغير موثّقة، وإصدارات Windows تُنشر حاليًا بلا توقيع، ولم يُجرَ اختبار اختراق مستقل مدفوع.** يمكنه استخدام نموذج Ollama محلي، وكل ما يرد هنا هو أقوال المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل DeskDive مع نموذج محلي؟',
        answer: 'نعم بحسب الوثائق: توجّه دور brain إلى Ollama على 127.0.0.1 وعندها لا يغادر شيء الجهاز بحسب المشروع. مزوّدو السحابة اختياريون، وأي عنوان غير loopback يُحتسب خارج الحاسوب.',
        bullets: [
          'يُثبَّت بسكربت أو من أرشيفات الإصدار لأنظمة Linux وmacOS وWindows.',
          'ويمكنه أيضًا الاتصال بوكلاء البرمجة مثل Claude Code وCodex كخادم MCP محلي.',
          'بحسب README، يوقف أي إدخال فعلي من الفأرة أو لوحة المفاتيح التشغيل مؤقتًا، ولا يمكن النقر على زر Confirm إلا محليًا.',
          'لا يوجد نموذج متصل في الإعداد الافتراضي؛ تضيف واحدًا بنفسك.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت DeskDive',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو DeskDive؟',
        anchor: 'what-is-deskdive',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive برنامج Rust يتيح لنموذج أو وكيل برمجة النظر إلى الشاشة واستخدام الفأرة ولوحة المفاتيح، بنماذج محلية أو سحابية.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت ملفًا تنفيذيًا واحدًا وتصل Ollama أو مزوّدًا سحابيًا، ثم تستخدم وحدة التحكم في الطرفية أو تدع وكيل برمجة يستدعيه عبر MCP.',
          },
        ],
        items: [
          'الصيانة: نُشر الإصدار 0.5.1 في 25 ديسمبر 2026 بعد v0.5.0 في اليوم نفسه، ويذكر GitHub أن المستودع أُنشئ في 15 ديسمبر 2026؛ لا ينطبق تحذير المشروع المتوقف.',
          'الإعداد: سكربت تثبيت أو أرشيف واحد لكل منصة؛ ولا يوجد نموذج متصل افتراضيًا.',
          'النماذج: Ollama عبر loopback للاستخدام المحلي، أو نقاط نهاية DeepSeek وGemini وQwen وAnthropic وأي نقاط متوافقة مع OpenAI تضبطها بنفسك.',
          'المطوّر: حساب على GitHub؛ لا توجد في الموقع صفحة تعريف أو خصوصية، وتقول GOVERNANCE.md إن صانعه يتولى صيانته.',
          'الأساس: الموقع وREADME وSECURITY.md وملاحظات الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum البرنامج ولم تشغّله ولم تقِس أداءه. أقوال السرعة والأمان والخصوصية أدناه هي أقوال المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت DeskDive',
        content: '**يتحكم DeskDive بالفأرة ولوحة المفاتيح وقد يرسل لقطات الشاشة إلى مزوّد سحابي، لذا اقرأ ملاحظاته عن الإصدارات غير الموقّعة وتدفق البيانات قبل تشغيله.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [صفحة الأمان](https://deskdive.dev/what-leaves-your-computer/) وملف [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)، أرشيفات macOS غير موقّعة وغير موثّقة، وأرشيفات Windows تُنشر حاليًا بلا توقيع ريثما تصدر الشهادة، ولم يكتمل اختبار اختراق مستقل مدفوع.',
          'حدود معروفة: يقول README إن دعم Wayland للالتقاط فقط في انتظار التحقق على أجهزة فعلية، وإن X11 هو المسار الكامل على Linux؛ وكانت مسألة أبلغ عنها المستخدمون بشأن نماذج التحديد المحلية مفتوحة وقت القراءة.',
          'احذر: قد يتصرف نموذج يصل إلى الشاشة والإدخال بناءً على ما يراه، ويقول المطوّر إن أي وكيل لسطح المكتب لا يستطيع ضمان مناعة كاملة من تعليمات مخفية في صفحات الويب أو نصوص التطبيقات. وبحسب صفحة الأمان فإن أي عنوان غير loopback، حتى في شبكتك المنزلية، يرسل بيانات الشاشة خارج الحاسوب.',
          'البدائل: [Cua](/ar/power-local-llm/cua-review) أو [usecomputer](/ar/power-local-llm/usecomputer-review) أو [Open Interpreter](/ar/power-local-llm/open-interpreter-review)، بحسب ما إذا كنت تريد بيئات معزولة أو طبقة بسيطة لسطر الأوامر أو وكيلًا ينفّذ الشيفرة.',
          'ما تضيفه هذه الصفحة: وقائع الإصدارات غير الموقّعة والتدقيق والنموذج المحلي وتدفق البيانات في مكان واحد؛ ويقول المطوّر إن deskdive.org ليس موقعًا رسميًا.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum البرنامج ولم تختبره.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'ما هو DeskDive؟',
        content: [
          '**DeskDive ملف تنفيذي واحد بلغة Rust (يضع المطوّر سقفًا قدره 21 MiB) يشغّل خدمة محلية وواجهة سطر أوامر ليتمكن النموذج من مراقبة الشاشة وتشغيل سطح المكتب.** بحسب README، يمكنك استخدامه بمفرده عبر وحدة تحكم في الطرفية مع صوت وتعليقات على الشاشة، أو ربطه بوكلاء البرمجة عبر MCP على stdio بالأمر `deskdive connect`.',
          'المشروع منشور على GitHub باسم [lymvista/DeskDive](https://github.com/lymvista/DeskDive) وعلى [deskdive.dev](https://deskdive.dev/)، وصفحاته بالإنجليزية مع ملفات README مترجمة. يصفه README بأنه بديل لـ Skydive من OpenAI، ولم تقارن PromptQuorum بينهما. لا يذكر الموقع شركة ولا شخصًا كجهة مشغّلة، وعنواناه الخاصان بصفحة التعريف والخصوصية يعيدان صفحة خطأ.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل DeskDive كأرشيف واحد لكل منصة من GitHub Releases، أو يُثبَّت بسكربت من deskdive.dev.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Linux (x86-64)',
            'طريقة الحصول عليه': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            'الخيار': 'Linux (ARM64)',
            'طريقة الحصول عليه': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            'الخيار': 'Mac (Apple Silicon)',
            'طريقة الحصول عليه': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            'الخيار': 'Mac (Intel)',
            'طريقة الحصول عليه': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            'الخيار': 'Windows (x64)',
            'طريقة الحصول عليه': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            'الخيار': 'سكربت التثبيت (Linux وMac)',
            'طريقة الحصول عليه': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            'الخيار': 'سكربت التثبيت (Windows)',
            'طريقة الحصول عليه': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            'الخيار': 'المجاميع الاختبارية',
            'طريقة الحصول عليه': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            'الخيار': 'الخصوصية والأمان',
            'طريقة الحصول عليه': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: 'الإصدار الذي روجع: 0.5.1، نُشر في 25 ديسمبر 2026 بحسب صفحة الإصدارات على GitHub، وهو آخر تحديث للمشروع وقت التحقق. ينصح المطوّر بالتحقق من التنزيلات عبر SHA256SUMS، وتنفّذ سكربتات التثبيت شيفرة تُجلب من الويب، لذا اقرأها أولًا. المشروع مجاني ولم نجد خطة مدفوعة. لم تنزّله PromptQuorum ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا يحتاج DeskDive إلى وحدة معالجة رسومية افتراضيًا؛ وما تحتاجه يعتمد على النموذج الذي تصله وعلى سطح مكتبك.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'X11 كامل؛ Wayland للالتقاط فقط؛ GLIBC 2.39 أو أحدث',
          },
          {
            'البند': 'macOS',
            'ما تقوله المصادر': 'Apple Silicon أو Intel؛ إذن تسجيل الشاشة وإمكانية الوصول',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'أرشيف x64',
          },
          {
            'البند': 'النموذج المحلي',
            'ما تقوله المصادر': 'Ollama على 127.0.0.1 مع النموذج الذي تختاره',
          },
          {
            'البند': 'الصوت المحلي',
            'ما تقوله المصادر': 'خادم Whisper متوافق مع OpenAI على loopback',
          },
          {
            'البند': 'البناء من المصدر',
            'ما تقوله المصادر': 'Rust 1.89 أو أحدث',
          },
        ],
        note: 'لم نجد حدًا أدنى للذاكرة أو القرص، لذا فسرعة التشغيل على حاسوبك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي من README أو صفحات المشروع؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**MCP لوكلاء البرمجة.** يسجّله الأمر `deskdive connect` مع Claude Code وCodex وOpenCode وCursor وAntigravity وGitHub Copilot CLI ويتيح ست أدوات على stdio.',
          '**وحدة تحكم مستقلة.** يفتح `deskdive ui` وحدة تحكم في الطرفية مع صوت وتعليقات على الشاشة وثماني لغات للواجهة.',
          '**أوضاع الأمان.** يسأل Standard قبل الخطوات الخطرة، ويتجاوز Reduced وUnattended بعض الأسئلة، ويكتفي Guide بالتعليق دون إرسال إدخال.',
          '**استلام بشري.** يوقف أي إدخال فعلي من الفأرة أو لوحة المفاتيح، أو الضغط على Esc مرتين، التشغيل مؤقتًا؛ ويجب النقر على زر Confirm في سطح المكتب ولا يمكن الموافقة عليه عبر MCP.',
          '**أدوار النموذج.** إعدادات منفصلة للصوت وbrain وdecide وmotor وverify، مع سقف إنفاق لكل جلسة لمزوّدي السحابة.',
          '**تشغيل وكلاء آخرين.** يمكنه تشغيل أدوات سطر أوامر لوكلاء مثبّتين، مثل Claude Code أو Codex، من وحدة التحكم الخاصة به.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المطوّر، لا يتضمن DeskDive تحليلات مدمجة ولا رفع تقارير أعطال، ومع Ollama وWhisper على 127.0.0.1 لا يغادر شيء الجهاز.** تسرد صفحة الأمان ما يرسله كل دور حين يشير إلى مضيف بعيد: إطارات الشاشة والمطالبات وصوت الميكروفون الاختياري تذهب إلى المزوّد الذي تضبطه، ويُحتسب عنوان الشبكة الخاصة خارج الحاسوب.',
          'وبحسب الصفحة نفسها تشمل الملفات المحلية مفاتيح API بنص صريح في مجلد إعدادات خاص، وسجلات استخدام، وملاحظات ذاكرة اختيارية، وتسجيلات عند تفعيلها؛ وتقول الصفحة إن ملفات السجل تحوي معلومات تشخيصية دون مطالبات أو لقطات شاشة أو مفاتيح. وتذكر أيضًا أن مسح الذاكرة غير مضمون في كل الحالات. وليس للموقع صفحة سياسة خصوصية مستقلة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال القائمين على الصيانة وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون الذين يستخدمون وكيل برمجة بالفعل** ويريدون أن يرى سطح المكتب ويشغّله عبر MCP.',
          '**من يشغّلون Ollama** ويريدون أن يدير نموذج رؤية محلي سطح المكتب على حاسوبهم.',
          '**مستخدمو Linux مع X11**، حيث يصف README المشروع بأنه كامل الميزات.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الموثوقية والسرعة.** الأزمنة في README من المطوّر؛ ولم تشغّل PromptQuorum أي مهمة.',
          '**أقوال الخصوصية والأمان.** لم تُقارن أقوال غياب التتبع والعمل المحلي فقط بالشيفرة أو بحركة الشبكة.',
          '**ملاءمة النماذج المحلية.** الصفحات المقروءة لا تذكر نموذج رؤية محليًا بعينه، لذا فجودة العمل مع Ollama غير معروفة.',
          '**النضج.** يعرض GitHub مستودعًا أُنشئ في 15 ديسمبر 2026 وإصدارين في 25 ديسمبر، وتقول GOVERNANCE.md إن صانعًا واحدًا يتولى صيانته.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Cua](/ar/power-local-llm/cua-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'أدوات مجانية وخطط استضافة مدفوعة / MIT (أجزاء FSL-1.1-MIT)',
            'الفرق الرئيسي': 'أدوات مفتوحة المصدر وبيئات معزولة تتيح للوكلاء تشغيل تطبيقات سطح المكتب',
          },
          {
            'التطبيق': '[usecomputer](/ar/power-local-llm/usecomputer-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'أداة سطر أوامر للقطات الشاشة والنقر والكتابة؛ دون نموذج',
          },
          {
            'التطبيق': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'يتيح لنموذج تنفيذ الشيفرة والتحكم في الحاسوب',
          },
          {
            'التطبيق': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إطار تنسيق لسير عمل الوكلاء',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل DeskDive.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل DeskDive دون إنترنت؟',
            a: 'بحسب الوثائق، يُبقي إعداد Ollama وWhisper على loopback البيانات على الجهاز. لم تختبر PromptQuorum البرنامج مع فصل الشبكة.',
          },
          {
            q: 'هل يحل DeskDive محل وكيل البرمجة لديّ؟',
            a: 'لا. بحسب README، يحتفظ الوكيل بمزوّديه ويستدعي DeskDive كأداة، أو يشغّل DeskDive أداة سطر أوامر لوكيل مثبّت.',
          },
          {
            q: 'هل من الآمن تركه يتحكم في حاسوبي؟',
            a: 'أنشأ المطوّر لذلك نقرة تأكيد محلية واستلامًا فعليًا، لكنه يقول إن أي وكيل ليس محصنًا تمامًا من التعليمات المخفية. ابدأ بوضع Guide الذي يقتصر بحسب README على المراقبة والتعليق. هذه ليست نصيحة أمنية.',
          },
          {
            q: 'هل deskdive.org هو الموقع الرسمي؟',
            a: 'لا. يقول README والموقع إن التنزيلات الرسمية على deskdive.dev وGitHub Releases فقط، وإن deskdive.org غير تابع للمشروع.',
          },
          {
            q: 'من يصنع DeskDive وما أحدث إصدار؟',
            a: 'تقول GOVERNANCE.md إن صانعه يتولى صيانته، وحسابه على GitHub هو lymvista؛ ولا تُذكر شركة ولا دولة، لذا لا يعرض الدليل علم مقر. أحدث إصدار هو [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1) المنشور في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'DeskDive برنامج مجاني سريع التطور يتيح بحسب مطوّره للنماذج ووكلاء البرمجة تشغيل سطح المكتب ويعمل مع نموذج Ollama محلي. في المقابل، يقول المطوّر إن إصدارات macOS وWindows غير موقّعة وإنه لم يُجرَ تدقيق مستقل مدفوع، وWayland للالتقاط فقط، ولم نجد إرشادات عن العتاد أو النماذج المحلية، ولم تُختبر هنا أقوال الأمان والخصوصية والسرعة. تحقق من المجاميع الاختبارية، وابدأ بوضع Guide، وأبعد مزوّدي الشاشة عن الأعمال الحساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع DeskDive](https://deskdive.dev/) — ملخص المنتج، رُوجع في 25 ديسمبر 2026.',
          '[الإعداد المحلي أولًا](https://deskdive.dev/local-first/) — أمثلة إعداد loopback والإعداد الهجين.',
          '[ما يغادر حاسوبك](https://deskdive.dev/what-leaves-your-computer/) — تدفق البيانات لكل دور والملفات المحلية وحالة التوقيع.',
          '[DeskDive على GitHub](https://github.com/lymvista/DeskDive) — README وملفات الترخيص وGOVERNANCE.md والإصدار v0.5.1.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — حالة التوقيع والتدقيق.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Cua](/ar/power-local-llm/cua-review) — أدوات مفتوحة المصدر تتيح للوكلاء تشغيل تطبيقات سطح المكتب.',
          '[مراجعة usecomputer](/ar/power-local-llm/usecomputer-review) — طبقة سطر أوامر للقطات الشاشة والإدخال.',
          '[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — نموذج ينفّذ الشيفرة ويتحكم في الحاسوب.',
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار تنسيق لسير عمل الوكلاء.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeskDive 点评：安装包未签名，也尚无付费安全审计',
    seoTitle: 'DeskDive 点评：未签名构建且无付费安全审计',
    intro: 'DeskDive 是一款免费的 Rust 程序，据其开发方介绍，可让 AI 模型或编程智能体在 Linux、macOS 和 Windows 上查看屏幕并操作鼠标键盘。本文依据 2026 年 12 月 25 日阅读的官网、README、安全页面和发布说明，PromptQuorum 未安装也未运行 DeskDive。',
    metaDescription: 'DeskDive 可让 AI 智能体操控桌面，并能使用本地 Ollama。据开发方称，macOS 与 Windows 版本未签名。了解数据流向、许可证与安装方式。',
    twitterDescription: 'DeskDive 可让 AI 智能体操控桌面，并能使用本地 Ollama。据开发方称，macOS 与 Windows 版本未签名。了解数据流向、许可证与安装方式。',
    audience: '想了解 DeskDive 能否配合本地模型运行、未签名下载和缺少审计意味着什么、哪些数据会离开本机，以及哪些说法来源未能证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeskDive 点评',
    targetKeywords: [
      'deskdive 点评',
      'deskdive ai',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive 未签名',
      'deskdive 桌面控制 智能体',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive（0.5.1 版，2026 年 12 月 25 日发布）是一款免费的命令行和终端程序，采用 MIT 或 Apache-2.0 许可证，让模型获得屏幕访问权以及鼠标键盘控制权；据开发方的安全页面，其 macOS 版本未签名也未公证，Windows 版本目前未签名发布，且尚未完成付费的独立渗透测试。** 它可以使用本地 Ollama 模型，文中所述行为均为项目自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'DeskDive 能配合本地模型运行吗？',
        answer: '据文档可以：把 brain 角色指向 127.0.0.1 上的 Ollama，项目称此时没有数据离开本机。云端服务商是可选的，任何非回环地址都算作在电脑之外。',
        bullets: [
          '可通过脚本，或 Linux、macOS、Windows 的发布压缩包安装。',
          '也可作为本地 MCP 服务器接入 Claude Code、Codex 等编程智能体。',
          '据 README，任何物理鼠标或键盘输入都会暂停运行，Confirm 按钮只能在本机点击。',
          '默认配置没有连接任何模型，需要自己添加。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 DeskDive 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'DeskDive 是什么？',
        anchor: 'what-is-deskdive',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive 是一款 Rust 程序，让模型或编程智能体查看屏幕并操作鼠标键盘，可使用本地或云端模型。',
          },
          {
            type: 'plain-terms',
            text: '安装一个可执行文件，连接 Ollama 或云端服务商，然后使用它的终端控制台，或让编程智能体通过 MCP 调用它。',
          },
        ],
        items: [
          '维护：0.5.1 版于 2026 年 12 月 25 日发布，同日此前还有 v0.5.0，GitHub 显示仓库创建于 2026 年 12 月 15 日；不适用停止维护警告。',
          '安装：每个平台一个安装脚本或压缩包；默认没有连接任何模型。',
          '模型：本地使用时走回环地址上的 Ollama，或使用你自行配置的 DeepSeek、Gemini、Qwen、Anthropic 与 OpenAI 兼容端点。',
          '开发方：一个 GitHub 账号；网站没有关于页面和隐私页面，GOVERNANCE.md 称由其创建者维护。',
          '依据：官网、README、SECURITY.md 和发布说明，2026 年 12 月 25 日阅读，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测试 DeskDive。下文关于速度、安全和隐私的说法均为项目自己的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 DeskDive 之前',
        content: '**DeskDive 会操控你的鼠标键盘，并可能把屏幕截图发给云端服务商，运行前请先阅读它关于未签名构建和数据流向的说明。**',
        items: [
          '官网没有突出的内容：据[安全页面](https://deskdive.dev/what-leaves-your-computer/)和 [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)，macOS 压缩包未签名也未公证，Windows 压缩包在证书办理期间目前未签名，且尚未完成付费的独立渗透测试。',
          '已知限制：README 称 Wayland 仅支持屏幕捕获，仍待真实硬件验证，Linux 上功能完整的是 X11；读取时，有一条用户反馈的本地定位模型问题尚未关闭。',
          '需要小心：能访问屏幕和输入的模型可能根据所见内容行动，开发方也表示没有任何桌面智能体能保证完全不受网页或应用文字中隐藏指令的影响。据安全页面，任何非回环地址（包括家庭局域网内的地址）都会把屏幕数据送出这台电脑。',
          '替代方案：需要沙盒可看 [Cua](/zh/power-local-llm/cua-review)，需要简单的命令行层可看 [usecomputer](/zh/power-local-llm/usecomputer-review)，需要能执行代码的智能体可看 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)。',
          '本页补充的内容：把未签名构建、审计、本地模型和数据流向的事实放在一处；据开发方称，deskdive.org 不是官方网站。',
        ],
        note: '2026 年 12 月 25 日阅读；PromptQuorum 未安装也未测试 DeskDive。',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'DeskDive 是什么？',
        content: [
          '**DeskDive 是一个单一的 Rust 可执行文件（开发方设定的体积上限为 21 MiB），运行本地守护进程和命令行界面，让模型观察屏幕并操作桌面。** 据 README，你可以通过带语音和屏幕标注的终端控制台单独使用它，也可以用 `deskdive connect` 通过 stdio MCP 把它接入编程智能体。',
          '项目发布在 GitHub 的 [lymvista/DeskDive](https://github.com/lymvista/DeskDive) 和 [deskdive.dev](https://deskdive.dev/)，网站为英文，README 有翻译版。README 称它是 OpenAI Skydive 的替代品，PromptQuorum 未对二者做比较。网站没有写明运营方的公司或个人，其“关于”和隐私页面的地址返回错误页。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**DeskDive 从 GitHub Releases 按平台下载压缩包，或用 deskdive.dev 提供的脚本安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Linux（x86-64）',
            '获取方式': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            '选项': 'Linux（ARM64）',
            '获取方式': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            '选项': 'Mac（Apple Silicon）',
            '获取方式': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            '选项': 'Mac（Intel）',
            '获取方式': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            '选项': 'Windows（x64）',
            '获取方式': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            '选项': '安装脚本（Linux、Mac）',
            '获取方式': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            '选项': '安装脚本（Windows）',
            '获取方式': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            '选项': '校验文件',
            '获取方式': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            '选项': '官网',
            '获取方式': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            '选项': '隐私与安全',
            '获取方式': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: '核查版本：0.5.1，据 GitHub 发布页于 2026 年 12 月 25 日发布，是核查时的最新上游更新。开发方建议用 SHA256SUMS 校验下载文件；安装脚本会执行从网上获取的代码，请先阅读。该项目免费，未发现付费方案。PromptQuorum 未下载也未运行。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**DeskDive 默认不需要 GPU；所需配置取决于你连接的模型和你的桌面环境。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'Linux',
            '来源所述': 'X11 功能完整；Wayland 仅捕获；GLIBC 2.39 或更高',
          },
          {
            '项目': 'macOS',
            '来源所述': 'Apple Silicon 或 Intel；屏幕录制和辅助功能权限',
          },
          {
            '项目': 'Windows',
            '来源所述': 'x64 压缩包',
          },
          {
            '项目': '本地模型',
            '来源所述': '127.0.0.1 上的 Ollama 和你选择的模型',
          },
          {
            '项目': '本地语音',
            '来源所述': '回环地址上兼容 OpenAI 的 Whisper 服务',
          },
          {
            '项目': '源码构建',
            '来源所述': 'Rust 1.89 或更高',
          },
        ],
        note: '未找到最低内存或磁盘要求，因此在你的电脑上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自 README 或项目页面，均未测试。**',
        ],
        items: [
          '**面向编程智能体的 MCP。** `deskdive connect` 可将其注册到 Claude Code、Codex、OpenCode、Cursor、Antigravity 或 GitHub Copilot CLI，并提供六个 stdio 工具。',
          '**独立控制台。** `deskdive ui` 打开终端控制台，带语音、屏幕标注和八种界面语言。',
          '**安全模式。** Standard 在高风险步骤前询问，Reduced 和 Unattended 会跳过部分提示，Guide 只做标注，不发送输入。',
          '**人工接管。** 物理鼠标或键盘输入，或连按两次 Esc，会暂停运行；Confirm 按钮必须在桌面上点击，无法通过 MCP 批准。',
          '**模型角色。** 语音、brain、decide、motor 和 verify 可分别设置，云端服务商可设每次会话的花费上限。',
          '**启动其他智能体。** 可从自己的控制台启动已安装的智能体命令行工具，如 Claude Code 或 Codex。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据开发方称，DeskDive 没有内置分析或崩溃上传，使用 127.0.0.1 上的 Ollama 和 Whisper 时没有数据离开本机。** 安全页面列出了各角色指向远程主机时会发送的内容：屏幕画面、提示词以及可选的麦克风音频会发给你配置的服务商，私有网络地址同样算作在电脑之外。',
          '同一页面称，本地文件包括私有配置文件夹中的明文 API 密钥、使用日志、可选的记忆笔记和按需开启的录制；页面称日志文件只含诊断信息，不含提示词、屏幕截图或密钥。页面还说明，清除内存并非在所有情况下都有保证。网站没有单独的隐私政策页面。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是维护者的说法，不是审计结果。PromptQuorum 未深入阅读源代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**已在使用编程智能体的开发者**，想通过 MCP 让它查看并操作桌面。',
          '**运行 Ollama 的用户**，想让本地视觉模型操作自己电脑的桌面。',
          '**Linux X11 用户**，README 称项目在该环境下功能完整。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**可靠性与速度。** README 中的耗时数据来自开发方，PromptQuorum 未运行任何任务。',
          '**隐私与安全说法。** 无遥测、仅本地运行的说法未对照代码或网络流量核实。',
          '**本地模型适配度。** 所读页面未指明具体的本地视觉模型，因此配合 Ollama 的效果未知。',
          '**成熟度。** GitHub 显示仓库创建于 2026 年 12 月 15 日，12 月 25 日发布了两个版本，GOVERNANCE.md 称由一位创建者维护。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Cua](/zh/power-local-llm/cua-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '工具免费，托管方案付费 / MIT（部分 FSL-1.1-MIT）',
            '主要区别': '让智能体操作桌面应用的开源工具和沙盒',
          },
          {
            '应用': '[usecomputer](/zh/power-local-llm/usecomputer-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '用于截图、点击和输入的命令行工具；不含模型',
          },
          {
            '应用': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '让模型运行代码并控制电脑',
          },
          {
            '应用': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '面向智能体工作流的编排框架',
          },
        ],
        note: '竞品信息变化较快，请在各应用自己的页面确认当前价格、许可和平台。以上均未与 DeskDive 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'DeskDive 能离线使用吗？',
            a: '据文档，用回环地址上的 Ollama 和 Whisper 搭配时，数据留在本机。PromptQuorum 未在断网状态下测试过 DeskDive。',
          },
          {
            q: 'DeskDive 会取代我的编程智能体吗？',
            a: '不会。据 README，智能体保留自己的服务商设置，并把 DeskDive 当作工具调用；或者由 DeskDive 启动已安装的智能体命令行工具。',
          },
          {
            q: '让它控制我的电脑安全吗？',
            a: '开发方为此设计了本地确认点击和物理接管，但表示没有任何智能体能完全免疫隐藏指令。建议先用 Guide 模式，据 README 它只观察和标注。这不是安全建议。',
          },
          {
            q: 'deskdive.org 是官方网站吗？',
            a: '不是。README 和官网称，官方下载只在 deskdive.dev 和 GitHub Releases，deskdive.org 与其无关。',
          },
          {
            q: 'DeskDive 是谁做的，最新版本是什么？',
            a: 'GOVERNANCE.md 称由其创建者维护，GitHub 账号为 lymvista；未给出公司或国家，因此目录不显示总部旗帜。最新发布是 2026 年 12 月 25 日发布的 [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1)。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'DeskDive 是一款更新很快的免费程序，据开发方称，它能让模型和编程智能体操作桌面，并可配合本地 Ollama 模型使用。但据开发方称，它的 macOS 和 Windows 版本未签名，也没有付费的独立审计，Wayland 仅支持捕获，也没有找到硬件或本地模型方面的指引，其安全、隐私和速度说法在此均未测试。请先校验 SHA256SUMS，从 Guide 模式开始，并让能看到屏幕的服务商远离敏感工作。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[DeskDive 官网](https://deskdive.dev/) — 产品概述，2026 年 12 月 25 日查阅。',
          '[本地优先配置](https://deskdive.dev/local-first/) — 回环和混合配置示例。',
          '[哪些数据会离开你的电脑](https://deskdive.dev/what-leaves-your-computer/) — 各角色的数据流向、本地文件和签名状态。',
          '[GitHub 上的 DeskDive](https://github.com/lymvista/DeskDive) — README、许可证文件、GOVERNANCE.md 和 v0.5.1 发布。',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — 签名与审计状态。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Cua 点评](/zh/power-local-llm/cua-review) — 让智能体操作桌面应用的开源工具。',
          '[usecomputer 点评](/zh/power-local-llm/usecomputer-review) — 用于截图和输入的命令行层。',
          '[Open Interpreter 点评](/zh/power-local-llm/open-interpreter-review) — 能运行代码并控制电脑的模型。',
          '[OpenClaw 点评](/zh/power-local-llm/openclaw-review) — 面向智能体工作流的编排框架。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeskDive 리뷰: 서명 없는 빌드, 유료 보안 감사도 아직 없음',
    seoTitle: 'DeskDive 리뷰: 서명 없는 빌드, 유료 감사 없음',
    intro: 'DeskDive는 무료 Rust 프로그램으로, 개발 측 설명에 따르면 AI 모델이나 코딩 에이전트가 Linux, macOS, Windows에서 화면을 보고 마우스와 키보드를 조작하게 해 줍니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, README, 보안 페이지, 릴리스 노트를 바탕으로 하며, PromptQuorum은 DeskDive를 설치하거나 실행하지 않았습니다.',
    metaDescription: 'AI 에이전트가 데스크톱을 제어하게 하는 DeskDive는 로컬 Ollama도 쓸 수 있습니다. 개발 측에 따르면 macOS와 Windows 빌드는 서명이 없습니다. 데이터 흐름과 라이선스.',
    twitterDescription: 'AI 에이전트가 데스크톱을 제어하게 하는 DeskDive는 로컬 Ollama도 쓸 수 있습니다. 개발 측에 따르면 macOS와 Windows 빌드는 서명이 없습니다. 데이터 흐름과 라이선스.',
    audience: 'DeskDive가 로컬 모델로 동작하는지, 서명 없는 다운로드와 감사 부재가 무엇을 뜻하는지, 무엇이 기기 밖으로 나가는지, 출처로 확인하지 못한 주장이 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeskDive 리뷰',
    targetKeywords: [
      'deskdive 리뷰',
      'deskdive ai',
      'deskdive ollama',
      'deskdive.dev',
      'deskdive mcp',
      'deskdive 서명 없음',
      'deskdive 데스크톱 제어 에이전트',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**DeskDive(버전 0.5.1, 2026년 12월 25일 공개)는 MIT 또는 Apache-2.0 라이선스의 무료 명령줄·터미널 프로그램으로, 모델에게 화면 접근과 마우스·키보드 제어를 맡깁니다. 개발 측 보안 페이지에 따르면 macOS 빌드는 서명도 공증도 되어 있지 않고, Windows 릴리스는 현재 서명 없이 배포되며, 유료 독립 침투 테스트는 진행되지 않았습니다.** 로컬 Ollama 모델을 쓸 수 있으며, 여기에 적은 동작은 모두 프로젝트 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'DeskDive를 로컬 모델로 쓸 수 있나요?',
        answer: '문서에 따르면 쓸 수 있습니다. brain 역할을 127.0.0.1의 Ollama로 지정하면 프로젝트 설명상 아무것도 기기 밖으로 나가지 않습니다. 클라우드 제공업체는 선택 사항이며, 루프백이 아닌 주소는 모두 컴퓨터 밖으로 간주됩니다.',
        bullets: [
          '스크립트나 Linux, macOS, Windows용 릴리스 압축 파일로 설치합니다.',
          'Claude Code, Codex 같은 코딩 에이전트에 로컬 MCP 서버로 연결할 수도 있습니다.',
          'README에 따르면 물리적인 마우스나 키보드 입력이 있으면 실행이 일시 중지되며, Confirm 버튼은 로컬에서만 누를 수 있습니다.',
          '기본 설정에는 연결된 모델이 없으며 직접 추가합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'DeskDive를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'DeskDive란?',
        anchor: 'what-is-deskdive',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeskDive는 모델이나 코딩 에이전트가 화면을 보고 마우스와 키보드를 조작하게 하는 Rust 프로그램으로, 로컬 또는 클라우드 모델을 쓸 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '실행 파일 하나를 설치하고 Ollama나 클라우드 제공업체를 연결한 뒤, 터미널 콘솔을 쓰거나 코딩 에이전트가 MCP로 호출하게 합니다.',
          },
        ],
        items: [
          '유지 관리: 버전 0.5.1은 같은 날 v0.5.0에 이어 2026년 12월 25일에 공개되었고, GitHub에는 저장소 생성일이 2026년 12월 15일로 표시됩니다. 방치된 프로젝트 경고는 해당하지 않습니다.',
          '설치: 플랫폼마다 설치 스크립트나 압축 파일이 하나씩 있으며, 기본 설정에는 연결된 모델이 없습니다.',
          '모델: 로컬 사용은 루프백의 Ollama, 또는 직접 설정하는 DeepSeek, Gemini, Qwen, Anthropic, OpenAI 호환 엔드포인트.',
          '개발 주체: GitHub 계정 하나이며, 사이트에는 소개나 개인정보 페이지가 없고 GOVERNANCE.md는 제작자가 유지 관리한다고 밝힙니다.',
          '근거: 공식 사이트, README, SECURITY.md, 릴리스 노트(2026년 12월 25일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 DeskDive를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 안전, 개인정보 관련 설명은 프로젝트 자체의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DeskDive를 설치하기 전에',
        content: '**DeskDive는 마우스와 키보드를 제어하고 스크린샷을 클라우드 제공업체에 보낼 수 있으므로, 실행하기 전에 서명 없는 빌드와 데이터 흐름에 관한 설명을 읽어 보세요.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [보안 페이지](https://deskdive.dev/what-leaves-your-computer/)와 [SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md)에 따르면 macOS 압축 파일은 서명도 공증도 되어 있지 않고, Windows 압축 파일은 인증서 발급 대기 중이라 현재 서명이 없으며, 유료 독립 침투 테스트는 완료되지 않았습니다.',
          '알려진 제한: README에 따르면 Wayland는 화면 캡처만 지원하며 실제 하드웨어 검증을 기다리고 있고, Linux에서 모든 기능이 되는 환경은 X11입니다. 확인 시점에는 로컬 그라운딩 모델에 관한 사용자 보고 이슈가 열려 있었습니다.',
          '주의할 점: 화면과 입력에 접근하는 모델은 화면에 보이는 내용에 따라 행동할 수 있으며, 개발 측은 어떤 데스크톱 에이전트도 웹 페이지나 앱 텍스트에 숨은 지시에 대한 완전한 면역을 보장할 수 없다고 밝힙니다. 보안 페이지에 따르면 집 안 네트워크를 포함해 루프백이 아닌 주소는 화면 데이터를 컴퓨터 밖으로 보냅니다.',
          '대안: 샌드박스가 필요하면 [Cua](/ko/power-local-llm/cua-review), 단순한 명령줄 계층이 필요하면 [usecomputer](/ko/power-local-llm/usecomputer-review), 코드를 실행하는 에이전트가 필요하면 [Open Interpreter](/ko/power-local-llm/open-interpreter-review).',
          '이 페이지가 더하는 것: 서명 없는 빌드, 감사, 로컬 모델, 데이터 흐름을 한곳에 정리했습니다. 개발 측에 따르면 deskdive.org는 공식 사이트가 아닙니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 DeskDive를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-deskdive',
        title: 'DeskDive란?',
        content: [
          '**DeskDive는 로컬 데몬과 명령줄 인터페이스를 실행해 모델이 화면을 관찰하고 데스크톱을 조작하게 하는 단일 Rust 실행 파일입니다(개발 측은 21 MiB 상한을 둡니다).** README에 따르면 음성과 화면 주석을 갖춘 터미널 콘솔로 단독 사용하거나, `deskdive connect`로 stdio MCP를 통해 코딩 에이전트에 연결할 수 있습니다.',
          '프로젝트는 GitHub의 [lymvista/DeskDive](https://github.com/lymvista/DeskDive)와 [deskdive.dev](https://deskdive.dev/)에 공개되어 있습니다. 사이트는 영어이며 README에는 번역본이 있습니다. README는 스스로를 OpenAI Skydive의 대안으로 설명하며, PromptQuorum은 둘을 비교하지 않았습니다. 사이트는 운영 주체로 회사나 개인을 밝히지 않고, 소개 및 개인정보 주소는 오류 페이지를 반환합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**DeskDive는 GitHub Releases에서 플랫폼별 압축 파일을 받거나 deskdive.dev의 스크립트로 설치합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Linux(x86-64)',
            '입수 방법': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-unknown-linux-gnu.tar.gz)',
          },
          {
            '항목': 'Linux(ARM64)',
            '입수 방법': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-unknown-linux-gnu.tar.gz)',
          },
          {
            '항목': 'Mac(Apple Silicon)',
            '입수 방법': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-aarch64-apple-darwin.tar.gz)',
          },
          {
            '항목': 'Mac(Intel)',
            '입수 방법': '[tar.gz](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-apple-darwin.tar.gz)',
          },
          {
            '항목': 'Windows(x64)',
            '입수 방법': '[zip](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/deskdive-x86_64-pc-windows-msvc.zip)',
          },
          {
            '항목': '설치 스크립트(Linux, Mac)',
            '입수 방법': '[install.sh](https://deskdive.dev/install.sh)',
          },
          {
            '항목': '설치 스크립트(Windows)',
            '입수 방법': '[install.ps1](https://deskdive.dev/install.ps1)',
          },
          {
            '항목': '체크섬',
            '입수 방법': '[SHA256SUMS](https://github.com/lymvista/DeskDive/releases/download/v0.5.1/SHA256SUMS)',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[deskdive.dev](https://deskdive.dev/)',
          },
          {
            '항목': '개인정보 및 보안',
            '입수 방법': '[what-leaves-your-computer](https://deskdive.dev/what-leaves-your-computer/)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/lymvista/DeskDive](https://github.com/lymvista/DeskDive)',
          },
        ],
        note: '확인한 버전: 0.5.1. GitHub 릴리스 페이지에 따르면 2026년 12월 25일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 개발 측은 다운로드를 SHA256SUMS로 검증하라고 안내합니다. 설치 스크립트는 웹에서 받은 코드를 실행하므로 먼저 내용을 읽어 보세요. 프로젝트는 무료이며 유료 요금제는 찾지 못했습니다. PromptQuorum은 다운로드하거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**DeskDive는 기본적으로 GPU가 필요하지 않으며, 필요한 사양은 연결하는 모델과 데스크톱 환경에 따라 달라집니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Linux',
            '출처의 설명': 'X11은 전체 기능, Wayland는 캡처만. GLIBC 2.39 이상',
          },
          {
            '항목': 'macOS',
            '출처의 설명': 'Apple Silicon 또는 Intel. 화면 기록과 손쉬운 사용 권한',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'x64 압축 파일',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': '127.0.0.1의 Ollama와 직접 고른 모델',
          },
          {
            '항목': '로컬 음성',
            '출처의 설명': '루프백의 OpenAI 호환 Whisper 서버',
          },
          {
            '항목': '소스 빌드',
            '출처의 설명': 'Rust 1.89 이상',
          },
        ],
        note: '최소 RAM이나 디스크 용량은 찾지 못해, 사용하는 컴퓨터에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 README 또는 프로젝트 페이지에 근거하며, 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**코딩 에이전트용 MCP.** `deskdive connect`로 Claude Code, Codex, OpenCode, Cursor, Antigravity, GitHub Copilot CLI에 등록하고 stdio 도구 6개를 제공합니다.',
          '**단독 콘솔.** `deskdive ui`로 음성, 화면 주석, 8개 인터페이스 언어를 갖춘 터미널 콘솔을 엽니다.',
          '**안전 모드.** Standard는 위험한 단계 전에 묻고, Reduced와 Unattended는 일부 확인을 생략하며, Guide는 입력을 보내지 않고 주석만 표시합니다.',
          '**사람의 우선 제어.** 물리적인 마우스나 키보드 입력, 또는 Esc 두 번으로 실행이 일시 중지됩니다. Confirm 버튼은 데스크톱에서 직접 눌러야 하며 MCP로는 승인할 수 없습니다.',
          '**모델 역할.** 음성, brain, decide, motor, verify를 따로 설정할 수 있고, 클라우드 제공업체에는 세션별 지출 한도를 둘 수 있습니다.',
          '**다른 에이전트 실행.** Claude Code나 Codex처럼 이미 설치된 에이전트의 명령줄 도구를 자체 콘솔에서 시작할 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개발 측에 따르면 DeskDive에는 내장 분석이나 충돌 보고 업로더가 없으며, 127.0.0.1의 Ollama와 Whisper를 쓰면 아무것도 기기 밖으로 나가지 않습니다.** 보안 페이지는 각 역할이 원격 호스트를 가리킬 때 보내는 내용을 정리합니다. 화면 프레임, 프롬프트, 선택적으로 마이크 오디오가 설정한 제공업체로 전송되며, 사설 네트워크 주소도 컴퓨터 밖으로 간주됩니다.',
          '같은 페이지에 따르면 로컬 파일에는 비공개 설정 폴더의 평문 API 키, 사용 로그, 선택적 메모리 노트, 켠 경우의 녹화가 포함됩니다. 페이지에 따르면 로그 파일에는 프롬프트, 스크린샷, 키가 없는 진단 정보만 담깁니다. 메모리 삭제가 모든 경우에 보장되지는 않는다고도 밝힙니다. 사이트에는 별도의 개인정보 처리방침 페이지가 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 유지 관리자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**이미 코딩 에이전트를 쓰는 개발자**로, MCP를 통해 데스크톱을 보고 조작하게 하고 싶은 분.',
          '**Ollama를 실행하는 분**으로, 로컬 비전 모델이 자기 컴퓨터의 데스크톱을 조작하게 하고 싶은 분.',
          '**Linux X11 사용자**. README는 이 환경에서 기능이 완전하다고 설명합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**신뢰성과 속도.** README의 측정값은 개발 측이 낸 것이며 PromptQuorum은 작업을 실행하지 않았습니다.',
          '**개인정보 및 안전 주장.** 텔레메트리가 없다는 점과 로컬에서만 동작한다는 점은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**로컬 모델 적합성.** 확인한 페이지에는 특정 로컬 비전 모델이 나오지 않아 Ollama에서의 품질은 알 수 없습니다.',
          '**성숙도.** GitHub에는 저장소가 2026년 12월 15일에 만들어졌고 12월 25일에 릴리스가 두 번 있었다고 표시되며, GOVERNANCE.md는 제작자 한 명이 유지 관리한다고 밝힙니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Cua](/ko/power-local-llm/cua-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '도구는 무료, 호스팅 요금제는 유료 / MIT(일부 FSL-1.1-MIT)',
            '핵심 차이': '에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구와 샌드박스',
          },
          {
            '앱': '[usecomputer](/ko/power-local-llm/usecomputer-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '스크린샷, 클릭, 입력을 위한 명령줄 도구. 모델은 포함되지 않음',
          },
          {
            '앱': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '모델이 코드를 실행하고 컴퓨터를 제어하게 함',
          },
          {
            '앱': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '에이전트 워크플로를 위한 오케스트레이션 프레임워크',
          },
        ],
        note: '경쟁 제품 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하세요. DeskDive와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'DeskDive는 인터넷 없이 동작하나요?',
            a: '문서에 따르면 루프백의 Ollama와 Whisper를 쓰는 구성은 데이터를 기기 안에 둡니다. PromptQuorum은 네트워크를 끈 상태로 DeskDive를 테스트하지 않았습니다.',
          },
          {
            q: 'DeskDive가 제 코딩 에이전트를 대체하나요?',
            a: '아니요. README에 따르면 에이전트는 자체 제공업체 설정을 유지한 채 DeskDive를 도구로 호출하거나, DeskDive가 이미 설치된 에이전트의 명령줄 도구를 실행합니다.',
          },
          {
            q: '제 컴퓨터를 맡겨도 안전한가요?',
            a: '개발 측은 이를 위해 로컬 확인 클릭과 물리적 제어 우선 기능을 만들었지만, 어떤 에이전트도 숨은 지시에 완전히 면역일 수 없다고 밝힙니다. README에서 관찰과 주석만 한다고 설명하는 Guide 모드로 시작하세요. 이는 보안 조언이 아닙니다.',
          },
          {
            q: 'deskdive.org는 공식 사이트인가요?',
            a: '아니요. README와 사이트는 공식 다운로드가 deskdive.dev와 GitHub Releases에만 있으며 deskdive.org는 관련이 없다고 밝힙니다.',
          },
          {
            q: 'DeskDive는 누가 만들고 최신 버전은 무엇인가요?',
            a: 'GOVERNANCE.md는 제작자가 유지 관리한다고 밝히며 GitHub 계정은 lymvista입니다. 회사나 국가가 명시되어 있지 않아 디렉터리에는 본사 국가 깃발을 표시하지 않습니다. 최신 릴리스는 2026년 12월 25일에 공개된 [v0.5.1](https://github.com/lymvista/DeskDive/releases/tag/v0.5.1)입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'DeskDive는 개발 측 설명대로라면 모델과 코딩 에이전트가 데스크톱을 조작하게 하고 로컬 Ollama 모델로도 동작하는, 빠르게 바뀌는 무료 프로그램입니다. 반면 개발 측에 따르면 macOS와 Windows 빌드는 서명이 없고 유료 독립 감사는 없으며, Wayland는 캡처만 되고, 하드웨어나 로컬 모델에 대한 안내는 찾지 못했으며, 안전·개인정보·속도에 관한 주장은 여기서 테스트하지 않았습니다. 체크섬을 확인하고 Guide 모드로 시작하며, 화면을 받는 제공업체는 민감한 작업에서 멀리하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[DeskDive 공식 사이트](https://deskdive.dev/) — 제품 개요, 2026년 12월 25일 확인.',
          '[로컬 우선 설정](https://deskdive.dev/local-first/) — 루프백 및 하이브리드 구성 예시.',
          '[컴퓨터 밖으로 나가는 것](https://deskdive.dev/what-leaves-your-computer/) — 역할별 데이터 흐름, 로컬 파일, 서명 상태.',
          '[GitHub의 DeskDive](https://github.com/lymvista/DeskDive) — README, 라이선스 파일, GOVERNANCE.md, v0.5.1 릴리스.',
          '[SECURITY.md](https://github.com/lymvista/DeskDive/blob/main/SECURITY.md) — 서명 및 감사 상태.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Cua 리뷰](/ko/power-local-llm/cua-review) — 에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구.',
          '[usecomputer 리뷰](/ko/power-local-llm/usecomputer-review) — 스크린샷과 입력을 위한 명령줄 계층.',
          '[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 코드를 실행하고 컴퓨터를 제어하는 모델.',
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 워크플로를 위한 오케스트레이션 프레임워크.',
        ],
      },
    },
  },
}
