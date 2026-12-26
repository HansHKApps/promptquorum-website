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
  leadAnswerBlock: '**Pick by the editor you use: Twinny for completion and chat in VS Code, Cline or Kilo Code if you want an agent that edits files, DevoxxGenie for IntelliJ IDEA, Inferpal for Visual Studio, CodeCompanion.nvim for Neovim and ECA for Emacs or several editors. Choose Zed if you would rather switch editors than add a plugin.**',
  quickAnswer: {
    question: 'Which local AI code assistant should I pick?',
    answer: 'It depends on your editor, because each plugin is built for different ones. Pick the tool made for your editor, point it at a model server such as Ollama or LM Studio, and keep write approvals on. Agents that edit files and run commands lean harder on the model than completion does: according to their reviews, small local models can struggle with multi-step tool use in Twinny, ECA and CodeCompanion.nvim.',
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
      '**A new editor instead of a plugin:** {app:zed}; {app:bodega-one-code} is a free, closed-source coding IDE that its record describes as local-first with your own model server.',
      '**Another agent for VS Code and JetBrains:** {app:zoo-code}, which its record describes as a continuation of Roo Code. **Continue.dev:** its record lists it as discontinued after Cursor acquired the maker, so read its [review](/power-local-llm/continue-dev-review) before you start a new setup on it.',
      '**Terminal coding agents** such as {app:crush} are in the table but are not picks, because this list is about the editor you already use; for agents that work on their own, see [Best Local AI Agents](/power-local-llm/best-local-ai-agents).',
    ],
  },
  picks: [
    {
      slug: 'twinny',
      role: 'Completion and Chat in VS Code on a Local Model',
      bestFor: 'VS Code completion and chat',
      why: '**Twinny is a free, MIT-licensed extension for VS Code that adds code completion, chat, inline edits and code review from a model server you run, such as Ollama, LM Studio or llama.cpp.** According to its README it needs no account and has no telemetry. It works in VS Code and in builds that use Open VSX, and the extension is free; its review lists paid licences only for an optional team gateway.',
      skip: 'Skip it if you work in JetBrains IDEs or want a polished agent: its review notes that the project documents no JetBrains plugin and labels its agent mode experimental. Completion needs a fill-in-the-middle model rather than a chat model, and according to its review one main maintainer looks after the project.',
    },
    {
      slug: 'cline',
      role: 'Agent for VS Code and JetBrains That Edits Files With Your Approval',
      bestFor: 'An agent in VS Code or JetBrains',
      why: '**Cline is a free, Apache-2.0 coding agent for VS Code and JetBrains IDEs that plans changes, edits files across a project and runs terminal commands, with a diff for your approval at each step.** It connects to local models through Ollama or LM Studio as well as to cloud providers. According to its review it is an agent, not just an autocomplete extension.',
      skip: 'Skip it if you mainly want suggestions while you type, or if the company’s plans matter to you: Cline announced on its site that it is joining Replit and has closed new account sign-ups as of 16 December 2026, while the Apache-2.0 source stays public. According to its review you must set up a model provider before it does anything, and an agent that runs many steps can add up costs on hosted models.',
    },
    {
      slug: 'kilo-code',
      role: 'One Agent for VS Code, JetBrains and the Terminal',
      bestFor: 'An agent across several surfaces',
      why: '**Kilo Code is an MIT-licensed coding agent that runs as a VS Code extension, a JetBrains plugin and a command-line tool, and also ships as a desktop app.** According to its review it can use local models through Ollama, LM Studio or a self-hosted OpenAI-compatible server, as well as hosted models. It is freemium: local models and your own keys carry no Kilo fee, while hosted models through its gateway are billed at provider rates.',
      skip: 'Skip it if telemetry in the JetBrains plugin or a recent change of owner is a problem: according to its review the plugin cannot switch product telemetry off, and Anaconda acquired Kilo Code in July 2026, with plans unchanged at the time of the deal. According to its review, a local model receives your prompts on the endpoint you configure, but sign-in, updates, remote MCP servers, telemetry, browser tools and hosted features can still use the network.',
    },
    {
      slug: 'devoxxgenie',
      role: 'Chat, Completion and an Agent in IntelliJ IDEA',
      bestFor: 'IntelliJ IDEA',
      why: '**DevoxxGenie is a free, MIT-licensed plugin for IntelliJ IDEA that adds chat, inline completion and an agent, with local models through Ollama, LM Studio, llama.cpp and other local servers or with cloud providers.** According to its documentation, inline completion works with Ollama or LM Studio and needs a fill-in-the-middle model, and the built-in agent shows a diff and waits for approval before it writes, by default. It needs a recent IntelliJ IDEA build.',
      skip: 'Skip it if you use another IDE or an older IntelliJ build, or if you want to run its optional CLI runners unchanged: according to its review their presets pass permission-skipping flags such as --dangerously-skip-permissions to the tools they start, and you can edit them. Web search, remote MCP servers and external runners can reach other services even with a local model.',
    },
    {
      slug: 'inferpal',
      role: 'Local Coding Agent for Visual Studio and VS Code',
      bestFor: 'Visual Studio',
      why: '**Inferpal is a free, GPL-3.0 coding agent for Visual Studio and VS Code that works with a model server you run, such as Ollama, LM Studio, llama.cpp or vLLM.** Per its README it has no account and no telemetry, and per its site every write, command and web call waits for your approval. It offers ghost-text completion in Visual Studio and VS Code, and other editors such as JetBrains IDEs and Neovim get a reduced set through the Agent Client Protocol.',
      skip: 'Skip it if you do not want to run a model server: you install Ollama or LM Studio yourself first, and its review notes that a capable graphics card or a machine on your network helps. The privacy and approval design is the maker’s description, which PromptQuorum did not test, and its README lists exceptions such as web searches and a package-name check on a public registry.',
    },
    {
      slug: 'codecompanion-nvim',
      role: 'Chat, Inline Edits and Agent Tools in Neovim',
      bestFor: 'Neovim',
      why: '**CodeCompanion.nvim is a free, Apache-2.0 Neovim plugin that adds chat, inline edits and agent tools, with local models through an Ollama adapter or an OpenAI-compatible server such as llama.cpp, LM Studio or vLLM.** You install it with a Neovim plugin manager and configure it in Lua. According to its documentation it also supports MCP servers and agents such as Claude Code and Codex over the Agent Client Protocol.',
      skip: 'Skip it if you do not use Neovim or want a click-through setup. According to its review the default chat adapter is GitHub Copilot, so set a local adapter first if your code should stay on your machine, and in its Auto and YOLO modes edits and commands run without a confirmation step; its permission rules are not a security boundary.',
    },
    {
      slug: 'eca',
      role: 'One Coding Server for Emacs, VS Code, Neovim and IntelliJ',
      bestFor: 'Emacs and several editors',
      why: '**ECA (Editor Code Assistant) is a free, Apache-2.0 server that gives Emacs, VS Code, Neovim and IntelliJ the same AI chat, rewrite and agent features through one configuration file.** According to its documentation it works with local models through Ollama, LM Studio and llama.cpp next to cloud providers, and a desktop app and a terminal client exist too. By default it asks for approval before non-read-only and MCP tools run.',
      skip: 'Skip it if you use one editor and want a plain extension, rely on inline completion or work behind an air gap: its documentation labels completion alpha, and according to its review it fetches model data from models.dev, so an offline setup needs a mirror. Small local models can struggle with multi-step tool use, the review adds.',
    },
    {
      slug: 'zed',
      role: 'A Code Editor With Local Model Support Built In',
      bestFor: 'Switching editors',
      why: '**Zed is a code editor with a built-in AI agent and Inline Assistant, and according to its review both can run on local models through Ollama, LM Studio, llama.cpp or an OpenAI-compatible server.** The editor itself is free on Mac, Windows and Linux under GPL-3.0-or-later, with some components under Apache-2.0. Paid plans add Zed-hosted models, and its review says local models need no paid plan.',
      skip: 'Skip it if you want to keep your current editor, or if you need Zed’s own inline edit predictions on a local model: according to its review edit prediction has its own setup path and Zed’s edit predictions require a paid or student plan, while local models cover the agent and Inline Assistant. It bundles no model, so you run Ollama or LM Studio yourself.',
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
      '**Decide between completion, chat and an agent.** Completion suggests text while you type, chat answers questions about your code, and an agent edits files and runs commands. According to their reviews, Twinny, DevoxxGenie and Inferpal offer completion while you type, and Cline, Kilo Code, CodeCompanion.nvim and ECA centre on chat and agent work.',
      '**Match the model to the job.** The Twinny and DevoxxGenie documentation says completion needs a fill-in-the-middle model, and the reviews of Twinny, ECA and CodeCompanion.nvim note that small local models can struggle with multi-step tool use; check your own hardware and the model notes in each review.',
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
      'The picks follow each maker’s website, README, release page or store listing and the PromptQuorum review of each app. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about completion quality, speed or accuracy.',
      'An app is only listed with its own PromptQuorum review. The picks cover different editors and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”. Terminal coding agents and apps that have gone quiet or been discontinued stay out of the picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a local model means nothing goes online.** The model may run on your computer while the plugin also offers cloud providers, web search, remote MCP servers or telemetry; check the Runs column and each review’s data-flow section.',
      '**Using a chat model for completion.** According to the Twinny and DevoxxGenie documentation, completion needs a fill-in-the-middle model; the Twinny review notes that an instruct model tends to chat instead of completing.',
      '**Expecting agent results from a small model.** An agent calls tools and edits several files; the reviews of Twinny, ECA and CodeCompanion.nvim note that small local models can call tools badly or stop partway, so start with a small, reversible task.',
      '**Leaving auto-approve switched on.** According to their reviews, CodeCompanion.nvim has Auto and YOLO modes without a confirmation step, and DevoxxGenie’s CLI runner presets pass permission-skipping flags; keep write approvals on for code you care about.',
      '**Keeping the default provider.** According to its review, CodeCompanion.nvim starts on GitHub Copilot; set the adapter you want before the first request, and check the provider settings of every plugin you try.',
      '**Trusting an old recommendation.** Plugins change owners and status: Continue.dev is listed as discontinued, Cline announced it is joining Replit and Anaconda acquired Kilo Code; check the update date and the project’s own page before you build a team setup on one.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI code assistant?', a: 'It depends on your editor. Twinny covers completion and chat in VS Code, Cline and Kilo Code are agents for VS Code and JetBrains, DevoxxGenie is for IntelliJ IDEA, Inferpal for Visual Studio, CodeCompanion.nvim for Neovim and ECA for Emacs and several editors. Zed is an editor with local model support built in. Start with the one for your editor and keep write approvals on.' },
      { q: 'Can I use a local model for autocomplete in my editor?', a: 'Yes, in some plugins. According to their reviews, Twinny, DevoxxGenie and Inferpal offer completion while you type with a model on your own computer, and completion needs a fill-in-the-middle model rather than a chat model. ECA labels its completion alpha, and Zed’s own edit predictions have a separate setup, according to its review.' },
      { q: 'Is there a local alternative to GitHub Copilot?', a: 'The directory lists Twinny as a Copilot alternative for VS Code (the extension is free for individuals; an optional team gateway can be paid), and DevoxxGenie, Inferpal and CodeCompanion.nvim add chat, completion or agent tools to IntelliJ IDEA, Visual Studio and Neovim with a model you run yourself. The guide to [replacing GitHub Copilot with a local LLM](/power-local-llm/replace-github-copilot-with-local-llm) covers setup and trade-offs.' },
      { q: 'Which models work for local code completion?', a: 'This list does not benchmark models. The Twinny review’s quick start uses a small base model for completion and a larger instruct model for chat, and the DevoxxGenie documentation names small coder models for completion. For model choices by hardware, see [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding).' },
      { q: 'Do these plugins work offline?', a: 'The model can run on your own computer, but a plugin is not automatically offline. According to the reviews, web search, remote MCP servers, update checks, telemetry or a cloud provider you add can still use the network, and ECA fetches model data from models.dev. Check the Runs column and each review’s data-flow section.' },
      { q: 'Which local assistant works with JetBrains IDEs?', a: 'DevoxxGenie is built for IntelliJ IDEA. According to their reviews and records, Kilo Code, Cline and Zoo Code list JetBrains plugins and ECA has an IntelliJ plugin, while Inferpal reaches JetBrains IDEs only through the Agent Client Protocol with a reduced feature set.' },
      { q: 'Is Continue.dev still an option?', a: 'According to its [review](/power-local-llm/continue-dev-review), Cursor acquired the maker in June 2026 and the hosted Hub service shut down on 15 July 2026; the directory record lists it as unmaintained. For a new setup, choose a maintained tool: the Twinny review names Twinny for people moving away from Continue, and Cline and Kilo Code cover VS Code and JetBrains.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, release page or store listing, linked from its PromptQuorum review.',
      '[Cline announcement](https://cline.bot/announcement): the move to Replit, the account changes and the open-source licence.',
      '[Twinny documentation](https://docs.twinny.dev): completion, chat and model setup.',
      '[DevoxxGenie documentation](https://genie.devoxx.com): local providers, inline completion and agent approvals.',
      '[Zed guide to local models](https://zed.dev/docs/ai/use-a-local-model): which Zed features run on a local model.',
      '[CodeCompanion.nvim guide to local models](https://codecompanion.olimorris.dev/guides/running-local-models): Ollama setup and limits.',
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
