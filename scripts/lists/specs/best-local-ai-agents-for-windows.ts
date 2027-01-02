import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-agents-for-windows/de'
import { copy as fr } from './best-local-ai-agents-for-windows/fr'
import { copy as ja } from './best-local-ai-agents-for-windows/ja'
import { copy as zh } from './best-local-ai-agents-for-windows/zh'
import { copy as es } from './best-local-ai-agents-for-windows/es'
import { copy as pt } from './best-local-ai-agents-for-windows/pt'
import { copy as ar } from './best-local-ai-agents-for-windows/ar'
import { copy as ko } from './best-local-ai-agents-for-windows/ko'

// Sub-list of best-local-ai-agents (wave 3): "which local AI agent should I pick on Windows?"
// Autonomous task agents only; picks chosen for Windows: installer signing and SmartScreen, Windows version and x64, npm or PowerShell install route, OS sandbox on Windows, price model.
// Each pick was read on the maker's own page, README or release notes on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Agents for Windows: 11 Picks for Multi-Step Tasks on Your PC',
  seoTitle: 'Best Local AI Agents for Windows: 11 Picks for a PC',
  metaDescription: 'Eleven local AI agents for Windows that do multi-step tasks: Atomic Agent, Zeraix, Aiden, Local, Abu and more. Installer, signing, price, licence per app.',
  twitterDescription: 'Which local AI agent should you pick on Windows? Eleven agents compared by installer, signing, price, licence and the approval and sandbox behaviour the makers document.',
  intro: 'Eleven apps cover the main ways to let a local AI agent do multi-step tasks on Windows: {app:ragleap-core}, {app:penguinharness}, {app:voik}, {app:atomic-agent}, {app:zeraix}, {app:aiden}, {app:local-by-base-compute}, {app:local-operator}, {app:abu}, {app:cowork-os} and {app:kruvo}. This list is for agents that carry out a task on your PC; for every device see the [local AI agents list](/power-local-llm/best-local-ai-agents). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged autonomous agents.',
  audience: 'Windows users who want an agent that carries out multi-step tasks on their own PC, and want to know the installer, signing and permissions of each one',
  readTime: '9 min read',
  primaryTerm: 'local ai agents for windows',
  targetKeywords: ['local ai agent windows', 'best ai agent for windows', 'ai agent windows local', 'open source ai agent windows', 'autonomous ai agent windows', 'free ai agent windows', 'ai agent windows 11', 'local ai agent windows ollama'],
  leadAnswerBlock: '**Start with Atomic Agent, an MIT agent whose README says its Windows binaries are Authenticode-signed, or Zeraix, a free Apache-2.0 desktop app for Windows 10 and 11. Aiden is the Windows-only npm pick. Based on the makers’ documentation; PromptQuorum did not run these agents.**',
  quickAnswer: {
    question: 'What is the best local AI agent for Windows?',
    answer: 'It depends on how you want to install it and how much the agent may do on its own. Atomic Agent is the MIT pick whose README lists signed Windows binaries, Zeraix the free Apache-2.0 desktop workspace for Windows 10 and 11, Aiden the Windows-only npm option, and Local the one whose maker says open models run on your own computer with no account.',
    bullets: [
      'MIT agent with Authenticode-signed Windows binaries, in developer preview: Atomic Agent. Free Apache-2.0 workspace with a Windows 10 and 11 installer: Zeraix.',
      'Windows-only agent you install with npm: Aiden (AGPL-3.0). Open models on your own PC and no account: Local by Base Compute (closed source).',
      'MIT desktop agent with Ask and Auto modes: Local Operator. Open source with documented Windows limits: Abu (Apache-2.0).',
      'MIT desktop agent with four access profiles: CoWork OS. Closed-source agent with .exe and .msi installers: Kruvo.',
      'Several Windows installers are unsigned and agents can run commands and change files, so start in one test folder and read each app’s approval settings first.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven local AI agents for Windows are picked by installer, signing, price and how much they may do on their own, with platforms, price and licence read from each app’s directory record.',
    plain: 'A local AI agent takes a goal, plans the steps, uses tools such as files, a shell or a browser and keeps going until the job is done, which a chat window does not. “Local” means the app runs on your own PC and can use a model you host. Many also offer hosted models, so check the Runs column.',
    items: [
      'A signed Windows download in developer preview: {app:atomic-agent}. A free Apache-2.0 workspace for Windows 10 and 11: {app:zeraix}.',
      'A Windows-only agent you install with npm: {app:aiden}. Open models on your own PC: {app:local-by-base-compute}.',
      'A desktop agent with Ask and Auto modes: {app:local-operator}. Open source with documented Windows limits: {app:abu}.',
      'A desktop agent with four access profiles: {app:cowork-os}. A closed-source agent with .exe and .msi installers: {app:kruvo}.',
      'Operating apps by voice with your own Ollama model or cloud key: {app:voik} (closed source, paid after 7 days).',
      'Before you connect real files or accounts, read each app’s approval and sandbox settings; coding agents, browser agents and phone assistants are separate jobs with their own lists.',
      'Building your own agents on a model you choose: {app:penguinharness}.', 'Self-hosted assistants with an approval step, run in Docker Desktop on Windows: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Pick by Installer and Signing First, Then by How Much the Agent May Do',
    text: '**Check how each app installs and whether the installer is signed, then decide how you want to pay and limit the agent.** This page covers Windows only; the [local AI agents list](/power-local-llm/best-local-ai-agents) covers every device, and each line below names the app to try first.',
    items: [
      '**A signed installer:** {app:atomic-agent}, whose README says the Windows binaries are Authenticode-signed. The READMEs and pages of {app:abu}, {app:cowork-os} and {app:kruvo} say their Windows installers are not signed, so SmartScreen can warn; the other pages read for this list do not say.',
      '**An installer you click through:** {app:zeraix} (an .exe for Windows 10 and 11 on x64), {app:kruvo} (an .exe and an .msi for Windows 10 22H2 and Windows 11) and {app:abu} (a setup.exe that installs for the current user without administrator rights).',
      '**npm or PowerShell instead of an installer:** {app:aiden} installs with npm on Node.js 20 or 22 and has no desktop installer in its public release. {app:atomic-agent}, {app:local-operator} and {app:cowork-os} document PowerShell commands that download a script.',
      '**Windows limits the maker states:** {app:abu} says Windows has no OS-enforced sandbox, and {app:local-by-base-compute} says its Mail, Calendar, Notes and Reminders connectors are not on Windows yet.',
      '**Open models on your own PC with no account:** {app:local-by-base-compute} and {app:zeraix}, whose makers say the local core needs no account. **Approval profiles you can tune:** {app:cowork-os} and {app:local-operator}.',
      '**You want to speak a task and choose the model yourself, including a local Ollama model:** {app:voik}.',
      '**Your own agents with browser and desktop control:** {app:penguinharness}.',
      '**Another job or device:** [Mac](/power-local-llm/best-local-ai-agents-for-mac) and [open-source](/power-local-llm/best-local-ai-agents-open-source) agent lists, [computer-use agents](/power-local-llm/best-local-computer-use-agents), [terminal coding agents](/power-local-llm/best-local-terminal-coding-agents) and [personal assistants](/power-local-llm/best-local-ai-personal-assistants).', '**Document answers and approval-gated actions in Docker Desktop:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'atomic-agent',
      role: 'MIT Agent With Authenticode-Signed Windows Binaries',
      bestFor: 'Signed Windows download, approval ladder',
      why: '**Atomic Agent is an MIT-licensed agent that keeps its control loop and state on your machine, runs local models through llama.cpp and routes dangerous actions through approvals.** Its [README](https://github.com/AtomicBot-ai/atomic-agent) lists a PowerShell install command for Windows x64, says the Windows binaries are Authenticode-signed and says Windows on ARM runs the x64 build under emulation.',
      skip: 'Skip it if you need a stable product: the README calls it a developer preview whose commands and behaviour are still moving, and it has a bypass-permissions mode in which nothing asks. It also says anonymous usage analytics is on by default and crash reports go to Sentry on the same switch, so read that section before you install.',
    },
    {
      slug: 'zeraix',
      role: 'Free Apache-2.0 Workspace With a Windows 10 and 11 Installer',
      bestFor: 'Downloading and running models on a PC',
      why: '**Zeraix is a free, Apache-2.0 desktop workspace that downloads and runs GGUF models locally and adds file tools, terminal commands, a browser and sub-agents.** Its [README](https://github.com/zeraix/zeraix) lists Windows 10 and 11 on x64 with an .exe installer, says the local core needs no Zeraix account, and offers four approval modes: Default, Full trust, Manual approval and Plan mode.',
      skip: 'Skip it if you expect the Apple silicon results in its README to carry over to a PC: the README says they are specific to the tested Apple silicon configurations and do not establish Windows performance. It recommends 16 GB of memory or more, says approval modes control consent but do not replace sandbox isolation, and says cloud models, web search and remote tools send the data an action needs to those services.',
    },
    {
      slug: 'aiden',
      role: 'Windows-Only Agent You Install With npm',
      bestFor: 'npm install with risk-tiered approvals',
      why: '**Aiden is an AGPL-3.0 agent that works with your files, terminal and browser and can run on local models through Ollama.** Its [README](https://github.com/taracodlabs/aiden) describes a Windows x64 release installed with npm on Node.js 20 or 22, and risk-tiered approvals that keep consequential actions visible.',
      skip: 'Skip it if you want a desktop installer or a Mac: the README says the public release is the runtime package, that no desktop installer is attached and that Windows installer and uninstall acceptance is deferred. The licence is AGPL-3.0, a copyleft licence, so read its terms before you build a product on it.',
    },
    {
      slug: 'local-by-base-compute',
      role: 'Team of Agents on Open Models, With a Windows Build',
      bestFor: 'Open models on your own PC',
      why: '**Local is a closed-source desktop app with a team of agents that, according to [the maker’s page](https://www.basecompute.co/local), run open models on your own computer, with no account and no per-token cost.** The page lists a Windows x64 build next to the Mac and Linux ones, says the app checks your computer’s chip and memory to pick a model that fits, and says you can allow an action once, always allow it or refuse it.',
      skip: 'Skip it if you want open-source code or the Mac connectors: the app is closed source, and the [v0.2.1 release notes](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) say the Mail, Calendar, Notes and Reminders connectors are not on Windows yet. The page says web search goes through a third-party service, so a search query leaves your PC unless you turn search off, and cloud models are optional with your own key.',
    },
    {
      slug: 'local-operator',
      role: 'MIT Desktop Agent With Ask and Auto Modes',
      bestFor: 'Ask mode that shows each command',
      why: '**Local Operator is a free, MIT-licensed agent that writes and runs code on your computer, with a desktop app and a terminal interface.** Its [README](https://github.com/damianvtran/local-operator) lists the desktop app for Windows from the latest release or through npm, a PowerShell installer for the terminal interface, local servers such as Ollama, LM Studio, vLLM and llama.cpp, and an Ask mode in which writes and commands show the exact command and wait.',
      skip: 'Skip it if you want approvals on from the first minute: the README says that on a new install, requests you type run without asking, so switch to Ask mode first. The Windows command in the README starts PowerShell with the execution policy bypassed and runs a downloaded script, so read that script before you run it.',
    },
    {
      slug: 'abu',
      role: 'Open-Source Agent That Documents Its Windows Limits',
      bestFor: 'Open source with documented Windows limits',
      why: '**Abu is an Apache-2.0 desktop agent that plans a task, reads files, runs commands and writes the result, with a Windows x64 setup.exe that installs for the current user without administrator rights.** The [README](https://github.com/PM-Shawn/Abu-Cowork) lists three permission modes with Request Approval as the default and automatic discovery of local models when Ollama is installed.',
      skip: 'Skip it if you need an OS-level sandbox on Windows: the README says Windows has no OS-enforced sandbox, that shell containment there is advisory, and that the network-isolation toggle is not exposed in Settings and is off by default. It also says the Windows installer is Authenticode-unsigned, so SmartScreen may require More info and Run anyway, and that an Enterprise edition requires a licence.',
    },
    {
      slug: 'cowork-os',
      role: 'MIT Desktop Agent With Four Access Profiles',
      bestFor: 'Access profiles for approvals',
      why: '**CoWork OS is a free, MIT-licensed desktop agent for macOS and Windows that works with your files, documents, browser and scheduled jobs on your own computer.** Its [README](https://github.com/CoWork-OS/CoWork-OS) lists a PowerShell install command for 64-bit Windows, four access profiles (Ask for approval, Approve for me, Full access and Custom) with hard limits that hold even if you approve, and local models through Ollama or LM Studio.',
      skip: 'Skip it if you want a signed installer: the README says the releases are not code signed for Windows, so a downloaded EXE shows the Windows protected your PC screen and needs More info and Run anyway. The README says the PowerShell install route shows no SmartScreen prompt, so read the script it downloads before you run it.',
    },
    {
      slug: 'kruvo',
      role: 'Closed-Source Desktop Agent With EXE and MSI Installers',
      bestFor: 'Windows EXE and MSI installers',
      why: '**Kruvo is a closed-source desktop agent that works in a folder you choose, with a provider API key or a local model through Ollama.** Its [download page](https://kruvo.ai/download) offers an .exe and an .msi for Windows 10 22H2 and Windows 11, and says API providers charge for usage separately from Kruvo.',
      skip: 'Skip it if you want open-source code or a signed installer: the app is closed source, and the page says the Windows installers are not code-signed and SmartScreen can show a warning. It lists SHA-256 hashes to compare against, so verify the file before you run it.',
    },
    {
      slug: 'voik',
      role: 'Voice Agent With a Mac App and an Unsigned Windows Beta',
      bestFor: 'Voice control, own model or key',
      why: '**Voik is a closed-source voice agent for macOS 14 or later on Apple silicon that opens apps, clicks and types when you ask.** Its [website](https://voik.app/) says you can use a Voik plan, your own cloud key or a local model through Ollama or a compatible program, and that it is built to ask before it sends, deletes or publishes.',
      skip: 'Skip it if you want free or open-source software: with your own AI it is paid after 7 free days. The maker says it is an early version that can make mistakes and miss a risky button, and it is not offered in some countries, including China and Russia. On Windows it is a beta: according to the maker it is not signed, and the microphone, live AI services and ordinary Windows 10 and 11 PCs are not tested yet. The founder describes Voik as a voice agent for the Mac.',
    },
    {
      slug: 'penguinharness',
      role: 'Open Agent Workbench for Your Own or Cloud Models',
      bestFor: 'Building and running your own agents',
      why: '**PenguinHarness is a free, Apache-2.0 workbench that, according to [its maker](https://github.com/Prism-Shadow/penguin-harness), runs AI agents with plugins, MCP servers, editable memory and scheduled tasks.** Agents can operate a browser and desktop programs. It ships as a desktop app for Mac, Windows and Linux, a web app and a command line, with cloud models or a server you run.',
      skip: 'Skip it if you need a published privacy policy or a stable release: PromptQuorum found no privacy policy on the maker’s site or repository (read on 2 January 2027), and the security policy says the project is before version 1.0. Agents can run commands, so check the sandbox and permission mode first. A cloud model receives your prompts and the files an agent reads.',
    },
    { slug: 'ragleap-core', role: 'Self-Hosted Assistants That Act After Your Approval', bestFor: 'Document answers plus approved actions',
      why: '**RagLeap Core is MIT-licensed server software that, according to its README, answers from your own documents and lets role-based AI assistants propose actions for your approval.** The [README](https://github.com/ragleap/ragleap-core) says autonomy is off by default, chat and embeddings can run locally with Ollama, and one command installs it with Docker.',
      skip: 'Skip it if you do not want Docker: on Windows the README asks for Docker Desktop with WSL 2 and Git for Windows, and says the installer has been run on two Windows machines so far. Choose Ollama at setup if text should stay on your PC.' },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Windows Version, Installer, Permissions and Where the Model Runs',
    items: [
      '**Check your Windows version first.** Settings shows Windows 10 or 11 and whether it is 64-bit; Zeraix lists Windows 10 and 11 on x64, Kruvo lists Windows 10 22H2 and Windows 11, and Atomic Agent’s README says Windows on ARM runs its x64 build under emulation.',
      '**Look at how the app is installed and signed.** Atomic Agent’s README says its Windows binaries are Authenticode-signed, while Abu, CoWork OS and Kruvo say their installers are not; install only from the maker’s own page and compare the checksum where one is listed.',
      '**Read a PowerShell one-liner before you run it.** Atomic Agent, Local Operator and CoWork OS document commands that download and run a script; open the script first, or use the release download instead.',
      '**Decide how much it may do on its own.** Compare the permission settings: Abu’s Request Approval default, Atomic Agent’s approval ladder and bypass mode, Local Operator’s Ask and Auto modes, CoWork OS’s four access profiles, Zeraix’s four approval modes and Aiden’s risk-tiered approvals.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid agent can send your text to a hosted model; Zeraix’s README recommends 16 GB or more, and Atomic Agent’s README says anonymous usage analytics is on by default.',
      '**Read the update date and the licence.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page; licences range from Apache-2.0 and MIT to AGPL-3.0, and three picks are closed source.',
    ],
  },
  all: {
    title: 'All {N} Windows Agent Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged autonomous agents and whose record lists Windows under platforms, minus security scanners, browser-only agents and similar tools that do a different job. It still contains coding agents, personal assistants and agent frameworks whose main job is something else, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, download page or release notes, linked in the picks, including the Windows version, installer and sandbox statements they make. PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about how well an agent finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. This list leaves out coding agents, browser and computer-control agents, security scanners and agent-building frameworks, and picks agents that carry out a multi-step task on your PC.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Running an installer or a PowerShell one-liner without checking it.** The makers of Abu, CoWork OS and Kruvo say their Windows installers are not signed and SmartScreen can warn, and Atomic Agent, Local Operator and CoWork OS document commands that download a script, so install only from the maker’s page, compare the checksum where one is listed and read a script before you run it.',
      '**Assuming Windows has the same sandbox as the Mac.** [Abu’s README](https://github.com/PM-Shawn/Abu-Cowork) says macOS has an operating-system sandbox while Windows has none and shell containment there is advisory, and [Zeraix’s README](https://github.com/zeraix/zeraix) says approval modes control consent but do not replace sandbox isolation; PromptQuorum has not checked these safeguards.',
      '**Leaving a new install on automatic.** [Local Operator’s README](https://github.com/damianvtran/local-operator) says that on a new install the requests you type run without asking, and [Atomic Agent’s README](https://github.com/AtomicBot-ai/atomic-agent) lists a bypass-permissions mode in which nothing asks, so check the mode before the first task.',
      '**Expecting every feature on Windows.** [Local’s release notes](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) say its Mail, Calendar, Notes and Reminders connectors are not on Windows yet, and [Aiden’s README](https://github.com/taracodlabs/aiden) says its public release has no desktop installer, so check the maker’s page for your system.',
      '**Assuming “local” applies to every feature.** Check the Runs column: Atomic Agent’s README says anonymous usage analytics is on by default, and [Local’s page](https://www.basecompute.co/local) says web search goes through a third-party service.',
      '**Letting an agent act on files, a shell or accounts without a backup.** An agent can change or delete what you give it access to, so keep a copy and review what it plans to do; this page is general information, not legal or security advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI agent for Windows?', a: 'It depends on how you want to install it and how much the agent may do on its own. Atomic Agent is the MIT pick whose README lists signed Windows binaries, Zeraix is the free Apache-2.0 desktop workspace for Windows 10 and 11, Aiden is the Windows-only npm option, and Local is the one whose maker says open models run on your own computer with no account. The picks above give the reason for each.' },
      { q: 'Which of these local AI agents have a signed Windows installer?', a: 'Atomic Agent’s README says its Windows binaries are Authenticode-signed. Abu’s README, CoWork OS’s README and Kruvo’s download page say their Windows installers are not signed and SmartScreen can warn, and the pages read for Zeraix, Local, Local Operator and Aiden do not say, so check the maker’s page before you install. Voik’s site says its Windows beta is not signed.' },
      { q: 'Does a local AI agent on Windows run inside a sandbox?', a: 'Not always. Abu’s README says Windows has no OS-enforced sandbox and describes shell containment there as advisory, and Zeraix’s README says approval modes do not replace sandbox isolation. PromptQuorum has not checked these statements, so keep a backup in every case.' },
      { q: 'Which of these Windows agents run the model on the PC itself?', a: 'Several can. According to the makers, Atomic Agent runs models through llama.cpp, Zeraix downloads and runs GGUF models, Local runs open models on your computer, and Aiden, Local Operator, CoWork OS, Kruvo and Abu can use Ollama. The Runs column shows Local or Hybrid, and a hybrid agent can also use hosted models. Voik’s site says it can use a local model through Ollama or a compatible program.' },
      { q: 'Which of these Windows agents are free and open source?', a: 'Atomic Agent (MIT), Local Operator (MIT), CoWork OS (MIT), Zeraix (Apache-2.0), Abu (Apache-2.0) and Aiden (AGPL-3.0) publish their licence, while Local and Kruvo are closed source. Abu is listed as freemium because of an Enterprise edition, and Kruvo is listed as freemium as well. Check each review for limits and optional paid parts. Voik is closed source and, with your own AI, is paid after 7 free days. RagLeap Core is free and MIT-licensed as well.' },
      { q: 'Do I need Node.js or PowerShell to install these agents?', a: 'Only for some. Aiden’s README lists Node.js 20 or 22 and an npm install, and Atomic Agent, Local Operator and CoWork OS document PowerShell commands, while Zeraix, Abu and Kruvo offer an installer. Open the maker’s page linked in each pick for the current way to install. RagLeap Core’s Windows route is a PowerShell command and needs Docker Desktop.' },
      { q: 'Where are agents that write code, browse the web or work as personal assistants?', a: 'They have their own lists. Agents that write code in a terminal are in the [terminal coding agents list](/power-local-llm/best-local-terminal-coding-agents), agents that control a screen or a browser are in the [computer-use agents list](/power-local-llm/best-local-computer-use-agents), and agents for mail and notes are in the [personal assistants list](/power-local-llm/best-local-ai-personal-assistants).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, download page or release notes, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [Atomic Agent README](https://github.com/AtomicBot-ai/atomic-agent), [Zeraix README](https://github.com/zeraix/zeraix), [Aiden README](https://github.com/taracodlabs/aiden), [Local by Base Compute page](https://www.basecompute.co/local), [Local Operator README](https://github.com/damianvtran/local-operator), [Abu README](https://github.com/PM-Shawn/Abu-Cowork), [CoWork OS README](https://github.com/CoWork-OS/CoWork-OS) and [Kruvo download page](https://kruvo.ai/download).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and autonomous agents side by side.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the parent list with picks for desktops, servers and terminals.',
      '[Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac) and [Best Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source): the sibling lists for the Mac and for open-source licences.',
      '[Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents), [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the neighbour lists for agents that control a screen, write code in a terminal or work on your mail and notes.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): chat apps, model runners and other local AI apps for Windows, for when you want to talk to a model and not hand it a task.',
      '[Local AI Agents: What Actually Works](/power-local-llm/autonomous-local-agents-actually-work): what works and what still fails with agents that act on their own.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI agents', 'Autonomous agents', 'Windows'],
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
  slug: 'best-local-ai-agents-for-windows',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-agents',
  roundup: { cats: ['autonomous-agents'], plat: 'win', exclude: ['holmesgpt', 'pentagi', 'strix', 'phone-harness', 'nanobrowser', 'webbrain', 'browser-use', 'skyvern', 'bisheng', 'multica', 'loci-ai'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
