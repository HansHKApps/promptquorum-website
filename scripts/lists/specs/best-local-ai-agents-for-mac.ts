import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-agents-for-mac/de'
import { copy as fr } from './best-local-ai-agents-for-mac/fr'
import { copy as ja } from './best-local-ai-agents-for-mac/ja'
import { copy as zh } from './best-local-ai-agents-for-mac/zh'
import { copy as es } from './best-local-ai-agents-for-mac/es'
import { copy as pt } from './best-local-ai-agents-for-mac/pt'
import { copy as ar } from './best-local-ai-agents-for-mac/ar'
import { copy as ko } from './best-local-ai-agents-for-mac/ko'

// Sub-list of best-local-ai-agents (wave 3): "which local AI agent should I pick on a Mac?"
// Autonomous task agents only; picks chosen for the Mac: chip (Apple silicon vs Intel), macOS sandbox, install route (Mac App Store, DMG, Homebrew-style command), price model.
// Each pick was read on the maker's own page, README or release notes on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Agents for Mac: 12 Picks for Multi-Step Tasks on Your Mac',
  seoTitle: 'Best Local AI Agents for Mac: 12 Picks to Run on a Mac',
  metaDescription: 'Twelve local AI agents for the Mac that do multi-step tasks: Abu, Grux AI, Local, Coil, Cogitae and more. Chip, install route, price and licence per app.',
  twitterDescription: 'Which local AI agent should you pick on a Mac? Twelve agents compared by chip, install route, price, licence and the approval and sandbox behaviour the makers document.',
  intro: 'Twelve apps cover the main ways to let a local AI agent do multi-step tasks on a Mac: {app:ragleap-core}, {app:sandboxd}, {app:penguinharness}, {app:voik}, {app:abu}, {app:grux-ai}, {app:local-by-base-compute}, {app:coil}, {app:cogitae}, {app:eigent}, {app:agenvoy} and {app:zeraix}. This list is for agents that carry out a task on your Mac; for every device see the [local AI agents list](/power-local-llm/best-local-ai-agents). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged autonomous agents.',
  audience: 'Mac users who want an agent that carries out multi-step tasks on their own Mac, and want to know the chip, install route and permissions of each one',
  readTime: '9 min read',
  primaryTerm: 'local ai agents for mac',
  targetKeywords: ['local ai agent mac', 'best ai agent for mac', 'ai agent mac local', 'open source ai agent mac', 'ai agent for mac apple silicon', 'autonomous ai agent mac', 'free ai agent mac', 'local ai agent mac ollama'],
  leadAnswerBlock: '**Start with Abu, an Apache-2.0 agent whose README describes a macOS sandbox, or Grux AI, a free MIT app for Apple silicon with an undo for shell commands. Coil is the one-time-price Mac App Store pick. Based on the makers’ documentation; PromptQuorum did not run these agents.**',
  quickAnswer: {
    question: 'What is the best local AI agent for Mac?',
    answer: 'It depends on your Mac’s chip, how the agent should be installed and how much it may do on its own. Abu is the open-source pick with a macOS sandbox and builds for Apple silicon and Intel, Grux AI the free app with an undo for shell commands, Coil the Mac App Store app with a one-time price, and Local the one whose maker says open models run on your own Mac with no account.',
    bullets: [
      'Open source, with a macOS sandbox and an Intel build: Abu (Apache-2.0). Free MIT app for Apple silicon with an undo for shell commands: Grux AI.',
      'Open models on your own Mac and no account: Local by Base Compute (closed source). A Mac App Store app with a one-time price: Coil (closed source).',
      'Scheduled jobs and file triggers: Cogitae (closed source). A team of agents with a Mac Intel build: Eigent (Apache-2.0).',
      'A terminal agent with a macOS sandbox: Agenvoy (AGPL-3.0). A workspace that downloads and runs GGUF models on Apple silicon: Zeraix (Apache-2.0).',
      'Agents can run commands and change files, so start in one test folder and read each app’s approval settings first.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Twelve local AI agents for the Mac are picked by chip, install route, price and how much they may do on their own, with platforms, price and licence read from each app’s directory record.',
    plain: 'A local AI agent takes a goal, plans the steps, uses tools such as files, a shell or a browser and keeps going until the job is done, which a chat window does not. “Local” means the app runs on your own Mac and can use a model you host. Many also offer hosted models, so check the Runs column.',
    items: [
      'Open source with a macOS sandbox: {app:abu}. A free MIT app with an undo for shell commands: {app:grux-ai}.',
      'Open models on your own Mac: {app:local-by-base-compute}. A Mac App Store app: {app:coil}.',
      'Scheduled jobs: {app:cogitae}. A team of agents on Apple silicon or Intel: {app:eigent}.',
      'A terminal agent with a macOS sandbox: {app:agenvoy}. A workspace that runs GGUF models on Apple silicon: {app:zeraix}.',
      'Operating apps by voice with your own Ollama model or cloud key: {app:voik} (closed source, paid after 7 days).',
      'Before you connect real files or accounts, read each app’s approval and sandbox settings; coding agents, browser agents and phone assistants are separate jobs with their own lists.',
      'Building your own agents on a model you choose: {app:penguinharness}.',
      'Scheduled agents and small apps, each in its own container: {app:sandboxd}.', 'Self-hosted assistants with an approval step, run in Docker Desktop on a Mac: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Pick by Chip and Install Route First, Then by How Much the Agent May Do',
    text: '**Check your Mac’s chip first, then decide how you want to install, pay and limit the agent.** This page covers the Mac only; the [local AI agents list](/power-local-llm/best-local-ai-agents) covers every device, and each line below names the app to try first.',
    items: [
      '**An Intel Mac:** {app:abu} and {app:eigent} offer separate Intel builds, and {app:cogitae} lists Intel Macs, but its changelog names MLX models for Apple silicon. The other picks list Apple silicon or do not say.',
      '**An agent that runs commands inside a macOS sandbox:** {app:abu} and {app:agenvoy}, whose documentation names the macOS sandbox. **A free app with an undo for shell commands on Apple silicon:** {app:grux-ai}.',
      '**Open models on your own Mac with no account, and the Mac’s Mail, Calendar, Notes and Reminders as connectors:** {app:local-by-base-compute}.',
      '**The Mac App Store and a one-time price:** {app:coil}. **A free version, a trial and a paid licence for scheduled agents:** {app:cogitae}.',
      '**A team of agents working on your files, a browser and a terminal:** {app:eigent}. **A free open-source workspace that downloads and runs GGUF models on Apple silicon, with sub-agents:** {app:zeraix}.',
      '**You want to speak a task and choose the model yourself, including a local Ollama model:** {app:voik}.',
      '**Your own agents with browser and desktop control:** {app:penguinharness}.',
      '**Another job or device:** [Windows](/power-local-llm/best-local-ai-agents-for-windows) and [open-source](/power-local-llm/best-local-ai-agents-open-source) agent lists, [computer-use agents](/power-local-llm/best-local-computer-use-agents), [terminal coding agents](/power-local-llm/best-local-terminal-coding-agents) and [personal assistants](/power-local-llm/best-local-ai-personal-assistants).',
      '**Agents and small apps that each run in their own Docker container:** {app:sandboxd}.', '**Document answers and approval-gated actions in Docker Desktop:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'abu',
      role: 'Open-Source Agent With a macOS Sandbox and Intel Support',
      bestFor: 'Open source with Mac permission modes',
      why: '**Abu is an Apache-2.0 desktop agent that plans a task, reads files, runs commands and writes the result, and its README describes an operating-system sandbox on macOS.** The [README](https://github.com/PM-Shawn/Abu-Cowork) lists signed and notarised DMG downloads for Apple silicon and for Intel Macs, three permission modes with Request Approval as the default, and automatic discovery of local models when Ollama is installed.',
      skip: 'Skip it if you want a product with vendor support: the README says an Enterprise edition requires a licence. It also says Full Autonomy runs nearly everything without asking and that network isolation works through environment variables, so a command that bypasses the proxy can still reach the network.',
    },
    {
      slug: 'grux-ai',
      role: 'Free MIT Agent for Apple Silicon With an Undo',
      bestFor: 'Undo and log for shell commands',
      why: '**Grux AI is a free, MIT-licensed Mac app for Apple silicon with macOS 14 or later that can run against a local model through Ollama.** According to [its site](https://gruxai.com) it installs from a notarised DMG or with Homebrew, keeps an undo for its shell and a plain-text log of every command, and its [README](https://github.com/dotcomjack/grux) says every shell command from chat waits for your approval.',
      skip: 'Skip it if you have an Intel Mac or want every feature to stay on the Mac: the README describes a single arm64 build and says some features send data out, for example Focus log sends screenshots to Anthropic when enabled and web search goes to Brave Search. It also says one bridge tool runs without permission prompts, so read the README before you use that mode.',
    },
    {
      slug: 'local-by-base-compute',
      role: 'Team of Agents on Open Models, With Mac Connectors',
      bestFor: 'Open models on your own Mac',
      why: '**Local is a closed-source desktop app with a team of agents that, according to [the maker’s page](https://www.basecompute.co/local), run open models on your own computer, with no account and no per-token cost.** The page lists Apple silicon Macs on macOS 14 or newer, says the app checks your chip and memory to pick a model that fits, and says you can allow an action once, always allow it or refuse it. The maker’s [release notes](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) add that the Mac’s Mail, Calendar, Notes and Reminders connectors drive the Mac’s own apps.',
      skip: 'Skip it if you want open-source code or an Intel Mac, because the app is closed source and the page lists Apple silicon only. The page says web search goes through a third-party service, so a search query leaves your Mac unless you turn search off, and cloud models are optional with your own key.',
    },
    {
      slug: 'coil',
      role: 'Mac App Store Agent With a One-Time Price',
      bestFor: 'Mac App Store, router plus worker model',
      why: '**Coil is a Mac agent harness that routes each prompt between a small router model and a stronger worker model running on Apple silicon.** [The maker’s page](https://ohmslaw.net/apps/coil) lists macOS 14 or later, the Mac App Store as the way to get it and a one-time purchase, and lets you set a policy for each run: inspect only, review changes or ask before every tool.',
      skip: 'Skip it if you want open-source code or a direct download: the page states no licence and names only the Mac App Store. It says cloud models are used only with your own key, and then your content goes from the Mac to the provider you picked.',
    },
    {
      slug: 'cogitae',
      role: 'Native Mac Workspace With Scheduled Agents',
      bestFor: 'Scheduled jobs and file triggers',
      why: '**Cogitae is a native Mac workspace where you describe a job and run it on a schedule or when a file changes, with local models or your own API keys.** [The maker’s site](https://cogitae.ai) lists macOS 14.6 or later on Apple silicon and Intel and says file access is limited to folders you allow, and its [changelog](https://cogitae.ai/changelog/) says tool calls can be set to ask first and that MLX runs models locally on Apple silicon.',
      skip: 'Skip it if you want open-source code or a free-only app: the site shows “All rights reserved” and an EULA and lists a free version, a trial and a paid licence. On an Intel Mac, check which local engine is available before you rely on it, because the changelog names MLX for Apple silicon.',
    },
    {
      slug: 'eigent',
      role: 'Team of Agents for Apple Silicon and Intel Macs',
      bestFor: 'Splitting a job between agents',
      why: '**Eigent is an Apache-2.0 desktop workspace where one agent or a team of agents works on your files, a browser and a terminal.** Its [download page](https://www.eigent.ai/download) offers separate Mac builds for Apple silicon and Intel and says it is free to run on your own machine with your own API keys or local models, and its [README](https://github.com/eigent-ai/eigent) lists local models through Ollama, vLLM and LM Studio.',
      skip: 'Skip it if you want to review approvals you have saved: the [1.0.12 release notes](https://github.com/eigent-ai/eigent/releases) say “Always allow” rules persist after a restart and that there is no screen yet to review or remove them. The README says the cloud-connected quick start requires account registration, so set up the local deployment if you want no cloud account.',
    },
    {
      slug: 'agenvoy',
      role: 'Terminal Agent With a macOS Sandbox and Schedules',
      bestFor: 'Schedules from the terminal',
      why: '**Agenvoy is a free, AGPL-3.0 agent that installs on a Mac with one command and runs as a single binary with a terminal interface and a local web dashboard.** Its [README](https://github.com/pardnchiu/Agenvoy) says commands run under sandbox-exec on macOS with the network off unless you approve it for that call, that you can create scheduled tasks from one sentence and that API keys sit in the operating system keychain.',
      skip: 'Skip it if you want a point-and-click app, because it is a command-line tool. The README warns that small local models call tools unreliably and tells MacBook users to change the power settings so sleep does not interrupt scheduled tasks.',
    },
    {
      slug: 'zeraix',
      role: 'Open-Source Workspace With Its Own Local Model Runtime',
      bestFor: 'Downloading and running models on the Mac',
      why: '**Zeraix is a free, Apache-2.0 desktop workspace that downloads and runs GGUF models locally and adds file tools, terminal commands, a browser and sub-agents.** Its [README](https://github.com/zeraix/zeraix) lists macOS 13 or later on Apple silicon with a DMG you drag into Applications, says the local core needs no Zeraix account, and offers four approval modes: Default, Full trust, Manual approval and Plan mode.',
      skip: 'Skip it if you have an Intel Mac, because the README does not mention one. It recommends 16 GB of memory or more, says approval modes control consent but do not replace sandbox isolation, and says cloud models, web search and remote tools send the data an action needs to those services.',
    },
    {
      slug: 'voik',
      role: 'Voice Agent That Works With Your Own Ollama Model or Cloud Key',
      bestFor: 'Voice control, own model or key',
      why: '**Voik is a closed-source voice agent for macOS 14 or later on Apple silicon that opens apps, clicks and types when you ask.** Its [website](https://voik.app/) says you can use a Voik plan, your own cloud key or a local model through Ollama or a compatible program, and that it is built to ask before it sends, deletes or publishes.',
      skip: 'Skip it if you want free or open-source software: with your own AI it is paid after 7 free days. The maker says it is an early version that can make mistakes and miss a risky button, and it is not offered in some countries, including China and Russia.',
    },
    {
      slug: 'penguinharness',
      role: 'Open Agent Workbench for Your Own or Cloud Models',
      bestFor: 'Building and running your own agents',
      why: '**PenguinHarness is a free, Apache-2.0 workbench that, according to [its maker](https://github.com/Prism-Shadow/penguin-harness), runs AI agents with plugins, MCP servers, editable memory and scheduled tasks.** Agents can operate a browser and desktop programs. It ships as a desktop app for Mac, Windows and Linux, a web app and a command line, with cloud models or a server you run.',
      skip: 'Skip it if you need a published privacy policy or a stable release: PromptQuorum found no privacy policy on the maker’s site or repository (read on 2 January 2027), and the security policy says the project is before version 1.0. Agents can run commands, so check the sandbox and permission mode first. A cloud model receives your prompts and the files an agent reads.',
    },
    {
      slug: 'sandboxd',
      role: 'Self-Hosted Agents and Apps in Separate Containers',
      bestFor: 'Agents and small apps in containers',
      why: '**sandboxd is a free, MIT-licensed tool that, according to its [README](https://github.com/tastyeffectco/sandboxd), runs AI agents and builds apps in separate containers on your own computer or server.** Agents can run jobs on a schedule, and you can connect Ollama, LM Studio or other compatible endpoints. The one-command install needs Docker with Compose and git, and there are desktop preview builds for macOS and Windows.',
      skip: 'Skip it if you do not want Docker or need a locked-down setup out of the box: the README says API authentication is off by default and the isolation is by containers, not virtual machines. The engine mounts the Docker socket, self-hosted installs send anonymous telemetry unless you switch it off, and the project calls its desktop builds unsigned previews.',
    },
    { slug: 'ragleap-core', role: 'Self-Hosted Assistants That Act After Your Approval', bestFor: 'Document answers plus approved actions',
      why: '**RagLeap Core is MIT-licensed server software that, according to its README, answers from your own documents and lets role-based AI assistants propose actions for your approval.** The [README](https://github.com/ragleap/ragleap-core) says autonomy is off by default, chat and embeddings can run locally with Ollama, and one command installs it with Docker.',
      skip: 'Skip it if you want a native Mac app or an install the maker has verified on a Mac: it needs Docker Desktop, and the README says macOS desktops have not been verified yet. Choose Ollama at setup if text should stay on your Mac.' },
  ],
  table: {
    title: 'Comparison of the 12 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, Install Route, Permissions and Where the Model Runs',
    items: [
      '**Check your chip first.** Under About This Mac you see Apple silicon or Intel; Grux AI, Coil, Local and Zeraix list Apple silicon, while Abu and Eigent offer an Intel build as well.',
      '**Look at how the app is installed and signed.** The makers describe a Mac App Store listing (Coil), notarised DMG downloads (Abu and Grux AI) or a one-line install command (Agenvoy); install only from the maker’s own page or store.',
      '**Decide how much it may do on its own.** Compare the permission modes: Abu’s Request Approval default and Full Autonomy mode, Grux AI’s approval for every shell command from chat, Coil’s per-run policy, Local’s allow-once or ask-first settings and Zeraix’s four approval modes.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid agent can send your text to a hosted model; Grux AI’s README ties its Grux Local model sizes to the memory of your Mac, Zeraix’s README recommends 16 GB or more, and Agenvoy’s README warns that small local models call tools unreliably.',
      '**Plan for scheduled tasks.** Cogitae and Agenvoy run jobs on a schedule, and a Mac that sleeps will not run them; Agenvoy’s README says to adjust the power settings on a MacBook.',
      '**Read the update date and the licence.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page; licences range from Apache-2.0 and MIT to AGPL-3.0, and four picks are closed source.',
    ],
  },
  all: {
    title: 'All {N} Mac Agent Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged autonomous agents and whose record lists Mac under platforms, minus security scanners, browser-only agents and similar tools that do a different job. It still contains coding agents, personal assistants and agent frameworks whose main job is something else, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, download page or release notes, linked in the picks, including the chip, macOS and sandbox statements they make. PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about how well an agent finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. This list leaves out coding agents, browser and computer-control agents, security scanners and agent-building frameworks, and picks agents that carry out a multi-step task on your Mac.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Giving an agent your whole home folder on day one.** Start with one test folder or a copy of your files and keep approvals on until you trust the results; Abu’s README says Full Autonomy runs nearly everything without asking, and Grux AI’s README says one of its bridge tools runs without permission prompts.',
      '**Installing an Apple silicon app on an Intel Mac.** Grux AI’s [README](https://github.com/dotcomjack/grux) describes a single arm64 build, Zeraix’s [README](https://github.com/zeraix/zeraix) lists Apple silicon, and [Local’s page](https://www.basecompute.co/local) lists Apple silicon, so check your chip under About This Mac first.',
      '**Assuming a sandbox covers everything.** Abu’s README says its network isolation works through environment variables and that a command bypassing the proxy can still reach the network, Zeraix’s README says approval modes control consent but do not replace sandbox isolation, and Grux AI describes an undo and a log, not a sandbox; PromptQuorum has not checked any of these safeguards.',
      '**Assuming “local” applies to every feature.** Check the Runs column: [Local’s page](https://www.basecompute.co/local) says web search goes through a third-party service, and Grux AI’s README says Focus log sends screenshots to Anthropic when enabled.',
      '**Expecting a small local model to finish a long task.** Agenvoy’s README says small local models call tools unreliably, so try a small job first and pick a model that fits your Mac’s memory.',
      '**Letting an agent act on files, a shell or accounts without a backup.** An agent can change or delete what you give it access to, so keep a copy and review what it plans to do; this page is general information, not legal or security advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI agent for Mac?', a: 'It depends on your Mac’s chip and how much the agent may do on its own. Abu is the open-source pick with a macOS sandbox and an Intel build, Grux AI is the free app for Apple silicon with an undo for shell commands, Coil is the Mac App Store app with a one-time price, and Local is the one whose maker says open models run on your own Mac with no account. The picks above give the reason for each.' },
      { q: 'Which of these local AI agents work on an Intel Mac?', a: 'Abu and Eigent offer separate Intel builds according to their README and download page, and Cogitae lists Intel Macs but its changelog names MLX models for Apple silicon. Grux AI, Coil, Local and Zeraix list Apple silicon, and the Agenvoy README does not state the chip, so check the maker’s page for your Mac. Voik’s website lists Apple silicon only. sandboxd’s newest macOS desktop preview is an x64 (Intel) DMG.' },
      { q: 'Does a sandbox on macOS keep a local AI agent from damaging my files?', a: 'It can limit the damage, but no app removes the risk. The makers say Abu confines a shell command’s file access to the workspace with Seatbelt and Agenvoy runs commands under sandbox-exec with the network off unless you approve it; PromptQuorum has not checked these safeguards. Grux AI describes an undo and a log instead, so keep a backup in every case.' },
      { q: 'Which of these Mac agents run the model on the Mac itself?', a: 'Several can. According to the makers, Coil runs open-weights models on Apple silicon, Local runs open models on your computer, Cogitae runs MLX models on Apple silicon, Grux AI runs a local model through Ollama, Zeraix downloads and runs GGUF models, and Abu, Agenvoy and Eigent can use Ollama. The Runs column shows Local or Hybrid, and a hybrid agent can also use hosted models. Voik’s site says it can use a local model through Ollama or a compatible program. sandboxd can use Ollama or LM Studio.' },
      { q: 'Which of these Mac agents are free and open source?', a: 'Grux AI (MIT), Abu (Apache-2.0), Eigent (Apache-2.0), Zeraix (Apache-2.0) and Agenvoy (AGPL-3.0) publish their licence, while Local, Coil and Cogitae are closed source. Abu and Eigent are listed as freemium because of an Enterprise edition and paid plans, and Coil is paid with a one-time price according to its page. Check each review for limits and optional paid parts. Voik is closed source and, with your own AI, is paid after 7 free days. sandboxd publishes an MIT licence and is listed as freemium because of optional paid hosting. RagLeap Core publishes an MIT licence and is listed as free.' },
      { q: 'Can I get these local AI agents from the Mac App Store?', a: 'The maker’s page for Coil names the Mac App Store as the way to get it. The other pages read for this list describe direct downloads, a DMG, Homebrew or a one-line install command, and Cogitae’s page does not say how it is distributed. Store listings change, so open the maker’s page linked in each pick for the current way to install.' },
      { q: 'Where are agents that write code, browse the web or work as personal assistants?', a: 'They have their own lists. Agents that write code in a terminal are in the [terminal coding agents list](/power-local-llm/best-local-terminal-coding-agents), agents that control a screen or a browser are in the [computer-use agents list](/power-local-llm/best-local-computer-use-agents), and agents for mail and notes are in the [personal assistants list](/power-local-llm/best-local-ai-personal-assistants).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, download page or release notes, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [Abu README](https://github.com/PM-Shawn/Abu-Cowork), [Grux AI README](https://github.com/dotcomjack/grux), [Local by Base Compute page](https://www.basecompute.co/local), [Coil page](https://ohmslaw.net/apps/coil), [Cogitae changelog](https://cogitae.ai/changelog/), [Eigent download page](https://www.eigent.ai/download), [Agenvoy README](https://github.com/pardnchiu/Agenvoy) and [Zeraix README](https://github.com/zeraix/zeraix).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and autonomous agents side by side.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the parent list with picks for desktops, servers and terminals.',
      '[Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows) and [Best Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source): the sibling lists for Windows and for open-source licences.',
      '[Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents), [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the neighbour lists for agents that control a screen, write code in a terminal or work on your mail and notes.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): chat apps and model runners for the Mac, for when you want to talk to a model and not hand it a task.',
      '[Local AI Agents: What Actually Works](/power-local-llm/autonomous-local-agents-actually-work): what works and what still fails with agents that act on their own.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI agents', 'Autonomous agents', 'macOS'],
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
  slug: 'best-local-ai-agents-for-mac',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-agents',
  roundup: { cats: ['autonomous-agents'], plat: 'mac', exclude: ['agentic-inbox', 'aurora-sre', 'holmesgpt', 'openhack', 'pentagi', 'strix', 'vigil-soc', 'tradingagents', 'phone-harness', 'orbi', 'nanobrowser', 'webbrain', 'browser-use', 'skyvern', 'bisheng', 'paperclip', 'multica', 'loci-ai'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
