import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-code-assistants/de'
import { copy as fr } from './best-local-ai-code-assistants/fr'
import { copy as ja } from './best-local-ai-code-assistants/ja'
import { copy as zh } from './best-local-ai-code-assistants/zh'
import { copy as es } from './best-local-ai-code-assistants/es'
import { copy as pt } from './best-local-ai-code-assistants/pt'
import { copy as ar } from './best-local-ai-code-assistants/ar'
import { copy as ko } from './best-local-ai-code-assistants/ko'

// List #14 (wave 1): code assistants and IDE plugins. Question answered: "which local AI code assistant or IDE plugin should I pick for chat and completion in my editor with a model on my own machine?"
// Terminal coding agents and autonomous agents are different jobs and are not picks. Related pages: the comparison guide, best-ai-coding-assistant-local-llm (editorial comparison),
// best-local-llm-ide-plugins-2026 (held, one-way link only) and replace-github-copilot-with-local-llm (held, one-way link only).
export const en: ListCopy = {
  title: 'Best Local AI Code Assistants: 8 Picks for VS Code, JetBrains and More',
  seoTitle: 'Best Local AI Code Assistants: 8 Picks for Your Editor',
  metaDescription: 'Eight local AI code assistants for VS Code, JetBrains, Visual Studio, Neovim and Zed: Twinny, Cline, Kilo Code, DevoxxGenie and more. Platforms, licence.',
  twitterDescription: 'Which local AI code assistant should you pick? Eight picks for VS Code, JetBrains, Visual Studio, Neovim and Zed, with price, platforms and licence from the app records.',
  intro: 'Eight tools cover the main ways to get chat, completion or an agent in your editor from a model on your own machine: {app:twinny}, {app:cline}, {app:kilo-code}, {app:devoxxgenie}, {app:inferpal}, {app:codecompanion-nvim}, {app:eca} and {app:zed}. This list tells you which one to pick for the editor you use. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged code assistants and IDE plugins.',
  audience: 'Developers who want chat, completion or an agent inside their editor and want the model to run on their own computer or a server they control',
  readTime: '9 min read',
  primaryTerm: 'best local ai code assistant',
  targetKeywords: ['best local ai code assistant', 'local ai coding assistant', 'local copilot alternative', 'local code assistant for jetbrains', 'ollama code assistant', 'offline code completion', 'neovim local llm plugin', 'local llm coding assistant'],
  leadAnswerBlock: '**Pick by your editor: Twinny for completion and chat in VS Code, Cline or Kilo Code for file-editing agents, DevoxxGenie for IntelliJ IDEA, Inferpal for Visual Studio, CodeCompanion.nvim for Neovim, ECA for Emacs or several editors. Or choose the Zed editor instead of a plugin.**',
  quickAnswer: {
    question: 'Which local AI code assistant should I pick?',
    answer: 'It depends on your editor, because each plugin is built for different ones. Pick the tool made for your editor, point it at a model server such as Ollama or LM Studio, and keep write approvals on. Agents that edit files and run commands lean harder on the model than completion does: the Twinny, Kilo Code and CodeCompanion.nvim documentation each warn that small local models can call tools badly or stop partway.',
    bullets: [
      'VS Code: Twinny (freemium, MIT) for completion and chat; Cline (free, Apache-2.0) or Kilo Code (freemium, MIT) for an agent.',
      'JetBrains: DevoxxGenie for IntelliJ IDEA (free, MIT); Kilo Code and Cline also list JetBrains plugins.',
      'Visual Studio: Inferpal (free, GPL-3.0). Neovim: CodeCompanion.nvim (free, Apache-2.0). Emacs and several editors: ECA (free, Apache-2.0).',
      'A different editor instead of a plugin: Zed (freemium, GPL-3.0-or-later, some components Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI code assistants and editors are picked by the editor they work in, with price, platforms and licence read from each app’s directory record.',
    plain: 'A code assistant adds chat, completion or an agent to your editor. “Local” means the model runs on your own computer through a server such as Ollama or LM Studio instead of a cloud service; most of these tools also accept cloud models, so check the Runs column and your settings.',
    items: [
      'VS Code: {app:twinny} for completion and chat, {app:cline} and {app:kilo-code} as agents.',
      'JetBrains: {app:devoxxgenie} for IntelliJ IDEA; {app:kilo-code} and {app:cline} also list JetBrains plugins.',
      'Visual Studio: {app:inferpal}. Neovim: {app:codecompanion-nvim}. Emacs and several editors: {app:eca}.',
      'A whole editor with local model support: {app:zed}.',
      'An agent can edit files and run commands, so keep write approvals on and read what each mode allows.',
    ],
  },
  which: {
    title: 'Which Assistant for Which Editor',
    text: '**Pick by editor first, then by what you want the tool to do.** Each line names the tool to try first.',
    items: [
      '**VS Code, completion and chat on a local model:** {app:twinny}. **VS Code, an agent that edits files with your approval:** {app:cline}, or {app:kilo-code} if you also want JetBrains and the terminal.',
      '**IntelliJ IDEA:** {app:devoxxgenie}. **Visual Studio:** {app:inferpal}.',
      '**Neovim:** {app:codecompanion-nvim}. **Emacs, or one setup for several editors:** {app:eca}.',
      '**A new editor instead of a plugin:** {app:zed}; {app:bodega-one-code} is a free coding IDE that its [site](https://www.bodegaone.ai) calls local-first, with Ollama and LM Studio among its supported providers.',
      '**Another agent for VS Code and JetBrains:** {app:zoo-code}, which its [site](https://www.zoocode.dev) describes as built on Roo Code and maintained by its community, with JetBrains listed as a beta. **Continue.dev:** its [website](https://www.continue.dev) says Continue was acquired by Cursor and its [GitHub README](https://github.com/continuedev/continue) says the repository is no longer actively maintained and is read-only, so read its [review](/power-local-llm/continue-dev-review) before you start a new setup on it.',
      '**Terminal coding agents** such as {app:crush} are in the table but are not picks, because this list is about the editor you already use; for agents that work on their own, see [Best Local AI Agents](/power-local-llm/best-local-ai-agents).',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-code-assistants-for-mac), [Windows](/power-local-llm/best-local-ai-code-assistants-for-windows) and [open-source tools](/power-local-llm/best-local-ai-code-assistants-open-source).',
    ],
  },
  picks: [
    {
      slug: 'twinny',
      role: 'Completion and Chat in VS Code on a Local Model',
      bestFor: 'VS Code completion and chat',
      why: '**Twinny is a free, MIT-licensed extension for VS Code that adds code completion, chat, inline edits and code review from a model server you run, such as Ollama, LM Studio or llama.cpp.** The [README](https://github.com/twinnydotdev/twinny) says it has no account and no telemetry, and describes paid licences only for its optional team gateway, not for the extension. The [quick start](https://docs.twinny.dev/getting-started/quick-start/) says it installs from the VS Code Marketplace or Open VSX.',
      skip: 'Skip it if you work in JetBrains IDEs or want a polished agent: the README and the quick start cover only VS Code, and the README labels agent mode experimental. Completion needs a fill-in-the-middle model rather than a chat model, and the README says the project is written and maintained by one person.',
    },
    {
      slug: 'cline',
      role: 'Agent for VS Code and JetBrains That Edits Files With Your Approval',
      bestFor: 'An agent in VS Code or JetBrains',
      why: '**Cline is a free, Apache-2.0 coding agent for VS Code and JetBrains IDEs that plans changes, edits files across a project and runs terminal commands, with a diff for your approval at each step.** The [README](https://github.com/cline/cline) says every file edit and terminal command requires your approval, and its provider table lists Ollama and LM Studio for local models. The [documentation](https://docs.cline.bot) says a local model through Ollama or LM Studio needs no account or API key.',
      skip: 'Skip it if you mainly want suggestions while you type, or if the company’s plans matter to you: Cline’s [announcement](https://cline.bot/announcement) says it is joining Replit and that new account sign-ups are closed, while the Apache-2.0 source and documentation remain available on GitHub. Cline needs a model provider before it does anything, and on a hosted provider an agent that runs many steps is billed by that provider.',
    },
    {
      slug: 'kilo-code',
      role: 'One Agent for VS Code, JetBrains and the Terminal',
      bestFor: 'An agent across several surfaces',
      why: '**Kilo Code is an MIT-licensed coding agent that runs as a VS Code extension, a JetBrains plugin and a command-line tool, and also ships as a desktop app.** The [README](https://github.com/Kilo-Org/kilocode) names VS Code, JetBrains and the CLI, and the docs describe [Kilo Desktop](https://kilo.ai/docs/desktop/installation) as a native app and cover [Ollama](https://kilo.ai/docs/ai-providers/ollama), LM Studio and OpenAI-compatible servers for local models. It is freemium: the README says hosted models are billed at the provider’s rate with no markup, and the Ollama page says a local model needs no API key.',
      skip: 'Skip it if a recent change of owner or network features next to a local model are a problem: Anaconda announced the acquisition on 15 July 2026, and its [press release](https://anaconda.com/press/anaconda-acquires-kilo-code) says Kilo remains available with no changes to existing products, plans or support for current users. Kilo’s [local-model page](https://kilo.ai/local-models/ollama) says that sign-in, updates, remote MCP servers, telemetry choices, Cloud Agents and hosted code review have their own data paths, so an air-gapped setup means configuring each of them. Its [telemetry page](https://kilo.ai/docs/getting-started/settings/product-telemetry) explains how to turn product telemetry off in the JetBrains plugin, VS Code and the CLI.',
    },
    {
      slug: 'devoxxgenie',
      role: 'Chat, Completion and an Agent in IntelliJ IDEA',
      bestFor: 'IntelliJ IDEA',
      why: '**DevoxxGenie is a free, MIT-licensed plugin for IntelliJ IDEA that adds chat, inline completion and an agent, with local models through Ollama, LM Studio, llama.cpp and other local servers or with cloud providers.** The [documentation](https://genie.devoxx.com/docs/features/inline-completion) says inline completion works with Ollama or LM Studio and needs a fill-in-the-middle model, and the [agent page](https://genie.devoxx.com/docs/features/agent-mode) says write operations need your approval by default, with a diff of the pending change. The [README](https://github.com/devoxx/DevoxxGenieIDEAPlugin) lists a minimum IntelliJ IDEA version, so check it before you install.',
      skip: 'Skip it if you use another IDE or an older IntelliJ build, or if you want to run its optional CLI runners unchanged: the [CLI runners documentation](https://genie.devoxx.com/docs/features/cli-runners) lists default arguments for its presets, including --dangerously-skip-permissions for Claude Code, and the arguments are a setting you can edit. The README lists web search, MCP servers and CLI runners for external tools, which can reach other services even when the chat model is local.',
    },
    {
      slug: 'inferpal',
      role: 'Local Coding Agent for Visual Studio and VS Code',
      bestFor: 'Visual Studio',
      why: '**Inferpal is a free, GPL-3.0 coding agent for Visual Studio and VS Code that works with a model server you run, such as Ollama, LM Studio, llama.cpp or vLLM.** The [README](https://github.com/EstaxNet/Inferpal) says it has no account and no telemetry, and the [site](https://inferpal.estaxnet.fr) says every write, command and web call waits for your approval. The site describes fill-in-the-middle ghost-text completion in Visual Studio and VS Code, and says other editors such as JetBrains IDEs and Neovim get the agent through the Agent Client Protocol.',
      skip: 'Skip it if you do not want to run a model server: you set up Ollama or LM Studio yourself, and the README says the model runs on this computer or on a GPU machine you own. The privacy and approval design is the maker’s description, which PromptQuorum did not verify, and the README lists connections beyond your model server: MCP servers you add, web searches or pages the agent asks to read, and a package-name check on a public registry.',
    },
    {
      slug: 'codecompanion-nvim',
      role: 'Chat, Inline Edits and Agent Tools in Neovim',
      bestFor: 'Neovim',
      why: '**CodeCompanion.nvim is a free, Apache-2.0 Neovim plugin that adds chat, inline edits and agent tools, with local models through an Ollama adapter or an OpenAI-compatible server such as llama.cpp, LM Studio or vLLM.** You install it with a Neovim plugin manager and configure it in Lua, as its [installation page](https://codecompanion.olimorris.dev/installation) shows. The [README](https://github.com/olimorris/codecompanion.nvim) also lists MCP servers and agents such as Claude Code and Codex over the Agent Client Protocol.',
      skip: 'Skip it if you do not use Neovim or want a click-through setup. Its [adapter guide](https://codecompanion.olimorris.dev/guides/choosing-an-adapter) says it defaults to GitHub Copilot, so set a local adapter first if your code should stay on your machine. The [tool approvals guide](https://codecompanion.olimorris.dev/guides/tool-approvals) says Auto mode skips the confirmation after edits, YOLO mode runs every tool without asking, and permission rules are not a security boundary.',
    },
    {
      slug: 'eca',
      role: 'One Coding Server for Emacs, VS Code, Neovim and IntelliJ',
      bestFor: 'Emacs and several editors',
      why: '**ECA (Editor Code Assistant) is a free, Apache-2.0 server that gives Emacs, VS Code, Neovim and IntelliJ the same AI chat, rewrite and agent features through one configuration file.** The [site](https://eca.dev) lists those four editors plus a desktop client and a terminal client, names Ollama among its built-in providers and describes LM Studio as an OpenAI-compatible endpoint you can point it to. By default ECA asks before it calls any tool that is not read-only, according to its [tools documentation](https://eca.dev/config/tools/).',
      skip: 'Skip it if you use one editor and want a plain extension, rely on inline completion or work behind an air gap: its [features page](https://eca.dev/features/) labels completion alpha, and its [models documentation](https://eca.dev/config/models/) says model capabilities are retrieved from the models.dev API, with a setting to turn the fetch off and an environment variable to point to a mirror.',
    },
    {
      slug: 'zed',
      role: 'A Code Editor With Local Model Support Built In',
      bestFor: 'Switching editors',
      why: '**Zed is a code editor with a built-in AI agent and Inline Assistant, and its [guide to local models](https://zed.dev/docs/ai/use-a-local-model) says both work with Ollama, LM Studio, llama.cpp or an OpenAI-compatible server you run.** The editor itself is free on Mac, Windows and Linux under GPL-3.0-or-later, with some components under Apache-2.0. Zed’s [plans page](https://zed.dev/docs/ai/plans-and-usage) says hosted models and Zed’s hosted edit predictions need a paid plan, while free users can bring their own API keys or use edit predictions from other providers such as a local model.',
      skip: 'Skip it if you want to keep your current editor, or if you rely on Zed’s hosted edit predictions without a paid plan: the [edit prediction page](https://zed.dev/docs/ai/edit-prediction) says edit prediction has its own provider setup, with Ollama or an OpenAI-compatible completions server as local options. You run the local model server yourself, as the guide to local models describes.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your editor.** Plugins are built for one editor or a few; each pick’s text names the editors it covers, and the table shows platforms.',
      '**Decide between completion, chat and an agent.** Completion suggests text while you type, chat answers questions about your code, and an agent edits files and runs commands. Twinny, DevoxxGenie and Inferpal describe completion as you type on their own pages, while Cline, Kilo Code, CodeCompanion.nvim and ECA lean toward chat and agent work.',
      '**Match the model to the job.** The [Twinny](https://docs.twinny.dev/providers/supported-models/) and [DevoxxGenie](https://genie.devoxx.com/docs/features/inline-completion) documentation says completion needs a fill-in-the-middle model, and the Twinny, [Kilo Code](https://kilo.ai/docs/ai-providers/ollama) and [CodeCompanion.nvim](https://codecompanion.olimorris.dev/guides/running-local-models) documentation warns that small local models can call tools badly or stop partway; check your own hardware and each tool’s model notes.',
      '**Keep write approvals on.** An agent can change many files and run commands; read what each approval mode allows before you switch one off, because some modes skip confirmation entirely.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a local model server does not stop web search, remote MCP servers, telemetry or a cloud provider you add from using the network; read each review’s data-flow section.',
      '**Check the update date and the licence.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; licences here range from MIT and Apache-2.0 to GPL-3.0.',
    ],
  },
  all: {
    title: 'All {N} Code Assistant and IDE Plugin Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged code assistants and IDE plugins. Besides editor extensions it holds terminal coding agents, agent runners and desktop clients that also help with code, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The statements about what each app does come from its maker’s own pages (website, README, documentation, release page or store listing), linked in the text and under Sources. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about completion quality, speed or accuracy. Each app’s PromptQuorum review is linked for further reading.',
      'An app is only listed with its own PromptQuorum review. The picks cover different editors and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”. Terminal coding agents and apps that have gone quiet or been discontinued stay out of the picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a local model means nothing goes online.** The model may run on your computer while the plugin also offers cloud providers, web search, remote MCP servers or telemetry; check the Runs column and each review’s data-flow section.',
      '**Using a chat model for completion.** The Twinny and DevoxxGenie documentation says completion needs a fill-in-the-middle model, and the Twinny documentation adds that instruct models tend to chatter instead of completing.',
      '**Expecting agent results from a small model.** An agent calls tools and edits several files; the Twinny, Kilo Code and CodeCompanion.nvim documentation warns that small local models can call tools badly or stop partway, so start with a small, reversible task.',
      '**Leaving auto-approve switched on.** CodeCompanion.nvim’s Auto mode skips the confirmation after edits and its YOLO mode runs every tool without asking, and DevoxxGenie’s [CLI runners documentation](https://genie.devoxx.com/docs/features/cli-runners) lists presets with flags such as --dangerously-skip-permissions; keep write approvals on for code you care about.',
      '**Keeping the default provider.** CodeCompanion.nvim’s adapter guide says it defaults to GitHub Copilot; set the adapter you want before the first request, and check the provider settings of every plugin you try.',
      '**Trusting an old recommendation.** Plugins change owners and status: Continue’s own README describes its repository as read-only, Cline announced it is joining Replit and Anaconda announced it acquired Kilo Code; check the update date and the project’s own page before you build a team setup on one.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI code assistant?', a: 'It depends on your editor. Twinny covers completion and chat in VS Code, Cline and Kilo Code are agents for VS Code and JetBrains, DevoxxGenie is for IntelliJ IDEA, Inferpal for Visual Studio, CodeCompanion.nvim for Neovim and ECA for Emacs and several editors. Zed is an editor with local model support built in. Start with the one for your editor and keep write approvals on.' },
      { q: 'Can I use a local model for autocomplete in my editor?', a: 'Yes, in some plugins. Twinny, DevoxxGenie and Inferpal describe fill-in-the-middle completion as you type with a model on your own computer, and completion needs a fill-in-the-middle model rather than a chat model. ECA labels its completion alpha, and Zed’s edit predictions have their own provider setup that can use Ollama or an OpenAI-compatible completions server.' },
      { q: 'Is there a local alternative to GitHub Copilot?', a: 'Twinny is a free VS Code extension for completion and chat from a model server you run, and its README describes paid licences only for an optional team gateway. DevoxxGenie, Inferpal and CodeCompanion.nvim add chat, completion or agent tools to IntelliJ IDEA, Visual Studio and Neovim with a model you run yourself. The guide to [replacing GitHub Copilot with a local LLM](/power-local-llm/replace-github-copilot-with-local-llm) covers setup and trade-offs.' },
      { q: 'Which models work for local code completion?', a: 'This list does not benchmark models. The Twinny quick start pulls a small base model for completion and a larger instruct model for chat, and the DevoxxGenie documentation names small coder models for inline completion. For model choices by hardware, see [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding).' },
      { q: 'Do these plugins work offline?', a: 'The model can run on your own computer, but a plugin is not automatically offline. Kilo’s [local-model page](https://kilo.ai/local-models/ollama) says sign-in, updates, remote MCP servers, telemetry choices, Cloud Agents and hosted code review have their own data paths, the DevoxxGenie README lists web search and MCP servers, and ECA retrieves model data from models.dev unless you turn that off. Check the Runs column and each tool’s own documentation.' },
      { q: 'Which local assistant works with JetBrains IDEs?', a: 'DevoxxGenie is built for IntelliJ IDEA. Kilo Code and Cline document JetBrains plugins, Zoo Code’s site lists JetBrains as a beta, ECA’s site lists an IntelliJ client, and Inferpal’s site says JetBrains IDEs get the agent through the Agent Client Protocol without ghost-text completion.' },
      { q: 'Is Continue.dev still an option?', a: 'Continue’s [website](https://www.continue.dev) says Continue was acquired by Cursor, and its [GitHub README](https://github.com/continuedev/continue) says the repository is no longer actively maintained and is read-only. For a new setup, choose a tool that is still updated: Cline and Kilo Code cover VS Code and JetBrains, and the Last update column shows when each app last changed. Our [review of Continue.dev](/power-local-llm/continue-dev-review) has the details.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s own website, README, documentation, release page or store listing, linked in the text next to the statement it supports.',
      '[Cline announcement](https://cline.bot/announcement): the move to Replit, the account changes and the open-source licence.',
      '[Twinny README](https://github.com/twinnydotdev/twinny) and [Twinny documentation](https://docs.twinny.dev): completion, chat, agent mode, model setup and the team gateway licences.',
      '[DevoxxGenie documentation](https://genie.devoxx.com): local providers, inline completion, agent approvals and CLI runner presets.',
      '[Zed guide to local models](https://zed.dev/docs/ai/use-a-local-model), [edit prediction](https://zed.dev/docs/ai/edit-prediction) and [plans](https://zed.dev/docs/ai/plans-and-usage): which Zed features run on a local model and which need a paid plan.',
      '[CodeCompanion.nvim guide to local models](https://codecompanion.olimorris.dev/guides/running-local-models), [adapter guide](https://codecompanion.olimorris.dev/guides/choosing-an-adapter) and [tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals): Ollama setup, the default adapter and approval modes.',
      '[Kilo Code local-model page](https://kilo.ai/local-models/ollama), [telemetry page](https://kilo.ai/docs/getting-started/settings/product-telemetry) and [Anaconda press release](https://anaconda.com/press/anaconda-acquires-kilo-code): data paths, telemetry and the change of owner.',
      '[Inferpal README](https://github.com/EstaxNet/Inferpal) and [ECA documentation](https://eca.dev/features/): approvals, completion status and model data.',
      '[Continue website](https://www.continue.dev) and [Continue repository](https://github.com/continuedev/continue): the acquisition by Cursor and the read-only status.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm): a comparison of Cursor, Cline, Cody, Tabnine and Devin Desktop with local models.',
      '[Best IDE Plugins for Local LLMs](/power-local-llm/best-local-llm-ide-plugins-2026): a ranked guide to IDE plugins for VS Code, JetBrains and LM Studio.',
      '[Replace GitHub Copilot With a Local LLM](/power-local-llm/replace-github-copilot-with-local-llm): setup steps and trade-offs for a local coding assistant.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): agents that carry out multi-step tasks on their own.',
      '[Best Local AI Code Assistants for Mac](/power-local-llm/best-local-ai-code-assistants-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Code Assistants for Windows](/power-local-llm/best-local-ai-code-assistants-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants-open-source): a separate list for open-source tools with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Code assistants', 'IDE plugins', 'Local AI'],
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
  slug: 'best-local-ai-code-assistants',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['code-assistants-ide-plugins'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
