import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-agents-open-source/de'
import { copy as fr } from './best-local-ai-agents-open-source/fr'
import { copy as ja } from './best-local-ai-agents-open-source/ja'
import { copy as zh } from './best-local-ai-agents-open-source/zh'
import { copy as es } from './best-local-ai-agents-open-source/es'
import { copy as pt } from './best-local-ai-agents-open-source/pt'
import { copy as ar } from './best-local-ai-agents-open-source/ar'
import { copy as ko } from './best-local-ai-agents-open-source/ko'

// Sub-list of best-local-ai-agents (wave 3): "which open-source local AI agent should I pick?"
// Autonomous task agents only; picks chosen by licence family and governance: permissive (MIT, Apache-2.0), copyleft (GPL-3.0, AGPL-3.0), foundation incubation, open core, written-permission or commercial routes, verifiable releases.
// Each licence was read from the LICENSE file in the maker's repository and each pick from the maker's README on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Agents: 11 Picks and What Each Licence Means',
  seoTitle: 'Best Open-Source Local AI Agents: 11 Picks by Licence',
  metaDescription: 'Eleven open-source local AI agents compared by licence: Apache Maka, Mercury Agent, Agent Zero, Atomic Agent and more. Licence, price and install per app.',
  twitterDescription: 'Which open-source local AI agent should you pick? Eleven agents compared by licence, price, install route and the approval and sandbox behaviour the makers document.',
  intro: 'Eleven apps show what open source means for a local AI agent that carries out a task on your computer: {app:ragleap-core}, {app:sandboxd}, {app:penguinharness}, {app:apache-maka}, {app:mercury-agent}, {app:agent-zero}, {app:atomic-agent}, {app:abu}, {app:openhuman}, {app:lexora} and {app:agenvoy}. Each pick names the licence read from its repository and what that licence does and does not give you; for every device and licence see the [local AI agents list](/power-local-llm/best-local-ai-agents). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} open-source agent apps tagged autonomous agents.',
  audience: 'People who want a local AI agent whose source code they can read, and who want to know what each licence allows and which parts stay under other terms',
  readTime: '9 min read',
  primaryTerm: 'open source local ai agents',
  targetKeywords: ['open source ai agent', 'open source local ai agent', 'best open source ai agents', 'open source autonomous ai agent', 'free open source ai agent', 'open source ai agent ollama', 'open source ai agent desktop', 'self hosted open source ai agent'],
  leadAnswerBlock: '**Start with Apache Maka, an Apache-2.0 workspace undergoing incubation at the Apache Software Foundation, or Mercury Agent, an MIT desktop agent. Lexora and Agenvoy are AGPL-3.0 and describe a route to other terms. Based on the makers’ READMEs and LICENSE files; PromptQuorum did not run these agents.**',
  quickAnswer: {
    question: 'What is the best open-source local AI agent?',
    answer: 'It depends on what you want to do with the code. Apache Maka is the Apache-2.0 project undergoing foundation incubation, Mercury Agent, Agent Zero and Atomic Agent are MIT, OpenHuman is GPL-3.0, and Lexora and Agenvoy are AGPL-3.0 with a documented route to other terms. sandboxd is MIT as well, according to its LICENSE file.',
    bullets: [
      'Apache-2.0 under Apache Software Foundation incubation: Apache Maka. MIT desktop agent with three permission modes: Mercury Agent.',
      'MIT agent in a Docker sandbox: Agent Zero. MIT agent with signed checksums and build attestations: Atomic Agent. MIT agents and apps in separate containers: sandboxd.',
      'Apache-2.0 core with a licensed Enterprise edition: Abu. GPL-3.0 desktop agent in early beta: OpenHuman.',
      'AGPL-3.0 agents with a route to other terms: Lexora (written permission for closed-source use) and Agenvoy (a commercial licence).',
      'A licence says what you may do with the code, not whether the agent is safe, so start in one test folder and read each app’s approval settings first.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven open-source local AI agents are picked by licence family, governance and how you can verify a release, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI agent takes a goal, plans the steps, uses tools such as files, a shell or a browser and keeps going until the job is done, which a chat window does not. Open source means the code is published under a licence you can read, and the licence decides what you may do with it. It does not tell you whether the agent is safe or whether it sends data anywhere, so check the Runs column and each app’s notes.',
    items: [
      'Apache-2.0 under foundation incubation: {app:apache-maka}. MIT with three permission modes: {app:mercury-agent}.',
      'MIT in a Docker sandbox: {app:agent-zero}. MIT with signed checksums and build attestations: {app:atomic-agent}.',
      'Apache-2.0 with a paid Enterprise edition: {app:abu}. GPL-3.0 desktop agent in early beta: {app:openhuman}.',
      'AGPL-3.0 with a written-permission route: {app:lexora}. AGPL-3.0 or commercial licence in one Go binary: {app:agenvoy}.',
      'Open source does not mean audited or private: read the licence, the permission settings and the data notes before you connect real files or accounts.',
      'Building your own agents on a model you choose: {app:penguinharness}.',
      'Scheduled agents and small apps, each in its own container: {app:sandboxd}.', 'MIT server for document answers and approval-gated assistants: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Pick by Licence Family First, Then by What You Want to Do With the Code',
    text: '**Decide first whether you will only run the agent or also reuse, change or redistribute its code, then pick the licence family that fits.** This page covers open-source licences only; the [local AI agents list](/power-local-llm/best-local-ai-agents) covers every kind, and each line below names the app to try first.',
    items: [
      '**Reuse the code under a permissive licence:** {app:mercury-agent}, {app:agent-zero} and {app:atomic-agent} are MIT, and {app:apache-maka} and {app:abu} are Apache-2.0. Read the LICENSE file in the repository before you reuse anything. {app:sandboxd} is MIT as well.',
      '**A project with a software foundation behind it:** {app:apache-maka}, which its README describes as an effort undergoing incubation at the Apache Software Foundation.',
      '**Copyleft terms:** {app:openhuman} is GPL-3.0, and {app:lexora} and {app:agenvoy} are AGPL-3.0, whose READMEs say a modified version that users reach over a network has to offer them its source.',
      '**A route to other terms:** {app:lexora} says a closed-source derivative needs prior written permission, and {app:agenvoy} says a commercial licence is available for use that cannot meet the AGPL.',
      '**Releases you can verify:** {app:atomic-agent} documents signed checksums and build attestations, and {app:apache-maka} says its official releases are signed source archives. **A paid edition next to the open code:** {app:abu}.',
      '**Your own agents with browser and desktop control:** {app:penguinharness}.',
      '**Another job or another device:** the [Mac](/power-local-llm/best-local-ai-agents-for-mac) and [Windows](/power-local-llm/best-local-ai-agents-for-windows) agent lists, [computer-use agents](/power-local-llm/best-local-computer-use-agents), [terminal coding agents](/power-local-llm/best-local-terminal-coding-agents) and [personal assistants](/power-local-llm/best-local-ai-personal-assistants).',
      '**Agents and small apps that each run in their own Docker container:** {app:sandboxd}.', '**MIT code for assistants that answer from your documents and wait for your approval:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'apache-maka',
      role: 'Apache-2.0 Agent Workspace Undergoing Foundation Incubation',
      bestFor: 'Apache-2.0 project with a foundation',
      why: '**Apache Maka is an Apache-2.0 agent workspace for desktop and terminal that, according to its README, is an effort undergoing incubation at the Apache Software Foundation.** The [README](https://github.com/apache/maka) lists native apps for macOS, Windows and Linux, a terminal workbench, many model providers including Ollama and LM Studio, and per-command OS sandboxing that fails closed, backed by Seatbelt on macOS, bubblewrap on Linux and Microsoft MXC on Windows.',
      skip: 'Skip it if you only want official Apache releases: the README says the desktop installers are convenience builds, not official ASF releases, and that the official releases are the signed source archives on the downloads page. It also describes the project as undergoing incubation and points to a DISCLAIMER file, so read that before you rely on it.',
    },
    {
      slug: 'mercury-agent',
      role: 'MIT Desktop and Command-Line Agent With Three Permission Modes',
      bestFor: 'MIT agent with Auto, Ask Me, Allow All',
      why: '**Mercury Agent is an MIT-licensed agent that runs on your own computer as a desktop app for macOS, Windows and Linux, a command-line tool and chat-app channels.** Its [README](https://github.com/cosmicstack-labs/mercury-agent) lists local models through Ollama, LM Studio and Rapid-MLX next to cloud providers, and three permission modes: Auto, Ask Me and Allow All.',
      skip: 'Skip it if you do not want a second model deciding what needs your approval: the README says Auto, its recommended mode, uses a separate reviewer model to decide where Mercury would ask you. The README ends with a warning that Mercury can make mistakes and that you should review what it does, especially in Allow All mode, and says its phone apps are not in the app stores yet.',
    },
    {
      slug: 'agent-zero',
      role: 'MIT Agent With Its Own Linux Workspace in Docker',
      bestFor: 'MIT agent in a Docker sandbox',
      why: '**Agent Zero is an MIT-licensed agent that works in its own Linux workspace, with a terminal, a browser and desktop apps, and can be connected to files on your own computer when needed.** The [README](https://github.com/agent0ai/agent-zero) recommends the A0 Launcher for Windows, macOS and Linux, which guides you through Docker setup, and lets you pick a cloud provider, an AI account or a local model.',
      skip: 'Skip it if you do not want to run Docker: the README says the Launcher guides you through Docker setup and that the agent runs in a sandbox. It also documents shell installers that pipe a downloaded script into bash or PowerShell, so read the script before you run it, and says you need an AI account, a provider API key or a local model server to start chatting.',
    },
    {
      slug: 'atomic-agent',
      role: 'MIT Agent Whose Releases You Can Verify',
      bestFor: 'MIT agent with signed checksums',
      why: '**Atomic Agent is an MIT-licensed agent that keeps its control loop and state on your machine and runs local models through llama.cpp.** Its [README](https://github.com/AtomicBot-ai/atomic-agent) explains how to verify a download: a signed checksum file, a GitHub build-provenance attestation for each file, a notarized macOS binary and Authenticode-signed Windows binaries.',
      skip: 'Skip it if you need a stable product: the README calls it a developer preview whose commands and behaviour are still moving. It also says anonymous usage analytics is on by default and crash reports go to Sentry on the same switch, so read that section before you install.',
    },
    {
      slug: 'abu',
      role: 'Apache-2.0 Agent With a Licensed Enterprise Edition',
      bestFor: 'Apache-2.0 core, paid Enterprise edition',
      why: '**Abu is an Apache-2.0 desktop agent that plans a task, reads files, runs commands and writes the result.** The [README](https://github.com/PM-Shawn/Abu-Cowork) says the code is free to use, modify and distribute, including commercial use, with copyright notices retained, and lists three permission modes with Request Approval as the default.',
      skip: 'Skip it if you want every feature under the open-source licence: the README says the Enterprise edition requires a licence and offers team collaboration, SSO, audit logs and private deployment support. It also says Windows has no OS-enforced sandbox and that the Windows installer is Authenticode-unsigned, so SmartScreen may require More info and Run anyway.',
    },
    {
      slug: 'openhuman',
      role: 'GPL-3.0 Desktop Agent in Early Beta',
      bestFor: 'GPL-3.0 copyleft desktop agent',
      why: '**OpenHuman is a GPL-3.0 desktop agent with built-in memory, app integrations, MCP and skills.** Its [README](https://github.com/tinyhumansai/openhuman) lists a .dmg for macOS, an .msi or .exe for Windows and a .deb or .AppImage for Linux, local models through Ollama, LM Studio and MLX, and an approval gate with sandboxed execution in an OS jail or Docker.',
      skip: 'Skip it if you need a stable product or cannot accept GPL-3.0 terms: the README calls it an early beta with rough edges, and GPL-3.0 is a copyleft licence, so read its conditions before you build on it. The README lists its app integrations as running through Composio, a third-party service, so check what data an integration sends.',
    },
    {
      slug: 'lexora',
      role: 'AGPL-3.0 Desktop Agent With a Written-Permission Route',
      bestFor: 'AGPL-3.0 with a closed-source route',
      why: '**Lexora is a desktop agent for Windows, macOS and Linux that works on a goal over several steps and keeps its task records on your computer.** The [README](https://github.com/useLexora/Lexora) states AGPL-3.0-only, says commercial use needs no separate licence if you comply with the AGPL, and lists a local models plugin, no Lexora account and permission choices from read-only to full access.',
      skip: 'Skip it if your company avoids network copyleft: the README says that if you modify Lexora and let users interact with it over a network, you must offer them the source of that version, and that a closed-source derivative needs prior written permission from the developers. It also says local inference does not mean everything is offline, because networked tools, remote MCP and backups can still use the network.',
    },
    {
      slug: 'agenvoy',
      role: 'Dual-Licensed AGPL-3.0 Agent in a Single Go Binary',
      bestFor: 'AGPL-3.0 or commercial, terminal-first',
      why: '**Agenvoy is an agent in a single Go binary with a terminal interface, a web dashboard, schedules, memory and an MCP server and client.** Its [README](https://github.com/pardnchiu/Agenvoy) says it is dual-licensed under AGPL-3.0 or a commercial licence, runs commands in an OS-native sandbox with the network off unless you approve it for that call, and works with Ollama or LM Studio.',
      skip: 'Skip it if you want a native Windows app: the README lists macOS and Linux and says to run it inside WSL on Windows. It is AGPL-3.0, so a derivative or a network service built on it has to be released under the same licence unless you take the commercial licence, as the README describes.',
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
      skip: 'Skip it if you want a desktop app with a chat window: it runs in Docker, and the README says the dashboard has no chat screen yet. The default setup uses a cloud model, so choose Ollama at setup if text should stay on your server.' },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Licence Family, Governance, Verifiable Releases and What You Plan to Do With the Code',
    items: [
      '**Read the licence file, not the badge.** Each licence on this page was read from the LICENSE file in the maker’s repository: MIT for Mercury Agent, Agent Zero and Atomic Agent, Apache-2.0 for Apache Maka and Abu, GPL-3.0 for OpenHuman and AGPL-3.0 for Lexora and Agenvoy. sandboxd is MIT as well, according to its LICENSE file. RagLeap Core is MIT as well, according to its LICENSE file.',
      '**Decide what you will do with the code.** MIT and Apache-2.0 are permissive licences that let you reuse code under conditions such as keeping the copyright notice, while GPL-3.0 and AGPL-3.0 attach source-sharing conditions to what you distribute or run as a service; the licence text decides, and this is not legal advice.',
      '**Check what is not under the open licence.** Abu’s README says its Enterprise edition requires a licence, Lexora’s says a closed-source derivative needs written permission and Agenvoy’s offers a commercial licence, so the open code may not be the whole product.',
      '**Look at how a release can be verified.** Atomic Agent’s README documents signed checksums and build attestations, and Apache Maka’s README says the official Apache releases are signed source archives while its installers are convenience builds.',
      '**Check what leaves the machine anyway.** Atomic Agent’s README says anonymous usage analytics is on by default, OpenHuman’s lists app integrations through Composio, and Lexora’s says networked tools, remote MCP and backups can still use the network; the Runs column shows Local or Hybrid.',
      '**Read the maturity and the permission mode.** Apache Maka is undergoing incubation, OpenHuman is an early beta, Atomic Agent is a developer preview, and Mercury Agent’s README warns about Allow All mode; an app with no update for more than three months carries a warning on its tile.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Agent Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged autonomous agents and whose record shows a free price and a standard open-source licence label such as MIT, Apache-2.0, GPL or AGPL, minus security scanners, browser-only agents and similar tools that do a different job. Abu is added by hand because it is open source but listed as freemium, and apps with source-available, custom or non-commercial licences are left out. It still contains coding agents, personal assistants and agent frameworks whose main job is something else, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give licence and platform, and the table fills itself from the directory, so new apps appear without a manual edit. sandboxd is added by hand for the same reason.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads carry their own licences.',
      'The picks follow each maker’s README and the LICENSE file in its repository, linked in the picks. PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about how well an agent finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. This list leaves out coding agents, browser and computer-control agents, security scanners and agent-building frameworks, and picks open-source agents that carry out a multi-step task on your computer.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating open source as safe or audited.** Published source code lets anyone read it, but a licence is not a security review, and [Mercury Agent’s README](https://github.com/cosmicstack-labs/mercury-agent) itself says the agent can make mistakes and that you should review what it does, especially in Allow All mode; PromptQuorum has not audited any of these apps.',
      '**Treating open source as one thing.** MIT and Apache-2.0 are permissive, GPL-3.0 and AGPL-3.0 are copyleft, and the READMEs of [Lexora](https://github.com/useLexora/Lexora) and [Agenvoy](https://github.com/pardnchiu/Agenvoy) say an AGPL-3.0 version that users reach over a network has to offer them its source, so read the licence before you build a product on a pick.',
      '**Running an install one-liner without reading it.** [Agent Zero](https://github.com/agent0ai/agent-zero), Mercury Agent, [OpenHuman](https://github.com/tinyhumansai/openhuman), [Atomic Agent](https://github.com/AtomicBot-ai/atomic-agent) and Agenvoy document commands that download and run a script, so open the script first, compare the checksum where one is listed or use the release download.',
      '**Assuming open source means nothing leaves your machine.** Atomic Agent’s README says anonymous usage analytics is on by default and crash reports go to Sentry, OpenHuman’s lists app integrations through Composio, and Lexora’s says networked tools, remote MCP and backups can still use the network, so check the Runs column and each app’s notes.',
      '**Reading open source as finished or official.** [Apache Maka’s README](https://github.com/apache/maka) says its desktop installers are convenience builds, not official ASF releases, and describes the project as undergoing incubation; OpenHuman’s calls itself an early beta and Atomic Agent’s a developer preview.',
      '**Letting an agent act on files, a shell or accounts without a backup.** An agent can change or delete what you give it access to, so keep a copy and review what it plans to do; this page is general information, not legal or security advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI agent?', a: 'It depends on what you want to do with the code. Apache Maka is the Apache-2.0 project undergoing foundation incubation, Mercury Agent, Agent Zero and Atomic Agent are MIT, OpenHuman is GPL-3.0, and Lexora and Agenvoy are AGPL-3.0 with a documented route to other terms. The picks above give the reason for each.' },
      { q: 'Which of these agents use permissive licences and which use copyleft?', a: 'The LICENSE files in the repositories name MIT for Mercury Agent, Agent Zero and Atomic Agent, Apache-2.0 for Apache Maka and Abu, GPL-3.0 for OpenHuman and AGPL-3.0 for Lexora and Agenvoy. MIT and Apache-2.0 are permissive, while GPL-3.0 and AGPL-3.0 are copyleft licences, and the licence text decides what you may do. sandboxd is MIT as well, according to its LICENSE file. RagLeap Core is MIT as well, according to its LICENSE file.' },
      { q: 'Can I use these open-source agents commercially?', a: 'The READMEs differ. Abu’s says Apache 2.0 covers commercial use with copyright notices retained and that its Enterprise edition requires a licence, Lexora’s says commercial use needs no separate licence if you comply with the AGPL, and Agenvoy’s says a commercial licence is available for use that cannot meet the AGPL. For the others read the LICENSE file; PromptQuorum is not a law firm and this is not legal advice.' },
      { q: 'Which of these open-source agents run the model on my own computer?', a: 'Several can. According to the makers, Atomic Agent runs models through llama.cpp, Apache Maka, Mercury Agent and Agenvoy list Ollama and LM Studio, OpenHuman lists Ollama, LM Studio and MLX, Agent Zero offers a local-model option, and Lexora offers a local models plugin. The Runs column shows Local or Hybrid, and a hybrid agent can also use hosted models. sandboxd lists Ollama and LM Studio as well.' },
      { q: 'Is open source the same as free?', a: 'No, a licence says what you may do with the code and the price is separate. The records list nine of these picks as free and Abu as freemium, its README says an Enterprise edition requires a licence, and Lexora’s README says model credits are not included and providers charge separately. sandboxd is also listed as freemium, because of optional paid hosting.' },
      { q: 'Which of these agents have verifiable downloads?', a: 'Atomic Agent’s README documents a signed checksum file, a GitHub build-provenance attestation for each file, a notarized macOS binary and Authenticode-signed Windows binaries. Apache Maka’s README says its official releases are signed source archives and its installers are convenience builds, and the other READMEs read for this list do not describe a verification step. The exception is sandboxd, whose README says the installer verifies that prebuilt images are cosign-signed with build provenance when cosign is installed.' },
      { q: 'Where are agents for Mac or Windows, or ones that write code or browse the web?', a: 'They have their own lists: [Mac](/power-local-llm/best-local-ai-agents-for-mac), [Windows](/power-local-llm/best-local-ai-agents-for-windows), [terminal coding agents](/power-local-llm/best-local-terminal-coding-agents), [computer-use agents](/power-local-llm/best-local-computer-use-agents) and [personal assistants](/power-local-llm/best-local-ai-personal-assistants).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s README and the LICENSE file in its repository, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [Apache Maka](https://github.com/apache/maka), [Mercury Agent](https://github.com/cosmicstack-labs/mercury-agent), [Agent Zero](https://github.com/agent0ai/agent-zero), [Atomic Agent](https://github.com/AtomicBot-ai/atomic-agent), [Abu](https://github.com/PM-Shawn/Abu-Cowork), [OpenHuman](https://github.com/tinyhumansai/openhuman), [Lexora](https://github.com/useLexora/Lexora) and [Agenvoy](https://github.com/pardnchiu/Agenvoy).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and autonomous agents side by side.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the parent list with picks for desktops, servers and terminals.',
      '[Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac) and [Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): the sibling lists for the Mac and for Windows.',
      '[Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents), [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the neighbour lists for agents that control a screen, write code in a terminal or work on your mail and notes.',
      '[Best Free Open-Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): open-source picks across every category, with [workflow builders](/power-local-llm/best-local-ai-workflow-builders) and [MCP servers](/power-local-llm/best-local-mcp-servers) for the tools an agent can use.',
      '[Local AI Agents: What Actually Works](/power-local-llm/autonomous-local-agents-actually-work): what works and what still fails with agents that act on their own.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI agents', 'Autonomous agents', 'Open source'],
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
  slug: 'best-local-ai-agents-open-source',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-agents',
  roundup: {
    cats: ['autonomous-agents'],
    openSource: true,
    include: ['abu', 'sandboxd'],
    exclude: ['aurora-sre', 'holmesgpt', 'strix', 'openhack', 'vigil-soc', 'pentagi', 'tradingagents', 'phone-harness', 'mika', 'seekerclaw', 'nanobrowser', 'webbrain', 'browser-use', 'skyvern', 'orbi', 'paperclip', 'multica', 'agenta', 'paca', 'bisheng', 'helix', 'loci-ai'],
  },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
