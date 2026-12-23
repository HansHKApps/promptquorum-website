// Browser Use Review: open-source AI browser agent (Python library, CLI, hosted cloud)
// Slug: browser-use-review
// Companion to: local-operator-review, open-interpreter-review, agent-zero-review
// Sources (all read 2026-12-23, no hands-on testing): browser-use.com, pricing page, docs.browser-use.com model prices, privacy policy, terms of service,
// GitHub repository, README, pyproject.toml, LICENSE, release 1.0.12, playwright.dev, three outside write-ups, localhosted.com listing.
// The request came from the site owner, not from the maker.
// Last upstream update 2026-12-21 (GitHub last push; latest release 1.0.12 on 2026-12-08) => no stale warning.
// Theme: 'Local AI Agents & Tool Use' (same theme as the other agent reviews).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-en.webp',
      title: 'Browser Use Review: Open-Source AI Browser Agent for Python',
      seoTitle: 'Browser Use Review: Pricing, Python Library, Open Source',
      intro:
        'Browser Use, from Browser Use, Inc., is an open-source command-line tool and Python library that lets an AI model operate a real web browser to complete tasks such as filling in forms or collecting data. The same company sells a paid cloud browser and a hosted agent API. This review is based on the maker\'s website, pricing page, GitHub repository and legal pages, read on 23 December 2026; PromptQuorum did not test the software.',
      metaDescription:
        'Browser Use is a Python library and CLI that lets an AI model drive a browser. MIT license per its README, cloud pricing, privacy and limits. Untested.',
      twitterDescription:
        'Browser Use review: an open-source AI browser agent for Python with an optional paid cloud. Pricing, data handling and limits from the maker\'s pages. Untested.',
      audience:
        'Python developers and agent builders who want an AI model to automate web tasks, and readers weighing an MIT-licensed library against a paid cloud browser',
      readTime: '7 min read',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'Browser Use review',
        'Browser Use pricing',
        'Browser Use cost',
        'Browser Use open source',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use cloud',
        'Browser Use alternatives',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use 1.0.12 (released 8 December 2026) is a Python library and CLI in which an AI model drives a real browser by writing code.** Its LICENSE file says MIT; cloud browser and hosted models are paid. PromptQuorum read the maker\'s pages on 23 December 2026, untested.',
      quickAnswerTop: {
        en: {
          question: 'Is Browser Use free, and does it run locally?',
          answer:
            'According to its README, the library is free and MIT-licensed and can drive a Chrome on your own machine. By default it uses a Browser Use Cloud browser and the maker\'s hosted model, which the maker\'s pricing page bills by usage; a local-only setup means choosing a local browser and your own model. PromptQuorum did not test this.',
          bullets: [
            'Needs Python 3.11 or newer; three routes: hosted API, CLI or Python library.',
            'Browsers: Browser Use Cloud, a fresh local Chromium, or your own open Chrome with its logins.',
            'Models: hosted bu-4.0 by default, OpenAI, Anthropic, Google, or a local Ollama model through an OpenAI-compatible endpoint.',
            'The README says its domain limits and secret masking are not a sandbox.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'TL;DR', anchor: 'tldr' },
        { label: 'Overview', anchor: 'overview' },
        { label: 'How to Get It', anchor: 'get-it' },
        { label: 'Features', anchor: 'features' },
        { label: 'Privacy and Data Flow', anchor: 'privacy' },
        { label: 'Pricing and License', anchor: 'pricing' },
        { label: 'Who Should Use It', anchor: 'who-should-use' },
        { label: 'Limits and What PromptQuorum Could Not Verify', anchor: 'who-should-not-use' },
        { label: 'What Outside Reviewers Reported', anchor: 'outside-reports' },
        { label: 'Alternatives', anchor: 'alternatives' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Verdict', anchor: 'verdict' },
        { label: 'Sources', anchor: 'sources' },
        { label: 'Related Reading', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use is an open-source Python library and CLI that lets an AI model control a real browser by writing and running Python, with an optional paid cloud browser and hosted agent from the same company.' },
            { type: 'plain-terms', text: 'You give the agent a task in plain language, it opens a browser, clicks and types through Chrome\'s debugging protocol and returns a result. The model reads the pages, so page content goes to whichever model you configure.' },
          ],
          items: [
            'Maintenance: according to GitHub, read on 23 December 2026, the repository was last pushed to on 21 December 2026 and the latest release, 1.0.12, is from 8 December 2026, so no stale-project warning applies.',
            'License: the LICENSE file says MIT for the library; Browser Use Cloud and its hosted models are separate paid services under the maker\'s terms.',
            'Cost: the maker\'s pricing page lists $0.06 per browser hour and $0.006 for a median web-agent task, with pay as you go and no subscription.',
            'Data: the maker\'s privacy policy says Browser Use, Inc. uses Inputs to train its AI models and may disclose Inputs and Outputs to third-party AI providers.',
            'Local option: the README shows a local Chromium plus an Ollama model through an OpenAI-compatible endpoint.',
            'Release pace: the README advises pinning an exact version; GitHub lists six releases, 1.0.7 to 1.0.12, between 20 November and 8 December 2026.',
          ],
          callouts: [
            { type: 'note', text: 'This review rests on the maker\'s website, pricing page, GitHub repository, README and legal pages, read on 23 December 2026. PromptQuorum did not install or run Browser Use, so success rates, speed and cost per task are not assessed. An agent that clicks and logs in on your behalf can take actions you did not intend. This is general information, not security advice.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Overview',
          content: [
            '**Browser Use is an AI browser agent from Browser Use, Inc.: you describe a task, and a model completes it in a real browser.** Per the README, the model writes Python in one persistent REPL, using the browser-harness helpers and the Chrome DevTools Protocol, and the library runs on Pydantic AI since version 1.0. The README now describes the project as stealth browser infrastructure for AI agents and the library as the open-source browser agent.',
            'The terms of service, last revised on 15 October 2026 according to the page, say Browser Use is headquartered in the United States. GitHub shows the repository was created on 31 October 2024 and last pushed to on 21 December 2026; the latest release, 1.0.12, is from 8 December 2026. The README tells users coming from the 0.x versions to read the migration guide.',
            'The maker\'s pages describe three offers: the open-source library, Browser Use Cloud (stealth browsers with CAPTCHA solving, plus a hosted agent API) and enterprise deployments. The README names the MIT license for the library; the cloud browsers, hosted agent and hosted models are billed services.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'How to Get It',
          content: [
            '**Browser Use has no installer: you use it through a hosted API, a CLI or a Python library, and the library needs Python 3.11 or newer.**',
          ],
          columns: ['Route', 'How to get it'],
          rows: [
            { 'Route': 'Hosted cloud', 'How to get it': '[Browser Use Cloud](https://cloud.browser-use.com): hosted agent API' },
            { 'Route': 'CLI', 'How to get it': '`uv tool install browser-use==1.0.12`' },
            { 'Route': 'Python library', 'How to get it': '`uv add \'browser-use==1.0.12\'` or pip (Python 3.11+)' },
            { 'Route': 'Website', 'How to get it': '[browser-use.com](https://browser-use.com)' },
            { 'Route': 'Source code', 'How to get it': '[GitHub](https://github.com/browser-use/browser-use) (MIT per LICENSE)' },
            { 'Route': 'Privacy policy', 'How to get it': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Python library (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: 'Version read: 1.0.12, released on 8 December 2026 per GitHub Releases and matching pyproject.toml. Last upstream update: GitHub shows the last push on 21 December 2026 (read on 23 December 2026). The README advises pinning an exact version because releases move fast and can break things; GitHub lists six releases, 1.0.7 to 1.0.12, between 20 November and 8 December 2026.',
        },
        features: {
          id: 'features',
          title: 'Features',
          content: [
            '**Everything below is a maker statement from the README or website; none of it was tested by PromptQuorum.**',
          ],
          items: [
            '**An agent that writes Python.** The model works in a REPL against the browser through raw Chrome DevTools Protocol calls and ends with a result.',
            '**Several browser modes.** A Browser Use Cloud browser (the default), a fresh local Chrome or Chromium with a temporary profile, your own open Chrome with your logins, or a copy of one of your Chrome profiles.',
            '**Choice of model.** The hosted bu-4.0 family by default (with bu-4.0-mini and bu-4.0-pro variants), built-in OpenAI, Anthropic and Google classes, any Pydantic AI model string, or an OpenAI-compatible server such as Ollama.',
            '**Typed results, uploads and downloads.** Structured output through a schema, file uploads to pages and downloaded files collected in a workspace folder.',
            '**Secrets and limits.** Domain-scoped secrets masked in logs and results, plus allowed and prohibited domain lists. The README states that neither is a sandbox.',
            '**CLI and MCP.** The README shows the CLI as a way to give Claude Code, Codex or a similar agent browser access, and says `browser-use --mcp` serves the same Python as one `browser_exec` tool.',
            '**Custom tools and web search.** Python functions can be registered as agent tools; an optional web search is billed per search to your Browser Use key.',
            '**A judge step.** After a run, one more request to the same model rates the outcome against the task, using the trace and, unless disabled, screenshots; the result includes a `prompt_injection_detected` field.',
            '**CAPTCHAs.** Cloud browsers solve CAPTCHAs automatically; the README adds that results depend on the site and that no configuration guarantees success.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacy and Data Flow',
          content: [
            '**Browser Use sends what the agent sees to a model, so page content, screenshots and your task text leave your computer unless both the browser and the model are local.** In the default setup the model is the maker\'s hosted gateway and the browser runs in Browser Use Cloud; the README FAQ describes a local Chromium with a local Ollama model, in which case the browser and the model both run on your machine.',
            'The privacy policy names Browser Use, Inc. as the responsible entity and lists user-provided inputs and prompts among the data it collects. It says the company uses Inputs to train its AI models, may disclose Inputs and Outputs to third-party AI providers, and advises not to provide content you do not want the AI agent to process. Card payments go through Stripe. The policy is written for the maker\'s Services; PromptQuorum found no statement on whether it applies to running the open-source library with your own keys.',
            'The README adds that anonymous telemetry events are recorded when telemetry is enabled, that the judge step can send screenshots to the model, and that the live-view link of a cloud browser lets anyone who has it control that browser. It also says the local Chromium and Chrome-profile modes open a debugging port with no authentication on 127.0.0.1, so other local users on a shared machine could attach to that browser and its logins; it recommends a container or Browser Use Cloud there. PromptQuorum did not check how that port behaves in Docker or on other install routes and has not inspected network traffic.',
            'Driving your own open Chrome gives the agent access to the sites you are logged into, and page text becomes part of the model\'s input, so a malicious page can try to steer the agent. The maker\'s homepage lists a US or EU cloud, with EU runs staying in Frankfurt; PromptQuorum did not verify this.',
          ],
          callouts: [
            { type: 'note', text: 'These are the maker\'s statements, not audit results. For work or customer accounts, read the privacy policy and terms first and use a separate browser profile. The maker\'s terms of service list "data mining, robots, scraping, or similar data gathering or extraction methods" among prohibited conduct for users of its service, and automating another website can breach that site\'s terms, so check them before running an agent, especially with CAPTCHA-solving or stealth features. PromptQuorum is not giving legal advice; read the terms yourself.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Pricing and License',
          content: [
            '**According to its README, the library carries no fee under the MIT license; the maker\'s pricing page bills the cloud browser and hosted agent by usage.**',
            'The pricing page, read on 23 December 2026, lists $0.06 per browser hour (billed per minute, stealth and CAPTCHA solving included) and $0.006 for a median web-agent task, and about $0.03 to $0.05 for a typical task on GPT-6 Luna, based on runs it dates 17 November 2026. It describes pay as you go with no subscription, a $1 sign-up credit for Google, GitHub, Microsoft or Apple sign-ups, and top-ups that do not expire. Concurrent browsers unlock by total paid: 10 at once from $0, 50 at once after $100. Enterprise terms are offered through sales. Model usage through your own provider is billed by that provider.',
            'The maker\'s docs list hosted model prices per million tokens, for example $1.80 input and $9.00 output for bu-4.0. The terms of service say payments are final and non-refundable, unless otherwise determined by Browser Use. Some third-party review sites list monthly plans; the maker\'s pricing page read on 23 December 2026 does not.',
          ],
          columns: ['Option', 'Price', 'Notes'],
          rows: [
            { 'Option': 'Library', 'Price': '$0', 'Notes': 'MIT license per README, runs on your machine' },
            { 'Option': 'Cloud browsers', 'Price': '$0.06/browser hour', 'Notes': 'Per minute; stealth, CAPTCHA included' },
            { 'Option': 'Web agents', 'Price': '$0.006/task (median)', 'Notes': 'bu-ultrafast; typical GPT-6 Luna task $0.03-0.05' },
            { 'Option': 'Hosted bu-4.0 model', 'Price': '$1.80 in / $9.00 out', 'Notes': 'Per 1M tokens, maker\'s docs' },
          ],
          note: 'Prices are the maker\'s figures in US dollars, read on 23 December 2026 on browser-use.com/pricing and docs.browser-use.com. The task price is described as a median, so individual tasks can cost more or less. PromptQuorum did not test this.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            'Python developers who want an AI model to automate web tasks and accept a young, fast-moving library.',
            'People who already run Claude Code, Codex or a similar agent and want to give it browser access through the CLI, as the README describes.',
            'Teams that want to try a local Ollama model driving a local browser, accepting that quality with small local models was not tested here.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limits and What PromptQuorum Could Not Verify',
          content: [
            '**Browser Use is a poor fit if page content must not reach a third-party model, and many details remain unverified.**',
          ],
          items: [
            'Not a fit: tasks on accounts where an AI acting for you is not allowed, or where a wrong click costs money or data; the README itself says its safeguards are not a sandbox.',
            'Not a fit: users who want a double-click installer; PromptQuorum found none on the pages it read.',
            'Not a fit: content you do not want used for model training, if you use the maker\'s hosted services; its privacy policy says Inputs are used to train its AI models.',
            'Unverified: task success rates, speed and cost per task. The README shows a benchmark chart, and the website lists Stealth Bench V2 at 97.6% (dated 8 December 2026), BrowserArena at 91% and ComputeSDK at 97%; these are the maker\'s statements and PromptQuorum did not reproduce them.',
            'Unverified: how well local models drive the browser. The README shows the Ollama setup but gives no quality figures.',
            'Unverified: stealth, CAPTCHA solving and bot-detection claims, which depend on the site and are the maker\'s statements.',
            'Unverified: enterprise statements on the website (SOC 2 Type II, a free self-serve HIPAA BAA for the US, EU cloud in Frankfurt, on-premise deployment); PromptQuorum saw no audit report.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: 'What Outside Reviewers Reported',
          content: [
            '**Three independent write-ups read on 23 December 2026 give mixed, dated results; PromptQuorum did not reproduce any of them, and all predate version 1.0.12.**',
          ],
          items: [
            'PC-WELT, 15 April 2026 (German): in its test of the hosted service, a request for ten tortilla recipes from the German recipe site Chefkoch returned one recipe, while ChatGPT\'s agent mode returned eight of the first ten; the article says Browser Use did not convince in its tests. It also noted that step-based billing made costs hard to predict in advance.',
            'GIGAZINE, 17 May 2026 (Japanese): asked directly, Google Gemini named three articles that were not the newest on GIGAZINE\'s tasting category; Browser Use\'s cloud version retrieved the three newest titles. The article also warns that some sites\' terms of service restrict automated data collection.',
            'Dale Seo\'s engineering blog (Korean, 27 March 2026, revised 22 October 2026): each step involves a model call that takes about 2 to 5 seconds and costs tokens, so the author suggests running predictable repeat tasks as Playwright scripts and giving Browser Use only the pages that change often or need judgment.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternatives',
          content: [
            '**Browser Use is a browser-specific agent; the alternatives below range from scripted browser automation to broader computer or coding agents.** PromptQuorum has not compared them hands-on.',
          ],
          columns: ['Tool', 'Noted in sources'],
          rows: [
            { 'Tool': 'Browser Use', 'Noted in sources': 'Browser-only agent library and CLI; MIT per README; optional paid cloud' },
            { 'Tool': '[Playwright](https://playwright.dev)', 'Noted in sources': 'Microsoft\'s API for Chromium, Firefox and WebKit; scripted, with a Playwright MCP server for agents' },
            { 'Tool': '[Nanobrowser](/power-local-llm/nanobrowser-review)', 'Noted in sources': 'Chrome and Edge extension whose agent works in your own browser' },
            { 'Tool': '[Local Operator](/power-local-llm/local-operator-review)', 'Noted in sources': 'Desktop app for agents that run code on your computer; MIT' },
            { 'Tool': '[Open Interpreter](/power-local-llm/open-interpreter-review)', 'Noted in sources': 'Lets a model control your computer and run code' },
            { 'Tool': '[Agent Zero](/power-local-llm/agent-zero-review)', 'Noted in sources': 'Self-hosted agent in Docker with a web interface' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'Is Browser Use free?',
              a: 'According to its README, the Python library is free under the MIT license. Browser Use Cloud and the hosted models are billed by usage per the maker\'s pricing page, and API providers charge separately if you use your own keys. PromptQuorum did not test the software.',
            },
            {
              q: 'How much does Browser Use cost?',
              a: 'The maker\'s pricing page, read on 23 December 2026, lists $0.06 per browser hour and $0.006 per median web-agent task, with pay as you go and no subscription. The page also lists about $0.03 to $0.05 for a typical task on GPT-6 Luna, based on runs it dates 17 November 2026, so real costs depend on the task and model.',
            },
            {
              q: 'Is Browser Use open source, and where is the code?',
              a: 'The LICENSE file in the [GitHub repository](https://github.com/browser-use/browser-use) says MIT, and GitHub shows a last push on 21 December 2026. The README says the cloud browsers and hosted agent are separate services billed by usage.',
            },
            {
              q: 'Can Browser Use run with a local model?',
              a: 'Yes, per the README FAQ: use a local Chromium and an OpenAI-compatible local endpoint such as Ollama on localhost port 11434. PromptQuorum has not tried it, and the sources give no minimum model size.',
            },
            {
              q: 'Which models does Browser Use work with?',
              a: 'The README names the hosted bu-4.0 models (default), OpenAI, Anthropic and Google classes, any Pydantic AI model string, and OpenAI-compatible servers such as Ollama. It gives no quality comparison between them.',
            },
            {
              q: 'Does Browser Use use my data to train models?',
              a: 'The privacy policy, read on 23 December 2026, says Browser Use, Inc. uses Inputs to train its AI models, and that if you do not want the AI agent to process certain content you should not provide it. It applies to the maker\'s Services; PromptQuorum found no statement on the open-source library with your own keys.',
            },
            {
              q: 'Does it use my own Chrome and logins?',
              a: 'It can: the Chrome mode drives the Chrome you have open, with your logins, after you enable remote debugging once in chrome://inspect. A temporary copy of a profile is also possible. This gives the agent access to those sessions, so use a separate profile for risky tasks.',
            },
            {
              q: 'Which version should I use?',
              a: 'The version read is 1.0.12 from 8 December 2026. The README says to pin an exact version rather than a range, and the 1.0 line rewrote the agent, so read the migration guide when coming from 0.x.',
            },
            {
              q: 'Where is Browser Use based?',
              a: 'The terms of service say Browser Use is headquartered in the United States and are governed by California law. The privacy policy names Browser Use, Inc. as the responsible entity.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            '**Browser Use is worth evaluating if you want to script an AI model driving a real browser from Python and accept that the default setup sends page content to hosted services.**',
            'Per its LICENSE file it is MIT-licensed, it is actively released (last push on 21 December 2026, release 1.0.12 on 8 December 2026) and the README shows a local Chrome with a local Ollama model. The trade-offs: no installer, fast-moving releases that the README says can break things, safeguards that are not a sandbox, paid cloud defaults, a privacy policy that says Inputs are used to train models, and claims about success rates, stealth and security that rest on the maker\'s own statements. PromptQuorum did not test it; try it first on a throwaway profile and a low-risk task.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Browser Use website](https://browser-use.com) — products, pricing and enterprise statements, read on 23 December 2026.',
            '[Pricing page](https://browser-use.com/pricing) — browser, task and credit prices, read on 23 December 2026.',
            '[Model prices in the maker\'s docs](https://docs.browser-use.com/cloud/agent/models) — hosted model token prices, read on 23 December 2026.',
            '[GitHub repository](https://github.com/browser-use/browser-use) — repository facts and last push, read on 23 December 2026.',
            '[README](https://github.com/browser-use/browser-use#readme) — install paths, browser modes, models, security notes and FAQ, read on 23 December 2026.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — MIT license, read on 23 December 2026.',
            '[Release 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — latest release, published 8 December 2026, read on 23 December 2026.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — version and Python 3.11+ requirement, read on 23 December 2026.',
            '[Privacy policy](https://browser-use.com/privacy) — responsible entity, data collected, model training and disclosure, read on 23 December 2026.',
            '[Terms of service](https://browser-use.com/legal/terms-of-service) — last revised 15 October 2026, headquartered in the United States, California law, refunds and prohibited conduct, read on 23 December 2026.',
            '[Playwright](https://playwright.dev) — what Playwright and Playwright MCP are, read on 23 December 2026.',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — 15 April 2026 test of the hosted service (German), read on 23 December 2026.',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — 17 May 2026 review (Japanese), read on 23 December 2026.',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — engineering blog post (Korean, 27 March 2026, revised 22 October 2026), read on 23 December 2026.',
            '[Localhosted listing](https://localhosted.com/browser-use) — directory listing with tags, read on 23 December 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Local Operator Review](/power-local-llm/local-operator-review) — a desktop app for agents that run code on your computer.',
            '[Open Interpreter Review](/power-local-llm/open-interpreter-review) — an agent that lets a model control your computer and run code.',
            '[Agent Zero Review](/power-local-llm/agent-zero-review) — a self-hosted agent that runs in Docker.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
            '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — a free open-source Chrome and Edge extension whose agent clicks and types in your own browser, with a cloud model or a local Ollama or LM Studio model.',
          ],
        },
      },
    },
    de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-de.webp',
      title: 'Browser Use Rezension: Open-Source-KI-Browser-Agent für Python',
      seoTitle: 'Browser Use Rezension: Preise, Python-Bibliothek, Kosten',
      intro:
        'Browser Use ist eine Open-Source-Python-Bibliothek und ein Kommandozeilenwerkzeug von Browser Use, Inc., mit dem ein KI-Modell einen echten Webbrowser bedient, etwa um Formulare auszufüllen oder Daten zu sammeln. Dasselbe Unternehmen verkauft zudem einen kostenpflichtigen Cloud-Browser und eine gehostete Agent-API. Diese Rezension beruht auf Website, Preisseite, GitHub-Repository und Rechtstexten des Herstellers, gelesen am 23. Dezember 2026; PromptQuorum hat die Software nicht getestet.',
      metaDescription:
        'Was ist Browser Use? Python-Bibliothek und CLI, mit der ein KI-Modell einen Browser steuert. Lizenz laut README MIT, Cloud-Kosten, Datenschutz. Ungetestet.',
      twitterDescription:
        'Browser Use Rezension: ein Open-Source-KI-Browser-Agent für Python mit optionaler kostenpflichtiger Cloud. Preise, Datenfluss und Grenzen laut Herstellerseiten. Ungetestet.',
      audience:
        'Python-Entwickler und Agenten-Bauer, die Web-Aufgaben von einem KI-Modell automatisieren lassen wollen, sowie Leser, die eine MIT-lizenzierte Bibliothek mit einem kostenpflichtigen Cloud-Browser vergleichen',
      readTime: '7 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'Browser Use Rezension',
        'was ist Browser Use',
        'Browser Use Kosten',
        'Browser Use Preise',
        'Browser Use Datenschutz',
        'Browser Use Open Source',
        'Browser Use Python',
        'Browser Use Ollama',
        'Browser Use Alternativen',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use (Version 1.0.12, veröffentlicht am 8. Dezember 2026) ist eine Python-Bibliothek mit CLI, in der ein KI-Modell einen echten Browser bedient, indem es Code schreibt.** Laut LICENSE-Datei gilt MIT; Cloud-Browser und gehostete Modelle kosten. PromptQuorum las die Herstellerseiten am 23. Dezember 2026 und testete nicht.',
      quickAnswerTop: {
        de: {
          question: 'Ist Browser Use kostenlos, und läuft es lokal?',
          answer:
            'Laut README ist die Bibliothek kostenlos und MIT-lizenziert und kann ein Chrome auf Ihrem eigenen Rechner steuern. Standardmäßig nutzt sie jedoch einen Browser von Browser Use Cloud und das gehostete Modell des Herstellers, die laut Preisseite nutzungsabhängig abgerechnet werden; für eine rein lokale Einrichtung wählen Sie einen lokalen Browser und ein eigenes Modell. PromptQuorum hat das nicht getestet.',
          bullets: [
            'Erfordert Python 3.11 oder neuer; drei Wege: gehostete API, CLI oder Python-Bibliothek.',
            'Browser: Browser Use Cloud, ein frisches lokales Chromium oder Ihr eigenes geöffnetes Chrome mit Ihren Anmeldungen.',
            'Modelle: standardmäßig das gehostete bu-4.0, außerdem OpenAI, Anthropic, Google oder ein lokales Ollama-Modell über einen OpenAI-kompatiblen Endpunkt.',
            'Laut README sind Domain-Beschränkungen und Geheimnis-Maskierung keine Sandbox.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Zusammenfassung', anchor: 'tldr' },
        { label: 'Überblick', anchor: 'overview' },
        { label: 'So bekommen Sie die Software', anchor: 'get-it' },
        { label: 'Funktionen', anchor: 'features' },
        { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
        { label: 'Preise und Lizenz', anchor: 'pricing' },
        { label: 'Für wen geeignet', anchor: 'who-should-use' },
        { label: 'Grenzen und was PromptQuorum nicht prüfen konnte', anchor: 'who-should-not-use' },
        { label: 'Was andere Tester berichten', anchor: 'outside-reports' },
        { label: 'Alternativen', anchor: 'alternatives' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Fazit', anchor: 'verdict' },
        { label: 'Quellen', anchor: 'sources' },
        { label: 'Weiterführende Artikel', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Zusammenfassung',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use ist eine Open-Source-Python-Bibliothek mit CLI, mit der ein KI-Modell einen echten Browser steuert, indem es Python schreibt und ausführt, optional mit kostenpflichtigem Cloud-Browser und gehostetem Agenten desselben Unternehmens.' },
            { type: 'plain-terms', text: 'Sie geben dem Agenten eine Aufgabe in einfacher Sprache, er öffnet einen Browser, klickt und tippt über das Debugging-Protokoll von Chrome und liefert ein Ergebnis. Das Modell liest die Seiten, daher gelangt der Seiteninhalt zu dem Modell, das Sie konfigurieren.' },
          ],
          items: [
            'Pflege: Laut GitHub (gelesen am 23. Dezember 2026) wurde das Repository zuletzt am 21. Dezember 2026 aktualisiert, das neueste Release 1.0.12 stammt vom 8. Dezember 2026; eine Warnung vor einem veralteten Projekt entfällt.',
            'Lizenz: Laut LICENSE-Datei gilt MIT für die Bibliothek; Browser Use Cloud und die gehosteten Modelle sind getrennte kostenpflichtige Dienste nach den Bedingungen des Herstellers.',
            'Kosten: Die Preisseite des Herstellers nennt 0,06 US-Dollar pro Browser-Stunde und 0,006 US-Dollar für eine mediane Web-Agent-Aufgabe, abgerechnet nach Nutzung und ohne Abonnement.',
            'Daten: Laut Datenschutzerklärung des Herstellers verwendet Browser Use, Inc. Eingaben (Inputs) zum Training seiner KI-Modelle und darf Eingaben und Ausgaben an KI-Anbieter Dritter weitergeben.',
            'Lokale Option: Das README zeigt ein lokales Chromium mit einem Ollama-Modell über einen OpenAI-kompatiblen Endpunkt.',
            'Release-Tempo: Das README empfiehlt, eine exakte Version festzulegen; GitHub listet sechs Releases, 1.0.7 bis 1.0.12, zwischen dem 20. November und dem 8. Dezember 2026.',
          ],
          callouts: [
            { type: 'note', text: 'Diese Rezension beruht auf Website, Preisseite, GitHub-Repository, README und Rechtstexten des Herstellers, gelesen am 23. Dezember 2026. PromptQuorum hat Browser Use weder installiert noch ausgeführt; Erfolgsquoten, Geschwindigkeit und Kosten pro Aufgabe wurden daher nicht bewertet. Ein Agent, der in Ihrem Namen klickt und sich anmeldet, kann Aktionen ausführen, die Sie nicht beabsichtigt haben. Dies sind allgemeine Informationen, keine Sicherheitsberatung.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Überblick',
          content: [
            '**Browser Use ist ein KI-Browser-Agent von Browser Use, Inc.: Sie beschreiben eine Aufgabe, und ein Modell erledigt sie in einem echten Browser.** Laut README schreibt das Modell Python in einer persistenten REPL, nutzt die Hilfsfunktionen von browser-harness und das Chrome DevTools Protocol; seit Version 1.0 setzt die Bibliothek auf Pydantic AI auf. Das README beschreibt das Projekt inzwischen als Stealth-Browser-Infrastruktur für KI-Agenten und die Bibliothek als den quelloffenen Browser-Agenten.',
            'Laut Nutzungsbedingungen, die nach Angabe der Seite zuletzt am 15. Oktober 2026 überarbeitet wurden, hat Browser Use seinen Hauptsitz in den Vereinigten Staaten. GitHub zeigt, dass das Repository am 31. Oktober 2024 angelegt und zuletzt am 21. Dezember 2026 aktualisiert wurde; das neueste Release 1.0.12 stammt vom 8. Dezember 2026. Das README verweist Nutzer der 0.x-Versionen auf den Migrationsleitfaden.',
            'Die Herstellerseiten beschreiben drei Angebote: die Open-Source-Bibliothek, Browser Use Cloud (Stealth-Browser mit CAPTCHA-Lösung sowie eine gehostete Agent-API) und Enterprise-Bereitstellungen. Das README nennt für die Bibliothek die MIT-Lizenz; Cloud-Browser, gehosteter Agent und gehostete Modelle sind abgerechnete Dienste.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'So bekommen Sie die Software',
          content: [
            '**Browser Use hat keinen Installer: Sie nutzen es über eine gehostete API, eine CLI oder eine Python-Bibliothek, und die Bibliothek erfordert Python 3.11 oder neuer.**',
          ],
          columns: ['Weg', 'So bekommen Sie es'],
          rows: [
            { 'Weg': 'Gehostete Cloud', 'So bekommen Sie es': '[Browser Use Cloud](https://cloud.browser-use.com): gehostete Agent-API' },
            { 'Weg': 'CLI', 'So bekommen Sie es': '`uv tool install browser-use==1.0.12`' },
            { 'Weg': 'Python-Bibliothek', 'So bekommen Sie es': '`uv add \'browser-use==1.0.12\'` oder pip (Python 3.11+)' },
            { 'Weg': 'Website', 'So bekommen Sie es': '[browser-use.com](https://browser-use.com)' },
            { 'Weg': 'Quellcode', 'So bekommen Sie es': '[GitHub](https://github.com/browser-use/browser-use) (MIT laut LICENSE)' },
            { 'Weg': 'Datenschutzerklärung', 'So bekommen Sie es': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Python-Bibliothek (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: 'Gelesene Version: 1.0.12, veröffentlicht am 8. Dezember 2026 laut GitHub Releases und übereinstimmend mit pyproject.toml. Letzte Aktualisierung des Projekts: GitHub zeigt den letzten Push am 21. Dezember 2026 (gelesen am 23. Dezember 2026). Das README empfiehlt, eine exakte Version festzulegen, weil Releases schnell erscheinen und Dinge kaputt machen können; GitHub listet sechs Releases, 1.0.7 bis 1.0.12, zwischen dem 20. November und dem 8. Dezember 2026.',
        },
        features: {
          id: 'features',
          title: 'Funktionen',
          content: [
            '**Alles Folgende sind Angaben des Herstellers aus README oder Website; PromptQuorum hat nichts davon getestet.**',
          ],
          items: [
            '**Ein Agent, der Python schreibt.** Das Modell arbeitet in einer REPL über rohe Aufrufe des Chrome DevTools Protocol am Browser und schließt mit einem Ergebnis ab.',
            '**Mehrere Browser-Modi.** Ein Browser von Browser Use Cloud (Standard), ein frisches lokales Chrome oder Chromium mit temporärem Profil, Ihr eigenes geöffnetes Chrome mit Ihren Anmeldungen oder eine Kopie eines Ihrer Chrome-Profile.',
            '**Modellwahl.** Standardmäßig die gehostete bu-4.0-Familie (mit den Varianten bu-4.0-mini und bu-4.0-pro), eingebaute Klassen für OpenAI, Anthropic und Google, jede Pydantic-AI-Modellangabe oder ein OpenAI-kompatibler Server wie Ollama.',
            '**Typisierte Ergebnisse, Uploads und Downloads.** Strukturierte Ausgabe über ein Schema, Datei-Uploads auf Seiten und heruntergeladene Dateien in einem Arbeitsordner.',
            '**Geheimnisse und Grenzen.** Domain-bezogene Geheimnisse, die in Protokollen und Ergebnissen maskiert werden, sowie Listen erlaubter und verbotener Domains. Das README stellt klar, dass beides keine Sandbox ist.',
            '**CLI und MCP.** Das README zeigt die CLI als Weg, Claude Code, Codex oder einem ähnlichen Agenten Browserzugriff zu geben, und nennt `browser-use --mcp`, das dasselbe Python als ein Werkzeug `browser_exec` bereitstellt.',
            '**Eigene Werkzeuge und Websuche.** Python-Funktionen lassen sich als Agent-Werkzeuge registrieren; eine optionale Websuche wird pro Suche über Ihren Browser-Use-Schlüssel abgerechnet.',
            '**Ein Bewertungsschritt.** Nach einem Lauf bewertet eine weitere Anfrage an dasselbe Modell das Ergebnis gegen die Aufgabe, anhand des Verlaufs und, sofern nicht deaktiviert, von Screenshots; das Ergebnis enthält ein Feld `prompt_injection_detected`.',
            '**CAPTCHAs.** Cloud-Browser lösen CAPTCHAs automatisch; das README ergänzt, dass die Ergebnisse von der Website abhängen und keine Konfiguration Erfolg garantiert.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Datenschutz und Datenfluss',
          content: [
            '**Browser Use sendet, was der Agent sieht, an ein Modell; Seiteninhalte, Screenshots und Ihr Aufgabentext verlassen Ihren Rechner daher, sofern nicht Browser und Modell beide lokal laufen.** In der Standardeinrichtung ist das Modell das gehostete Gateway des Herstellers und der Browser läuft in Browser Use Cloud; die README-FAQ beschreibt ein lokales Chromium mit einem lokalen Ollama-Modell, bei dem Browser und Modell beide auf Ihrem Rechner laufen.',
            'Die Datenschutzerklärung nennt Browser Use, Inc. als verantwortliche Stelle und führt vom Nutzer bereitgestellte Eingaben und Prompts unter den erhobenen Daten auf. Sie sagt, dass das Unternehmen Eingaben zum Training seiner KI-Modelle verwendet, Eingaben und Ausgaben an KI-Anbieter Dritter weitergeben kann und dass Sie Inhalte, die der KI-Agent nicht verarbeiten soll, gar nicht erst eingeben sollten. Kartenzahlungen laufen über Stripe. Die Erklärung ist für die Dienste des Herstellers geschrieben; PromptQuorum fand keine Aussage dazu, ob sie auch gilt, wenn Sie die Open-Source-Bibliothek mit eigenen Schlüsseln betreiben.',
            'Das README ergänzt, dass anonyme Telemetrieereignisse erfasst werden, wenn Telemetrie aktiviert ist, dass der Bewertungsschritt Screenshots an das Modell senden kann und dass der Live-View-Link eines Cloud-Browsers jedem, der ihn hat, die Steuerung dieses Browsers erlaubt. Außerdem öffnen die Modi mit lokalem Chromium und Chrome-Profil laut README einen Debugging-Port ohne Authentifizierung auf 127.0.0.1, sodass andere lokale Nutzer auf einem gemeinsam genutzten Rechner auf diesen Browser und seine Anmeldungen zugreifen könnten; dort empfiehlt es einen Container oder Browser Use Cloud. PromptQuorum hat nicht geprüft, wie sich dieser Port in Docker oder bei anderen Installationswegen verhält, und hat den Netzwerkverkehr nicht untersucht.',
            'Wenn der Agent Ihr eigenes geöffnetes Chrome steuert, erhält er Zugriff auf die Seiten, bei denen Sie angemeldet sind, und Seitentext wird Teil der Modelleingabe, sodass eine bösartige Seite versuchen kann, den Agenten zu lenken. Die Startseite des Herstellers nennt eine US- oder EU-Cloud, bei der EU-Läufe in Frankfurt bleiben; PromptQuorum hat das nicht überprüft.',
          ],
          callouts: [
            { type: 'note', text: 'Dies sind Angaben des Herstellers, keine Prüfergebnisse. Lesen Sie bei Arbeits- oder Kundenkonten zuerst Datenschutzerklärung und Nutzungsbedingungen und verwenden Sie ein separates Browser-Profil. Die Nutzungsbedingungen des Herstellers führen unter den untersagten Handlungen für Nutzer seines Dienstes das Data Mining, den Einsatz von Robotern, Scraping und ähnliche Methoden der Datensammlung oder -extraktion auf, und die Automatisierung einer fremden Website kann gegen deren Nutzungsbedingungen verstoßen; prüfen Sie diese, bevor Sie einen Agenten ansetzen, insbesondere bei CAPTCHA-Lösung oder Stealth-Funktionen. PromptQuorum gibt keine Rechtsberatung; lesen Sie die Bedingungen selbst.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Preise und Lizenz',
          content: [
            '**Laut README ist die Bibliothek unter der MIT-Lizenz kostenlos; die Preisseite des Herstellers rechnet Cloud-Browser und gehosteten Agenten nutzungsabhängig ab.**',
            'Die Preisseite, gelesen am 23. Dezember 2026, nennt 0,06 US-Dollar pro Browser-Stunde (minutengenau abgerechnet, Stealth und CAPTCHA-Lösung inklusive), 0,006 US-Dollar für eine mediane Web-Agent-Aufgabe und etwa 0,03 bis 0,05 US-Dollar für eine typische Aufgabe mit GPT-6 Luna, gestützt auf Läufe, die sie auf den 17. November 2026 datiert. Sie beschreibt Abrechnung nach Nutzung ohne Abonnement, ein Startguthaben von 1 US-Dollar bei Anmeldung über Google, GitHub, Microsoft oder Apple sowie Aufladungen, die nicht verfallen. Gleichzeitige Browser werden nach der Gesamtsumme der Zahlungen freigeschaltet: 10 gleichzeitig ab 0 US-Dollar, 50 gleichzeitig nach 100 US-Dollar. Enterprise-Konditionen werden über den Vertrieb angeboten. Die Modellnutzung über Ihren eigenen Anbieter rechnet dieser selbst ab.',
            'Die Dokumentation des Herstellers nennt Preise für gehostete Modelle pro Million Tokens, etwa 1,80 US-Dollar für Eingabe und 9,00 US-Dollar für Ausgabe bei bu-4.0. Laut Nutzungsbedingungen sind Zahlungen endgültig und nicht erstattungsfähig, sofern Browser Use nichts anderes bestimmt. Einige Bewertungsseiten Dritter nennen Monatstarife; die am 23. Dezember 2026 gelesene Preisseite des Herstellers nennt keine.',
          ],
          columns: ['Option', 'Preis', 'Hinweise'],
          rows: [
            { 'Option': 'Bibliothek', 'Preis': '0 $', 'Hinweise': 'MIT laut README, läuft auf Ihrem Rechner' },
            { 'Option': 'Cloud-Browser', 'Preis': '0,06 $/Browser-Std.', 'Hinweise': 'Pro Minute; Stealth, CAPTCHA inklusive' },
            { 'Option': 'Web-Agenten', 'Preis': '0,006 $/Aufgabe (Median)', 'Hinweise': 'bu-ultrafast; typisch 0,03-0,05 $ mit GPT-6 Luna' },
            { 'Option': 'Gehostetes Modell bu-4.0', 'Preis': '1,80 $ ein / 9,00 $ aus', 'Hinweise': 'Pro 1 Mio. Tokens, Herstellerdoku' },
          ],
          note: 'Die Preise sind Herstellerangaben in US-Dollar, gelesen am 23. Dezember 2026 auf browser-use.com/pricing und docs.browser-use.com. Der Aufgabenpreis wird als Median beschrieben, einzelne Aufgaben können also mehr oder weniger kosten. PromptQuorum hat das nicht getestet.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen geeignet',
          items: [
            'Python-Entwickler, die Web-Aufgaben von einem KI-Modell automatisieren lassen wollen und eine junge, sich schnell ändernde Bibliothek akzeptieren.',
            'Menschen, die bereits Claude Code, Codex oder einen ähnlichen Agenten nutzen und ihm über die CLI Browserzugriff geben möchten, wie es das README beschreibt.',
            'Teams, die ein lokales Ollama-Modell mit einem lokalen Browser ausprobieren wollen und akzeptieren, dass die Qualität mit kleinen lokalen Modellen hier nicht getestet wurde.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Grenzen und was PromptQuorum nicht prüfen konnte',
          content: [
            '**Browser Use passt schlecht, wenn Seiteninhalte nicht an ein Drittanbieter-Modell gelangen dürfen, und viele Details bleiben ungeprüft.**',
          ],
          items: [
            'Nicht geeignet: Aufgaben auf Konten, bei denen eine KI in Ihrem Namen nicht erlaubt ist oder ein falscher Klick Geld oder Daten kostet; das README selbst sagt, seine Schutzmaßnahmen seien keine Sandbox.',
            'Nicht geeignet: Nutzer, die einen Installer mit Doppelklick wollen; PromptQuorum fand auf den gelesenen Seiten keinen.',
            'Nicht geeignet: Inhalte, die nicht zum Modelltraining verwendet werden sollen, wenn Sie die gehosteten Dienste des Herstellers nutzen; laut Datenschutzerklärung werden Eingaben zum Training seiner KI-Modelle verwendet.',
            'Ungeprüft: Erfolgsquoten, Geschwindigkeit und Kosten pro Aufgabe. Das README zeigt eine Benchmark-Grafik, und die Website nennt Stealth Bench V2 mit 97,6 % (datiert auf den 8. Dezember 2026), BrowserArena mit 91 % und ComputeSDK mit 97 %; das sind Herstellerangaben, und PromptQuorum hat sie nicht nachgestellt.',
            'Ungeprüft: wie gut lokale Modelle den Browser steuern. Das README zeigt die Ollama-Einrichtung, nennt aber keine Qualitätswerte.',
            'Ungeprüft: Aussagen zu Stealth, CAPTCHA-Lösung und Bot-Erkennung, die von der Website abhängen und Herstellerangaben sind.',
            'Ungeprüft: Unternehmensaussagen auf der Website (SOC 2 Type II, ein kostenloser Self-Service-HIPAA-BAA für die USA, EU-Cloud in Frankfurt, On-Premise-Betrieb); PromptQuorum sah keinen Prüfbericht.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: 'Was andere Tester berichten',
          content: [
            '**Drei unabhängige Beiträge, gelesen am 23. Dezember 2026, liefern gemischte, datierte Ergebnisse; PromptQuorum hat keines davon nachgestellt, und alle sind älter als Version 1.0.12.**',
          ],
          items: [
            'PC-WELT, 15. April 2026 (deutsch): Im Test des gehosteten Dienstes lieferte der Auftrag, zehn Tortilla-Rezepte von der Rezeptseite Chefkoch zu holen, ein Rezept, der Agent-Modus von ChatGPT dagegen acht der ersten zehn; laut Artikel konnte Browser Use in den Tests nicht überzeugen. Außerdem sei die schrittbasierte Abrechnung im Voraus schwer zu kalkulieren.',
            'GIGAZINE, 17. Mai 2026 (japanisch): Auf direkte Nachfrage nannte Google Gemini drei Artikel, die nicht die neuesten der Verkostungs-Kategorie von GIGAZINE waren; die Cloud-Version von Browser Use holte die drei neuesten Titel. Der Artikel warnt außerdem, dass die Nutzungsbedingungen mancher Websites automatisierte Datensammlung einschränken.',
            'Engineering-Blog von Dale Seo (koreanisch, 27. März 2026, aktualisiert am 22. Oktober 2026): Jeder Schritt erfordert einen Modellaufruf, der etwa 2 bis 5 Sekunden dauert und Tokens kostet; der Autor schlägt daher vor, planbare Wiederholungsaufgaben als Playwright-Skripte laufen zu lassen und Browser Use nur Seiten zu geben, die sich oft ändern oder Urteilsvermögen erfordern.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativen',
          content: [
            '**Browser Use ist ein auf den Browser spezialisierter Agent; die folgenden Alternativen reichen von skriptbasierter Browser-Automatisierung bis zu breiteren Computer- oder Coding-Agenten.** PromptQuorum hat sie nicht praktisch verglichen.',
          ],
          columns: ['Tool', 'In den Quellen genannt'],
          rows: [
            { 'Tool': 'Browser Use', 'In den Quellen genannt': 'Reine Browser-Agent-Bibliothek mit CLI; MIT laut README; optionale kostenpflichtige Cloud' },
            { 'Tool': '[Playwright](https://playwright.dev)', 'In den Quellen genannt': 'API von Microsoft für Chromium, Firefox und WebKit; skriptbasiert, mit Playwright-MCP-Server für Agenten' },
            { 'Tool': '[Nanobrowser](/de/power-local-llm/nanobrowser-review)', 'In den Quellen genannt': 'Chrome- und Edge-Erweiterung, deren Agent in Ihrem eigenen Browser arbeitet' },
            { 'Tool': '[Local Operator](/de/power-local-llm/local-operator-review)', 'In den Quellen genannt': 'Desktop-App für Agenten, die Code auf Ihrem Rechner ausführen; MIT' },
            { 'Tool': '[Open Interpreter](/de/power-local-llm/open-interpreter-review)', 'In den Quellen genannt': 'Lässt ein Modell Ihren Computer steuern und Code ausführen' },
            { 'Tool': '[Agent Zero](/de/power-local-llm/agent-zero-review)', 'In den Quellen genannt': 'Selbst gehosteter Agent in Docker mit Weboberfläche' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'Ist Browser Use kostenlos?',
              a: 'Laut README ist die Python-Bibliothek unter der MIT-Lizenz kostenlos. Browser Use Cloud und die gehosteten Modelle werden laut Preisseite des Herstellers nutzungsabhängig abgerechnet; API-Anbieter berechnen separat, wenn Sie eigene Schlüssel verwenden. PromptQuorum hat die Software nicht getestet.',
            },
            {
              q: 'Was kostet Browser Use?',
              a: 'Die am 23. Dezember 2026 gelesene Preisseite des Herstellers nennt 0,06 US-Dollar pro Browser-Stunde und 0,006 US-Dollar pro medianer Web-Agent-Aufgabe, abgerechnet nach Nutzung und ohne Abonnement. Für eine typische Aufgabe mit GPT-6 Luna nennt sie etwa 0,03 bis 0,05 US-Dollar, gestützt auf Läufe, die sie auf den 17. November 2026 datiert; die tatsächlichen Kosten hängen also von Aufgabe und Modell ab.',
            },
            {
              q: 'Ist Browser Use Open Source, und wo liegt der Code?',
              a: 'Die LICENSE-Datei im [GitHub-Repository](https://github.com/browser-use/browser-use) nennt MIT, und GitHub zeigt den letzten Push am 21. Dezember 2026. Laut README sind Cloud-Browser und gehosteter Agent getrennte, nutzungsabhängig abgerechnete Dienste.',
            },
            {
              q: 'Läuft Browser Use mit einem lokalen Modell?',
              a: 'Ja, laut README-FAQ: mit einem lokalen Chromium und einem OpenAI-kompatiblen lokalen Endpunkt wie Ollama auf localhost, Port 11434. PromptQuorum hat das nicht ausprobiert, und die Quellen nennen keine Mindestgröße des Modells.',
            },
            {
              q: 'Mit welchen Modellen arbeitet Browser Use?',
              a: 'Das README nennt die gehosteten bu-4.0-Modelle (Standard), Klassen für OpenAI, Anthropic und Google, jede Pydantic-AI-Modellangabe sowie OpenAI-kompatible Server wie Ollama. Einen Qualitätsvergleich zwischen ihnen gibt es dort nicht.',
            },
            {
              q: 'Verwendet Browser Use meine Daten zum Training von Modellen?',
              a: 'Laut der am 23. Dezember 2026 gelesenen Datenschutzerklärung verwendet Browser Use, Inc. Eingaben zum Training seiner KI-Modelle, und Inhalte, die der KI-Agent nicht verarbeiten soll, sollten Sie gar nicht erst eingeben. Das gilt für die Dienste des Herstellers; zur Open-Source-Bibliothek mit eigenen Schlüsseln fand PromptQuorum keine Aussage.',
            },
            {
              q: 'Nutzt es mein eigenes Chrome und meine Anmeldungen?',
              a: 'Das ist möglich: Der Chrome-Modus steuert das geöffnete Chrome mit Ihren Anmeldungen, nachdem Sie einmalig das Remote-Debugging unter chrome://inspect aktiviert haben. Auch eine temporäre Kopie eines Profils ist möglich. Der Agent erhält damit Zugriff auf diese Sitzungen; verwenden Sie für riskante Aufgaben ein separates Profil.',
            },
            {
              q: 'Welche Version sollte ich verwenden?',
              a: 'Die gelesene Version ist 1.0.12 vom 8. Dezember 2026. Das README empfiehlt, eine exakte Version statt eines Bereichs festzulegen; die Linie 1.0 hat den Agenten neu geschrieben, lesen Sie daher bei einem Umstieg von 0.x den Migrationsleitfaden.',
            },
            {
              q: 'Wo hat Browser Use seinen Sitz?',
              a: 'Laut Nutzungsbedingungen hat Browser Use seinen Hauptsitz in den Vereinigten Staaten; es gilt kalifornisches Recht. Die Datenschutzerklärung nennt Browser Use, Inc. als verantwortliche Stelle.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: [
            '**Browser Use ist einen Blick wert, wenn Sie ein KI-Modell, das einen echten Browser bedient, per Python steuern möchten und akzeptieren, dass die Standardeinrichtung Seiteninhalte an gehostete Dienste sendet.**',
            'Laut LICENSE-Datei steht es unter MIT, wird aktiv veröffentlicht (letzter Push am 21. Dezember 2026, Release 1.0.12 am 8. Dezember 2026), und das README zeigt ein lokales Chrome mit einem lokalen Ollama-Modell. Die Kehrseite: kein Installer, schnelle Releases, die laut README Dinge kaputt machen können, Schutzmaßnahmen ohne Sandbox, kostenpflichtige Cloud-Standardwerte, eine Datenschutzerklärung, nach der Eingaben zum Modelltraining verwendet werden, sowie Aussagen zu Erfolgsquoten, Stealth und Sicherheit, die allein auf Herstellerangaben beruhen. PromptQuorum hat es nicht getestet; probieren Sie es zuerst mit einem Wegwerf-Profil und einer risikoarmen Aufgabe aus.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Website von Browser Use](https://browser-use.com) — Produkte, Preise und Unternehmensaussagen, gelesen am 23. Dezember 2026.',
            '[Preisseite](https://browser-use.com/pricing) — Preise für Browser, Aufgaben und Guthaben, gelesen am 23. Dezember 2026.',
            '[Modellpreise in der Herstellerdokumentation](https://docs.browser-use.com/cloud/agent/models) — Token-Preise gehosteter Modelle, gelesen am 23. Dezember 2026.',
            '[GitHub-Repository](https://github.com/browser-use/browser-use) — Repository-Angaben und letzter Push, gelesen am 23. Dezember 2026.',
            '[README](https://github.com/browser-use/browser-use#readme) — Installationswege, Browser-Modi, Modelle, Sicherheitshinweise und FAQ, gelesen am 23. Dezember 2026.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — MIT-Lizenz, gelesen am 23. Dezember 2026.',
            '[Release 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — neuestes Release, veröffentlicht am 8. Dezember 2026, gelesen am 23. Dezember 2026.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — Version und Anforderung Python 3.11+, gelesen am 23. Dezember 2026.',
            '[Datenschutzerklärung](https://browser-use.com/privacy) — verantwortliche Stelle, erhobene Daten, Modelltraining und Weitergabe, gelesen am 23. Dezember 2026.',
            '[Nutzungsbedingungen](https://browser-use.com/legal/terms-of-service) — zuletzt überarbeitet am 15. Oktober 2026, Hauptsitz in den Vereinigten Staaten, kalifornisches Recht, Erstattungen und untersagte Handlungen, gelesen am 23. Dezember 2026.',
            '[Playwright](https://playwright.dev) — was Playwright und Playwright MCP sind, gelesen am 23. Dezember 2026.',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — Test des gehosteten Dienstes vom 15. April 2026 (deutsch), gelesen am 23. Dezember 2026.',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — Rezension vom 17. Mai 2026 (japanisch), gelesen am 23. Dezember 2026.',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — Beitrag im Engineering-Blog (koreanisch, 27. März 2026, aktualisiert am 22. Oktober 2026), gelesen am 23. Dezember 2026.',
            '[Eintrag bei Localhosted](https://localhosted.com/browser-use) — Verzeichniseintrag mit Tags, gelesen am 23. Dezember 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Local Operator Review](/de/power-local-llm/local-operator-review) — eine Desktop-App für Agenten, die Code auf Ihrem Rechner ausführen.',
            '[Open Interpreter Review](/de/power-local-llm/open-interpreter-review) — ein Agent, der ein Modell Ihren Computer steuern und Code ausführen lässt.',
            '[Agent Zero Review](/de/power-local-llm/agent-zero-review) — ein selbst gehosteter Agent, der in Docker läuft.',
            '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
            '[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — eine kostenlose, quelloffene Chrome- und Edge-Erweiterung, deren Agent in Ihrem eigenen Browser klickt und tippt, mit Cloud-Modell oder lokalem Ollama- bzw. LM-Studio-Modell.',
          ],
        },
      },
    },
    es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-es.webp',
      title: 'Análisis de Browser Use: agente de navegador con IA de código abierto para Python',
      seoTitle: 'Análisis de Browser Use: precios, Python y código abierto',
      intro:
        'Browser Use es una biblioteca de Python de código abierto y una herramienta de línea de comandos de Browser Use, Inc. que permite que un modelo de IA maneje un navegador web real para completar tareas como rellenar formularios o recopilar datos. La misma empresa vende además un navegador en la nube de pago y una API de agente alojada. Este análisis se basa en el sitio web, la página de precios, el repositorio de GitHub y los textos legales del fabricante, leídos el 23 de diciembre de 2026; PromptQuorum no probó el software.',
      metaDescription:
        'Browser Use: biblioteca de Python y CLI para que una IA maneje un navegador. Licencia MIT según el README, precios de la nube, privacidad. Sin probar.',
      twitterDescription:
        'Análisis de Browser Use: un agente de navegador con IA de código abierto para Python con nube de pago opcional. Precios, datos y límites según el fabricante. Sin probar.',
      audience:
        'Desarrolladores de Python y creadores de agentes que quieren que un modelo de IA automatice tareas web, y lectores que comparan una biblioteca con licencia MIT con un navegador en la nube de pago',
      readTime: '7 min de lectura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'análisis de Browser Use',
        'precios de Browser Use',
        'cuánto cuesta Browser Use',
        'Browser Use código abierto',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use nube',
        'alternativas a Browser Use',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use 1.0.12 (8 de diciembre de 2026) es una biblioteca de Python y CLI con la que una IA maneja un navegador escribiendo código.** LICENSE indica MIT; nube y modelos alojados, de pago. PromptQuorum leyó sus páginas el 23 de diciembre de 2026, sin probar.',
      quickAnswerTop: {
        es: {
          question: '¿Browser Use es gratuito y funciona en local?',
          answer:
            'Según su README, la biblioteca es gratuita, tiene licencia MIT y puede controlar un Chrome en tu propio equipo. Por defecto, sin embargo, usa un navegador de Browser Use Cloud y el modelo alojado del fabricante, que su página de precios factura por uso; para un uso solo local debes elegir un navegador local y tu propio modelo. PromptQuorum no lo probó.',
          bullets: [
            'Requiere Python 3.11 o superior; tres vías: API alojada, CLI o biblioteca de Python.',
            'Navegadores: Browser Use Cloud, un Chromium local nuevo o tu propio Chrome abierto con tus sesiones iniciadas.',
            'Modelos: bu-4.0 alojado por defecto, OpenAI, Anthropic, Google o un modelo local de Ollama mediante un endpoint compatible con OpenAI.',
            'Según el README, sus límites de dominio y el enmascarado de secretos no son un sandbox.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Puntos clave', anchor: 'tldr' },
        { label: 'Visión general', anchor: 'overview' },
        { label: 'Cómo conseguirlo', anchor: 'get-it' },
        { label: 'Funciones', anchor: 'features' },
        { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
        { label: 'Precios y licencia', anchor: 'pricing' },
        { label: 'Para quién es', anchor: 'who-should-use' },
        { label: 'Límites y lo que PromptQuorum no pudo comprobar', anchor: 'who-should-not-use' },
        { label: 'Lo que cuentan otros analistas', anchor: 'outside-reports' },
        { label: 'Alternativas', anchor: 'alternatives' },
        { label: 'Preguntas frecuentes', anchor: 'faq' },
        { label: 'Veredicto', anchor: 'verdict' },
        { label: 'Fuentes', anchor: 'sources' },
        { label: 'Lecturas relacionadas', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Puntos clave',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use es una biblioteca de Python y CLI de código abierto con la que un modelo de IA controla un navegador real escribiendo y ejecutando Python, con un navegador en la nube de pago y un agente alojado opcionales de la misma empresa.' },
            { type: 'plain-terms', text: 'Le das al agente una tarea en lenguaje natural, abre un navegador, hace clic y escribe mediante el protocolo de depuración de Chrome y devuelve un resultado. El modelo lee las páginas, así que su contenido llega al modelo que configures.' },
          ],
          items: [
            'Mantenimiento: según GitHub (leído el 23 de diciembre de 2026), el repositorio recibió su último push el 21 de diciembre de 2026 y la última versión, 1.0.12, es del 8 de diciembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
            'Licencia: el archivo LICENSE indica MIT para la biblioteca; Browser Use Cloud y sus modelos alojados son servicios de pago aparte, con las condiciones del fabricante.',
            'Coste: la página de precios del fabricante indica 0.06 USD por hora de navegador y 0.006 USD por una tarea mediana de agente web, con pago por uso y sin suscripción.',
            'Datos: según la política de privacidad del fabricante, Browser Use, Inc. usa las entradas (Inputs) para entrenar sus modelos de IA y puede comunicar entradas y salidas a proveedores de IA de terceros.',
            'Opción local: el README muestra un Chromium local con un modelo de Ollama mediante un endpoint compatible con OpenAI.',
            'Ritmo de versiones: el README aconseja fijar una versión exacta; GitHub lista seis versiones, de la 1.0.7 a la 1.0.12, entre el 20 de noviembre y el 8 de diciembre de 2026.',
          ],
          callouts: [
            { type: 'note', text: 'Este análisis se basa en el sitio web, la página de precios, el repositorio de GitHub, el README y los textos legales del fabricante, leídos el 23 de diciembre de 2026. PromptQuorum no instaló ni ejecutó Browser Use, así que no se valoran la tasa de éxito, la velocidad ni el coste por tarea. Un agente que hace clic e inicia sesión en tu nombre puede realizar acciones que no pretendías. Es información general, no asesoramiento de seguridad.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Visión general',
          content: [
            '**Browser Use es un agente de navegador con IA de Browser Use, Inc.: describes una tarea y un modelo la completa en un navegador real.** Según el README, el modelo escribe Python en un REPL persistente, con las utilidades de browser-harness y el Chrome DevTools Protocol, y la biblioteca se apoya en Pydantic AI desde la versión 1.0. El README describe ahora el proyecto como infraestructura de navegador sigiloso para agentes de IA y la biblioteca como el agente de navegador de código abierto.',
            'Las condiciones de servicio, revisadas por última vez el 15 de octubre de 2026 según la página, dicen que Browser Use tiene su sede en Estados Unidos. GitHub muestra que el repositorio se creó el 31 de octubre de 2024 y recibió su último push el 21 de diciembre de 2026; la última versión, 1.0.12, es del 8 de diciembre de 2026. El README indica a quienes vienen de las versiones 0.x que lean la guía de migración.',
            'Las páginas del fabricante describen tres ofertas: la biblioteca de código abierto, Browser Use Cloud (navegadores sigilosos con resolución de CAPTCHA y una API de agente alojada) y despliegues para empresas. El README nombra la licencia MIT para la biblioteca; los navegadores en la nube, el agente alojado y los modelos alojados son servicios facturados.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Browser Use no tiene instalador: se usa mediante una API alojada, una CLI o una biblioteca de Python, y la biblioteca requiere Python 3.11 o superior.**',
          ],
          columns: ['Vía', 'Cómo conseguirlo'],
          rows: [
            { 'Vía': 'Nube alojada', 'Cómo conseguirlo': '[Browser Use Cloud](https://cloud.browser-use.com): API de agente alojada' },
            { 'Vía': 'CLI', 'Cómo conseguirlo': '`uv tool install browser-use==1.0.12`' },
            { 'Vía': 'Biblioteca de Python', 'Cómo conseguirlo': '`uv add \'browser-use==1.0.12\'` o pip (Python 3.11+)' },
            { 'Vía': 'Sitio web', 'Cómo conseguirlo': '[browser-use.com](https://browser-use.com)' },
            { 'Vía': 'Código fuente', 'Cómo conseguirlo': '[GitHub](https://github.com/browser-use/browser-use) (MIT según LICENSE)' },
            { 'Vía': 'Política de privacidad', 'Cómo conseguirlo': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Biblioteca de Python (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: 'Versión leída: 1.0.12, publicada el 8 de diciembre de 2026 según GitHub Releases y coincidente con pyproject.toml. Última actualización del proyecto: GitHub muestra el último push el 21 de diciembre de 2026 (leído el 23 de diciembre de 2026). El README aconseja fijar una versión exacta porque las versiones salen rápido y pueden romper cosas; GitHub lista seis versiones, de la 1.0.7 a la 1.0.12, entre el 20 de noviembre y el 8 de diciembre de 2026.',
        },
        features: {
          id: 'features',
          title: 'Funciones',
          content: [
            '**Todo lo siguiente son afirmaciones del fabricante tomadas del README o del sitio web; PromptQuorum no probó nada de ello.**',
          ],
          items: [
            '**Un agente que escribe Python.** El modelo trabaja en un REPL sobre el navegador mediante llamadas directas al Chrome DevTools Protocol y termina con un resultado.',
            '**Varios modos de navegador.** Un navegador de Browser Use Cloud (por defecto), un Chrome o Chromium local nuevo con perfil temporal, tu propio Chrome abierto con tus sesiones iniciadas o una copia de uno de tus perfiles de Chrome.',
            '**Elección de modelo.** La familia alojada bu-4.0 por defecto (con las variantes bu-4.0-mini y bu-4.0-pro), clases integradas de OpenAI, Anthropic y Google, cualquier identificador de modelo de Pydantic AI o un servidor compatible con OpenAI como Ollama.',
            '**Resultados tipados, cargas y descargas.** Salida estructurada mediante un esquema, carga de archivos en páginas y archivos descargados reunidos en una carpeta de trabajo.',
            '**Secretos y límites.** Secretos asociados a dominios y enmascarados en registros y resultados, además de listas de dominios permitidos y prohibidos. El README aclara que ninguna de las dos cosas es un sandbox.',
            '**CLI y MCP.** El README presenta la CLI como forma de dar acceso al navegador a Claude Code, Codex o un agente similar, y dice que `browser-use --mcp` expone el mismo Python como una herramienta `browser_exec`.',
            '**Herramientas propias y búsqueda web.** Se pueden registrar funciones de Python como herramientas del agente; una búsqueda web opcional se factura por búsqueda a tu clave de Browser Use.',
            '**Un paso de evaluación.** Tras una ejecución, otra petición al mismo modelo puntúa el resultado frente a la tarea, con el historial y, salvo que se desactive, capturas de pantalla; el resultado incluye un campo `prompt_injection_detected`.',
            '**CAPTCHA.** Los navegadores en la nube resuelven CAPTCHA automáticamente; el README añade que el resultado depende del sitio y que ninguna configuración garantiza el éxito.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacidad y flujo de datos',
          content: [
            '**Browser Use envía a un modelo lo que ve el agente, así que el contenido de las páginas, las capturas y el texto de tu tarea salen de tu equipo salvo que tanto el navegador como el modelo sean locales.** En la configuración por defecto, el modelo es la pasarela alojada del fabricante y el navegador se ejecuta en Browser Use Cloud; las preguntas frecuentes del README describen un Chromium local con un modelo local de Ollama, en cuyo caso el navegador y el modelo se ejecutan en tu equipo.',
            'La política de privacidad nombra a Browser Use, Inc. como responsable y enumera las entradas y los prompts aportados por el usuario entre los datos que recoge. Dice que la empresa usa las entradas para entrenar sus modelos de IA, que puede comunicar entradas y salidas a proveedores de IA de terceros y que aconseja no aportar contenido que no quieras que procese el agente de IA. Los pagos con tarjeta pasan por Stripe. La política está redactada para los servicios del fabricante; PromptQuorum no encontró ninguna declaración sobre si se aplica al ejecutar la biblioteca de código abierto con tus propias claves.',
            'El README añade que se registran eventos de telemetría anónimos cuando la telemetría está activada, que el paso de evaluación puede enviar capturas de pantalla al modelo y que el enlace de vista en directo de un navegador en la nube permite controlar ese navegador a cualquiera que lo tenga. Dice también que los modos de Chromium local y de perfil de Chrome abren un puerto de depuración sin autenticación en 127.0.0.1, de modo que otros usuarios locales de un equipo compartido podrían conectarse a ese navegador y a sus sesiones; ahí recomienda un contenedor o Browser Use Cloud. PromptQuorum no comprobó cómo se comporta ese puerto en Docker ni en otras vías de instalación y no inspeccionó el tráfico de red.',
            'Si el agente maneja tu propio Chrome abierto, obtiene acceso a los sitios donde has iniciado sesión y el texto de las páginas pasa a formar parte de la entrada del modelo, de modo que una página maliciosa puede intentar dirigir al agente. La página de inicio del fabricante menciona una nube de EE. UU. o de la UE, con ejecuciones de la UE en Fráncfort; PromptQuorum no lo comprobó.',
          ],
          callouts: [
            { type: 'note', text: 'Son afirmaciones del fabricante, no resultados de una auditoría. Para cuentas de trabajo o de clientes, lee antes la política de privacidad y las condiciones y usa un perfil de navegador aparte. Las condiciones de servicio del fabricante incluyen la minería de datos, los robots, el scraping y otros métodos similares de recopilación o extracción de datos entre las conductas prohibidas a los usuarios de su servicio, y automatizar otro sitio web puede infringir las condiciones de ese sitio; revísalas antes de lanzar un agente, sobre todo con resolución de CAPTCHA o funciones sigilosas. PromptQuorum no ofrece asesoramiento jurídico; lee las condiciones por tu cuenta.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Precios y licencia',
          content: [
            '**Según su README, la biblioteca es gratuita con licencia MIT; la página de precios del fabricante factura por uso el navegador en la nube y el agente alojado.**',
            'La página de precios, leída el 23 de diciembre de 2026, indica 0.06 USD por hora de navegador (facturada por minuto, con sigilo y resolución de CAPTCHA incluidos) y 0.006 USD por una tarea mediana de agente web, y unos 0.03 a 0.05 USD por una tarea típica con GPT-6 Luna, a partir de ejecuciones que fecha el 17 de noviembre de 2026. Describe pago por uso sin suscripción, un crédito de 1 USD al registrarse con Google, GitHub, Microsoft o Apple, y recargas que no caducan. Los navegadores simultáneos se desbloquean según el total pagado: 10 a la vez desde 0 USD, 50 a la vez tras 100 USD. Las condiciones de empresa se ofrecen a través de ventas. El uso de modelos mediante tu propio proveedor lo factura ese proveedor.',
            'La documentación del fabricante lista precios de modelos alojados por millón de tokens, por ejemplo 1.80 USD de entrada y 9.00 USD de salida para bu-4.0. Las condiciones de servicio dicen que los pagos son definitivos y no reembolsables, salvo que Browser Use determine otra cosa. Algunos sitios de reseñas de terceros listan planes mensuales; la página de precios del fabricante leída el 23 de diciembre de 2026 no lo hace.',
          ],
          columns: ['Opción', 'Precio', 'Notas'],
          rows: [
            { 'Opción': 'Biblioteca', 'Precio': '0 USD', 'Notas': 'MIT según el README, en tu equipo' },
            { 'Opción': 'Navegadores en la nube', 'Precio': '0.06 USD/hora', 'Notas': 'Por minuto; sigilo y CAPTCHA incluidos' },
            { 'Opción': 'Agentes web', 'Precio': '0.006 USD/tarea (mediana)', 'Notas': 'bu-ultrafast; típica con GPT-6 Luna 0.03-0.05 USD' },
            { 'Opción': 'Modelo alojado bu-4.0', 'Precio': '1.80 USD ent. / 9.00 USD sal.', 'Notas': 'Por 1 M de tokens, doc. del fabricante' },
          ],
          note: 'Los precios son cifras del fabricante en dólares estadounidenses, leídas el 23 de diciembre de 2026 en browser-use.com/pricing y docs.browser-use.com. El precio por tarea se describe como mediana, de modo que cada tarea puede costar más o menos. PromptQuorum no lo probó.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            'Desarrolladores de Python que quieren que un modelo de IA automatice tareas web y aceptan una biblioteca joven que cambia rápido.',
            'Quienes ya usan Claude Code, Codex o un agente similar y quieren darle acceso al navegador mediante la CLI, como describe el README.',
            'Equipos que quieren probar un modelo local de Ollama manejando un navegador local, asumiendo que aquí no se probó la calidad con modelos locales pequeños.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Límites y lo que PromptQuorum no pudo comprobar',
          content: [
            '**Browser Use encaja mal si el contenido de las páginas no debe llegar a un modelo de un tercero, y muchos detalles siguen sin comprobarse.**',
          ],
          items: [
            'No encaja: tareas en cuentas donde no se permite que una IA actúe por ti, o donde un clic equivocado cuesta dinero o datos; el propio README dice que sus salvaguardas no son un sandbox.',
            'No encaja: quien quiera un instalador con doble clic; PromptQuorum no encontró ninguno en las páginas que leyó.',
            'No encaja: contenido que no quieres que se use para entrenar modelos, si usas los servicios alojados del fabricante; según su política de privacidad, las entradas se usan para entrenar sus modelos de IA.',
            'Sin comprobar: tasas de éxito, velocidad y coste por tarea. El README muestra un gráfico de benchmarks y el sitio web indica Stealth Bench V2 con 97.6 % (fechado el 8 de diciembre de 2026), BrowserArena con 91 % y ComputeSDK con 97 %; son afirmaciones del fabricante y PromptQuorum no las reprodujo.',
            'Sin comprobar: lo bien que los modelos locales manejan el navegador. El README muestra la configuración con Ollama, pero no da cifras de calidad.',
            'Sin comprobar: las afirmaciones sobre sigilo, resolución de CAPTCHA y detección de bots, que dependen del sitio y son afirmaciones del fabricante.',
            'Sin comprobar: las afirmaciones empresariales del sitio web (SOC 2 Type II, un BAA de HIPAA gratuito y de autoservicio para EE. UU., nube de la UE en Fráncfort, despliegue local); PromptQuorum no vio ningún informe de auditoría.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: 'Lo que cuentan otros analistas',
          content: [
            '**Tres textos independientes leídos el 23 de diciembre de 2026 ofrecen resultados mixtos y fechados; PromptQuorum no reprodujo ninguno y todos son anteriores a la versión 1.0.12.**',
          ],
          items: [
            'PC-WELT, 15 de abril de 2026 (alemán): en su prueba del servicio alojado, una petición de diez recetas de tortilla del sitio alemán de recetas Chefkoch devolvió una receta, mientras que el modo agente de ChatGPT devolvió ocho de las diez primeras; el artículo dice que Browser Use no convenció en sus pruebas. También señala que la facturación por pasos dificultaba prever los costes.',
            'GIGAZINE, 17 de mayo de 2026 (japonés): al preguntarle directamente, Google Gemini nombró tres artículos que no eran los más recientes de la categoría de degustaciones de GIGAZINE; la versión en la nube de Browser Use obtuvo los tres títulos más recientes. El artículo advierte además de que las condiciones de algunos sitios restringen la recopilación automática de datos.',
            'Blog de ingeniería de Dale Seo (coreano, 27 de marzo de 2026, actualizado el 22 de octubre de 2026): cada paso implica una llamada al modelo que tarda unos 2 a 5 segundos y consume tokens, así que el autor sugiere ejecutar las tareas repetitivas y previsibles como scripts de Playwright y dar a Browser Use solo las páginas que cambian a menudo o requieren criterio.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativas',
          content: [
            '**Browser Use es un agente específico de navegador; las alternativas siguientes van desde la automatización de navegador con scripts hasta agentes más amplios de ordenador o de programación.** PromptQuorum no las comparó en la práctica.',
          ],
          columns: ['Herramienta', 'Según las fuentes'],
          rows: [
            { 'Herramienta': 'Browser Use', 'Según las fuentes': 'Biblioteca y CLI de agente solo de navegador; MIT según el README; nube de pago opcional' },
            { 'Herramienta': '[Playwright](https://playwright.dev)', 'Según las fuentes': 'API de Microsoft para Chromium, Firefox y WebKit; con scripts, con servidor Playwright MCP para agentes' },
            { 'Herramienta': '[Nanobrowser](/es/power-local-llm/nanobrowser-review)', 'Según las fuentes': 'Extensión de Chrome y Edge cuyo agente trabaja en tu propio navegador' },
            { 'Herramienta': '[Local Operator](/es/power-local-llm/local-operator-review)', 'Según las fuentes': 'Aplicación de escritorio para agentes que ejecutan código en tu equipo; MIT' },
            { 'Herramienta': '[Open Interpreter](/es/power-local-llm/open-interpreter-review)', 'Según las fuentes': 'Deja que un modelo controle tu ordenador y ejecute código' },
            { 'Herramienta': '[Agent Zero](/es/power-local-llm/agent-zero-review)', 'Según las fuentes': 'Agente autoalojado en Docker con interfaz web' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Browser Use es gratuito?',
              a: 'Según su README, la biblioteca de Python es gratuita con licencia MIT. Browser Use Cloud y los modelos alojados se facturan por uso según la página de precios del fabricante, y los proveedores de API cobran aparte si usas tus propias claves. PromptQuorum no probó el software.',
            },
            {
              q: '¿Cuánto cuesta Browser Use?',
              a: 'La página de precios del fabricante, leída el 23 de diciembre de 2026, indica 0.06 USD por hora de navegador y 0.006 USD por tarea mediana de agente web, con pago por uso y sin suscripción. También indica unos 0.03 a 0.05 USD por una tarea típica con GPT-6 Luna, a partir de ejecuciones que fecha el 17 de noviembre de 2026, de modo que el coste real depende de la tarea y del modelo.',
            },
            {
              q: '¿Browser Use es de código abierto y dónde está el código?',
              a: 'El archivo LICENSE del [repositorio de GitHub](https://github.com/browser-use/browser-use) indica MIT, y GitHub muestra un último push el 21 de diciembre de 2026. El README dice que los navegadores en la nube y el agente alojado son servicios aparte facturados por uso.',
            },
            {
              q: '¿Puede Browser Use funcionar con un modelo local?',
              a: 'Sí, según las preguntas frecuentes del README: con un Chromium local y un endpoint local compatible con OpenAI como Ollama en localhost, puerto 11434. PromptQuorum no lo probó y las fuentes no dan un tamaño mínimo de modelo.',
            },
            {
              q: '¿Con qué modelos funciona Browser Use?',
              a: 'El README nombra los modelos alojados bu-4.0 (por defecto), clases de OpenAI, Anthropic y Google, cualquier identificador de modelo de Pydantic AI y servidores compatibles con OpenAI como Ollama. No ofrece una comparación de calidad entre ellos.',
            },
            {
              q: '¿Browser Use usa mis datos para entrenar modelos?',
              a: 'Según la política de privacidad, leída el 23 de diciembre de 2026, Browser Use, Inc. usa las entradas para entrenar sus modelos de IA, y si no quieres que el agente de IA procese cierto contenido, no debes aportarlo. Se aplica a los servicios del fabricante; PromptQuorum no encontró ninguna declaración sobre la biblioteca de código abierto con tus propias claves.',
            },
            {
              q: '¿Usa mi propio Chrome y mis sesiones iniciadas?',
              a: 'Puede hacerlo: el modo Chrome maneja el Chrome que tienes abierto, con tus sesiones, después de activar una vez la depuración remota en chrome://inspect. También es posible una copia temporal de un perfil. Esto da al agente acceso a esas sesiones, así que usa un perfil aparte para tareas arriesgadas.',
            },
            {
              q: '¿Qué versión debo usar?',
              a: 'La versión leída es la 1.0.12 del 8 de diciembre de 2026. El README indica fijar una versión exacta en lugar de un rango, y la línea 1.0 reescribió el agente, así que si vienes de 0.x lee la guía de migración.',
            },
            {
              q: '¿Dónde tiene su sede Browser Use?',
              a: 'Las condiciones de servicio dicen que Browser Use tiene su sede en Estados Unidos y se rigen por la ley de California. La política de privacidad nombra a Browser Use, Inc. como responsable.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: [
            '**Browser Use merece una evaluación si quieres programar desde Python un modelo de IA que maneje un navegador real y aceptas que la configuración por defecto envía el contenido de las páginas a servicios alojados.**',
            'Según su archivo LICENSE tiene licencia MIT, se publica con actividad (último push el 21 de diciembre de 2026, versión 1.0.12 el 8 de diciembre de 2026) y el README muestra un Chrome local con un modelo local de Ollama. Las contrapartidas: sin instalador, versiones rápidas que según el README pueden romper cosas, salvaguardas que no son un sandbox, valores por defecto en una nube de pago, una política de privacidad que dice que las entradas se usan para entrenar modelos, y afirmaciones sobre tasa de éxito, sigilo y seguridad que se apoyan solo en lo que dice el fabricante. PromptQuorum no lo probó; pruébalo primero con un perfil desechable y una tarea de bajo riesgo.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio web de Browser Use](https://browser-use.com) — productos, precios y afirmaciones para empresas, leído el 23 de diciembre de 2026.',
            '[Página de precios](https://browser-use.com/pricing) — precios de navegadores, tareas y crédito, leída el 23 de diciembre de 2026.',
            '[Precios de modelos en la documentación del fabricante](https://docs.browser-use.com/cloud/agent/models) — precios por token de los modelos alojados, leído el 23 de diciembre de 2026.',
            '[Repositorio de GitHub](https://github.com/browser-use/browser-use) — datos del repositorio y último push, leído el 23 de diciembre de 2026.',
            '[README](https://github.com/browser-use/browser-use#readme) — vías de instalación, modos de navegador, modelos, notas de seguridad y preguntas frecuentes, leído el 23 de diciembre de 2026.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — licencia MIT, leída el 23 de diciembre de 2026.',
            '[Versión 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — última versión, publicada el 8 de diciembre de 2026, leída el 23 de diciembre de 2026.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — versión y requisito de Python 3.11+, leído el 23 de diciembre de 2026.',
            '[Política de privacidad](https://browser-use.com/privacy) — responsable, datos recogidos, entrenamiento de modelos y comunicación a terceros, leída el 23 de diciembre de 2026.',
            '[Condiciones de servicio](https://browser-use.com/legal/terms-of-service) — revisadas el 15 de octubre de 2026, sede en Estados Unidos, ley de California, reembolsos y conductas prohibidas, leídas el 23 de diciembre de 2026.',
            '[Playwright](https://playwright.dev) — qué son Playwright y Playwright MCP, leído el 23 de diciembre de 2026.',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — prueba del servicio alojado del 15 de abril de 2026 (alemán), leída el 23 de diciembre de 2026.',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — reseña del 17 de mayo de 2026 (japonés), leída el 23 de diciembre de 2026.',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — entrada de blog de ingeniería (coreano, 27 de marzo de 2026, actualizado el 22 de octubre de 2026), leída el 23 de diciembre de 2026.',
            '[Ficha de Localhosted](https://localhosted.com/browser-use) — ficha de directorio con etiquetas, leída el 23 de diciembre de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Análisis de Local Operator](/es/power-local-llm/local-operator-review) — una aplicación de escritorio para agentes que ejecutan código en tu equipo.',
            '[Análisis de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un agente que deja que un modelo controle tu ordenador y ejecute código.',
            '[Análisis de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autoalojado que se ejecuta en Docker.',
            '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
            '[Análisis de Nanobrowser](/es/power-local-llm/nanobrowser-review) — una extensión gratuita y de código abierto de Chrome y Edge cuyo agente hace clic y escribe en tu propio navegador, con un modelo en la nube o un modelo local de Ollama o LM Studio.',
          ],
        },
      },
    },
    fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-fr.webp',
      title: 'Avis sur Browser Use : agent de navigateur IA open source pour Python',
      seoTitle: 'Avis sur Browser Use : tarifs, Python et open source',
      intro:
        'Browser Use est une bibliothèque Python open source et un outil en ligne de commande de Browser Use, Inc. qui permet à un modèle d’IA de piloter un vrai navigateur web pour accomplir des tâches comme remplir des formulaires ou collecter des données. La même entreprise vend aussi un navigateur cloud payant et une API d’agent hébergé. Cet avis repose sur le site web, la page de tarifs, le dépôt GitHub et les pages juridiques du fabricant, lus le 23 décembre 2026 ; PromptQuorum n’a pas testé le logiciel.',
      metaDescription:
        'Browser Use : bibliothèque Python et CLI pour piloter un navigateur avec une IA. Licence MIT selon le README, tarifs du cloud, confidentialité. Non testé.',
      twitterDescription:
        'Avis sur Browser Use : un agent de navigateur IA open source pour Python avec cloud payant en option. Tarifs, données et limites selon le fabricant. Non testé.',
      audience:
        'Développeurs Python et concepteurs d’agents qui veulent confier des tâches web à un modèle d’IA, et lecteurs qui comparent une bibliothèque sous licence MIT à un navigateur cloud payant',
      readTime: '7 min de lecture',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'avis Browser Use',
        'tarifs Browser Use',
        'prix Browser Use',
        'Browser Use open source',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use cloud',
        'alternatives à Browser Use',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use 1.0.12 (8 décembre 2026) est une bibliothèque Python et un CLI où un modèle d’IA pilote un navigateur en écrivant du code.** LICENSE indique MIT ; cloud et modèles hébergés payants. PromptQuorum a lu les pages du fabricant le 23 décembre 2026, sans test.',
      quickAnswerTop: {
        fr: {
          question: 'Browser Use est-il gratuit, et fonctionne-t-il en local ?',
          answer:
            'Selon son README, la bibliothèque est gratuite, sous licence MIT, et peut piloter un Chrome sur votre propre machine. Par défaut, elle utilise toutefois un navigateur Browser Use Cloud et le modèle hébergé du fabricant, que sa page de tarifs facture à l’usage ; pour une utilisation uniquement locale, il faut choisir un navigateur local et votre propre modèle. PromptQuorum ne l’a pas testé.',
          bullets: [
            'Nécessite Python 3.11 ou plus récent ; trois voies : API hébergée, CLI ou bibliothèque Python.',
            'Navigateurs : Browser Use Cloud, un nouveau Chromium local ou votre propre Chrome ouvert avec vos sessions.',
            'Modèles : bu-4.0 hébergé par défaut, OpenAI, Anthropic, Google ou un modèle Ollama local via un point d’accès compatible OpenAI.',
            'Selon le README, ses limites de domaine et le masquage des secrets ne constituent pas un bac à sable.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Points clés', anchor: 'tldr' },
        { label: 'Vue d’ensemble', anchor: 'overview' },
        { label: 'Comment l’obtenir', anchor: 'get-it' },
        { label: 'Fonctionnalités', anchor: 'features' },
        { label: 'Confidentialité et flux de données', anchor: 'privacy' },
        { label: 'Tarifs et licence', anchor: 'pricing' },
        { label: 'À qui il s’adresse', anchor: 'who-should-use' },
        { label: 'Limites et ce que PromptQuorum n’a pas pu vérifier', anchor: 'who-should-not-use' },
        { label: 'Ce que rapportent d’autres testeurs', anchor: 'outside-reports' },
        { label: 'Alternatives', anchor: 'alternatives' },
        { label: 'Questions fréquentes', anchor: 'faq' },
        { label: 'Verdict', anchor: 'verdict' },
        { label: 'Sources', anchor: 'sources' },
        { label: 'Lectures associées', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Points clés',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use est une bibliothèque Python et un CLI open source avec lesquels un modèle d’IA pilote un vrai navigateur en écrivant et en exécutant du Python, avec en option un navigateur cloud payant et un agent hébergé de la même entreprise.' },
            { type: 'plain-terms', text: 'Vous confiez à l’agent une tâche en langage courant, il ouvre un navigateur, clique et saisit via le protocole de débogage de Chrome, puis renvoie un résultat. Le modèle lit les pages : leur contenu part donc vers le modèle que vous configurez.' },
          ],
          items: [
            'Maintenance : selon GitHub (lu le 23 décembre 2026), le dépôt a reçu son dernier push le 21 décembre 2026 et la dernière version, 1.0.12, date du 8 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
            'Licence : le fichier LICENSE indique MIT pour la bibliothèque ; Browser Use Cloud et ses modèles hébergés sont des services payants distincts, régis par les conditions du fabricant.',
            'Coût : la page de tarifs du fabricant indique 0.06 USD par heure de navigateur et 0.006 USD pour une tâche médiane d’agent web, avec paiement à l’usage et sans abonnement.',
            'Données : selon la politique de confidentialité du fabricant, Browser Use, Inc. utilise les entrées (Inputs) pour entraîner ses modèles d’IA et peut communiquer entrées et sorties à des fournisseurs d’IA tiers.',
            'Option locale : le README montre un Chromium local avec un modèle Ollama via un point d’accès compatible OpenAI.',
            'Rythme des versions : le README conseille de figer une version exacte ; GitHub liste six versions, de la 1.0.7 à la 1.0.12, entre le 20 novembre et le 8 décembre 2026.',
          ],
          callouts: [
            { type: 'note', text: 'Cet avis repose sur le site web, la page de tarifs, le dépôt GitHub, le README et les pages juridiques du fabricant, lus le 23 décembre 2026. PromptQuorum n’a ni installé ni exécuté Browser Use ; le taux de réussite, la vitesse et le coût par tâche ne sont donc pas évalués. Un agent qui clique et se connecte à votre place peut effectuer des actions que vous ne souhaitiez pas. Ce sont des informations générales, pas un conseil de sécurité.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Vue d’ensemble',
          content: [
            '**Browser Use est un agent de navigateur IA de Browser Use, Inc. : vous décrivez une tâche et un modèle l’accomplit dans un vrai navigateur.** Selon le README, le modèle écrit du Python dans un REPL persistant, avec les utilitaires de browser-harness et le Chrome DevTools Protocol, et la bibliothèque repose sur Pydantic AI depuis la version 1.0. Le README décrit désormais le projet comme une infrastructure de navigateur furtif pour agents d’IA et la bibliothèque comme l’agent de navigateur open source.',
            'Les conditions d’utilisation, révisées pour la dernière fois le 15 octobre 2026 selon la page, indiquent que Browser Use a son siège aux États-Unis. GitHub montre que le dépôt a été créé le 31 octobre 2024 et a reçu son dernier push le 21 décembre 2026 ; la dernière version, 1.0.12, date du 8 décembre 2026. Le README renvoie les utilisateurs des versions 0.x au guide de migration.',
            'Les pages du fabricant décrivent trois offres : la bibliothèque open source, Browser Use Cloud (navigateurs furtifs avec résolution de CAPTCHA et API d’agent hébergé) et des déploiements pour entreprises. Le README cite la licence MIT pour la bibliothèque ; les navigateurs cloud, l’agent hébergé et les modèles hébergés sont des services facturés.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Comment l’obtenir',
          content: [
            '**Browser Use n’a pas d’installateur : on l’utilise via une API hébergée, un CLI ou une bibliothèque Python, et la bibliothèque exige Python 3.11 ou plus récent.**',
          ],
          columns: ['Voie', 'Comment l’obtenir'],
          rows: [
            { 'Voie': 'Cloud hébergé', 'Comment l’obtenir': '[Browser Use Cloud](https://cloud.browser-use.com) : API d’agent hébergé' },
            { 'Voie': 'CLI', 'Comment l’obtenir': '`uv tool install browser-use==1.0.12`' },
            { 'Voie': 'Bibliothèque Python', 'Comment l’obtenir': '`uv add \'browser-use==1.0.12\'` ou pip (Python 3.11+)' },
            { 'Voie': 'Site web', 'Comment l’obtenir': '[browser-use.com](https://browser-use.com)' },
            { 'Voie': 'Code source', 'Comment l’obtenir': '[GitHub](https://github.com/browser-use/browser-use) (MIT selon LICENSE)' },
            { 'Voie': 'Politique de confidentialité', 'Comment l’obtenir': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Bibliothèque Python (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: 'Version lue : 1.0.12, publiée le 8 décembre 2026 selon GitHub Releases et conforme à pyproject.toml. Dernière mise à jour du projet : GitHub indique le dernier push le 21 décembre 2026 (lu le 23 décembre 2026). Le README conseille de figer une version exacte, car les versions se succèdent vite et peuvent casser des choses ; GitHub liste six versions, de la 1.0.7 à la 1.0.12, entre le 20 novembre et le 8 décembre 2026.',
        },
        features: {
          id: 'features',
          title: 'Fonctionnalités',
          content: [
            '**Tout ce qui suit relève de déclarations du fabricant tirées du README ou du site web ; PromptQuorum n’en a rien testé.**',
          ],
          items: [
            '**Un agent qui écrit du Python.** Le modèle travaille dans un REPL sur le navigateur via des appels directs au Chrome DevTools Protocol et termine par un résultat.',
            '**Plusieurs modes de navigateur.** Un navigateur de Browser Use Cloud (par défaut), un Chrome ou Chromium local neuf avec profil temporaire, votre propre Chrome ouvert avec vos sessions, ou une copie de l’un de vos profils Chrome.',
            '**Choix du modèle.** La famille hébergée bu-4.0 par défaut (avec les variantes bu-4.0-mini et bu-4.0-pro), des classes intégrées pour OpenAI, Anthropic et Google, n’importe quel identifiant de modèle Pydantic AI, ou un serveur compatible OpenAI comme Ollama.',
            '**Résultats typés, envois et téléchargements.** Sortie structurée via un schéma, envoi de fichiers vers les pages et fichiers téléchargés réunis dans un dossier de travail.',
            '**Secrets et limites.** Secrets liés à des domaines et masqués dans les journaux et les résultats, plus des listes de domaines autorisés et interdits. Le README précise que ni l’un ni l’autre n’est un bac à sable.',
            '**CLI et MCP.** Le README présente le CLI comme moyen de donner l’accès au navigateur à Claude Code, Codex ou un agent similaire, et indique que `browser-use --mcp` expose le même Python sous la forme d’un outil `browser_exec`.',
            '**Outils personnalisés et recherche web.** Des fonctions Python peuvent être enregistrées comme outils de l’agent ; une recherche web optionnelle est facturée à chaque recherche sur votre clé Browser Use.',
            '**Une étape d’évaluation.** Après une exécution, une requête supplémentaire au même modèle note le résultat par rapport à la tâche, à partir de la trace et, sauf désactivation, de captures d’écran ; le résultat comprend un champ `prompt_injection_detected`.',
            '**CAPTCHA.** Les navigateurs cloud résolvent automatiquement les CAPTCHA ; le README ajoute que le résultat dépend du site et qu’aucune configuration ne garantit le succès.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Confidentialité et flux de données',
          content: [
            '**Browser Use envoie à un modèle ce que voit l’agent : le contenu des pages, les captures d’écran et le texte de votre tâche quittent donc votre ordinateur, sauf si le navigateur et le modèle sont tous deux locaux.** Dans la configuration par défaut, le modèle est la passerelle hébergée du fabricant et le navigateur tourne dans Browser Use Cloud ; la FAQ du README décrit un Chromium local avec un modèle Ollama local, auquel cas le navigateur et le modèle tournent sur votre machine.',
            'La politique de confidentialité désigne Browser Use, Inc. comme responsable et cite les entrées et les prompts fournis par l’utilisateur parmi les données collectées. Elle indique que l’entreprise utilise les entrées pour entraîner ses modèles d’IA, qu’elle peut communiquer entrées et sorties à des fournisseurs d’IA tiers et qu’il est conseillé de ne pas fournir de contenu que l’agent d’IA ne doit pas traiter. Les paiements par carte passent par Stripe. La politique est rédigée pour les services du fabricant ; PromptQuorum n’a trouvé aucune déclaration sur son application à l’exécution de la bibliothèque open source avec vos propres clés.',
            'Le README ajoute que des événements de télémétrie anonymes sont enregistrés lorsque la télémétrie est activée, que l’étape d’évaluation peut envoyer des captures d’écran au modèle et que le lien de visualisation en direct d’un navigateur cloud permet à quiconque le possède de contrôler ce navigateur. Il indique aussi que les modes Chromium local et profil Chrome ouvrent un port de débogage sans authentification sur 127.0.0.1, si bien que d’autres utilisateurs locaux d’une machine partagée pourraient se connecter à ce navigateur et à ses sessions ; il recommande alors un conteneur ou Browser Use Cloud. PromptQuorum n’a pas vérifié le comportement de ce port dans Docker ou avec d’autres modes d’installation et n’a pas inspecté le trafic réseau.',
            'Piloter votre propre Chrome ouvert donne à l’agent accès aux sites où vous êtes connecté, et le texte des pages entre dans les données fournies au modèle : une page malveillante peut donc tenter d’orienter l’agent. La page d’accueil du fabricant mentionne un cloud américain ou européen, les exécutions européennes restant à Francfort ; PromptQuorum ne l’a pas vérifié.',
          ],
          callouts: [
            { type: 'note', text: 'Ce sont des déclarations du fabricant, pas des résultats d’audit. Pour des comptes professionnels ou clients, lisez d’abord la politique de confidentialité et les conditions, et utilisez un profil de navigateur distinct. Les conditions d’utilisation du fabricant rangent l’exploration de données, les robots, le scraping et les méthodes similaires de collecte ou d’extraction de données parmi les comportements interdits aux utilisateurs de son service, et automatiser un autre site web peut enfreindre les conditions de ce site ; vérifiez-les avant de lancer un agent, surtout avec la résolution de CAPTCHA ou les fonctions furtives. PromptQuorum ne donne pas de conseil juridique ; lisez vous-même les conditions.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Tarifs et licence',
          content: [
            '**Selon son README, la bibliothèque est gratuite sous licence MIT ; la page de tarifs du fabricant facture à l’usage le navigateur cloud et l’agent hébergé.**',
            'La page de tarifs, lue le 23 décembre 2026, indique 0.06 USD par heure de navigateur (facturée à la minute, furtivité et résolution de CAPTCHA incluses) et 0.006 USD pour une tâche médiane d’agent web, ainsi qu’environ 0.03 à 0.05 USD pour une tâche typique avec GPT-6 Luna, d’après des exécutions qu’elle date du 17 novembre 2026. Elle décrit un paiement à l’usage sans abonnement, un crédit de 1 USD à l’inscription via Google, GitHub, Microsoft ou Apple, et des recharges qui n’expirent pas. Les navigateurs simultanés se débloquent selon le total payé : 10 à la fois dès 0 USD, 50 à la fois après 100 USD. Les conditions entreprise sont proposées par l’équipe commerciale. L’usage de modèles via votre propre fournisseur est facturé par ce fournisseur.',
            'La documentation du fabricant liste les prix des modèles hébergés par million de tokens, par exemple 1.80 USD en entrée et 9.00 USD en sortie pour bu-4.0. Selon les conditions d’utilisation, les paiements sont définitifs et non remboursables, sauf décision contraire de Browser Use. Certains sites d’avis tiers listent des forfaits mensuels ; la page de tarifs du fabricant lue le 23 décembre 2026 n’en liste aucun.',
          ],
          columns: ['Option', 'Prix', 'Remarques'],
          rows: [
            { 'Option': 'Bibliothèque', 'Prix': '0 USD', 'Remarques': 'MIT selon le README, sur votre machine' },
            { 'Option': 'Navigateurs cloud', 'Prix': '0.06 USD/heure', 'Remarques': 'À la minute ; furtivité, CAPTCHA inclus' },
            { 'Option': 'Agents web', 'Prix': '0.006 USD/tâche (médiane)', 'Remarques': 'bu-ultrafast ; typique GPT-6 Luna 0.03-0.05 USD' },
            { 'Option': 'Modèle hébergé bu-4.0', 'Prix': '1.80 USD ent. / 9.00 USD sort.', 'Remarques': 'Par 1 M de tokens, doc. du fabricant' },
          ],
          note: 'Les prix sont des chiffres du fabricant en dollars américains, lus le 23 décembre 2026 sur browser-use.com/pricing et docs.browser-use.com. Le prix par tâche est décrit comme une médiane : chaque tâche peut coûter plus ou moins. PromptQuorum ne l’a pas testé.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'À qui il s’adresse',
          items: [
            'Les développeurs Python qui veulent confier des tâches web à un modèle d’IA et acceptent une bibliothèque récente qui évolue vite.',
            'Les personnes qui utilisent déjà Claude Code, Codex ou un agent similaire et veulent lui donner accès au navigateur via le CLI, comme le décrit le README.',
            'Les équipes qui veulent essayer un modèle Ollama local pilotant un navigateur local, en sachant que la qualité avec de petits modèles locaux n’a pas été testée ici.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limites et ce que PromptQuorum n’a pas pu vérifier',
          content: [
            '**Browser Use convient mal si le contenu des pages ne doit pas parvenir à un modèle tiers, et de nombreux détails restent non vérifiés.**',
          ],
          items: [
            'Ne convient pas : les tâches sur des comptes où une IA agissant à votre place est interdite, ou lorsqu’un mauvais clic coûte de l’argent ou des données ; le README lui-même indique que ses garde-fous ne sont pas un bac à sable.',
            'Ne convient pas : les utilisateurs qui veulent un installateur à double-clic ; PromptQuorum n’en a trouvé aucun sur les pages lues.',
            'Ne convient pas : le contenu que vous ne voulez pas voir servir à l’entraînement de modèles, si vous utilisez les services hébergés du fabricant ; selon sa politique de confidentialité, les entrées servent à entraîner ses modèles d’IA.',
            'Non vérifié : taux de réussite, vitesse et coût par tâche. Le README montre un graphique de benchmarks et le site web cite Stealth Bench V2 à 97.6 % (daté du 8 décembre 2026), BrowserArena à 91 % et ComputeSDK à 97 % ; ce sont des déclarations du fabricant que PromptQuorum n’a pas reproduites.',
            'Non vérifié : la qualité du pilotage du navigateur par des modèles locaux. Le README montre la configuration avec Ollama mais ne donne aucun chiffre de qualité.',
            'Non vérifié : les déclarations sur la furtivité, la résolution de CAPTCHA et la détection de bots, qui dépendent du site et émanent du fabricant.',
            'Non vérifié : les déclarations pour entreprises du site web (SOC 2 Type II, un BAA HIPAA gratuit en libre-service pour les États-Unis, cloud européen à Francfort, déploiement sur site) ; PromptQuorum n’a vu aucun rapport d’audit.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: 'Ce que rapportent d’autres testeurs',
          content: [
            '**Trois articles indépendants lus le 23 décembre 2026 donnent des résultats mitigés et datés ; PromptQuorum n’en a reproduit aucun et tous précèdent la version 1.0.12.**',
          ],
          items: [
            'PC-WELT, 15 avril 2026 (allemand) : dans son test du service hébergé, la demande de dix recettes de tortilla sur le site allemand de recettes Chefkoch a renvoyé une recette, tandis que le mode agent de ChatGPT en a renvoyé huit parmi les dix premières ; l’article dit que Browser Use n’a pas convaincu lors de ses tests. Il note aussi que la facturation par étapes rendait les coûts difficiles à prévoir.',
            'GIGAZINE, 17 mai 2026 (japonais) : interrogé directement, Google Gemini a cité trois articles qui n’étaient pas les plus récents de la catégorie dégustations de GIGAZINE ; la version cloud de Browser Use a récupéré les trois titres les plus récents. L’article prévient aussi que les conditions de certains sites limitent la collecte automatisée de données.',
            'Blog d’ingénierie de Dale Seo (coréen, 27 mars 2026, mis à jour le 22 octobre 2026) : chaque étape comporte un appel au modèle qui prend environ 2 à 5 secondes et consomme des tokens ; l’auteur suggère donc d’exécuter les tâches répétitives et prévisibles sous forme de scripts Playwright et de ne confier à Browser Use que les pages qui changent souvent ou demandent du jugement.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternatives',
          content: [
            '**Browser Use est un agent propre au navigateur ; les alternatives ci-dessous vont de l’automatisation de navigateur par scripts à des agents plus larges pour ordinateur ou code.** PromptQuorum ne les a pas comparées en pratique.',
          ],
          columns: ['Outil', 'Selon les sources'],
          rows: [
            { 'Outil': 'Browser Use', 'Selon les sources': 'Bibliothèque et CLI d’agent de navigateur seul ; MIT selon le README ; cloud payant en option' },
            { 'Outil': '[Playwright](https://playwright.dev)', 'Selon les sources': 'API de Microsoft pour Chromium, Firefox et WebKit ; par scripts, avec un serveur Playwright MCP pour les agents' },
            { 'Outil': '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)', 'Selon les sources': 'Extension Chrome et Edge dont l’agent travaille dans votre propre navigateur' },
            { 'Outil': '[Local Operator](/fr/power-local-llm/local-operator-review)', 'Selon les sources': 'Application de bureau pour agents qui exécutent du code sur votre ordinateur ; MIT' },
            { 'Outil': '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)', 'Selon les sources': 'Laisse un modèle contrôler votre ordinateur et exécuter du code' },
            { 'Outil': '[Agent Zero](/fr/power-local-llm/agent-zero-review)', 'Selon les sources': 'Agent auto-hébergé dans Docker avec interface web' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Browser Use est-il gratuit ?',
              a: 'Selon son README, la bibliothèque Python est gratuite sous licence MIT. Browser Use Cloud et les modèles hébergés sont facturés à l’usage d’après la page de tarifs du fabricant, et les fournisseurs d’API facturent séparément si vous utilisez vos propres clés. PromptQuorum n’a pas testé le logiciel.',
            },
            {
              q: 'Combien coûte Browser Use ?',
              a: 'La page de tarifs du fabricant, lue le 23 décembre 2026, indique 0.06 USD par heure de navigateur et 0.006 USD par tâche médiane d’agent web, avec paiement à l’usage et sans abonnement. Elle indique aussi environ 0.03 à 0.05 USD pour une tâche typique avec GPT-6 Luna, d’après des exécutions qu’elle date du 17 novembre 2026 ; le coût réel dépend donc de la tâche et du modèle.',
            },
            {
              q: 'Browser Use est-il open source, et où est le code ?',
              a: 'Le fichier LICENSE du [dépôt GitHub](https://github.com/browser-use/browser-use) indique MIT, et GitHub montre un dernier push le 21 décembre 2026. Le README indique que les navigateurs cloud et l’agent hébergé sont des services distincts facturés à l’usage.',
            },
            {
              q: 'Browser Use peut-il fonctionner avec un modèle local ?',
              a: 'Oui, selon la FAQ du README : avec un Chromium local et un point d’accès local compatible OpenAI comme Ollama sur localhost, port 11434. PromptQuorum ne l’a pas essayé et les sources ne donnent aucune taille minimale de modèle.',
            },
            {
              q: 'Avec quels modèles Browser Use fonctionne-t-il ?',
              a: 'Le README cite les modèles hébergés bu-4.0 (par défaut), des classes OpenAI, Anthropic et Google, tout identifiant de modèle Pydantic AI et des serveurs compatibles OpenAI comme Ollama. Il ne fournit aucune comparaison de qualité entre eux.',
            },
            {
              q: 'Browser Use utilise-t-il mes données pour entraîner des modèles ?',
              a: 'Selon la politique de confidentialité, lue le 23 décembre 2026, Browser Use, Inc. utilise les entrées pour entraîner ses modèles d’IA, et si vous ne voulez pas que l’agent d’IA traite un contenu, vous ne devez pas le fournir. Cela vaut pour les services du fabricant ; PromptQuorum n’a trouvé aucune déclaration sur la bibliothèque open source avec vos propres clés.',
            },
            {
              q: 'Utilise-t-il mon propre Chrome et mes sessions ?',
              a: 'C’est possible : le mode Chrome pilote le Chrome que vous avez ouvert, avec vos sessions, après avoir activé une fois le débogage à distance dans chrome://inspect. Une copie temporaire d’un profil est aussi possible. L’agent a alors accès à ces sessions ; utilisez un profil distinct pour les tâches risquées.',
            },
            {
              q: 'Quelle version utiliser ?',
              a: 'La version lue est la 1.0.12 du 8 décembre 2026. Le README conseille de figer une version exacte plutôt qu’une plage, et la ligne 1.0 a réécrit l’agent : si vous venez de la 0.x, lisez le guide de migration.',
            },
            {
              q: 'Où Browser Use a-t-il son siège ?',
              a: 'Les conditions d’utilisation indiquent que Browser Use a son siège aux États-Unis et sont régies par le droit californien. La politique de confidentialité désigne Browser Use, Inc. comme responsable.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            '**Browser Use mérite une évaluation si vous voulez piloter en Python un modèle d’IA qui manœuvre un vrai navigateur, en acceptant que la configuration par défaut envoie le contenu des pages à des services hébergés.**',
            'D’après son fichier LICENSE, il est sous licence MIT, ses versions sont publiées activement (dernier push le 21 décembre 2026, version 1.0.12 le 8 décembre 2026) et le README montre un Chrome local avec un modèle Ollama local. En contrepartie : pas d’installateur, des versions rapides qui peuvent casser des choses selon le README, des garde-fous qui ne sont pas un bac à sable, des réglages par défaut vers un cloud payant, une politique de confidentialité selon laquelle les entrées servent à entraîner des modèles, et des affirmations sur le taux de réussite, la furtivité et la sécurité qui reposent uniquement sur les déclarations du fabricant. PromptQuorum ne l’a pas testé ; essayez-le d’abord avec un profil jetable et une tâche à faible risque.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site web de Browser Use](https://browser-use.com) — produits, tarifs et déclarations pour entreprises, lu le 23 décembre 2026.',
            '[Page de tarifs](https://browser-use.com/pricing) — prix des navigateurs, des tâches et du crédit, lue le 23 décembre 2026.',
            '[Prix des modèles dans la documentation du fabricant](https://docs.browser-use.com/cloud/agent/models) — prix par token des modèles hébergés, lu le 23 décembre 2026.',
            '[Dépôt GitHub](https://github.com/browser-use/browser-use) — informations sur le dépôt et dernier push, lu le 23 décembre 2026.',
            '[README](https://github.com/browser-use/browser-use#readme) — voies d’installation, modes de navigateur, modèles, notes de sécurité et FAQ, lu le 23 décembre 2026.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — licence MIT, lue le 23 décembre 2026.',
            '[Version 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — dernière version, publiée le 8 décembre 2026, lue le 23 décembre 2026.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — version et exigence Python 3.11+, lu le 23 décembre 2026.',
            '[Politique de confidentialité](https://browser-use.com/privacy) — responsable, données collectées, entraînement des modèles et communication à des tiers, lue le 23 décembre 2026.',
            '[Conditions d’utilisation](https://browser-use.com/legal/terms-of-service) — révisées le 15 octobre 2026, siège aux États-Unis, droit californien, remboursements et comportements interdits, lues le 23 décembre 2026.',
            '[Playwright](https://playwright.dev) — ce que sont Playwright et Playwright MCP, lu le 23 décembre 2026.',
            '[PC-WELT : KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — test du service hébergé du 15 avril 2026 (allemand), lu le 23 décembre 2026.',
            '[GIGAZINE : Browser-Use](https://gigazine.net/news/20260517-browser-use/) — article du 17 mai 2026 (japonais), lu le 23 décembre 2026.',
            '[Dale Seo : browser-use](https://daleseo.com/browser-use/) — billet de blog d’ingénierie (coréen, 27 mars 2026, mis à jour le 22 octobre 2026), lu le 23 décembre 2026.',
            '[Fiche Localhosted](https://localhosted.com/browser-use) — fiche d’annuaire avec étiquettes, lue le 23 décembre 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures associées',
          items: [
            '[Avis sur Local Operator](/fr/power-local-llm/local-operator-review) — une application de bureau pour agents qui exécutent du code sur votre ordinateur.',
            '[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un agent qui laisse un modèle contrôler votre ordinateur et exécuter du code.',
            '[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent auto-hébergé qui s’exécute dans Docker.',
            '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
            '[Avis sur Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une extension Chrome et Edge gratuite et open source dont l’agent clique et saisit dans votre propre navigateur, avec un modèle cloud ou un modèle local Ollama ou LM Studio.',
          ],
        },
      },
    },
    ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-ja.webp',
      title: 'Browser Use レビュー：Python向けオープンソースAIブラウザエージェント',
      seoTitle: 'Browser Use レビュー：料金とPython・OSS',
      intro:
        'Browser Useは、Browser Use, Inc.が提供するオープンソースのPythonライブラリ兼コマンドラインツールで、AIモデルが実際のWebブラウザを操作し、フォーム入力やデータ収集などのタスクを実行します。同社は有料のクラウドブラウザとホスト型エージェントAPIも販売しています。このレビューは、2026年12月23日に読み取ったメーカーのWebサイト、料金ページ、GitHubリポジトリ、法的文書に基づいており、PromptQuorumはソフトウェアをテストしていません。',
      metaDescription:
        'Browser UseはAIモデルにブラウザを操作させるPythonライブラリ兼CLIです。READMEによるMITライセンス、クラウド料金、プライバシー、制約を整理。未テスト。',
      twitterDescription:
        'Browser Useレビュー：有料クラウドを任意で使えるPython向けオープンソースAIブラウザエージェント。料金、データの扱い、制約をメーカーのページから整理。未テスト。',
      audience:
        'AIモデルにWebタスクを自動化させたいPython開発者やエージェント開発者、MITライセンスのライブラリと有料クラウドブラウザを比較する読者',
      readTime: '7分で読める',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'Browser Use レビュー',
        'Browser Use 料金',
        'Browser Use 無料',
        'Browser Use オープンソース',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use クラウド',
        'Browser Use 代替',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use（バージョン1.0.12、2026年12月8日公開）は、AIモデルがコードを書いて実際のブラウザを操作するPythonライブラリ兼コマンドラインツールです。** LICENSEファイルはMITと記しており、クラウドブラウザとホスト型モデルは有料です。PromptQuorumは2026年12月23日にメーカーのページを読み取りましたが、テストはしていません。',
      quickAnswerTop: {
        ja: {
          question: 'Browser Useは無料で、ローカルで動きますか？',
          answer:
            'READMEによると、ライブラリは無料のMITライセンスで、手元のマシン上のChromeを操作できます。ただし既定ではBrowser Use Cloudのブラウザとメーカーのホスト型モデルを使い、メーカーの料金ページでは従量課金とされています。ローカルだけで使うには、ローカルのブラウザと自分のモデルを選ぶ必要があります。PromptQuorumはテストしていません。',
          bullets: [
            'Python 3.11以降が必要で、ホスト型API、CLI、Pythonライブラリの3通りの使い方があります。',
            'ブラウザ：Browser Use Cloud、新しいローカルChromium、またはログイン済みの自分のChromeです。',
            'モデル：既定はホスト型bu-4.0で、OpenAI、Anthropic、Google、またはOpenAI互換エンドポイント経由のローカルOllamaモデルも使えます。',
            'READMEは、ドメイン制限とシークレットのマスキングはサンドボックスではないと明記しています。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: '重要ポイント', anchor: 'tldr' },
        { label: '概要', anchor: 'overview' },
        { label: '入手方法', anchor: 'get-it' },
        { label: '機能', anchor: 'features' },
        { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
        { label: '料金とライセンス', anchor: 'pricing' },
        { label: '向いている人', anchor: 'who-should-use' },
        { label: '制約とPromptQuorumが確認できなかった点', anchor: 'who-should-not-use' },
        { label: '外部レビューの報告', anchor: 'outside-reports' },
        { label: '代替ツール', anchor: 'alternatives' },
        { label: 'よくある質問', anchor: 'faq' },
        { label: '総評', anchor: 'verdict' },
        { label: '出典', anchor: 'sources' },
        { label: '関連記事', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '重要ポイント',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Useは、AIモデルがPythonを書いて実行することで実際のブラウザを操作する、オープンソースのPythonライブラリ兼CLIで、同じ会社の有料クラウドブラウザとホスト型エージェントを任意で使えます。' },
            { type: 'plain-terms', text: 'エージェントに自然な言葉でタスクを渡すと、ブラウザを開き、Chromeのデバッグプロトコルでクリックや入力を行い、結果を返します。モデルがページを読むため、ページの内容は設定したモデルに送られます。' },
          ],
          items: [
            '保守状況：GitHub（2026年12月23日に読み取り）によると、リポジトリの最終pushは2026年12月21日、最新リリース1.0.12は2026年12月8日で、放置プロジェクトの警告は該当しません。',
            'ライセンス：LICENSEファイルはライブラリについてMITと記しています。Browser Use Cloudとホスト型モデルは、メーカーの規約に基づく別の有料サービスです。',
            '費用：メーカーの料金ページは、ブラウザ1時間あたり$0.06、Webエージェントの標準的なタスク（中央値）あたり$0.006を挙げ、従量課金でサブスクリプションなしとしています。',
            'データ：メーカーのプライバシーポリシーによると、Browser Use, Inc.は入力（Inputs）を自社のAIモデルの学習に使い、入力と出力を第三者のAIプロバイダーに開示することがあります。',
            'ローカル構成：READMEは、ローカルChromiumと、OpenAI互換エンドポイント経由のOllamaモデルの組み合わせを示しています。',
            'リリース頻度：READMEは正確なバージョンの固定を勧めています。GitHubには2026年11月20日から12月8日の間に1.0.7から1.0.12まで6件のリリースがあります。',
          ],
          callouts: [
            { type: 'note', text: 'このレビューは、2026年12月23日に読み取ったメーカーのWebサイト、料金ページ、GitHubリポジトリ、README、法的文書に基づいています。PromptQuorumはBrowser Useをインストールも実行もしていないため、成功率、速度、タスクあたりの費用は評価していません。あなたに代わってクリックやログインを行うエージェントは、意図しない操作をする可能性があります。一般的な情報であり、セキュリティ上の助言ではありません。' },
          ],
        },
        overview: {
          id: 'overview',
          title: '概要',
          content: [
            '**Browser Useは、Browser Use, Inc.のAIブラウザエージェントです。タスクを説明すると、モデルが実際のブラウザで実行します。** READMEによると、モデルは永続的なREPLでPythonを書き、browser-harnessのヘルパーとChrome DevTools Protocolを使います。ライブラリはバージョン1.0からPydantic AIの上で動きます。READMEは現在、プロジェクトをAIエージェント向けのステルスブラウザ基盤、ライブラリをオープンソースのブラウザエージェントと説明しています。',
            '利用規約は、ページによると最終改定が2026年10月15日で、Browser Useの本社は米国にあると記しています。GitHubによれば、リポジトリは2024年10月31日に作成され、最終pushは2026年12月21日、最新リリース1.0.12は2026年12月8日です。READMEは、0.x系から移行するユーザーに移行ガイドを読むよう案内しています。',
            'メーカーのページは3つの提供形態を説明しています。オープンソースのライブラリ、Browser Use Cloud（CAPTCHA解決付きのステルスブラウザとホスト型エージェントAPI）、そして企業向け導入です。READMEはライブラリのライセンスをMITとしており、クラウドブラウザ、ホスト型エージェント、ホスト型モデルは課金されるサービスです。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**Browser Useにインストーラーはなく、ホスト型API、CLI、Pythonライブラリのいずれかで使います。ライブラリにはPython 3.11以降が必要です。**',
          ],
          columns: ['方法', '入手先'],
          rows: [
            { '方法': 'ホスト型クラウド', '入手先': '[Browser Use Cloud](https://cloud.browser-use.com)：ホスト型エージェントAPI' },
            { '方法': 'CLI', '入手先': '`uv tool install browser-use==1.0.12`' },
            { '方法': 'Pythonライブラリ', '入手先': '`uv add \'browser-use==1.0.12\'` またはpip（Python 3.11+）' },
            { '方法': 'Webサイト', '入手先': '[browser-use.com](https://browser-use.com)' },
            { '方法': 'ソースコード', '入手先': '[GitHub](https://github.com/browser-use/browser-use)（LICENSEはMIT）' },
            { '方法': 'プライバシーポリシー', '入手先': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Pythonライブラリ (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: '読み取ったバージョン：1.0.12。GitHub Releasesで2026年12月8日公開、pyproject.tomlとも一致しています。最終アップデート：GitHubの最終pushは2026年12月21日です（2026年12月23日に読み取り）。READMEは、リリースが速く不具合が出ることもあるため正確なバージョンの固定を勧めています。GitHubには2026年11月20日から12月8日の間に1.0.7から1.0.12まで6件のリリースがあります。',
        },
        features: {
          id: 'features',
          title: '機能',
          content: [
            '**以下はすべてREADMEまたはWebサイトにあるメーカーの説明であり、PromptQuorumはどれもテストしていません。**',
          ],
          items: [
            '**Pythonを書くエージェント。** モデルはREPLの中で、Chrome DevTools Protocolの直接呼び出しによってブラウザを操作し、結果を返して終了します。',
            '**複数のブラウザモード。** Browser Use Cloudのブラウザ（既定）、一時プロファイルの新しいローカルChromeまたはChromium、ログイン済みの自分のChrome、または自分のChromeプロファイルのコピーです。',
            '**モデルの選択。** 既定はホスト型のbu-4.0系（bu-4.0-miniとbu-4.0-proの派生あり）で、OpenAI、Anthropic、Googleの組み込みクラス、任意のPydantic AIモデル文字列、OllamaなどのOpenAI互換サーバーも使えます。',
            '**型付き結果、アップロード、ダウンロード。** スキーマによる構造化出力、ページへのファイルアップロード、作業フォルダに集められるダウンロードファイルに対応します。',
            '**シークレットと制限。** ドメイン単位のシークレットはログと結果でマスクされ、許可・禁止ドメインのリストもあります。READMEは、どちらもサンドボックスではないと明記しています。',
            '**CLIとMCP。** READMEは、Claude CodeやCodexなどのエージェントにブラウザアクセスを与える手段としてCLIを示し、`browser-use --mcp` が同じPythonを1つの `browser_exec` ツールとして提供すると説明しています。',
            '**独自ツールとWeb検索。** Python関数をエージェントのツールとして登録できます。任意のWeb検索は、検索ごとにBrowser Useのキーに課金されます。',
            '**判定ステップ。** 実行後、同じモデルへの追加リクエストがタスクに対する結果を評価します。トレースと、無効にしない限りスクリーンショットを使い、結果には `prompt_injection_detected` フィールドが含まれます。',
            '**CAPTCHA。** クラウドブラウザはCAPTCHAを自動で解決します。READMEは、結果はサイト次第で、どの設定でも成功は保証されないと付け加えています。',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'プライバシーとデータの流れ',
          content: [
            '**Browser Useはエージェントが見たものをモデルに送るため、ブラウザとモデルの両方がローカルでない限り、ページの内容、スクリーンショット、タスクのテキストはお使いのコンピューターの外に出ます。** 既定の構成では、モデルはメーカーのホスト型ゲートウェイ、ブラウザはBrowser Use Cloudで動きます。READMEのFAQは、ローカルChromiumとローカルのOllamaモデルの構成を説明しており、その場合はブラウザもモデルも手元のマシンで動きます。',
            'プライバシーポリシーは、Browser Use, Inc.を責任主体とし、ユーザーが提供する入力とプロンプトを収集するデータに挙げています。会社は入力を自社のAIモデルの学習に使い、入力と出力を第三者のAIプロバイダーに開示することがあるとし、AIエージェントに処理させたくない内容は入力しないよう勧めています。カード決済はStripeを通します。このポリシーはメーカーのサービス向けに書かれており、自分のキーでオープンソースのライブラリを動かす場合に適用されるかどうかについて、PromptQuorumは記述を見つけられませんでした。',
            'READMEは、テレメトリが有効なときは匿名のテレメトリイベントが記録されること、判定ステップがスクリーンショットをモデルに送る場合があること、クラウドブラウザのライブビューのリンクを持つ人は誰でもそのブラウザを操作できることを付け加えています。また、ローカルChromiumとChromeプロファイルのモードは、127.0.0.1で認証のないデバッグポートを開くため、共有マシンでは他のローカルユーザーがそのブラウザとログイン情報に接続できる可能性があるとし、その場合はコンテナまたはBrowser Use Cloudを勧めています。PromptQuorumは、このポートがDockerやその他のインストール方法でどう動くかを確認しておらず、ネットワークトラフィックも調べていません。',
            '自分で開いているChromeを操作させると、エージェントはログイン済みのサイトにアクセスでき、ページのテキストがモデルへの入力になるため、悪意のあるページがエージェントを誘導しようとする可能性があります。メーカーのトップページは米国またはEUのクラウドを挙げ、EUでの実行はフランクフルトにとどまるとしています。PromptQuorumはこれを確認していません。',
          ],
          callouts: [
            { type: 'note', text: 'これらはメーカーの説明であり、監査結果ではありません。業務用や顧客のアカウントでは、先にプライバシーポリシーと規約を読み、別のブラウザプロファイルを使ってください。メーカーの利用規約は、データマイニング、ロボット、スクレイピングなど類似のデータ収集・抽出手法を、サービス利用者の禁止行為に挙げています。他のWebサイトを自動操作すると、そのサイトの規約に違反する可能性があるため、特にCAPTCHA解決やステルス機能を使う前に確認してください。PromptQuorumは法的助言を行うものではありません。規約はご自身でお読みください。' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '料金とライセンス',
          content: [
            '**READMEによると、ライブラリはMITライセンスで無料です。メーカーの料金ページは、クラウドブラウザとホスト型エージェントを従量課金としています。**',
            '2026年12月23日に読み取った料金ページは、ブラウザ1時間あたり$0.06（分単位課金、ステルスとCAPTCHA解決を含む）、Webエージェントの標準的なタスク（中央値）あたり$0.006、さらにGPT-6 Lunaでの一般的なタスクで約$0.03〜$0.05（2026年11月17日付の実行に基づく）を挙げています。従量課金でサブスクリプションなし、Google、GitHub、Microsoft、Appleでの登録時に$1のクレジット、有効期限のないチャージを説明しています。同時ブラウザ数は支払総額で解放され、$0から同時10、$100の支払い後に同時50です。企業向け条件は営業経由で提供されます。自分のプロバイダー経由のモデル利用は、そのプロバイダーが課金します。',
            'メーカーのドキュメントは、ホスト型モデルの価格を100万トークンあたりで挙げており、たとえばbu-4.0は入力$1.80、出力$9.00です。利用規約は、支払いは最終的で返金不可であり、Browser Useが別に決定した場合を除くとしています。サードパーティのレビューサイトには月額プランを載せているものがありますが、2026年12月23日に読み取ったメーカーの料金ページには載っていません。',
          ],
          columns: ['項目', '価格', '備考'],
          rows: [
            { '項目': 'ライブラリ', '価格': '$0', '備考': 'READMEによりMIT、手元のマシンで動作' },
            { '項目': 'クラウドブラウザ', '価格': '$0.06/ブラウザ時間', '備考': '分単位、ステルスとCAPTCHA込み' },
            { '項目': 'Webエージェント', '価格': '$0.006/タスク（中央値）', '備考': 'bu-ultrafast、GPT-6 Lunaで一般的に$0.03-0.05' },
            { '項目': 'ホスト型bu-4.0モデル', '価格': '入力$1.80 / 出力$9.00', '備考': '100万トークンあたり、メーカーのドキュメント' },
          ],
          note: '価格は米ドルでのメーカーの数字で、2026年12月23日にbrowser-use.com/pricingとdocs.browser-use.comから読み取りました。タスクあたりの価格は中央値とされているため、個々のタスクはそれより高くも安くもなります。PromptQuorumはテストしていません。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            'AIモデルにWebタスクを自動化させたく、新しくて変化の速いライブラリを受け入れられるPython開発者。',
            'すでにClaude CodeやCodexなどのエージェントを使っていて、READMEの説明どおりCLI経由でブラウザアクセスを与えたい人。',
            'ローカルのOllamaモデルでローカルブラウザを動かしてみたいチーム。ただし小型のローカルモデルでの品質は、ここではテストしていません。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '制約とPromptQuorumが確認できなかった点',
          content: [
            '**ページの内容を第三者のモデルに渡せない場合、Browser Useは向いておらず、多くの詳細は未確認のままです。**',
          ],
          items: [
            '向かない：AIが代理で操作することが許されないアカウントでの作業や、誤クリックでお金やデータを失う作業。READMEも、安全策はサンドボックスではないと述べています。',
            '向かない：ダブルクリックで入るインストーラーが欲しい人。PromptQuorumが読んだページには見当たりませんでした。',
            '向かない：メーカーのホスト型サービスを使う場合に、モデルの学習に使われたくない内容。プライバシーポリシーは、入力が同社のAIモデルの学習に使われると述べています。',
            '未確認：タスクの成功率、速度、タスクあたりの費用。READMEはベンチマークのグラフを示し、WebサイトはStealth Bench V2で97.6%（2026年12月8日付）、BrowserArenaで91%、ComputeSDKで97%を挙げていますが、これらはメーカーの説明であり、PromptQuorumは再現していません。',
            '未確認：ローカルモデルがブラウザをどれだけうまく操作できるか。READMEはOllamaの設定を示していますが、品質の数値は示していません。',
            '未確認：ステルス、CAPTCHA解決、ボット検出に関する説明。サイト次第で、メーカーの説明です。',
            '未確認：Webサイトの企業向け説明（SOC 2 Type II、米国向けの無料セルフサービスHIPAA BAA、フランクフルトのEUクラウド、オンプレミス導入）。PromptQuorumは監査報告書を見ていません。',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: '外部レビューの報告',
          content: [
            '**2026年12月23日に読み取った独立した3件の記事は、日付付きで評価が分かれています。PromptQuorumはいずれも再現しておらず、すべてバージョン1.0.12より前のものです。**',
          ],
          items: [
            'GIGAZINE（2026年5月17日、日本語）：直接尋ねたところ、Google GeminiはGIGAZINEの試食カテゴリの最新ではない3記事を挙げましたが、Browser Useのクラウド版は最新の3タイトルを取得しました。記事は、サイトによっては利用規約が自動的なデータ収集を制限していることにも注意を促しています。',
            'PC-WELT（2026年4月15日、ドイツ語）：ホスト型サービスのテストで、ドイツのレシピサイトChefkochからトルティーヤのレシピ10件を取るよう頼むと、1件しか返らず、ChatGPTのエージェントモードは最初の10件のうち8件を返しました。記事は、テストではBrowser Useに説得力がなかったとしています。ステップ単位の課金で、費用を事前に見積もりにくい点も指摘しています。',
            'Dale Seoのエンジニアリングブログ（韓国語、2026年3月27日、2026年10月22日更新）：各ステップでモデル呼び出しが発生し、約2〜5秒かかってトークンを消費するため、著者は、予測できる繰り返しタスクはPlaywrightスクリプトで実行し、Browser Useには頻繁に変わる、または判断が必要なページだけを任せることを提案しています。',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '代替ツール',
          content: [
            '**Browser Useはブラウザ専用のエージェントです。以下の代替ツールは、スクリプト型のブラウザ自動化から、より広いコンピューター操作・コーディングエージェントまで幅があります。** PromptQuorumは実機で比較していません。',
          ],
          columns: ['ツール', '出典での記述'],
          rows: [
            { 'ツール': 'Browser Use', '出典での記述': 'ブラウザ専用のエージェントライブラリとCLI。READMEでMIT。任意の有料クラウド' },
            { 'ツール': '[Playwright](https://playwright.dev)', '出典での記述': 'ChromiumとFirefoxとWebKit向けのMicrosoft製API。スクリプト型で、エージェント向けにPlaywright MCPサーバーあり' },
            { 'ツール': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)', '出典での記述': '自分のブラウザ内で動くChrome・Edge拡張機能のエージェント' },
            { 'ツール': '[Local Operator](/ja/power-local-llm/local-operator-review)', '出典での記述': 'コンピューター上でコードを実行するエージェント向けのデスクトップアプリ。MIT' },
            { 'ツール': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)', '出典での記述': 'モデルにコンピューターを操作させ、コードを実行させる' },
            { 'ツール': '[Agent Zero](/ja/power-local-llm/agent-zero-review)', '出典での記述': 'Web UI付きでDocker上で動くセルフホスト型エージェント' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'Browser Useは無料ですか？',
              a: 'READMEによると、Pythonライブラリは無料のMITライセンスです。Browser Use Cloudとホスト型モデルは、メーカーの料金ページでは従量課金で、自分のキーを使う場合はAPIプロバイダーが別に課金します。PromptQuorumはソフトウェアをテストしていません。',
            },
            {
              q: 'Browser Useの料金はいくらですか？',
              a: '2026年12月23日に読み取ったメーカーの料金ページは、ブラウザ1時間あたり$0.06、Webエージェントの標準的なタスク（中央値）あたり$0.006を挙げ、従量課金でサブスクリプションなしとしています。GPT-6 Lunaでの一般的なタスクは約$0.03〜$0.05で、2026年11月17日付の実行に基づくとされているため、実際の費用はタスクとモデル次第です。',
            },
            {
              q: 'Browser Useはオープンソースですか。コードはどこにありますか？',
              a: '[GitHubリポジトリ](https://github.com/browser-use/browser-use)のLICENSEファイルはMITと記しており、GitHubの最終pushは2026年12月21日です。READMEによると、クラウドブラウザとホスト型エージェントは従量課金の別サービスです。',
            },
            {
              q: 'Browser Useはローカルモデルで動かせますか？',
              a: 'READMEのFAQによれば可能です。ローカルのChromiumと、localhostのポート11434にあるOllamaなどOpenAI互換のローカルエンドポイントを使います。PromptQuorumは試しておらず、出典にも最小モデルサイズの記載はありません。',
            },
            {
              q: 'Browser Useはどのモデルで使えますか？',
              a: 'READMEは、ホスト型のbu-4.0モデル（既定）、OpenAI、Anthropic、Googleのクラス、任意のPydantic AIモデル文字列、OllamaなどOpenAI互換サーバーを挙げています。それらの品質比較は示されていません。',
            },
            {
              q: 'Browser Useは私のデータをモデルの学習に使いますか？',
              a: '2026年12月23日に読み取ったプライバシーポリシーによると、Browser Use, Inc.は入力を自社のAIモデルの学習に使い、AIエージェントに処理させたくない内容は入力しないよう勧めています。これはメーカーのサービスに関する記述で、自分のキーで使うオープンソースライブラリについてPromptQuorumは記述を見つけられませんでした。',
            },
            {
              q: '自分のChromeとログイン情報を使いますか？',
              a: '使えます。Chromeモードは、chrome://inspectでリモートデバッグを一度有効にしたあと、ログイン済みの開いているChromeを操作します。プロファイルの一時コピーも使えます。その場合、エージェントはそれらのセッションにアクセスできるため、リスクのある作業には別のプロファイルを使ってください。',
            },
            {
              q: 'どのバージョンを使えばよいですか？',
              a: '読み取ったバージョンは2026年12月8日の1.0.12です。READMEは範囲指定ではなく正確なバージョンの固定を勧めており、1.0系ではエージェントが書き直されているため、0.xから移行する場合は移行ガイドを読んでください。',
            },
            {
              q: 'Browser Useの本社はどこですか？',
              a: '利用規約は、Browser Useの本社は米国にあり、カリフォルニア州法に準拠すると記しています。プライバシーポリシーは、Browser Use, Inc.を責任主体としています。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '総評',
          content: [
            '**Pythonから、AIモデルが実際のブラウザを操作する仕組みを組みたく、既定の構成ではページの内容がホスト型サービスに送られることを受け入れられるなら、Browser Useは検討する価値があります。**',
            'LICENSEファイルはMITで、リリースも活発です（最終pushは2026年12月21日、1.0.12は2026年12月8日）。READMEはローカルChromeとローカルOllamaモデルの組み合わせも示しています。一方で、インストーラーはなく、READMEが不具合の可能性を認める速いリリース、サンドボックスではない安全策、有料クラウド寄りの既定値、入力がモデル学習に使われるとするプライバシーポリシー、そして成功率やステルス、セキュリティに関する説明がメーカー自身の記述に頼っている点が、トレードオフです。PromptQuorumはテストしていません。まず使い捨てのプロファイルとリスクの低いタスクで試してください。',
          ],
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — 2026年5月17日の日本語レビュー記事。2026年12月23日に読み取り。',
            '[Browser UseのWebサイト](https://browser-use.com) — 製品、料金、企業向けの説明。2026年12月23日に読み取り。',
            '[料金ページ](https://browser-use.com/pricing) — ブラウザ、タスク、クレジットの価格。2026年12月23日に読み取り。',
            '[メーカーのドキュメントのモデル価格](https://docs.browser-use.com/cloud/agent/models) — ホスト型モデルのトークン価格。2026年12月23日に読み取り。',
            '[GitHubリポジトリ](https://github.com/browser-use/browser-use) — リポジトリの情報と最終push。2026年12月23日に読み取り。',
            '[README](https://github.com/browser-use/browser-use#readme) — インストール方法、ブラウザモード、モデル、セキュリティ注記、FAQ。2026年12月23日に読み取り。',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — MITライセンス。2026年12月23日に読み取り。',
            '[リリース1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — 最新リリース、2026年12月8日公開。2026年12月23日に読み取り。',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — バージョンとPython 3.11+の要件。2026年12月23日に読み取り。',
            '[プライバシーポリシー](https://browser-use.com/privacy) — 責任主体、収集データ、モデル学習、第三者への開示。2026年12月23日に読み取り。',
            '[利用規約](https://browser-use.com/legal/terms-of-service) — 最終改定2026年10月15日、本社は米国、カリフォルニア州法、返金と禁止行為。2026年12月23日に読み取り。',
            '[Playwright](https://playwright.dev) — PlaywrightとPlaywright MCPの説明。2026年12月23日に読み取り。',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — 2026年4月15日のホスト型サービスのテスト（ドイツ語）。2026年12月23日に読み取り。',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — エンジニアリングブログの記事（韓国語、2026年3月27日、2026年10月22日更新）。2026年12月23日に読み取り。',
            '[Localhostedの掲載ページ](https://localhosted.com/browser-use) — タグ付きのディレクトリ掲載。2026年12月23日に読み取り。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Local Operatorレビュー](/ja/power-local-llm/local-operator-review) — コンピューター上でコードを実行するエージェント向けのデスクトップアプリ。',
            '[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — モデルにコンピューターを操作させ、コードを実行させるエージェント。',
            '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — Docker上で動くセルフホスト型エージェント。',
            '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
            '[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — 自分のブラウザ内でクリックや入力を行うエージェントを備えた、無料のオープンソースChrome・Edge拡張機能。クラウドモデルまたはローカルのOllama・LM Studioモデルで動きます。',
          ],
        },
      },
    },
    pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-pt.webp',
      title: 'Análise do Browser Use: agente de navegador com IA de código aberto para Python',
      seoTitle: 'Análise do Browser Use: preços, Python, código aberto',
      intro:
        'O Browser Use é uma biblioteca Python de código aberto e uma ferramenta de linha de comando da Browser Use, Inc. que permite que um modelo de IA opere um navegador web de verdade para concluir tarefas como preencher formulários ou coletar dados. A mesma empresa vende ainda um navegador na nuvem pago e uma API de agente hospedado. Esta análise se baseia no site, na página de preços, no repositório do GitHub e nos textos jurídicos do fabricante, lidos em 23 de dezembro de 2026; a PromptQuorum não testou o software.',
      metaDescription:
        'Browser Use: biblioteca Python e CLI para uma IA controlar um navegador. Licença MIT segundo o README, preços da nuvem, privacidade. Não testado.',
      twitterDescription:
        'Análise do Browser Use: um agente de navegador com IA de código aberto para Python, com nuvem paga opcional. Preços, dados e limites segundo o fabricante. Não testado.',
      audience:
        'Desenvolvedores Python e criadores de agentes que querem que um modelo de IA automatize tarefas na web, e leitores que comparam uma biblioteca com licença MIT com um navegador na nuvem pago',
      readTime: '7 min de leitura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'análise do Browser Use',
        'preços do Browser Use',
        'quanto custa o Browser Use',
        'Browser Use código aberto',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use nuvem',
        'alternativas ao Browser Use',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**O Browser Use 1.0.12 (8 de dezembro de 2026) é uma biblioteca Python e CLI em que uma IA opera um navegador escrevendo código.** O LICENSE diz MIT; nuvem e modelos hospedados são pagos. A PromptQuorum leu suas páginas em 23 de dezembro de 2026, sem testar.',
      quickAnswerTop: {
        pt: {
          question: 'O Browser Use é gratuito e roda localmente?',
          answer:
            'Segundo o README, a biblioteca é gratuita, tem licença MIT e pode controlar um Chrome no seu próprio computador. Por padrão, porém, ela usa um navegador do Browser Use Cloud e o modelo hospedado do fabricante, que a página de preços dele cobra por uso; para um uso só local, você escolhe um navegador local e um modelo próprio. A PromptQuorum não testou isso.',
          bullets: [
            'Exige Python 3.11 ou superior; três caminhos: API hospedada, CLI ou biblioteca Python.',
            'Navegadores: Browser Use Cloud, um Chromium local novo ou o seu próprio Chrome aberto com seus logins.',
            'Modelos: bu-4.0 hospedado por padrão, OpenAI, Anthropic, Google ou um modelo local do Ollama por um endpoint compatível com a OpenAI.',
            'Segundo o README, os limites de domínio e a ocultação de segredos não são um sandbox.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Pontos principais', anchor: 'tldr' },
        { label: 'Visão geral', anchor: 'overview' },
        { label: 'Como obter', anchor: 'get-it' },
        { label: 'Recursos', anchor: 'features' },
        { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
        { label: 'Preços e licença', anchor: 'pricing' },
        { label: 'Para quem serve', anchor: 'who-should-use' },
        { label: 'Limites e o que a PromptQuorum não conseguiu verificar', anchor: 'who-should-not-use' },
        { label: 'O que outros analistas relataram', anchor: 'outside-reports' },
        { label: 'Alternativas', anchor: 'alternatives' },
        { label: 'Perguntas frequentes', anchor: 'faq' },
        { label: 'Veredito', anchor: 'verdict' },
        { label: 'Fontes', anchor: 'sources' },
        { label: 'Leituras relacionadas', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Pontos principais',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'O Browser Use é uma biblioteca Python e CLI de código aberto com a qual um modelo de IA controla um navegador de verdade escrevendo e executando Python, com um navegador na nuvem pago e um agente hospedado opcionais da mesma empresa.' },
            { type: 'plain-terms', text: 'Você dá ao agente uma tarefa em linguagem comum, ele abre um navegador, clica e digita pelo protocolo de depuração do Chrome e devolve um resultado. O modelo lê as páginas, então o conteúdo delas vai para o modelo que você configurar.' },
          ],
          items: [
            'Manutenção: segundo o GitHub (lido em 23 de dezembro de 2026), o repositório recebeu o último push em 21 de dezembro de 2026 e a versão mais recente, 1.0.12, é de 8 de dezembro de 2026; nenhum aviso de projeto abandonado se aplica.',
            'Licença: o arquivo LICENSE diz MIT para a biblioteca; o Browser Use Cloud e seus modelos hospedados são serviços pagos separados, sob os termos do fabricante.',
            'Custo: a página de preços do fabricante indica 0.06 USD por hora de navegador e 0.006 USD por uma tarefa mediana de agente web, com pagamento por uso e sem assinatura.',
            'Dados: segundo a política de privacidade do fabricante, a Browser Use, Inc. usa as entradas (Inputs) para treinar seus modelos de IA e pode repassar entradas e saídas a provedores de IA de terceiros.',
            'Opção local: o README mostra um Chromium local com um modelo do Ollama por um endpoint compatível com a OpenAI.',
            'Ritmo de versões: o README aconselha fixar uma versão exata; o GitHub lista seis versões, da 1.0.7 à 1.0.12, entre 20 de novembro e 8 de dezembro de 2026.',
          ],
          callouts: [
            { type: 'note', text: 'Esta análise se baseia no site, na página de preços, no repositório do GitHub, no README e nos textos jurídicos do fabricante, lidos em 23 de dezembro de 2026. A PromptQuorum não instalou nem executou o Browser Use; por isso, taxa de sucesso, velocidade e custo por tarefa não são avaliados. Um agente que clica e faz login em seu nome pode executar ações que você não pretendia. São informações gerais, não aconselhamento de segurança.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Visão geral',
          content: [
            '**O Browser Use é um agente de navegador com IA da Browser Use, Inc.: você descreve uma tarefa e um modelo a conclui em um navegador de verdade.** Segundo o README, o modelo escreve Python em um REPL persistente, com os utilitários do browser-harness e o Chrome DevTools Protocol, e a biblioteca roda sobre o Pydantic AI desde a versão 1.0. O README agora descreve o projeto como infraestrutura de navegador furtivo para agentes de IA e a biblioteca como o agente de navegador de código aberto.',
            'Os termos de serviço, revisados pela última vez em 15 de outubro de 2026 segundo a página, dizem que a Browser Use tem sede nos Estados Unidos. O GitHub mostra que o repositório foi criado em 31 de outubro de 2024 e recebeu o último push em 21 de dezembro de 2026; a versão mais recente, 1.0.12, é de 8 de dezembro de 2026. O README manda quem vem das versões 0.x ler o guia de migração.',
            'As páginas do fabricante descrevem três ofertas: a biblioteca de código aberto, o Browser Use Cloud (navegadores furtivos com resolução de CAPTCHA e uma API de agente hospedado) e implantações para empresas. O README cita a licença MIT para a biblioteca; os navegadores na nuvem, o agente hospedado e os modelos hospedados são serviços cobrados.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**O Browser Use não tem instalador: ele é usado por uma API hospedada, uma CLI ou uma biblioteca Python, e a biblioteca exige Python 3.11 ou superior.**',
          ],
          columns: ['Caminho', 'Como obter'],
          rows: [
            { 'Caminho': 'Nuvem hospedada', 'Como obter': '[Browser Use Cloud](https://cloud.browser-use.com): API de agente hospedado' },
            { 'Caminho': 'CLI', 'Como obter': '`uv tool install browser-use==1.0.12`' },
            { 'Caminho': 'Biblioteca Python', 'Como obter': '`uv add \'browser-use==1.0.12\'` ou pip (Python 3.11+)' },
            { 'Caminho': 'Site', 'Como obter': '[browser-use.com](https://browser-use.com)' },
            { 'Caminho': 'Código-fonte', 'Como obter': '[GitHub](https://github.com/browser-use/browser-use) (MIT segundo o LICENSE)' },
            { 'Caminho': 'Política de privacidade', 'Como obter': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Biblioteca Python (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: 'Versão lida: 1.0.12, lançada em 8 de dezembro de 2026 segundo o GitHub Releases e coincidente com o pyproject.toml. Última atualização do projeto: o GitHub mostra o último push em 21 de dezembro de 2026 (lido em 23 de dezembro de 2026). O README aconselha fixar uma versão exata porque as versões saem rápido e podem quebrar coisas; o GitHub lista seis versões, da 1.0.7 à 1.0.12, entre 20 de novembro e 8 de dezembro de 2026.',
        },
        features: {
          id: 'features',
          title: 'Recursos',
          content: [
            '**Tudo o que segue são afirmações do fabricante tiradas do README ou do site; a PromptQuorum não testou nada disso.**',
          ],
          items: [
            '**Um agente que escreve Python.** O modelo trabalha em um REPL sobre o navegador por chamadas diretas ao Chrome DevTools Protocol e termina com um resultado.',
            '**Vários modos de navegador.** Um navegador do Browser Use Cloud (padrão), um Chrome ou Chromium local novo com perfil temporário, o seu próprio Chrome aberto com seus logins ou uma cópia de um dos seus perfis do Chrome.',
            '**Escolha do modelo.** A família hospedada bu-4.0 por padrão (com as variantes bu-4.0-mini e bu-4.0-pro), classes integradas da OpenAI, Anthropic e Google, qualquer identificador de modelo do Pydantic AI ou um servidor compatível com a OpenAI, como o Ollama.',
            '**Resultados tipados, envios e downloads.** Saída estruturada por meio de um esquema, envio de arquivos para páginas e arquivos baixados reunidos em uma pasta de trabalho.',
            '**Segredos e limites.** Segredos ligados a domínios e ocultados em logs e resultados, além de listas de domínios permitidos e proibidos. O README esclarece que nenhum dos dois é um sandbox.',
            '**CLI e MCP.** O README mostra a CLI como forma de dar acesso ao navegador ao Claude Code, ao Codex ou a um agente parecido, e diz que `browser-use --mcp` expõe o mesmo Python como uma ferramenta `browser_exec`.',
            '**Ferramentas próprias e busca na web.** Funções Python podem ser registradas como ferramentas do agente; uma busca na web opcional é cobrada por busca na sua chave do Browser Use.',
            '**Uma etapa de avaliação.** Depois de uma execução, mais uma requisição ao mesmo modelo avalia o resultado em relação à tarefa, usando o histórico e, salvo se desativado, capturas de tela; o resultado inclui um campo `prompt_injection_detected`.',
            '**CAPTCHAs.** Os navegadores na nuvem resolvem CAPTCHAs automaticamente; o README acrescenta que o resultado depende do site e que nenhuma configuração garante sucesso.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacidade e fluxo de dados',
          content: [
            '**O Browser Use envia a um modelo o que o agente vê; por isso o conteúdo das páginas, as capturas de tela e o texto da sua tarefa saem do seu computador, a menos que o navegador e o modelo sejam ambos locais.** Na configuração padrão, o modelo é o gateway hospedado do fabricante e o navegador roda no Browser Use Cloud; o FAQ do README descreve um Chromium local com um modelo local do Ollama, caso em que o navegador e o modelo rodam na sua máquina.',
            'A política de privacidade nomeia a Browser Use, Inc. como responsável e lista entradas e prompts fornecidos pelo usuário entre os dados coletados. Ela diz que a empresa usa as entradas para treinar seus modelos de IA, que pode repassar entradas e saídas a provedores de IA de terceiros e que aconselha não fornecer conteúdo que você não quer que o agente de IA processe. Pagamentos com cartão passam pelo Stripe. A política foi escrita para os serviços do fabricante; a PromptQuorum não encontrou declaração sobre se ela vale para quem roda a biblioteca de código aberto com as próprias chaves.',
            'O README acrescenta que eventos de telemetria anônimos são registrados quando a telemetria está ativada, que a etapa de avaliação pode enviar capturas de tela ao modelo e que o link de visualização ao vivo de um navegador na nuvem permite que quem o tiver controle esse navegador. Diz também que os modos de Chromium local e de perfil do Chrome abrem uma porta de depuração sem autenticação em 127.0.0.1, de modo que outros usuários locais de uma máquina compartilhada poderiam se conectar a esse navegador e aos seus logins; nesse caso, recomenda um contêiner ou o Browser Use Cloud. A PromptQuorum não verificou como essa porta se comporta no Docker ou em outras formas de instalação e não inspecionou o tráfego de rede.',
            'Controlar o seu próprio Chrome aberto dá ao agente acesso aos sites em que você está logado, e o texto das páginas passa a fazer parte da entrada do modelo, então uma página maliciosa pode tentar desviar o agente. A página inicial do fabricante cita uma nuvem nos EUA ou na UE, com execuções da UE em Frankfurt; a PromptQuorum não verificou isso.',
          ],
          callouts: [
            { type: 'note', text: 'São afirmações do fabricante, não resultados de auditoria. Para contas de trabalho ou de clientes, leia antes a política de privacidade e os termos e use um perfil de navegador separado. Os termos de serviço do fabricante incluem mineração de dados, robôs, scraping e métodos semelhantes de coleta ou extração de dados entre as condutas proibidas aos usuários do serviço, e automatizar outro site pode violar os termos desse site; confira-os antes de rodar um agente, sobretudo com resolução de CAPTCHA ou recursos furtivos. O PromptQuorum não oferece aconselhamento jurídico; leia os termos por conta própria.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Preços e licença',
          content: [
            '**Segundo o README, a biblioteca é gratuita sob a licença MIT; a página de preços do fabricante cobra por uso o navegador na nuvem e o agente hospedado.**',
            'A página de preços, lida em 23 de dezembro de 2026, indica 0.06 USD por hora de navegador (cobrada por minuto, com modo furtivo e resolução de CAPTCHA incluídos) e 0.006 USD por uma tarefa mediana de agente web, e cerca de 0.03 a 0.05 USD por uma tarefa típica com o GPT-6 Luna, com base em execuções que ela data de 17 de novembro de 2026. Descreve pagamento por uso sem assinatura, um crédito de 1 USD ao se cadastrar com Google, GitHub, Microsoft ou Apple e recargas que não expiram. Navegadores simultâneos são liberados conforme o total pago: 10 ao mesmo tempo a partir de 0 USD, 50 ao mesmo tempo depois de 100 USD. Condições para empresas são oferecidas pelo comercial. O uso de modelos pelo seu próprio provedor é cobrado por esse provedor.',
            'A documentação do fabricante lista preços de modelos hospedados por milhão de tokens, por exemplo 1.80 USD de entrada e 9.00 USD de saída para o bu-4.0. Segundo os termos de serviço, os pagamentos são definitivos e não reembolsáveis, a menos que a Browser Use decida de outra forma. Alguns sites de análises de terceiros listam planos mensais; a página de preços do fabricante lida em 23 de dezembro de 2026 não lista nenhum.',
          ],
          columns: ['Opção', 'Preço', 'Observações'],
          rows: [
            { 'Opção': 'Biblioteca', 'Preço': '0 USD', 'Observações': 'MIT segundo o README, na sua máquina' },
            { 'Opção': 'Navegadores na nuvem', 'Preço': '0.06 USD/hora', 'Observações': 'Por minuto; furtivo e CAPTCHA incluídos' },
            { 'Opção': 'Agentes web', 'Preço': '0.006 USD/tarefa (mediana)', 'Observações': 'bu-ultrafast; típica com GPT-6 Luna 0.03-0.05 USD' },
            { 'Opção': 'Modelo hospedado bu-4.0', 'Preço': '1.80 USD ent. / 9.00 USD saída', 'Observações': 'Por 1 M de tokens, doc. do fabricante' },
          ],
          note: 'Os preços são valores do fabricante em dólares americanos, lidos em 23 de dezembro de 2026 em browser-use.com/pricing e docs.browser-use.com. O preço por tarefa é descrito como mediana, então cada tarefa pode custar mais ou menos. A PromptQuorum não testou isso.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem serve',
          items: [
            'Desenvolvedores Python que querem que um modelo de IA automatize tarefas na web e aceitam uma biblioteca jovem que muda rápido.',
            'Quem já usa o Claude Code, o Codex ou um agente parecido e quer dar a ele acesso ao navegador pela CLI, como o README descreve.',
            'Equipes que querem experimentar um modelo local do Ollama controlando um navegador local, sabendo que a qualidade com modelos locais pequenos não foi testada aqui.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limites e o que a PromptQuorum não conseguiu verificar',
          content: [
            '**O Browser Use serve mal se o conteúdo das páginas não pode chegar a um modelo de terceiros, e muitos detalhes continuam sem verificação.**',
          ],
          items: [
            'Não serve: tarefas em contas em que uma IA agindo por você não é permitida, ou em que um clique errado custa dinheiro ou dados; o próprio README diz que suas salvaguardas não são um sandbox.',
            'Não serve: quem quer um instalador de clique duplo; a PromptQuorum não encontrou nenhum nas páginas que leu.',
            'Não serve: conteúdo que você não quer que seja usado para treinar modelos, se usar os serviços hospedados do fabricante; segundo a política de privacidade, as entradas são usadas para treinar seus modelos de IA.',
            'Não verificado: taxas de sucesso, velocidade e custo por tarefa. O README mostra um gráfico de benchmarks e o site indica Stealth Bench V2 com 97.6 % (datado de 8 de dezembro de 2026), BrowserArena com 91 % e ComputeSDK com 97 %; são afirmações do fabricante e a PromptQuorum não as reproduziu.',
            'Não verificado: quão bem modelos locais controlam o navegador. O README mostra a configuração com o Ollama, mas não traz números de qualidade.',
            'Não verificado: afirmações sobre modo furtivo, resolução de CAPTCHA e detecção de bots, que dependem do site e são afirmações do fabricante.',
            'Não verificado: afirmações para empresas no site (SOC 2 Type II, um BAA de HIPAA gratuito e de autoatendimento para os EUA, nuvem da UE em Frankfurt, implantação local); a PromptQuorum não viu nenhum relatório de auditoria.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: 'O que outros analistas relataram',
          content: [
            '**Três textos independentes lidos em 23 de dezembro de 2026 trazem resultados mistos e datados; a PromptQuorum não reproduziu nenhum e todos são anteriores à versão 1.0.12.**',
          ],
          items: [
            'PC-WELT, 15 de abril de 2026 (alemão): no teste do serviço hospedado, o pedido de dez receitas de tortilla do site alemão de receitas Chefkoch devolveu uma receita, enquanto o modo agente do ChatGPT devolveu oito das dez primeiras; o artigo diz que o Browser Use não convenceu nos testes. Também observa que a cobrança por etapas dificultava prever os custos.',
            'GIGAZINE, 17 de maio de 2026 (japonês): perguntado diretamente, o Google Gemini citou três artigos que não eram os mais recentes da categoria de degustações da GIGAZINE; a versão em nuvem do Browser Use obteve os três títulos mais recentes. O artigo também alerta que os termos de alguns sites restringem a coleta automatizada de dados.',
            'Blog de engenharia de Dale Seo (coreano, 27 de março de 2026, atualizado em 22 de outubro de 2026): cada etapa envolve uma chamada ao modelo que leva cerca de 2 a 5 segundos e consome tokens; por isso o autor sugere rodar tarefas repetitivas e previsíveis como scripts do Playwright e dar ao Browser Use apenas as páginas que mudam com frequência ou exigem julgamento.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativas',
          content: [
            '**O Browser Use é um agente específico de navegador; as alternativas abaixo vão da automação de navegador por scripts a agentes mais amplos de computador ou de programação.** A PromptQuorum não as comparou na prática.',
          ],
          columns: ['Ferramenta', 'Segundo as fontes'],
          rows: [
            { 'Ferramenta': 'Browser Use', 'Segundo as fontes': 'Biblioteca e CLI de agente só de navegador; MIT segundo o README; nuvem paga opcional' },
            { 'Ferramenta': '[Playwright](https://playwright.dev)', 'Segundo as fontes': 'API da Microsoft para Chromium, Firefox e WebKit; por scripts, com servidor Playwright MCP para agentes' },
            { 'Ferramenta': '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)', 'Segundo as fontes': 'Extensão do Chrome e do Edge cujo agente trabalha no seu próprio navegador' },
            { 'Ferramenta': '[Local Operator](/pt/power-local-llm/local-operator-review)', 'Segundo as fontes': 'Aplicativo de desktop para agentes que executam código no seu computador; MIT' },
            { 'Ferramenta': '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)', 'Segundo as fontes': 'Deixa um modelo controlar seu computador e executar código' },
            { 'Ferramenta': '[Agent Zero](/pt/power-local-llm/agent-zero-review)', 'Segundo as fontes': 'Agente auto-hospedado no Docker com interface web' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O Browser Use é gratuito?',
              a: 'Segundo o README, a biblioteca Python é gratuita sob a licença MIT. O Browser Use Cloud e os modelos hospedados são cobrados por uso conforme a página de preços do fabricante, e os provedores de API cobram à parte se você usa as próprias chaves. A PromptQuorum não testou o software.',
            },
            {
              q: 'Quanto custa o Browser Use?',
              a: 'A página de preços do fabricante, lida em 23 de dezembro de 2026, indica 0.06 USD por hora de navegador e 0.006 USD por tarefa mediana de agente web, com pagamento por uso e sem assinatura. Ela também indica cerca de 0.03 a 0.05 USD por uma tarefa típica com o GPT-6 Luna, com base em execuções que data de 17 de novembro de 2026; o custo real depende, portanto, da tarefa e do modelo.',
            },
            {
              q: 'O Browser Use é de código aberto e onde está o código?',
              a: 'O arquivo LICENSE do [repositório do GitHub](https://github.com/browser-use/browser-use) diz MIT, e o GitHub mostra o último push em 21 de dezembro de 2026. O README diz que os navegadores na nuvem e o agente hospedado são serviços separados cobrados por uso.',
            },
            {
              q: 'O Browser Use pode rodar com um modelo local?',
              a: 'Sim, segundo o FAQ do README: com um Chromium local e um endpoint local compatível com a OpenAI, como o Ollama em localhost, porta 11434. A PromptQuorum não experimentou e as fontes não dão um tamanho mínimo de modelo.',
            },
            {
              q: 'Com quais modelos o Browser Use funciona?',
              a: 'O README cita os modelos hospedados bu-4.0 (padrão), classes da OpenAI, Anthropic e Google, qualquer identificador de modelo do Pydantic AI e servidores compatíveis com a OpenAI, como o Ollama. Não traz comparação de qualidade entre eles.',
            },
            {
              q: 'O Browser Use usa meus dados para treinar modelos?',
              a: 'Segundo a política de privacidade, lida em 23 de dezembro de 2026, a Browser Use, Inc. usa as entradas para treinar seus modelos de IA, e se você não quer que o agente de IA processe certo conteúdo, não deve fornecê-lo. Isso vale para os serviços do fabricante; a PromptQuorum não encontrou declaração sobre a biblioteca de código aberto com as suas próprias chaves.',
            },
            {
              q: 'Ele usa o meu próprio Chrome e meus logins?',
              a: 'Pode usar: o modo Chrome controla o Chrome que você deixou aberto, com seus logins, depois de ativar uma vez a depuração remota em chrome://inspect. Uma cópia temporária de um perfil também é possível. Isso dá ao agente acesso a essas sessões; use um perfil separado para tarefas de risco.',
            },
            {
              q: 'Qual versão devo usar?',
              a: 'A versão lida é a 1.0.12, de 8 de dezembro de 2026. O README diz para fixar uma versão exata em vez de um intervalo, e a linha 1.0 reescreveu o agente; por isso, se você vem da 0.x, leia o guia de migração.',
            },
            {
              q: 'Onde fica a sede do Browser Use?',
              a: 'Os termos de serviço dizem que a Browser Use tem sede nos Estados Unidos e são regidos pela lei da Califórnia. A política de privacidade nomeia a Browser Use, Inc. como responsável.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: [
            '**O Browser Use vale ser avaliado se você quer programar em Python um modelo de IA que opera um navegador de verdade e aceita que a configuração padrão envia o conteúdo das páginas a serviços hospedados.**',
            'Segundo o arquivo LICENSE, tem licença MIT, recebe versões ativamente (último push em 21 de dezembro de 2026, versão 1.0.12 em 8 de dezembro de 2026) e o README mostra um Chrome local com um modelo local do Ollama. As contrapartidas: sem instalador, versões rápidas que o README diz poderem quebrar coisas, salvaguardas que não são um sandbox, padrões voltados a uma nuvem paga, uma política de privacidade que diz que as entradas são usadas para treinar modelos, e afirmações sobre taxa de sucesso, modo furtivo e segurança que se apoiam apenas no que diz o fabricante. A PromptQuorum não o testou; experimente primeiro com um perfil descartável e uma tarefa de baixo risco.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do Browser Use](https://browser-use.com) — produtos, preços e afirmações para empresas, lido em 23 de dezembro de 2026.',
            '[Página de preços](https://browser-use.com/pricing) — preços de navegadores, tarefas e crédito, lida em 23 de dezembro de 2026.',
            '[Preços de modelos na documentação do fabricante](https://docs.browser-use.com/cloud/agent/models) — preços por token dos modelos hospedados, lido em 23 de dezembro de 2026.',
            '[Repositório do GitHub](https://github.com/browser-use/browser-use) — dados do repositório e último push, lido em 23 de dezembro de 2026.',
            '[README](https://github.com/browser-use/browser-use#readme) — formas de instalação, modos de navegador, modelos, notas de segurança e FAQ, lido em 23 de dezembro de 2026.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — licença MIT, lida em 23 de dezembro de 2026.',
            '[Versão 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — versão mais recente, lançada em 8 de dezembro de 2026, lida em 23 de dezembro de 2026.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — versão e requisito de Python 3.11+, lido em 23 de dezembro de 2026.',
            '[Política de privacidade](https://browser-use.com/privacy) — responsável, dados coletados, treinamento de modelos e repasse a terceiros, lida em 23 de dezembro de 2026.',
            '[Termos de serviço](https://browser-use.com/legal/terms-of-service) — revisados em 15 de outubro de 2026, sede nos Estados Unidos, lei da Califórnia, reembolsos e condutas proibidas, lidos em 23 de dezembro de 2026.',
            '[Playwright](https://playwright.dev) — o que são o Playwright e o Playwright MCP, lido em 23 de dezembro de 2026.',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — teste do serviço hospedado de 15 de abril de 2026 (alemão), lido em 23 de dezembro de 2026.',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — matéria de 17 de maio de 2026 (japonês), lida em 23 de dezembro de 2026.',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — post de blog de engenharia (coreano, 27 de março de 2026, atualizado em 22 de outubro de 2026), lido em 23 de dezembro de 2026.',
            '[Ficha no Localhosted](https://localhosted.com/browser-use) — ficha de diretório com etiquetas, lida em 23 de dezembro de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Análise do Local Operator](/pt/power-local-llm/local-operator-review) — um aplicativo de desktop para agentes que executam código no seu computador.',
            '[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um agente que deixa um modelo controlar seu computador e executar código.',
            '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente auto-hospedado que roda no Docker.',
            '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
            '[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — uma extensão gratuita e de código aberto do Chrome e do Edge cujo agente clica e digita no seu próprio navegador, com um modelo na nuvem ou um modelo local do Ollama ou do LM Studio.',
          ],
        },
      },
    },
    zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-zh.webp',
      title: 'Browser Use 点评：面向 Python 的开源 AI 浏览器智能体',
      seoTitle: 'Browser Use 点评：价格、Python 库与开源',
      intro:
        'Browser Use 是 Browser Use, Inc. 推出的开源 Python 库和命令行工具，可让 AI 模型操作真实的网页浏览器，完成填写表单、收集数据等任务。同一家公司还销售付费云端浏览器和托管智能体 API。本点评基于 2026 年 12 月 23 日读取的厂商网站、价格页、GitHub 仓库和法律文件；PromptQuorum 没有测试过这款软件。',
      metaDescription:
        'Browser Use 是让 AI 模型驱动浏览器的 Python 库和命令行工具。据 README 为 MIT 许可证，含云端价格、隐私和局限；未经测试。',
      twitterDescription:
        'Browser Use 点评：面向 Python 的开源 AI 浏览器智能体，可选付费云端。价格、数据处理方式与局限均取自厂商页面；未经测试。',
      audience:
        '希望让 AI 模型自动完成网页任务的 Python 开发者和智能体开发者，以及在 MIT 许可证的库与付费云端浏览器之间权衡的读者',
      readTime: '阅读约7分钟',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'Browser Use 点评',
        'Browser Use 是什么',
        'Browser Use 价格',
        'Browser Use 开源',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use 云端',
        'Browser Use 替代品',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use（1.0.12 版，2026 年 12 月 8 日发布）是一个 Python 库和命令行工具，AI 模型通过编写代码来操作真实的浏览器。** 其 LICENSE 文件写明为 MIT；云端浏览器和托管模型需付费。PromptQuorum 于 2026 年 12 月 23 日读取了厂商页面，没有测试过。',
      quickAnswerTop: {
        zh: {
          question: 'Browser Use 免费吗？能在本地运行吗？',
          answer:
            '据其 README，该库免费，采用 MIT 许可证，可以操控你自己电脑上的 Chrome。不过默认情况下它使用 Browser Use Cloud 的浏览器和厂商的托管模型，厂商价格页称二者按用量计费；要纯本地使用，需要选择本地浏览器和你自己的模型。PromptQuorum 没有测试过。',
          bullets: [
            '需要 Python 3.11 或更高版本；三种用法：托管 API、命令行或 Python 库。',
            '浏览器：Browser Use Cloud、新的本地 Chromium，或已登录账号的你自己的 Chrome。',
            '模型：默认为托管的 bu-4.0，也可用 OpenAI、Anthropic、Google，或通过 OpenAI 兼容端点接入本地 Ollama 模型。',
            'README 明确说明，域名限制和密钥屏蔽并不是沙箱。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: '核心要点', anchor: 'tldr' },
        { label: '概述', anchor: 'overview' },
        { label: '获取方式', anchor: 'get-it' },
        { label: '功能', anchor: 'features' },
        { label: '隐私与数据流向', anchor: 'privacy' },
        { label: '价格与许可证', anchor: 'pricing' },
        { label: '适合谁', anchor: 'who-should-use' },
        { label: '局限与 PromptQuorum 未能核实的内容', anchor: 'who-should-not-use' },
        { label: '外部评测者的报告', anchor: 'outside-reports' },
        { label: '替代方案', anchor: 'alternatives' },
        { label: '常见问题', anchor: 'faq' },
        { label: '结论', anchor: 'verdict' },
        { label: '来源', anchor: 'sources' },
        { label: '相关阅读', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '核心要点',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use 是开源 Python 库和命令行工具，AI 模型通过编写并运行 Python 来操作真实浏览器，同一公司还提供可选的付费云端浏览器和托管智能体。' },
            { type: 'plain-terms', text: '你用自然语言给智能体一项任务，它打开浏览器，通过 Chrome 的调试协议点击和输入，并返回结果。模型会读取页面，因此页面内容会发送给你配置的模型。' },
          ],
          items: [
            '维护情况：据 GitHub（2026 年 12 月 23 日读取），仓库最近一次推送是 2026 年 12 月 21 日，最新版本 1.0.12 发布于 2026 年 12 月 8 日，因此不触发项目停更警告。',
            '许可证：LICENSE 文件写明该库为 MIT；Browser Use Cloud 及其托管模型是另外的付费服务，适用厂商条款。',
            '费用：厂商价格页列出每浏览器小时 $0.06，网页智能体任务（中位数）每次 $0.006，按用量付费，无订阅。',
            '数据：据厂商隐私政策，Browser Use, Inc. 使用输入内容（Inputs）训练其 AI 模型，并可能向第三方 AI 提供商披露输入和输出。',
            '本地选项：README 展示了本地 Chromium 配合通过 OpenAI 兼容端点接入的 Ollama 模型。',
            '发布节奏：README 建议固定确切版本；GitHub 列出 2026 年 11 月 20 日至 12 月 8 日之间从 1.0.7 到 1.0.12 的六个版本。',
          ],
          callouts: [
            { type: 'note', text: '本点评基于 2026 年 12 月 23 日读取的厂商网站、价格页、GitHub 仓库、README 和法律文件。PromptQuorum 没有安装或运行 Browser Use，因此不评估成功率、速度和单次任务成本。代你点击和登录的智能体可能执行你不希望的操作。以上是一般性信息，不构成安全建议。' },
          ],
        },
        overview: {
          id: 'overview',
          title: '概述',
          content: [
            '**Browser Use 是 Browser Use, Inc. 的 AI 浏览器智能体：你描述任务，模型在真实浏览器中完成。** 据 README，模型在持久的 REPL 中编写 Python，使用 browser-harness 的辅助函数和 Chrome DevTools Protocol，该库自 1.0 版起基于 Pydantic AI。README 现在把项目描述为面向 AI 智能体的隐身浏览器基础设施，把该库描述为开源浏览器智能体。',
            '据该页面，服务条款最近修订于 2026 年 10 月 15 日，称 Browser Use 总部位于美国。GitHub 显示仓库创建于 2024 年 10 月 31 日，最近一次推送是 2026 年 12 月 21 日，最新版本 1.0.12 发布于 2026 年 12 月 8 日。README 提示从 0.x 版本升级的用户阅读迁移指南。',
            '厂商页面描述了三种产品：开源库、Browser Use Cloud（带验证码识别的隐身浏览器和托管智能体 API）以及企业部署。README 称该库采用 MIT 许可证；云端浏览器、托管智能体和托管模型是收费服务。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**Browser Use 没有安装程序：可通过托管 API、命令行或 Python 库使用，库需要 Python 3.11 或更高版本。**',
          ],
          columns: ['方式', '获取方法'],
          rows: [
            { '方式': '托管云端', '获取方法': '[Browser Use Cloud](https://cloud.browser-use.com)：托管智能体 API' },
            { '方式': '命令行', '获取方法': '`uv tool install browser-use==1.0.12`' },
            { '方式': 'Python 库', '获取方法': '`uv add \'browser-use==1.0.12\'` 或 pip（Python 3.11+）' },
            { '方式': '网站', '获取方法': '[browser-use.com](https://browser-use.com)' },
            { '方式': '源代码', '获取方法': '[GitHub](https://github.com/browser-use/browser-use)（LICENSE 为 MIT）' },
            { '方式': '隐私政策', '获取方法': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# 命令行 (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Python 库 (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: '读取的版本：1.0.12，据 GitHub Releases 发布于 2026 年 12 月 8 日，与 pyproject.toml 一致。项目最近更新：GitHub 显示最近一次推送是 2026 年 12 月 21 日（2026 年 12 月 23 日读取）。README 建议固定确切版本，因为版本发布很快，可能引入问题；GitHub 列出 2026 年 11 月 20 日至 12 月 8 日之间从 1.0.7 到 1.0.12 的六个版本。',
        },
        features: {
          id: 'features',
          title: '功能',
          content: [
            '**以下均为 README 或网站中的厂商说法，PromptQuorum 没有测试其中任何一项。**',
          ],
          items: [
            '**编写 Python 的智能体。** 模型在 REPL 中通过原始的 Chrome DevTools Protocol 调用操作浏览器，并以一个结果结束。',
            '**多种浏览器模式。** Browser Use Cloud 浏览器（默认）、使用临时配置的新本地 Chrome 或 Chromium、已登录账号的你自己的 Chrome，或你某个 Chrome 配置文件的副本。',
            '**模型选择。** 默认是托管的 bu-4.0 系列（含 bu-4.0-mini 和 bu-4.0-pro 变体），内置 OpenAI、Anthropic、Google 类，任意 Pydantic AI 模型字符串，或 Ollama 等 OpenAI 兼容服务器。',
            '**类型化结果、上传与下载。** 通过模式（schema）输出结构化结果，可向页面上传文件，下载的文件收集在工作文件夹中。',
            '**密钥与限制。** 绑定域名的密钥在日志和结果中被屏蔽，另有允许和禁止域名列表。README 明确说明两者都不是沙箱。',
            '**命令行与 MCP。** README 把命令行作为让 Claude Code、Codex 或类似智能体获得浏览器访问的方式，并称 `browser-use --mcp` 把同一套 Python 作为一个 `browser_exec` 工具提供。',
            '**自定义工具与网页搜索。** 可把 Python 函数注册为智能体工具；可选的网页搜索按次计费，记在你的 Browser Use 密钥上。',
            '**评判步骤。** 运行结束后，对同一模型的又一次请求会对照任务评估结果，依据运行轨迹和（除非关闭）截图；结果包含 `prompt_injection_detected` 字段。',
            '**验证码。** 云端浏览器会自动识别验证码；README 补充说，结果取决于网站，没有任何配置能保证成功。',
          ],
        },
        privacy: {
          id: 'privacy',
          title: '隐私与数据流向',
          content: [
            '**Browser Use 会把智能体看到的内容发送给模型，因此除非浏览器和模型都在本地，页面内容、截图和你的任务文本都会离开你的电脑。** 在默认配置下，模型是厂商托管的网关，浏览器在 Browser Use Cloud 中运行；README 的常见问题描述了本地 Chromium 配合本地 Ollama 模型的方式，此时浏览器和模型都在你的机器上运行。',
            '隐私政策把 Browser Use, Inc. 列为责任主体，并把用户提供的输入和提示词列入其收集的数据。政策称公司使用输入内容训练其 AI 模型，可能向第三方 AI 提供商披露输入和输出，并建议不要提供你不希望 AI 智能体处理的内容。银行卡支付通过 Stripe。该政策是为厂商的服务撰写的；PromptQuorum 没有找到关于它是否适用于用自己的密钥运行开源库的说明。',
            'README 补充说，启用遥测时会记录匿名遥测事件，评判步骤可能把截图发送给模型，拿到云端浏览器实时查看链接的任何人都可以控制该浏览器。它还说，本地 Chromium 和 Chrome 配置文件模式会在 127.0.0.1 上打开一个无需认证的调试端口，共用机器上的其他本地用户可能连接到该浏览器及其登录状态，此时它建议使用容器或 Browser Use Cloud。PromptQuorum 没有核实该端口在 Docker 或其他安装方式下的表现，也没有检查网络流量。',
            '让智能体操作你自己打开的 Chrome，会使它能访问你已登录的网站，而页面文本会成为模型输入的一部分，因此恶意页面可能试图引导智能体。厂商首页列出美国或欧盟云，欧盟的运行留在法兰克福；PromptQuorum 没有核实这一点。',
          ],
          callouts: [
            { type: 'note', text: '这些是厂商的说法，不是审计结果。对于工作或客户账号，请先阅读隐私政策和条款，并使用单独的浏览器配置文件。厂商的服务条款把数据挖掘、机器人、抓取及类似的数据收集或提取方法列入对其服务用户的禁止行为；自动化操作他人网站也可能违反该网站的条款，运行智能体之前请先查看，尤其是使用验证码识别或隐身功能时。PromptQuorum 不提供法律建议，请自行阅读条款。' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '价格与许可证',
          content: [
            '**据其 README，该库采用 MIT 许可证，免费；厂商价格页对云端浏览器和托管智能体按用量计费。**',
            '2026 年 12 月 23 日读取的价格页列出：每浏览器小时 $0.06（按分钟计费，含隐身和验证码识别），网页智能体任务（中位数）每次 $0.006，以及在 GPT-6 Luna 上的典型任务约 $0.03 至 $0.05（依据其标注为 2026 年 11 月 17 日的运行）。它描述为按用量付费、无订阅，通过 Google、GitHub、Microsoft 或 Apple 注册可获 $1 额度，充值不会过期。并发浏览器数按累计付款解锁：从 $0 起可同时 10 个，付款 $100 后可同时 50 个。企业条款通过销售团队提供。通过你自己的提供商使用模型，由该提供商计费。',
            '厂商文档按每百万 token 列出托管模型价格，例如 bu-4.0 输入 $1.80、输出 $9.00。服务条款称付款为最终付款且不可退款，除非 Browser Use 另有决定。一些第三方点评网站列出了月度套餐；2026 年 12 月 23 日读取的厂商价格页没有列出。',
          ],
          columns: ['选项', '价格', '备注'],
          rows: [
            { '选项': '库', '价格': '$0', '备注': '据 README 为 MIT，在你的机器上运行' },
            { '选项': '云端浏览器', '价格': '$0.06/浏览器小时', '备注': '按分钟；含隐身与验证码' },
            { '选项': '网页智能体', '价格': '$0.006/任务（中位数）', '备注': 'bu-ultrafast；GPT-6 Luna 典型 $0.03-0.05' },
            { '选项': '托管模型 bu-4.0', '价格': '输入 $1.80 / 输出 $9.00', '备注': '每百万 token，厂商文档' },
          ],
          note: '价格为厂商以美元给出的数字，于 2026 年 12 月 23 日从 browser-use.com/pricing 和 docs.browser-use.com 读取。单次任务价格被描述为中位数，因此个别任务可能更贵或更便宜。PromptQuorum 没有测试过。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '希望让 AI 模型自动完成网页任务、能接受一个较新且变化很快的库的 Python 开发者。',
            '已在使用 Claude Code、Codex 或类似智能体，并想按 README 所述通过命令行让它获得浏览器访问的人。',
            '想试试用本地 Ollama 模型驱动本地浏览器的团队，但要知道这里没有测试小型本地模型的效果。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '局限与 PromptQuorum 未能核实的内容',
          content: [
            '**如果页面内容不能交给第三方模型，Browser Use 就不太合适，而且许多细节仍未经核实。**',
          ],
          items: [
            '不适合：不允许 AI 代你操作的账号任务，或点错一下就会损失金钱或数据的任务；README 本身也说它的防护措施不是沙箱。',
            '不适合：想要双击安装程序的用户；PromptQuorum 在读取的页面中没有找到。',
            '不适合：如果使用厂商的托管服务，不希望被用于模型训练的内容；其隐私政策称输入内容用于训练其 AI 模型。',
            '未核实：任务成功率、速度和单次任务成本。README 展示了一张基准测试图表，网站列出 Stealth Bench V2 为 97.6%（标注 2026 年 12 月 8 日）、BrowserArena 为 91%、ComputeSDK 为 97%；这些是厂商的说法，PromptQuorum 没有复现。',
            '未核实：本地模型驱动浏览器的效果。README 展示了 Ollama 的配置，但没有给出质量数据。',
            '未核实：关于隐身、验证码识别和机器人检测的说法，这些取决于网站，属于厂商的说法。',
            '未核实：网站上的企业说法（SOC 2 Type II、面向美国的免费自助 HIPAA BAA、法兰克福的欧盟云、本地部署）；PromptQuorum 没有看到审计报告。',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: '外部评测者的报告',
          content: [
            '**2026 年 12 月 23 日读取的三篇独立文章给出了褒贬不一且带日期的结果；PromptQuorum 没有复现其中任何一项，而且都早于 1.0.12 版。**',
          ],
          items: [
            'PC-WELT，2026 年 4 月 15 日（德语）：在对托管服务的测试中，要求从德国食谱网站 Chefkoch 获取十个玉米饼食谱，只返回了一个，而 ChatGPT 的智能体模式在前十个中返回了八个；文章称 Browser Use 在测试中没有说服力。文章还指出，按步骤计费使费用难以事先估算。',
            'GIGAZINE，2026 年 5 月 17 日（日语）：直接提问时，Google Gemini 给出的三篇文章并不是 GIGAZINE 试吃分类中最新的；Browser Use 的云端版本取回了最新的三个标题。文章还提醒，一些网站的服务条款限制自动化数据收集。',
            'Dale Seo 的工程博客（韩语，2026 年 3 月 27 日，2026 年 10 月 22 日更新）：每一步都涉及一次模型调用，大约需要 2 到 5 秒并消耗 token，因此作者建议把可预测的重复任务作为 Playwright 脚本运行，只把经常变化或需要判断的页面交给 Browser Use。',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '替代方案',
          content: [
            '**Browser Use 是专用于浏览器的智能体；下面的替代方案从脚本化浏览器自动化到更通用的电脑或编码智能体不等。** PromptQuorum 没有对它们做实际对比。',
          ],
          columns: ['工具', '来源中的说法'],
          rows: [
            { '工具': 'Browser Use', '来源中的说法': '仅浏览器的智能体库和命令行；据 README 为 MIT；可选付费云端' },
            { '工具': '[Playwright](https://playwright.dev)', '来源中的说法': '微软的 Chromium、Firefox、WebKit API；脚本化，提供面向智能体的 Playwright MCP 服务器' },
            { '工具': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)', '来源中的说法': 'Chrome 和 Edge 扩展，其智能体在你自己的浏览器中工作' },
            { '工具': '[Local Operator](/zh/power-local-llm/local-operator-review)', '来源中的说法': '在你电脑上执行代码的智能体桌面应用；MIT' },
            { '工具': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)', '来源中的说法': '让模型控制你的电脑并运行代码' },
            { '工具': '[Agent Zero](/zh/power-local-llm/agent-zero-review)', '来源中的说法': '在 Docker 中运行、带网页界面的自托管智能体' },
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Browser Use 免费吗？',
              a: '据其 README，Python 库采用 MIT 许可证，免费。据厂商价格页，Browser Use Cloud 和托管模型按用量计费；如果使用你自己的密钥，API 提供商另行收费。PromptQuorum 没有测试过该软件。',
            },
            {
              q: 'Browser Use 要花多少钱？',
              a: '2026 年 12 月 23 日读取的厂商价格页列出每浏览器小时 $0.06、网页智能体任务（中位数）每次 $0.006，按用量付费，无订阅。页面还列出在 GPT-6 Luna 上的典型任务约 $0.03 至 $0.05（依据其标注为 2026 年 11 月 17 日的运行），因此实际费用取决于任务和模型。',
            },
            {
              q: 'Browser Use 是开源的吗？代码在哪里？',
              a: '[GitHub 仓库](https://github.com/browser-use/browser-use)中的 LICENSE 文件写明 MIT，GitHub 显示最近一次推送是 2026 年 12 月 21 日。README 称云端浏览器和托管智能体是按用量计费的另外服务。',
            },
            {
              q: 'Browser Use 能搭配本地模型运行吗？',
              a: '据 README 的常见问题，可以：使用本地 Chromium 和 OpenAI 兼容的本地端点，例如 localhost 端口 11434 上的 Ollama。PromptQuorum 没有试过，来源中也没有给出最小模型规模。',
            },
            {
              q: 'Browser Use 可以搭配哪些模型？',
              a: 'README 列出托管的 bu-4.0 模型（默认）、OpenAI、Anthropic 和 Google 类、任意 Pydantic AI 模型字符串，以及 Ollama 等 OpenAI 兼容服务器。它没有给出这些模型之间的质量对比。',
            },
            {
              q: 'Browser Use 会用我的数据训练模型吗？',
              a: '据 2026 年 12 月 23 日读取的隐私政策，Browser Use, Inc. 使用输入内容训练其 AI 模型，如果你不希望 AI 智能体处理某些内容，就不要提供。这针对厂商的服务；对于用自己的密钥运行开源库的情况，PromptQuorum 没有找到相关说明。',
            },
            {
              q: '它会使用我自己的 Chrome 和登录状态吗？',
              a: '可以：Chrome 模式在你于 chrome://inspect 中启用一次远程调试后，操控你已打开且已登录的 Chrome。也可以使用配置文件的临时副本。这会让智能体访问这些会话，因此执行有风险的任务时请使用单独的配置文件。',
            },
            {
              q: '应该使用哪个版本？',
              a: '读取的版本是 2026 年 12 月 8 日的 1.0.12。README 建议固定确切版本而不是版本范围，而且 1.0 系列重写了智能体，因此从 0.x 升级时请阅读迁移指南。',
            },
            {
              q: 'Browser Use 总部在哪里？',
              a: '服务条款称 Browser Use 总部位于美国，适用加利福尼亚州法律。隐私政策把 Browser Use, Inc. 列为责任主体。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: [
            '**如果你想用 Python 编排一个操作真实浏览器的 AI 模型，并接受默认配置会把页面内容发送到托管服务，Browser Use 值得评估。**',
            '据其 LICENSE 文件为 MIT 许可证，发布活跃（最近一次推送是 2026 年 12 月 21 日，1.0.12 版发布于 2026 年 12 月 8 日），README 也展示了本地 Chrome 配合本地 Ollama 模型。需要权衡的是：没有安装程序，发布很快且 README 称可能引入问题，防护措施不是沙箱，默认偏向付费云端，隐私政策称输入内容用于训练模型，而关于成功率、隐身和安全的说法都只来自厂商自己的陈述。PromptQuorum 没有测试过；请先用一次性配置文件和低风险任务试用。',
          ],
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[Browser Use 网站](https://browser-use.com) — 产品、价格和企业说法，2026 年 12 月 23 日读取。',
            '[价格页](https://browser-use.com/pricing) — 浏览器、任务和额度的价格，2026 年 12 月 23 日读取。',
            '[厂商文档中的模型价格](https://docs.browser-use.com/cloud/agent/models) — 托管模型的 token 价格，2026 年 12 月 23 日读取。',
            '[GitHub 仓库](https://github.com/browser-use/browser-use) — 仓库信息和最近一次推送，2026 年 12 月 23 日读取。',
            '[README](https://github.com/browser-use/browser-use#readme) — 安装方式、浏览器模式、模型、安全说明和常见问题，2026 年 12 月 23 日读取。',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — MIT 许可证，2026 年 12 月 23 日读取。',
            '[1.0.12 版本](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — 最新版本，2026 年 12 月 8 日发布，2026 年 12 月 23 日读取。',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — 版本及 Python 3.11+ 要求，2026 年 12 月 23 日读取。',
            '[隐私政策](https://browser-use.com/privacy) — 责任主体、收集的数据、模型训练和披露，2026 年 12 月 23 日读取。',
            '[服务条款](https://browser-use.com/legal/terms-of-service) — 最近修订于 2026 年 10 月 15 日，总部位于美国，加利福尼亚州法律，退款与禁止行为，2026 年 12 月 23 日读取。',
            '[Playwright](https://playwright.dev) — Playwright 与 Playwright MCP 是什么，2026 年 12 月 23 日读取。',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — 2026 年 4 月 15 日对托管服务的测试（德语），2026 年 12 月 23 日读取。',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — 2026 年 5 月 17 日的点评文章（日语），2026 年 12 月 23 日读取。',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — 工程博客文章（韩语，2026 年 3 月 27 日，2026 年 10 月 22 日更新），2026 年 12 月 23 日读取。',
            '[Localhosted 条目](https://localhosted.com/browser-use) — 带标签的目录条目，2026 年 12 月 23 日读取。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Local Operator 点评](/zh/power-local-llm/local-operator-review) — 在你电脑上执行代码的智能体桌面应用。',
            '[Open Interpreter 点评](/zh/power-local-llm/open-interpreter-review) — 让模型控制你的电脑并运行代码的智能体。',
            '[Agent Zero 点评](/zh/power-local-llm/agent-zero-review) — 在 Docker 中运行的自托管智能体。',
            '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
            '[Nanobrowser 点评](/zh/power-local-llm/nanobrowser-review) — 免费开源的 Chrome 和 Edge 扩展，其智能体在你自己的浏览器中点击和输入，可搭配云端模型或本地 Ollama、LM Studio 模型。',
          ],
        },
      },
    },
    ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-ar.webp',
      title: 'مراجعة Browser Use: وكيل متصفح بالذكاء الاصطناعي مفتوح المصدر لـ Python',
      seoTitle: 'مراجعة Browser Use: الأسعار وPython والمصدر المفتوح',
      intro:
        'Browser Use مكتبة Python مفتوحة المصدر وأداة سطر أوامر من شركة Browser Use, Inc. تتيح لنموذج ذكاء اصطناعي تشغيل متصفح ويب حقيقي لإنجاز مهام مثل تعبئة النماذج أو جمع البيانات. وتبيع الشركة نفسها متصفحًا سحابيًا مدفوعًا وواجهة API لوكيل مستضاف. تستند هذه المراجعة إلى موقع الجهة المطوّرة وصفحة الأسعار ومستودع GitHub وصفحاتها القانونية، التي قُرئت في 23 ديسمبر 2026؛ ولم تختبر PromptQuorum البرنامج.',
      metaDescription:
        'Browser Use مكتبة Python وأداة CLI تتيح لنموذج ذكاء اصطناعي تشغيل متصفح. رخصة MIT وفق README وأسعار السحابة والخصوصية والحدود؛ دون اختبار.',
      twitterDescription:
        'مراجعة Browser Use: وكيل متصفح مفتوح المصدر لـ Python مع سحابة مدفوعة اختيارية. الأسعار والبيانات والحدود وفق صفحات الجهة المطوّرة؛ دون اختبار.',
      audience:
        'مطوّرو Python وبُناة الوكلاء الذين يريدون أن يؤتمت نموذج ذكاء اصطناعي مهام الويب، والقرّاء الذين يوازنون بين مكتبة برخصة MIT ومتصفح سحابي مدفوع',
      readTime: '7 دقائق للقراءة',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'مراجعة Browser Use',
        'أسعار Browser Use',
        'تكلفة Browser Use',
        'Browser Use مفتوح المصدر',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use السحابة',
        'بدائل Browser Use',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use (الإصدار 1.0.12، صدر في 8 ديسمبر 2026) مكتبة Python وأداة سطر أوامر يشغّل فيها نموذج ذكاء اصطناعي متصفحًا حقيقيًا عبر كتابة الشيفرة.** يذكر ملف LICENSE رخصة MIT؛ أما المتصفح السحابي والنماذج المستضافة فمدفوعان. قرأت PromptQuorum صفحات الجهة المطوّرة في 23 ديسمبر 2026 ولم تختبره.',
      quickAnswerTop: {
        ar: {
          question: 'هل Browser Use مجاني، وهل يعمل محليًا؟',
          answer:
            'وفق README، المكتبة مجانية وبرخصة MIT ويمكنها تشغيل Chrome على جهازك. لكنها تستخدم افتراضيًا متصفحًا من Browser Use Cloud والنموذج المستضاف لدى الجهة المطوّرة، وتقول صفحة الأسعار لدى الجهة إنهما يُحاسَبان بحسب الاستخدام؛ وللإعداد المحلي بالكامل عليك اختيار متصفح محلي ونموذجك الخاص. لم تختبر PromptQuorum ذلك.',
          bullets: [
            'يتطلب Python 3.11 أو أحدث؛ وله ثلاث طرق: واجهة API مستضافة أو CLI أو مكتبة Python.',
            'المتصفحات: Browser Use Cloud أو Chromium محلي جديد أو Chrome الخاص بك المفتوح بحساباتك المسجّلة.',
            'النماذج: bu-4.0 المستضاف افتراضيًا، أو OpenAI أو Anthropic أو Google، أو نموذج Ollama محلي عبر نقطة نهاية متوافقة مع OpenAI.',
            'يذكر README أن حدود النطاقات وإخفاء الأسرار ليست sandbox.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'النقاط الرئيسية', anchor: 'tldr' },
        { label: 'نظرة عامة', anchor: 'overview' },
        { label: 'كيف تحصل عليه', anchor: 'get-it' },
        { label: 'الميزات', anchor: 'features' },
        { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
        { label: 'الأسعار والرخصة', anchor: 'pricing' },
        { label: 'لمن يناسب', anchor: 'who-should-use' },
        { label: 'الحدود وما لم تتمكن PromptQuorum من التحقق منه', anchor: 'who-should-not-use' },
        { label: 'ما أورده مراجعون آخرون', anchor: 'outside-reports' },
        { label: 'البدائل', anchor: 'alternatives' },
        { label: 'الأسئلة الشائعة', anchor: 'faq' },
        { label: 'الخلاصة', anchor: 'verdict' },
        { label: 'المصادر', anchor: 'sources' },
        { label: 'قراءات ذات صلة', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'النقاط الرئيسية',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use مكتبة Python وأداة CLI مفتوحة المصدر يتحكم فيها نموذج ذكاء اصطناعي بمتصفح حقيقي عبر كتابة Python وتشغيلها، مع متصفح سحابي مدفوع ووكيل مستضاف اختياريين من الشركة نفسها.' },
            { type: 'plain-terms', text: 'تعطي الوكيل مهمة بلغة عادية، فيفتح متصفحًا وينقر ويكتب عبر بروتوكول التصحيح في Chrome ثم يعيد نتيجة. يقرأ النموذج الصفحات، لذا يصل محتوى الصفحات إلى النموذج الذي تضبطه.' },
          ],
          items: [
            'الصيانة: وفق GitHub (قُرئ في 23 ديسمبر 2026) كان آخر push للمستودع في 21 ديسمبر 2026 وأحدث إصدار 1.0.12 صدر في 8 ديسمبر 2026؛ لذا لا ينطبق تحذير المشروع المتوقف.',
            'الرخصة: يذكر ملف LICENSE رخصة MIT للمكتبة؛ أما Browser Use Cloud ونماذجه المستضافة فخدمتان مدفوعتان منفصلتان بشروط الجهة المطوّرة.',
            'التكلفة: تذكر صفحة أسعار الجهة المطوّرة 0.06 دولار لكل ساعة متصفح و0.006 دولار لمهمة وكيل ويب وسطية، بالدفع حسب الاستخدام ودون اشتراك.',
            'البيانات: وفق سياسة الخصوصية لدى الجهة المطوّرة، تستخدم Browser Use, Inc. المدخلات (Inputs) لتدريب نماذج الذكاء الاصطناعي لديها، وقد تُفصح عن المدخلات والمخرجات لمزوّدي ذكاء اصطناعي من أطراف ثالثة.',
            'الخيار المحلي: يعرض README ‏Chromium محليًا مع نموذج Ollama عبر نقطة نهاية متوافقة مع OpenAI.',
            'وتيرة الإصدارات: ينصح README بتثبيت إصدار محدد؛ ويسرد GitHub ستة إصدارات، من 1.0.7 إلى 1.0.12، بين 20 نوفمبر و8 ديسمبر 2026.',
          ],
          callouts: [
            { type: 'note', text: 'تستند هذه المراجعة إلى موقع الجهة المطوّرة وصفحة الأسعار ومستودع GitHub وREADME وصفحاتها القانونية، التي قُرئت في 23 ديسمبر 2026. لم تثبّت PromptQuorum أداة Browser Use ولم تشغّلها، لذا لم تُقيَّم نسب النجاح ولا السرعة ولا التكلفة لكل مهمة. قد ينفّذ وكيل ينقر ويسجّل الدخول نيابةً عنك إجراءات لم تقصدها. هذه معلومات عامة وليست نصيحة أمنية.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'نظرة عامة',
          content: [
            '**Browser Use وكيل متصفح بالذكاء الاصطناعي من Browser Use, Inc.: تصف مهمة فيُنجزها نموذج في متصفح حقيقي.** وفق README يكتب النموذج Python في REPL دائم، مستخدمًا مساعدات browser-harness وChrome DevTools Protocol، وتعمل المكتبة فوق Pydantic AI منذ الإصدار 1.0. ويصف README المشروع الآن بأنه بنية تحتية لمتصفح متخفٍّ لوكلاء الذكاء الاصطناعي، والمكتبة بأنها وكيل المتصفح المفتوح المصدر.',
            'تذكر شروط الخدمة، التي روجعت آخر مرة في 15 أكتوبر 2026 بحسب الصفحة، أن مقرّ Browser Use في الولايات المتحدة. ويُظهر GitHub أن المستودع أُنشئ في 31 أكتوبر 2024 وكان آخر push له في 21 ديسمبر 2026؛ وأحدث إصدار 1.0.12 صدر في 8 ديسمبر 2026. ويطلب README ممن ينتقلون من الإصدارات 0.x قراءة دليل الترحيل.',
            'تصف صفحات الجهة المطوّرة ثلاثة عروض: المكتبة المفتوحة المصدر، وBrowser Use Cloud (متصفحات متخفية مع حل CAPTCHA وواجهة API لوكيل مستضاف)، ونشر للمؤسسات. ويذكر README رخصة MIT للمكتبة؛ أما المتصفحات السحابية والوكيل المستضاف والنماذج المستضافة فخدمات مدفوعة.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'كيف تحصل عليه',
          content: [
            '**لا يوجد مثبّت لـ Browser Use: يُستخدم عبر واجهة API مستضافة أو CLI أو مكتبة Python، وتتطلب المكتبة Python 3.11 أو أحدث.**',
          ],
          columns: ['الطريقة', 'كيف تحصل عليه'],
          rows: [
            { 'الطريقة': 'سحابة مستضافة', 'كيف تحصل عليه': '[Browser Use Cloud](https://cloud.browser-use.com): واجهة API لوكيل مستضاف' },
            { 'الطريقة': 'CLI', 'كيف تحصل عليه': '`uv tool install browser-use==1.0.12`' },
            { 'الطريقة': 'مكتبة Python', 'كيف تحصل عليه': '`uv add \'browser-use==1.0.12\'` أو pip (Python 3.11+)' },
            { 'الطريقة': 'الموقع', 'كيف تحصل عليه': '[browser-use.com](https://browser-use.com)' },
            { 'الطريقة': 'الشيفرة المصدرية', 'كيف تحصل عليه': '[GitHub](https://github.com/browser-use/browser-use) (MIT وفق LICENSE)' },
            { 'الطريقة': 'سياسة الخصوصية', 'كيف تحصل عليه': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Python library (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: 'الإصدار المقروء: 1.0.12، صدر في 8 ديسمبر 2026 وفق GitHub Releases ويطابق pyproject.toml. آخر تحديث للمشروع: يُظهر GitHub آخر push في 21 ديسمبر 2026 (قُرئ في 23 ديسمبر 2026). ينصح README بتثبيت إصدار محدد لأن الإصدارات تتوالى بسرعة وقد تُحدث أعطالًا؛ ويسرد GitHub ستة إصدارات، من 1.0.7 إلى 1.0.12، بين 20 نوفمبر و8 ديسمبر 2026.',
        },
        features: {
          id: 'features',
          title: 'الميزات',
          content: [
            '**كل ما يلي أقوال للجهة المطوّرة من README أو الموقع؛ ولم تختبر PromptQuorum أيًّا منها.**',
          ],
          items: [
            '**وكيل يكتب Python.** يعمل النموذج في REPL على المتصفح عبر استدعاءات مباشرة لـ Chrome DevTools Protocol وينتهي بنتيجة.',
            '**عدة أوضاع للمتصفح.** متصفح Browser Use Cloud (الافتراضي)، أو Chrome أو Chromium محلي جديد بملف تعريف مؤقت، أو Chrome الخاص بك المفتوح بحساباتك المسجّلة، أو نسخة من أحد ملفات تعريف Chrome لديك.',
            '**اختيار النموذج.** عائلة bu-4.0 المستضافة افتراضيًا (مع المتغيرين bu-4.0-mini وbu-4.0-pro)، وفئات مدمجة لـ OpenAI وAnthropic وGoogle، وأي سلسلة نموذج في Pydantic AI، أو خادم متوافق مع OpenAI مثل Ollama.',
            '**نتائج مُنمَّطة ورفع وتنزيل.** مخرجات منظَّمة عبر schema، ورفع ملفات إلى الصفحات، وملفات منزَّلة تُجمع في مجلد عمل.',
            '**الأسرار والحدود.** أسرار مرتبطة بنطاقات تُخفى في السجلات والنتائج، إضافة إلى قوائم نطاقات مسموحة ومحظورة. يوضح README أن أيًّا منهما ليس sandbox.',
            '**CLI وMCP.** يعرض README الـ CLI وسيلةً لمنح Claude Code أو Codex أو وكيلًا مشابهًا وصولًا إلى المتصفح، ويقول إن `browser-use --mcp` يقدّم Python نفسه أداةً واحدة هي `browser_exec`.',
            '**أدوات مخصصة وبحث ويب.** يمكن تسجيل دوال Python أدواتٍ للوكيل؛ ويُحاسَب البحث الاختياري على الويب لكل عملية بحث على مفتاح Browser Use الخاص بك.',
            '**خطوة تقييم.** بعد التشغيل، يقيّم طلب إضافي إلى النموذج نفسه النتيجة مقابل المهمة، مستخدمًا سجل التنفيذ ولقطات الشاشة ما لم تُعطَّل؛ وتتضمن النتيجة حقل `prompt_injection_detected`.',
            '**CAPTCHA.** تحل المتصفحات السحابية CAPTCHA تلقائيًا؛ ويضيف README أن النتائج تتوقف على الموقع وأنه لا إعداد يضمن النجاح.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'الخصوصية وتدفق البيانات',
          content: [
            '**يرسل Browser Use ما يراه الوكيل إلى نموذج، فيغادر جهازك محتوى الصفحات ولقطات الشاشة ونص مهمتك ما لم يكن المتصفح والنموذج كلاهما محليين.** في الإعداد الافتراضي يكون النموذج بوابة الجهة المطوّرة المستضافة ويعمل المتصفح في Browser Use Cloud؛ ويصف FAQ في README ‏Chromium محليًا مع نموذج Ollama محلي، وفي هذه الحالة يعمل المتصفح والنموذج كلاهما على جهازك.',
            'تسمّي سياسة الخصوصية Browser Use, Inc. جهةً مسؤولة وتدرج المدخلات والمطالبات التي يقدمها المستخدم ضمن البيانات التي تجمعها. وتقول إن الشركة تستخدم المدخلات لتدريب نماذج الذكاء الاصطناعي لديها، وقد تُفصح عن المدخلات والمخرجات لمزوّدي ذكاء اصطناعي من أطراف ثالثة، وتنصح بعدم تقديم محتوى لا تريد أن يعالجه وكيل الذكاء الاصطناعي. وتمر مدفوعات البطاقات عبر Stripe. السياسة مكتوبة لخدمات الجهة المطوّرة؛ ولم تجد PromptQuorum بيانًا عن انطباقها عند تشغيل المكتبة المفتوحة المصدر بمفاتيحك الخاصة.',
            'ويضيف README أن أحداث telemetry مجهولة تُسجَّل عند تفعيل telemetry، وأن خطوة التقييم قد ترسل لقطات شاشة إلى النموذج، وأن رابط العرض المباشر لمتصفح سحابي يتيح لكل من يملكه التحكم في ذلك المتصفح. ويقول أيضًا إن وضعَي Chromium المحلي وملف تعريف Chrome يفتحان منفذ تصحيح دون مصادقة على 127.0.0.1، فقد يتمكن مستخدمون محليون آخرون على جهاز مشترك من الاتصال بذلك المتصفح وبحساباته المسجّلة؛ ويوصي هناك بحاوية أو بـ Browser Use Cloud. ولم تتحقق PromptQuorum من سلوك هذا المنفذ في Docker أو في طرق التثبيت الأخرى، ولم تفحص حركة الشبكة.',
            'تشغيل Chrome الخاص بك المفتوح يمنح الوكيل وصولًا إلى المواقع المسجَّل دخولك إليها، ويصبح نص الصفحات جزءًا من مدخلات النموذج، فقد تحاول صفحة خبيثة توجيه الوكيل. وتذكر الصفحة الرئيسية للجهة المطوّرة سحابة في الولايات المتحدة أو الاتحاد الأوروبي، مع بقاء تشغيلات الاتحاد الأوروبي في فرانكفورت؛ ولم تتحقق PromptQuorum من ذلك.',
          ],
          callouts: [
            { type: 'note', text: 'هذه أقوال للجهة المطوّرة وليست نتائج تدقيق. بالنسبة لحسابات العمل أو العملاء، اقرأ سياسة الخصوصية والشروط أولًا واستخدم ملف تعريف متصفح منفصلًا. تدرج شروط خدمة الجهة المطوّرة التنقيب عن البيانات والروبوتات والكشط وأساليب جمع البيانات أو استخراجها المشابهة ضمن السلوكيات المحظورة على مستخدمي خدمتها، وقد تخالف أتمتة موقع آخر شروط ذلك الموقع، فراجعها قبل تشغيل وكيل، خاصة مع حل CAPTCHA أو ميزات التخفي. لا تقدّم PromptQuorum استشارة قانونية؛ اقرأ الشروط بنفسك.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'الأسعار والرخصة',
          content: [
            '**وفق README، المكتبة مجانية برخصة MIT؛ وتحاسب صفحة أسعار الجهة المطوّرة على المتصفح السحابي والوكيل المستضاف بحسب الاستخدام.**',
            'تذكر صفحة الأسعار، التي قُرئت في 23 ديسمبر 2026، 0.06 دولار لكل ساعة متصفح (بالدقيقة، مع التخفي وحل CAPTCHA) و0.006 دولار لمهمة وكيل ويب وسطية، ونحو 0.03 إلى 0.05 دولار لمهمة نموذجية على GPT-6 Luna، بناءً على تشغيلات تؤرخها في 17 نوفمبر 2026. وتصف الدفع حسب الاستخدام دون اشتراك، ورصيدًا قدره 1 دولار عند التسجيل عبر Google أو GitHub أو Microsoft أو Apple، وشحنات لا تنتهي صلاحيتها. وتُفتح المتصفحات المتزامنة بحسب إجمالي المدفوع: 10 في وقت واحد من 0 دولار، و50 في وقت واحد بعد 100 دولار. وتُعرض شروط المؤسسات عبر المبيعات. أما استخدام النماذج عبر مزوّدك الخاص فيحاسبك عليه ذلك المزوّد.',
            'تسرد وثائق الجهة المطوّرة أسعار النماذج المستضافة لكل مليون token، مثلًا 1.80 دولار للمدخلات و9.00 دولار للمخرجات لـ bu-4.0. وتقول شروط الخدمة إن المدفوعات نهائية وغير قابلة للاسترداد ما لم تقرر Browser Use خلاف ذلك. وتسرد بعض مواقع المراجعات التابعة لأطراف ثالثة خطط اشتراك شهرية؛ أما صفحة أسعار الجهة المطوّرة التي قُرئت في 23 ديسمبر 2026 فلا تسرد أيًّا منها.',
          ],
          columns: ['الخيار', 'السعر', 'ملاحظات'],
          rows: [
            { 'الخيار': 'المكتبة', 'السعر': '0 دولار', 'ملاحظات': 'MIT وفق README، تعمل على جهازك' },
            { 'الخيار': 'متصفحات سحابية', 'السعر': '0.06 دولار/ساعة متصفح', 'ملاحظات': 'بالدقيقة؛ التخفي وCAPTCHA مشمولان' },
            { 'الخيار': 'وكلاء الويب', 'السعر': '0.006 دولار/مهمة (وسيط)', 'ملاحظات': 'bu-ultrafast؛ النموذجية 0.03-0.05 دولار' },
            { 'الخيار': 'النموذج المستضاف bu-4.0', 'السعر': '1.80 دولار دخل / 9.00 خرج', 'ملاحظات': 'لكل مليون token، وثائق الجهة' },
          ],
          note: 'الأسعار أرقام الجهة المطوّرة بالدولار الأمريكي، قُرئت في 23 ديسمبر 2026 من browser-use.com/pricing وdocs.browser-use.com. يُوصف سعر المهمة بأنه وسيط، لذا قد تكلّف مهمة بعينها أكثر أو أقل. لم تختبر PromptQuorum ذلك.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            'مطوّرو Python الذين يريدون أن يؤتمت نموذج ذكاء اصطناعي مهام الويب ويقبلون مكتبة حديثة سريعة التغير.',
            'من يستخدمون Claude Code أو Codex أو وكيلًا مشابهًا ويريدون منحه وصولًا إلى المتصفح عبر CLI كما يصف README.',
            'الفرق التي تريد تجربة نموذج Ollama محلي يقود متصفحًا محليًا، مع العلم أن الجودة مع النماذج المحلية الصغيرة لم تُختبر هنا.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'الحدود وما لم تتمكن PromptQuorum من التحقق منه',
          content: [
            '**لا يناسب Browser Use إذا كان محتوى الصفحات يجب ألا يصل إلى نموذج طرف ثالث، وتبقى تفاصيل كثيرة دون تحقق.**',
          ],
          items: [
            'لا يناسب: مهام على حسابات لا يُسمح فيها لذكاء اصطناعي بالتصرف نيابةً عنك، أو التي قد تكلّف نقرة خاطئة فيها مالًا أو بيانات؛ فـ README نفسه يقول إن ضماناته ليست sandbox.',
            'لا يناسب: من يريد مثبّتًا بنقرة مزدوجة؛ فلم تجد PromptQuorum أيًّا منها في الصفحات التي قرأتها.',
            'لا يناسب: المحتوى الذي لا تريد استخدامه في تدريب النماذج إذا استخدمت خدمات الجهة المطوّرة المستضافة؛ فسياسة الخصوصية لديها تقول إن المدخلات تُستخدم لتدريب نماذجها.',
            'دون تحقق: نسب نجاح المهام والسرعة والتكلفة لكل مهمة. يعرض README مخطط benchmark، ويذكر الموقع Stealth Bench V2 بنسبة 97.6% (مؤرخة 8 ديسمبر 2026) وBrowserArena بنسبة 91% وComputeSDK بنسبة 97%؛ وهذه أقوال الجهة المطوّرة ولم تعد PromptQuorum إنتاجها.',
            'دون تحقق: مدى جودة قيادة النماذج المحلية للمتصفح. يعرض README إعداد Ollama لكنه لا يعطي أرقام جودة.',
            'دون تحقق: ادعاءات التخفي وحل CAPTCHA وكشف الروبوتات، التي تتوقف على الموقع وهي أقوال الجهة المطوّرة.',
            'دون تحقق: ادعاءات المؤسسات على الموقع (SOC 2 Type II، وBAA مجاني وذاتي الخدمة لـ HIPAA للولايات المتحدة، وسحابة الاتحاد الأوروبي في فرانكفورت، والنشر داخل المنشأة)؛ ولم تطّلع PromptQuorum على أي تقرير تدقيق.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: 'ما أورده مراجعون آخرون',
          content: [
            '**ثلاثة نصوص مستقلة قُرئت في 23 ديسمبر 2026 تعطي نتائج متباينة ومؤرخة؛ ولم تعد PromptQuorum إنتاج أي منها، وجميعها أقدم من الإصدار 1.0.12.**',
          ],
          items: [
            'PC-WELT، 15 أبريل 2026 (بالألمانية): في اختبار الخدمة المستضافة، أعاد طلب عشر وصفات تورتيلا من موقع الوصفات الألماني Chefkoch وصفة واحدة، بينما أعاد وضع الوكيل في ChatGPT ثماني وصفات من أول عشر؛ وتقول المقالة إن Browser Use لم يقنع في اختباراتها. وتلاحظ أيضًا أن الفوترة بحسب الخطوات جعلت التكاليف صعبة التقدير مسبقًا.',
            'GIGAZINE، 17 مايو 2026 (باليابانية): عند سؤاله مباشرة، ذكر Google Gemini ثلاث مقالات لم تكن الأحدث في فئة التذوّق على GIGAZINE؛ بينما جلبت النسخة السحابية من Browser Use أحدث ثلاثة عناوين. وتحذّر المقالة أيضًا من أن شروط بعض المواقع تقيّد جمع البيانات الآلي.',
            'مدونة Dale Seo الهندسية (بالكورية، 27 مارس 2026، حُدّثت في 22 أكتوبر 2026): تتضمن كل خطوة استدعاءً للنموذج يستغرق نحو 2 إلى 5 ثوانٍ ويستهلك tokens، لذا يقترح الكاتب تشغيل المهام المتكررة المتوقعة كنصوص Playwright وإعطاء Browser Use فقط الصفحات التي تتغير كثيرًا أو تحتاج إلى تقدير.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'البدائل',
          content: [
            '**Browser Use وكيل مخصص للمتصفح؛ وتتراوح البدائل أدناه بين أتمتة المتصفح بالنصوص البرمجية ووكلاء أوسع للحاسوب أو للبرمجة.** لم تقارنها PromptQuorum عمليًا.',
          ],
          columns: ['الأداة', 'ما ورد في المصادر'],
          rows: [
            { 'الأداة': 'Browser Use', 'ما ورد في المصادر': 'مكتبة وكيل للمتصفح فقط مع CLI؛ MIT وفق README؛ سحابة مدفوعة اختيارية' },
            { 'الأداة': '[Playwright](https://playwright.dev)', 'ما ورد في المصادر': 'واجهة API من Microsoft لـ Chromium وFirefox وWebKit؛ بالنصوص البرمجية، مع خادم Playwright MCP للوكلاء' },
            { 'الأداة': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)', 'ما ورد في المصادر': 'إضافة لـ Chrome وEdge يعمل وكيلها في متصفحك الخاص' },
            { 'الأداة': '[Local Operator](/ar/power-local-llm/local-operator-review)', 'ما ورد في المصادر': 'تطبيق سطح مكتب لوكلاء ينفّذون شيفرة على جهازك؛ MIT' },
            { 'الأداة': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)', 'ما ورد في المصادر': 'يتيح لنموذج التحكم في حاسوبك وتشغيل الشيفرة' },
            { 'الأداة': '[Agent Zero](/ar/power-local-llm/agent-zero-review)', 'ما ورد في المصادر': 'وكيل مستضاف ذاتيًا في Docker بواجهة ويب' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل Browser Use مجاني؟',
              a: 'وفق README، مكتبة Python مجانية برخصة MIT. أما Browser Use Cloud والنماذج المستضافة فتُحاسَب بحسب الاستخدام وفق صفحة أسعار الجهة المطوّرة، ويفرض مزوّدو API رسومهم منفصلة إذا استخدمت مفاتيحك الخاصة. لم تختبر PromptQuorum البرنامج.',
            },
            {
              q: 'كم تبلغ تكلفة Browser Use؟',
              a: 'تذكر صفحة أسعار الجهة المطوّرة، التي قُرئت في 23 ديسمبر 2026، 0.06 دولار لكل ساعة متصفح و0.006 دولار لكل مهمة وكيل ويب وسطية، بالدفع حسب الاستخدام ودون اشتراك. وتذكر أيضًا نحو 0.03 إلى 0.05 دولار لمهمة نموذجية على GPT-6 Luna، بناءً على تشغيلات تؤرخها في 17 نوفمبر 2026؛ لذا تتوقف التكلفة الفعلية على المهمة والنموذج.',
            },
            {
              q: 'هل Browser Use مفتوح المصدر، وأين الشيفرة؟',
              a: 'يذكر ملف LICENSE في [مستودع GitHub](https://github.com/browser-use/browser-use) رخصة MIT، ويُظهر GitHub آخر push في 21 ديسمبر 2026. ويقول README إن المتصفحات السحابية والوكيل المستضاف خدمتان منفصلتان تُحاسَبان بحسب الاستخدام.',
            },
            {
              q: 'هل يعمل Browser Use مع نموذج محلي؟',
              a: 'نعم، وفق FAQ في README: مع Chromium محلي ونقطة نهاية محلية متوافقة مع OpenAI مثل Ollama على localhost والمنفذ 11434. لم تجرّب PromptQuorum ذلك، ولا تذكر المصادر حدًّا أدنى لحجم النموذج.',
            },
            {
              q: 'مع أي نماذج يعمل Browser Use؟',
              a: 'يذكر README نماذج bu-4.0 المستضافة (الافتراضي)، وفئات OpenAI وAnthropic وGoogle، وأي سلسلة نموذج في Pydantic AI، وخوادم متوافقة مع OpenAI مثل Ollama. ولا يقدّم مقارنة جودة بينها.',
            },
            {
              q: 'هل يستخدم Browser Use بياناتي لتدريب النماذج؟',
              a: 'وفق سياسة الخصوصية، التي قُرئت في 23 ديسمبر 2026، تستخدم Browser Use, Inc. المدخلات لتدريب نماذج الذكاء الاصطناعي لديها، وإن لم تكن تريد أن يعالج وكيل الذكاء الاصطناعي محتوى معينًا فلا يجب أن تقدّمه. وهذا يخص خدمات الجهة المطوّرة؛ ولم تجد PromptQuorum بيانًا عن المكتبة المفتوحة المصدر بمفاتيحك الخاصة.',
            },
            {
              q: 'هل يستخدم Chrome الخاص بي وحساباتي المسجّلة؟',
              a: 'يمكنه ذلك: يشغّل وضع Chrome المتصفح المفتوح لديك بحساباتك بعد تفعيل التصحيح عن بُعد مرة واحدة في chrome://inspect. وتتوفر أيضًا نسخة مؤقتة من ملف تعريف. وهذا يمنح الوكيل وصولًا إلى تلك الجلسات، لذا استخدم ملف تعريف منفصلًا للمهام الخطرة.',
            },
            {
              q: 'أي إصدار أستخدم؟',
              a: 'الإصدار المقروء هو 1.0.12 الصادر في 8 ديسمبر 2026. يقول README ثبّت إصدارًا محددًا بدل نطاق، وقد أعاد خط 1.0 كتابة الوكيل، فاقرأ دليل الترحيل عند الانتقال من 0.x.',
            },
            {
              q: 'أين مقرّ Browser Use؟',
              a: 'تذكر شروط الخدمة أن مقرّ Browser Use في الولايات المتحدة وأنها تخضع لقانون كاليفورنيا. وتسمّي سياسة الخصوصية Browser Use, Inc. جهةً مسؤولة.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الخلاصة',
          content: [
            '**يستحق Browser Use التقييم إذا أردت برمجة نموذج ذكاء اصطناعي يشغّل متصفحًا حقيقيًا من Python وقبلت أن الإعداد الافتراضي يرسل محتوى الصفحات إلى خدمات مستضافة.**',
            'وفق ملف LICENSE هو برخصة MIT، ويصدر بنشاط (آخر push في 21 ديسمبر 2026، والإصدار 1.0.12 في 8 ديسمبر 2026)، ويعرض README ‏Chrome محليًا مع نموذج Ollama محلي. أما المقايضات: لا مثبّت، وإصدارات سريعة يقول README إنها قد تُحدث أعطالًا، وضمانات ليست sandbox، وإعدادات افتراضية نحو سحابة مدفوعة، وسياسة خصوصية تقول إن المدخلات تُستخدم لتدريب النماذج، وادعاءات عن نسب النجاح والتخفي والأمان تستند إلى أقوال الجهة المطوّرة وحدها. لم تختبره PromptQuorum؛ جرّبه أولًا على ملف تعريف مؤقت ومهمة منخفضة المخاطر.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع Browser Use](https://browser-use.com) — المنتجات والأسعار وادعاءات المؤسسات، قُرئ في 23 ديسمبر 2026.',
            '[صفحة الأسعار](https://browser-use.com/pricing) — أسعار المتصفحات والمهام والرصيد، قُرئت في 23 ديسمبر 2026.',
            '[أسعار النماذج في وثائق الجهة المطوّرة](https://docs.browser-use.com/cloud/agent/models) — أسعار tokens للنماذج المستضافة، قُرئت في 23 ديسمبر 2026.',
            '[مستودع GitHub](https://github.com/browser-use/browser-use) — بيانات المستودع وآخر push، قُرئ في 23 ديسمبر 2026.',
            '[README](https://github.com/browser-use/browser-use#readme) — طرق التثبيت وأوضاع المتصفح والنماذج وملاحظات الأمان وFAQ، قُرئ في 23 ديسمبر 2026.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — رخصة MIT، قُرئت في 23 ديسمبر 2026.',
            '[الإصدار 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — أحدث إصدار، صدر في 8 ديسمبر 2026، قُرئ في 23 ديسمبر 2026.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — الإصدار ومتطلب Python 3.11+، قُرئ في 23 ديسمبر 2026.',
            '[سياسة الخصوصية](https://browser-use.com/privacy) — الجهة المسؤولة والبيانات المجموعة وتدريب النماذج والإفصاح، قُرئت في 23 ديسمبر 2026.',
            '[شروط الخدمة](https://browser-use.com/legal/terms-of-service) — روجعت في 15 أكتوبر 2026، المقر في الولايات المتحدة، قانون كاليفورنيا، الاسترداد والسلوكيات المحظورة، قُرئت في 23 ديسمبر 2026.',
            '[Playwright](https://playwright.dev) — ما هما Playwright وPlaywright MCP، قُرئ في 23 ديسمبر 2026.',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — اختبار الخدمة المستضافة بتاريخ 15 أبريل 2026 (بالألمانية)، قُرئ في 23 ديسمبر 2026.',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — مراجعة بتاريخ 17 مايو 2026 (باليابانية)، قُرئت في 23 ديسمبر 2026.',
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — تدوينة هندسية (بالكورية، 27 مارس 2026، حُدّثت في 22 أكتوبر 2026)، قُرئت في 23 ديسمبر 2026.',
            '[صفحة Localhosted](https://localhosted.com/browser-use) — إدراج في دليل مع وسوم، قُرئ في 23 ديسمبر 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[مراجعة Local Operator](/ar/power-local-llm/local-operator-review) — تطبيق سطح مكتب لوكلاء ينفّذون شيفرة على جهازك.',
            '[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — وكيل يتيح لنموذج التحكم في حاسوبك وتشغيل الشيفرة.',
            '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستضاف ذاتيًا يعمل في Docker.',
            '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
            '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة مجانية ومفتوحة المصدر لـ Chrome وEdge ينقر وكيلها ويكتب في متصفحك الخاص، مع نموذج سحابي أو نموذج Ollama أو LM Studio محلي.',
          ],
        },
      },
    },
    ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-19',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/browser-use-review-hero-ko.webp',
      title: 'Browser Use 리뷰: Python용 오픈소스 AI 브라우저 에이전트',
      seoTitle: 'Browser Use 리뷰: 가격, Python 라이브러리, 오픈소스',
      intro:
        'Browser Use는 Browser Use, Inc.가 만든 오픈소스 Python 라이브러리이자 명령줄 도구로, AI 모델이 실제 웹 브라우저를 조작해 양식 작성이나 데이터 수집 같은 작업을 수행하게 합니다. 같은 회사가 유료 클라우드 브라우저와 호스팅 에이전트 API도 판매합니다. 이 리뷰는 2026년 12월 23일에 읽은 제작사 웹사이트, 가격 페이지, GitHub 저장소, 법적 문서를 바탕으로 하며, PromptQuorum은 이 소프트웨어를 테스트하지 않았습니다.',
      metaDescription:
        'Browser Use는 AI 모델이 브라우저를 조작하게 하는 Python 라이브러리이자 CLI입니다. README상 MIT 라이선스, 클라우드 가격, 개인정보, 한계. 미테스트.',
      twitterDescription:
        'Browser Use 리뷰: 유료 클라우드를 선택할 수 있는 Python용 오픈소스 AI 브라우저 에이전트. 가격, 데이터 처리, 한계를 제작사 페이지 기준으로 정리. 미테스트.',
      audience:
        'AI 모델로 웹 작업을 자동화하려는 Python 개발자와 에이전트 개발자, MIT 라이선스 라이브러리와 유료 클라우드 브라우저를 비교하는 독자',
      readTime: '7분 읽기',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Browser Use',
      targetKeywords: [
        'Browser Use 리뷰',
        'Browser Use 가격',
        'Browser Use 무료',
        'Browser Use 오픈소스',
        'Browser Use Python',
        'Browser Use GitHub',
        'Browser Use Ollama',
        'Browser Use 클라우드',
        'Browser Use 대안',
      ],
      current_models_mentioned: ['Ollama'],
      leadAnswerBlock:
        '**Browser Use(버전 1.0.12, 2026년 12월 8일 공개)는 AI 모델이 코드를 작성해 실제 브라우저를 조작하는 Python 라이브러리이자 명령줄 도구입니다.** LICENSE 파일은 MIT라고 밝히며, 클라우드 브라우저와 호스팅 모델은 유료입니다. PromptQuorum은 2026년 12월 23일에 제작사 페이지를 읽었으며 테스트하지 않았습니다.',
      quickAnswerTop: {
        ko: {
          question: 'Browser Use는 무료이며 로컬에서 실행되나요?',
          answer:
            'README에 따르면 라이브러리는 무료 MIT 라이선스이며 사용자 컴퓨터의 Chrome을 조작할 수 있습니다. 다만 기본값은 Browser Use Cloud 브라우저와 제작사의 호스팅 모델이며, 제작사 가격 페이지는 둘 다 사용량에 따라 과금한다고 밝힙니다. 로컬 전용으로 쓰려면 로컬 브라우저와 직접 고른 모델을 선택해야 합니다. PromptQuorum은 테스트하지 않았습니다.',
          bullets: [
            'Python 3.11 이상이 필요하며, 호스팅 API, CLI, Python 라이브러리의 세 가지 방식이 있습니다.',
            '브라우저: Browser Use Cloud, 새 로컬 Chromium, 또는 로그인 상태가 유지된 사용자의 Chrome입니다.',
            '모델: 기본은 호스팅 bu-4.0이며, OpenAI, Anthropic, Google 또는 OpenAI 호환 엔드포인트를 통한 로컬 Ollama 모델도 사용할 수 있습니다.',
            'README는 도메인 제한과 시크릿 마스킹이 샌드박스가 아니라고 밝힙니다.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: '핵심 내용', anchor: 'tldr' },
        { label: '개요', anchor: 'overview' },
        { label: '설치 방법', anchor: 'get-it' },
        { label: '기능', anchor: 'features' },
        { label: '개인정보와 데이터 흐름', anchor: 'privacy' },
        { label: '요금과 라이선스', anchor: 'pricing' },
        { label: '적합한 사용자', anchor: 'who-should-use' },
        { label: '한계와 PromptQuorum이 확인하지 못한 내용', anchor: 'who-should-not-use' },
        { label: '외부 리뷰어의 보고', anchor: 'outside-reports' },
        { label: '대안', anchor: 'alternatives' },
        { label: '자주 묻는 질문', anchor: 'faq' },
        { label: '총평', anchor: 'verdict' },
        { label: '출처', anchor: 'sources' },
        { label: '관련 글', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '핵심 내용',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Browser Use는 AI 모델이 Python을 작성하고 실행해 실제 브라우저를 조작하는 오픈소스 Python 라이브러리이자 CLI이며, 같은 회사의 유료 클라우드 브라우저와 호스팅 에이전트를 선택적으로 쓸 수 있습니다.' },
            { type: 'plain-terms', text: '에이전트에 일상 언어로 작업을 맡기면 브라우저를 열고 Chrome 디버깅 프로토콜로 클릭과 입력을 수행한 뒤 결과를 돌려줍니다. 모델이 페이지를 읽으므로 페이지 내용은 설정한 모델로 전송됩니다.' },
          ],
          items: [
            '유지보수: GitHub(2026년 12월 23일에 읽음)에 따르면 저장소의 마지막 push는 2026년 12월 21일이고 최신 릴리스 1.0.12는 2026년 12월 8일이므로, 방치된 프로젝트 경고는 해당하지 않습니다.',
            '라이선스: LICENSE 파일은 라이브러리를 MIT라고 밝힙니다. Browser Use Cloud와 호스팅 모델은 제작사 약관에 따른 별도의 유료 서비스입니다.',
            '비용: 제작사 가격 페이지는 브라우저 1시간당 $0.06, 웹 에이전트 작업(중앙값) 건당 $0.006을 제시하며, 종량제이고 구독은 없다고 밝힙니다.',
            '데이터: 제작사 개인정보 처리방침에 따르면 Browser Use, Inc.는 입력(Inputs)을 자사 AI 모델 학습에 사용하며, 입력과 출력을 제3자 AI 제공업체에 공개할 수 있습니다.',
            '로컬 옵션: README는 로컬 Chromium과, OpenAI 호환 엔드포인트를 통한 Ollama 모델의 조합을 보여 줍니다.',
            '릴리스 속도: README는 정확한 버전을 고정하라고 권하며, GitHub에는 2026년 11월 20일부터 12월 8일 사이에 1.0.7부터 1.0.12까지 여섯 개의 릴리스가 있습니다.',
          ],
          callouts: [
            { type: 'note', text: '이 리뷰는 2026년 12월 23일에 읽은 제작사 웹사이트, 가격 페이지, GitHub 저장소, README, 법적 문서를 바탕으로 합니다. PromptQuorum은 Browser Use를 설치하거나 실행하지 않았으므로 성공률, 속도, 작업당 비용은 평가하지 않았습니다. 사용자를 대신해 클릭하고 로그인하는 에이전트는 의도하지 않은 동작을 할 수 있습니다. 일반 정보이며 보안 자문이 아닙니다.' },
          ],
        },
        overview: {
          id: 'overview',
          title: '개요',
          content: [
            '**Browser Use는 Browser Use, Inc.의 AI 브라우저 에이전트입니다. 작업을 설명하면 모델이 실제 브라우저에서 수행합니다.** README에 따르면 모델은 지속되는 REPL에서 Python을 작성하며 browser-harness 도우미와 Chrome DevTools Protocol을 사용하고, 라이브러리는 버전 1.0부터 Pydantic AI 위에서 동작합니다. README는 이제 프로젝트를 AI 에이전트용 스텔스 브라우저 인프라로, 라이브러리를 오픈소스 브라우저 에이전트로 설명합니다.',
            '이용약관은 페이지 기준 마지막 개정이 2026년 10월 15일이며, Browser Use의 본사가 미국에 있다고 밝힙니다. GitHub에 따르면 저장소는 2024년 10월 31일에 만들어졌고 마지막 push는 2026년 12월 21일이며, 최신 릴리스 1.0.12는 2026년 12월 8일입니다. README는 0.x 버전에서 넘어오는 사용자에게 마이그레이션 가이드를 읽으라고 안내합니다.',
            '제작사 페이지는 세 가지 제공 형태를 설명합니다. 오픈소스 라이브러리, Browser Use Cloud(CAPTCHA 해결이 포함된 스텔스 브라우저와 호스팅 에이전트 API), 그리고 기업용 배포입니다. README는 라이브러리의 라이선스를 MIT로 밝히며, 클라우드 브라우저, 호스팅 에이전트, 호스팅 모델은 과금되는 서비스입니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**Browser Use에는 설치 프로그램이 없으며 호스팅 API, CLI, Python 라이브러리 중 하나로 사용하고, 라이브러리에는 Python 3.11 이상이 필요합니다.**',
          ],
          columns: ['방식', '입수 방법'],
          rows: [
            { '방식': '호스팅 클라우드', '입수 방법': '[Browser Use Cloud](https://cloud.browser-use.com): 호스팅 에이전트 API' },
            { '방식': 'CLI', '입수 방법': '`uv tool install browser-use==1.0.12`' },
            { '방식': 'Python 라이브러리', '입수 방법': '`uv add \'browser-use==1.0.12\'` 또는 pip (Python 3.11+)' },
            { '방식': '웹사이트', '입수 방법': '[browser-use.com](https://browser-use.com)' },
            { '방식': '소스 코드', '입수 방법': '[GitHub](https://github.com/browser-use/browser-use) (LICENSE상 MIT)' },
            { '방식': '개인정보 처리방침', '입수 방법': '[browser-use.com/privacy](https://browser-use.com/privacy)' },
          ],
          codeBlock: '# CLI (uv)\nuv tool install browser-use==1.0.12\nbrowser-use skill install\n\n# Python 라이브러리 (Python 3.11+)\nuv add \'browser-use==1.0.12\'\nexport BROWSER_USE_API_KEY=bu_...',
          codeLanguage: 'bash',
          note: '읽은 버전: 1.0.12이며 GitHub Releases상 2026년 12월 8일에 공개되었고 pyproject.toml과 일치합니다. 마지막 업스트림 업데이트: GitHub의 마지막 push는 2026년 12월 21일입니다(2026년 12월 23일에 읽음). README는 릴리스가 빠르고 문제를 일으킬 수 있으므로 정확한 버전을 고정하라고 권하며, GitHub에는 2026년 11월 20일부터 12월 8일 사이에 1.0.7부터 1.0.12까지 여섯 개의 릴리스가 있습니다.',
        },
        features: {
          id: 'features',
          title: '기능',
          content: [
            '**아래 내용은 모두 README나 웹사이트에 있는 제작사의 설명이며, PromptQuorum은 어느 것도 테스트하지 않았습니다.**',
          ],
          items: [
            '**Python을 작성하는 에이전트.** 모델은 REPL 안에서 Chrome DevTools Protocol을 직접 호출해 브라우저를 조작하고 결과로 마무리합니다.',
            '**여러 브라우저 모드.** Browser Use Cloud 브라우저(기본), 임시 프로필의 새 로컬 Chrome 또는 Chromium, 로그인 상태가 유지된 사용자의 Chrome, 또는 사용자 Chrome 프로필의 사본입니다.',
            '**모델 선택.** 기본은 호스팅 bu-4.0 계열(bu-4.0-mini와 bu-4.0-pro 변형 포함)이며, OpenAI, Anthropic, Google 내장 클래스, 임의의 Pydantic AI 모델 문자열, Ollama 같은 OpenAI 호환 서버도 쓸 수 있습니다.',
            '**타입이 있는 결과, 업로드, 다운로드.** 스키마를 통한 구조화 출력, 페이지로의 파일 업로드, 작업 폴더에 모이는 다운로드 파일을 지원합니다.',
            '**시크릿과 제한.** 도메인 단위 시크릿은 로그와 결과에서 마스킹되며, 허용 및 금지 도메인 목록도 있습니다. README는 둘 다 샌드박스가 아니라고 밝힙니다.',
            '**CLI와 MCP.** README는 Claude Code, Codex 같은 에이전트에 브라우저 접근을 주는 방법으로 CLI를 보여 주며, `browser-use --mcp`가 같은 Python을 하나의 `browser_exec` 도구로 제공한다고 설명합니다.',
            '**사용자 도구와 웹 검색.** Python 함수를 에이전트 도구로 등록할 수 있으며, 선택 사항인 웹 검색은 검색 한 번마다 사용자의 Browser Use 키로 과금됩니다.',
            '**판정 단계.** 실행이 끝나면 같은 모델에 대한 추가 요청이 작업 대비 결과를 평가하며, 실행 기록과 비활성화하지 않은 경우 스크린샷을 사용합니다. 결과에는 `prompt_injection_detected` 필드가 포함됩니다.',
            '**CAPTCHA.** 클라우드 브라우저는 CAPTCHA를 자동으로 해결합니다. README는 결과가 사이트에 따라 달라지며 어떤 설정도 성공을 보장하지 않는다고 덧붙입니다.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: '개인정보와 데이터 흐름',
          content: [
            '**Browser Use는 에이전트가 보는 내용을 모델로 보내므로, 브라우저와 모델이 모두 로컬이 아닌 한 페이지 내용, 스크린샷, 작업 텍스트가 사용자의 컴퓨터를 벗어납니다.** 기본 설정에서 모델은 제작사의 호스팅 게이트웨이이고 브라우저는 Browser Use Cloud에서 실행됩니다. README의 FAQ는 로컬 Chromium과 로컬 Ollama 모델 조합을 설명하며, 이 경우 브라우저와 모델 모두 사용자의 기기에서 실행됩니다.',
            '개인정보 처리방침은 Browser Use, Inc.를 책임 주체로 밝히고, 사용자가 제공하는 입력과 프롬프트를 수집 데이터에 포함합니다. 회사가 입력을 자사 AI 모델 학습에 사용하고, 입력과 출력을 제3자 AI 제공업체에 공개할 수 있으며, AI 에이전트가 처리하기를 원하지 않는 내용은 제공하지 말라고 안내합니다. 카드 결제는 Stripe를 거칩니다. 이 방침은 제작사의 서비스를 위해 작성되었으며, 자신의 키로 오픈소스 라이브러리를 실행할 때 적용되는지에 대한 진술은 PromptQuorum이 찾지 못했습니다.',
            'README는 텔레메트리를 켜면 익명 텔레메트리 이벤트가 기록되고, 판정 단계가 스크린샷을 모델로 보낼 수 있으며, 클라우드 브라우저의 라이브 뷰 링크를 가진 사람은 누구나 그 브라우저를 제어할 수 있다고 덧붙입니다. 또한 로컬 Chromium과 Chrome 프로필 모드는 127.0.0.1에 인증 없는 디버깅 포트를 열기 때문에 공유 기기의 다른 로컬 사용자가 그 브라우저와 로그인 상태에 접속할 수 있으며, 이 경우 컨테이너나 Browser Use Cloud를 권한다고 밝힙니다. PromptQuorum은 이 포트가 Docker나 다른 설치 방식에서 어떻게 동작하는지 확인하지 않았고 네트워크 트래픽도 검사하지 않았습니다.',
            '사용자가 열어 둔 Chrome을 조작하게 하면 에이전트가 로그인된 사이트에 접근할 수 있고, 페이지 텍스트가 모델 입력의 일부가 되므로 악의적인 페이지가 에이전트를 유도하려 할 수 있습니다. 제작사 홈페이지는 미국 또는 EU 클라우드를 제시하며 EU 실행은 프랑크푸르트에 머문다고 밝히는데, PromptQuorum은 이를 확인하지 않았습니다.',
          ],
          callouts: [
            { type: 'note', text: '이는 제작사의 설명이며 감사 결과가 아닙니다. 업무용이나 고객 계정이라면 먼저 개인정보 처리방침과 약관을 읽고 별도의 브라우저 프로필을 사용하십시오. 제작사의 서비스 약관은 데이터 마이닝, 로봇, 스크래핑 및 이와 유사한 데이터 수집·추출 방식을 서비스 이용자의 금지 행위로 열거합니다. 다른 웹사이트를 자동화하면 그 사이트의 약관을 위반할 수 있으므로, 특히 CAPTCHA 해결이나 스텔스 기능을 쓰기 전에 약관을 확인하십시오. PromptQuorum은 법률 자문을 제공하지 않으므로 약관을 직접 읽으십시오.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '요금과 라이선스',
          content: [
            '**README에 따르면 라이브러리는 MIT 라이선스로 무료이며, 제작사 가격 페이지는 클라우드 브라우저와 호스팅 에이전트를 사용량에 따라 과금합니다.**',
            '2026년 12월 23일에 읽은 가격 페이지는 브라우저 1시간당 $0.06(분 단위 과금, 스텔스와 CAPTCHA 해결 포함), 웹 에이전트 작업(중앙값) 건당 $0.006, GPT-6 Luna에서의 일반적인 작업 약 $0.03~$0.05(2026년 11월 17일자로 표기한 실행 기준)를 제시합니다. 종량제에 구독이 없고, Google, GitHub, Microsoft, Apple로 가입하면 $1 크레딧을 주며, 충전분은 만료되지 않는다고 설명합니다. 동시 브라우저 수는 누적 결제액에 따라 열리며, $0부터 동시 10개, $100 결제 후 동시 50개입니다. 기업용 조건은 영업팀을 통해 제공됩니다. 자신의 제공업체를 통한 모델 사용은 그 제공업체가 과금합니다.',
            '제작사 문서는 호스팅 모델 가격을 100만 토큰당으로 제시하며, 예를 들어 bu-4.0은 입력 $1.80, 출력 $9.00입니다. 이용약관은 결제가 최종적이며 환불되지 않는다고 밝히되, Browser Use가 달리 정하는 경우는 예외로 합니다. 일부 제3자 리뷰 사이트는 월 요금제를 싣고 있지만, 2026년 12월 23일에 읽은 제작사 가격 페이지에는 없습니다.',
          ],
          columns: ['옵션', '가격', '비고'],
          rows: [
            { '옵션': '라이브러리', '가격': '$0', '비고': 'README상 MIT, 사용자 기기에서 실행' },
            { '옵션': '클라우드 브라우저', '가격': '$0.06/브라우저 시간', '비고': '분 단위, 스텔스·CAPTCHA 포함' },
            { '옵션': '웹 에이전트', '가격': '$0.006/작업(중앙값)', '비고': 'bu-ultrafast, GPT-6 Luna 일반 $0.03-0.05' },
            { '옵션': '호스팅 모델 bu-4.0', '가격': '입력 $1.80 / 출력 $9.00', '비고': '100만 토큰당, 제작사 문서' },
          ],
          note: '가격은 제작사가 미국 달러로 제시한 수치이며 2026년 12월 23일에 browser-use.com/pricing과 docs.browser-use.com에서 읽었습니다. 작업당 가격은 중앙값으로 설명되므로 개별 작업은 더 들거나 덜 들 수 있습니다. PromptQuorum은 테스트하지 않았습니다.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '적합한 사용자',
          items: [
            'AI 모델로 웹 작업을 자동화하려 하며, 젊고 변화가 빠른 라이브러리를 받아들일 수 있는 Python 개발자.',
            '이미 Claude Code, Codex 같은 에이전트를 쓰고 있으며 README 설명대로 CLI를 통해 브라우저 접근을 주고 싶은 사용자.',
            '로컬 Ollama 모델로 로컬 브라우저를 구동해 보려는 팀. 다만 작은 로컬 모델의 품질은 여기서 테스트하지 않았습니다.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '한계와 PromptQuorum이 확인하지 못한 내용',
          content: [
            '**페이지 내용을 제3자 모델에 보내면 안 되는 경우 Browser Use는 맞지 않으며, 많은 세부 사항이 확인되지 않은 채 남아 있습니다.**',
          ],
          items: [
            '맞지 않음: AI가 대신 행동하는 것이 허용되지 않는 계정의 작업이나, 잘못된 클릭이 돈이나 데이터를 잃게 하는 작업. README도 안전장치가 샌드박스가 아니라고 말합니다.',
            '맞지 않음: 더블클릭 설치 프로그램을 원하는 사용자. PromptQuorum이 읽은 페이지에서는 찾지 못했습니다.',
            '맞지 않음: 제작사의 호스팅 서비스를 쓰는 경우 모델 학습에 쓰이길 원하지 않는 내용. 개인정보 처리방침은 입력이 자사 AI 모델 학습에 쓰인다고 밝힙니다.',
            '확인되지 않음: 작업 성공률, 속도, 작업당 비용. README는 벤치마크 차트를 보여 주고 웹사이트는 Stealth Bench V2 97.6%(2026년 12월 8일자), BrowserArena 91%, ComputeSDK 97%를 제시하는데, 이는 제작사의 설명이며 PromptQuorum은 재현하지 않았습니다.',
            '확인되지 않음: 로컬 모델이 브라우저를 얼마나 잘 조작하는지. README는 Ollama 설정을 보여 주지만 품질 수치는 제시하지 않습니다.',
            '확인되지 않음: 스텔스, CAPTCHA 해결, 봇 탐지에 관한 설명. 사이트에 따라 달라지며 제작사의 설명입니다.',
            '확인되지 않음: 웹사이트의 기업용 설명(SOC 2 Type II, 미국용 무료 셀프서비스 HIPAA BAA, 프랑크푸르트의 EU 클라우드, 온프레미스 배포). PromptQuorum은 감사 보고서를 보지 못했습니다.',
          ],
        },
        outsideReports: {
          id: 'outside-reports',
          title: '외부 리뷰어의 보고',
          content: [
            '**2026년 12월 23일에 읽은 독립 글 세 편은 엇갈리는 결과를 날짜와 함께 전합니다. PromptQuorum은 어느 것도 재현하지 않았고, 모두 버전 1.0.12보다 이전의 글입니다.**',
          ],
          items: [
            'Dale Seo의 엔지니어링 블로그(한국어, 2026년 3월 27일, 2026년 10월 22일 갱신): 각 단계마다 모델 호출이 발생하며 약 2~5초가 걸리고 토큰을 소모하므로, 필자는 예측 가능한 반복 작업은 Playwright 스크립트로 실행하고 Browser Use에는 자주 바뀌거나 판단이 필요한 페이지만 맡기라고 제안합니다.',
            'PC-WELT, 2026년 4월 15일(독일어): 호스팅 서비스 테스트에서 독일 레시피 사이트 Chefkoch의 토르티야 레시피 10개를 가져오라고 하자 하나만 돌아온 반면, ChatGPT의 에이전트 모드는 처음 10개 중 8개를 돌려주었습니다. 글은 Browser Use가 테스트에서 설득력이 없었다고 밝히며, 단계별 과금 때문에 비용을 미리 가늠하기 어렵다는 점도 지적합니다.',
            'GIGAZINE, 2026년 5월 17일(일본어): 직접 물었을 때 Google Gemini는 GIGAZINE의 시식 카테고리에서 최신이 아닌 기사 세 편을 제시했고, Browser Use의 클라우드 버전은 최신 제목 세 개를 가져왔습니다. 글은 일부 사이트의 약관이 자동화된 데이터 수집을 제한한다고도 경고합니다.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '대안',
          content: [
            '**Browser Use는 브라우저 전용 에이전트이며, 아래 대안은 스크립트 기반 브라우저 자동화부터 더 넓은 컴퓨터·코딩 에이전트까지 이어집니다.** PromptQuorum은 직접 비교하지 않았습니다.',
          ],
          columns: ['도구', '출처에 언급된 내용'],
          rows: [
            { '도구': 'Browser Use', '출처에 언급된 내용': '브라우저 전용 에이전트 라이브러리와 CLI, README상 MIT, 선택적 유료 클라우드' },
            { '도구': '[Playwright](https://playwright.dev)', '출처에 언급된 내용': 'Chromium, Firefox, WebKit용 Microsoft API, 스크립트 방식, 에이전트용 Playwright MCP 서버 제공' },
            { '도구': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)', '출처에 언급된 내용': '사용자의 브라우저 안에서 에이전트가 동작하는 Chrome·Edge 확장 프로그램' },
            { '도구': '[Local Operator](/ko/power-local-llm/local-operator-review)', '출처에 언급된 내용': '컴퓨터에서 코드를 실행하는 에이전트용 데스크톱 앱, MIT' },
            { '도구': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)', '출처에 언급된 내용': '모델이 컴퓨터를 제어하고 코드를 실행하게 함' },
            { '도구': '[Agent Zero](/ko/power-local-llm/agent-zero-review)', '출처에 언급된 내용': '웹 인터페이스가 있는 Docker 기반 셀프 호스팅 에이전트' },
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Browser Use는 무료입니까?',
              a: 'README에 따르면 Python 라이브러리는 MIT 라이선스로 무료입니다. Browser Use Cloud와 호스팅 모델은 제작사 가격 페이지상 사용량에 따라 과금되며, 자신의 키를 쓰면 API 제공업체가 별도로 과금합니다. PromptQuorum은 소프트웨어를 테스트하지 않았습니다.',
            },
            {
              q: 'Browser Use는 비용이 얼마입니까?',
              a: '2026년 12월 23일에 읽은 제작사 가격 페이지는 브라우저 1시간당 $0.06, 웹 에이전트 작업(중앙값) 건당 $0.006을 제시하며 종량제이고 구독은 없습니다. GPT-6 Luna에서의 일반적인 작업은 약 $0.03~$0.05로, 2026년 11월 17일자로 표기한 실행을 근거로 하므로 실제 비용은 작업과 모델에 따라 달라집니다.',
            },
            {
              q: 'Browser Use는 오픈소스이며 코드는 어디에 있습니까?',
              a: '[GitHub 저장소](https://github.com/browser-use/browser-use)의 LICENSE 파일은 MIT라고 밝히며, GitHub의 마지막 push는 2026년 12월 21일입니다. README는 클라우드 브라우저와 호스팅 에이전트가 사용량에 따라 과금되는 별도의 서비스라고 밝힙니다.',
            },
            {
              q: 'Browser Use를 로컬 모델로 실행할 수 있습니까?',
              a: 'README FAQ에 따르면 가능합니다. 로컬 Chromium과 localhost 포트 11434의 Ollama 같은 OpenAI 호환 로컬 엔드포인트를 사용합니다. PromptQuorum은 시도하지 않았으며 출처에는 최소 모델 크기가 나와 있지 않습니다.',
            },
            {
              q: 'Browser Use는 어떤 모델과 함께 쓸 수 있습니까?',
              a: 'README는 호스팅 bu-4.0 모델(기본), OpenAI, Anthropic, Google 클래스, 임의의 Pydantic AI 모델 문자열, Ollama 같은 OpenAI 호환 서버를 언급합니다. 이들 사이의 품질 비교는 제시하지 않습니다.',
            },
            {
              q: 'Browser Use는 제 데이터를 모델 학습에 사용합니까?',
              a: '2026년 12월 23일에 읽은 개인정보 처리방침에 따르면 Browser Use, Inc.는 입력을 자사 AI 모델 학습에 사용하며, AI 에이전트가 처리하기를 원하지 않는 내용은 제공하지 말아야 합니다. 이는 제작사의 서비스에 대한 것이며, 자신의 키로 쓰는 오픈소스 라이브러리에 대해서는 PromptQuorum이 진술을 찾지 못했습니다.',
            },
            {
              q: '제 Chrome과 로그인 상태를 사용합니까?',
              a: '사용할 수 있습니다. Chrome 모드는 chrome://inspect에서 원격 디버깅을 한 번 켠 뒤, 로그인 상태가 유지된 열려 있는 Chrome을 조작합니다. 프로필의 임시 사본도 가능합니다. 이렇게 하면 에이전트가 그 세션에 접근할 수 있으므로 위험한 작업에는 별도의 프로필을 사용하십시오.',
            },
            {
              q: '어떤 버전을 써야 합니까?',
              a: '읽은 버전은 2026년 12월 8일의 1.0.12입니다. README는 범위가 아니라 정확한 버전을 고정하라고 하며, 1.0 계열은 에이전트를 다시 작성했으므로 0.x에서 넘어올 때는 마이그레이션 가이드를 읽으십시오.',
            },
            {
              q: 'Browser Use의 본사는 어디입니까?',
              a: '이용약관은 Browser Use의 본사가 미국에 있으며 캘리포니아 법을 준거법으로 한다고 밝힙니다. 개인정보 처리방침은 Browser Use, Inc.를 책임 주체로 밝힙니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '총평',
          content: [
            '**Python에서 AI 모델이 실제 브라우저를 조작하는 구성을 직접 만들고 싶고, 기본 설정이 페이지 내용을 호스팅 서비스로 보낸다는 점을 받아들일 수 있다면 Browser Use는 평가해 볼 만합니다.**',
            'LICENSE 파일상 MIT 라이선스이고 릴리스도 활발하며(마지막 push 2026년 12월 21일, 1.0.12는 2026년 12월 8일), README는 로컬 Chrome과 로컬 Ollama 모델 조합도 보여 줍니다. 대가로는 설치 프로그램이 없고, README가 문제가 생길 수 있다고 밝히는 빠른 릴리스, 샌드박스가 아닌 안전장치, 유료 클라우드 쪽 기본값, 입력이 모델 학습에 쓰인다고 밝히는 개인정보 처리방침, 그리고 성공률·스텔스·보안에 관한 주장이 제작사의 진술에만 의존한다는 점이 있습니다. PromptQuorum은 테스트하지 않았으니, 먼저 일회용 프로필과 위험이 낮은 작업으로 시험해 보십시오.',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[Dale Seo: browser-use](https://daleseo.com/browser-use/) — 엔지니어링 블로그 글(한국어, 2026년 3월 27일, 2026년 10월 22일 갱신), 2026년 12월 23일에 읽음.',
            '[Browser Use 웹사이트](https://browser-use.com) — 제품, 가격, 기업용 설명, 2026년 12월 23일에 읽음.',
            '[가격 페이지](https://browser-use.com/pricing) — 브라우저, 작업, 크레딧 가격, 2026년 12월 23일에 읽음.',
            '[제작사 문서의 모델 가격](https://docs.browser-use.com/cloud/agent/models) — 호스팅 모델의 토큰 가격, 2026년 12월 23일에 읽음.',
            '[GitHub 저장소](https://github.com/browser-use/browser-use) — 저장소 정보와 마지막 push, 2026년 12월 23일에 읽음.',
            '[README](https://github.com/browser-use/browser-use#readme) — 설치 방식, 브라우저 모드, 모델, 보안 참고 사항, FAQ, 2026년 12월 23일에 읽음.',
            '[LICENSE](https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE) — MIT 라이선스, 2026년 12월 23일에 읽음.',
            '[릴리스 1.0.12](https://github.com/browser-use/browser-use/releases/tag/1.0.12) — 최신 릴리스, 2026년 12월 8일 공개, 2026년 12월 23일에 읽음.',
            '[pyproject.toml](https://raw.githubusercontent.com/browser-use/browser-use/main/pyproject.toml) — 버전과 Python 3.11+ 요구 사항, 2026년 12월 23일에 읽음.',
            '[개인정보 처리방침](https://browser-use.com/privacy) — 책임 주체, 수집 데이터, 모델 학습, 제3자 공개, 2026년 12월 23일에 읽음.',
            '[이용약관](https://browser-use.com/legal/terms-of-service) — 2026년 10월 15일 개정, 본사 미국, 캘리포니아 법, 환불과 금지 행위, 2026년 12월 23일에 읽음.',
            '[Playwright](https://playwright.dev) — Playwright와 Playwright MCP 설명, 2026년 12월 23일에 읽음.',
            '[PC-WELT: KI-Agenten im Test](https://www.pcwelt.de/?p=3095252) — 2026년 4월 15일 호스팅 서비스 테스트(독일어), 2026년 12월 23일에 읽음.',
            '[GIGAZINE: Browser-Use](https://gigazine.net/news/20260517-browser-use/) — 2026년 5월 17일 리뷰(일본어), 2026년 12월 23일에 읽음.',
            '[Localhosted 목록](https://localhosted.com/browser-use) — 태그가 있는 디렉터리 목록, 2026년 12월 23일에 읽음.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Local Operator 리뷰](/ko/power-local-llm/local-operator-review) — 컴퓨터에서 코드를 실행하는 에이전트용 데스크톱 앱.',
            '[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 모델이 컴퓨터를 제어하고 코드를 실행하게 하는 에이전트.',
            '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — Docker에서 실행되는 셀프 호스팅 에이전트.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
            '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 사용자의 브라우저 안에서 에이전트가 클릭하고 입력하는 무료 오픈소스 Chrome·Edge 확장 프로그램으로, 클라우드 모델이나 로컬 Ollama·LM Studio 모델과 함께 씁니다.',
          ],
        },
      },
    },
}
