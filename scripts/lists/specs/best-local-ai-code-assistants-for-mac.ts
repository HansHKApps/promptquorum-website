import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-code-assistants-for-mac/de'
import { copy as fr } from './best-local-ai-code-assistants-for-mac/fr'
import { copy as ja } from './best-local-ai-code-assistants-for-mac/ja'
import { copy as zh } from './best-local-ai-code-assistants-for-mac/zh'
import { copy as es } from './best-local-ai-code-assistants-for-mac/es'
import { copy as pt } from './best-local-ai-code-assistants-for-mac/pt'
import { copy as ar } from './best-local-ai-code-assistants-for-mac/ar'
import { copy as ko } from './best-local-ai-code-assistants-for-mac/ko'

// Sub-list of best-local-ai-code-assistants (wave 3): "which local AI code assistant should I pick on a Mac?"
// Editor plugins are not tied to one operating system, so the picks are chosen by what the makers state about the Mac:
// macOS and chip limits, DMG / Homebrew / desktop-app installs, MLX and Apple silicon server names, first-launch prompts.
// Xcode is not in the directory: it is covered in the text from Apple's own documentation. Each pick read on the maker's own pages on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Code Assistants for Mac: 8 Picks for VS Code, JetBrains, Zed and More',
  seoTitle: 'Best Local AI Code Assistants for Mac: 8 Picks to Try',
  metaDescription: 'Eight local AI code assistants for Mac: Zed, Twinny, Cline, Kilo Code, DevoxxGenie and more, by editor, Apple silicon notes, install route and licence.',
  twitterDescription: 'Which local AI code assistant should you pick on a Mac? Eight picks by editor, Apple silicon notes, install route and licence, with facts from the app records and the makers’ own pages.',
  intro: 'Eight tools cover the main ways to get chat, completion or an agent for code from a model on your own Mac: {app:zed}, {app:twinny}, {app:cline}, {app:kilo-code}, {app:devoxxgenie}, {app:bodega-one-code}, {app:eca} and {app:draggy}. This list goes by what the makers say about the Mac: macOS and chip limits, how each one installs and which local model servers it names; the [list for all systems](/power-local-llm/best-local-ai-code-assistants) covers the wider field. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged code assistants and IDE plugins.',
  audience: 'Mac users who write code and want chat, completion or an agent in their editor or a desktop app, with a model that runs on their own Mac or a server they control',
  readTime: '9 min read',
  primaryTerm: 'best local ai code assistant for mac',
  targetKeywords: ['local ai coding assistant mac', 'ollama code assistant mac', 'local copilot alternative mac', 'apple silicon coding assistant', 'mlx coding assistant', 'xcode local llm', 'zed local model mac', 'offline code completion mac'],
  leadAnswerBlock: '**Pick by the editor you use on your Mac: Zed for a new editor with local models built in, Twinny or Cline for VS Code, DevoxxGenie for IntelliJ IDEA, and Kilo Code if you want its Apple silicon desktop app. Xcode has its own local-model setting.**',
  quickAnswer: {
    question: 'Which local AI code assistant should I pick on a Mac?',
    answer: 'It depends on the editor you use and on your Mac’s chip. Zed is an editor that works with local models out of the box, Twinny and Cline cover VS Code, DevoxxGenie covers IntelliJ IDEA, and Kilo Desktop, Draggy and Bodega One Code are desktop apps for Apple silicon. Xcode has its own setting: Apple’s documentation describes a Locally Hosted provider.',
    bullets: [
      'A new editor with local model support built in: Zed (freemium, GPL-3.0-or-later with Apache-2.0 parts), for Apple and Intel Macs.',
      'VS Code: Twinny (freemium, MIT) for completion and chat; Cline (free, Apache-2.0) for an agent with approvals.',
      'IntelliJ IDEA: DevoxxGenie (free, MIT), whose README names the MLX servers Nativ and Rapid-MLX for Apple silicon.',
      'Desktop apps instead of plugins: Kilo Code (Apple silicon desktop app), Bodega One Code (free beta, MLX preset), ECA (DMG and Homebrew) and Draggy (Apple silicon only).',
      '[Xcode](https://developer.apple.com/documentation/xcode/setting-up-coding-intelligence): add a local server under Intelligence settings with Locally Hosted and a port.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI code assistants are picked for the Mac by editor, macOS and chip limits, install route and the local model servers each maker names, with price, platforms and licence read from each app’s directory record.',
    plain: 'A code assistant adds chat, completion or an agent that edits files. “Local” means the model runs on your own Mac through a server such as Ollama or LM Studio instead of a cloud service; most of these tools also accept cloud models, so check the Runs column and your settings.',
    items: [
      'Editors: {app:zed} (an editor with local models built in), {app:twinny} and {app:cline} for VS Code, {app:devoxxgenie} for IntelliJ IDEA.',
      'Desktop apps: {app:kilo-code} (Apple silicon), {app:bodega-one-code} (free beta with an MLX preset), {app:eca} (DMG or Homebrew) and {app:draggy} (Apple silicon only).',
      'Xcode has its own Locally Hosted provider setting in Apple’s documentation; the makers’ pages read for this list do not name Xcode.',
      'Check the chip first: Kilo Desktop and Draggy list Apple silicon only, while Zed, Bodega One Code and ECA list Intel builds too.',
      'An agent can edit files and run commands, so keep write approvals on and read what each mode allows.',
    ],
  },
  which: {
    title: 'Which Assistant for Which Situation on a Mac',
    text: '**Check your editor and your Mac’s chip first, then choose by how you want to install and which local model server you run.** This page covers the Mac only; the [list for all systems](/power-local-llm/best-local-ai-code-assistants) has the wider field, and each line below names the tool to try first.',
    items: [
      '**A new editor with an agent and local models built in:** {app:zed}. **Xcode:** Apple’s [documentation](https://developer.apple.com/documentation/xcode/setting-up-coding-intelligence) says you add a server on your Mac under Locally Hosted with a port, and that it must support the Chat Completions API; the makers’ pages read for this list do not name Xcode, so treat these tools as separate from it.',
      '**VS Code, completion and chat on a local model:** {app:twinny}. **VS Code, an agent that asks before it edits:** {app:cline}, which also has a macOS desktop app.',
      '**IntelliJ IDEA with an MLX server on an Apple silicon Mac:** {app:devoxxgenie}, whose README names Nativ, Rapid-MLX and Exo. **JetBrains and VS Code with a desktop app and a CLI:** {app:kilo-code}.',
      '**A desktop app instead of a plugin:** {app:bodega-one-code} (free beta, no licence named, MLX preset), {app:eca} (also in Emacs, VS Code, Neovim and IntelliJ) and {app:draggy} (undoable diffs, Apple silicon only).',
      '**Neovim:** {app:codecompanion-nvim}, whose [installation page](https://codecompanion.olimorris.dev/installation) lists Neovim 0.12 or later and names no operating system. **A terminal-first workspace with an editor:** {app:terax} lists Apple silicon and Intel DMGs and names MLX, and the [terminal agents list](/power-local-llm/best-local-terminal-coding-agents) covers that job.',
      '**Another system or condition:** the lists for [Windows](/power-local-llm/best-local-ai-code-assistants-for-windows) and [open-source assistants](/power-local-llm/best-local-ai-code-assistants-open-source), plus [agents for Mac](/power-local-llm/best-local-ai-agents-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'zed',
      role: 'A Code Editor With Local Model Support Built In',
      bestFor: 'Switching to a new editor',
      why: '**Zed is a code editor with a built-in AI agent and Inline Assistant that work with Ollama, LM Studio, llama.cpp or an OpenAI-compatible server you run, according to its [guide to local models](https://zed.dev/docs/ai/use-a-local-model).** Its [installation page](https://zed.dev/docs/installation) lists macOS 12 or later on Apple and Intel processors and offers a download or `brew install --cask zed`. The editor is free, and its [plans page](https://zed.dev/docs/ai/plans-and-usage) says free users can bring their own API keys or use edit predictions from a local model.',
      skip: 'Skip it if you want to stay in VS Code or JetBrains, or if you rely on Zed’s hosted models and edit predictions: the plans page says both need a paid plan. The guide says Ollama’s context defaults to 4096 tokens unless you set `context_window` or `max_tokens`, so check that before a long chat.',
    },
    {
      slug: 'twinny',
      role: 'Completion and Chat in VS Code on a Local Model',
      bestFor: 'VS Code completion and chat',
      why: '**Twinny is an MIT-licensed VS Code extension for code completion, chat and inline edits from a model server you run, such as Ollama, LM Studio or llama.cpp.** Its [README](https://github.com/twinnydotdev/twinny) says it needs VS Code 1.93 or newer, has no telemetry and no sign-in, and finds those servers on their usual ports at first start. The [quick start](https://docs.twinny.dev/getting-started/quick-start/) notes that inline edit uses Cmd+I on macOS and pulls a small base model for completion and a larger instruct model for chat.',
      skip: 'Skip it if you work in JetBrains IDEs or want a desktop app: the README and the quick start name only VS Code. The quick start says a machine with less than 8 GB of memory or no GPU should look at smaller models, so check your Mac’s memory before you pull a chat model.',
    },
    {
      slug: 'cline',
      role: 'An Agent for VS Code and JetBrains That Asks Before It Edits',
      bestFor: 'An agent with approvals',
      why: '**Cline is an Apache-2.0 coding agent for VS Code and JetBrains IDEs that also ships a command-line tool and, in its README’s words, a native app for macOS and Windows.** The [README](https://github.com/cline/cline) says every file edit and terminal command requires your approval unless you turn on auto-approve, and lists Ollama and LM Studio for local models. The [local-models page](https://docs.cline.bot/running-models-locally/overview) gives default server addresses and pairs 16 to 32 GB of RAM with small or quantized models.',
      skip: 'Skip it if the company’s plans matter to you: Cline’s [announcement](https://cline.bot/announcement) says the team is joining Replit and that new account sign-ups closed on 16 December 2026, while the Apache 2.0 source and documentation stay on GitHub. Cline needs a model provider before it does anything, and an agent that runs many steps on a hosted provider is billed by that provider.',
    },
    {
      slug: 'kilo-code',
      role: 'One Agent for VS Code, JetBrains, the Terminal and an Apple Silicon Desktop App',
      bestFor: 'An agent across several surfaces',
      why: '**Kilo Code is an MIT-licensed coding agent that runs as a VS Code extension, a JetBrains plugin, a command-line tool and a desktop app.** The [Kilo Desktop page](https://kilo.ai/docs/desktop/installation) lists macOS on Apple silicon, and the [README](https://github.com/Kilo-Org/kilocode) offers CLI downloads for Apple silicon and Intel Macs and a Homebrew install. Its [Ollama page](https://kilo.ai/local-models/ollama) covers running a local model and says to leave memory for your IDE, repository index and context window.',
      skip: 'Skip it if you want nothing but the model on the network or if a change of owner matters: the Ollama page says sign-in, updates, remote MCP servers, telemetry choices, Cloud Agents and hosted code review have their own data paths. Anaconda announced the acquisition on 15 July 2026, and its [press release](https://anaconda.com/press/anaconda-acquires-kilo-code) says Kilo remains available with no changes to existing products, plans or support for current users.',
    },
    {
      slug: 'devoxxgenie',
      role: 'IntelliJ IDEA Assistant That Names MLX Servers for Apple Silicon',
      bestFor: 'IntelliJ IDEA with MLX servers',
      why: '**DevoxxGenie is a free, MIT-licensed plugin for IntelliJ IDEA that adds chat, inline completion and an agent, with local models from Ollama, LM Studio, llama.cpp and other servers.** Its [README](https://github.com/devoxx/DevoxxGenieIDEAPlugin) names two MLX servers for Apple silicon, Nativ and Rapid-MLX, and Exo for pooling several Apple silicon devices into one cluster. The [agent documentation](https://genie.devoxx.com/docs/features/agent-mode) says write tools need your approval by default and show a diff first.',
      skip: 'Skip it if you use another JetBrains IDE or an older IntelliJ build: the README lists IntelliJ 2023.3.4 as the minimum and names no other JetBrains IDE. The README marks its Rapid-MLX note as not yet tested against a live server, and the agent documentation calls the command blacklist a guardrail, not a sandbox.',
    },
    {
      slug: 'bodega-one-code',
      role: 'A Free Beta Coding App With an MLX Preset and an Air-Gap Mode',
      bestFor: 'A desktop app with MLX',
      why: '**Bodega One Code is a free coding app that its maker calls an open beta for macOS, Windows and Linux; it brings no model of its own and connects to one you run.** The [download page](https://www.bodegaone.ai/download) lists macOS 12 or later with separate Apple silicon and Intel DMGs that are signed and notarized, and the [providers page](https://www.bodegaone.ai/docs/code/models-providers) lists an MLX preset for M1 through M4 next to Ollama, LM Studio and llama.cpp.',
      skip: 'Skip it if you need open-source code or a finished release: the download page names no licence, reserves all rights and tells you to expect bugs in the beta. Its [air-gap page](https://www.bodegaone.ai/air-gap) says the mode blocks web tools, updates and cloud models, calls its attestation evidence and not proof, and says it does not set operating-system firewall rules.',
    },
    {
      slug: 'eca',
      role: 'One Coding Server With a Mac Desktop App and Editor Plugins',
      bestFor: 'Emacs, Neovim and a desktop app',
      why: '**ECA (Editor Code Assistant) is a free, Apache-2.0 server with clients for Emacs, VS Code, Neovim, IntelliJ, a desktop app and a command-line client.** Its [install page](https://eca.dev/install/) offers the desktop app as a DMG or zip for Apple silicon or Intel, a curl-installed command-line client for macOS and a Homebrew tap for the server, and its [site](https://eca.dev) names Ollama among its providers. By default it asks before any tool that is not read-only, according to the [features page](https://eca.dev/features/).',
      skip: 'Skip it if you rely on inline completion or want a signed first launch: the features page labels completion alpha, and the install page says Gatekeeper may block the first launch of an unsigned desktop build, which you open with a right-click. One configuration file drives every editor, so expect to edit it for local models.',
    },
    {
      slug: 'draggy',
      role: 'A Desktop Coding Agent With Undoable Diffs for Apple Silicon',
      bestFor: 'A desktop agent, not a plugin',
      why: '**Draggy is a free desktop app that its README calls a local AI assistant and coding agent for Windows, macOS and Linux.** The README says the macOS download is a zip for Apple silicon only, that local models run through an embedded llama.cpp with CUDA, Metal or Vulkan support, and that there is no account and no telemetry; its [documentation](https://docs.draggy.org/projects) says a step that changes a file shows a diff with an Undo button.',
      skip: 'Skip it if you want assistance inside your editor or have an Intel Mac. The [README](https://github.com/Lucki74/draggy) says the Mac command sandbox is a Debian virtual machine on Apple silicon, and the [maker’s site](https://draggy.org) says the build is not yet signed with a developer certificate, so macOS shows a warning on first run.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Editor, Chip, Memory and Install Route',
    items: [
      '**Start with your editor.** Plugins are built for one editor or a few, and each pick’s text names the ones it covers. Xcode is separate: Apple’s documentation describes its own Locally Hosted provider, and the server must offer the Chat Completions API.',
      '**Check your Mac’s chip.** Kilo Desktop and Draggy list Apple silicon only, while Zed, Bodega One Code and ECA list Intel builds too; the makers’ pages are linked in each pick.',
      '**Plan the model server and the memory.** Kilo’s Ollama page says to leave memory for your IDE, repository index and context window, and the Twinny quick start says machines with less than 8 GB of memory should look at smaller models. DevoxxGenie, Bodega One Code and Terax name MLX; this page did not run or compare them.',
      '**Decide between completion, chat and an agent.** Completion suggests text while you type, chat answers questions about code and an agent edits files and runs commands. Twinny’s quick start pulls a base model for completion and an instruct model for chat, so a chat model alone may not fit completion.',
      '**Keep write approvals on.** Cline, DevoxxGenie and ECA describe approvals before edits or tool calls; read what each mode allows before you switch one off.',
      '**Read the first-launch prompts.** Draggy’s builds are unsigned and ECA’s desktop build may be blocked by Gatekeeper, while Bodega One Code says its macOS builds are signed and notarized; install only from the maker’s own page.',
    ],
  },
  all: {
    title: 'All {N} Mac Code Assistant and IDE Plugin Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged code assistants and IDE plugins and whose record lists Mac under platforms. Besides editor extensions it holds terminal coding agents, agent runners and desktop clients that also help with code, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models carry their own licences.',
      'The statements about the Mac, such as macOS and chip limits, install routes and named model servers, come from each maker’s website, README or documentation, linked in the picks. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about completion quality or speed. Several picks also appear on the parent list because editor plugins are not tied to one operating system; this page ranks them by what the makers say about the Mac.',
      'An app is only listed with its own PromptQuorum review, and Xcode’s built-in assistant is not in the directory and not covered beyond Apple’s own documentation. Apps with no dated update are shown without a date, never as “no update”, and terminal coding agents stay out of the picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a local model means nothing goes online.** The model may run on your Mac while the tool also offers cloud providers, remote MCP servers, updates or telemetry; Kilo’s [Ollama page](https://kilo.ai/local-models/ollama) lists sign-in, updates, remote MCP servers, Cloud Agents and hosted code review as separate data paths. Check the Runs column and each tool’s own documentation.',
      '**Looking for these tools in Xcode.** Apple’s [documentation](https://developer.apple.com/documentation/xcode/setting-up-coding-intelligence) describes Xcode’s own Locally Hosted provider, which needs a server with the Chat Completions API at `/v1/models` and `/v1/chat/completions`; the makers’ pages read for this list do not name Xcode.',
      '**Installing an Apple silicon app on an Intel Mac.** [Kilo Desktop’s page](https://kilo.ai/docs/desktop/installation) lists Apple silicon and [Draggy’s README](https://github.com/Lucki74/draggy) says the macOS build is Apple silicon only, so check your chip under About This Mac first.',
      '**Pulling a model that leaves no memory for the editor.** Kilo’s Ollama page says to leave headroom for your IDE, repository index and context window, and Zed’s guide says Ollama’s context defaults to 4096 tokens; test with a small model first.',
      '**Letting an agent edit files without reading what it can do.** An agent can write files and run shell commands with the access of your user account, and some modes skip approvals; keep approvals on for code you care about and review the diffs. This page is general information, not security or legal advice.',
      '**Trusting an old recommendation.** Plugins change owners and status: Cline announced it is joining Replit and Anaconda announced it acquired Kilo Code; check the update date and the project’s own page before you build a team setup on one.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI code assistant for Mac?', a: 'It depends on your editor and your Mac’s chip. Zed is an editor with local model support built in, Twinny and Cline cover VS Code, DevoxxGenie covers IntelliJ IDEA, and Kilo Desktop, Bodega One Code, ECA and Draggy are desktop apps. Start with the one for your editor and keep write approvals on.' },
      { q: 'Can I use a local model in Xcode?', a: 'Yes, according to Apple. Its [documentation](https://developer.apple.com/documentation/xcode/setting-up-coding-intelligence) says to add a chat provider under Intelligence settings, choose Locally Hosted and enter a port, and that the server must support the Chat Completions API. [Ollama’s Xcode guide](https://docs.ollama.com/integrations/xcode) gives port 11434 for a local Ollama server and lists Apple Intelligence as a prerequisite.' },
      { q: 'Which of these work with MLX models on Apple silicon?', a: 'Three makers name MLX: the DevoxxGenie README names the MLX servers Nativ and Rapid-MLX, Bodega One Code lists an MLX preset for M1 through M4, and Terax names MLX among its local providers. PromptQuorum did not run them; for the servers themselves see the [inference engines list](/power-local-llm/best-local-inference-engines) and the [MLX, Ollama and llama.cpp comparison](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).' },
      { q: 'Which of these run on an Intel Mac?', a: 'According to the makers, Zed lists Apple and Intel processors, ECA offers a desktop build for Intel, Bodega One Code lists an Intel DMG and Kilo’s CLI has an Intel download. Kilo Desktop and Draggy list Apple silicon only, and editor plugins depend on the editor you run them in.' },
      { q: 'Do these tools work without the internet?', a: 'The model can run on your Mac, but a tool is not automatically offline. You download a model once, and Kilo’s Ollama page says sign-in, updates, remote MCP servers and hosted features have their own data paths. Bodega One Code describes an air-gap mode, and its page says the attestation is evidence, not proof.' },
      { q: 'How much memory does a Mac need for local coding?', a: 'The makers give no single number. Cline’s local-models page pairs 16 to 32 GB of RAM with small or quantized models, and the Twinny quick start says machines with less than 8 GB of memory or no GPU should use smaller models. For model choices by hardware, see [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding).' },
      { q: 'Is there a local alternative to GitHub Copilot on a Mac?', a: 'Twinny is a free VS Code extension for completion and chat from a model server you run, and Zed has a built-in assistant that works with local servers. The guide to [replacing GitHub Copilot with a local LLM](/power-local-llm/replace-github-copilot-with-local-llm) covers setup and trade-offs.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s own website, README, documentation or release page, linked in the text next to the statement it supports.',
      '[Apple documentation: Setting up coding intelligence](https://developer.apple.com/documentation/xcode/setting-up-coding-intelligence) and [Ollama’s Xcode guide](https://docs.ollama.com/integrations/xcode): the Locally Hosted provider in Xcode.',
      '[Zed installation](https://zed.dev/docs/installation), [guide to local models](https://zed.dev/docs/ai/use-a-local-model) and [plans](https://zed.dev/docs/ai/plans-and-usage): macOS limits, local servers and paid parts.',
      '[Kilo Desktop installation](https://kilo.ai/docs/desktop/installation), [Kilo local-model page](https://kilo.ai/local-models/ollama) and [Anaconda press release](https://anaconda.com/press/anaconda-acquires-kilo-code): Apple silicon, data paths and the change of owner.',
      '[Cline README](https://github.com/cline/cline), [local-models page](https://docs.cline.bot/running-models-locally/overview) and [announcement](https://cline.bot/announcement): macOS app, hardware notes and the move to Replit.',
      '[DevoxxGenie README](https://github.com/devoxx/DevoxxGenieIDEAPlugin) and [Bodega One Code download page](https://www.bodegaone.ai/download): MLX servers, builds and signing.',
      '[ECA install page](https://eca.dev/install/) and [Draggy README](https://github.com/Lucki74/draggy): Mac installs and sandbox.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the parent list with picks for every editor and system.',
      '[Best Local AI Code Assistants for Windows](/power-local-llm/best-local-ai-code-assistants-for-windows) and [open-source code assistants](/power-local-llm/best-local-ai-code-assistants-open-source): the sibling lists.',
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac): the neighbour lists for agents that work from the terminal or on their own.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): chat apps and runners for the Mac.',
      '[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm) and [Best IDE Plugins for Local LLMs](/power-local-llm/best-local-llm-ide-plugins-2026): the comparison and plugin guides.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Code assistants', 'macOS', 'Local AI'],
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
  slug: 'best-local-ai-code-assistants-for-mac',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-code-assistants',
  roundup: { cats: ['code-assistants-ide-plugins'], plat: 'mac', exclude: ['libredb-studio', 'aqbot', 'skales', 'dodaios', 'ecc'], include: ['draggy'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
