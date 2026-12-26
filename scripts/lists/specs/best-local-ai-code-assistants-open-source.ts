import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-code-assistants-open-source/de'
import { copy as fr } from './best-local-ai-code-assistants-open-source/fr'
import { copy as ja } from './best-local-ai-code-assistants-open-source/ja'
import { copy as zh } from './best-local-ai-code-assistants-open-source/zh'
import { copy as es } from './best-local-ai-code-assistants-open-source/es'
import { copy as pt } from './best-local-ai-code-assistants-open-source/pt'
import { copy as ar } from './best-local-ai-code-assistants-open-source/ar'
import { copy as ko } from './best-local-ai-code-assistants-open-source/ko'

// Sub-list of best-local-ai-code-assistants (wave 3): "which open-source local AI code assistant should I pick?"
// Picks chosen by licence family and by what the licence does not cover: permissive (MIT, Apache-2.0), copyleft (GPL-3.0),
// open code next to a paid team feature (Twinny), a closed plugin next to an open core (Cline), hosted parts (Kilo Code), a name and logo outside the licence (Draggy).
// Each licence was read from the LICENSE file or README in the maker's repository, and each pick from the maker's own pages, on 2026-12-26.
// Zed (GPL-3.0-or-later with Apache-2.0 components, freemium) is in the table and mentioned, not picked.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Code Assistants: 8 Picks and What Each Licence Means',
  seoTitle: 'Best Open-Source Local AI Code Assistants: 8 Picks',
  metaDescription: 'Eight open-source local AI code assistants: Twinny, Kilo Code, Cline, DevoxxGenie and more, with the licence each repository states and what it covers.',
  twitterDescription: 'Which open-source local AI code assistant should you pick? Eight picks by licence, editor and what the licence does not cover, with facts from the makers’ repositories and the app records.',
  intro: 'Eight tools show what open source means for a local AI code assistant, from MIT to GPL-3.0: {app:twinny}, {app:kilo-code}, {app:devoxxgenie}, {app:cline}, {app:codecompanion-nvim}, {app:eca}, {app:draggy} and {app:inferpal}. Each pick names the licence read from its repository and what that licence does and does not cover; the [list for all systems](/power-local-llm/best-local-ai-code-assistants) covers every kind of assistant. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} open-source apps tagged code assistants and IDE plugins.',
  audience: 'Developers who want a code assistant whose source code they can read, and who want to know what each licence allows and which parts stay under other terms',
  readTime: '9 min read',
  primaryTerm: 'best open source local ai code assistant',
  targetKeywords: ['open source local ai code assistant', 'open source ai coding assistant', 'open source copilot alternative', 'open source ollama code assistant', 'open source vs code ai extension', 'open source jetbrains ai plugin', 'open source neovim ai plugin', 'mit licensed ai coding assistant'],
  leadAnswerBlock: '**Pick by licence and editor: Twinny, Kilo Code or Cline for VS Code, DevoxxGenie (MIT) for IntelliJ IDEA, CodeCompanion.nvim (Apache-2.0) for Neovim and Inferpal (GPL-3.0) for Visual Studio. A licence covers the app’s code, not the model or any paid or hosted parts.**',
  quickAnswer: {
    question: 'What is the best open-source local AI code assistant?',
    answer: 'It depends on your editor and on what you want to do with the code. Twinny, Kilo Code and DevoxxGenie are MIT, Cline, CodeCompanion.nvim, ECA and Draggy are Apache-2.0, and Inferpal is GPL-3.0. Each repository’s LICENSE file or README says so, and each pick below names what the licence leaves out.',
    bullets: [
      'MIT: Twinny (VS Code), Kilo Code (VS Code and JetBrains packages in one repository) and DevoxxGenie (IntelliJ IDEA).',
      'Apache-2.0: Cline (its README says the JetBrains plugin is not open source), CodeCompanion.nvim (Neovim), ECA (several editors) and Draggy (desktop app).',
      'GPL-3.0: Inferpal for Visual Studio and VS Code, a copyleft licence that attaches source-sharing conditions to what you distribute.',
      'Open source is not the same as free or local: Twinny’s team features and Kilo Code’s hosted services sit outside the plain licence, and Zed mixes GPL-3.0-or-later and Apache-2.0, so it is in the table and not among the picks.',
      'A licence covers the app’s code, not the model you load, and it says nothing about safety; read the approval settings before you let an agent edit files.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight open-source local AI code assistants are picked by licence family and by what the licence does not cover, with price, platforms and licence read from each app’s directory record and its repository.',
    plain: 'A code assistant adds chat, completion or an agent that edits files. Open source means the code is published under a licence you can read, and the licence decides what you may do with it. “Local” means the model runs on your own computer through a server such as Ollama or LM Studio; most of these tools also accept cloud models, so check the Runs column and your settings.',
    items: [
      'MIT: {app:twinny}, {app:kilo-code} and {app:devoxxgenie}. Apache-2.0: {app:cline}, {app:codecompanion-nvim}, {app:eca} and {app:draggy}. GPL-3.0: {app:inferpal}.',
      'Editors: VS Code ({app:twinny}, {app:kilo-code}, {app:cline}), IntelliJ IDEA ({app:devoxxgenie}), Neovim ({app:codecompanion-nvim}), Visual Studio ({app:inferpal}) and several at once ({app:eca}).',
      'Not everything is under the open licence: Twinny’s team features need a licence, Cline’s JetBrains plugin is not open source and Kilo Code has hosted services.',
      '{app:zed} is open source with a mixed licence, GPL-3.0-or-later with Apache-2.0 components where marked, so it is in the table and not among the picks.',
      'Open source does not mean audited, private or offline: check the Runs column, the data notes and the approval settings.',
    ],
  },
  which: {
    title: 'Pick by Licence Family First, Then by Editor',
    text: '**Decide first whether you will only use the assistant or also reuse, change or redistribute its code, then pick by editor.** This page covers open-source licences only; the [list for all systems](/power-local-llm/best-local-ai-code-assistants) covers every kind, and each line below names the tool to try first.',
    items: [
      '**Reuse the code under a permissive licence:** {app:twinny}, {app:kilo-code} and {app:devoxxgenie} are MIT, and {app:cline}, {app:codecompanion-nvim}, {app:eca} and {app:draggy} are Apache-2.0. Read the LICENSE file in the repository before you reuse anything.',
      '**Copyleft terms:** {app:inferpal} is GPL-3.0. According to its README, {app:zed} is licensed primarily under GPL-3.0-or-later with Apache-2.0 components where marked, so it is in the table and not a pick.',
      '**VS Code:** {app:twinny} for completion and chat, {app:kilo-code} and {app:cline} for agents. **IntelliJ IDEA:** {app:devoxxgenie}; Cline’s README says its JetBrains plugin is not open source, while Kilo Code’s repository holds a JetBrains plugin package.',
      '**Visual Studio:** {app:inferpal}. **Neovim:** {app:codecompanion-nvim}. **Several editors with one setup:** {app:eca}.',
      '**A desktop app instead of a plugin:** {app:draggy}, whose README says there is no account and no telemetry; {app:kilo-code} also has a desktop app. For terminal-first tools see the [terminal agents list](/power-local-llm/best-local-terminal-coding-agents).',
      '**Another system or job:** the lists for [Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) and [Windows](/power-local-llm/best-local-ai-code-assistants-for-windows), [open-source agents](/power-local-llm/best-local-ai-agents-open-source) and [free open-source local AI apps](/power-local-llm/best-free-open-source-local-ai-apps).',
    ],
  },
  picks: [
    {
      slug: 'twinny',
      role: 'An MIT-Licensed VS Code Extension for Completion and Chat',
      bestFor: 'MIT, VS Code only',
      why: '**Twinny is a VS Code extension for code completion, chat and inline edits, and its LICENSE file is MIT.** Its [README](https://github.com/twinnydotdev/twinny) calls it free, open source and MIT licensed, with no telemetry and no sign-in, and says the model can be a server on your machine such as Ollama, LM Studio or llama.cpp, a hosted API or a team gateway. It needs VS Code 1.93 or newer, according to the README.',
      skip: 'Skip it if you need every feature under the open licence or an editor other than VS Code. The README says the team gateway is free for five developers and that a bought licence adds seats and switches on team policy, recording and plugins, and the directory lists Twinny as freemium; prices are on the [maker’s page](https://twinny.dev/#pricing).',
    },
    {
      slug: 'kilo-code',
      role: 'An MIT-Licensed Agent for VS Code, JetBrains and the Terminal',
      bestFor: 'MIT, several editors',
      why: '**Kilo Code is a coding agent whose [README](https://github.com/Kilo-Org/kilocode) says it is MIT licensed, free to use, modify and distribute, including commercially, as long as you keep the attribution and license notices.** The repository holds packages for the VS Code extension and for a JetBrains plugin, and the [Ollama page](https://kilo.ai/local-models/ollama) covers running a local model.',
      skip: 'Skip it if you want a project with no hosted parts: the README describes open pricing for hosted models, and the Ollama page says sign-in, updates, remote MCP servers, telemetry choices, Cloud Agents and hosted code review have their own data paths. Anaconda announced the acquisition on 15 July 2026, and its [press release](https://anaconda.com/press/anaconda-acquires-kilo-code) says Kilo remains available with no changes to existing products, plans or support for current users.',
    },
    {
      slug: 'devoxxgenie',
      role: 'An MIT-Licensed Plugin for IntelliJ IDEA',
      bestFor: 'MIT, JetBrains',
      why: '**DevoxxGenie is an IntelliJ IDEA plugin for chat and agent runs with a model you choose, and its LICENSE file is MIT.** Its [README](https://github.com/devoxx/DevoxxGenieIDEAPlugin) lists Ollama, LM Studio and llama.cpp for local models, names IntelliJ IDEA 2023.3.4 or later, and describes diff-based review of every file an agent run changes and a command blacklist that forces the approval dialog or blocks destructive commands such as `rm -rf`.',
      skip: 'Skip it if you work outside JetBrains IDEs: it is an IntelliJ IDEA plugin, and its README names no operating system. The README also lists hosted providers and routers such as Cloudflare AI Gateway next to local servers, so the MIT licence on the plugin says nothing about where a request goes; check the provider you pick.',
    },
    {
      slug: 'cline',
      role: 'An Apache-2.0 Agent Whose JetBrains Plugin Is Not Open Source',
      bestFor: 'Apache-2.0, VS Code and CLI',
      why: '**Cline is a coding agent whose [README](https://github.com/cline/cline) ends with “Apache 2.0 © 2026 Cline Bot Inc.” and lists its SDK, command-line tool, VS Code extension and desktop app as folders in the repository.** The README says every file edit and terminal command requires your approval unless you turn on auto-approve, and lists Ollama and LM Studio for local models.',
      skip: 'Skip it if you want the JetBrains plugin to be open too: the README’s product table says “Currently we are not open-sourcing JetBrains plugins”. Cline’s [announcement](https://cline.bot/announcement) says the team is joining Replit and that new account sign-ups closed on 16 December 2026, while the Apache 2.0 source and documentation stay on GitHub.',
    },
    {
      slug: 'codecompanion-nvim',
      role: 'An Apache-2.0 Plugin for Neovim',
      bestFor: 'Apache-2.0, Neovim',
      why: '**CodeCompanion.nvim is a Neovim plugin whose repository is licensed under Apache-2.0.** Its [site](https://codecompanion.olimorris.dev) lists adapters for Ollama, OpenAI, Anthropic, Gemini, Mistral and others, and its [installation page](https://codecompanion.olimorris.dev/installation) asks for Neovim 0.12 or later, curl and plenary.nvim.',
      skip: 'Skip it if you do not use Neovim or want a setup that is local from the first start: the [adapter guide](https://codecompanion.olimorris.dev/guides/choosing-an-adapter) says CodeCompanion defaults to GitHub Copilot, so set a local adapter first if your code should stay on your machine. Ollama is the only local model server the site names.',
    },
    {
      slug: 'eca',
      role: 'An Apache-2.0 Assistant That Works in Several Editors',
      bestFor: 'Apache-2.0, one setup for many editors',
      why: '**ECA (Editor Code Assistant) is an Apache-2.0 project that gives several editors the same assistant through one configuration file, and it also ships as a desktop app.** The [site](https://eca.dev) names Ollama among its providers, and the [tools documentation](https://eca.dev/config/tools/) says ECA asks before it calls any tool that is not read-only by default.',
      skip: 'Skip it if you want a signed Windows installer or inline completion: the [install page](https://eca.dev/install/) says native Windows installers are not shipping yet and that macOS may block its unsigned builds until you right-click the app and choose Open, and the [features page](https://eca.dev/features/) labels completion alpha.',
    },
    {
      slug: 'draggy',
      role: 'An Apache-2.0 Desktop Agent With a Licence That Leaves Out Its Name and Logo',
      bestFor: 'Apache-2.0, desktop app',
      why: '**Draggy is a desktop app that its README calls a local AI assistant and coding agent, and it is licensed under Apache-2.0.** The [README](https://github.com/Lucki74/draggy) says you may use, change, share and ship it, commercial projects included, as long as you keep the NOTICE file, and that the licence covers the code and not the Draggy name and logo. It says there is no account and no telemetry, and that local models run through an embedded llama.cpp or a server such as Ollama or LM Studio.',
      skip: 'Skip it if you want a signed build or help inside your own editor: the [maker’s site](https://draggy.org) says the build is not yet signed with a developer certificate, so the operating system shows a warning on first run. Its command sandbox is a WSL container on Windows and a Debian VM on a Mac, according to the README.',
    },
    {
      slug: 'inferpal',
      role: 'A GPL-3.0 Agent for Visual Studio and VS Code',
      bestFor: 'GPL-3.0 copyleft, Visual Studio',
      why: '**Inferpal is a coding agent for Visual Studio and VS Code whose LICENSE file is the GNU General Public License version 3.** Its [README](https://github.com/EstaxNet/Inferpal) says it is free and open source with no account, no telemetry and no API key, and the [site](https://inferpal.estaxnet.fr) lists Ollama, LM Studio, llama.cpp, vLLM and any OpenAI-compatible server. It installs from the Visual Studio Marketplace, the VS Code Marketplace or Open VSX.',
      skip: 'Skip it if you want to reuse its code in a closed-source product: GPL-3.0 is a copyleft licence that attaches source-sharing conditions to what you distribute, and the licence text decides the details. The site also says ghost text and the debugger features are limited to Visual Studio and VS Code, and other editors use an Agent Client Protocol package.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Licence, by What the Licence Does Not Cover and by Who Maintains the Project',
    items: [
      '**Read the licence file, not the badge.** Each licence on this page was read from the LICENSE file or the README in the maker’s repository: MIT for Twinny, Kilo Code and DevoxxGenie, Apache-2.0 for Cline, CodeCompanion.nvim, ECA and Draggy, and GPL-3.0 for Inferpal. Zed’s README names a mix, GPL-3.0-or-later with Apache-2.0 components where marked.',
      '**Keep the app licence and the model licence apart.** The licence covers the app’s code; the model you load through Ollama or LM Studio has its own licence, and the [guide to AI and open-source licences](/power-local-llm/ai-tool-licenses-explained) explains how the common ones differ.',
      '**Check what is not under the open licence.** Twinny’s README says its team policy, recording and plugins need a licence, Cline’s says it is not open-sourcing its JetBrains plugins, Kilo Code’s Ollama page lists hosted services with their own data paths, and Draggy’s says its licence covers the code and not the name and logo.',
      '**Know the difference between permissive and copyleft.** MIT and Apache-2.0 are permissive licences that let you reuse code under conditions such as keeping the copyright notice, while GPL-3.0 attaches source-sharing conditions to what you distribute; the licence text decides, and this is not legal advice.',
      '**Look at who maintains the project.** Cline announced it is joining Replit and Anaconda announced it acquired Kilo Code, so check the update date and the maker’s own page before you build a team setup on one; an app with no update for more than three months carries a warning in the table.',
      '**Keep write approvals on.** Cline, ECA and DevoxxGenie describe approvals or diff review before an agent changes files, and CodeCompanion.nvim’s [tool approvals guide](https://codecompanion.olimorris.dev/guides/tool-approvals) lists Auto and YOLO modes that skip some or all confirmations; read what each mode allows before you switch one off.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Code Assistant and IDE Plugin Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged code assistants and IDE plugins and whose record shows a free price and a standard open-source licence label such as MIT, Apache-2.0, GPL or AGPL, minus a SQL client, a general chat client, a brief writer, a provider switcher and a general agent workspace, which do a different job. Twinny, Kilo Code and Zed are added by hand because their records list them as freemium although their repositories carry open-source licences, and Draggy is added because it is tagged as a chat client. Apps with source-available, custom or non-commercial licences are left out. Besides editor extensions the table holds terminal coding agents, agent runners and desktop clients that also help with code, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give licence and platform, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models carry their own licences.',
      'The picks follow the LICENSE file or README in each maker’s repository and the maker’s own pages, linked in the picks. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about completion quality or speed. Most picks also appear on the parent list; this page chooses and orders them by licence and by what the licence does not cover.',
      'An app is only listed with its own PromptQuorum review, and a pick needs a dated update within the last three months. Apps with source-available, custom or non-commercial licences are not counted as open source, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Reading open source as free of charge and fully open.** Twinny’s README says its team policy, recording and plugins need a licence, Cline’s README says the JetBrains plugins are not open-sourced, and Kilo Code’s Ollama page lists sign-in and hosted services; the licence covers the code in the repository and not everything the product offers.',
      '**Assuming the app licence covers the model.** A model you download has its own licence terms, which can differ from the app’s MIT or Apache-2.0 licence; read the model’s licence before you use its output commercially, and see the [licence guide](/power-local-llm/ai-tool-licenses-explained).',
      '**Treating open source as safe, audited or private.** Published code lets anyone read it, but a licence is not a security review, and the app may still reach hosted services: Kilo’s [Ollama page](https://kilo.ai/local-models/ollama) lists sign-in, updates, remote MCP servers and hosted code review as separate data paths, and CodeCompanion defaults to GitHub Copilot until you set another adapter. PromptQuorum has not audited these apps.',
      '**Counting a source-available label as open source.** Some code assistants list licences such as BSL-1.1, FSL-1.1-MIT or PolyForm Noncommercial in their directory records; these publish the source but limit its use, and this table does not count them as open source.',
      '**Letting an agent edit files without reading what it can do.** An agent can write files and run shell commands with the access of your user account, and some modes skip approvals; keep approvals on for code you care about and review the diffs. This page is general information, not security or legal advice.',
      '**Trusting an old recommendation.** Projects change owners and status: Cline announced it is joining Replit and Anaconda announced it acquired Kilo Code. Check the update date and the project’s own page, and re-read the licence file when a project changes hands.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI code assistant?', a: 'It depends on your editor and on what you want to do with the code. Twinny, Kilo Code and DevoxxGenie are MIT, Cline, CodeCompanion.nvim, ECA and Draggy are Apache-2.0, and Inferpal is GPL-3.0. Start with the one for your editor and read what its licence leaves out.' },
      { q: 'Which of these are permissive and which are copyleft?', a: 'The repositories name MIT for Twinny, Kilo Code and DevoxxGenie, Apache-2.0 for Cline, CodeCompanion.nvim, ECA and Draggy, and GPL-3.0 for Inferpal. MIT and Apache-2.0 are permissive, while GPL-3.0 is copyleft, and the licence text decides what you may do. The [guide to AI and open-source licences](/power-local-llm/ai-tool-licenses-explained) compares them.' },
      { q: 'Does an open-source licence mean the assistant is free?', a: 'Not always. Twinny’s README says the team gateway is free for five developers and that policy, recording and plugins need a bought licence, and the directory lists both Twinny and Kilo Code as freemium. Cline’s README says its JetBrains plugins are not open-sourced.' },
      { q: 'Does open source mean my code stays on my computer?', a: 'No. The licence says what you may do with the app’s code, not where requests go. The model can run on your computer through Ollama or LM Studio, but a tool may also offer hosted providers, updates or remote servers; check the Runs column and each tool’s documentation.' },
      { q: 'Can I use these assistants at work or in a commercial project?', a: 'The licences are the place to check. Kilo Code’s README says it may be used, modified and distributed, including commercially, as long as you keep the attribution and license notices, and Draggy’s says commercial projects are included as long as you keep the NOTICE file. Read the LICENSE file of any pick before you rely on it; this is not legal advice.' },
      { q: 'Which open-source assistants work in JetBrains, Visual Studio or Neovim?', a: 'DevoxxGenie is an IntelliJ IDEA plugin under MIT, and Kilo Code’s repository holds a JetBrains plugin package; Cline has a JetBrains plugin that is not open source. Inferpal covers Visual Studio and VS Code under GPL-3.0, and CodeCompanion.nvim covers Neovim under Apache-2.0.' },
      { q: 'Is Zed an open-source code assistant?', a: 'Zed is a code editor with a built-in assistant, and its README says its source code is licensed primarily under GPL-3.0-or-later, with Apache-2.0 components where marked. The directory lists it as freemium, so it is in the table and not among the picks.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s own LICENSE file, README, website or documentation, linked in the text next to the statement it supports.',
      '[Twinny README](https://github.com/twinnydotdev/twinny): MIT licence, VS Code requirement and the licence-gated team features.',
      '[Kilo Code README](https://github.com/Kilo-Org/kilocode), [Kilo local-model page](https://kilo.ai/local-models/ollama) and [Anaconda press release](https://anaconda.com/press/anaconda-acquires-kilo-code): MIT licence, data paths and the change of owner.',
      '[Cline README](https://github.com/cline/cline) and [announcement](https://cline.bot/announcement): Apache-2.0 licence, the JetBrains plugin note and the move to Replit.',
      '[DevoxxGenie README](https://github.com/devoxx/DevoxxGenieIDEAPlugin) and [CodeCompanion.nvim site](https://codecompanion.olimorris.dev): MIT and Apache-2.0 licences, requirements and the default adapter.',
      '[ECA site](https://eca.dev) and [Draggy README](https://github.com/Lucki74/draggy): Apache-2.0 licences, approvals, signing and the name and logo.',
      '[Inferpal README](https://github.com/EstaxNet/Inferpal) and [Zed README](https://github.com/zed-industries/zed): the GPL-3.0 licence and Zed’s mixed licence.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the parent list with picks for every editor and system.',
      '[Best Local AI Code Assistants for Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) and [for Windows](/power-local-llm/best-local-ai-code-assistants-for-windows): the sibling lists.',
      '[AI & Open-Source Software Licenses Explained](/power-local-llm/ai-tool-licenses-explained): what MIT, Apache, GPL and AGPL mean for AI tools.',
      '[Best Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source), [Best Free Open-Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps) and [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the neighbour lists.',
      '[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm) and [Best IDE Plugins for Local LLMs](/power-local-llm/best-local-llm-ide-plugins-2026): the comparison and plugin guides.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Code assistants', 'Open source', 'Local AI'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-ai-code-assistants-open-source',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-code-assistants',
  roundup: {
    cats: ['code-assistants-ide-plugins'],
    openSource: true,
    include: ['twinny', 'kilo-code', 'zed', 'draggy'],
    exclude: ['libredb-studio', 'aqbot', 'dodaios', 'cc-switch', 'pi-desktop'],
  },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
