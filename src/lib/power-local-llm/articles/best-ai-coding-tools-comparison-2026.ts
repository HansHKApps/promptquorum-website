// Power Local LLM — Best AI Coding Tools Compared 2026
// Slug: best-ai-coding-tools-comparison-2026
// Affiliate buying guide. Outbound product links use rel="nofollow" (no affiliate
// tags joined yet) and a neutral third-party-link notice. EN block first;
// DE/FR/JA/ZH render as "Coming Soon" until translated.
//
// Prices: July 2026 snapshot. Subscription pricing for developer tools moves
// with plan changes — every price here is a July 2026 estimate, confirm on the
// vendor pricing page before subscribing. Pricing and local-LLM support reuse
// audited data from /local-llms/best-ai-coding-assistant-local-llm.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'Best AI Coding Tools Compared 2026: Cline, Cursor, Copilot',
    seoTitle: 'Continue.dev Alternatives 2026: Cline vs Cursor vs Copilot',
    intro: 'Most AI-coding-tool comparisons rank on autocomplete quality and miss the question that decides the purchase for many developers: does the tool run on a local LLM, or does it send your code to a third-party server? For proprietary code, NDA-bound work, or regulated industries, that single answer reorders the whole ranking. This guide compares five tools — Cline, Continue.dev, Cursor, GitHub Copilot, and Sourcegraph Cody — on the criteria that bind a real choice: local LLM support, price, IDE coverage, and where your code goes. Two of the five have changed shape this year: Continue.dev is discontinued, and Cursor was renamed Grok Build. Prices were read from the vendor pages on the Last updated date; plans change, so confirm the current rate before you subscribe.',
    metaDescription: 'Continue.dev is discontinued. Compare Cline, Cursor (Grok Build), GitHub Copilot, Sourcegraph Cody on local LLM support, price and IDEs, plus Ollama tips.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-en.webp',
    twitterDescription: 'Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody — five AI coding tools compared on the rule most rankings skip: does it run on a local LLM?',
    affiliateDisclosure: true,
    affiliatePage: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'Developers choosing an AI coding tool who want to know which ones run on a local LLM and what each costs. Assumes familiarity with VS Code or JetBrains IDEs and with Ollama, but not with specific AI-coding-tool products.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI coding tools',
    targetKeywords: [
      'best ai coding tools 2026',
      'continue.dev alternative',
      'cursor continue',
      'use local llm with cursor',
      'ai coding agent 2026',
      'github copilot vs cursor',
    ],
    leadAnswerBlock: '**Cline is the pick for a free, maintained AI coding tool that runs on a local LLM: it is open source (Apache 2.0), connects to Ollama and LM Studio, and you pay only for model inference — nothing when the model runs on your own machine.** Continue.dev, the earlier local-first pick, is discontinued: its repository is read-only after a final 2.0.0 release on June 19, 2026, and its homepage says Continue has joined Cursor. Cursor was renamed Grok Build on November 30, 2026; plans start at $8/month (Plus, Grok Build models only) and $30/month (Premium, which adds third-party models billed at API list price). GitHub Copilot costs $10/month for Pro, and VS Code can run a local model for chat and agent mode but not for inline suggestions. Sourcegraph ended Cody Free and Pro on July 23, 2025.',
    quickAnswerTop: {
      en: {
        question: 'What is the best AI coding tool in 2026?',
        answer: 'For local-first work, Cline: free, open source, and connected to Ollama and LM Studio. Cursor (now Grok Build) is a polished editor from $8/month, but its custom-model setting needs a publicly reachable HTTPS endpoint, so it is not a local-only setup. GitHub Copilot Pro costs $10/month and runs a local model only for chat and agent mode in VS Code. Continue.dev is discontinued, and Sourcegraph Cody is sold to enterprises only.',
        bullets: [
          'Best for local LLMs: Cline — free, Apache 2.0, Ollama and LM Studio',
          'Polished editor: Cursor (now Grok Build), from $8/month',
          'GitHub ecosystem default: GitHub Copilot, Pro $10/month, cloud-first',
          'Discontinued: Continue.dev (final release June 19, 2026)',
          'Enterprise only: Sourcegraph Cody (Free and Pro ended July 23, 2025)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quick Facts',
        anchor: '#quick-facts',
      },
      {
        label: 'Editor\'s Choice',
        anchor: '#editors-choice',
      },
      {
        label: 'Tool Comparison Table',
        anchor: '#comparison-table',
      },
      {
        label: 'Which Tool Should You Choose?',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: 'Decision Flowchart',
        anchor: '#decision-flowchart',
      },
      {
        label: 'Where to Sign Up & Pricing',
        anchor: '#where-to-buy',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev has had no update since July 21, 2026, and it is discontinued.** The final release was 2.0.0 on June 19, 2026, the repository is read-only, and the homepage says Continue has joined Cursor — it may be unmaintained, so check before you rely on it. Cline is the maintained, free, open-source alternative.',
          '**Local LLM support is the binding criterion for privacy work.** If your code is proprietary, NDA-bound, or regulated, the question is not autocomplete quality — it is whether the tool can run on a local LLM so the code stays on your machine.',
          '**Best for local LLMs: Cline** — free, open source (Apache 2.0), connects to Ollama, LM Studio, and any OpenAI-compatible endpoint, and you pay only for inference. Its latest release is v4.1.28 (November 26, 2026).',
          '**Polished editor: Cursor, now Grok Build** — plans from $8/month (Plus, Grok Build models only) and $30/month (Premium, adds third-party models at API list price). A custom model endpoint must be publicly reachable over HTTPS, so it is not a local-only setup.',
          '**GitHub ecosystem default: GitHub Copilot** — Pro is $10/month. VS Code can use a local model through bring-your-own-model for chat and agent mode, but not for inline suggestions.',
          '**Sourcegraph Cody is enterprise-only.** Cody Free and Pro ended on July 23, 2025, and Sourcegraph lists only an Enterprise plan from a $16K minimum annual contract, so individual developers should look elsewhere.',
          '**A local LLM needs a GPU or enough memory.** Local coding models want roughly 8 GB of VRAM for 7–8B-class models and 16 GB or more for 24–27B-class models. With no suitable hardware, a cloud tool is the only option.',
          '**Cloud tools still win on raw quality and setup speed.** Top cloud coding models lead local options on hard problems, and a cloud tool is productive in minutes versus the longer setup of a local LLM stack.',
          '**Prices change with plan revisions.** Every figure here was read from the vendor page on the Last updated date; confirm the current rate and tier before subscribing.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Best local LLM support:** Cline — Ollama and LM Studio provider settings; Cline documents the Ollama setup in a few steps.',
          '**Polished editor:** Cursor (now Grok Build) — a custom OpenAI base URL must be a public HTTPS endpoint, per a Cursor forum reply.',
          '**Cloud-first:** GitHub Copilot — local models in VS Code cover chat and agent mode only; inline suggestions stay on the Copilot service.',
          '**Discontinued:** Continue.dev — final release June 19, 2026; last repository commit July 21, 2026.',
          '**Enterprise only:** Sourcegraph Cody — Free and Pro ended on July 23, 2025.',
          '**Local LLM hardware floor:** roughly 8 GB of VRAM for a 7–8B-class model; 24–27B-class models want 16 GB or more.',
          '**Open source:** Cline (Apache 2.0; its JetBrains plugin is not open source) and Continue.dev (Apache 2.0, read-only); Cursor, GitHub Copilot, and Cody are closed.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: 'Editor\'s Choice: Cline',
        highlight: true,
        content: '**For developers who want an AI coding tool that runs on a local LLM and is still maintained, Cline is the pick — it is free, open source under Apache 2.0, and connects to Ollama and LM Studio.** It runs in VS Code, JetBrains IDEs, a desktop app, and a CLI, and you pay only your model provider — nothing when the model runs on your own machine. If you want a polished editor and will pay for it, Cursor is the better choice; if your code is public and you live in the GitHub ecosystem, GitHub Copilot is the simplest path. Choose Cline when keeping code on your own machine and paying no subscription are both priorities.',
        callouts: [
          {
            type: 'note',
            text: 'This Editor\'s Choice reflects local-LLM capability, maintenance status, and price only. PromptQuorum is not enrolled in any affiliate program and the links below carry no affiliate tags — they are plain reference links that earn no commission.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Get Cline on cline.bot',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'How the Five AI Coding Tools Compare in 2026',
        content: 'Local LLM support, IDE coverage, and open-source status are taken from each vendor\'s published documentation. Prices were read from the vendor pages on the Last updated date and cover the standard individual tier — vendors revise plans, so confirm the current figure on the vendor pricing page. Local LLM support ranges from provider settings built for Ollama (Cline) to a custom endpoint that must be public (Cursor) to chat-only bring-your-own-model (GitHub Copilot) to none confirmed (Cody).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'For AI coding tools, whether the tool runs on a local LLM decides if your code stays on your machine — check that first, then compare autocomplete quality and price.',
          },
          {
            type: 'plain-terms',
            text: 'Every AI coding tool needs a model to think with. Some can use a model running on your own computer, so your code never leaves the building. Others only use the vendor\'s cloud model, which means your code is uploaded. Decide which of those you need before comparing anything else.',
          },
        ],
        columns: ['Tool', 'Local LLM', 'Price', 'Open source', 'IDEs', 'Best for'],
        rows: [
          {
            Tool: '[Cline](https://cline.bot)',
            'Local LLM': 'Ollama, LM Studio, OpenAI-compatible',
            Price: 'Free; you pay model inference',
            'Open source': 'Yes — Apache 2.0 (JetBrains plugin closed)',
            IDEs: 'VS Code, JetBrains, CLI, desktop',
            'Best for': 'Free agent on a local model',
          },
          {
            Tool: '[Continue.dev](https://continue.dev)',
            'Local LLM': 'Ollama and others (no longer updated)',
            Price: 'Free — discontinued',
            'Open source': 'Yes — Apache 2.0, repo read-only',
            IDEs: 'VS Code, JetBrains, CLI',
            'Best for': 'Existing users; no fixes coming',
          },
          {
            Tool: '[Cursor (Grok Build)](https://cursor.com)',
            'Local LLM': 'Custom endpoint, public HTTPS only',
            Price: 'From $8/month (Plus); Premium $30/month',
            'Open source': 'No — closed',
            IDEs: 'Own desktop app and terminal agent',
            'Best for': 'Polished editor experience',
          },
          {
            Tool: '[GitHub Copilot](https://github.com/features/copilot)',
            'Local LLM': 'VS Code chat/agent only, via BYOK',
            Price: 'Free; Pro $10/month; Pro+ $39/month',
            'Open source': 'No — closed',
            IDEs: 'VS Code, Visual Studio, JetBrains, Eclipse, Xcode',
            'Best for': 'GitHub ecosystem integration',
          },
          {
            Tool: '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'Local LLM': 'Not confirmed in current docs',
            Price: 'Enterprise only (from $16K/year)',
            'Open source': 'No — public repo archived (Aug 1, 2025)',
            IDEs: 'See Sourcegraph docs',
            'Best for': 'Enterprises with a Sourcegraph contract',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-en.webp',
        imageCaption: 'AI Coding Tools Compared -- local LLM support and price',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Which Tool Should You Choose?',
        content: '**Your privacy requirement decides whether a local LLM is mandatory; budget and team size break the remaining ties.** Find the row that matches your situation.',
        columns: ['Your situation', 'Choose this'],
        rows: [
          {
            'Your situation': 'My code is proprietary and must stay on my machine',
            'Choose this': 'Cline + a local LLM',
          },
          {
            'Your situation': 'I want the best free option',
            'Choose this': 'Cline (you pay only for inference)',
          },
          {
            'Your situation': 'I want a polished editor and will pay for it',
            'Choose this': 'Cursor / Grok Build (from $8/month)',
          },
          {
            'Your situation': 'My code is public and I live in the GitHub ecosystem',
            'Choose this': 'GitHub Copilot (Pro $10/month)',
          },
          {
            'Your situation': 'I want a local model for chat inside VS Code',
            'Choose this': 'GitHub Copilot BYOK or Cline',
          },
          {
            'Your situation': 'I have no suitable hardware for a local LLM',
            'Choose this': 'GitHub Copilot or Cursor (cloud models)',
          },
          {
            'Your situation': 'I used Continue.dev and need a maintained tool',
            'Choose this': 'Cline — free, same Ollama workflow',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-en.webp',
        imageCaption: 'Which AI Coding Tool Should You Choose? -- Decision shortcut',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline: The Maintained Free Pick for Local LLMs',
        content: '**Cline is the pick when you want an AI coding agent that runs on a local LLM and is still actively developed.** It is open source under Apache 2.0, ships as a VS Code extension, a JetBrains plugin, a desktop app, and a CLI, and lists Ollama and LM Studio as providers.',
        items: [
          '**Last upstream update:** the latest commit on GitHub main is from December 13, 2026, and the latest release is v4.1.28 from November 26, 2026 (read on the Last updated date from [github.com/cline/cline](https://github.com/cline/cline)). The stale warning is off.',
          '**Local LLM support:** select the Ollama provider, keep the base URL at `http://localhost:11434`, pick a model, and turn on Use Compact Prompt — the steps in [Cline\'s Ollama guide](https://docs.cline.bot/provider-config/ollama).',
          '**Price:** the extension is free for individual developers; you pay only for inference, which costs nothing when the model runs on your own hardware ([cline.bot/pricing](https://cline.bot/pricing)).',
          '**Surfaces:** VS Code, JetBrains IDEs, a desktop app for macOS and Windows, and a CLI. The README states the JetBrains plugins are not open source.',
          '**Hardware:** Cline\'s docs recommend small or quantized models with 16–32 GB of RAM, and larger models and context windows from 64 GB.',
          '**Why skip Cline:** it works as an agent that edits files and runs commands with your approval, not as a fast inline autocomplete tool.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pick the local model from the current ranking in [Best Local LLMs for Coding 2026](/local-llms/best-local-llms-for-coding) and match its size to your memory first: a 7–8B-class model for 8 GB, a 24–27B-class model for 16 GB or more.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Get Cline on cline.bot',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev: Discontinued',
        content: '**Continue.dev was the local-first pick until June 2026; it is now discontinued.** Its homepage says Continue has joined Cursor, the repository README says it is no longer actively maintained and read-only, and the final release was 2.0.0 on June 19, 2026.',
        items: [
          '**Last upstream update:** the last commit on GitHub main is from July 21, 2026 (read on the Last updated date from [github.com/continuedev/continue](https://github.com/continuedev/continue)). Later pushes are not product changes, so the stale warning is on: no update for more than three months.',
          '**What still works:** the Apache 2.0 code stays public, and the final release ships as a VS Code extension, a CLI, and a JetBrains plugin. Earlier releases connected to Ollama, LM Studio, and llama.cpp. Treat it as frozen software.',
          '**What is missing:** no bug fixes, no security updates, and no support for new model or API changes from upstream.',
          '**Who should still use it:** existing users on an air-gapped setup who accept running frozen software; everyone else should start with Cline.',
          '**Why skip Continue.dev:** a tool with no maintainer is a risk for code that touches proprietary repositories.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.dev has had no update since July 21, 2026. The README says the repository is no longer actively maintained and read-only, so it may be unmaintained — check before relying on it. Cline (Apache 2.0, actively maintained) is the closest free alternative.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'See the Continue.dev status on continue.dev',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor (Grok Build): A Polished Editor',
        content: '**Cursor is the pick when you want a polished AI coding experience and will pay for it (plans from $8/month).** On November 30, 2026, Cursor announced that it is now Grok Build; the announcement says the core app experience is unchanged.',
        items: [
          '**Last upstream update:** the Cursor changelog lists its latest entry on December 7, 2026 (read on the Last updated date from [cursor.com/changelog](https://cursor.com/changelog)). The stale warning is off.',
          '**Price:** the pricing page lists Free, Plus at $8/month (Grok Build models only), Premium at $30/month (4x Plus usage, adds third-party models), Super at $100/month, and Ultra at $200/month ([grok.com/pricing](https://grok.com/pricing)). Third-party models are billed at the model\'s API list price. Cursor\'s docs list the older Hobby, Pro, Pro+, and Ultra plans as legacy plans that continue for existing customers.',
          '**Local LLM support:** a Cursor forum reply from May 24, 2026 states that Override OpenAI Base URL needs a public HTTPS endpoint because requests still go through Cursor\'s servers, so a local Ollama model needs a tunnel and the prompt context still passes through Cursor ([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**Editor:** a desktop app plus a terminal agent; the announcement describes a rewritten Agents Window.',
          '**Privacy caveat:** with cloud models, code context is sent to the provider\'s servers; check the current privacy settings before using it on proprietary code.',
          '**Why skip Cursor:** if you need a fully local, zero-subscription workflow, Cline is the better fit; Cursor is closed source.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'For a strictly local workflow with no cloud hop, use a tool that talks to your local server directly, such as Cline. Cursor\'s custom-endpoint setting is useful for a self-hosted model you can reach over public HTTPS, not for code that must stay on your machine.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Check Cursor price on grok.com',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot: The GitHub Ecosystem Default',
        content: '**GitHub Copilot is the pick when your code is public or already on GitHub and you want the simplest cloud option; Pro is $10/month.** VS Code can now connect a local model, but only for chat and agent mode.',
        items: [
          '**Last upstream update:** GitHub\'s Copilot changelog lists new entries on December 15, 2026 (read on the Last updated date from [github.blog/changelog](https://github.blog/changelog/?label=copilot)). The stale warning is off.',
          '**Price:** Free ($0, 2,000 completions per month), Pro ($10/month), Pro+ ($39/month), and Max ($100/month); Business and Enterprise are sold through GitHub sales ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**Local LLM support:** VS Code documents bring-your-own-model for local models such as Ollama, but states that it applies to chat and utility tasks only and that you cannot connect a local model for inline suggestions ([VS Code docs](https://code.visualstudio.com/docs/agent-customization/model-providers)). The docs also say the Local harness is deprecated and will be removed in February 2027.',
          '**IDEs:** GitHub lists Visual Studio Code, Visual Studio, JetBrains IDEs, Eclipse, and Xcode ([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**Privacy:** the plans page says GitHub may use Copilot interaction data from Free, Pro, and Pro+ subscribers to train models, and subscribers can opt out at any time.',
          '**Why skip GitHub Copilot:** if your inline suggestions must be generated locally, Copilot cannot do that today; use Cline for a local agent.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Inline suggestions in GitHub Copilot always use the Copilot service; VS Code documents no local option for them. For proprietary code, NDAs, or a regulated industry, review your plan\'s data terms or choose a local-capable tool.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Check GitHub Copilot price on github.com',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody: Enterprise Only',
        content: '**Sourcegraph Cody is no longer an option for individual developers: Sourcegraph stopped offering Cody Free and Cody Pro on July 23, 2025.** Its pricing page now lists an Enterprise plan from a $16K minimum annual contract.',
        items: [
          '**Last upstream update:** no dated product release was found; the public Cody repository was archived on August 1, 2025 and is read-only ([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). The directory tile has no update date, so no stale warning is shown.',
          '**Plans:** Sourcegraph\'s changelog states that Cody Free and Cody Pro were no longer offered from July 23, 2025 ([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**Price:** the pricing page lists only Enterprise, from a $16K minimum annual contract with AI credits that scale with team size ([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**Local LLM support:** current Sourcegraph documentation does not confirm an Ollama setup, so treat local use as unconfirmed and ask Sourcegraph.',
          '**Why choose Cody:** you already have a Sourcegraph Enterprise contract and need codebase-wide context and audit logs.',
          '**Why skip Cody:** solo developers and small teams can no longer buy it; Cline or Cursor fit better.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraph ended Cody Free and Cody Pro on July 23, 2025, so older individual-developer prices for Cody no longer apply.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Check Sourcegraph pricing on sourcegraph.com',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: 'Decision Flowchart: Pick Your AI Coding Tool in Four Questions',
        content: '**Four questions, in order, route most developers to one tool.**',
        items: [
          '**1. Must your code stay on your own machine?** Yes: you need a tool that talks to a local LLM directly — continue to question 2. No: a cloud tool is fine — skip to question 3.',
          '**2. Do you have the memory for a local LLM?** Yes: Cline (free, maintained). No: a local LLM is not possible — a cloud tool is the only option.',
          '**3. Do you want a polished editor or the GitHub integration?** Polished editor: Cursor / Grok Build. GitHub integration: GitHub Copilot.',
          '**4. Is it a team under a Sourcegraph Enterprise contract?** Yes: Sourcegraph Cody. No: skip Cody — it is not sold to individuals.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choose an AI coding tool by deciding whether code must stay local first, whether you have the memory for a local model second, and whether editor polish or GitHub integration matters last.',
          },
          {
            type: 'plain-terms',
            text: 'Start with the hard rule: does the code have to stay on your machine? If yes, you need a tool that talks to a local model and a computer with enough memory to run it. If no, the only questions left are how polished an editor you want and how much you want GitHub built in.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: 'Where to Sign Up & Pricing',
        content: '**Sign up for each tool on the vendor\'s own site, and check which tier the advertised price covers.** The links below go straight to each vendor; they carry no affiliate tags and earn no commission.',
        items: [
          '**Cline:** install from [cline.bot](https://cline.bot) — the open-source extension is free for individual developers; you pay your model provider, or nothing with a local model.',
          '**Cursor (Grok Build):** see [grok.com/pricing](https://grok.com/pricing) — Free, Plus at $8/month, Premium at $30/month, Super at $100/month, and Ultra at $200/month.',
          '**GitHub Copilot:** see [github.com/features/copilot/plans](https://github.com/features/copilot/plans) — Free, Pro at $10/month, Pro+ at $39/month, and Max at $100/month.',
          '**Sourcegraph Cody:** see [sourcegraph.com/pricing](https://sourcegraph.com/pricing) — Enterprise only, from a $16K minimum annual contract.',
          '**Continue.dev:** see [continue.dev](https://www.continue.dev/) — discontinued, with no plans to buy.',
          '**Try free first:** Cline, the Cursor Free plan, and GitHub Copilot Free let you test against your real workflow before paying.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Developer-tool pricing changes with plan revisions. Every figure in this guide was read from the vendor page on the Last updated date — open the vendor pricing page before subscribing and confirm which tier the price covers.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Get Cline on cline.bot',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Check Cursor price on grok.com',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Check GitHub Copilot price on github.com',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Check Sourcegraph pricing on sourcegraph.com',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes When Choosing an AI Coding Tool',
        items: [
          '**Ranking on autocomplete quality before checking local LLM support.** For proprietary or regulated code, whether the tool can run locally is the decisive criterion. Confirm that first, then compare quality.',
          '**Recommending Continue.dev without checking its status.** It is discontinued and read-only. Start new setups with Cline.',
          '**Assuming a custom endpoint in Cursor keeps code local.** The override needs a public HTTPS endpoint and requests go through Cursor\'s servers, per a Cursor forum reply. Use a tool that connects to your local server directly if the code must stay on your machine.',
          '**Assuming GitHub Copilot runs fully locally.** VS Code supports a local model for chat and agent mode only; inline suggestions use the Copilot service.',
          '**Trying to run a local LLM on too little memory.** Local coding models want roughly 8 GB for 7–8B-class models and 16 GB or more for 24–27B-class models. Pick the model your hardware can actually hold.',
          '**Anchoring on an old price or the wrong tier.** Cursor\'s plans changed with the Grok Build rename, and Cody Free and Pro ended on July 23, 2025. Confirm the current figure on the vendor pricing page.',
          '**Picking an enterprise tool for solo work.** Sourcegraph Cody is sold only to enterprises. A solo developer is better served by Cline or Cursor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cline — GitHub repository](https://github.com/cline/cline) — license, supported surfaces, provider list, latest release and commits.',
          '[Cline — Pricing](https://cline.bot/pricing) — the open-source extension is free for individual developers.',
          '[Cline — Ollama setup](https://docs.cline.bot/provider-config/ollama) — Ollama provider steps and hardware guidance.',
          '[Continue — GitHub repository](https://github.com/continuedev/continue) — read-only notice, final 2.0.0 release, last commit.',
          '[Continue — Homepage](https://continue.dev/) — "Continue has joined Cursor".',
          '[Cursor is now Grok Build — Cursor forum](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — rename announcement of November 30, 2026.',
          '[Grok pricing](https://grok.com/pricing) — Free, Plus, Premium, Super, and Ultra plan prices.',
          '[Models & Pricing — Grok Build docs](https://docs.grok.com/build/agents-window/models-and-pricing) — legacy plans and third-party model billing.',
          '[Cursor forum — Ollama and the OpenAI base URL override](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — public HTTPS endpoint requirement.',
          '[GitHub Copilot — Plans](https://github.com/features/copilot/plans) — official plan, price, and data-use details.',
          '[VS Code — Add model providers and local models](https://code.visualstudio.com/docs/agent-customization/model-providers) — bring-your-own-model scope and limits.',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — supported IDEs.',
          '[Sourcegraph — Changes to Cody plans](https://sourcegraph.com/changelog/cody-plan-changes) — end of Cody Free and Pro on July 23, 2025.',
          '[Sourcegraph — Pricing](https://sourcegraph.com/pricing) — Enterprise plan and minimum contract.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the best alternative to Continue.dev?',
            a: 'Cline. It is free, open source under Apache 2.0, still maintained, and connects to Ollama and LM Studio, so the local workflow Continue.dev offered carries over. Cline works as an agent rather than an inline autocomplete tool. Continue.dev is discontinued: its final release was 2.0.0 on June 19, 2026, and the repository is read-only.',
          },
          {
            q: 'Which AI coding tool has the best local LLM support?',
            a: 'Cline. It lists Ollama and LM Studio as providers and connects to the local server directly, with setup steps in its Ollama guide. It is free and open source under Apache 2.0, and you pay only for inference, which costs nothing on your own hardware.',
          },
          {
            q: 'Can I use a local LLM with Cursor?',
            a: 'Only through a public endpoint. A Cursor forum reply from May 24, 2026 says Override OpenAI Base URL needs a public HTTPS endpoint because requests still go through Cursor\'s servers, so a local Ollama model needs a tunnel such as ngrok or Cloudflare Tunnel. Prompt context still passes through Cursor, so it is not a local-only setup.',
          },
          {
            q: 'Does GitHub Copilot support local LLMs?',
            a: 'Partly. VS Code supports bring-your-own-model for local models such as Ollama, but for chat and utility tasks only; the docs state you cannot connect a local model for inline suggestions. Inline suggestions and other Copilot features still use the Copilot service.',
          },
          {
            q: 'Is Continue.dev still safe to use?',
            a: 'It still runs, but it is discontinued. The final release was 2.0.0 on June 19, 2026, the repository README says it is no longer actively maintained and read-only, and the last commit is from July 21, 2026. You get no bug fixes or security updates, so start new setups with Cline.',
          },
          {
            q: 'What hardware do I need to run a local LLM for coding?',
            a: 'Roughly 8 GB of VRAM or memory for a 7–8B-class model, and 16 GB or more for a 24–27B-class model. Cline\'s docs recommend small or quantized models with 16–32 GB of RAM and larger models from 64 GB. With too little memory, a cloud tool is the practical option.',
          },
          {
            q: 'Which local model is best for coding autocomplete?',
            a: 'A small model with fill-in-the-middle support usually beats a large one, because autocomplete needs low latency. Among the tools here, VS Code documents no local option for Copilot inline suggestions, and Cline is an agent rather than an autocomplete tool. For model picks by memory size, see the coding-model ranking linked in Related Reading.',
          },
          {
            q: 'Is Sourcegraph Cody still available?',
            a: 'Only to enterprises. Sourcegraph stopped offering Cody Free and Cody Pro on July 23, 2025, and its pricing page lists an Enterprise plan from a $16K minimum annual contract. Individual developers should pick another tool.',
          },
          {
            q: 'Cursor or Cline — which should I pick?',
            a: 'Pick Cline if a free, maintained, local-first workflow is the priority. Pick Cursor (now Grok Build) if you want a polished editor and accept a subscription from $8/month; Premium at $30/month adds third-party models billed at API list price. Cursor\'s custom endpoint must be public, so Cline is the more predictable local choice.',
          },
          {
            q: 'When is a cloud AI coding tool the better choice?',
            a: 'When your code is public so privacy is not a constraint, when you lack the memory for a local model, or when setup speed matters more than locality — a cloud tool is productive in minutes. Top cloud coding models also lead local options on hard problems. GitHub Copilot or Cursor with cloud models is the practical pick.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Compare AI coding assistants by local-LLM support](/local-llms/best-ai-coding-assistant-local-llm) — the deeper feature and setup comparison behind this guide.',
          '[Pick a local LLM for coding work](/local-llms/best-local-llms-for-coding) — which current models are strongest for code generation, by memory size.',
          '[Continue.dev vs Cline vs Aider](/power-local-llm/continue-dev-vs-cline-vs-aider-local) — autocomplete, agent loop, and git-native workflows compared on a local model.',
          '[Cline review](/power-local-llm/cline-review) — the full review of the Editor\'s Choice here.',
          '[Cursor local mode review](/power-local-llm/cursor-local-mode-review) — how Cursor behaves with a local model.',
          '[Sourcegraph Cody review](/power-local-llm/sourcegraph-cody-review) — what Cody offers after the plan changes.',
          '[Set up your first local LLM with Ollama](/local-llms/run-first-local-llm) — the step-by-step Ollama install that Cline connects to.',
          '[Choose a GPU for running local coding models](/local-llms/best-gpus-for-local-llms) — VRAM requirements for local coding models.',
          '[Best Agentic AI Coding Assistant 2026: Cursor vs Windsurf vs Copilot vs Cline](/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- a separate comparison focused on agent mode and pricing, covering Windsurf and Cline.',
          '[Best Affiliate Tools for AI Developers: Earn While You Build (2026)](/power-local-llm/best-affiliate-tools-ai-developers-2026) -- earn passive income by recommending AI tools your readers already need',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'Beste KI-Coding-Tools im Vergleich 2026: Cline, Cursor, Copilot',
    seoTitle: 'Continue.dev-Alternative 2026: Cline, Cursor, Copilot',
    intro: 'Die meisten Vergleiche von KI-Coding-Tools bewerten nach Autovervollständigungsqualität und übersehen die Frage, die für viele Entwickler über den Kauf entscheidet: Läuft das Tool auf einem lokalen LLM, oder sendet es Ihren Code an einen Drittanbieter-Server? Bei proprietärem Code, NDA-gebundener Arbeit oder regulierten Branchen ordnet diese eine Antwort die gesamte Rangfolge neu. Dieser Leitfaden vergleicht fünf Tools — Cline, Continue.dev, Cursor, GitHub Copilot und Sourcegraph Cody — anhand der Kriterien, die eine echte Entscheidung bestimmen: Unterstützung für lokale LLMs, Preis, IDE-Abdeckung und wohin Ihr Code geht. Zwei der fünf haben in diesem Jahr ihre Form geändert: Continue.dev ist eingestellt, und Cursor wurde in Grok Build umbenannt. Die Preise wurden am Datum der letzten Aktualisierung von den Anbieterseiten gelesen; Tarife ändern sich, bestätigen Sie daher den aktuellen Preis, bevor Sie ein Abonnement abschließen.',
    metaDescription: 'Continue.dev ist eingestellt. Vergleich von Cline, Cursor (Grok Build), GitHub Copilot und Sourcegraph Cody: lokale LLMs, Preis, IDEs, mit Ollama-Tipps.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-de.webp',
    twitterDescription: 'Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody — fünf KI-Coding-Tools im Vergleich nach der Regel, die die meisten Rankings auslassen: Läuft es auf einem lokalen LLM?',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'Entwickler, die ein KI-Coding-Tool auswählen und wissen möchten, welche auf einem lokalen LLM laufen und was die einzelnen kosten. Setzt Vertrautheit mit VS Code oder JetBrains-IDEs und mit Ollama voraus, jedoch nicht mit spezifischen KI-Coding-Tool-Produkten.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'KI-Coding-Tools',
    targetKeywords: [
      'beste ki-coding-tools 2026',
      'continue.dev alternative',
      'continue cursor',
      'lokales llm mit cursor nutzen',
      'github copilot vs cursor',
    ],
    leadAnswerBlock: '**Cline ist die Wahl für ein kostenloses, gepflegtes KI-Coding-Tool, das auf einem lokalen LLM läuft: Es ist quelloffen (Apache 2.0), verbindet sich mit Ollama und LM Studio, und Sie zahlen nur für die Modell-Inferenz — nichts, wenn das Modell auf Ihrem eigenen Rechner läuft.** Continue.dev, die frühere Local-First-Wahl, ist eingestellt: Das Repository ist nach dem finalen Release 2.0.0 vom 19. Juni 2026 schreibgeschützt, und auf der Startseite heißt es, Continue sei zu Cursor gewechselt. Cursor wurde am 30. November 2026 in Grok Build umbenannt; die Pläne beginnen bei 8 $/Monat (Plus, nur Grok-Build-Modelle) und 30 $/Monat (Premium, zusätzlich Drittanbieter-Modelle zum API-Listenpreis). GitHub Copilot kostet als Pro 10 $/Monat, und VS Code kann ein lokales Modell für Chat und Agent-Modus nutzen, aber nicht für Inline-Vorschläge. Sourcegraph hat Cody Free und Pro am 23. Juli 2025 beendet.',
    quickAnswerTop: {
      de: {
        question: 'Was ist das beste KI-Coding-Tool im Jahr 2026?',
        answer: 'Für Local-First-Arbeit Cline: kostenlos, quelloffen und mit Ollama und LM Studio verbunden. Cursor (jetzt Grok Build) ist ein ausgereifter Editor ab 8 $/Monat, doch seine Einstellung für eigene Modelle braucht einen öffentlich erreichbaren HTTPS-Endpunkt und ist deshalb kein rein lokales Setup. GitHub Copilot Pro kostet 10 $/Monat und nutzt ein lokales Modell nur für Chat und Agent-Modus in VS Code. Continue.dev ist eingestellt, und Sourcegraph Cody wird nur noch an Unternehmen verkauft.',
        bullets: [
          'Am besten für lokale LLMs: Cline — kostenlos, Apache 2.0, Ollama und LM Studio',
          'Ausgereifter Editor: Cursor (jetzt Grok Build), ab 8 $/Monat',
          'Standard für das GitHub-Ökosystem: GitHub Copilot, Pro 10 $/Monat, Cloud-first',
          'Eingestellt: Continue.dev (finales Release 19. Juni 2026)',
          'Nur Enterprise: Sourcegraph Cody (Free und Pro endeten am 23. Juli 2025)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Kurzfakten',
        anchor: '#quick-facts',
      },
      {
        label: 'Empfehlung der Redaktion',
        anchor: '#editors-choice',
      },
      {
        label: 'Tool-Vergleichstabelle',
        anchor: '#comparison-table',
      },
      {
        label: 'Welches Tool sollten Sie wählen?',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: 'Entscheidungsdiagramm',
        anchor: '#decision-flowchart',
      },
      {
        label: 'Wo Sie sich anmelden & Preise',
        anchor: '#where-to-buy',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Lektüre',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev hat seit dem 21. Juli 2026 kein Update erhalten und ist eingestellt.** Das finale Release war 2.0.0 am 19. Juni 2026, das Repository ist schreibgeschützt, und auf der Startseite heißt es, Continue sei zu Cursor gewechselt — das Projekt wird möglicherweise nicht mehr gepflegt, prüfen Sie dies, bevor Sie sich darauf verlassen. Cline ist die gepflegte, kostenlose Open-Source-Alternative.',
          '**Die Unterstützung für lokale LLMs ist das entscheidende Kriterium für datenschutzkritische Arbeit.** Wenn Ihr Code proprietär, NDA-gebunden oder reguliert ist, lautet die Frage nicht, wie gut die Autovervollständigung ist — sondern ob das Tool auf einem lokalen LLM laufen kann, damit der Code auf Ihrem Rechner bleibt.',
          '**Am besten für lokale LLMs: Cline** — kostenlos, quelloffen (Apache 2.0), verbindet sich mit Ollama, LM Studio und jedem OpenAI-kompatiblen Endpunkt, und Sie zahlen nur für die Inferenz. Das neueste Release ist v4.1.28 (26. November 2026).',
          '**Ausgereifter Editor: Cursor, jetzt Grok Build** — Pläne ab 8 $/Monat (Plus, nur Grok-Build-Modelle) und 30 $/Monat (Premium, zusätzlich Drittanbieter-Modelle zum API-Listenpreis). Ein eigener Modell-Endpunkt muss öffentlich per HTTPS erreichbar sein, daher ist es kein rein lokales Setup.',
          '**Standard für das GitHub-Ökosystem: GitHub Copilot** — Pro kostet 10 $/Monat. VS Code kann über Bring-your-own-Model ein lokales Modell für Chat und Agent-Modus nutzen, aber nicht für Inline-Vorschläge.',
          '**Sourcegraph Cody gibt es nur noch für Unternehmen.** Cody Free und Pro endeten am 23. Juli 2025, und Sourcegraph führt nur noch einen Enterprise-Plan ab einem Mindest-Jahresvertrag von 16.000 $ — Einzelentwickler sollten sich anderweitig umsehen.',
          '**Ein lokales LLM braucht eine GPU oder genug Arbeitsspeicher.** Lokale Coding-Modelle wollen etwa 8 GB VRAM für Modelle der 7–8B-Klasse und 16 GB oder mehr für Modelle der 24–27B-Klasse. Ohne passende Hardware ist ein Cloud-Tool die einzige Option.',
          '**Cloud-Tools gewinnen weiterhin bei reiner Qualität und Einrichtungsgeschwindigkeit.** Top-Cloud-Coding-Modelle führen lokale Optionen bei schwierigen Problemen an, und ein Cloud-Tool ist in Minuten produktiv, verglichen mit der längeren Einrichtung eines lokalen LLM-Stacks.',
          '**Preise ändern sich mit Tarifüberarbeitungen.** Jede Zahl hier wurde am Datum der letzten Aktualisierung von der Anbieterseite gelesen; bestätigen Sie den aktuellen Preis und die Stufe vor dem Abschluss.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**Beste Unterstützung für lokale LLMs:** Cline — Provider-Einstellungen für Ollama und LM Studio; die Ollama-Einrichtung ist in wenigen Schritten dokumentiert.',
          '**Ausgereifter Editor:** Cursor (jetzt Grok Build) — eine eigene OpenAI-Basis-URL muss laut einer Antwort im Cursor-Forum ein öffentlicher HTTPS-Endpunkt sein.',
          '**Cloud-first:** GitHub Copilot — lokale Modelle in VS Code gelten nur für Chat und Agent-Modus; Inline-Vorschläge bleiben beim Copilot-Dienst.',
          '**Eingestellt:** Continue.dev — finales Release 19. Juni 2026; letzter Repository-Commit 21. Juli 2026.',
          '**Nur Enterprise:** Sourcegraph Cody — Free und Pro endeten am 23. Juli 2025.',
          '**Hardware-Untergrenze für lokale LLMs:** etwa 8 GB VRAM für ein Modell der 7–8B-Klasse; Modelle der 24–27B-Klasse wollen 16 GB oder mehr.',
          '**Quelloffen:** Cline (Apache 2.0; das JetBrains-Plugin ist nicht quelloffen) und Continue.dev (Apache 2.0, schreibgeschützt); Cursor, GitHub Copilot und Cody sind closed.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: 'Empfehlung der Redaktion: Cline',
        highlight: true,
        content: '**Für Entwickler, die ein KI-Coding-Tool wollen, das auf einem lokalen LLM läuft und noch gepflegt wird, ist Cline die Wahl — es ist kostenlos, quelloffen unter Apache 2.0 und verbindet sich mit Ollama und LM Studio.** Es läuft in VS Code, JetBrains-IDEs, einer Desktop-App und als CLI, und Sie zahlen nur Ihren Modellanbieter — nichts, wenn das Modell auf Ihrem eigenen Rechner läuft. Wenn Sie einen ausgereiften Editor wollen und dafür zahlen, ist Cursor die bessere Wahl; wenn Ihr Code öffentlich ist und Sie im GitHub-Ökosystem leben, ist GitHub Copilot der einfachste Weg. Wählen Sie Cline, wenn der Code auf dem eigenen Rechner zu halten und kein Abonnement zu zahlen beide Prioritäten sind.',
        callouts: [
          {
            type: 'note',
            text: 'Diese Empfehlung der Redaktion spiegelt ausschließlich die Fähigkeit für lokale LLMs, den Pflegestatus und den Preis wider. PromptQuorum ist an keinem Affiliate-Programm beteiligt, und die Links unten tragen keine Affiliate-Tags — es sind schlichte Referenzlinks, die keine Provision verdienen.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Cline auf cline.bot holen',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'So schneiden die fünf KI-Coding-Tools 2026 ab',
        content: 'Unterstützung für lokale LLMs, IDE-Abdeckung und Open-Source-Status stammen aus der veröffentlichten Dokumentation des jeweiligen Anbieters. Die Preise wurden am Datum der letzten Aktualisierung von den Anbieterseiten gelesen und gelten für die Standard-Einzelstufe — Anbieter überarbeiten Tarife, bestätigen Sie also die aktuelle Zahl auf der Anbieter-Preisseite. Die Unterstützung für lokale LLMs reicht von Provider-Einstellungen für Ollama (Cline) über einen eigenen Endpunkt, der öffentlich sein muss (Cursor), und reines Chat-Bring-your-own-Model (GitHub Copilot) bis zu nicht bestätigt (Cody).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bei KI-Coding-Tools entscheidet die Frage, ob das Tool auf einem lokalen LLM läuft, ob Ihr Code auf Ihrem Rechner bleibt — prüfen Sie das zuerst, vergleichen Sie dann Autovervollständigungsqualität und Preis.',
          },
          {
            type: 'plain-terms',
            text: 'Jedes KI-Coding-Tool braucht ein Modell, mit dem es denkt. Manche können ein Modell nutzen, das auf Ihrem eigenen Rechner läuft, sodass Ihr Code das Haus nie verlässt. Andere nutzen nur das Cloud-Modell des Anbieters, was bedeutet, dass Ihr Code hochgeladen wird. Entscheiden Sie, welches davon Sie brauchen, bevor Sie irgendetwas anderes vergleichen.',
          },
        ],
        columns: ['Tool', 'Lokales LLM', 'Preis', 'Quelloffen', 'IDEs', 'Am besten für'],
        rows: [
          {
            Tool: '[Cline](https://cline.bot)',
            'Lokales LLM': 'Ollama, LM Studio, OpenAI-kompatibel',
            Preis: 'Kostenlos; Sie zahlen die Inferenz',
            Quelloffen: 'Ja — Apache 2.0 (JetBrains-Plugin closed)',
            IDEs: 'VS Code, JetBrains, CLI, Desktop',
            'Am besten für': 'Kostenloser Agent mit lokalem Modell',
          },
          {
            Tool: '[Continue.dev](https://continue.dev)',
            'Lokales LLM': 'Ollama u. a. (nicht mehr aktualisiert)',
            Preis: 'Kostenlos — eingestellt',
            Quelloffen: 'Ja — Apache 2.0, Repo schreibgeschützt',
            IDEs: 'VS Code, JetBrains, CLI',
            'Am besten für': 'Bestandsnutzer; keine Fixes mehr',
          },
          {
            Tool: '[Cursor (Grok Build)](https://cursor.com)',
            'Lokales LLM': 'Eigener Endpunkt, nur öffentlich per HTTPS',
            Preis: 'Ab 8 $/Monat (Plus); Premium 30 $/Monat',
            Quelloffen: 'Nein — closed',
            IDEs: 'Eigene Desktop-App und Terminal-Agent',
            'Am besten für': 'Ausgereiftes Editor-Erlebnis',
          },
          {
            Tool: '[GitHub Copilot](https://github.com/features/copilot)',
            'Lokales LLM': 'Nur VS-Code-Chat/Agent, via BYOK',
            Preis: 'Free; Pro 10 $/Monat; Pro+ 39 $/Monat',
            Quelloffen: 'Nein — closed',
            IDEs: 'VS Code, Visual Studio, JetBrains, Eclipse, Xcode',
            'Am besten für': 'Integration ins GitHub-Ökosystem',
          },
          {
            Tool: '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'Lokales LLM': 'In aktueller Doku nicht bestätigt',
            Preis: 'Nur Enterprise (ab 16.000 $/Jahr)',
            Quelloffen: 'Nein — öffentl. Repo archiviert (1. Aug. 2025)',
            IDEs: 'Siehe Sourcegraph-Doku',
            'Am besten für': 'Unternehmen mit Sourcegraph-Vertrag',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-de.webp',
        imageCaption: 'KI-Coding-Tools im Vergleich -- Unterstützung für lokale LLMs und Preis',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Welches Tool sollten Sie wählen?',
        content: '**Ihre Datenschutzanforderung entscheidet, ob ein lokales LLM zwingend ist; Budget und Teamgröße lösen die verbleibenden Gleichstände auf.** Finden Sie die Zeile, die zu Ihrer Situation passt.',
        columns: ['Ihre Situation', 'Wählen Sie das'],
        rows: [
          {
            'Ihre Situation': 'Mein Code ist proprietär und muss auf meinem Rechner bleiben',
            'Wählen Sie das': 'Cline + ein lokales LLM',
          },
          {
            'Ihre Situation': 'Ich will die beste kostenlose Option',
            'Wählen Sie das': 'Cline (Sie zahlen nur die Inferenz)',
          },
          {
            'Ihre Situation': 'Ich will einen ausgereiften Editor und zahle dafür',
            'Wählen Sie das': 'Cursor / Grok Build (ab 8 $/Monat)',
          },
          {
            'Ihre Situation': 'Mein Code ist öffentlich, und ich lebe im GitHub-Ökosystem',
            'Wählen Sie das': 'GitHub Copilot (Pro 10 $/Monat)',
          },
          {
            'Ihre Situation': 'Ich will ein lokales Modell für den Chat in VS Code',
            'Wählen Sie das': 'GitHub Copilot BYOK oder Cline',
          },
          {
            'Ihre Situation': 'Ich habe keine passende Hardware für ein lokales LLM',
            'Wählen Sie das': 'GitHub Copilot oder Cursor (Cloud-Modelle)',
          },
          {
            'Ihre Situation': 'Ich nutzte Continue.dev und brauche ein gepflegtes Tool',
            'Wählen Sie das': 'Cline — kostenlos, gleicher Ollama-Workflow',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-de.webp',
        imageCaption: 'Welches KI-Coding-Tool Sollten Sie Wählen? -- Entscheidungshilfe',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline: Die gepflegte kostenlose Wahl für lokale LLMs',
        content: '**Cline ist die Wahl, wenn Sie einen KI-Coding-Agenten wollen, der auf einem lokalen LLM läuft und aktiv weiterentwickelt wird.** Es ist quelloffen unter Apache 2.0, erscheint als VS-Code-Erweiterung, JetBrains-Plugin, Desktop-App und CLI und nennt Ollama und LM Studio als Provider.',
        items: [
          '**Letztes Upstream-Update:** Der neueste Commit auf GitHub main stammt vom 13. Dezember 2026, das neueste Release ist v4.1.28 vom 26. November 2026 (am Datum der letzten Aktualisierung gelesen auf [github.com/cline/cline](https://github.com/cline/cline)). Die Veraltet-Warnung ist aus.',
          '**Unterstützung für lokale LLMs:** Wählen Sie den Ollama-Provider, belassen Sie die Basis-URL bei `http://localhost:11434`, wählen Sie ein Modell und aktivieren Sie Use Compact Prompt — die Schritte stehen in [Clines Ollama-Anleitung](https://docs.cline.bot/provider-config/ollama).',
          '**Preis:** Die Erweiterung ist für Einzelentwickler kostenlos; Sie zahlen nur die Inferenz, die auf Ihrer eigenen Hardware nichts kostet ([cline.bot/pricing](https://cline.bot/pricing)).',
          '**Oberflächen:** VS Code, JetBrains-IDEs, eine Desktop-App für macOS und Windows sowie eine CLI. Laut README sind die JetBrains-Plugins nicht quelloffen.',
          '**Hardware:** Clines Doku empfiehlt kleine oder quantisierte Modelle mit 16–32 GB RAM sowie größere Modelle und Kontextfenster ab 64 GB.',
          '**Warum Cline auslassen:** Es arbeitet als Agent, der Dateien bearbeitet und Befehle mit Ihrer Freigabe ausführt, nicht als schnelles Inline-Autovervollständigungs-Tool.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wählen Sie das lokale Modell aus dem aktuellen Ranking in [Beste lokale LLMs fürs Coding 2026](/de/local-llms/best-local-llms-for-coding) und passen Sie die Größe zuerst an Ihren Speicher an: ein Modell der 7–8B-Klasse für 8 GB, eines der 24–27B-Klasse ab 16 GB.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Cline auf cline.bot holen',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev: Eingestellt',
        content: '**Continue.dev war bis Juni 2026 die Local-First-Wahl; jetzt ist es eingestellt.** Auf der Startseite heißt es, Continue sei zu Cursor gewechselt, das Repository-README nennt es nicht mehr aktiv gepflegt und schreibgeschützt, und das finale Release war 2.0.0 am 19. Juni 2026.',
        items: [
          '**Letztes Upstream-Update:** Der letzte Commit auf GitHub main stammt vom 21. Juli 2026 (am Datum der letzten Aktualisierung gelesen auf [github.com/continuedev/continue](https://github.com/continuedev/continue)). Spätere Pushes sind keine Produktänderungen, daher ist die Veraltet-Warnung an: kein Update seit mehr als drei Monaten.',
          '**Was noch funktioniert:** Der Apache-2.0-Code bleibt öffentlich, und das finale Release erscheint als VS-Code-Erweiterung, CLI und JetBrains-Plugin. Frühere Releases verbanden sich mit Ollama, LM Studio und llama.cpp. Behandeln Sie es als eingefrorene Software.',
          '**Was fehlt:** keine Fehlerbehebungen, keine Sicherheitsupdates und keine Anpassung an neue Modell- oder API-Änderungen von Upstream.',
          '**Wer es weiter nutzen sollte:** Bestandsnutzer mit einem Air-Gap-Setup, die eingefrorene Software akzeptieren; alle anderen starten besser mit Cline.',
          '**Warum Continue.dev auslassen:** Ein Tool ohne Maintainer ist ein Risiko für Code in proprietären Repositories.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.dev hat seit dem 21. Juli 2026 kein Update erhalten. Das README nennt das Repository nicht mehr aktiv gepflegt und schreibgeschützt, es wird also möglicherweise nicht mehr gepflegt — prüfen Sie dies, bevor Sie sich darauf verlassen. Cline (Apache 2.0, aktiv gepflegt) ist die nächstliegende kostenlose Alternative.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Continue.dev-Status auf continue.dev ansehen',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor (Grok Build): Ein ausgereifter Editor',
        content: '**Cursor ist die Wahl, wenn Sie ein ausgereiftes KI-Coding-Erlebnis wollen und dafür zahlen (Pläne ab 8 $/Monat).** Am 30. November 2026 gab Cursor bekannt, dass es jetzt Grok Build heißt; laut Ankündigung bleibt das Kernerlebnis der App unverändert.',
        items: [
          '**Letztes Upstream-Update:** Der Cursor-Changelog nennt den neuesten Eintrag am 7. Dezember 2026 (am Datum der letzten Aktualisierung gelesen auf [cursor.com/changelog](https://cursor.com/changelog)). Die Veraltet-Warnung ist aus.',
          '**Preis:** Die Preisseite nennt Free, Plus für 8 $/Monat (nur Grok-Build-Modelle), Premium für 30 $/Monat (4-fache Plus-Nutzung, zusätzlich Drittanbieter-Modelle), Super für 100 $/Monat und Ultra für 200 $/Monat ([grok.com/pricing](https://grok.com/pricing)). Drittanbieter-Modelle werden zum API-Listenpreis des Modells abgerechnet. Cursors Doku führt die älteren Pläne Hobby, Pro, Pro+ und Ultra als Legacy-Pläne, die für Bestandskunden weiterlaufen.',
          '**Unterstützung für lokale LLMs:** Eine Antwort im Cursor-Forum vom 24. Mai 2026 besagt, dass Override OpenAI Base URL einen öffentlichen HTTPS-Endpunkt braucht, weil Anfragen weiterhin über Cursors Server laufen; ein lokales Ollama-Modell braucht also einen Tunnel, und der Prompt-Kontext läuft trotzdem über Cursor ([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**Editor:** eine Desktop-App plus ein Terminal-Agent; die Ankündigung beschreibt ein neu geschriebenes Agents-Fenster.',
          '**Datenschutz-Hinweis:** Bei Cloud-Modellen wird Code-Kontext an die Server des Anbieters gesendet; prüfen Sie die aktuellen Datenschutzeinstellungen, bevor Sie es mit proprietärem Code nutzen.',
          '**Warum Cursor auslassen:** Wenn Sie einen vollständig lokalen Workflow ohne Abonnement brauchen, passt Cline besser; Cursor ist Closed Source.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Für einen strikt lokalen Workflow ohne Cloud-Umweg nutzen Sie ein Tool, das Ihren lokalen Server direkt anspricht, etwa Cline. Cursors Endpunkt-Einstellung eignet sich für ein selbst gehostetes Modell, das Sie über öffentliches HTTPS erreichen, nicht für Code, der auf Ihrem Rechner bleiben muss.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Cursor-Preis auf grok.com prüfen',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot: Der Standard im GitHub-Ökosystem',
        content: '**GitHub Copilot ist die Wahl, wenn Ihr Code öffentlich ist oder bereits auf GitHub liegt und Sie die einfachste Cloud-Option wollen; Pro kostet 10 $/Monat.** VS Code kann inzwischen ein lokales Modell anbinden, aber nur für Chat und Agent-Modus.',
        items: [
          '**Letztes Upstream-Update:** GitHubs Copilot-Changelog nennt neue Einträge am 15. Dezember 2026 (am Datum der letzten Aktualisierung gelesen auf [github.blog/changelog](https://github.blog/changelog/?label=copilot)). Die Veraltet-Warnung ist aus.',
          '**Preis:** Free (0 $, 2.000 Vervollständigungen pro Monat), Pro (10 $/Monat), Pro+ (39 $/Monat) und Max (100 $/Monat); Business und Enterprise laufen über den GitHub-Vertrieb ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**Unterstützung für lokale LLMs:** VS Code dokumentiert Bring-your-own-Model für lokale Modelle wie Ollama, nennt es aber nur für Chat und Hilfsaufgaben und stellt klar, dass sich für Inline-Vorschläge kein lokales Modell anbinden lässt ([VS-Code-Doku](https://code.visualstudio.com/docs/agent-customization/model-providers)). Die Doku nennt zudem den Local Harness veraltet; er wird im Februar 2027 entfernt.',
          '**IDEs:** GitHub nennt Visual Studio Code, Visual Studio, JetBrains-IDEs, Eclipse und Xcode ([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**Datenschutz:** Laut Preisseite darf GitHub Copilot-Interaktionsdaten von Free-, Pro- und Pro+-Abonnenten zum Trainieren von Modellen nutzen; Abonnenten können jederzeit widersprechen.',
          '**Warum GitHub Copilot auslassen:** Wenn Inline-Vorschläge lokal erzeugt werden müssen, kann Copilot das heute nicht; nutzen Sie Cline für einen lokalen Agenten.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Inline-Vorschläge in GitHub Copilot nutzen immer den Copilot-Dienst; VS Code dokumentiert dafür keine lokale Option. Bei proprietärem Code, NDAs oder einer regulierten Branche prüfen Sie die Datenbedingungen Ihres Plans oder wählen ein lokal fähiges Tool.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'GitHub-Copilot-Preis auf github.com prüfen',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody: Nur Enterprise',
        content: '**Sourcegraph Cody ist für Einzelentwickler keine Option mehr: Sourcegraph bietet Cody Free und Cody Pro seit dem 23. Juli 2025 nicht mehr an.** Die Preisseite führt jetzt einen Enterprise-Plan ab einem Mindest-Jahresvertrag von 16.000 $.',
        items: [
          '**Letztes Upstream-Update:** Es wurde kein datiertes Produkt-Release gefunden; das öffentliche Cody-Repository wurde am 1. August 2025 archiviert und ist schreibgeschützt ([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). Die Verzeichniskachel hat kein Update-Datum, daher wird keine Veraltet-Warnung gezeigt.',
          '**Pläne:** Sourcegraphs Changelog nennt, dass Cody Free und Cody Pro ab dem 23. Juli 2025 nicht mehr angeboten wurden ([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**Preis:** Die Preisseite führt nur Enterprise, ab einem Mindest-Jahresvertrag von 16.000 $ mit KI-Guthaben, das mit der Teamgröße wächst ([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**Unterstützung für lokale LLMs:** Die aktuelle Sourcegraph-Dokumentation bestätigt kein Ollama-Setup; behandeln Sie lokale Nutzung als unbestätigt und fragen Sie bei Sourcegraph nach.',
          '**Warum Cody wählen:** Sie haben bereits einen Sourcegraph-Enterprise-Vertrag und brauchen projektweiten Kontext und Audit-Protokolle.',
          '**Warum Cody auslassen:** Einzelentwickler und kleine Teams können es nicht mehr kaufen; Cline oder Cursor passen besser.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraph hat Cody Free und Cody Pro am 23. Juli 2025 beendet, daher gelten frühere Preise für Einzelentwickler bei Cody nicht mehr.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Sourcegraph-Preise auf sourcegraph.com prüfen',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: 'Entscheidungsdiagramm: Ihr KI-Coding-Tool in vier Fragen',
        content: '**Vier Fragen, der Reihe nach, führen die meisten Entwickler zu einem Tool.**',
        items: [
          '**1. Muss Ihr Code auf Ihrem eigenen Rechner bleiben?** Ja: Sie brauchen ein Tool, das direkt mit einem lokalen LLM spricht — weiter mit Frage 2. Nein: Ein Cloud-Tool genügt — springen Sie zu Frage 3.',
          '**2. Haben Sie genug Speicher für ein lokales LLM?** Ja: Cline (kostenlos, gepflegt). Nein: Ein lokales LLM ist nicht möglich — ein Cloud-Tool ist die einzige Option.',
          '**3. Wollen Sie einen ausgereiften Editor oder die GitHub-Integration?** Ausgereifter Editor: Cursor / Grok Build. GitHub-Integration: GitHub Copilot.',
          '**4. Handelt es sich um ein Team mit Sourcegraph-Enterprise-Vertrag?** Ja: Sourcegraph Cody. Nein: Cody auslassen — es wird nicht an Einzelpersonen verkauft.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wählen Sie ein KI-Coding-Tool, indem Sie zuerst klären, ob der Code lokal bleiben muss, danach ob Sie genug Speicher für ein lokales Modell haben und zuletzt, ob Editor-Feinschliff oder GitHub-Integration zählt.',
          },
          {
            type: 'plain-terms',
            text: 'Beginnen Sie mit der harten Regel: Muss der Code auf Ihrem Rechner bleiben? Wenn ja, brauchen Sie ein Tool, das mit einem lokalen Modell spricht, und einen Rechner mit genug Speicher dafür. Wenn nein, bleibt nur die Frage, wie ausgereift der Editor sein soll und wie viel GitHub eingebaut sein soll.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: 'Wo Sie sich anmelden & Preise',
        content: '**Melden Sie sich für jedes Tool auf der Website des Anbieters an und prüfen Sie, welche Stufe der angegebene Preis abdeckt.** Die Links unten führen direkt zu den Anbietern; sie tragen keine Affiliate-Tags und verdienen keine Provision.',
        items: [
          '**Cline:** Installation über [cline.bot](https://cline.bot) — die Open-Source-Erweiterung ist für Einzelentwickler kostenlos; Sie zahlen Ihren Modellanbieter oder mit einem lokalen Modell nichts.',
          '**Cursor (Grok Build):** siehe [grok.com/pricing](https://grok.com/pricing) — Free, Plus für 8 $/Monat, Premium für 30 $/Monat, Super für 100 $/Monat und Ultra für 200 $/Monat.',
          '**GitHub Copilot:** siehe [github.com/features/copilot/plans](https://github.com/features/copilot/plans) — Free, Pro für 10 $/Monat, Pro+ für 39 $/Monat und Max für 100 $/Monat.',
          '**Sourcegraph Cody:** siehe [sourcegraph.com/pricing](https://sourcegraph.com/pricing) — nur Enterprise, ab einem Mindest-Jahresvertrag von 16.000 $.',
          '**Continue.dev:** siehe [continue.dev](https://www.continue.dev/) — eingestellt, nichts zu kaufen.',
          '**Erst kostenlos testen:** Mit Cline, dem Cursor-Free-Plan und GitHub Copilot Free testen Sie an Ihrem echten Workflow, bevor Sie zahlen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Preise für Entwickler-Tools ändern sich mit Tarifüberarbeitungen. Jede Zahl in diesem Leitfaden wurde am Datum der letzten Aktualisierung von der Anbieterseite gelesen — öffnen Sie vor dem Abschluss die Preisseite des Anbieters und bestätigen Sie, welche Stufe der Preis abdeckt.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Cline auf cline.bot holen',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Cursor-Preis auf grok.com prüfen',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'GitHub-Copilot-Preis auf github.com prüfen',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Sourcegraph-Preise auf sourcegraph.com prüfen',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Wahl eines KI-Coding-Tools',
        items: [
          '**Nach Autovervollständigungsqualität ranken, bevor die Unterstützung für lokale LLMs geprüft ist.** Bei proprietärem oder reguliertem Code ist entscheidend, ob das Tool lokal laufen kann. Klären Sie das zuerst, vergleichen Sie dann die Qualität.',
          '**Continue.dev empfehlen, ohne den Status zu prüfen.** Es ist eingestellt und schreibgeschützt. Starten Sie neue Setups mit Cline.',
          '**Annehmen, dass ein eigener Endpunkt in Cursor den Code lokal hält.** Die Überschreibung braucht einen öffentlichen HTTPS-Endpunkt, und Anfragen laufen laut einer Antwort im Cursor-Forum über Cursors Server. Nutzen Sie ein Tool, das Ihren lokalen Server direkt anspricht, wenn der Code auf Ihrem Rechner bleiben muss.',
          '**Annehmen, dass GitHub Copilot vollständig lokal läuft.** VS Code unterstützt ein lokales Modell nur für Chat und Agent-Modus; Inline-Vorschläge nutzen den Copilot-Dienst.',
          '**Ein lokales LLM mit zu wenig Speicher betreiben wollen.** Lokale Coding-Modelle wollen etwa 8 GB für Modelle der 7–8B-Klasse und 16 GB oder mehr für Modelle der 24–27B-Klasse. Wählen Sie das Modell, das Ihre Hardware tatsächlich fassen kann.',
          '**Sich an einem alten Preis oder der falschen Stufe orientieren.** Cursors Pläne änderten sich mit der Umbenennung in Grok Build, und Cody Free und Pro endeten am 23. Juli 2025. Bestätigen Sie die aktuelle Zahl auf der Preisseite des Anbieters.',
          '**Ein Enterprise-Tool für Solo-Arbeit wählen.** Sourcegraph Cody wird nur an Unternehmen verkauft. Ein Einzelentwickler ist mit Cline oder Cursor besser bedient.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Cline — GitHub-Repository](https://github.com/cline/cline) — Lizenz, unterstützte Oberflächen, Provider-Liste, neuestes Release und Commits.',
          '[Cline — Preise](https://cline.bot/pricing) — die Open-Source-Erweiterung ist für Einzelentwickler kostenlos.',
          '[Cline — Ollama-Einrichtung](https://docs.cline.bot/provider-config/ollama) — Schritte für den Ollama-Provider und Hardware-Hinweise.',
          '[Continue — GitHub-Repository](https://github.com/continuedev/continue) — Schreibschutz-Hinweis, finales Release 2.0.0, letzter Commit.',
          '[Continue — Startseite](https://continue.dev/) — „Continue has joined Cursor“.',
          '[Cursor is now Grok Build — Cursor-Forum](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — Ankündigung der Umbenennung vom 30. November 2026.',
          '[Grok-Preise](https://grok.com/pricing) — Preise für Free, Plus, Premium, Super und Ultra.',
          '[Models & Pricing — Grok-Build-Doku](https://docs.grok.com/build/agents-window/models-and-pricing) — Legacy-Pläne und Abrechnung von Drittanbieter-Modellen.',
          '[Cursor-Forum — Ollama und die OpenAI-Base-URL-Überschreibung](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — Anforderung eines öffentlichen HTTPS-Endpunkts.',
          '[GitHub Copilot — Pläne](https://github.com/features/copilot/plans) — offizielle Angaben zu Plänen, Preisen und Datennutzung.',
          '[VS Code — Modellanbieter und lokale Modelle hinzufügen](https://code.visualstudio.com/docs/agent-customization/model-providers) — Umfang und Grenzen von Bring-your-own-Model.',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — unterstützte IDEs.',
          '[Sourcegraph — Änderungen an den Cody-Plänen](https://sourcegraph.com/changelog/cody-plan-changes) — Ende von Cody Free und Pro am 23. Juli 2025.',
          '[Sourcegraph — Preise](https://sourcegraph.com/pricing) — Enterprise-Plan und Mindestvertrag.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist die beste Alternative zu Continue.dev?',
            a: 'Cline. Es ist kostenlos, quelloffen unter Apache 2.0, noch gepflegt und verbindet sich mit Ollama und LM Studio, sodass der lokale Workflow von Continue.dev erhalten bleibt. Cline arbeitet als Agent und nicht als Inline-Autovervollständigungs-Tool. Continue.dev ist eingestellt: Das finale Release war 2.0.0 am 19. Juni 2026, und das Repository ist schreibgeschützt.',
          },
          {
            q: 'Welches KI-Coding-Tool hat die beste Unterstützung für lokale LLMs?',
            a: 'Cline. Es nennt Ollama und LM Studio als Provider und spricht den lokalen Server direkt an; die Einrichtungsschritte stehen in seiner Ollama-Anleitung. Es ist kostenlos und quelloffen unter Apache 2.0, und Sie zahlen nur die Inferenz, die auf Ihrer eigenen Hardware nichts kostet.',
          },
          {
            q: 'Kann ich ein lokales LLM mit Cursor nutzen?',
            a: 'Nur über einen öffentlichen Endpunkt. Eine Antwort im Cursor-Forum vom 24. Mai 2026 besagt, dass Override OpenAI Base URL einen öffentlichen HTTPS-Endpunkt braucht, weil Anfragen weiterhin über Cursors Server laufen; ein lokales Ollama-Modell braucht also einen Tunnel wie ngrok oder Cloudflare Tunnel. Der Prompt-Kontext läuft weiter über Cursor, es ist also kein rein lokales Setup.',
          },
          {
            q: 'Unterstützt GitHub Copilot lokale LLMs?',
            a: 'Teilweise. VS Code unterstützt Bring-your-own-Model für lokale Modelle wie Ollama, aber nur für Chat und Hilfsaufgaben; laut Doku lässt sich für Inline-Vorschläge kein lokales Modell anbinden. Inline-Vorschläge und andere Copilot-Funktionen nutzen weiterhin den Copilot-Dienst.',
          },
          {
            q: 'Ist Continue.dev noch sicher nutzbar?',
            a: 'Es läuft noch, ist aber eingestellt. Das finale Release war 2.0.0 am 19. Juni 2026, das Repository-README nennt es nicht mehr aktiv gepflegt und schreibgeschützt, und der letzte Commit stammt vom 21. Juli 2026. Es gibt keine Fehlerbehebungen und Sicherheitsupdates, starten Sie neue Setups daher mit Cline.',
          },
          {
            q: 'Welche Hardware brauche ich für ein lokales Coding-LLM?',
            a: 'Etwa 8 GB VRAM oder Speicher für ein Modell der 7–8B-Klasse und 16 GB oder mehr für ein Modell der 24–27B-Klasse. Clines Doku empfiehlt kleine oder quantisierte Modelle mit 16–32 GB RAM und größere Modelle ab 64 GB. Bei zu wenig Speicher ist ein Cloud-Tool die praktische Option.',
          },
          {
            q: 'Welches lokale Modell eignet sich am besten für Coding-Autovervollständigung?',
            a: 'Ein kleines Modell mit Fill-in-the-Middle-Unterstützung schlägt meist ein großes, weil Autovervollständigung geringe Latenz braucht. Bei den Tools hier dokumentiert VS Code keine lokale Option für Copilot-Inline-Vorschläge, und Cline ist ein Agent und kein Autovervollständigungs-Tool. Modellempfehlungen nach Speichergröße finden Sie im Coding-Modell-Ranking unter Weiterführende Lektüre.',
          },
          {
            q: 'Gibt es Sourcegraph Cody noch?',
            a: 'Nur für Unternehmen. Sourcegraph bietet Cody Free und Cody Pro seit dem 23. Juli 2025 nicht mehr an, und die Preisseite führt einen Enterprise-Plan ab einem Mindest-Jahresvertrag von 16.000 $. Einzelentwickler sollten ein anderes Tool wählen.',
          },
          {
            q: 'Cursor oder Cline — was sollte ich wählen?',
            a: 'Wählen Sie Cline, wenn ein kostenloser, gepflegter Local-First-Workflow Priorität hat. Wählen Sie Cursor (jetzt Grok Build), wenn Sie einen ausgereiften Editor wollen und ein Abonnement ab 8 $/Monat akzeptieren; Premium für 30 $/Monat ergänzt Drittanbieter-Modelle zum API-Listenpreis. Cursors eigener Endpunkt muss öffentlich sein, daher ist Cline die berechenbarere lokale Wahl.',
          },
          {
            q: 'Wann ist ein Cloud-KI-Coding-Tool die bessere Wahl?',
            a: 'Wenn Ihr Code öffentlich ist und Datenschutz keine Rolle spielt, wenn Ihnen der Speicher für ein lokales Modell fehlt oder wenn Einrichtungsgeschwindigkeit wichtiger ist als Lokalität — ein Cloud-Tool ist in Minuten produktiv. Top-Cloud-Coding-Modelle führen lokale Optionen zudem bei schwierigen Problemen an. GitHub Copilot oder Cursor mit Cloud-Modellen ist dann die praktische Wahl.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[KI-Coding-Assistenten nach Unterstützung für lokale LLMs vergleichen](/de/local-llms/best-ai-coding-assistant-local-llm) — der tiefere Funktions- und Einrichtungsvergleich hinter diesem Leitfaden.',
          '[Ein lokales LLM fürs Coding wählen](/de/local-llms/best-local-llms-for-coding) — welche aktuellen Modelle nach Speichergröße am stärksten für Codegenerierung sind.',
          '[Continue.dev vs. Cline vs. Aider](/de/power-local-llm/continue-dev-vs-cline-vs-aider-local) — Autovervollständigung, Agent-Schleife und Git-nativer Workflow mit einem lokalen Modell im Vergleich.',
          '[Cline-Test](/de/power-local-llm/cline-review) — der ausführliche Test der Empfehlung der Redaktion.',
          '[Cursor-Test zum lokalen Modus](/de/power-local-llm/cursor-local-mode-review) — wie sich Cursor mit einem lokalen Modell verhält.',
          '[Sourcegraph-Cody-Test](/de/power-local-llm/sourcegraph-cody-review) — was Cody nach den Planänderungen bietet.',
          '[Ihr erstes lokales LLM mit Ollama einrichten](/de/local-llms/run-first-local-llm) — die Schritt-für-Schritt-Installation von Ollama, mit der sich Cline verbindet.',
          '[Eine GPU für lokale Coding-Modelle wählen](/de/local-llms/best-gpus-for-local-llms) — VRAM-Anforderungen für lokale Coding-Modelle.',
          '[Bester agentischer KI-Coding-Assistent 2026: Cursor vs. Windsurf vs. Copilot vs. Cline](/de/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- ein separater Vergleich mit Fokus auf Agent-Modus und Preise, der Windsurf und Cline abdeckt.',
          '[Beste Affiliate-Programme für KI-Entwickler: Nebeneinkommen beim Entwickeln (2026)](/de/power-local-llm/best-affiliate-tools-ai-developers-2026) -- Passiveinkommen durch Empfehlung von KI-Tools, die Ihre Leser ohnehin benötigen',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'Meilleurs outils de codage IA comparés 2026 : Cline, Cursor, Copilot',
    seoTitle: 'Alternative à Continue.dev 2026 : Cline, Cursor, Copilot',
    intro: 'La plupart des comparatifs d’outils de codage IA classent selon la qualité de l’autocomplétion et passent à côté de la question qui décide de l’achat pour de nombreux développeurs : l’outil fonctionne-t-il avec un LLM local, ou envoie-t-il votre code à un serveur tiers ? Pour du code propriétaire, un travail soumis à NDA ou un secteur réglementé, cette seule réponse bouleverse tout le classement. Ce guide compare cinq outils — Cline, Continue.dev, Cursor, GitHub Copilot et Sourcegraph Cody — selon les critères qui comptent vraiment : prise en charge des LLM locaux, prix, couverture des IDE et destination de votre code. Deux des cinq ont changé de forme cette année : Continue.dev est arrêté, et Cursor a été rebaptisé Grok Build. Les prix ont été relevés sur les pages des éditeurs à la date de dernière mise à jour ; les offres changent, confirmez donc le tarif actuel avant de vous abonner.',
    metaDescription: 'Continue.dev est arrêté. Comparez Cline, Cursor (Grok Build), GitHub Copilot et Sourcegraph Cody : LLM locaux, prix, IDE, avec des conseils Ollama.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-fr.webp',
    twitterDescription: 'Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody — cinq outils de codage IA comparés selon la règle que la plupart des classements ignorent : fonctionne-t-il avec un LLM local ?',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'Développeurs qui choisissent un outil de codage IA et veulent savoir lesquels fonctionnent avec un LLM local et combien chacun coûte. Suppose une familiarité avec VS Code ou les IDE JetBrains et avec Ollama, mais pas avec des produits précis de codage IA.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'outils de codage IA',
    targetKeywords: [
      'meilleurs outils de codage ia 2026',
      'alternative à continue.dev',
      'continue cursor',
      'utiliser un llm local avec cursor',
      'github copilot vs cursor',
    ],
    leadAnswerBlock: '**Cline est le choix pour un outil de codage IA gratuit et maintenu qui fonctionne avec un LLM local : il est open source (Apache 2.0), se connecte à Ollama et LM Studio, et vous ne payez que l’inférence du modèle — rien lorsque le modèle tourne sur votre propre machine.** Continue.dev, l’ancien choix local-first, est arrêté : son dépôt est en lecture seule après une dernière version 2.0.0 le 19 juin 2026, et sa page d’accueil indique que Continue a rejoint Cursor. Cursor a été rebaptisé Grok Build le 30 novembre 2026 ; les offres débutent à 8 $/mois (Plus, modèles Grok Build uniquement) et 30 $/mois (Premium, qui ajoute des modèles tiers facturés au tarif API public). GitHub Copilot Pro coûte 10 $/mois, et VS Code peut exécuter un modèle local pour le chat et le mode agent, mais pas pour les suggestions en ligne. Sourcegraph a mis fin à Cody Free et Pro le 23 juillet 2025.',
    quickAnswerTop: {
      fr: {
        question: 'Quel est le meilleur outil de codage IA en 2026 ?',
        answer: 'Pour un travail local-first, Cline : gratuit, open source et connecté à Ollama et LM Studio. Cursor (désormais Grok Build) est un éditeur abouti à partir de 8 $/mois, mais son réglage de modèle personnalisé exige un point d’accès HTTPS public ; ce n’est donc pas une configuration purement locale. GitHub Copilot Pro coûte 10 $/mois et n’exécute un modèle local que pour le chat et le mode agent dans VS Code. Continue.dev est arrêté, et Sourcegraph Cody n’est vendu qu’aux entreprises.',
        bullets: [
          'Idéal pour les LLM locaux : Cline — gratuit, Apache 2.0, Ollama et LM Studio',
          'Éditeur abouti : Cursor (désormais Grok Build), dès 8 $/mois',
          'Choix par défaut de l’écosystème GitHub : GitHub Copilot, Pro 10 $/mois, cloud d’abord',
          'Arrêté : Continue.dev (dernière version le 19 juin 2026)',
          'Entreprises uniquement : Sourcegraph Cody (Free et Pro arrêtés le 23 juillet 2025)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Faits rapides',
        anchor: '#quick-facts',
      },
      {
        label: 'Choix de la rédaction',
        anchor: '#editors-choice',
      },
      {
        label: 'Tableau comparatif des outils',
        anchor: '#comparison-table',
      },
      {
        label: 'Quel outil choisir ?',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: 'Arbre de décision',
        anchor: '#decision-flowchart',
      },
      {
        label: 'Où s’inscrire et tarifs',
        anchor: '#where-to-buy',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lectures associées',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev n’a reçu aucune mise à jour depuis le 21 juillet 2026 et il est arrêté.** La dernière version est la 2.0.0 du 19 juin 2026, le dépôt est en lecture seule et la page d’accueil indique que Continue a rejoint Cursor — le projet n’est peut-être plus maintenu, vérifiez avant de vous y fier. Cline est l’alternative open source gratuite et maintenue.',
          '**La prise en charge des LLM locaux est le critère décisif pour le travail sensible.** Si votre code est propriétaire, soumis à NDA ou réglementé, la question n’est pas la qualité de l’autocomplétion — c’est de savoir si l’outil peut fonctionner avec un LLM local afin que le code reste sur votre machine.',
          '**Idéal pour les LLM locaux : Cline** — gratuit, open source (Apache 2.0), connecté à Ollama, LM Studio et à tout point d’accès compatible OpenAI ; vous ne payez que l’inférence. Sa dernière version est la v4.1.28 (26 novembre 2026).',
          '**Éditeur abouti : Cursor, désormais Grok Build** — offres dès 8 $/mois (Plus, modèles Grok Build uniquement) et 30 $/mois (Premium, ajoute des modèles tiers au tarif API public). Un point d’accès de modèle personnalisé doit être joignable publiquement en HTTPS ; ce n’est donc pas une configuration purement locale.',
          '**Choix par défaut de l’écosystème GitHub : GitHub Copilot** — Pro coûte 10 $/mois. VS Code peut utiliser un modèle local via « apportez votre propre modèle » pour le chat et le mode agent, mais pas pour les suggestions en ligne.',
          '**Sourcegraph Cody n’est vendu qu’aux entreprises.** Cody Free et Pro ont pris fin le 23 juillet 2025, et Sourcegraph ne présente plus qu’une offre Enterprise à partir d’un contrat annuel minimum de 16 000 $ ; les développeurs individuels doivent regarder ailleurs.',
          '**Un LLM local demande un GPU ou assez de mémoire.** Les modèles de code locaux demandent environ 8 Go de VRAM pour la classe 7–8B et 16 Go ou plus pour la classe 24–27B. Sans matériel adapté, un outil cloud est la seule option.',
          '**Les outils cloud gagnent toujours en qualité brute et en rapidité de mise en place.** Les meilleurs modèles de code cloud devancent les options locales sur les problèmes difficiles, et un outil cloud est productif en quelques minutes, contre une installation plus longue pour une pile LLM locale.',
          '**Les prix changent avec les révisions d’offres.** Chaque chiffre ici a été relevé sur la page de l’éditeur à la date de dernière mise à jour ; confirmez le tarif et le palier actuels avant de vous abonner.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Meilleure prise en charge des LLM locaux :** Cline — réglages de fournisseur pour Ollama et LM Studio ; la configuration Ollama est documentée en quelques étapes.',
          '**Éditeur abouti :** Cursor (désormais Grok Build) — une URL de base OpenAI personnalisée doit être un point d’accès HTTPS public, selon une réponse du forum Cursor.',
          '**Cloud d’abord :** GitHub Copilot — les modèles locaux dans VS Code ne couvrent que le chat et le mode agent ; les suggestions en ligne restent sur le service Copilot.',
          '**Arrêté :** Continue.dev — dernière version le 19 juin 2026 ; dernier commit du dépôt le 21 juillet 2026.',
          '**Entreprises uniquement :** Sourcegraph Cody — Free et Pro ont pris fin le 23 juillet 2025.',
          '**Plancher matériel pour un LLM local :** environ 8 Go de VRAM pour un modèle de classe 7–8B ; la classe 24–27B demande 16 Go ou plus.',
          '**Open source :** Cline (Apache 2.0 ; son plug-in JetBrains n’est pas open source) et Continue.dev (Apache 2.0, lecture seule) ; Cursor, GitHub Copilot et Cody sont propriétaires.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: 'Choix de la rédaction : Cline',
        highlight: true,
        content: '**Pour les développeurs qui veulent un outil de codage IA fonctionnant avec un LLM local et toujours maintenu, Cline est le choix — il est gratuit, open source sous Apache 2.0 et se connecte à Ollama et LM Studio.** Il fonctionne dans VS Code, les IDE JetBrains, une application de bureau et en ligne de commande, et vous ne payez que votre fournisseur de modèle — rien lorsque le modèle tourne sur votre propre machine. Si vous voulez un éditeur abouti et êtes prêt à payer, Cursor est le meilleur choix ; si votre code est public et que vous vivez dans l’écosystème GitHub, GitHub Copilot est la voie la plus simple. Choisissez Cline quand garder le code sur votre machine et ne payer aucun abonnement sont deux priorités.',
        callouts: [
          {
            type: 'note',
            text: 'Ce choix de la rédaction reflète uniquement la capacité à fonctionner avec un LLM local, l’état de maintenance et le prix. PromptQuorum ne participe à aucun programme d’affiliation et les liens ci-dessous ne portent aucune balise d’affiliation — ce sont de simples liens de référence qui ne rapportent aucune commission.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obtenir Cline sur cline.bot',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparaison des cinq outils de codage IA en 2026',
        content: 'La prise en charge des LLM locaux, la couverture des IDE et le statut open source proviennent de la documentation publiée par chaque éditeur. Les prix ont été relevés sur les pages des éditeurs à la date de dernière mise à jour et portent sur l’offre individuelle standard — les éditeurs révisent leurs offres, confirmez donc le chiffre actuel sur la page tarifaire. La prise en charge des LLM locaux va de réglages de fournisseur conçus pour Ollama (Cline) à un point d’accès personnalisé qui doit être public (Cursor), puis au « apportez votre propre modèle » limité au chat (GitHub Copilot) et enfin à « non confirmée » (Cody).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pour les outils de codage IA, le fait que l\'outil tourne sur un LLM local décide si votre code reste sur votre machine — vérifiez cela en premier, puis comparez la qualité de l\'autocomplétion et le prix.',
          },
          {
            type: 'plain-terms',
            text: 'Chaque outil de codage IA a besoin d\'un modèle pour réfléchir. Certains peuvent utiliser un modèle tournant sur votre propre ordinateur, donc votre code ne quitte jamais les lieux. D\'autres n\'utilisent que le modèle cloud de l\'éditeur, ce qui signifie que votre code est téléversé. Décidez de ce dont vous avez besoin avant de comparer quoi que ce soit d\'autre.',
          },
        ],
        columns: ['Outil', 'LLM local', 'Prix', 'Open source', 'IDE', 'Idéal pour'],
        rows: [
          {
            Outil: '[Cline](https://cline.bot)',
            'LLM local': 'Ollama, LM Studio, compatible OpenAI',
            Prix: 'Gratuit ; vous payez l’inférence',
            'Open source': 'Oui — Apache 2.0 (plug-in JetBrains fermé)',
            IDE: 'VS Code, JetBrains, CLI, bureau',
            'Idéal pour': 'Agent gratuit avec modèle local',
          },
          {
            Outil: '[Continue.dev](https://continue.dev)',
            'LLM local': 'Ollama et autres (plus mis à jour)',
            Prix: 'Gratuit — arrêté',
            'Open source': 'Oui — Apache 2.0, dépôt en lecture seule',
            IDE: 'VS Code, JetBrains, CLI',
            'Idéal pour': 'Utilisateurs actuels ; plus de correctifs',
          },
          {
            Outil: '[Cursor (Grok Build)](https://cursor.com)',
            'LLM local': 'Point d’accès perso, HTTPS public',
            Prix: 'Dès 8 $/mois (Plus) ; Premium 30 $/mois',
            'Open source': 'Non — propriétaire',
            IDE: 'Application de bureau et agent terminal',
            'Idéal pour': 'Expérience d’éditeur aboutie',
          },
          {
            Outil: '[GitHub Copilot](https://github.com/features/copilot)',
            'LLM local': 'Chat/agent VS Code seulement, via BYOK',
            Prix: 'Free ; Pro 10 $/mois ; Pro+ 39 $/mois',
            'Open source': 'Non — propriétaire',
            IDE: 'VS Code, Visual Studio, JetBrains, Eclipse, Xcode',
            'Idéal pour': 'Intégration à l’écosystème GitHub',
          },
          {
            Outil: '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'LLM local': 'Non confirmé dans la doc actuelle',
            Prix: 'Enterprise seulement (dès 16 000 $/an)',
            'Open source': 'Non — dépôt public archivé (1 août 2025)',
            IDE: 'Voir la doc Sourcegraph',
            'Idéal pour': 'Entreprises sous contrat Sourcegraph',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-fr.webp',
        imageCaption: 'Outils de codage IA comparés -- LLM local et prix',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Quel outil choisir ?',
        content: '**Votre exigence de confidentialité décide si un LLM local est obligatoire ; le budget et la taille de l\'équipe départagent le reste.** Trouvez la ligne qui correspond à votre situation.',
        columns: ['Votre situation', 'Choisissez ceci'],
        rows: [
          {
            'Votre situation': 'Mon code est propriétaire et doit rester sur ma machine',
            'Choisissez ceci': 'Cline + un LLM local',
          },
          {
            'Votre situation': 'Je veux la meilleure option gratuite',
            'Choisissez ceci': 'Cline (vous ne payez que l’inférence)',
          },
          {
            'Votre situation': 'Je veux un éditeur abouti et je paie',
            'Choisissez ceci': 'Cursor / Grok Build (dès 8 $/mois)',
          },
          {
            'Votre situation': 'Mon code est public et je vis dans l’écosystème GitHub',
            'Choisissez ceci': 'GitHub Copilot (Pro 10 $/mois)',
          },
          {
            'Votre situation': 'Je veux un modèle local pour le chat dans VS Code',
            'Choisissez ceci': 'GitHub Copilot BYOK ou Cline',
          },
          {
            'Votre situation': 'Je n’ai pas le matériel pour un LLM local',
            'Choisissez ceci': 'GitHub Copilot ou Cursor (modèles cloud)',
          },
          {
            'Votre situation': 'J’utilisais Continue.dev et il me faut un outil maintenu',
            'Choisissez ceci': 'Cline — gratuit, même flux Ollama',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-fr.webp',
        imageCaption: 'Quel Outil de Codage IA Choisir ? -- Raccourci de décision',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline : le choix gratuit et maintenu pour les LLM locaux',
        content: '**Cline est le choix quand vous voulez un agent de codage IA qui fonctionne avec un LLM local et reste activement développé.** Il est open source sous Apache 2.0, existe en extension VS Code, plug-in JetBrains, application de bureau et CLI, et cite Ollama et LM Studio parmi ses fournisseurs.',
        items: [
          '**Dernière mise à jour en amont :** le dernier commit sur la branche main de GitHub date du 13 décembre 2026 et la dernière version est la v4.1.28 du 26 novembre 2026 (consulté à la date de dernière mise à jour sur [github.com/cline/cline](https://github.com/cline/cline)). L’alerte d’obsolescence est désactivée.',
          '**Prise en charge des LLM locaux :** choisissez le fournisseur Ollama, gardez l’URL de base `http://localhost:11434`, sélectionnez un modèle et activez Use Compact Prompt — les étapes figurent dans le [guide Ollama de Cline](https://docs.cline.bot/provider-config/ollama).',
          '**Prix :** l’extension est gratuite pour les développeurs individuels ; vous ne payez que l’inférence, qui ne coûte rien sur votre propre matériel ([cline.bot/pricing](https://cline.bot/pricing)).',
          '**Interfaces :** VS Code, IDE JetBrains, une application de bureau pour macOS et Windows, et une CLI. Le README indique que les plug-ins JetBrains ne sont pas open source.',
          '**Matériel :** la doc de Cline recommande des modèles petits ou quantifiés avec 16–32 Go de RAM, et des modèles et fenêtres de contexte plus grands à partir de 64 Go.',
          '**Pourquoi écarter Cline :** il fonctionne comme un agent qui modifie des fichiers et exécute des commandes avec votre accord, pas comme un outil d’autocomplétion en ligne rapide.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Choisissez le modèle local dans le classement actuel de [Meilleurs LLM locaux pour le code 2026](/fr/local-llms/best-local-llms-for-coding) et adaptez d’abord sa taille à votre mémoire : un modèle de classe 7–8B pour 8 Go, de classe 24–27B pour 16 Go ou plus.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obtenir Cline sur cline.bot',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev : arrêté',
        content: '**Continue.dev était le choix local-first jusqu’en juin 2026 ; il est désormais arrêté.** Sa page d’accueil indique que Continue a rejoint Cursor, le README du dépôt précise qu’il n’est plus activement maintenu et qu’il est en lecture seule, et la dernière version était la 2.0.0 du 19 juin 2026.',
        items: [
          '**Dernière mise à jour en amont :** le dernier commit sur la branche main de GitHub date du 21 juillet 2026 (consulté à la date de dernière mise à jour sur [github.com/continuedev/continue](https://github.com/continuedev/continue)). Les pushs ultérieurs ne sont pas des changements de produit ; l’alerte d’obsolescence est donc activée : aucune mise à jour depuis plus de trois mois.',
          '**Ce qui fonctionne encore :** le code Apache 2.0 reste public et la dernière version existe en extension VS Code, CLI et plug-in JetBrains. Les versions antérieures se connectaient à Ollama, LM Studio et llama.cpp. Considérez-le comme un logiciel figé.',
          '**Ce qui manque :** aucun correctif de bogue, aucune mise à jour de sécurité et aucune adaptation aux changements de modèles ou d’API en amont.',
          '**Qui peut encore l’utiliser :** les utilisateurs actuels d’une configuration isolée du réseau qui acceptent un logiciel figé ; tous les autres devraient commencer par Cline.',
          '**Pourquoi écarter Continue.dev :** un outil sans mainteneur est un risque pour du code issu de dépôts propriétaires.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.dev n’a reçu aucune mise à jour depuis le 21 juillet 2026. Le README indique que le dépôt n’est plus activement maintenu et qu’il est en lecture seule ; il n’est donc peut-être plus maintenu — vérifiez avant de vous y fier. Cline (Apache 2.0, activement maintenu) est l’alternative gratuite la plus proche.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Voir le statut de Continue.dev sur continue.dev',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor (Grok Build) : un éditeur abouti',
        content: '**Cursor est le choix quand vous voulez l’expérience de codage IA aboutie et êtes prêt à payer (offres dès 8 $/mois).** Le 30 novembre 2026, Cursor a annoncé s’appeler désormais Grok Build ; selon l’annonce, l’expérience de base de l’application reste inchangée.',
        items: [
          '**Dernière mise à jour en amont :** le journal des modifications de Cursor présente sa dernière entrée au 7 décembre 2026 (consulté à la date de dernière mise à jour sur [cursor.com/changelog](https://cursor.com/changelog)). L’alerte d’obsolescence est désactivée.',
          '**Prix :** la page tarifaire présente Free, Plus à 8 $/mois (modèles Grok Build uniquement), Premium à 30 $/mois (4 fois l’usage Plus, ajoute des modèles tiers), Super à 100 $/mois et Ultra à 200 $/mois ([grok.com/pricing](https://grok.com/pricing)). Les modèles tiers sont facturés au tarif API public du modèle. La doc de Cursor classe les anciennes offres Hobby, Pro, Pro+ et Ultra comme offres héritées qui continuent pour les clients existants.',
          '**Prise en charge des LLM locaux :** une réponse du forum Cursor du 24 mai 2026 indique que Override OpenAI Base URL exige un point d’accès HTTPS public, car les requêtes passent toujours par les serveurs de Cursor ; un modèle Ollama local nécessite donc un tunnel, et le contexte du prompt transite quand même par Cursor ([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**Éditeur :** une application de bureau plus un agent en terminal ; l’annonce décrit une fenêtre Agents réécrite.',
          '**Réserve sur la confidentialité :** avec des modèles cloud, le contexte du code est envoyé aux serveurs du fournisseur ; vérifiez les paramètres de confidentialité actuels avant de l’utiliser sur du code propriétaire.',
          '**Pourquoi écarter Cursor :** si vous avez besoin d’un flux entièrement local sans abonnement, Cline convient mieux ; Cursor est propriétaire.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Pour un flux strictement local sans détour par le cloud, utilisez un outil qui parle directement à votre serveur local, comme Cline. Le réglage de point d’accès de Cursor sert à un modèle auto-hébergé joignable en HTTPS public, pas à du code qui doit rester sur votre machine.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Vérifier le prix de Cursor sur grok.com',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot : le choix par défaut de l’écosystème GitHub',
        content: '**GitHub Copilot est le choix quand votre code est public ou déjà sur GitHub et que vous voulez l’option cloud la plus simple ; Pro coûte 10 $/mois.** VS Code peut désormais connecter un modèle local, mais seulement pour le chat et le mode agent.',
        items: [
          '**Dernière mise à jour en amont :** le journal des modifications Copilot de GitHub présente de nouvelles entrées au 15 décembre 2026 (consulté à la date de dernière mise à jour sur [github.blog/changelog](https://github.blog/changelog/?label=copilot)). L’alerte d’obsolescence est désactivée.',
          '**Prix :** Free (0 $, 2 000 complétions par mois), Pro (10 $/mois), Pro+ (39 $/mois) et Max (100 $/mois) ; Business et Enterprise passent par les ventes GitHub ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**Prise en charge des LLM locaux :** VS Code documente « apportez votre propre modèle » pour des modèles locaux comme Ollama, mais précise que cela vaut pour le chat et les tâches utilitaires uniquement et qu’on ne peut pas connecter de modèle local pour les suggestions en ligne ([doc VS Code](https://code.visualstudio.com/docs/agent-customization/model-providers)). La doc indique aussi que le Local harness est obsolète et sera supprimé en février 2027.',
          '**IDE :** GitHub cite Visual Studio Code, Visual Studio, les IDE JetBrains, Eclipse et Xcode ([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**Confidentialité :** la page des offres indique que GitHub peut utiliser les données d’interaction Copilot des abonnés Free, Pro et Pro+ pour entraîner des modèles, et que les abonnés peuvent s’y opposer à tout moment.',
          '**Pourquoi écarter GitHub Copilot :** si vos suggestions en ligne doivent être générées localement, Copilot ne le permet pas aujourd’hui ; utilisez Cline pour un agent local.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Les suggestions en ligne de GitHub Copilot passent toujours par le service Copilot ; VS Code ne documente aucune option locale pour elles. Pour du code propriétaire, des NDA ou un secteur réglementé, examinez les conditions de données de votre offre ou choisissez un outil capable de fonctionner en local.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Vérifier le prix de GitHub Copilot sur github.com',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody : entreprises uniquement',
        content: '**Sourcegraph Cody n’est plus une option pour les développeurs individuels : Sourcegraph a cessé de proposer Cody Free et Cody Pro le 23 juillet 2025.** Sa page tarifaire présente désormais une offre Enterprise à partir d’un contrat annuel minimum de 16 000 $.',
        items: [
          '**Dernière mise à jour en amont :** aucune version de produit datée n’a été trouvée ; le dépôt public de Cody a été archivé le 1 août 2025 et est en lecture seule ([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). La fiche de l’annuaire n’a pas de date de mise à jour ; aucune alerte d’obsolescence n’est donc affichée.',
          '**Offres :** le journal des modifications de Sourcegraph indique que Cody Free et Cody Pro n’étaient plus proposés à partir du 23 juillet 2025 ([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**Prix :** la page tarifaire ne présente qu’Enterprise, à partir d’un contrat annuel minimum de 16 000 $ avec des crédits IA qui augmentent avec la taille de l’équipe ([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**Prise en charge des LLM locaux :** la documentation actuelle de Sourcegraph ne confirme pas de configuration Ollama ; considérez l’usage local comme non confirmé et interrogez Sourcegraph.',
          '**Pourquoi choisir Cody :** vous avez déjà un contrat Sourcegraph Enterprise et avez besoin du contexte de tout le projet et de journaux d’audit.',
          '**Pourquoi écarter Cody :** les développeurs solo et les petites équipes ne peuvent plus l’acheter ; Cline ou Cursor conviennent mieux.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraph a mis fin à Cody Free et Cody Pro le 23 juillet 2025 ; les anciens prix pour développeurs individuels de Cody ne s’appliquent donc plus.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Vérifier les tarifs Sourcegraph sur sourcegraph.com',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: 'Arbre de décision : choisissez votre outil de codage IA en quatre questions',
        content: '**Quatre questions, dans l’ordre, orientent la plupart des développeurs vers un seul outil.**',
        items: [
          '**1. Votre code doit-il rester sur votre propre machine ?** Oui : il vous faut un outil qui parle directement à un LLM local — passez à la question 2. Non : un outil cloud convient — passez à la question 3.',
          '**2. Avez-vous la mémoire pour un LLM local ?** Oui : Cline (gratuit, maintenu). Non : un LLM local est impossible — un outil cloud est la seule option.',
          '**3. Voulez-vous un éditeur abouti ou l’intégration GitHub ?** Éditeur abouti : Cursor / Grok Build. Intégration GitHub : GitHub Copilot.',
          '**4. S’agit-il d’une équipe sous contrat Sourcegraph Enterprise ?** Oui : Sourcegraph Cody. Non : écartez Cody — il n’est pas vendu aux particuliers.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choisissez un outil de codage IA en décidant d’abord si le code doit rester local, ensuite si vous avez la mémoire pour un modèle local, enfin si le confort de l’éditeur ou l’intégration GitHub compte.',
          },
          {
            type: 'plain-terms',
            text: 'Commencez par la règle stricte : le code doit-il rester sur votre machine ? Si oui, il vous faut un outil qui parle à un modèle local et un ordinateur avec assez de mémoire pour le faire tourner. Si non, il ne reste qu’à décider du degré d’aboutissement de l’éditeur et de la place de GitHub.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: 'Où s\'inscrire et tarifs',
        content: '**Inscrivez-vous à chaque outil sur le site de l’éditeur et vérifiez quel palier le prix affiché couvre.** Les liens ci-dessous mènent directement aux éditeurs ; ils ne portent aucune balise d’affiliation et ne rapportent aucune commission.',
        items: [
          '**Cline :** installation depuis [cline.bot](https://cline.bot) — l’extension open source est gratuite pour les développeurs individuels ; vous payez votre fournisseur de modèle, ou rien avec un modèle local.',
          '**Cursor (Grok Build) :** voir [grok.com/pricing](https://grok.com/pricing) — Free, Plus à 8 $/mois, Premium à 30 $/mois, Super à 100 $/mois et Ultra à 200 $/mois.',
          '**GitHub Copilot :** voir [github.com/features/copilot/plans](https://github.com/features/copilot/plans) — Free, Pro à 10 $/mois, Pro+ à 39 $/mois et Max à 100 $/mois.',
          '**Sourcegraph Cody :** voir [sourcegraph.com/pricing](https://sourcegraph.com/pricing) — Enterprise uniquement, à partir d’un contrat annuel minimum de 16 000 $.',
          '**Continue.dev :** voir [continue.dev](https://www.continue.dev/) — arrêté, rien à acheter.',
          '**Essayez d’abord gratuitement :** Cline, l’offre Cursor Free et GitHub Copilot Free permettent de tester votre vrai flux de travail avant de payer.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Les prix des outils pour développeurs changent avec les révisions d’offres. Chaque chiffre de ce guide a été relevé sur la page de l’éditeur à la date de dernière mise à jour — ouvrez la page tarifaire de l’éditeur avant de vous abonner et confirmez quel palier le prix couvre.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obtenir Cline sur cline.bot',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Vérifier le prix de Cursor sur grok.com',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Vérifier le prix de GitHub Copilot sur github.com',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Vérifier les tarifs Sourcegraph sur sourcegraph.com',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes lors du choix d\'un outil de codage IA',
        items: [
          '**Classer sur la qualité d’autocomplétion avant de vérifier la prise en charge des LLM locaux.** Pour du code propriétaire ou réglementé, savoir si l’outil peut fonctionner en local est décisif. Vérifiez-le d’abord, comparez ensuite la qualité.',
          '**Recommander Continue.dev sans vérifier son statut.** Il est arrêté et en lecture seule. Démarrez les nouvelles installations avec Cline.',
          '**Croire qu’un point d’accès personnalisé dans Cursor garde le code en local.** Le réglage exige un point d’accès HTTPS public et les requêtes passent par les serveurs de Cursor, selon une réponse du forum Cursor. Utilisez un outil qui parle directement à votre serveur local si le code doit rester sur votre machine.',
          '**Croire que GitHub Copilot fonctionne entièrement en local.** VS Code prend en charge un modèle local pour le chat et le mode agent seulement ; les suggestions en ligne utilisent le service Copilot.',
          '**Vouloir faire tourner un LLM local avec trop peu de mémoire.** Les modèles de code locaux demandent environ 8 Go pour la classe 7–8B et 16 Go ou plus pour la classe 24–27B. Choisissez le modèle que votre matériel peut réellement contenir.',
          '**S’ancrer sur un ancien prix ou le mauvais palier.** Les offres de Cursor ont changé avec le passage à Grok Build, et Cody Free et Pro ont pris fin le 23 juillet 2025. Confirmez le chiffre actuel sur la page tarifaire de l’éditeur.',
          '**Choisir un outil d’entreprise pour un travail en solo.** Sourcegraph Cody n’est vendu qu’aux entreprises. Un développeur solo est mieux servi par Cline ou Cursor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cline — dépôt GitHub](https://github.com/cline/cline) — licence, interfaces prises en charge, liste des fournisseurs, dernière version et commits.',
          '[Cline — Tarifs](https://cline.bot/pricing) — l’extension open source est gratuite pour les développeurs individuels.',
          '[Cline — Configuration d’Ollama](https://docs.cline.bot/provider-config/ollama) — étapes du fournisseur Ollama et conseils matériels.',
          '[Continue — dépôt GitHub](https://github.com/continuedev/continue) — avis de lecture seule, dernière version 2.0.0, dernier commit.',
          '[Continue — Page d’accueil](https://continue.dev/) — « Continue has joined Cursor ».',
          '[Cursor is now Grok Build — forum Cursor](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — annonce du changement de nom du 30 novembre 2026.',
          '[Tarifs Grok](https://grok.com/pricing) — prix des offres Free, Plus, Premium, Super et Ultra.',
          '[Models & Pricing — doc Grok Build](https://docs.grok.com/build/agents-window/models-and-pricing) — offres héritées et facturation des modèles tiers.',
          '[Forum Cursor — Ollama et le remplacement de l’URL de base OpenAI](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — exigence d’un point d’accès HTTPS public.',
          '[GitHub Copilot — Offres](https://github.com/features/copilot/plans) — détails officiels sur les offres, les prix et l’usage des données.',
          '[VS Code — Ajouter des fournisseurs de modèles et des modèles locaux](https://code.visualstudio.com/docs/agent-customization/model-providers) — portée et limites de « apportez votre propre modèle ».',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — IDE pris en charge.',
          '[Sourcegraph — Changements des offres Cody](https://sourcegraph.com/changelog/cody-plan-changes) — fin de Cody Free et Pro le 23 juillet 2025.',
          '[Sourcegraph — Tarifs](https://sourcegraph.com/pricing) — offre Enterprise et contrat minimum.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelle est la meilleure alternative à Continue.dev ?',
            a: 'Cline. Il est gratuit, open source sous Apache 2.0, toujours maintenu et se connecte à Ollama et LM Studio, de sorte que le flux local de Continue.dev se retrouve. Cline fonctionne comme un agent plutôt que comme un outil d’autocomplétion en ligne. Continue.dev est arrêté : sa dernière version était la 2.0.0 du 19 juin 2026 et le dépôt est en lecture seule.',
          },
          {
            q: 'Quel outil de codage IA prend le mieux en charge les LLM locaux ?',
            a: 'Cline. Il cite Ollama et LM Studio parmi ses fournisseurs et parle directement au serveur local, avec les étapes dans son guide Ollama. Il est gratuit et open source sous Apache 2.0, et vous ne payez que l’inférence, qui ne coûte rien sur votre propre matériel.',
          },
          {
            q: 'Puis-je utiliser un LLM local avec Cursor ?',
            a: 'Seulement via un point d’accès public. Une réponse du forum Cursor du 24 mai 2026 indique que Override OpenAI Base URL exige un point d’accès HTTPS public, car les requêtes passent toujours par les serveurs de Cursor ; un modèle Ollama local nécessite donc un tunnel comme ngrok ou Cloudflare Tunnel. Le contexte du prompt transite quand même par Cursor : ce n’est pas une configuration purement locale.',
          },
          {
            q: 'GitHub Copilot prend-il en charge les LLM locaux ?',
            a: 'En partie. VS Code prend en charge « apportez votre propre modèle » pour des modèles locaux comme Ollama, mais uniquement pour le chat et les tâches utilitaires ; selon la doc, on ne peut pas connecter de modèle local pour les suggestions en ligne. Les suggestions en ligne et les autres fonctions Copilot utilisent toujours le service Copilot.',
          },
          {
            q: 'Continue.dev est-il encore sûr à utiliser ?',
            a: 'Il fonctionne encore, mais il est arrêté. La dernière version était la 2.0.0 du 19 juin 2026, le README du dépôt indique qu’il n’est plus activement maintenu et qu’il est en lecture seule, et le dernier commit date du 21 juillet 2026. Vous ne recevez ni correctifs ni mises à jour de sécurité ; démarrez donc les nouvelles installations avec Cline.',
          },
          {
            q: 'De quel matériel ai-je besoin pour un LLM local de codage ?',
            a: 'Environ 8 Go de VRAM ou de mémoire pour un modèle de classe 7–8B, et 16 Go ou plus pour un modèle de classe 24–27B. La doc de Cline recommande des modèles petits ou quantifiés avec 16–32 Go de RAM, et des modèles plus grands à partir de 64 Go. Avec trop peu de mémoire, un outil cloud est l’option pratique.',
          },
          {
            q: 'Quel modèle local est le meilleur pour l’autocomplétion de code ?',
            a: 'Un petit modèle prenant en charge le fill-in-the-middle bat généralement un grand modèle, car l’autocomplétion exige une faible latence. Parmi les outils présentés ici, VS Code ne documente aucune option locale pour les suggestions en ligne de Copilot, et Cline est un agent, pas un outil d’autocomplétion. Pour des modèles selon la taille de mémoire, consultez le classement des modèles de code dans Lectures associées.',
          },
          {
            q: 'Sourcegraph Cody est-il toujours disponible ?',
            a: 'Seulement pour les entreprises. Sourcegraph a cessé de proposer Cody Free et Cody Pro le 23 juillet 2025, et sa page tarifaire présente une offre Enterprise à partir d’un contrat annuel minimum de 16 000 $. Les développeurs individuels doivent choisir un autre outil.',
          },
          {
            q: 'Cursor ou Cline : lequel choisir ?',
            a: 'Choisissez Cline si un flux local-first gratuit et maintenu est la priorité. Choisissez Cursor (désormais Grok Build) si vous voulez un éditeur abouti et acceptez un abonnement dès 8 $/mois ; Premium à 30 $/mois ajoute des modèles tiers facturés au tarif API public. Le point d’accès personnalisé de Cursor doit être public ; Cline est donc le choix local le plus prévisible.',
          },
          {
            q: 'Quand un outil de codage IA cloud est-il le meilleur choix ?',
            a: 'Quand votre code est public et que la confidentialité n’est pas une contrainte, quand vous n’avez pas la mémoire pour un modèle local, ou quand la rapidité de mise en place compte plus que la localité — un outil cloud est productif en quelques minutes. Les meilleurs modèles de code cloud devancent aussi les options locales sur les problèmes difficiles. GitHub Copilot ou Cursor avec des modèles cloud est alors le choix pratique.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Comparer les assistants de codage IA selon la prise en charge des LLM locaux](/fr/local-llms/best-ai-coding-assistant-local-llm) — le comparatif plus détaillé des fonctions et de la configuration derrière ce guide.',
          '[Choisir un LLM local pour le code](/fr/local-llms/best-local-llms-for-coding) — quels modèles actuels sont les plus solides pour générer du code, selon la taille de mémoire.',
          '[Continue.dev vs Cline vs Aider](/fr/power-local-llm/continue-dev-vs-cline-vs-aider-local) — autocomplétion, boucle d’agent et flux natif Git comparés avec un modèle local.',
          '[Test de Cline](/fr/power-local-llm/cline-review) — le test complet du choix de la rédaction.',
          '[Test du mode local de Cursor](/fr/power-local-llm/cursor-local-mode-review) — comment Cursor se comporte avec un modèle local.',
          '[Test de Sourcegraph Cody](/fr/power-local-llm/sourcegraph-cody-review) — ce que propose Cody après les changements d’offres.',
          '[Configurer votre premier LLM local avec Ollama](/fr/local-llms/run-first-local-llm) — l’installation pas à pas d’Ollama à laquelle Cline se connecte.',
          '[Choisir un GPU pour les modèles de code locaux](/fr/local-llms/best-gpus-for-local-llms) — besoins en VRAM pour les modèles de code locaux.',
          '[Meilleur assistant de codage IA agentique 2026 : Cursor vs Windsurf vs Copilot vs Cline](/fr/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- un comparatif distinct centré sur le mode agent et les prix, couvrant Windsurf et Cline.',
          '[Meilleurs programmes d\'affiliation pour développeurs IA : gagnez en construisant (2026)](/fr/power-local-llm/best-affiliate-tools-ai-developers-2026) -- gagnez des revenus passifs en recommandant des outils IA que vos lecteurs utilisent déjà',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'AIコーディングツール徹底比較2026：Cline・Cursor・Copilot',
    seoTitle: 'Continue.dev代替2026：Cline・Cursor',
    intro: 'AIコーディングツールの比較の多くは補完の品質でランク付けし、多くの開発者にとって購入を左右する問いを見落としています。それは、ツールがローカルLLMで動くのか、コードをサードパーティのサーバーに送るのか、という点です。社内秘のコード、NDAの対象となる業務、規制業種では、この1点で順位が入れ替わります。このガイドでは、Cline、Continue.dev、Cursor、GitHub Copilot、Sourcegraph Codyの5つを、実際の選択を左右する基準（ローカルLLMへの対応、価格、対応IDE、コードの送信先）で比較します。5つのうち2つは今年、状況が変わりました。Continue.devは提供終了となり、CursorはGrok Buildに改称されました。価格は最終更新日にベンダーのページで確認したものです。プランは変わるため、契約前に最新の料金をご確認ください。',
    metaDescription: 'Continue.devは提供終了。Cline、Cursor（Grok Build）、GitHub Copilot、Sourcegraph CodyをローカルLLM対応・価格・IDEで比較。Ollamaのヒントも紹介。',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-ja.webp',
    twitterDescription: 'Cline、Continue.dev、Cursor、GitHub Copilot、Sourcegraph Codyの5つのAIコーディングツールを、多くのランキングが見落とす基準「ローカルLLMで動くか」で比較。',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'AIコーディングツールを選ぶ開発者のうち、どのツールがローカルLLMで動作し、それぞれいくらかかるかを知りたい方。VS CodeまたはJetBrains IDE、Ollamaに慣れていることを前提とし、個別のAIコーディングツール製品の知識は不要です。',
    readTime: '14分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AIコーディングツール',
    targetKeywords: [
      'ai コーディングツール 比較 2026',
      'continue.dev 代替',
      'continue cursor',
      'cursor ローカルLLM',
      'github copilot cursor 違い',
    ],
    leadAnswerBlock: '**ローカルLLMで動く、無料でメンテナンスされているAIコーディングツールならClineが第一候補です。オープンソース（Apache 2.0）で、OllamaとLM Studioに接続でき、支払うのはモデルの推論費用だけです。モデルを自分のマシンで動かせば費用はかかりません。** 以前のローカルファースト筆頭だったContinue.devは提供終了です。2026年6月19日の最終リリース2.0.0の後、リポジトリは読み取り専用となり、ホームページには「Continue has joined Cursor」と表示されています。Cursorは2026年11月30日にGrok Buildに改称されました。プランは月額$8（Plus、Grok Buildモデルのみ）と月額$30（Premium、サードパーティモデルが加わりAPI定価で課金）からです。GitHub Copilot Proは月額$10で、VS Codeではローカルモデルをチャットとエージェントモードで使えますが、インライン補完には使えません。SourcegraphはCody FreeとProを2025年7月23日に終了しました。',
    quickAnswerTop: {
      ja: {
        question: '2026年に最適なAIコーディングツールは何ですか？',
        answer: 'ローカルファーストならCline。無料でオープンソース、OllamaとLM Studioに接続できます。Cursor（現在のGrok Build）は月額$8からの洗練されたエディタですが、カスタムモデルの設定には外部から到達できるHTTPSエンドポイントが必要で、完全なローカル構成にはなりません。GitHub Copilot Proは月額$10で、VS Codeのチャットとエージェントモードでのみローカルモデルを使えます。Continue.devは提供終了で、Sourcegraph Codyは法人向けのみです。',
        bullets: [
          'ローカルLLMに最適：Cline — 無料、Apache 2.0、OllamaとLM Studio対応',
          '洗練されたエディタ：Cursor（現在のGrok Build）、月額$8から',
          'GitHubエコシステムの定番：GitHub Copilot、Pro月額$10、クラウド中心',
          '提供終了：Continue.dev（最終リリース2026年6月19日）',
          '法人向けのみ：Sourcegraph Cody（Free/Proは2025年7月23日に終了）',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: 'クイックファクト',
        anchor: '#quick-facts',
      },
      {
        label: '編集部のおすすめ',
        anchor: '#editors-choice',
      },
      {
        label: 'ツール比較表',
        anchor: '#comparison-table',
      },
      {
        label: 'どのツールを選ぶべきか?',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: '意思決定フローチャート',
        anchor: '#decision-flowchart',
      },
      {
        label: '申し込み先と料金',
        anchor: '#where-to-buy',
      },
      {
        label: 'よくある間違い',
        anchor: '#common-mistakes',
      },
      {
        label: '情報源',
        anchor: '#sources',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.devは2026年7月21日以降更新がなく、提供終了です。** 最終リリースは2026年6月19日の2.0.0で、リポジトリは読み取り専用、ホームページには「Continue has joined Cursor」と表示されています。メンテナンスされていない可能性があるため、利用前にご確認ください。メンテナンスされている無料のオープンソースの代替はClineです。',
          '**ローカルLLM対応は、機密性の高い業務での決め手です。** コードが社内秘、NDA対象、規制対象なら、問題は補完の品質ではなく、コードがマシンの外に出ないようにローカルLLMで動かせるかどうかです。',
          '**ローカルLLMに最適：Cline** — 無料、オープンソース（Apache 2.0）で、Ollama、LM Studio、OpenAI互換エンドポイントに接続でき、支払うのは推論費用だけです。最新リリースはv4.1.28（2026年11月26日）です。',
          '**洗練されたエディタ：Cursor（現在のGrok Build）** — プランは月額$8（Plus、Grok Buildモデルのみ）と月額$30（Premium、サードパーティモデルが加わりAPI定価で課金）から。カスタムモデルのエンドポイントはHTTPSで外部から到達できる必要があるため、完全なローカル構成にはなりません。',
          '**GitHubエコシステムの定番：GitHub Copilot** — Proは月額$10です。VS Codeでは「独自モデルの持ち込み」でローカルモデルをチャットとエージェントモードに使えますが、インライン補完には使えません。',
          '**Sourcegraph Codyは法人向けのみです。** Cody FreeとProは2025年7月23日に終了し、Sourcegraphが掲載するのは最低年間契約$16Kからのエンタープライズプランだけです。個人開発者は別の選択肢を検討してください。',
          '**ローカルLLMにはGPUか十分なメモリが必要です。** ローカルのコーディングモデルは、7〜8Bクラスで約8 GBのVRAM、24〜27Bクラスで16 GB以上を求めます。適切なハードウェアがなければ、クラウドツールが唯一の選択肢です。',
          '**生の品質とセットアップの速さではクラウドツールが依然として優位です。** 最上位のクラウド向けコーディングモデルは難しい課題でローカルを上回り、クラウドツールは数分で使い始められます。ローカルLLMスタックの構築はそれより時間がかかります。',
          '**価格はプラン改定で変わります。** ここに記載した数字はすべて最終更新日にベンダーのページで確認したものです。契約前に最新の料金とティアをご確認ください。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**ローカルLLM対応が最良：** Cline — OllamaとLM Studioのプロバイダー設定があり、Ollamaの設定手順は数ステップで文書化されています。',
          '**洗練されたエディタ：** Cursor（現在のGrok Build） — Cursorフォーラムの返信によると、OpenAIベースURLの上書きは外部公開のHTTPSエンドポイントが必要です。',
          '**クラウド中心：** GitHub Copilot — VS Codeのローカルモデルはチャットとエージェントモードのみ。インライン補完はCopilotのサービスを使います。',
          '**提供終了：** Continue.dev — 最終リリース2026年6月19日、リポジトリの最終コミット2026年7月21日。',
          '**法人向けのみ：** Sourcegraph Cody — Free/Proは2025年7月23日に終了。',
          '**ローカルLLMのハードウェア下限：** 7〜8Bクラスのモデルで約8 GBのVRAM、24〜27Bクラスは16 GB以上。',
          '**オープンソース：** Cline（Apache 2.0、JetBrainsプラグインは非公開）とContinue.dev（Apache 2.0、読み取り専用）。Cursor、GitHub Copilot、Codyはクローズドです。',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: '編集部のおすすめ：Cline',
        highlight: true,
        content: '**ローカルLLMで動き、今もメンテナンスされているAIコーディングツールが欲しい開発者には、Clineがおすすめです。無料でオープンソース（Apache 2.0）、OllamaとLM Studioに接続できます。** VS Code、JetBrains IDE、デスクトップアプリ、CLIで動作し、支払うのはモデルの提供元だけです。モデルを自分のマシンで動かせば費用はかかりません。洗練されたエディタに対価を払うならCursor、コードが公開されていてGitHubエコシステムを使っているならGitHub Copilotが最も手軽です。コードを自分のマシンに置くことと、サブスクリプションを払わないことの両方を優先するなら、Clineを選んでください。',
        callouts: [
          {
            type: 'note',
            text: 'この編集部のおすすめは、ローカルLLM対応、メンテナンス状況、価格のみを基準にしています。PromptQuorumはアフィリエイトプログラムに参加しておらず、以下のリンクにもアフィリエイトタグは付いていません。報酬が発生しない通常の参照リンクです。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'cline.botでClineを入手',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '2026年の5つのAIコーディングツール比較',
        content: 'ローカルLLM対応、IDE対応、オープンソースかどうかは、各ベンダーが公開しているドキュメントに基づきます。価格は最終更新日にベンダーのページで確認した標準の個人向けティアのものです。ベンダーはプランを改定するため、最新の金額は料金ページでご確認ください。ローカルLLM対応は、Ollama向けのプロバイダー設定（Cline）、外部公開が必要なカスタムエンドポイント（Cursor）、チャット限定の独自モデル持ち込み（GitHub Copilot）、確認できていない（Cody）と幅があります。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AIコーディングツールでは、ツールがローカルLLMで動作するかどうかが、コードがマシンに残るかを決めます — まずそれを確認し、それからオートコンプリートの品質と価格を比較してください。',
          },
          {
            type: 'plain-terms',
            text: 'すべてのAIコーディングツールは、考えるためのモデルを必要とします。一部のツールは自分のコンピュータで動作するモデルを使えるため、コードが建物の外に出ません。他のツールはベンダーのクラウドモデルのみを使うため、コードがアップロードされます。他のものを比較する前に、どちらが必要かを決めてください。',
          },
        ],
        columns: ['ツール', 'ローカルLLM', '価格', 'オープンソース', 'IDE', '最適な用途'],
        rows: [
          {
            'ツール': '[Cline](https://cline.bot)',
            'ローカルLLM': 'Ollama、LM Studio、OpenAI互換',
            '価格': '無料（推論費用のみ負担）',
            'オープンソース': 'はい — Apache 2.0（JetBrainsは非公開）',
            IDE: 'VS Code、JetBrains、CLI、デスクトップ',
            '最適な用途': 'ローカルモデルで使う無料エージェント',
          },
          {
            'ツール': '[Continue.dev](https://continue.dev)',
            'ローカルLLM': 'Ollamaなど（更新停止）',
            '価格': '無料 — 提供終了',
            'オープンソース': 'はい — Apache 2.0、リポジトリは読み取り専用',
            IDE: 'VS Code、JetBrains、CLI',
            '最適な用途': '既存ユーザー（修正は提供されない）',
          },
          {
            'ツール': '[Cursor (Grok Build)](https://cursor.com)',
            'ローカルLLM': 'カスタムエンドポイント（公開HTTPSのみ）',
            '価格': '月額$8から（Plus）、Premium月額$30',
            'オープンソース': 'いいえ — クローズド',
            IDE: '専用デスクトップアプリとターミナルエージェント',
            '最適な用途': '洗練されたエディタ体験',
          },
          {
            'ツール': '[GitHub Copilot](https://github.com/features/copilot)',
            'ローカルLLM': 'VS Codeのチャット/エージェントのみ（BYOK）',
            '価格': 'Free、Pro月額$10、Pro+月額$39',
            'オープンソース': 'いいえ — クローズド',
            IDE: 'VS Code、Visual Studio、JetBrains、Eclipse、Xcode',
            '最適な用途': 'GitHubエコシステムとの統合',
          },
          {
            'ツール': '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'ローカルLLM': '現行ドキュメントでは未確認',
            '価格': 'エンタープライズのみ（年$16Kから）',
            'オープンソース': 'いいえ — 公開リポジトリはアーカイブ済み（2025年8月1日）',
            IDE: 'Sourcegraphのドキュメントを参照',
            '最適な用途': 'Sourcegraph契約のある企業',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-ja.webp',
        imageCaption: 'AIコーディングツール比較 -- ローカルLLM対応と価格',
      },
      whichTool: {
        id: 'which-tool',
        title: 'どのツールを選ぶべきか?',
        content: '**プライバシー要件がローカルLLMが必須かどうかを決め、予算とチーム規模が残りの引き分けを解消します。** あなたの状況に一致する行を探してください。',
        columns: ['あなたの状況', 'これを選ぶ'],
        rows: [
          {
            'あなたの状況': 'コードは社内秘でマシンの外に出せない',
            'これを選ぶ': 'Cline＋ローカルLLM',
          },
          {
            'あなたの状況': '最良の無料オプションが欲しい',
            'これを選ぶ': 'Cline（推論費用のみ）',
          },
          {
            'あなたの状況': '洗練されたエディタに対価を払う',
            'これを選ぶ': 'Cursor / Grok Build（月額$8から）',
          },
          {
            'あなたの状況': 'コードは公開でGitHubエコシステムを使っている',
            'これを選ぶ': 'GitHub Copilot（Pro月額$10）',
          },
          {
            'あなたの状況': 'VS Code内のチャットにローカルモデルを使いたい',
            'これを選ぶ': 'GitHub Copilot BYOKまたはCline',
          },
          {
            'あなたの状況': 'ローカルLLMを動かせるハードウェアがない',
            'これを選ぶ': 'GitHub CopilotまたはCursor（クラウドモデル）',
          },
          {
            'あなたの状況': 'Continue.devを使っていて、保守されるツールが必要',
            'これを選ぶ': 'Cline — 無料、同じOllamaワークフロー',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-ja.webp',
        imageCaption: 'どのAIコーディングツールを選ぶべきか？ -- 判断ショートカット',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline：メンテナンスされている無料のローカルLLM向け選択肢',
        content: '**ローカルLLMで動き、今も活発に開発されているAIコーディングエージェントが欲しいなら、Clineです。** Apache 2.0のオープンソースで、VS Code拡張、JetBrainsプラグイン、デスクトップアプリ、CLIとして提供され、プロバイダーとしてOllamaとLM Studioを挙げています。',
        items: [
          '**上流の最終更新：** GitHubのmainの最新コミットは2026年12月13日、最新リリースは2026年11月26日のv4.1.28です（最終更新日に[github.com/cline/cline](https://github.com/cline/cline)で確認）。陳腐化の警告はオフです。',
          '**ローカルLLM対応：** Ollamaプロバイダーを選び、ベースURLを`http://localhost:11434`のままにして、モデルを選び、Use Compact Promptをオンにします。手順は[ClineのOllamaガイド](https://docs.cline.bot/provider-config/ollama)にあります。',
          '**価格：** 拡張機能は個人開発者向けに無料で、支払うのは推論費用だけです。自分のハードウェアで動かせば費用はかかりません（[cline.bot/pricing](https://cline.bot/pricing)）。',
          '**提供形態：** VS Code、JetBrains IDE、macOSとWindows向けのデスクトップアプリ、CLI。READMEによると、JetBrainsプラグインはオープンソースではありません。',
          '**ハードウェア：** Clineのドキュメントは、小型または量子化モデルにはRAM 16〜32 GB、より大きなモデルとコンテキストウィンドウには64 GB以上を推奨しています。',
          '**Clineを見送る理由：** ファイルを編集してコマンドを実行する（承認制の）エージェントであり、高速なインライン補完ツールではありません。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ローカルモデルは[コーディング向けベストローカルLLM 2026](/ja/local-llms/best-local-llms-for-coding)の最新ランキングから選び、まずサイズを自分のメモリに合わせてください。8 GBなら7〜8Bクラス、16 GB以上なら24〜27Bクラスです。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'cline.botでClineを入手',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev：提供終了',
        content: '**Continue.devは2026年6月までローカルファーストの筆頭でしたが、現在は提供終了です。** ホームページには「Continue has joined Cursor」と表示され、リポジトリのREADMEは積極的にメンテナンスされておらず読み取り専用だと述べ、最終リリースは2026年6月19日の2.0.0でした。',
        items: [
          '**上流の最終更新：** GitHubのmainの最後のコミットは2026年7月21日です（最終更新日に[github.com/continuedev/continue](https://github.com/continuedev/continue)で確認）。それ以降のプッシュは製品の変更ではないため、陳腐化の警告はオンです。3か月以上更新がありません。',
          '**まだ動くもの：** Apache 2.0のコードは公開されたままで、最終リリースはVS Code拡張、CLI、JetBrainsプラグインとして提供されます。以前のリリースはOllama、LM Studio、llama.cppに接続できました。凍結されたソフトウェアとして扱ってください。',
          '**欠けているもの：** バグ修正、セキュリティ更新、上流でのモデルやAPIの変更への対応はありません。',
          '**今も使ってよい人：** 凍結されたソフトウェアを受け入れる、エアギャップ環境の既存ユーザー。それ以外の方は、まずClineから始めてください。',
          '**Continue.devを見送る理由：** メンテナのいないツールは、社内秘リポジトリのコードに関わるリスクになります。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.devは2026年7月21日以降更新がありません。READMEはリポジトリが積極的にメンテナンスされておらず読み取り専用だと述べているため、メンテナンスされていない可能性があります。利用前にご確認ください。最も近い無料の代替は、メンテナンスされているCline（Apache 2.0）です。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'continue.devでContinue.devの状況を確認',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor（Grok Build）：洗練されたエディタ',
        content: '**洗練されたAIコーディング体験に対価を払うなら、Cursorです（プランは月額$8から）。** Cursorは2026年11月30日、Grok Buildに改称したと発表しました。発表によると、アプリの中核体験は変わりません。',
        items: [
          '**上流の最終更新：** Cursorの変更履歴の最新エントリは2026年12月7日です（最終更新日に[cursor.com/changelog](https://cursor.com/changelog)で確認）。陳腐化の警告はオフです。',
          '**価格：** 料金ページには、Free、月額$8のPlus（Grok Buildモデルのみ）、月額$30のPremium（Plusの4倍の利用量、サードパーティモデルが加わる）、月額$100のSuper、月額$200のUltraが掲載されています（[grok.com/pricing](https://grok.com/pricing)）。サードパーティモデルはモデルのAPI定価で課金されます。Cursorのドキュメントは、旧プランのHobby、Pro、Pro+、Ultraを、既存顧客向けに継続するレガシープランとしています。',
          '**ローカルLLM対応：** 2026年5月24日のCursorフォーラムの返信によると、Override OpenAI Base URLにはリクエストが引き続きCursorのサーバーを経由するため、公開HTTPSエンドポイントが必要です。ローカルのOllamaモデルにはトンネルが必要で、プロンプトのコンテキストもCursorを通ります（[forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)）。',
          '**エディタ：** デスクトップアプリとターミナルエージェント。発表では書き直されたAgentsウィンドウが紹介されています。',
          '**プライバシーの注意：** クラウドモデルを使うと、コードのコンテキストはプロバイダーのサーバーに送られます。社内秘コードで使う前に、現在のプライバシー設定をご確認ください。',
          '**Cursorを見送る理由：** サブスクリプション不要の完全ローカルなワークフローが必要なら、Clineのほうが向いています。Cursorはクローズドソースです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'クラウドを経由しない厳密なローカルワークフローには、Clineのようにローカルサーバーへ直接接続するツールを使ってください。Cursorのエンドポイント設定は、公開HTTPSで到達できるセルフホストのモデル向けで、マシンから出せないコード向けではありません。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'grok.comでCursorの料金を確認',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot：GitHubエコシステムの定番',
        content: '**コードが公開されている、またはすでにGitHubにあり、最も手軽なクラウドの選択肢が欲しいなら、GitHub Copilotです。Proは月額$10です。** VS Codeではローカルモデルを接続できるようになりましたが、チャットとエージェントモードのみです。',
        items: [
          '**上流の最終更新：** GitHubのCopilot変更履歴には2026年12月15日付の新しいエントリがあります（最終更新日に[github.blog/changelog](https://github.blog/changelog/?label=copilot)で確認）。陳腐化の警告はオフです。',
          '**価格：** Free（$0、月2,000件の補完）、Pro（月額$10）、Pro+（月額$39）、Max（月額$100）。BusinessとEnterpriseはGitHubの営業経由です（[github.com/features/copilot/plans](https://github.com/features/copilot/plans)）。',
          '**ローカルLLM対応：** VS Codeは、Ollamaなどのローカルモデル向けに独自モデルの持ち込みを文書化していますが、チャットとユーティリティタスク限定で、インライン補完にはローカルモデルを接続できないと明記しています（[VS Codeのドキュメント](https://code.visualstudio.com/docs/agent-customization/model-providers)）。同ドキュメントは、Local harnessが非推奨で2027年2月に削除されるとも述べています。',
          '**IDE：** GitHubはVisual Studio Code、Visual Studio、JetBrains IDE、Eclipse、Xcodeを挙げています（[GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)）。',
          '**プライバシー：** プランのページによると、GitHubはFree、Pro、Pro+の加入者のCopilotのやり取りのデータをモデルの学習に使うことがあり、加入者はいつでもオプトアウトできます。',
          '**GitHub Copilotを見送る理由：** インライン補完をローカルで生成する必要があるなら、Copilotは現時点ではできません。ローカルのエージェントにはClineを使ってください。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'GitHub Copilotのインライン補完は常にCopilotのサービスを使い、VS Codeにはそのためのローカルの選択肢が文書化されていません。社内秘コード、NDA、規制業種では、プランのデータ条件を確認するか、ローカル対応のツールを選んでください。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'github.comでGitHub Copilotの料金を確認',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody：法人向けのみ',
        content: '**Sourcegraph Codyはもう個人開発者の選択肢ではありません。Sourcegraphは2025年7月23日にCody FreeとCody Proの提供を終了しました。** 料金ページには、最低年間契約$16Kからのエンタープライズプランが掲載されています。',
        items: [
          '**上流の最終更新：** 日付のある製品リリースは見つかりませんでした。公開のCodyリポジトリは2025年8月1日にアーカイブされ、読み取り専用です（[github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)）。ディレクトリのタイルに更新日はないため、陳腐化の警告は表示していません。',
          '**プラン：** Sourcegraphの変更履歴は、Cody FreeとCody Proが2025年7月23日から提供されなくなったと述べています（[sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)）。',
          '**価格：** 料金ページに掲載されているのはエンタープライズのみで、最低年間契約$16Kから。AIクレジットはチームの規模に応じて増えます（[sourcegraph.com/pricing](https://sourcegraph.com/pricing)）。',
          '**ローカルLLM対応：** Sourcegraphの現行ドキュメントはOllamaの設定を確認していません。ローカル利用は未確認として扱い、Sourcegraphに問い合わせてください。',
          '**Codyを選ぶ理由：** すでにSourcegraphエンタープライズ契約があり、コードベース全体のコンテキストと監査ログが必要な場合。',
          '**Codyを見送る理由：** 個人開発者と小規模チームはもう購入できません。ClineかCursorのほうが向いています。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraphは2025年7月23日にCody FreeとCody Proを終了したため、Codyの個人開発者向けの旧価格はもう適用されません。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'sourcegraph.comでSourcegraphの料金を確認',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: '意思決定フローチャート：4つの質問でAIコーディングツールを選ぶ',
        content: '**4つの質問を順にたどれば、ほとんどの開発者は1つのツールにたどり着きます。**',
        items: [
          '**1. コードを自分のマシンに置いておく必要がありますか？** はい：ローカルLLMに直接つなげるツールが必要です。質問2へ。いいえ：クラウドツールで構いません。質問3へ。',
          '**2. ローカルLLMを動かすメモリはありますか？** はい：Cline（無料、保守あり）。いいえ：ローカルLLMは使えず、クラウドツールが唯一の選択肢です。',
          '**3. 洗練されたエディタとGitHub連携のどちらが欲しいですか？** 洗練されたエディタ：Cursor / Grok Build。GitHub連携：GitHub Copilot。',
          '**4. Sourcegraphエンタープライズ契約のあるチームですか？** はい：Sourcegraph Cody。いいえ：Codyは個人には販売されないため見送ります。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AIコーディングツールは、まずコードをローカルに置く必要があるか、次にローカルモデルを動かすメモリがあるか、最後にエディタの完成度とGitHub連携のどちらが大事かの順で選びます。',
          },
          {
            type: 'plain-terms',
            text: '最初に絶対条件を確認します。コードを自分のマシンに置く必要があるか。ある場合は、ローカルモデルとつなげるツールと、それを動かせるメモリのあるコンピューターが必要です。ない場合は、エディタの洗練度とGitHub連携をどこまで求めるかだけが残ります。',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: '登録先と価格',
        content: '**各ツールはベンダー自身のサイトで申し込み、表示価格がどのティアを指すかを確認してください。** 以下のリンクは各ベンダーに直接つながっており、アフィリエイトタグは付いておらず、報酬も発生しません。',
        items: [
          '**Cline：** [cline.bot](https://cline.bot)からインストールします。オープンソース拡張は個人開発者向けに無料で、支払うのはモデルの提供元だけです。ローカルモデルなら費用はかかりません。',
          '**Cursor（Grok Build）：** [grok.com/pricing](https://grok.com/pricing)を参照。Free、月額$8のPlus、月額$30のPremium、月額$100のSuper、月額$200のUltra。',
          '**GitHub Copilot：** [github.com/features/copilot/plans](https://github.com/features/copilot/plans)を参照。Free、月額$10のPro、月額$39のPro+、月額$100のMax。',
          '**Sourcegraph Cody：** [sourcegraph.com/pricing](https://sourcegraph.com/pricing)を参照。エンタープライズのみで、最低年間契約$16Kから。',
          '**Continue.dev：** [continue.dev](https://www.continue.dev/)を参照。提供終了のため購入するものはありません。',
          '**まず無料で試す：** Cline、CursorのFreeプラン、GitHub Copilot Freeなら、支払う前に実際のワークフローで試せます。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '開発者向けツールの価格はプラン改定で変わります。このガイドの数字はすべて最終更新日にベンダーのページで確認したものです。契約前にベンダーの料金ページを開き、価格がどのティアを指すかを確認してください。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'cline.botでClineを入手',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'grok.comでCursorの料金を確認',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'github.comでGitHub Copilotの料金を確認',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'sourcegraph.comでSourcegraphの料金を確認',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'AIコーディングツールを選ぶ際のよくある間違い',
        items: [
          '**ローカルLLM対応を確認する前に補完品質で順位付けする。** 社内秘や規制対象のコードでは、ローカルで動かせるかが決め手です。まずそれを確認し、そのあとで品質を比べてください。',
          '**状況を確認せずにContinue.devを勧める。** 提供終了で、読み取り専用です。新しい環境はClineから始めてください。',
          '**Cursorのカスタムエンドポイントでコードがローカルに留まると思い込む。** 上書きには公開HTTPSエンドポイントが必要で、Cursorフォーラムの返信によればリクエストはCursorのサーバーを経由します。コードをマシンに置く必要があるなら、ローカルサーバーに直接つなぐツールを使ってください。',
          '**GitHub Copilotが完全にローカルで動くと思い込む。** VS Codeがローカルモデルに対応するのはチャットとエージェントモードのみで、インライン補完はCopilotのサービスを使います。',
          '**メモリが少なすぎるマシンでローカルLLMを動かそうとする。** ローカルのコーディングモデルは、7〜8Bクラスで約8 GB、24〜27Bクラスで16 GB以上を求めます。ハードウェアが実際に載せられるモデルを選んでください。',
          '**古い価格や誤ったティアを基準にする。** Cursorのプランは、Grok Buildへの改称に合わせて変わり、Cody FreeとProは2025年7月23日に終了しました。最新の金額はベンダーの料金ページで確認してください。',
          '**個人の作業に法人向けツールを選ぶ。** Sourcegraph Codyは法人にのみ販売されています。個人開発者にはClineかCursorのほうが向いています。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Cline — GitHubリポジトリ](https://github.com/cline/cline) — ライセンス、対応形態、プロバイダー一覧、最新リリースとコミット。',
          '[Cline — 料金](https://cline.bot/pricing) — オープンソース拡張は個人開発者向けに無料。',
          '[Cline — Ollamaのセットアップ](https://docs.cline.bot/provider-config/ollama) — Ollamaプロバイダーの手順とハードウェアの目安。',
          '[Continue — GitHubリポジトリ](https://github.com/continuedev/continue) — 読み取り専用の通知、最終リリース2.0.0、最後のコミット。',
          '[Continue — ホームページ](https://continue.dev/) — 「Continue has joined Cursor」。',
          '[Cursor is now Grok Build — Cursorフォーラム](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — 2026年11月30日の改称の発表。',
          '[Grokの料金](https://grok.com/pricing) — Free、Plus、Premium、Super、Ultraの価格。',
          '[Models & Pricing — Grok Buildドキュメント](https://docs.grok.com/build/agents-window/models-and-pricing) — レガシープランとサードパーティモデルの課金。',
          '[Cursorフォーラム — OllamaとOpenAIベースURLの上書き](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — 公開HTTPSエンドポイントの要件。',
          '[GitHub Copilot — プラン](https://github.com/features/copilot/plans) — 公式のプラン、価格、データ利用の詳細。',
          '[VS Code — モデルプロバイダーとローカルモデルの追加](https://code.visualstudio.com/docs/agent-customization/model-providers) — 独自モデル持ち込みの範囲と制限。',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — 対応IDE。',
          '[Sourcegraph — Codyプランの変更](https://sourcegraph.com/changelog/cody-plan-changes) — 2025年7月23日のCody FreeとProの終了。',
          '[Sourcegraph — 料金](https://sourcegraph.com/pricing) — エンタープライズプランと最低契約。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Continue.devの最良の代替は何ですか？',
            a: 'Clineです。無料でApache 2.0のオープンソース、今もメンテナンスされており、OllamaとLM Studioに接続できるため、Continue.devのローカルワークフローを引き継げます。Clineはインライン補完ツールではなくエージェントとして動作します。Continue.devは提供終了で、最終リリースは2026年6月19日の2.0.0、リポジトリは読み取り専用です。',
          },
          {
            q: 'ローカルLLM対応が最も優れたAIコーディングツールはどれですか？',
            a: 'Clineです。プロバイダーとしてOllamaとLM Studioを挙げ、ローカルサーバーに直接接続します。設定手順はOllamaガイドにあります。無料でApache 2.0のオープンソースで、支払うのは推論費用だけです。自分のハードウェアで動かせば費用はかかりません。',
          },
          {
            q: 'CursorでローカルLLMを使えますか？',
            a: '公開エンドポイント経由でのみ可能です。2026年5月24日のCursorフォーラムの返信によると、Override OpenAI Base URLにはリクエストが引き続きCursorのサーバーを経由するため、公開HTTPSエンドポイントが必要です。ローカルのOllamaモデルにはngrokやCloudflare Tunnelなどのトンネルが必要になります。プロンプトのコンテキストはCursorを通るため、完全なローカル構成にはなりません。',
          },
          {
            q: 'GitHub CopilotはローカルLLMに対応していますか？',
            a: '部分的に対応しています。VS CodeはOllamaなどのローカルモデル向けに独自モデルの持ち込みに対応していますが、チャットとユーティリティタスク限定で、ドキュメントによればインライン補完にはローカルモデルを接続できません。インライン補完とその他のCopilot機能は、引き続きCopilotのサービスを使います。',
          },
          {
            q: 'Continue.devはまだ安全に使えますか？',
            a: 'まだ動きますが、提供終了です。最終リリースは2026年6月19日の2.0.0で、リポジトリのREADMEは積極的にメンテナンスされておらず読み取り専用だと述べており、最後のコミットは2026年7月21日です。バグ修正やセキュリティ更新は提供されないため、新しい環境はClineから始めてください。',
          },
          {
            q: 'ローカルのコーディングLLMにはどんなハードウェアが必要ですか？',
            a: '7〜8Bクラスのモデルで約8 GBのVRAMまたはメモリ、24〜27Bクラスのモデルで16 GB以上です。Clineのドキュメントは、小型または量子化モデルにRAM 16〜32 GB、より大きなモデルに64 GB以上を推奨しています。メモリが足りない場合は、クラウドツールが現実的な選択肢です。',
          },
          {
            q: 'コーディング補完に最適なローカルモデルは何ですか？',
            a: '補完には低遅延が必要なため、fill-in-the-middleに対応した小型モデルが大型モデルより優れることがよくあります。ここで比較したツールでは、VS CodeはCopilotのインライン補完にローカルの選択肢を文書化しておらず、Clineは補完ツールではなくエージェントです。メモリサイズ別のモデル選びは、関連記事のコーディングモデルのランキングを参照してください。',
          },
          {
            q: 'Sourcegraph Codyはまだ利用できますか？',
            a: '法人向けのみです。Sourcegraphは2025年7月23日にCody FreeとCody Proの提供を終了し、料金ページには最低年間契約$16Kからのエンタープライズプランが掲載されています。個人開発者は別のツールを選んでください。',
          },
          {
            q: 'CursorとClineのどちらを選ぶべきですか？',
            a: '無料でメンテナンスされているローカルファーストのワークフローを優先するならClineを選びます。洗練されたエディタが欲しく、月額$8からのサブスクリプションを受け入れられるならCursor（現在のGrok Build）です。月額$30のPremiumではサードパーティモデルがAPI定価で課金されます。Cursorのカスタムエンドポイントは公開が必要なため、ローカルではClineのほうが予測しやすい選択です。',
          },
          {
            q: 'クラウドのAIコーディングツールのほうが良いのはどんなときですか？',
            a: 'コードが公開されていてプライバシーが制約にならないとき、ローカルモデルを動かすメモリがないとき、ローカルであることよりセットアップの速さが重要なときです。クラウドツールは数分で使い始められます。最上位のクラウド向けコーディングモデルは、難しい課題でローカルを上回ります。その場合はGitHub CopilotやクラウドモデルのCursorが現実的です。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLM対応でAIコーディングアシスタントを比較](/ja/local-llms/best-ai-coding-assistant-local-llm) — このガイドの背景にある、機能とセットアップのより詳しい比較。',
          '[コーディング向けのローカルLLMを選ぶ](/ja/local-llms/best-local-llms-for-coding) — メモリサイズ別に、コード生成に強い最新モデルを紹介。',
          '[Continue.dev vs Cline vs Aider](/ja/power-local-llm/continue-dev-vs-cline-vs-aider-local) — ローカルモデルで、補完、エージェントループ、Gitネイティブのワークフローを比較。',
          '[Clineレビュー](/ja/power-local-llm/cline-review) — 編集部のおすすめの詳細レビュー。',
          '[Cursorローカルモードのレビュー](/ja/power-local-llm/cursor-local-mode-review) — ローカルモデルでのCursorの挙動。',
          '[Sourcegraph Codyレビュー](/ja/power-local-llm/sourcegraph-cody-review) — プラン変更後のCodyの内容。',
          '[Ollamaで最初のローカルLLMをセットアップ](/ja/local-llms/run-first-local-llm) — Clineが接続するOllamaの手順ごとのインストール。',
          '[ローカルのコーディングモデル向けGPUを選ぶ](/ja/local-llms/best-gpus-for-local-llms) — ローカルのコーディングモデルに必要なVRAM。',
          '[最高のエージェント型AIコーディングアシスタント2026：Cursor vs Windsurf vs Copilot vs Cline](/ja/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- エージェントモードと価格に焦点を当てた別の比較で、WindsurfとClineを扱います。',
          '[AIデベロッパー向けアフィリエイトプログラム完全ガイド：開発しながら稼ぐ（2026年）](/ja/power-local-llm/best-affiliate-tools-ai-developers-2026) -- 読者がすでに必要としているAIツールを紹介してパッシブ収入を得る',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: '2026 年 AI 编程工具对比：Cline、Cursor、Copilot',
    seoTitle: 'Continue.dev替代2026：Cline、Cursor',
    intro: '大多数 AI 编程工具对比只按补全质量排名，却忽略了许多开发者真正据以决定购买的问题：这个工具能否使用本地 LLM，还是会把你的代码发送到第三方服务器？对于专有代码、受保密协议约束的工作或受监管行业，这一个答案就会改变整个排名。本指南比较五款工具——Cline、Continue.dev、Cursor、GitHub Copilot 和 Sourcegraph Cody——依据的是真正影响选择的标准：本地 LLM 支持、价格、IDE 覆盖范围以及代码的去向。五款中有两款今年发生了变化：Continue.dev 已停止，Cursor 已更名为 Grok Build。价格是在最后更新日期从厂商页面读取的；套餐会变动，订阅前请确认最新价格。',
    metaDescription: 'Continue.dev 已停止。对比 Cline、Cursor（Grok Build）、GitHub Copilot 和 Sourcegraph Cody 的本地 LLM 支持、价格与 IDE，附 Ollama 提示。',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-zh.webp',
    twitterDescription: 'Cline、Continue.dev、Cursor、GitHub Copilot、Sourcegraph Cody——五款 AI 编程工具，按多数排名忽略的规则对比：它能否使用本地 LLM？',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: '正在选择 AI 编程工具、想了解哪些工具可使用本地 LLM 以及各自价格的开发者。假定你熟悉 VS Code 或 JetBrains IDE 以及 Ollama，但不要求了解具体的 AI 编程工具产品。',
    readTime: '阅读约14分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI 编程工具',
    targetKeywords: [
      '2026 ai 编程工具对比',
      'continue.dev 替代',
      'continue cursor',
      'cursor 使用本地 llm',
      'github copilot 和 cursor 对比',
    ],
    leadAnswerBlock: '**如果想要一款免费、仍在维护且能使用本地 LLM 的 AI 编程工具，首选 Cline：它开源（Apache 2.0），可连接 Ollama 和 LM Studio，你只需支付模型推理费用——模型在自己的机器上运行时则无需付费。** 此前的本地优先之选 Continue.dev 已停止：在 2026 年 6 月 19 日发布最终版本 2.0.0 后，其代码库已设为只读，主页写明 Continue 已加入 Cursor。Cursor 已于 2026 年 11 月 30 日更名为 Grok Build；套餐从每月 $8（Plus，仅限 Grok Build 模型）和每月 $30（Premium，增加第三方模型，按 API 标价计费）起。GitHub Copilot Pro 每月 $10，VS Code 可在聊天和代理模式下运行本地模型，但不能用于行内建议。Sourcegraph 已于 2025 年 7 月 23 日终止 Cody Free 和 Pro。',
    quickAnswerTop: {
      zh: {
        question: '2026 年最好的 AI 编程工具是什么？',
        answer: '如果以本地优先为目标，选 Cline：免费、开源，可连接 Ollama 和 LM Studio。Cursor（现为 Grok Build）是成熟的编辑器，每月 $8 起，但其自定义模型设置需要一个可公开访问的 HTTPS 端点，因此不是纯本地方案。GitHub Copilot Pro 每月 $10，仅在 VS Code 的聊天和代理模式中运行本地模型。Continue.dev 已停止，Sourcegraph Cody 仅面向企业销售。',
        bullets: [
          '最适合本地 LLM：Cline——免费，Apache 2.0，支持 Ollama 和 LM Studio',
          '成熟的编辑器：Cursor（现为 Grok Build），每月 $8 起',
          'GitHub 生态默认之选：GitHub Copilot，Pro 每月 $10，云端优先',
          '已停止：Continue.dev（最终版本发布于 2026 年 6 月 19 日）',
          '仅限企业：Sourcegraph Cody（Free 和 Pro 于 2025 年 7 月 23 日终止）',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '快速事实',
        anchor: '#quick-facts',
      },
      {
        label: '编辑推荐',
        anchor: '#editors-choice',
      },
      {
        label: '工具对比表',
        anchor: '#comparison-table',
      },
      {
        label: '你该选择哪个工具？',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: '决策流程图',
        anchor: '#decision-flowchart',
      },
      {
        label: '注册渠道与价格',
        anchor: '#where-to-buy',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: '来源',
        anchor: '#sources',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev 自 2026 年 7 月 21 日起没有更新，且已停止。** 最终版本是 2026 年 6 月 19 日的 2.0.0，代码库为只读，主页写明 Continue 已加入 Cursor——它可能已无人维护，依赖前请先确认。Cline 是仍在维护的免费开源替代品。',
          '**本地 LLM 支持是隐私敏感工作的决定性标准。** 如果你的代码是专有的、受保密协议约束或受监管，问题不在于补全质量，而在于工具能否使用本地 LLM，让代码留在你的机器上。',
          '**最适合本地 LLM：Cline**——免费、开源（Apache 2.0），可连接 Ollama、LM Studio 和任何 OpenAI 兼容端点，你只需支付推理费用。最新版本是 v4.1.28（2026 年 11 月 26 日）。',
          '**成熟的编辑器：Cursor，现为 Grok Build**——套餐从每月 $8（Plus，仅限 Grok Build 模型）和每月 $30（Premium，增加第三方模型，按 API 标价计费）起。自定义模型端点必须可通过 HTTPS 公开访问，因此不是纯本地方案。',
          '**GitHub 生态默认之选：GitHub Copilot**——Pro 每月 $10。VS Code 可通过自带模型方式在聊天和代理模式中使用本地模型，但不能用于行内建议。',
          '**Sourcegraph Cody 仅面向企业。** Cody Free 和 Pro 已于 2025 年 7 月 23 日终止，Sourcegraph 只列出最低年度合同 $16K 起的 Enterprise 套餐，个人开发者应另选工具。',
          '**本地 LLM 需要 GPU 或足够的内存。** 本地编程模型对 7–8B 级别大约需要 8 GB 显存，对 24–27B 级别需要 16 GB 或更多。没有合适的硬件时，云端工具是唯一选择。',
          '**云端工具在原始质量和上手速度上仍占优势。** 顶级云端编程模型在难题上领先于本地方案，云端工具几分钟就能上手，而本地 LLM 方案的搭建耗时更长。',
          '**价格会随套餐调整而变化。** 这里的每个数字都是在最后更新日期从厂商页面读取的；订阅前请确认最新价格和档位。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '速览要点',
        items: [
          '**本地 LLM 支持最佳：**Cline——提供 Ollama 和 LM Studio 的提供方设置；Ollama 的设置步骤只有几步，已有文档说明。',
          '**成熟的编辑器：**Cursor（现为 Grok Build）——据 Cursor 论坛的一则回复，自定义 OpenAI 基础 URL 必须是公开的 HTTPS 端点。',
          '**云端优先：**GitHub Copilot——VS Code 中的本地模型只覆盖聊天和代理模式；行内建议仍使用 Copilot 服务。',
          '**已停止：**Continue.dev——最终版本发布于 2026 年 6 月 19 日；代码库最后一次提交在 2026 年 7 月 21 日。',
          '**仅限企业：**Sourcegraph Cody——Free 和 Pro 于 2025 年 7 月 23 日终止。',
          '**本地 LLM 硬件下限：**7–8B 级别模型大约需要 8 GB 显存；24–27B 级别需要 16 GB 或更多。',
          '**开源：**Cline（Apache 2.0；其 JetBrains 插件不开源）和 Continue.dev（Apache 2.0，只读）；Cursor、GitHub Copilot 和 Cody 为闭源。',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: '编辑推荐：Cline',
        highlight: true,
        content: '**对于想要一款能使用本地 LLM 且仍在维护的 AI 编程工具的开发者，Cline 是首选——它免费、基于 Apache 2.0 开源，可连接 Ollama 和 LM Studio。** 它可在 VS Code、JetBrains IDE、桌面应用和命令行中运行，你只需支付模型提供方的费用——模型在自己的机器上运行时无需付费。如果你想要成熟的编辑器并愿意付费，Cursor 是更好的选择；如果你的代码是公开的、并且身处 GitHub 生态，GitHub Copilot 是最简单的路径。当把代码留在自己机器上和不付订阅费同样重要时，请选择 Cline。',
        callouts: [
          {
            type: 'note',
            text: '这项编辑推荐仅基于本地 LLM 能力、维护状态和价格。PromptQuorum 未加入任何联盟计划，下方链接不带联盟标签——它们只是不产生佣金的普通参考链接。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: '在 cline.bot 获取 Cline',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '2026 年五款 AI 编程工具对比',
        content: '本地 LLM 支持、IDE 覆盖范围和开源状态取自各厂商公开的文档。价格是在最后更新日期从厂商页面读取的标准个人档位价格——厂商会调整套餐，请在厂商价格页确认最新数字。本地 LLM 支持从专为 Ollama 设计的提供方设置（Cline），到必须公开的自定义端点（Cursor），再到仅限聊天的自带模型（GitHub Copilot），直至未获确认（Cody）。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '对于 AI 编程工具，工具是否在本地 LLM 上运行决定了你的代码是否留在你的机器上——先检查这一点，再比较自动补全质量和价格。',
          },
          {
            type: 'plain-terms',
            text: '每款 AI 编程工具都需要一个用来思考的模型。有些可以使用运行在你自己电脑上的模型，因此你的代码永不离开本地。其他的只使用厂商的云端模型，这意味着你的代码会被上传。在比较其他任何东西之前，先决定你需要哪一种。',
          },
        ],
        columns: ['工具', '本地 LLM', '价格', '开源', 'IDE', '最适合'],
        rows: [
          {
            '工具': '[Cline](https://cline.bot)',
            '本地 LLM': 'Ollama、LM Studio、OpenAI 兼容',
            '价格': '免费；自付推理费用',
            '开源': '是 — Apache 2.0（JetBrains 插件闭源）',
            IDE: 'VS Code、JetBrains、CLI、桌面端',
            '最适合': '使用本地模型的免费代理',
          },
          {
            '工具': '[Continue.dev](https://continue.dev)',
            '本地 LLM': 'Ollama 等（已停止更新）',
            '价格': '免费 — 已停止',
            '开源': '是 — Apache 2.0，代码库只读',
            IDE: 'VS Code、JetBrains、CLI',
            '最适合': '现有用户；不再有修复',
          },
          {
            '工具': '[Cursor (Grok Build)](https://cursor.com)',
            '本地 LLM': '自定义端点，仅限公开 HTTPS',
            '价格': '每月 $8 起（Plus）；Premium 每月 $30',
            '开源': '否 — 闭源',
            IDE: '自有桌面应用和终端代理',
            '最适合': '成熟的编辑器体验',
          },
          {
            '工具': '[GitHub Copilot](https://github.com/features/copilot)',
            '本地 LLM': '仅 VS Code 聊天/代理，经 BYOK',
            '价格': 'Free；Pro 每月 $10；Pro+ 每月 $39',
            '开源': '否 — 闭源',
            IDE: 'VS Code、Visual Studio、JetBrains、Eclipse、Xcode',
            '最适合': '与 GitHub 生态集成',
          },
          {
            '工具': '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            '本地 LLM': '现行文档中未确认',
            '价格': '仅限 Enterprise（每年 $16K 起）',
            '开源': '否 — 公开代码库已归档（2025 年 8 月 1 日）',
            IDE: '见 Sourcegraph 文档',
            '最适合': '已与 Sourcegraph 签约的企业',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-zh.webp',
        imageCaption: 'AI 编程工具对比 -- 本地 LLM 支持与价格',
      },
      whichTool: {
        id: 'which-tool',
        title: '你该选择哪个工具？',
        content: '**你的隐私要求决定本地 LLM 是否是必需的；预算和团队规模则打破剩下的平局。** 找到符合你情况的那一行。',
        columns: ['你的情况', '选择这个'],
        rows: [
          {
            '你的情况': '我的代码是专有的，必须留在我的机器上',
            '选择这个': 'Cline + 本地 LLM',
          },
          {
            '你的情况': '我想要最好的免费选项',
            '选择这个': 'Cline（只付推理费用）',
          },
          {
            '你的情况': '我想要成熟的编辑器并愿意付费',
            '选择这个': 'Cursor / Grok Build（每月 $8 起）',
          },
          {
            '你的情况': '我的代码是公开的，并且身处 GitHub 生态',
            '选择这个': 'GitHub Copilot（Pro 每月 $10）',
          },
          {
            '你的情况': '我想在 VS Code 聊天中使用本地模型',
            '选择这个': 'GitHub Copilot BYOK 或 Cline',
          },
          {
            '你的情况': '我没有适合运行本地 LLM 的硬件',
            '选择这个': 'GitHub Copilot 或 Cursor（云端模型）',
          },
          {
            '你的情况': '我用过 Continue.dev，需要仍在维护的工具',
            '选择这个': 'Cline — 免费，相同的 Ollama 工作流',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-zh.webp',
        imageCaption: '应该选择哪个AI编程工具？ -- 决策捷径',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline：仍在维护的免费本地 LLM 之选',
        content: '**如果你想要一个能使用本地 LLM 且仍在积极开发的 AI 编程代理，Cline 是首选。** 它基于 Apache 2.0 开源，提供 VS Code 扩展、JetBrains 插件、桌面应用和命令行版本，并把 Ollama 和 LM Studio 列为提供方。',
        items: [
          '**上游最近更新：**GitHub main 分支的最新提交是 2026 年 12 月 13 日，最新版本是 2026 年 11 月 26 日的 v4.1.28（在最后更新日期从 [github.com/cline/cline](https://github.com/cline/cline) 读取）。陈旧警告为关闭状态。',
          '**本地 LLM 支持：**选择 Ollama 提供方，保持基础 URL 为 `http://localhost:11434`，选择模型，并打开 Use Compact Prompt——步骤见 [Cline 的 Ollama 指南](https://docs.cline.bot/provider-config/ollama)。',
          '**价格：**该扩展对个人开发者免费；你只需支付推理费用，在自己的硬件上运行则无需付费（[cline.bot/pricing](https://cline.bot/pricing)）。',
          '**使用界面：**VS Code、JetBrains IDE、适用于 macOS 和 Windows 的桌面应用以及命令行。README 说明 JetBrains 插件不开源。',
          '**硬件：**Cline 文档建议小型或量化模型配 16–32 GB 内存，更大的模型和上下文窗口则从 64 GB 起。',
          '**为什么不选 Cline：**它是一个在你批准后编辑文件并运行命令的代理，不是快速的行内补全工具。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '请从 [2026 年最适合编程的本地 LLM](/zh/local-llms/best-local-llms-for-coding) 的最新排名中选择本地模型，并先让模型大小匹配你的内存：8 GB 选 7–8B 级别，16 GB 或更多选 24–27B 级别。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: '在 cline.bot 获取 Cline',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev：已停止',
        content: '**直到 2026 年 6 月，Continue.dev 都是本地优先之选；现在它已停止。** 其主页写明 Continue 已加入 Cursor，代码库 README 称其不再积极维护且为只读，最终版本是 2026 年 6 月 19 日的 2.0.0。',
        items: [
          '**上游最近更新：**GitHub main 分支的最后一次提交是 2026 年 7 月 21 日（在最后更新日期从 [github.com/continuedev/continue](https://github.com/continuedev/continue) 读取）。之后的推送并非产品变更，因此陈旧警告为开启状态：已超过三个月没有更新。',
          '**仍可使用的部分：**Apache 2.0 代码保持公开，最终版本以 VS Code 扩展、命令行和 JetBrains 插件的形式提供。早期版本可连接 Ollama、LM Studio 和 llama.cpp。请把它当作冻结的软件。',
          '**缺失的部分：**没有缺陷修复，没有安全更新，也不会跟进上游的新模型或 API 变化。',
          '**谁仍可使用：**使用隔离网络环境、能接受冻结软件的现有用户；其他人应从 Cline 开始。',
          '**为什么不选 Continue.dev：**没有维护者的工具，对涉及专有代码库的代码来说是一种风险。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.dev 自 2026 年 7 月 21 日起没有更新。README 称代码库不再积极维护且为只读，因此它可能已无人维护——依赖前请先确认。Cline（Apache 2.0，仍在积极维护）是最接近的免费替代品。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: '在 continue.dev 查看 Continue.dev 状态',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor（Grok Build）：成熟的编辑器',
        content: '**如果你想要成熟的 AI 编程体验并愿意付费，Cursor 是首选（套餐每月 $8 起）。** 2026 年 11 月 30 日，Cursor 宣布已更名为 Grok Build；公告称应用的核心体验保持不变。',
        items: [
          '**上游最近更新：**Cursor 更新日志的最新条目日期为 2026 年 12 月 7 日（在最后更新日期从 [cursor.com/changelog](https://cursor.com/changelog) 读取）。陈旧警告为关闭状态。',
          '**价格：**价格页列出 Free、每月 $8 的 Plus（仅限 Grok Build 模型）、每月 $30 的 Premium（Plus 的 4 倍用量，增加第三方模型）、每月 $100 的 Super 和每月 $200 的 Ultra（[grok.com/pricing](https://grok.com/pricing)）。第三方模型按该模型的 API 标价计费。Cursor 文档把旧的 Hobby、Pro、Pro+ 和 Ultra 套餐列为继续面向现有客户的旧版套餐。',
          '**本地 LLM 支持：**Cursor 论坛 2026 年 5 月 24 日的一则回复称，Override OpenAI Base URL 需要公开的 HTTPS 端点，因为请求仍会经过 Cursor 的服务器；因此本地 Ollama 模型需要隧道，提示词上下文也仍会经过 Cursor（[forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)）。',
          '**编辑器：**桌面应用加终端代理；公告介绍了重写后的 Agents 窗口。',
          '**隐私提醒：**使用云端模型时，代码上下文会发送到提供方的服务器；在专有代码上使用前，请检查当前的隐私设置。',
          '**为什么不选 Cursor：**如果你需要完全本地、无订阅的工作流，Cline 更合适；Cursor 是闭源的。',
        ],
        callouts: [
          {
            type: 'note',
            text: '对于不经过云端中转的严格本地工作流，请使用直接连接你本地服务器的工具，例如 Cline。Cursor 的端点设置适用于可通过公开 HTTPS 访问的自托管模型，不适用于必须留在你机器上的代码。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: '在 grok.com 查看 Cursor 价格',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot：GitHub 生态的默认之选',
        content: '**如果你的代码是公开的或已在 GitHub 上，并且想要最简单的云端选项，选 GitHub Copilot；Pro 每月 $10。** VS Code 现在可以连接本地模型，但仅限聊天和代理模式。',
        items: [
          '**上游最近更新：**GitHub 的 Copilot 更新日志在 2026 年 12 月 15 日有新条目（在最后更新日期从 [github.blog/changelog](https://github.blog/changelog/?label=copilot) 读取）。陈旧警告为关闭状态。',
          '**价格：**Free（$0，每月 2,000 次补全）、Pro（每月 $10）、Pro+（每月 $39）和 Max（每月 $100）；Business 和 Enterprise 通过 GitHub 销售团队购买（[github.com/features/copilot/plans](https://github.com/features/copilot/plans)）。',
          '**本地 LLM 支持：**VS Code 文档说明可为 Ollama 等本地模型使用自带模型，但仅适用于聊天和实用任务，并明确不能为行内建议连接本地模型（[VS Code 文档](https://code.visualstudio.com/docs/agent-customization/model-providers)）。文档还称 Local harness 已弃用，将于 2027 年 2 月移除。',
          '**IDE：**GitHub 列出 Visual Studio Code、Visual Studio、JetBrains IDE、Eclipse 和 Xcode（[GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)）。',
          '**隐私：**套餐页面称，GitHub 可能使用 Free、Pro 和 Pro+ 订阅者的 Copilot 交互数据来训练模型，订阅者可随时选择退出。',
          '**为什么不选 GitHub Copilot：**如果行内建议必须在本地生成，Copilot 目前做不到；请用 Cline 作为本地代理。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'GitHub Copilot 的行内建议始终使用 Copilot 服务；VS Code 没有为其记载本地选项。对于专有代码、保密协议或受监管行业，请查看你所用套餐的数据条款，或选择支持本地的工具。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: '在 github.com 查看 GitHub Copilot 价格',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody：仅限企业',
        content: '**Sourcegraph Cody 已不再是个人开发者的选项：Sourcegraph 已于 2025 年 7 月 23 日停止提供 Cody Free 和 Cody Pro。** 其价格页现在列出最低年度合同 $16K 起的 Enterprise 套餐。',
        items: [
          '**上游最近更新：**未找到带日期的产品版本；Cody 公开代码库已于 2025 年 8 月 1 日归档并为只读（[github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)）。目录卡片没有更新日期，因此不显示陈旧警告。',
          '**套餐：**Sourcegraph 的更新日志称，自 2025 年 7 月 23 日起不再提供 Cody Free 和 Cody Pro（[sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)）。',
          '**价格：**价格页只列出 Enterprise，最低年度合同 $16K 起，AI 额度随团队规模增加（[sourcegraph.com/pricing](https://sourcegraph.com/pricing)）。',
          '**本地 LLM 支持：**Sourcegraph 现行文档未确认 Ollama 设置；请将本地使用视为未确认，并向 Sourcegraph 询问。',
          '**为什么选 Cody：**你已有 Sourcegraph Enterprise 合同，并且需要全代码库上下文和审计日志。',
          '**为什么不选 Cody：**个人开发者和小团队已无法购买；Cline 或 Cursor 更合适。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraph 已于 2025 年 7 月 23 日终止 Cody Free 和 Cody Pro，因此 Cody 此前面向个人开发者的价格已不再适用。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: '在 sourcegraph.com 查看 Sourcegraph 价格',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: '决策流程图：用四个问题选出你的 AI 编程工具',
        content: '**按顺序回答四个问题，大多数开发者就能锁定一款工具。**',
        items: [
          '**1. 你的代码必须留在自己的机器上吗？**是：你需要能直接连接本地 LLM 的工具——继续看问题 2。否：云端工具即可——跳到问题 3。',
          '**2. 你有足够的内存运行本地 LLM 吗？**有：Cline（免费，持续维护）。没有：无法使用本地 LLM——云端工具是唯一选择。',
          '**3. 你想要成熟的编辑器，还是 GitHub 集成？**成熟的编辑器：Cursor / Grok Build。GitHub 集成：GitHub Copilot。',
          '**4. 是已与 Sourcegraph 签订 Enterprise 合同的团队吗？**是：Sourcegraph Cody。否：不考虑 Cody——它不向个人销售。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '选择 AI 编程工具时，先判断代码是否必须留在本地，再判断是否有足够内存运行本地模型，最后看更看重编辑器的成熟度还是 GitHub 集成。',
          },
          {
            type: 'plain-terms',
            text: '先看硬性规则：代码必须留在你的机器上吗？如果是，你需要一个能连接本地模型的工具，以及一台内存足够运行它的电脑。如果不是，剩下的只是你想要多成熟的编辑器、希望多深度地集成 GitHub。',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: '在哪里注册与价格',
        content: '**请在厂商自己的网站上注册每款工具，并确认标价对应的是哪个档位。** 下方链接直达各厂商，不带联盟标签，也不产生佣金。',
        items: [
          '**Cline：**从 [cline.bot](https://cline.bot) 安装——开源扩展对个人开发者免费；你只需向模型提供方付费，使用本地模型则无需付费。',
          '**Cursor（Grok Build）：**见 [grok.com/pricing](https://grok.com/pricing)——Free、每月 $8 的 Plus、每月 $30 的 Premium、每月 $100 的 Super 和每月 $200 的 Ultra。',
          '**GitHub Copilot：**见 [github.com/features/copilot/plans](https://github.com/features/copilot/plans)——Free、每月 $10 的 Pro、每月 $39 的 Pro+ 和每月 $100 的 Max。',
          '**Sourcegraph Cody：**见 [sourcegraph.com/pricing](https://sourcegraph.com/pricing)——仅限 Enterprise，最低年度合同 $16K 起。',
          '**Continue.dev：**见 [continue.dev](https://www.continue.dev/)——已停止，没有可购买的内容。',
          '**先免费试用：**Cline、Cursor 的 Free 套餐和 GitHub Copilot Free 都可以让你在付费前用真实工作流测试。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '开发者工具的价格会随套餐调整而变化。本指南中的每个数字都是在最后更新日期从厂商页面读取的——订阅前请打开厂商价格页，确认标价对应哪个档位。',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: '在 cline.bot 获取 Cline',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: '在 grok.com 查看 Cursor 价格',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: '在 github.com 查看 GitHub Copilot 价格',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: '在 sourcegraph.com 查看 Sourcegraph 价格',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '挑选 AI 编程工具时的常见错误',
        items: [
          '**在确认本地 LLM 支持之前就按补全质量排名。**对于专有或受监管的代码，工具能否在本地运行才是决定性标准。先确认这一点，再比较质量。',
          '**不查状态就推荐 Continue.dev。**它已停止且为只读。新的环境请从 Cline 开始。',
          '**以为 Cursor 的自定义端点能让代码留在本地。**该设置需要公开的 HTTPS 端点，且据 Cursor 论坛的一则回复，请求会经过 Cursor 的服务器。如果代码必须留在你的机器上，请使用直接连接本地服务器的工具。',
          '**以为 GitHub Copilot 能完全在本地运行。**VS Code 仅在聊天和代理模式中支持本地模型；行内建议使用 Copilot 服务。',
          '**在内存太少的机器上运行本地 LLM。**本地编程模型对 7–8B 级别大约需要 8 GB，对 24–27B 级别需要 16 GB 或更多。请选择你的硬件真正装得下的模型。',
          '**沿用旧价格或选错档位。**Cursor 的套餐随更名为 Grok Build 而变化，Cody Free 和 Pro 已于 2025 年 7 月 23 日终止。请在厂商价格页确认最新数字。',
          '**为个人工作选择企业级工具。**Sourcegraph Cody 只向企业销售。个人开发者用 Cline 或 Cursor 更合适。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Cline — GitHub 代码库](https://github.com/cline/cline) — 许可证、支持的使用界面、提供方列表、最新版本和提交。',
          '[Cline — 价格](https://cline.bot/pricing) — 开源扩展对个人开发者免费。',
          '[Cline — Ollama 设置](https://docs.cline.bot/provider-config/ollama) — Ollama 提供方步骤和硬件建议。',
          '[Continue — GitHub 代码库](https://github.com/continuedev/continue) — 只读通知、最终版本 2.0.0、最后一次提交。',
          '[Continue — 主页](https://continue.dev/) — “Continue has joined Cursor”。',
          '[Cursor is now Grok Build — Cursor 论坛](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — 2026 年 11 月 30 日的更名公告。',
          '[Grok 价格](https://grok.com/pricing) — Free、Plus、Premium、Super 和 Ultra 套餐价格。',
          '[Models & Pricing — Grok Build 文档](https://docs.grok.com/build/agents-window/models-and-pricing) — 旧版套餐与第三方模型计费。',
          '[Cursor 论坛 — Ollama 与 OpenAI 基础 URL 覆盖](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — 对公开 HTTPS 端点的要求。',
          '[GitHub Copilot — 套餐](https://github.com/features/copilot/plans) — 官方套餐、价格和数据使用详情。',
          '[VS Code — 添加模型提供方和本地模型](https://code.visualstudio.com/docs/agent-customization/model-providers) — 自带模型的范围与限制。',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — 支持的 IDE。',
          '[Sourcegraph — Cody 套餐变更](https://sourcegraph.com/changelog/cody-plan-changes) — Cody Free 和 Pro 于 2025 年 7 月 23 日终止。',
          '[Sourcegraph — 价格](https://sourcegraph.com/pricing) — Enterprise 套餐与最低合同。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Continue.dev 最好的替代品是什么？',
            a: 'Cline。它免费、基于 Apache 2.0 开源、仍在维护，并可连接 Ollama 和 LM Studio，因此 Continue.dev 的本地工作流可以延续。Cline 是代理，而不是行内补全工具。Continue.dev 已停止：最终版本是 2026 年 6 月 19 日的 2.0.0，代码库为只读。',
          },
          {
            q: '哪款 AI 编程工具对本地 LLM 的支持最好？',
            a: 'Cline。它把 Ollama 和 LM Studio 列为提供方，直接连接本地服务器，设置步骤见其 Ollama 指南。它免费、基于 Apache 2.0 开源，你只需支付推理费用，在自己的硬件上运行则无需付费。',
          },
          {
            q: 'Cursor 可以使用本地 LLM 吗？',
            a: '只能通过公开端点。Cursor 论坛 2026 年 5 月 24 日的一则回复称，Override OpenAI Base URL 需要公开的 HTTPS 端点，因为请求仍会经过 Cursor 的服务器；因此本地 Ollama 模型需要 ngrok 或 Cloudflare Tunnel 之类的隧道。提示词上下文仍会经过 Cursor，所以这不是纯本地方案。',
          },
          {
            q: 'GitHub Copilot 支持本地 LLM 吗？',
            a: '部分支持。VS Code 支持为 Ollama 等本地模型使用自带模型，但仅限聊天和实用任务；文档称无法为行内建议连接本地模型。行内建议和其他 Copilot 功能仍使用 Copilot 服务。',
          },
          {
            q: 'Continue.dev 还能安全使用吗？',
            a: '它仍能运行，但已停止。最终版本是 2026 年 6 月 19 日的 2.0.0，代码库 README 称其不再积极维护且为只读，最后一次提交在 2026 年 7 月 21 日。你不会得到缺陷修复或安全更新，因此新的环境请从 Cline 开始。',
          },
          {
            q: '运行本地编程 LLM 需要什么硬件？',
            a: '7–8B 级别模型大约需要 8 GB 显存或内存，24–27B 级别模型需要 16 GB 或更多。Cline 文档建议小型或量化模型配 16–32 GB 内存，更大的模型从 64 GB 起。内存不足时，云端工具是实际可行的选择。',
          },
          {
            q: '哪个本地模型最适合编程补全？',
            a: '支持 fill-in-the-middle 的小型模型通常胜过大型模型，因为补全需要低延迟。在本文比较的工具中，VS Code 没有为 Copilot 行内建议记载本地选项，而 Cline 是代理，不是补全工具。按内存大小选择模型，请参阅相关阅读中的编程模型排名。',
          },
          {
            q: 'Sourcegraph Cody 还能使用吗？',
            a: '仅限企业。Sourcegraph 已于 2025 年 7 月 23 日停止提供 Cody Free 和 Cody Pro，其价格页列出最低年度合同 $16K 起的 Enterprise 套餐。个人开发者应选择其他工具。',
          },
          {
            q: '选 Cursor 还是 Cline？',
            a: '如果免费、仍在维护的本地优先工作流是优先项，选 Cline。如果你想要成熟的编辑器并接受每月 $8 起的订阅，选 Cursor（现为 Grok Build）；每月 $30 的 Premium 增加第三方模型，按 API 标价计费。Cursor 的自定义端点必须公开，因此在本地场景下 Cline 更可预期。',
          },
          {
            q: '什么时候云端 AI 编程工具是更好的选择？',
            a: '当你的代码是公开的、隐私不是限制，当你没有足够内存运行本地模型，或者上手速度比本地化更重要时——云端工具几分钟就能上手。顶级云端编程模型在难题上也领先于本地方案。这时 GitHub Copilot 或使用云端模型的 Cursor 是务实之选。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[按本地 LLM 支持对比 AI 编程助手](/zh/local-llms/best-ai-coding-assistant-local-llm) — 本指南背后更深入的功能与设置对比。',
          '[为编程工作选择本地 LLM](/zh/local-llms/best-local-llms-for-coding) — 按内存大小列出当前最擅长代码生成的模型。',
          '[Continue.dev、Cline 与 Aider 对比](/zh/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 在本地模型上对比补全、代理循环和 Git 原生工作流。',
          '[Cline 评测](/zh/power-local-llm/cline-review) — 对编辑推荐的完整评测。',
          '[Cursor 本地模式评测](/zh/power-local-llm/cursor-local-mode-review) — Cursor 在使用本地模型时的表现。',
          '[Sourcegraph Cody 评测](/zh/power-local-llm/sourcegraph-cody-review) — 套餐变更后 Cody 提供什么。',
          '[用 Ollama 设置你的第一个本地 LLM](/zh/local-llms/run-first-local-llm) — Cline 所连接的 Ollama 的分步安装。',
          '[为本地编程模型选择 GPU](/zh/local-llms/best-gpus-for-local-llms) — 本地编程模型的显存要求。',
          '[2026 年最佳代理式 AI 编程助手：Cursor、Windsurf、Copilot 与 Cline 对比](/zh/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- 另一篇侧重代理模式和价格的对比，涵盖 Windsurf 和 Cline。',
          '[AI开发者最佳联盟计划：边开发边赚钱（2026）](/zh/power-local-llm/best-affiliate-tools-ai-developers-2026) -- 通过推荐读者已经需要的AI工具获得被动收入',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'Mejores herramientas de programación con IA 2026: Cline, Cursor, Copilot',
    seoTitle: 'Alternativa a Continue.dev 2026: Cline, Cursor, Copilot',
    intro: 'La mayoría de las comparativas de herramientas de programación con IA clasifican por calidad de autocompletado y pasan por alto la pregunta que decide la compra para muchos desarrolladores: ¿la herramienta funciona con un LLM local o envía tu código a un servidor de terceros? Para código propietario, trabajo sujeto a NDA o sectores regulados, esa única respuesta reordena todo el ranking. Esta guía compara cinco herramientas — Cline, Continue.dev, Cursor, GitHub Copilot y Sourcegraph Cody — según los criterios que condicionan una elección real: soporte de LLM local, precio, cobertura de IDE y adónde va tu código. Dos de las cinco han cambiado este año: Continue.dev está descontinuado y Cursor pasó a llamarse Grok Build. Los precios se leyeron en las páginas de los proveedores en la fecha de última actualización; los planes cambian, así que confirma la tarifa actual antes de suscribirte.',
    metaDescription: 'Continue.dev está descontinuado. Compara Cline, Cursor (Grok Build), GitHub Copilot y Sourcegraph Cody: LLM local, precio e IDE, con consejos de Ollama.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-es.webp',
    twitterDescription: 'Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody — cinco herramientas de programación con IA comparadas con la regla que la mayoría de rankings omite: ¿funciona con un LLM local?',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'Desarrolladores que eligen una herramienta de programación con IA y quieren saber cuáles funcionan con un LLM local y cuánto cuesta cada una. Se asume familiaridad con VS Code o los IDE de JetBrains y con Ollama, pero no con productos concretos de programación con IA.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'herramientas de programación con IA',
    targetKeywords: [
      'mejores herramientas de programación con ia 2026',
      'alternativa a continue.dev',
      'continue vs cursor',
      'usar llm local con cursor',
      'github copilot vs cursor',
    ],
    leadAnswerBlock: '**Cline es la opción para una herramienta de programación con IA gratuita y mantenida que funcione con un LLM local: es de código abierto (Apache 2.0), se conecta a Ollama y LM Studio, y solo pagas la inferencia del modelo — nada cuando el modelo corre en tu propio equipo.** Continue.dev, la antigua opción local-first, está descontinuado: su repositorio es de solo lectura tras una versión final 2.0.0 el 19 de junio de 2026, y su página principal indica que Continue se ha unido a Cursor. Cursor pasó a llamarse Grok Build el 30 de noviembre de 2026; los planes empiezan en $8/mes (Plus, solo modelos de Grok Build) y $30/mes (Premium, que añade modelos de terceros facturados al precio de lista de la API). GitHub Copilot Pro cuesta $10/mes, y VS Code puede ejecutar un modelo local para el chat y el modo agente, pero no para las sugerencias en línea. Sourcegraph terminó Cody Free y Pro el 23 de julio de 2025.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor herramienta de programación con IA en 2026?',
        answer: 'Para trabajo local-first, Cline: gratuita, de código abierto y conectada a Ollama y LM Studio. Cursor (ahora Grok Build) es un editor pulido desde $8/mes, pero su ajuste de modelo personalizado necesita un endpoint HTTPS accesible públicamente, así que no es una configuración solo local. GitHub Copilot Pro cuesta $10/mes y solo ejecuta un modelo local para el chat y el modo agente en VS Code. Continue.dev está descontinuado y Sourcegraph Cody solo se vende a empresas.',
        bullets: [
          'Mejor para LLM locales: Cline — gratuita, Apache 2.0, Ollama y LM Studio',
          'Editor pulido: Cursor (ahora Grok Build), desde $8/mes',
          'Opción por defecto del ecosistema GitHub: GitHub Copilot, Pro $10/mes, nube primero',
          'Descontinuado: Continue.dev (versión final del 19 de junio de 2026)',
          'Solo empresas: Sourcegraph Cody (Free y Pro terminaron el 23 de julio de 2025)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Datos rápidos',
        anchor: '#quick-facts',
      },
      {
        label: 'Elección del editor',
        anchor: '#editors-choice',
      },
      {
        label: 'Tabla comparativa de herramientas',
        anchor: '#comparison-table',
      },
      {
        label: '¿Qué herramienta deberías elegir?',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: 'Diagrama de decisión',
        anchor: '#decision-flowchart',
      },
      {
        label: 'Dónde registrarte y precios',
        anchor: '#where-to-buy',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Lectura relacionada',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev no recibe ninguna actualización desde el 21 de julio de 2026 y está descontinuado.** La versión final fue la 2.0.0 del 19 de junio de 2026, el repositorio es de solo lectura y la página principal indica que Continue se ha unido a Cursor — puede que ya no se mantenga, así que compruébalo antes de depender de él. Cline es la alternativa gratuita, de código abierto y mantenida.',
          '**El soporte de LLM local es el criterio decisivo para el trabajo sensible.** Si tu código es propietario, está sujeto a NDA o regulado, la cuestión no es la calidad del autocompletado, sino si la herramienta puede funcionar con un LLM local para que el código permanezca en tu equipo.',
          '**Mejor para LLM locales: Cline** — gratuita, de código abierto (Apache 2.0), se conecta a Ollama, LM Studio y a cualquier endpoint compatible con OpenAI, y solo pagas la inferencia. Su última versión es la v4.1.28 (26 de noviembre de 2026).',
          '**Editor pulido: Cursor, ahora Grok Build** — planes desde $8/mes (Plus, solo modelos de Grok Build) y $30/mes (Premium, añade modelos de terceros al precio de lista de la API). Un endpoint de modelo personalizado debe ser accesible públicamente por HTTPS, así que no es una configuración solo local.',
          '**Opción por defecto del ecosistema GitHub: GitHub Copilot** — Pro cuesta $10/mes. VS Code puede usar un modelo local mediante «trae tu propio modelo» para el chat y el modo agente, pero no para las sugerencias en línea.',
          '**Sourcegraph Cody es solo para empresas.** Cody Free y Pro terminaron el 23 de julio de 2025, y Sourcegraph solo lista un plan Enterprise con un contrato anual mínimo de $16K; los desarrolladores individuales deberían buscar otra opción.',
          '**Un LLM local necesita una GPU o suficiente memoria.** Los modelos de programación locales piden unos 8 GB de VRAM para la clase 7–8B y 16 GB o más para la clase 24–27B. Sin hardware adecuado, una herramienta en la nube es la única opción.',
          '**Las herramientas en la nube siguen ganando en calidad bruta y rapidez de puesta en marcha.** Los mejores modelos de programación en la nube superan a las opciones locales en problemas difíciles, y una herramienta en la nube es productiva en minutos frente a la configuración más larga de una pila de LLM local.',
          '**Los precios cambian con las revisiones de planes.** Cada cifra de aquí se leyó en la página del proveedor en la fecha de última actualización; confirma la tarifa y el nivel actuales antes de suscribirte.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Mejor soporte de LLM local:** Cline — ajustes de proveedor para Ollama y LM Studio; la configuración de Ollama está documentada en pocos pasos.',
          '**Editor pulido:** Cursor (ahora Grok Build) — una URL base de OpenAI personalizada debe ser un endpoint HTTPS público, según una respuesta del foro de Cursor.',
          '**Nube primero:** GitHub Copilot — los modelos locales en VS Code cubren solo el chat y el modo agente; las sugerencias en línea siguen en el servicio de Copilot.',
          '**Descontinuado:** Continue.dev — versión final del 19 de junio de 2026; último commit del repositorio el 21 de julio de 2026.',
          '**Solo empresas:** Sourcegraph Cody — Free y Pro terminaron el 23 de julio de 2025.',
          '**Mínimo de hardware para LLM local:** unos 8 GB de VRAM para un modelo de clase 7–8B; la clase 24–27B pide 16 GB o más.',
          '**Código abierto:** Cline (Apache 2.0; su plugin de JetBrains no es de código abierto) y Continue.dev (Apache 2.0, solo lectura); Cursor, GitHub Copilot y Cody son de código cerrado.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: 'Elección del editor: Cline',
        highlight: true,
        content: '**Para los desarrolladores que quieren una herramienta de programación con IA que funcione con un LLM local y siga mantenida, Cline es la opción: es gratuita, de código abierto bajo Apache 2.0 y se conecta a Ollama y LM Studio.** Funciona en VS Code, los IDE de JetBrains, una aplicación de escritorio y la línea de comandos, y solo pagas a tu proveedor de modelos — nada cuando el modelo corre en tu propio equipo. Si quieres un editor pulido y estás dispuesto a pagar, Cursor es la mejor opción; si tu código es público y vives en el ecosistema GitHub, GitHub Copilot es el camino más sencillo. Elige Cline cuando mantener el código en tu equipo y no pagar suscripción sean ambas prioridades.',
        callouts: [
          {
            type: 'note',
            text: 'Esta elección del editor refleja únicamente la capacidad de LLM local, el estado de mantenimiento y el precio. PromptQuorum no participa en ningún programa de afiliados y los enlaces de abajo no llevan etiquetas de afiliado: son enlaces de referencia simples que no generan comisión.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obtener Cline en cline.bot',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Cómo se comparan las cinco herramientas de programación con IA en 2026',
        content: 'El soporte de LLM local, la cobertura de IDE y el estado de código abierto proceden de la documentación publicada por cada proveedor. Los precios se leyeron en las páginas de los proveedores en la fecha de última actualización y corresponden al nivel individual estándar; los proveedores revisan los planes, así que confirma la cifra actual en la página de precios. El soporte de LLM local va desde ajustes de proveedor pensados para Ollama (Cline) hasta un endpoint personalizado que debe ser público (Cursor), «trae tu propio modelo» solo para chat (GitHub Copilot) y no confirmado (Cody).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Para herramientas de programación con IA, si la herramienta se ejecuta sobre un LLM local decide si tu código permanece en tu máquina — comprueba eso primero y luego compara calidad de autocompletado y precio.',
          },
          {
            type: 'plain-terms',
            text: 'Toda herramienta de programación con IA necesita un modelo con el que pensar. Algunas pueden usar un modelo que se ejecuta en tu propio equipo, de modo que tu código nunca sale del edificio. Otras solo usan el modelo en la nube del proveedor, lo que significa que tu código se sube. Decide cuál de las dos necesitas antes de comparar cualquier otra cosa.',
          },
        ],
        columns: ['Herramienta', 'LLM local', 'Precio', 'Código abierto', 'IDE', 'Ideal para'],
        rows: [
          {
            Herramienta: '[Cline](https://cline.bot)',
            'LLM local': 'Ollama, LM Studio, compatible con OpenAI',
            Precio: 'Gratis; pagas la inferencia',
            'Código abierto': 'Sí — Apache 2.0 (plugin JetBrains cerrado)',
            IDE: 'VS Code, JetBrains, CLI, escritorio',
            'Ideal para': 'Agente gratuito con modelo local',
          },
          {
            Herramienta: '[Continue.dev](https://continue.dev)',
            'LLM local': 'Ollama y otros (ya sin actualizaciones)',
            Precio: 'Gratis — descontinuado',
            'Código abierto': 'Sí — Apache 2.0, repo de solo lectura',
            IDE: 'VS Code, JetBrains, CLI',
            'Ideal para': 'Usuarios actuales; sin correcciones',
          },
          {
            Herramienta: '[Cursor (Grok Build)](https://cursor.com)',
            'LLM local': 'Endpoint personalizado, solo HTTPS público',
            Precio: 'Desde $8/mes (Plus); Premium $30/mes',
            'Código abierto': 'No — cerrado',
            IDE: 'App de escritorio propia y agente en terminal',
            'Ideal para': 'Experiencia de editor pulida',
          },
          {
            Herramienta: '[GitHub Copilot](https://github.com/features/copilot)',
            'LLM local': 'Solo chat/agente de VS Code, vía BYOK',
            Precio: 'Free; Pro $10/mes; Pro+ $39/mes',
            'Código abierto': 'No — cerrado',
            IDE: 'VS Code, Visual Studio, JetBrains, Eclipse, Xcode',
            'Ideal para': 'Integración con el ecosistema GitHub',
          },
          {
            Herramienta: '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'LLM local': 'No confirmado en la documentación actual',
            Precio: 'Solo Enterprise (desde $16K/año)',
            'Código abierto': 'No — repo público archivado (1 ago 2025)',
            IDE: 'Consulta la documentación de Sourcegraph',
            'Ideal para': 'Empresas con contrato de Sourcegraph',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-es.webp',
        imageCaption: 'Herramientas de programación con IA comparadas -- soporte de LLM local y precio',
      },
      whichTool: {
        id: 'which-tool',
        title: '¿Qué herramienta deberías elegir?',
        content: '**Tu requisito de privacidad decide si un LLM local es obligatorio; el presupuesto y el tamaño del equipo desempatan el resto.** Encuentra la fila que coincide con tu situación.',
        columns: ['Tu situación', 'Elige esta'],
        rows: [
          {
            'Tu situación': 'Mi código es propietario y debe quedarse en mi equipo',
            'Elige esta': 'Cline + un LLM local',
          },
          {
            'Tu situación': 'Quiero la mejor opción gratuita',
            'Elige esta': 'Cline (solo pagas la inferencia)',
          },
          {
            'Tu situación': 'Quiero un editor pulido y pagaré por él',
            'Elige esta': 'Cursor / Grok Build (desde $8/mes)',
          },
          {
            'Tu situación': 'Mi código es público y vivo en el ecosistema GitHub',
            'Elige esta': 'GitHub Copilot (Pro $10/mes)',
          },
          {
            'Tu situación': 'Quiero un modelo local para el chat en VS Code',
            'Elige esta': 'GitHub Copilot BYOK o Cline',
          },
          {
            'Tu situación': 'No tengo hardware adecuado para un LLM local',
            'Elige esta': 'GitHub Copilot o Cursor (modelos en la nube)',
          },
          {
            'Tu situación': 'Usaba Continue.dev y necesito una herramienta mantenida',
            'Elige esta': 'Cline — gratis, mismo flujo con Ollama',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-es.webp',
        imageCaption: '¿Qué Herramienta de Codificación con IA Elegir? -- Atajo de decisión',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline: la opción gratuita y mantenida para LLM locales',
        content: '**Cline es la opción cuando quieres un agente de programación con IA que funcione con un LLM local y siga desarrollándose activamente.** Es de código abierto bajo Apache 2.0, se ofrece como extensión de VS Code, plugin de JetBrains, aplicación de escritorio y CLI, y lista a Ollama y LM Studio como proveedores.',
        items: [
          '**Última actualización upstream:** el último commit en la rama main de GitHub es del 13 de diciembre de 2026 y la última versión es la v4.1.28 del 26 de noviembre de 2026 (consultado en la fecha de última actualización en [github.com/cline/cline](https://github.com/cline/cline)). La advertencia de obsolescencia está desactivada.',
          '**Soporte de LLM local:** elige el proveedor Ollama, mantén la URL base en `http://localhost:11434`, elige un modelo y activa Use Compact Prompt — los pasos están en la [guía de Ollama de Cline](https://docs.cline.bot/provider-config/ollama).',
          '**Precio:** la extensión es gratuita para desarrolladores individuales; solo pagas la inferencia, que no cuesta nada si corre en tu propio hardware ([cline.bot/pricing](https://cline.bot/pricing)).',
          '**Superficies:** VS Code, IDE de JetBrains, una aplicación de escritorio para macOS y Windows, y una CLI. El README indica que los plugins de JetBrains no son de código abierto.',
          '**Hardware:** la documentación de Cline recomienda modelos pequeños o cuantizados con 16–32 GB de RAM, y modelos y ventanas de contexto mayores desde 64 GB.',
          '**Por qué descartar Cline:** funciona como un agente que edita archivos y ejecuta comandos con tu aprobación, no como una herramienta rápida de autocompletado en línea.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Elige el modelo local en el ranking actual de [Mejores LLM locales para programar 2026](/es/local-llms/best-local-llms-for-coding) y ajusta primero su tamaño a tu memoria: un modelo de clase 7–8B para 8 GB, de clase 24–27B para 16 GB o más.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obtener Cline en cline.bot',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev: descontinuado',
        content: '**Continue.dev fue la opción local-first hasta junio de 2026; ahora está descontinuado.** Su página principal indica que Continue se ha unido a Cursor, el README del repositorio dice que ya no se mantiene activamente y que es de solo lectura, y la versión final fue la 2.0.0 del 19 de junio de 2026.',
        items: [
          '**Última actualización upstream:** el último commit en la rama main de GitHub es del 21 de julio de 2026 (consultado en la fecha de última actualización en [github.com/continuedev/continue](https://github.com/continuedev/continue)). Los pushes posteriores no son cambios de producto, así que la advertencia de obsolescencia está activada: sin actualizaciones desde hace más de tres meses.',
          '**Lo que aún funciona:** el código Apache 2.0 sigue siendo público y la versión final se ofrece como extensión de VS Code, CLI y plugin de JetBrains. Las versiones anteriores se conectaban a Ollama, LM Studio y llama.cpp. Trátalo como software congelado.',
          '**Lo que falta:** no hay correcciones de errores, ni actualizaciones de seguridad, ni adaptación a cambios de modelos o API desde upstream.',
          '**Quién aún debería usarlo:** usuarios actuales con una configuración aislada de la red que aceptan software congelado; todos los demás deberían empezar con Cline.',
          '**Por qué descartar Continue.dev:** una herramienta sin mantenedor es un riesgo para código de repositorios propietarios.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.dev no recibe ninguna actualización desde el 21 de julio de 2026. El README dice que el repositorio ya no se mantiene activamente y que es de solo lectura, así que puede que no tenga mantenimiento — compruébalo antes de depender de él. Cline (Apache 2.0, mantenida activamente) es la alternativa gratuita más cercana.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Ver el estado de Continue.dev en continue.dev',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor (Grok Build): un editor pulido',
        content: '**Cursor es la opción cuando quieres la experiencia de programación con IA pulida y estás dispuesto a pagar (planes desde $8/mes).** El 30 de noviembre de 2026, Cursor anunció que ahora se llama Grok Build; según el anuncio, la experiencia central de la aplicación no cambia.',
        items: [
          '**Última actualización upstream:** el registro de cambios de Cursor muestra su entrada más reciente el 7 de diciembre de 2026 (consultado en la fecha de última actualización en [cursor.com/changelog](https://cursor.com/changelog)). La advertencia de obsolescencia está desactivada.',
          '**Precio:** la página de precios lista Free, Plus a $8/mes (solo modelos de Grok Build), Premium a $30/mes (4 veces el uso de Plus, añade modelos de terceros), Super a $100/mes y Ultra a $200/mes ([grok.com/pricing](https://grok.com/pricing)). Los modelos de terceros se facturan al precio de lista de la API del modelo. La documentación de Cursor clasifica los planes anteriores Hobby, Pro, Pro+ y Ultra como planes heredados que continúan para los clientes existentes.',
          '**Soporte de LLM local:** una respuesta del foro de Cursor del 24 de mayo de 2026 indica que Override OpenAI Base URL necesita un endpoint HTTPS público porque las solicitudes siguen pasando por los servidores de Cursor; por tanto, un modelo local de Ollama necesita un túnel y el contexto del prompt sigue pasando por Cursor ([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**Editor:** una aplicación de escritorio más un agente en terminal; el anuncio describe una ventana de Agents reescrita.',
          '**Advertencia de privacidad:** con modelos en la nube, el contexto del código se envía a los servidores del proveedor; revisa los ajustes de privacidad actuales antes de usarlo con código propietario.',
          '**Por qué descartar Cursor:** si necesitas un flujo totalmente local y sin suscripción, Cline encaja mejor; Cursor es de código cerrado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Para un flujo estrictamente local sin desvío por la nube, usa una herramienta que hable directamente con tu servidor local, como Cline. El ajuste de endpoint de Cursor sirve para un modelo autoalojado al que puedas llegar por HTTPS público, no para código que debe quedarse en tu equipo.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Consultar el precio de Cursor en grok.com',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot: la opción por defecto del ecosistema GitHub',
        content: '**GitHub Copilot es la opción cuando tu código es público o ya está en GitHub y quieres la opción en la nube más sencilla; Pro cuesta $10/mes.** VS Code ya puede conectar un modelo local, pero solo para el chat y el modo agente.',
        items: [
          '**Última actualización upstream:** el registro de cambios de Copilot de GitHub muestra entradas nuevas el 15 de diciembre de 2026 (consultado en la fecha de última actualización en [github.blog/changelog](https://github.blog/changelog/?label=copilot)). La advertencia de obsolescencia está desactivada.',
          '**Precio:** Free ($0, 2.000 completados al mes), Pro ($10/mes), Pro+ ($39/mes) y Max ($100/mes); Business y Enterprise se contratan con el equipo de ventas de GitHub ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**Soporte de LLM local:** VS Code documenta «trae tu propio modelo» para modelos locales como Ollama, pero indica que se aplica solo al chat y a las tareas de utilidad, y que no se puede conectar un modelo local para las sugerencias en línea ([documentación de VS Code](https://code.visualstudio.com/docs/agent-customization/model-providers)). La documentación añade que el Local harness está obsoleto y se eliminará en febrero de 2027.',
          '**IDE:** GitHub lista Visual Studio Code, Visual Studio, los IDE de JetBrains, Eclipse y Xcode ([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**Privacidad:** la página de planes indica que GitHub puede usar los datos de interacción de Copilot de los suscriptores de Free, Pro y Pro+ para entrenar modelos, y que los suscriptores pueden optar por no participar en cualquier momento.',
          '**Por qué descartar GitHub Copilot:** si las sugerencias en línea deben generarse localmente, Copilot no puede hacerlo hoy; usa Cline para un agente local.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Las sugerencias en línea de GitHub Copilot usan siempre el servicio de Copilot; VS Code no documenta ninguna opción local para ellas. Para código propietario, NDA o un sector regulado, revisa las condiciones de datos de tu plan o elige una herramienta compatible con modelos locales.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Consultar el precio de GitHub Copilot en github.com',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody: solo empresas',
        content: '**Sourcegraph Cody ya no es una opción para desarrolladores individuales: Sourcegraph dejó de ofrecer Cody Free y Cody Pro el 23 de julio de 2025.** Su página de precios lista ahora un plan Enterprise con un contrato anual mínimo de $16K.',
        items: [
          '**Última actualización upstream:** no se encontró ninguna versión de producto con fecha; el repositorio público de Cody se archivó el 1 de agosto de 2025 y es de solo lectura ([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). La ficha del directorio no tiene fecha de actualización, así que no se muestra advertencia de obsolescencia.',
          '**Planes:** el registro de cambios de Sourcegraph indica que Cody Free y Cody Pro dejaron de ofrecerse desde el 23 de julio de 2025 ([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**Precio:** la página de precios lista solo Enterprise, con un contrato anual mínimo de $16K y créditos de IA que aumentan con el tamaño del equipo ([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**Soporte de LLM local:** la documentación actual de Sourcegraph no confirma una configuración con Ollama; trata el uso local como no confirmado y consulta a Sourcegraph.',
          '**Por qué elegir Cody:** ya tienes un contrato Sourcegraph Enterprise y necesitas contexto de todo el proyecto y registros de auditoría.',
          '**Por qué descartar Cody:** los desarrolladores individuales y los equipos pequeños ya no pueden comprarlo; Cline o Cursor encajan mejor.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraph terminó Cody Free y Cody Pro el 23 de julio de 2025, por lo que los precios anteriores de Cody para desarrolladores individuales ya no se aplican.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Consultar los precios de Sourcegraph en sourcegraph.com',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: 'Diagrama de decisión: elige tu herramienta de programación con IA en cuatro preguntas',
        content: '**Cuatro preguntas, en orden, llevan a la mayoría de los desarrolladores a una sola herramienta.**',
        items: [
          '**1. ¿Tu código debe quedarse en tu propio equipo?** Sí: necesitas una herramienta que hable directamente con un LLM local — continúa con la pregunta 2. No: una herramienta en la nube sirve — salta a la pregunta 3.',
          '**2. ¿Tienes memoria para un LLM local?** Sí: Cline (gratuita, mantenida). No: un LLM local no es posible — una herramienta en la nube es la única opción.',
          '**3. ¿Quieres un editor pulido o la integración con GitHub?** Editor pulido: Cursor / Grok Build. Integración con GitHub: GitHub Copilot.',
          '**4. ¿Es un equipo con contrato Sourcegraph Enterprise?** Sí: Sourcegraph Cody. No: descarta Cody — no se vende a particulares.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Elige una herramienta de programación con IA decidiendo primero si el código debe quedarse en local, luego si tienes memoria para un modelo local y por último si importa más el pulido del editor o la integración con GitHub.',
          },
          {
            type: 'plain-terms',
            text: 'Empieza por la regla dura: ¿el código debe quedarse en tu equipo? Si es así, necesitas una herramienta que hable con un modelo local y un ordenador con memoria suficiente para ejecutarlo. Si no, solo queda decidir cuánto pulido quieres en el editor y cuánta integración con GitHub.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: 'Dónde registrarse y precios',
        content: '**Regístrate en cada herramienta en el sitio del propio proveedor y comprueba qué nivel cubre el precio anunciado.** Los enlaces de abajo van directamente a cada proveedor; no llevan etiquetas de afiliado y no generan comisión.',
        items: [
          '**Cline:** instálala desde [cline.bot](https://cline.bot) — la extensión de código abierto es gratuita para desarrolladores individuales; pagas a tu proveedor de modelos, o nada con un modelo local.',
          '**Cursor (Grok Build):** consulta [grok.com/pricing](https://grok.com/pricing) — Free, Plus a $8/mes, Premium a $30/mes, Super a $100/mes y Ultra a $200/mes.',
          '**GitHub Copilot:** consulta [github.com/features/copilot/plans](https://github.com/features/copilot/plans) — Free, Pro a $10/mes, Pro+ a $39/mes y Max a $100/mes.',
          '**Sourcegraph Cody:** consulta [sourcegraph.com/pricing](https://sourcegraph.com/pricing) — solo Enterprise, con un contrato anual mínimo de $16K.',
          '**Continue.dev:** consulta [continue.dev](https://www.continue.dev/) — descontinuado, no hay nada que comprar.',
          '**Prueba primero gratis:** Cline, el plan Free de Cursor y GitHub Copilot Free te permiten probar con tu flujo de trabajo real antes de pagar.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Los precios de las herramientas para desarrolladores cambian con las revisiones de planes. Cada cifra de esta guía se leyó en la página del proveedor en la fecha de última actualización — abre la página de precios del proveedor antes de suscribirte y confirma qué nivel cubre el precio.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obtener Cline en cline.bot',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Consultar el precio de Cursor en grok.com',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Consultar el precio de GitHub Copilot en github.com',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Consultar los precios de Sourcegraph en sourcegraph.com',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al elegir una herramienta de programación con IA',
        items: [
          '**Clasificar por calidad de autocompletado antes de comprobar el soporte de LLM local.** Para código propietario o regulado, que la herramienta pueda funcionar en local es el criterio decisivo. Confírmalo primero y compara la calidad después.',
          '**Recomendar Continue.dev sin comprobar su estado.** Está descontinuado y es de solo lectura. Empieza las configuraciones nuevas con Cline.',
          '**Suponer que un endpoint personalizado en Cursor mantiene el código en local.** El ajuste necesita un endpoint HTTPS público y, según una respuesta del foro de Cursor, las solicitudes pasan por los servidores de Cursor. Usa una herramienta que hable directamente con tu servidor local si el código debe quedarse en tu equipo.',
          '**Suponer que GitHub Copilot funciona totalmente en local.** VS Code admite un modelo local solo para el chat y el modo agente; las sugerencias en línea usan el servicio de Copilot.',
          '**Intentar ejecutar un LLM local con muy poca memoria.** Los modelos de programación locales piden unos 8 GB para la clase 7–8B y 16 GB o más para la clase 24–27B. Elige el modelo que tu hardware pueda alojar de verdad.',
          '**Anclarse en un precio antiguo o en el nivel equivocado.** Los planes de Cursor cambiaron con el paso a Grok Build, y Cody Free y Pro terminaron el 23 de julio de 2025. Confirma la cifra actual en la página de precios del proveedor.',
          '**Elegir una herramienta empresarial para trabajo en solitario.** Sourcegraph Cody solo se vende a empresas. Un desarrollador en solitario está mejor servido con Cline o Cursor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Cline — repositorio de GitHub](https://github.com/cline/cline) — licencia, superficies compatibles, lista de proveedores, última versión y commits.',
          '[Cline — Precios](https://cline.bot/pricing) — la extensión de código abierto es gratuita para desarrolladores individuales.',
          '[Cline — Configuración de Ollama](https://docs.cline.bot/provider-config/ollama) — pasos del proveedor Ollama y orientación de hardware.',
          '[Continue — repositorio de GitHub](https://github.com/continuedev/continue) — aviso de solo lectura, versión final 2.0.0, último commit.',
          '[Continue — Página principal](https://continue.dev/) — «Continue has joined Cursor».',
          '[Cursor is now Grok Build — foro de Cursor](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — anuncio del cambio de nombre del 30 de noviembre de 2026.',
          '[Precios de Grok](https://grok.com/pricing) — precios de los planes Free, Plus, Premium, Super y Ultra.',
          '[Models & Pricing — documentación de Grok Build](https://docs.grok.com/build/agents-window/models-and-pricing) — planes heredados y facturación de modelos de terceros.',
          '[Foro de Cursor — Ollama y la anulación de la URL base de OpenAI](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — requisito de un endpoint HTTPS público.',
          '[GitHub Copilot — Planes](https://github.com/features/copilot/plans) — detalles oficiales de planes, precios y uso de datos.',
          '[VS Code — Añadir proveedores de modelos y modelos locales](https://code.visualstudio.com/docs/agent-customization/model-providers) — alcance y límites de «trae tu propio modelo».',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — IDE compatibles.',
          '[Sourcegraph — Cambios en los planes de Cody](https://sourcegraph.com/changelog/cody-plan-changes) — fin de Cody Free y Pro el 23 de julio de 2025.',
          '[Sourcegraph — Precios](https://sourcegraph.com/pricing) — plan Enterprise y contrato mínimo.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la mejor alternativa a Continue.dev?',
            a: 'Cline. Es gratuita, de código abierto bajo Apache 2.0, sigue mantenida y se conecta a Ollama y LM Studio, de modo que el flujo local de Continue.dev se conserva. Cline funciona como agente y no como herramienta de autocompletado en línea. Continue.dev está descontinuado: su versión final fue la 2.0.0 del 19 de junio de 2026 y el repositorio es de solo lectura.',
          },
          {
            q: '¿Qué herramienta de programación con IA tiene el mejor soporte de LLM local?',
            a: 'Cline. Lista a Ollama y LM Studio como proveedores y habla directamente con el servidor local; los pasos de configuración están en su guía de Ollama. Es gratuita y de código abierto bajo Apache 2.0, y solo pagas la inferencia, que no cuesta nada en tu propio hardware.',
          },
          {
            q: '¿Puedo usar un LLM local con Cursor?',
            a: 'Solo mediante un endpoint público. Una respuesta del foro de Cursor del 24 de mayo de 2026 indica que Override OpenAI Base URL necesita un endpoint HTTPS público porque las solicitudes siguen pasando por los servidores de Cursor; por tanto, un modelo local de Ollama necesita un túnel como ngrok o Cloudflare Tunnel. El contexto del prompt sigue pasando por Cursor, así que no es una configuración solo local.',
          },
          {
            q: '¿GitHub Copilot admite LLM locales?',
            a: 'En parte. VS Code admite «trae tu propio modelo» para modelos locales como Ollama, pero solo para el chat y las tareas de utilidad; según la documentación, no se puede conectar un modelo local para las sugerencias en línea. Las sugerencias en línea y otras funciones de Copilot siguen usando el servicio de Copilot.',
          },
          {
            q: '¿Sigue siendo seguro usar Continue.dev?',
            a: 'Todavía funciona, pero está descontinuado. La versión final fue la 2.0.0 del 19 de junio de 2026, el README del repositorio dice que ya no se mantiene activamente y que es de solo lectura, y el último commit es del 21 de julio de 2026. No recibes correcciones de errores ni actualizaciones de seguridad, así que empieza las configuraciones nuevas con Cline.',
          },
          {
            q: '¿Qué hardware necesito para ejecutar un LLM local de programación?',
            a: 'Unos 8 GB de VRAM o memoria para un modelo de clase 7–8B y 16 GB o más para uno de clase 24–27B. La documentación de Cline recomienda modelos pequeños o cuantizados con 16–32 GB de RAM y modelos mayores desde 64 GB. Con muy poca memoria, una herramienta en la nube es la opción práctica.',
          },
          {
            q: '¿Qué modelo local es mejor para el autocompletado de código?',
            a: 'Un modelo pequeño con soporte de fill-in-the-middle suele superar a uno grande, porque el autocompletado necesita baja latencia. Entre las herramientas de aquí, VS Code no documenta ninguna opción local para las sugerencias en línea de Copilot, y Cline es un agente, no una herramienta de autocompletado. Para elegir modelos según el tamaño de memoria, consulta el ranking de modelos de programación en Lectura relacionada.',
          },
          {
            q: '¿Sigue disponible Sourcegraph Cody?',
            a: 'Solo para empresas. Sourcegraph dejó de ofrecer Cody Free y Cody Pro el 23 de julio de 2025, y su página de precios lista un plan Enterprise con un contrato anual mínimo de $16K. Los desarrolladores individuales deberían elegir otra herramienta.',
          },
          {
            q: '¿Cursor o Cline: cuál debería elegir?',
            a: 'Elige Cline si la prioridad es un flujo local-first gratuito y mantenido. Elige Cursor (ahora Grok Build) si quieres un editor pulido y aceptas una suscripción desde $8/mes; Premium a $30/mes añade modelos de terceros facturados al precio de lista de la API. El endpoint personalizado de Cursor debe ser público, así que Cline es la opción local más predecible.',
          },
          {
            q: '¿Cuándo es mejor una herramienta de programación con IA en la nube?',
            a: 'Cuando tu código es público y la privacidad no es una restricción, cuando no tienes memoria para un modelo local o cuando la rapidez de puesta en marcha importa más que la localidad: una herramienta en la nube es productiva en minutos. Los mejores modelos de programación en la nube también superan a las opciones locales en problemas difíciles. Entonces GitHub Copilot o Cursor con modelos en la nube es la opción práctica.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Comparar asistentes de programación con IA por soporte de LLM local](/es/local-llms/best-ai-coding-assistant-local-llm) — la comparativa más profunda de funciones y configuración detrás de esta guía.',
          '[Elegir un LLM local para trabajo de programación](/es/local-llms/best-local-llms-for-coding) — qué modelos actuales son más potentes para generar código, según el tamaño de memoria.',
          '[Continue.dev vs Cline vs Aider](/es/power-local-llm/continue-dev-vs-cline-vs-aider-local) — autocompletado, bucle de agente y flujo nativo de Git comparados con un modelo local.',
          '[Reseña de Cline](/es/power-local-llm/cline-review) — la reseña completa de la elección del editor.',
          '[Reseña del modo local de Cursor](/es/power-local-llm/cursor-local-mode-review) — cómo se comporta Cursor con un modelo local.',
          '[Reseña de Sourcegraph Cody](/es/power-local-llm/sourcegraph-cody-review) — qué ofrece Cody tras los cambios de planes.',
          '[Configurar tu primer LLM local con Ollama](/es/local-llms/run-first-local-llm) — la instalación paso a paso de Ollama a la que se conecta Cline.',
          '[Elegir una GPU para ejecutar modelos de programación locales](/es/local-llms/best-gpus-for-local-llms) — requisitos de VRAM para modelos de programación locales.',
          '[Mejor asistente de programación con IA agéntico 2026: Cursor vs Windsurf vs Copilot vs Cline](/es/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- una comparativa aparte centrada en el modo agente y los precios, que cubre Windsurf y Cline.',
          '[Mejores programas de afiliados para desarrolladores de IA: gana mientras construyes (2026)](/es/power-local-llm/best-affiliate-tools-ai-developers-2026) -- genera ingresos pasivos recomendando herramientas de IA que tus lectores ya necesitan',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'Melhores ferramentas de programação com IA 2026: Cline, Cursor, Copilot',
    seoTitle: 'Alternativa ao Continue.dev 2026: Cline, Cursor, Copilot',
    intro: 'A maioria das comparações de ferramentas de programação com IA classifica pela qualidade do autocompletar e ignora a pergunta que decide a compra para muitos desenvolvedores: a ferramenta roda com um LLM local ou envia seu código para um servidor de terceiros? Para código proprietário, trabalho sob NDA ou setores regulados, essa única resposta reordena todo o ranking. Este guia compara cinco ferramentas — Cline, Continue.dev, Cursor, GitHub Copilot e Sourcegraph Cody — pelos critérios que realmente definem a escolha: suporte a LLM local, preço, cobertura de IDEs e para onde vai o seu código. Duas das cinco mudaram este ano: o Continue.dev foi descontinuado e o Cursor passou a se chamar Grok Build. Os preços foram lidos nas páginas dos fornecedores na data da última atualização; os planos mudam, então confirme a tarifa atual antes de assinar.',
    metaDescription: 'O Continue.dev foi descontinuado. Compare Cline, Cursor (Grok Build), GitHub Copilot e Sourcegraph Cody em LLM local, preço e IDEs, com dicas de Ollama.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-pt.webp',
    twitterDescription: 'Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody — cinco ferramentas de programação com IA comparadas pela regra que a maioria dos rankings ignora: roda com um LLM local?',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'Desenvolvedores que escolhem uma ferramenta de programação com IA e querem saber quais rodam com um LLM local e quanto cada uma custa. Pressupõe familiaridade com o VS Code ou as IDEs da JetBrains e com o Ollama, mas não com produtos específicos de programação com IA.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ferramentas de programação com IA',
    targetKeywords: [
      'melhores ferramentas de programação com ia 2026',
      'alternativa ao continue.dev',
      'continue vs cursor',
      'usar llm local com cursor',
      'github copilot vs cursor',
    ],
    leadAnswerBlock: '**O Cline é a escolha para uma ferramenta de programação com IA gratuita e mantida que roda com um LLM local: é de código aberto (Apache 2.0), conecta-se ao Ollama e ao LM Studio, e você paga só a inferência do modelo — nada quando o modelo roda na sua própria máquina.** O Continue.dev, a antiga escolha local-first, foi descontinuado: o repositório é somente leitura após a versão final 2.0.0 de 19 de junho de 2026, e a página inicial diz que o Continue passou a fazer parte do Cursor. O Cursor foi renomeado para Grok Build em 30 de novembro de 2026; os planos começam em US$ 8/mês (Plus, somente modelos do Grok Build) e US$ 30/mês (Premium, que adiciona modelos de terceiros cobrados pelo preço de tabela da API). O GitHub Copilot Pro custa US$ 10/mês, e o VS Code pode rodar um modelo local para o chat e o modo agente, mas não para sugestões em linha. A Sourcegraph encerrou o Cody Free e o Pro em 23 de julho de 2025.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor ferramenta de programação com IA em 2026?',
        answer: 'Para trabalho local-first, o Cline: gratuito, de código aberto e conectado ao Ollama e ao LM Studio. O Cursor (agora Grok Build) é um editor refinado a partir de US$ 8/mês, mas a configuração de modelo personalizado exige um endpoint HTTPS acessível publicamente, então não é uma configuração somente local. O GitHub Copilot Pro custa US$ 10/mês e só roda um modelo local no chat e no modo agente do VS Code. O Continue.dev foi descontinuado e o Sourcegraph Cody só é vendido a empresas.',
        bullets: [
          'Melhor para LLMs locais: Cline — gratuito, Apache 2.0, Ollama e LM Studio',
          'Editor refinado: Cursor (agora Grok Build), a partir de US$ 8/mês',
          'Padrão do ecossistema GitHub: GitHub Copilot, Pro US$ 10/mês, nuvem primeiro',
          'Descontinuado: Continue.dev (versão final em 19 de junho de 2026)',
          'Somente empresas: Sourcegraph Cody (Free e Pro encerrados em 23 de julho de 2025)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Fatos rápidos',
        anchor: '#quick-facts',
      },
      {
        label: 'Escolha da redação',
        anchor: '#editors-choice',
      },
      {
        label: 'Tabela comparativa de ferramentas',
        anchor: '#comparison-table',
      },
      {
        label: 'Qual ferramenta você deveria escolher?',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: 'Fluxograma de decisão',
        anchor: '#decision-flowchart',
      },
      {
        label: 'Onde se cadastrar e preços',
        anchor: '#where-to-buy',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leitura relacionada',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O Continue.dev não recebe nenhuma atualização desde 21 de julho de 2026 e foi descontinuado.** A versão final foi a 2.0.0 de 19 de junho de 2026, o repositório é somente leitura e a página inicial diz que o Continue passou a fazer parte do Cursor — ele pode estar sem manutenção, então verifique antes de depender dele. O Cline é a alternativa gratuita, de código aberto e mantida.',
          '**O suporte a LLM local é o critério decisivo para trabalho sensível.** Se o seu código é proprietário, sob NDA ou regulado, a questão não é a qualidade do autocompletar, e sim se a ferramenta consegue rodar com um LLM local para que o código permaneça na sua máquina.',
          '**Melhor para LLMs locais: Cline** — gratuito, de código aberto (Apache 2.0), conecta-se ao Ollama, ao LM Studio e a qualquer endpoint compatível com OpenAI, e você paga só a inferência. A versão mais recente é a v4.1.28 (26 de novembro de 2026).',
          '**Editor refinado: Cursor, agora Grok Build** — planos a partir de US$ 8/mês (Plus, somente modelos do Grok Build) e US$ 30/mês (Premium, adiciona modelos de terceiros pelo preço de tabela da API). Um endpoint de modelo personalizado precisa ser acessível publicamente por HTTPS, então não é uma configuração somente local.',
          '**Padrão do ecossistema GitHub: GitHub Copilot** — o Pro custa US$ 10/mês. O VS Code pode usar um modelo local por meio de «traga seu próprio modelo» no chat e no modo agente, mas não nas sugestões em linha.',
          '**O Sourcegraph Cody é somente para empresas.** O Cody Free e o Pro foram encerrados em 23 de julho de 2025, e a Sourcegraph lista apenas um plano Enterprise com contrato anual mínimo de US$ 16 mil; desenvolvedores individuais devem procurar outra opção.',
          '**Um LLM local precisa de uma GPU ou de memória suficiente.** Os modelos de programação locais pedem cerca de 8 GB de VRAM para a classe 7–8B e 16 GB ou mais para a classe 24–27B. Sem hardware adequado, uma ferramenta em nuvem é a única opção.',
          '**As ferramentas em nuvem ainda vencem em qualidade bruta e rapidez de configuração.** Os melhores modelos de programação em nuvem superam as opções locais em problemas difíceis, e uma ferramenta em nuvem fica produtiva em minutos, contra a configuração mais longa de uma pilha de LLM local.',
          '**Os preços mudam com as revisões de planos.** Cada número aqui foi lido na página do fornecedor na data da última atualização; confirme a tarifa e o nível atuais antes de assinar.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Melhor suporte a LLM local:** Cline — configurações de provedor para Ollama e LM Studio; a configuração do Ollama está documentada em poucos passos.',
          '**Editor refinado:** Cursor (agora Grok Build) — uma URL base da OpenAI personalizada precisa ser um endpoint HTTPS público, segundo uma resposta no fórum do Cursor.',
          '**Nuvem primeiro:** GitHub Copilot — os modelos locais no VS Code cobrem só o chat e o modo agente; as sugestões em linha continuam no serviço do Copilot.',
          '**Descontinuado:** Continue.dev — versão final em 19 de junho de 2026; último commit do repositório em 21 de julho de 2026.',
          '**Somente empresas:** Sourcegraph Cody — Free e Pro encerrados em 23 de julho de 2025.',
          '**Piso de hardware para LLM local:** cerca de 8 GB de VRAM para um modelo da classe 7–8B; a classe 24–27B pede 16 GB ou mais.',
          '**Código aberto:** Cline (Apache 2.0; o plugin da JetBrains não é de código aberto) e Continue.dev (Apache 2.0, somente leitura); Cursor, GitHub Copilot e Cody são de código fechado.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: 'Escolha da redação: Cline',
        highlight: true,
        content: '**Para desenvolvedores que querem uma ferramenta de programação com IA que rode com um LLM local e ainda seja mantida, o Cline é a escolha: é gratuito, de código aberto sob Apache 2.0 e se conecta ao Ollama e ao LM Studio.** Ele roda no VS Code, nas IDEs da JetBrains, em um aplicativo de desktop e na linha de comando, e você paga só ao seu provedor de modelos — nada quando o modelo roda na sua própria máquina. Se você quer um editor refinado e aceita pagar, o Cursor é a melhor escolha; se o seu código é público e você vive no ecossistema GitHub, o GitHub Copilot é o caminho mais simples. Escolha o Cline quando manter o código na sua máquina e não pagar assinatura forem ambas prioridades.',
        callouts: [
          {
            type: 'note',
            text: 'Esta escolha da redação reflete apenas a capacidade de LLM local, o estado de manutenção e o preço. A PromptQuorum não participa de nenhum programa de afiliados e os links abaixo não têm tags de afiliado — são links de referência simples que não geram comissão.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obter o Cline em cline.bot',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Como as cinco ferramentas de programação com IA se comparam em 2026',
        content: 'O suporte a LLM local, a cobertura de IDEs e o status de código aberto vêm da documentação publicada por cada fornecedor. Os preços foram lidos nas páginas dos fornecedores na data da última atualização e se referem ao nível individual padrão — os fornecedores revisam os planos, então confirme o valor atual na página de preços. O suporte a LLM local vai de configurações de provedor feitas para o Ollama (Cline) a um endpoint personalizado que precisa ser público (Cursor), a «traga seu próprio modelo» só para chat (GitHub Copilot) e a não confirmado (Cody).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Para ferramentas de programação com IA, se a ferramenta roda sobre um LLM local decide se o seu código permanece na sua máquina — verifique isso primeiro e depois compare qualidade de autocompletar e preço.',
          },
          {
            type: 'plain-terms',
            text: 'Toda ferramenta de programação com IA precisa de um modelo com o qual pensar. Algumas conseguem usar um modelo que roda no seu próprio equipamento, de modo que o seu código nunca sai do prédio. Outras só usam o modelo na nuvem do fornecedor, o que significa que o seu código é enviado. Decida qual das duas você precisa antes de comparar qualquer outra coisa.',
          },
        ],
        columns: ['Ferramenta', 'LLM local', 'Preço', 'Código aberto', 'IDEs', 'Ideal para'],
        rows: [
          {
            Ferramenta: '[Cline](https://cline.bot)',
            'LLM local': 'Ollama, LM Studio, compatível com OpenAI',
            'Preço': 'Grátis; você paga a inferência',
            'Código aberto': 'Sim — Apache 2.0 (plugin JetBrains fechado)',
            IDEs: 'VS Code, JetBrains, CLI, desktop',
            'Ideal para': 'Agente gratuito com modelo local',
          },
          {
            Ferramenta: '[Continue.dev](https://continue.dev)',
            'LLM local': 'Ollama e outros (sem atualizações)',
            'Preço': 'Grátis — descontinuado',
            'Código aberto': 'Sim — Apache 2.0, repo somente leitura',
            IDEs: 'VS Code, JetBrains, CLI',
            'Ideal para': 'Usuários atuais; sem correções',
          },
          {
            Ferramenta: '[Cursor (Grok Build)](https://cursor.com)',
            'LLM local': 'Endpoint personalizado, só HTTPS público',
            'Preço': 'A partir de US$ 8/mês (Plus); Premium US$ 30/mês',
            'Código aberto': 'Não — fechado',
            IDEs: 'App de desktop próprio e agente de terminal',
            'Ideal para': 'Experiência de editor refinada',
          },
          {
            Ferramenta: '[GitHub Copilot](https://github.com/features/copilot)',
            'LLM local': 'Só chat/agente do VS Code, via BYOK',
            'Preço': 'Free; Pro US$ 10/mês; Pro+ US$ 39/mês',
            'Código aberto': 'Não — fechado',
            IDEs: 'VS Code, Visual Studio, JetBrains, Eclipse, Xcode',
            'Ideal para': 'Integração com o ecossistema GitHub',
          },
          {
            Ferramenta: '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'LLM local': 'Não confirmado na documentação atual',
            'Preço': 'Só Enterprise (a partir de US$ 16 mil/ano)',
            'Código aberto': 'Não — repo público arquivado (1 ago 2025)',
            IDEs: 'Veja a documentação da Sourcegraph',
            'Ideal para': 'Empresas com contrato da Sourcegraph',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-pt.webp',
        imageCaption: 'Ferramentas de programação com IA comparadas -- suporte a LLM local e preço',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Qual ferramenta você deveria escolher?',
        content: '**O seu requisito de privacidade decide se um LLM local é obrigatório; o orçamento e o tamanho do time desempatam o resto.** Encontre a linha que corresponde à sua situação.',
        columns: ['Sua situação', 'Escolha esta'],
        rows: [
          {
            'Sua situação': 'Meu código é proprietário e precisa ficar na minha máquina',
            'Escolha esta': 'Cline + um LLM local',
          },
          {
            'Sua situação': 'Quero a melhor opção gratuita',
            'Escolha esta': 'Cline (você paga só a inferência)',
          },
          {
            'Sua situação': 'Quero um editor refinado e vou pagar por ele',
            'Escolha esta': 'Cursor / Grok Build (a partir de US$ 8/mês)',
          },
          {
            'Sua situação': 'Meu código é público e vivo no ecossistema GitHub',
            'Escolha esta': 'GitHub Copilot (Pro US$ 10/mês)',
          },
          {
            'Sua situação': 'Quero um modelo local para o chat no VS Code',
            'Escolha esta': 'GitHub Copilot BYOK ou Cline',
          },
          {
            'Sua situação': 'Não tenho hardware adequado para um LLM local',
            'Escolha esta': 'GitHub Copilot ou Cursor (modelos em nuvem)',
          },
          {
            'Sua situação': 'Eu usava o Continue.dev e preciso de uma ferramenta mantida',
            'Escolha esta': 'Cline — grátis, mesmo fluxo com Ollama',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-pt.webp',
        imageCaption: 'Qual Ferramenta de Codificação com IA Escolher? -- Atalho de decisão',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline: a opção gratuita e mantida para LLMs locais',
        content: '**O Cline é a escolha quando você quer um agente de programação com IA que rode com um LLM local e continue sendo desenvolvido ativamente.** É de código aberto sob Apache 2.0, existe como extensão do VS Code, plugin da JetBrains, aplicativo de desktop e CLI, e lista o Ollama e o LM Studio como provedores.',
        items: [
          '**Última atualização upstream:** o commit mais recente na branch main do GitHub é de 13 de dezembro de 2026 e a versão mais recente é a v4.1.28 de 26 de novembro de 2026 (lido na data da última atualização em [github.com/cline/cline](https://github.com/cline/cline)). O alerta de obsolescência está desligado.',
          '**Suporte a LLM local:** escolha o provedor Ollama, mantenha a URL base em `http://localhost:11434`, escolha um modelo e ative Use Compact Prompt — os passos estão no [guia do Ollama do Cline](https://docs.cline.bot/provider-config/ollama).',
          '**Preço:** a extensão é gratuita para desenvolvedores individuais; você paga só a inferência, que não custa nada rodando no seu próprio hardware ([cline.bot/pricing](https://cline.bot/pricing)).',
          '**Superfícies:** VS Code, IDEs da JetBrains, um aplicativo de desktop para macOS e Windows e uma CLI. O README diz que os plugins da JetBrains não são de código aberto.',
          '**Hardware:** a documentação do Cline recomenda modelos pequenos ou quantizados com 16–32 GB de RAM, e modelos e janelas de contexto maiores a partir de 64 GB.',
          '**Por que deixar o Cline de lado:** ele funciona como um agente que edita arquivos e executa comandos com a sua aprovação, não como uma ferramenta rápida de autocompletar em linha.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Escolha o modelo local no ranking atual de [Melhores LLMs locais para programar 2026](/pt/local-llms/best-local-llms-for-coding) e ajuste primeiro o tamanho à sua memória: um modelo da classe 7–8B para 8 GB, da classe 24–27B para 16 GB ou mais.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obter o Cline em cline.bot',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev: descontinuado',
        content: '**O Continue.dev foi a escolha local-first até junho de 2026; agora está descontinuado.** A página inicial diz que o Continue passou a fazer parte do Cursor, o README do repositório diz que ele não é mais mantido ativamente e é somente leitura, e a versão final foi a 2.0.0 de 19 de junho de 2026.',
        items: [
          '**Última atualização upstream:** o último commit na branch main do GitHub é de 21 de julho de 2026 (lido na data da última atualização em [github.com/continuedev/continue](https://github.com/continuedev/continue)). Os pushes posteriores não são mudanças de produto, então o alerta de obsolescência está ligado: sem atualização há mais de três meses.',
          '**O que ainda funciona:** o código Apache 2.0 continua público e a versão final existe como extensão do VS Code, CLI e plugin da JetBrains. As versões anteriores se conectavam ao Ollama, ao LM Studio e ao llama.cpp. Trate-o como software congelado.',
          '**O que falta:** não há correções de bugs, atualizações de segurança nem adaptação a mudanças de modelos ou APIs vindas do upstream.',
          '**Quem ainda deve usá-lo:** usuários atuais com uma configuração isolada da rede que aceitam software congelado; todos os demais devem começar pelo Cline.',
          '**Por que deixar o Continue.dev de lado:** uma ferramenta sem mantenedor é um risco para código de repositórios proprietários.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O Continue.dev não recebe nenhuma atualização desde 21 de julho de 2026. O README diz que o repositório não é mais mantido ativamente e é somente leitura, então ele pode estar sem manutenção — verifique antes de depender dele. O Cline (Apache 2.0, mantido ativamente) é a alternativa gratuita mais próxima.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Ver o status do Continue.dev em continue.dev',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor (Grok Build): um editor refinado',
        content: '**O Cursor é a escolha quando você quer a experiência de programação com IA refinada e aceita pagar (planos a partir de US$ 8/mês).** Em 30 de novembro de 2026, o Cursor anunciou que agora se chama Grok Build; segundo o anúncio, a experiência central do aplicativo não muda.',
        items: [
          '**Última atualização upstream:** o registro de mudanças do Cursor mostra a entrada mais recente em 7 de dezembro de 2026 (lido na data da última atualização em [cursor.com/changelog](https://cursor.com/changelog)). O alerta de obsolescência está desligado.',
          '**Preço:** a página de preços lista Free, Plus a US$ 8/mês (somente modelos do Grok Build), Premium a US$ 30/mês (4 vezes o uso do Plus, adiciona modelos de terceiros), Super a US$ 100/mês e Ultra a US$ 200/mês ([grok.com/pricing](https://grok.com/pricing)). Os modelos de terceiros são cobrados pelo preço de tabela da API do modelo. A documentação do Cursor classifica os planos anteriores Hobby, Pro, Pro+ e Ultra como planos legados que continuam para os clientes existentes.',
          '**Suporte a LLM local:** uma resposta no fórum do Cursor de 24 de maio de 2026 diz que Override OpenAI Base URL exige um endpoint HTTPS público porque as solicitações continuam passando pelos servidores do Cursor; assim, um modelo local do Ollama precisa de um túnel e o contexto do prompt ainda passa pelo Cursor ([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**Editor:** um aplicativo de desktop mais um agente de terminal; o anúncio descreve uma janela de Agents reescrita.',
          '**Ressalva de privacidade:** com modelos em nuvem, o contexto do código é enviado aos servidores do provedor; verifique as configurações de privacidade atuais antes de usá-lo com código proprietário.',
          '**Por que deixar o Cursor de lado:** se você precisa de um fluxo totalmente local e sem assinatura, o Cline é mais adequado; o Cursor é de código fechado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Para um fluxo estritamente local, sem desvio pela nuvem, use uma ferramenta que fale diretamente com o seu servidor local, como o Cline. A configuração de endpoint do Cursor serve para um modelo auto-hospedado que você alcance por HTTPS público, não para código que precisa ficar na sua máquina.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Ver o preço do Cursor em grok.com',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot: o padrão do ecossistema GitHub',
        content: '**O GitHub Copilot é a escolha quando o seu código é público ou já está no GitHub e você quer a opção em nuvem mais simples; o Pro custa US$ 10/mês.** O VS Code agora pode conectar um modelo local, mas só para o chat e o modo agente.',
        items: [
          '**Última atualização upstream:** o registro de mudanças do Copilot do GitHub mostra novas entradas em 15 de dezembro de 2026 (lido na data da última atualização em [github.blog/changelog](https://github.blog/changelog/?label=copilot)). O alerta de obsolescência está desligado.',
          '**Preço:** Free (US$ 0, 2.000 conclusões por mês), Pro (US$ 10/mês), Pro+ (US$ 39/mês) e Max (US$ 100/mês); Business e Enterprise são vendidos pela equipe de vendas do GitHub ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**Suporte a LLM local:** o VS Code documenta «traga seu próprio modelo» para modelos locais como o Ollama, mas diz que isso vale apenas para o chat e tarefas utilitárias e que não é possível conectar um modelo local às sugestões em linha ([documentação do VS Code](https://code.visualstudio.com/docs/agent-customization/model-providers)). A documentação também diz que o Local harness está obsoleto e será removido em fevereiro de 2027.',
          '**IDEs:** o GitHub lista Visual Studio Code, Visual Studio, IDEs da JetBrains, Eclipse e Xcode ([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**Privacidade:** a página de planos diz que o GitHub pode usar dados de interação do Copilot de assinantes Free, Pro e Pro+ para treinar modelos, e que os assinantes podem recusar a qualquer momento.',
          '**Por que deixar o GitHub Copilot de lado:** se as sugestões em linha precisam ser geradas localmente, o Copilot não consegue hoje; use o Cline para um agente local.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'As sugestões em linha do GitHub Copilot sempre usam o serviço do Copilot; o VS Code não documenta nenhuma opção local para elas. Para código proprietário, NDAs ou um setor regulado, revise os termos de dados do seu plano ou escolha uma ferramenta compatível com modelos locais.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Ver o preço do GitHub Copilot em github.com',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody: somente empresas',
        content: '**O Sourcegraph Cody não é mais uma opção para desenvolvedores individuais: a Sourcegraph deixou de oferecer o Cody Free e o Cody Pro em 23 de julho de 2025.** A página de preços agora lista um plano Enterprise com contrato anual mínimo de US$ 16 mil.',
        items: [
          '**Última atualização upstream:** não foi encontrada nenhuma versão de produto com data; o repositório público do Cody foi arquivado em 1º de agosto de 2025 e é somente leitura ([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). O cartão do diretório não tem data de atualização, então nenhum alerta de obsolescência é exibido.',
          '**Planos:** o registro de mudanças da Sourcegraph diz que o Cody Free e o Cody Pro deixaram de ser oferecidos a partir de 23 de julho de 2025 ([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**Preço:** a página de preços lista apenas Enterprise, com contrato anual mínimo de US$ 16 mil e créditos de IA que crescem com o tamanho da equipe ([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**Suporte a LLM local:** a documentação atual da Sourcegraph não confirma uma configuração com Ollama; trate o uso local como não confirmado e pergunte à Sourcegraph.',
          '**Por que escolher o Cody:** você já tem um contrato Sourcegraph Enterprise e precisa de contexto de todo o projeto e de logs de auditoria.',
          '**Por que deixar o Cody de lado:** desenvolvedores individuais e equipes pequenas não podem mais comprá-lo; o Cline ou o Cursor se encaixam melhor.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A Sourcegraph encerrou o Cody Free e o Cody Pro em 23 de julho de 2025, então os preços antigos do Cody para desenvolvedores individuais não valem mais.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Ver os preços da Sourcegraph em sourcegraph.com',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: 'Fluxograma de decisão: escolha sua ferramenta de programação com IA em quatro perguntas',
        content: '**Quatro perguntas, em ordem, levam a maioria dos desenvolvedores a uma única ferramenta.**',
        items: [
          '**1. O seu código precisa ficar na sua própria máquina?** Sim: você precisa de uma ferramenta que fale diretamente com um LLM local — siga para a pergunta 2. Não: uma ferramenta em nuvem serve — pule para a pergunta 3.',
          '**2. Você tem memória para um LLM local?** Sim: Cline (gratuito, mantido). Não: um LLM local não é possível — uma ferramenta em nuvem é a única opção.',
          '**3. Você quer um editor refinado ou a integração com o GitHub?** Editor refinado: Cursor / Grok Build. Integração com o GitHub: GitHub Copilot.',
          '**4. É uma equipe com contrato Sourcegraph Enterprise?** Sim: Sourcegraph Cody. Não: deixe o Cody de lado — ele não é vendido a pessoas físicas.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Escolha uma ferramenta de programação com IA decidindo primeiro se o código precisa ficar local, depois se você tem memória para um modelo local e por fim se importa mais o refinamento do editor ou a integração com o GitHub.',
          },
          {
            type: 'plain-terms',
            text: 'Comece pela regra rígida: o código precisa ficar na sua máquina? Se sim, você precisa de uma ferramenta que fale com um modelo local e de um computador com memória suficiente para rodá-lo. Se não, só resta decidir o quanto você quer de refinamento no editor e de integração com o GitHub.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: 'Onde se cadastrar e preços',
        content: '**Cadastre-se em cada ferramenta no site do próprio fornecedor e confira qual nível o preço anunciado cobre.** Os links abaixo vão direto a cada fornecedor; não têm tags de afiliado e não geram comissão.',
        items: [
          '**Cline:** instale em [cline.bot](https://cline.bot) — a extensão de código aberto é gratuita para desenvolvedores individuais; você paga ao seu provedor de modelos, ou nada com um modelo local.',
          '**Cursor (Grok Build):** veja [grok.com/pricing](https://grok.com/pricing) — Free, Plus a US$ 8/mês, Premium a US$ 30/mês, Super a US$ 100/mês e Ultra a US$ 200/mês.',
          '**GitHub Copilot:** veja [github.com/features/copilot/plans](https://github.com/features/copilot/plans) — Free, Pro a US$ 10/mês, Pro+ a US$ 39/mês e Max a US$ 100/mês.',
          '**Sourcegraph Cody:** veja [sourcegraph.com/pricing](https://sourcegraph.com/pricing) — somente Enterprise, com contrato anual mínimo de US$ 16 mil.',
          '**Continue.dev:** veja [continue.dev](https://www.continue.dev/) — descontinuado, não há nada para comprar.',
          '**Teste de graça primeiro:** o Cline, o plano Free do Cursor e o GitHub Copilot Free permitem testar com o seu fluxo de trabalho real antes de pagar.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Os preços das ferramentas para desenvolvedores mudam com as revisões de planos. Cada número deste guia foi lido na página do fornecedor na data da última atualização — abra a página de preços do fornecedor antes de assinar e confirme qual nível o preço cobre.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'Obter o Cline em cline.bot',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'Ver o preço do Cursor em grok.com',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'Ver o preço do GitHub Copilot em github.com',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'Ver os preços da Sourcegraph em sourcegraph.com',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao escolher uma ferramenta de programação com IA',
        items: [
          '**Classificar pela qualidade do autocompletar antes de verificar o suporte a LLM local.** Para código proprietário ou regulado, a capacidade de rodar localmente é o critério decisivo. Confirme isso primeiro e só depois compare a qualidade.',
          '**Recomendar o Continue.dev sem verificar o status.** Ele foi descontinuado e é somente leitura. Comece as configurações novas pelo Cline.',
          '**Supor que um endpoint personalizado no Cursor mantém o código local.** A configuração exige um endpoint HTTPS público e, segundo uma resposta no fórum do Cursor, as solicitações passam pelos servidores do Cursor. Use uma ferramenta que fale diretamente com o seu servidor local se o código precisar ficar na sua máquina.',
          '**Supor que o GitHub Copilot roda totalmente local.** O VS Code aceita um modelo local só para o chat e o modo agente; as sugestões em linha usam o serviço do Copilot.',
          '**Tentar rodar um LLM local com pouca memória.** Os modelos de programação locais pedem cerca de 8 GB para a classe 7–8B e 16 GB ou mais para a classe 24–27B. Escolha o modelo que o seu hardware realmente comporta.',
          '**Ancorar-se em um preço antigo ou no nível errado.** Os planos do Cursor mudaram com a renomeação para Grok Build, e o Cody Free e o Pro foram encerrados em 23 de julho de 2025. Confirme o valor atual na página de preços do fornecedor.',
          '**Escolher uma ferramenta corporativa para trabalho individual.** O Sourcegraph Cody só é vendido a empresas. Um desenvolvedor individual é mais bem atendido pelo Cline ou pelo Cursor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Cline — repositório do GitHub](https://github.com/cline/cline) — licença, superfícies compatíveis, lista de provedores, versão mais recente e commits.',
          '[Cline — Preços](https://cline.bot/pricing) — a extensão de código aberto é gratuita para desenvolvedores individuais.',
          '[Cline — Configuração do Ollama](https://docs.cline.bot/provider-config/ollama) — passos do provedor Ollama e orientação de hardware.',
          '[Continue — repositório do GitHub](https://github.com/continuedev/continue) — aviso de somente leitura, versão final 2.0.0, último commit.',
          '[Continue — Página inicial](https://continue.dev/) — «Continue has joined Cursor».',
          '[Cursor is now Grok Build — fórum do Cursor](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — anúncio da renomeação de 30 de novembro de 2026.',
          '[Preços do Grok](https://grok.com/pricing) — preços dos planos Free, Plus, Premium, Super e Ultra.',
          '[Models & Pricing — documentação do Grok Build](https://docs.grok.com/build/agents-window/models-and-pricing) — planos legados e cobrança de modelos de terceiros.',
          '[Fórum do Cursor — Ollama e a substituição da URL base da OpenAI](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — exigência de um endpoint HTTPS público.',
          '[GitHub Copilot — Planos](https://github.com/features/copilot/plans) — detalhes oficiais de planos, preços e uso de dados.',
          '[VS Code — Adicionar provedores de modelos e modelos locais](https://code.visualstudio.com/docs/agent-customization/model-providers) — alcance e limites de «traga seu próprio modelo».',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — IDEs compatíveis.',
          '[Sourcegraph — Mudanças nos planos do Cody](https://sourcegraph.com/changelog/cody-plan-changes) — fim do Cody Free e Pro em 23 de julho de 2025.',
          '[Sourcegraph — Preços](https://sourcegraph.com/pricing) — plano Enterprise e contrato mínimo.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é a melhor alternativa ao Continue.dev?',
            a: 'O Cline. Ele é gratuito, de código aberto sob Apache 2.0, ainda mantido e se conecta ao Ollama e ao LM Studio, então o fluxo local do Continue.dev se mantém. O Cline funciona como agente, e não como ferramenta de autocompletar em linha. O Continue.dev foi descontinuado: a versão final foi a 2.0.0 de 19 de junho de 2026 e o repositório é somente leitura.',
          },
          {
            q: 'Qual ferramenta de programação com IA tem o melhor suporte a LLM local?',
            a: 'O Cline. Ele lista o Ollama e o LM Studio como provedores e fala diretamente com o servidor local; os passos de configuração estão no guia do Ollama. É gratuito e de código aberto sob Apache 2.0, e você paga só a inferência, que não custa nada no seu próprio hardware.',
          },
          {
            q: 'Posso usar um LLM local com o Cursor?',
            a: 'Só por meio de um endpoint público. Uma resposta no fórum do Cursor de 24 de maio de 2026 diz que Override OpenAI Base URL exige um endpoint HTTPS público porque as solicitações continuam passando pelos servidores do Cursor; assim, um modelo local do Ollama precisa de um túnel como ngrok ou Cloudflare Tunnel. O contexto do prompt continua passando pelo Cursor, então não é uma configuração somente local.',
          },
          {
            q: 'O GitHub Copilot aceita LLMs locais?',
            a: 'Em parte. O VS Code aceita «traga seu próprio modelo» para modelos locais como o Ollama, mas só para o chat e tarefas utilitárias; segundo a documentação, não é possível conectar um modelo local às sugestões em linha. As sugestões em linha e outros recursos do Copilot continuam usando o serviço do Copilot.',
          },
          {
            q: 'O Continue.dev ainda é seguro de usar?',
            a: 'Ele ainda roda, mas foi descontinuado. A versão final foi a 2.0.0 de 19 de junho de 2026, o README do repositório diz que ele não é mais mantido ativamente e é somente leitura, e o último commit é de 21 de julho de 2026. Você não recebe correções de bugs nem atualizações de segurança, então comece as configurações novas pelo Cline.',
          },
          {
            q: 'De que hardware preciso para rodar um LLM local de programação?',
            a: 'Cerca de 8 GB de VRAM ou memória para um modelo da classe 7–8B e 16 GB ou mais para um da classe 24–27B. A documentação do Cline recomenda modelos pequenos ou quantizados com 16–32 GB de RAM e modelos maiores a partir de 64 GB. Com memória insuficiente, uma ferramenta em nuvem é a opção prática.',
          },
          {
            q: 'Qual modelo local é o melhor para autocompletar código?',
            a: 'Um modelo pequeno com suporte a fill-in-the-middle costuma superar um grande, porque o autocompletar precisa de baixa latência. Entre as ferramentas daqui, o VS Code não documenta nenhuma opção local para as sugestões em linha do Copilot, e o Cline é um agente, não uma ferramenta de autocompletar. Para escolher modelos por tamanho de memória, veja o ranking de modelos de programação em Leitura relacionada.',
          },
          {
            q: 'O Sourcegraph Cody ainda está disponível?',
            a: 'Só para empresas. A Sourcegraph deixou de oferecer o Cody Free e o Cody Pro em 23 de julho de 2025, e a página de preços lista um plano Enterprise com contrato anual mínimo de US$ 16 mil. Desenvolvedores individuais devem escolher outra ferramenta.',
          },
          {
            q: 'Cursor ou Cline: qual devo escolher?',
            a: 'Escolha o Cline se a prioridade for um fluxo local-first gratuito e mantido. Escolha o Cursor (agora Grok Build) se quiser um editor refinado e aceitar uma assinatura a partir de US$ 8/mês; o Premium a US$ 30/mês adiciona modelos de terceiros cobrados pelo preço de tabela da API. O endpoint personalizado do Cursor precisa ser público, então o Cline é a escolha local mais previsível.',
          },
          {
            q: 'Quando uma ferramenta de programação com IA em nuvem é a melhor escolha?',
            a: 'Quando o seu código é público e a privacidade não é uma restrição, quando você não tem memória para um modelo local ou quando a rapidez de configuração importa mais que a localidade — uma ferramenta em nuvem fica produtiva em minutos. Os melhores modelos de programação em nuvem também superam as opções locais em problemas difíceis. Nesse caso, o GitHub Copilot ou o Cursor com modelos em nuvem é a escolha prática.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Compare assistentes de programação com IA por suporte a LLM local](/pt/local-llms/best-ai-coding-assistant-local-llm) — a comparação mais profunda de recursos e configuração por trás deste guia.',
          '[Escolha um LLM local para programar](/pt/local-llms/best-local-llms-for-coding) — quais modelos atuais são mais fortes na geração de código, por tamanho de memória.',
          '[Continue.dev vs Cline vs Aider](/pt/power-local-llm/continue-dev-vs-cline-vs-aider-local) — autocompletar, loop de agente e fluxo nativo de Git comparados em um modelo local.',
          '[Análise do Cline](/pt/power-local-llm/cline-review) — a análise completa da escolha da redação.',
          '[Análise do modo local do Cursor](/pt/power-local-llm/cursor-local-mode-review) — como o Cursor se comporta com um modelo local.',
          '[Análise do Sourcegraph Cody](/pt/power-local-llm/sourcegraph-cody-review) — o que o Cody oferece após as mudanças de planos.',
          '[Configure seu primeiro LLM local com o Ollama](/pt/local-llms/run-first-local-llm) — a instalação passo a passo do Ollama à qual o Cline se conecta.',
          '[Escolha uma GPU para rodar modelos de programação locais](/pt/local-llms/best-gpus-for-local-llms) — requisitos de VRAM para modelos de programação locais.',
          '[Melhor assistente de programação com IA agêntico 2026: Cursor vs Windsurf vs Copilot vs Cline](/pt/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- uma comparação separada focada no modo agente e nos preços, cobrindo Windsurf e Cline.',
          '[Melhores programas de afiliados para desenvolvedores de IA: ganhe enquanto constrói (2026)](/pt/power-local-llm/best-affiliate-tools-ai-developers-2026) -- gere renda passiva recomendando ferramentas de IA que seus leitores já precisam',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'أفضل أدوات البرمجة بالذكاء الاصطناعي 2026: Cline وCursor وCopilot',
    seoTitle: 'بديل Continue.dev في 2026: Cline وCursor وCopilot',
    intro: 'تُصنّف معظم مقارنات أدوات البرمجة بالذكاء الاصطناعي الأدوات حسب جودة الإكمال التلقائي، وتغفل السؤال الذي يحسم الشراء عند كثير من المطوّرين: هل تعمل الأداة مع نموذج LLM محلي، أم ترسل شيفرتك إلى خادم طرف ثالث؟ بالنسبة إلى الشيفرة الملكية أو العمل الخاضع لاتفاقيات السرّية أو القطاعات المنظَّمة، تُعيد هذه الإجابة وحدها ترتيب القائمة كلها. يقارن هذا الدليل خمس أدوات — Cline وContinue.dev وCursor وGitHub Copilot وSourcegraph Cody — وفق المعايير التي تحسم الاختيار فعلًا: دعم LLM المحلي، والسعر، وتغطية بيئات التطوير، ووجهة شيفرتك. تغيّرت أداتان من الخمس هذا العام: توقّف Continue.dev، وأُعيدت تسمية Cursor إلى Grok Build. قُرئت الأسعار من صفحات المزوّدين في تاريخ آخر تحديث؛ وتتغيّر الخطط، فتأكّد من السعر الحالي قبل الاشتراك.',
    metaDescription: 'توقّف Continue.dev. قارن Cline وCursor (Grok Build) وGitHub Copilot وSourcegraph Cody في دعم LLM المحلي والسعر وبيئات التطوير، مع نصائح Ollama.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-ar.webp',
    twitterDescription: 'Cline وContinue.dev وCursor وGitHub Copilot وSourcegraph Cody — خمس أدوات برمجة بالذكاء الاصطناعي مقارنة بالقاعدة التي تتجاهلها معظم التصنيفات: هل تعمل مع LLM محلي؟',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'مطوّرون يختارون أداة برمجة بالذكاء الاصطناعي ويريدون معرفة أيّها يعمل مع LLM محلي وكم تكلّف كل أداة. يُفترض الإلمام بـ VS Code أو بيئات JetBrains وبـ Ollama، دون الحاجة إلى معرفة منتجات بعينها.',
    readTime: '14 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'أدوات البرمجة بالذكاء الاصطناعي',
    targetKeywords: [
      'أفضل أدوات البرمجة بالذكاء الاصطناعي 2026',
      'بديل continue.dev',
      'continue cursor',
      'استخدام llm محلي مع cursor',
      'github copilot مقابل cursor',
    ],
    leadAnswerBlock: '**Cline هي الخيار لأداة برمجة بالذكاء الاصطناعي مجانية وما زالت مُصانة وتعمل مع LLM محلي: فهي مفتوحة المصدر (Apache 2.0) وتتصل بـ Ollama وLM Studio، ولا تدفع إلا تكلفة استدلال النموذج — ولا شيء حين يعمل النموذج على جهازك.** أما Continue.dev، الخيار المحلي أولًا سابقًا، فقد توقّف: مستودعه للقراءة فقط بعد الإصدار النهائي 2.0.0 في 19 يونيو 2026، وتذكر صفحته الرئيسية أن Continue انضم إلى Cursor. أُعيدت تسمية Cursor إلى Grok Build في 30 نوفمبر 2026؛ وتبدأ خططه من 8 دولارات شهريًا (Plus، نماذج Grok Build فقط) و30 دولارًا شهريًا (Premium، يضيف نماذج الأطراف الثالثة بسعر القائمة لواجهة API). تكلّف GitHub Copilot Pro عشرة دولارات شهريًا، ويمكن لـ VS Code تشغيل نموذج محلي للدردشة ووضع الوكيل، لكن ليس للاقتراحات المضمّنة. وأنهت Sourcegraph خطتَي Cody Free وPro في 23 يوليو 2025.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل أداة برمجة بالذكاء الاصطناعي في 2026؟',
        answer: 'للعمل المحلي أولًا، Cline: مجانية ومفتوحة المصدر ومتصلة بـ Ollama وLM Studio. أما Cursor (وهي الآن Grok Build) فهي محرر مصقول بدءًا من 8 دولارات شهريًا، لكن إعداد النموذج المخصص فيها يتطلب نقطة HTTPS متاحة للعامة، فليست إعدادًا محليًا خالصًا. تكلّف GitHub Copilot Pro عشرة دولارات شهريًا ولا تشغّل نموذجًا محليًا إلا في الدردشة ووضع الوكيل داخل VS Code. توقّف Continue.dev، وتُباع Sourcegraph Cody للمؤسسات فقط.',
        bullets: [
          'الأفضل لـ LLM المحلي: Cline — مجانية، Apache 2.0، تدعم Ollama وLM Studio',
          'محرر مصقول: Cursor (الآن Grok Build)، بدءًا من 8 دولارات شهريًا',
          'الخيار الافتراضي لمنظومة GitHub: GitHub Copilot، Pro بعشرة دولارات شهريًا، السحابة أولًا',
          'متوقّف: Continue.dev (الإصدار النهائي في 19 يونيو 2026)',
          'للمؤسسات فقط: Sourcegraph Cody (انتهت Free وPro في 23 يوليو 2025)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'حقائق سريعة',
        anchor: '#quick-facts',
      },
      {
        label: 'اختيار التحرير',
        anchor: '#editors-choice',
      },
      {
        label: 'جدول مقارنة الأدوات',
        anchor: '#comparison-table',
      },
      {
        label: 'أي أداة يجب أن تختار؟',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: 'مخطط القرار',
        anchor: '#decision-flowchart',
      },
      {
        label: 'أين تسجّل والأسعار',
        anchor: '#where-to-buy',
      },
      {
        label: 'أخطاء شائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**لم يتلقَّ Continue.dev أي تحديث منذ 21 يوليو 2026، وقد توقّف.** الإصدار النهائي هو 2.0.0 في 19 يونيو 2026، والمستودع للقراءة فقط، وتذكر الصفحة الرئيسية أن Continue انضم إلى Cursor — فقد لا يكون مُصانًا، فتحقق قبل الاعتماد عليه. Cline هي البديل المجاني مفتوح المصدر والمُصان.',
          '**دعم LLM المحلي هو المعيار الحاسم للعمل الحسّاس خصوصيةً.** إذا كانت شيفرتك ملكية أو خاضعة لاتفاقية سرّية أو منظَّمة، فالسؤال ليس جودة الإكمال التلقائي، بل هل تستطيع الأداة العمل مع LLM محلي لتبقى الشيفرة على جهازك.',
          '**الأفضل لـ LLM المحلي: Cline** — مجانية ومفتوحة المصدر (Apache 2.0)، وتتصل بـ Ollama وLM Studio وأي نقطة متوافقة مع OpenAI، ولا تدفع إلا تكلفة الاستدلال. أحدث إصدار هو v4.1.28 (26 نوفمبر 2026).',
          '**محرر مصقول: Cursor، وهي الآن Grok Build** — تبدأ الخطط من 8 دولارات شهريًا (Plus، نماذج Grok Build فقط) و30 دولارًا شهريًا (Premium، يضيف نماذج الأطراف الثالثة بسعر القائمة لواجهة API). يجب أن تكون نقطة النموذج المخصص متاحة للعامة عبر HTTPS، فليست إعدادًا محليًا خالصًا.',
          '**الخيار الافتراضي لمنظومة GitHub: GitHub Copilot** — تكلفة Pro عشرة دولارات شهريًا. يمكن لـ VS Code استخدام نموذج محلي عبر «أحضر نموذجك الخاص» للدردشة ووضع الوكيل، لكن ليس للاقتراحات المضمّنة.',
          '**Sourcegraph Cody للمؤسسات فقط.** انتهت خطتا Cody Free وPro في 23 يوليو 2025، ولا تعرض Sourcegraph إلا خطة Enterprise بحد أدنى لعقد سنوي قدره 16 ألف دولار، فعلى المطوّرين الأفراد البحث عن بديل.',
          '**يحتاج LLM المحلي إلى وحدة GPU أو ذاكرة كافية.** تطلب نماذج البرمجة المحلية نحو 8 GB من VRAM لفئة 7–8B و16 GB أو أكثر لفئة 24–27B. وبلا عتاد مناسب، تكون الأداة السحابية الخيار الوحيد.',
          '**ما زالت الأدوات السحابية تتفوق في الجودة الخام وسرعة الإعداد.** تتقدم أفضل نماذج البرمجة السحابية على الخيارات المحلية في المسائل الصعبة، وتصبح الأداة السحابية منتجة في دقائق، مقابل إعداد أطول لمنظومة LLM محلية.',
          '**تتغيّر الأسعار مع مراجعات الخطط.** قُرئ كل رقم هنا من صفحة المزوّد في تاريخ آخر تحديث؛ فتأكّد من السعر والفئة الحاليين قبل الاشتراك.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**أفضل دعم لـ LLM المحلي:** Cline — إعدادات مزوّد لـ Ollama وLM Studio؛ وإعداد Ollama موثّق في خطوات قليلة.',
          '**محرر مصقول:** Cursor (الآن Grok Build) — يجب أن يكون عنوان OpenAI الأساسي المخصص نقطة HTTPS عامة، بحسب ردّ في منتدى Cursor.',
          '**السحابة أولًا:** GitHub Copilot — تغطي النماذج المحلية في VS Code الدردشة ووضع الوكيل فقط؛ وتبقى الاقتراحات المضمّنة على خدمة Copilot.',
          '**متوقّف:** Continue.dev — الإصدار النهائي في 19 يونيو 2026؛ وآخر إيداع في المستودع في 21 يوليو 2026.',
          '**للمؤسسات فقط:** Sourcegraph Cody — انتهت Free وPro في 23 يوليو 2025.',
          '**الحد الأدنى للعتاد لـ LLM المحلي:** نحو 8 GB من VRAM لنموذج من فئة 7–8B؛ وتطلب فئة 24–27B ما لا يقل عن 16 GB.',
          '**مفتوحة المصدر:** Cline (Apache 2.0؛ ومكوّنها لـ JetBrains ليس مفتوح المصدر) وContinue.dev (Apache 2.0، للقراءة فقط)؛ أما Cursor وGitHub Copilot وCody فمغلقة المصدر.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: 'اختيار التحرير: Cline',
        highlight: true,
        content: '**للمطوّرين الذين يريدون أداة برمجة بالذكاء الاصطناعي تعمل مع LLM محلي وما زالت مُصانة، Cline هي الخيار — فهي مجانية ومفتوحة المصدر بترخيص Apache 2.0 وتتصل بـ Ollama وLM Studio.** تعمل في VS Code وبيئات JetBrains وتطبيق سطح المكتب وسطر الأوامر، ولا تدفع إلا لمزوّد النموذج — ولا شيء حين يعمل النموذج على جهازك. إن أردت محرر مصقول وكنت مستعدًا للدفع، فـ Cursor هي الأفضل؛ وإن كانت شيفرتك عامة وتعيش في منظومة GitHub، فـ GitHub Copilot أبسط الطرق. اختر Cline حين تكون إبقاء الشيفرة على جهازك وعدم دفع اشتراك أولويتين معًا.',
        callouts: [
          {
            type: 'note',
            text: 'يعكس هذا الاختيار قدرة LLM المحلي وحالة الصيانة والسعر فقط. لا تشارك PromptQuorum في أي برنامج تسويق بالعمولة، والروابط أدناه لا تحمل وسوم عمولة — إنها روابط مرجعية عادية لا تدرّ أي عمولة.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'احصل على Cline من cline.bot',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'كيف تتقارن أدوات البرمجة بالذكاء الاصطناعي الخمس في 2026',
        content: 'تؤخذ دعم LLM المحلي وتغطية بيئات التطوير وحالة المصدر المفتوح من الوثائق التي ينشرها كل مزوّد. قُرئت الأسعار من صفحات المزوّدين في تاريخ آخر تحديث وهي للفئة الفردية القياسية — ويراجع المزوّدون الخطط، فتأكّد من الرقم الحالي في صفحة الأسعار. يتراوح دعم LLM المحلي بين إعدادات مزوّد مصمّمة لـ Ollama (Cline)، ونقطة مخصصة يجب أن تكون عامة (Cursor)، و«أحضر نموذجك الخاص» للدردشة فقط (GitHub Copilot)، وغير مؤكّد (Cody).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'بالنسبة لأدوات البرمجة بالذكاء الاصطناعي، ما إذا كانت الأداة تعمل على نموذج لغوي محلي يحدد ما إذا كان كودك يبقى في جهازك — تحقق من ذلك أولاً ثم قارن جودة الإكمال التلقائي والسعر.',
          },
          {
            type: 'plain-terms',
            text: 'كل أداة برمجة بالذكاء الاصطناعي تحتاج إلى نموذج للتفكير. بعضها يستطيع استخدام نموذج يعمل على جهازك الخاص، مما يعني أن كودك لا يغادر المبنى. وبعضها يستخدم فقط النموذج السحابي للمورّد، مما يعني إرسال كودك. قرر أيهما تحتاج قبل مقارنة أي شيء آخر.',
          },
        ],
        columns: ['الأداة', 'LLM المحلي', 'السعر', 'مفتوحة المصدر', 'بيئات التطوير', 'الأنسب لـ'],
        rows: [
          {
            'الأداة': '[Cline](https://cline.bot)',
            'LLM المحلي': 'Ollama وLM Studio ومتوافق مع OpenAI',
            'السعر': 'مجانية؛ تدفع الاستدلال',
            'مفتوحة المصدر': 'نعم — Apache 2.0 (مكوّن JetBrains مغلق)',
            'بيئات التطوير': 'VS Code وJetBrains وCLI وسطح المكتب',
            'الأنسب لـ': 'وكيل مجاني مع نموذج محلي',
          },
          {
            'الأداة': '[Continue.dev](https://continue.dev)',
            'LLM المحلي': 'Ollama وغيره (دون تحديثات)',
            'السعر': 'مجانية — متوقّفة',
            'مفتوحة المصدر': 'نعم — Apache 2.0، المستودع للقراءة فقط',
            'بيئات التطوير': 'VS Code وJetBrains وCLI',
            'الأنسب لـ': 'المستخدمون الحاليون؛ دون إصلاحات',
          },
          {
            'الأداة': '[Cursor (Grok Build)](https://cursor.com)',
            'LLM المحلي': 'نقطة مخصصة، HTTPS عام فقط',
            'السعر': 'من 8 دولارات شهريًا (Plus)؛ Premium بـ30',
            'مفتوحة المصدر': 'لا — مغلقة',
            'بيئات التطوير': 'تطبيق سطح مكتب خاص ووكيل طرفية',
            'الأنسب لـ': 'تجربة محرر مصقولة',
          },
          {
            'الأداة': '[GitHub Copilot](https://github.com/features/copilot)',
            'LLM المحلي': 'دردشة/وكيل VS Code فقط، عبر BYOK',
            'السعر': 'Free؛ Pro بـ10 دولارات؛ Pro+ بـ39',
            'مفتوحة المصدر': 'لا — مغلقة',
            'بيئات التطوير': 'VS Code وVisual Studio وJetBrains وEclipse وXcode',
            'الأنسب لـ': 'التكامل مع منظومة GitHub',
          },
          {
            'الأداة': '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            'LLM المحلي': 'غير مؤكّد في الوثائق الحالية',
            'السعر': 'Enterprise فقط (من 16 ألف دولار سنويًا)',
            'مفتوحة المصدر': 'لا — المستودع العام مؤرشف (1 أغسطس 2025)',
            'بيئات التطوير': 'راجع وثائق Sourcegraph',
            'الأنسب لـ': 'مؤسسات لديها عقد مع Sourcegraph',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-ar.webp',
        imageCaption: 'أدوات البرمجة بالذكاء الاصطناعي مقارنة -- دعم LLM المحلي والسعر',
      },
      whichTool: {
        id: 'which-tool',
        title: 'أي أداة يجب أن تختار؟',
        content: '**متطلب الخصوصية يحدد ما إذا كان النموذج المحلي إلزامياً؛ الميزانية وحجم الفريق يفصلان بعد ذلك.** ابحث عن السطر الذي يناسب وضعك.',
        columns: ['وضعك', 'اختر هذا'],
        rows: [
          {
            'وضعك': 'شيفرتي ملكية ويجب أن تبقى على جهازي',
            'اختر هذا': 'Cline + LLM محلي',
          },
          {
            'وضعك': 'أريد أفضل خيار مجاني',
            'اختر هذا': 'Cline (تدفع الاستدلال فقط)',
          },
          {
            'وضعك': 'أريد محرر مصقول وسأدفع مقابله',
            'اختر هذا': 'Cursor / Grok Build (من 8 دولارات شهريًا)',
          },
          {
            'وضعك': 'شيفرتي عامة وأعيش في منظومة GitHub',
            'اختر هذا': 'GitHub Copilot (Pro بعشرة دولارات شهريًا)',
          },
          {
            'وضعك': 'أريد نموذجًا محليًا للدردشة داخل VS Code',
            'اختر هذا': 'GitHub Copilot BYOK أو Cline',
          },
          {
            'وضعك': 'ليس لدي عتاد مناسب لتشغيل LLM محلي',
            'اختر هذا': 'GitHub Copilot أو Cursor (نماذج سحابية)',
          },
          {
            'وضعك': 'كنت أستخدم Continue.dev وأحتاج أداة مُصانة',
            'اختر هذا': 'Cline — مجانية، بسير عمل Ollama نفسه',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-ar.webp',
        imageCaption: 'أي أداة برمجة بالذكاء الاصطناعي تختار؟ -- اختصار القرار',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline: الخيار المجاني المُصان لـ LLM المحلي',
        content: '**Cline هي الخيار حين تريد وكيل برمجة بالذكاء الاصطناعي يعمل مع LLM محلي وما زال قيد التطوير النشط.** وهي مفتوحة المصدر بترخيص Apache 2.0، وتتوفر كإضافة لـ VS Code ومكوّن لـ JetBrains وتطبيق لسطح المكتب وأداة سطر أوامر، وتُدرج Ollama وLM Studio ضمن مزوّديها.',
        items: [
          '**آخر تحديث في المصدر:** أحدث إيداع على فرع main في GitHub بتاريخ 13 ديسمبر 2026، وأحدث إصدار هو v4.1.28 في 26 نوفمبر 2026 (قُرئ في تاريخ آخر تحديث من [github.com/cline/cline](https://github.com/cline/cline)). تحذير القِدَم متوقّف.',
          '**دعم LLM المحلي:** اختر مزوّد Ollama، وأبقِ العنوان الأساسي `http://localhost:11434`، واختر نموذجًا، وفعّل Use Compact Prompt — الخطوات في [دليل Ollama من Cline](https://docs.cline.bot/provider-config/ollama).',
          '**السعر:** الإضافة مجانية للمطوّرين الأفراد؛ ولا تدفع إلا الاستدلال، ولا يكلّف شيئًا على عتادك ([cline.bot/pricing](https://cline.bot/pricing)).',
          '**الواجهات:** VS Code وبيئات JetBrains وتطبيق سطح مكتب لنظامي macOS وWindows وسطر أوامر. ويذكر README أن مكوّنات JetBrains ليست مفتوحة المصدر.',
          '**العتاد:** توصي وثائق Cline بنماذج صغيرة أو مضغوطة مع 16–32 GB من RAM، ونماذج ونوافذ سياق أكبر بدءًا من 64 GB.',
          '**لماذا قد تتجاوز Cline:** تعمل كوكيل يعدّل الملفات وينفّذ الأوامر بموافقتك، لا كأداة إكمال تلقائي مضمّن سريعة.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'اختر النموذج المحلي من التصنيف الحالي في [أفضل نماذج LLM المحلية للبرمجة 2026](/ar/local-llms/best-local-llms-for-coding) وطابق حجمه أولًا مع ذاكرتك: فئة 7–8B لذاكرة 8 GB، وفئة 24–27B لذاكرة 16 GB أو أكثر.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'احصل على Cline من cline.bot',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev: متوقّف',
        content: '**كان Continue.dev الخيار المحلي أولًا حتى يونيو 2026؛ وهو الآن متوقّف.** تذكر صفحته الرئيسية أن Continue انضم إلى Cursor، ويقول README المستودع إنه لم يعد يُصان بنشاط وإنه للقراءة فقط، وكان الإصدار النهائي 2.0.0 في 19 يونيو 2026.',
        items: [
          '**آخر تحديث في المصدر:** آخر إيداع على فرع main في GitHub بتاريخ 21 يوليو 2026 (قُرئ في تاريخ آخر تحديث من [github.com/continuedev/continue](https://github.com/continuedev/continue)). لا تُعدّ عمليات الدفع اللاحقة تغييرات في المنتج، لذا تحذير القِدَم مفعّل: لا تحديث منذ أكثر من ثلاثة أشهر.',
          '**ما زال يعمل:** تبقى شيفرة Apache 2.0 عامة، ويتوفر الإصدار النهائي كإضافة لـ VS Code وأداة سطر أوامر ومكوّن لـ JetBrains. وكانت الإصدارات السابقة تتصل بـ Ollama وLM Studio وllama.cpp. تعامل معه كبرنامج مجمّد.',
          '**ما ينقصه:** لا إصلاحات للأخطاء، ولا تحديثات أمنية، ولا مواكبة لتغيّرات النماذج أو واجهات API من المصدر.',
          '**من يمكنه الاستمرار في استخدامه:** المستخدمون الحاليون ببيئة معزولة عن الشبكة ممن يقبلون برنامجًا مجمّدًا؛ وعلى الجميع البدء بـ Cline.',
          '**لماذا تتجاوز Continue.dev:** أداة بلا مُصين خطر على شيفرة المستودعات الملكية.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لم يتلقَّ Continue.dev أي تحديث منذ 21 يوليو 2026. يقول README إن المستودع لم يعد يُصان بنشاط وإنه للقراءة فقط، فقد لا يكون مُصانًا — تحقق قبل الاعتماد عليه. Cline (Apache 2.0، مُصانة بنشاط) هي أقرب بديل مجاني.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'اطّلع على حالة Continue.dev على continue.dev',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor (Grok Build): محرر مصقول',
        content: '**Cursor هي الخيار حين تريد تجربة برمجة بالذكاء الاصطناعي مصقولة وتقبل الدفع (الخطط من 8 دولارات شهريًا).** في 30 نوفمبر 2026 أعلنت Cursor أنها أصبحت Grok Build؛ ويذكر الإعلان أن التجربة الأساسية للتطبيق لم تتغيّر.',
        items: [
          '**آخر تحديث في المصدر:** يعرض سجل تغييرات Cursor أحدث إدخال بتاريخ 7 ديسمبر 2026 (قُرئ في تاريخ آخر تحديث من [cursor.com/changelog](https://cursor.com/changelog)). تحذير القِدَم متوقّف.',
          '**السعر:** تعرض صفحة الأسعار Free وPlus بـ8 دولارات شهريًا (نماذج Grok Build فقط) وPremium بـ30 دولارًا شهريًا (أربعة أضعاف استخدام Plus، ويضيف نماذج الأطراف الثالثة) وSuper بـ100 دولار شهريًا وUltra بـ200 دولار شهريًا ([grok.com/pricing](https://grok.com/pricing)). تُحتسب نماذج الأطراف الثالثة بسعر القائمة لواجهة API الخاصة بالنموذج. وتصنّف وثائق Cursor خطط Hobby وPro وPro+ وUltra القديمة خططًا قديمة تستمر للعملاء الحاليين.',
          '**دعم LLM المحلي:** يذكر ردّ في منتدى Cursor بتاريخ 24 مايو 2026 أن Override OpenAI Base URL يتطلب نقطة HTTPS عامة لأن الطلبات ما زالت تمر عبر خوادم Cursor؛ فيحتاج نموذج Ollama المحلي إلى نفق، ويمر سياق الطلب عبر Cursor أيضًا ([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**المحرر:** تطبيق لسطح المكتب مع وكيل طرفية؛ ويصف الإعلان نافذة Agents أُعيدت كتابتها.',
          '**تنبيه الخصوصية:** مع النماذج السحابية يُرسل سياق الشيفرة إلى خوادم المزوّد؛ فراجع إعدادات الخصوصية الحالية قبل استخدامه مع شيفرة ملكية.',
          '**لماذا تتجاوز Cursor:** إن احتجت سير عمل محليًا بالكامل ودون اشتراك، فـ Cline أنسب؛ وCursor مغلقة المصدر.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لسير عمل محلي صارم دون التفاف عبر السحابة، استخدم أداة تتحدث مباشرة مع خادمك المحلي مثل Cline. إعداد النقطة في Cursor مناسب لنموذج مستضاف ذاتيًا يمكنك الوصول إليه عبر HTTPS عام، لا لشيفرة يجب أن تبقى على جهازك.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'تحقق من سعر Cursor على grok.com',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot: الخيار الافتراضي لمنظومة GitHub',
        content: '**GitHub Copilot هو الخيار حين تكون شيفرتك عامة أو موجودة أصلًا على GitHub وتريد أبسط خيار سحابي؛ تكلّف Pro عشرة دولارات شهريًا.** ويمكن لـ VS Code الآن ربط نموذج محلي، لكن للدردشة ووضع الوكيل فقط.',
        items: [
          '**آخر تحديث في المصدر:** يعرض سجل تغييرات Copilot على GitHub إدخالات جديدة بتاريخ 15 ديسمبر 2026 (قُرئ في تاريخ آخر تحديث من [github.blog/changelog](https://github.blog/changelog/?label=copilot)). تحذير القِدَم متوقّف.',
          '**السعر:** Free (صفر دولار، 2,000 إكمال شهريًا) وPro (10 دولارات شهريًا) وPro+ (39 دولارًا شهريًا) وMax (100 دولار شهريًا)؛ وتُباع Business وEnterprise عبر مبيعات GitHub ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**دعم LLM المحلي:** توثّق VS Code خيار «أحضر نموذجك الخاص» للنماذج المحلية مثل Ollama، لكنها تذكر أنه ينطبق على الدردشة والمهام المساعدة فقط، وأنه لا يمكن ربط نموذج محلي بالاقتراحات المضمّنة ([وثائق VS Code](https://code.visualstudio.com/docs/agent-customization/model-providers)). وتضيف الوثائق أن Local harness مهمل وسيُزال في فبراير 2027.',
          '**بيئات التطوير:** تُدرج GitHub كلًّا من Visual Studio Code وVisual Studio وبيئات JetBrains وEclipse وXcode ([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**الخصوصية:** تذكر صفحة الخطط أن GitHub قد تستخدم بيانات تفاعل Copilot لمشتركي Free وPro وPro+ في تدريب النماذج، وأن للمشتركين الانسحاب في أي وقت.',
          '**لماذا تتجاوز GitHub Copilot:** إن كان لا بد من توليد الاقتراحات المضمّنة محليًا، فلا تستطيع Copilot ذلك اليوم؛ استخدم Cline كوكيل محلي.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تستخدم الاقتراحات المضمّنة في GitHub Copilot خدمة Copilot دائمًا؛ ولا توثّق VS Code خيارًا محليًا لها. للشيفرة الملكية أو اتفاقيات السرّية أو القطاعات المنظَّمة، راجع شروط البيانات في خطتك أو اختر أداة تدعم النماذج المحلية.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'تحقق من سعر GitHub Copilot على github.com',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody: للمؤسسات فقط',
        content: '**لم تعد Sourcegraph Cody خيارًا للمطوّرين الأفراد: فقد توقفت Sourcegraph عن تقديم Cody Free وCody Pro في 23 يوليو 2025.** وتعرض صفحة أسعارها الآن خطة Enterprise بحد أدنى لعقد سنوي قدره 16 ألف دولار.',
        items: [
          '**آخر تحديث في المصدر:** لم يُعثر على إصدار منتج مؤرَّخ؛ وأُرشف مستودع Cody العام في 1 أغسطس 2025 وهو للقراءة فقط ([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). ليس لبطاقة الدليل تاريخ تحديث، فلا يظهر تحذير قِدَم.',
          '**الخطط:** يذكر سجل تغييرات Sourcegraph أن Cody Free وCody Pro لم تعودا متاحتين منذ 23 يوليو 2025 ([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**السعر:** لا تعرض صفحة الأسعار إلا Enterprise، بحد أدنى لعقد سنوي قدره 16 ألف دولار ورصيد ذكاء اصطناعي يزيد بحجم الفريق ([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**دعم LLM المحلي:** لا تؤكد وثائق Sourcegraph الحالية إعدادًا مع Ollama؛ فاعتبر الاستخدام المحلي غير مؤكّد واسأل Sourcegraph.',
          '**لماذا تختار Cody:** لديك عقد Sourcegraph Enterprise وتحتاج سياق المشروع كله وسجلات التدقيق.',
          '**لماذا تتجاوز Cody:** لم يعد بإمكان المطوّرين الأفراد والفرق الصغيرة شراؤها؛ وCline أو Cursor أنسب.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'أنهت Sourcegraph خطتي Cody Free وCody Pro في 23 يوليو 2025، فلم تعد أسعار Cody السابقة للمطوّرين الأفراد سارية.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'تحقق من أسعار Sourcegraph على sourcegraph.com',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: 'مخطط القرار: اختر أداة البرمجة بالذكاء الاصطناعي في أربعة أسئلة',
        content: '**أربعة أسئلة بالترتيب توجّه معظم المطوّرين إلى أداة واحدة.**',
        items: [
          '**1. هل يجب أن تبقى شيفرتك على جهازك؟** نعم: تحتاج أداة تتحدث مباشرة مع LLM محلي — انتقل إلى السؤال 2. لا: تكفي أداة سحابية — انتقل إلى السؤال 3.',
          '**2. هل لديك الذاكرة لتشغيل LLM محلي؟** نعم: Cline (مجانية، مُصانة). لا: لا يمكن استخدام LLM محلي — الأداة السحابية هي الخيار الوحيد.',
          '**3. هل تريد محررًا مصقولًا أم تكاملًا مع GitHub؟** محرر مصقول: Cursor / Grok Build. التكامل مع GitHub: GitHub Copilot.',
          '**4. هل هو فريق لديه عقد Sourcegraph Enterprise؟** نعم: Sourcegraph Cody. لا: تجاوز Cody — فهي لا تُباع للأفراد.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اختر أداة البرمجة بالذكاء الاصطناعي بأن تحدد أولًا هل يجب أن تبقى الشيفرة محلية، ثم هل لديك الذاكرة لنموذج محلي، وأخيرًا هل يهمك صقل المحرر أم التكامل مع GitHub.',
          },
          {
            type: 'plain-terms',
            text: 'ابدأ بالقاعدة الصارمة: هل يجب أن تبقى الشيفرة على جهازك؟ إن كان الجواب نعم فتحتاج أداة تتحدث مع نموذج محلي وحاسوبًا بذاكرة كافية لتشغيله. وإن كان لا، فلا يبقى إلا تحديد مدى صقل المحرر الذي تريده ومدى التكامل مع GitHub.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: 'أين تشترك والأسعار',
        content: '**سجّل في كل أداة من موقع المزوّد نفسه، وتحقق من الفئة التي يغطيها السعر المعلن.** تذهب الروابط أدناه مباشرة إلى كل مزوّد؛ ولا تحمل وسوم عمولة ولا تدرّ أي عمولة.',
        items: [
          '**Cline:** ثبّتها من [cline.bot](https://cline.bot) — الإضافة مفتوحة المصدر مجانية للمطوّرين الأفراد؛ تدفع لمزوّد النموذج، أو لا شيء مع نموذج محلي.',
          '**Cursor (Grok Build):** راجع [grok.com/pricing](https://grok.com/pricing) — Free وPlus بـ8 دولارات شهريًا وPremium بـ30 دولارًا شهريًا وSuper بـ100 دولار شهريًا وUltra بـ200 دولار شهريًا.',
          '**GitHub Copilot:** راجع [github.com/features/copilot/plans](https://github.com/features/copilot/plans) — Free وPro بـ10 دولارات شهريًا وPro+ بـ39 دولارًا شهريًا وMax بـ100 دولار شهريًا.',
          '**Sourcegraph Cody:** راجع [sourcegraph.com/pricing](https://sourcegraph.com/pricing) — Enterprise فقط، بحد أدنى لعقد سنوي قدره 16 ألف دولار.',
          '**Continue.dev:** راجع [continue.dev](https://www.continue.dev/) — متوقّف، ولا شيء للشراء.',
          '**جرّب مجانًا أولًا:** تتيح Cline وخطة Free في Cursor وGitHub Copilot Free الاختبار على سير عملك الفعلي قبل الدفع.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تتغيّر أسعار أدوات المطوّرين مع مراجعات الخطط. قُرئ كل رقم في هذا الدليل من صفحة المزوّد في تاريخ آخر تحديث — افتح صفحة أسعار المزوّد قبل الاشتراك وتحقق من الفئة التي يغطيها السعر.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'احصل على Cline من cline.bot',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'تحقق من سعر Cursor على grok.com',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'تحقق من سعر GitHub Copilot على github.com',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'تحقق من أسعار Sourcegraph على sourcegraph.com',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة عند اختيار أداة برمجة بالذكاء الاصطناعي',
        items: [
          '**التصنيف حسب جودة الإكمال التلقائي قبل التحقق من دعم LLM المحلي.** في الشيفرة الملكية أو المنظَّمة، قدرة الأداة على العمل محليًا هي المعيار الحاسم. تأكّد منها أولًا ثم قارن الجودة.',
          '**التوصية بـ Continue.dev دون التحقق من حالته.** فهو متوقّف وللقراءة فقط. ابدأ الإعدادات الجديدة بـ Cline.',
          '**افتراض أن النقطة المخصصة في Cursor تُبقي الشيفرة محلية.** يتطلب الإعداد نقطة HTTPS عامة، وبحسب ردّ في منتدى Cursor تمر الطلبات عبر خوادم Cursor. استخدم أداة تتحدث مباشرة مع خادمك المحلي إن كان يجب أن تبقى الشيفرة على جهازك.',
          '**افتراض أن GitHub Copilot يعمل محليًا بالكامل.** يدعم VS Code نموذجًا محليًا للدردشة ووضع الوكيل فقط؛ وتستخدم الاقتراحات المضمّنة خدمة Copilot.',
          '**محاولة تشغيل LLM محلي بذاكرة قليلة جدًا.** تطلب نماذج البرمجة المحلية نحو 8 GB لفئة 7–8B و16 GB أو أكثر لفئة 24–27B. اختر النموذج الذي يتسع له عتادك فعلًا.',
          '**التمسك بسعر قديم أو بفئة خاطئة.** تغيّرت خطط Cursor مع إعادة التسمية إلى Grok Build، وانتهت Cody Free وPro في 23 يوليو 2025. تأكّد من الرقم الحالي في صفحة أسعار المزوّد.',
          '**اختيار أداة مؤسسية للعمل الفردي.** تُباع Sourcegraph Cody للمؤسسات فقط. والمطوّر الفرد أحسن حالًا مع Cline أو Cursor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Cline — مستودع GitHub](https://github.com/cline/cline) — الترخيص والواجهات المدعومة وقائمة المزوّدين وأحدث إصدار وإيداعات.',
          '[Cline — الأسعار](https://cline.bot/pricing) — الإضافة مفتوحة المصدر مجانية للمطوّرين الأفراد.',
          '[Cline — إعداد Ollama](https://docs.cline.bot/provider-config/ollama) — خطوات مزوّد Ollama وإرشادات العتاد.',
          '[Continue — مستودع GitHub](https://github.com/continuedev/continue) — إشعار القراءة فقط والإصدار النهائي 2.0.0 وآخر إيداع.',
          '[Continue — الصفحة الرئيسية](https://continue.dev/) — «Continue has joined Cursor».',
          '[Cursor is now Grok Build — منتدى Cursor](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — إعلان إعادة التسمية في 30 نوفمبر 2026.',
          '[أسعار Grok](https://grok.com/pricing) — أسعار خطط Free وPlus وPremium وSuper وUltra.',
          '[Models & Pricing — وثائق Grok Build](https://docs.grok.com/build/agents-window/models-and-pricing) — الخطط القديمة وفوترة نماذج الأطراف الثالثة.',
          '[منتدى Cursor — Ollama وتجاوز عنوان OpenAI الأساسي](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — اشتراط نقطة HTTPS عامة.',
          '[GitHub Copilot — الخطط](https://github.com/features/copilot/plans) — تفاصيل رسمية عن الخطط والأسعار واستخدام البيانات.',
          '[VS Code — إضافة مزوّدي النماذج والنماذج المحلية](https://code.visualstudio.com/docs/agent-customization/model-providers) — نطاق «أحضر نموذجك الخاص» وحدوده.',
          '[GitHub Docs — Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — بيئات التطوير المدعومة.',
          '[Sourcegraph — تغييرات خطط Cody](https://sourcegraph.com/changelog/cody-plan-changes) — انتهاء Cody Free وPro في 23 يوليو 2025.',
          '[Sourcegraph — الأسعار](https://sourcegraph.com/pricing) — خطة Enterprise والحد الأدنى للعقد.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أفضل بديل لـ Continue.dev؟',
            a: 'Cline. فهي مجانية ومفتوحة المصدر بترخيص Apache 2.0 وما زالت مُصانة وتتصل بـ Ollama وLM Studio، فيستمر سير العمل المحلي الذي وفّره Continue.dev. تعمل Cline كوكيل لا كأداة إكمال تلقائي مضمّن. توقّف Continue.dev: كان إصداره النهائي 2.0.0 في 19 يونيو 2026، والمستودع للقراءة فقط.',
          },
          {
            q: 'أي أداة برمجة بالذكاء الاصطناعي لديها أفضل دعم لـ LLM المحلي؟',
            a: 'Cline. فهي تُدرج Ollama وLM Studio ضمن مزوّديها وتتحدث مباشرة مع الخادم المحلي، وخطوات الإعداد في دليل Ollama الخاص بها. وهي مجانية ومفتوحة المصدر بترخيص Apache 2.0، ولا تدفع إلا الاستدلال الذي لا يكلّف شيئًا على عتادك.',
          },
          {
            q: 'هل يمكنني استخدام LLM محلي مع Cursor؟',
            a: 'فقط عبر نقطة عامة. يذكر ردّ في منتدى Cursor بتاريخ 24 مايو 2026 أن Override OpenAI Base URL يتطلب نقطة HTTPS عامة لأن الطلبات ما زالت تمر عبر خوادم Cursor؛ فيحتاج نموذج Ollama المحلي إلى نفق مثل ngrok أو Cloudflare Tunnel. ويمر سياق الطلب عبر Cursor أيضًا، فليس إعدادًا محليًا خالصًا.',
          },
          {
            q: 'هل تدعم GitHub Copilot نماذج LLM المحلية؟',
            a: 'جزئيًا. يدعم VS Code خيار «أحضر نموذجك الخاص» للنماذج المحلية مثل Ollama، لكن للدردشة والمهام المساعدة فقط؛ وبحسب الوثائق لا يمكن ربط نموذج محلي بالاقتراحات المضمّنة. وتستمر الاقتراحات المضمّنة وبقية ميزات Copilot في استخدام خدمة Copilot.',
          },
          {
            q: 'هل ما زال استخدام Continue.dev آمنًا؟',
            a: 'ما زال يعمل لكنه متوقّف. كان الإصدار النهائي 2.0.0 في 19 يونيو 2026، ويقول README المستودع إنه لم يعد يُصان بنشاط وإنه للقراءة فقط، وآخر إيداع في 21 يوليو 2026. لن تحصل على إصلاحات أخطاء أو تحديثات أمنية، فابدأ الإعدادات الجديدة بـ Cline.',
          },
          {
            q: 'ما العتاد اللازم لتشغيل LLM محلي للبرمجة؟',
            a: 'نحو 8 GB من VRAM أو الذاكرة لنموذج من فئة 7–8B، و16 GB أو أكثر لنموذج من فئة 24–27B. وتوصي وثائق Cline بنماذج صغيرة أو مضغوطة مع 16–32 GB من RAM، ونماذج أكبر بدءًا من 64 GB. ومع ذاكرة غير كافية، تكون الأداة السحابية الخيار العملي.',
          },
          {
            q: 'ما أفضل نموذج محلي للإكمال التلقائي في البرمجة؟',
            a: 'غالبًا ما يتفوق نموذج صغير يدعم fill-in-the-middle على نموذج كبير، لأن الإكمال التلقائي يحتاج زمن استجابة منخفضًا. وبين الأدوات هنا، لا توثّق VS Code خيارًا محليًا للاقتراحات المضمّنة في Copilot، وCline وكيل لا أداة إكمال تلقائي. ولاختيار النماذج بحسب حجم الذاكرة، راجع تصنيف نماذج البرمجة في قراءات ذات صلة.',
          },
          {
            q: 'هل ما زالت Sourcegraph Cody متاحة؟',
            a: 'للمؤسسات فقط. توقفت Sourcegraph عن تقديم Cody Free وCody Pro في 23 يوليو 2025، وتعرض صفحة أسعارها خطة Enterprise بحد أدنى لعقد سنوي قدره 16 ألف دولار. وعلى المطوّرين الأفراد اختيار أداة أخرى.',
          },
          {
            q: 'Cursor أم Cline — أيهما أختار؟',
            a: 'اختر Cline إن كانت الأولوية لسير عمل محلي أولًا مجاني ومُصان. واختر Cursor (وهي الآن Grok Build) إن أردت محرر مصقول وقبلت اشتراكًا من 8 دولارات شهريًا؛ ويضيف Premium بـ30 دولارًا شهريًا نماذج الأطراف الثالثة بسعر القائمة لواجهة API. ويجب أن تكون نقطة Cursor المخصصة عامة، لذا تبقى Cline الخيار المحلي الأكثر قابلية للتوقع.',
          },
          {
            q: 'متى تكون أداة البرمجة السحابية بالذكاء الاصطناعي الخيار الأفضل؟',
            a: 'حين تكون شيفرتك عامة فلا تقيّدك الخصوصية، أو حين لا تملك الذاكرة لنموذج محلي، أو حين تهمّك سرعة الإعداد أكثر من المحلية — فالأداة السحابية منتجة في دقائق. كما تتقدم أفضل نماذج البرمجة السحابية على الخيارات المحلية في المسائل الصعبة. عندها يكون GitHub Copilot أو Cursor بنماذج سحابية الخيار العملي.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[قارن مساعدي البرمجة بالذكاء الاصطناعي حسب دعم LLM المحلي](/ar/local-llms/best-ai-coding-assistant-local-llm) — المقارنة الأعمق للميزات والإعداد التي يقوم عليها هذا الدليل.',
          '[اختر LLM محليًا لأعمال البرمجة](/ar/local-llms/best-local-llms-for-coding) — أي النماذج الحالية الأقوى في توليد الشيفرة بحسب حجم الذاكرة.',
          '[Continue.dev مقابل Cline مقابل Aider](/ar/power-local-llm/continue-dev-vs-cline-vs-aider-local) — مقارنة الإكمال التلقائي وحلقة الوكيل وسير عمل Git الأصلي على نموذج محلي.',
          '[مراجعة Cline](/ar/power-local-llm/cline-review) — المراجعة الكاملة لاختيار التحرير.',
          '[مراجعة الوضع المحلي في Cursor](/ar/power-local-llm/cursor-local-mode-review) — كيف تتصرف Cursor مع نموذج محلي.',
          '[مراجعة Sourcegraph Cody](/ar/power-local-llm/sourcegraph-cody-review) — ما تقدمه Cody بعد تغييرات الخطط.',
          '[أعدّ أول LLM محلي لك باستخدام Ollama](/ar/local-llms/run-first-local-llm) — التثبيت خطوة بخطوة لـ Ollama الذي تتصل به Cline.',
          '[اختر GPU لتشغيل نماذج البرمجة المحلية](/ar/local-llms/best-gpus-for-local-llms) — متطلبات VRAM لنماذج البرمجة المحلية.',
          '[أفضل مساعد برمجة وكيلي بالذكاء الاصطناعي 2026: Cursor مقابل Windsurf مقابل Copilot مقابل Cline](/ar/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- مقارنة منفصلة تركّز على وضع الوكيل والأسعار وتغطي Windsurf وCline.',
          '[أفضل برامج الشراكة لمطوّري الذكاء الاصطناعي: اكسب وأنت تبني (2026)](/ar/power-local-llm/best-affiliate-tools-ai-developers-2026) -- اكسب دخلاً سلبياً بالتوصية بأدوات الذكاء الاصطناعي التي يحتاجها جمهورك',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-22',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    title: 'AI 코딩 도구 비교 2026: Cline, Cursor, Copilot',
    seoTitle: 'Continue.dev 대안 2026: Cline·Cursor',
    intro: '대부분의 AI 코딩 도구 비교는 자동완성 품질로 순위를 매기고, 많은 개발자에게 구매를 좌우하는 질문을 놓칩니다. 이 도구가 로컬 LLM과 함께 동작하는가, 아니면 코드를 제3자 서버로 보내는가 하는 질문입니다. 사내 기밀 코드, 비밀유지 계약이 걸린 작업, 규제 산업이라면 이 답 하나로 목록 전체의 순위가 바뀝니다. 이 가이드는 Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody 다섯 가지를 로컬 LLM 지원, 가격, IDE 지원 범위, 코드가 가는 곳이라는 실제 선택 기준으로 비교합니다. 올해 다섯 가지 중 두 가지가 바뀌었습니다. Continue.dev는 개발이 중단되었고, Cursor는 Grok Build로 이름이 바뀌었습니다. 가격은 최종 업데이트 날짜에 각 공급업체 페이지에서 확인한 값이며 요금제는 바뀔 수 있으므로 가입 전에 현재 가격을 확인하세요.',
    metaDescription: 'Continue.dev는 개발 중단. Cline, Cursor, GitHub Copilot, Sourcegraph Cody를 로컬 LLM 지원, 가격, IDE로 비교합니다.',
    heroImage: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-ko.webp',
    twitterDescription: 'Cline, Continue.dev, Cursor, GitHub Copilot, Sourcegraph Cody를 대부분의 순위가 놓치는 기준으로 비교합니다. 로컬 LLM과 함께 동작하는가?',
    affiliateDisclosure: true,
    current_models_mentioned: ['Qwen3.8 27B', 'Devstral Small 2 24B', 'Qwen3 8B'],
    current_hardware_mentioned: [
      'Ollama local inference server',
      'LM Studio local inference app',
      'llama.cpp inference engine',
    ],
    audience: 'AI 코딩 도구를 고르면서 어느 도구가 로컬 LLM과 동작하고 비용이 얼마인지 알고 싶은 개발자. VS Code 또는 JetBrains IDE와 Ollama에 익숙하다고 가정하며 특정 제품 지식은 필요하지 않습니다.',
    readTime: '14분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI 코딩 도구',
    targetKeywords: [
      'AI 코딩 도구 2026',
      'continue.dev 대안',
      'continue cursor',
      'cursor 로컬 llm',
      'github copilot 대 cursor',
    ],
    leadAnswerBlock: '**무료이면서 아직 유지보수되고 로컬 LLM과 동작하는 AI 코딩 도구로는 Cline이 선택지입니다. 오픈소스(Apache 2.0)이며 Ollama와 LM Studio에 연결되고, 비용은 모델 추론 비용뿐이며 모델을 내 컴퓨터에서 돌리면 0원입니다.** 이전의 로컬 우선 선택지였던 Continue.dev는 개발이 중단되었습니다. 2026년 6월 19일 최종 릴리스 2.0.0 이후 저장소는 읽기 전용이며 홈페이지는 Continue가 Cursor에 합류했다고 밝힙니다. Cursor는 2026년 11월 30일 Grok Build로 이름이 바뀌었고 요금제는 월 8달러(Plus, Grok Build 모델만)와 월 30달러(Premium, 타사 모델은 API 정가)부터입니다. GitHub Copilot Pro는 월 10달러이며 VS Code는 채팅과 에이전트 모드에 로컬 모델을 쓸 수 있지만 인라인 제안에는 쓸 수 없습니다. Sourcegraph는 2025년 7월 23일 Cody Free와 Pro를 종료했습니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 최고의 AI 코딩 도구는 무엇인가요?',
        answer: '로컬 우선 작업에는 Cline입니다. 무료 오픈소스이며 Ollama와 LM Studio에 연결됩니다. Cursor(현재 Grok Build)는 월 8달러부터인 완성도 높은 에디터지만, 사용자 지정 모델 설정에는 공개 HTTPS 엔드포인트가 필요해 순수한 로컬 설정이 아닙니다. GitHub Copilot Pro는 월 10달러이며 VS Code의 채팅과 에이전트 모드에서만 로컬 모델을 씁니다. Continue.dev는 개발이 중단되었고 Sourcegraph Cody는 엔터프라이즈 전용입니다.',
        bullets: [
          '로컬 LLM에 최적: Cline. 무료, Apache 2.0, Ollama와 LM Studio 지원',
          '완성도 높은 에디터: Cursor(현재 Grok Build), 월 8달러부터',
          'GitHub 생태계 기본값: GitHub Copilot, Pro 월 10달러, 클라우드 우선',
          '개발 중단: Continue.dev(최종 릴리스 2026년 6월 19일)',
          '엔터프라이즈 전용: Sourcegraph Cody(Free와 Pro는 2025년 7월 23일 종료)',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '핵심 요약',
        anchor: '#key-takeaways',
      },
      {
        label: '빠른 사실',
        anchor: '#quick-facts',
      },
      {
        label: '에디터 추천',
        anchor: '#editors-choice',
      },
      {
        label: '도구 비교표',
        anchor: '#comparison-table',
      },
      {
        label: '어떤 도구를 고를까',
        anchor: '#which-tool',
      },
      {
        label: 'Cline',
        anchor: '#cline',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-dev',
      },
      {
        label: 'Cursor',
        anchor: '#cursor',
      },
      {
        label: 'GitHub Copilot',
        anchor: '#github-copilot',
      },
      {
        label: 'Sourcegraph Cody',
        anchor: '#sourcegraph-cody',
      },
      {
        label: '결정 흐름도',
        anchor: '#decision-flowchart',
      },
      {
        label: '가입처와 가격',
        anchor: '#where-to-buy',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev는 2026년 7월 21일 이후 업데이트가 없으며 개발이 중단되었습니다.** 최종 릴리스는 2026년 6월 19일의 2.0.0이고 저장소는 읽기 전용이며, 홈페이지는 Continue가 Cursor에 합류했다고 밝힙니다. 유지보수되지 않을 수 있으니 의존하기 전에 확인하세요. 무료 오픈소스이며 유지보수되는 대안은 Cline입니다.',
          '**프라이버시가 민감한 작업에서는 로컬 LLM 지원이 결정 기준입니다.** 코드가 사내 기밀이거나 비밀유지 계약 대상이거나 규제 대상이라면 자동완성 품질이 아니라, 코드가 내 컴퓨터에 머물도록 도구가 로컬 LLM과 동작하는지가 질문입니다.',
          '**로컬 LLM에는 Cline이 최고입니다.** 무료 오픈소스(Apache 2.0)이며 Ollama, LM Studio, OpenAI 호환 엔드포인트에 연결되고 추론 비용만 냅니다. 최신 릴리스는 v4.1.28(2026년 11월 26일)입니다.',
          '**완성도 높은 에디터는 Cursor, 현재 Grok Build입니다.** 요금제는 월 8달러(Plus, Grok Build 모델만)와 월 30달러(Premium, 타사 모델은 API 정가)부터입니다. 사용자 지정 모델 엔드포인트는 공개 HTTPS여야 하므로 순수한 로컬 설정이 아닙니다.',
          '**GitHub 생태계의 기본값은 GitHub Copilot입니다.** Pro는 월 10달러입니다. VS Code는 자체 모델 사용(BYOK)으로 채팅과 에이전트 모드에 로컬 모델을 쓸 수 있지만 인라인 제안에는 쓸 수 없습니다.',
          '**Sourcegraph Cody는 엔터프라이즈 전용입니다.** Cody Free와 Pro는 2025년 7월 23일 종료되었고 Sourcegraph 가격 페이지에는 연간 최소 계약 1만 6천 달러의 엔터프라이즈만 남아 있어, 개인 개발자는 다른 도구가 필요합니다.',
          '**로컬 LLM에는 GPU 또는 충분한 메모리가 필요합니다.** 로컬 코딩 모델은 7–8B급에 VRAM 약 8GB, 24–27B급에 16GB 이상이 필요합니다. 적합한 하드웨어가 없다면 클라우드 도구가 유일한 선택입니다.',
          '**클라우드 도구는 여전히 최고 품질과 빠른 설정에서 앞섭니다.** 어려운 문제에서는 최고의 클라우드 코딩 모델이 로컬 옵션보다 앞서고, 클라우드 도구는 몇 분이면 쓸 수 있으며 로컬 LLM 스택은 설정이 더 걸립니다.',
          '**요금제는 개정에 따라 바뀝니다.** 여기의 모든 숫자는 최종 업데이트 날짜에 공급업체 페이지에서 읽은 값이므로 가입 전에 현재 가격과 등급을 확인하세요.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**로컬 LLM 지원 최고:** Cline. Ollama와 LM Studio용 제공자 설정이 있고 Ollama 설정 방법이 문서화되어 있습니다.',
          '**완성도 높은 에디터:** Cursor(현재 Grok Build). Cursor 포럼 답변에 따르면 사용자 지정 OpenAI 기본 URL은 공개 HTTPS 엔드포인트여야 합니다.',
          '**클라우드 우선:** GitHub Copilot. VS Code의 로컬 모델은 채팅과 에이전트 모드만 다루며 인라인 제안은 Copilot 서비스를 계속 사용합니다.',
          '**개발 중단:** Continue.dev. 최종 릴리스는 2026년 6월 19일이고 저장소의 마지막 커밋은 2026년 7월 21일입니다.',
          '**엔터프라이즈 전용:** Sourcegraph Cody. Free와 Pro는 2025년 7월 23일 종료되었습니다.',
          '**로컬 LLM 최소 하드웨어:** 7–8B급 모델에 VRAM 약 8GB, 24–27B급에는 최소 16GB가 필요합니다.',
          '**오픈소스:** Cline(Apache 2.0, JetBrains 컴포넌트는 오픈소스 아님)과 Continue.dev(Apache 2.0, 읽기 전용). Cursor, GitHub Copilot, Cody는 비공개 소스입니다.',
        ],
      },
      editorsChoice: {
        id: 'editors-choice',
        title: '에디터 추천: Cline',
        highlight: true,
        content: '**로컬 LLM과 동작하고 아직 유지보수되는 AI 코딩 도구를 원하는 개발자에게는 Cline이 선택지입니다. Apache 2.0 라이선스의 무료 오픈소스이며 Ollama와 LM Studio에 연결됩니다.** VS Code, JetBrains IDE, 데스크톱 앱, 명령줄에서 동작하고, 비용은 모델 제공자에게만 내며 모델을 내 컴퓨터에서 돌리면 0원입니다. 완성도 높은 에디터를 원하고 지불할 의향이 있다면 Cursor가 최고이고, 코드가 공개이며 GitHub 생태계에 있다면 GitHub Copilot이 가장 간단합니다. 코드를 내 컴퓨터에 두는 것과 구독료를 내지 않는 것이 모두 우선이라면 Cline을 고르세요.',
        callouts: [
          {
            type: 'note',
            text: '이 추천은 로컬 LLM 지원, 유지보수 상태, 가격만 반영합니다. PromptQuorum은 어떤 제휴 프로그램에도 참여하지 않으며 아래 링크에는 제휴 태그가 없습니다. 수수료가 발생하지 않는 일반 참조 링크입니다.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'cline.bot에서 Cline 받기',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '2026년 AI 코딩 도구 다섯 가지 비교',
        content: '로컬 LLM 지원, IDE 범위, 오픈소스 상태는 각 공급업체가 공개한 문서에서 가져왔습니다. 가격은 최종 업데이트 날짜에 공급업체 페이지에서 읽은 개인용 표준 등급이며, 공급업체가 요금제를 개정하므로 요금 페이지에서 현재 값을 확인하세요. 로컬 LLM 지원은 Ollama 전용 제공자 설정(Cline), 공개여야 하는 사용자 지정 엔드포인트(Cursor), 채팅 전용 BYOK(GitHub Copilot), 미확인(Cody)으로 나뉩니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI 코딩 도구를 선택할 때 도구가 로컬 LLM 위에서 실행되는지가 코드가 자신의 컴퓨터에 남는지를 결정하므로, 이것을 먼저 확인한 다음 자동완성 품질과 가격을 비교하십시오.',
          },
          {
            type: 'plain-terms',
            text: '모든 AI 코딩 도구에는 생각할 모델이 필요합니다. 일부는 자신의 컴퓨터에서 실행되는 모델을 사용할 수 있어 코드가 건물 밖으로 나가지 않습니다. 다른 것들은 공급업체의 클라우드 모델만 사용하므로 코드가 전송됩니다. 다른 것을 비교하기 전에 어느 쪽이 필요한지 결정하십시오.',
          },
        ],
        columns: ['도구', '로컬 LLM', '가격', '오픈소스', 'IDE', '추천 대상'],
        rows: [
          {
            '도구': '[Cline](https://cline.bot)',
            '로컬 LLM': 'Ollama, LM Studio, OpenAI 호환',
            '가격': '무료, 추론 비용만 부담',
            '오픈소스': '예, Apache 2.0(JetBrains는 비공개)',
            IDE: 'VS Code, JetBrains, CLI, 데스크톱',
            '추천 대상': '로컬 모델과 쓰는 무료 에이전트',
          },
          {
            '도구': '[Continue.dev](https://continue.dev)',
            '로컬 LLM': 'Ollama 등(업데이트 없음)',
            '가격': '무료, 개발 중단',
            '오픈소스': '예, Apache 2.0, 저장소 읽기 전용',
            IDE: 'VS Code, JetBrains, CLI',
            '추천 대상': '기존 사용자, 수정 없음',
          },
          {
            '도구': '[Cursor (Grok Build)](https://cursor.com)',
            '로컬 LLM': '사용자 지정 엔드포인트, 공개 HTTPS만',
            '가격': '월 8달러부터(Plus), Premium 월 30달러',
            '오픈소스': '아니요, 비공개 소스',
            IDE: '자체 데스크톱 앱과 터미널 에이전트',
            '추천 대상': '완성도 높은 에디터',
          },
          {
            '도구': '[GitHub Copilot](https://github.com/features/copilot)',
            '로컬 LLM': 'VS Code 채팅/에이전트만, BYOK',
            '가격': 'Free, Pro 월 10달러, Pro+ 월 39달러',
            '오픈소스': '아니요, 비공개 소스',
            IDE: 'VS Code, Visual Studio, JetBrains, Eclipse, Xcode',
            '추천 대상': 'GitHub 생태계 통합',
          },
          {
            '도구': '[Sourcegraph Cody](https://sourcegraph.com/cody)',
            '로컬 LLM': '현재 문서에서 확인되지 않음',
            '가격': '엔터프라이즈만(연 1만 6천 달러부터)',
            '오픈소스': '아니요, 공개 저장소 보관(2025년 8월 1일)',
            IDE: 'Sourcegraph 문서 참조',
            '추천 대상': 'Sourcegraph 계약이 있는 기업',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-comparison-table-hero-ko.webp',
        imageCaption: 'AI 코딩 도구 비교 -- 로컬 LLM 지원과 가격',
      },
      whichTool: {
        id: 'which-tool',
        title: '어떤 도구를 선택해야 합니까?',
        content: '**프라이버시 요구사항이 로컬 LLM이 필수인지를 결정하며, 예산과 팀 규모가 나머지를 결정합니다.** 자신의 상황과 일치하는 행을 찾으십시오.',
        columns: ['상황', '추천'],
        rows: [
          {
            '상황': '코드가 기밀이라 내 컴퓨터에 있어야 함',
            '추천': 'Cline + 로컬 LLM',
          },
          {
            '상황': '최고의 무료 옵션을 원함',
            '추천': 'Cline(추론 비용만 부담)',
          },
          {
            '상황': '완성도 높은 에디터, 지불 의향 있음',
            '추천': 'Cursor / Grok Build(월 8달러부터)',
          },
          {
            '상황': '코드가 공개이고 GitHub 생태계에 있음',
            '추천': 'GitHub Copilot(Pro 월 10달러)',
          },
          {
            '상황': 'VS Code 채팅에 로컬 모델을 쓰고 싶음',
            '추천': 'GitHub Copilot BYOK 또는 Cline',
          },
          {
            '상황': '로컬 LLM을 돌릴 하드웨어가 없음',
            '추천': 'GitHub Copilot 또는 Cursor(클라우드 모델)',
          },
          {
            '상황': 'Continue.dev를 쓰다가 유지보수되는 도구가 필요함',
            '추천': 'Cline. 무료이고 Ollama 워크플로 동일',
          },
        ],
        image: '/images/best-ai-coding-tools-comparison-2026-which-tool-hero-ko.webp',
        imageCaption: '어떤 AI 코딩 도구를 선택해야 할까? -- 결정 지름길',
      },
      clineSection: {
        id: 'cline',
        title: 'Cline: 로컬 LLM용 무료 유지보수 선택지',
        content: '**로컬 LLM과 동작하고 아직 활발히 개발되는 AI 코딩 에이전트를 원한다면 Cline이 선택지입니다.** Apache 2.0 오픈소스이며 VS Code 확장, JetBrains 컴포넌트, 데스크톱 앱, 명령줄 도구로 제공되고 Ollama와 LM Studio를 제공자로 지원합니다.',
        items: [
          '**마지막 업스트림 업데이트:** GitHub main 브랜치의 최신 커밋은 2026년 12월 13일이고 최신 릴리스는 2026년 11월 26일의 v4.1.28입니다(최종 업데이트 날짜에 [github.com/cline/cline](https://github.com/cline/cline)에서 확인). 오래됨 경고는 꺼져 있습니다.',
          '**로컬 LLM 지원:** Ollama 제공자를 선택하고 기본 URL을 `http://localhost:11434`로 유지한 뒤 모델을 고르고 Use Compact Prompt를 켭니다. 단계는 [Cline Ollama 가이드](https://docs.cline.bot/provider-config/ollama)에 있습니다.',
          '**가격:** 개인 개발자는 확장이 무료이고 추론 비용만 내며 내 하드웨어에서는 비용이 없습니다([cline.bot/pricing](https://cline.bot/pricing)).',
          '**인터페이스:** VS Code, JetBrains IDE, macOS와 Windows용 데스크톱 앱, 명령줄입니다. README는 JetBrains 컴포넌트가 오픈소스가 아니라고 밝힙니다.',
          '**하드웨어:** Cline 문서는 작거나 양자화된 모델에 RAM 16–32GB, 더 큰 모델과 컨텍스트에 64GB 이상을 권장합니다.',
          '**Cline을 건너뛸 이유:** 빠른 인라인 자동완성이 아니라 사용자 승인 아래 파일을 수정하고 명령을 실행하는 에이전트로 동작합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '로컬 모델은 [2026년 코딩용 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding)의 최신 순위에서 고르고, 먼저 크기를 메모리에 맞추세요. 7–8B급은 8GB, 24–27B급은 16GB 이상입니다.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'cline.bot에서 Cline 받기',
          },
        ],
      },
      continueSection: {
        id: 'continue-dev',
        title: 'Continue.dev: 개발 중단',
        content: '**Continue.dev는 2026년 6월까지 로컬 우선 선택지였으나 지금은 개발이 중단되었습니다.** 홈페이지는 Continue가 Cursor에 합류했다고 밝히고, 저장소 README는 더 이상 적극적으로 유지보수되지 않으며 읽기 전용이라고 밝히며, 최종 릴리스는 2026년 6월 19일의 2.0.0이었습니다.',
        items: [
          '**마지막 업스트림 업데이트:** GitHub main 브랜치의 마지막 커밋은 2026년 7월 21일입니다(최종 업데이트 날짜에 [github.com/continuedev/continue](https://github.com/continuedev/continue)에서 확인). 이후의 푸시는 제품 변경이 아니므로, 3개월 넘게 업데이트가 없어 오래됨 경고가 켜져 있습니다.',
          '**아직 동작하는 것:** Apache 2.0 코드는 공개로 남아 있고 최종 릴리스는 VS Code 확장, 명령줄 도구, JetBrains 컴포넌트로 제공됩니다. 이전 릴리스는 Ollama, LM Studio, llama.cpp에 연결되었습니다. 고정된 소프트웨어로 취급하세요.',
          '**없는 것:** 업스트림의 버그 수정, 보안 업데이트, 모델이나 API 변경 대응이 없습니다.',
          '**계속 쓸 수 있는 사람:** 폐쇄망 환경에서 고정된 소프트웨어를 받아들이는 기존 사용자입니다. 그 외에는 Cline으로 시작하세요.',
          '**Continue.dev를 건너뛸 이유:** 유지보수자가 없는 도구는 사내 기밀 저장소의 코드에 위험합니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Continue.dev는 2026년 7월 21일 이후 업데이트가 없습니다. README는 저장소가 더 이상 적극적으로 유지보수되지 않으며 읽기 전용이라고 밝히므로 유지보수되지 않을 수 있습니다. 의존하기 전에 확인하세요. Cline(Apache 2.0, 활발히 유지보수)이 가장 가까운 무료 대안입니다.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://www.continue.dev/',
            productName: 'Continue.dev',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'continue.dev에서 Continue.dev 상태 확인',
          },
        ],
      },
      cursorSection: {
        id: 'cursor',
        title: 'Cursor(Grok Build): 완성도 높은 에디터',
        content: '**완성도 높은 AI 코딩 경험을 원하고 지불할 의향이 있다면(요금제는 월 8달러부터) Cursor가 선택지입니다.** 2026년 11월 30일 Cursor는 Grok Build가 되었다고 발표했으며, 발표문은 핵심 앱 경험은 바뀌지 않았다고 밝힙니다.',
        items: [
          '**마지막 업스트림 업데이트:** Cursor 변경 내역의 최신 항목은 2026년 12월 7일입니다(최종 업데이트 날짜에 [cursor.com/changelog](https://cursor.com/changelog)에서 확인). 오래됨 경고는 꺼져 있습니다.',
          '**가격:** 가격 페이지에는 Free, Plus 월 8달러(Grok Build 모델만), Premium 월 30달러(Plus의 4배 사용량, 타사 모델 추가), Super 월 100달러, Ultra 월 200달러가 표시됩니다([grok.com/pricing](https://grok.com/pricing)). 타사 모델은 해당 모델 API의 정가로 청구됩니다. 문서는 이전 Hobby, Pro, Pro+, Ultra 요금제를 기존 고객용 레거시 요금제로 분류합니다.',
          '**로컬 LLM 지원:** 2026년 5월 24일의 Cursor 포럼 답변에 따르면 Override OpenAI Base URL은 요청이 여전히 Cursor 서버를 거치므로 공개 HTTPS 엔드포인트가 필요합니다. 로컬 Ollama 모델에는 터널이 필요하며 요청 컨텍스트도 Cursor를 거칩니다([forum.cursor.com](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258)).',
          '**에디터:** 터미널 에이전트가 있는 자체 데스크톱 앱이며, 발표문은 새로 작성된 Agents 창을 설명합니다.',
          '**프라이버시 참고:** 클라우드 모델에서는 코드 컨텍스트가 공급업체 서버로 전송되므로, 기밀 코드에 쓰기 전에 현재 프라이버시 설정을 확인하세요.',
          '**Cursor를 건너뛸 이유:** 완전한 로컬 워크플로나 구독 없는 사용이 필요하다면 Cline이 낫고 Cursor는 비공개 소스입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '클라우드 우회 없는 엄격한 로컬 워크플로에는 로컬 서버와 직접 통신하는 Cline 같은 도구를 쓰세요. Cursor의 엔드포인트 설정은 공개 HTTPS로 접근 가능한 자체 호스팅 모델용이며, 내 컴퓨터를 떠나면 안 되는 코드용이 아닙니다.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'grok.com에서 Cursor 가격 확인',
          },
        ],
      },
      githubCopilotSection: {
        id: 'github-copilot',
        title: 'GitHub Copilot: GitHub 생태계의 기본값',
        content: '**코드가 공개이거나 이미 GitHub에 있고 가장 간단한 클라우드 옵션을 원한다면 GitHub Copilot이 선택지이며 Pro는 월 10달러입니다.** VS Code는 이제 로컬 모델을 연결할 수 있지만 채팅과 에이전트 모드에 한정됩니다.',
        items: [
          '**마지막 업스트림 업데이트:** GitHub의 Copilot 변경 내역에 2026년 12월 15일 항목이 있습니다(최종 업데이트 날짜에 [github.blog/changelog](https://github.blog/changelog/?label=copilot)에서 확인). 오래됨 경고는 꺼져 있습니다.',
          '**가격:** Free(0달러, 월 2,000회 완성), Pro(월 10달러), Pro+(월 39달러), Max(월 100달러)이며 Business와 Enterprise는 GitHub 영업을 통합니다([github.com/features/copilot/plans](https://github.com/features/copilot/plans)).',
          '**로컬 LLM 지원:** VS Code 문서는 Ollama 같은 로컬 모델용 자체 모델 사용(BYOK)을 설명하지만 채팅과 보조 작업에만 적용되며 인라인 제안에는 로컬 모델을 연결할 수 없다고 밝힙니다([VS Code 문서](https://code.visualstudio.com/docs/agent-customization/model-providers)). 또한 Local harness는 지원 중단되어 2027년 2월에 제거됩니다.',
          '**IDE:** GitHub은 Visual Studio Code, Visual Studio, JetBrains IDE, Eclipse, Xcode를 나열합니다([GitHub Docs](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot)).',
          '**프라이버시:** 요금제 페이지는 Free, Pro, Pro+ 구독자의 Copilot 상호작용 데이터를 GitHub이 모델 학습에 사용할 수 있으며 구독자는 언제든 거부할 수 있다고 밝힙니다.',
          '**GitHub Copilot을 건너뛸 이유:** 인라인 제안을 로컬에서 생성해야 한다면 지금은 Copilot으로 불가능하므로 Cline을 로컬 에이전트로 쓰세요.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'GitHub Copilot의 인라인 제안은 항상 Copilot 서비스를 사용하며 VS Code 문서에는 로컬 옵션이 없습니다. 기밀 코드, 비밀유지 계약, 규제 업무라면 요금제의 데이터 약관을 확인하거나 로컬 모델을 지원하는 도구를 고르세요.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'github.com에서 GitHub Copilot 가격 확인',
          },
        ],
      },
      sourcegraphCodySection: {
        id: 'sourcegraph-cody',
        title: 'Sourcegraph Cody: 엔터프라이즈 전용',
        content: '**Sourcegraph Cody는 더 이상 개인 개발자용 선택지가 아닙니다. Sourcegraph는 2025년 7월 23일 Cody Free와 Cody Pro를 종료했습니다.** 가격 페이지에는 현재 연간 최소 계약 1만 6천 달러의 엔터프라이즈만 있습니다.',
        items: [
          '**마지막 업스트림 업데이트:** 날짜가 있는 제품 릴리스는 찾지 못했습니다. 공개 Cody 저장소는 2025년 8월 1일 보관 처리되어 읽기 전용입니다([github.com/sourcegraph/cody-public-snapshot](https://github.com/sourcegraph/cody-public-snapshot)). 디렉터리 타일에 업데이트 날짜가 없어 오래됨 경고는 표시하지 않습니다.',
          '**요금제:** Sourcegraph 변경 내역은 2025년 7월 23일부터 Cody Free와 Cody Pro를 이용할 수 없다고 밝힙니다([sourcegraph.com/changelog](https://sourcegraph.com/changelog/cody-plan-changes)).',
          '**가격:** 가격 페이지에는 연간 최소 계약 1만 6천 달러에 팀 규모에 따라 AI 크레딧이 늘어나는 엔터프라이즈만 있습니다([sourcegraph.com/pricing](https://sourcegraph.com/pricing)).',
          '**로컬 LLM 지원:** 현재 Sourcegraph 문서는 Ollama 설정을 확인해 주지 않으므로 로컬 사용은 미확인으로 보고 Sourcegraph에 문의하세요.',
          '**Cody를 고를 이유:** Sourcegraph 엔터프라이즈 계약이 있고 전체 코드베이스 컨텍스트와 감사 로그가 필요한 경우입니다.',
          '**Cody를 건너뛸 이유:** 개인 개발자와 소규모 팀은 더 이상 구매할 수 없으므로 Cline이나 Cursor가 낫습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sourcegraph는 2025년 7월 23일 Cody Free와 Cody Pro를 종료했으므로 이전의 개인용 Cody 가격은 더 이상 유효하지 않습니다.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'sourcegraph.com에서 Sourcegraph 가격 확인',
          },
        ],
      },
      decisionFlowchart: {
        id: 'decision-flowchart',
        title: '결정 흐름도: 네 가지 질문으로 AI 코딩 도구 고르기',
        content: '**순서대로 네 가지 질문에 답하면 대부분의 개발자가 한 도구로 좁혀집니다.**',
        items: [
          '**1. 코드가 내 컴퓨터에 있어야 하나요?** 예: 로컬 LLM과 직접 통신하는 도구가 필요하므로 질문 2로. 아니요: 클라우드 도구로 충분하므로 질문 3으로.',
          '**2. 로컬 LLM을 돌릴 메모리가 있나요?** 예: Cline(무료, 유지보수됨). 아니요: 로컬 LLM은 불가능하며 클라우드 도구가 유일한 선택입니다.',
          '**3. 완성도 높은 에디터가 필요한가요, GitHub 통합이 필요한가요?** 완성도 높은 에디터: Cursor / Grok Build. GitHub 통합: GitHub Copilot.',
          '**4. Sourcegraph 엔터프라이즈 계약이 있는 팀인가요?** 예: Sourcegraph Cody. 아니요: Cody는 개인에게 판매되지 않으므로 건너뛰세요.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI 코딩 도구는 먼저 코드가 로컬에 있어야 하는지, 다음으로 로컬 모델을 돌릴 메모리가 있는지, 마지막으로 에디터 완성도와 GitHub 통합 중 무엇이 중요한지 정해 고르세요.',
          },
          {
            type: 'plain-terms',
            text: '코드가 내 컴퓨터에 있어야 하는가라는 가장 엄격한 조건부터 시작하세요. 예라면 로컬 모델과 통신하는 도구와 그것을 돌릴 만큼 메모리가 충분한 컴퓨터가 필요합니다. 아니라면 에디터 완성도와 GitHub 통합 중 무엇이 중요한지만 정하면 됩니다.',
          },
        ],
      },
      whereToBuy: {
        id: 'where-to-buy',
        title: '가입 및 가격 안내',
        content: '**각 도구는 공급업체 사이트에서 직접 가입하고, 표시된 가격이 어느 등급인지 확인하세요.** 아래 링크는 각 공급업체로 바로 연결되며 제휴 태그가 없고 수수료가 발생하지 않습니다.',
        items: [
          '**Cline:** [cline.bot](https://cline.bot)에서 설치하세요. 오픈소스 확장은 개인 개발자에게 무료이며 모델 제공자에게만 비용을 내고, 로컬 모델이면 0원입니다.',
          '**Cursor(Grok Build):** [grok.com/pricing](https://grok.com/pricing)을 확인하세요. Free, Plus 월 8달러, Premium 월 30달러, Super 월 100달러, Ultra 월 200달러입니다.',
          '**GitHub Copilot:** [github.com/features/copilot/plans](https://github.com/features/copilot/plans)를 확인하세요. Free, Pro 월 10달러, Pro+ 월 39달러, Max 월 100달러입니다.',
          '**Sourcegraph Cody:** [sourcegraph.com/pricing](https://sourcegraph.com/pricing)을 확인하세요. 엔터프라이즈 전용이며 연간 최소 계약 1만 6천 달러입니다.',
          '**Continue.dev:** [continue.dev](https://www.continue.dev/)를 확인하세요. 개발이 중단되어 구매할 것이 없습니다.',
          '**먼저 무료로 체험:** Cline, Cursor Free, GitHub Copilot Free로 결제 전에 실제 워크플로에서 테스트할 수 있습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '개발자 도구 가격은 요금제 개정에 따라 바뀝니다. 이 가이드의 모든 숫자는 최종 업데이트 날짜에 공급업체 페이지에서 읽은 값이므로 가입 전에 공급업체의 가격 페이지를 열어 표시 가격이 어느 등급인지 확인하세요.',
          },
        ],
        affiliateLinks: [
          {
            url: 'https://cline.bot/',
            productName: 'Cline',
            productCategory: 'dev-tool',
            priceRange: '0-0',
            label: 'cline.bot에서 Cline 받기',
          },
          {
            url: 'https://grok.com/pricing',
            productName: 'Cursor',
            productCategory: 'dev-tool',
            priceRange: '0-30',
            label: 'grok.com에서 Cursor 가격 확인',
          },
          {
            url: 'https://github.com/features/copilot/plans',
            productName: 'GitHub Copilot',
            productCategory: 'dev-tool',
            priceRange: '0-10',
            label: 'github.com에서 GitHub Copilot 가격 확인',
          },
          {
            url: 'https://sourcegraph.com/pricing',
            productName: 'Sourcegraph Cody',
            productCategory: 'dev-tool',
            priceRange: '0-59',
            label: 'sourcegraph.com에서 Sourcegraph 가격 확인',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'AI 코딩 도구 선택 시 흔한 실수',
        items: [
          '**로컬 LLM 지원을 확인하기 전에 자동완성 품질로 순위 매기기.** 기밀이나 규제 코드에서는 도구가 로컬로 동작하는지가 결정 기준이므로 먼저 확인하고 그다음 품질을 비교하세요.',
          '**상태를 확인하지 않고 Continue.dev 추천하기.** 개발이 중단되었고 읽기 전용입니다. 새 설정은 Cline으로 시작하세요.',
          '**Cursor의 사용자 지정 엔드포인트가 코드를 로컬에 둔다고 가정하기.** 공개 HTTPS 엔드포인트가 필요하며 Cursor 포럼 답변에 따르면 요청은 Cursor 서버를 거칩니다. 코드가 내 컴퓨터에 있어야 한다면 로컬 서버와 직접 통신하는 도구를 쓰세요.',
          '**GitHub Copilot이 완전히 로컬로 동작한다고 가정하기.** VS Code의 로컬 모델은 채팅과 에이전트 모드만 다루며 인라인 제안은 Copilot 서비스를 사용합니다.',
          '**메모리가 너무 적은데 로컬 LLM을 돌리려 하기.** 로컬 코딩 모델은 7–8B급에 약 8GB, 24–27B급에 16GB 이상이 필요합니다. 하드웨어에 실제로 맞는 모델을 고르세요.',
          '**오래된 가격이나 잘못된 등급을 믿기.** Cursor 요금제는 Grok Build로의 이름 변경과 함께 바뀌었고 Cody Free와 Pro는 2025년 7월 23일 종료되었습니다. 공급업체 가격 페이지에서 현재 값을 확인하세요.',
          '**개인 작업에 엔터프라이즈 도구 고르기.** Sourcegraph Cody는 엔터프라이즈 전용이며 개인 개발자는 Cline이나 Cursor가 낫습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Cline GitHub 저장소](https://github.com/cline/cline) — 라이선스, 지원 인터페이스, 제공자 목록, 최신 릴리스와 커밋.',
          '[Cline 가격](https://cline.bot/pricing) — 오픈소스 확장은 개인 개발자에게 무료.',
          '[Cline Ollama 설정](https://docs.cline.bot/provider-config/ollama) — Ollama 제공자 단계와 하드웨어 안내.',
          '[Continue GitHub 저장소](https://github.com/continuedev/continue) — 읽기 전용 공지, 최종 릴리스 2.0.0, 마지막 커밋.',
          '[Continue 홈페이지](https://continue.dev/) — "Continue has joined Cursor".',
          '[Cursor is now Grok Build, Cursor 포럼](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) — 2026년 11월 30일의 이름 변경 발표.',
          '[Grok 가격](https://grok.com/pricing) — Free, Plus, Premium, Super, Ultra 요금제 가격.',
          '[Models & Pricing, Grok Build 문서](https://docs.grok.com/build/agents-window/models-and-pricing) — 레거시 요금제와 타사 모델 청구.',
          '[Cursor 포럼, Ollama와 OpenAI 기본 URL 재정의](https://forum.cursor.com/t/dgx-spark-owners-anyone-successfully-connected-ollama-to-cursor/161258) — 공개 HTTPS 엔드포인트 요구.',
          '[GitHub Copilot 요금제](https://github.com/features/copilot/plans) — 공식 요금제, 가격, 데이터 사용.',
          '[VS Code 모델 제공자와 로컬 모델](https://code.visualstudio.com/docs/agent-customization/model-providers) — BYOK의 범위와 한계.',
          '[GitHub Docs, Where to use GitHub Copilot](https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot) — 지원 IDE.',
          '[Sourcegraph Cody 요금제 변경](https://sourcegraph.com/changelog/cody-plan-changes) — 2025년 7월 23일 Cody Free와 Pro 종료.',
          '[Sourcegraph 가격](https://sourcegraph.com/pricing) — 엔터프라이즈 요금제와 최소 계약.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Continue.dev의 최고의 대안은 무엇인가요?',
            a: 'Cline입니다. Apache 2.0 라이선스의 무료 오픈소스이고 아직 유지보수되며 Ollama와 LM Studio에 연결되므로 Continue.dev가 제공하던 로컬 워크플로를 이어갈 수 있습니다. Cline은 인라인 자동완성이 아니라 에이전트로 동작합니다. Continue.dev는 개발이 중단되었으며 최종 릴리스는 2026년 6월 19일의 2.0.0이고 저장소는 읽기 전용입니다.',
          },
          {
            q: '로컬 LLM 지원이 가장 좋은 AI 코딩 도구는 무엇인가요?',
            a: 'Cline입니다. Ollama와 LM Studio를 제공자로 지원하고 로컬 서버와 직접 통신하며 설정 단계는 자체 Ollama 가이드에 있습니다. Apache 2.0 라이선스의 무료 오픈소스이며 비용은 추론 비용뿐이고 내 하드웨어에서는 비용이 없습니다.',
          },
          {
            q: 'Cursor에서 로컬 LLM을 쓸 수 있나요?',
            a: '공개 엔드포인트를 통해서만 가능합니다. 2026년 5월 24일의 Cursor 포럼 답변에 따르면 Override OpenAI Base URL은 요청이 여전히 Cursor 서버를 거치므로 공개 HTTPS 엔드포인트가 필요합니다. 로컬 Ollama 모델에는 ngrok이나 Cloudflare Tunnel 같은 터널이 필요하며 요청 컨텍스트도 Cursor를 거치므로 순수한 로컬 설정이 아닙니다.',
          },
          {
            q: 'GitHub Copilot은 로컬 LLM을 지원하나요?',
            a: '부분적으로 지원합니다. VS Code는 Ollama 같은 로컬 모델용 자체 모델 사용(BYOK)을 지원하지만 채팅과 보조 작업에 한정되며, 문서에 따르면 인라인 제안에는 로컬 모델을 연결할 수 없습니다. 인라인 제안과 Copilot의 나머지 기능은 계속 Copilot 서비스를 사용합니다.',
          },
          {
            q: 'Continue.dev를 계속 써도 안전한가요?',
            a: '아직 동작하지만 개발이 중단되었습니다. 최종 릴리스는 2026년 6월 19일의 2.0.0이고 저장소 README는 더 이상 적극적으로 유지보수되지 않으며 읽기 전용이라고 밝히며 마지막 커밋은 2026년 7월 21일입니다. 버그 수정이나 보안 업데이트를 받을 수 없으므로 새 설정은 Cline으로 시작하세요.',
          },
          {
            q: '코딩용 로컬 LLM에는 어떤 하드웨어가 필요한가요?',
            a: '7–8B급 모델에는 VRAM 또는 메모리 약 8GB, 24–27B급 모델에는 16GB 이상이 필요합니다. Cline 문서는 작거나 양자화된 모델에 RAM 16–32GB, 더 큰 모델에 64GB 이상을 권장합니다. 메모리가 부족하면 클라우드 도구가 현실적인 선택입니다.',
          },
          {
            q: '코딩 자동완성에 가장 좋은 로컬 모델은 무엇인가요?',
            a: '자동완성은 낮은 지연 시간이 필요하므로 fill-in-the-middle을 지원하는 작은 모델이 큰 모델보다 낫기도 합니다. 여기의 도구 중 VS Code 문서에는 Copilot 인라인 제안용 로컬 옵션이 없고 Cline은 자동완성이 아니라 에이전트입니다. 메모리 크기별 모델 선택은 관련 글의 코딩용 모델 순위를 참고하세요.',
          },
          {
            q: 'Sourcegraph Cody는 아직 이용할 수 있나요?',
            a: '엔터프라이즈 전용입니다. Sourcegraph는 2025년 7월 23일 Cody Free와 Cody Pro를 종료했고 가격 페이지에는 연간 최소 계약 1만 6천 달러의 엔터프라이즈 요금제만 있습니다. 개인 개발자는 다른 도구를 골라야 합니다.',
          },
          {
            q: 'Cursor와 Cline 중 무엇을 고를까요?',
            a: '무료이며 유지보수되는 로컬 우선 워크플로가 우선이라면 Cline입니다. 완성도 높은 에디터를 원하고 월 8달러부터의 구독을 받아들일 수 있다면 Cursor(현재 Grok Build)입니다. 월 30달러 Premium은 타사 모델을 API 정가로 추가합니다. Cursor의 사용자 지정 엔드포인트는 공개여야 하므로 로컬 옵션으로는 Cline이 더 예측 가능합니다.',
          },
          {
            q: '클라우드 AI 코딩 도구가 더 나은 선택인 경우는 언제인가요?',
            a: '코드가 공개라 프라이버시 제약이 없을 때, 로컬 모델을 돌릴 메모리가 없을 때, 로컬성보다 빠른 설정이 중요할 때입니다. 클라우드 도구는 몇 분이면 생산적이며 어려운 문제에서는 최고의 클라우드 코딩 모델이 로컬 옵션보다 앞섭니다. 그럴 때는 클라우드 모델의 GitHub Copilot이나 Cursor가 현실적인 선택입니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기 자료',
        items: [
          '[로컬 LLM 지원별 AI 코딩 어시스턴트 비교](/ko/local-llms/best-ai-coding-assistant-local-llm) — 이 가이드의 바탕이 되는 더 깊은 기능과 설정 비교.',
          '[코딩 작업용 로컬 LLM 고르기](/ko/local-llms/best-local-llms-for-coding) — 메모리 크기별로 현재 가장 강한 코드 생성 모델.',
          '[Continue.dev 대 Cline 대 Aider](/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 로컬 모델에서의 자동완성, 에이전트 루프, Git 네이티브 워크플로 비교.',
          '[Cline 리뷰](/ko/power-local-llm/cline-review) — 에디터 추천의 전체 리뷰.',
          '[Cursor 로컬 모드 리뷰](/ko/power-local-llm/cursor-local-mode-review) — 로컬 모델에서 Cursor가 동작하는 방식.',
          '[Sourcegraph Cody 리뷰](/ko/power-local-llm/sourcegraph-cody-review) — 요금제 변경 이후 Cody가 제공하는 것.',
          '[Ollama로 첫 로컬 LLM 설정하기](/ko/local-llms/run-first-local-llm) — Cline이 연결하는 Ollama의 단계별 설치.',
          '[로컬 코딩 모델용 GPU 고르기](/ko/local-llms/best-gpus-for-local-llms) — 로컬 코딩 모델의 VRAM 요건.',
          '[2026년 최고의 에이전트형 AI 코딩 어시스턴트: Cursor 대 Windsurf 대 Copilot 대 Cline](/ko/power-local-llm/cursor-vs-windsurf-vs-copilot-cline) -- 에이전트 모드와 가격에 초점을 둔 별도 비교로 Windsurf와 Cline을 다룹니다.',
          '[AI 개발자를 위한 최고의 제휴 프로그램: 개발하면서 수익 창출하기 (2026)](/ko/power-local-llm/best-affiliate-tools-ai-developers-2026) -- 독자가 이미 필요로 하는 AI 도구를 추천하여 수동 소득 창출',
        ],
      },
    },
  },
}
