// TecAdRiseBot Review: Free Windows Multi-Agent Desktop on the Cursor SDK or Bring-Your-Own-Key Models
// Slug: tecadrisebot-review
// Segment: autonomous-agents (hybrid). Competitors block links hermes-agent-review, agent-zero-review, openmausbot-review, atomic-bot-review, multica-review.
// Sources (all read 2026-12-22, no hands-on use): GitHub repo tecadrise-ai/TecAdRiseBot (README, CHANGELOG, package.json 0.1.16, LICENSE, docs/control-plane.md,
// ARCHITECTURE.md, releases, tags and commits via the GitHub API), tecadrise.ai/downloads/tecadrisebot/latest.json (0.1.16, releasedAt 2026-12-17T12:45:07Z, SHA-256
// matched against a download of TecAdRiseBot-Setup-win64.exe, file deleted, never run), the product page tecadrise.ai/products/tecadrisebot and /vs/tecadrisebot-vs-grok-bot,
// the repo tecadrise-ai/sandbox-mcp README, the SDK docs (cursor.com/docs/sdk/typescript redirects to docs.grok.com/build/agents-window/sdk/typescript, "Grok Build TypeScript SDK"),
// and tecadrise.ai/terms (company terms and privacy, heading dated January 2025, Chrome-extension section March 2026, no TecAdRiseBot section).
// Last upstream update 2026-12-17 (v0.1.16: tag, installer metadata, last commit f1ff7dac) => no stale warning.
// Product page lags the repo: it still says "no auth" on the control plane, Cursor-only, bundled Playwright/AgentMail; README/CHANGELOG (0.1.13 Bearer tokens, 0.1.7 BYOK) differ.
// cursor.com/pricing redirects to grok.com/pricing (no Cursor plan prices), so no Cursor price is stated.
// Founder badge: the maker reviewed the 2026-10-28 text only; this text has not gone back to the maker (stated on the page). Two maker quotes are kept verbatim, dated 2026-10-28.
// HQ: terms page names TecAdRise, ul. Chabrowa 63/11, 52-200 Wysoka, Poland, Polish governing law, UODO.
// Third-party coverage read 2026-12-22: AI Agent Index, AIToolsRecap, AI Era (vendor-supplied listings), ScriptByAI/OpenAlternative roundups; no hands-on review exists.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const st = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-en.webp',
    title: 'TecAdRiseBot Review: Free Windows Agent Desktop, Cursor or BYOK',
    seoTitle: 'TecAdRiseBot Review: Windows Agent Desktop, Cursor or BYOK',
    intro:
      'TecAdRiseBot is a free, MIT-licensed Windows desktop app for running several named AI agents, each with its own model, memory, MCP servers, skills and schedule. It comes from TecAdRise, a company with a business address in Poland, and its repository was created on 19 September 2026. This review reflects the repository, the installer metadata, the product page and the SDK documentation as read on 22 December 2026; version 0.1.16 was released on 17 December 2026.',
    metaDescription:
      'TecAdRiseBot review: free MIT Windows multi-agent desktop with an installer, Cursor SDK or bring-your-own-key models and a Bearer-secured local API.',
    twitterDescription:
      'TecAdRiseBot review: a free open-source Windows desktop for named AI agents. Version 0.1.16 has an installer, but its documented model routes are hosted services. Privacy, sandbox and what PromptQuorum could not confirm.',
    audience:
      'Windows users and developers who want to run several scheduled AI agents from one desktop app, and who need to know what stays on the PC, what goes to hosted model services and what setup involves.',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TecAdRiseBot review',
    targetKeywords: [
      'tecadrisebot review',
      'open source grok bot alternative',
      'tecadrisebot cursor sdk byok',
      'multi-agent desktop windows',
      'tecadrisebot control plane 8787',
      'scheduled ai agents windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot is a free, MIT-licensed Windows desktop app that runs named AI agents with memory, MCP tools and schedules; version 0.1.16 (17 December 2026) has an installer, but its documented model routes are hosted services, a Cursor API key or a bring-your-own-key provider.**',
    quickAnswerTop: {
      en: {
        question: 'Is TecAdRiseBot a local LLM app?',
        answer:
          'Not in the sense of running a model on your own hardware: the README documents only hosted routes, the Cursor SDK and hosted bring-your-own-key presets, so on those routes prompts and context leave the PC on every turn; it documents no local model server. What stays local is the app, the agent settings, the memory notes, the workspaces, the chat database and the schedule.',
        bullets: [
          'Windows installer on the [product page](https://tecadrise.ai/products/tecadrisebot) or source on [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot); version 0.1.16 was released on 17 December 2026.',
          'Windows 10 and 11, 64-bit only; the maker\'s comparison page lists Mac as "later" and mentions no Linux version.',
          'Needs a Cursor API key or a key for a hosted provider; that provider bills the usage, not the free app.',
          'Since version 0.1.13 (12 December 2026) the local control API on 127.0.0.1:8787 needs Bearer tokens; the product page still calls it unauthenticated.',
          'Optional per-agent microVM sandbox through the separate sandbox-mcp server, which lists Linux with KVM as a requirement.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is TecAdRiseBot?', anchor: 'what-is-tecadrisebot' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Pricing', anchor: 'pricing' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Listed in the README', anchor: 'key-features' },
      { label: 'What Runs Locally and What Goes to Hosted Services', anchor: 'privacy' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Competitors and Alternatives', anchor: 'tecadrisebot-competitors' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What PromptQuorum Could Not Confirm', anchor: 'who-should-not-use' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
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
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot is a free open-source Windows desktop that runs several named AI agents with memory, MCP and schedules, using hosted models through a Cursor key or your own provider key rather than a model on your PC.',
          },
          {
            type: 'plain-terms',
            text: 'You download an installer, paste a key, and chat with agents that remember things, call tools and run on a timetable; the model itself runs on a provider\'s servers.',
          },
        ],
        items: [
          'Maker: TecAdRise, whose terms page gives a business address in Poland; the contact signs as Chris, with no surname or role given.',
          'Last upstream update: version 0.1.16 on 17 December 2026 (GitHub tag v0.1.16 and the installer metadata), so no stale-project warning applies.',
          `Track record: version tags from v0.1.3 to v0.1.16 since the repository was created on 19 September 2026; GitHub stars on 22 December 2026: ${st.en('tecadrisebot')}, open issues: 0.`,
          'Licence: MIT, so the full source can be read, forked and rebuilt.',
          'Languages: the README and the product page are in English and the site has a Polish version; PromptQuorum found no mention of a Japanese, Korean or German interface on 22 December 2026.',
          'Independence: the product page states that it is independent software, not an official Grok or xAI product and not affiliated with Grok, xAI or Cursor as a product.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the GitHub repository (README, changelog, package.json, release and tag data from the GitHub API), the installer metadata and the product, comparison and terms pages at [tecadrise.ai](https://tecadrise.ai), and the SDK documentation, all read on 22 December 2026, plus statements the maker sent on 28 October 2026. PromptQuorum has not run the app; it compared the SHA-256 of the installer download with the value in the installer metadata. The maker reviewed the 28 October 2026 version of this page and has not reviewed this updated text.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'What Is TecAdRiseBot?',
        content: [
          '**TecAdRiseBot is a desktop control room for AI agents: each agent is a named profile with its own model, a sticky instruction block called a Soul, MCP servers, a workspace folder and a schedule.** Per the README, agents can also run step workflows in which a Runner agent does each step, the app runs hard checks and an Owner agent reviews the result. The stack is Electron, React and TypeScript, with the Cursor TypeScript SDK or a bring-your-own-key route, and the repository describes it as a free open-source alternative to Grok Bot.',
          'The maker is TecAdRise, whose product page gives a Polish business address and registration numbers; the repository lists "TecAdRise" as author and the LICENSE names "© 2026 TecAdRise". The site names no founder. According to the product page, it is not an official Grok or xAI product and has no affiliation with them.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**TecAdRiseBot ships as a Windows 64-bit installer from the maker\'s website, and the source is on GitHub; building from source needs a terminal and Node.js.** GitHub Releases lists only two of the version tags as releases (v0.1.14 and v0.1.15), and the installer itself is hosted at [tecadrise.ai](https://tecadrise.ai).',
        ],
        columns: ['Item', 'Where to get it'],
        rows: [
          { 'Item': 'Windows installer', 'Where to get it': '[tecadrise.ai product page](https://tecadrise.ai/products/tecadrisebot) (about 105 MB)' },
          { 'Item': 'Source and docs', 'Where to get it': '[GitHub repository](https://github.com/tecadrise-ai/TecAdRiseBot) (MIT; README, changelog)' },
          { 'Item': 'Version metadata', 'Where to get it': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json) (0.1.16, SHA-256 listed)' },
          { 'Item': 'Privacy policy', 'Where to get it': '[tecadrise.ai/terms](https://tecadrise.ai/terms) (company-wide, not app-specific)' },
          { 'Item': 'Needs', 'Where to get it': 'Windows 10/11; Cursor or provider API key' },
        ],
        note: 'Version 0.1.16 was released on 17 December 2026 per the installer metadata, which is the last upstream update found, so no stale warning applies. The README says the hosted Setup.exe "is published from a private machine"; PromptQuorum downloaded the file on 22 December 2026 and its SHA-256 matched the value in latest.json, but did not run it or check code signing. Building from source needs Node.js 22.13 or newer and npm 10 or newer.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**The app is free and MIT-licensed; the cost is the model usage behind it, which the provider of the key bills.** The SDK documentation says SDK runs "follow the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents" and that user API keys bill to that user\'s plan. With bring-your-own-key agents, the provider you choose bills the key.',
        ],
        columns: ['Item', 'Cost'],
        rows: [
          { 'Item': 'TecAdRiseBot app', 'Cost': 'Free (MIT)' },
          { 'Item': 'Cursor SDK runs', 'Cost': 'Billed to the key\'s plan' },
          { 'Item': 'Bring-your-own-key runs', 'Cost': 'Billed by your provider' },
          { 'Item': 'In-app usage table', 'Cost': 'Local token log, not an invoice' },
        ],
        note: 'PromptQuorum could not read current Cursor plan prices: on 22 December 2026 [cursor.com/pricing](https://cursor.com/pricing) redirected to [grok.com/pricing](https://grok.com/pricing), which did not mention Cursor. Read your own usage dashboard before running scheduled agents, because routines can send many requests unattended. grok.com announced on 30 November 2026 that Cursor is now Grok Build ([announcement](https://grok.com/news/cursor-is-now-grok-build)); the TecAdRiseBot README and changelog still use the Cursor name.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**The steps follow the README; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Download the installer',
            whyItMatters: 'The README\'s install path is the Windows 64-bit installer from the product page, for Windows 10 or 11; the app checks [tecadrise.ai](https://tecadrise.ai) for a newer installer at startup.',
          },
          {
            title: 'Add a key',
            whyItMatters: 'Open Settings, then API Keys, and save a Cursor API key created in the Cursor dashboard; or open Settings, then BYOK, add a provider and key and set the agent\'s runtime to BYOK. Keys go to Electron safeStorage, not the chat database.',
          },
          {
            title: 'Pick a model and create an agent',
            whyItMatters: 'Models come from the Cursor catalog or the BYOK provider; each agent has its own model, Soul, workspace and optional MCP servers.',
          },
          {
            title: 'Send a message, add a routine or define a workflow',
            whyItMatters: 'Routines fire only while the desktop app is running, per the maker\'s comparison page, so a closed laptop means no scheduled runs.',
          },
          {
            title: 'Optional: run from source',
            whyItMatters: 'The README gives git clone, npm install and npm run dev, with Node.js 22.13 or newer and npm 10 or newer.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Listed in the README',
        content: [
          '**Every item below comes from the README or the changelog, read on 22 December 2026.**',
        ],
        items: [
          '**Multi-agent sidebar.** Named agents with colors, search, drag reordering, streaming chat with a Stop button and an unread indicator.',
          '**Step workflows.** A Runner agent does each step, the app runs hard checks, and an Owner agent reviews, rejects or fixes the result before the next step opens, with a maximum number of tries per step.',
          '**Three-level memory.** Short-term notes (recent chat plus memory.md), a private per-agent wiki and a shared app-wide wiki, reached through memory tools.',
          '**Control Plane MCP.** One local MCP endpoint with role-scoped Bearer tokens (external, owner, runner, run), plus global and per-agent MCP JSON and connectors such as GitHub, Zoho Mail, AgentMail and a Playwright Extension that drives your own Chrome or Brave.',
          '**Embedded browser.** A per-agent browser view for web apps and local HTML dashboards.',
          '**Sandbox microVM.** Optional per-agent Cloud Hypervisor microVM through the separate sandbox-mcp server; with Sandbox on, local Windows shell and file tools are disabled.',
          '**Scheduler.** Loop, interval, daily, weekly, once and cron routines, with pause, resume and run-now, plus Windows toast notifications when a step needs you.',
          '**Observability.** Live turn timers, a local token table per agent and redacted JSONL traces with 30-day retention.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'What Runs Locally and What Goes to Hosted Services',
        content: [
          '**The SDK documentation says that all inference goes through hosted models in both its local and cloud modes, so the "runs locally" wording on the TecAdRiseBot site describes the app and its files, not the model.** The page now sits at [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) under the title "Grok Build TypeScript SDK" ([cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) redirected there on 22 December 2026) and reads "All inference goes through Grok Build\'s hosted models in both modes"; the package and variable names keep the Cursor names, for example CURSOR_API_KEY. With bring-your-own-key agents, prompts go to the provider whose key you saved: the README lists presets for Hugging Face, OpenRouter, OpenAI, Claude and NVIDIA NIM, and the changelog adds a custom provider preset in version 0.1.7 (3 December 2026). The README does not document a local model server, and PromptQuorum did not test whether a custom preset can point to one.',
          'What stays on the PC, per the README: the chat database, agent configuration, memory, workspaces and the token table. API keys, sandbox tokens and the control-plane token sit in an encrypted secrets.bin using Electron safeStorage, and the changelog for 0.1.8 says the file is not written in plaintext if OS encryption is unavailable. The README says the app contacts [tecadrise.ai](https://tecadrise.ai) at startup to read latest.json and look for a newer installer.',
          'The control API listens on 127.0.0.1 port 8787. Since 0.1.13 (12 December 2026) every call except the health probe needs a role-scoped Bearer token and passes Host and Origin checks, per docs/control-plane.md in the repository; the product page, read on 22 December 2026, still says "no auth", which differs from the repository. The 0.1.16 changelog lists further security fixes for tokens, image handling and redirects.',
          'Agents can act on the PC. The README and docs describe local shell and file tools for agents with Sandbox off; ARCHITECTURE.md tells agents to write only in their workspace, which is an instruction to the agent, not a technical limit PromptQuorum could confirm. The optional sandbox runs commands in a microVM through sandbox-mcp (MIT, repository created 6 December 2026); its README lists Linux with KVM as a requirement and the app connects by server address, TLS fingerprint and admin key, so the microVM is not part of the Windows installer. PromptQuorum did not check whether sandbox-mcp can run on the same Windows PC.',
          'The only policy the site links is a company-wide "Terms of Service & Privacy Policy" at [tecadrise.ai/terms](https://tecadrise.ai/terms), whose heading is dated "January 2025", with a separate section for a Chrome extension dated March 2026. PromptQuorum found no section on TecAdRiseBot there on 22 December 2026, so it does not describe the app\'s data flow. It names TecAdRise, Wysoka, Poland as service provider and data controller, states that the terms are governed by Polish law and refers complaints to the Polish data protection authority (UODO).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The code is open, so anyone can inspect what the app sends, but PromptQuorum has not audited the code or the network traffic. Do not point agents at confidential files unless the terms of the model provider you choose are acceptable for that material.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'TecAdRise, the company behind TecAdRiseBot, sent PromptQuorum the two statements below on 28 October 2026, together with the product, GitHub and demo-video links. At that date the app had no installer and one model route, the Cursor SDK; the README read on 22 December 2026 describes an installer and bring-your-own-key presets, and PromptQuorum has not asked the maker whether the statements still hold in full. They are the maker\'s own words, not PromptQuorum\'s independent assessment, and PromptQuorum did not verify the maker\'s comparison with other tools. The contact, who signs as Chris, reviewed the 28 October 2026 version of this page and wrote that it looked accurate and fair on the product framing; this updated text has not been reviewed by the maker.',
          '**Why we built it.** "We built TecAdRise Bot because we needed a local multi-agent desktop shell on Windows that we could own end to end: separate agents with their own models, instructions, workspaces, scheduled routines, and tools, without locking the workflow into a hosted chat UI. Existing options were either cloud-only, single-agent, or closed. TecAdRise Bot is a free open-source Grok Bot-style Electron app driven by the Cursor TypeScript SDK, so agents run on the machine with skills, MCP/tools, inter-bot messages, and a localhost control plane. We use it ourselves for outbound, research, and ops, and published it so others can run the same pattern."',
          '**On local LLMs and Cursor.** "Today the chat shell talks to models through the Cursor SDK (and Cursor\'s model routing). We are not yet wired to a fully offline local LLM stack for agent coding work. Connecting local / open-weight models when quality is strong enough for multi-agent coding and tool use is on the roadmap; the product already runs as a local Windows desktop app with local workspaces, skills, and tools. When that local-model path lands, we will be a better fit for a pure local-LLM page; until then the honest framing is local desktop multi-agent shell + Cursor SDK, not fully offline inference."',
        ],
        note: '— Chris, TecAdRise, maker of TecAdRiseBot',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: 'Competitors and Alternatives',
        content: '**TecAdRiseBot sits among the autonomous-agent tools in the directory; the closest comparisons are other agent apps that keep memory and run tools on your own computer.**',
        itemHeadings: true,
        columns: ['Tool', 'Best known for'],
        rows: [
          { 'Tool': '[Hermes Agent](/power-local-llm/hermes-agent-review)', 'Best known for': 'MIT-licensed command-line personal agent with persistent memory that can point at local model backends such as Ollama' },
          { 'Tool': '[Agent Zero](/power-local-llm/agent-zero-review)', 'Best known for': 'MIT-licensed autonomous agent with coding ability, run from a web interface on Mac, Windows or Linux' },
          { 'Tool': '[OpenMausBot](/power-local-llm/openmausbot-review)', 'Best known for': 'Open-source desktop chat app for Mac, Windows and Linux that runs a team of bots on Claude, Codex or Grok agents, with an option for local models' },
          { 'Tool': '[Atomic Bot](/power-local-llm/atomic-bot-review)', 'Best known for': 'Installer-based desktop and mobile app packaging the OpenClaw agent stack, with a local or paid cloud mode' },
          { 'Tool': '[Multica](/power-local-llm/multica-review)', 'Best known for': 'Self-hosted workspace for assigning and reviewing work done by coding agents such as Claude Code and Cursor' },
        ],
        note: 'This list reflects tools in the same directory segment, not a PromptQuorum ranking. The main difference to the first three is the model source: they document local backends or an option for local models, while TecAdRiseBot documents only hosted routes. A third-party directory of Grok Bot alternatives, [OpenAlternative](https://openalternative.co/alternatives/grok-bot), read on 22 December 2026, lists further open-source desktop agent apps, some of which describe Ollama or LM Studio connections; PromptQuorum did not verify those claims. See the [Local LLM Software Directory](/directory) for the full catalog.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows users who accept hosted models** and want several scheduled, memory-keeping agents in an installer-based app.',
          '**Developers who already use the Cursor SDK or an OpenAI-compatible provider** and want an MIT-licensed desktop around it.',
          '**Tinkerers who like open code.** Prompts, MCP and memory are plain files, and the licence is MIT.',
          '**Readers who want isolated agent execution** and can run a Linux host with KVM for the optional microVM sandbox.',
          '**Readers comparing agent harnesses** who accept a 0.1.x project from a small maker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What PromptQuorum Could Not Confirm',
        items: [
          '**Hands-on quality.** PromptQuorum did not run the app, so stability, agent behavior, the scheduler, workflows and the sandbox were not tested.',
          '**Data handling at the model provider.** Retention and training terms for SDK or bring-your-own-key traffic were not checked; the app\'s own policy page does not cover them.',
          '**Offline or local-model use.** The README documents hosted routes only; the maker said on 28 October 2026 that local or open-weight models were on its roadmap, with no date, and PromptQuorum did not ask again.',
          '**Which page is current.** The product page read on 22 December 2026 still describes an unauthenticated control plane, a Cursor-only model route and bundled Playwright and AgentMail servers, while the README, changelog and an empty default MCP file in the repository describe Bearer tokens, bring-your-own-key and connectors; PromptQuorum followed the repository and did not ask the maker.',
          '**Installer trust.** The hosted installer is published from a private machine per the README; PromptQuorum matched its SHA-256 but did not check code signing or Windows SmartScreen behavior.',
          '**Maker background.** The maker contact signs only as Chris, with no surname or role, so the people behind the project remain largely unknown; support and roadmap commitments are unconfirmed beyond the statements in From the Maker.',
          `**Track record.** The repository is three months old, shows ${st.en('tecadrisebot')} GitHub stars and no open issues on 22 December 2026, and the directory listings read the same day (AI Agent Index, AIToolsRecap, AI Era) repeat the maker's description without hands-on testing.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can TecAdRiseBot use Ollama or another local model?',
            a: 'The README documents the Cursor SDK and hosted bring-your-own-key presets (Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM) plus a custom preset, and no local model server. The maker said on 28 October 2026 that local models were on its roadmap.',
          },
          {
            q: 'Is there an installer?',
            a: 'Yes. The README and the installer metadata describe a Windows 64-bit installer, version 0.1.16 on 17 December 2026. The README says the hosted installer is published from a private machine; the source is on GitHub.',
          },
          {
            q: 'Which key does it need?',
            a: 'A Cursor API key created in the Cursor dashboard, or a key for one of the hosted bring-your-own-key providers. The provider bills the usage; the in-app usage table is a local token log, not an invoice.',
          },
          {
            q: 'What is the 127.0.0.1:8787 address?',
            a: 'It is the local control API. Per the repository docs it binds to 127.0.0.1 only and, since version 0.1.13, requires a role-scoped Bearer token for every call except the health probe. The product page still says "no auth".',
          },
          {
            q: 'Does it keep working when the laptop is closed?',
            a: 'No. Per the maker\'s comparison page, routines fire only while the desktop app is running; the project has no hosted always-on machine.',
          },
          {
            q: 'Is it related to Cursor or xAI?',
            a: 'The product page states that it is independent and not an official Grok, xAI or Cursor product. It does depend on the public Cursor SDK, whose documentation now sits at [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript), and on a key for a hosted model service.',
          },
          {
            q: 'Will there be a Mac or Linux version?',
            a: 'The comparison page lists Mac as "later" and gives no date; Linux is not mentioned for the app. Treat both as unannounced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'TecAdRiseBot is an MIT-licensed Windows desktop for running scheduled, memory-keeping AI agents. Since version 0.1.16 (17 December 2026) it ships as an installer and adds step workflows, an optional microVM sandbox and a Bearer-protected local API. Against that, it is a 0.1.x project from a small maker, its documented model routes are hosted services, and it has no app-specific privacy policy. It suits readers who accept hosted models and want an inspectable multi-agent desktop; readers who need a model on their own hardware should start with [Hermes Agent](/power-local-llm/hermes-agent-review), [Agent Zero](/power-local-llm/agent-zero-review) or [OpenMausBot](/power-local-llm/openmausbot-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[TecAdRiseBot product page](https://tecadrise.ai/products/tecadrisebot) — features, requirements, platforms and independence statement, read on 22 December 2026.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — the maker\'s own comparison, including "Mac later" and routines running only while the app is open, read on 22 December 2026; PromptQuorum did not verify its claims about Grok Bot.',
          '[TecAdRiseBot on GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) — README, CHANGELOG, package.json (version 0.1.16), MIT licence, release and tag data, docs/control-plane.md and ARCHITECTURE.md, read on 22 December 2026 via the GitHub API and raw files.',
          '[Installer metadata (latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — version 0.1.16, release time 17 December 2026 and SHA-256, read on 22 December 2026.',
          '[sandbox-mcp on GitHub](https://github.com/tecadrise-ai/sandbox-mcp) — the maker\'s separate sandbox server (MIT), read on 22 December 2026.',
          '[Grok Build TypeScript SDK documentation](https://docs.grok.com/build/agents-window/sdk/typescript) — inference, API keys and billing; the former Cursor address redirected here on 22 December 2026.',
          '[TecAdRise terms and privacy page](https://tecadrise.ai/terms) — company-wide policy whose heading is dated "January 2025", read on 22 December 2026.',
          'Statements and page review from the maker (Chris, TecAdRise) sent to PromptQuorum on 28 October 2026 — the "Why we built it" and "On local LLMs and Cursor" quotes, the product, GitHub and demo-video links, and the maker\'s approval of the 28 October 2026 version of this page; not independently verified.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Hermes Agent Review](/power-local-llm/hermes-agent-review) — a personal agent with persistent memory that can use local models.',
          '[Agent Zero Review](/power-local-llm/agent-zero-review) — a minimal autonomous agent with coding ability.',
          '[OpenMausBot Review](/power-local-llm/openmausbot-review) — a desktop app that runs bots on Claude, Codex or Grok agents, with an option for local models.',
          '[Local LLM Software Directory](/directory) — every app in this segment side by side.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'TecAdRiseBot Review: Free Windows Agent Desktop, Cursor or BYOK',
      description:
        'TecAdRiseBot review: a free, MIT-licensed Windows multi-agent desktop with an installer, Cursor SDK or bring-your-own-key models and a Bearer-secured local API. What stays on your PC, what goes to hosted services and what the sources do not confirm.',
      url: 'https://www.promptquorum.com/power-local-llm/tecadrisebot-review',
      inLanguage: 'en',
      datePublished: '2026-10-28',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Windows users and developers evaluating a multi-agent desktop app built on the Cursor SDK' },
      about: [
        { '@type': 'Thing', name: 'TecAdRiseBot' },
        { '@type': 'Thing', name: 'AI agents' },
        { '@type': 'Thing', name: 'Cursor SDK' },
        { '@type': 'Thing', name: 'Model Context Protocol' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/tecadrisebot-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'TecAdRiseBot Review', item: 'https://www.promptquorum.com/power-local-llm/tecadrisebot-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-de.webp',
    title: 'TecAdRiseBot-Rezension: Kostenloser Windows-Agenten-Desktop mit Cursor oder eigenem Schlüssel',
    seoTitle: 'TecAdRiseBot-Rezension: Windows-Agenten-Desktop mit Cursor',
    intro:
      'TecAdRiseBot ist eine kostenlose, MIT-lizenzierte Windows-Desktop-App, mit der Sie mehrere benannte KI-Agenten betreiben, jeweils mit eigenem Modell, Gedächtnis, MCP-Servern, Skills und Zeitplan. Sie stammt von TecAdRise, einem Unternehmen mit Geschäftsadresse in Polen, und ihr Repository wurde am 19. September 2026 angelegt. Diese Rezension beruht auf Repository, Installer-Metadaten, Produktseite und SDK-Dokumentation, gelesen am 22. Dezember 2026; Version 0.1.16 erschien am 17. Dezember 2026.',
    metaDescription:
      'TecAdRiseBot-Rezension: kostenloser MIT-Windows-Agenten-Desktop mit Installer, Cursor SDK oder eigenem Schlüssel und lokaler API mit Bearer-Token.',
    twitterDescription:
      'TecAdRiseBot-Rezension: ein kostenloser Open-Source-Windows-Desktop für benannte KI-Agenten. Version 0.1.16 hat einen Installer, die dokumentierten Modellwege sind aber gehostete Dienste. Datenschutz, Sandbox und was PromptQuorum nicht bestätigen konnte.',
    audience:
      'Windows-Nutzer und Entwickler, die mehrere zeitgesteuerte KI-Agenten aus einer Desktop-App betreiben möchten und wissen müssen, was auf dem PC bleibt, was an gehostete Modelldienste geht und wie aufwendig die Einrichtung ist.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TecAdRiseBot Rezension',
    targetKeywords: [
      'tecadrisebot rezension',
      'open source grok bot alternative',
      'tecadrisebot cursor sdk byok',
      'multi-agenten desktop windows',
      'tecadrisebot control plane 8787',
      'zeitgesteuerte ki-agenten windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot ist eine kostenlose, MIT-lizenzierte Windows-Desktop-App für benannte KI-Agenten mit Gedächtnis, MCP-Werkzeugen und Zeitplänen; Version 0.1.16 (17. Dezember 2026) hat einen Installer, doch die dokumentierten Modellwege sind gehostete Dienste, ein Cursor-API-Schlüssel oder ein eigener Schlüssel bei einem Anbieter.**',
    quickAnswerTop: {
      de: {
        question: 'Ist TecAdRiseBot eine lokale LLM-App?',
        answer:
          'Nicht in dem Sinn, dass ein Modell auf Ihrer eigenen Hardware läuft: Die README dokumentiert nur gehostete Wege, das Cursor SDK und gehostete Presets für den eigenen Schlüssel, sodass auf diesen Wegen Prompts und Kontext den PC bei jedem Zug verlassen; einen lokalen Modellserver dokumentiert sie nicht. Lokal bleiben die App, die Agenteneinstellungen, die Gedächtnisnotizen, die Arbeitsbereiche, die Chat-Datenbank und der Zeitplan.',
        bullets: [
          'Windows-Installer auf der [Produktseite](https://tecadrise.ai/products/tecadrisebot) oder Quellcode auf [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot); Version 0.1.16 erschien am 17. Dezember 2026.',
          'Nur Windows 10 und 11 in 64 Bit; die Vergleichsseite des Herstellers nennt Mac als „later“ und erwähnt keine Linux-Version.',
          'Benötigt einen Cursor-API-Schlüssel oder einen Schlüssel eines gehosteten Anbieters; dieser Anbieter rechnet die Nutzung ab, nicht die kostenlose App.',
          'Seit Version 0.1.13 (12. Dezember 2026) verlangt die lokale Steuer-API auf 127.0.0.1:8787 Bearer-Token; die Produktseite nennt sie weiterhin nicht authentifiziert.',
          'Optionale MicroVM-Sandbox pro Agent über den separaten Server sandbox-mcp, der Linux mit KVM als Voraussetzung nennt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist TecAdRiseBot?', anchor: 'what-is-tecadrisebot' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Preise', anchor: 'pricing' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'In der README genannte Funktionen', anchor: 'key-features' },
      { label: 'Was lokal läuft und was an gehostete Dienste geht', anchor: 'privacy' },
      { label: 'Vom Hersteller', anchor: 'from-the-maker' },
      { label: 'Wettbewerber und Alternativen', anchor: 'tecadrisebot-competitors' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was PromptQuorum nicht bestätigen konnte', anchor: 'who-should-not-use' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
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
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot ist ein kostenloser Open-Source-Windows-Desktop, der mehrere benannte KI-Agenten mit Gedächtnis, MCP und Zeitplänen betreibt und dafür gehostete Modelle über einen Cursor-Schlüssel oder Ihren eigenen Anbieterschlüssel nutzt, nicht ein Modell auf Ihrem PC.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden einen Installer herunter, tragen einen Schlüssel ein und chatten mit Agenten, die sich Dinge merken, Werkzeuge aufrufen und nach Zeitplan laufen; das Modell selbst läuft auf den Servern eines Anbieters.',
          },
        ],
        items: [
          'Hersteller: TecAdRise, dessen Seite mit den Bedingungen eine Geschäftsadresse in Polen nennt; der Ansprechpartner zeichnet mit Chris, ohne Nachnamen oder Funktion.',
          'Letztes Upstream-Update: Version 0.1.16 am 17. Dezember 2026 (GitHub-Tag v0.1.16 und Installer-Metadaten), daher gilt keine Warnung vor einem veralteten Projekt.',
          `Bilanz: Versions-Tags von v0.1.3 bis v0.1.16 seit Anlage des Repositorys am 19. September 2026; GitHub-Sterne am 22. Dezember 2026: ${st.de('tecadrisebot')}, offene Issues: 0.`,
          'Lizenz: MIT, der gesamte Quellcode kann gelesen, geforkt und neu gebaut werden.',
          'Sprachen: README und Produktseite sind auf Englisch, die Website hat eine polnische Fassung; PromptQuorum fand am 22. Dezember 2026 keinen Hinweis auf eine japanische, koreanische oder deutsche Oberfläche.',
          'Unabhängigkeit: Die Produktseite gibt an, die App sei unabhängige Software, kein offizielles Grok- oder xAI-Produkt und nicht mit Grok, xAI oder Cursor als Produkt verbunden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf dem GitHub-Repository (README, Changelog, package.json, Release- und Tag-Daten aus der GitHub-API), den Installer-Metadaten sowie der Produkt-, Vergleichs- und Bedingungsseite auf [tecadrise.ai](https://tecadrise.ai) und der SDK-Dokumentation, jeweils gelesen am 22. Dezember 2026, ergänzt um Aussagen, die der Hersteller am 28. Oktober 2026 geschickt hat. PromptQuorum hat die App nicht ausgeführt; es hat die SHA-256-Prüfsumme des heruntergeladenen Installers mit dem Wert in den Installer-Metadaten verglichen. Der Hersteller hat die Fassung dieser Seite vom 28. Oktober 2026 geprüft, diesen aktualisierten Text aber nicht.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'Was ist TecAdRiseBot?',
        content: [
          '**TecAdRiseBot ist eine Schaltzentrale für KI-Agenten auf dem Desktop: Jeder Agent ist ein benanntes Profil mit eigenem Modell, einem festen Anweisungsblock namens Soul, MCP-Servern, einem Arbeitsordner und einem Zeitplan.** Laut README können Agenten zudem Schritt-Workflows ausführen, bei denen ein Runner-Agent jeden Schritt erledigt, die App harte Prüfungen durchführt und ein Owner-Agent das Ergebnis bewertet. Der Stack besteht aus Electron, React und TypeScript, mit dem Cursor TypeScript SDK oder einem Weg über den eigenen Schlüssel; das Repository beschreibt die App als kostenlose Open-Source-Alternative zu Grok Bot.',
          'Hersteller ist TecAdRise, dessen Produktseite eine polnische Geschäftsadresse und Registrierungsnummern angibt; das Repository nennt „TecAdRise“ als Autor, und die LICENSE lautet auf „© 2026 TecAdRise“. Die Website nennt keinen Gründer. Laut Produktseite ist die App unabhängige Software und kein offizielles Grok- oder xAI-Produkt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**TecAdRiseBot wird als Windows-Installer (64 Bit) auf der Website des Herstellers angeboten, der Quellcode liegt auf GitHub; wer aus dem Quellcode baut, braucht ein Terminal und Node.js.** In GitHub Releases sind nur zwei der Versions-Tags als Release geführt (v0.1.14 und v0.1.15), der Installer selbst liegt auf [tecadrise.ai](https://tecadrise.ai).',
        ],
        columns: ['Posten', 'Bezugsquelle'],
        rows: [
          { 'Posten': 'Windows-Installer', 'Bezugsquelle': '[Produktseite tecadrise.ai](https://tecadrise.ai/products/tecadrisebot) (ca. 105 MB)' },
          { 'Posten': 'Quellcode und Doku', 'Bezugsquelle': '[GitHub-Repository](https://github.com/tecadrise-ai/TecAdRiseBot) (MIT; README, Changelog)' },
          { 'Posten': 'Versions-Metadaten', 'Bezugsquelle': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json) (0.1.16, SHA-256 angegeben)' },
          { 'Posten': 'Datenschutz', 'Bezugsquelle': '[tecadrise.ai/terms](https://tecadrise.ai/terms) (unternehmensweit, nicht App-spezifisch)' },
          { 'Posten': 'Voraussetzung', 'Bezugsquelle': 'Windows 10/11; API-Schlüssel von Cursor oder Anbieter' },
        ],
        note: 'Version 0.1.16 erschien laut Installer-Metadaten am 17. Dezember 2026; das ist das letzte gefundene Upstream-Update, daher gilt keine Warnung vor Veralterung. Die README sagt, die gehostete Setup.exe werde „von einem privaten Rechner veröffentlicht“; PromptQuorum hat die Datei am 22. Dezember 2026 heruntergeladen, ihre SHA-256-Prüfsumme stimmte mit dem Wert in latest.json überein, ausgeführt oder auf Code-Signierung geprüft wurde sie nicht. Wer aus dem Quellcode baut, braucht Node.js 22.13 oder neuer und npm 10 oder neuer.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise',
        content: [
          '**Die App ist kostenlos und MIT-lizenziert; Kosten entstehen durch die Modellnutzung dahinter, die der Anbieter des Schlüssels abrechnet.** Laut SDK-Dokumentation gelten für SDK-Läufe dieselben Preise, Anfragekontingente und Privacy-Mode-Regeln wie für Läufe aus der IDE und von Cloud-Agenten („the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents“), und Benutzer-API-Schlüssel werden dem Tarif dieses Benutzers belastet. Bei Agenten mit eigenem Schlüssel rechnet der von Ihnen gewählte Anbieter den Schlüssel ab.',
        ],
        columns: ['Posten', 'Kosten'],
        rows: [
          { 'Posten': 'TecAdRiseBot-App', 'Kosten': 'Kostenlos (MIT)' },
          { 'Posten': 'Cursor-SDK-Läufe', 'Kosten': 'Über den Tarif des Schlüssels' },
          { 'Posten': 'Läufe mit eigenem Schlüssel', 'Kosten': 'Vom Anbieter abgerechnet' },
          { 'Posten': 'Nutzungstabelle in der App', 'Kosten': 'Lokales Token-Protokoll, keine Rechnung' },
        ],
        note: 'PromptQuorum konnte aktuelle Cursor-Tarifpreise nicht lesen: [cursor.com/pricing](https://cursor.com/pricing) leitete am 22. Dezember 2026 auf [grok.com/pricing](https://grok.com/pricing) weiter, und diese Seite nannte Cursor nicht. Prüfen Sie Ihr eigenes Nutzungs-Dashboard, bevor Sie zeitgesteuerte Agenten laufen lassen, denn Routinen können unbeaufsichtigt viele Anfragen senden. grok.com gab am 30. November 2026 bekannt, dass Cursor jetzt Grok Build heißt ([Ankündigung](https://grok.com/news/cursor-is-now-grok-build)); README und Changelog von TecAdRiseBot verwenden weiterhin den Namen Cursor.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der README; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Installer herunterladen',
            whyItMatters: 'Laut README ist der Installationsweg der Windows-Installer (64 Bit) von der Produktseite, für Windows 10 oder 11; beim Start prüft die App auf [tecadrise.ai](https://tecadrise.ai), ob ein neuerer Installer vorliegt.',
          },
          {
            title: 'Schlüssel hinterlegen',
            whyItMatters: 'Öffnen Sie Einstellungen, dann API Keys, und speichern Sie einen im Cursor-Dashboard erstellten Cursor-API-Schlüssel; oder öffnen Sie Einstellungen, dann BYOK, fügen Sie Anbieter und Schlüssel hinzu und stellen Sie die Laufzeit des Agenten auf BYOK. Schlüssel landen im Electron safeStorage, nicht in der Chat-Datenbank.',
          },
          {
            title: 'Modell wählen und Agent anlegen',
            whyItMatters: 'Modelle kommen aus dem Cursor-Katalog oder vom BYOK-Anbieter; jeder Agent hat sein eigenes Modell, seine Soul, seinen Arbeitsbereich und optional MCP-Server.',
          },
          {
            title: 'Nachricht senden, Routine anlegen oder Workflow definieren',
            whyItMatters: 'Routinen laufen laut Vergleichsseite des Herstellers nur, solange die Desktop-App läuft; ein geschlossener Laptop bedeutet also keine geplanten Läufe.',
          },
          {
            title: 'Optional: aus dem Quellcode starten',
            whyItMatters: 'Die README nennt git clone, npm install und npm run dev, mit Node.js 22.13 oder neuer und npm 10 oder neuer.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'In der README genannte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus der README oder dem Changelog, gelesen am 22. Dezember 2026.**',
        ],
        items: [
          '**Multi-Agenten-Seitenleiste.** Benannte Agenten mit Farben, Suche, Umsortieren per Drag-and-drop, Streaming-Chat mit Stopp-Schaltfläche und Anzeige ungelesener Nachrichten.',
          '**Schritt-Workflows.** Ein Runner-Agent erledigt jeden Schritt, die App führt harte Prüfungen durch, und ein Owner-Agent bewertet, lehnt ab oder korrigiert das Ergebnis, bevor der nächste Schritt beginnt; pro Schritt gibt es eine Höchstzahl an Versuchen.',
          '**Dreistufiges Gedächtnis.** Kurzzeitnotizen (letzter Chat plus memory.md), ein privates Wiki je Agent und ein gemeinsames App-Wiki, erreichbar über Gedächtnis-Werkzeuge.',
          '**Control-Plane-MCP.** Ein lokaler MCP-Endpunkt mit rollenbezogenen Bearer-Token (external, owner, runner, run), dazu globale und agentenspezifische MCP-JSON sowie Konnektoren wie GitHub, Zoho Mail, AgentMail und eine Playwright-Erweiterung, die Ihr eigenes Chrome oder Brave steuert.',
          '**Eingebetteter Browser.** Eine Browseransicht pro Agent für Web-Apps und lokale HTML-Dashboards.',
          '**Sandbox-MicroVM.** Optionale Cloud-Hypervisor-MicroVM pro Agent über den separaten Server sandbox-mcp; bei aktiver Sandbox sind lokale Windows-Shell- und Dateiwerkzeuge deaktiviert.',
          '**Planer.** Routinen als Schleife, Intervall, täglich, wöchentlich, einmalig und per Cron, mit Pause, Fortsetzen und Sofort-Ausführung, dazu Windows-Toast-Benachrichtigungen, wenn ein Schritt Ihre Eingabe braucht.',
          '**Beobachtbarkeit.** Live-Zeitanzeigen je Zug, eine lokale Token-Tabelle je Agent und geschwärzte JSONL-Traces mit 30 Tagen Aufbewahrung.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Was lokal läuft und was an gehostete Dienste geht',
        content: [
          '**Laut SDK-Dokumentation läuft die gesamte Inferenz in beiden Modi, lokal wie Cloud, über gehostete Modelle; die Formulierung „runs locally“ auf der TecAdRiseBot-Website beschreibt daher die App und ihre Dateien, nicht das Modell.** Die Seite liegt jetzt auf [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) unter dem Titel „Grok Build TypeScript SDK“ ([cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) leitete am 22. Dezember 2026 dorthin weiter) und lautet „All inference goes through Grok Build\'s hosted models in both modes“; Paket- und Variablennamen behalten die Cursor-Namen, etwa CURSOR_API_KEY. Bei Agenten mit eigenem Schlüssel gehen Prompts an den Anbieter, dessen Schlüssel Sie gespeichert haben: Die README nennt Presets für Hugging Face, OpenRouter, OpenAI, Claude und NVIDIA NIM, und der Changelog ergänzt in Version 0.1.7 (3. Dezember 2026) ein eigenes Anbieter-Preset. Die README dokumentiert keinen lokalen Modellserver, und PromptQuorum hat nicht getestet, ob ein eigenes Preset auf einen solchen zeigen kann.',
          'Laut README bleiben auf dem PC: die Chat-Datenbank, die Agentenkonfiguration, das Gedächtnis, die Arbeitsbereiche und die Token-Tabelle. API-Schlüssel, Sandbox-Token und das Token der Control Plane liegen in einer verschlüsselten secrets.bin mit Electron safeStorage; laut Changelog zu 0.1.8 wird die Datei nicht im Klartext geschrieben, wenn die Verschlüsselung des Betriebssystems fehlt. Laut README kontaktiert die App beim Start [tecadrise.ai](https://tecadrise.ai), um latest.json zu lesen und nach einem neueren Installer zu suchen.',
          'Die Steuer-API lauscht auf 127.0.0.1, Port 8787. Seit 0.1.13 (12. Dezember 2026) verlangt jeder Aufruf außer der Health-Abfrage ein rollenbezogenes Bearer-Token und durchläuft Host- und Origin-Prüfungen, so docs/control-plane.md im Repository; die Produktseite, gelesen am 22. Dezember 2026, sagt weiterhin „no auth“, was vom Repository abweicht. Der Changelog zu 0.1.16 nennt weitere Sicherheitskorrekturen bei Token, Bildverarbeitung und Weiterleitungen.',
          'Agenten können auf dem PC handeln. README und Doku beschreiben lokale Shell- und Dateiwerkzeuge für Agenten ohne Sandbox; ARCHITECTURE.md weist Agenten an, nur in ihrem Arbeitsbereich zu schreiben, was eine Anweisung an den Agenten ist, keine technische Grenze, die PromptQuorum bestätigen konnte. Die optionale Sandbox führt Befehle über sandbox-mcp (MIT, Repository am 6. Dezember 2026 angelegt) in einer MicroVM aus; dessen README nennt Linux mit KVM als Voraussetzung, und die App verbindet sich per Serveradresse, TLS-Fingerabdruck und Admin-Schlüssel, die MicroVM ist also nicht Teil des Windows-Installers. PromptQuorum hat nicht geprüft, ob sandbox-mcp auf demselben Windows-PC laufen kann.',
          'Die einzige Richtlinie, die die Website verlinkt, sind die unternehmensweiten „Terms of Service & Privacy Policy“ unter [tecadrise.ai/terms](https://tecadrise.ai/terms) mit der Datumsangabe „January 2025“ in der Kopfzeile und einem eigenen Abschnitt zu einer Chrome-Erweiterung vom März 2026. PromptQuorum fand dort am 22. Dezember 2026 keinen Abschnitt zu TecAdRiseBot; die Richtlinie beschreibt also den Datenfluss der App nicht. Sie nennt TecAdRise, Wysoka, Polen als Diensteanbieter und Verantwortlichen, bestimmt polnisches Recht für die Bedingungen und verweist Beschwerden an die polnische Datenschutzbehörde (UODO).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Code ist offen, sodass jeder prüfen kann, was die App sendet; PromptQuorum hat weder den Code noch den Netzwerkverkehr auditiert. Richten Sie Agenten nur dann auf vertrauliche Dateien, wenn die Bedingungen des gewählten Modellanbieters für dieses Material akzeptabel sind.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Hersteller',
        content: [
          'TecAdRise, das Unternehmen hinter TecAdRiseBot, hat PromptQuorum am 28. Oktober 2026 die beiden folgenden Aussagen geschickt, zusammen mit Links zu Produktseite, GitHub und Demo-Video. Zu diesem Zeitpunkt hatte die App keinen Installer und einen einzigen Modellweg, das Cursor SDK; die am 22. Dezember 2026 gelesene README beschreibt einen Installer und Presets für den eigenen Schlüssel, und PromptQuorum hat den Hersteller nicht gefragt, ob die Aussagen noch vollständig gelten. Es sind die eigenen Worte des Herstellers, keine unabhängige Einschätzung von PromptQuorum, und PromptQuorum hat den Vergleich des Herstellers mit anderen Tools nicht überprüft. Der Ansprechpartner, der mit Chris zeichnet, hat die Fassung dieser Seite vom 28. Oktober 2026 geprüft und geschrieben, sie wirke bei der Produkteinordnung zutreffend und fair; diesen aktualisierten Text hat der Hersteller nicht geprüft.',
          '**Warum wir es gebaut haben.** „Wir haben TecAdRise Bot gebaut, weil wir eine lokale Multi-Agent-Desktop-Shell für Windows brauchten, die wir von Anfang bis Ende selbst besitzen können: getrennte Agenten mit eigenen Modellen, Anweisungen, Arbeitsbereichen, geplanten Routinen und Werkzeugen, ohne den Workflow an eine gehostete Chat-Oberfläche zu binden. Die vorhandenen Optionen waren entweder reine Cloud-Lösungen, Single-Agent-Lösungen oder geschlossen. TecAdRise Bot ist eine kostenlose Open-Source-Electron-App im Stil von Grok Bot, gesteuert über das Cursor TypeScript SDK, sodass die Agenten mit Skills, MCP/Tools, Nachrichten zwischen den Bots und einer Localhost-Steuerungsebene auf dem Rechner laufen. Wir nutzen sie selbst für Outbound, Recherche und Betrieb und haben sie veröffentlicht, damit andere dasselbe Muster einsetzen können.“',
          '**Zu lokalen LLMs und Cursor.** „Heute spricht die Chat-Shell über das Cursor SDK (und das Modell-Routing von Cursor) mit den Modellen. Wir sind noch nicht an einen vollständig offline laufenden lokalen LLM-Stack für Agenten-Coding-Aufgaben angebunden. Die Anbindung lokaler Modelle bzw. Open-Weight-Modelle, sobald deren Qualität für Multi-Agent-Coding und Tool-Nutzung ausreicht, steht auf der Roadmap; das Produkt läuft bereits als lokale Windows-Desktop-App mit lokalen Arbeitsbereichen, Skills und Tools. Sobald dieser Weg zu lokalen Modellen steht, passen wir besser zu einer reinen Seite über lokale LLMs; bis dahin lautet die ehrliche Einordnung: lokale Desktop-Multi-Agent-Shell + Cursor SDK, keine vollständig offline laufende Inferenz.“',
        ],
        note: '— Chris, TecAdRise, Hersteller von TecAdRiseBot',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: 'Wettbewerber und Alternativen',
        content: '**TecAdRiseBot gehört im Verzeichnis zu den autonomen Agenten-Tools; am nächsten kommen andere Agenten-Apps, die ein Gedächtnis führen und Werkzeuge auf Ihrem eigenen Computer ausführen.**',
        itemHeadings: true,
        columns: ['Tool', 'Bekannt für'],
        rows: [
          { 'Tool': '[Hermes Agent](/de/power-local-llm/hermes-agent-review)', 'Bekannt für': 'MIT-lizenzierter persönlicher Kommandozeilen-Agent mit dauerhaftem Gedächtnis, der auf lokale Modell-Backends wie Ollama zeigen kann' },
          { 'Tool': '[Agent Zero](/de/power-local-llm/agent-zero-review)', 'Bekannt für': 'MIT-lizenzierter autonomer Agent mit Programmierfähigkeit, bedient über eine Weboberfläche unter Mac, Windows oder Linux' },
          { 'Tool': '[OpenMausBot](/de/power-local-llm/openmausbot-review)', 'Bekannt für': 'Open-Source-Desktop-Chat-App für Mac, Windows und Linux, die ein Bot-Team auf Claude-, Codex- oder Grok-Agenten betreibt, mit Option für lokale Modelle' },
          { 'Tool': '[Atomic Bot](/de/power-local-llm/atomic-bot-review)', 'Bekannt für': 'Installer-basierte Desktop- und Mobil-App, die den OpenClaw-Agenten-Stack verpackt, mit lokalem oder kostenpflichtigem Cloud-Modus' },
          { 'Tool': '[Multica](/de/power-local-llm/multica-review)', 'Bekannt für': 'Selbst gehosteter Arbeitsbereich, um Aufgaben für Coding-Agenten wie Claude Code und Cursor zu vergeben und zu prüfen' },
        ],
        note: 'Diese Liste zeigt Tools aus demselben Verzeichnissegment, kein PromptQuorum-Ranking. Der wichtigste Unterschied zu den ersten drei ist die Modellquelle: Sie dokumentieren lokale Backends oder eine Option für lokale Modelle, während TecAdRiseBot nur gehostete Wege dokumentiert. Ein Drittanbieter-Verzeichnis von Grok-Bot-Alternativen, [OpenAlternative](https://openalternative.co/alternatives/grok-bot), gelesen am 22. Dezember 2026, führt weitere Open-Source-Desktop-Agenten auf, von denen einige Ollama- oder LM-Studio-Anbindungen beschreiben; PromptQuorum hat diese Angaben nicht überprüft. Den vollständigen Katalog finden Sie im [Verzeichnis lokaler LLM-Software](/de/directory).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Windows-Nutzer, die gehostete Modelle akzeptieren** und mehrere zeitgesteuerte Agenten mit Gedächtnis in einer Installer-App wollen.',
          '**Entwickler, die bereits das Cursor SDK oder einen OpenAI-kompatiblen Anbieter nutzen** und einen MIT-lizenzierten Desktop darum wünschen.',
          '**Tüftler, die offenen Code mögen.** Prompts, MCP und Gedächtnis sind einfache Dateien, die Lizenz ist MIT.',
          '**Leser, die Agenten isoliert ausführen wollen** und für die optionale MicroVM-Sandbox einen Linux-Host mit KVM betreiben können.',
          '**Leser, die Agenten-Frameworks vergleichen** und ein 0.1.x-Projekt eines kleinen Herstellers akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was PromptQuorum nicht bestätigen konnte',
        items: [
          '**Qualität im Praxiseinsatz.** PromptQuorum hat die App nicht ausgeführt; Stabilität, Agentenverhalten, Planer, Workflows und Sandbox wurden daher nicht getestet.',
          '**Datenverarbeitung beim Modellanbieter.** Aufbewahrungs- und Trainingsbedingungen für SDK- oder BYOK-Verkehr wurden nicht geprüft; die Richtlinienseite der App deckt sie nicht ab.',
          '**Offline- oder Lokalmodell-Nutzung.** Die README dokumentiert nur gehostete Wege; der Hersteller sagte am 28. Oktober 2026, lokale oder Open-Weight-Modelle stünden ohne Termin auf der Roadmap, und PromptQuorum hat nicht erneut gefragt.',
          '**Welche Seite aktuell ist.** Die am 22. Dezember 2026 gelesene Produktseite beschreibt weiterhin eine nicht authentifizierte Control Plane, einen reinen Cursor-Modellweg und mitgelieferte Playwright- und AgentMail-Server, während README, Changelog und eine leere MCP-Standarddatei im Repository Bearer-Token, eigenen Schlüssel und Konnektoren beschreiben; PromptQuorum folgte dem Repository und hat den Hersteller nicht gefragt.',
          '**Vertrauen in den Installer.** Der gehostete Installer wird laut README von einem privaten Rechner veröffentlicht; PromptQuorum verglich seine SHA-256-Prüfsumme, prüfte aber weder die Code-Signierung noch das Verhalten von Windows SmartScreen.',
          '**Hintergrund des Herstellers.** Der Ansprechpartner zeichnet nur mit Chris, ohne Nachnamen oder Funktion; die Menschen hinter dem Projekt bleiben weitgehend unbekannt, und Zusagen zu Support und Roadmap sind über die Aussagen unter „Vom Hersteller“ hinaus nicht bestätigt.',
          `**Bilanz.** Das Repository ist drei Monate alt, zeigte am 22. Dezember 2026 ${st.de('tecadrisebot')} GitHub-Sterne und keine offenen Issues, und die am selben Tag gelesenen Verzeichniseinträge (AI Agent Index, AIToolsRecap, AI Era) wiederholen die Beschreibung des Herstellers ohne praktischen Test.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann TecAdRiseBot Ollama oder ein anderes lokales Modell nutzen?',
            a: 'Die README dokumentiert das Cursor SDK und gehostete Presets für den eigenen Schlüssel (Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM) sowie ein eigenes Preset, aber keinen lokalen Modellserver. Der Hersteller sagte am 28. Oktober 2026, lokale Modelle stünden auf der Roadmap.',
          },
          {
            q: 'Gibt es einen Installer?',
            a: 'Ja. README und Installer-Metadaten beschreiben einen Windows-Installer (64 Bit), Version 0.1.16 vom 17. Dezember 2026. Die README sagt, der gehostete Installer werde von einem privaten Rechner veröffentlicht; der Quellcode liegt auf GitHub.',
          },
          {
            q: 'Welchen Schlüssel braucht die App?',
            a: 'Einen im Cursor-Dashboard erstellten Cursor-API-Schlüssel oder einen Schlüssel eines der gehosteten BYOK-Anbieter. Der Anbieter rechnet die Nutzung ab; die Nutzungstabelle in der App ist ein lokales Token-Protokoll, keine Rechnung.',
          },
          {
            q: 'Was ist die Adresse 127.0.0.1:8787?',
            a: 'Das ist die lokale Steuer-API. Laut Repository-Doku bindet sie nur an 127.0.0.1 und verlangt seit Version 0.1.13 für jeden Aufruf außer der Health-Abfrage ein rollenbezogenes Bearer-Token. Die Produktseite sagt weiterhin „no auth“.',
          },
          {
            q: 'Läuft sie weiter, wenn der Laptop geschlossen ist?',
            a: 'Nein. Laut Vergleichsseite des Herstellers laufen Routinen nur, solange die Desktop-App läuft; das Projekt hat keinen gehosteten Dauerbetriebsrechner.',
          },
          {
            q: 'Hat sie etwas mit Cursor oder xAI zu tun?',
            a: 'Die Produktseite gibt an, die App sei unabhängig und kein offizielles Grok-, xAI- oder Cursor-Produkt. Sie hängt aber vom öffentlichen Cursor SDK ab, dessen Dokumentation jetzt auf [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) liegt, und von einem Schlüssel für einen gehosteten Modelldienst.',
          },
          {
            q: 'Wird es eine Mac- oder Linux-Version geben?',
            a: 'Die Vergleichsseite nennt Mac als „later“ und gibt kein Datum an; Linux wird für die App nicht erwähnt. Betrachten Sie beides als nicht angekündigt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'TecAdRiseBot ist ein MIT-lizenzierter Windows-Desktop für zeitgesteuerte KI-Agenten mit Gedächtnis. Seit Version 0.1.16 (17. Dezember 2026) gibt es einen Installer, dazu Schritt-Workflows, eine optionale MicroVM-Sandbox und eine durch Bearer-Token geschützte lokale API. Dagegen steht: ein 0.1.x-Projekt eines kleinen Herstellers, dessen dokumentierte Modellwege gehostete Dienste sind und der keine App-spezifische Datenschutzerklärung hat. Die App eignet sich für Leser, die gehostete Modelle akzeptieren und einen überprüfbaren Multi-Agenten-Desktop wollen; wer ein Modell auf eigener Hardware braucht, beginnt besser mit [Hermes Agent](/de/power-local-llm/hermes-agent-review), [Agent Zero](/de/power-local-llm/agent-zero-review) oder [OpenMausBot](/de/power-local-llm/openmausbot-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[TecAdRiseBot-Produktseite](https://tecadrise.ai/products/tecadrisebot) — Funktionen, Anforderungen, Plattformen und Unabhängigkeitserklärung, gelesen am 22. Dezember 2026.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — der Vergleich des Herstellers, einschließlich „Mac later“ und Routinen, die nur bei geöffneter App laufen, gelesen am 22. Dezember 2026; PromptQuorum hat dessen Aussagen zu Grok Bot nicht überprüft.',
          '[TecAdRiseBot auf GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) — README, CHANGELOG, package.json (Version 0.1.16), MIT-Lizenz, Release- und Tag-Daten, docs/control-plane.md und ARCHITECTURE.md, gelesen am 22. Dezember 2026 über die GitHub-API und Rohdateien.',
          '[Installer-Metadaten (latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — Version 0.1.16, Veröffentlichungszeit 17. Dezember 2026 und SHA-256, gelesen am 22. Dezember 2026.',
          '[sandbox-mcp auf GitHub](https://github.com/tecadrise-ai/sandbox-mcp) — der separate Sandbox-Server des Herstellers (MIT), gelesen am 22. Dezember 2026.',
          '[Dokumentation des Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) — Inferenz, API-Schlüssel und Abrechnung; die frühere Cursor-Adresse leitete am 22. Dezember 2026 hierher weiter.',
          '[Seite mit Bedingungen und Datenschutz von TecAdRise](https://tecadrise.ai/terms) — unternehmensweite Richtlinie mit der Datumsangabe „January 2025“ in der Kopfzeile, gelesen am 22. Dezember 2026.',
          'Aussagen und Seitenprüfung des Herstellers (Chris, TecAdRise) an PromptQuorum vom 28. Oktober 2026 — die Zitate „Warum wir es gebaut haben“ und „Zu lokalen LLMs und Cursor“, die Links zu Produktseite, GitHub und Demo-Video sowie die Zustimmung des Herstellers zur Fassung dieser Seite vom 28. Oktober 2026; nicht unabhängig überprüft.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Hermes-Agent-Rezension](/de/power-local-llm/hermes-agent-review) — ein persönlicher Agent mit dauerhaftem Gedächtnis, der lokale Modelle nutzen kann.',
          '[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein minimaler autonomer Agent mit Programmierfähigkeit.',
          '[OpenMausBot-Rezension](/de/power-local-llm/openmausbot-review) — eine Desktop-App, die Bots auf Claude-, Codex- oder Grok-Agenten betreibt, mit Option für lokale Modelle.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — alle Apps dieses Segments im direkten Vergleich.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-es.webp',
    title: 'Reseña de TecAdRiseBot: escritorio gratuito de agentes para Windows con Cursor o tu propia clave',
    seoTitle: 'Reseña de TecAdRiseBot: agentes en Windows, Cursor o BYOK',
    intro:
      'TecAdRiseBot es una app de escritorio gratuita para Windows, con licencia MIT, para ejecutar varios agentes de IA con nombre, cada uno con su propio modelo, memoria, servidores MCP, skills y programación. Procede de TecAdRise, una empresa con dirección comercial en Polonia, y su repositorio se creó el 19 de septiembre de 2026. Esta reseña refleja el repositorio, los metadatos del instalador, la página del producto y la documentación del SDK, leídos el 22 de diciembre de 2026; la versión 0.1.16 se publicó el 17 de diciembre de 2026.',
    metaDescription:
      'Reseña de TecAdRiseBot: escritorio multiagente gratuito con licencia MIT para Windows, con instalador, SDK de Cursor o tu clave y API local con Bearer.',
    twitterDescription:
      'Reseña de TecAdRiseBot: un escritorio gratuito y de código abierto para Windows con agentes de IA con nombre. La versión 0.1.16 tiene instalador, pero sus vías de modelo documentadas son servicios alojados. Privacidad, sandbox y lo que PromptQuorum no pudo confirmar.',
    audience:
      'Usuarios de Windows y desarrolladores que quieren ejecutar varios agentes de IA programados desde una sola app de escritorio y necesitan saber qué se queda en el PC, qué va a servicios de modelos alojados y cuánto cuesta configurarla.',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de TecAdRiseBot',
    targetKeywords: [
      'reseña tecadrisebot',
      'alternativa open source a grok bot',
      'tecadrisebot cursor sdk byok',
      'escritorio multiagente windows',
      'tecadrisebot control plane 8787',
      'agentes de ia programados windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot es una app de escritorio gratuita con licencia MIT para Windows que ejecuta agentes de IA con nombre, memoria, MCP y programación; la versión 0.1.16 (17 de diciembre de 2026) trae instalador, pero según su README los modelos son servicios alojados: clave de Cursor o propia.**',
    quickAnswerTop: {
      es: {
        question: '¿Es TecAdRiseBot una app de LLM local?',
        answer:
          'No en el sentido de ejecutar un modelo en tu propio hardware: el README documenta solo vías alojadas, el SDK de Cursor y ajustes preestablecidos alojados para tu propia clave, así que en esas vías los prompts y el contexto salen del PC en cada turno; no documenta ningún servidor de modelos local. Lo que se queda en local es la app, los ajustes de los agentes, las notas de memoria, los espacios de trabajo, la base de datos del chat y la programación.',
        bullets: [
          'Instalador de Windows en la [página del producto](https://tecadrise.ai/products/tecadrisebot) o código fuente en [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot); la versión 0.1.16 se publicó el 17 de diciembre de 2026.',
          'Solo Windows 10 y 11 de 64 bits; la página comparativa del fabricante indica Mac como "later" y no menciona ninguna versión para Linux.',
          'Necesita una clave de API de Cursor o una clave de un proveedor alojado; ese proveedor factura el uso, no la app gratuita.',
          'Desde la versión 0.1.13 (12 de diciembre de 2026) la API de control local en 127.0.0.1:8787 exige tokens Bearer; la página del producto aún la describe como sin autenticación.',
          'Sandbox opcional con microVM por agente mediante el servidor aparte sandbox-mcp, que indica Linux con KVM como requisito.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es TecAdRiseBot?', anchor: 'what-is-tecadrisebot' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Precio', anchor: 'pricing' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones que indica el README', anchor: 'key-features' },
      { label: 'Qué se ejecuta en local y qué va a servicios alojados', anchor: 'privacy' },
      { label: 'La palabra del creador', anchor: 'from-the-maker' },
      { label: 'Competidores y alternativas', anchor: 'tecadrisebot-competitors' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que PromptQuorum no pudo confirmar', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot es un escritorio gratuito y de código abierto para Windows que ejecuta varios agentes de IA con nombre, con memoria, MCP y programación, usando modelos alojados mediante una clave de Cursor o tu propia clave de proveedor, no un modelo en tu PC.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un instalador, pegas una clave y chateas con agentes que recuerdan cosas, llaman a herramientas y se ejecutan según un horario; el modelo en sí se ejecuta en los servidores de un proveedor.',
          },
        ],
        items: [
          'Fabricante: TecAdRise, cuya página de condiciones indica una dirección comercial en Polonia; el contacto firma como Chris, sin apellido ni cargo.',
          'Última actualización upstream: versión 0.1.16 el 17 de diciembre de 2026 (etiqueta v0.1.16 de GitHub y metadatos del instalador), por lo que no se aplica ninguna advertencia de proyecto abandonado.',
          `Trayectoria: etiquetas de versión de v0.1.3 a v0.1.16 desde que se creó el repositorio el 19 de septiembre de 2026; estrellas en GitHub el 22 de diciembre de 2026: ${st.es('tecadrisebot')}, incidencias abiertas: 0.`,
          'Licencia: MIT, así que el código fuente completo se puede leer, bifurcar y recompilar.',
          'Idiomas: el README y la página del producto están en inglés y el sitio tiene versión en polaco; PromptQuorum no encontró mención de una interfaz en japonés, coreano o alemán el 22 de diciembre de 2026.',
          'Independencia: la página del producto afirma que es software independiente, no un producto oficial de Grok ni de xAI y sin afiliación con Grok, xAI ni Cursor como producto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el repositorio de GitHub (README, changelog, package.json, datos de releases y etiquetas de la API de GitHub), los metadatos del instalador y las páginas de producto, comparativa y condiciones de [tecadrise.ai](https://tecadrise.ai), y la documentación del SDK, todo leído el 22 de diciembre de 2026, más las declaraciones que el fabricante envió el 28 de octubre de 2026. PromptQuorum no ha ejecutado la app; comparó el SHA-256 del instalador descargado con el valor de los metadatos del instalador. El fabricante revisó la versión de esta página del 28 de octubre de 2026 y no ha revisado este texto actualizado.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: '¿Qué es TecAdRiseBot?',
        content: [
          '**TecAdRiseBot es una sala de control de escritorio para agentes de IA: cada agente es un perfil con nombre, con su propio modelo, un bloque fijo de instrucciones llamado Soul, servidores MCP, una carpeta de trabajo y una programación.** Según el README, los agentes también pueden ejecutar flujos de trabajo por pasos en los que un agente Runner realiza cada paso, la app ejecuta comprobaciones estrictas y un agente Owner revisa el resultado. La pila es Electron, React y TypeScript, con el SDK de TypeScript de Cursor o una vía con clave propia, y el repositorio la describe como una alternativa gratuita y de código abierto a Grok Bot.',
          'El fabricante es TecAdRise, cuya página de producto indica una dirección comercial polaca y números de registro; el repositorio indica "TecAdRise" como autor y la LICENSE nombra "© 2026 TecAdRise". El sitio no nombra a ningún fundador. La página del producto afirma que la app es software independiente y no un producto oficial de Grok ni de xAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**TecAdRiseBot se ofrece como instalador de Windows de 64 bits en el sitio del fabricante y el código fuente está en GitHub; compilar desde el código fuente requiere un terminal y Node.js.** GitHub Releases solo lista dos de las etiquetas de versión como releases (v0.1.14 y v0.1.15), y el propio instalador está alojado en [tecadrise.ai](https://tecadrise.ai).',
        ],
        columns: ['Elemento', 'Dónde conseguirlo'],
        rows: [
          { 'Elemento': 'Instalador de Windows', 'Dónde conseguirlo': '[Página de producto en tecadrise.ai](https://tecadrise.ai/products/tecadrisebot) (unos 105 MB)' },
          { 'Elemento': 'Código y documentación', 'Dónde conseguirlo': '[Repositorio de GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) (MIT; README, changelog)' },
          { 'Elemento': 'Metadatos de versión', 'Dónde conseguirlo': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json) (0.1.16, con SHA-256)' },
          { 'Elemento': 'Política de privacidad', 'Dónde conseguirlo': '[tecadrise.ai/terms](https://tecadrise.ai/terms) (de la empresa, no de la app)' },
          { 'Elemento': 'Requisitos', 'Dónde conseguirlo': 'Windows 10/11; clave de API de Cursor o proveedor' },
        ],
        note: 'La versión 0.1.16 se publicó el 17 de diciembre de 2026 según los metadatos del instalador, que es la última actualización upstream encontrada, así que no se aplica ninguna advertencia de abandono. El README dice que el Setup.exe alojado "se publica desde una máquina privada"; PromptQuorum descargó el archivo el 22 de diciembre de 2026 y su SHA-256 coincidió con el valor de latest.json, pero no lo ejecutó ni comprobó la firma de código. Compilar desde el código fuente requiere Node.js 22.13 o posterior y npm 10 o posterior.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precio',
        content: [
          '**La app es gratuita y de licencia MIT; el coste es el uso del modelo que hay detrás, que factura el proveedor de la clave.** La documentación del SDK dice que las ejecuciones del SDK siguen los mismos precios, bolsas de solicitudes y reglas de Privacy Mode que las ejecuciones desde el IDE y los Cloud Agents ("the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents"), y que las claves de API de usuario se facturan al plan de ese usuario. Con agentes de clave propia, factura el proveedor que elijas.',
        ],
        columns: ['Elemento', 'Coste'],
        rows: [
          { 'Elemento': 'App TecAdRiseBot', 'Coste': 'Gratis (MIT)' },
          { 'Elemento': 'Ejecuciones con SDK de Cursor', 'Coste': 'Al plan de la clave' },
          { 'Elemento': 'Ejecuciones con clave propia', 'Coste': 'Las factura tu proveedor' },
          { 'Elemento': 'Tabla de uso de la app', 'Coste': 'Registro local de tokens, no una factura' },
        ],
        note: 'PromptQuorum no pudo leer los precios actuales de los planes de Cursor: el 22 de diciembre de 2026 [cursor.com/pricing](https://cursor.com/pricing) redirigía a [grok.com/pricing](https://grok.com/pricing), que no mencionaba Cursor. Revisa tu propio panel de uso antes de ejecutar agentes programados, porque las rutinas pueden enviar muchas solicitudes sin supervisión. grok.com anunció el 30 de noviembre de 2026 que Cursor ahora es Grok Build ([anuncio](https://grok.com/news/cursor-is-now-grok-build)); el README y el changelog de TecAdRiseBot siguen usando el nombre Cursor.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Los pasos siguen el README; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Descarga el instalador',
            whyItMatters: 'La vía de instalación del README es el instalador de Windows de 64 bits de la página del producto, para Windows 10 u 11; al iniciarse, la app consulta en [tecadrise.ai](https://tecadrise.ai) si hay un instalador más reciente.',
          },
          {
            title: 'Añade una clave',
            whyItMatters: 'Abre Settings, luego API Keys, y guarda una clave de API de Cursor creada en el panel de Cursor; o abre Settings, luego BYOK, añade un proveedor y una clave y configura el runtime del agente en BYOK. Las claves van a Electron safeStorage, no a la base de datos del chat.',
          },
          {
            title: 'Elige un modelo y crea un agente',
            whyItMatters: 'Los modelos vienen del catálogo de Cursor o del proveedor BYOK; cada agente tiene su propio modelo, su Soul, su espacio de trabajo y, opcionalmente, servidores MCP.',
          },
          {
            title: 'Envía un mensaje, añade una rutina o define un flujo de trabajo',
            whyItMatters: 'Según la página comparativa del fabricante, las rutinas solo se ejecutan mientras la app de escritorio está abierta, así que un portátil cerrado significa que no hay ejecuciones programadas.',
          },
          {
            title: 'Opcional: ejecutar desde el código fuente',
            whyItMatters: 'El README indica git clone, npm install y npm run dev, con Node.js 22.13 o posterior y npm 10 o posterior.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones que indica el README',
        content: [
          '**Cada elemento siguiente procede del README o del changelog, leídos el 22 de diciembre de 2026.**',
        ],
        items: [
          '**Barra lateral multiagente.** Agentes con nombre, colores, búsqueda, reordenación por arrastre, chat en streaming con botón de parada e indicador de mensajes sin leer.',
          '**Flujos de trabajo por pasos.** Un agente Runner realiza cada paso, la app ejecuta comprobaciones estrictas y un agente Owner revisa, rechaza o corrige el resultado antes de abrir el siguiente paso, con un máximo de intentos por paso.',
          '**Memoria de tres niveles.** Notas a corto plazo (chat reciente más memory.md), una wiki privada por agente y una wiki compartida de toda la app, accesibles con herramientas de memoria.',
          '**MCP del Control Plane.** Un único endpoint MCP local con tokens Bearer por rol (external, owner, runner, run), además de MCP JSON global y por agente y conectores como GitHub, Zoho Mail, AgentMail y una extensión de Playwright que maneja tu propio Chrome o Brave.',
          '**Navegador integrado.** Una vista de navegador por agente para apps web y paneles HTML locales.',
          '**Sandbox con microVM.** microVM opcional de Cloud Hypervisor por agente mediante el servidor aparte sandbox-mcp; con Sandbox activado, las herramientas locales de shell y archivos de Windows quedan desactivadas.',
          '**Planificador.** Rutinas en bucle, por intervalo, diarias, semanales, únicas y con cron, con pausa, reanudación y ejecución inmediata, además de notificaciones toast de Windows cuando un paso te necesita.',
          '**Observabilidad.** Temporizadores en vivo por turno, una tabla local de tokens por agente y trazas JSONL redactadas con 30 días de retención.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Qué se ejecuta en local y qué va a servicios alojados',
        content: [
          '**La documentación del SDK dice que toda la inferencia pasa por modelos alojados tanto en su modo local como en el modo en la nube, así que la expresión "runs locally" del sitio de TecAdRiseBot describe la app y sus archivos, no el modelo.** La página está ahora en [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) con el título "Grok Build TypeScript SDK" ([cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) redirigía allí el 22 de diciembre de 2026) y dice "All inference goes through Grok Build\'s hosted models in both modes"; los nombres de paquete y variables conservan los de Cursor, por ejemplo CURSOR_API_KEY. Con agentes de clave propia, los prompts van al proveedor cuya clave guardaste: el README lista ajustes preestablecidos para Hugging Face, OpenRouter, OpenAI, Claude y NVIDIA NIM, y el changelog añade un preset de proveedor personalizado en la versión 0.1.7 (3 de diciembre de 2026). El README no documenta un servidor de modelos local, y PromptQuorum no probó si un preset personalizado puede apuntar a uno.',
          'Según el README, en el PC se quedan la base de datos del chat, la configuración de los agentes, la memoria, los espacios de trabajo y la tabla de tokens. Las claves de API, los tokens del sandbox y el token del control plane se guardan en un secrets.bin cifrado con Electron safeStorage, y el changelog de 0.1.8 dice que el archivo no se escribe en texto plano si no hay cifrado del sistema operativo. Según el README, la app contacta con [tecadrise.ai](https://tecadrise.ai) al iniciarse para leer latest.json y buscar un instalador más reciente.',
          'La API de control escucha en 127.0.0.1, puerto 8787. Desde la 0.1.13 (12 de diciembre de 2026) toda llamada, salvo la comprobación de salud, necesita un token Bearer por rol y pasa comprobaciones de Host y Origin, según docs/control-plane.md del repositorio; la página del producto, leída el 22 de diciembre de 2026, sigue diciendo "no auth", lo que difiere del repositorio. El changelog de 0.1.16 lista más correcciones de seguridad sobre tokens, manejo de imágenes y redirecciones.',
          'Los agentes pueden actuar en el PC. El README y la documentación describen herramientas locales de shell y archivos para agentes sin Sandbox; ARCHITECTURE.md indica a los agentes que escriban solo en su espacio de trabajo, lo cual es una instrucción al agente, no un límite técnico que PromptQuorum pudiera confirmar. El sandbox opcional ejecuta comandos en una microVM mediante sandbox-mcp (MIT, repositorio creado el 6 de diciembre de 2026); su README indica Linux con KVM como requisito y la app se conecta por dirección del servidor, huella TLS y clave de administrador, así que la microVM no forma parte del instalador de Windows. PromptQuorum no comprobó si sandbox-mcp puede ejecutarse en el mismo PC con Windows.',
          'La única política que enlaza el sitio son los "Terms of Service & Privacy Policy" de la empresa en [tecadrise.ai/terms](https://tecadrise.ai/terms), con la fecha "January 2025" en el encabezado y una sección aparte para una extensión de Chrome fechada en marzo de 2026. PromptQuorum no encontró allí ninguna sección sobre TecAdRiseBot el 22 de diciembre de 2026, así que no describe el flujo de datos de la app. Nombra a TecAdRise, Wysoka, Polonia, como proveedor del servicio y responsable del tratamiento, indica que las condiciones se rigen por la ley polaca y remite las reclamaciones a la autoridad polaca de protección de datos (UODO).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El código es abierto, así que cualquiera puede inspeccionar lo que envía la app, pero PromptQuorum no ha auditado el código ni el tráfico de red. No apuntes los agentes a archivos confidenciales salvo que las condiciones del proveedor de modelos que elijas sean aceptables para ese material.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La palabra del creador',
        content: [
          'TecAdRise, la empresa detrás de TecAdRiseBot, envió a PromptQuorum las dos declaraciones siguientes el 28 de octubre de 2026, junto con los enlaces del producto, de GitHub y del vídeo de demostración. En esa fecha la app no tenía instalador y tenía una sola vía de modelo, el SDK de Cursor; el README leído el 22 de diciembre de 2026 describe un instalador y ajustes preestablecidos con clave propia, y PromptQuorum no ha preguntado al fabricante si las declaraciones siguen siendo válidas en su totalidad. Son palabras del propio fabricante, no una evaluación independiente de PromptQuorum, y PromptQuorum no comprobó la comparación del fabricante con otras herramientas. El contacto, que firma como Chris, revisó la versión de esta página del 28 de octubre de 2026 y escribió que le parecía precisa y justa en el planteamiento del producto; el fabricante no ha revisado este texto actualizado.',
          '**Por qué lo creamos.** «Creamos TecAdRise Bot porque necesitábamos un shell de escritorio multiagente local en Windows del que pudiéramos ser dueños de principio a fin: agentes independientes, cada uno con sus propios modelos, instrucciones, espacios de trabajo, rutinas programadas y herramientas, sin encerrar el flujo de trabajo en una interfaz de chat alojada. Las opciones existentes eran solo en la nube, de un solo agente o cerradas. TecAdRise Bot es una app Electron gratuita y de código abierto al estilo de Grok Bot, impulsada por el Cursor TypeScript SDK, de modo que los agentes se ejecutan en la máquina con skills, MCP/herramientas, mensajes entre bots y un plano de control en localhost. Nosotros mismos la usamos para outbound, investigación y operaciones, y la publicamos para que otros puedan seguir el mismo patrón.»',
          '**Sobre los LLM locales y Cursor.** «Hoy el shell de chat habla con los modelos a través del Cursor SDK (y del enrutamiento de modelos de Cursor). Todavía no estamos conectados a una pila de LLM local totalmente sin conexión para el trabajo de programación con agentes. Conectar modelos locales / de pesos abiertos cuando su calidad sea lo bastante buena para la programación multiagente y el uso de herramientas está en la hoja de ruta; el producto ya funciona como una app de escritorio local para Windows con espacios de trabajo, skills y herramientas locales. Cuando ese camino de modelos locales llegue, encajaremos mejor en una página exclusivamente de LLM locales; hasta entonces, el planteamiento honesto es shell de escritorio multiagente local + Cursor SDK, no inferencia totalmente sin conexión.»',
        ],
        note: '— Chris, TecAdRise, creador de TecAdRiseBot',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: 'Competidores y alternativas',
        content: '**TecAdRiseBot está entre las herramientas de agentes autónomos del directorio; las comparaciones más cercanas son otras apps de agentes que guardan memoria y ejecutan herramientas en tu propio ordenador.**',
        itemHeadings: true,
        columns: ['Herramienta', 'Conocida por'],
        rows: [
          { 'Herramienta': '[Hermes Agent](/es/power-local-llm/hermes-agent-review)', 'Conocida por': 'Agente personal de línea de comandos con licencia MIT y memoria persistente, que puede apuntar a backends locales como Ollama' },
          { 'Herramienta': '[Agent Zero](/es/power-local-llm/agent-zero-review)', 'Conocida por': 'Agente autónomo con licencia MIT y capacidad de programar, que se usa desde una interfaz web en Mac, Windows o Linux' },
          { 'Herramienta': '[OpenMausBot](/es/power-local-llm/openmausbot-review)', 'Conocida por': 'App de chat de escritorio de código abierto para Mac, Windows y Linux que ejecuta un equipo de bots sobre agentes Claude, Codex o Grok, con opción de modelos locales' },
          { 'Herramienta': '[Atomic Bot](/es/power-local-llm/atomic-bot-review)', 'Conocida por': 'App de escritorio y móvil con instalador que empaqueta la pila de agentes OpenClaw, con modo local o en la nube de pago' },
          { 'Herramienta': '[Multica](/es/power-local-llm/multica-review)', 'Conocida por': 'Espacio de trabajo autoalojado para asignar y revisar el trabajo de agentes de programación como Claude Code y Cursor' },
        ],
        note: 'Esta lista refleja herramientas del mismo segmento del directorio, no una clasificación de PromptQuorum. La diferencia principal con las tres primeras es el origen del modelo: ellas documentan backends locales o una opción de modelos locales, mientras que TecAdRiseBot documenta solo vías alojadas. Un directorio de terceros de alternativas a Grok Bot, [OpenAlternative](https://openalternative.co/alternatives/grok-bot), leído el 22 de diciembre de 2026, lista otras apps de agentes de escritorio de código abierto, algunas de las cuales describen conexiones con Ollama o LM Studio; PromptQuorum no comprobó esas afirmaciones. Consulta el [Directorio de software de LLM locales](/es/directory) para ver el catálogo completo.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Windows que aceptan modelos alojados** y quieren varios agentes programados y con memoria en una app con instalador.',
          '**Desarrolladores que ya usan el SDK de Cursor o un proveedor compatible con OpenAI** y quieren un escritorio con licencia MIT alrededor.',
          '**Curiosos del código abierto.** Los prompts, el MCP y la memoria son archivos simples, y la licencia es MIT.',
          '**Quienes quieren ejecutar agentes aislados** y pueden mantener un host Linux con KVM para el sandbox opcional con microVM.',
          '**Quienes comparan arneses de agentes** y aceptan un proyecto 0.1.x de un fabricante pequeño.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que PromptQuorum no pudo confirmar',
        items: [
          '**Calidad en el uso real.** PromptQuorum no ejecutó la app, así que no se probaron la estabilidad, el comportamiento de los agentes, el planificador, los flujos de trabajo ni el sandbox.',
          '**Tratamiento de datos en el proveedor de modelos.** No se comprobaron las condiciones de retención y entrenamiento del tráfico del SDK ni del tráfico BYOK; la página de política de la propia app no las cubre.',
          '**Uso sin conexión o con modelos locales.** El README documenta solo vías alojadas; el fabricante dijo el 28 de octubre de 2026 que los modelos locales o de pesos abiertos estaban en su hoja de ruta, sin fecha, y PromptQuorum no volvió a preguntar.',
          '**Qué página está al día.** La página del producto leída el 22 de diciembre de 2026 sigue describiendo un control plane sin autenticación, una vía de modelo solo de Cursor y servidores de Playwright y AgentMail incluidos, mientras que el README, el changelog y un archivo MCP por defecto vacío en el repositorio describen tokens Bearer, clave propia y conectores; PromptQuorum siguió el repositorio y no preguntó al fabricante.',
          '**Confianza en el instalador.** Según el README, el instalador alojado se publica desde una máquina privada; PromptQuorum comparó su SHA-256, pero no comprobó la firma de código ni el comportamiento de Windows SmartScreen.',
          '**Trasfondo del fabricante.** El contacto firma solo como Chris, sin apellido ni cargo, así que las personas detrás del proyecto siguen siendo en gran parte desconocidas; los compromisos de soporte y hoja de ruta no están confirmados más allá de las declaraciones de La palabra del creador.',
          `**Trayectoria.** El repositorio tiene tres meses, mostraba ${st.es('tecadrisebot')} estrellas en GitHub y ninguna incidencia abierta el 22 de diciembre de 2026, y las fichas de directorios leídas el mismo día (AI Agent Index, AIToolsRecap, AI Era) repiten la descripción del fabricante sin pruebas prácticas.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede TecAdRiseBot usar Ollama u otro modelo local?',
            a: 'El README documenta el SDK de Cursor y ajustes preestablecidos alojados para clave propia (Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM), más un preset personalizado, y ningún servidor de modelos local. El fabricante dijo el 28 de octubre de 2026 que los modelos locales estaban en su hoja de ruta.',
          },
          {
            q: '¿Hay instalador?',
            a: 'Sí. El README y los metadatos del instalador describen un instalador de Windows de 64 bits, versión 0.1.16 del 17 de diciembre de 2026. El README dice que el instalador alojado se publica desde una máquina privada; el código fuente está en GitHub.',
          },
          {
            q: '¿Qué clave necesita?',
            a: 'Una clave de API de Cursor creada en el panel de Cursor, o una clave de uno de los proveedores alojados de BYOK. El proveedor factura el uso; la tabla de uso de la app es un registro local de tokens, no una factura.',
          },
          {
            q: '¿Qué es la dirección 127.0.0.1:8787?',
            a: 'Es la API de control local. Según la documentación del repositorio, solo se enlaza a 127.0.0.1 y, desde la versión 0.1.13, exige un token Bearer por rol en todas las llamadas salvo la comprobación de salud. La página del producto sigue diciendo "no auth".',
          },
          {
            q: '¿Sigue funcionando con el portátil cerrado?',
            a: 'No. Según la página comparativa del fabricante, las rutinas solo se ejecutan mientras la app de escritorio está abierta; el proyecto no tiene una máquina alojada siempre activa.',
          },
          {
            q: '¿Está relacionada con Cursor o xAI?',
            a: 'La página del producto afirma que es independiente y no un producto oficial de Grok, xAI ni Cursor. Sí depende del SDK público de Cursor, cuya documentación está ahora en [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript), y de una clave para un servicio de modelos alojado.',
          },
          {
            q: '¿Habrá versión para Mac o Linux?',
            a: 'La página comparativa indica Mac como "later" y no da fecha; Linux no se menciona para la app. Considera ambas como no anunciadas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'TecAdRiseBot es un escritorio para Windows con licencia MIT que ejecuta agentes de IA programados y con memoria. Desde la versión 0.1.16 (17 de diciembre de 2026) se ofrece con instalador y suma flujos de trabajo por pasos, un sandbox opcional con microVM y una API local protegida con tokens Bearer. En contra: es un proyecto 0.1.x de un fabricante pequeño, sus vías de modelo documentadas son servicios alojados y no tiene una política de privacidad específica de la app. Encaja con quien acepta modelos alojados y quiere un escritorio multiagente inspeccionable; quien necesite un modelo en su propio hardware debería empezar por [Hermes Agent](/es/power-local-llm/hermes-agent-review), [Agent Zero](/es/power-local-llm/agent-zero-review) u [OpenMausBot](/es/power-local-llm/openmausbot-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página de producto de TecAdRiseBot](https://tecadrise.ai/products/tecadrisebot) — funciones, requisitos, plataformas y declaración de independencia, leída el 22 de diciembre de 2026.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — la comparativa del propio fabricante, con "Mac later" y rutinas que solo se ejecutan con la app abierta, leída el 22 de diciembre de 2026; PromptQuorum no comprobó sus afirmaciones sobre Grok Bot.',
          '[TecAdRiseBot en GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) — README, CHANGELOG, package.json (versión 0.1.16), licencia MIT, datos de releases y etiquetas, docs/control-plane.md y ARCHITECTURE.md, leídos el 22 de diciembre de 2026 mediante la API de GitHub y archivos sin procesar.',
          '[Metadatos del instalador (latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — versión 0.1.16, hora de publicación del 17 de diciembre de 2026 y SHA-256, leídos el 22 de diciembre de 2026.',
          '[sandbox-mcp en GitHub](https://github.com/tecadrise-ai/sandbox-mcp) — el servidor de sandbox aparte del fabricante (MIT), leído el 22 de diciembre de 2026.',
          '[Documentación del Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) — inferencia, claves de API y facturación; la antigua dirección de Cursor redirigía aquí el 22 de diciembre de 2026.',
          '[Página de condiciones y privacidad de TecAdRise](https://tecadrise.ai/terms) — política de la empresa con la fecha "January 2025" en el encabezado, leída el 22 de diciembre de 2026.',
          'Declaraciones y revisión de la página por parte del fabricante (Chris, TecAdRise) enviadas a PromptQuorum el 28 de octubre de 2026 — las citas "Por qué lo creamos" y "Sobre los LLM locales y Cursor", los enlaces del producto, de GitHub y del vídeo de demostración, y la aprobación del fabricante de la versión de esta página del 28 de octubre de 2026; no verificadas de forma independiente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente personal con memoria persistente que puede usar modelos locales.',
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo mínimo con capacidad de programar.',
          '[Reseña de OpenMausBot](/es/power-local-llm/openmausbot-review) — una app de escritorio que ejecuta bots sobre agentes Claude, Codex o Grok, con opción de modelos locales.',
          '[Directorio de software de LLM locales](/es/directory) — todas las apps de este segmento una junto a otra.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-fr.webp',
    title: 'Avis sur TecAdRiseBot : bureau d\'agents gratuit pour Windows avec Cursor ou votre propre clé',
    seoTitle: 'Avis TecAdRiseBot : agents Windows avec Cursor ou BYOK',
    intro:
      'TecAdRiseBot est une application de bureau gratuite pour Windows, sous licence MIT, qui permet de faire tourner plusieurs agents IA nommés, chacun avec son propre modèle, sa mémoire, ses serveurs MCP, ses skills et sa planification. Elle vient de TecAdRise, une entreprise dont l\'adresse commerciale est en Pologne, et son dépôt a été créé le 19 septembre 2026. Cet avis repose sur le dépôt, les métadonnées de l\'installateur, la page produit et la documentation du SDK, lus le 22 décembre 2026 ; la version 0.1.16 est sortie le 17 décembre 2026.',
    metaDescription:
      'Avis TecAdRiseBot : bureau multi-agents gratuit sous licence MIT pour Windows, avec installateur, SDK Cursor ou clé perso et API locale à jeton Bearer.',
    twitterDescription:
      'Avis TecAdRiseBot : un bureau Windows gratuit et open source pour agents IA nommés. La version 0.1.16 a un installateur, mais ses voies de modèle documentées sont des services hébergés. Confidentialité, sandbox et ce que PromptQuorum n\'a pas pu confirmer.',
    audience:
      'Utilisateurs de Windows et développeurs qui veulent faire tourner plusieurs agents IA planifiés depuis une seule application de bureau et qui doivent savoir ce qui reste sur le PC, ce qui part vers des services de modèles hébergés et ce que demande la mise en place.',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis TecAdRiseBot',
    targetKeywords: [
      'avis tecadrisebot',
      'alternative open source à grok bot',
      'tecadrisebot cursor sdk byok',
      'bureau multi-agents windows',
      'tecadrisebot control plane 8787',
      'agents ia planifiés windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot est une application de bureau gratuite sous licence MIT pour Windows qui exécute des agents IA nommés avec mémoire, MCP et planification ; la version 0.1.16 (17 décembre 2026) a un installateur, mais selon son README les modèles sont hébergés : clé Cursor ou personnelle.**',
    quickAnswerTop: {
      fr: {
        question: 'TecAdRiseBot est-elle une application de LLM local ?',
        answer:
          'Pas au sens où un modèle tournerait sur votre propre matériel : le README ne documente que des voies hébergées, le SDK Cursor et des préréglages hébergés pour votre propre clé, si bien que, sur ces voies, les prompts et le contexte quittent le PC à chaque tour ; il ne documente aucun serveur de modèle local. Ce qui reste en local, c\'est l\'application, les réglages des agents, les notes de mémoire, les espaces de travail, la base de données du chat et la planification.',
        bullets: [
          'Installateur Windows sur la [page produit](https://tecadrise.ai/products/tecadrisebot) ou code source sur [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) ; la version 0.1.16 est sortie le 17 décembre 2026.',
          'Windows 10 et 11 en 64 bits uniquement ; la page comparative de l\'éditeur indique Mac comme « later » et ne mentionne aucune version Linux.',
          'Il faut une clé d\'API Cursor ou une clé d\'un fournisseur hébergé ; ce fournisseur facture l\'usage, pas l\'application gratuite.',
          'Depuis la version 0.1.13 (12 décembre 2026), l\'API de contrôle locale sur 127.0.0.1:8787 exige des jetons Bearer ; la page produit la décrit encore comme non authentifiée.',
          'Sandbox optionnel en microVM par agent via le serveur distinct sandbox-mcp, qui indique Linux avec KVM comme prérequis.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que TecAdRiseBot ?', anchor: 'what-is-tecadrisebot' },
      { label: 'Où l\'obtenir', anchor: 'get-it' },
      { label: 'Tarifs', anchor: 'pricing' },
      { label: 'Pour bien démarrer', anchor: 'getting-started' },
      { label: 'Fonctions citées par le README', anchor: 'key-features' },
      { label: 'Ce qui tourne en local et ce qui part vers des services hébergés', anchor: 'privacy' },
      { label: 'Le mot de l\'éditeur', anchor: 'from-the-maker' },
      { label: 'Concurrents et alternatives', anchor: 'tecadrisebot-competitors' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce que PromptQuorum n\'a pas pu confirmer', anchor: 'who-should-not-use' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot est un bureau Windows gratuit et open source qui fait tourner plusieurs agents IA nommés avec mémoire, MCP et planification, en utilisant des modèles hébergés via une clé Cursor ou votre propre clé de fournisseur, et non un modèle sur votre PC.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un installateur, collez une clé et discutez avec des agents qui retiennent des informations, appellent des outils et s\'exécutent selon un calendrier ; le modèle lui-même tourne sur les serveurs d\'un fournisseur.',
          },
        ],
        items: [
          'Éditeur : TecAdRise, dont la page de conditions indique une adresse commerciale en Pologne ; le contact signe Chris, sans nom de famille ni fonction.',
          'Dernière mise à jour en amont : version 0.1.16 le 17 décembre 2026 (tag GitHub v0.1.16 et métadonnées de l\'installateur), donc aucun avertissement de projet inactif ne s\'applique.',
          `Historique : tags de version de v0.1.3 à v0.1.16 depuis la création du dépôt le 19 septembre 2026 ; étoiles GitHub au 22 décembre 2026 : ${st.fr('tecadrisebot')}, tickets ouverts : 0.`,
          'Licence : MIT, le code source complet peut donc être lu, forké et recompilé.',
          'Langues : le README et la page produit sont en anglais et le site a une version polonaise ; PromptQuorum n\'a trouvé aucune mention d\'une interface en japonais, en coréen ou en allemand le 22 décembre 2026.',
          'Indépendance : la page produit affirme que c\'est un logiciel indépendant, pas un produit officiel de Grok ni de xAI, et sans affiliation avec Grok, xAI ou Cursor en tant que produit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s\'appuie sur le dépôt GitHub (README, changelog, package.json, données de releases et de tags issues de l\'API GitHub), les métadonnées de l\'installateur, les pages produit, comparative et de conditions de [tecadrise.ai](https://tecadrise.ai) et la documentation du SDK, le tout lu le 22 décembre 2026, ainsi que des déclarations envoyées par l\'éditeur le 28 octobre 2026. PromptQuorum n\'a pas exécuté l\'application ; il a comparé le SHA-256 de l\'installateur téléchargé à la valeur des métadonnées de l\'installateur. L\'éditeur a relu la version de cette page du 28 octobre 2026 et n\'a pas relu ce texte mis à jour.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'Qu\'est-ce que TecAdRiseBot ?',
        content: [
          '**TecAdRiseBot est un poste de pilotage de bureau pour agents IA : chaque agent est un profil nommé avec son propre modèle, un bloc d\'instructions persistant appelé Soul, des serveurs MCP, un dossier de travail et une planification.** Selon le README, les agents peuvent aussi exécuter des workflows par étapes dans lesquels un agent Runner réalise chaque étape, l\'application lance des contrôles stricts et un agent Owner relit le résultat. La pile est Electron, React et TypeScript, avec le SDK TypeScript de Cursor ou une voie à clé personnelle, et le dépôt la présente comme une alternative gratuite et open source à Grok Bot.',
          'L\'éditeur est TecAdRise, dont la page produit indique une adresse commerciale polonaise et des numéros d\'enregistrement ; le dépôt indique « TecAdRise » comme auteur et la LICENSE mentionne « © 2026 TecAdRise ». Le site ne nomme aucun fondateur. La page produit affirme que l\'application est un logiciel indépendant et non un produit officiel de Grok ou de xAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l\'obtenir',
        content: [
          '**TecAdRiseBot est proposé sous forme d\'installateur Windows 64 bits sur le site de l\'éditeur et le code source est sur GitHub ; compiler depuis les sources demande un terminal et Node.js.** GitHub Releases ne liste que deux des tags de version comme releases (v0.1.14 et v0.1.15), et l\'installateur lui-même est hébergé sur [tecadrise.ai](https://tecadrise.ai).',
        ],
        columns: ['Élément', 'Où l\'obtenir'],
        rows: [
          { 'Élément': 'Installateur Windows', 'Où l\'obtenir': '[Page produit tecadrise.ai](https://tecadrise.ai/products/tecadrisebot) (env. 105 Mo)' },
          { 'Élément': 'Code source et docs', 'Où l\'obtenir': '[Dépôt GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) (MIT ; README, changelog)' },
          { 'Élément': 'Métadonnées de version', 'Où l\'obtenir': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json) (0.1.16, SHA-256 indiqué)' },
          { 'Élément': 'Confidentialité', 'Où l\'obtenir': '[tecadrise.ai/terms](https://tecadrise.ai/terms) (société, pas propre à l\'app)' },
          { 'Élément': 'Prérequis', 'Où l\'obtenir': 'Windows 10/11 ; clé d\'API Cursor ou fournisseur' },
        ],
        note: 'La version 0.1.16 est sortie le 17 décembre 2026 selon les métadonnées de l\'installateur, ce qui est la dernière mise à jour en amont trouvée ; aucun avertissement d\'inactivité ne s\'applique donc. Le README dit que le Setup.exe hébergé « est publié depuis une machine privée » ; PromptQuorum a téléchargé le fichier le 22 décembre 2026 et son SHA-256 correspondait à la valeur de latest.json, mais ne l\'a pas exécuté ni vérifié sa signature de code. Compiler depuis les sources demande Node.js 22.13 ou plus récent et npm 10 ou plus récent.',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs',
        content: [
          '**L\'application est gratuite et sous licence MIT ; le coût est l\'usage du modèle qui se trouve derrière, facturé par le fournisseur de la clé.** La documentation du SDK indique que les exécutions du SDK suivent les mêmes tarifs, quotas de requêtes et règles de Privacy Mode que les exécutions depuis l\'IDE et les Cloud Agents (« the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents »), et que les clés d\'API d\'utilisateur sont facturées au forfait de cet utilisateur. Avec des agents à clé personnelle, c\'est le fournisseur que vous choisissez qui facture la clé.',
        ],
        columns: ['Élément', 'Coût'],
        rows: [
          { 'Élément': 'Application TecAdRiseBot', 'Coût': 'Gratuite (MIT)' },
          { 'Élément': 'Exécutions du SDK Cursor', 'Coût': 'Facturées au forfait de la clé' },
          { 'Élément': 'Exécutions à clé personnelle', 'Coût': 'Facturées par votre fournisseur' },
          { 'Élément': 'Tableau d\'usage de l\'app', 'Coût': 'Journal local de tokens, pas une facture' },
        ],
        note: 'PromptQuorum n\'a pas pu lire les prix actuels des forfaits Cursor : le 22 décembre 2026, [cursor.com/pricing](https://cursor.com/pricing) redirigeait vers [grok.com/pricing](https://grok.com/pricing), qui ne mentionnait pas Cursor. Consultez votre propre tableau de bord d\'usage avant de lancer des agents planifiés, car les routines peuvent envoyer de nombreuses requêtes sans surveillance. grok.com a annoncé le 30 novembre 2026 que Cursor devient Grok Build ([annonce](https://grok.com/news/cursor-is-now-grok-build)) ; le README et le changelog de TecAdRiseBot emploient toujours le nom Cursor.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour bien démarrer',
        content: [
          '**Les étapes suivent le README ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Téléchargez l\'installateur',
            whyItMatters: 'La voie d\'installation du README est l\'installateur Windows 64 bits de la page produit, pour Windows 10 ou 11 ; au démarrage, l\'application vérifie sur [tecadrise.ai](https://tecadrise.ai) si un installateur plus récent existe.',
          },
          {
            title: 'Ajoutez une clé',
            whyItMatters: 'Ouvrez Settings, puis API Keys, et enregistrez une clé d\'API Cursor créée dans le tableau de bord Cursor ; ou ouvrez Settings, puis BYOK, ajoutez un fournisseur et une clé et réglez le runtime de l\'agent sur BYOK. Les clés vont dans Electron safeStorage, pas dans la base de données du chat.',
          },
          {
            title: 'Choisissez un modèle et créez un agent',
            whyItMatters: 'Les modèles viennent du catalogue Cursor ou du fournisseur BYOK ; chaque agent a son propre modèle, sa Soul, son espace de travail et, en option, des serveurs MCP.',
          },
          {
            title: 'Envoyez un message, ajoutez une routine ou définissez un workflow',
            whyItMatters: 'Selon la page comparative de l\'éditeur, les routines ne se déclenchent que lorsque l\'application de bureau est ouverte ; un portable fermé signifie donc aucune exécution planifiée.',
          },
          {
            title: 'Facultatif : lancer depuis les sources',
            whyItMatters: 'Le README indique git clone, npm install et npm run dev, avec Node.js 22.13 ou plus récent et npm 10 ou plus récent.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions citées par le README',
        content: [
          '**Chaque élément ci-dessous provient du README ou du changelog, lus le 22 décembre 2026.**',
        ],
        items: [
          '**Barre latérale multi-agents.** Agents nommés avec couleurs, recherche, réorganisation par glisser-déposer, chat en streaming avec bouton Stop et indicateur de messages non lus.',
          '**Workflows par étapes.** Un agent Runner réalise chaque étape, l\'application lance des contrôles stricts et un agent Owner relit, rejette ou corrige le résultat avant l\'ouverture de l\'étape suivante, avec un nombre maximal d\'essais par étape.',
          '**Mémoire à trois niveaux.** Notes à court terme (chat récent plus memory.md), un wiki privé par agent et un wiki partagé à l\'échelle de l\'application, accessibles par des outils de mémoire.',
          '**MCP du Control Plane.** Un seul point d\'accès MCP local avec des jetons Bearer par rôle (external, owner, runner, run), plus du MCP JSON global et par agent et des connecteurs tels que GitHub, Zoho Mail, AgentMail et une extension Playwright qui pilote votre propre Chrome ou Brave.',
          '**Navigateur intégré.** Une vue de navigateur par agent pour les applications web et les tableaux de bord HTML locaux.',
          '**Sandbox en microVM.** microVM Cloud Hypervisor optionnelle par agent via le serveur distinct sandbox-mcp ; lorsque Sandbox est activé, les outils locaux de shell et de fichiers Windows sont désactivés.',
          '**Planificateur.** Routines en boucle, à intervalle, quotidiennes, hebdomadaires, uniques et cron, avec pause, reprise et exécution immédiate, plus des notifications toast Windows lorsqu\'une étape a besoin de vous.',
          '**Observabilité.** Minuteurs en direct par tour, un tableau local de tokens par agent et des traces JSONL expurgées conservées 30 jours.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Ce qui tourne en local et ce qui part vers des services hébergés',
        content: [
          '**La documentation du SDK indique que toute l\'inférence passe par des modèles hébergés, aussi bien en mode local qu\'en mode cloud ; la formule « runs locally » du site de TecAdRiseBot décrit donc l\'application et ses fichiers, pas le modèle.** La page se trouve désormais sur [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) sous le titre « Grok Build TypeScript SDK » ([cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) y redirigeait le 22 décembre 2026) et indique « All inference goes through Grok Build\'s hosted models in both modes » ; les noms de paquet et de variable gardent les noms Cursor, par exemple CURSOR_API_KEY. Avec les agents à clé personnelle, les prompts partent chez le fournisseur dont vous avez enregistré la clé : le README liste des préréglages pour Hugging Face, OpenRouter, OpenAI, Claude et NVIDIA NIM, et le changelog ajoute un préréglage de fournisseur personnalisé dans la version 0.1.7 (3 décembre 2026). Le README ne documente aucun serveur de modèle local, et PromptQuorum n\'a pas testé si un préréglage personnalisé peut en viser un.',
          'Selon le README, restent sur le PC : la base de données du chat, la configuration des agents, la mémoire, les espaces de travail et le tableau de tokens. Les clés d\'API, les jetons de sandbox et le jeton du control plane sont stockés dans un secrets.bin chiffré avec Electron safeStorage, et le changelog de la 0.1.8 indique que le fichier n\'est pas écrit en clair si le chiffrement du système est indisponible. Selon le README, l\'application contacte [tecadrise.ai](https://tecadrise.ai) au démarrage pour lire latest.json et chercher un installateur plus récent.',
          'L\'API de contrôle écoute sur 127.0.0.1, port 8787. Depuis la 0.1.13 (12 décembre 2026), chaque appel, hors sonde de santé, exige un jeton Bearer par rôle et passe des contrôles Host et Origin, d\'après docs/control-plane.md du dépôt ; la page produit, lue le 22 décembre 2026, dit toujours « no auth », ce qui diffère du dépôt. Le changelog de la 0.1.16 liste d\'autres correctifs de sécurité sur les jetons, le traitement des images et les redirections.',
          'Les agents peuvent agir sur le PC. Le README et la documentation décrivent des outils locaux de shell et de fichiers pour les agents sans Sandbox ; ARCHITECTURE.md demande aux agents d\'écrire uniquement dans leur espace de travail, ce qui est une consigne donnée à l\'agent, pas une limite technique que PromptQuorum ait pu confirmer. Le sandbox optionnel exécute les commandes dans une microVM via sandbox-mcp (MIT, dépôt créé le 6 décembre 2026) ; son README indique Linux avec KVM comme prérequis et l\'application s\'y connecte par adresse de serveur, empreinte TLS et clé d\'administration, de sorte que la microVM ne fait pas partie de l\'installateur Windows. PromptQuorum n\'a pas vérifié si sandbox-mcp peut tourner sur le même PC Windows.',
          'La seule politique que le site lie est les « Terms of Service & Privacy Policy » de la société sur [tecadrise.ai/terms](https://tecadrise.ai/terms), dont l\'en-tête porte la date « January 2025 », avec une section distincte pour une extension Chrome datée de mars 2026. PromptQuorum n\'y a trouvé aucune section sur TecAdRiseBot le 22 décembre 2026 ; elle ne décrit donc pas le flux de données de l\'application. Elle nomme TecAdRise, Wysoka, Pologne, comme prestataire et responsable du traitement, soumet les conditions au droit polonais et renvoie les réclamations à l\'autorité polonaise de protection des données (UODO).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le code est ouvert, chacun peut donc examiner ce que l\'application envoie, mais PromptQuorum n\'a audité ni le code ni le trafic réseau. Ne dirigez pas les agents vers des fichiers confidentiels, sauf si les conditions du fournisseur de modèles que vous choisissez sont acceptables pour ce contenu.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot de l\'éditeur',
        content: [
          'TecAdRise, l\'entreprise derrière TecAdRiseBot, a envoyé à PromptQuorum les deux déclarations ci-dessous le 28 octobre 2026, avec les liens vers le produit, GitHub et la vidéo de démonstration. À cette date, l\'application n\'avait pas d\'installateur et une seule voie de modèle, le SDK Cursor ; le README lu le 22 décembre 2026 décrit un installateur et des préréglages à clé personnelle, et PromptQuorum n\'a pas demandé à l\'éditeur si ces déclarations restent valables en totalité. Ce sont les propres mots de l\'éditeur, pas une évaluation indépendante de PromptQuorum, et PromptQuorum n\'a pas vérifié la comparaison de l\'éditeur avec d\'autres outils. Le contact, qui signe Chris, a relu la version de cette page du 28 octobre 2026 et a écrit qu\'elle lui paraissait exacte et équitable sur la présentation du produit ; l\'éditeur n\'a pas relu ce texte mis à jour.',
          '**Pourquoi nous l\'avons créée.** « Nous avons créé TecAdRise Bot parce que nous avions besoin d\'un shell de bureau multi-agents local sous Windows que nous pouvions maîtriser de bout en bout : des agents distincts avec leurs propres modèles, instructions, espaces de travail, routines planifiées et outils, sans enfermer le flux de travail dans une interface de chat hébergée. Les solutions existantes étaient soit uniquement cloud, soit mono-agent, soit fermées. TecAdRise Bot est une appli Electron gratuite et open source de type Grok Bot-style, pilotée par le Cursor TypeScript SDK, de sorte que les agents tournent sur la machine avec des skills, du MCP/des outils, des messages entre bots et un plan de contrôle en localhost. Nous l\'utilisons nous-mêmes pour l\'outbound, la recherche et les opérations, et nous l\'avons publiée pour que d\'autres puissent appliquer le même schéma. »',
          '**À propos des LLM locaux et de Cursor.** « Aujourd\'hui, le shell de chat dialogue avec les modèles via le SDK Cursor (et le routage de modèles de Cursor). Nous ne sommes pas encore reliés à une pile de LLM locaux entièrement hors ligne pour le travail de codage d\'agents. Connecter des modèles locaux / à poids ouverts, lorsque leur qualité sera suffisante pour le codage multi-agents et l\'usage d\'outils, figure sur la feuille de route ; le produit fonctionne déjà comme une appli de bureau Windows locale, avec des espaces de travail, des skills et des outils locaux. Quand cette voie des modèles locaux sera disponible, nous conviendrons mieux à une page purement consacrée aux LLM locaux ; d\'ici là, le cadrage honnête est : shell de bureau multi-agents local + SDK Cursor, et non une inférence entièrement hors ligne. »',
        ],
        note: '— Chris, TecAdRise, éditeur de TecAdRiseBot',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: 'Concurrents et alternatives',
        content: '**TecAdRiseBot fait partie des outils d\'agents autonomes de l\'annuaire ; les comparaisons les plus proches sont d\'autres applications d\'agents qui gardent une mémoire et exécutent des outils sur votre propre ordinateur.**',
        itemHeadings: true,
        columns: ['Outil', 'Connu pour'],
        rows: [
          { 'Outil': '[Hermes Agent](/fr/power-local-llm/hermes-agent-review)', 'Connu pour': 'Agent personnel en ligne de commande sous licence MIT, à mémoire persistante, pouvant viser des backends de modèles locaux comme Ollama' },
          { 'Outil': '[Agent Zero](/fr/power-local-llm/agent-zero-review)', 'Connu pour': 'Agent autonome sous licence MIT capable de programmer, utilisé via une interface web sur Mac, Windows ou Linux' },
          { 'Outil': '[OpenMausBot](/fr/power-local-llm/openmausbot-review)', 'Connu pour': 'Application de chat de bureau open source pour Mac, Windows et Linux qui fait tourner une équipe de bots sur des agents Claude, Codex ou Grok, avec option de modèles locaux' },
          { 'Outil': '[Atomic Bot](/fr/power-local-llm/atomic-bot-review)', 'Connu pour': 'Application de bureau et mobile à installateur qui empaquette la pile d\'agents OpenClaw, avec mode local ou cloud payant' },
          { 'Outil': '[Multica](/fr/power-local-llm/multica-review)', 'Connu pour': 'Espace de travail auto-hébergé pour confier et relire le travail d\'agents de code comme Claude Code et Cursor' },
        ],
        note: 'Cette liste reflète des outils du même segment de l\'annuaire, pas un classement de PromptQuorum. La principale différence avec les trois premiers est l\'origine du modèle : ils documentent des backends locaux ou une option de modèles locaux, alors que TecAdRiseBot ne documente que des voies hébergées. Un annuaire tiers d\'alternatives à Grok Bot, [OpenAlternative](https://openalternative.co/alternatives/grok-bot), lu le 22 décembre 2026, liste d\'autres applications d\'agents de bureau open source, dont certaines décrivent des connexions à Ollama ou LM Studio ; PromptQuorum n\'a pas vérifié ces affirmations. Le catalogue complet se trouve dans l\'[Annuaire des logiciels de LLM locaux](/fr/directory).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Utilisateurs de Windows qui acceptent des modèles hébergés** et veulent plusieurs agents planifiés à mémoire dans une application à installateur.',
          '**Développeurs qui utilisent déjà le SDK Cursor ou un fournisseur compatible OpenAI** et veulent un bureau sous licence MIT autour.',
          '**Bricoleurs qui aiment le code ouvert.** Les prompts, le MCP et la mémoire sont des fichiers simples, et la licence est MIT.',
          '**Lecteurs qui veulent exécuter les agents de façon isolée** et peuvent faire tourner un hôte Linux avec KVM pour le sandbox optionnel en microVM.',
          '**Lecteurs qui comparent des environnements d\'agents** et acceptent un projet 0.1.x d\'un petit éditeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que PromptQuorum n\'a pas pu confirmer',
        items: [
          '**Qualité à l\'usage.** PromptQuorum n\'a pas exécuté l\'application ; la stabilité, le comportement des agents, le planificateur, les workflows et le sandbox n\'ont donc pas été testés.',
          '**Traitement des données chez le fournisseur de modèles.** Les conditions de conservation et d\'entraînement pour le trafic du SDK ou en BYOK n\'ont pas été examinées ; la page de politique de l\'application ne les couvre pas.',
          '**Usage hors ligne ou avec un modèle local.** Le README ne documente que des voies hébergées ; l\'éditeur a dit le 28 octobre 2026 que les modèles locaux ou à poids ouverts figuraient sur sa feuille de route, sans date, et PromptQuorum n\'a pas redemandé.',
          '**Quelle page est à jour.** La page produit lue le 22 décembre 2026 décrit toujours un control plane non authentifié, une voie de modèle uniquement Cursor et des serveurs Playwright et AgentMail fournis, alors que le README, le changelog et un fichier MCP par défaut vide dans le dépôt décrivent des jetons Bearer, la clé personnelle et des connecteurs ; PromptQuorum a suivi le dépôt et n\'a pas interrogé l\'éditeur.',
          '**Confiance dans l\'installateur.** Selon le README, l\'installateur hébergé est publié depuis une machine privée ; PromptQuorum a comparé son SHA-256 mais n\'a pas vérifié la signature de code ni le comportement de Windows SmartScreen.',
          '**Parcours de l\'éditeur.** Le contact signe seulement Chris, sans nom de famille ni fonction, si bien que les personnes derrière le projet restent largement inconnues ; les engagements de support et de feuille de route ne sont pas confirmés au-delà des déclarations de la section « Le mot de l\'éditeur ».',
          `**Historique.** Le dépôt a trois mois, affichait ${st.fr('tecadrisebot')} étoiles GitHub et aucun ticket ouvert le 22 décembre 2026, et les fiches d'annuaires lues le même jour (AI Agent Index, AIToolsRecap, AI Era) reprennent la description de l'éditeur sans test pratique.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'TecAdRiseBot peut-il utiliser Ollama ou un autre modèle local ?',
            a: 'Le README documente le SDK Cursor et des préréglages hébergés à clé personnelle (Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM), plus un préréglage personnalisé, et aucun serveur de modèle local. L\'éditeur a dit le 28 octobre 2026 que les modèles locaux figuraient sur sa feuille de route.',
          },
          {
            q: 'Y a-t-il un installateur ?',
            a: 'Oui. Le README et les métadonnées de l\'installateur décrivent un installateur Windows 64 bits, version 0.1.16 du 17 décembre 2026. Le README dit que l\'installateur hébergé est publié depuis une machine privée ; le code source est sur GitHub.',
          },
          {
            q: 'De quelle clé a-t-il besoin ?',
            a: 'D\'une clé d\'API Cursor créée dans le tableau de bord Cursor, ou d\'une clé de l\'un des fournisseurs hébergés BYOK. Le fournisseur facture l\'usage ; le tableau d\'usage de l\'application est un journal local de tokens, pas une facture.',
          },
          {
            q: 'Que désigne l\'adresse 127.0.0.1:8787 ?',
            a: 'C\'est l\'API de contrôle locale. D\'après la documentation du dépôt, elle n\'écoute que sur 127.0.0.1 et, depuis la version 0.1.13, exige un jeton Bearer par rôle pour chaque appel hors sonde de santé. La page produit dit toujours « no auth ».',
          },
          {
            q: 'Continue-t-il de fonctionner portable fermé ?',
            a: 'Non. Selon la page comparative de l\'éditeur, les routines ne se déclenchent que lorsque l\'application de bureau est ouverte ; le projet n\'a pas de machine hébergée toujours active.',
          },
          {
            q: 'Est-il lié à Cursor ou à xAI ?',
            a: 'La page produit affirme qu\'il est indépendant et n\'est pas un produit officiel de Grok, de xAI ou de Cursor. Il dépend en revanche du SDK public de Cursor, dont la documentation se trouve désormais sur [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript), et d\'une clé pour un service de modèles hébergé.',
          },
          {
            q: 'Y aura-t-il une version Mac ou Linux ?',
            a: 'La page comparative indique Mac comme « later » sans date ; Linux n\'est pas mentionné pour l\'application. Considérez les deux comme non annoncés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'TecAdRiseBot est un bureau Windows sous licence MIT pour faire tourner des agents IA planifiés et dotés de mémoire. Depuis la version 0.1.16 (17 décembre 2026), il est livré avec un installateur et ajoute des workflows par étapes, un sandbox optionnel en microVM et une API locale protégée par jetons Bearer. En contrepartie, c\'est un projet 0.1.x d\'un petit éditeur, ses voies de modèle documentées sont des services hébergés et il n\'a pas de politique de confidentialité propre à l\'application. Il convient à ceux qui acceptent des modèles hébergés et veulent un bureau multi-agents inspectable ; ceux qui ont besoin d\'un modèle sur leur propre matériel devraient commencer par [Hermes Agent](/fr/power-local-llm/hermes-agent-review), [Agent Zero](/fr/power-local-llm/agent-zero-review) ou [OpenMausBot](/fr/power-local-llm/openmausbot-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit de TecAdRiseBot](https://tecadrise.ai/products/tecadrisebot) — fonctions, prérequis, plateformes et déclaration d\'indépendance, lues le 22 décembre 2026.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — la comparaison de l\'éditeur lui-même, avec « Mac later » et des routines qui ne s\'exécutent que si l\'application est ouverte, lue le 22 décembre 2026 ; PromptQuorum n\'a pas vérifié ses affirmations sur Grok Bot.',
          '[TecAdRiseBot sur GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) — README, CHANGELOG, package.json (version 0.1.16), licence MIT, données de releases et de tags, docs/control-plane.md et ARCHITECTURE.md, lus le 22 décembre 2026 via l\'API GitHub et les fichiers bruts.',
          '[Métadonnées de l\'installateur (latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — version 0.1.16, heure de publication du 17 décembre 2026 et SHA-256, lus le 22 décembre 2026.',
          '[sandbox-mcp sur GitHub](https://github.com/tecadrise-ai/sandbox-mcp) — le serveur de sandbox distinct de l\'éditeur (MIT), lu le 22 décembre 2026.',
          '[Documentation du Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) — inférence, clés d\'API et facturation ; l\'ancienne adresse Cursor redirigeait ici le 22 décembre 2026.',
          '[Page de conditions et de confidentialité de TecAdRise](https://tecadrise.ai/terms) — politique de la société dont l\'en-tête porte la date « January 2025 », lue le 22 décembre 2026.',
          'Déclarations et relecture de la page par l\'éditeur (Chris, TecAdRise) envoyées à PromptQuorum le 28 octobre 2026 — les citations « Pourquoi nous l\'avons créée » et « À propos des LLM locaux et de Cursor », les liens vers le produit, GitHub et la vidéo de démonstration, et l\'approbation par l\'éditeur de la version de cette page du 28 octobre 2026 ; non vérifiées de façon indépendante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis sur Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent personnel à mémoire persistante qui peut utiliser des modèles locaux.',
          '[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome minimal capable de programmer.',
          '[Avis sur OpenMausBot](/fr/power-local-llm/openmausbot-review) — une application de bureau qui fait tourner des bots sur des agents Claude, Codex ou Grok, avec option de modèles locaux.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) — toutes les applications de ce segment côte à côte.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-ja.webp',
    title: 'TecAdRiseBotレビュー：CursorかBYOKで使う無料Windowsエージェント',
    seoTitle: 'TecAdRiseBotレビュー：Windows用エージェント',
    intro:
      'TecAdRiseBotは、名前付きのAIエージェントを複数動かせる無料のWindows向けデスクトップアプリで、MITライセンスです。エージェントごとにモデル、メモリ、MCPサーバー、スキル、スケジュールを持たせられます。開発元はポーランドに事業所の住所があるTecAdRiseで、リポジトリは2026年9月19日に作成されました。このレビューは、2026年12月22日に読み取ったリポジトリ、インストーラーのメタデータ、製品ページ、SDKドキュメントに基づいています。バージョン0.1.16は2026年12月17日に公開されています。',
    metaDescription:
      'TecAdRiseBotのレビュー。インストーラー付きでMITライセンスの無料Windowsマルチエージェントデスクトップ。Cursor SDKか自分のキーで使い、Bearerトークンのローカル制御APIを備えます。',
    twitterDescription:
      'TecAdRiseBotのレビュー：名前付きAIエージェント向けの無料オープンソースWindowsデスクトップ。バージョン0.1.16にはインストーラーがありますが、文書化されたモデル経路はホスト型サービスです。プライバシー、サンドボックス、確認できなかった点も整理しました。',
    audience:
      '1つのデスクトップアプリで複数のスケジュール実行AIエージェントを動かしたいWindowsユーザーと開発者のうち、PC上に残るもの、ホスト型モデルサービスへ送られるもの、セットアップに必要なものを知りたい方。',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TecAdRiseBot レビュー',
    targetKeywords: [
      'TecAdRiseBot レビュー',
      'Grok Bot 代替 オープンソース',
      'TecAdRiseBot Cursor SDK BYOK',
      'Windows マルチエージェント デスクトップ',
      'TecAdRiseBot control plane 8787',
      'スケジュール実行 AIエージェント Windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBotは、メモリ、MCPツール、スケジュール機能を持つ名前付きAIエージェントを動かす、MITライセンスの無料Windowsデスクトップアプリです。バージョン0.1.16（2026年12月17日）にはインストーラーがありますが、文書化されているモデル経路はホスト型サービス、Cursor APIキー、またはプロバイダーの自分のキーです。**',
    quickAnswerTop: {
      ja: {
        question: 'TecAdRiseBotはローカルLLMアプリですか?',
        answer:
          'モデルが自分のハードウェア上で動くという意味ではありません。READMEが記載しているのはホスト型の経路、Cursor SDK、自分のキー用のホスト型プリセットだけで、これらの経路ではプロンプトとコンテキストが毎ターンPCの外へ出ます。ローカルモデルサーバーは記載されていません。ローカルに残るのは、アプリ本体、エージェント設定、メモリノート、ワークスペース、チャットデータベース、スケジュールです。',
        bullets: [
          'Windowsインストーラーは[製品ページ](https://tecadrise.ai/products/tecadrisebot)、ソースコードは[GitHub](https://github.com/tecadrise-ai/TecAdRiseBot)で入手できます。バージョン0.1.16は2026年12月17日に公開されました。',
          '対応はWindows 10/11の64ビットのみです。開発元の比較ページはMacを「later」としており、Linux版には触れていません。',
          'Cursor APIキー、またはホスト型プロバイダーのキーが必要です。利用料金は、無料アプリではなくそのプロバイダーが請求します。',
          'バージョン0.1.13（2026年12月12日）以降、127.0.0.1:8787のローカル制御APIにはBearerトークンが必要です。製品ページはいまも認証なしと説明しています。',
          '別サーバーのsandbox-mcpを使い、エージェントごとにmicroVMサンドボックスを任意で使えます。前提条件はKVM付きのLinuxと記載されています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点', anchor: 'quick-answer' },
      { label: 'TecAdRiseBotとは', anchor: 'what-is-tecadrisebot' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '料金', anchor: 'pricing' },
      { label: 'はじめ方', anchor: 'getting-started' },
      { label: 'READMEが挙げる機能', anchor: 'key-features' },
      { label: 'ローカルで動くものとホスト型へ送られるもの', anchor: 'privacy' },
      { label: '開発元より', anchor: 'from-the-maker' },
      { label: '競合・代替ツール', anchor: 'tecadrisebot-competitors' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: 'PromptQuorumが確認できなかった点', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '評価', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TecAdRiseBotは、メモリ、MCP、スケジュールを持つ名前付きAIエージェントを複数動かす無料のオープンソースWindowsデスクトップで、モデルはPC上ではなく、Cursorキーまたはプロバイダーのキーによるホスト型です。',
          },
          {
            type: 'plain-terms',
            text: 'インストーラーをダウンロードしてキーを貼り付けると、情報を記憶し、ツールを呼び出し、予定どおりに実行するエージェントと会話できます。モデル自体はプロバイダーのサーバーで動きます。',
          },
        ],
        items: [
          '開発元：TecAdRise。利用規約ページには、ポーランドの事業所住所が記載されています。窓口の担当者はChrisと署名していますが、姓や役職は示されていません。',
          '最後のアップストリーム更新：2026年12月17日のバージョン0.1.16（GitHubタグv0.1.16とインストーラーのメタデータ）。そのため、更新停止の警告は当てはまりません。',
          `実績：2026年9月19日のリポジトリ作成からv0.1.3〜v0.1.16のバージョンタグがあります。2026年12月22日時点のGitHubスターは${st.ja('tecadrisebot')}、未解決のIssueは0件です。`,
          'ライセンス：MITのため、ソースコード全体を読み、フォークし、再ビルドできます。',
          '言語：READMEと製品ページは英語で、サイトにはポーランド語版もあります。2026年12月22日の時点で、PromptQuorumは日本語のインターフェースや日本語の説明を見つけられませんでした。',
          '独立性：製品ページは、GrokやxAIの公式製品ではない独立したソフトウェアであり、Grok、xAI、製品としてのCursorとは提携していないと説明しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、GitHubリポジトリ（README、変更履歴、package.json、GitHub APIのリリースとタグのデータ）、インストーラーのメタデータ、[tecadrise.ai](https://tecadrise.ai)の製品ページ・比較ページ・利用規約ページ、SDKドキュメント（いずれも2026年12月22日に読み取り）と、開発元が2026年10月28日に送った説明に基づきます。PromptQuorumはアプリを実行しておらず、ダウンロードしたインストーラーのSHA-256をインストーラーのメタデータの値と照合しただけです。開発元は2026年10月28日版の本ページを確認しましたが、今回更新した本文は確認していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'TecAdRiseBotとは',
        content: [
          '**TecAdRiseBotはAIエージェント向けのデスクトップ操作画面で、各エージェントは、独自のモデル、Soulと呼ばれる永続的な指示ブロック、MCPサーバー、作業フォルダー、スケジュールを持つ名前付きプロファイルです。** READMEによると、エージェントは段階的なワークフローも実行できます。Runnerエージェントが各ステップを担当し、アプリが厳格なチェックを走らせ、Ownerエージェントが結果をレビューします。技術スタックはElectron、React、TypeScriptで、CursorのTypeScript SDKか自分のキーによる経路を使います。リポジトリは、Grok Botの無料のオープンソース代替として位置づけています。',
          '開発元はTecAdRiseで、製品ページにポーランドの事業所住所と登録番号が記載されています。リポジトリの作者は「TecAdRise」、LICENSEは「© 2026 TecAdRise」です。サイトに創業者の名前はありません。製品ページは、このアプリをGrokやxAIの公式製品ではない独立したソフトウェアだと説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**TecAdRiseBotは、開発元のサイトで配布される64ビットのWindowsインストーラーと、GitHub上のソースコードで入手できます。ソースからのビルドにはターミナルとNode.jsが必要です。** GitHub Releasesにリリースとして載っているのはタグのうちv0.1.14とv0.1.15の2つだけで、インストーラー自体は[tecadrise.ai](https://tecadrise.ai)で配布されています。',
        ],
        columns: ['項目', '入手先'],
        rows: [
          { '項目': 'Windowsインストーラー', '入手先': '[tecadrise.aiの製品ページ](https://tecadrise.ai/products/tecadrisebot)（約105 MB）' },
          { '項目': 'ソースとドキュメント', '入手先': '[GitHubリポジトリ](https://github.com/tecadrise-ai/TecAdRiseBot)（MIT、README、変更履歴）' },
          { '項目': 'バージョン情報', '入手先': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json)（0.1.16、SHA-256あり）' },
          { '項目': 'プライバシー', '入手先': '[tecadrise.ai/terms](https://tecadrise.ai/terms)（会社全体向け）' },
          { '項目': '動作要件', '入手先': 'Windows 10/11、CursorまたはプロバイダーのAPIキー' },
        ],
        note: 'バージョン0.1.16は、インストーラーのメタデータによると2026年12月17日に公開されており、これが見つかった最後のアップストリーム更新です。そのため更新停止の警告は表示しません。READMEは、配布中のSetup.exeが「非公開のマシンから公開される」と述べています。PromptQuorumは2026年12月22日にファイルをダウンロードし、SHA-256がlatest.jsonの値と一致することを確認しましたが、実行や、コード署名の確認はしていません。ソースからのビルドにはNode.js 22.13以降とnpm 10以降が必要です。',
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: [
          '**アプリは無料でMITライセンスです。費用が発生するのは背後のモデルの利用分で、キーを発行したプロバイダーが請求します。** SDKドキュメントによると、SDKの実行はIDEやCloud Agentsからの実行と同じ料金・リクエストプール・Privacy Modeのルールに従い（原文は「the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents」）、ユーザーのAPIキーはそのユーザーのプランに課金されます。自分のキーを使うエージェントでは、選んだプロバイダーがキーに課金します。',
        ],
        columns: ['項目', '費用'],
        rows: [
          { '項目': 'TecAdRiseBotアプリ', '費用': '無料（MIT）' },
          { '項目': 'Cursor SDKの実行', '費用': 'キーのプランに課金' },
          { '項目': '自分のキーの実行', '費用': '利用プロバイダーが課金' },
          { '項目': 'アプリの使用量表', '費用': 'ローカルのトークン記録（請求書ではない）' },
        ],
        note: 'PromptQuorumはCursorの現在のプラン料金を読み取れませんでした。2026年12月22日の時点で、[cursor.com/pricing](https://cursor.com/pricing)は[grok.com/pricing](https://grok.com/pricing)へリダイレクトされ、そのページにCursorの記載はありませんでした。スケジュール実行のルーティンは放置したまま多数のリクエストを送ることがあるため、開始前にご自身の使用量ダッシュボードを確認してください。grok.comは2026年11月30日に、CursorがGrok Buildになったと発表しました（[発表](https://grok.com/news/cursor-is-now-grok-build)）。TecAdRiseBotのREADMEと変更履歴は引き続きCursorの名称を使っています。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'はじめ方',
        content: [
          '**手順はREADMEに基づいています。PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'インストーラーをダウンロードする',
            whyItMatters: 'READMEの導入経路は、製品ページにあるWindows 10/11向け64ビットのインストーラーです。起動時に、アプリは[tecadrise.ai](https://tecadrise.ai)で新しいインストーラーがないか確認します。',
          },
          {
            title: 'キーを追加する',
            whyItMatters: 'SettingsのAPI KeysでCursorダッシュボードで作成したCursor APIキーを保存するか、SettingsのBYOKでプロバイダーとキーを追加し、エージェントのランタイムをBYOKにします。キーはチャットデータベースではなくElectron safeStorageに保存されます。',
          },
          {
            title: 'モデルを選んでエージェントを作る',
            whyItMatters: 'モデルはCursorのカタログまたはBYOKプロバイダーから選びます。エージェントごとに、モデル、Soul、ワークスペース、任意のMCPサーバーを持てます。',
          },
          {
            title: 'メッセージを送り、ルーティンやワークフローを設定する',
            whyItMatters: '開発元の比較ページによると、ルーティンはデスクトップアプリが開いているときだけ動作します。ノートPCを閉じると、スケジュール実行は行われません。',
          },
          {
            title: '任意：ソースから実行する',
            whyItMatters: 'READMEはgit clone、npm install、npm run devを挙げ、Node.js 22.13以降とnpm 10以降を求めています。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'READMEが挙げる機能',
        content: [
          '**以下の各項目は、2026年12月22日に読み取ったREADMEまたは変更履歴に基づきます。**',
        ],
        items: [
          '**マルチエージェントのサイドバー。** 色分けされた名前付きエージェント、検索、ドラッグによる並べ替え、停止ボタン付きのストリーミングチャット、未読バッジがあります。',
          '**段階的なワークフロー。** Runnerエージェントが各ステップを担当し、アプリが厳格なチェックを走らせ、Ownerエージェントが結果をレビューして、却下または修正してから次のステップが開きます。ステップごとに最大試行回数があります。',
          '**3段階のメモリ。** 短期ノート（直近のチャットとmemory.md）、エージェントごとの非公開ウィキ、アプリ全体で共有するウィキを、メモリツールで扱います。',
          '**Control Plane MCP。** ロール別のBearerトークン（external、owner、runner、run）を持つ単一のローカルMCPエンドポイントのほか、グローバルとエージェント単位のJSON MCP、GitHub、Zoho Mail、AgentMail、自分のChromeやBraveを操作するPlaywright拡張などのコネクターがあります。',
          '**内蔵ブラウザー。** エージェントごとのブラウザービューで、Webアプリやローカルのダッシュボード用HTMLを開けます。',
          '**microVMサンドボックス。** 別サーバーのsandbox-mcpを通じ、エージェントごとにCloud Hypervisor microVMを任意で使えます。Sandboxを有効にすると、ローカルのWindowsシェルとファイルのツールは無効になります。',
          '**スケジューラー。** ループ、インターバル、毎日、毎週、1回限り、cronのルーティンを、一時停止・再開・即時実行できます。ステップであなたの対応が必要なときは、Windowsのトースト通知が出ます。',
          '**可観測性。** ターンごとのライブタイマー、エージェント別のローカルトークン表、30日間保存される伏せ字処理済みのJSONLトレースがあります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルで動くものとホスト型へ送られるもの',
        content: [
          '**SDKドキュメントによると、推論はローカルモードでもクラウドモードでもホスト型モデルを通ります。TecAdRiseBotサイトの「runs locally」は、モデルではなくアプリとそのファイルを指しています。** このページは現在[docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)にあり、タイトルは「Grok Build TypeScript SDK」です（2026年12月22日に[cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript)がここへリダイレクトされました）。「All inference goes through Grok Build\'s hosted models in both modes」と書かれ、パッケージ名や環境変数はCURSOR_API_KEYのようにCursorの名前のままです。自分のキーを使うエージェントでは、キーを登録したプロバイダーへプロンプトが送られます。READMEはHugging Face、OpenRouter、OpenAI、Claude、NVIDIA NIMのプリセットを挙げ、変更履歴はバージョン0.1.7（2026年12月3日）でカスタムプロバイダーのプリセットを追加したと記しています。READMEにローカルモデルサーバーの記載はなく、カスタムプリセットでそれを指せるかどうかはPromptQuorumでは試していません。',
          'READMEによると、チャットデータベース、エージェント設定、メモリ、ワークスペース、トークン表はPC上に残ります。APIキー、サンドボックストークン、制御プレーンのトークンは、Electron safeStorageで暗号化されたsecrets.binに保存されます。バージョン0.1.8の変更履歴は、OSの暗号化が使えない場合にファイルを平文で書き込まないと述べています。READMEによると、アプリは起動時に[tecadrise.ai](https://tecadrise.ai)へlatest.jsonを取りに行き、新しいインストーラーがないか確認します。',
          '制御APIは127.0.0.1のポート8787で待ち受けます。リポジトリのdocs/control-plane.mdによると、バージョン0.1.13（2026年12月12日）以降は、ヘルスプローブを除くすべての呼び出しにロール別のBearerトークンが必要で、HostとOriginのチェックも通ります。2026年12月22日に読み取った製品ページはいまも「no auth」と述べており、リポジトリとは食い違っています。0.1.16の変更履歴には、トークン、画像処理、リダイレクトに関するセキュリティ修正が追加で並んでいます。',
          'エージェントはPC上で操作を実行できます。READMEとドキュメントは、Sandboxを使わないエージェント向けにローカルのシェルとファイルのツールを説明しています。ARCHITECTURE.mdはエージェントに自分のワークスペースにだけ書き込むよう指示していますが、これはエージェントへの指示であり、PromptQuorumが確認できた技術的な制限ではありません。任意のサンドボックスは、sandbox-mcp（MIT、リポジトリは2026年12月6日に作成）を通じてmicroVM内でコマンドを実行します。そのREADMEは前提条件をKVM付きのLinuxとしており、アプリはサーバーアドレス、TLSフィンガープリント、管理キーで接続するため、microVMはWindowsインストーラーには含まれません。sandbox-mcpが同じWindows PCで動くかどうかは、PromptQuorumでは確認していません。',
          'サイトがリンクする唯一のポリシーは、[tecadrise.ai/terms](https://tecadrise.ai/terms)にある会社の「Terms of Service & Privacy Policy」で、見出しの日付は「January 2025」で、2026年3月付のChrome拡張機能の節が別にあります。2026年12月22日の時点で、PromptQuorumはTecAdRiseBotの節を見つけられなかったため、このページはアプリのデータの流れを説明するものではありません。同ページはポーランドのWysokaにあるTecAdRiseを提供者・管理者とし、利用規約にポーランド法を適用し、苦情はポーランドのデータ保護当局（UODO）に申し立てるよう案内しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'コードは公開されているため、誰でもアプリの送信内容を調べられますが、PromptQuorumはコードもネットワーク通信も監査していません。選んだモデルプロバイダーの規約がその内容に適していると判断できない限り、機密ファイルをエージェントに渡さないでください。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発元より',
        content: [
          'TecAdRiseBotの開発元であるTecAdRiseは、2026年10月28日に、製品、GitHub、デモ動画へのリンクとともに、以下の2つの説明をPromptQuorumへ送りました。その時点でアプリにインストーラーはなく、モデル経路はCursor SDKだけでした。2026年12月22日に読み取ったREADMEにはインストーラーと自分のキーのプリセットが記載されていますが、これらの説明が全体としていまも当てはまるかどうかは、PromptQuorumから開発元へ確認していません。以下は開発元自身の言葉であり、PromptQuorumの独立した評価ではなく、他のツールとの開発元の比較もPromptQuorumは検証していません。Chrisと署名する窓口の担当者は、2026年10月28日版の本ページを確認し、製品の説明として正確で公平だと思うと書きました。更新後の本文は確認されていません。',
          '**開発の経緯。** 「TecAdRise Botを作ったのは、Windows上で最初から最後まで自分たちで管理できるローカルのマルチエージェント用デスクトップシェルが必要だったからです。エージェントごとに独自のモデル、指示、ワークスペース、スケジュール実行のルーティン、ツールを持たせられ、ワークフローをホスト型のチャットUIに縛りつけないものです。既存の選択肢は、クラウド専用か、単一エージェントか、クローズドのいずれかでした。TecAdRise Botは、Cursor TypeScript SDKで動く、無料でオープンソースのGrok Bot-style Electronアプリで、エージェントはスキル、MCP/ツール、ボット間メッセージ、localhostのコントロールプレーンとともにマシン上で動作します。私たち自身もアウトバウンド、リサーチ、運用に使っており、同じやり方を他の人も実行できるよう公開しました。」',
          '**ローカルLLMとCursorについて。** 「現時点では、チャットシェルはCursor SDK（およびCursorのモデルルーティング）を通じてモデルとやり取りします。エージェントによるコーディング作業向けの、完全オフラインのローカルLLM環境にはまだ接続していません。マルチエージェントによるコーディングやツール利用に十分な品質になった段階で、ローカル／オープンウェイトのモデルに接続することはロードマップに入っています。製品はすでに、ローカルのワークスペース、スキル、ツールを備えたローカルのWindowsデスクトップアプリとして動作しています。そのローカルモデル対応が実現すれば、純粋なローカルLLMのページにより適したものになりますが、それまでの正直な位置づけは、ローカルのデスクトップ型マルチエージェントシェル＋Cursor SDKであり、完全オフラインの推論ではありません。」',
        ],
        note: '— Chris（TecAdRise）、TecAdRiseBotの開発元',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: '競合・代替ツール',
        content: '**TecAdRiseBotはディレクトリ内の自律エージェントツールの1つです。最も近い比較対象は、メモリを持ち、自分のコンピューター上でツールを実行する他のエージェントアプリです。**',
        itemHeadings: true,
        columns: ['ツール', '特徴'],
        rows: [
          { 'ツール': '[Hermes Agent](/ja/power-local-llm/hermes-agent-review)', '特徴': '永続メモリを持つMITライセンスのCLI型パーソナルエージェント。Ollamaなどのローカルバックエンドも指定可能' },
          { 'ツール': '[Agent Zero](/ja/power-local-llm/agent-zero-review)', '特徴': 'コードも書けるMITライセンスの自律エージェント。Mac、Windows、LinuxでWeb UIから使う' },
          { 'ツール': '[OpenMausBot](/ja/power-local-llm/openmausbot-review)', '特徴': 'Claude、Codex、Grokのエージェントでボットチームを動かすオープンソースのデスクトップチャットアプリ。ローカルモデルは任意' },
          { 'ツール': '[Atomic Bot](/ja/power-local-llm/atomic-bot-review)', '特徴': 'OpenClawのエージェントスタックを同梱するインストーラー型のデスクトップ・モバイルアプリ。ローカルまたは有料クラウド' },
          { 'ツール': '[Multica](/ja/power-local-llm/multica-review)', '特徴': 'Claude CodeやCursorなどのコーディングエージェントの作業を割り当て、レビューするセルフホスト型ワークスペース' },
        ],
        note: 'この一覧は、ディレクトリ内の同じセグメントのツールを並べたもので、PromptQuorumによるランキングではありません。最初の3つとの主な違いはモデルの出どころです。それらはローカルのバックエンドまたはローカルモデルの選択肢を文書化しているのに対し、TecAdRiseBotが文書化しているのはホスト型の経路だけです。2026年12月22日に読み取った第三者のGrok Bot代替ディレクトリ（[OpenAlternative](https://openalternative.co/alternatives/grok-bot)）には、他のオープンソースのデスクトップエージェントアプリが並び、OllamaやLM Studioへの接続を説明するものもありますが、PromptQuorumはそれらの記述を検証していません。全体は[ローカルLLMソフトウェアディレクトリ](/ja/directory)で見られます。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**ホスト型モデルを受け入れるWindowsユーザー。** インストーラー型のアプリで、メモリを持つスケジュール実行エージェントを複数使いたい方。',
          '**すでにCursor SDKやOpenAI互換のプロバイダーを使っている開発者。** その周りにMITライセンスのデスクトップが欲しい方。',
          '**オープンなコードが好きな自作派。** プロンプト、MCP、メモリはプレーンファイルで、ライセンスはMITです。',
          '**エージェントを隔離して動かしたい方。** 任意のmicroVMサンドボックスのために、KVM付きのLinuxホストを用意できる場合。',
          '**エージェント環境を比較している方。** 小規模な開発元の0.1.xプロジェクトを受け入れられる場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorumが確認できなかった点',
        items: [
          '**実際の使い心地。** PromptQuorumはアプリを実行していないため、安定性、エージェントの挙動、スケジューラー、ワークフロー、サンドボックスは試していません。',
          '**モデルプロバイダー側のデータの扱い。** SDKやBYOKの通信に関する保存・学習の条件は調べていません。アプリのポリシーページもそれを扱っていません。',
          '**オフラインやローカルモデルでの利用。** READMEが文書化しているのはホスト型の経路だけです。開発元は2026年10月28日に、ローカルやオープンウェイトのモデルはロードマップにあるが時期は未定だと述べており、PromptQuorumはその後確認していません。',
          '**どのページが最新か。** 2026年12月22日に読み取った製品ページは、認証なしの制御プレーン、Cursorのみのモデル経路、同梱のPlaywrightとAgentMailサーバーをいまも説明しています。一方、READMEと変更履歴とリポジトリの空のデフォルトMCPファイルは、Bearerトークン、自分のキー、コネクターを説明しています。PromptQuorumはリポジトリに従い、開発元には問い合わせていません。',
          '**インストーラーの信頼性。** READMEによると、配布中のインストーラーは非公開のマシンから公開されます。PromptQuorumはSHA-256を照合しましたが、コード署名やWindows SmartScreenの挙動は確認していません。',
          '**開発元の実績。** 窓口の担当者はChrisとだけ署名しており、姓や役職はなく、プロジェクトの担い手はほとんど分かりません。サポートやロードマップの約束は、「開発元より」の説明以上には確認できません。',
          `**実績の短さ。** リポジトリは作成から3か月で、2026年12月22日時点でGitHubスターは${st.ja('tecadrisebot')}、未解決のIssueは0件です。同日に読み取ったディレクトリ掲載（AI Agent Index、AIToolsRecap、AI Era）は、実際に試すことなく開発元の説明を繰り返しています。`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'TecAdRiseBotはOllamaなどのローカルモデルを使えますか?',
            a: 'READMEが文書化しているのはCursor SDKとホスト型の自分のキー用プリセット（Hugging Face、OpenRouter、OpenAI、Claude、NVIDIA NIM）とカスタムプリセットで、ローカルモデルサーバーは記載されていません。開発元は2026年10月28日に、ローカルモデルはロードマップにあると述べました。',
          },
          {
            q: 'インストーラーはありますか?',
            a: 'あります。READMEとインストーラーのメタデータは、2026年12月17日のバージョン0.1.16として64ビットのWindowsインストーラーを説明しています。READMEは、配布中のインストーラーが非公開のマシンから公開されると述べています。ソースコードはGitHubにあります。',
          },
          {
            q: 'どのキーが必要ですか?',
            a: 'Cursorダッシュボードで作成するCursor APIキー、またはBYOKのホスト型プロバイダーのキーのどちらかです。使用量はプロバイダーが課金します。アプリの使用量表はローカルのトークン記録で、請求書ではありません。',
          },
          {
            q: '127.0.0.1:8787とは何ですか?',
            a: 'ローカルの制御APIです。リポジトリのドキュメントによると、待ち受けは127.0.0.1だけで、バージョン0.1.13以降は、ヘルスプローブを除くすべての呼び出しにロール別のBearerトークンが必要です。製品ページはいまも「no auth」と述べています。',
          },
          {
            q: 'ノートPCを閉じても動き続けますか?',
            a: '動きません。開発元の比較ページによると、ルーティンはデスクトップアプリが開いているときだけ動作し、常時稼働のホスト型マシンはありません。',
          },
          {
            q: 'CursorやxAIと関係がありますか?',
            a: '製品ページは、Grok、xAI、Cursorの公式製品ではない独立したソフトウェアだと説明しています。ただしCursorの公開SDK（ドキュメントは現在[docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)にあります）と、ホスト型モデルサービスのキーに依存します。',
          },
          {
            q: 'MacやLinux版は出ますか?',
            a: '比較ページはMacを「later」とだけ記し、時期は示していません。アプリのLinux版には触れていません。どちらも未発表として扱ってください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '評価',
        content:
          'TecAdRiseBotは、メモリ付きのスケジュール実行AIエージェントを動かすMITライセンスのWindowsデスクトップです。バージョン0.1.16（2026年12月17日）ではインストーラーが付き、段階的なワークフロー、任意のmicroVMサンドボックス、Bearerトークンで保護されたローカルAPIが加わりました。一方で、小規模な開発元の0.1.xプロジェクトであり、文書化されたモデル経路はホスト型サービスで、アプリ固有のプライバシーポリシーもありません。ホスト型モデルを受け入れ、中身を確認できるマルチエージェントのデスクトップが欲しい方に向いています。自分のハードウェアでモデルを動かしたい方は、先に[Hermes Agent](/ja/power-local-llm/hermes-agent-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)、[OpenMausBot](/ja/power-local-llm/openmausbot-review)を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[TecAdRiseBotの製品ページ](https://tecadrise.ai/products/tecadrisebot) — 機能、動作要件、対応プラットフォーム、独立性の説明。2026年12月22日に読み取り。',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — 開発元自身による比較。「Mac later」とアプリが開いているときだけ動くルーティンの記載。2026年12月22日に読み取り。Grok Botに関する記述はPromptQuorumでは検証していません。',
          '[GitHub上のTecAdRiseBot](https://github.com/tecadrise-ai/TecAdRiseBot) — README、CHANGELOG、package.json（バージョン0.1.16）、MITライセンス、リリースとタグのデータ、docs/control-plane.md、ARCHITECTURE.md。2026年12月22日にGitHub APIとrawファイルで読み取り。',
          '[インストーラーのメタデータ（latest.json）](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — バージョン0.1.16、2026年12月17日の公開時刻、SHA-256。2026年12月22日に読み取り。',
          '[GitHub上のsandbox-mcp](https://github.com/tecadrise-ai/sandbox-mcp) — 開発元の別サンドボックスサーバー（MIT）。2026年12月22日に読み取り。',
          '[Grok Build TypeScript SDKドキュメント](https://docs.grok.com/build/agents-window/sdk/typescript) — 推論、APIキー、課金。2026年12月22日に旧Cursorのアドレスがここへリダイレクトされました。',
          '[TecAdRiseの利用規約とプライバシーポリシー](https://tecadrise.ai/terms) — 見出しの日付が「January 2025」の会社のポリシー。2026年12月22日に読み取り。',
          '開発元（Chris、TecAdRise）が2026年10月28日にPromptQuorumへ送った説明とページ確認 — 「開発の経緯」と「ローカルLLMとCursorについて」の引用、製品・GitHub・デモ動画へのリンク、2026年10月28日版の本ページへの承認。独立した検証はしていません。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review) — ローカルモデルも使える、永続メモリ付きのパーソナルエージェント。',
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — コードも書ける最小構成の自律エージェント。',
          '[OpenMausBotレビュー](/ja/power-local-llm/openmausbot-review) — Claude、Codex、Grokのエージェントでボットを動かすデスクトップアプリ。ローカルモデルは任意。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — このセグメントのアプリを並べて比較できます。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-pt.webp',
    title: 'Análise do TecAdRiseBot: desktop gratuito de agentes para Windows com Cursor ou sua própria chave',
    seoTitle: 'Análise do TecAdRiseBot: agentes Windows, Cursor ou BYOK',
    intro:
      'O TecAdRiseBot é um aplicativo de desktop gratuito para Windows, com licença MIT, que executa vários agentes de IA nomeados, cada um com seu próprio modelo, memória, servidores MCP, skills e agendamento. Vem da TecAdRise, empresa com endereço comercial na Polônia, e seu repositório foi criado em 19 de setembro de 2026. Esta análise se baseia no repositório, nos metadados do instalador, na página do produto e na documentação do SDK, lidos em 22 de dezembro de 2026; a versão 0.1.16 saiu em 17 de dezembro de 2026.',
    metaDescription:
      'Análise do TecAdRiseBot: desktop multiagente gratuito (MIT) para Windows, com instalador, SDK do Cursor ou sua chave e API local com token Bearer.',
    twitterDescription:
      'Análise do TecAdRiseBot: um desktop Windows gratuito e de código aberto para agentes de IA nomeados. A versão 0.1.16 tem instalador, mas os caminhos de modelo documentados são serviços hospedados. Privacidade, sandbox e o que a PromptQuorum não conseguiu confirmar.',
    audience:
      'Usuários de Windows e desenvolvedores que querem executar vários agentes de IA agendados em um único aplicativo de desktop e precisam saber o que fica no PC, o que vai para serviços de modelo hospedados e o que a configuração exige.',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise TecAdRiseBot',
    targetKeywords: [
      'análise tecadrisebot',
      'alternativa open source ao grok bot',
      'tecadrisebot cursor sdk byok',
      'desktop multiagente windows',
      'tecadrisebot control plane 8787',
      'agentes de ia agendados windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**O TecAdRiseBot é um aplicativo de desktop gratuito com licença MIT para Windows que executa agentes de IA nomeados com memória, MCP e agendamento; a versão 0.1.16 (17 de dezembro de 2026) tem instalador, mas segundo seu README os modelos são hospedados: chave do Cursor ou própria.**',
    quickAnswerTop: {
      pt: {
        question: 'O TecAdRiseBot é um aplicativo de LLM local?',
        answer:
          'Não no sentido de rodar um modelo no seu próprio hardware: o README documenta apenas caminhos hospedados, o SDK do Cursor e predefinições hospedadas para a sua própria chave, então, nesses caminhos, prompts e contexto saem do PC a cada turno; ele não documenta nenhum servidor de modelo local. O que fica local é o aplicativo, as configurações dos agentes, as notas de memória, os espaços de trabalho, o banco de dados do chat e os agendamentos.',
        bullets: [
          'Instalador para Windows na [página do produto](https://tecadrise.ai/products/tecadrisebot) ou código-fonte no [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot); a versão 0.1.16 saiu em 17 de dezembro de 2026.',
          'Apenas Windows 10 e 11 de 64 bits; a página comparativa da desenvolvedora indica o Mac como "later" e não menciona versão para Linux.',
          'Exige uma chave de API do Cursor ou uma chave de um provedor hospedado; esse provedor cobra o uso, não o aplicativo gratuito.',
          'Desde a versão 0.1.13 (12 de dezembro de 2026), a API de controle local em 127.0.0.1:8787 exige tokens Bearer; a página do produto ainda a descreve como sem autenticação.',
          'Sandbox opcional em microVM por agente, por meio do servidor separado sandbox-mcp, que indica Linux com KVM como pré-requisito.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o TecAdRiseBot', anchor: 'what-is-tecadrisebot' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Preços', anchor: 'pricing' },
      { label: 'Primeiros passos', anchor: 'getting-started' },
      { label: 'Recursos citados no README', anchor: 'key-features' },
      { label: 'O que roda localmente e o que vai para serviços hospedados', anchor: 'privacy' },
      { label: 'A palavra da desenvolvedora', anchor: 'from-the-maker' },
      { label: 'Concorrentes e alternativas', anchor: 'tecadrisebot-competitors' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que a PromptQuorum não conseguiu confirmar', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'O TecAdRiseBot é um desktop Windows gratuito e de código aberto que executa vários agentes de IA nomeados com memória, MCP e agendamento, usando modelos hospedados por meio de uma chave do Cursor ou de uma chave própria de provedor, e não um modelo no seu PC.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um instalador, cola uma chave e conversa com agentes que guardam informações, chamam ferramentas e executam em horários definidos; o modelo em si roda nos servidores de um provedor.',
          },
        ],
        items: [
          'Desenvolvedora: TecAdRise, cuja página de termos informa um endereço comercial na Polônia; o contato assina como Chris, sem sobrenome nem cargo.',
          'Última atualização de origem: versão 0.1.16 em 17 de dezembro de 2026 (tag v0.1.16 no GitHub e metadados do instalador), portanto nenhum aviso de projeto parado se aplica.',
          `Histórico: tags de versão de v0.1.3 a v0.1.16 desde a criação do repositório em 19 de setembro de 2026; estrelas no GitHub em 22 de dezembro de 2026: ${st.pt('tecadrisebot')}, issues abertas: 0.`,
          'Licença: MIT, de modo que todo o código-fonte pode ser lido, bifurcado e recompilado.',
          'Idiomas: o README e a página do produto estão em inglês e o site tem uma versão em polonês; a PromptQuorum não encontrou menção a interface em português, japonês, coreano ou alemão em 22 de dezembro de 2026.',
          'Independência: a página do produto afirma que é um software independente, não um produto oficial do Grok nem da xAI, e sem afiliação com Grok, xAI ou Cursor como produto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no repositório do GitHub (README, changelog, package.json, dados de releases e tags da API do GitHub), nos metadados do instalador, nas páginas de produto, comparativa e de termos do [tecadrise.ai](https://tecadrise.ai) e na documentação do SDK, tudo lido em 22 de dezembro de 2026, além de declarações enviadas pela desenvolvedora em 28 de outubro de 2026. A PromptQuorum não executou o aplicativo; comparou o SHA-256 do instalador baixado com o valor dos metadados do instalador. A desenvolvedora revisou a versão desta página de 28 de outubro de 2026 e não revisou este texto atualizado.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'O que é o TecAdRiseBot',
        content: [
          '**O TecAdRiseBot é um painel de controle de desktop para agentes de IA: cada agente é um perfil nomeado com seu próprio modelo, um bloco de instruções persistente chamado Soul, servidores MCP, uma pasta de trabalho e um agendamento.** Segundo o README, os agentes também podem executar fluxos de trabalho em etapas, em que um agente Runner faz cada etapa, o aplicativo roda verificações rígidas e um agente Owner revisa o resultado. A base é Electron, React e TypeScript, com o SDK TypeScript do Cursor ou um caminho de chave própria, e o repositório o apresenta como uma alternativa gratuita e de código aberto ao Grok Bot.',
          'A desenvolvedora é a TecAdRise, cuja página do produto informa um endereço comercial polonês e números de registro; o repositório indica "TecAdRise" como autora e a LICENSE traz "© 2026 TecAdRise". O site não cita nenhum fundador. A página do produto afirma que o aplicativo é um software independente e não um produto oficial do Grok ou da xAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O TecAdRiseBot é distribuído como instalador Windows de 64 bits no site da desenvolvedora e o código-fonte está no GitHub; compilar a partir do código exige terminal e Node.js.** O GitHub Releases lista como releases apenas duas das tags de versão (v0.1.14 e v0.1.15), e o instalador em si fica hospedado no [tecadrise.ai](https://tecadrise.ai).',
        ],
        columns: ['Item', 'Onde obter'],
        rows: [
          { 'Item': 'Instalador Windows', 'Onde obter': '[Página do produto tecadrise.ai](https://tecadrise.ai/products/tecadrisebot) (cerca de 105 MB)' },
          { 'Item': 'Código e documentação', 'Onde obter': '[Repositório no GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) (MIT; README, changelog)' },
          { 'Item': 'Metadados de versão', 'Onde obter': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json) (0.1.16, SHA-256 informado)' },
          { 'Item': 'Privacidade', 'Onde obter': '[tecadrise.ai/terms](https://tecadrise.ai/terms) (da empresa, não do app)' },
          { 'Item': 'Requisitos', 'Onde obter': 'Windows 10/11; chave de API do Cursor ou provedor' },
        ],
        note: 'A versão 0.1.16 saiu em 17 de dezembro de 2026, segundo os metadados do instalador, e é a última atualização de origem encontrada; por isso nenhum aviso de projeto parado se aplica. O README diz que o Setup.exe hospedado "é publicado a partir de uma máquina privada"; a PromptQuorum baixou o arquivo em 22 de dezembro de 2026 e o SHA-256 correspondeu ao valor de latest.json, mas não o executou nem verificou a assinatura de código. Compilar a partir do código exige Node.js 22.13 ou superior e npm 10 ou superior.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços',
        content: [
          '**O aplicativo é gratuito e tem licença MIT; o custo é o uso do modelo por trás dele, cobrado pelo provedor da chave.** A documentação do SDK informa que as execuções do SDK seguem os mesmos preços, pools de requisições e regras de Privacy Mode das execuções pelo IDE e pelos Cloud Agents ("the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents"), e que as chaves de API de usuário são cobradas no plano desse usuário. Com agentes de chave própria, o provedor escolhido por você cobra a chave.',
        ],
        columns: ['Item', 'Custo'],
        rows: [
          { 'Item': 'Aplicativo TecAdRiseBot', 'Custo': 'Gratuito (MIT)' },
          { 'Item': 'Execuções do SDK do Cursor', 'Custo': 'Cobradas no plano da chave' },
          { 'Item': 'Execuções com chave própria', 'Custo': 'Cobradas pelo seu provedor' },
          { 'Item': 'Tabela de uso do app', 'Custo': 'Registro local de tokens, não fatura' },
        ],
        note: 'A PromptQuorum não conseguiu ler os preços atuais dos planos do Cursor: em 22 de dezembro de 2026, [cursor.com/pricing](https://cursor.com/pricing) redirecionava para [grok.com/pricing](https://grok.com/pricing), que não mencionava o Cursor. Consulte o seu próprio painel de uso antes de iniciar agentes agendados, pois rotinas podem enviar muitas requisições sem supervisão. A grok.com anunciou em 30 de novembro de 2026 que o Cursor agora é Grok Build ([anúncio](https://grok.com/news/cursor-is-now-grok-build)); o README e o changelog do TecAdRiseBot ainda usam o nome Cursor.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Primeiros passos',
        content: [
          '**Os passos seguem o README; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Baixe o instalador',
            whyItMatters: 'O caminho de instalação do README é o instalador Windows de 64 bits da página do produto, para Windows 10 ou 11; ao iniciar, o aplicativo consulta o [tecadrise.ai](https://tecadrise.ai) para ver se há um instalador mais novo.',
          },
          {
            title: 'Adicione uma chave',
            whyItMatters: 'Abra Settings, depois API Keys, e salve uma chave de API do Cursor criada no painel do Cursor; ou abra Settings, depois BYOK, adicione um provedor e uma chave e defina o runtime do agente como BYOK. As chaves vão para o Electron safeStorage, não para o banco de dados do chat.',
          },
          {
            title: 'Escolha um modelo e crie um agente',
            whyItMatters: 'Os modelos vêm do catálogo do Cursor ou do provedor BYOK; cada agente tem seu próprio modelo, Soul, espaço de trabalho e, opcionalmente, servidores MCP.',
          },
          {
            title: 'Envie uma mensagem, adicione uma rotina ou defina um fluxo',
            whyItMatters: 'Segundo a página comparativa da desenvolvedora, as rotinas só disparam enquanto o aplicativo de desktop está aberto; com o notebook fechado, não há execução agendada.',
          },
          {
            title: 'Opcional: executar a partir do código-fonte',
            whyItMatters: 'O README indica git clone, npm install e npm run dev, com Node.js 22.13 ou superior e npm 10 ou superior.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos citados no README',
        content: [
          '**Cada item abaixo vem do README ou do changelog, lidos em 22 de dezembro de 2026.**',
        ],
        items: [
          '**Barra lateral multiagente.** Agentes nomeados com cores, busca, reordenação por arrastar e soltar, chat em streaming com botão Stop e indicador de mensagens não lidas.',
          '**Fluxos de trabalho em etapas.** Um agente Runner faz cada etapa, o aplicativo roda verificações rígidas e um agente Owner revisa, rejeita ou corrige o resultado antes de abrir a etapa seguinte, com um máximo de tentativas por etapa.',
          '**Memória em três níveis.** Notas de curto prazo (chat recente mais memory.md), uma wiki privada por agente e uma wiki compartilhada em todo o aplicativo, acessadas por ferramentas de memória.',
          '**MCP do Control Plane.** Um único endpoint MCP local com tokens Bearer por papel (external, owner, runner, run), além de MCP em JSON global e por agente e conectores como GitHub, Zoho Mail, AgentMail e uma extensão Playwright que controla o seu próprio Chrome ou Brave.',
          '**Navegador integrado.** Uma visualização de navegador por agente para aplicativos web e painéis HTML locais.',
          '**Sandbox em microVM.** microVM Cloud Hypervisor opcional por agente, por meio do servidor separado sandbox-mcp; com o Sandbox ativado, as ferramentas locais de shell e arquivos do Windows ficam desativadas.',
          '**Agendador.** Rotinas em loop, por intervalo, diárias, semanais, únicas e cron, com pausa, retomada e execução imediata, além de notificações toast do Windows quando uma etapa precisa de você.',
          '**Observabilidade.** Cronômetros ao vivo por turno, uma tabela local de tokens por agente e rastros JSONL com dados mascarados mantidos por 30 dias.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'O que roda localmente e o que vai para serviços hospedados',
        content: [
          '**A documentação do SDK informa que toda a inferência passa por modelos hospedados, tanto no modo local quanto no modo nuvem; assim, o "runs locally" do site do TecAdRiseBot descreve o aplicativo e seus arquivos, não o modelo.** A página agora fica em [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) com o título "Grok Build TypeScript SDK" ([cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) redirecionava para lá em 22 de dezembro de 2026) e diz "All inference goes through Grok Build\'s hosted models in both modes"; os nomes de pacote e de variável mantêm o nome Cursor, por exemplo CURSOR_API_KEY. Com agentes de chave própria, os prompts vão para o provedor cuja chave você registrou: o README lista predefinições para Hugging Face, OpenRouter, OpenAI, Claude e NVIDIA NIM, e o changelog acrescenta uma predefinição de provedor personalizado na versão 0.1.7 (3 de dezembro de 2026). O README não documenta nenhum servidor de modelo local, e a PromptQuorum não testou se uma predefinição personalizada pode apontar para um.',
          'Segundo o README, ficam no PC o banco de dados do chat, a configuração dos agentes, a memória, os espaços de trabalho e a tabela de tokens. As chaves de API, os tokens de sandbox e o token do control plane ficam em um secrets.bin criptografado com o Electron safeStorage, e o changelog da 0.1.8 afirma que o arquivo não é gravado em texto simples se a criptografia do sistema não estiver disponível. Segundo o README, o aplicativo consulta o [tecadrise.ai](https://tecadrise.ai) ao iniciar para ler o latest.json e procurar um instalador mais novo.',
          'A API de controle escuta em 127.0.0.1, porta 8787. Desde a 0.1.13 (12 de dezembro de 2026), toda chamada, exceto a sonda de saúde, exige um token Bearer por papel e passa por verificações de Host e Origin, conforme o docs/control-plane.md do repositório; a página do produto, lida em 22 de dezembro de 2026, ainda diz "no auth", o que difere do repositório. O changelog da 0.1.16 lista outras correções de segurança em tokens, tratamento de imagens e redirecionamentos.',
          'Os agentes podem agir no PC. O README e a documentação descrevem ferramentas locais de shell e arquivos para agentes sem Sandbox; o ARCHITECTURE.md orienta os agentes a gravar apenas no próprio espaço de trabalho, o que é uma instrução ao agente, não um limite técnico que a PromptQuorum tenha conseguido confirmar. O sandbox opcional executa comandos em uma microVM por meio do sandbox-mcp (MIT, repositório criado em 6 de dezembro de 2026); o README dele indica Linux com KVM como pré-requisito e o aplicativo se conecta por endereço de servidor, impressão digital TLS e chave de administrador, de modo que a microVM não faz parte do instalador Windows. A PromptQuorum não verificou se o sandbox-mcp pode rodar no mesmo PC com Windows.',
          'A única política que o site vincula são os "Terms of Service & Privacy Policy" da empresa em [tecadrise.ai/terms](https://tecadrise.ai/terms), com a data "January 2025" no título, com uma seção separada para uma extensão do Chrome datada de março de 2026. A PromptQuorum não encontrou ali nenhuma seção sobre o TecAdRiseBot em 22 de dezembro de 2026, portanto ela não descreve o fluxo de dados do aplicativo. Ela cita a TecAdRise, Wysoka, Polônia, como prestadora e controladora, submete os termos à lei polonesa e encaminha reclamações à autoridade polonesa de proteção de dados (UODO).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O código é aberto, então qualquer pessoa pode examinar o que o aplicativo envia, mas a PromptQuorum não auditou o código nem o tráfego de rede. Não direcione agentes a arquivos confidenciais, a menos que os termos do provedor de modelo escolhido sejam aceitáveis para esse conteúdo.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do desenvolvedor',
        content: [
          'A TecAdRise, empresa por trás do TecAdRiseBot, enviou à PromptQuorum as duas declarações abaixo em 28 de outubro de 2026, com links para o produto, o GitHub e o vídeo de demonstração. Naquela data, o aplicativo não tinha instalador e tinha um único caminho de modelo, o SDK do Cursor; o README lido em 22 de dezembro de 2026 descreve um instalador e predefinições de chave própria, e a PromptQuorum não perguntou à desenvolvedora se as declarações continuam valendo por inteiro. São as palavras da própria desenvolvedora, não uma avaliação independente da PromptQuorum, e a PromptQuorum não verificou a comparação da desenvolvedora com outras ferramentas. O contato, que assina como Chris, revisou a versão desta página de 28 de outubro de 2026 e escreveu que ela lhe parecia correta e justa na descrição do produto; a desenvolvedora não revisou este texto atualizado.',
          '**Por que o criamos.** "Criamos o TecAdRise Bot porque precisávamos de um shell de desktop multiagente local no Windows que pudéssemos controlar de ponta a ponta: agentes separados, cada um com seus próprios modelos, instruções, workspaces, rotinas agendadas e ferramentas, sem prender o fluxo de trabalho a uma interface de chat hospedada. As opções existentes eram apenas em nuvem, de agente único ou fechadas. O TecAdRise Bot é um app Electron gratuito e de código aberto, no estilo do Grok Bot, movido pelo Cursor TypeScript SDK, de modo que os agentes rodam na máquina com skills, MCP/ferramentas, mensagens entre bots e um plano de controle em localhost. Nós mesmos o usamos para prospecção (outbound), pesquisa e operações, e o publicamos para que outros possam rodar o mesmo padrão."',
          '**Sobre LLMs locais e o Cursor.** "Hoje o shell de chat conversa com os modelos por meio do Cursor SDK (e do roteamento de modelos do Cursor). Ainda não estamos conectados a uma pilha de LLM local totalmente offline para trabalho de programação com agentes. Conectar modelos locais / de pesos abertos, quando a qualidade for boa o bastante para programação multiagente e uso de ferramentas, está no roteiro; o produto já roda como um app desktop local no Windows, com workspaces, skills e ferramentas locais. Quando esse caminho com modelos locais chegar, seremos mais adequados para uma página de LLM local pura; até lá, o enquadramento honesto é shell desktop multiagente local + Cursor SDK, não inferência totalmente offline."',
        ],
        note: '— Chris, TecAdRise, responsável pelo TecAdRiseBot',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: 'Concorrentes e alternativas',
        content: '**O TecAdRiseBot é uma das ferramentas de agentes autônomos do diretório; as comparações mais próximas são outros aplicativos de agentes que guardam memória e executam ferramentas no seu próprio computador.**',
        itemHeadings: true,
        columns: ['Ferramenta', 'Conhecida por'],
        rows: [
          { 'Ferramenta': '[Hermes Agent](/pt/power-local-llm/hermes-agent-review)', 'Conhecida por': 'Agente pessoal de linha de comando com licença MIT e memória persistente, que pode apontar para backends locais como o Ollama' },
          { 'Ferramenta': '[Agent Zero](/pt/power-local-llm/agent-zero-review)', 'Conhecida por': 'Agente autônomo com licença MIT que programa, usado por interface web no Mac, Windows ou Linux' },
          { 'Ferramenta': '[OpenMausBot](/pt/power-local-llm/openmausbot-review)', 'Conhecida por': 'App de chat de desktop de código aberto para Mac, Windows e Linux que executa uma equipe de bots em agentes Claude, Codex ou Grok, com modelos locais opcionais' },
          { 'Ferramenta': '[Atomic Bot](/pt/power-local-llm/atomic-bot-review)', 'Conhecida por': 'App de desktop e celular com instalador que empacota a pilha de agentes OpenClaw, em modo local ou nuvem paga' },
          { 'Ferramenta': '[Multica](/pt/power-local-llm/multica-review)', 'Conhecida por': 'Espaço de trabalho auto-hospedado para atribuir e revisar o trabalho de agentes de código como Claude Code e Cursor' },
        ],
        note: 'Esta lista reflete ferramentas do mesmo segmento do diretório, não um ranking da PromptQuorum. A principal diferença em relação às três primeiras é a origem do modelo: elas documentam backends locais ou uma opção de modelos locais, enquanto o TecAdRiseBot documenta apenas caminhos hospedados. Um diretório de terceiros de alternativas ao Grok Bot, o [OpenAlternative](https://openalternative.co/alternatives/grok-bot), lido em 22 de dezembro de 2026, lista outros aplicativos de agentes de desktop de código aberto, e alguns descrevem conexões com Ollama ou LM Studio; a PromptQuorum não verificou essas afirmações. O catálogo completo está no [Diretório de software de LLM local](/pt/directory).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Windows que aceitam modelos hospedados** e querem vários agentes agendados com memória em um aplicativo com instalador.',
          '**Desenvolvedores que já usam o SDK do Cursor ou um provedor compatível com OpenAI** e querem um desktop com licença MIT em torno disso.',
          '**Entusiastas que gostam de código aberto.** Prompts, MCP e memória são arquivos simples, e a licença é MIT.',
          '**Quem quer executar agentes de forma isolada** e consegue manter um host Linux com KVM para o sandbox opcional em microVM.',
          '**Quem compara ambientes de agentes** e aceita um projeto 0.1.x de uma desenvolvedora pequena.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que a PromptQuorum não conseguiu confirmar',
        items: [
          '**Qualidade no uso.** A PromptQuorum não executou o aplicativo; por isso, estabilidade, comportamento dos agentes, agendador, fluxos de trabalho e sandbox não foram testados.',
          '**Tratamento de dados no provedor de modelos.** Os termos de retenção e de treinamento para o tráfego do SDK ou do BYOK não foram examinados; a página de política do aplicativo não os cobre.',
          '**Uso offline ou com modelo local.** O README documenta apenas caminhos hospedados; a desenvolvedora disse em 28 de outubro de 2026 que modelos locais ou de pesos abertos estavam no roteiro, sem data, e a PromptQuorum não perguntou de novo.',
          '**Qual página está atualizada.** A página do produto lida em 22 de dezembro de 2026 ainda descreve um control plane sem autenticação, um caminho de modelo só com Cursor e servidores Playwright e AgentMail incluídos, enquanto o README, o changelog e um arquivo MCP padrão vazio no repositório descrevem tokens Bearer, chave própria e conectores; a PromptQuorum seguiu o repositório e não consultou a desenvolvedora.',
          '**Confiança no instalador.** Segundo o README, o instalador hospedado é publicado a partir de uma máquina privada; a PromptQuorum comparou o SHA-256, mas não verificou a assinatura de código nem o comportamento do Windows SmartScreen.',
          '**Histórico da desenvolvedora.** O contato assina apenas Chris, sem sobrenome nem cargo, de modo que as pessoas por trás do projeto são em grande parte desconhecidas; compromissos de suporte e de roteiro não foram confirmados além das declarações da seção "A palavra da desenvolvedora".',
          `**Histórico de uso.** O repositório tem três meses, mostrava ${st.pt('tecadrisebot')} estrelas no GitHub e nenhuma issue aberta em 22 de dezembro de 2026, e as listagens de diretórios lidas no mesmo dia (AI Agent Index, AIToolsRecap, AI Era) repetem a descrição da desenvolvedora sem teste prático.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O TecAdRiseBot pode usar o Ollama ou outro modelo local?',
            a: 'O README documenta o SDK do Cursor e predefinições hospedadas de chave própria (Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM), além de uma predefinição personalizada, e nenhum servidor de modelo local. A desenvolvedora disse em 28 de outubro de 2026 que modelos locais estavam no roteiro.',
          },
          {
            q: 'Existe um instalador?',
            a: 'Sim. O README e os metadados do instalador descrevem um instalador Windows de 64 bits, versão 0.1.16 de 17 de dezembro de 2026. O README diz que o instalador hospedado é publicado a partir de uma máquina privada; o código-fonte está no GitHub.',
          },
          {
            q: 'De qual chave ele precisa?',
            a: 'De uma chave de API do Cursor criada no painel do Cursor, ou de uma chave de um dos provedores hospedados do BYOK. O provedor cobra o uso; a tabela de uso do aplicativo é um registro local de tokens, não uma fatura.',
          },
          {
            q: 'O que é 127.0.0.1:8787?',
            a: 'É a API de controle local. Segundo a documentação do repositório, ela escuta apenas em 127.0.0.1 e, desde a versão 0.1.13, exige um token Bearer por papel em toda chamada, exceto a sonda de saúde. A página do produto ainda diz "no auth".',
          },
          {
            q: 'Continua funcionando com o notebook fechado?',
            a: 'Não. Segundo a página comparativa da desenvolvedora, as rotinas só disparam enquanto o aplicativo de desktop está aberto; o projeto não tem uma máquina hospedada sempre ativa.',
          },
          {
            q: 'Tem vínculo com o Cursor ou a xAI?',
            a: 'A página do produto afirma que é independente e não é um produto oficial do Grok, da xAI nem do Cursor. Ele depende, porém, do SDK público do Cursor, cuja documentação agora fica em [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript), e de uma chave para um serviço de modelo hospedado.',
          },
          {
            q: 'Haverá versão para Mac ou Linux?',
            a: 'A página comparativa indica o Mac como "later", sem data; o Linux não é citado para o aplicativo. Trate ambos como não anunciados.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O TecAdRiseBot é um desktop Windows com licença MIT para executar agentes de IA agendados e com memória. Desde a versão 0.1.16 (17 de dezembro de 2026), vem com instalador e acrescenta fluxos de trabalho em etapas, sandbox opcional em microVM e uma API local protegida por tokens Bearer. Em contrapartida, é um projeto 0.1.x de uma desenvolvedora pequena, seus caminhos de modelo documentados são serviços hospedados e não há política de privacidade específica do aplicativo. Serve a quem aceita modelos hospedados e quer um desktop multiagente inspecionável; quem precisa de um modelo no próprio hardware deve começar por [Hermes Agent](/pt/power-local-llm/hermes-agent-review), [Agent Zero](/pt/power-local-llm/agent-zero-review) ou [OpenMausBot](/pt/power-local-llm/openmausbot-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do produto TecAdRiseBot](https://tecadrise.ai/products/tecadrisebot) — recursos, requisitos, plataformas e declaração de independência, lidos em 22 de dezembro de 2026.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — a comparação da própria desenvolvedora, com "Mac later" e rotinas que só executam com o aplicativo aberto, lida em 22 de dezembro de 2026; a PromptQuorum não verificou suas afirmações sobre o Grok Bot.',
          '[TecAdRiseBot no GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) — README, CHANGELOG, package.json (versão 0.1.16), licença MIT, dados de releases e tags, docs/control-plane.md e ARCHITECTURE.md, lidos em 22 de dezembro de 2026 pela API do GitHub e por arquivos brutos.',
          '[Metadados do instalador (latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — versão 0.1.16, horário de publicação de 17 de dezembro de 2026 e SHA-256, lidos em 22 de dezembro de 2026.',
          '[sandbox-mcp no GitHub](https://github.com/tecadrise-ai/sandbox-mcp) — o servidor de sandbox separado da desenvolvedora (MIT), lido em 22 de dezembro de 2026.',
          '[Documentação do Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) — inferência, chaves de API e cobrança; o endereço antigo do Cursor redirecionava para cá em 22 de dezembro de 2026.',
          '[Termos e privacidade da TecAdRise](https://tecadrise.ai/terms) — política da empresa com a data "January 2025" no título, lida em 22 de dezembro de 2026.',
          'Declarações e revisão da página pela desenvolvedora (Chris, TecAdRise) enviadas à PromptQuorum em 28 de outubro de 2026 — as citações "Por que o criamos" e "Sobre LLMs locais e o Cursor", os links para o produto, o GitHub e o vídeo de demonstração e a aprovação da versão desta página de 28 de outubro de 2026; não verificadas de forma independente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente pessoal com memória persistente que pode usar modelos locais.',
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo mínimo que programa.',
          '[Análise do OpenMausBot](/pt/power-local-llm/openmausbot-review) — um app de desktop que executa bots em agentes Claude, Codex ou Grok, com modelos locais opcionais.',
          '[Diretório de software de LLM local](/pt/directory) — todos os apps deste segmento lado a lado.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-ar.webp',
    title: 'مراجعة TecAdRiseBot: سطح مكتب مجاني لوكلاء Windows مع Cursor أو مفتاحك الخاص',
    seoTitle: 'مراجعة TecAdRiseBot: وكلاء Windows مع Cursor أو BYOK',
    intro:
      'TecAdRiseBot تطبيق سطح مكتب مجاني لنظام Windows برخصة MIT، يشغّل عدة وكلاء ذكاء اصطناعي مسمّين، لكل وكيل نموذجه وذاكرته وخوادم MCP ومهاراته وجدوله الزمني. تقف وراءه شركة TecAdRise التي يقع عنوانها التجاري في بولندا، وقد أُنشئ مستودعه في 19 سبتمبر 2026. تستند هذه المراجعة إلى المستودع وبيانات المثبّت وصفحة المنتج ووثائق SDK التي قُرئت في 22 ديسمبر 2026؛ وصدر الإصدار 0.1.16 في 17 ديسمبر 2026.',
    metaDescription:
      'مراجعة TecAdRiseBot: سطح مكتب مجاني برخصة MIT لوكلاء Windows، مع مثبّت وSDK من Cursor أو مفتاحك الخاص وواجهة تحكم محلية محمية برمز Bearer.',
    twitterDescription:
      'مراجعة TecAdRiseBot: سطح مكتب مجاني ومفتوح المصدر لوكلاء الذكاء الاصطناعي المسمّين على Windows. للإصدار 0.1.16 مثبّت، لكن مسارات النماذج الموثّقة خدمات مستضافة. الخصوصية والعزل وما لم تتمكن PromptQuorum من تأكيده.',
    audience:
      'مستخدمو Windows والمطورون الذين يريدون تشغيل عدة وكلاء ذكاء اصطناعي مجدولين من تطبيق سطح مكتب واحد، ويحتاجون إلى معرفة ما يبقى على الحاسوب وما يُرسل إلى خدمات نماذج مستضافة وما يتطلبه الإعداد.',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة TecAdRiseBot',
    targetKeywords: [
      'مراجعة TecAdRiseBot',
      'بديل مفتوح المصدر لـ Grok Bot',
      'TecAdRiseBot Cursor SDK BYOK',
      'سطح مكتب متعدد الوكلاء Windows',
      'TecAdRiseBot control plane 8787',
      'وكلاء ذكاء اصطناعي مجدولون Windows',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot تطبيق سطح مكتب مجاني لنظام Windows برخصة MIT يشغّل وكلاء ذكاء اصطناعي مسمّين بذاكرة وأدوات MCP وجدولة؛ للإصدار 0.1.16 (17 ديسمبر 2026) مثبّت، لكن مسارات النماذج الموثّقة هي خدمات مستضافة أو مفتاح API من Cursor أو مفتاحك الخاص لدى مزوّد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل TecAdRiseBot تطبيق LLM محلي؟',
        answer:
          'ليس بمعنى تشغيل نموذج على جهازك: فملف README لا يوثّق سوى مسارات مستضافة وSDK من Cursor وإعدادات جاهزة مستضافة لمفتاحك الخاص، ولذلك تغادر الطلبات والسياق الحاسوب في كل دورة على هذه المسارات؛ ولا يوثّق أي خادم نموذج محلي. أما ما يبقى محليًا فهو التطبيق وإعدادات الوكلاء وملاحظات الذاكرة ومساحات العمل وقاعدة بيانات المحادثات والجداول الزمنية.',
        bullets: [
          'مثبّت Windows في [صفحة المنتج](https://tecadrise.ai/products/tecadrisebot) أو الشيفرة المصدرية على [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot)؛ صدر الإصدار 0.1.16 في 17 ديسمبر 2026.',
          'Windows 10 و11 بنسخة 64 بت فقط؛ وتذكر صفحة المقارنة لدى المطوّر أن Mac «later» ولا تذكر نسخة Linux.',
          'يحتاج إلى مفتاح API من Cursor أو مفتاح من مزوّد مستضاف؛ والمزوّد هو من يحاسب على الاستخدام، لا التطبيق المجاني.',
          'منذ الإصدار 0.1.13 (12 ديسمبر 2026) تتطلب واجهة التحكم المحلية على 127.0.0.1:8787 رموز Bearer؛ وما زالت صفحة المنتج تصفها بأنها بلا مصادقة.',
          'بيئة معزولة اختيارية بآلة microVM لكل وكيل عبر خادم sandbox-mcp المنفصل، ويذكر شرطًا مسبقًا هو Linux مع KVM.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو TecAdRiseBot', anchor: 'what-is-tecadrisebot' },
      { label: 'أين تجده', anchor: 'get-it' },
      { label: 'الأسعار', anchor: 'pricing' },
      { label: 'البدء', anchor: 'getting-started' },
      { label: 'ميزات يذكرها ملف README', anchor: 'key-features' },
      { label: 'ما يعمل محليًا وما يذهب إلى خدمات مستضافة', anchor: 'privacy' },
      { label: 'كلمة الجهة المطوّرة', anchor: 'from-the-maker' },
      { label: 'المنافسون والبدائل', anchor: 'tecadrisebot-competitors' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم تتمكن PromptQuorum من تأكيده', anchor: 'who-should-not-use' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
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
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot سطح مكتب مجاني ومفتوح المصدر لنظام Windows يشغّل عدة وكلاء ذكاء اصطناعي مسمّين بذاكرة وMCP وجدولة، ويستخدم نماذج مستضافة عبر مفتاح Cursor أو مفتاح مزوّد خاص بك، لا نموذجًا على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل مثبّتًا وتلصق مفتاحًا ثم تحادث وكلاء يتذكرون المعلومات ويستدعون الأدوات وينفذون وفق جدول؛ أما النموذج نفسه فيعمل على خوادم المزوّد.',
          },
        ],
        items: [
          'الجهة المطوّرة: TecAdRise، وتذكر صفحة شروطها عنوانًا تجاريًا في بولندا؛ وجهة الاتصال توقّع باسم Chris دون اسم عائلة أو منصب.',
          'آخر تحديث من المصدر: الإصدار 0.1.16 في 17 ديسمبر 2026 (وسم v0.1.16 على GitHub وبيانات المثبّت)، ولذلك لا ينطبق تحذير المشروع المتوقف.',
          `السجل: وسوم إصدارات من v0.1.3 إلى v0.1.16 منذ إنشاء المستودع في 19 سبتمبر 2026؛ نجوم GitHub في 22 ديسمبر 2026: ${st.ar('tecadrisebot')}، والمشكلات المفتوحة: 0.`,
          'الرخصة: MIT، ولذلك يمكن قراءة الشيفرة المصدرية كاملة ونسخها وإعادة بنائها.',
          'اللغات: ملف README وصفحة المنتج بالإنجليزية وللموقع نسخة بولندية؛ ولم تعثر PromptQuorum في 22 ديسمبر 2026 على ما يشير إلى واجهة بالعربية أو اليابانية أو الكورية أو الألمانية.',
          'الاستقلالية: تذكر صفحة المنتج أنه برنامج مستقل وليس منتجًا رسميًا من Grok أو xAI، وأنه غير تابع لـ Grok أو xAI أو Cursor كمنتج.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى مستودع GitHub (README وسجل التغييرات وpackage.json وبيانات الإصدارات والوسوم من GitHub API) وبيانات المثبّت وصفحات المنتج والمقارنة والشروط في [tecadrise.ai](https://tecadrise.ai) ووثائق SDK، وكلها قُرئت في 22 ديسمبر 2026، إضافة إلى إفادات أرسلها المطوّر في 28 أكتوبر 2026. لم تشغّل PromptQuorum التطبيق؛ وقارنت فقط قيمة SHA-256 للمثبّت الذي نزّلته بالقيمة الواردة في بيانات المثبّت. وقد راجع المطوّر نسخة هذه الصفحة المؤرخة في 28 أكتوبر 2026 ولم يراجع هذا النص المحدّث.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'ما هو TecAdRiseBot',
        content: [
          '**TecAdRiseBot لوحة تحكم على سطح المكتب لوكلاء الذكاء الاصطناعي: كل وكيل ملف مسمّى له نموذجه الخاص وكتلة تعليمات دائمة تسمى Soul وخوادم MCP ومجلد عمل وجدول زمني.** وبحسب ملف README يمكن للوكلاء أيضًا تنفيذ سير عمل على مراحل، حيث ينفذ وكيل Runner كل مرحلة ويجري التطبيق فحوصات صارمة ويراجع وكيل Owner النتيجة. تقوم الحزمة على Electron وReact وTypeScript مع SDK من Cursor بلغة TypeScript أو مسار المفتاح الخاص، ويقدّمه المستودع بديلًا مجانيًا ومفتوح المصدر لـ Grok Bot.',
          'الجهة المطوّرة هي TecAdRise، وتذكر صفحة المنتج عنوانًا تجاريًا بولنديًا وأرقام تسجيل؛ ويذكر المستودع «TecAdRise» مؤلفًا وملف LICENSE يحمل «© 2026 TecAdRise». لا يذكر الموقع أي مؤسس. وتذكر صفحة المنتج أن التطبيق برنامج مستقل وليس منتجًا رسميًا من Grok أو xAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'أين تجده',
        content: [
          '**يتوفر TecAdRiseBot في صورة مثبّت Windows بنسخة 64 بت على موقع الجهة المطوّرة، والشيفرة المصدرية على GitHub؛ أما البناء من المصدر فيتطلب طرفية وNode.js.** لا يعرض GitHub Releases سوى وسمين من وسوم الإصدارات بوصفهما إصدارين (v0.1.14 وv0.1.15)، أما المثبّت نفسه فمستضاف على [tecadrise.ai](https://tecadrise.ai).',
        ],
        columns: ['العنصر', 'أين تجده'],
        rows: [
          { 'العنصر': 'مثبّت Windows', 'أين تجده': '[صفحة المنتج tecadrise.ai](https://tecadrise.ai/products/tecadrisebot) (نحو 105 ميغابايت)' },
          { 'العنصر': 'المصدر والوثائق', 'أين تجده': '[مستودع GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) (MIT؛ README وسجل التغييرات)' },
          { 'العنصر': 'بيانات الإصدار', 'أين تجده': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json) (0.1.16 مع SHA-256)' },
          { 'العنصر': 'الخصوصية', 'أين تجده': '[tecadrise.ai/terms](https://tecadrise.ai/terms) (للشركة، لا للتطبيق)' },
          { 'العنصر': 'المتطلبات', 'أين تجده': 'Windows 10/11؛ مفتاح API من Cursor أو مزوّد' },
        ],
        note: 'صدر الإصدار 0.1.16 في 17 ديسمبر 2026 بحسب بيانات المثبّت، وهو آخر تحديث من المصدر وُجد؛ ولذلك لا ينطبق تحذير المشروع المتوقف. يقول README إن ملف Setup.exe المستضاف «يُنشر من جهاز خاص»؛ وقد نزّلت PromptQuorum الملف في 22 ديسمبر 2026 وطابقت قيمة SHA-256 ما في latest.json، لكنها لم تشغّله ولم تفحص توقيع الشيفرة. يتطلب البناء من المصدر Node.js بالإصدار 22.13 أو أحدث وnpm بالإصدار 10 أو أحدث.',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار',
        content: [
          '**التطبيق مجاني وبرخصة MIT؛ والتكلفة هي استخدام النموذج الذي خلفه، ويحاسب عليه مزوّد المفتاح.** تذكر وثائق SDK أن تشغيلات SDK تخضع للأسعار نفسها ومجمّعات الطلبات نفسها وقواعد Privacy Mode نفسها كالتشغيلات من IDE ومن Cloud Agents («the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents»)، وأن مفاتيح API الخاصة بالمستخدم تُحاسب على خطة ذلك المستخدم. ومع الوكلاء ذوي المفتاح الخاص يحاسب المزوّد الذي تختاره على المفتاح.',
        ],
        columns: ['العنصر', 'التكلفة'],
        rows: [
          { 'العنصر': 'تطبيق TecAdRiseBot', 'التكلفة': 'مجاني (MIT)' },
          { 'العنصر': 'تشغيلات Cursor SDK', 'التكلفة': 'تُحاسب على خطة المفتاح' },
          { 'العنصر': 'تشغيلات المفتاح الخاص', 'التكلفة': 'يحاسب عليها مزوّدك' },
          { 'العنصر': 'جدول الاستخدام في التطبيق', 'التكلفة': 'سجل محلي للرموز، لا فاتورة' },
        ],
        note: 'لم تتمكن PromptQuorum من قراءة أسعار خطط Cursor الحالية: ففي 22 ديسمبر 2026 كان [cursor.com/pricing](https://cursor.com/pricing) يحوّل إلى [grok.com/pricing](https://grok.com/pricing) الذي لم يذكر Cursor. راجع لوحة الاستخدام الخاصة بك قبل تشغيل وكلاء مجدولين، لأن الروتينات قد ترسل طلبات كثيرة دون إشراف. أعلن grok.com في 30 نوفمبر 2026 أن Cursor أصبح اسمه Grok Build ([الإعلان](https://grok.com/news/cursor-is-now-grok-build))؛ ولا يزال README وسجل تغييرات TecAdRiseBot يستخدمان اسم Cursor.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'البدء',
        content: [
          '**الخطوات مأخوذة من README؛ ولم تنفذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'نزّل المثبّت',
            whyItMatters: 'مسار التثبيت في README هو مثبّت Windows بنسخة 64 بت من صفحة المنتج لنظام Windows 10 أو 11؛ وعند التشغيل يتحقق التطبيق من [tecadrise.ai](https://tecadrise.ai) بحثًا عن مثبّت أحدث.',
          },
          {
            title: 'أضف مفتاحًا',
            whyItMatters: 'افتح Settings ثم API Keys واحفظ مفتاح API من Cursor أنشأته من لوحة Cursor؛ أو افتح Settings ثم BYOK وأضف مزوّدًا ومفتاحًا واضبط بيئة تشغيل الوكيل على BYOK. تُحفظ المفاتيح في Electron safeStorage لا في قاعدة بيانات المحادثات.',
          },
          {
            title: 'اختر نموذجًا وأنشئ وكيلًا',
            whyItMatters: 'تأتي النماذج من كتالوج Cursor أو من مزوّد BYOK؛ ولكل وكيل نموذجه وSoul ومساحة عمله، وخوادم MCP اختياريًا.',
          },
          {
            title: 'أرسل رسالة أو أضف روتينًا أو عرّف سير عمل',
            whyItMatters: 'بحسب صفحة المقارنة لدى المطوّر لا تُشغَّل الروتينات إلا والتطبيق مفتوح؛ فإذا أُغلق الحاسوب المحمول لم يحدث تنفيذ مجدول.',
          },
          {
            title: 'اختياري: التشغيل من المصدر',
            whyItMatters: 'يذكر README الأوامر git clone وnpm install وnpm run dev، مع Node.js بالإصدار 22.13 أو أحدث وnpm بالإصدار 10 أو أحدث.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ميزات يذكرها ملف README',
        content: [
          '**كل عنصر أدناه مأخوذ من README أو من سجل التغييرات اللذين قُرئا في 22 ديسمبر 2026.**',
        ],
        items: [
          '**شريط جانبي متعدد الوكلاء.** وكلاء مسمّون بألوان وبحث وإعادة ترتيب بالسحب والإفلات ومحادثة متدفقة مع زر Stop ومؤشر للرسائل غير المقروءة.',
          '**سير عمل على مراحل.** ينفذ وكيل Runner كل مرحلة ويجري التطبيق فحوصات صارمة ويراجع وكيل Owner النتيجة أو يرفضها أو يصححها قبل فتح المرحلة التالية، مع حد أقصى للمحاولات في كل مرحلة.',
          '**ذاكرة بثلاثة مستويات.** ملاحظات قصيرة المدى (المحادثة الأخيرة مع memory.md) وويكي خاص بكل وكيل وويكي مشترك على مستوى التطبيق، تُستخدم عبر أدوات الذاكرة.',
          '**MCP لوحة التحكم (Control Plane).** نقطة MCP محلية واحدة برموز Bearer حسب الدور (external وowner وrunner وrun)، إضافة إلى MCP بصيغة JSON عام وخاص بكل وكيل وموصّلات مثل GitHub وZoho Mail وAgentMail وإضافة Playwright تتحكم في متصفح Chrome أو Brave الخاص بك.',
          '**متصفح مدمج.** عرض متصفح لكل وكيل لتطبيقات الويب ولوحات HTML المحلية.',
          '**عزل بآلة microVM.** آلة Cloud Hypervisor microVM اختيارية لكل وكيل عبر خادم sandbox-mcp المنفصل؛ وعند تفعيل Sandbox تُعطَّل أدوات الصدفة والملفات المحلية في Windows.',
          '**المجدول.** روتينات حلقية وبفاصل زمني ويومية وأسبوعية ومرة واحدة وcron، مع الإيقاف المؤقت والاستئناف والتشغيل الفوري، وإشعارات toast في Windows حين تحتاج مرحلة إلى تدخلك.',
          '**المراقبة.** مؤقتات حية لكل دورة وجدول رموز محلي لكل وكيل وسجلات JSONL منقّحة تُحفظ 30 يومًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ما يعمل محليًا وما يذهب إلى خدمات مستضافة',
        content: [
          '**تذكر وثائق SDK أن كل الاستدلال يمر عبر نماذج مستضافة في الوضعين المحلي والسحابي؛ فعبارة «runs locally» في موقع TecAdRiseBot تصف التطبيق وملفاته لا النموذج.** تقع الصفحة الآن على [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript) بعنوان «Grok Build TypeScript SDK» (وكان [cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) يحوّل إليها في 22 ديسمبر 2026) وتقول «All inference goes through Grok Build\'s hosted models in both modes»؛ وتحتفظ أسماء الحزم والمتغيرات باسم Cursor، مثل CURSOR_API_KEY. ومع الوكلاء ذوي المفتاح الخاص تذهب الطلبات إلى المزوّد الذي سجّلت مفتاحه: يسرد README إعدادات جاهزة لـ Hugging Face وOpenRouter وOpenAI وClaude وNVIDIA NIM، ويضيف سجل التغييرات إعداد مزوّد مخصصًا في الإصدار 0.1.7 (3 ديسمبر 2026). لا يوثّق README أي خادم نموذج محلي، ولم تختبر PromptQuorum ما إذا كان الإعداد المخصص يمكنه الإشارة إلى خادم كهذا.',
          'بحسب README تبقى على الحاسوب قاعدة بيانات المحادثات وإعدادات الوكلاء والذاكرة ومساحات العمل وجدول الرموز. وتُخزَّن مفاتيح API ورموز العزل ورمز لوحة التحكم في ملف secrets.bin مشفّر بـ Electron safeStorage، ويذكر سجل التغييرات للإصدار 0.1.8 أن الملف لا يُكتب كنص صريح إذا تعذّر تشفير النظام. وبحسب README يتصل التطبيق عند التشغيل بـ [tecadrise.ai](https://tecadrise.ai) لقراءة latest.json والبحث عن مثبّت أحدث.',
          'تستمع واجهة التحكم على 127.0.0.1 عند المنفذ 8787. ومنذ الإصدار 0.1.13 (12 ديسمبر 2026) يتطلب كل استدعاء، عدا فحص الصحة، رمز Bearer حسب الدور ويمر بفحوصات Host وOrigin، بحسب ملف docs/control-plane.md في المستودع؛ أما صفحة المنتج التي قُرئت في 22 ديسمبر 2026 فما زالت تقول «no auth»، وهذا يختلف عن المستودع. ويسرد سجل التغييرات للإصدار 0.1.16 إصلاحات أمنية إضافية في الرموز ومعالجة الصور وإعادة التوجيه.',
          'يمكن للوكلاء التصرف على الحاسوب. يصف README والوثائق أدوات صدفة وملفات محلية للوكلاء الذين لا يستخدمون Sandbox؛ ويوجّه ARCHITECTURE.md الوكلاء إلى الكتابة في مساحة عملهم فقط، وهذا تعليمات للوكيل لا حدًّا تقنيًا تمكنت PromptQuorum من تأكيده. وينفّذ العزل الاختياري الأوامر داخل آلة microVM عبر sandbox-mcp (MIT، أُنشئ مستودعه في 6 ديسمبر 2026)، ويذكر README الخاص به Linux مع KVM شرطًا مسبقًا، ويتصل التطبيق به بعنوان الخادم وبصمة TLS ومفتاح المسؤول، ولذلك لا تكون الآلة المعزولة جزءًا من مثبّت Windows. ولم تتحقق PromptQuorum من إمكانية تشغيل sandbox-mcp على حاسوب Windows نفسه.',
          'السياسة الوحيدة التي يربطها الموقع هي «Terms of Service & Privacy Policy» الخاصة بالشركة على [tecadrise.ai/terms](https://tecadrise.ai/terms) وتاريخ عنوانها «January 2025»، وفيها قسم منفصل لإضافة Chrome مؤرخ في مارس 2026. ولم تعثر PromptQuorum فيها على أي قسم عن TecAdRiseBot في 22 ديسمبر 2026، فهي لا تصف تدفق بيانات التطبيق. وتسمّي TecAdRise في Wysoka ببولندا مزوّدًا ومتحكمًا، وتخضع الشروط للقانون البولندي، وتحيل الشكاوى إلى هيئة حماية البيانات البولندية (UODO).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الشيفرة مفتوحة، فيمكن لأي شخص فحص ما يرسله التطبيق، لكن PromptQuorum لم تدقق الشيفرة ولا حركة الشبكة. لا توجّه الوكلاء إلى ملفات سرية ما لم تكن شروط مزوّد النماذج الذي تختاره مقبولة لذلك المحتوى.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من الجهة المطوّرة',
        content: [
          'أرسلت TecAdRise، الشركة التي تقف وراء TecAdRiseBot، إلى PromptQuorum الإفادتين أدناه في 28 أكتوبر 2026 مع روابط المنتج وGitHub والفيديو التوضيحي. وكان التطبيق حينها بلا مثبّت وله مسار نموذج واحد هو Cursor SDK؛ أما README الذي قُرئ في 22 ديسمبر 2026 فيصف مثبّتًا وإعدادات للمفتاح الخاص، ولم تسأل PromptQuorum المطوّر عما إذا كانت الإفادتان ما زالتا صحيحتين بالكامل. هذه كلمات المطوّر نفسه لا تقييمًا مستقلًا من PromptQuorum، ولم تتحقق PromptQuorum من مقارنة المطوّر مع أدوات أخرى. وقد راجعت جهة الاتصال، التي توقّع باسم Chris، نسخة هذه الصفحة المؤرخة في 28 أكتوبر 2026 وكتبت أنها تبدو لها دقيقة ومنصفة في وصف المنتج؛ ولم يراجع المطوّر هذا النص المحدّث.',
          '**لماذا بنيناه.** «بنينا TecAdRise Bot لأننا احتجنا إلى غلاف سطح مكتب محلي متعدد الوكلاء على Windows نملكه من البداية إلى النهاية: وكلاء منفصلون لكلٍّ منهم نماذجه وتعليماته ومساحات عمله وروتيناته المجدولة وأدواته، دون حبس سير العمل داخل واجهة دردشة مستضافة. كانت الخيارات القائمة إما سحابية فقط، أو بوكيل واحد، أو مغلقة. TecAdRise Bot تطبيق Electron مجاني ومفتوح المصدر على غرار Grok Bot، يعمل بواسطة Cursor TypeScript SDK، فتعمل الوكلاء على الجهاز مع المهارات وأدوات MCP والرسائل بين الروبوتات وواجهة تحكم محلية على localhost. نستخدمه بأنفسنا في التواصل الصادر والبحث والعمليات، ونشرناه ليتمكن الآخرون من تشغيل النمط نفسه.»',
          '**حول نماذج LLM المحلية وCursor.** «اليوم يتحدث غلاف الدردشة إلى النماذج عبر Cursor SDK (وعبر توجيه النماذج لدى Cursor). لم نربطه بعد بمنظومة LLM محلية تعمل دون اتصال بالكامل لأعمال البرمجة بالوكلاء. ربط النماذج المحلية / مفتوحة الأوزان حين تصبح جودتها كافية للبرمجة متعددة الوكلاء واستخدام الأدوات مدرج في خارطة الطريق؛ والمنتج يعمل بالفعل كتطبيق سطح مكتب محلي على Windows بمساحات عمل ومهارات وأدوات محلية. وعندما يصل مسار النماذج المحلية هذا سنكون أنسب لصفحة مخصصة للنماذج المحلية بحتة؛ وإلى ذلك الحين فالتوصيف الصادق هو: غلاف سطح مكتب محلي متعدد الوكلاء + Cursor SDK، وليس استدلالًا يعمل دون اتصال بالكامل.»',
        ],
        note: '— Chris، TecAdRise، الجهة المطوّرة لتطبيق TecAdRiseBot',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: 'المنافسون والبدائل',
        content: '**TecAdRiseBot أحد أدوات الوكلاء المستقلين في الدليل؛ وأقرب المقارنات هي تطبيقات وكلاء أخرى تحتفظ بالذاكرة وتنفذ الأدوات على حاسوبك.**',
        itemHeadings: true,
        columns: ['الأداة', 'معروفة بـ'],
        rows: [
          { 'الأداة': '[Hermes Agent](/ar/power-local-llm/hermes-agent-review)', 'معروفة بـ': 'وكيل شخصي بسطر الأوامر برخصة MIT وذاكرة دائمة، ويمكنه استهداف واجهات محلية مثل Ollama' },
          { 'الأداة': '[Agent Zero](/ar/power-local-llm/agent-zero-review)', 'معروفة بـ': 'وكيل مستقل برخصة MIT يبرمج، يُستخدم عبر واجهة ويب على Mac أو Windows أو Linux' },
          { 'الأداة': '[OpenMausBot](/ar/power-local-llm/openmausbot-review)', 'معروفة بـ': 'تطبيق دردشة مفتوح المصدر لسطح المكتب يشغّل فريق بوتات على وكلاء Claude أو Codex أو Grok، مع نماذج محلية اختيارية' },
          { 'الأداة': '[Atomic Bot](/ar/power-local-llm/atomic-bot-review)', 'معروفة بـ': 'تطبيق سطح مكتب وجوال بمثبّت يضم حزمة وكلاء OpenClaw، بوضع محلي أو سحابي مدفوع' },
          { 'الأداة': '[Multica](/ar/power-local-llm/multica-review)', 'معروفة بـ': 'مساحة عمل ذاتية الاستضافة لإسناد عمل وكلاء البرمجة مثل Claude Code وCursor ومراجعته' },
        ],
        note: 'تعكس هذه القائمة أدوات من الشريحة نفسها في الدليل، وليست ترتيبًا من PromptQuorum. والفرق الرئيسي عن الأدوات الثلاث الأولى هو مصدر النموذج: فهي توثّق واجهات محلية أو خيار نماذج محلية، بينما لا يوثّق TecAdRiseBot سوى مسارات مستضافة. ويسرد دليل طرف ثالث لبدائل Grok Bot هو [OpenAlternative](https://openalternative.co/alternatives/grok-bot)، قُرئ في 22 ديسمبر 2026، تطبيقات وكلاء مفتوحة المصدر أخرى لسطح المكتب، ويصف بعضها اتصالات بـ Ollama أو LM Studio؛ ولم تتحقق PromptQuorum من هذه الادعاءات. والكتالوج الكامل في [دليل برمجيات LLM المحلية](/ar/directory).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Windows الذين يقبلون النماذج المستضافة** ويريدون عدة وكلاء مجدولين بذاكرة في تطبيق بمثبّت.',
          '**المطورون الذين يستخدمون Cursor SDK أو مزوّدًا متوافقًا مع OpenAI** ويريدون سطح مكتب برخصة MIT حوله.',
          '**الهواة الذين يحبون الشيفرة المفتوحة.** فالتعليمات وMCP والذاكرة ملفات عادية، والرخصة MIT.',
          '**من يريد تشغيل الوكلاء في عزل** ويستطيع تشغيل مضيف Linux مع KVM من أجل العزل الاختياري بآلة microVM.',
          '**من يقارن بيئات الوكلاء** ويقبل مشروعًا بإصدار 0.1.x من جهة مطوّرة صغيرة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم تتمكن PromptQuorum من تأكيده',
        items: [
          '**الجودة عند الاستخدام.** لم تشغّل PromptQuorum التطبيق؛ ولذلك لم تُختبر الاستقرار وسلوك الوكلاء والمجدول وسير العمل والعزل.',
          '**معالجة البيانات لدى مزوّد النماذج.** لم تُفحص شروط الاحتفاظ والتدريب لحركة SDK أو BYOK؛ ولا تغطيها صفحة سياسة التطبيق.',
          '**الاستخدام دون اتصال أو بنموذج محلي.** لا يوثّق README سوى مسارات مستضافة؛ وقال المطوّر في 28 أكتوبر 2026 إن النماذج المحلية أو مفتوحة الأوزان على خارطة الطريق دون موعد، ولم تسأل PromptQuorum مجددًا.',
          '**أي الصفحات هي الأحدث.** ما زالت صفحة المنتج التي قُرئت في 22 ديسمبر 2026 تصف لوحة تحكم بلا مصادقة ومسار نماذج عبر Cursor فقط وخادمي Playwright وAgentMail مضمّنين، بينما يصف README وسجل التغييرات وملف MCP الافتراضي الفارغ في المستودع رموز Bearer والمفتاح الخاص والموصّلات؛ وقد اتبعت PromptQuorum المستودع ولم تسأل المطوّر.',
          '**الثقة بالمثبّت.** بحسب README يُنشر المثبّت المستضاف من جهاز خاص؛ وقد قارنت PromptQuorum قيمة SHA-256 لكنها لم تفحص توقيع الشيفرة ولا سلوك Windows SmartScreen.',
          '**خلفية المطوّر.** توقّع جهة الاتصال باسم Chris فقط دون اسم عائلة أو منصب، ولذلك يبقى القائمون على المشروع مجهولين إلى حد كبير؛ ولم تُؤكَّد التزامات الدعم وخارطة الطريق بما يتجاوز إفادات قسم «كلمة الجهة المطوّرة».',
          `**قصر السجل.** عمر المستودع ثلاثة أشهر، وكان يعرض ${st.ar('tecadrisebot')} من نجوم GitHub ولا مشكلات مفتوحة في 22 ديسمبر 2026، وتكرر قوائم الأدلة التي قُرئت في اليوم نفسه (AI Agent Index وAIToolsRecap وAI Era) وصف المطوّر دون تجربة عملية.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يستطيع TecAdRiseBot استخدام Ollama أو نموذج محلي آخر؟',
            a: 'يوثّق README مسار Cursor SDK وإعدادات جاهزة مستضافة للمفتاح الخاص (Hugging Face وOpenRouter وOpenAI وClaude وNVIDIA NIM) وإعدادًا مخصصًا، ولا يوثّق أي خادم نموذج محلي. وقال المطوّر في 28 أكتوبر 2026 إن النماذج المحلية على خارطة الطريق.',
          },
          {
            q: 'هل له مثبّت؟',
            a: 'نعم. يصف README وبيانات المثبّت مثبّت Windows بنسخة 64 بت، الإصدار 0.1.16 المؤرخ في 17 ديسمبر 2026. ويقول README إن المثبّت المستضاف يُنشر من جهاز خاص؛ والشيفرة المصدرية على GitHub.',
          },
          {
            q: 'أي مفتاح يحتاج؟',
            a: 'إما مفتاح API من Cursor يُنشأ من لوحة Cursor، أو مفتاح من أحد مزوّدي BYOK المستضافين. والمزوّد هو من يحاسب على الاستخدام؛ أما جدول الاستخدام في التطبيق فسجل محلي للرموز لا فاتورة.',
          },
          {
            q: 'ما هو 127.0.0.1:8787؟',
            a: 'هو واجهة التحكم المحلية. بحسب وثائق المستودع تستمع على 127.0.0.1 فقط، ومنذ الإصدار 0.1.13 تتطلب رمز Bearer حسب الدور لكل استدعاء عدا فحص الصحة. وما زالت صفحة المنتج تقول «no auth».',
          },
          {
            q: 'هل يستمر العمل عند إغلاق الحاسوب المحمول؟',
            a: 'لا. بحسب صفحة المقارنة لدى المطوّر لا تُشغَّل الروتينات إلا والتطبيق مفتوح؛ وليس للمشروع جهاز مستضاف يعمل دائمًا.',
          },
          {
            q: 'هل له صلة بـ Cursor أو xAI؟',
            a: 'تذكر صفحة المنتج أنه مستقل وليس منتجًا رسميًا من Grok أو xAI أو Cursor. لكنه يعتمد على SDK العام من Cursor الذي تقع وثائقه الآن على [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)، وعلى مفتاح لخدمة نموذج مستضافة.',
          },
          {
            q: 'هل ستصدر نسخة لـ Mac أو Linux؟',
            a: 'تذكر صفحة المقارنة أن Mac «later» دون موعد؛ ولا تُذكر نسخة Linux للتطبيق. اعتبر كليهما غير معلنين.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'TecAdRiseBot سطح مكتب لنظام Windows برخصة MIT لتشغيل وكلاء ذكاء اصطناعي مجدولين وبذاكرة. ومنذ الإصدار 0.1.16 (17 ديسمبر 2026) يأتي بمثبّت ويضيف سير عمل على مراحل وعزلًا اختياريًا بآلة microVM وواجهة محلية محمية برموز Bearer. وفي المقابل هو مشروع بإصدار 0.1.x من جهة مطوّرة صغيرة، ومسارات النماذج الموثّقة فيه خدمات مستضافة، وليست له سياسة خصوصية خاصة بالتطبيق. يناسب من يقبل النماذج المستضافة ويريد سطح مكتب متعدد الوكلاء قابلًا للفحص؛ أما من يحتاج إلى نموذج على جهازه فعليه أن يبدأ بـ [Hermes Agent](/ar/power-local-llm/hermes-agent-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review) أو [OpenMausBot](/ar/power-local-llm/openmausbot-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة منتج TecAdRiseBot](https://tecadrise.ai/products/tecadrisebot) — الميزات والمتطلبات والمنصات وإفادة الاستقلالية، قُرئت في 22 ديسمبر 2026.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — مقارنة الجهة المطوّرة نفسها، وفيها «Mac later» وروتينات لا تعمل إلا والتطبيق مفتوح، قُرئت في 22 ديسمبر 2026؛ ولم تتحقق PromptQuorum من ادعاءاتها عن Grok Bot.',
          '[TecAdRiseBot على GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) — README وCHANGELOG وpackage.json (الإصدار 0.1.16) ورخصة MIT وبيانات الإصدارات والوسوم وdocs/control-plane.md وARCHITECTURE.md، قُرئت في 22 ديسمبر 2026 عبر GitHub API والملفات الخام.',
          '[بيانات المثبّت (latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — الإصدار 0.1.16 ووقت النشر في 17 ديسمبر 2026 وقيمة SHA-256، قُرئت في 22 ديسمبر 2026.',
          '[sandbox-mcp على GitHub](https://github.com/tecadrise-ai/sandbox-mcp) — خادم العزل المنفصل لدى الجهة المطوّرة (MIT)، قُرئ في 22 ديسمبر 2026.',
          '[وثائق Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) — الاستدلال ومفاتيح API والفوترة؛ وكان عنوان Cursor القديم يحوّل إليها في 22 ديسمبر 2026.',
          '[شروط TecAdRise وسياسة الخصوصية](https://tecadrise.ai/terms) — سياسة الشركة وتاريخ عنوانها «January 2025»، قُرئت في 22 ديسمبر 2026.',
          'إفادات الجهة المطوّرة ومراجعتها للصفحة (Chris، TecAdRise) المرسلة إلى PromptQuorum في 28 أكتوبر 2026 — الاقتباسان «لماذا بنيناه» و«حول نماذج LLM المحلية وCursor» وروابط المنتج وGitHub والفيديو التوضيحي وموافقة المطوّر على نسخة هذه الصفحة المؤرخة في 28 أكتوبر 2026؛ دون تحقق مستقل.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل شخصي بذاكرة دائمة يمكنه استخدام نماذج محلية.',
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بسيط يبرمج.',
          '[مراجعة OpenMausBot](/ar/power-local-llm/openmausbot-review) — تطبيق سطح مكتب يشغّل بوتات على وكلاء Claude أو Codex أو Grok، مع نماذج محلية اختيارية.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — كل تطبيقات هذه الشريحة جنبًا إلى جنب.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-zh.webp',
    title: 'TecAdRiseBot 评测：搭配 Cursor 或自带密钥的免费 Windows 智能体桌面应用',
    seoTitle: 'TecAdRiseBot 评测：Windows 智能体桌面应用',
    intro:
      'TecAdRiseBot 是一款免费的 Windows 桌面应用，采用 MIT 许可证，可运行多个具名 AI 智能体，每个智能体都有自己的模型、记忆、MCP 服务器、技能和计划任务。它由商务地址在波兰的 TecAdRise 开发，代码仓库创建于 2026 年 9 月 19 日。本评测依据于 2026 年 12 月 22 日读取的代码仓库、安装程序元数据、产品页面和 SDK 文档；0.1.16 版于 2026 年 12 月 17 日发布。',
    metaDescription:
      'TecAdRiseBot 评测：MIT 许可的免费 Windows 多智能体桌面应用，带安装程序，可用 Cursor SDK 或自带密钥的模型，本地控制 API 采用 Bearer 令牌保护。',
    twitterDescription:
      'TecAdRiseBot 评测：面向具名 AI 智能体的免费开源 Windows 桌面应用。0.1.16 版带安装程序，但文档记载的模型路径都是托管服务。隐私、沙箱，以及 PromptQuorum 未能确认的内容。',
    audience:
      '想在一个桌面应用里运行多个定时 AI 智能体的 Windows 用户和开发者，他们需要了解哪些内容留在电脑上、哪些会发往托管模型服务，以及设置需要什么。',
    readTime: '阅读约 10 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TecAdRiseBot 评测',
    targetKeywords: [
      'TecAdRiseBot 评测',
      'Grok Bot 开源替代',
      'TecAdRiseBot Cursor SDK BYOK',
      'Windows 多智能体桌面应用',
      'TecAdRiseBot control plane 8787',
      'Windows 定时 AI 智能体',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot 是一款免费、采用 MIT 许可证的 Windows 桌面应用，用于运行带有记忆、MCP 工具和计划任务的具名 AI 智能体；0.1.16 版（2026 年 12 月 17 日）带有安装程序，但文档记载的模型路径都是托管服务、Cursor API 密钥或自带的服务商密钥。**',
    quickAnswerTop: {
      zh: {
        question: 'TecAdRiseBot 是本地大模型应用吗?',
        answer:
          '并不是在你自己的硬件上运行模型：README 只记载了托管路径、Cursor SDK 和面向自带密钥的托管预设，因此在这些路径上，提示词和上下文在每一轮都会离开电脑；README 没有记载本地模型服务器。留在本地的是应用本身、智能体设置、记忆笔记、工作区、聊天数据库和计划任务。',
        bullets: [
          '可从[产品页面](https://tecadrise.ai/products/tecadrisebot)获取 Windows 安装程序，或从 [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot) 获取源代码；0.1.16 版于 2026 年 12 月 17 日发布。',
          '仅支持 64 位 Windows 10 和 11；开发方的对比页把 Mac 标为 "later"，未提及 Linux 版。',
          '需要 Cursor API 密钥或托管服务商的密钥；使用费由该服务商收取，而不是由免费应用收取。',
          '自 0.1.13 版（2026 年 12 月 12 日）起，127.0.0.1:8787 上的本地控制 API 需要 Bearer 令牌；产品页面仍称其无需认证。',
          '可通过独立的 sandbox-mcp 服务器为每个智能体启用可选的 microVM 沙箱，其前提条件为带 KVM 的 Linux。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'TecAdRiseBot 是什么', anchor: 'what-is-tecadrisebot' },
      { label: '在哪里获取', anchor: 'get-it' },
      { label: '价格', anchor: 'pricing' },
      { label: '入门', anchor: 'getting-started' },
      { label: 'README 列出的功能', anchor: 'key-features' },
      { label: '哪些在本地运行，哪些发往托管服务', anchor: 'privacy' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '竞品与替代品', anchor: 'tecadrisebot-competitors' },
      { label: '适合谁', anchor: 'who-should-use' },
      { label: 'PromptQuorum 未能确认的内容', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot 是一款免费开源的 Windows 桌面应用，可运行多个带记忆、MCP 和计划任务的具名 AI 智能体，模型通过 Cursor 密钥或你自己的服务商密钥托管运行，而不是运行在你的电脑上。',
          },
          {
            type: 'plain-terms',
            text: '你下载安装程序、粘贴密钥，然后与能记住信息、调用工具并按计划执行的智能体对话；模型本身运行在服务商的服务器上。',
          },
        ],
        items: [
          '开发方：TecAdRise，其条款页面列出了位于波兰的商务地址；联系人署名为 Chris，没有姓氏或职务。',
          '上游最近一次更新：2026 年 12 月 17 日的 0.1.16 版（GitHub 标签 v0.1.16 和安装程序元数据），因此不适用项目停更警告。',
          `历史：自 2026 年 9 月 19 日创建仓库以来，有 v0.1.3 到 v0.1.16 的版本标签；截至 2026 年 12 月 22 日，GitHub 星标 ${st.zh('tecadrisebot')} 个，未解决的 issue 为 0 个。`,
          '许可证：MIT，因此可以阅读、复刻并重新构建全部源代码。',
          '语言：README 和产品页面为英文，网站有波兰语版；2026 年 12 月 22 日，PromptQuorum 未找到关于中文、日语、韩语或德语界面的说明。',
          '独立性：产品页面称它是独立软件，不是 Grok 或 xAI 的官方产品，也与作为产品的 Grok、xAI 或 Cursor 没有关联。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据 GitHub 仓库（README、更新日志、package.json、GitHub API 的发布和标签数据）、安装程序元数据、[tecadrise.ai](https://tecadrise.ai) 的产品页、对比页和条款页，以及 SDK 文档（均于 2026 年 12 月 22 日读取），还有开发方于 2026 年 10 月 28 日发来的说明。PromptQuorum 没有运行该应用，只是把下载的安装程序的 SHA-256 与安装程序元数据中的值做了比对。开发方审阅了本页 2026 年 10 月 28 日的版本，没有审阅这份更新后的文本。',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'TecAdRiseBot 是什么',
        content: [
          '**TecAdRiseBot 是面向 AI 智能体的桌面控制台：每个智能体都是一个具名配置，有自己的模型、名为 Soul 的持久指令块、MCP 服务器、工作文件夹和计划任务。** 据 README，智能体还可以运行分步工作流：由 Runner 智能体执行每一步，应用运行严格检查，再由 Owner 智能体审阅结果。技术栈为 Electron、React 和 TypeScript，使用 Cursor 的 TypeScript SDK 或自带密钥路径，仓库把它定位为 Grok Bot 的免费开源替代品。',
          '开发方是 TecAdRise，产品页面列出了波兰的商务地址和注册编号；仓库作者为 "TecAdRise",LICENSE 写有 "© 2026 TecAdRise"。网站没有点出任何创始人。产品页面称该应用是独立软件，不是 Grok 或 xAI 的官方产品。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '在哪里获取',
        content: [
          '**TecAdRiseBot 以 64 位 Windows 安装程序的形式在开发方网站提供，源代码在 GitHub 上；从源代码构建需要终端和 Node.js。** GitHub Releases 只把版本标签中的两个列为发布（v0.1.14 和 v0.1.15），安装程序本身托管在 [tecadrise.ai](https://tecadrise.ai)。',
        ],
        columns: ['项目', '获取位置'],
        rows: [
          { '项目': 'Windows 安装程序', '获取位置': '[tecadrise.ai 产品页](https://tecadrise.ai/products/tecadrisebot)（约 105 MB）' },
          { '项目': '源码与文档', '获取位置': '[GitHub 仓库](https://github.com/tecadrise-ai/TecAdRiseBot)（MIT;README、更新日志）' },
          { '项目': '版本元数据', '获取位置': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json)（0.1.16，含 SHA-256）' },
          { '项目': '隐私', '获取位置': '[tecadrise.ai/terms](https://tecadrise.ai/terms)（公司通用，非应用专属）' },
          { '项目': '系统要求', '获取位置': 'Windows 10/11;Cursor 或服务商 API 密钥' },
        ],
        note: '据安装程序元数据，0.1.16 版于 2026 年 12 月 17 日发布，这是找到的上游最近一次更新，因此不显示停更警告。README 说托管的 Setup.exe "从一台私人机器发布";PromptQuorum 于 2026 年 12 月 22 日下载了该文件，其 SHA-256 与 latest.json 中的值一致，但没有运行它，也没有检查代码签名。从源代码构建需要 Node.js 22.13 或更高版本以及 npm 10 或更高版本。',
      },
      pricing: {
        id: 'pricing',
        title: '价格',
        content: [
          '**应用免费并采用 MIT 许可证；费用来自背后的模型用量，由密钥所属服务商收取。** SDK 文档称，SDK 运行适用与 IDE 和 Cloud Agents 运行相同的定价、请求池和 Privacy Mode 规则（原文为 "the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents"），用户的 API 密钥按该用户的套餐计费。使用自带密钥的智能体时，由你选择的服务商对密钥计费。',
        ],
        columns: ['项目', '费用'],
        rows: [
          { '项目': 'TecAdRiseBot 应用', '费用': '免费（MIT）' },
          { '项目': 'Cursor SDK 运行', '费用': '按密钥所属套餐计费' },
          { '项目': '自带密钥运行', '费用': '由你的服务商计费' },
          { '项目': '应用内用量表', '费用': '本地令牌记录，不是账单' },
        ],
        note: 'PromptQuorum 未能读取 Cursor 当前的套餐价格：2026 年 12 月 22 日，[cursor.com/pricing](https://cursor.com/pricing) 会重定向到 [grok.com/pricing](https://grok.com/pricing)，而该页面没有提到 Cursor。启动定时智能体之前请先查看自己的用量面板，因为例行任务可能在无人看管时发出大量请求。grok.com 于 2026 年 11 月 30 日宣布 Cursor 现名 Grok Build（[公告](https://grok.com/news/cursor-is-now-grok-build)）；TecAdRiseBot 的 README 和更新日志仍沿用 Cursor 这一名称。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '入门',
        content: [
          '**以下步骤依据 README;PromptQuorum 没有执行过。**',
        ],
        numberedItems: [
          {
            title: '下载安装程序',
            whyItMatters: 'README 的安装路径是产品页面上适用于 Windows 10 或 11 的 64 位安装程序；启动时，应用会到 [tecadrise.ai](https://tecadrise.ai) 检查是否有更新的安装程序。',
          },
          {
            title: '添加密钥',
            whyItMatters: '打开 Settings，再打开 API Keys，保存在 Cursor 控制台创建的 Cursor API 密钥；或打开 Settings，再打开 BYOK，添加服务商和密钥，并把智能体运行时设为 BYOK。密钥保存在 Electron safeStorage 中，而不是聊天数据库里。',
          },
          {
            title: '选择模型并创建智能体',
            whyItMatters: '模型来自 Cursor 目录或 BYOK 服务商；每个智能体有自己的模型、Soul、工作区，以及可选的 MCP 服务器。',
          },
          {
            title: '发送消息、添加例行任务或定义工作流',
            whyItMatters: '据开发方的对比页，例行任务只在桌面应用打开时触发；合上笔记本电脑就不会有计划执行。',
          },
          {
            title: '可选：从源代码运行',
            whyItMatters: 'README 给出 git clone、npm install 和 npm run dev，要求 Node.js 22.13 或更高版本以及 npm 10 或更高版本。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'README 列出的功能',
        content: [
          '**下列每一项都来自于 2026 年 12 月 22 日读取的 README 或更新日志。**',
        ],
        items: [
          '**多智能体侧边栏。** 带颜色的具名智能体、搜索、拖放排序、带停止按钮的流式聊天和未读指示。',
          '**分步工作流。** Runner 智能体执行每一步，应用运行严格检查，Owner 智能体审阅、驳回或修正结果后才会开启下一步，每一步有最大重试次数。',
          '**三级记忆。** 短期笔记（近期聊天加 memory.md）、每个智能体的私有 wiki 和整个应用共享的 wiki，通过记忆工具访问。',
          '**Control Plane MCP。** 一个本地 MCP 端点，按角色（external、owner、runner、run）使用 Bearer 令牌；另有全局和按智能体的 JSON MCP，以及 GitHub、Zoho Mail、AgentMail 等连接器和可操控你自己的 Chrome 或 Brave 的 Playwright 扩展。',
          '**内置浏览器。** 每个智能体一个浏览器视图，用于网页应用和本地 HTML 仪表板。',
          '**microVM 沙箱。** 通过独立的 sandbox-mcp 服务器为每个智能体启用可选的 Cloud Hypervisor microVM；启用 Sandbox 后，本地 Windows shell 和文件工具会被禁用。',
          '**调度器。** 循环、间隔、每日、每周、一次性和 cron 例行任务，支持暂停、恢复和立即运行，某一步需要你处理时会弹出 Windows toast 通知。',
          '**可观测性。** 每一轮的实时计时器、每个智能体的本地令牌表，以及保留 30 天的已脱敏 JSONL 追踪。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '哪些在本地运行，哪些发往托管服务',
        content: [
          '**SDK 文档称，无论本地模式还是云端模式，所有推理都经过托管模型；因此 TecAdRiseBot 网站所说的 "runs locally" 指的是应用及其文件，而不是模型。** 该页面现在位于 [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)，标题为 "Grok Build TypeScript SDK"（2026 年 12 月 22 日 [cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript) 会重定向到这里），其中写道 "All inference goes through Grok Build\'s hosted models in both modes"；包名和变量名仍保留 Cursor 的名称，例如 CURSOR_API_KEY。使用自带密钥的智能体时，提示词会发往你登记密钥的服务商：README 列出了 Hugging Face、OpenRouter、OpenAI、Claude 和 NVIDIA NIM 的预设，更新日志在 0.1.7 版（2026 年 12 月 3 日）新增了自定义服务商预设。README 没有记载任何本地模型服务器，PromptQuorum 也没有测试自定义预设能否指向本地服务器。',
          '据 README，聊天数据库、智能体配置、记忆、工作区和令牌表留在电脑上。API 密钥、沙箱令牌和控制平面令牌保存在由 Electron safeStorage 加密的 secrets.bin 中，0.1.8 版更新日志称，若系统加密不可用，该文件不会以明文写入。据 README，应用启动时会联系 [tecadrise.ai](https://tecadrise.ai) 读取 latest.json，查找更新的安装程序。',
          '控制 API 监听 127.0.0.1 的 8787 端口。据仓库的 docs/control-plane.md，自 0.1.13 版（2026 年 12 月 12 日）起，除健康探测外的每次调用都需要按角色划分的 Bearer 令牌，并通过 Host 和 Origin 检查；2026 年 12 月 22 日读取的产品页面仍写着 "no auth"，与仓库不一致。0.1.16 版更新日志还列出了涉及令牌、图像处理和重定向的其他安全修复。',
          '智能体可以在电脑上执行操作。README 和文档描述了未启用 Sandbox 的智能体可使用本地 shell 和文件工具；ARCHITECTURE.md 要求智能体只写入自己的工作区，这是对智能体的指示，而不是 PromptQuorum 能够确认的技术限制。可选沙箱通过 sandbox-mcp（MIT，仓库创建于 2026 年 12 月 6 日）在 microVM 中执行命令；其 README 的前提条件是带 KVM 的 Linux，应用通过服务器地址、TLS 指纹和管理密钥连接，所以 microVM 不包含在 Windows 安装程序中。PromptQuorum 没有核实 sandbox-mcp 能否在同一台 Windows 电脑上运行。',
          '网站链接的唯一政策是 [tecadrise.ai/terms](https://tecadrise.ai/terms) 上的公司 "Terms of Service & Privacy Policy"，标题日期为 "January 2025"，另有一节专门针对日期为 2026 年 3 月的 Chrome 扩展。2026 年 12 月 22 日，PromptQuorum 没有在其中找到关于 TecAdRiseBot 的章节，所以它并未描述该应用的数据流向。它把位于波兰 Wysoka 的 TecAdRise 列为服务提供方和数据控制方，条款适用波兰法律，并把投诉指向波兰数据保护机构（UODO）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '代码是开放的，任何人都可以检查应用发送了什么，但 PromptQuorum 没有审计代码或网络流量。除非你所选模型服务商的条款可以接受这些内容，否则不要让智能体处理机密文件。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'TecAdRiseBot 背后的公司 TecAdRise 于 2026 年 10 月 28 日向 PromptQuorum 发来下面两段说明，并附上产品、GitHub 和演示视频的链接。当时应用没有安装程序，模型路径只有 Cursor SDK 一条；2026 年 12 月 22 日读取的 README 描述了安装程序和自带密钥预设，PromptQuorum 没有向开发方询问这两段说明是否仍然完全适用。这是开发方自己的话，不是 PromptQuorum 的独立评估，PromptQuorum 也没有核实开发方与其他工具的对比。署名为 Chris 的联系人审阅了本页 2026 年 10 月 28 日的版本，并写道他认为其对产品的描述准确、公允；开发方没有审阅这份更新后的文本。',
          '**我们为什么做它。** “我们开发 TecAdRise Bot，是因为我们需要一个可以从头到尾完全自主掌控的 Windows 本地多智能体桌面外壳：各个智能体有各自的模型、指令、工作区、定时任务和工具，而不是把工作流锁死在托管的聊天界面里。现有的选择要么只有云端，要么只支持单智能体，要么是闭源的。TecAdRise Bot 是一款免费开源、Grok Bot 风格的 Electron 应用，由 Cursor TypeScript SDK 驱动，因此智能体在本机运行，并带有技能、MCP/工具、智能体之间的消息，以及一个 localhost 控制平面。我们自己也用它来做外联、研究和运维，并把它发布出来，让别人也能采用同样的做法。”',
          '**关于本地大模型与 Cursor。** “目前，聊天外壳通过 Cursor SDK（以及 Cursor 的模型路由）与模型对话。我们还没有接入可完全离线运行的本地大模型方案来完成智能体编程工作。当质量强到足以胜任多智能体编程和工具调用时，接入本地/开放权重模型已列入路线图；产品本身已经是一款带有本地工作区、技能和工具的本地 Windows 桌面应用。等本地模型这条路径落地后，我们会更适合出现在纯本地大模型页面上；在那之前，诚实的定位是本地桌面多智能体外壳 + Cursor SDK，而不是完全离线推理。”',
        ],
        note: '— Chris，TecAdRise，TecAdRiseBot 的开发方',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: '竞品与替代品',
        content: '**TecAdRiseBot 是目录中自主智能体工具之一；最接近的对比对象，是其他保留记忆并在你自己的电脑上执行工具的智能体应用。**',
        itemHeadings: true,
        columns: ['工具', '特点'],
        rows: [
          { '工具': '[Hermes Agent](/zh/power-local-llm/hermes-agent-review)', '特点': 'MIT 许可的命令行个人智能体，有持久记忆，可指向 Ollama 等本地后端' },
          { '工具': '[Agent Zero](/zh/power-local-llm/agent-zero-review)', '特点': 'MIT 许可、能写代码的自主智能体，在 Mac、Windows 或 Linux 上通过网页界面使用' },
          { '工具': '[OpenMausBot](/zh/power-local-llm/openmausbot-review)', '特点': '开源桌面聊天应用，在 Claude、Codex 或 Grok 智能体上运行机器人团队，可选本地模型' },
          { '工具': '[Atomic Bot](/zh/power-local-llm/atomic-bot-review)', '特点': '带安装程序的桌面和移动应用，打包 OpenClaw 智能体栈，本地或付费云端模式' },
          { '工具': '[Multica](/zh/power-local-llm/multica-review)', '特点': '自托管工作区，用于分配并审阅 Claude Code、Cursor 等编码智能体的工作' },
        ],
        note: '此列表反映目录中同一细分领域的工具，不是 PromptQuorum 的排名。与前三者的主要区别在于模型来源：它们记载了本地后端或本地模型选项，而 TecAdRiseBot 记载的只有托管路径。于 2026 年 12 月 22 日读取的第三方 Grok Bot 替代品目录 [OpenAlternative](https://openalternative.co/alternatives/grok-bot) 列出了其他开源桌面智能体应用，其中一些描述了与 Ollama 或 LM Studio 的连接；PromptQuorum 没有核实这些说法。完整目录见[本地大模型软件目录](/zh/directory)。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**接受托管模型的 Windows 用户。** 想在带安装程序的应用中使用多个带记忆的定时智能体。',
          '**已在使用 Cursor SDK 或兼容 OpenAI 的服务商的开发者。** 想要一个围绕它的 MIT 许可桌面应用。',
          '**喜欢开放代码的爱好者。** 提示词、MCP 和记忆都是普通文件，许可证为 MIT。',
          '**想隔离运行智能体的读者。** 可以为可选的 microVM 沙箱运行带 KVM 的 Linux 主机。',
          '**正在比较智能体环境的读者。** 能接受小型开发方的 0.1.x 项目。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum 未能确认的内容',
        items: [
          '**实际使用质量。** PromptQuorum 没有运行该应用，因此稳定性、智能体行为、调度器、工作流和沙箱都没有测试。',
          '**模型服务商侧的数据处理。** 没有审查 SDK 或 BYOK 流量的留存和训练条款；应用的政策页面也没有涵盖这些内容。',
          '**离线或本地模型使用。** README 只记载了托管路径；开发方在 2026 年 10 月 28 日表示本地或开放权重模型在路线图上，但没有时间表，PromptQuorum 之后没有再询问。',
          '**哪个页面是最新的。** 于 2026 年 12 月 22 日读取的产品页面仍描述无需认证的控制平面、仅限 Cursor 的模型路径以及自带的 Playwright 和 AgentMail 服务器，而 README、更新日志和仓库中为空的默认 MCP 文件描述的是 Bearer 令牌、自带密钥和连接器；PromptQuorum 以仓库为准，没有询问开发方。',
          '**安装程序可信度。** 据 README，托管的安装程序从一台私人机器发布；PromptQuorum 比对了 SHA-256，但没有检查代码签名或 Windows SmartScreen 的表现。',
          '**开发方背景。** 联系人只署名 Chris，没有姓氏或职务，所以项目背后的人在很大程度上不为人知；除"来自开发者"一节的说明外，支持和路线图承诺没有得到确认。',
          `**使用记录较短。** 仓库已有三个月，2026 年 12 月 22 日显示 GitHub 星标 ${st.zh('tecadrisebot')} 个、没有未解决的 issue，同日读取的目录收录页（AI Agent Index、AIToolsRecap、AI Era）只是重复开发方的描述，没有实际试用。`,
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'TecAdRiseBot 能使用 Ollama 或其他本地模型吗?',
            a: 'README 记载了 Cursor SDK 和托管的自带密钥预设（Hugging Face、OpenRouter、OpenAI、Claude、NVIDIA NIM），另有自定义预设，没有记载本地模型服务器。开发方在 2026 年 10 月 28 日表示本地模型在路线图上。',
          },
          {
            q: '有安装程序吗?',
            a: '有。README 和安装程序元数据描述了 64 位 Windows 安装程序，即 2026 年 12 月 17 日的 0.1.16 版。README 称托管的安装程序从一台私人机器发布；源代码在 GitHub 上。',
          },
          {
            q: '它需要哪种密钥?',
            a: '要么是在 Cursor 控制台创建的 Cursor API 密钥，要么是 BYOK 托管服务商之一的密钥。使用费由服务商收取；应用的用量表是本地令牌记录，不是账单。',
          },
          {
            q: '127.0.0.1:8787 是什么?',
            a: '它是本地控制 API。据仓库文档，它只监听 127.0.0.1，自 0.1.13 版起，除健康探测外的每次调用都需要按角色划分的 Bearer 令牌。产品页面仍写着 "no auth"。',
          },
          {
            q: '合上笔记本电脑后还能继续运行吗?',
            a: '不能。据开发方的对比页，例行任务只在桌面应用打开时触发；该项目没有常开的托管机器。',
          },
          {
            q: '它与 Cursor 或 xAI 有关联吗?',
            a: '产品页面称它是独立软件，不是 Grok、xAI 或 Cursor 的官方产品。但它依赖 Cursor 的公开 SDK（文档现位于 [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)）以及托管模型服务的密钥。',
          },
          {
            q: '会有 Mac 或 Linux 版吗?',
            a: '对比页把 Mac 标为 "later"，没有给出时间；应用的 Linux 版未被提及。请把两者都视为尚未发布。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'TecAdRiseBot 是一款采用 MIT 许可证的 Windows 桌面应用，用于运行带记忆的定时 AI 智能体。自 0.1.16 版（2026 年 12 月 17 日）起，它带有安装程序，并新增了分步工作流、可选的 microVM 沙箱和受 Bearer 令牌保护的本地 API。代价是，它是小型开发方的 0.1.x 项目，文档记载的模型路径都是托管服务，也没有应用专属的隐私政策。它适合接受托管模型、想要可检查的多智能体桌面应用的用户；需要在自己硬件上运行模型的读者，应先看 [Hermes Agent](/zh/power-local-llm/hermes-agent-review)、[Agent Zero](/zh/power-local-llm/agent-zero-review) 或 [OpenMausBot](/zh/power-local-llm/openmausbot-review)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[TecAdRiseBot 产品页面](https://tecadrise.ai/products/tecadrisebot) — 功能、系统要求、平台和独立性说明，于 2026 年 12 月 22 日读取。',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — 开发方自己的对比，含 "Mac later" 和仅在应用打开时运行的例行任务，于 2026 年 12 月 22 日读取；PromptQuorum 没有核实其中关于 Grok Bot 的说法。',
          '[GitHub 上的 TecAdRiseBot](https://github.com/tecadrise-ai/TecAdRiseBot) — README、CHANGELOG、package.json（0.1.16 版）、MIT 许可证、发布和标签数据、docs/control-plane.md 和 ARCHITECTURE.md，于 2026 年 12 月 22 日通过 GitHub API 和原始文件读取。',
          '[安装程序元数据（latest.json）](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — 0.1.16 版、2026 年 12 月 17 日的发布时间和 SHA-256，于 2026 年 12 月 22 日读取。',
          '[GitHub 上的 sandbox-mcp](https://github.com/tecadrise-ai/sandbox-mcp) — 开发方独立的沙箱服务器（MIT），于 2026 年 12 月 22 日读取。',
          '[Grok Build TypeScript SDK 文档](https://docs.grok.com/build/agents-window/sdk/typescript) — 推理、API 密钥和计费；2026 年 12 月 22 日旧的 Cursor 地址会重定向到这里。',
          '[TecAdRise 条款与隐私政策](https://tecadrise.ai/terms) — 标题日期为 "January 2025" 的公司政策，于 2026 年 12 月 22 日读取。',
          '开发方（Chris，TecAdRise）于 2026 年 10 月 28 日发给 PromptQuorum 的说明和对页面的审阅 — "我们为什么做它" 和 "关于本地大模型与 Cursor" 两段引文、产品、GitHub 和演示视频的链接，以及开发方对本页 2026 年 10 月 28 日版本的认可；未经独立核实。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review) — 有持久记忆、可使用本地模型的个人智能体。',
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 能写代码的极简自主智能体。',
          '[OpenMausBot 评测](/zh/power-local-llm/openmausbot-review) — 在 Claude、Codex 或 Grok 智能体上运行机器人的桌面应用，可选本地模型。',
          '[本地大模型软件目录](/zh/directory) — 并排查看该细分领域的所有应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/tecadrisebot-review-hero-ko.webp',
    title: 'TecAdRiseBot 리뷰: 무료 Windows 앱, Cursor 또는 자체 키',
    seoTitle: 'TecAdRiseBot 리뷰: Windows 에이전트 데스크톱',
    intro:
      'TecAdRiseBot은 이름을 붙인 여러 AI 에이전트를 실행하는 무료 Windows 데스크톱 앱이며 MIT 라이선스입니다. 에이전트마다 자체 모델, 메모리, MCP 서버, 스킬, 일정을 갖습니다. 사업장 주소가 폴란드에 있는 TecAdRise가 만들었고, 저장소는 2026년 9월 19일에 생성되었습니다. 이 리뷰는 2026년 12월 22일에 읽은 저장소, 설치 프로그램 메타데이터, 제품 페이지, SDK 문서를 바탕으로 하며, 0.1.16 버전은 2026년 12월 17일에 공개되었습니다.',
    metaDescription:
      'TecAdRiseBot 리뷰: 설치 프로그램이 있는 MIT 무료 Windows 멀티 에이전트 데스크톱. Cursor SDK 또는 자체 키를 쓰며 Bearer 토큰 로컬 API가 있습니다.',
    twitterDescription:
      'TecAdRiseBot 리뷰: 이름 있는 AI 에이전트를 위한 무료 오픈소스 Windows 데스크톱. 0.1.16 버전에는 설치 프로그램이 있지만 문서화된 모델 경로는 호스팅 서비스입니다. 개인정보, 샌드박스, PromptQuorum이 확인하지 못한 내용을 정리했습니다.',
    audience:
      '하나의 데스크톱 앱에서 일정에 따라 움직이는 AI 에이전트를 여러 개 실행하려는 Windows 사용자와 개발자 가운데, PC에 남는 것, 호스팅 모델 서비스로 전송되는 것, 설정에 필요한 것을 알아야 하는 분.',
    readTime: '10분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TecAdRiseBot 리뷰',
    targetKeywords: [
      'TecAdRiseBot 리뷰',
      'Grok Bot 대안 오픈소스',
      'TecAdRiseBot Cursor SDK BYOK',
      'Windows 멀티 에이전트 데스크톱',
      'TecAdRiseBot control plane 8787',
      'Windows 예약 실행 AI 에이전트',
    ],
    current_hardware_mentioned: ['Windows 10/11 PC'],
    leadAnswerBlock:
      '**TecAdRiseBot은 메모리, MCP 도구, 일정 기능이 있는 이름 붙은 AI 에이전트를 실행하는 무료 MIT 라이선스 Windows 데스크톱 앱입니다. 0.1.16 버전(2026년 12월 17일)에는 설치 프로그램이 있지만, 문서화된 모델 경로는 호스팅 서비스, Cursor API 키 또는 공급자의 자체 키입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'TecAdRiseBot은 로컬 LLM 앱입니까?',
        answer:
          '자신의 하드웨어에서 모델을 실행한다는 뜻은 아닙니다. README에는 호스팅 경로, Cursor SDK, 자체 키용 호스팅 프리셋만 문서화되어 있으므로 이 경로에서는 프롬프트와 컨텍스트가 매 턴 PC 밖으로 나가며, 로컬 모델 서버는 문서화되어 있지 않습니다. 로컬에 남는 것은 앱, 에이전트 설정, 메모리 노트, 작업 공간, 채팅 데이터베이스, 일정입니다.',
        bullets: [
          'Windows 설치 프로그램은 [제품 페이지](https://tecadrise.ai/products/tecadrisebot)에서, 소스 코드는 [GitHub](https://github.com/tecadrise-ai/TecAdRiseBot)에서 받을 수 있으며 0.1.16 버전은 2026년 12월 17일에 공개되었습니다.',
          '64비트 Windows 10과 11만 지원합니다. 개발사의 비교 페이지는 Mac을 "later"로 표시하며 Linux 버전은 언급하지 않습니다.',
          'Cursor API 키 또는 호스팅 공급자의 키가 필요하며, 사용 요금은 무료 앱이 아니라 그 공급자가 청구합니다.',
          '0.1.13 버전(2026년 12월 12일)부터 127.0.0.1:8787의 로컬 제어 API에는 Bearer 토큰이 필요하지만, 제품 페이지는 여전히 인증이 없다고 설명합니다.',
          '별도의 sandbox-mcp 서버로 에이전트마다 선택형 microVM 샌드박스를 쓸 수 있으며, 사전 조건은 KVM이 있는 Linux로 적혀 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'TecAdRiseBot이란', anchor: 'what-is-tecadrisebot' },
      { label: '구하는 방법', anchor: 'get-it' },
      { label: '가격', anchor: 'pricing' },
      { label: '시작하기', anchor: 'getting-started' },
      { label: 'README가 설명하는 기능', anchor: 'key-features' },
      { label: '로컬에서 실행되는 것과 호스팅으로 가는 것', anchor: 'privacy' },
      { label: '개발사의 말', anchor: 'from-the-maker' },
      { label: '경쟁 제품과 대안', anchor: 'tecadrisebot-competitors' },
      { label: '적합한 사용자', anchor: 'who-should-use' },
      { label: 'PromptQuorum이 확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '함께 읽을 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TecAdRiseBot은 메모리, MCP, 일정을 갖춘 이름 붙은 AI 에이전트를 여러 개 실행하는 무료 오픈소스 Windows 데스크톱이며, 모델은 PC가 아니라 Cursor 키 또는 공급자 키를 통한 호스팅 모델입니다.',
          },
          {
            type: 'plain-terms',
            text: '설치 프로그램을 내려받아 키를 붙여 넣으면, 정보를 기억하고 도구를 호출하며 일정에 따라 실행되는 에이전트와 대화할 수 있습니다. 모델 자체는 공급자의 서버에서 실행됩니다.',
          },
        ],
        items: [
          '개발사: TecAdRise이며, 약관 페이지에 폴란드 사업장 주소가 적혀 있습니다. 연락 담당자는 Chris로만 서명하며 성과 직책은 밝히지 않습니다.',
          '업스트림 마지막 업데이트: 2026년 12월 17일의 0.1.16 버전(GitHub 태그 v0.1.16과 설치 프로그램 메타데이터)이므로 프로젝트 중단 경고는 해당하지 않습니다.',
          `이력: 2026년 9월 19일 저장소 생성 이후 v0.1.3부터 v0.1.16까지 버전 태그가 있습니다. 2026년 12월 22일 기준 GitHub 스타는 ${st.ko('tecadrisebot')}개, 열린 이슈는 0건입니다.`,
          '라이선스: MIT이므로 소스 코드 전체를 읽고, 포크하고, 다시 빌드할 수 있습니다.',
          '언어: README와 제품 페이지는 영어이고 사이트에는 폴란드어 버전이 있습니다. 2026년 12월 22일에 PromptQuorum은 한국어, 일본어, 독일어 인터페이스에 대한 언급을 찾지 못했습니다.',
          '독립성: 제품 페이지는 이 앱이 Grok이나 xAI의 공식 제품이 아닌 독립 소프트웨어이며, 제품으로서의 Grok, xAI, Cursor와 제휴하지 않았다고 설명합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 GitHub 저장소(README, 변경 내역, package.json, GitHub API의 릴리스와 태그 데이터), 설치 프로그램 메타데이터, [tecadrise.ai](https://tecadrise.ai)의 제품 페이지·비교 페이지·약관 페이지, SDK 문서(모두 2026년 12월 22일 읽음)와 개발사가 2026년 10월 28일에 보낸 설명을 바탕으로 합니다. PromptQuorum은 앱을 실행하지 않았고, 내려받은 설치 프로그램의 SHA-256만 설치 프로그램 메타데이터의 값과 대조했습니다. 개발사는 이 페이지의 2026년 10월 28일 버전을 검토했으며, 이번에 갱신한 본문은 검토하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-tecadrisebot',
        title: 'TecAdRiseBot이란',
        content: [
          '**TecAdRiseBot은 AI 에이전트를 위한 데스크톱 관제 화면입니다. 각 에이전트는 자체 모델, Soul이라는 영구 지침 블록, MCP 서버, 작업 폴더, 일정을 가진 이름 있는 프로필입니다.** README에 따르면 에이전트는 단계별 워크플로도 실행할 수 있습니다. Runner 에이전트가 각 단계를 수행하고, 앱이 엄격한 검사를 돌리며, Owner 에이전트가 결과를 검토합니다. 기술 스택은 Electron, React, TypeScript이며 Cursor의 TypeScript SDK 또는 자체 키 경로를 사용합니다. 저장소는 이 앱을 Grok Bot의 무료 오픈소스 대안으로 소개합니다.',
          '개발사는 TecAdRise이며 제품 페이지에 폴란드 사업장 주소와 등록 번호가 적혀 있습니다. 저장소 작성자는 "TecAdRise"이고 LICENSE에는 "© 2026 TecAdRise"라고 되어 있습니다. 사이트에는 창업자 이름이 없습니다. 제품 페이지는 이 앱이 Grok이나 xAI의 공식 제품이 아닌 독립 소프트웨어라고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**TecAdRiseBot은 개발사 사이트의 64비트 Windows 설치 프로그램으로 배포되고 소스 코드는 GitHub에 있습니다. 소스에서 빌드하려면 터미널과 Node.js가 필요합니다.** GitHub Releases에는 버전 태그 가운데 v0.1.14와 v0.1.15 두 개만 릴리스로 올라와 있고, 설치 프로그램 자체는 [tecadrise.ai](https://tecadrise.ai)에서 호스팅됩니다.',
        ],
        columns: ['항목', '구하는 곳'],
        rows: [
          { '항목': 'Windows 설치 프로그램', '구하는 곳': '[tecadrise.ai 제품 페이지](https://tecadrise.ai/products/tecadrisebot)(약 105MB)' },
          { '항목': '소스와 문서', '구하는 곳': '[GitHub 저장소](https://github.com/tecadrise-ai/TecAdRiseBot)(MIT, README, 변경 내역)' },
          { '항목': '버전 메타데이터', '구하는 곳': '[latest.json](https://tecadrise.ai/downloads/tecadrisebot/latest.json)(0.1.16, SHA-256 포함)' },
          { '항목': '개인정보', '구하는 곳': '[tecadrise.ai/terms](https://tecadrise.ai/terms)(회사 전체 약관)' },
          { '항목': '요구 사항', '구하는 곳': 'Windows 10/11, Cursor 또는 공급자 API 키' },
        ],
        note: '설치 프로그램 메타데이터에 따르면 0.1.16 버전은 2026년 12월 17일에 공개되었으며, 이것이 확인된 업스트림 마지막 업데이트이므로 중단 경고는 표시하지 않습니다. README는 호스팅된 Setup.exe가 "비공개 머신에서 게시된다"고 밝힙니다. PromptQuorum은 2026년 12월 22일에 파일을 내려받았고 SHA-256이 latest.json의 값과 일치했지만, 실행하거나 코드 서명을 점검하지는 않았습니다. 소스에서 빌드하려면 Node.js 22.13 이상과 npm 10 이상이 필요합니다.',
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: [
          '**앱은 무료이며 MIT 라이선스입니다. 비용은 뒤에 있는 모델 사용량에서 발생하고, 키를 발급한 공급자가 청구합니다.** SDK 문서에 따르면 SDK 실행에는 IDE 및 Cloud Agents 실행과 같은 요금, 요청 풀, Privacy Mode 규칙이 적용되며(원문은 "the same pricing, request pools, and Privacy Mode rules as runs from the IDE and Cloud Agents"), 사용자의 API 키는 그 사용자의 요금제로 청구됩니다. 자체 키 에이전트에서는 선택한 공급자가 키에 요금을 청구합니다.',
        ],
        columns: ['항목', '비용'],
        rows: [
          { '항목': 'TecAdRiseBot 앱', '비용': '무료(MIT)' },
          { '항목': 'Cursor SDK 실행', '비용': '키의 요금제로 청구' },
          { '항목': '자체 키 실행', '비용': '사용하는 공급자가 청구' },
          { '항목': '앱 사용량 표', '비용': '로컬 토큰 기록, 청구서 아님' },
        ],
        note: 'PromptQuorum은 Cursor의 현재 요금제 가격을 읽지 못했습니다. 2026년 12월 22일에 [cursor.com/pricing](https://cursor.com/pricing)은 [grok.com/pricing](https://grok.com/pricing)으로 리디렉션되었고, 그 페이지에는 Cursor가 나오지 않았습니다. 예약 루틴은 사람이 보지 않는 동안 많은 요청을 보낼 수 있으므로, 에이전트를 시작하기 전에 자신의 사용량 대시보드를 확인하십시오. grok.com은 2026년 11월 30일 Cursor가 이제 Grok Build라고 발표했습니다([공지](https://grok.com/news/cursor-is-now-grok-build)). TecAdRiseBot의 README와 변경 내역은 여전히 Cursor라는 이름을 씁니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하기',
        content: [
          '**단계는 README를 따랐으며 PromptQuorum이 직접 실행한 것은 아닙니다.**',
        ],
        numberedItems: [
          {
            title: '설치 프로그램 내려받기',
            whyItMatters: 'README의 설치 경로는 제품 페이지의 Windows 10 또는 11용 64비트 설치 프로그램이며, 시작할 때 앱이 [tecadrise.ai](https://tecadrise.ai)에서 더 새로운 설치 프로그램이 있는지 확인합니다.',
          },
          {
            title: '키 추가',
            whyItMatters: 'Settings의 API Keys에서 Cursor 대시보드에서 만든 Cursor API 키를 저장하거나, Settings의 BYOK에서 공급자와 키를 추가한 뒤 에이전트 런타임을 BYOK로 설정합니다. 키는 채팅 데이터베이스가 아니라 Electron safeStorage에 저장됩니다.',
          },
          {
            title: '모델을 고르고 에이전트 만들기',
            whyItMatters: '모델은 Cursor 카탈로그 또는 BYOK 공급자에서 가져옵니다. 에이전트마다 자체 모델, Soul, 작업 공간, 선택적 MCP 서버를 가집니다.',
          },
          {
            title: '메시지를 보내고 루틴이나 워크플로 정의하기',
            whyItMatters: '개발사 비교 페이지에 따르면 루틴은 데스크톱 앱이 열려 있을 때만 실행됩니다. 노트북을 닫으면 예약 실행은 이루어지지 않습니다.',
          },
          {
            title: '선택: 소스에서 실행하기',
            whyItMatters: 'README는 git clone, npm install, npm run dev를 안내하며 Node.js 22.13 이상과 npm 10 이상을 요구합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'README가 설명하는 기능',
        content: [
          '**아래 항목은 모두 2026년 12월 22일에 읽은 README 또는 변경 내역에 근거합니다.**',
        ],
        items: [
          '**멀티 에이전트 사이드바.** 색상이 있는 이름 붙은 에이전트, 검색, 끌어서 정렬, 중지 버튼이 있는 스트리밍 채팅, 읽지 않음 표시가 있습니다.',
          '**단계별 워크플로.** Runner 에이전트가 각 단계를 수행하고, 앱이 엄격한 검사를 돌리며, Owner 에이전트가 결과를 검토해 거부하거나 고친 뒤에 다음 단계가 열립니다. 단계마다 최대 재시도 횟수가 있습니다.',
          '**3단계 메모리.** 단기 노트(최근 채팅과 memory.md), 에이전트별 비공개 위키, 앱 전체가 공유하는 위키를 메모리 도구로 이용합니다.',
          '**Control Plane MCP.** 역할별(external, owner, runner, run) Bearer 토큰을 쓰는 단일 로컬 MCP 엔드포인트와, 전역 및 에이전트별 JSON MCP, GitHub·Zoho Mail·AgentMail 같은 커넥터, 사용자의 Chrome이나 Brave를 조작하는 Playwright 확장이 있습니다.',
          '**내장 브라우저.** 웹 앱과 로컬 HTML 대시보드를 위한 에이전트별 브라우저 뷰입니다.',
          '**microVM 샌드박스.** 별도의 sandbox-mcp 서버를 통해 에이전트마다 선택형 Cloud Hypervisor microVM을 쓸 수 있으며, Sandbox를 켜면 로컬 Windows 셸과 파일 도구는 꺼집니다.',
          '**스케줄러.** 반복, 간격, 매일, 매주, 1회, cron 루틴을 일시 중지, 재개, 즉시 실행할 수 있고, 단계에서 사용자의 조치가 필요하면 Windows 토스트 알림이 뜹니다.',
          '**관측 기능.** 턴별 실시간 타이머, 에이전트별 로컬 토큰 표, 30일간 보관되는 마스킹된 JSONL 추적이 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬에서 실행되는 것과 호스팅으로 가는 것',
        content: [
          '**SDK 문서에 따르면 추론은 로컬 모드와 클라우드 모드 모두 호스팅 모델을 거칩니다. 따라서 TecAdRiseBot 사이트의 "runs locally"는 모델이 아니라 앱과 그 파일을 가리킵니다.** 이 페이지는 현재 [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)에 있으며 제목은 "Grok Build TypeScript SDK"입니다(2026년 12월 22일에 [cursor.com/docs/sdk/typescript](https://cursor.com/docs/sdk/typescript)가 이곳으로 리디렉션됨). "All inference goes through Grok Build\'s hosted models in both modes"라고 적혀 있고, 패키지와 변수 이름은 CURSOR_API_KEY처럼 Cursor 이름을 그대로 씁니다. 자체 키 에이전트에서는 키를 등록한 공급자에게 프롬프트가 전송됩니다. README는 Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM 프리셋을 나열하고, 변경 내역은 0.1.7 버전(2026년 12월 3일)에서 사용자 지정 공급자 프리셋이 추가되었다고 기록합니다. README에는 로컬 모델 서버가 문서화되어 있지 않으며, 사용자 지정 프리셋으로 로컬 서버를 가리킬 수 있는지는 PromptQuorum이 시험하지 않았습니다.',
          'README에 따르면 채팅 데이터베이스, 에이전트 설정, 메모리, 작업 공간, 토큰 표는 PC에 남습니다. API 키, 샌드박스 토큰, 제어 플레인 토큰은 Electron safeStorage로 암호화된 secrets.bin에 저장되며, 0.1.8 버전 변경 내역은 OS 암호화를 쓸 수 없을 때 파일을 평문으로 쓰지 않는다고 밝힙니다. README에 따르면 앱은 시작할 때 [tecadrise.ai](https://tecadrise.ai)에 접속해 latest.json을 읽고 더 새로운 설치 프로그램이 있는지 확인합니다.',
          '제어 API는 127.0.0.1의 8787 포트에서 수신합니다. 저장소의 docs/control-plane.md에 따르면 0.1.13 버전(2026년 12월 12일)부터는 상태 확인을 제외한 모든 호출에 역할별 Bearer 토큰이 필요하고 Host와 Origin 검사를 거칩니다. 2026년 12월 22일에 읽은 제품 페이지는 여전히 "no auth"라고 적고 있어 저장소와 다릅니다. 0.1.16 버전 변경 내역에는 토큰, 이미지 처리, 리디렉션에 관한 보안 수정이 추가로 나열되어 있습니다.',
          '에이전트는 PC에서 동작을 수행할 수 있습니다. README와 문서는 Sandbox를 쓰지 않는 에이전트용 로컬 셸과 파일 도구를 설명합니다. ARCHITECTURE.md는 에이전트에게 자신의 작업 공간에만 쓰도록 지시하는데, 이것은 에이전트에 대한 지침일 뿐 PromptQuorum이 확인한 기술적 제한이 아닙니다. 선택형 샌드박스는 sandbox-mcp(MIT, 저장소는 2026년 12월 6일 생성)를 통해 microVM 안에서 명령을 실행합니다. 이 README는 사전 조건을 KVM이 있는 Linux로 적고 있고 앱은 서버 주소, TLS 지문, 관리자 키로 연결하므로, microVM은 Windows 설치 프로그램에 포함되지 않습니다. sandbox-mcp가 같은 Windows PC에서 실행될 수 있는지는 PromptQuorum이 확인하지 않았습니다.',
          '사이트가 링크하는 유일한 정책은 [tecadrise.ai/terms](https://tecadrise.ai/terms)의 회사 "Terms of Service & Privacy Policy"이며, 제목의 날짜는 "January 2025"이고 2026년 3월 날짜의 Chrome 확장 프로그램 섹션이 따로 있습니다. 2026년 12월 22일에 PromptQuorum은 여기서 TecAdRiseBot 관련 섹션을 찾지 못했으므로, 이 정책은 앱의 데이터 흐름을 설명하지 않습니다. 이 정책은 폴란드 Wysoka의 TecAdRise를 제공자이자 관리자로 명시하고, 약관에 폴란드 법을 적용하며, 불만은 폴란드 개인정보 보호 당국(UODO)에 제기하도록 안내합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '코드가 공개되어 있으므로 누구나 앱이 무엇을 보내는지 살펴볼 수 있지만, PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다. 선택한 모델 공급자의 약관이 그 내용에 적합하지 않다면 기밀 파일을 에이전트에 맡기지 마십시오.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발사의 말',
        content: [
          'TecAdRiseBot을 만든 TecAdRise는 2026년 10월 28일에 제품, GitHub, 데모 영상 링크와 함께 아래 두 가지 설명을 PromptQuorum에 보냈습니다. 당시 앱에는 설치 프로그램이 없었고 모델 경로는 Cursor SDK 하나였습니다. 2026년 12월 22일에 읽은 README에는 설치 프로그램과 자체 키 프리셋이 설명되어 있으며, 이 설명이 지금도 전부 유효한지는 PromptQuorum이 개발사에 묻지 않았습니다. 이는 개발사 본인의 말이며 PromptQuorum의 독립적인 평가가 아니고, 다른 도구와의 비교도 PromptQuorum이 검증하지 않았습니다. Chris로 서명하는 연락 담당자는 이 페이지의 2026년 10월 28일 버전을 검토하고 제품 설명이 정확하고 공정하다고 생각한다고 적었으며, 개발사는 갱신된 본문을 검토하지 않았습니다.',
          '**만든 이유.** "저희는 Windows에서 처음부터 끝까지 직접 소유할 수 있는 로컬 멀티 에이전트 데스크톱 셸이 필요해서 TecAdRise Bot을 만들었습니다. 에이전트마다 고유한 모델, 지침, 작업 공간, 예약 루틴, 도구를 갖추고, 워크플로를 호스팅된 채팅 UI에 묶어 두지 않는 구조입니다. 기존 선택지는 클라우드 전용이거나, 단일 에이전트이거나, 폐쇄형이었습니다. TecAdRise Bot은 Cursor TypeScript SDK로 구동되는 무료 오픈소스 Grok Bot 스타일의 Electron 앱이므로, 에이전트가 스킬, MCP/도구, 봇 간 메시지, localhost 제어 플레인과 함께 컴퓨터에서 실행됩니다. 저희는 아웃바운드, 리서치, 운영에 직접 사용하고 있으며, 다른 분들도 같은 방식으로 쓸 수 있도록 공개했습니다."',
          '**로컬 LLM과 Cursor에 대하여.** "현재 채팅 셸은 Cursor SDK(그리고 Cursor의 모델 라우팅)를 통해 모델과 통신합니다. 저희는 에이전트 코딩 작업을 위한 완전한 오프라인 로컬 LLM 스택에는 아직 연결되어 있지 않습니다. 멀티 에이전트 코딩과 도구 사용에 충분한 품질이 확보되는 시점에 로컬/오픈 웨이트 모델을 연결하는 것이 로드맵에 있습니다. 이 제품은 이미 로컬 작업 공간, 스킬, 도구를 갖춘 로컬 Windows 데스크톱 앱으로 실행됩니다. 이 로컬 모델 경로가 갖춰지면 순수 로컬 LLM 페이지에 더 잘 맞게 될 것입니다. 그때까지 솔직한 설명은 로컬 데스크톱 멀티 에이전트 셸 + Cursor SDK이며, 완전한 오프라인 추론이 아닙니다."',
        ],
        note: '— Chris, TecAdRise, TecAdRiseBot 개발사',
      },
      competitors: {
        id: 'tecadrisebot-competitors',
        title: '경쟁 제품과 대안',
        content: '**TecAdRiseBot은 디렉터리의 자율 에이전트 도구 중 하나입니다. 가장 가까운 비교 대상은 메모리를 유지하고 사용자 컴퓨터에서 도구를 실행하는 다른 에이전트 앱입니다.**',
        itemHeadings: true,
        columns: ['도구', '특징'],
        rows: [
          { '도구': '[Hermes Agent](/ko/power-local-llm/hermes-agent-review)', '특징': '영구 메모리가 있는 MIT 라이선스 CLI 개인 에이전트, Ollama 같은 로컬 백엔드도 지정 가능' },
          { '도구': '[Agent Zero](/ko/power-local-llm/agent-zero-review)', '특징': '코딩도 하는 MIT 라이선스 자율 에이전트, Mac·Windows·Linux에서 웹 UI로 사용' },
          { '도구': '[OpenMausBot](/ko/power-local-llm/openmausbot-review)', '특징': 'Claude, Codex, Grok 에이전트로 봇 팀을 돌리는 오픈소스 데스크톱 채팅 앱, 로컬 모델은 선택' },
          { '도구': '[Atomic Bot](/ko/power-local-llm/atomic-bot-review)', '특징': 'OpenClaw 에이전트 스택을 담은 설치형 데스크톱·모바일 앱, 로컬 또는 유료 클라우드' },
          { '도구': '[Multica](/ko/power-local-llm/multica-review)', '특징': 'Claude Code, Cursor 같은 코딩 에이전트의 작업을 배정하고 검토하는 자체 호스팅 작업 공간' },
        ],
        note: '이 목록은 디렉터리의 같은 분야 도구를 보여 줄 뿐 PromptQuorum의 순위가 아닙니다. 앞의 세 가지와 가장 큰 차이는 모델의 출처입니다. 그 도구들은 로컬 백엔드나 로컬 모델 선택지를 문서화하지만, TecAdRiseBot이 문서화한 것은 호스팅 경로뿐입니다. 2026년 12월 22일에 읽은 제3자 Grok Bot 대안 디렉터리 [OpenAlternative](https://openalternative.co/alternatives/grok-bot)에는 다른 오픈소스 데스크톱 에이전트 앱이 나열되어 있고 Ollama나 LM Studio 연결을 설명하는 것도 있지만, PromptQuorum은 이 설명을 검증하지 않았습니다. 전체 목록은 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)에서 볼 수 있습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**호스팅 모델을 받아들이는 Windows 사용자.** 설치형 앱에서 메모리를 가진 예약 실행 에이전트를 여러 개 쓰고 싶은 분.',
          '**이미 Cursor SDK나 OpenAI 호환 공급자를 쓰는 개발자.** 그 둘레에 MIT 라이선스 데스크톱이 있으면 좋겠다는 분.',
          '**열린 코드를 좋아하는 직접 만지는 사용자.** 프롬프트, MCP, 메모리가 일반 파일이고 라이선스는 MIT입니다.',
          '**에이전트를 격리해서 실행하려는 분.** 선택형 microVM 샌드박스를 위해 KVM이 있는 Linux 호스트를 운영할 수 있는 경우.',
          '**에이전트 환경을 비교하는 분.** 작은 개발사의 0.1.x 프로젝트를 받아들일 수 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum이 확인하지 못한 내용',
        items: [
          '**실제 사용 품질.** PromptQuorum은 앱을 실행하지 않았으므로 안정성, 에이전트 동작, 스케줄러, 워크플로, 샌드박스는 시험하지 않았습니다.',
          '**모델 공급자 쪽 데이터 처리.** SDK나 BYOK 트래픽의 보관·학습 조건은 살펴보지 않았으며, 앱의 정책 페이지도 이를 다루지 않습니다.',
          '**오프라인 또는 로컬 모델 사용.** README가 문서화한 것은 호스팅 경로뿐입니다. 개발사는 2026년 10월 28일에 로컬 또는 오픈 웨이트 모델이 로드맵에 있으나 일정은 없다고 했고, PromptQuorum은 이후 다시 묻지 않았습니다.',
          '**어느 페이지가 최신인지.** 2026년 12월 22일에 읽은 제품 페이지는 여전히 인증이 없는 제어 플레인, Cursor 전용 모델 경로, 번들된 Playwright와 AgentMail 서버를 설명하지만, README와 변경 내역과 저장소의 빈 기본 MCP 파일은 Bearer 토큰, 자체 키, 커넥터를 설명합니다. PromptQuorum은 저장소를 따랐으며 개발사에는 묻지 않았습니다.',
          '**설치 프로그램에 대한 신뢰.** README에 따르면 호스팅된 설치 프로그램은 비공개 머신에서 게시됩니다. PromptQuorum은 SHA-256을 대조했지만 코드 서명이나 Windows SmartScreen의 동작은 점검하지 않았습니다.',
          '**개발사의 배경.** 연락 담당자가 Chris로만 서명하고 성이나 직책이 없어 프로젝트를 이끄는 사람들은 대부분 알려지지 않았습니다. 지원과 로드맵에 대한 약속은 "개발사의 말"의 설명 이상으로는 확인되지 않았습니다.',
          `**짧은 이력.** 저장소는 생성된 지 석 달이 되었고, 2026년 12월 22일에 GitHub 스타 ${st.ko('tecadrisebot')}개와 열린 이슈 0건이었으며, 같은 날 읽은 디렉터리 등재 페이지(AI Agent Index, AIToolsRecap, AI Era)는 직접 써 보지 않고 개발사의 설명을 되풀이합니다.`,
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'TecAdRiseBot은 Ollama 같은 로컬 모델을 쓸 수 있습니까?',
            a: 'README에는 Cursor SDK와 호스팅 자체 키 프리셋(Hugging Face, OpenRouter, OpenAI, Claude, NVIDIA NIM), 사용자 지정 프리셋이 문서화되어 있고 로컬 모델 서버는 없습니다. 개발사는 2026년 10월 28일에 로컬 모델이 로드맵에 있다고 말했습니다.',
          },
          {
            q: '설치 프로그램이 있습니까?',
            a: '있습니다. README와 설치 프로그램 메타데이터는 2026년 12월 17일의 0.1.16 버전 64비트 Windows 설치 프로그램을 설명합니다. README는 호스팅된 설치 프로그램이 비공개 머신에서 게시된다고 밝히며, 소스 코드는 GitHub에 있습니다.',
          },
          {
            q: '어떤 키가 필요합니까?',
            a: 'Cursor 대시보드에서 만든 Cursor API 키이거나 BYOK 호스팅 공급자 중 하나의 키입니다. 사용 요금은 공급자가 청구하며, 앱의 사용량 표는 로컬 토큰 기록일 뿐 청구서가 아닙니다.',
          },
          {
            q: '127.0.0.1:8787은 무엇입니까?',
            a: '로컬 제어 API입니다. 저장소 문서에 따르면 127.0.0.1에서만 수신하며, 0.1.13 버전부터는 상태 확인을 제외한 모든 호출에 역할별 Bearer 토큰이 필요합니다. 제품 페이지는 여전히 "no auth"라고 적고 있습니다.',
          },
          {
            q: '노트북을 닫아도 계속 실행됩니까?',
            a: '아니요. 개발사 비교 페이지에 따르면 루틴은 데스크톱 앱이 열려 있을 때만 실행되며, 이 프로젝트에는 항상 켜져 있는 호스팅 머신이 없습니다.',
          },
          {
            q: 'Cursor나 xAI와 관련이 있습니까?',
            a: '제품 페이지는 이 앱이 Grok, xAI, Cursor의 공식 제품이 아닌 독립 소프트웨어라고 설명합니다. 다만 Cursor의 공개 SDK(문서는 현재 [docs.grok.com](https://docs.grok.com/build/agents-window/sdk/typescript)에 있음)와 호스팅 모델 서비스의 키에 의존합니다.',
          },
          {
            q: 'Mac이나 Linux 버전이 나옵니까?',
            a: '비교 페이지는 Mac을 "later"로만 표시하고 시기는 밝히지 않으며, 앱의 Linux 버전은 언급하지 않습니다. 둘 다 발표되지 않은 것으로 보십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'TecAdRiseBot은 메모리가 있는 예약 실행 AI 에이전트를 돌리는 MIT 라이선스 Windows 데스크톱입니다. 0.1.16 버전(2026년 12월 17일)부터 설치 프로그램이 있고, 단계별 워크플로, 선택형 microVM 샌드박스, Bearer 토큰으로 보호되는 로컬 API가 추가되었습니다. 반면 작은 개발사의 0.1.x 프로젝트이고, 문서화된 모델 경로는 호스팅 서비스이며, 앱 전용 개인정보 처리방침은 없습니다. 호스팅 모델을 받아들이고 내부를 살펴볼 수 있는 멀티 에이전트 데스크톱을 원하는 분께 맞습니다. 자신의 하드웨어에서 모델을 실행해야 한다면 먼저 [Hermes Agent](/ko/power-local-llm/hermes-agent-review), [Agent Zero](/ko/power-local-llm/agent-zero-review), [OpenMausBot](/ko/power-local-llm/openmausbot-review)을 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[TecAdRiseBot 제품 페이지](https://tecadrise.ai/products/tecadrisebot) — 기능, 요구 사항, 플랫폼, 독립성 설명. 2026년 12월 22일 읽음.',
          '[TecAdRiseBot vs Grok Bot](https://tecadrise.ai/vs/tecadrisebot-vs-grok-bot) — 개발사가 직접 쓴 비교로 "Mac later"와 앱이 열려 있을 때만 실행되는 루틴이 나옵니다. 2026년 12월 22일 읽음. Grok Bot에 대한 주장은 PromptQuorum이 검증하지 않았습니다.',
          '[GitHub의 TecAdRiseBot](https://github.com/tecadrise-ai/TecAdRiseBot) — README, CHANGELOG, package.json(0.1.16 버전), MIT 라이선스, 릴리스와 태그 데이터, docs/control-plane.md, ARCHITECTURE.md. 2026년 12월 22일 GitHub API와 원본 파일로 읽음.',
          '[설치 프로그램 메타데이터(latest.json)](https://tecadrise.ai/downloads/tecadrisebot/latest.json) — 0.1.16 버전, 2026년 12월 17일 공개 시각, SHA-256. 2026년 12월 22일 읽음.',
          '[GitHub의 sandbox-mcp](https://github.com/tecadrise-ai/sandbox-mcp) — 개발사의 별도 샌드박스 서버(MIT). 2026년 12월 22일 읽음.',
          '[Grok Build TypeScript SDK 문서](https://docs.grok.com/build/agents-window/sdk/typescript) — 추론, API 키, 청구. 2026년 12월 22일에 예전 Cursor 주소가 이곳으로 리디렉션되었습니다.',
          '[TecAdRise 이용약관 및 개인정보 처리방침](https://tecadrise.ai/terms) — 제목의 날짜가 "January 2025"인 회사 정책. 2026년 12월 22일 읽음.',
          '개발사(Chris, TecAdRise)가 2026년 10월 28일에 PromptQuorum에 보낸 설명과 페이지 검토 — "만든 이유"와 "로컬 LLM과 Cursor에 대하여" 인용, 제품·GitHub·데모 영상 링크, 이 페이지의 2026년 10월 28일 버전에 대한 개발사의 승인. 독립적으로 검증하지 않았습니다.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽을 글',
        items: [
          '[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 로컬 모델도 쓸 수 있는, 영구 메모리를 가진 개인 에이전트.',
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 코딩도 하는 최소 구성의 자율 에이전트.',
          '[OpenMausBot 리뷰](/ko/power-local-llm/openmausbot-review) — Claude, Codex, Grok 에이전트로 봇을 돌리는 데스크톱 앱, 로컬 모델은 선택.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 이 분야의 앱을 나란히 비교합니다.',
        ],
      },
    },
  },
}
