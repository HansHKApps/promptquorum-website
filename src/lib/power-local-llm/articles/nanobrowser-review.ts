// Nanobrowser Review: open-source AI browser agent extension for Chrome and Edge
// Slug: nanobrowser-review
// Companion to: browser-use-review, browseros-review, lastbrowser-review, local-operator-review
// Sources (all read 2026-12-23, no hands-on testing): nanobrowser.ai (home, docs/quickstart, docs/models, docs/local-models, docs/permissions,
// docs/troubleshooting, docs/privacy, changelog), GitHub repository, README, PRIVACY.md, release v0.3.0, GitHub API, Firefox Add-ons listing.
// The Chrome Web Store page showed a consent screen on 2026-12-23 and was not read; the 2026-11-20 reading is labelled as such in the text.
// The request came from the site owner, not from the maker.
// Last upstream update 2026-12-04 (GitHub last push; latest release v0.3.0 on 2026-10-15) => no stale warning.
// Theme: 'Local AI Agents & Tool Use' (same theme as the other agent reviews).
// HQ country not stated in the privacy policy or website (only contact addresses; the US appears only for PostHog) => no flag on the tile.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-en.webp',
      title: 'Nanobrowser Review: Free Open-Source AI Browser Agent for Chrome and Edge',
      seoTitle: 'Nanobrowser Review: Free AI Agent Extension for Chrome',
      intro:
        'Nanobrowser, sometimes written Nano Browser, is a free, open-source browser extension for Chrome and Edge in which an AI agent works in a side panel: you describe a task, and it reads pages, clicks, types and switches tabs for you. It uses the AI model you connect, either a cloud provider or a local model through Ollama or LM Studio. This review is based on the project\'s website, documentation, GitHub repository and privacy policy, read on 23 December 2026; PromptQuorum has not tested the extension.',
      metaDescription:
        'Nanobrowser is a free, open-source AI extension for Chrome and Edge. Where page data goes, Ask and Auto modes, Ollama setup, Firefox status; untested.',
      twitterDescription:
        'Nanobrowser review: a free, open-source AI agent in the Chrome and Edge side panel. What it does, where page data goes, and what PromptQuorum could not verify.',
      audience:
        'People who want an AI agent inside their own Chrome or Edge, Ollama and LM Studio users, and readers comparing browser agents',
      readTime: '7 min read',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'Nanobrowser review',
        'Nanobrowser extension',
        'Nanobrowser Ollama',
        'Nanobrowser privacy',
        'Is Nanobrowser safe',
        'Nanobrowser Firefox',
        'Nanobrowser alternatives',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 is a free, Apache-2.0 extension that runs an AI agent in the Chrome or Edge side panel with your model.** Per its privacy page, page content goes to your model provider; local models keep it on your computer. PromptQuorum has not tested it.',
      quickAnswerTop: {
        en: {
          question: 'Is Nanobrowser free, and can it use a local model?',
          answer:
            'According to the project\'s website and docs, read on 23 December 2026, the extension is free with no account and you pay only your model provider. It can use a local Ollama or LM Studio model, but the model must support tool calling, and the docs say local models work best on short, clear tasks. PromptQuorum has not tested it.',
          bullets: [
            'Per the README, install it from the Chrome Web Store (the website also links Edge Add-ons); the README lists Firefox, Safari and other Chromium browsers as not supported.',
            'Per the docs, Ask mode (the default) asks before submitting, sending, deleting or uploading; Auto mode does not.',
            'Per the docs, local setup needs OLLAMA_ORIGINS for Ollama or CORS in LM Studio, and a context of at least 16k tokens.',
            'Per the privacy page, anonymous usage counts are on by default and can be switched off in Settings.',
          ],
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
        { label: 'Limits and Open Questions', anchor: 'who-should-not-use' },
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
            { type: 'one-sentence', text: 'Nanobrowser is a free, open-source Chrome and Edge extension in which an AI agent reads pages, clicks and types in your own signed-in browser, using a cloud or local model you connect.' },
            { type: 'plain-terms', text: 'According to its docs, you type a task in the side panel, the agent works through your open tabs and asks before submitting, sending, deleting or uploading. The model reads the pages, so page content goes to whichever model you choose.' },
          ],
          items: [
            'Maintenance: per GitHub, read on 23 December 2026, the repository was last pushed to on 4 December 2026 and the latest release, 0.3.0, is from 15 October 2026, so no stale-project warning applies.',
            'License: Apache-2.0; per the website and docs the extension is free and you pay your model provider directly.',
            'Rebuild: per the changelog, version 0.3.0 rebuilt the extension around a single agent in place of the earlier planner and navigator.',
            'Models: the docs say the model must support tool calling; cloud options listed include Anthropic, OpenAI, Google Gemini, AWS Bedrock, OpenRouter, xAI, DeepSeek and Mistral, or any OpenAI-compatible endpoint.',
            'Browsers: the README lists Chrome and Edge as supported and Firefox, Safari and other Chromium browsers as not supported.',
            'Safety: the permissions docs say a web page could trick the agent into opening an address that carries your data elsewhere, and advise watching its actions.',
          ],
          callouts: [
            { type: 'note', text: 'This review rests on the project\'s website, documentation, GitHub repository and privacy policy, read on 23 December 2026. PromptQuorum has not installed or run Nanobrowser, so success rates, speed and cost per task are not assessed. An agent that clicks and types in your signed-in browser can take actions you did not intend. This is general information, not security advice.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Overview',
          content: [
            '**Nanobrowser is an AI agent that works inside your own, signed-in browser rather than in a separate one.** Per the README and website, you describe a task in the side panel (opened from the toolbar icon or with Alt+Shift+N), and the agent reads pages, clicks, types and moves between tabs, with several tasks able to run in separate tab groups. The quickstart says it needs Chrome or Edge 125 or later.',
            'The README lists Chrome and Edge as supported and Firefox, Safari and other Chromium-based browsers (Opera, Arc, Brave and others) as not supported, adding that Nanobrowser may work in them but they are not tested. The code is on GitHub under the Apache License 2.0; the repository was created on 31 December 2024, was last pushed to on 4 December 2026, and the latest release, 0.3.0, is from 15 October 2026, so development is active.',
            'The changelog says version 0.3.0 rebuilt the extension around one agent in the side panel, and version 0.2.0 moved model calls from LangChain to the Vercel AI SDK and removed the Groq, Cerebras and Llama API providers.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'How to Get It',
          content: [
            '**Nanobrowser installs like any browser extension: add it from the Chrome Web Store (an Edge Add-ons listing is also linked), then connect a model.** No terminal is needed unless you use a local model or build from source.',
          ],
          columns: ['Route', 'How to get it'],
          rows: [
            { 'Route': 'Chrome Web Store', 'How to get it': '[Nanobrowser listing](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal) (free)' },
            { 'Route': 'Microsoft Edge', 'How to get it': '[Edge Add-ons listing](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { 'Route': 'Website', 'How to get it': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { 'Route': 'Source code', 'How to get it': '[GitHub](https://github.com/nanobrowser/nanobrowser) (Apache-2.0)' },
            { 'Route': 'Privacy policy', 'How to get it': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { 'Route': 'Requirements', 'How to get it': '[Quickstart](https://nanobrowser.ai/docs/quickstart): Chrome or Edge 125+' },
            { 'Route': 'Build from source', 'How to get it': 'Node.js 24 LTS and pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: 'Version covered: 0.3.0, released on 15 October 2026 per GitHub Releases (read on 23 December 2026). Last upstream update: a push on 4 December 2026. The Chrome Web Store page showed a consent screen on 23 December 2026 and could not be read; on 20 November 2026 it showed 0.3.0, with an update date of 16 October 2026. The GitHub release only ships nanobrowser-0.3.0.zip, an unpacked build for developer mode.',
        },
        features: {
          id: 'features',
          title: 'Features',
          content: [
            '**Everything below is a project statement from the README or documentation; none of it was tested by PromptQuorum.**',
          ],
          items: [
            '**Side-panel chat with parallel tasks.** Several tasks can run in separate tab groups, with image, file and screenshot attachments and results saved to Downloads as CSV or Markdown.',
            '**Ask and Auto modes.** Ask mode (the default) shows an approval card before submitting, sending, deleting or uploading; Auto mode skips it. Payments, passwords, codes and access grants always go to you, per the docs. The docs add that the agent may not notice every such step.',
            '**Per-site rules.** Each site can be set to Allow, Ask or Block; a site rule overrides the mode and matches the exact host.',
            '**Model choice per chat.** You pick the model and reasoning effort for each chat, and a Test models button in Settings marks models that lack tool calling.',
            '**Vision when the model supports it.** With a vision model the agent can take screenshots and see attached images; without one it reads pages as text.',
            '**Shortcuts, voice and memory.** Saved prompt shortcuts triggered with a slash, an Ask Nanobrowser about this entry in the right-click menu for selected text, voice input through OpenAI or Gemini, persistent memory and automatic summarising of long chats.',
            '**Attachments.** Per the troubleshooting docs, PNG, JPEG, WebP and GIF images and text files can be attached, at most 25 MB per file; PDF and Office files cannot be read in this version.',
            '**Chat history with export.** Chats can be exported to Markdown, and the README lists English, Simplified Chinese and Traditional Chinese interfaces. The changelog entry for version 0.1.13 (22 November 2025) says a Brazilian Portuguese interface was added, which the README list does not show.',
            '**Element IDs.** The README says a control layer with no AI model in it gives each page element an ID tied to that element, performs real browser input and checks state before acting, using Chrome\'s debugger API and Puppeteer.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacy and Data Flow',
          content: [
            '**Per its privacy policy, Nanobrowser has no account and no Nanobrowser server that receives chats or pages: your messages, attached files, the content of the tabs the agent works in and, for vision models, screenshots go from your browser to the model provider you choose.** With a local Ollama or LM Studio model, the policy says that data stays on your computer. It adds that password, card and one-time-code field values are withheld when recognised (it may not recognise every one) and that logins and cookies stay in the browser.',
            'Further flows come from the privacy texts. Voice input, if enabled, sends audio to the chosen OpenAI or Google voice model, and the policy says Nanobrowser does not keep recordings. Two telemetry switches, both on by default, send an anonymous daily count and daily usage totals (task counts, tools used, error codes) to PostHog in the United States, kept for one year; the policy says this never includes pages, sites visited, messages, files or keys, and both can be turned off in Settings, Data. Uninstalling opens an optional Google Form survey. The privacy page adds that the website nanobrowser.ai uses Google Analytics, and that the extension does not.',
            'The privacy page lists the Chrome permissions the extension always needs, including access to all sites and the debugger permission, and says Chrome shows a bar reading "\'Nanobrowser\' started debugging this browser" while the agent works. The permissions docs add that a page could trick the agent into opening an address that carries your data elsewhere and that a page can see what the agent types before anything is sent; the privacy page says opening pages and typing do not ask in any mode and that no protection against prompt injection is perfect. The texts read are dated 13 October 2026 (PRIVACY.md on GitHub), 18 October 2026 (permissions docs) and 23 November 2026 (privacy page); PromptQuorum has not inspected network traffic.',
          ],
          callouts: [
            { type: 'note', text: 'These are the project\'s own statements, not audit results. The privacy page itself advises starting with sites you know, using a separate Chrome profile, keeping Ask mode on and setting important sites such as email or banking to Ask or Block. Automating a website can breach its terms of service, so check them before pointing an agent at a site. This is general information, not security or legal advice.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Pricing and License',
          content: [
            '**The extension is free under the Apache License 2.0; you pay your model provider for what you use.** The models docs say long tasks and pages with a lot of text cost more, and the local-models docs say a local model costs nothing to run.',
            'The website shows no sign-up, subscription or paid tier, and the Chrome Web Store listing showed none when read on 20 November 2026. API keys are stored in the browser and sent only to their own provider, per the docs.',
          ],
          columns: ['Item', 'Cost', 'Notes'],
          rows: [
            { 'Item': 'Extension', 'Cost': 'Free', 'Notes': 'Apache-2.0, no account' },
            { 'Item': 'Cloud model', 'Cost': 'Provider rate', 'Notes': 'Billed by your provider' },
            { 'Item': 'Local model', 'Cost': 'Free to run', 'Notes': 'Your hardware, 16k context+' },
          ],
          note: 'Costs depend on the provider and the task. PromptQuorum did not measure cost per task.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            'People who want an AI agent inside their signed-in Chrome or Edge, with a visible approval step before sensitive actions.',
            'Ollama or LM Studio users who want to try a browser agent with a local model and accept that the docs advise short, clear tasks.',
            'Developers who want an Apache-2.0 codebase they can build from source with Node.js 24 LTS and pnpm 10.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limits and Open Questions',
          content: [
            '**Nanobrowser is a poor fit if page content must not reach a third-party model, or if a missed action could cost money or data.** Several points remain open.',
          ],
          items: [
            'Not a fit: tasks where an unnoticed click does harm; the docs say icon-only buttons, auto-saving switches and drag-and-drop actions can be missed and then run without approval, even in Ask mode.',
            'Not a fit: Firefox, Safari or other Chromium browsers, which the README lists as not supported and untested.',
            'Not a fit: pages the agent cannot read or act on, which the troubleshooting docs list as chrome:// and edge:// pages, pages of other extensions, the Chrome Web Store and Edge Add-ons, file: addresses and PDFs in the browser\'s PDF viewer.',
            'Open question: task success rates, speed and cost per task; the sources give no benchmark and PromptQuorum did not run one.',
            'Open question: how well local models drive the agent; the README and docs name Qwen3.8 27B as the recommended local model and ask for a context of at least 16k tokens, but give no quality figures.',
            'Open question: the legal entity behind the project; the privacy texts name only "the Nanobrowser team" with contact addresses, and give no company name, address or country.',
            'Open question: whether the privacy statements hold in practice; PromptQuorum found no independent audit.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternatives',
          content: [
            '**Nanobrowser is a browser extension; the alternatives in the same directory segment are a Python library, whole AI browsers and a desktop agent.** The rows repeat what each linked PromptQuorum review page says about that tool, and those pages name their own sources and read dates. PromptQuorum has not compared the tools hands-on.',
          ],
          columns: ['Tool', 'Per its review page'],
          rows: [
            { 'Tool': 'Nanobrowser', 'Per its review page': 'Chrome and Edge extension; Apache-2.0; cloud or local models' },
            { 'Tool': '[Browser Use](/power-local-llm/browser-use-review)', 'Per its review page': 'Python library and CLI for scripting a browser agent; MIT; optional paid cloud' },
            { 'Tool': '[BrowserOS](/power-local-llm/browseros-review)', 'Per its review page': 'AI browser (Chromium fork) for Mac, Windows and Linux; AGPL-3.0' },
            { 'Tool': '[LastBrowser](/power-local-llm/lastbrowser-review)', 'Per its review page': 'Windows browser (Linux preview) with a Sidekick AI sidebar' },
            { 'Tool': '[Local Operator](/power-local-llm/local-operator-review)', 'Per its review page': 'Desktop agent app that writes and runs code on your computer' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'Is Nanobrowser safe to use?',
              a: 'PromptQuorum has not tested Nanobrowser and cannot rate its safety. Per its privacy page (update date 23 November 2026), no Nanobrowser server receives chats or pages, page content goes to the model provider you choose, and no protection against prompt injection is perfect. The page advises starting with sites you know, using a separate Chrome profile and keeping Ask mode on. The page also lists access to all sites among the permissions the extension always needs.',
            },
            {
              q: 'Does Nanobrowser work in Firefox or Brave?',
              a: 'The README lists only Chrome and Edge as supported and Firefox, Safari and other Chromium-based browsers such as Opera, Arc and Brave as not supported; it says Nanobrowser may work in them but they are not tested. A Firefox Add-ons listing called Nanobrowser:AI Web Agent from a publisher shown as Manas exists (version 0.4.1, 90 users, last update 29 July 2026 when read on 23 December 2026), but the README and docs pages read do not link to it, so PromptQuorum cannot say whether the project is behind it. PromptQuorum has tried none of these.',
            },
            {
              q: 'How do I connect Ollama or LM Studio?',
              a: 'Per the docs, set OLLAMA_ORIGINS to chrome-extension://* and restart Ollama, then enter http://localhost:11434 as the server address and click Test models. LM Studio needs Enable CORS in its Developer settings, with the server on port 1234. Load the model with a context of at least 16k tokens.',
            },
            {
              q: 'Which local model does Nanobrowser recommend?',
              a: 'The README and the local-models docs name Qwen3.8 27B as the model they currently recommend, which can also read images, and say local models work best on simple, clear tasks. The model must support tool calling. PromptQuorum has not run it, so it cannot say how well it performs.',
            },
            {
              q: 'Can the agent act without asking me?',
              a: 'In Auto mode it submits, sends, deletes and uploads without asking, but payments, passwords, card numbers, one-time codes and access grants still go to you. The docs add that the agent may not notice every such step. A site rule set to Ask forces a prompt even in Auto mode, and Block stops the agent from opening the site. The docs also say the agent can miss some changes, such as icon-only buttons, and then run them without asking.',
            },
            {
              q: 'Which pages can the agent not use?',
              a: 'The troubleshooting docs say the agent cannot read or act on chrome:// and edge:// pages, pages of other extensions, the Chrome Web Store and Edge Add-ons, file: addresses, PDFs open in the browser\'s PDF viewer and sites set to Block. PDF and Office files also cannot be attached in this version.',
            },
            {
              q: 'What changed in version 0.3.0?',
              a: 'Per the changelog, version 0.3.0 rebuilt the extension around a single agent in place of the earlier planner and navigator, and lists Ask and Auto modes, per-site rules, attachments, saved prompts and voice input. Per the README, each page element has an ID tied to that element, so a stale ID fails rather than pointing at a different element.',
            },
            {
              q: 'Can several tasks run at once with a local model?',
              a: 'They can start in separate tab groups, but the docs say each Ollama or LM Studio server handles one request at a time, so local tasks queue; servers added through the OpenAI-compatible provider, such as llama.cpp or vLLM, do not queue, so with a server that handles one request at a time, run one task at a time.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            '**Nanobrowser is worth trying if you want an open-source AI agent inside Chrome or Edge, with approval steps and the option of a local model, and you accept that nothing was tested here.**',
            'It is Apache-2.0, actively developed (last push on 4 December 2026, release 0.3.0 on 15 October 2026) and free apart from your model provider\'s charges. The trade-offs: page content goes to the model provider you pick, the docs say some actions can be missed and run unapproved, local models work best on simple tasks, and success rates and speed rest on no data PromptQuorum could check. PromptQuorum has not tested it; start with a separate browser profile and low-risk tasks.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Nanobrowser website](https://nanobrowser.ai) — product description and install links, read on 23 December 2026.',
            '[Quickstart](https://nanobrowser.ai/docs/quickstart) — install steps, Chrome and Edge 125 requirement and browser support, update date 18 October 2026, read on 23 December 2026.',
            '[Models documentation](https://nanobrowser.ai/docs/models) — providers, tool calling and pricing, update date 18 October 2026, read on 23 December 2026.',
            '[Local models documentation](https://nanobrowser.ai/docs/local-models) — Ollama and LM Studio setup and the recommended model, update date 18 October 2026, read on 23 December 2026.',
            '[Permissions documentation](https://nanobrowser.ai/docs/permissions) — Ask and Auto modes, site rules and warnings, update date 18 October 2026, read on 23 December 2026.',
            '[Troubleshooting documentation](https://nanobrowser.ai/docs/troubleshooting) — pages the agent cannot use, attachments and unsupported browsers, update date 18 October 2026, read on 23 December 2026.',
            '[Privacy page](https://nanobrowser.ai/docs/privacy) — data flows, telemetry, Chrome permissions and website analytics, update date 23 November 2026, read on 23 December 2026.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — privacy policy on GitHub, dated 13 October 2026, read on 23 December 2026.',
            '[Changelog](https://nanobrowser.ai/changelog) — versions 0.1.0 to 0.3.0, read on 23 December 2026.',
            '[GitHub repository and README](https://github.com/nanobrowser/nanobrowser) — license, install steps, browser support and last push, read on 23 December 2026.',
            '[Release 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — latest release, published 15 October 2026, read on 23 December 2026.',
            '[Chrome Web Store listing](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal) — version 0.3.0, update date 16 October 2026, free, read on 20 November 2026; a consent screen blocked the page on 23 December 2026.',
            '[Firefox Add-ons listing](https://addons.mozilla.org/en-US/firefox/addon/nanobrowser-ai-web-agent/) — the Firefox listing from a publisher shown as Manas, read on 23 December 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Browser Use Review](/power-local-llm/browser-use-review) — an open-source Python library and CLI for browser agents.',
            '[BrowserOS Review](/power-local-llm/browseros-review) — an AI browser with a built-in assistant.',
            '[LastBrowser Review](/power-local-llm/lastbrowser-review) — a desktop browser with an AI sidebar.',
            '[Local Operator Review](/power-local-llm/local-operator-review) — a desktop agent app that runs code on your computer.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
    },
    de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-de.webp',
      title: 'Nanobrowser Rezension: Kostenloser Open-Source-KI-Browser-Agent für Chrome und Edge',
      seoTitle: 'Nanobrowser Rezension: Gratis-KI-Erweiterung für Chrome',
      intro:
        'Nanobrowser, manchmal auch Nano Browser geschrieben, ist eine kostenlose, quelloffene Browser-Erweiterung für Chrome und Edge, in der ein KI-Agent in einer Seitenleiste arbeitet: Sie beschreiben eine Aufgabe, und er liest Seiten, klickt, tippt und wechselt Tabs für Sie. Er nutzt das KI-Modell, das Sie anbinden, entweder einen Cloud-Anbieter oder ein lokales Modell über Ollama oder LM Studio. Diese Rezension beruht auf Website, Dokumentation, GitHub-Repository und Datenschutzerklärung des Projekts, gelesen am 23. Dezember 2026; PromptQuorum hat die Erweiterung nicht getestet.',
      metaDescription:
        'Nanobrowser ist eine kostenlose, quelloffene KI-Erweiterung für Chrome und Edge. Wohin Seitendaten gehen, Ask- und Auto-Modus, Ollama, Firefox; ungetestet.',
      twitterDescription:
        'Nanobrowser Rezension: ein kostenloser Open-Source-KI-Agent in der Seitenleiste von Chrome und Edge. Funktionen, Datenfluss und was PromptQuorum nicht überprüfen konnte.',
      audience:
        'Menschen, die einen KI-Agenten im eigenen Chrome oder Edge nutzen möchten, Nutzer von Ollama und LM Studio sowie Leser, die Browser-Agenten vergleichen',
      readTime: '7 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'Nanobrowser Rezension',
        'Nanobrowser Erweiterung',
        'Nanobrowser Ollama',
        'Nanobrowser Datenschutz',
        'Ist Nanobrowser sicher',
        'Nanobrowser Firefox',
        'Nanobrowser Alternativen',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 ist eine kostenlose Erweiterung unter Apache-2.0, die einen KI-Agenten in der Seitenleiste von Chrome oder Edge ausführt, mit Ihrem Cloud- oder lokalen Modell.** Laut Datenschutzseite gehen Seiteninhalte an Ihren Modellanbieter; lokale Modelle behalten sie auf Ihrem Rechner. PromptQuorum hat die Erweiterung nicht getestet.',
      quickAnswerTop: {
        de: {
          question: 'Ist Nanobrowser kostenlos, und kann es ein lokales Modell nutzen?',
          answer:
            'Laut Website und Dokumentation des Projekts, gelesen am 23. Dezember 2026, ist die Erweiterung kostenlos und braucht kein Konto; Sie zahlen nur Ihren Modellanbieter. Sie kann ein lokales Ollama- oder LM-Studio-Modell nutzen, das Modell muss aber Tool-Aufrufe unterstützen, und lokale Modelle eignen sich laut Dokumentation am besten für kurze, klare Aufgaben. PromptQuorum hat die Erweiterung nicht getestet.',
          bullets: [
            'Laut README Installation über den Chrome Web Store (die Website verlinkt auch Edge Add-ons); das README führt Firefox, Safari und andere Chromium-Browser als nicht unterstützt.',
            'Laut Dokumentation fragt der Ask-Modus (Standard) vor Absenden, Senden, Löschen oder Hochladen nach; der Auto-Modus nicht.',
            'Laut Dokumentation braucht die lokale Einrichtung OLLAMA_ORIGINS für Ollama oder CORS in LM Studio und einen Kontext von mindestens 16k Token.',
            'Laut Datenschutzseite sind anonyme Nutzungszähler standardmäßig aktiv und lassen sich in den Einstellungen abschalten.',
          ],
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
        { label: 'Grenzen und offene Fragen', anchor: 'who-should-not-use' },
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
            { type: 'one-sentence', text: 'Nanobrowser ist eine kostenlose, quelloffene Chrome- und Edge-Erweiterung, in der ein KI-Agent in Ihrem eigenen, angemeldeten Browser Seiten liest, klickt und tippt und dabei ein von Ihnen angebundenes Cloud- oder lokales Modell nutzt.' },
            { type: 'plain-terms', text: 'Laut Dokumentation geben Sie in der Seitenleiste eine Aufgabe ein, der Agent arbeitet Ihre offenen Tabs ab und fragt vor Absenden, Senden, Löschen oder Hochladen nach. Das Modell liest die Seiten, daher gehen Seiteninhalte an das Modell Ihrer Wahl.' },
          ],
          items: [
            'Pflege: Laut GitHub, gelesen am 23. Dezember 2026, wurde das Repository zuletzt am 4. Dezember 2026 aktualisiert, und die neueste Version 0.3.0 stammt vom 15. Oktober 2026; ein Hinweis auf ein veraltetes Projekt entfällt daher.',
            'Lizenz: Apache-2.0; laut Website und Dokumentation ist die Erweiterung kostenlos, und Sie bezahlen Ihren Modellanbieter direkt.',
            'Neuaufbau: Laut Changelog baute Version 0.3.0 die Erweiterung um einen einzigen Agenten neu auf und ersetzte damit den früheren Planner und Navigator.',
            'Modelle: Laut Dokumentation muss das Modell Tool-Aufrufe unterstützen; als Cloud-Optionen genannt sind unter anderem Anthropic, OpenAI, Google Gemini, AWS Bedrock, OpenRouter, xAI, DeepSeek und Mistral oder jeder OpenAI-kompatible Endpunkt.',
            'Browser: Das README führt Chrome und Edge als unterstützt und Firefox, Safari sowie andere Chromium-Browser als nicht unterstützt.',
            'Sicherheit: Die Berechtigungs-Dokumentation sagt, dass eine Webseite den Agenten dazu verleiten könnte, eine Adresse zu öffnen, die Ihre Daten woandershin trägt, und rät, seine Aktionen zu beobachten.',
          ],
          callouts: [
            { type: 'note', text: 'Diese Rezension beruht auf Website, Dokumentation, GitHub-Repository und Datenschutzerklärung des Projekts, gelesen am 23. Dezember 2026. PromptQuorum hat Nanobrowser weder installiert noch ausgeführt; Erfolgsquoten, Geschwindigkeit und Kosten pro Aufgabe wurden daher nicht bewertet. Ein Agent, der in Ihrem angemeldeten Browser klickt und tippt, kann Aktionen ausführen, die Sie nicht beabsichtigt haben. Dies sind allgemeine Informationen, keine Sicherheitsberatung.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Überblick',
          content: [
            '**Nanobrowser ist ein KI-Agent, der im eigenen, angemeldeten Browser arbeitet statt in einem separaten.** Laut README und Website beschreiben Sie eine Aufgabe in der Seitenleiste (geöffnet über das Symbol in der Symbolleiste oder mit Alt+Shift+N), und der Agent liest Seiten, klickt, tippt und wechselt zwischen Tabs; mehrere Aufgaben können in getrennten Tab-Gruppen laufen. Laut Schnellstart braucht er Chrome oder Edge 125 oder neuer.',
            'Das README führt Chrome und Edge als unterstützt und Firefox, Safari sowie andere Chromium-basierte Browser (Opera, Arc, Brave und weitere) als nicht unterstützt; Nanobrowser könne darin laufen, sei dort aber nicht getestet. Der Code liegt unter der Apache License 2.0 auf GitHub; das Repository wurde am 31. Dezember 2024 angelegt, zuletzt am 4. Dezember 2026 aktualisiert, und die neueste Version 0.3.0 stammt vom 15. Oktober 2026, die Entwicklung ist also aktiv.',
            'Laut Changelog baute Version 0.3.0 die Erweiterung um einen einzigen Agenten in der Seitenleiste neu auf, und Version 0.2.0 stellte die Modellaufrufe von LangChain auf das Vercel AI SDK um und entfernte die Anbieter Groq, Cerebras und Llama API.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'So bekommen Sie die Software',
          content: [
            '**Nanobrowser wird wie jede Browser-Erweiterung installiert: aus dem Chrome Web Store hinzufügen (ein Eintrag bei Edge Add-ons ist ebenfalls verlinkt) und dann ein Modell anbinden.** Ein Terminal ist nur nötig, wenn Sie ein lokales Modell nutzen oder aus dem Quellcode bauen.',
          ],
          columns: ['Weg', 'So bekommen Sie es'],
          rows: [
            { 'Weg': 'Chrome Web Store', 'So bekommen Sie es': '[Nanobrowser-Eintrag](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=de) (kostenlos)' },
            { 'Weg': 'Microsoft Edge', 'So bekommen Sie es': '[Eintrag bei Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { 'Weg': 'Website', 'So bekommen Sie es': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { 'Weg': 'Quellcode', 'So bekommen Sie es': '[GitHub](https://github.com/nanobrowser/nanobrowser) (Apache-2.0)' },
            { 'Weg': 'Datenschutzerklärung', 'So bekommen Sie es': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { 'Weg': 'Voraussetzung', 'So bekommen Sie es': '[Schnellstart](https://nanobrowser.ai/docs/quickstart): Chrome oder Edge 125+' },
            { 'Weg': 'Aus Quellcode bauen', 'So bekommen Sie es': 'Node.js 24 LTS und pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: 'Behandelte Version: 0.3.0, laut GitHub Releases am 15. Oktober 2026 veröffentlicht (gelesen am 23. Dezember 2026). Letztes Upstream-Update: ein Push am 4. Dezember 2026. Die Seite des Chrome Web Store zeigte am 23. Dezember 2026 eine Einwilligungsabfrage und ließ sich nicht lesen; am 20. November 2026 zeigte sie 0.3.0, aktualisiert am 16. Oktober 2026. Das GitHub-Release enthält nur nanobrowser-0.3.0.zip, ein entpacktes Paket für den Entwicklermodus.',
        },
        features: {
          id: 'features',
          title: 'Funktionen',
          content: [
            '**Alles Folgende sind Angaben des Projekts aus README oder Dokumentation; PromptQuorum hat nichts davon getestet.**',
          ],
          items: [
            '**Chat in der Seitenleiste mit parallelen Aufgaben.** Mehrere Aufgaben können in getrennten Tab-Gruppen laufen, mit Bild-, Datei- und Screenshot-Anhängen und Ergebnissen, die als CSV oder Markdown im Download-Ordner landen.',
            '**Ask- und Auto-Modus.** Der Ask-Modus (Standard) zeigt vor Absenden, Senden, Löschen oder Hochladen eine Freigabekarte; der Auto-Modus überspringt sie. Zahlungen, Passwörter, Codes und Zugriffsfreigaben bleiben laut Dokumentation immer bei Ihnen. Die Dokumentation ergänzt, dass der Agent nicht jeden solchen Schritt bemerken muss.',
            '**Regeln pro Website.** Jede Website lässt sich auf Allow, Ask oder Block setzen; eine Website-Regel hat Vorrang vor dem Modus und gilt für den exakten Host.',
            '**Modellwahl pro Chat.** Sie wählen Modell und Reasoning-Aufwand für jeden Chat, und eine Schaltfläche „Test models“ in den Einstellungen markiert Modelle ohne Tool-Aufrufe.',
            '**Bildverständnis, wenn das Modell es kann.** Mit einem Vision-Modell kann der Agent Screenshots aufnehmen und angehängte Bilder sehen; ohne eines liest er Seiten als Text.',
            '**Kurzbefehle, Sprache und Gedächtnis.** Gespeicherte Prompt-Kurzbefehle per Schrägstrich, ein Eintrag „Ask Nanobrowser about this“ im Kontextmenü für markierten Text, Spracheingabe über OpenAI oder Gemini, dauerhaftes Gedächtnis und automatisches Zusammenfassen langer Chats.',
            '**Anhänge.** Laut Fehlerbehebungs-Dokumentation lassen sich Bilder (PNG, JPEG, WebP, GIF) und Textdateien anhängen, höchstens 25 MB pro Datei; PDF- und Office-Dateien kann diese Version nicht lesen.',
            '**Chatverlauf mit Export.** Chats lassen sich als Markdown exportieren, und das README nennt Oberflächen auf Englisch, in vereinfachtem und in traditionellem Chinesisch. Der Changelog-Eintrag zu Version 0.1.13 (22. November 2025) nennt zusätzlich eine brasilianisch-portugiesische Oberfläche, die in der README-Liste nicht steht.',
            '**Element-IDs.** Laut README gibt eine Steuerungsschicht ohne KI-Modell jedem Seitenelement eine an dieses Element gebundene ID, führt echte Browser-Eingaben aus und prüft den Zustand vor dem Handeln, über Chromes Debugger-API und Puppeteer.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Datenschutz und Datenfluss',
          content: [
            '**Laut Datenschutzerklärung hat Nanobrowser kein Konto und keinen Nanobrowser-Server, der Chats oder Seiten empfängt: Ihre Nachrichten, angehängte Dateien, der Inhalt der Tabs, in denen der Agent arbeitet, und bei Vision-Modellen Screenshots gehen von Ihrem Browser an den Modellanbieter Ihrer Wahl.** Bei einem lokalen Ollama- oder LM-Studio-Modell bleiben diese Daten laut Erklärung auf Ihrem Rechner. Zudem werden laut Erklärung Werte in Passwort-, Karten- und Einmalcode-Feldern zurückgehalten, wenn sie erkannt werden (nicht jedes Feld muss erkannt werden), und Anmeldungen und Cookies bleiben im Browser.',
            'Weitere Datenflüsse nennen die Datenschutztexte. Spracheingabe sendet, wenn aktiviert, Audio an das gewählte Sprachmodell von OpenAI oder Google; Aufnahmen speichert Nanobrowser laut Erklärung nicht. Zwei Telemetrie-Schalter, beide standardmäßig an, senden einen anonymen Tageszähler und tägliche Nutzungssummen (Aufgabenzahlen, genutzte Werkzeuge, Fehlercodes) an PostHog in den USA, ein Jahr lang gespeichert; laut Erklärung enthalten sie nie Seiten, besuchte Websites, Nachrichten, Dateien oder Schlüssel, und beide lassen sich unter Einstellungen, Daten abschalten. Beim Deinstallieren öffnet sich eine optionale Umfrage als Google-Formular. Die Datenschutzseite ergänzt, dass die Website nanobrowser.ai Google Analytics nutzt, die Erweiterung dagegen nicht.',
            'Die Datenschutzseite listet die Chrome-Berechtigungen, die die Erweiterung immer braucht, darunter den Zugriff auf alle Websites und die Debugger-Berechtigung, und sagt, dass Chrome während der Arbeit des Agenten eine Leiste mit dem Text „\'Nanobrowser\' started debugging this browser“ zeigt. Die Berechtigungs-Dokumentation ergänzt, dass eine Seite den Agenten dazu verleiten könnte, eine Adresse zu öffnen, die Ihre Daten woandershin trägt, und dass eine Seite sehen kann, was der Agent tippt, bevor etwas gesendet wird; die Datenschutzseite sagt, dass Seiten öffnen und Tippen in keinem Modus nachfragen und dass kein Schutz gegen Prompt Injection perfekt ist. Die gelesenen Texte sind datiert auf den 13. Oktober 2026 (PRIVACY.md auf GitHub), den 18. Oktober 2026 (Berechtigungs-Dokumentation) und den 23. November 2026 (Datenschutzseite); PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          ],
          callouts: [
            { type: 'note', text: 'Dies sind Aussagen des Projekts selbst, keine Prüfergebnisse. Die Datenschutzseite rät selbst, mit bekannten Websites zu beginnen, ein separates Chrome-Profil zu nutzen, den Ask-Modus eingeschaltet zu lassen und wichtige Seiten wie E-Mail oder Banking auf Ask oder Block zu setzen. Das Automatisieren einer Website kann gegen deren Nutzungsbedingungen verstoßen; prüfen Sie diese, bevor Sie einen Agenten auf eine Seite ansetzen. Dies sind allgemeine Informationen, keine Sicherheits- oder Rechtsberatung.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Preise und Lizenz',
          content: [
            '**Die Erweiterung ist unter der Apache License 2.0 kostenlos; Sie bezahlen Ihren Modellanbieter für das, was Sie nutzen.** Laut Modell-Dokumentation kosten lange Aufgaben und textlastige Seiten mehr, und laut Dokumentation zu lokalen Modellen kostet ein lokales Modell im Betrieb nichts.',
            'Die Website zeigt weder Registrierung noch Abonnement noch Bezahlstufe, und der Chrome-Web-Store-Eintrag zeigte bei der Lektüre am 20. November 2026 ebenfalls keine. API-Schlüssel werden laut Dokumentation im Browser gespeichert und nur an den jeweiligen Anbieter gesendet.',
          ],
          columns: ['Posten', 'Kosten', 'Hinweise'],
          rows: [
            { 'Posten': 'Erweiterung', 'Kosten': 'Kostenlos', 'Hinweise': 'Apache-2.0, kein Konto' },
            { 'Posten': 'Cloud-Modell', 'Kosten': 'Anbieter-Tarif', 'Hinweise': 'Abrechnung durch Anbieter' },
            { 'Posten': 'Lokales Modell', 'Kosten': 'Gratis im Betrieb', 'Hinweise': 'Ihre Hardware, 16k Kontext+' },
          ],
          note: 'Die Kosten hängen vom Anbieter und der Aufgabe ab. PromptQuorum hat die Kosten pro Aufgabe nicht gemessen.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen geeignet',
          items: [
            'Menschen, die einen KI-Agenten in ihrem angemeldeten Chrome oder Edge wollen, mit sichtbarem Freigabeschritt vor heiklen Aktionen.',
            'Nutzer von Ollama oder LM Studio, die einen Browser-Agenten mit lokalem Modell ausprobieren möchten und hinnehmen, dass die Dokumentation zu kurzen, klaren Aufgaben rät.',
            'Entwickler, die eine Apache-2.0-Codebasis wollen, die sie mit Node.js 24 LTS und pnpm 10 selbst bauen können.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Grenzen und offene Fragen',
          content: [
            '**Nanobrowser passt schlecht, wenn Seiteninhalte nicht an ein Modell eines Dritten gelangen dürfen oder wenn eine übersehene Aktion Geld oder Daten kosten könnte.** Mehrere Punkte bleiben offen.',
          ],
          items: [
            'Nicht geeignet: Aufgaben, bei denen ein unbemerkter Klick Schaden anrichtet; laut Dokumentation können Schaltflächen nur mit Symbol, automatisch speichernde Schalter und Drag-and-drop-Aktionen übersehen werden und dann ohne Freigabe laufen, auch im Ask-Modus.',
            'Nicht geeignet: Firefox, Safari oder andere Chromium-Browser, die das README als nicht unterstützt und ungetestet führt.',
            'Nicht geeignet: Seiten, die der Agent nicht lesen oder bedienen kann; die Fehlerbehebungs-Dokumentation nennt chrome://- und edge://-Seiten, Seiten anderer Erweiterungen, den Chrome Web Store und Edge Add-ons, file:-Adressen und PDFs im PDF-Viewer des Browsers.',
            'Offene Frage: Erfolgsquoten, Geschwindigkeit und Kosten pro Aufgabe; die Quellen nennen keinen Benchmark, und PromptQuorum hat keinen durchgeführt.',
            'Offene Frage: wie gut lokale Modelle den Agenten steuern; README und Dokumentation nennen Qwen3.8 27B als empfohlenes lokales Modell und verlangen einen Kontext von mindestens 16k Token, geben aber keine Qualitätswerte an.',
            'Offene Frage: die juristische Person hinter dem Projekt; die Datenschutztexte nennen nur „das Nanobrowser-Team“ mit Kontaktadressen, aber keinen Firmennamen, keine Anschrift und kein Land.',
            'Offene Frage: ob die Datenschutzaussagen in der Praxis zutreffen; PromptQuorum fand kein unabhängiges Audit.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativen',
          content: [
            '**Nanobrowser ist eine Browser-Erweiterung; die Alternativen im selben Verzeichnissegment sind eine Python-Bibliothek, ganze KI-Browser und ein Desktop-Agent.** Die Zeilen geben wieder, was die jeweils verlinkte PromptQuorum-Rezension über das Tool sagt; diese Seiten nennen ihre eigenen Quellen und Lesedaten. PromptQuorum hat die Tools nicht praktisch verglichen.',
          ],
          columns: ['Tool', 'Laut Rezension'],
          rows: [
            { 'Tool': 'Nanobrowser', 'Laut Rezension': 'Chrome- und Edge-Erweiterung; Apache-2.0; Cloud- oder lokale Modelle' },
            { 'Tool': '[Browser Use](/de/power-local-llm/browser-use-review)', 'Laut Rezension': 'Python-Bibliothek und CLI für Browser-Agenten; MIT; optional kostenpflichtige Cloud' },
            { 'Tool': '[BrowserOS](/de/power-local-llm/browseros-review)', 'Laut Rezension': 'KI-Browser (Chromium-Fork) für Mac, Windows und Linux; AGPL-3.0' },
            { 'Tool': '[LastBrowser](/de/power-local-llm/lastbrowser-review)', 'Laut Rezension': 'Windows-Browser (Linux-Vorschau) mit KI-Leiste Sidekick' },
            { 'Tool': '[Local Operator](/de/power-local-llm/local-operator-review)', 'Laut Rezension': 'Desktop-Agent-App, die Code auf Ihrem Rechner schreibt und ausführt' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'Ist Nanobrowser sicher?',
              a: 'PromptQuorum hat Nanobrowser nicht getestet und kann die Sicherheit nicht bewerten. Laut Datenschutzseite (aktualisiert am 23. November 2026) empfängt kein Nanobrowser-Server Chats oder Seiten, Seiteninhalte gehen an den Modellanbieter Ihrer Wahl, und kein Schutz gegen Prompt Injection ist perfekt. Die Seite rät, mit bekannten Websites zu beginnen, ein separates Chrome-Profil zu nutzen und den Ask-Modus eingeschaltet zu lassen. Zudem führt sie den Zugriff auf alle Websites unter den Berechtigungen auf, die die Erweiterung immer braucht.',
            },
            {
              q: 'Funktioniert Nanobrowser in Firefox oder Brave?',
              a: 'Das README führt nur Chrome und Edge als unterstützt und Firefox, Safari sowie andere Chromium-basierte Browser wie Opera, Arc und Brave als nicht unterstützt; Nanobrowser könne darin laufen, sei dort aber nicht getestet. Ein Eintrag bei Firefox Add-ons namens Nanobrowser:AI Web Agent von einem als Manas angezeigten Herausgeber existiert (Version 0.4.1, 90 Nutzer, zuletzt aktualisiert am 29. Juli 2026, gelesen am 23. Dezember 2026), doch README und gelesene Dokumentationsseiten verlinken ihn nicht, daher kann PromptQuorum nicht sagen, ob das Projekt dahintersteht. PromptQuorum hat nichts davon ausprobiert.',
            },
            {
              q: 'Wie verbinde ich Ollama oder LM Studio?',
              a: 'Laut Dokumentation setzen Sie OLLAMA_ORIGINS auf chrome-extension://* und starten Ollama neu, tragen dann http://localhost:11434 als Serveradresse ein und klicken auf „Test models“. LM Studio braucht „Enable CORS“ in den Developer-Einstellungen, mit dem Server auf Port 1234. Laden Sie das Modell mit einem Kontext von mindestens 16k Token.',
            },
            {
              q: 'Welches lokale Modell empfiehlt Nanobrowser?',
              a: 'README und Dokumentation zu lokalen Modellen nennen Qwen3.8 27B als das Modell, das sie derzeit empfehlen und das auch Bilder lesen kann, und sagen, lokale Modelle eigneten sich am besten für einfache, klare Aufgaben. Das Modell muss Tool-Aufrufe unterstützen. PromptQuorum hat es nicht ausgeführt und kann daher nicht sagen, wie gut es abschneidet.',
            },
            {
              q: 'Kann der Agent handeln, ohne zu fragen?',
              a: 'Im Auto-Modus sendet, löscht und lädt er ohne Nachfrage hoch, doch Zahlungen, Passwörter, Kartennummern, Einmalcodes und Zugriffsfreigaben bleiben bei Ihnen. Die Dokumentation ergänzt, dass der Agent nicht jeden solchen Schritt bemerken muss. Eine Website-Regel auf Ask erzwingt auch im Auto-Modus eine Nachfrage, und Block hindert den Agenten daran, die Seite zu öffnen. Die Dokumentation nennt außerdem, dass der Agent manche Änderungen übersehen kann, etwa Schaltflächen nur mit Symbol, und sie dann ohne Nachfrage ausführt.',
            },
            {
              q: 'Welche Seiten kann der Agent nicht nutzen?',
              a: 'Laut Fehlerbehebungs-Dokumentation kann der Agent chrome://- und edge://-Seiten, Seiten anderer Erweiterungen, den Chrome Web Store und Edge Add-ons, file:-Adressen, im PDF-Viewer des Browsers geöffnete PDFs und auf Block gesetzte Websites weder lesen noch bedienen. PDF- und Office-Dateien lassen sich in dieser Version zudem nicht anhängen.',
            },
            {
              q: 'Was änderte sich in Version 0.3.0?',
              a: 'Laut Changelog baute Version 0.3.0 die Erweiterung um einen einzelnen Agenten neu auf, der den früheren Planner und Navigator ersetzt, und nennt Ask- und Auto-Modus, Website-Regeln, Anhänge, gespeicherte Prompts und Spracheingabe. Laut README hat jedes Seitenelement eine an dieses Element gebundene ID, sodass eine veraltete ID fehlschlägt, statt auf ein anderes Element zu zeigen.',
            },
            {
              q: 'Können mit einem lokalen Modell mehrere Aufgaben gleichzeitig laufen?',
              a: 'Sie können in getrennten Tab-Gruppen starten, doch laut Dokumentation verarbeitet jeder Ollama- oder LM-Studio-Server jeweils eine Anfrage, lokale Aufgaben bilden also eine Warteschlange; über den OpenAI-kompatiblen Anbieter eingebundene Server wie llama.cpp oder vLLM stellen nicht in eine Warteschlange, daher gilt bei einem Server mit einer Anfrage zur Zeit: eine Aufgabe nach der anderen.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: [
            '**Nanobrowser lohnt einen Versuch, wenn Sie einen quelloffenen KI-Agenten in Chrome oder Edge wollen, mit Freigabeschritten und der Option auf ein lokales Modell, und akzeptieren, dass hier nichts getestet wurde.**',
            'Er steht unter Apache-2.0, wird aktiv entwickelt (letzter Push am 4. Dezember 2026, Version 0.3.0 am 15. Oktober 2026) und ist bis auf die Kosten Ihres Modellanbieters kostenlos. Die Abstriche: Seiteninhalte gehen an den gewählten Modellanbieter, laut Dokumentation können manche Aktionen übersehen werden und ohne Freigabe laufen, lokale Modelle eignen sich am besten für einfache Aufgaben, und Erfolgsquoten und Geschwindigkeit stützen sich auf keine Daten, die PromptQuorum prüfen konnte. PromptQuorum hat ihn nicht getestet; beginnen Sie mit einem separaten Browserprofil und risikoarmen Aufgaben.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Nanobrowser-Website](https://nanobrowser.ai) — Produktbeschreibung und Installationslinks, gelesen am 23. Dezember 2026.',
            '[Schnellstart](https://nanobrowser.ai/docs/quickstart) — Installationsschritte, Voraussetzung Chrome oder Edge 125 und Browser-Unterstützung, aktualisiert am 18. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Dokumentation zu Modellen](https://nanobrowser.ai/docs/models) — Anbieter, Tool-Aufrufe und Preise, aktualisiert am 18. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Dokumentation zu lokalen Modellen](https://nanobrowser.ai/docs/local-models) — Einrichtung von Ollama und LM Studio sowie empfohlenes Modell, aktualisiert am 18. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Dokumentation zu Berechtigungen](https://nanobrowser.ai/docs/permissions) — Ask- und Auto-Modus, Website-Regeln und Warnungen, aktualisiert am 18. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Dokumentation zur Fehlerbehebung](https://nanobrowser.ai/docs/troubleshooting) — Seiten, die der Agent nicht nutzen kann, Anhänge und nicht unterstützte Browser, aktualisiert am 18. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Datenschutzseite](https://nanobrowser.ai/docs/privacy) — Datenflüsse, Telemetrie, Chrome-Berechtigungen und Website-Analytics, aktualisiert am 23. November 2026, gelesen am 23. Dezember 2026.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — Datenschutzerklärung auf GitHub, zuletzt aktualisiert am 13. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Changelog](https://nanobrowser.ai/changelog) — Versionen 0.1.0 bis 0.3.0, gelesen am 23. Dezember 2026.',
            '[GitHub-Repository und README](https://github.com/nanobrowser/nanobrowser) — Lizenz, Installationsschritte, Browser-Unterstützung und letzter Push, gelesen am 23. Dezember 2026.',
            '[Release 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — neuestes Release, veröffentlicht am 15. Oktober 2026, gelesen am 23. Dezember 2026.',
            '[Chrome-Web-Store-Eintrag](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=de) — Version 0.3.0, aktualisiert am 16. Oktober 2026, kostenlos, gelesen am 20. November 2026; am 23. Dezember 2026 blockierte eine Einwilligungsabfrage die Seite.',
            '[Eintrag bei Firefox Add-ons](https://addons.mozilla.org/de/firefox/addon/nanobrowser-ai-web-agent/) — der Firefox-Eintrag eines als Manas angezeigten Herausgebers, gelesen am 23. Dezember 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Browser Use Rezension](/de/power-local-llm/browser-use-review) — eine quelloffene Python-Bibliothek und CLI für Browser-Agenten.',
            '[BrowserOS Rezension](/de/power-local-llm/browseros-review) — ein KI-Browser mit eingebautem Assistenten.',
            '[LastBrowser Rezension](/de/power-local-llm/lastbrowser-review) — ein Desktop-Browser mit KI-Seitenleiste.',
            '[Local Operator Rezension](/de/power-local-llm/local-operator-review) — eine Desktop-Agent-App, die Code auf Ihrem Rechner ausführt.',
            '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
          ],
        },
      },
    },
    es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-es.webp',
      title: 'Reseña de Nanobrowser: agente de IA de código abierto y gratuito para Chrome y Edge',
      seoTitle: 'Reseña de Nanobrowser: extensión de IA gratis para Chrome',
      intro:
        'Nanobrowser, a veces escrito Nano Browser, es una extensión de navegador gratuita y de código abierto para Chrome y Edge en la que un agente de IA trabaja en un panel lateral: describes una tarea y él lee páginas, hace clic, escribe y cambia de pestaña por ti. Usa el modelo de IA que conectes, ya sea un proveedor en la nube o un modelo local mediante Ollama o LM Studio. Esta reseña se basa en el sitio web, la documentación, el repositorio de GitHub y la política de privacidad del proyecto, leídos el 23 de diciembre de 2026; PromptQuorum no ha probado la extensión.',
      metaDescription:
        'Nanobrowser es una extensión de IA gratuita y de código abierto para Chrome y Edge. Adónde van los datos, modos Ask y Auto, Ollama, Firefox; sin probar.',
      twitterDescription:
        'Reseña de Nanobrowser: un agente de IA gratuito y de código abierto en el panel lateral de Chrome y Edge. Qué hace, adónde van los datos y qué no pudo comprobar PromptQuorum.',
      audience:
        'Personas que quieren un agente de IA dentro de su propio Chrome o Edge, usuarios de Ollama y LM Studio, y lectores que comparan agentes de navegador',
      readTime: '7 min de lectura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'reseña de Nanobrowser',
        'extensión Nanobrowser',
        'Nanobrowser Ollama',
        'privacidad de Nanobrowser',
        'Nanobrowser es seguro',
        'Nanobrowser Firefox',
        'alternativas a Nanobrowser',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 es una extensión gratuita (Apache-2.0) que ejecuta un agente de IA en el panel lateral de Chrome o Edge con tu modelo.** Según su página de privacidad, el contenido va a tu proveedor; un modelo local lo guarda en tu equipo. PromptQuorum no la probó.',
      quickAnswerTop: {
        es: {
          question: '¿Nanobrowser es gratis y puede usar un modelo local?',
          answer:
            'Según el sitio web y la documentación del proyecto, leídos el 23 de diciembre de 2026, la extensión es gratuita, no requiere cuenta y solo pagas a tu proveedor de modelos. Puede usar un modelo local de Ollama o LM Studio, pero el modelo debe admitir llamadas a herramientas, y la documentación dice que los modelos locales rinden mejor en tareas cortas y claras. PromptQuorum no la ha probado.',
          bullets: [
            'Según el README, se instala desde Chrome Web Store (el sitio web enlaza también Edge Add-ons); el README indica que Firefox, Safari y otros navegadores Chromium no son compatibles.',
            'Según la documentación, el modo Ask (el predeterminado) pregunta antes de enviar, borrar o subir; el modo Auto no.',
            'Según la documentación, la configuración local necesita OLLAMA_ORIGINS en Ollama o CORS en LM Studio, y un contexto de al menos 16k tokens.',
            'Según la página de privacidad, los recuentos de uso anónimos están activados por defecto y se pueden desactivar en Ajustes.',
          ],
        },
      },
      toc: [
        { label: 'Resumen', anchor: 'tldr' },
        { label: 'Visión general', anchor: 'overview' },
        { label: 'Cómo conseguirlo', anchor: 'get-it' },
        { label: 'Funciones', anchor: 'features' },
        { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
        { label: 'Precio y licencia', anchor: 'pricing' },
        { label: 'Para quién es', anchor: 'who-should-use' },
        { label: 'Límites y preguntas abiertas', anchor: 'who-should-not-use' },
        { label: 'Alternativas', anchor: 'alternatives' },
        { label: 'Preguntas frecuentes', anchor: 'faq' },
        { label: 'Veredicto', anchor: 'verdict' },
        { label: 'Fuentes', anchor: 'sources' },
        { label: 'Lecturas relacionadas', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Resumen',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Nanobrowser es una extensión gratuita y de código abierto para Chrome y Edge en la que un agente de IA lee páginas, hace clic y escribe en tu propio navegador con la sesión iniciada, con un modelo en la nube o local que tú conectas.' },
            { type: 'plain-terms', text: 'Según su documentación, escribes una tarea en el panel lateral, el agente recorre tus pestañas abiertas y pregunta antes de enviar, borrar o subir. El modelo lee las páginas, así que el contenido va al modelo que elijas.' },
          ],
          items: [
            'Mantenimiento: según GitHub, leído el 23 de diciembre de 2026, el repositorio recibió su último push el 4 de diciembre de 2026 y la última versión, la 0.3.0, es del 15 de octubre de 2026, por lo que no corresponde ninguna advertencia de proyecto inactivo.',
            'Licencia: Apache-2.0; según el sitio web y la documentación, la extensión es gratuita y pagas directamente a tu proveedor de modelos.',
            'Rediseño: según el registro de cambios, la versión 0.3.0 reconstruyó la extensión en torno a un único agente, en lugar del planificador y el navegador anteriores.',
            'Modelos: la documentación dice que el modelo debe admitir llamadas a herramientas; entre las opciones en la nube figuran Anthropic, OpenAI, Google Gemini, AWS Bedrock, OpenRouter, xAI, DeepSeek y Mistral, o cualquier endpoint compatible con OpenAI.',
            'Navegadores: el README indica que Chrome y Edge son compatibles y que Firefox, Safari y otros navegadores Chromium no lo son.',
            'Seguridad: la documentación de permisos dice que una página web podría engañar al agente para que abra una dirección que lleve tus datos a otro sitio, y aconseja vigilar sus acciones.',
          ],
          callouts: [
            { type: 'note', text: 'Esta reseña se basa en el sitio web, la documentación, el repositorio de GitHub y la política de privacidad del proyecto, leídos el 23 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Nanobrowser, así que no se evalúan las tasas de éxito, la velocidad ni el coste por tarea. Un agente que hace clic y escribe en tu navegador con la sesión iniciada puede realizar acciones que no pretendías. Es información general, no asesoramiento de seguridad.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Visión general',
          content: [
            '**Nanobrowser es un agente de IA que trabaja dentro de tu propio navegador con la sesión iniciada, en lugar de en uno aparte.** Según el README y el sitio web, describes una tarea en el panel lateral (se abre desde el icono de la barra de herramientas o con Alt+Shift+N) y el agente lee páginas, hace clic, escribe y se mueve entre pestañas; varias tareas pueden ejecutarse en grupos de pestañas distintos. La guía de inicio rápido dice que necesita Chrome o Edge 125 o posterior.',
            'El README indica que Chrome y Edge son compatibles y que Firefox, Safari y otros navegadores basados en Chromium (Opera, Arc, Brave y más) no lo son, y añade que Nanobrowser podría funcionar en ellos pero no están probados. El código está en GitHub con la licencia Apache 2.0; el repositorio se creó el 31 de diciembre de 2024, recibió su último push el 4 de diciembre de 2026 y la última versión, la 0.3.0, es del 15 de octubre de 2026, así que el desarrollo está activo.',
            'El registro de cambios dice que la versión 0.3.0 reconstruyó la extensión en torno a un solo agente en el panel lateral, y que la versión 0.2.0 pasó las llamadas a modelos de LangChain al Vercel AI SDK y eliminó los proveedores Groq, Cerebras y Llama API.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Nanobrowser se instala como cualquier extensión de navegador: añádela desde Chrome Web Store (también hay un enlace a Edge Add-ons) y conecta un modelo.** No hace falta terminal salvo que uses un modelo local o compiles desde el código fuente.',
          ],
          columns: ['Vía', 'Cómo conseguirlo'],
          rows: [
            { 'Vía': 'Chrome Web Store', 'Cómo conseguirlo': '[Ficha de Nanobrowser](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=es) (gratis)' },
            { 'Vía': 'Microsoft Edge', 'Cómo conseguirlo': '[Ficha en Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { 'Vía': 'Sitio web', 'Cómo conseguirlo': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { 'Vía': 'Código fuente', 'Cómo conseguirlo': '[GitHub](https://github.com/nanobrowser/nanobrowser) (Apache-2.0)' },
            { 'Vía': 'Política de privacidad', 'Cómo conseguirlo': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { 'Vía': 'Requisitos', 'Cómo conseguirlo': '[Inicio rápido](https://nanobrowser.ai/docs/quickstart): Chrome o Edge 125+' },
            { 'Vía': 'Compilar desde el código', 'Cómo conseguirlo': 'Node.js 24 LTS y pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: 'Versión tratada: 0.3.0, publicada el 15 de octubre de 2026 según GitHub Releases (leído el 23 de diciembre de 2026). Última actualización upstream: un push el 4 de diciembre de 2026. La página de Chrome Web Store mostró una pantalla de consentimiento el 23 de diciembre de 2026 y no se pudo leer; el 20 de noviembre de 2026 mostraba la 0.3.0, actualizada el 16 de octubre de 2026. La versión de GitHub solo incluye nanobrowser-0.3.0.zip, una compilación sin empaquetar para el modo desarrollador.',
        },
        features: {
          id: 'features',
          title: 'Funciones',
          content: [
            '**Todo lo siguiente son afirmaciones del proyecto tomadas del README o de la documentación; PromptQuorum no ha probado nada de ello.**',
          ],
          items: [
            '**Chat en el panel lateral con tareas en paralelo.** Varias tareas pueden ejecutarse en grupos de pestañas distintos, con adjuntos de imágenes, archivos y capturas, y resultados guardados en Descargas como CSV o Markdown.',
            '**Modos Ask y Auto.** El modo Ask (el predeterminado) muestra una tarjeta de aprobación antes de enviar, borrar o subir; el modo Auto la omite. Los pagos, las contraseñas, los códigos y las concesiones de acceso siempre te los deja a ti, según la documentación. La documentación añade que el agente puede no detectar todos esos pasos.',
            '**Reglas por sitio.** Cada sitio puede ponerse en Allow, Ask o Block; una regla de sitio prevalece sobre el modo y coincide con el host exacto.',
            '**Elección de modelo por chat.** Eliges el modelo y el esfuerzo de razonamiento en cada chat, y un botón Test models en Ajustes marca los modelos sin llamadas a herramientas.',
            '**Visión si el modelo la admite.** Con un modelo de visión, el agente puede hacer capturas y ver imágenes adjuntas; sin él, lee las páginas como texto.',
            '**Atajos, voz y memoria.** Atajos de prompts guardados con una barra, una entrada Ask Nanobrowser about this en el menú contextual para el texto seleccionado, entrada de voz mediante OpenAI o Gemini, memoria persistente y resumen automático de chats largos.',
            '**Adjuntos.** Según la documentación de solución de problemas, se pueden adjuntar imágenes PNG, JPEG, WebP y GIF y archivos de texto, de 25 MB como máximo por archivo; los archivos PDF y Office no se pueden leer en esta versión.',
            '**Historial de chat con exportación.** Los chats se pueden exportar a Markdown, y el README enumera interfaces en inglés, chino simplificado y chino tradicional. La entrada del changelog de la versión 0.1.13 (22 de noviembre de 2025) indica que se añadió una interfaz en portugués de Brasil, algo que la lista del README no recoge.',
            '**ID de elementos.** El README dice que una capa de control sin modelo de IA asigna a cada elemento de la página un ID ligado a ese elemento, realiza entradas reales del navegador y comprueba el estado antes de actuar, mediante la API de depuración de Chrome y Puppeteer.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacidad y flujo de datos',
          content: [
            '**Según su política de privacidad, Nanobrowser no tiene cuenta ni un servidor de Nanobrowser que reciba chats o páginas: tus mensajes, los archivos adjuntos, el contenido de las pestañas en las que trabaja el agente y, con modelos de visión, las capturas van de tu navegador al proveedor de modelos que elijas.** Con un modelo local de Ollama o LM Studio, la política dice que esos datos se quedan en tu equipo. Añade que los valores de los campos de contraseña, tarjeta y código de un solo uso se omiten cuando se reconocen (puede que no reconozca todos) y que los inicios de sesión y las cookies permanecen en el navegador.',
            'Otros flujos proceden de los textos de privacidad. La entrada de voz, si se activa, envía audio al modelo de voz de OpenAI o Google elegido, y la política dice que Nanobrowser no conserva las grabaciones. Dos interruptores de telemetría, ambos activados por defecto, envían un recuento diario anónimo y totales diarios de uso (número de tareas, herramientas usadas, códigos de error) a PostHog en Estados Unidos, conservados durante un año; la política dice que nunca incluyen páginas, sitios visitados, mensajes, archivos ni claves, y ambos se pueden desactivar en Ajustes, Datos. Al desinstalar se abre una encuesta opcional de Google Forms. La página de privacidad añade que el sitio web nanobrowser.ai usa Google Analytics y que la extensión no.',
            'La página de privacidad enumera los permisos de Chrome que la extensión necesita siempre, entre ellos el acceso a todos los sitios y el permiso de depuración, y dice que Chrome muestra una barra con el texto "\'Nanobrowser\' started debugging this browser" mientras el agente trabaja. La documentación de permisos añade que una página podría engañar al agente para que abra una dirección que lleve tus datos a otro sitio y que una página puede ver lo que el agente escribe antes de que se envíe nada; la página de privacidad dice que abrir páginas y escribir no piden confirmación en ningún modo y que ninguna protección contra la inyección de prompts es perfecta. Los textos leídos son del 13 de octubre de 2026 (PRIVACY.md en GitHub), del 18 de octubre de 2026 (documentación de permisos) y del 23 de noviembre de 2026 (página de privacidad); PromptQuorum no ha inspeccionado el tráfico de red.',
          ],
          callouts: [
            { type: 'note', text: 'Son afirmaciones del propio proyecto, no resultados de una auditoría. La propia página de privacidad aconseja empezar con sitios que conozcas, usar un perfil de Chrome aparte, mantener el modo Ask activado y poner los sitios importantes, como el correo o la banca, en Ask o Block. Automatizar un sitio web puede infringir sus condiciones de servicio, así que revísalas antes de dirigir un agente a un sitio. Es información general, no asesoramiento de seguridad ni jurídico.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Precio y licencia',
          content: [
            '**La extensión es gratuita con la licencia Apache 2.0; pagas a tu proveedor de modelos por lo que uses.** La documentación de modelos dice que las tareas largas y las páginas con mucho texto cuestan más, y la de modelos locales dice que ejecutar un modelo local no cuesta nada.',
            'El sitio web no muestra registro, suscripción ni nivel de pago, y la ficha de Chrome Web Store tampoco los mostraba al leerla el 20 de noviembre de 2026. Las claves de API se guardan en el navegador y solo se envían a su propio proveedor, según la documentación.',
          ],
          columns: ['Concepto', 'Coste', 'Notas'],
          rows: [
            { 'Concepto': 'Extensión', 'Coste': 'Gratis', 'Notas': 'Apache-2.0, sin cuenta' },
            { 'Concepto': 'Modelo en la nube', 'Coste': 'Tarifa del proveedor', 'Notas': 'Lo factura tu proveedor' },
            { 'Concepto': 'Modelo local', 'Coste': 'Gratis de ejecutar', 'Notas': 'Tu hardware, contexto 16k+' },
          ],
          note: 'Los costes dependen del proveedor y de la tarea. PromptQuorum no midió el coste por tarea.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            'Personas que quieren un agente de IA dentro de su Chrome o Edge con la sesión iniciada, con un paso de aprobación visible antes de las acciones sensibles.',
            'Usuarios de Ollama o LM Studio que quieren probar un agente de navegador con un modelo local y aceptan que la documentación aconseje tareas cortas y claras.',
            'Desarrolladores que quieren una base de código Apache-2.0 que puedan compilar desde el código fuente con Node.js 24 LTS y pnpm 10.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Límites y preguntas abiertas',
          content: [
            '**Nanobrowser encaja mal si el contenido de las páginas no debe llegar a un modelo de terceros o si una acción pasada por alto podría costar dinero o datos.** Varios puntos siguen abiertos.',
          ],
          items: [
            'No encaja: tareas en las que un clic inadvertido causa daño; la documentación dice que los botones solo con icono, los interruptores de guardado automático y las acciones de arrastrar y soltar pueden pasarse por alto y ejecutarse sin aprobación, incluso en el modo Ask.',
            'No encaja: Firefox, Safari u otros navegadores Chromium, que el README indica como no compatibles y no probados.',
            'No encaja: páginas que el agente no puede leer ni manejar, que la documentación de solución de problemas enumera como páginas chrome:// y edge://, páginas de otras extensiones, Chrome Web Store y Edge Add-ons, direcciones file: y PDF en el visor de PDF del navegador.',
            'Pregunta abierta: tasas de éxito, velocidad y coste por tarea; las fuentes no dan ningún benchmark y PromptQuorum no ejecutó ninguno.',
            'Pregunta abierta: qué tal manejan el agente los modelos locales; el README y la documentación nombran Qwen3.8 27B como el modelo local recomendado y piden un contexto de al menos 16k tokens, pero no dan cifras de calidad.',
            'Pregunta abierta: la entidad jurídica detrás del proyecto; los textos de privacidad nombran solo a "el equipo de Nanobrowser" con direcciones de contacto, y no dan nombre de empresa, dirección ni país.',
            'Pregunta abierta: si las afirmaciones de privacidad se cumplen en la práctica; PromptQuorum no encontró ninguna auditoría independiente.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativas',
          content: [
            '**Nanobrowser es una extensión de navegador; las alternativas del mismo segmento del directorio son una biblioteca de Python, navegadores de IA completos y un agente de escritorio.** Las filas repiten lo que dice la página de reseña de PromptQuorum enlazada sobre cada herramienta, y esas páginas citan sus propias fuentes y fechas de lectura. PromptQuorum no ha comparado las herramientas en la práctica.',
          ],
          columns: ['Herramienta', 'Según su reseña'],
          rows: [
            { 'Herramienta': 'Nanobrowser', 'Según su reseña': 'Extensión de Chrome y Edge; Apache-2.0; modelos en la nube o locales' },
            { 'Herramienta': '[Browser Use](/es/power-local-llm/browser-use-review)', 'Según su reseña': 'Biblioteca de Python y CLI para programar un agente de navegador; MIT; nube de pago opcional' },
            { 'Herramienta': '[BrowserOS](/es/power-local-llm/browseros-review)', 'Según su reseña': 'Navegador de IA (fork de Chromium) para Mac, Windows y Linux; AGPL-3.0' },
            { 'Herramienta': '[LastBrowser](/es/power-local-llm/lastbrowser-review)', 'Según su reseña': 'Navegador para Windows (Linux en vista previa) y Sidekick IA' },
            { 'Herramienta': '[Local Operator](/es/power-local-llm/local-operator-review)', 'Según su reseña': 'App de agente de escritorio que escribe y ejecuta código en tu equipo' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Es seguro usar Nanobrowser?',
              a: 'PromptQuorum no ha probado Nanobrowser y no puede valorar su seguridad. Según su página de privacidad (actualizada el 23 de noviembre de 2026), ningún servidor de Nanobrowser recibe chats o páginas, el contenido de las páginas va al proveedor de modelos que elijas y ninguna protección contra la inyección de prompts es perfecta. La página aconseja empezar con sitios que conozcas, usar un perfil de Chrome aparte y mantener el modo Ask activado. También enumera el acceso a todos los sitios entre los permisos que la extensión necesita siempre.',
            },
            {
              q: '¿Funciona Nanobrowser en Firefox o Brave?',
              a: 'El README indica solo Chrome y Edge como compatibles y Firefox, Safari y otros navegadores basados en Chromium, como Opera, Arc y Brave, como no compatibles; dice que Nanobrowser podría funcionar en ellos pero no están probados. Existe una ficha de Firefox Add-ons llamada Nanobrowser:AI Web Agent de un editor que aparece como Manas (versión 0.4.1, 90 usuarios, última actualización el 29 de julio de 2026 al leerla el 23 de diciembre de 2026), pero el README y las páginas de documentación leídas no la enlazan, así que PromptQuorum no puede decir si el proyecto está detrás. PromptQuorum no ha probado ninguna de estas opciones.',
            },
            {
              q: '¿Cómo conecto Ollama o LM Studio?',
              a: 'Según la documentación, define OLLAMA_ORIGINS como chrome-extension://* y reinicia Ollama; después introduce http://localhost:11434 como dirección del servidor y pulsa Test models. LM Studio necesita Enable CORS en sus ajustes de Developer, con el servidor en el puerto 1234. Carga el modelo con un contexto de al menos 16k tokens.',
            },
            {
              q: '¿Qué modelo local recomienda Nanobrowser?',
              a: 'El README y la documentación de modelos locales nombran Qwen3.8 27B como el modelo que recomiendan actualmente, que además puede leer imágenes, y dicen que los modelos locales rinden mejor en tareas sencillas y claras. El modelo debe admitir llamadas a herramientas. PromptQuorum no lo ha ejecutado, así que no puede decir cómo rinde.',
            },
            {
              q: '¿Puede el agente actuar sin preguntarme?',
              a: 'En el modo Auto envía, borra y sube sin preguntar, pero los pagos, las contraseñas, los números de tarjeta, los códigos de un solo uso y las concesiones de acceso siguen siendo cosa tuya. La documentación añade que el agente puede no detectar todos esos pasos. Una regla de sitio en Ask fuerza la pregunta incluso en el modo Auto, y Block impide que el agente abra el sitio. La documentación indica también que el agente puede pasar por alto algunos cambios, como los botones solo con icono, y ejecutarlos sin preguntar.',
            },
            {
              q: '¿Qué páginas no puede usar el agente?',
              a: 'Según la documentación de solución de problemas, el agente no puede leer ni manejar páginas chrome:// y edge://, páginas de otras extensiones, Chrome Web Store y Edge Add-ons, direcciones file:, PDF abiertos en el visor de PDF del navegador ni sitios en Block. Tampoco se pueden adjuntar archivos PDF y Office en esta versión.',
            },
            {
              q: '¿Qué cambió en la versión 0.3.0?',
              a: 'Según el registro de cambios, la versión 0.3.0 reconstruyó la extensión en torno a un único agente, en lugar del planificador y el navegador anteriores, y enumera los modos Ask y Auto, las reglas por sitio, los adjuntos, los prompts guardados y la entrada de voz. Según el README, cada elemento de la página tiene un ID ligado a ese elemento, de modo que un ID obsoleto falla en vez de apuntar a otro elemento.',
            },
            {
              q: '¿Pueden ejecutarse varias tareas a la vez con un modelo local?',
              a: 'Pueden empezar en grupos de pestañas distintos, pero la documentación dice que cada servidor de Ollama o LM Studio atiende una solicitud a la vez, así que las tareas locales hacen cola; los servidores añadidos mediante el proveedor compatible con OpenAI, como llama.cpp o vLLM, no hacen cola, por lo que con un servidor que atiende una solicitud a la vez conviene ejecutar una tarea cada vez.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: [
            '**Nanobrowser merece una prueba si quieres un agente de IA de código abierto dentro de Chrome o Edge, con pasos de aprobación y la opción de un modelo local, y aceptas que aquí no se probó nada.**',
            'Es Apache-2.0, se desarrolla activamente (último push el 4 de diciembre de 2026, versión 0.3.0 el 15 de octubre de 2026) y es gratis salvo lo que cobre tu proveedor de modelos. Las contrapartidas: el contenido de las páginas va al proveedor de modelos que elijas, la documentación dice que algunas acciones pueden pasarse por alto y ejecutarse sin aprobación, los modelos locales rinden mejor en tareas sencillas, y las tasas de éxito y la velocidad no se apoyan en datos que PromptQuorum pudiera comprobar. PromptQuorum no la ha probado; empieza con un perfil de navegador aparte y tareas de bajo riesgo.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio web de Nanobrowser](https://nanobrowser.ai) — descripción del producto y enlaces de instalación, leído el 23 de diciembre de 2026.',
            '[Inicio rápido](https://nanobrowser.ai/docs/quickstart) — pasos de instalación, requisito de Chrome y Edge 125 y navegadores compatibles, actualizado el 18 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Documentación de modelos](https://nanobrowser.ai/docs/models) — proveedores, llamadas a herramientas y precios, actualizado el 18 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Documentación de modelos locales](https://nanobrowser.ai/docs/local-models) — configuración de Ollama y LM Studio y modelo recomendado, actualizado el 18 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Documentación de permisos](https://nanobrowser.ai/docs/permissions) — modos Ask y Auto, reglas de sitio y advertencias, actualizado el 18 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Documentación de solución de problemas](https://nanobrowser.ai/docs/troubleshooting) — páginas que el agente no puede usar, adjuntos y navegadores no compatibles, actualizado el 18 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Página de privacidad](https://nanobrowser.ai/docs/privacy) — flujos de datos, telemetría, permisos de Chrome y analítica del sitio web, actualizado el 23 de noviembre de 2026, leído el 23 de diciembre de 2026.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — política de privacidad en GitHub, última actualización el 13 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Registro de cambios](https://nanobrowser.ai/changelog) — versiones 0.1.0 a 0.3.0, leído el 23 de diciembre de 2026.',
            '[Repositorio de GitHub y README](https://github.com/nanobrowser/nanobrowser) — licencia, pasos de instalación, navegadores compatibles y último push, leído el 23 de diciembre de 2026.',
            '[Versión 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — última versión, publicada el 15 de octubre de 2026, leído el 23 de diciembre de 2026.',
            '[Ficha de Chrome Web Store](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=es) — versión 0.3.0, actualizada el 16 de octubre de 2026, gratis, leído el 20 de noviembre de 2026; una pantalla de consentimiento bloqueó la página el 23 de diciembre de 2026.',
            '[Ficha de Firefox Add-ons](https://addons.mozilla.org/es/firefox/addon/nanobrowser-ai-web-agent/) — la ficha de Firefox de un editor que aparece como Manas, leído el 23 de diciembre de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Reseña de Browser Use](/es/power-local-llm/browser-use-review) — una biblioteca de Python y CLI de código abierto para agentes de navegador.',
            '[Reseña de BrowserOS](/es/power-local-llm/browseros-review) — un navegador de IA con asistente integrado.',
            '[Reseña de LastBrowser](/es/power-local-llm/lastbrowser-review) — un navegador de escritorio con barra lateral de IA.',
            '[Reseña de Local Operator](/es/power-local-llm/local-operator-review) — una app de agente de escritorio que ejecuta código en tu equipo.',
            '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
          ],
        },
      },
    },
    fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-fr.webp',
      title: 'Avis sur Nanobrowser : agent IA open source et gratuit pour Chrome et Edge',
      seoTitle: 'Avis sur Nanobrowser : extension IA gratuite pour Chrome',
      intro:
        'Nanobrowser, parfois écrit Nano Browser, est une extension de navigateur gratuite et open source pour Chrome et Edge dans laquelle un agent IA travaille dans un panneau latéral : vous décrivez une tâche, et il lit les pages, clique, saisit du texte et change d’onglet à votre place. Il utilise le modèle d’IA que vous connectez, soit un fournisseur cloud, soit un modèle local via Ollama ou LM Studio. Cet avis s’appuie sur le site web, la documentation, le dépôt GitHub et la politique de confidentialité du projet, lus le 23 décembre 2026 ; PromptQuorum n’a pas testé l’extension.',
      metaDescription:
        'Nanobrowser est une extension IA gratuite et open source pour Chrome et Edge. Où vont les données, modes Ask et Auto, Ollama, Firefox ; non testée.',
      twitterDescription:
        'Avis sur Nanobrowser : un agent IA gratuit et open source dans le panneau latéral de Chrome et Edge. Ce qu’il fait, où vont les données et ce que PromptQuorum n’a pas pu vérifier.',
      audience:
        'Personnes qui veulent un agent IA dans leur propre Chrome ou Edge, utilisateurs d’Ollama et de LM Studio, et lecteurs qui comparent des agents de navigateur',
      readTime: '7 min de lecture',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'avis Nanobrowser',
        'extension Nanobrowser',
        'Nanobrowser Ollama',
        'confidentialité Nanobrowser',
        'Nanobrowser est-il sûr',
        'Nanobrowser Firefox',
        'alternatives à Nanobrowser',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 est une extension gratuite (Apache-2.0) qui exécute un agent IA dans le panneau latéral de Chrome ou Edge avec votre modèle.** Selon sa page de confidentialité, le contenu va à votre fournisseur ; en local, il reste chez vous. PromptQuorum ne l’a pas testée.',
      quickAnswerTop: {
        fr: {
          question: 'Nanobrowser est-il gratuit, et peut-il utiliser un modèle local ?',
          answer:
            'Selon le site web et la documentation du projet, lus le 23 décembre 2026, l’extension est gratuite, sans compte, et vous ne payez que votre fournisseur de modèles. Elle peut utiliser un modèle local Ollama ou LM Studio, mais le modèle doit prendre en charge l’appel d’outils, et la documentation indique que les modèles locaux conviennent surtout aux tâches courtes et claires. PromptQuorum ne l’a pas testée.',
          bullets: [
            'Selon le README, elle s’installe depuis le Chrome Web Store (le site web renvoie aussi vers Edge Add-ons) ; le README indique que Firefox, Safari et les autres navigateurs Chromium ne sont pas pris en charge.',
            'Selon la documentation, le mode Ask (par défaut) demande avant de soumettre, d’envoyer, de supprimer ou de téléverser ; le mode Auto ne le fait pas.',
            'Selon la documentation, la configuration locale exige OLLAMA_ORIGINS pour Ollama ou CORS dans LM Studio, et un contexte d’au moins 16k tokens.',
            'Selon la page de confidentialité, les compteurs d’usage anonymes sont activés par défaut et peuvent être désactivés dans les réglages.',
          ],
        },
      },
      toc: [
        { label: 'En bref', anchor: 'tldr' },
        { label: 'Vue d’ensemble', anchor: 'overview' },
        { label: 'Comment l’obtenir', anchor: 'get-it' },
        { label: 'Fonctionnalités', anchor: 'features' },
        { label: 'Confidentialité et flux de données', anchor: 'privacy' },
        { label: 'Prix et licence', anchor: 'pricing' },
        { label: 'Pour qui', anchor: 'who-should-use' },
        { label: 'Limites et questions ouvertes', anchor: 'who-should-not-use' },
        { label: 'Alternatives', anchor: 'alternatives' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Verdict', anchor: 'verdict' },
        { label: 'Sources', anchor: 'sources' },
        { label: 'Lectures associées', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'En bref',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Nanobrowser est une extension gratuite et open source pour Chrome et Edge dans laquelle un agent IA lit les pages, clique et saisit du texte dans votre propre navigateur connecté, avec un modèle cloud ou local que vous connectez.' },
            { type: 'plain-terms', text: 'Selon sa documentation, vous saisissez une tâche dans le panneau latéral, l’agent parcourt vos onglets ouverts et demande avant de soumettre, d’envoyer, de supprimer ou de téléverser. Le modèle lit les pages : le contenu va donc au modèle que vous choisissez.' },
          ],
          items: [
            'Maintenance : selon GitHub, lu le 23 décembre 2026, le dépôt a reçu son dernier push le 4 décembre 2026 et la dernière version, la 0.3.0, date du 15 octobre 2026 ; aucun avertissement de projet inactif ne s’applique donc.',
            'Licence : Apache-2.0 ; selon le site web et la documentation, l’extension est gratuite et vous payez directement votre fournisseur de modèles.',
            'Refonte : selon le journal des modifications, la version 0.3.0 a reconstruit l’extension autour d’un agent unique, à la place du planificateur et du navigateur précédents.',
            'Modèles : la documentation indique que le modèle doit prendre en charge l’appel d’outils ; les options cloud citées comprennent Anthropic, OpenAI, Google Gemini, AWS Bedrock, OpenRouter, xAI, DeepSeek et Mistral, ou tout point d’accès compatible OpenAI.',
            'Navigateurs : le README indique que Chrome et Edge sont pris en charge, et que Firefox, Safari et les autres navigateurs Chromium ne le sont pas.',
            'Sécurité : la documentation des autorisations indique qu’une page web pourrait amener l’agent à ouvrir une adresse qui emporte vos données ailleurs, et conseille de surveiller ses actions.',
          ],
          callouts: [
            { type: 'note', text: 'Cet avis repose sur le site web, la documentation, le dépôt GitHub et la politique de confidentialité du projet, lus le 23 décembre 2026. PromptQuorum n’a ni installé ni exécuté Nanobrowser : les taux de réussite, la vitesse et le coût par tâche ne sont donc pas évalués. Un agent qui clique et saisit du texte dans votre navigateur connecté peut effectuer des actions que vous n’aviez pas prévues. Ce sont des informations générales, pas un conseil de sécurité.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Vue d’ensemble',
          content: [
            '**Nanobrowser est un agent IA qui travaille dans votre propre navigateur connecté plutôt que dans un navigateur à part.** Selon le README et le site web, vous décrivez une tâche dans le panneau latéral (ouvert depuis l’icône de la barre d’outils ou avec Alt+Shift+N), et l’agent lit les pages, clique, saisit du texte et passe d’un onglet à l’autre ; plusieurs tâches peuvent tourner dans des groupes d’onglets distincts. Le guide de démarrage rapide indique qu’il faut Chrome ou Edge 125 ou plus récent.',
            'Le README indique que Chrome et Edge sont pris en charge, et que Firefox, Safari et les autres navigateurs basés sur Chromium (Opera, Arc, Brave et d’autres) ne le sont pas, en ajoutant que Nanobrowser peut y fonctionner mais qu’ils ne sont pas testés. Le code est sur GitHub sous licence Apache 2.0 ; le dépôt a été créé le 31 décembre 2024, a reçu son dernier push le 4 décembre 2026 et la dernière version, la 0.3.0, date du 15 octobre 2026 : le développement est donc actif.',
            'Le journal des modifications indique que la version 0.3.0 a reconstruit l’extension autour d’un seul agent dans le panneau latéral, et que la version 0.2.0 a fait passer les appels de modèles de LangChain au Vercel AI SDK et supprimé les fournisseurs Groq, Cerebras et Llama API.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Comment l’obtenir',
          content: [
            '**Nanobrowser s’installe comme n’importe quelle extension de navigateur : ajoutez-la depuis le Chrome Web Store (une fiche Edge Add-ons est aussi liée), puis connectez un modèle.** Aucun terminal n’est nécessaire, sauf si vous utilisez un modèle local ou compilez depuis les sources.',
          ],
          columns: ['Voie', 'Comment l’obtenir'],
          rows: [
            { 'Voie': 'Chrome Web Store', 'Comment l’obtenir': '[Fiche Nanobrowser](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=fr) (gratuit)' },
            { 'Voie': 'Microsoft Edge', 'Comment l’obtenir': '[Fiche Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { 'Voie': 'Site web', 'Comment l’obtenir': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { 'Voie': 'Code source', 'Comment l’obtenir': '[GitHub](https://github.com/nanobrowser/nanobrowser) (Apache-2.0)' },
            { 'Voie': 'Politique de confidentialité', 'Comment l’obtenir': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { 'Voie': 'Prérequis', 'Comment l’obtenir': '[Démarrage rapide](https://nanobrowser.ai/docs/quickstart) : Chrome ou Edge 125+' },
            { 'Voie': 'Compiler depuis les sources', 'Comment l’obtenir': 'Node.js 24 LTS et pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: 'Version traitée : 0.3.0, publiée le 15 octobre 2026 selon GitHub Releases (lu le 23 décembre 2026). Dernière mise à jour en amont : un push le 4 décembre 2026. La page du Chrome Web Store affichait un écran de consentement le 23 décembre 2026 et n’a pas pu être lue ; le 20 novembre 2026, elle indiquait la 0.3.0, mise à jour le 16 octobre 2026. La version GitHub ne fournit que nanobrowser-0.3.0.zip, une version non empaquetée pour le mode développeur.',
        },
        features: {
          id: 'features',
          title: 'Fonctionnalités',
          content: [
            '**Tout ce qui suit relève d’affirmations du projet tirées du README ou de la documentation ; PromptQuorum n’en a rien testé.**',
          ],
          items: [
            '**Chat dans le panneau latéral avec tâches en parallèle.** Plusieurs tâches peuvent tourner dans des groupes d’onglets distincts, avec des pièces jointes (images, fichiers, captures d’écran) et des résultats enregistrés dans Téléchargements au format CSV ou Markdown.',
            '**Modes Ask et Auto.** Le mode Ask (par défaut) affiche une carte d’approbation avant de soumettre, d’envoyer, de supprimer ou de téléverser ; le mode Auto l’ignore. Les paiements, mots de passe, codes et octrois d’accès reviennent toujours à vous, selon la documentation. La documentation ajoute que l’agent peut ne pas repérer chacune de ces étapes.',
            '**Règles par site.** Chaque site peut être réglé sur Allow, Ask ou Block ; une règle de site l’emporte sur le mode et correspond à l’hôte exact.',
            '**Choix du modèle par chat.** Vous choisissez le modèle et l’effort de raisonnement pour chaque chat, et un bouton Test models dans les réglages signale les modèles sans appel d’outils.',
            '**Vision si le modèle la prend en charge.** Avec un modèle de vision, l’agent peut prendre des captures d’écran et voir les images jointes ; sans lui, il lit les pages sous forme de texte.',
            '**Raccourcis, voix et mémoire.** Raccourcis de prompts enregistrés déclenchés par une barre oblique, une entrée Ask Nanobrowser about this dans le menu contextuel pour le texte sélectionné, saisie vocale via OpenAI ou Gemini, mémoire persistante et résumé automatique des longs chats.',
            '**Pièces jointes.** Selon la documentation de dépannage, des images PNG, JPEG, WebP et GIF et des fichiers texte peuvent être joints, 25 Mo au maximum par fichier ; les fichiers PDF et Office ne peuvent pas être lus dans cette version.',
            '**Historique des chats avec export.** Les chats peuvent être exportés en Markdown, et le README indique des interfaces en anglais, en chinois simplifié et en chinois traditionnel. L’entrée du changelog de la version 0.1.13 (22 novembre 2025) indique l’ajout d’une interface en portugais du Brésil, absente de la liste du README.',
            '**ID d’éléments.** Le README indique qu’une couche de contrôle sans modèle d’IA attribue à chaque élément de page un ID lié à cet élément, effectue de vraies saisies dans le navigateur et vérifie l’état avant d’agir, via l’API de débogage de Chrome et Puppeteer.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Confidentialité et flux de données',
          content: [
            '**Selon sa politique de confidentialité, Nanobrowser n’a ni compte ni serveur Nanobrowser qui reçoive des chats ou des pages : vos messages, les fichiers joints, le contenu des onglets dans lesquels l’agent travaille et, avec les modèles de vision, les captures d’écran partent de votre navigateur vers le fournisseur de modèles que vous choisissez.** Avec un modèle local Ollama ou LM Studio, la politique indique que ces données restent sur votre ordinateur. Elle ajoute que les valeurs des champs de mot de passe, de carte et de code à usage unique sont omises lorsqu’elles sont reconnues (tous ne le sont pas forcément) et que les connexions et les cookies restent dans le navigateur.',
            'D’autres flux ressortent des textes de confidentialité. La saisie vocale, si elle est activée, envoie de l’audio au modèle vocal d’OpenAI ou de Google choisi, et la politique indique que Nanobrowser ne conserve pas les enregistrements. Deux interrupteurs de télémétrie, tous deux activés par défaut, envoient un compteur quotidien anonyme et des totaux d’usage quotidiens (nombre de tâches, outils utilisés, codes d’erreur) à PostHog aux États-Unis, conservés un an ; la politique indique que cela n’inclut jamais de pages, de sites visités, de messages, de fichiers ni de clés, et les deux peuvent être désactivés dans Réglages, Données. La désinstallation ouvre un questionnaire facultatif Google Forms. La page de confidentialité ajoute que le site nanobrowser.ai utilise Google Analytics et que l’extension n’en utilise pas.',
            'La page de confidentialité énumère les autorisations Chrome dont l’extension a toujours besoin, dont l’accès à tous les sites et l’autorisation de débogage, et indique que Chrome affiche une barre portant le texte « \'Nanobrowser\' started debugging this browser » pendant que l’agent travaille. La documentation des autorisations ajoute qu’une page pourrait amener l’agent à ouvrir une adresse qui emporte vos données ailleurs et qu’une page peut voir ce que l’agent saisit avant que quoi que ce soit soit envoyé ; la page de confidentialité indique que l’ouverture de pages et la saisie ne demandent confirmation dans aucun mode et qu’aucune protection contre l’injection de prompts n’est parfaite. Les textes lus datent du 13 octobre 2026 (PRIVACY.md sur GitHub), du 18 octobre 2026 (documentation des autorisations) et du 23 novembre 2026 (page de confidentialité) ; PromptQuorum n’a pas inspecté le trafic réseau.',
          ],
          callouts: [
            { type: 'note', text: 'Ce sont des affirmations du projet lui-même, pas des résultats d’audit. La page de confidentialité conseille elle-même de commencer par des sites que vous connaissez, d’utiliser un profil Chrome séparé, de garder le mode Ask activé et de régler les sites importants, comme la messagerie ou la banque, sur Ask ou Block. Automatiser un site web peut enfreindre ses conditions d’utilisation : vérifiez-les avant d’orienter un agent vers un site. Ce sont des informations générales, pas un conseil de sécurité ni juridique.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Prix et licence',
          content: [
            '**L’extension est gratuite sous licence Apache 2.0 ; vous payez votre fournisseur de modèles pour ce que vous utilisez.** La documentation des modèles indique que les longues tâches et les pages riches en texte coûtent plus cher, et celle des modèles locaux indique qu’un modèle local ne coûte rien à exécuter.',
            'Le site web n’affiche ni inscription, ni abonnement, ni offre payante, et la fiche du Chrome Web Store n’en affichait pas non plus lors de sa lecture le 20 novembre 2026. Les clés d’API sont stockées dans le navigateur et envoyées uniquement à leur propre fournisseur, selon la documentation.',
          ],
          columns: ['Élément', 'Coût', 'Remarques'],
          rows: [
            { 'Élément': 'Extension', 'Coût': 'Gratuit', 'Remarques': 'Apache-2.0, sans compte' },
            { 'Élément': 'Modèle cloud', 'Coût': 'Tarif fournisseur', 'Remarques': 'Facturé par le fournisseur' },
            { 'Élément': 'Modèle local', 'Coût': 'Gratuit à exécuter', 'Remarques': 'Votre matériel, contexte 16k+' },
          ],
          note: 'Les coûts dépendent du fournisseur et de la tâche. PromptQuorum n’a pas mesuré le coût par tâche.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            'Les personnes qui veulent un agent IA dans leur Chrome ou Edge connecté, avec une étape d’approbation visible avant les actions sensibles.',
            'Les utilisateurs d’Ollama ou de LM Studio qui veulent essayer un agent de navigateur avec un modèle local et acceptent que la documentation conseille des tâches courtes et claires.',
            'Les développeurs qui veulent une base de code Apache-2.0 qu’ils peuvent compiler depuis les sources avec Node.js 24 LTS et pnpm 10.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limites et questions ouvertes',
          content: [
            '**Nanobrowser convient mal si le contenu des pages ne doit pas parvenir à un modèle tiers, ou si une action manquée pourrait coûter de l’argent ou des données.** Plusieurs points restent ouverts.',
          ],
          items: [
            'Ne convient pas : les tâches où un clic inaperçu cause un dommage ; la documentation indique que les boutons à icône seule, les interrupteurs à enregistrement automatique et les actions de glisser-déposer peuvent être manqués puis exécutés sans approbation, même en mode Ask.',
            'Ne convient pas : Firefox, Safari ou les autres navigateurs Chromium, que le README indique comme non pris en charge et non testés.',
            'Ne convient pas : les pages que l’agent ne peut ni lire ni manipuler, que la documentation de dépannage énumère ainsi : pages chrome:// et edge://, pages d’autres extensions, Chrome Web Store et Edge Add-ons, adresses file: et PDF dans la visionneuse PDF du navigateur.',
            'Question ouverte : taux de réussite, vitesse et coût par tâche ; les sources ne donnent aucun benchmark et PromptQuorum n’en a mené aucun.',
            'Question ouverte : la qualité avec laquelle les modèles locaux pilotent l’agent ; le README et la documentation citent Qwen3.8 27B comme modèle local recommandé et demandent un contexte d’au moins 16k tokens, mais ne donnent aucun chiffre de qualité.',
            'Question ouverte : l’entité juridique derrière le projet ; les textes de confidentialité ne citent que « l’équipe Nanobrowser » avec des adresses de contact, sans nom de société, adresse ni pays.',
            'Question ouverte : si les affirmations de confidentialité se vérifient en pratique ; PromptQuorum n’a trouvé aucun audit indépendant.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternatives',
          content: [
            '**Nanobrowser est une extension de navigateur ; les alternatives du même segment de l’annuaire sont une bibliothèque Python, des navigateurs IA complets et un agent de bureau.** Les lignes reprennent ce que dit la page d’avis PromptQuorum liée sur chaque outil, et ces pages citent leurs propres sources et dates de lecture. PromptQuorum n’a pas comparé les outils en pratique.',
          ],
          columns: ['Outil', 'Selon son avis'],
          rows: [
            { 'Outil': 'Nanobrowser', 'Selon son avis': 'Extension Chrome et Edge ; Apache-2.0 ; modèles cloud ou locaux' },
            { 'Outil': '[Browser Use](/fr/power-local-llm/browser-use-review)', 'Selon son avis': 'Bibliothèque Python et CLI pour scripter un agent de navigateur ; MIT ; cloud payant en option' },
            { 'Outil': '[BrowserOS](/fr/power-local-llm/browseros-review)', 'Selon son avis': 'Navigateur IA (fork de Chromium) pour Mac, Windows et Linux ; AGPL-3.0' },
            { 'Outil': '[LastBrowser](/fr/power-local-llm/lastbrowser-review)', 'Selon son avis': 'Navigateur Windows (aperçu Linux) avec panneau IA Sidekick' },
            { 'Outil': '[Local Operator](/fr/power-local-llm/local-operator-review)', 'Selon son avis': 'Application d’agent de bureau qui écrit et exécute du code sur votre ordinateur' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'Nanobrowser est-il sûr ?',
              a: 'PromptQuorum n’a pas testé Nanobrowser et ne peut pas évaluer sa sécurité. Selon sa page de confidentialité (mise à jour le 23 novembre 2026), aucun serveur Nanobrowser ne reçoit de chats ni de pages, le contenu des pages va au fournisseur de modèles que vous choisissez, et aucune protection contre l’injection de prompts n’est parfaite. La page conseille de commencer par des sites que vous connaissez, d’utiliser un profil Chrome séparé et de garder le mode Ask activé. Elle range aussi l’accès à tous les sites parmi les autorisations dont l’extension a toujours besoin.',
            },
            {
              q: 'Nanobrowser fonctionne-t-il dans Firefox ou Brave ?',
              a: 'Le README indique seuls Chrome et Edge comme pris en charge, et Firefox, Safari et les autres navigateurs basés sur Chromium comme Opera, Arc et Brave comme non pris en charge ; il précise que Nanobrowser peut y fonctionner mais qu’ils ne sont pas testés. Une fiche Firefox Add-ons intitulée Nanobrowser:AI Web Agent, d’un éditeur affiché comme Manas, existe (version 0.4.1, 90 utilisateurs, dernière mise à jour le 29 juillet 2026 lors de la lecture du 23 décembre 2026), mais le README et les pages de documentation lues n’y renvoient pas : PromptQuorum ne peut donc pas dire si le projet en est à l’origine. PromptQuorum n’a essayé aucune de ces options.',
            },
            {
              q: 'Comment connecter Ollama ou LM Studio ?',
              a: 'Selon la documentation, réglez OLLAMA_ORIGINS sur chrome-extension://* et redémarrez Ollama, puis saisissez http://localhost:11434 comme adresse du serveur et cliquez sur Test models. LM Studio exige Enable CORS dans ses réglages Developer, avec le serveur sur le port 1234. Chargez le modèle avec un contexte d’au moins 16k tokens.',
            },
            {
              q: 'Quel modèle local Nanobrowser recommande-t-il ?',
              a: 'Le README et la documentation des modèles locaux citent Qwen3.8 27B comme le modèle qu’ils recommandent actuellement, qui peut aussi lire des images, et indiquent que les modèles locaux conviennent surtout aux tâches simples et claires. Le modèle doit prendre en charge l’appel d’outils. PromptQuorum ne l’a pas exécuté et ne peut donc pas dire quelles sont ses performances.',
            },
            {
              q: 'L’agent peut-il agir sans me demander ?',
              a: 'En mode Auto, il soumet, envoie, supprime et téléverse sans demander, mais les paiements, mots de passe, numéros de carte, codes à usage unique et octrois d’accès vous reviennent toujours. La documentation ajoute que l’agent peut ne pas repérer chacune de ces étapes. Une règle de site réglée sur Ask force une demande même en mode Auto, et Block empêche l’agent d’ouvrir le site. La documentation précise aussi que l’agent peut manquer certains changements, comme les boutons à icône seule, et les exécuter alors sans demander.',
            },
            {
              q: 'Quelles pages l’agent ne peut-il pas utiliser ?',
              a: 'Selon la documentation de dépannage, l’agent ne peut ni lire ni manipuler les pages chrome:// et edge://, les pages d’autres extensions, le Chrome Web Store et Edge Add-ons, les adresses file:, les PDF ouverts dans la visionneuse PDF du navigateur et les sites réglés sur Block. Les fichiers PDF et Office ne peuvent pas non plus être joints dans cette version.',
            },
            {
              q: 'Qu’est-ce qui a changé dans la version 0.3.0 ?',
              a: 'Selon le journal des modifications, la version 0.3.0 a reconstruit l’extension autour d’un agent unique, à la place du planificateur et du navigateur précédents, et mentionne les modes Ask et Auto, les règles par site, les pièces jointes, les prompts enregistrés et la saisie vocale. Selon le README, chaque élément de page a un ID lié à cet élément : un ID périmé échoue au lieu de pointer vers un autre élément.',
            },
            {
              q: 'Plusieurs tâches peuvent-elles tourner en même temps avec un modèle local ?',
              a: 'Elles peuvent démarrer dans des groupes d’onglets distincts, mais la documentation indique que chaque serveur Ollama ou LM Studio traite une requête à la fois : les tâches locales font donc la queue ; les serveurs ajoutés via le fournisseur compatible OpenAI, comme llama.cpp ou vLLM, ne font pas la queue, donc avec un serveur qui traite une requête à la fois, lancez une tâche après l’autre.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            '**Nanobrowser vaut le coup d’être essayé si vous voulez un agent IA open source dans Chrome ou Edge, avec des étapes d’approbation et la possibilité d’un modèle local, et que vous acceptez que rien n’ait été testé ici.**',
            'Il est sous licence Apache-2.0, activement développé (dernier push le 4 décembre 2026, version 0.3.0 le 15 octobre 2026) et gratuit hors frais de votre fournisseur de modèles. Les contreparties : le contenu des pages va au fournisseur de modèles que vous choisissez, la documentation indique que certaines actions peuvent être manquées et exécutées sans approbation, les modèles locaux conviennent surtout aux tâches simples, et les taux de réussite et la vitesse ne reposent sur aucune donnée que PromptQuorum ait pu vérifier. PromptQuorum ne l’a pas testé ; commencez avec un profil de navigateur séparé et des tâches à faible risque.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site web de Nanobrowser](https://nanobrowser.ai) — description du produit et liens d’installation, lu le 23 décembre 2026.',
            '[Démarrage rapide](https://nanobrowser.ai/docs/quickstart) — étapes d’installation, prérequis Chrome et Edge 125 et navigateurs pris en charge, mis à jour le 18 octobre 2026, lu le 23 décembre 2026.',
            '[Documentation des modèles](https://nanobrowser.ai/docs/models) — fournisseurs, appel d’outils et tarification, mis à jour le 18 octobre 2026, lu le 23 décembre 2026.',
            '[Documentation des modèles locaux](https://nanobrowser.ai/docs/local-models) — configuration d’Ollama et de LM Studio et modèle recommandé, mis à jour le 18 octobre 2026, lu le 23 décembre 2026.',
            '[Documentation des autorisations](https://nanobrowser.ai/docs/permissions) — modes Ask et Auto, règles de site et avertissements, mis à jour le 18 octobre 2026, lu le 23 décembre 2026.',
            '[Documentation de dépannage](https://nanobrowser.ai/docs/troubleshooting) — pages que l’agent ne peut pas utiliser, pièces jointes et navigateurs non pris en charge, mis à jour le 18 octobre 2026, lu le 23 décembre 2026.',
            '[Page de confidentialité](https://nanobrowser.ai/docs/privacy) — flux de données, télémétrie, autorisations Chrome et analytique du site web, mis à jour le 23 novembre 2026, lu le 23 décembre 2026.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — politique de confidentialité sur GitHub, dernière mise à jour le 13 octobre 2026, lu le 23 décembre 2026.',
            '[Journal des modifications](https://nanobrowser.ai/changelog) — versions 0.1.0 à 0.3.0, lu le 23 décembre 2026.',
            '[Dépôt GitHub et README](https://github.com/nanobrowser/nanobrowser) — licence, étapes d’installation, navigateurs pris en charge et dernier push, lu le 23 décembre 2026.',
            '[Version 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — dernière version, publiée le 15 octobre 2026, lu le 23 décembre 2026.',
            '[Fiche du Chrome Web Store](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=fr) — version 0.3.0, mise à jour le 16 octobre 2026, gratuite, lu le 20 novembre 2026 ; un écran de consentement a bloqué la page le 23 décembre 2026.',
            '[Fiche Firefox Add-ons](https://addons.mozilla.org/fr/firefox/addon/nanobrowser-ai-web-agent/) — la fiche Firefox d’un éditeur affiché comme Manas, lu le 23 décembre 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures associées',
          items: [
            '[Avis sur Browser Use](/fr/power-local-llm/browser-use-review) — une bibliothèque Python et CLI open source pour agents de navigateur.',
            '[Avis sur BrowserOS](/fr/power-local-llm/browseros-review) — un navigateur IA avec assistant intégré.',
            '[Avis sur LastBrowser](/fr/power-local-llm/lastbrowser-review) — un navigateur de bureau avec barre latérale IA.',
            '[Avis sur Local Operator](/fr/power-local-llm/local-operator-review) — une application d’agent de bureau qui exécute du code sur votre ordinateur.',
            '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
          ],
        },
      },
    },
    ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-ja.webp',
      title: 'Nanobrowser レビュー：Chrome・Edge向けの無料オープンソースAIブラウザエージェント',
      seoTitle: 'Nanobrowser レビュー：Chrome用無料AI拡張機能',
      intro:
        'Nanobrowser（Nano Browser と表記されることもあります）は、Chrome と Edge 向けの無料のオープンソースのブラウザ拡張機能で、サイドパネルの AI エージェントがページを読み、クリックし、入力し、タブを切り替えます。タスクを伝えるだけで動き、接続した AI モデル（クラウドプロバイダー、または Ollama や LM Studio 経由のローカルモデル）を使います。このレビューは、2026年12月23日に読み取ったプロジェクトのウェブサイト、ドキュメント、GitHub リポジトリ、プライバシーポリシーに基づいています。PromptQuorum はこの拡張機能をテストしていません。',
      metaDescription:
        'Nanobrowser は Chrome と Edge 向けの無料オープンソース AI 拡張機能です。データの送信先、Ask・Auto モード、Ollama、Firefox の状況を解説します（未テスト）。',
      twitterDescription:
        'Nanobrowser レビュー：Chrome と Edge のサイドパネルで動く無料のオープンソース AI エージェント。機能、データの流れ、PromptQuorum が確認できなかった点。',
      audience:
        '自分の Chrome や Edge で AI エージェントを使いたい方、Ollama や LM Studio のユーザー、ブラウザエージェントを比較している方',
      readTime: '約7分',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'Nanobrowser レビュー',
        'Nanobrowser 拡張機能',
        'Nanobrowser Ollama',
        'Nanobrowser プライバシー',
        'Nanobrowser 安全',
        'Nanobrowser Firefox',
        'Nanobrowser 代替',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 は、Chrome または Edge のサイドパネルで AI エージェントを動かす無料の Apache-2.0 拡張機能で、クラウドまたはローカルのモデルを使います。** プライバシーページによると、ページの内容はモデルプロバイダーに送られ、ローカルモデルなら自分のパソコンに留まります。PromptQuorum はテストしていません。',
      quickAnswerTop: {
        ja: {
          question: 'Nanobrowser は無料で、ローカルモデルを使えますか？',
          answer:
            '2026年12月23日に読み取ったプロジェクトのウェブサイトとドキュメントによると、拡張機能は無料でアカウントは不要で、支払うのはモデルプロバイダーに対してだけです。ローカルの Ollama や LM Studio のモデルも使えますが、モデルがツール呼び出しに対応している必要があり、ドキュメントはローカルモデルは短く明確なタスクに向くとしています。PromptQuorum はテストしていません。',
          bullets: [
            'README によると、インストールは Chrome ウェブストアからです（ウェブサイトは Edge アドオンも案内しています）。README は Firefox、Safari、その他の Chromium ブラウザを非対応としています。',
            'ドキュメントによると、Ask モード（既定）は送信・削除・アップロードの前に確認し、Auto モードは確認しません。',
            'ドキュメントによると、ローカル設定には Ollama の OLLAMA_ORIGINS または LM Studio の CORS と、16k トークン以上のコンテキストが必要です。',
            'プライバシーページによると、匿名の利用回数カウントは既定でオンで、設定からオフにできます。',
          ],
        },
      },
      toc: [
        { label: '要点', anchor: 'tldr' },
        { label: '概要', anchor: 'overview' },
        { label: '入手方法', anchor: 'get-it' },
        { label: '機能', anchor: 'features' },
        { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
        { label: '価格とライセンス', anchor: 'pricing' },
        { label: 'こんな方に', anchor: 'who-should-use' },
        { label: '制約と未解決の点', anchor: 'who-should-not-use' },
        { label: '代替ツール', anchor: 'alternatives' },
        { label: 'よくある質問', anchor: 'faq' },
        { label: '結論', anchor: 'verdict' },
        { label: '出典', anchor: 'sources' },
        { label: '関連記事', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '要点',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Nanobrowser は Chrome と Edge 向けの無料のオープンソース拡張機能で、AI エージェントが、ログイン済みの自分のブラウザでページを読み、クリックし、入力します。モデルは自分で接続するクラウドまたはローカルのモデルです。' },
            { type: 'plain-terms', text: 'ドキュメントによると、サイドパネルにタスクを入力するとエージェントが開いているタブを順に処理し、送信・削除・アップロードの前に確認します。モデルがページを読むため、ページの内容は選んだモデルに送られます。' },
          ],
          items: [
            'メンテナンス：2026年12月23日に読み取った GitHub によると、リポジトリへの最後のプッシュは2026年12月4日、最新リリースの 0.3.0 は2026年10月15日のものなので、停滞プロジェクトの警告は該当しません。',
            'ライセンス：Apache-2.0。ウェブサイトとドキュメントによると、拡張機能は無料で、モデルプロバイダーには直接支払います。',
            '再構築：変更履歴によると、バージョン 0.3.0 は、以前のプランナーとナビゲーターに代えて、1つのエージェントを中心に拡張機能を作り直しました。',
            'モデル：ドキュメントによると、モデルはツール呼び出しに対応している必要があります。クラウドの選択肢としては Anthropic、OpenAI、Google Gemini、AWS Bedrock、OpenRouter、xAI、DeepSeek、Mistral、または OpenAI 互換のエンドポイントが挙げられています。',
            'ブラウザ：README は Chrome と Edge を対応、Firefox、Safari、その他の Chromium ブラウザを非対応としています。',
            '安全性：権限のドキュメントによると、ウェブページがエージェントをだまして、データを別の場所へ運ぶアドレスを開かせる可能性があるため、エージェントの動作を見守るよう勧めています。',
          ],
          callouts: [
            { type: 'note', text: 'このレビューは、2026年12月23日に読み取ったプロジェクトのウェブサイト、ドキュメント、GitHub リポジトリ、プライバシーポリシーに基づいています。PromptQuorum は Nanobrowser をインストールも実行もしていないため、成功率、速度、タスクあたりのコストは評価していません。ログイン済みのブラウザでクリックや入力を行うエージェントは、意図しない操作をする可能性があります。これは一般的な情報であり、セキュリティ上の助言ではありません。' },
          ],
        },
        overview: {
          id: 'overview',
          title: '概要',
          content: [
            '**Nanobrowser は、別のブラウザではなく、ログイン済みの自分のブラウザの中で動く AI エージェントです。** README とウェブサイトによると、ツールバーのアイコンまたは Alt+Shift+N で開くサイドパネルにタスクを書くと、エージェントがページを読み、クリックし、入力し、タブ間を移動します。複数のタスクを別々のタブグループで動かすこともできます。クイックスタートによると、Chrome または Edge 125 以降が必要です。',
            'README は Chrome と Edge を対応、Firefox、Safari、その他の Chromium ベースのブラウザ（Opera、Arc、Brave など）を非対応としており、これらでも動く可能性はあるがテストされていないと付記しています。コードは Apache License 2.0 で GitHub に公開されています。リポジトリは2024年12月31日に作成され、最後のプッシュは2026年12月4日、最新リリースの 0.3.0 は2026年10月15日のものなので、開発は活発です。',
            '変更履歴によると、バージョン 0.3.0 はサイドパネルの 1 つのエージェントを中心に拡張機能を作り直し、バージョン 0.2.0 はモデル呼び出しを LangChain から Vercel AI SDK に移し、Groq、Cerebras、Llama API のプロバイダーを削除しました。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**Nanobrowser は一般的なブラウザ拡張機能と同じ方法でインストールします。Chrome ウェブストア（Edge アドオンの掲載ページも案内されています）から追加し、モデルを接続します。** ローカルモデルを使う場合やソースからビルドする場合を除き、ターミナルは不要です。',
          ],
          columns: ['入手経路', '入手方法'],
          rows: [
            { '入手経路': 'Chrome ウェブストア', '入手方法': '[Nanobrowser の掲載ページ](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=ja)（無料）' },
            { '入手経路': 'Microsoft Edge', '入手方法': '[Edge アドオンの掲載ページ](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { '入手経路': 'ウェブサイト', '入手方法': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { '入手経路': 'ソースコード', '入手方法': '[GitHub](https://github.com/nanobrowser/nanobrowser)（Apache-2.0）' },
            { '入手経路': 'プライバシーポリシー', '入手方法': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { '入手経路': '動作要件', '入手方法': '[クイックスタート](https://nanobrowser.ai/docs/quickstart)：Chrome または Edge 125 以降' },
            { '入手経路': 'ソースからビルド', '入手方法': 'Node.js 24 LTS と pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: '対象バージョン：0.3.0。GitHub Releases によると2026年10月15日公開（2026年12月23日に読み取った）。最後のアップストリーム更新：2026年12月4日のプッシュ。Chrome ウェブストアのページは2026年12月23日に同意画面が表示されて読み取れませんでした。2026年11月20日には 0.3.0（2026年10月16日更新）と表示されていました。GitHub のリリースが提供するのは、デベロッパーモード用の未パッケージのビルドである nanobrowser-0.3.0.zip のみです。',
        },
        features: {
          id: 'features',
          title: '機能',
          content: [
            '**以下はすべて README またはドキュメントにあるプロジェクト自身の記述で、PromptQuorum はどれもテストしていません。**',
          ],
          items: [
            '**並列タスクに対応したサイドパネルのチャット。** 複数のタスクを別々のタブグループで動かせ、画像・ファイル・スクリーンショットを添付でき、結果は CSV または Markdown としてダウンロードフォルダーに保存されます。',
            '**Ask モードと Auto モード。** Ask モード（既定）は送信・削除・アップロードの前に承認カードを表示し、Auto モードは表示しません。ドキュメントによると、支払い、パスワード、コード、アクセス許可の付与は常にユーザーに委ねられます。ドキュメントは、エージェントがこうした手順をすべて見分けられるとは限らないとも述べています。',
            '**サイトごとのルール。** 各サイトを Allow、Ask、Block に設定でき、サイトのルールはモードより優先され、ホスト名が完全一致するサイトに適用されます。',
            '**チャットごとのモデル選択。** チャットごとにモデルと推論の強度を選べ、設定の Test models ボタンでツール呼び出しに非対応のモデルが分かります。',
            '**モデルが対応していれば画像も扱えます。** ビジョンモデルを使うと、エージェントはスクリーンショットを撮り、添付画像を見られます。使わない場合はページをテキストとして読みます。',
            '**ショートカット、音声、メモリ。** スラッシュで呼び出せる保存済みプロンプトのショートカット、選択したテキスト用の右クリックメニューの Ask Nanobrowser about this、OpenAI または Gemini による音声入力、永続的なメモリ、長いチャットの自動要約があります。',
            '**添付ファイル。** トラブルシューティングのドキュメントによると、PNG、JPEG、WebP、GIF の画像とテキストファイルを1ファイル最大25 MBまで添付できます。このバージョンでは PDF と Office ファイルは読めません。',
            '**エクスポートできるチャット履歴と表示言語。** チャットは Markdown にエクスポートできます。README が挙げるインターフェース言語は英語、簡体字中国語、繁体字中国語で、日本語は挙げられていません。一方、変更履歴の v0.1.4（2025年4月1日）には、中国語や日本語の入力方式で変換を確定するために Enter を押してもメッセージが送信されなくなったと記されています。PromptQuorum は日本語入力を試していません。なお、変更履歴の v0.1.13（2025年11月22日）にはブラジルポルトガル語の表示言語が追加されたと記されていますが、README の一覧には含まれていません。',
            '**要素 ID。** README によると、AI モデルを含まない制御レイヤーが、各ページ要素にその要素に紐づく ID を付け、実際のブラウザ入力を行い、動作の前に状態を確認します。Chrome のデバッガー API と Puppeteer を使います。',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'プライバシーとデータの流れ',
          content: [
            '**プライバシーポリシーによると、Nanobrowser にはアカウントも、チャットやページを受け取る Nanobrowser のサーバーもありません。メッセージ、添付ファイル、エージェントが作業するタブの内容、ビジョンモデルを使う場合はスクリーンショットが、ブラウザから選んだモデルプロバイダーへ直接送られます。** ローカルの Ollama または LM Studio のモデルを使う場合、そのデータは自分のパソコンに留まるとポリシーは述べています。さらに、パスワード、カード、ワンタイムコードの入力欄の値は認識された場合に送られず（すべてを認識できるとは限りません）、ログイン情報と Cookie はブラウザに残るとしています。',
            'そのほかの流れはプライバシー関連の文書から分かります。音声入力を有効にすると、選んだ OpenAI または Google の音声モデルに音声が送られ、録音は保存しないとポリシーは述べています。2つのテレメトリースイッチはどちらも既定でオンで、匿名の日次カウントと日次の利用合計（タスク数、使ったツール、エラーコード）を米国の PostHog に送り、1年間保管されます。ポリシーによると、ページ、訪問したサイト、メッセージ、ファイル、キーは含まれず、どちらも設定の「データ」からオフにできます。アンインストールすると、任意の Google フォームのアンケートが開きます。プライバシーページには、ウェブサイト nanobrowser.ai は Google Analytics を使い、拡張機能は使わないとも書かれています。',
            'プライバシーページは、拡張機能が常に必要とする Chrome の権限（すべてのサイトへのアクセスとデバッガー権限を含む）を挙げ、エージェントの作業中は Chrome に「\'Nanobrowser\' started debugging this browser」（このブラウザのデバッグを開始した）という旨のバーが表示されると述べています。権限のドキュメントは、ページがエージェントをだまして自分のデータを別の場所へ運ぶアドレスを開かせる可能性があり、何かが送信される前にエージェントの入力内容がページから見えることがあると付記しています。プライバシーページは、ページを開くことと入力はどのモードでも確認されないこと、プロンプトインジェクションへの完全な防御はないことを述べています。読み取った文書の日付は、2026年10月13日（GitHub の PRIVACY.md）、2026年10月18日（権限のドキュメント）、2026年11月23日（プライバシーページ）です。PromptQuorum はネットワーク通信を調べていません。',
          ],
          callouts: [
            { type: 'note', text: 'これらはプロジェクト自身の記述であり、監査の結果ではありません。プライバシーページ自身も、知っているサイトから始めること、別の Chrome プロファイルを使うこと、Ask モードをオンにしておくこと、メールや銀行などの重要なサイトを Ask または Block にすることを勧めています。ウェブサイトの自動操作は利用規約に反する場合があるため、エージェントを向ける前に規約を確認してください。これは一般的な情報であり、セキュリティや法律上の助言ではありません。' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '価格とライセンス',
          content: [
            '**拡張機能は Apache License 2.0 のもとで無料で、利用した分をモデルプロバイダーに支払います。** モデルのドキュメントによると、長いタスクやテキストの多いページはコストが高くなり、ローカルモデルのドキュメントによると、ローカルモデルの実行にコストはかかりません。',
            'ウェブサイトには登録、サブスクリプション、有料プランの表示がなく、2026年11月20日に読み取った Chrome ウェブストアの掲載ページにもありませんでした。ドキュメントによると、API キーはブラウザに保存され、それぞれのプロバイダーにだけ送られます。',
          ],
          columns: ['項目', '費用', '備考'],
          rows: [
            { '項目': '拡張機能', '費用': '無料', '備考': 'Apache-2.0、アカウント不要' },
            { '項目': 'クラウドモデル', '費用': 'プロバイダーの料金', '備考': 'プロバイダーが請求' },
            { '項目': 'ローカルモデル', '費用': '実行は無料', '備考': '自分の PC、16k 以上' },
          ],
          note: '費用はプロバイダーとタスクによって変わります。PromptQuorum はタスクあたりのコストを測定していません。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'こんな方に',
          items: [
            'ログイン済みの Chrome や Edge の中で AI エージェントを使いたく、重要な操作の前に見える承認ステップがほしい方。',
            'Ollama や LM Studio でローカルモデルのブラウザエージェントを試したく、ドキュメントが短く明確なタスクを勧めていることを理解している方。',
            'Node.js 24 LTS と pnpm 10 でソースからビルドできる Apache-2.0 のコードベースがほしい開発者。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '制約と未解決の点',
          content: [
            '**ページの内容を第三者のモデルに渡せない場合や、見落とされた操作が金銭やデータの損失につながりうる場合、Nanobrowser は向きません。** 未解決の点がいくつかあります。',
          ],
          items: [
            '向かないケース：気づかないクリックが害になるタスク。ドキュメントによると、アイコンだけのボタン、自動保存のスイッチ、ドラッグ＆ドロップの操作は見落とされ、Ask モードでも承認なしに実行される場合があります。',
            '向かないケース：Firefox、Safari、その他の Chromium ブラウザ。README は非対応かつ未テストとしています。',
            '向かないケース：エージェントが読み取れない、または操作できないページ。トラブルシューティングのドキュメントは、chrome:// と edge:// のページ、他の拡張機能のページ、Chrome ウェブストアと Edge アドオン、file: アドレス、ブラウザの PDF ビューアで開いた PDF を挙げています。',
            '未解決：タスクの成功率、速度、タスクあたりのコスト。出典にベンチマークはなく、PromptQuorum も実施していません。',
            '未解決：ローカルモデルがどれだけうまくエージェントを動かせるか。README とドキュメントは推奨ローカルモデルとして Qwen3.8 27B を挙げ、16k トークン以上のコンテキストを求めていますが、品質の数値は示していません。',
            '未解決：プロジェクトの背後にある法人。プライバシー関連の文書は連絡先アドレス付きで「Nanobrowser チーム」とだけ記し、会社名、住所、国は示していません。',
            '未解決：プライバシーに関する記述が実際に守られているか。PromptQuorum は独立した監査を見つけられませんでした。',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '代替ツール',
          content: [
            '**Nanobrowser はブラウザ拡張機能です。同じディレクトリ区分の代替ツールは、Python ライブラリ、AI ブラウザそのもの、デスクトップエージェントです。** 表は、リンク先の PromptQuorum のレビューページがそれぞれのツールについて述べている内容を繰り返したもので、それらのページに各自の出典と読み取り日があります。PromptQuorum はこれらのツールを実際に比較してはいません。',
          ],
          columns: ['ツール', '各レビューページによると'],
          rows: [
            { 'ツール': 'Nanobrowser', '各レビューページによると': 'Chrome と Edge の拡張機能、Apache-2.0、クラウドまたはローカルのモデル' },
            { 'ツール': '[Browser Use](/ja/power-local-llm/browser-use-review)', '各レビューページによると': 'ブラウザエージェントを組む Python ライブラリと CLI、MIT、有料クラウドは任意' },
            { 'ツール': '[BrowserOS](/ja/power-local-llm/browseros-review)', '各レビューページによると': 'Mac、Windows、Linux 向けの AI ブラウザ（Chromium フォーク）、AGPL-3.0' },
            { 'ツール': '[LastBrowser](/ja/power-local-llm/lastbrowser-review)', '各レビューページによると': 'AI サイドバー Sidekick 内蔵の Windows 向けブラウザ（Linux はプレビュー）' },
            { 'ツール': '[Local Operator](/ja/power-local-llm/local-operator-review)', '各レビューページによると': '自分のパソコンでコードを書いて実行するデスクトップエージェントアプリ' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'Nanobrowser は安全に使えますか？',
              a: 'PromptQuorum は Nanobrowser をテストしておらず、安全性を評価できません。プライバシーページ（2026年11月23日更新）によると、チャットやページを受け取る Nanobrowser のサーバーはなく、ページの内容は選んだモデルプロバイダーに送られ、プロンプトインジェクションへの完全な防御はありません。同ページは、知っているサイトから始め、別の Chrome プロファイルを使い、Ask モードをオンにしておくよう勧めています。また、拡張機能が常に必要とする権限として、すべてのサイトへのアクセスを挙げています。',
            },
            {
              q: 'Nanobrowser は Firefox や Brave で動きますか？',
              a: 'README は Chrome と Edge のみを対応とし、Firefox、Safari、Opera、Arc、Brave などの Chromium ベースのブラウザを非対応としています。動く可能性はあるがテストされていないとも述べています。Manas と表示された公開元による、Nanobrowser:AI Web Agent という Firefox アドオンの掲載ページはあります（2026年12月23日に読み取った時点でバージョン 0.4.1、ユーザー数 90、最終更新2026年7月29日）。ただし、読み取った README とドキュメントのページからはリンクされておらず、プロジェクト自身のものかどうか PromptQuorum には分かりません。PromptQuorum はこれらを試していません。',
            },
            {
              q: 'Ollama や LM Studio はどう接続しますか？',
              a: 'ドキュメントによると、OLLAMA_ORIGINS を chrome-extension://* に設定して Ollama を再起動し、サーバーのアドレスに http://localhost:11434 を入力して Test models をクリックします。LM Studio は Developer 設定の Enable CORS をオンにし、サーバーをポート 1234 で動かす必要があります。モデルは 16k トークン以上のコンテキストで読み込んでください。',
            },
            {
              q: 'Nanobrowser はどのローカルモデルを推奨していますか？',
              a: 'README とローカルモデルのドキュメントは、現在推奨するモデルとして Qwen3.8 27B（画像も読めるモデル）を挙げ、ローカルモデルは単純で明確なタスクに向くとしています。モデルはツール呼び出しに対応している必要があります。PromptQuorum は実行しておらず、性能は分かりません。',
            },
            {
              q: 'エージェントは確認なしで動けますか？',
              a: 'Auto モードでは、確認なしで送信、削除、アップロードを行いますが、支払い、パスワード、カード番号、ワンタイムコード、アクセス許可の付与は引き続きユーザーに委ねられます。ドキュメントは、エージェントがこうした手順をすべて見分けられるとは限らないとも述べています。Ask に設定したサイトのルールは Auto モードでも確認を強制し、Block はエージェントがそのサイトを開くのを止めます。さらにドキュメントは、エージェントがアイコンだけのボタンなど一部の変更を見落とし、確認なしに実行する場合があるとも述べています。',
            },
            {
              q: 'エージェントが使えないページはどれですか？',
              a: 'トラブルシューティングのドキュメントによると、エージェントは chrome:// と edge:// のページ、他の拡張機能のページ、Chrome ウェブストアと Edge アドオン、file: アドレス、ブラウザの PDF ビューアで開いた PDF、Block に設定したサイトを読み取ることも操作することもできません。このバージョンでは PDF と Office ファイルも添付できません。',
            },
            {
              q: 'バージョン 0.3.0 で何が変わりましたか？',
              a: '変更履歴によると、バージョン 0.3.0 は以前のプランナーとナビゲーターに代えて 1 つのエージェントを中心に拡張機能を作り直し、Ask モードと Auto モード、サイトごとのルール、添付ファイル、保存済みプロンプト、音声入力を挙げています。README によると、各ページ要素にはその要素に紐づく ID があり、古くなった ID は別の要素を指すのではなく失敗します。',
            },
            {
              q: 'ローカルモデルで複数のタスクを同時に動かせますか？',
              a: '別々のタブグループで開始はできますが、ドキュメントによると Ollama や LM Studio のサーバーは一度に 1 件のリクエストを処理するため、ローカルのタスクは順番待ちになります。OpenAI 互換プロバイダー経由で追加した llama.cpp や vLLM などのサーバーは順番待ちにならないため、一度に 1 件しか処理しないサーバーでは、タスクを 1 つずつ実行してください。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: [
            '**Chrome や Edge の中でオープンソースの AI エージェントを使いたく、承認ステップとローカルモデルという選択肢を求め、ここで何もテストされていないことを理解している方には、試す価値があります。**',
            'Apache-2.0 で、開発は活発（最後のプッシュは2026年12月4日、リリース 0.3.0 は2026年10月15日）、モデルプロバイダーの料金を除けば無料です。トレードオフは、ページの内容が選んだモデルプロバイダーに送られること、ドキュメントによると一部の操作は見落とされて承認なしに実行されうること、ローカルモデルは単純なタスク向きであること、そして成功率と速度について PromptQuorum が確認できたデータがないことです。PromptQuorum はテストしていません。別のブラウザプロファイルとリスクの低いタスクから始めてください。',
          ],
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[Nanobrowser のウェブサイト](https://nanobrowser.ai) — 製品説明とインストールリンク、2026年12月23日に読み取った。',
            '[クイックスタート](https://nanobrowser.ai/docs/quickstart) — インストール手順、Chrome と Edge 125 の要件、対応ブラウザ。2026年10月18日更新、2026年12月23日に読み取った。',
            '[モデルのドキュメント](https://nanobrowser.ai/docs/models) — プロバイダー、ツール呼び出し、料金。2026年10月18日更新、2026年12月23日に読み取った。',
            '[ローカルモデルのドキュメント](https://nanobrowser.ai/docs/local-models) — Ollama と LM Studio の設定、推奨モデル。2026年10月18日更新、2026年12月23日に読み取った。',
            '[権限のドキュメント](https://nanobrowser.ai/docs/permissions) — Ask・Auto モード、サイトのルール、警告。2026年10月18日更新、2026年12月23日に読み取った。',
            '[トラブルシューティングのドキュメント](https://nanobrowser.ai/docs/troubleshooting) — エージェントが使えないページ、添付ファイル、非対応ブラウザ。2026年10月18日更新、2026年12月23日に読み取った。',
            '[プライバシーページ](https://nanobrowser.ai/docs/privacy) — データの流れ、テレメトリー、Chrome の権限、ウェブサイトの解析。2026年11月23日更新、2026年12月23日に読み取った。',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — GitHub 上のプライバシーポリシー。最終更新2026年10月13日、2026年12月23日に読み取った。',
            '[変更履歴](https://nanobrowser.ai/changelog) — バージョン 0.1.0 から 0.3.0、2026年12月23日に読み取った。',
            '[GitHub リポジトリと README](https://github.com/nanobrowser/nanobrowser) — ライセンス、インストール手順、対応ブラウザ、最後のプッシュ。2026年12月23日に読み取った。',
            '[リリース 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — 最新リリース、2026年10月15日公開、2026年12月23日に読み取った。',
            '[Chrome ウェブストアの掲載ページ](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=ja) — バージョン 0.3.0、2026年10月16日更新、無料。2026年11月20日に読み取った。2026年12月23日は同意画面でページを読み取れなかった。',
            '[Firefox アドオンの掲載ページ](https://addons.mozilla.org/ja/firefox/addon/nanobrowser-ai-web-agent/) — Manas と表示された公開元の Firefox 向け掲載ページ、2026年12月23日に読み取った。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Browser Use レビュー](/ja/power-local-llm/browser-use-review) — ブラウザエージェント向けのオープンソースの Python ライブラリと CLI。',
            '[BrowserOS レビュー](/ja/power-local-llm/browseros-review) — アシスタントを内蔵した AI ブラウザ。',
            '[LastBrowser レビュー](/ja/power-local-llm/lastbrowser-review) — AI サイドバー付きのデスクトップブラウザ。',
            '[Local Operator レビュー](/ja/power-local-llm/local-operator-review) — 自分のパソコンでコードを実行するデスクトップエージェントアプリ。',
            '[ローカル LLM ソフトウェアディレクトリ](/ja/directory) — ローカル AI ツールの全カタログ。',
          ],
        },
      },
    },
    pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-pt.webp',
      title: 'Resenha do Nanobrowser: agente de IA gratuito e de código aberto para Chrome e Edge',
      seoTitle: 'Resenha do Nanobrowser: extensão de IA grátis para Chrome',
      intro:
        'O Nanobrowser, às vezes escrito Nano Browser, é uma extensão de navegador gratuita e de código aberto para Chrome e Edge em que um agente de IA trabalha em um painel lateral: você descreve uma tarefa, e ele lê páginas, clica, digita e troca de aba por você. Ele usa o modelo de IA que você conectar, seja um provedor na nuvem ou um modelo local via Ollama ou LM Studio. Esta resenha se baseia no site, na documentação, no repositório do GitHub e na política de privacidade do projeto, lidos em 23 de dezembro de 2026; a PromptQuorum não testou a extensão.',
      metaDescription:
        'O Nanobrowser é uma extensão de IA gratuita e de código aberto para Chrome e Edge. Para onde vão os dados, modos Ask e Auto, Ollama, Firefox; não testado.',
      twitterDescription:
        'Resenha do Nanobrowser: um agente de IA gratuito e de código aberto no painel lateral do Chrome e do Edge. O que faz, para onde vão os dados e o que a PromptQuorum não conseguiu verificar.',
      audience:
        'Pessoas que querem um agente de IA dentro do próprio Chrome ou Edge, usuários de Ollama e LM Studio e leitores que comparam agentes de navegador',
      readTime: '7 min de leitura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'resenha do Nanobrowser',
        'extensão Nanobrowser',
        'Nanobrowser Ollama',
        'privacidade do Nanobrowser',
        'Nanobrowser é seguro',
        'Nanobrowser Firefox',
        'alternativas ao Nanobrowser',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**O Nanobrowser 0.3.0 é uma extensão gratuita (Apache-2.0) que executa um agente de IA no painel lateral do Chrome ou Edge com seu modelo.** Segundo a página de privacidade, o conteúdo vai ao provedor; com modelo local, fica no seu computador. A PromptQuorum não a testou.',
      quickAnswerTop: {
        pt: {
          question: 'O Nanobrowser é gratuito e pode usar um modelo local?',
          answer:
            'Segundo o site e a documentação do projeto, lidos em 23 de dezembro de 2026, a extensão é gratuita, sem conta, e você paga apenas ao seu provedor de modelos. Ela pode usar um modelo local do Ollama ou do LM Studio, mas o modelo precisa aceitar chamadas de ferramentas, e a documentação diz que os modelos locais funcionam melhor em tarefas curtas e claras. A PromptQuorum não a testou.',
          bullets: [
            'Segundo o README, a instalação é pela Chrome Web Store (o site também aponta para o Edge Add-ons); o README lista Firefox, Safari e outros navegadores Chromium como não compatíveis.',
            'Segundo a documentação, o modo Ask (o padrão) pergunta antes de enviar, excluir ou fazer upload; o modo Auto não.',
            'Segundo a documentação, a configuração local exige OLLAMA_ORIGINS no Ollama ou CORS no LM Studio e um contexto de pelo menos 16k tokens.',
            'Segundo a página de privacidade, as contagens de uso anônimas vêm ativadas por padrão e podem ser desligadas nas configurações.',
          ],
        },
      },
      toc: [
        { label: 'Resumo', anchor: 'tldr' },
        { label: 'Visão geral', anchor: 'overview' },
        { label: 'Como obter', anchor: 'get-it' },
        { label: 'Recursos', anchor: 'features' },
        { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
        { label: 'Preço e licença', anchor: 'pricing' },
        { label: 'Para quem é', anchor: 'who-should-use' },
        { label: 'Limites e pontos em aberto', anchor: 'who-should-not-use' },
        { label: 'Alternativas', anchor: 'alternatives' },
        { label: 'Perguntas frequentes', anchor: 'faq' },
        { label: 'Veredito', anchor: 'verdict' },
        { label: 'Fontes', anchor: 'sources' },
        { label: 'Leituras relacionadas', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Resumo',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'O Nanobrowser é uma extensão gratuita e de código aberto para Chrome e Edge em que um agente de IA lê páginas, clica e digita no seu próprio navegador com a sessão iniciada, usando um modelo na nuvem ou local que você conecta.' },
            { type: 'plain-terms', text: 'Segundo a documentação, você digita uma tarefa no painel lateral, o agente percorre suas abas abertas e pergunta antes de enviar, excluir ou fazer upload. O modelo lê as páginas, então o conteúdo vai para o modelo que você escolher.' },
          ],
          items: [
            'Manutenção: segundo o GitHub, lido em 23 de dezembro de 2026, o repositório recebeu o último push em 4 de dezembro de 2026 e a versão mais recente, a 0.3.0, é de 15 de outubro de 2026, então nenhum aviso de projeto parado se aplica.',
            'Licença: Apache-2.0; segundo o site e a documentação, a extensão é gratuita e você paga diretamente ao seu provedor de modelos.',
            'Reformulação: segundo o registro de alterações, a versão 0.3.0 reconstruiu a extensão em torno de um único agente, no lugar do planejador e do navegador anteriores.',
            'Modelos: a documentação diz que o modelo precisa aceitar chamadas de ferramentas; as opções de nuvem listadas incluem Anthropic, OpenAI, Google Gemini, AWS Bedrock, OpenRouter, xAI, DeepSeek e Mistral, ou qualquer endpoint compatível com a OpenAI.',
            'Navegadores: o README lista Chrome e Edge como compatíveis e Firefox, Safari e outros navegadores Chromium como não compatíveis.',
            'Segurança: a documentação de permissões diz que uma página da web poderia enganar o agente para abrir um endereço que leva seus dados para outro lugar e aconselha acompanhar as ações dele.',
          ],
          callouts: [
            { type: 'note', text: 'Esta resenha se baseia no site, na documentação, no repositório do GitHub e na política de privacidade do projeto, lidos em 23 de dezembro de 2026. A PromptQuorum não instalou nem executou o Nanobrowser, então taxas de sucesso, velocidade e custo por tarefa não foram avaliados. Um agente que clica e digita no seu navegador com a sessão iniciada pode executar ações que você não pretendia. Estas são informações gerais, não aconselhamento de segurança.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Visão geral',
          content: [
            '**O Nanobrowser é um agente de IA que trabalha dentro do seu próprio navegador com a sessão iniciada, e não em um navegador separado.** Segundo o README e o site, você descreve uma tarefa no painel lateral (aberto pelo ícone da barra de ferramentas ou com Alt+Shift+N), e o agente lê páginas, clica, digita e se move entre abas; várias tarefas podem rodar em grupos de abas separados. O início rápido diz que ele exige Chrome ou Edge 125 ou posterior.',
            'O README lista Chrome e Edge como compatíveis e Firefox, Safari e outros navegadores baseados em Chromium (Opera, Arc, Brave e outros) como não compatíveis, acrescentando que o Nanobrowser pode funcionar neles, mas eles não foram testados. O código está no GitHub sob a licença Apache 2.0; o repositório foi criado em 31 de dezembro de 2024, recebeu o último push em 4 de dezembro de 2026 e a versão mais recente, a 0.3.0, é de 15 de outubro de 2026, então o desenvolvimento está ativo.',
            'O registro de alterações diz que a versão 0.3.0 reconstruiu a extensão em torno de um único agente no painel lateral, e que a versão 0.2.0 passou as chamadas de modelos do LangChain para o Vercel AI SDK e removeu os provedores Groq, Cerebras e Llama API.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**O Nanobrowser se instala como qualquer extensão de navegador: adicione-o pela Chrome Web Store (há também um link para o Edge Add-ons) e conecte um modelo.** Não é preciso terminal, a não ser que você use um modelo local ou compile a partir do código-fonte.',
          ],
          columns: ['Caminho', 'Como obter'],
          rows: [
            { 'Caminho': 'Chrome Web Store', 'Como obter': '[Página do Nanobrowser](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=pt-BR) (grátis)' },
            { 'Caminho': 'Microsoft Edge', 'Como obter': '[Página no Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { 'Caminho': 'Site', 'Como obter': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { 'Caminho': 'Código-fonte', 'Como obter': '[GitHub](https://github.com/nanobrowser/nanobrowser) (Apache-2.0)' },
            { 'Caminho': 'Política de privacidade', 'Como obter': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { 'Caminho': 'Requisitos', 'Como obter': '[Início rápido](https://nanobrowser.ai/docs/quickstart): Chrome ou Edge 125+' },
            { 'Caminho': 'Compilar do código-fonte', 'Como obter': 'Node.js 24 LTS e pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: 'Versão abordada: 0.3.0, publicada em 15 de outubro de 2026 segundo o GitHub Releases (lido em 23 de dezembro de 2026). Última atualização upstream: um push em 4 de dezembro de 2026. A página da Chrome Web Store mostrou uma tela de consentimento em 23 de dezembro de 2026 e não pôde ser lida; em 20 de novembro de 2026 mostrava a 0.3.0, atualizada em 16 de outubro de 2026. A versão do GitHub traz apenas nanobrowser-0.3.0.zip, uma compilação descompactada para o modo de desenvolvedor.',
        },
        features: {
          id: 'features',
          title: 'Recursos',
          content: [
            '**Tudo abaixo são afirmações do projeto, tiradas do README ou da documentação; a PromptQuorum não testou nada disso.**',
          ],
          items: [
            '**Chat no painel lateral com tarefas em paralelo.** Várias tarefas podem rodar em grupos de abas separados, com anexos de imagens, arquivos e capturas de tela e resultados salvos em Downloads como CSV ou Markdown.',
            '**Modos Ask e Auto.** O modo Ask (o padrão) mostra um cartão de aprovação antes de enviar, excluir ou fazer upload; o modo Auto o dispensa. Pagamentos, senhas, códigos e concessões de acesso ficam sempre com você, segundo a documentação. A documentação acrescenta que o agente pode não perceber todas essas etapas.',
            '**Regras por site.** Cada site pode ser definido como Allow, Ask ou Block; a regra de um site prevalece sobre o modo e vale para o host exato.',
            '**Escolha de modelo por chat.** Você escolhe o modelo e o esforço de raciocínio em cada chat, e um botão Test models nas configurações marca os modelos sem chamadas de ferramentas.',
            '**Visão, se o modelo a aceitar.** Com um modelo de visão, o agente pode tirar capturas de tela e ver imagens anexadas; sem ele, lê as páginas como texto.',
            '**Atalhos, voz e memória.** Atalhos de prompts salvos acionados com uma barra, uma entrada Ask Nanobrowser about this no menu de clique direito para o texto selecionado, entrada de voz via OpenAI ou Gemini, memória persistente e resumo automático de chats longos.',
            '**Anexos.** Segundo a documentação de solução de problemas, é possível anexar imagens PNG, JPEG, WebP e GIF e arquivos de texto, com no máximo 25 MB por arquivo; arquivos PDF e Office não podem ser lidos nesta versão.',
            '**Histórico de chat com exportação.** Os chats podem ser exportados para Markdown, e o README lista interfaces em inglês, chinês simplificado e chinês tradicional. A entrada do changelog da versão 0.1.13 (22 de novembro de 2025) diz que uma interface em português do Brasil foi adicionada, o que a lista do README não mostra.',
            '**IDs de elementos.** O README diz que uma camada de controle sem modelo de IA dá a cada elemento da página um ID ligado a esse elemento, realiza entradas reais no navegador e verifica o estado antes de agir, usando a API de depuração do Chrome e o Puppeteer.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacidade e fluxo de dados',
          content: [
            '**Segundo a política de privacidade, o Nanobrowser não tem conta nem um servidor do Nanobrowser que receba chats ou páginas: suas mensagens, os arquivos anexados, o conteúdo das abas em que o agente trabalha e, com modelos de visão, as capturas de tela vão do seu navegador para o provedor de modelos que você escolher.** Com um modelo local do Ollama ou do LM Studio, a política diz que esses dados ficam no seu computador. Ela acrescenta que os valores de campos de senha, cartão e código de uso único são omitidos quando reconhecidos (talvez nem todos sejam reconhecidos) e que logins e cookies permanecem no navegador.',
            'Outros fluxos vêm dos textos de privacidade. A entrada de voz, se ativada, envia áudio ao modelo de voz da OpenAI ou do Google escolhido, e a política diz que o Nanobrowser não guarda gravações. Dois interruptores de telemetria, ambos ativados por padrão, enviam uma contagem diária anônima e totais diários de uso (número de tarefas, ferramentas usadas, códigos de erro) à PostHog nos Estados Unidos, guardados por um ano; a política diz que isso nunca inclui páginas, sites visitados, mensagens, arquivos nem chaves, e ambos podem ser desligados em Configurações, Dados. A desinstalação abre uma pesquisa opcional do Google Forms. A página de privacidade acrescenta que o site nanobrowser.ai usa o Google Analytics e que a extensão não usa.',
            'A página de privacidade lista as permissões do Chrome de que a extensão sempre precisa, incluindo o acesso a todos os sites e a permissão de depuração, e diz que o Chrome mostra uma barra com o texto "\'Nanobrowser\' started debugging this browser" enquanto o agente trabalha. A documentação de permissões acrescenta que uma página poderia enganar o agente para abrir um endereço que leva seus dados para outro lugar e que uma página pode ver o que o agente digita antes de qualquer envio; a página de privacidade diz que abrir páginas e digitar não pedem confirmação em nenhum modo e que nenhuma proteção contra injeção de prompt é perfeita. Os textos lidos têm data de 13 de outubro de 2026 (PRIVACY.md no GitHub), 18 de outubro de 2026 (documentação de permissões) e 23 de novembro de 2026 (página de privacidade); a PromptQuorum não inspecionou o tráfego de rede.',
          ],
          callouts: [
            { type: 'note', text: 'Estas são afirmações do próprio projeto, não resultados de auditoria. A própria página de privacidade aconselha começar por sites que você conhece, usar um perfil do Chrome separado, manter o modo Ask ativado e definir sites importantes, como e-mail ou banco, como Ask ou Block. Automatizar um site pode violar os termos de serviço dele, então confira-os antes de apontar um agente para um site. Estas são informações gerais, não aconselhamento de segurança nem jurídico.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Preço e licença',
          content: [
            '**A extensão é gratuita sob a licença Apache 2.0; você paga ao seu provedor de modelos pelo que usar.** A documentação de modelos diz que tarefas longas e páginas com muito texto custam mais, e a de modelos locais diz que um modelo local não custa nada para rodar.',
            'O site não mostra cadastro, assinatura nem plano pago, e a página da Chrome Web Store também não mostrava nenhum quando foi lida em 20 de novembro de 2026. As chaves de API ficam guardadas no navegador e são enviadas apenas ao respectivo provedor, segundo a documentação.',
          ],
          columns: ['Item', 'Custo', 'Observações'],
          rows: [
            { 'Item': 'Extensão', 'Custo': 'Grátis', 'Observações': 'Apache-2.0, sem conta' },
            { 'Item': 'Modelo na nuvem', 'Custo': 'Tarifa do provedor', 'Observações': 'Cobrado pelo provedor' },
            { 'Item': 'Modelo local', 'Custo': 'Grátis para rodar', 'Observações': 'Seu hardware, contexto 16k+' },
          ],
          note: 'Os custos dependem do provedor e da tarefa. A PromptQuorum não mediu o custo por tarefa.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            'Pessoas que querem um agente de IA dentro do Chrome ou Edge com a sessão iniciada, com uma etapa de aprovação visível antes de ações sensíveis.',
            'Usuários de Ollama ou LM Studio que querem experimentar um agente de navegador com um modelo local e aceitam que a documentação aconselhe tarefas curtas e claras.',
            'Desenvolvedores que querem uma base de código Apache-2.0 que possam compilar a partir do código-fonte com Node.js 24 LTS e pnpm 10.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limites e pontos em aberto',
          content: [
            '**O Nanobrowser não combina se o conteúdo das páginas não pode chegar a um modelo de terceiros ou se uma ação perdida pode custar dinheiro ou dados.** Vários pontos continuam em aberto.',
          ],
          items: [
            'Não combina: tarefas em que um clique despercebido causa dano; a documentação diz que botões só com ícone, interruptores de salvamento automático e ações de arrastar e soltar podem passar despercebidos e rodar sem aprovação, mesmo no modo Ask.',
            'Não combina: Firefox, Safari ou outros navegadores Chromium, que o README lista como não compatíveis e não testados.',
            'Não combina: páginas que o agente não consegue ler nem operar, que a documentação de solução de problemas lista como páginas chrome:// e edge://, páginas de outras extensões, Chrome Web Store e Edge Add-ons, endereços file: e PDFs no visualizador de PDF do navegador.',
            'Ponto em aberto: taxas de sucesso, velocidade e custo por tarefa; as fontes não trazem nenhum benchmark e a PromptQuorum não rodou nenhum.',
            'Ponto em aberto: quão bem os modelos locais conduzem o agente; o README e a documentação citam o Qwen3.8 27B como o modelo local recomendado e pedem um contexto de pelo menos 16k tokens, mas não dão números de qualidade.',
            'Ponto em aberto: a entidade jurídica por trás do projeto; os textos de privacidade citam apenas "a equipe do Nanobrowser" com endereços de contato, sem nome de empresa, endereço ou país.',
            'Ponto em aberto: se as afirmações de privacidade se confirmam na prática; a PromptQuorum não encontrou nenhuma auditoria independente.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativas',
          content: [
            '**O Nanobrowser é uma extensão de navegador; as alternativas do mesmo segmento do diretório são uma biblioteca Python, navegadores de IA completos e um agente de desktop.** As linhas repetem o que a página de resenha da PromptQuorum vinculada diz sobre cada ferramenta, e essas páginas citam as próprias fontes e datas de leitura. A PromptQuorum não comparou as ferramentas na prática.',
          ],
          columns: ['Ferramenta', 'Segundo a resenha'],
          rows: [
            { 'Ferramenta': 'Nanobrowser', 'Segundo a resenha': 'Extensão para Chrome e Edge; Apache-2.0; modelos na nuvem ou locais' },
            { 'Ferramenta': '[Browser Use](/pt/power-local-llm/browser-use-review)', 'Segundo a resenha': 'Biblioteca Python e CLI para programar um agente de navegador; MIT; nuvem paga opcional' },
            { 'Ferramenta': '[BrowserOS](/pt/power-local-llm/browseros-review)', 'Segundo a resenha': 'Navegador de IA (fork do Chromium) para Mac, Windows e Linux; AGPL-3.0' },
            { 'Ferramenta': '[LastBrowser](/pt/power-local-llm/lastbrowser-review)', 'Segundo a resenha': 'Navegador para Windows (prévia Linux) e barra Sidekick de IA' },
            { 'Ferramenta': '[Local Operator](/pt/power-local-llm/local-operator-review)', 'Segundo a resenha': 'App de agente de desktop que escreve e executa código no seu computador' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O Nanobrowser é seguro?',
              a: 'A PromptQuorum não testou o Nanobrowser e não pode avaliar sua segurança. Segundo a página de privacidade (atualizada em 23 de novembro de 2026), nenhum servidor do Nanobrowser recebe chats ou páginas, o conteúdo das páginas vai para o provedor de modelos que você escolher e nenhuma proteção contra injeção de prompt é perfeita. A página aconselha começar por sites que você conhece, usar um perfil do Chrome separado e manter o modo Ask ativado. Ela também lista o acesso a todos os sites entre as permissões de que a extensão sempre precisa.',
            },
            {
              q: 'O Nanobrowser funciona no Firefox ou no Brave?',
              a: 'O README lista apenas Chrome e Edge como compatíveis e Firefox, Safari e outros navegadores baseados em Chromium, como Opera, Arc e Brave, como não compatíveis; diz que o Nanobrowser pode funcionar neles, mas eles não foram testados. Existe uma página no Firefox Add-ons chamada Nanobrowser: Agente Web de IA e Automação, de um editor exibido como Manas (versão 0.4.1, 90 usuários, última atualização em 29 de julho de 2026, quando lida em 23 de dezembro de 2026), mas o README e as páginas de documentação lidas não apontam para ela, então a PromptQuorum não sabe dizer se o projeto está por trás dela. A PromptQuorum não experimentou nenhuma dessas opções.',
            },
            {
              q: 'Como conecto o Ollama ou o LM Studio?',
              a: 'Segundo a documentação, defina OLLAMA_ORIGINS como chrome-extension://* e reinicie o Ollama; depois informe http://localhost:11434 como endereço do servidor e clique em Test models. O LM Studio exige Enable CORS nas configurações de Developer, com o servidor na porta 1234. Carregue o modelo com um contexto de pelo menos 16k tokens.',
            },
            {
              q: 'Qual modelo local o Nanobrowser recomenda?',
              a: 'O README e a documentação de modelos locais citam o Qwen3.8 27B como o modelo que recomendam atualmente, que também consegue ler imagens, e dizem que os modelos locais funcionam melhor em tarefas simples e claras. O modelo precisa aceitar chamadas de ferramentas. A PromptQuorum não o executou, então não sabe dizer qual é o desempenho dele.',
            },
            {
              q: 'O agente pode agir sem me perguntar?',
              a: 'No modo Auto, ele envia, exclui e faz upload sem perguntar, mas pagamentos, senhas, números de cartão, códigos de uso único e concessões de acesso continuam com você. A documentação acrescenta que o agente pode não perceber todas essas etapas. Uma regra de site definida como Ask força uma pergunta mesmo no modo Auto, e Block impede o agente de abrir o site. A documentação também diz que o agente pode deixar passar algumas mudanças, como botões só com ícone, e então executá-las sem perguntar.',
            },
            {
              q: 'Quais páginas o agente não consegue usar?',
              a: 'Segundo a documentação de solução de problemas, o agente não consegue ler nem operar páginas chrome:// e edge://, páginas de outras extensões, a Chrome Web Store e o Edge Add-ons, endereços file:, PDFs abertos no visualizador de PDF do navegador e sites definidos como Block. Arquivos PDF e Office também não podem ser anexados nesta versão.',
            },
            {
              q: 'O que mudou na versão 0.3.0?',
              a: 'Segundo o registro de alterações, a versão 0.3.0 reconstruiu a extensão em torno de um único agente, no lugar do planejador e do navegador anteriores, e lista os modos Ask e Auto, regras por site, anexos, prompts salvos e entrada de voz. Segundo o README, cada elemento da página tem um ID ligado a esse elemento, então um ID desatualizado falha em vez de apontar para outro elemento.',
            },
            {
              q: 'Várias tarefas podem rodar ao mesmo tempo com um modelo local?',
              a: 'Elas podem começar em grupos de abas separados, mas a documentação diz que cada servidor do Ollama ou do LM Studio atende uma solicitação por vez, então as tarefas locais entram em fila; servidores adicionados pelo provedor compatível com a OpenAI, como llama.cpp ou vLLM, não entram em fila, então com um servidor que atende uma solicitação por vez, rode uma tarefa de cada vez.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: [
            '**O Nanobrowser vale a tentativa se você quer um agente de IA de código aberto dentro do Chrome ou Edge, com etapas de aprovação e a opção de um modelo local, e aceita que nada foi testado aqui.**',
            'Ele é Apache-2.0, tem desenvolvimento ativo (último push em 4 de dezembro de 2026, versão 0.3.0 em 15 de outubro de 2026) e é gratuito, exceto pelo que o seu provedor de modelos cobrar. As contrapartidas: o conteúdo das páginas vai para o provedor de modelos que você escolher, a documentação diz que algumas ações podem passar despercebidas e rodar sem aprovação, os modelos locais funcionam melhor em tarefas simples, e as taxas de sucesso e a velocidade não se apoiam em dados que a PromptQuorum pudesse verificar. A PromptQuorum não o testou; comece com um perfil de navegador separado e tarefas de baixo risco.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do Nanobrowser](https://nanobrowser.ai) — descrição do produto e links de instalação, lido em 23 de dezembro de 2026.',
            '[Início rápido](https://nanobrowser.ai/docs/quickstart) — etapas de instalação, requisito de Chrome e Edge 125 e navegadores compatíveis, atualizado em 18 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Documentação de modelos](https://nanobrowser.ai/docs/models) — provedores, chamadas de ferramentas e preços, atualizado em 18 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Documentação de modelos locais](https://nanobrowser.ai/docs/local-models) — configuração do Ollama e do LM Studio e modelo recomendado, atualizado em 18 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Documentação de permissões](https://nanobrowser.ai/docs/permissions) — modos Ask e Auto, regras de site e avisos, atualizado em 18 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Documentação de solução de problemas](https://nanobrowser.ai/docs/troubleshooting) — páginas que o agente não consegue usar, anexos e navegadores não compatíveis, atualizado em 18 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Página de privacidade](https://nanobrowser.ai/docs/privacy) — fluxos de dados, telemetria, permissões do Chrome e análise do site, atualizado em 23 de novembro de 2026, lido em 23 de dezembro de 2026.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — política de privacidade no GitHub, última atualização em 13 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Registro de alterações](https://nanobrowser.ai/changelog) — versões 0.1.0 a 0.3.0, lido em 23 de dezembro de 2026.',
            '[Repositório do GitHub e README](https://github.com/nanobrowser/nanobrowser) — licença, etapas de instalação, navegadores compatíveis e último push, lido em 23 de dezembro de 2026.',
            '[Versão 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — versão mais recente, publicada em 15 de outubro de 2026, lido em 23 de dezembro de 2026.',
            '[Página da Chrome Web Store](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=pt-BR) — versão 0.3.0, atualizada em 16 de outubro de 2026, gratuita, lido em 20 de novembro de 2026; uma tela de consentimento bloqueou a página em 23 de dezembro de 2026.',
            '[Página do Firefox Add-ons](https://addons.mozilla.org/pt-BR/firefox/addon/nanobrowser-ai-web-agent/) — a página do Firefox de um editor exibido como Manas, lido em 23 de dezembro de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Resenha do Browser Use](/pt/power-local-llm/browser-use-review) — uma biblioteca Python e CLI de código aberto para agentes de navegador.',
            '[Resenha do BrowserOS](/pt/power-local-llm/browseros-review) — um navegador de IA com assistente integrado.',
            '[Resenha do LastBrowser](/pt/power-local-llm/lastbrowser-review) — um navegador de desktop com barra lateral de IA.',
            '[Resenha do Local Operator](/pt/power-local-llm/local-operator-review) — um app de agente de desktop que executa código no seu computador.',
            '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
          ],
        },
      },
    },
    zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-zh.webp',
      title: 'Nanobrowser 点评：面向 Chrome 和 Edge 的免费开源 AI 浏览器智能体',
      seoTitle: 'Nanobrowser 点评：Chrome免费AI智能体扩展',
      intro:
        'Nanobrowser（有时写作 Nano Browser）是适用于 Chrome 和 Edge 的免费开源浏览器扩展，AI 智能体在侧边栏中工作：你描述一项任务，它就替你读取页面、点击、输入并切换标签页。它使用你连接的 AI 模型，可以是云端服务商，也可以是通过 Ollama 或 LM Studio 运行的本地模型。本点评基于项目的网站、文档、GitHub 仓库和隐私政策（2026年12月23日读取）；PromptQuorum 没有测试过这个扩展。',
      metaDescription:
        'Nanobrowser 是适用于 Chrome 和 Edge 的免费开源 AI 浏览器扩展。页面数据去向、Ask 与 Auto 模式、Ollama 设置、Firefox 现状；未经测试。',
      twitterDescription:
        'Nanobrowser 点评：Chrome 和 Edge 侧边栏中的免费开源 AI 智能体。它能做什么、页面数据去向，以及 PromptQuorum 无法核实的内容。',
      audience:
        '想在自己的 Chrome 或 Edge 中使用 AI 智能体的人、Ollama 和 LM Studio 用户，以及正在比较浏览器智能体的读者',
      readTime: '7 分钟阅读',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'Nanobrowser 点评',
        'Nanobrowser 扩展',
        'Nanobrowser Ollama',
        'Nanobrowser 隐私',
        'Nanobrowser 安全吗',
        'Nanobrowser Firefox',
        'Nanobrowser 替代品',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 是一个免费的 Apache-2.0 扩展，在 Chrome 或 Edge 侧边栏中运行 AI 智能体，使用你的云端或本地模型。** 据其隐私页面，页面内容会发送给你的模型服务商；本地模型则留在你的电脑上。PromptQuorum 没有测试过它。',
      quickAnswerTop: {
        zh: {
          question: 'Nanobrowser 免费吗，能使用本地模型吗？',
          answer:
            '据项目网站和文档（2026年12月23日读取），该扩展免费且无需账号，你只需向模型服务商付费。它可以使用本地的 Ollama 或 LM Studio 模型，但模型必须支持工具调用，文档称本地模型最适合简短、明确的任务。PromptQuorum 没有测试过它。',
          bullets: [
            '据 README，从 Chrome 网上应用店安装（网站也链接了 Edge 加载项）；README 将 Firefox、Safari 和其他 Chromium 浏览器列为不支持。',
            '据文档，Ask 模式（默认）在提交、发送、删除或上传前会询问，Auto 模式不会。',
            '据文档，本地设置需要 Ollama 的 OLLAMA_ORIGINS 或 LM Studio 的 CORS，以及至少 16k 词元的上下文。',
            '据隐私页面，匿名使用计数默认开启，可在设置中关闭。',
          ],
        },
      },
      toc: [
        { label: '要点', anchor: 'tldr' },
        { label: '概览', anchor: 'overview' },
        { label: '获取方式', anchor: 'get-it' },
        { label: '功能', anchor: 'features' },
        { label: '隐私与数据流向', anchor: 'privacy' },
        { label: '价格与许可证', anchor: 'pricing' },
        { label: '适合谁', anchor: 'who-should-use' },
        { label: '局限与未解决的问题', anchor: 'who-should-not-use' },
        { label: '替代品', anchor: 'alternatives' },
        { label: '常见问题', anchor: 'faq' },
        { label: '结论', anchor: 'verdict' },
        { label: '来源', anchor: 'sources' },
        { label: '相关阅读', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '要点',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Nanobrowser 是适用于 Chrome 和 Edge 的免费开源扩展，AI 智能体在你已登录的浏览器中读取页面、点击和输入，使用你自己连接的云端或本地模型。' },
            { type: 'plain-terms', text: '据其文档，你在侧边栏输入任务，智能体会处理你打开的标签页，并在提交、发送、删除或上传前询问。模型会读取页面，因此页面内容会发送给你所选的模型。' },
          ],
          items: [
            '维护情况：据 GitHub（2026年12月23日读取），仓库最后一次推送在2026年12月4日，最新版本 0.3.0 发布于2026年10月15日，因此不适用项目停滞警告。',
            '许可证：Apache-2.0；据网站和文档，该扩展免费，你直接向模型服务商付费。',
            '重构：据更新日志，0.3.0 版围绕单一智能体重新构建了扩展，取代了此前的规划器和导航器。',
            '模型：文档称模型必须支持工具调用；列出的云端选项包括 Anthropic、OpenAI、Google Gemini、AWS Bedrock、OpenRouter、xAI、DeepSeek 和 Mistral，或任何兼容 OpenAI 的端点。',
            '浏览器：README 将 Chrome 和 Edge 列为支持，将 Firefox、Safari 和其他 Chromium 浏览器列为不支持。',
            '安全：权限文档称，网页可能诱使智能体打开会把你的数据带往别处的地址，并建议留意其操作。',
          ],
          callouts: [
            { type: 'note', text: '本点评基于项目的网站、文档、GitHub 仓库和隐私政策（2026年12月23日读取）。PromptQuorum 没有安装或运行过 Nanobrowser，因此未评估成功率、速度和每项任务的成本。在你已登录的浏览器中点击和输入的智能体，可能执行你并不想要的操作。以上为一般信息，不构成安全建议。' },
          ],
        },
        overview: {
          id: 'overview',
          title: '概览',
          content: [
            '**Nanobrowser 是一个在你自己已登录的浏览器内工作的 AI 智能体，而不是在单独的浏览器里。** 据 README 和网站，你在侧边栏（通过工具栏图标或 Alt+Shift+N 打开）描述任务，智能体就会读取页面、点击、输入并在标签页之间切换，多项任务可在不同的标签组中运行。快速入门称它需要 Chrome 或 Edge 125 或更新版本。',
            'README 将 Chrome 和 Edge 列为支持，将 Firefox、Safari 和其他基于 Chromium 的浏览器（Opera、Arc、Brave 等）列为不支持，并补充说 Nanobrowser 可能在其中运行，但未经测试。代码以 Apache License 2.0 发布在 GitHub 上；仓库创建于2024年12月31日，最后一次推送在2026年12月4日，最新版本 0.3.0 发布于2026年10月15日，因此开发仍然活跃。',
            '更新日志称，0.3.0 版围绕侧边栏中的单一智能体重新构建了扩展，0.2.0 版把模型调用从 LangChain 迁移到 Vercel AI SDK，并移除了 Groq、Cerebras 和 Llama API 服务商。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**Nanobrowser 的安装方式与其他浏览器扩展相同：从 Chrome 网上应用店添加（也链接了 Edge 加载项页面），然后连接一个模型。** 除非使用本地模型或从源代码构建，否则不需要终端。',
          ],
          columns: ['途径', '获取方式'],
          rows: [
            { '途径': 'Chrome 网上应用店', '获取方式': '[Nanobrowser 页面](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=zh-CN)（免费）' },
            { '途径': 'Microsoft Edge', '获取方式': '[Edge 加载项页面](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { '途径': '网站', '获取方式': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { '途径': '源代码', '获取方式': '[GitHub](https://github.com/nanobrowser/nanobrowser)（Apache-2.0）' },
            { '途径': '隐私政策', '获取方式': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { '途径': '系统要求', '获取方式': '[快速入门](https://nanobrowser.ai/docs/quickstart)：Chrome 或 Edge 125+' },
            { '途径': '从源码构建', '获取方式': 'Node.js 24 LTS 和 pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: '所述版本：0.3.0，据 GitHub Releases 发布于2026年10月15日（2026年12月23日读取）。最近一次上游更新：2026年12月4日的一次推送。Chrome 网上应用店页面在2026年12月23日显示同意页面，无法读取；2026年11月20日该页显示 0.3.0，更新于2026年10月16日。GitHub 发布只提供 nanobrowser-0.3.0.zip，这是用于开发者模式的未打包构建。',
        },
        features: {
          id: 'features',
          title: '功能',
          content: [
            '**以下均为项目在 README 或文档中的说法，PromptQuorum 未对其中任何一项做过测试。**',
          ],
          items: [
            '**支持并行任务的侧边栏聊天。** 多项任务可在不同的标签组中运行，支持图片、文件和截图附件，结果以 CSV 或 Markdown 保存到下载文件夹。',
            '**Ask 与 Auto 模式。** Ask 模式（默认）在提交、发送、删除或上传前显示批准卡片，Auto 模式则跳过。据文档，付款、密码、验证码和授权访问始终交给你处理。文档补充说，智能体可能无法识别每一个这样的步骤。',
            '**按站点设置规则。** 每个站点可设为 Allow、Ask 或 Block；站点规则优先于模式，并按完全相同的主机名匹配。',
            '**每个聊天单独选模型。** 你可为每个聊天选择模型和推理强度，设置中的 Test models 按钮会标出不支持工具调用的模型。',
            '**模型支持时可使用视觉。** 使用视觉模型时，智能体可以截图并查看附加的图片；没有视觉模型时，它以文本形式读取页面。',
            '**快捷方式、语音和记忆。** 用斜杠触发已保存的提示词快捷方式，右键菜单中有针对所选文本的 Ask Nanobrowser about this，可通过 OpenAI 或 Gemini 语音输入，还有持久记忆和长聊天的自动摘要。',
            '**附件。** 据故障排除文档，可附加 PNG、JPEG、WebP 和 GIF 图片及文本文件，每个文件最大 25 MB；此版本无法读取 PDF 和 Office 文件。',
            '**可导出的聊天记录。** 聊天可导出为 Markdown，README 列出的界面语言为英语、简体中文和繁体中文。更新日志中 v0.1.13（2025年11月22日）一条称新增了巴西葡萄牙语界面，README 的列表中没有这一项。',
            '**元素 ID。** README 称，不含 AI 模型的控制层会为每个页面元素分配与该元素绑定的 ID，执行真实的浏览器输入，并在操作前检查状态，使用 Chrome 的调试器 API 和 Puppeteer。',
          ],
        },
        privacy: {
          id: 'privacy',
          title: '隐私与数据流向',
          content: [
            '**据其隐私政策，Nanobrowser 没有账号，也没有接收聊天或页面的 Nanobrowser 服务器：你的消息、附加的文件、智能体所处理标签页的内容，以及使用视觉模型时的截图，都会从你的浏览器发送给你所选的模型服务商。** 使用本地的 Ollama 或 LM Studio 模型时，政策称这些数据留在你的电脑上。政策还称，密码、银行卡和一次性验证码字段的值在被识别时会被省略（不一定能识别每一个），登录状态和 Cookie 留在浏览器中。',
            '其他数据流向来自隐私文本。语音输入如果启用，会把音频发送给所选的 OpenAI 或 Google 语音模型，政策称 Nanobrowser 不保存录音。两个遥测开关默认均为开启，会把匿名的每日计数和每日使用汇总（任务数、使用的工具、错误代码）发送给美国的 PostHog，保存一年；政策称其中从不包含页面、访问的站点、消息、文件或密钥，两者都可在设置的数据选项中关闭。卸载时会打开一个可选的 Google 表单调查。隐私页面还补充说，网站 nanobrowser.ai 使用 Google Analytics，而扩展不使用。',
            '隐私页面列出了扩展始终需要的 Chrome 权限，包括访问所有网站和调试器权限，并称智能体工作时 Chrome 会显示一条写着“\'Nanobrowser\' started debugging this browser”（“Nanobrowser”已开始调试此浏览器）的提示栏。权限文档补充说，页面可能诱使智能体打开会把你的数据带往别处的地址，而且在任何内容发送之前，页面可以看到智能体输入的内容；隐私页面称，打开页面和输入在任何模式下都不会询问，且没有任何防提示词注入的保护是完美的。所读文本的日期为2026年10月13日（GitHub 上的 PRIVACY.md）、2026年10月18日（权限文档）和2026年11月23日（隐私页面）；PromptQuorum 没有检查网络流量。',
          ],
          callouts: [
            { type: 'note', text: '这些是项目自己的说法，不是审计结果。隐私页面本身建议从你熟悉的站点开始，使用单独的 Chrome 配置文件，保持 Ask 模式开启，并把邮箱或网银等重要站点设为 Ask 或 Block。自动化某个网站可能违反其服务条款，在让智能体访问某个站点之前请先查看条款。以上为一般信息，不构成安全或法律建议。' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '价格与许可证',
          content: [
            '**该扩展在 Apache License 2.0 下免费，你按使用量向模型服务商付费。** 模型文档称，长任务和文字很多的页面成本更高，本地模型文档称运行本地模型不花钱。',
            '网站上没有注册、订阅或付费档位，2026年11月20日读取的 Chrome 网上应用店页面上也没有。据文档，API 密钥存储在浏览器中，只发送给各自的服务商。',
          ],
          columns: ['项目', '费用', '备注'],
          rows: [
            { '项目': '扩展', '费用': '免费', '备注': 'Apache-2.0，无需账号' },
            { '项目': '云端模型', '费用': '服务商价格', '备注': '由服务商计费' },
            { '项目': '本地模型', '费用': '运行免费', '备注': '自备硬件，16k 以上上下文' },
          ],
          note: '费用取决于服务商和任务。PromptQuorum 没有测量每项任务的成本。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '想在已登录的 Chrome 或 Edge 中使用 AI 智能体，并希望敏感操作前有可见批准步骤的人。',
            '想用本地模型试用浏览器智能体、并接受文档建议只做简短明确任务的 Ollama 或 LM Studio 用户。',
            '想要一个可用 Node.js 24 LTS 和 pnpm 10 从源码构建的 Apache-2.0 代码库的开发者。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '局限与未解决的问题',
          content: [
            '**如果页面内容不能发送给第三方模型，或者一次漏掉的操作可能损失金钱或数据，Nanobrowser 就不太合适。** 还有几个问题悬而未决。',
          ],
          items: [
            '不适合：一次不被注意的点击就会造成损害的任务；文档称，仅有图标的按钮、自动保存的开关和拖放操作可能被漏掉，随后在没有批准的情况下执行，即使在 Ask 模式下也是如此。',
            '不适合：Firefox、Safari 或其他 Chromium 浏览器，README 将其列为不支持且未经测试。',
            '不适合：智能体无法读取或操作的页面，故障排除文档列出的有 chrome:// 和 edge:// 页面、其他扩展的页面、Chrome 网上应用店和 Edge 加载项、file: 地址，以及浏览器 PDF 查看器中的 PDF。',
            '未解决：任务成功率、速度和每项任务的成本；来源中没有基准测试，PromptQuorum 也没有做过。',
            '未解决：本地模型驱动智能体的效果如何；README 和文档把 Qwen3.8 27B 列为推荐的本地模型，并要求至少 16k 词元的上下文，但没有给出质量数据。',
            '未解决：项目背后的法律实体；隐私文本只提到带联系地址的“Nanobrowser 团队”，没有给出公司名称、地址或国家。',
            '未解决：隐私声明在实践中是否属实；PromptQuorum 没有找到独立审计。',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '替代品',
          content: [
            '**Nanobrowser 是浏览器扩展；同一目录分类中的替代品是一个 Python 库、完整的 AI 浏览器和一个桌面智能体。** 表中各行转述了所链接的 PromptQuorum 点评页面对该工具的说法，这些页面有各自的来源和读取日期。PromptQuorum 没有实际对比过这些工具。',
          ],
          columns: ['工具', '据其点评页面'],
          rows: [
            { '工具': 'Nanobrowser', '据其点评页面': 'Chrome 和 Edge 扩展；Apache-2.0；云端或本地模型' },
            { '工具': '[Browser Use](/zh/power-local-llm/browser-use-review)', '据其点评页面': '用于编写浏览器智能体的 Python 库和 CLI；MIT；可选付费云' },
            { '工具': '[BrowserOS](/zh/power-local-llm/browseros-review)', '据其点评页面': '面向 Mac、Windows 和 Linux 的 AI 浏览器（Chromium 分支）；AGPL-3.0' },
            { '工具': '[LastBrowser](/zh/power-local-llm/lastbrowser-review)', '据其点评页面': '内置 Sidekick AI 侧边栏的 Windows 浏览器（Linux 为预览版）' },
            { '工具': '[Local Operator](/zh/power-local-llm/local-operator-review)', '据其点评页面': '在你的电脑上编写并运行代码的桌面智能体应用' },
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Nanobrowser 安全吗？',
              a: 'PromptQuorum 没有测试过 Nanobrowser，无法评定其安全性。据其隐私页面（更新于2026年11月23日），没有 Nanobrowser 服务器接收聊天或页面，页面内容会发送给你所选的模型服务商，且没有任何防提示词注入的保护是完美的。该页面建议从你熟悉的站点开始、使用单独的 Chrome 配置文件并保持 Ask 模式开启。它还把访问所有网站列为扩展始终需要的权限之一。',
            },
            {
              q: 'Nanobrowser 能在 Firefox 或 Brave 中使用吗？',
              a: 'README 只把 Chrome 和 Edge 列为支持，把 Firefox、Safari 以及 Opera、Arc、Brave 等其他基于 Chromium 的浏览器列为不支持；它称 Nanobrowser 可能在其中运行，但未经测试。Firefox 加载项中有一个名为 Nanobrowser:AI Web Agent、发布者显示为 Manas 的页面（2026年12月23日读取时为版本 0.4.1、90 位用户、最近更新于2026年7月29日），但所读的 README 和文档页面都没有链接到它，因此 PromptQuorum 无法判断项目是否在其背后。PromptQuorum 没有试用过其中任何一个。',
            },
            {
              q: '如何连接 Ollama 或 LM Studio？',
              a: '据文档，把 OLLAMA_ORIGINS 设为 chrome-extension://* 并重启 Ollama，然后输入 http://localhost:11434 作为服务器地址并点击 Test models。LM Studio 需要在 Developer 设置中启用 Enable CORS，服务器使用 1234 端口。加载模型时使用至少 16k 词元的上下文。',
            },
            {
              q: 'Nanobrowser 推荐哪个本地模型？',
              a: 'README 和本地模型文档把 Qwen3.8 27B 列为目前推荐的模型（它还能读取图像），并称本地模型最适合简单、明确的任务。模型必须支持工具调用。PromptQuorum 没有运行过它，因此无法说明其表现如何。',
            },
            {
              q: '智能体能不经询问就行动吗？',
              a: '在 Auto 模式下，它会不经询问就提交、发送、删除和上传，但付款、密码、银行卡号、一次性验证码和授权访问仍交给你。文档补充说，智能体可能无法识别每一个这样的步骤。设为 Ask 的站点规则即使在 Auto 模式下也会强制询问，Block 则阻止智能体打开该站点。文档还指出，智能体可能漏掉某些变化，例如仅有图标的按钮，然后不经询问就执行。',
            },
            {
              q: '智能体无法使用哪些页面？',
              a: '据故障排除文档，智能体无法读取或操作 chrome:// 和 edge:// 页面、其他扩展的页面、Chrome 网上应用店和 Edge 加载项、file: 地址、在浏览器 PDF 查看器中打开的 PDF，以及设为 Block 的站点。此版本也无法附加 PDF 和 Office 文件。',
            },
            {
              q: '0.3.0 版有什么变化？',
              a: '据更新日志，0.3.0 版围绕单一智能体重新构建了扩展，取代了此前的规划器和导航器，并列出了 Ask 与 Auto 模式、按站点规则、附件、已保存的提示词和语音输入。据 README，每个页面元素都有与该元素绑定的 ID，因此过期的 ID 会失败，而不是指向另一个元素。',
            },
            {
              q: '使用本地模型时可以同时运行多项任务吗？',
              a: '它们可以在不同的标签组中启动，但文档称每个 Ollama 或 LM Studio 服务器一次只处理一个请求，因此本地任务会排队；通过兼容 OpenAI 的服务商添加的服务器（如 llama.cpp 或 vLLM）不会排队，所以对于一次只处理一个请求的服务器，请一次只运行一项任务。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: [
            '**如果你想在 Chrome 或 Edge 中使用开源 AI 智能体，要有批准步骤并可选用本地模型，同时接受这里没有做过任何测试，那么 Nanobrowser 值得一试。**',
            '它采用 Apache-2.0，开发活跃（最后一次推送在2026年12月4日，0.3.0 版发布于2026年10月15日），除模型服务商收费外免费。需要权衡的是：页面内容会发送给你所选的模型服务商，文档称某些操作可能被漏掉并在未经批准的情况下执行，本地模型最适合简单任务，而成功率和速度没有 PromptQuorum 能核实的数据支撑。PromptQuorum 没有测试过它；请先使用单独的浏览器配置文件和低风险任务。',
          ],
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[Nanobrowser 网站](https://nanobrowser.ai) — 产品说明和安装链接，2026年12月23日读取。',
            '[快速入门](https://nanobrowser.ai/docs/quickstart) — 安装步骤、Chrome 和 Edge 125 的要求及支持的浏览器，更新于2026年10月18日，2026年12月23日读取。',
            '[模型文档](https://nanobrowser.ai/docs/models) — 服务商、工具调用和价格，更新于2026年10月18日，2026年12月23日读取。',
            '[本地模型文档](https://nanobrowser.ai/docs/local-models) — Ollama 和 LM Studio 设置及推荐模型，更新于2026年10月18日，2026年12月23日读取。',
            '[权限文档](https://nanobrowser.ai/docs/permissions) — Ask 与 Auto 模式、站点规则和警告，更新于2026年10月18日，2026年12月23日读取。',
            '[故障排除文档](https://nanobrowser.ai/docs/troubleshooting) — 智能体无法使用的页面、附件和不支持的浏览器，更新于2026年10月18日，2026年12月23日读取。',
            '[隐私页面](https://nanobrowser.ai/docs/privacy) — 数据流向、遥测、Chrome 权限和网站分析，更新于2026年11月23日，2026年12月23日读取。',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — GitHub 上的隐私政策，最后更新于2026年10月13日，2026年12月23日读取。',
            '[更新日志](https://nanobrowser.ai/changelog) — 0.1.0 至 0.3.0 版，2026年12月23日读取。',
            '[GitHub 仓库和 README](https://github.com/nanobrowser/nanobrowser) — 许可证、安装步骤、支持的浏览器和最近一次推送，2026年12月23日读取。',
            '[0.3.0 版发布](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — 最新版本，发布于2026年10月15日，2026年12月23日读取。',
            '[Chrome 网上应用店页面](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=zh-CN) — 0.3.0 版，更新于2026年10月16日，免费，2026年11月20日读取；2026年12月23日同意页面挡住了该页面。',
            '[Firefox 加载项页面](https://addons.mozilla.org/zh-CN/firefox/addon/nanobrowser-ai-web-agent/) — 发布者显示为 Manas 的 Firefox 页面，2026年12月23日读取。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Browser Use 点评](/zh/power-local-llm/browser-use-review) — 面向浏览器智能体的开源 Python 库和 CLI。',
            '[BrowserOS 点评](/zh/power-local-llm/browseros-review) — 内置助手的 AI 浏览器。',
            '[LastBrowser 点评](/zh/power-local-llm/lastbrowser-review) — 带 AI 侧边栏的桌面浏览器。',
            '[Local Operator 点评](/zh/power-local-llm/local-operator-review) — 在你的电脑上运行代码的桌面智能体应用。',
            '[本地大模型软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
          ],
        },
      },
    },
    ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-ar.webp',
      title: 'مراجعة Nanobrowser: وكيل ذكاء اصطناعي مجاني ومفتوح المصدر لمتصفحي Chrome وEdge',
      seoTitle: 'مراجعة Nanobrowser: إضافة ذكاء اصطناعي مجانية لـ Chrome',
      intro:
        'Nanobrowser، ويُكتب أحيانًا Nano Browser، إضافة متصفح مجانية ومفتوحة المصدر لمتصفحي Chrome وEdge يعمل فيها وكيل ذكاء اصطناعي داخل لوحة جانبية: تصف مهمة، فيقرأ الصفحات وينقر ويكتب وينتقل بين علامات التبويب نيابةً عنك. يستخدم نموذج الذكاء الاصطناعي الذي تربطه، سواء كان مزوّدًا سحابيًا أو نموذجًا محليًا عبر Ollama أو LM Studio. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودع GitHub وسياسة الخصوصية، وقد قُرئت في 23 ديسمبر 2026؛ ولم تختبر PromptQuorum الإضافة.',
      metaDescription:
        'Nanobrowser إضافة ذكاء اصطناعي مجانية ومفتوحة المصدر لمتصفحي Chrome وEdge. وجهة بيانات الصفحات، وضعا Ask وAuto، إعداد Ollama، وضع Firefox؛ دون اختبار.',
      twitterDescription:
        'مراجعة Nanobrowser: وكيل ذكاء اصطناعي مجاني ومفتوح المصدر في اللوحة الجانبية لـ Chrome وEdge. ما يفعله، وإلى أين تذهب بيانات الصفحات، وما لم تستطع PromptQuorum التحقق منه.',
      audience:
        'من يريدون وكيل ذكاء اصطناعي داخل متصفح Chrome أو Edge الخاص بهم، ومستخدمو Ollama وLM Studio، والقراء الذين يقارنون وكلاء المتصفح',
      readTime: 'قراءة 7 دقائق',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'مراجعة Nanobrowser',
        'إضافة Nanobrowser',
        'Nanobrowser Ollama',
        'خصوصية Nanobrowser',
        'هل Nanobrowser آمن',
        'Nanobrowser Firefox',
        'بدائل Nanobrowser',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0 إضافة مجانية بترخيص Apache-2.0 تشغّل وكيل ذكاء اصطناعي في اللوحة الجانبية لمتصفح Chrome أو Edge باستخدام نموذجك السحابي أو المحلي.** وفق صفحة الخصوصية، يذهب محتوى الصفحات إلى مزوّد النموذج؛ وتبقيه النماذج المحلية على جهازك. لم تختبرها PromptQuorum.',
      quickAnswerTop: {
        ar: {
          question: 'هل Nanobrowser مجاني، وهل يمكنه استخدام نموذج محلي؟',
          answer:
            'وفق موقع المشروع ووثائقه، اللذين قُرئا في 23 ديسمبر 2026، الإضافة مجانية ولا تحتاج إلى حساب، وتدفع فقط لمزوّد النموذج. يمكنها استخدام نموذج محلي من Ollama أو LM Studio، لكن يجب أن يدعم النموذج استدعاء الأدوات، وتقول الوثائق إن النماذج المحلية تعمل بأفضل صورة مع المهام القصيرة الواضحة. لم تختبرها PromptQuorum.',
          bullets: [
            'وفق ملف README، يُثبَّت من Chrome Web Store (ويربط الموقع أيضًا بـ Edge Add-ons)؛ ويدرج README متصفحات Firefox وSafari وغيرها من متصفحات Chromium ضمن غير المدعومة.',
            'وفق الوثائق، يسأل وضع Ask (الافتراضي) قبل الإرسال أو الحذف أو الرفع؛ أما وضع Auto فلا يسأل.',
            'وفق الوثائق، يحتاج الإعداد المحلي إلى OLLAMA_ORIGINS في Ollama أو CORS في LM Studio، وإلى سياق لا يقل عن 16k رمز.',
            'وفق صفحة الخصوصية، عدّادات الاستخدام المجهولة مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات.',
          ],
        },
      },
      toc: [
        { label: 'ملخص سريع', anchor: 'tldr' },
        { label: 'نظرة عامة', anchor: 'overview' },
        { label: 'كيفية الحصول عليه', anchor: 'get-it' },
        { label: 'الميزات', anchor: 'features' },
        { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
        { label: 'السعر والترخيص', anchor: 'pricing' },
        { label: 'لمن يناسب', anchor: 'who-should-use' },
        { label: 'الحدود والأسئلة المفتوحة', anchor: 'who-should-not-use' },
        { label: 'البدائل', anchor: 'alternatives' },
        { label: 'الأسئلة الشائعة', anchor: 'faq' },
        { label: 'الخلاصة', anchor: 'verdict' },
        { label: 'المصادر', anchor: 'sources' },
        { label: 'قراءات ذات صلة', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'ملخص سريع',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Nanobrowser إضافة مجانية ومفتوحة المصدر لمتصفحي Chrome وEdge يقرأ فيها وكيل ذكاء اصطناعي الصفحات وينقر ويكتب في متصفحك الذي سجّلت الدخول فيه، باستخدام نموذج سحابي أو محلي تربطه بنفسك.' },
            { type: 'plain-terms', text: 'وفق وثائقه، تكتب مهمة في اللوحة الجانبية فيعمل الوكيل عبر علامات التبويب المفتوحة ويسأل قبل الإرسال أو الحذف أو الرفع. يقرأ النموذج الصفحات، لذا يذهب محتوى الصفحات إلى النموذج الذي تختاره.' },
          ],
          items: [
            'الصيانة: وفق GitHub، الذي قُرئ في 23 ديسمبر 2026، كان آخر دفع إلى المستودع في 4 ديسمبر 2026، وأحدث إصدار هو 0.3.0 بتاريخ 15 أكتوبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: Apache-2.0؛ وفق الموقع والوثائق الإضافة مجانية وتدفع لمزوّد النموذج مباشرة.',
            'إعادة البناء: وفق سجل التغييرات، أعاد الإصدار 0.3.0 بناء الإضافة حول وكيل واحد بدلًا من المخطِّط والملاحِ السابقين.',
            'النماذج: تقول الوثائق إن النموذج يجب أن يدعم استدعاء الأدوات؛ وتشمل الخيارات السحابية المذكورة Anthropic وOpenAI وGoogle Gemini وAWS Bedrock وOpenRouter وxAI وDeepSeek وMistral أو أي نقطة نهاية متوافقة مع OpenAI.',
            'المتصفحات: يدرج README متصفحي Chrome وEdge ضمن المدعومة، ويدرج Firefox وSafari وغيرها من متصفحات Chromium ضمن غير المدعومة.',
            'الأمان: تقول وثائق الأذونات إن صفحة ويب قد تخدع الوكيل ليفتح عنوانًا ينقل بياناتك إلى مكان آخر، وتنصح بمراقبة أفعاله.',
          ],
          callouts: [
            { type: 'note', text: 'تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودع GitHub وسياسة الخصوصية، وقد قُرئت في 23 ديسمبر 2026. لم تثبّت PromptQuorum برنامج Nanobrowser ولم تشغّله، لذلك لم تُقيَّم معدلات النجاح والسرعة والتكلفة لكل مهمة. قد ينفّذ وكيل ينقر ويكتب في متصفحك الذي سجّلت الدخول فيه إجراءات لم تقصدها. هذه معلومات عامة وليست نصيحة أمنية.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'نظرة عامة',
          content: [
            '**Nanobrowser وكيل ذكاء اصطناعي يعمل داخل متصفحك الذي سجّلت الدخول فيه، لا في متصفح منفصل.** وفق README والموقع، تصف مهمة في اللوحة الجانبية (تُفتح من أيقونة شريط الأدوات أو بالاختصار Alt+Shift+N)، فيقرأ الوكيل الصفحات وينقر ويكتب وينتقل بين علامات التبويب، ويمكن تشغيل عدة مهام في مجموعات تبويب منفصلة. يقول دليل البدء السريع إنه يحتاج إلى Chrome أو Edge بالإصدار 125 أو أحدث.',
            'يدرج README متصفحي Chrome وEdge ضمن المدعومة، ويدرج Firefox وSafari وغيرها من المتصفحات المبنية على Chromium (مثل Opera وArc وBrave) ضمن غير المدعومة، مضيفًا أن Nanobrowser قد يعمل فيها لكنها غير مختبرة. الشيفرة على GitHub بترخيص Apache 2.0؛ أُنشئ المستودع في 31 ديسمبر 2024، وكان آخر دفع إليه في 4 ديسمبر 2026، وأحدث إصدار هو 0.3.0 بتاريخ 15 أكتوبر 2026، فالتطوير نشط.',
            'يقول سجل التغييرات إن الإصدار 0.3.0 أعاد بناء الإضافة حول وكيل واحد في اللوحة الجانبية، وإن الإصدار 0.2.0 نقل استدعاءات النماذج من LangChain إلى Vercel AI SDK وأزال المزوّدين Groq وCerebras وLlama API.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'كيفية الحصول عليه',
          content: [
            '**يُثبَّت Nanobrowser مثل أي إضافة متصفح: أضفه من Chrome Web Store (وهناك رابط أيضًا إلى Edge Add-ons) ثم اربط نموذجًا.** لا حاجة إلى طرفية إلا إذا استخدمت نموذجًا محليًا أو بنيت من المصدر.',
          ],
          columns: ['الطريق', 'كيفية الحصول عليه'],
          rows: [
            { 'الطريق': 'Chrome Web Store', 'كيفية الحصول عليه': '[صفحة Nanobrowser](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=ar) (مجاني)' },
            { 'الطريق': 'Microsoft Edge', 'كيفية الحصول عليه': '[صفحة Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { 'الطريق': 'الموقع', 'كيفية الحصول عليه': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { 'الطريق': 'الشيفرة المصدرية', 'كيفية الحصول عليه': '[GitHub](https://github.com/nanobrowser/nanobrowser) (Apache-2.0)' },
            { 'الطريق': 'سياسة الخصوصية', 'كيفية الحصول عليه': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { 'الطريق': 'المتطلبات', 'كيفية الحصول عليه': '[البدء السريع](https://nanobrowser.ai/docs/quickstart): Chrome أو Edge 125+' },
            { 'الطريق': 'البناء من المصدر', 'كيفية الحصول عليه': 'Node.js 24 LTS وpnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: 'الإصدار المشمول: 0.3.0، نُشر في 15 أكتوبر 2026 وفق GitHub Releases (قُرئ في 23 ديسمبر 2026). آخر تحديث في المصدر: دفع بتاريخ 4 ديسمبر 2026. عرضت صفحة Chrome Web Store شاشة موافقة في 23 ديسمبر 2026 فتعذرت قراءتها؛ وفي 20 نوفمبر 2026 عرضت الإصدار 0.3.0 المحدَّث في 16 أكتوبر 2026. لا يوفّر إصدار GitHub سوى nanobrowser-0.3.0.zip، وهو بناء غير مضغوط لوضع المطوّر.',
        },
        features: {
          id: 'features',
          title: 'الميزات',
          content: [
            '**كل ما يلي أقوال للمشروع من README أو الوثائق؛ ولم تختبر PromptQuorum أيًّا منها.**',
          ],
          items: [
            '**دردشة في اللوحة الجانبية مع مهام متوازية.** يمكن تشغيل عدة مهام في مجموعات تبويب منفصلة، مع مرفقات من الصور والملفات ولقطات الشاشة، وتُحفظ النتائج في مجلد التنزيلات بصيغة CSV أو Markdown.',
            '**وضعا Ask وAuto.** يعرض وضع Ask (الافتراضي) بطاقة موافقة قبل الإرسال أو الحذف أو الرفع؛ ويتجاوزها وضع Auto. وتبقى المدفوعات وكلمات المرور والرموز ومنح الصلاحيات بيدك دائمًا، وفق الوثائق. وتضيف الوثائق أن الوكيل قد لا يلاحظ كل خطوة من هذه الخطوات.',
            '**قواعد لكل موقع.** يمكن ضبط كل موقع على Allow أو Ask أو Block؛ وقاعدة الموقع تتقدّم على الوضع وتطابق المضيف نفسه تمامًا.',
            '**اختيار النموذج لكل محادثة.** تختار النموذج وجهد الاستدلال لكل محادثة، ويضع زر Test models في الإعدادات علامة على النماذج التي لا تدعم استدعاء الأدوات.',
            '**الرؤية إذا دعمها النموذج.** مع نموذج رؤية يستطيع الوكيل التقاط لقطات شاشة ورؤية الصور المرفقة؛ وبدونه يقرأ الصفحات نصًّا.',
            '**اختصارات وصوت وذاكرة.** اختصارات لموجِّهات محفوظة تُستدعى بشرطة مائلة، وعنصر Ask Nanobrowser about this في قائمة النقر الأيمن للنص المحدد، وإدخال صوتي عبر OpenAI أو Gemini، وذاكرة دائمة، وتلخيص تلقائي للمحادثات الطويلة.',
            '**المرفقات.** وفق وثائق استكشاف الأخطاء، يمكن إرفاق صور PNG وJPEG وWebP وGIF وملفات نصية، بحد أقصى 25 ميغابايت للملف؛ ولا يمكن قراءة ملفات PDF وOffice في هذا الإصدار.',
            '**سجل محادثات قابل للتصدير.** يمكن تصدير المحادثات بصيغة Markdown، ويدرج README واجهات بالإنجليزية والصينية المبسّطة والصينية التقليدية. ويذكر سجل التغييرات للإصدار 0.1.13 (22 نوفمبر 2025) إضافة واجهة بالبرتغالية البرازيلية، وهو ما لا تُظهره قائمة README.',
            '**معرّفات العناصر.** يقول README إن طبقة تحكم لا تحتوي على نموذج ذكاء اصطناعي تمنح كل عنصر في الصفحة معرّفًا مرتبطًا بذلك العنصر، وتنفّذ إدخالًا حقيقيًا في المتصفح وتتحقق من الحالة قبل التصرف، باستخدام واجهة المصحح في Chrome وPuppeteer.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'الخصوصية وتدفق البيانات',
          content: [
            '**وفق سياسة الخصوصية، لا يملك Nanobrowser حسابًا ولا خادمًا يستقبل المحادثات أو الصفحات: تنتقل رسائلك والملفات المرفقة ومحتوى علامات التبويب التي يعمل فيها الوكيل، ولقطات الشاشة مع نماذج الرؤية، من متصفحك إلى مزوّد النموذج الذي تختاره.** ومع نموذج محلي من Ollama أو LM Studio تقول السياسة إن هذه البيانات تبقى على جهازك. وتضيف أن قيم حقول كلمة المرور والبطاقة والرمز لمرة واحدة تُحجب عند التعرّف عليها (وقد لا يتعرّف على كل حقل)، وأن بيانات تسجيل الدخول وملفات تعريف الارتباط تبقى في المتصفح.',
            'تظهر تدفقات أخرى في نصوص الخصوصية. الإدخال الصوتي، إن فُعِّل، يرسل الصوت إلى نموذج الصوت المختار من OpenAI أو Google، وتقول السياسة إن Nanobrowser لا يحتفظ بالتسجيلات. ويرسل مفتاحا قياس عن بُعد، كلاهما مفعّل افتراضيًا، عدّادًا يوميًا مجهولًا وإجماليات استخدام يومية (أعداد المهام والأدوات المستخدمة ورموز الأخطاء) إلى PostHog في الولايات المتحدة، وتُحفظ لمدة سنة؛ وتقول السياسة إنها لا تشمل أبدًا الصفحات أو المواقع المزارة أو الرسائل أو الملفات أو المفاتيح، ويمكن إيقاف كليهما من الإعدادات، البيانات. ويفتح إلغاء التثبيت استطلاعًا اختياريًا عبر Google Forms. وتضيف صفحة الخصوصية أن موقع nanobrowser.ai يستخدم Google Analytics وأن الإضافة لا تستخدمه.',
            'تدرج صفحة الخصوصية أذونات Chrome التي تحتاجها الإضافة دائمًا، ومنها الوصول إلى كل المواقع وإذن المصحح، وتقول إن Chrome يعرض شريطًا بالنص "\'Nanobrowser\' started debugging this browser" (أي: بدأ Nanobrowser تصحيح هذا المتصفح) أثناء عمل الوكيل. وتضيف وثائق الأذونات أن صفحة قد تخدع الوكيل ليفتح عنوانًا ينقل بياناتك إلى مكان آخر، وأن الصفحة تستطيع رؤية ما يكتبه الوكيل قبل إرسال أي شيء؛ وتقول صفحة الخصوصية إن فتح الصفحات والكتابة لا يطلبان تأكيدًا في أي وضع، وإن أي حماية من حقن الموجِّهات ليست كاملة. تواريخ النصوص المقروءة هي 13 أكتوبر 2026 (PRIVACY.md على GitHub) و18 أكتوبر 2026 (وثائق الأذونات) و23 نوفمبر 2026 (صفحة الخصوصية)؛ ولم تفحص PromptQuorum حركة الشبكة.',
          ],
          callouts: [
            { type: 'note', text: 'هذه أقوال المشروع نفسه وليست نتائج تدقيق. تنصح صفحة الخصوصية نفسها بالبدء بمواقع تعرفها، واستخدام ملف تعريف Chrome منفصل، وإبقاء وضع Ask مفعّلًا، وضبط المواقع المهمة مثل البريد أو البنك على Ask أو Block. قد تنتهك أتمتة موقع ما شروط خدمته، لذا راجعها قبل توجيه وكيل إلى موقع. هذه معلومات عامة وليست نصيحة أمنية أو قانونية.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'السعر والترخيص',
          content: [
            '**الإضافة مجانية بترخيص Apache 2.0؛ وتدفع لمزوّد النموذج مقابل ما تستخدمه.** تقول وثائق النماذج إن المهام الطويلة والصفحات الكثيرة النص تكلّف أكثر، وتقول وثائق النماذج المحلية إن تشغيل نموذج محلي لا يكلّف شيئًا.',
            'لا يعرض الموقع تسجيلًا ولا اشتراكًا ولا فئة مدفوعة، ولم تعرض صفحة Chrome Web Store شيئًا من ذلك عند قراءتها في 20 نوفمبر 2026. وتُخزَّن مفاتيح API في المتصفح وتُرسل إلى مزوّدها فقط، وفق الوثائق.',
          ],
          columns: ['البند', 'التكلفة', 'ملاحظات'],
          rows: [
            { 'البند': 'الإضافة', 'التكلفة': 'مجانية', 'ملاحظات': 'Apache-2.0، بلا حساب' },
            { 'البند': 'نموذج سحابي', 'التكلفة': 'سعر المزوّد', 'ملاحظات': 'يحاسبك به المزوّد' },
            { 'البند': 'نموذج محلي', 'التكلفة': 'تشغيل مجاني', 'ملاحظات': 'جهازك، سياق 16k+' },
          ],
          note: 'تعتمد التكاليف على المزوّد والمهمة. لم تقِس PromptQuorum التكلفة لكل مهمة.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            'من يريدون وكيل ذكاء اصطناعي داخل Chrome أو Edge الذي سجّلوا الدخول فيه، مع خطوة موافقة ظاهرة قبل الإجراءات الحساسة.',
            'مستخدمو Ollama أو LM Studio الذين يريدون تجربة وكيل متصفح بنموذج محلي ويقبلون أن الوثائق تنصح بمهام قصيرة وواضحة.',
            'المطوّرون الذين يريدون قاعدة شيفرة بترخيص Apache-2.0 يمكنهم بناؤها من المصدر باستخدام Node.js 24 LTS وpnpm 10.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'الحدود والأسئلة المفتوحة',
          content: [
            '**لا يناسب Nanobrowser إذا كان محتوى الصفحات يجب ألا يصل إلى نموذج طرف ثالث، أو إذا كان إجراء فائت قد يكلّف مالًا أو بيانات.** وتبقى عدة نقاط مفتوحة.',
          ],
          items: [
            'لا يناسب: المهام التي يسبب فيها نقر غير ملحوظ ضررًا؛ تقول الوثائق إن الأزرار التي تحمل أيقونة فقط ومفاتيح الحفظ التلقائي وإجراءات السحب والإفلات قد تفوت الوكيل ثم تُنفَّذ دون موافقة، حتى في وضع Ask.',
            'لا يناسب: Firefox وSafari أو متصفحات Chromium الأخرى التي يدرجها README ضمن غير المدعومة وغير المختبرة.',
            'لا يناسب: الصفحات التي لا يستطيع الوكيل قراءتها أو التصرف فيها، وتدرجها وثائق استكشاف الأخطاء: صفحات chrome:// وedge://، وصفحات الإضافات الأخرى، وChrome Web Store وEdge Add-ons، وعناوين file:، وملفات PDF في عارض PDF الخاص بالمتصفح.',
            'سؤال مفتوح: معدلات نجاح المهام وسرعتها وتكلفتها؛ لا تقدّم المصادر أي اختبار مرجعي ولم تجرِ PromptQuorum أيًّا منها.',
            'سؤال مفتوح: مدى جودة قيادة النماذج المحلية للوكيل؛ يسمّي README والوثائق Qwen3.8 27B نموذجًا محليًا موصى به ويطلبان سياقًا لا يقل عن 16k رمز، لكنهما لا يقدّمان أرقام جودة.',
            'سؤال مفتوح: الكيان القانوني وراء المشروع؛ تذكر نصوص الخصوصية "فريق Nanobrowser" فقط مع عناوين تواصل، دون اسم شركة أو عنوان أو دولة.',
            'سؤال مفتوح: هل تصمد أقوال الخصوصية عمليًا؛ لم تجد PromptQuorum تدقيقًا مستقلًا.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'البدائل',
          content: [
            '**Nanobrowser إضافة متصفح؛ والبدائل في الفئة نفسها من الدليل هي مكتبة Python ومتصفحات ذكاء اصطناعي كاملة ووكيل لسطح المكتب.** تكرّر الصفوف ما تقوله صفحة المراجعة المرتبطة من PromptQuorum عن كل أداة، وتذكر تلك الصفحات مصادرها وتواريخ قراءتها. لم تقارن PromptQuorum الأدوات عمليًا.',
          ],
          columns: ['الأداة', 'وفق صفحة مراجعتها'],
          rows: [
            { 'الأداة': 'Nanobrowser', 'وفق صفحة مراجعتها': 'إضافة لـ Chrome وEdge؛ Apache-2.0؛ نماذج سحابية أو محلية' },
            { 'الأداة': '[Browser Use](/ar/power-local-llm/browser-use-review)', 'وفق صفحة مراجعتها': 'مكتبة Python وCLI لبرمجة وكيل متصفح؛ MIT؛ سحابة مدفوعة اختيارية' },
            { 'الأداة': '[BrowserOS](/ar/power-local-llm/browseros-review)', 'وفق صفحة مراجعتها': 'متصفح ذكاء اصطناعي (تفرّع من Chromium) لأنظمة Mac وWindows وLinux؛ AGPL-3.0' },
            { 'الأداة': '[LastBrowser](/ar/power-local-llm/lastbrowser-review)', 'وفق صفحة مراجعتها': 'متصفح لـ Windows (معاينة Linux) مع الشريط الجانبي Sidekick' },
            { 'الأداة': '[Local Operator](/ar/power-local-llm/local-operator-review)', 'وفق صفحة مراجعتها': 'تطبيق وكيل لسطح المكتب يكتب الشيفرة وينفّذها على جهازك' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل Nanobrowser آمن؟',
              a: 'لم تختبر PromptQuorum برنامج Nanobrowser ولا تستطيع تقييم أمانه. وفق صفحة الخصوصية (المحدَّثة في 23 نوفمبر 2026)، لا يستقبل أي خادم تابع لـ Nanobrowser المحادثات أو الصفحات، ويذهب محتوى الصفحات إلى مزوّد النموذج الذي تختاره، ولا توجد حماية كاملة من حقن الموجِّهات. وتنصح الصفحة بالبدء بمواقع تعرفها واستخدام ملف تعريف Chrome منفصل وإبقاء وضع Ask مفعّلًا. كما تدرج الوصول إلى كل المواقع ضمن الأذونات التي تحتاجها الإضافة دائمًا.',
            },
            {
              q: 'هل يعمل Nanobrowser في Firefox أو Brave؟',
              a: 'يدرج README متصفحي Chrome وEdge فقط ضمن المدعومة، ويدرج Firefox وSafari وغيرها من المتصفحات المبنية على Chromium مثل Opera وArc وBrave ضمن غير المدعومة؛ ويقول إن Nanobrowser قد يعمل فيها لكنها غير مختبرة. توجد صفحة في Firefox Add-ons باسم Nanobrowser:AI Web Agent لناشر يظهر باسم Manas (الإصدار 0.4.1، و90 مستخدمًا، وآخر تحديث في 29 يوليو 2026 عند القراءة في 23 ديسمبر 2026)، لكن README وصفحات الوثائق المقروءة لا تربط بها، فلا تستطيع PromptQuorum القول إن كان المشروع وراءها. ولم تجرّب PromptQuorum أيًّا من ذلك.',
            },
            {
              q: 'كيف أربط Ollama أو LM Studio؟',
              a: 'وفق الوثائق، اضبط OLLAMA_ORIGINS على chrome-extension://* وأعد تشغيل Ollama، ثم أدخل http://localhost:11434 عنوانًا للخادم وانقر Test models. يحتاج LM Studio إلى Enable CORS في إعدادات Developer مع تشغيل الخادم على المنفذ 1234. حمّل النموذج بسياق لا يقل عن 16k رمز.',
            },
            {
              q: 'ما النموذج المحلي الذي يوصي به Nanobrowser؟',
              a: 'يسمّي README ووثائق النماذج المحلية Qwen3.8 27B بوصفه النموذج الذي يوصيان به حاليًا، وهو قادر أيضًا على قراءة الصور، ويقولان إن النماذج المحلية تعمل بأفضل صورة مع المهام البسيطة الواضحة. ويجب أن يدعم النموذج استدعاء الأدوات. لم تشغّله PromptQuorum، فلا تستطيع القول كيف يؤدي.',
            },
            {
              q: 'هل يستطيع الوكيل التصرف دون أن يسألني؟',
              a: 'في وضع Auto يرسل ويحذف ويرفع دون سؤال، لكن المدفوعات وكلمات المرور وأرقام البطاقات والرموز لمرة واحدة ومنح الصلاحيات تبقى بيدك. وتضيف الوثائق أن الوكيل قد لا يلاحظ كل خطوة من هذه الخطوات. وقاعدة موقع مضبوطة على Ask تفرض سؤالًا حتى في وضع Auto، ويمنع Block الوكيل من فتح الموقع. وتذكر الوثائق أيضًا أن الوكيل قد تفوته بعض التغييرات، مثل الأزرار التي تحمل أيقونة فقط، ثم ينفّذها دون سؤال.',
            },
            {
              q: 'ما الصفحات التي لا يستطيع الوكيل استخدامها؟',
              a: 'وفق وثائق استكشاف الأخطاء، لا يستطيع الوكيل قراءة أو تشغيل صفحات chrome:// وedge:// وصفحات الإضافات الأخرى وChrome Web Store وEdge Add-ons وعناوين file: وملفات PDF المفتوحة في عارض PDF الخاص بالمتصفح والمواقع المضبوطة على Block. ولا يمكن أيضًا إرفاق ملفات PDF وOffice في هذا الإصدار.',
            },
            {
              q: 'ما الذي تغيّر في الإصدار 0.3.0؟',
              a: 'وفق سجل التغييرات، أعاد الإصدار 0.3.0 بناء الإضافة حول وكيل واحد بدلًا من المخطِّط والملاحِ السابقين، ويذكر وضعي Ask وAuto وقواعد المواقع والمرفقات والموجِّهات المحفوظة والإدخال الصوتي. ووفق README، لكل عنصر في الصفحة معرّف مرتبط به، فيفشل المعرّف القديم بدلًا من أن يشير إلى عنصر آخر.',
            },
            {
              q: 'هل يمكن تشغيل عدة مهام معًا مع نموذج محلي؟',
              a: 'يمكن بدؤها في مجموعات تبويب منفصلة، لكن الوثائق تقول إن كل خادم Ollama أو LM Studio يعالج طلبًا واحدًا في كل مرة، فتنتظر المهام المحلية في طابور؛ أما الخوادم المضافة عبر المزوّد المتوافق مع OpenAI، مثل llama.cpp أو vLLM، فلا تنتظر في طابور، لذا مع خادم يعالج طلبًا واحدًا في كل مرة شغّل مهمة واحدة في كل مرة.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الخلاصة',
          content: [
            '**يستحق Nanobrowser التجربة إذا أردت وكيل ذكاء اصطناعي مفتوح المصدر داخل Chrome أو Edge، مع خطوات موافقة وخيار نموذج محلي، وقبلت أن شيئًا لم يُختبر هنا.**',
            'هو بترخيص Apache-2.0، وتطويره نشط (آخر دفع في 4 ديسمبر 2026، والإصدار 0.3.0 في 15 أكتوبر 2026)، ومجاني باستثناء ما يتقاضاه مزوّد النموذج. وفي المقابل: يذهب محتوى الصفحات إلى مزوّد النموذج الذي تختاره، وتقول الوثائق إن بعض الإجراءات قد تفوت وتُنفَّذ دون موافقة، وتعمل النماذج المحلية بأفضل صورة مع المهام البسيطة، ولا تستند معدلات النجاح والسرعة إلى بيانات استطاعت PromptQuorum التحقق منها. لم تختبره PromptQuorum؛ ابدأ بملف تعريف متصفح منفصل ومهام منخفضة المخاطر.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع Nanobrowser](https://nanobrowser.ai) — وصف المنتج وروابط التثبيت، قُرئ في 23 ديسمبر 2026.',
            '[البدء السريع](https://nanobrowser.ai/docs/quickstart) — خطوات التثبيت ومتطلب Chrome وEdge 125 والمتصفحات المدعومة، حُدّث في 18 أكتوبر 2026، وقُرئ في 23 ديسمبر 2026.',
            '[وثائق النماذج](https://nanobrowser.ai/docs/models) — المزوّدون واستدعاء الأدوات والأسعار، حُدّثت في 18 أكتوبر 2026، وقُرئت في 23 ديسمبر 2026.',
            '[وثائق النماذج المحلية](https://nanobrowser.ai/docs/local-models) — إعداد Ollama وLM Studio والنموذج الموصى به، حُدّثت في 18 أكتوبر 2026، وقُرئت في 23 ديسمبر 2026.',
            '[وثائق الأذونات](https://nanobrowser.ai/docs/permissions) — وضعا Ask وAuto وقواعد المواقع والتحذيرات، حُدّثت في 18 أكتوبر 2026، وقُرئت في 23 ديسمبر 2026.',
            '[وثائق استكشاف الأخطاء](https://nanobrowser.ai/docs/troubleshooting) — الصفحات التي لا يستطيع الوكيل استخدامها والمرفقات والمتصفحات غير المدعومة، حُدّثت في 18 أكتوبر 2026، وقُرئت في 23 ديسمبر 2026.',
            '[صفحة الخصوصية](https://nanobrowser.ai/docs/privacy) — تدفقات البيانات والقياس عن بُعد وأذونات Chrome وتحليلات الموقع، حُدّثت في 23 نوفمبر 2026، وقُرئت في 23 ديسمبر 2026.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — سياسة الخصوصية على GitHub، آخر تحديث في 13 أكتوبر 2026، وقُرئت في 23 ديسمبر 2026.',
            '[سجل التغييرات](https://nanobrowser.ai/changelog) — الإصدارات من 0.1.0 إلى 0.3.0، قُرئ في 23 ديسمبر 2026.',
            '[مستودع GitHub وREADME](https://github.com/nanobrowser/nanobrowser) — الترخيص وخطوات التثبيت والمتصفحات المدعومة وآخر دفع، قُرئ في 23 ديسمبر 2026.',
            '[الإصدار 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — أحدث إصدار، نُشر في 15 أكتوبر 2026، وقُرئ في 23 ديسمبر 2026.',
            '[صفحة Chrome Web Store](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=ar) — الإصدار 0.3.0، حُدّث في 16 أكتوبر 2026، مجاني، قُرئت في 20 نوفمبر 2026؛ وحجبت شاشة موافقة الصفحة في 23 ديسمبر 2026.',
            '[صفحة Firefox Add-ons](https://addons.mozilla.org/ar/firefox/addon/nanobrowser-ai-web-agent/) — صفحة Firefox لناشر يظهر باسم Manas، قُرئت في 23 ديسمبر 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[مراجعة Browser Use](/ar/power-local-llm/browser-use-review) — مكتبة Python وCLI مفتوحتا المصدر لوكلاء المتصفح.',
            '[مراجعة BrowserOS](/ar/power-local-llm/browseros-review) — متصفح ذكاء اصطناعي مع مساعد مدمج.',
            '[مراجعة LastBrowser](/ar/power-local-llm/lastbrowser-review) — متصفح لسطح المكتب مع شريط جانبي للذكاء الاصطناعي.',
            '[مراجعة Local Operator](/ar/power-local-llm/local-operator-review) — تطبيق وكيل لسطح المكتب ينفّذ الشيفرة على جهازك.',
            '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
          ],
        },
      },
    },
    ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-11-20',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/nanobrowser-review-hero-ko.webp',
      title: 'Nanobrowser 리뷰: Chrome·Edge용 무료 오픈소스 AI 브라우저 에이전트',
      seoTitle: 'Nanobrowser 리뷰: Chrome용 무료 AI 확장 프로그램',
      intro:
        'Nanobrowser(나노브라우저, Nano Browser로 적기도 합니다)는 Chrome과 Edge용 무료 오픈소스 브라우저 확장 프로그램으로, 사이드 패널의 AI 에이전트가 페이지를 읽고, 클릭하고, 입력하고, 탭을 전환합니다. 작업을 설명하면 연결한 AI 모델(클라우드 제공업체 또는 Ollama나 LM Studio를 통한 로컬 모델)을 사용해 대신 수행합니다. 이 리뷰는 2026년 12월 23일에 읽은 프로젝트의 웹사이트, 문서, GitHub 저장소, 개인정보 처리방침을 바탕으로 합니다. PromptQuorum은 이 확장 프로그램을 테스트하지 않았습니다.',
      metaDescription:
        'Nanobrowser는 Chrome·Edge용 무료 오픈소스 AI 확장 프로그램입니다. 데이터 전송처, Ask·Auto 모드, Ollama, Firefox를 다룹니다(테스트하지 않음).',
      twitterDescription:
        'Nanobrowser 리뷰: Chrome과 Edge 사이드 패널의 무료 오픈소스 AI 에이전트. 기능, 데이터 흐름, PromptQuorum이 확인하지 못한 내용.',
      audience:
        '자신의 Chrome이나 Edge 안에서 AI 에이전트를 쓰고 싶은 분, Ollama와 LM Studio 사용자, 브라우저 에이전트를 비교하는 독자',
      readTime: '7분 읽기',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'Nanobrowser',
      targetKeywords: [
        'Nanobrowser 리뷰',
        '나노브라우저',
        'Nanobrowser 확장 프로그램',
        'Nanobrowser Ollama',
        'Nanobrowser 개인정보',
        'Nanobrowser 안전',
        'Nanobrowser 대안',
      ],
      current_models_mentioned: ['Ollama', 'LM Studio'],
      leadAnswerBlock:
        '**Nanobrowser 0.3.0은 Chrome 또는 Edge 사이드 패널에서 AI 에이전트를 실행하는 무료 Apache-2.0 확장 프로그램이며, 클라우드 또는 로컬 모델을 사용합니다.** 개인정보 페이지에 따르면 페이지 내용은 모델 제공업체로 전송되며, 로컬 모델은 내용을 내 컴퓨터에 둡니다. PromptQuorum은 테스트하지 않았습니다.',
      quickAnswerTop: {
        ko: {
          question: 'Nanobrowser는 무료이며 로컬 모델을 쓸 수 있습니까?',
          answer:
            '2026년 12월 23일에 읽은 프로젝트의 웹사이트와 문서에 따르면 확장 프로그램은 무료이고 계정이 필요 없으며, 모델 제공업체에만 비용을 냅니다. 로컬 Ollama나 LM Studio 모델을 쓸 수 있지만 모델이 도구 호출을 지원해야 하며, 문서는 로컬 모델이 짧고 명확한 작업에 가장 잘 맞는다고 합니다. PromptQuorum은 테스트하지 않았습니다.',
          bullets: [
            'README에 따르면 Chrome 웹 스토어에서 설치합니다(웹사이트는 Edge 추가 기능도 안내합니다). README는 Firefox, Safari, 그 밖의 Chromium 브라우저를 지원하지 않는다고 적고 있습니다.',
            '문서에 따르면 Ask 모드(기본값)는 제출, 삭제, 업로드 전에 묻고, Auto 모드는 묻지 않습니다.',
            '문서에 따르면 로컬 설정에는 Ollama의 OLLAMA_ORIGINS 또는 LM Studio의 CORS와 16k 토큰 이상의 컨텍스트가 필요합니다.',
            '개인정보 페이지에 따르면 익명 사용 횟수 집계는 기본으로 켜져 있으며 설정에서 끌 수 있습니다.',
          ],
        },
      },
      toc: [
        { label: '핵심 요약', anchor: 'tldr' },
        { label: '개요', anchor: 'overview' },
        { label: '구하는 방법', anchor: 'get-it' },
        { label: '기능', anchor: 'features' },
        { label: '개인정보와 데이터 흐름', anchor: 'privacy' },
        { label: '가격과 라이선스', anchor: 'pricing' },
        { label: '이런 분께 맞습니다', anchor: 'who-should-use' },
        { label: '한계와 남은 질문', anchor: 'who-should-not-use' },
        { label: '대안', anchor: 'alternatives' },
        { label: '자주 묻는 질문', anchor: 'faq' },
        { label: '결론', anchor: 'verdict' },
        { label: '출처', anchor: 'sources' },
        { label: '관련 글', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '핵심 요약',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'Nanobrowser는 Chrome과 Edge용 무료 오픈소스 확장 프로그램으로, AI 에이전트가 로그인된 내 브라우저에서 페이지를 읽고 클릭하고 입력하며, 직접 연결한 클라우드 또는 로컬 모델을 사용합니다.' },
            { type: 'plain-terms', text: '문서에 따르면 사이드 패널에 작업을 입력하면 에이전트가 열려 있는 탭을 처리하고, 제출, 전송, 삭제, 업로드 전에 묻습니다. 모델이 페이지를 읽으므로 페이지 내용은 선택한 모델로 전송됩니다.' },
          ],
          items: [
            '유지 관리: 2026년 12월 23일에 읽은 GitHub에 따르면 저장소의 마지막 푸시는 2026년 12월 4일이고 최신 릴리스 0.3.0은 2026년 10월 15일 것이므로, 방치된 프로젝트 경고는 해당되지 않습니다.',
            '라이선스: Apache-2.0. 웹사이트와 문서에 따르면 확장 프로그램은 무료이고 모델 제공업체에 직접 비용을 냅니다.',
            '재구성: 변경 이력에 따르면 버전 0.3.0은 이전의 플래너와 내비게이터 대신 하나의 에이전트를 중심으로 확장 프로그램을 다시 만들었습니다.',
            '모델: 문서에 따르면 모델이 도구 호출을 지원해야 합니다. 나열된 클라우드 옵션에는 Anthropic, OpenAI, Google Gemini, AWS Bedrock, OpenRouter, xAI, DeepSeek, Mistral 또는 OpenAI 호환 엔드포인트가 있습니다.',
            '브라우저: README는 Chrome과 Edge를 지원, Firefox, Safari, 그 밖의 Chromium 브라우저를 미지원으로 적고 있습니다.',
            '안전: 권한 문서에 따르면 웹 페이지가 에이전트를 속여 내 데이터를 다른 곳으로 보내는 주소를 열게 할 수 있으므로, 에이전트의 동작을 지켜보라고 권합니다.',
          ],
          callouts: [
            { type: 'note', text: '이 리뷰는 2026년 12월 23일에 읽은 프로젝트의 웹사이트, 문서, GitHub 저장소, 개인정보 처리방침을 바탕으로 합니다. PromptQuorum은 Nanobrowser를 설치하거나 실행하지 않았으므로 성공률, 속도, 작업당 비용은 평가하지 않았습니다. 로그인된 브라우저에서 클릭하고 입력하는 에이전트는 의도하지 않은 동작을 할 수 있습니다. 일반 정보이며 보안 자문이 아닙니다.' },
          ],
        },
        overview: {
          id: 'overview',
          title: '개요',
          content: [
            '**Nanobrowser는 별도의 브라우저가 아니라, 로그인된 내 브라우저 안에서 동작하는 AI 에이전트입니다.** README와 웹사이트에 따르면 도구 모음 아이콘이나 Alt+Shift+N으로 여는 사이드 패널에 작업을 설명하면, 에이전트가 페이지를 읽고, 클릭하고, 입력하고, 탭 사이를 이동합니다. 여러 작업을 서로 다른 탭 그룹에서 실행할 수도 있습니다. 퀵스타트는 Chrome 또는 Edge 125 이상이 필요하다고 합니다.',
            'README는 Chrome과 Edge를 지원, Firefox, Safari, 그 밖의 Chromium 기반 브라우저(Opera, Arc, Brave 등)를 미지원으로 적고 있으며, Nanobrowser가 이들에서 작동할 수도 있으나 테스트되지 않았다고 덧붙입니다. 코드는 Apache License 2.0으로 GitHub에 공개되어 있습니다. 저장소는 2024년 12월 31일에 만들어졌고, 마지막 푸시는 2026년 12월 4일이며, 최신 릴리스 0.3.0은 2026년 10월 15일 것이므로 개발은 활발합니다.',
            '변경 이력에 따르면 버전 0.3.0은 사이드 패널의 하나의 에이전트를 중심으로 확장 프로그램을 다시 만들었고, 버전 0.2.0은 모델 호출을 LangChain에서 Vercel AI SDK로 옮기면서 Groq, Cerebras, Llama API 제공업체를 없앴습니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '구하는 방법',
          content: [
            '**Nanobrowser는 다른 브라우저 확장 프로그램과 똑같이 설치합니다. Chrome 웹 스토어에서 추가하고(Edge 추가 기능 페이지도 안내됩니다) 모델을 연결합니다.** 로컬 모델을 쓰거나 소스에서 빌드하는 경우가 아니면 터미널은 필요 없습니다.',
          ],
          columns: ['경로', '구하는 방법'],
          rows: [
            { '경로': 'Chrome 웹 스토어', '구하는 방법': '[Nanobrowser 페이지](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=ko)(무료)' },
            { '경로': 'Microsoft Edge', '구하는 방법': '[Edge 추가 기능 페이지](https://microsoftedge.microsoft.com/addons/detail/nanobrowser-ai-web-agent/ajdioenfpgabnjlclgckbbnjjhdnjkhn)' },
            { '경로': '웹사이트', '구하는 방법': '[nanobrowser.ai](https://nanobrowser.ai)' },
            { '경로': '소스 코드', '구하는 방법': '[GitHub](https://github.com/nanobrowser/nanobrowser)(Apache-2.0)' },
            { '경로': '개인정보 처리방침', '구하는 방법': '[nanobrowser.ai/docs/privacy](https://nanobrowser.ai/docs/privacy)' },
            { '경로': '요구 사항', '구하는 방법': '[퀵스타트](https://nanobrowser.ai/docs/quickstart): Chrome 또는 Edge 125+' },
            { '경로': '소스에서 빌드', '구하는 방법': 'Node.js 24 LTS와 pnpm 10' },
          ],
          codeBlock: '# Optional: build from source (Node.js 24 LTS, pnpm 10)\ncorepack enable\npnpm install\npnpm build\n\n# Local Ollama started by hand: allow the extension\nOLLAMA_ORIGINS="chrome-extension://*" ollama serve',
          codeLanguage: 'bash',
          note: '다룬 버전: 0.3.0. GitHub Releases에 따르면 2026년 10월 15일 공개(2026년 12월 23일에 읽음). 마지막 업스트림 업데이트: 2026년 12월 4일의 푸시. Chrome 웹 스토어 페이지는 2026년 12월 23일에 동의 화면이 떠서 읽지 못했으며, 2026년 11월 20일에는 0.3.0(2026년 10월 16일 업데이트)으로 표시되었습니다. GitHub 릴리스가 제공하는 것은 개발자 모드용 압축 해제 빌드인 nanobrowser-0.3.0.zip뿐입니다.',
        },
        features: {
          id: 'features',
          title: '기능',
          content: [
            '**아래는 모두 README 또는 문서에 있는 프로젝트의 주장이며, PromptQuorum은 어느 것도 테스트하지 않았습니다.**',
          ],
          items: [
            '**병렬 작업을 지원하는 사이드 패널 채팅.** 여러 작업을 서로 다른 탭 그룹에서 실행할 수 있고, 이미지, 파일, 스크린샷을 첨부할 수 있으며, 결과는 CSV 또는 Markdown으로 다운로드 폴더에 저장됩니다.',
            '**Ask 모드와 Auto 모드.** Ask 모드(기본값)는 제출, 전송, 삭제, 업로드 전에 승인 카드를 표시하고, Auto 모드는 건너뜁니다. 문서에 따르면 결제, 비밀번호, 코드, 접근 권한 부여는 항상 사용자에게 맡겨집니다. 문서는 에이전트가 이런 단계를 모두 알아차리지 못할 수 있다고 덧붙입니다.',
            '**사이트별 규칙.** 각 사이트를 Allow, Ask, Block으로 설정할 수 있으며, 사이트 규칙은 모드보다 우선하고 정확히 같은 호스트에 적용됩니다.',
            '**채팅별 모델 선택.** 채팅마다 모델과 추론 강도를 고를 수 있고, 설정의 Test models 버튼이 도구 호출을 지원하지 않는 모델을 표시합니다.',
            '**모델이 지원하면 비전 사용.** 비전 모델이 있으면 에이전트가 스크린샷을 찍고 첨부된 이미지를 볼 수 있으며, 없으면 페이지를 텍스트로 읽습니다.',
            '**단축키, 음성, 메모리.** 슬래시로 불러오는 저장된 프롬프트 단축키, 선택한 텍스트용 오른쪽 클릭 메뉴의 Ask Nanobrowser about this, OpenAI 또는 Gemini를 통한 음성 입력, 영구 메모리, 긴 채팅의 자동 요약이 있습니다.',
            '**첨부 파일.** 문제 해결 문서에 따르면 PNG, JPEG, WebP, GIF 이미지와 텍스트 파일을 파일당 최대 25MB까지 첨부할 수 있으며, 이 버전에서는 PDF와 Office 파일을 읽을 수 없습니다.',
            '**내보낼 수 있는 채팅 기록과 표시 언어.** 채팅은 Markdown으로 내보낼 수 있습니다. README가 나열한 인터페이스 언어는 영어, 중국어 간체, 중국어 번체이며 한국어는 나열되어 있지 않습니다. PromptQuorum은 한국어 입력을 시험하지 않았습니다. 변경 이력의 v0.1.13(2025년 11월 22일) 항목에는 브라질 포르투갈어 인터페이스가 추가되었다고 적혀 있으나, README 목록에는 없습니다.',
            '**요소 ID.** README에 따르면 AI 모델이 없는 제어 계층이 각 페이지 요소에 그 요소에 묶인 ID를 부여하고, 실제 브라우저 입력을 수행하며, 동작 전에 상태를 확인합니다. Chrome의 디버거 API와 Puppeteer를 사용합니다.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: '개인정보와 데이터 흐름',
          content: [
            '**개인정보 처리방침에 따르면 Nanobrowser에는 계정도, 채팅이나 페이지를 받는 Nanobrowser 서버도 없습니다. 메시지, 첨부 파일, 에이전트가 작업하는 탭의 내용, 비전 모델을 쓸 때는 스크린샷이 내 브라우저에서 선택한 모델 제공업체로 전송됩니다.** 로컬 Ollama나 LM Studio 모델을 쓰면 그 데이터는 내 컴퓨터에 머문다고 방침은 밝힙니다. 또한 비밀번호, 카드, 일회용 코드 입력란의 값은 인식되면 전송되지 않으며(모든 입력란을 인식하지는 못할 수 있습니다), 로그인 정보와 쿠키는 브라우저에 남는다고 덧붙입니다.',
            '그 밖의 흐름은 개인정보 관련 문서에 나옵니다. 음성 입력을 켜면 선택한 OpenAI 또는 Google 음성 모델로 오디오가 전송되며, Nanobrowser는 녹음을 보관하지 않는다고 방침은 밝힙니다. 둘 다 기본으로 켜져 있는 두 개의 원격 측정 스위치는 익명의 일일 집계와 일일 사용 합계(작업 수, 사용한 도구, 오류 코드)를 미국의 PostHog로 보내며 1년간 보관됩니다. 방침에 따르면 여기에는 페이지, 방문한 사이트, 메시지, 파일, 키가 포함되지 않으며, 둘 다 설정의 데이터에서 끌 수 있습니다. 제거하면 선택 사항인 Google 설문지가 열립니다. 개인정보 페이지는 웹사이트 nanobrowser.ai는 Google Analytics를 쓰고 확장 프로그램은 쓰지 않는다고 덧붙입니다.',
            '개인정보 페이지는 확장 프로그램이 항상 필요로 하는 Chrome 권한(모든 사이트 접근과 디버거 권한 포함)을 나열하고, 에이전트가 작업하는 동안 Chrome에 "\'Nanobrowser\' started debugging this browser"(Nanobrowser가 이 브라우저의 디버깅을 시작했다)라는 막대가 표시된다고 밝힙니다. 권한 문서는 페이지가 에이전트를 속여 내 데이터를 다른 곳으로 보내는 주소를 열게 할 수 있고, 무언가 전송되기 전에 에이전트가 입력하는 내용을 페이지가 볼 수 있다고 덧붙입니다. 개인정보 페이지는 페이지 열기와 입력은 어떤 모드에서도 묻지 않으며 프롬프트 인젝션에 대한 완벽한 보호는 없다고 밝힙니다. 읽은 문서의 날짜는 2026년 10월 13일(GitHub의 PRIVACY.md), 2026년 10월 18일(권한 문서), 2026년 11월 23일(개인정보 페이지)입니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          ],
          callouts: [
            { type: 'note', text: '이는 프로젝트 자체의 주장이며 감사 결과가 아닙니다. 개인정보 페이지 자체가 아는 사이트부터 시작하고, 별도의 Chrome 프로필을 쓰고, Ask 모드를 켜 두고, 이메일이나 은행 같은 중요한 사이트는 Ask 또는 Block으로 설정하라고 권합니다. 웹사이트 자동화는 해당 사이트의 이용약관에 어긋날 수 있으므로, 에이전트를 사이트로 향하게 하기 전에 약관을 확인하십시오. 일반 정보이며 보안이나 법률 자문이 아닙니다.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '가격과 라이선스',
          content: [
            '**확장 프로그램은 Apache License 2.0에 따라 무료이며, 사용한 만큼 모델 제공업체에 비용을 냅니다.** 모델 문서는 긴 작업과 텍스트가 많은 페이지는 비용이 더 든다고 하고, 로컬 모델 문서는 로컬 모델은 실행에 비용이 들지 않는다고 합니다.',
            '웹사이트에는 가입, 구독, 유료 등급이 보이지 않으며, 2026년 11월 20일에 읽은 Chrome 웹 스토어 페이지에도 없었습니다. 문서에 따르면 API 키는 브라우저에 저장되며 해당 제공업체로만 전송됩니다.',
          ],
          columns: ['항목', '비용', '비고'],
          rows: [
            { '항목': '확장 프로그램', '비용': '무료', '비고': 'Apache-2.0, 계정 불필요' },
            { '항목': '클라우드 모델', '비용': '제공업체 요금', '비고': '제공업체가 청구' },
            { '항목': '로컬 모델', '비용': '실행 무료', '비고': '내 하드웨어, 16k+ 컨텍스트' },
          ],
          note: '비용은 제공업체와 작업에 따라 다릅니다. PromptQuorum은 작업당 비용을 측정하지 않았습니다.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '이런 분께 맞습니다',
          items: [
            '로그인된 Chrome이나 Edge 안에서 AI 에이전트를 쓰고 싶고, 민감한 동작 전에 눈에 보이는 승인 단계를 원하는 분.',
            'Ollama나 LM Studio로 로컬 모델 브라우저 에이전트를 시험해 보고 싶고, 문서가 짧고 명확한 작업을 권한다는 점을 받아들이는 분.',
            'Node.js 24 LTS와 pnpm 10으로 소스에서 빌드할 수 있는 Apache-2.0 코드베이스를 원하는 개발자.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '한계와 남은 질문',
          content: [
            '**페이지 내용이 제3자 모델로 가면 안 되거나, 놓친 동작이 돈이나 데이터 손실로 이어질 수 있다면 Nanobrowser는 맞지 않습니다.** 열려 있는 질문이 몇 가지 있습니다.',
          ],
          items: [
            '맞지 않음: 눈치채지 못한 클릭이 피해를 주는 작업. 문서에 따르면 아이콘만 있는 버튼, 자동 저장 스위치, 끌어서 놓기 동작은 놓칠 수 있고, Ask 모드에서도 승인 없이 실행될 수 있습니다.',
            '맞지 않음: Firefox, Safari 또는 그 밖의 Chromium 브라우저. README는 미지원이며 테스트되지 않았다고 적고 있습니다.',
            '맞지 않음: 에이전트가 읽거나 조작할 수 없는 페이지. 문제 해결 문서는 chrome://와 edge:// 페이지, 다른 확장 프로그램의 페이지, Chrome 웹 스토어와 Edge 추가 기능, file: 주소, 브라우저 PDF 뷰어의 PDF를 듭니다.',
            '남은 질문: 작업 성공률, 속도, 작업당 비용. 출처에 벤치마크가 없고 PromptQuorum도 실행하지 않았습니다.',
            '남은 질문: 로컬 모델이 에이전트를 얼마나 잘 구동하는지. README와 문서는 권장 로컬 모델로 Qwen3.8 27B를 들고 16k 토큰 이상의 컨텍스트를 요구하지만 품질 수치는 제시하지 않습니다.',
            '남은 질문: 프로젝트 뒤의 법인. 개인정보 관련 문서는 연락처 주소와 함께 "Nanobrowser 팀"만 언급하며 회사명, 주소, 국가는 밝히지 않습니다.',
            '남은 질문: 개인정보 관련 주장이 실제로 지켜지는지. PromptQuorum은 독립적인 감사를 찾지 못했습니다.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '대안',
          content: [
            '**Nanobrowser는 브라우저 확장 프로그램이고, 같은 디렉터리 분류의 대안은 Python 라이브러리, 완전한 AI 브라우저, 데스크톱 에이전트입니다.** 표의 행은 링크된 PromptQuorum 리뷰 페이지가 각 도구에 대해 말하는 내용을 되풀이한 것이며, 그 페이지들에 각자의 출처와 읽은 날짜가 있습니다. PromptQuorum은 이 도구들을 직접 비교해 보지 않았습니다.',
          ],
          columns: ['도구', '리뷰 페이지에 따르면'],
          rows: [
            { '도구': 'Nanobrowser', '리뷰 페이지에 따르면': 'Chrome·Edge 확장 프로그램, Apache-2.0, 클라우드 또는 로컬 모델' },
            { '도구': '[Browser Use](/ko/power-local-llm/browser-use-review)', '리뷰 페이지에 따르면': '브라우저 에이전트를 스크립트로 짜는 Python 라이브러리와 CLI, MIT, 유료 클라우드는 선택' },
            { '도구': '[BrowserOS](/ko/power-local-llm/browseros-review)', '리뷰 페이지에 따르면': 'Mac·Windows·Linux용 AI 브라우저(Chromium 포크), AGPL-3.0' },
            { '도구': '[LastBrowser](/ko/power-local-llm/lastbrowser-review)', '리뷰 페이지에 따르면': 'AI 사이드바 Sidekick 내장 Windows용 브라우저(Linux는 프리뷰)' },
            { '도구': '[Local Operator](/ko/power-local-llm/local-operator-review)', '리뷰 페이지에 따르면': '내 컴퓨터에서 코드를 작성하고 실행하는 데스크톱 에이전트 앱' },
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Nanobrowser는 안전합니까?',
              a: 'PromptQuorum은 Nanobrowser를 테스트하지 않았으며 안전성을 평가할 수 없습니다. 개인정보 페이지(2026년 11월 23일 업데이트)에 따르면 채팅이나 페이지를 받는 Nanobrowser 서버는 없고, 페이지 내용은 선택한 모델 제공업체로 전송되며, 프롬프트 인젝션에 대한 완벽한 보호는 없습니다. 이 페이지는 아는 사이트부터 시작하고, 별도의 Chrome 프로필을 쓰고, Ask 모드를 켜 두라고 권합니다. 또한 확장 프로그램이 항상 필요로 하는 권한에 모든 사이트 접근을 포함해 나열합니다.',
            },
            {
              q: 'Nanobrowser는 Firefox나 Brave에서 작동합니까?',
              a: 'README는 Chrome과 Edge만 지원으로, Firefox, Safari, 그리고 Opera, Arc, Brave 같은 그 밖의 Chromium 기반 브라우저를 미지원으로 적고 있으며, 작동할 수도 있으나 테스트되지 않았다고 말합니다. Manas로 표시된 게시자의 Nanobrowser:AI Web Agent라는 Firefox 추가 기능 페이지가 있습니다(2026년 12월 23일에 읽은 시점에 버전 0.4.1, 사용자 90명, 마지막 업데이트 2026년 7월 29일). 그러나 읽은 README와 문서 페이지는 이를 링크하지 않으므로 프로젝트 쪽에서 낸 것인지 PromptQuorum은 알 수 없습니다. PromptQuorum은 이들 중 어느 것도 시험해 보지 않았습니다.',
            },
            {
              q: 'Ollama나 LM Studio는 어떻게 연결합니까?',
              a: '문서에 따르면 OLLAMA_ORIGINS를 chrome-extension://*로 설정하고 Ollama를 다시 시작한 다음, 서버 주소로 http://localhost:11434를 입력하고 Test models를 클릭합니다. LM Studio는 Developer 설정의 Enable CORS가 필요하며 서버는 1234 포트를 씁니다. 모델은 16k 토큰 이상의 컨텍스트로 불러오십시오.',
            },
            {
              q: 'Nanobrowser는 어떤 로컬 모델을 권장합니까?',
              a: 'README와 로컬 모델 문서는 현재 권장하는 모델로 Qwen3.8 27B(이미지도 읽을 수 있는 모델)를 들고, 로컬 모델은 단순하고 명확한 작업에 가장 잘 맞는다고 합니다. 모델은 도구 호출을 지원해야 합니다. PromptQuorum은 실행해 보지 않았으므로 성능이 어느 정도인지 말할 수 없습니다.',
            },
            {
              q: '에이전트가 묻지 않고 행동할 수 있습니까?',
              a: 'Auto 모드에서는 묻지 않고 제출, 전송, 삭제, 업로드를 하지만, 결제, 비밀번호, 카드 번호, 일회용 코드, 접근 권한 부여는 여전히 사용자에게 맡겨집니다. 문서는 에이전트가 이런 단계를 모두 알아차리지 못할 수 있다고 덧붙입니다. Ask로 설정한 사이트 규칙은 Auto 모드에서도 묻도록 강제하고, Block은 에이전트가 사이트를 여는 것을 막습니다. 또한 문서는 에이전트가 아이콘만 있는 버튼 같은 일부 변경을 놓치고, 그 경우 묻지 않고 실행할 수 있다고 밝힙니다.',
            },
            {
              q: '에이전트가 쓸 수 없는 페이지는 무엇입니까?',
              a: '문제 해결 문서에 따르면 에이전트는 chrome://와 edge:// 페이지, 다른 확장 프로그램의 페이지, Chrome 웹 스토어와 Edge 추가 기능, file: 주소, 브라우저 PDF 뷰어에서 연 PDF, Block으로 설정한 사이트를 읽거나 조작할 수 없습니다. 이 버전에서는 PDF와 Office 파일도 첨부할 수 없습니다.',
            },
            {
              q: '버전 0.3.0에서 무엇이 바뀌었습니까?',
              a: '변경 이력에 따르면 버전 0.3.0은 이전의 플래너와 내비게이터 대신 하나의 에이전트를 중심으로 확장 프로그램을 다시 만들었고, Ask·Auto 모드, 사이트별 규칙, 첨부 파일, 저장된 프롬프트, 음성 입력을 나열합니다. README에 따르면 각 페이지 요소에는 그 요소에 묶인 ID가 있어서, 오래된 ID는 다른 요소를 가리키지 않고 실패합니다.',
            },
            {
              q: '로컬 모델로 여러 작업을 동시에 실행할 수 있습니까?',
              a: '서로 다른 탭 그룹에서 시작할 수는 있지만, 문서에 따르면 Ollama나 LM Studio 서버는 한 번에 하나의 요청만 처리하므로 로컬 작업은 줄을 서게 됩니다. OpenAI 호환 제공업체로 추가한 llama.cpp나 vLLM 같은 서버는 줄을 서지 않으므로, 한 번에 하나의 요청만 처리하는 서버에서는 작업을 하나씩 실행하십시오.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: [
            '**Chrome이나 Edge 안에서 승인 단계와 로컬 모델 옵션이 있는 오픈소스 AI 에이전트를 원하고, 여기서 아무것도 테스트되지 않았음을 받아들인다면 Nanobrowser는 시도해 볼 만합니다.**',
            'Apache-2.0이고 개발이 활발하며(마지막 푸시 2026년 12월 4일, 릴리스 0.3.0은 2026년 10월 15일), 모델 제공업체의 요금을 제외하면 무료입니다. 단점은 페이지 내용이 선택한 모델 제공업체로 전송된다는 점, 문서에 따르면 일부 동작은 놓쳐서 승인 없이 실행될 수 있다는 점, 로컬 모델은 단순한 작업에 가장 잘 맞는다는 점, 그리고 성공률과 속도를 PromptQuorum이 확인할 수 있는 데이터가 없다는 점입니다. PromptQuorum은 테스트하지 않았습니다. 별도의 브라우저 프로필과 위험이 낮은 작업부터 시작하십시오.',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[Nanobrowser 웹사이트](https://nanobrowser.ai) — 제품 설명과 설치 링크, 2026년 12월 23일에 읽음.',
            '[퀵스타트](https://nanobrowser.ai/docs/quickstart) — 설치 단계, Chrome·Edge 125 요구 사항, 지원 브라우저. 2026년 10월 18일 업데이트, 2026년 12월 23일에 읽음.',
            '[모델 문서](https://nanobrowser.ai/docs/models) — 제공업체, 도구 호출, 가격. 2026년 10월 18일 업데이트, 2026년 12월 23일에 읽음.',
            '[로컬 모델 문서](https://nanobrowser.ai/docs/local-models) — Ollama와 LM Studio 설정, 권장 모델. 2026년 10월 18일 업데이트, 2026년 12월 23일에 읽음.',
            '[권한 문서](https://nanobrowser.ai/docs/permissions) — Ask·Auto 모드, 사이트 규칙, 경고. 2026년 10월 18일 업데이트, 2026년 12월 23일에 읽음.',
            '[문제 해결 문서](https://nanobrowser.ai/docs/troubleshooting) — 에이전트가 쓸 수 없는 페이지, 첨부 파일, 미지원 브라우저. 2026년 10월 18일 업데이트, 2026년 12월 23일에 읽음.',
            '[개인정보 페이지](https://nanobrowser.ai/docs/privacy) — 데이터 흐름, 원격 측정, Chrome 권한, 웹사이트 분석. 2026년 11월 23일 업데이트, 2026년 12월 23일에 읽음.',
            '[PRIVACY.md](https://github.com/nanobrowser/nanobrowser/blob/master/PRIVACY.md) — GitHub의 개인정보 처리방침. 마지막 업데이트 2026년 10월 13일, 2026년 12월 23일에 읽음.',
            '[변경 이력](https://nanobrowser.ai/changelog) — 버전 0.1.0부터 0.3.0까지, 2026년 12월 23일에 읽음.',
            '[GitHub 저장소와 README](https://github.com/nanobrowser/nanobrowser) — 라이선스, 설치 단계, 지원 브라우저, 마지막 푸시. 2026년 12월 23일에 읽음.',
            '[릴리스 0.3.0](https://github.com/nanobrowser/nanobrowser/releases/tag/v0.3.0) — 최신 릴리스, 2026년 10월 15일 공개, 2026년 12월 23일에 읽음.',
            '[Chrome 웹 스토어 페이지](https://chromewebstore.google.com/detail/nanobrowser/imbddededgmcgfhfpcjmijokokekbkal?hl=ko) — 버전 0.3.0, 2026년 10월 16일 업데이트, 무료. 2026년 11월 20일에 읽음. 2026년 12월 23일에는 동의 화면이 페이지를 가렸습니다.',
            '[Firefox 추가 기능 페이지](https://addons.mozilla.org/ko/firefox/addon/nanobrowser-ai-web-agent/) — Manas로 표시된 게시자의 Firefox 페이지, 2026년 12월 23일에 읽음.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Browser Use 리뷰](/ko/power-local-llm/browser-use-review) — 브라우저 에이전트용 오픈소스 Python 라이브러리와 CLI.',
            '[BrowserOS 리뷰](/ko/power-local-llm/browseros-review) — 어시스턴트가 내장된 AI 브라우저.',
            '[LastBrowser 리뷰](/ko/power-local-llm/lastbrowser-review) — AI 사이드바가 있는 데스크톱 브라우저.',
            '[Local Operator 리뷰](/ko/power-local-llm/local-operator-review) — 내 컴퓨터에서 코드를 실행하는 데스크톱 에이전트 앱.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
          ],
        },
      },
    },
}
