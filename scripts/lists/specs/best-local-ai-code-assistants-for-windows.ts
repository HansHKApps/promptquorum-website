import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-code-assistants-for-windows/de'
import { copy as fr } from './best-local-ai-code-assistants-for-windows/fr'
import { copy as ja } from './best-local-ai-code-assistants-for-windows/ja'
import { copy as zh } from './best-local-ai-code-assistants-for-windows/zh'
import { copy as es } from './best-local-ai-code-assistants-for-windows/es'
import { copy as pt } from './best-local-ai-code-assistants-for-windows/pt'
import { copy as ar } from './best-local-ai-code-assistants-for-windows/ar'
import { copy as ko } from './best-local-ai-code-assistants-for-windows/ko'

// Sub-list of best-local-ai-code-assistants (wave 3): "which local AI code assistant should I pick on Windows?"
// Editor plugins are not tied to one operating system, so the picks are chosen by what the makers state about Windows:
// Windows versions and architectures, winget / installer / portable routes, Visual Studio, unsigned-build prompts, WSL and admin rights.
// Visual Studio's built-in bring-your-own-model setting is not in the directory: it is covered in the text from Microsoft's own post.
// Each pick read on the maker's own pages on 2026-12-26. DevoxxGenie (README names no operating system) and ECA (native Windows installers "planned")
// are mentioned, not picked.
export const en: ListCopy = {
  title: 'Best Local AI Code Assistants for Windows: 8 Picks for Visual Studio, VS Code and More',
  seoTitle: 'Best Local AI Code Assistants for Windows: 8 Picks',
  metaDescription: 'Eight local AI code assistants for Windows: Inferpal, Zed, Kilo Code, Cline, Twinny and more, by editor, Windows version, install route and licence.',
  twitterDescription: 'Which local AI code assistant should you pick on Windows? Eight picks by editor, Windows version, install route and licence, with facts from the app records and the makers’ own pages.',
  intro: 'Eight tools cover the main ways to get chat, completion or an agent for code from a model on your own Windows PC: {app:inferpal}, {app:zed}, {app:kilo-code}, {app:cline}, {app:twinny}, {app:bodega-one-code}, {app:draggy} and {app:terax}. This list goes by what the makers say about Windows: supported versions and processors, how each one installs, which editors it works in and what Windows shows on first launch; the [list for all systems](/power-local-llm/best-local-ai-code-assistants) covers the wider field. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged code assistants and IDE plugins.',
  audience: 'Windows users who write code and want chat, completion or an agent in their editor or a desktop app, with a model that runs on their own PC or a server they control',
  readTime: '9 min read',
  primaryTerm: 'best local ai code assistant for windows',
  targetKeywords: ['local ai coding assistant windows', 'ollama code assistant windows', 'local copilot alternative windows', 'visual studio local llm', 'visual studio ollama', 'vs code local model windows', 'zed windows local model', 'offline code completion windows'],
  leadAnswerBlock: '**Pick by the editor you use on Windows: Inferpal for Visual Studio, Twinny or Cline for VS Code, Zed for a new editor with local models built in, and Kilo Code or Draggy if you want a desktop app. Visual Studio also has its own bring-your-own-model setting.**',
  quickAnswer: {
    question: 'Which local AI code assistant should I pick on Windows?',
    answer: 'It depends on the editor you use and on your PC. Inferpal covers Visual Studio and VS Code, Twinny and Cline cover VS Code, Zed is an editor that works with local models out of the box, and Kilo Code, Bodega One Code, Draggy and Terax are desktop apps. Visual Studio also has a built-in bring-your-own-model setting that Microsoft describes in its own post.',
    bullets: [
      'Visual Studio: Inferpal (free, GPL-3.0) lists Visual Studio 2026 and 2022 from 17.14 and VS Code; Microsoft’s own bring-your-own-model setting, which is not in the directory, lists Ollama and a custom endpoint.',
      'VS Code: Twinny (freemium, MIT) for completion and chat; Cline (free, Apache-2.0) for an agent with approvals.',
      'A new editor: Zed (freemium, GPL-3.0-or-later with Apache-2.0 parts) lists Windows 11 22H2 or later and Windows 10 1903 or later on x64 and Arm64, and installs with winget.',
      'Desktop apps: Kilo Code (x64 and ARM64), Bodega One Code (free beta, x64, unsigned installer), Draggy (command sandbox through WSL) and Terax (EXE and MSI).',
      'JetBrains IDEs: Kilo Code and Cline list JetBrains plugins; DevoxxGenie’s README names IntelliJ IDEA 2023.3.4 or later and no operating system.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI code assistants are picked for Windows by editor, Windows version and processor, install route and what Windows shows on first launch, with price, platforms and licence read from each app’s directory record.',
    plain: 'A code assistant adds chat, completion or an agent that edits files. “Local” means the model runs on your own PC through a server such as Ollama or LM Studio instead of a cloud service; most of these tools also accept cloud models, so check the Runs column and your settings.',
    items: [
      'Editors and IDEs: {app:inferpal} (Visual Studio and VS Code), {app:twinny} and {app:cline} for VS Code, {app:zed} (an editor with local models built in).',
      'Desktop apps: {app:kilo-code} (x64 and ARM64), {app:bodega-one-code} (free beta), {app:draggy} (WSL sandbox) and {app:terax} (EXE and MSI).',
      'Visual Studio has its own bring-your-own-model setting in Microsoft’s post; it is not in the directory, so it has no row in the table.',
      'Check the PC first: Zed needs a DirectX 11 GPU, Bodega One Code and Terax list no Windows ARM build, and Draggy’s install sets up WSL and may ask for administrator rights.',
      'An agent can edit files and run commands, so keep write approvals on and read what each mode allows.',
    ],
  },
  which: {
    title: 'Which Assistant for Which Situation on Windows',
    text: '**Check your editor and your PC first, then choose by how you want to install and which local model server you run.** This page covers Windows only; the [list for all systems](/power-local-llm/best-local-ai-code-assistants) has the wider field, and each line below names the tool to try first.',
    items: [
      '**Visual Studio:** {app:inferpal}, whose site lists Visual Studio 2026 and 2022 from 17.14. Microsoft’s own [post](https://devblogs.microsoft.com/visualstudio/bring-your-own-model-is-now-generally-available-in-visual-studio/) describes a built-in bring-your-own-model setting with Ollama or a custom endpoint, says no GitHub sign-in is required and says administrators can turn it off by policy; that setting is not in the directory.',
      '**VS Code, completion and chat on a local model:** {app:twinny}. **VS Code, an agent that asks before it edits:** {app:cline}, which also has a native Windows app.',
      '**A new editor with an agent and local models built in:** {app:zed}, with a winget install. **JetBrains IDEs:** {app:kilo-code} and {app:cline} list JetBrains plugins; {app:devoxxgenie} is an IntelliJ IDEA plugin whose README names no operating system.',
      '**A desktop app instead of a plugin:** {app:kilo-code} (x64 and ARM64), {app:bodega-one-code} (free beta, no licence named), {app:draggy} (undoable diffs, commands in a WSL sandbox) and {app:terax} (terminal-first workspace with an editor).',
      '**A work PC where you cannot run an installer:** {app:bodega-one-code} offers a portable zip and a per-user installer without an administrator prompt; {app:draggy}’s install sets up WSL and may ask for administrator rights.',
      '**Another system or condition:** the lists for [Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) and [open-source assistants](/power-local-llm/best-local-ai-code-assistants-open-source), plus [agents for Windows](/power-local-llm/best-local-ai-agents-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'inferpal',
      role: 'A Coding Agent for Visual Studio and VS Code on Your Own Model',
      bestFor: 'Visual Studio and VS Code',
      why: '**Inferpal is a free GPL-3.0 coding agent for Visual Studio and VS Code that plans, edits, builds and debugs code with a model you run yourself.** Its [site](https://inferpal.estaxnet.fr) lists Visual Studio 2026 and 2022 from 17.14, installs from the Visual Studio Marketplace or the VS Code Extensions view, and lists Ollama, LM Studio, llama.cpp, vLLM and any OpenAI-compatible server. The [README](https://github.com/EstaxNet/Inferpal) lists Windows x64 for its VS Code build, and the site says every write, command and web call asks for approval.',
      skip: 'Skip it if you work in JetBrains IDEs, Zed or Neovim and want every feature: the site says ghost text and the debugger features are limited to Visual Studio and VS Code, and other editors use an Agent Client Protocol package from the GitHub release. It needs a model server first, and the site says web searches and page fetches ask first while package-name checks against public registries can be turned off.',
    },
    {
      slug: 'zed',
      role: 'A Code Editor With Local Model Support Built In',
      bestFor: 'Switching to a new editor',
      why: '**Zed is a code editor with a built-in AI agent and Inline Assistant that work with Ollama, LM Studio, llama.cpp or an OpenAI-compatible server you run, according to its [guide to local models](https://zed.dev/docs/ai/use-a-local-model).** Its [installation page](https://zed.dev/docs/installation) lists Windows 11 22H2 or later and Windows 10 1903 or later, 64-bit, on x64 or Arm64 processors, and gives `winget install -e --id ZedIndustries.Zed`. The editor is free, and its [plans page](https://zed.dev/docs/ai/plans-and-usage) says free users can bring their own API keys or use edit predictions from a local model.',
      skip: 'Skip it if your PC has no GPU that supports DirectX 11 or runs on the Microsoft Basic Display Adapter: the installation page asks for a DirectX 11 GPU and a current NVIDIA, AMD, Intel or Qualcomm driver. Skip it too if you want to stay in Visual Studio, VS Code or JetBrains, or rely on its hosted models and edit predictions, which the plans page says need a paid plan.',
    },
    {
      slug: 'kilo-code',
      role: 'One Agent for VS Code, JetBrains, the Terminal and a Windows Desktop App',
      bestFor: 'An agent across several surfaces',
      why: '**Kilo Code is an MIT-licensed coding agent that runs as a VS Code extension, a JetBrains plugin, a command-line tool and a desktop app.** The [Kilo Desktop page](https://kilo.ai/docs/desktop/installation) lists Windows on x64 or ARM64 as a native installer, and the [README](https://github.com/Kilo-Org/kilocode) offers a Windows x64 command-line download. Its [Ollama page](https://kilo.ai/local-models/ollama) covers running a local model and says to leave memory for your IDE, repository index and context window.',
      skip: 'Skip it if you want nothing but the model on the network or if a change of owner matters: the Ollama page says sign-in, updates, remote MCP servers, telemetry choices, Cloud Agents and hosted code review have their own data paths. Anaconda announced the acquisition on 15 July 2026, and its [press release](https://anaconda.com/press/anaconda-acquires-kilo-code) says Kilo remains available with no changes to existing products, plans or support for current users.',
    },
    {
      slug: 'cline',
      role: 'An Agent for VS Code and JetBrains That Asks Before It Edits',
      bestFor: 'An agent with approvals',
      why: '**Cline is an Apache-2.0 coding agent for VS Code and JetBrains IDEs that also ships a command-line tool and, in its README’s words, a native app for macOS and Windows.** The [README](https://github.com/cline/cline) says every file edit and terminal command requires your approval unless you turn on auto-approve, and lists Ollama and LM Studio for local models. The [local-models page](https://docs.cline.bot/running-models-locally/overview) gives default server addresses and pairs 16 to 32 GB of RAM with small or quantized models.',
      skip: 'Skip it if the company’s plans matter to you: Cline’s [announcement](https://cline.bot/announcement) says the team is joining Replit and that new account sign-ups closed on 16 December 2026, while the Apache 2.0 source and documentation stay on GitHub. Cline needs a model provider before it does anything, and an agent that runs many steps on a hosted provider is billed by that provider.',
    },
    {
      slug: 'twinny',
      role: 'Completion and Chat in VS Code on a Local Model',
      bestFor: 'VS Code completion and chat',
      why: '**Twinny is an MIT-licensed VS Code extension for code completion, chat and inline edits from a model server you run, such as Ollama, LM Studio or llama.cpp.** Its [README](https://github.com/twinnydotdev/twinny) says it needs VS Code 1.93 or newer, has no telemetry and no sign-in, and finds those servers on their usual ports at first start. The [quick start](https://docs.twinny.dev/getting-started/quick-start/) gives Ctrl+I for an inline edit and Ctrl+Shift+Enter to accept it, and pulls a small base model for completion and a larger instruct model for chat.',
      skip: 'Skip it if you work in Visual Studio or JetBrains IDEs or want a desktop app: the README and the quick start name only VS Code and mention no Windows-specific setup. The quick start says a machine with less than 8 GB of memory or no GPU should look at smaller models, so check your PC before you pull a chat model.',
    },
    {
      slug: 'bodega-one-code',
      role: 'A Free Beta Coding App With Portable and Per-User Installs',
      bestFor: 'A desktop app on a locked-down PC',
      why: '**Bodega One Code is a free coding app that its maker calls an open beta for macOS, Windows and Linux; it brings no model of its own and connects to one you run.** The [download page](https://www.bodegaone.ai/download) lists Windows 10 or 11, 64-bit, with a PowerShell one-liner for a portable build, a per-user installer with no administrator prompt and a portable zip for locked-down or corporate machines, and the [providers page](https://www.bodegaone.ai/docs/code/models-providers) lists Ollama, LM Studio and llama.cpp.',
      skip: 'Skip it if you need open-source code, a signed installer or a Windows on Arm build: the download page names no licence, reserves all rights, says the installer is unsigned during the beta so Windows SmartScreen will warn, and lists no Windows ARM64 build. Its [air-gap page](https://www.bodegaone.ai/air-gap) calls the mode’s attestation evidence and not proof.',
    },
    {
      slug: 'draggy',
      role: 'A Desktop Coding Agent With Undoable Diffs and a WSL Command Sandbox',
      bestFor: 'A desktop agent with a sandbox',
      why: '**Draggy is a free desktop app that its README calls a local AI assistant and coding agent for Windows, macOS and Linux.** The README says Windows gets a `.exe` installer, local models run through an embedded llama.cpp with CUDA, Metal or Vulkan support or through a server such as Ollama or LM Studio, and there is no account and no telemetry. Its commands run in a sandbox, which on Windows is a WSL container, and its [documentation](https://docs.draggy.org/projects) says a step that changes a file shows a diff with an Undo button.',
      skip: 'Skip it if you cannot install WSL or want assistance inside your editor. The [README](https://github.com/Lucki74/draggy) says a new install sets up WSL, so Windows asks for administrator rights and may need a restart, and the [maker’s site](https://draggy.org) says the build is not yet signed with a developer certificate, so Windows shows a warning on first run.',
    },
    {
      slug: 'terax',
      role: 'A Terminal-First Workspace With an Editor and an AI Panel',
      bestFor: 'A terminal-first workspace',
      why: '**Terax is a free, Apache-2.0 desktop workspace built around a terminal, with a code editor, Git tools and an AI agent panel that works with your own API keys or local models.** The [site](https://terax.app) lists an x64 Windows installer and an MSI package, names Ollama and LM Studio for local models, and says it runs without an account or telemetry. Its [README](https://github.com/crynta/terax-ai) says you point it at your local endpoint in settings, and the site says agents ask for permission, with allow once, deny or allow for the session.',
      skip: 'Skip it if you want help inside an editor you already use: Terax is its own workspace, and the [terminal agents list](/power-local-llm/best-local-terminal-coding-agents) covers that job. The site lists no Windows ARM build and no minimum Windows version, and says an Ask Terax request made with your own key goes straight to that provider, so a local model needs the endpoint set up first.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Editor, Windows Version, Processor and Install Route',
    items: [
      '**Start with your editor.** Plugins are built for one editor or a few, and each pick’s text names the ones it covers. Visual Studio’s built-in bring-your-own-model setting is separate: Microsoft’s post lists Ollama and a custom endpoint, and it is not in the directory.',
      '**Check your Windows version and processor.** Zed lists Windows 11 22H2 or later and Windows 10 1903 or later on x64 and Arm64, Kilo Desktop lists x64 and ARM64, and Bodega One Code and Terax list no Windows ARM build; the makers’ pages are linked in each pick.',
      '**Plan the model server and the memory.** Kilo’s Ollama page says to leave memory for your IDE, repository index and context window, and the Twinny quick start says machines with less than 8 GB of memory or no GPU should look at smaller models. This page did not run or compare these apps.',
      '**Decide between completion, chat and an agent.** Completion suggests text while you type, chat answers questions about code and an agent edits files and runs commands. Twinny’s quick start pulls a base model for completion and an instruct model for chat, so a chat model alone may not fit completion.',
      '**Keep write approvals on.** Inferpal, Cline and Terax describe approvals before writes, edits or commands; read what each mode allows before you switch one off.',
      '**Read what Windows shows on first launch.** Bodega One Code’s installer and Draggy’s build are unsigned, and Draggy’s install sets up WSL and may ask for administrator rights; install only from the maker’s own page.',
    ],
  },
  all: {
    title: 'All {N} Windows Code Assistant and IDE Plugin Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged code assistants and IDE plugins and whose record lists Windows under platforms. Besides editor extensions it holds terminal coding agents, agent runners and desktop clients that also help with code, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models carry their own licences.',
      'The statements about Windows, such as versions, processors, install routes and what Windows shows on first launch, come from each maker’s website, README or documentation, linked in the picks. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about completion quality or speed. Several picks also appear on the parent list because editor plugins are not tied to one operating system; this page ranks them by what the makers say about Windows.',
      'An app is only listed with its own PromptQuorum review, and Visual Studio’s built-in setting is not in the directory and not covered beyond Microsoft’s own post. DevoxxGenie’s README names no operating system, so it is mentioned and not picked, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a local model means nothing goes online.** The model may run on your PC while the tool also offers cloud providers, remote MCP servers, updates or telemetry; Kilo’s [Ollama page](https://kilo.ai/local-models/ollama) lists sign-in, updates, remote MCP servers, Cloud Agents and hosted code review as separate data paths. Check the Runs column and each tool’s own documentation.',
      '**Clicking through an unsigned-build warning without checking the source.** Bodega One Code’s download page says its installer is unsigned during the beta and that Windows SmartScreen will warn, and Draggy’s site says Windows shows a warning on first run; download only from the maker’s own page and read the prompt.',
      '**Ignoring the processor and the graphics driver.** Zed and Kilo Desktop list Arm64 builds, while Bodega One Code’s page lists no Windows ARM64 build and Terax’s site lists no Windows ARM build; Zed also asks for a DirectX 11 GPU and a current vendor driver, not the Microsoft Basic Display Adapter.',
      '**Expecting a no-admin install from every desktop app.** Draggy’s [README](https://github.com/Lucki74/draggy) says a new install sets up WSL, so Windows asks for administrator rights and may need a restart, while Bodega One Code lists a per-user installer and a portable zip; on a work PC check this first.',
      '**Letting an agent edit files without reading what it can do.** An agent can write files and run shell commands with the access of your user account, and some modes skip approvals; keep approvals on for code you care about and review the diffs. This page is general information, not security or legal advice.',
      '**Trusting an old recommendation.** Plugins change owners and status: Cline announced it is joining Replit and Anaconda announced it acquired Kilo Code; check the update date and the project’s own page before you build a team setup on one.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI code assistant for Windows?', a: 'It depends on your editor and your PC. Inferpal covers Visual Studio and VS Code, Twinny and Cline cover VS Code, Zed is an editor with local model support built in, and Kilo Desktop, Bodega One Code, Draggy and Terax are desktop apps. Start with the one for your editor and keep write approvals on.' },
      { q: 'Can I use a local model in Visual Studio?', a: 'Yes, in two ways. Inferpal lists Visual Studio 2026 and 2022 from 17.14 and works with Ollama or LM Studio. Microsoft’s [post](https://devblogs.microsoft.com/visualstudio/bring-your-own-model-is-now-generally-available-in-visual-studio/) describes a built-in bring-your-own-model setting that lists Ollama and a custom endpoint, with LM Studio through that endpoint, says no GitHub sign-in is required and says administrators can turn it on or off by policy.' },
      { q: 'Which of these run on Windows on Arm?', a: 'According to the makers, Zed lists Arm64 processors and Kilo Desktop lists ARM64. Bodega One Code’s download page lists no Windows ARM64 build and Terax’s site lists no Windows ARM build, and editor plugins depend on the editor you run them in.' },
      { q: 'Which of these work on a PC where I have no administrator rights?', a: 'Bodega One Code’s download page lists a per-user installer with no administrator prompt and a portable zip for locked-down or corporate machines. Draggy’s README says a new install sets up WSL, so Windows asks for administrator rights; for the rest, check each maker’s install page and your IT policy.' },
      { q: 'Do these tools work without the internet?', a: 'The model can run on your PC, but a tool is not automatically offline. You download a model once, and Kilo’s Ollama page says sign-in, updates, remote MCP servers and hosted features have their own data paths. Inferpal’s site says a local model can work offline and that package-name checks against public registries can be turned off.' },
      { q: 'How much memory does a Windows PC need for local coding?', a: 'The makers give no single number. Cline’s local-models page pairs 16 to 32 GB of RAM with small or quantized models, and the Twinny quick start says machines with less than 8 GB of memory or no GPU should use smaller models. For model choices by hardware, see [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding).' },
      { q: 'Is there a local alternative to GitHub Copilot on Windows?', a: 'Twinny is a free VS Code extension for completion and chat from a model server you run, Inferpal covers Visual Studio and VS Code, and Zed has a built-in assistant that works with local servers. The guide to [replacing GitHub Copilot with a local LLM](/power-local-llm/replace-github-copilot-with-local-llm) covers setup and trade-offs.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s own website, README, documentation or release page, linked in the text next to the statement it supports.',
      '[Microsoft: Bring your own model in Visual Studio](https://devblogs.microsoft.com/visualstudio/bring-your-own-model-is-now-generally-available-in-visual-studio/): the built-in setting in Visual Studio.',
      '[Inferpal site](https://inferpal.estaxnet.fr) and [Inferpal README](https://github.com/EstaxNet/Inferpal): Visual Studio and VS Code support, model servers and approvals.',
      '[Zed installation](https://zed.dev/docs/installation), [guide to local models](https://zed.dev/docs/ai/use-a-local-model) and [plans](https://zed.dev/docs/ai/plans-and-usage): Windows versions, local servers and paid parts.',
      '[Kilo Desktop installation](https://kilo.ai/docs/desktop/installation), [Kilo local-model page](https://kilo.ai/local-models/ollama) and [Anaconda press release](https://anaconda.com/press/anaconda-acquires-kilo-code): Windows builds, data paths and the change of owner.',
      '[Cline README](https://github.com/cline/cline), [local-models page](https://docs.cline.bot/running-models-locally/overview) and [announcement](https://cline.bot/announcement): Windows app, hardware notes and the move to Replit.',
      '[Bodega One Code download page](https://www.bodegaone.ai/download) and [Draggy README](https://github.com/Lucki74/draggy): Windows installs, signing and WSL.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the parent list with picks for every editor and system.',
      '[Best Local AI Code Assistants for Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) and [open-source code assistants](/power-local-llm/best-local-ai-code-assistants-open-source): the sibling lists.',
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): the neighbour lists for agents that work from the terminal or on their own.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): chat apps and runners for Windows.',
      '[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm) and [Best IDE Plugins for Local LLMs](/power-local-llm/best-local-llm-ide-plugins-2026): the comparison and plugin guides.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Code assistants', 'Windows', 'Local AI'],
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
  slug: 'best-local-ai-code-assistants-for-windows',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-code-assistants',
  roundup: { cats: ['code-assistants-ide-plugins'], plat: 'win', exclude: ['libredb-studio', 'aqbot', 'skales', 'dodaios', 'ecc'], include: ['draggy', 'terax'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
