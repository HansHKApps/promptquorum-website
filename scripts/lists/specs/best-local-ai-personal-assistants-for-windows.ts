import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-personal-assistants-for-windows/de'
import { copy as fr } from './best-local-ai-personal-assistants-for-windows/fr'
import { copy as ja } from './best-local-ai-personal-assistants-for-windows/ja'
import { copy as zh } from './best-local-ai-personal-assistants-for-windows/zh'
import { copy as es } from './best-local-ai-personal-assistants-for-windows/es'
import { copy as pt } from './best-local-ai-personal-assistants-for-windows/pt'
import { copy as ar } from './best-local-ai-personal-assistants-for-windows/ar'
import { copy as ko } from './best-local-ai-personal-assistants-for-windows/ko'

// Sub-list of best-local-ai-personal-assistants (wave 2): "which local AI personal assistant should I pick on a Windows PC?"
// Assistants = apps that act on your own mail, files, chat apps or computer; plain chat windows belong to best-local-ai-apps-for-windows, agents that work alone to best-local-ai-agents-for-windows, screen drivers to the computer-use list.
// Picks chosen for Windows (installer, 64-bit build, tray or hotkey, GPU notes only as the maker states them, approval controls); each verified on the maker's own page or README on 2026-12-26.
// Checked and NOT picked: asiden (Windows 11 companion with characters, adults only, early access: roleplay list), nvidia-g-assist (no dated update in the record), arynwood-mcp (alpha, source-available, Linux and Windows),
// aori (quiet warning), pinvou-agent (Windows details not stated), hermes-desktop (no Windows installer stated), ownai (Windows not stated), aionui (maker page unreadable), cowork-os (installers not code-signed or notarized),
// parent picks (rowboat, khoj, taskuary, qwenpaw and others) are not reused.
export const en: ListCopy = {
  title: 'Best Local AI Personal Assistants for Windows: 9 Picks for PCs, GPUs and Approvals',
  seoTitle: 'Best Local AI Personal Assistants for Windows: 9 Picks',
  metaDescription: 'Nine local AI personal assistants for Windows: Row-Bot, Local by Base Compute, Enconvo and more. Installer, GPU notes, price and licence for each.',
  twitterDescription: 'Which local AI personal assistant should you pick on a Windows PC? Nine apps by installer, 64-bit build, GPU note and approval controls, with facts from the app records.',
  intro: 'Nine apps cover the main ways to get a personal assistant on a Windows PC: {app:braina}, {app:row-bot}, {app:local-by-base-compute}, {app:enconvo}, {app:mercury-agent}, {app:lobsterai}, {app:isair-jarvis}, {app:openhuman} and {app:locul}. This list is for assistants that act on your own mail, files, chat apps or computer and are chosen for Windows (installer, 64-bit build, tray or hotkey, GPU notes where the maker gives them); for plain chat windows see the [Windows apps list](/power-local-llm/best-local-ai-apps-for-windows), and for every device the [parent list](/power-local-llm/best-local-ai-personal-assistants). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists {N} reviewed Windows apps tagged personal assistants.',
  audience: 'Windows PC users who want an assistant that works with their mail, files, chat apps or computer and prefer a model that can run on their own PC',
  readTime: '8 min read',
  primaryTerm: 'local ai personal assistants for Windows',
  targetKeywords: ['local ai assistant windows', 'ai personal assistant for windows offline', 'best local ai assistant windows 11', 'open source ai assistant windows', 'offline ai assistant windows pc', 'windows ai agent local ollama', 'local ai assistant windows app', 'free ai assistant for windows pc'],
  leadAnswerBlock: '**Start with Row-Bot: a free, Apache-2.0 assistant whose README describes a Windows 10 or 11 installer without administrator rights and prompts before risky actions. Pick Local by Base Compute for a manager with a team of agents, or Enconvo for a native app with a free plan.**',
  quickAnswer: {
    question: 'What is the best local AI personal assistant for Windows?',
    answer: 'It depends on your PC, how you want to install the assistant and how much control you want over its actions. Row-Bot is the free open-source pick with a per-user installer and approval prompts, Local by Base Compute names NVIDIA GPUs and AMD Ryzen AI chips, and Enconvo is a native Windows app with a free plan.',
    bullets: [
      'Free, open source, per-user installer, approval prompts: Row-Bot. Permission modes and folder scopes: Mercury Agent.',
      'An NVIDIA GPU or an AMD Ryzen AI chip named by the maker: Local by Base Compute. A native app with a free plan: Enconvo.',
      'Office files and chat apps such as WeChat or DingTalk: LobsterAI. Voice with hold-to-record keys: Jarvis (isair). Bots on a schedule: Locul.',
      'Many app connections and MCP in an early beta: OpenHuman.',
      'Plain chat windows are a different job: see the [Windows apps list](/power-local-llm/best-local-ai-apps-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Windows assistants are picked by installer, 64-bit build, GPU notes and approval controls, with platforms, price and licence read from each app’s directory record.',
    plain: 'A personal assistant reads your mail, files, chat apps or computer and does tasks for you, which a plain chat window does not. “Local” means the app can use a model that runs on your own PC, and most also offer hosted models, so check the Runs column. Installer, 64-bit and GPU details come from the makers’ own pages, not from PromptQuorum tests.',
    items: [
      'Free and open source with a per-user installer: {app:row-bot}. Permission modes and folder scopes: {app:mercury-agent}.',
      'An NVIDIA GPU or an AMD Ryzen AI chip: {app:local-by-base-compute}. A native Windows app with a free plan: {app:enconvo}.',
      'Office files and chat apps such as WeChat or DingTalk: {app:lobsterai}. Voice with hold-to-record keys: {app:isair-jarvis}.',
      'Many app connections and MCP in an early beta: {app:openhuman}. Bots on a schedule with shared memory: {app:locul}.',
      'Plain chat windows and agents that work alone for hours are different jobs: see the [Windows apps list](/power-local-llm/best-local-ai-apps-for-windows) and the [Windows agents list](/power-local-llm/best-local-ai-agents-for-windows).',
      'Voice commands and macros on Windows: {app:braina}.',
    ],
  },
  which: {
    title: 'Which Assistant for Which Situation on Windows',
    text: '**Check that your PC runs a 64-bit Windows build, then choose by how you want to install the assistant, which GPU you have and how much control you want over its actions.** Each line below names the app to try first. The same question for other devices is answered in the lists for [Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac), [iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone) and [Android](/power-local-llm/best-local-ai-personal-assistants-for-android), and the [parent list](/power-local-llm/best-local-ai-personal-assistants) covers every device.',
    items: [
      '**A free, open-source assistant with a per-user installer and approval prompts:** {app:row-bot}. **Permission modes and folder scopes:** {app:mercury-agent}.',
      '**An NVIDIA GPU or an AMD Ryzen AI chip:** {app:local-by-base-compute}. **A native Windows app with a free plan:** {app:enconvo}.',
      '**Office files and chat apps such as WeChat, DingTalk or Feishu:** {app:lobsterai}. **Voice with hold-to-record keys and a tray menu:** {app:isair-jarvis}.',
      '**Bots that run on a schedule with a shared memory:** {app:locul}. **Many app connections and MCP servers, as an early beta:** {app:openhuman}.',
      '**A mail connector with Read, Act, Ask or Never settings:** {app:local-by-base-compute}. **A task list built from your mail and chats:** see the [parent list](/power-local-llm/best-local-ai-personal-assistants).',
      '**Controlling a Windows PC by voice:** {app:braina}.',
      '**Agents that work alone for hours or drive your screen:** see the [Windows agents list](/power-local-llm/best-local-ai-agents-for-windows) and the [computer-use agents list](/power-local-llm/best-local-computer-use-agents).',
    ],
  },
  picks: [
    {
      slug: 'row-bot',
      role: 'Free Open-Source Assistant With a Per-User Windows Installer',
      bestFor: 'Per-user installer, approval prompts',
      why: '**Row-Bot is a free, Apache-2.0 assistant for Windows 10 and 11 whose installer needs no administrator rights and which waits for you to approve or deny risky actions.** Its [README](https://github.com/siddsachar/row-bot) lists a 64-bit installer of about 420 MB, a native window with a tray icon, local runtimes such as Ollama, LM Studio, vLLM and llama.cpp, a local knowledge graph and an option to download a model that fits your graphics card.',
      skip: 'Skip it if you need a Microsoft Store or winget install, because the [README](https://github.com/siddsachar/row-bot) names neither. A hosted model receives the text you send it, so check the Runs column and your model setting, and note that the README labels its Computer Use feature as beta.',
    },
    {
      slug: 'local-by-base-compute',
      role: 'Manager and Team of Agents on Open Models, With GPU Notes',
      bestFor: 'NVIDIA GPU or Ryzen AI, Mail connector',
      why: '**Local by Base Compute is a desktop app with a manager and a team of agents for meetings, calendar, research, slides, email and engineering that run open models on your own computer.** [The maker’s page](https://www.basecompute.co/local) lists Windows on x64 with NVIDIA GPUs and AMD Ryzen AI chips, lets you set each connector, Mail included, to Read, Act, Always, Ask or Never, and says that after the app and a model are downloaded everything runs offline.',
      skip: 'Skip it if you need the licence, the price or the supported Windows version first: [the maker’s page](https://www.basecompute.co/local) states none of them for the app itself and names no Microsoft Store or winget route. The same page says web search runs through Tavily, so search queries leave your PC when you use it, and that you need a connection to download a model.',
    },
    {
      slug: 'enconvo',
      role: 'Native Windows App With a Free Plan',
      bestFor: 'Native app, free plan',
      why: '**Enconvo is a native Windows app that the maker describes as an AI assistant and agent for Mac, Windows and Linux.** [The maker’s site](https://enconvo.com) lists Windows 10 (version 2004 or later) and Windows 11, a 64-bit installer, local models through Ollama or LM Studio, and skills and workflows that start from a hotkey or a schedule.',
      skip: 'Skip it if you want open-source code or no account: [the site](https://enconvo.com) says the desktop app is closed source, that you sign in with a free account to download it, and that cloud models, web search and remote MCP servers need an internet connection. The free plan has usage limits, and the site does not mention Windows on Arm.',
    },
    {
      slug: 'mercury-agent',
      role: 'Free MIT Agent With Permission Modes and Folder Scopes',
      bestFor: 'Permission modes, folder scopes',
      why: '**Mercury Agent is a free, MIT-licensed agent with a Windows desktop app whose default Ask Me mode asks before it acts.** [The maker’s site](https://mercuryagent.sh) lists a Windows x64 installer, a runtime that also runs as a binary or through npm with Node 22 or newer, local models through Ollama, an Allow All mode you choose per session, folder scopes and a blocklist for shell commands.',
      skip: 'Skip it if you want a signed installer or an operating-system sandbox: [the site](https://mercuryagent.sh) says the desktop app is not code-signed yet, so your computer asks once before the first launch, and that there is no OS-level sandbox, so safety rests on approvals, the blocklist and folder scopes. It also says Signal does not run on Windows.',
    },
    {
      slug: 'lobsterai',
      role: 'Assistant for Office Files and Chat Apps on Windows 10 and 11',
      bestFor: 'Office files, chat apps',
      why: '**LobsterAI is an open-source desktop agent from NetEase Youdao that edits Office files, works in an in-app browser and can be reached from chat apps such as WeChat, WeCom, DingTalk, Feishu, QQ, Telegram and Discord.** Its [README](https://github.com/netease-youdao/LobsterAI) lists Windows 10 and 11 on x64 only, an NSIS .exe installer, local models through Ollama or LM Studio, and edits to docx, xlsx and pptx files.',
      skip: 'Skip it if you need a clear price or an Arm build: the [README](https://github.com/netease-youdao/LobsterAI) states no price and lists x64 only, and it says built-in models need a sign-in. It also says that live device discovery and remote desktop need an authenticated backend in the public builds, so check which features work for you.',
    },
    {
      slug: 'isair-jarvis',
      role: 'Local Voice Assistant With a Tray Menu',
      bestFor: 'Voice, tray menu',
      why: '**Jarvis (isair) is a free voice assistant that runs on your own PC with Ollama or another OpenAI-compatible server, with speech recognition through Whisper and speech output through Piper.** Its [README](https://github.com/isair/jarvis) lists a Windows x64 zip with Jarvis.exe, a tray menu with Settings and Chat, and hold-to-record dictation on Ctrl+Win.',
      skip: 'Skip it if you want an installer, a mail or calendar assistant or commercial use: the [README](https://github.com/isair/jarvis) offers a zip rather than an installer, mentions no mail or calendar connection and says the licence is free for personal use only. It also says the app is developed mainly on macOS, so Windows behaviour may differ.',
    },
    {
      slug: 'openhuman',
      role: 'Open-Source Agent With Memory, MCP and Many App Connections',
      bestFor: 'Memory, MCP, connections',
      why: '**OpenHuman is an open-source desktop agent with built-in memory and more than 100 integrations, plus MCP and skills support, which its README labels an early beta.** The [README](https://github.com/tinyhumansai/openhuman) says Windows users can download an .msi or .exe from the project site or the latest release, or run a PowerShell install command, and lists local models through Ollama or LM Studio.',
      skip: 'Skip it if you want a stable tool: the [README](https://github.com/tinyhumansai/openhuman) says it is an early beta and to expect rough edges. Its PowerShell command downloads a script and runs it, so read the script first or use the installer, and note that the README names no Windows version or processor.',
    },
    {
      slug: 'locul',
      role: 'Bots on a Schedule With a Shared Memory',
      bestFor: 'Scheduled bots, Local-only mode',
      why: '**Locul is a desktop app for AI bots that run on a schedule and share a memory built from your notes.** [The maker’s site](https://locul.ai) says it runs on Windows, lists open models on your own computer through Ollama, LM Studio, llama.cpp, vLLM or Jan, a Local-only mode that keeps bots on a local model, and bots that leave drafts for you to review and ask before using a website.',
      skip: 'Skip it if you want a free or open-source app: [the site](https://locul.ai) describes a 7-day free trial after which Locul pauses unless you subscribe to Pro, and the record lists the app as proprietary. The site gives no Windows installer details or supported processors, and it says bots run while your computer is on.',
    },
    {
      slug: 'braina',
      role: 'Voice Commands and Document Chat on a Windows PC',
      bestFor: 'Voice control of a PC',
      why: '**Braina is a closed-source assistant that, according to [its site](https://www.brainasoft.com/braina/), opens files, sets reminders and automates keystrokes by voice and answers questions about your documents.** It can use local models in GGUF or Ollama format, or cloud models.',
      skip: 'Skip it if you want open source or work use without a licence: the terms allow non-commercial use only unless you buy a commercial licence. Cloud models receive your prompts, and the maker says persistent memory needs an internet connection.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by 64-bit Build, Install Route, GPU Notes and Approval Controls',
    items: [
      '**Check that your PC runs a 64-bit Windows build.** Row-Bot, Enconvo, Local by Base Compute, Mercury Agent, LobsterAI and Jarvis (isair) name 64-bit or x64 builds, OpenHuman and Locul do not say which processors they support, and no maker page for these picks names Windows on Arm; look under Settings, System, About before you install.',
      '**Check how it installs.** None of the makers’ pages linked in the picks names the Microsoft Store or winget: Row-Bot, Mercury Agent and LobsterAI offer an installer, OpenHuman an .msi, an .exe or a PowerShell command, and Jarvis (isair) a zip with Jarvis.exe, so install only from the maker’s page.',
      '**Decide how you want to start it.** Row-Bot runs in a native window with a tray icon, Jarvis (isair) has a tray menu and a hold-to-record key combination, and Enconvo starts skills from a hotkey or a schedule; check that a key does not clash with a shortcut you already use.',
      '**Note GPU and chip details only where the maker states them.** Local by Base Compute names NVIDIA GPUs and AMD Ryzen AI chips and Row-Bot can download a model that fits your graphics card, and Braina’s maker says file transcription runs on the processor or the graphics card; the other picks give no GPU or NPU details on the pages linked here, so the model you choose decides how much memory you need.',
      '**Look at what it can do and how it asks first.** Row-Bot waits for Approve or Deny on risky actions, Mercury Agent starts in Ask Me mode and offers Allow All, and Local by Base Compute lets you set each connector to Read, Act, Always, Ask or Never; start with one mailbox or folder and keep approvals on.',
      '**Check where the model runs, then read the update date.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model; an app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: '{N} Personal Assistant Apps for Windows in the Directory',
    text: 'This table lists the apps with a PromptQuorum review that are tagged personal assistants and whose record lists Windows under platforms, apart from apps whose main job is meeting notes, dictation, notebooks, screen tracking or companion characters. It still holds agent frameworks, self-hosted servers and apps with several platforms, so use the Platforms, Runs and Best-for columns. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads or connects carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the Windows version, processor, installer and approval details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well an assistant finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review, and assistants built into Windows are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”. Picks are chosen for Windows and are not a filtered copy of the parent list.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a chat window as an assistant.** A chat app answers questions, while an assistant also reads your mail, files or chat apps and acts on them; plain chat apps and other app types are covered in the [Windows apps list](/power-local-llm/best-local-ai-apps-for-windows).',
      '**Running an install script from the internet without reading it.** The [OpenHuman README](https://github.com/tinyhumansai/openhuman) offers a PowerShell command that downloads and runs a script, so read the script first or use the installer from the maker’s page.',
      '**Accepting an unsigned-installer prompt for a file you did not get from the maker.** [Mercury Agent’s site](https://mercuryagent.sh) says its desktop app is not code-signed yet, so your computer asks once before the first launch; confirm that the download came from the maker’s page before you accept.',
      '**Letting an assistant act with no way back.** Apps that run shell commands, send messages, edit Office files or control the screen can change things you cannot easily restore; start with one mailbox or folder, keep approvals on, and use approval modes where a maker describes them. This is general information, not legal advice or a safety guarantee.',
      '**Assuming “local” covers every setting.** Check the Runs column and the model setting: [Local by Base Compute’s page](https://www.basecompute.co/local) says web search runs through Tavily, and the [LobsterAI README](https://github.com/netease-youdao/LobsterAI) says built-in models need a sign-in.',
      '**Connecting chat or mail accounts without thinking of the other people in them.** WeChat, DingTalk, Telegram and mail threads hold other people’s words, and rules on processing them differ by country, so connect them only if you are comfortable with that, and check each platform’s terms, because some limit bots or automation on personal accounts. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI personal assistant for Windows?', a: 'It depends on your PC and how much control you want over the assistant’s actions. Row-Bot is the free open-source pick with a per-user installer and approval prompts, Local by Base Compute names NVIDIA GPUs and AMD Ryzen AI chips, and Enconvo is a native Windows app with a free plan. The picks above give the reason for each.' },
      { q: 'Does Windows not already have a built-in assistant?', a: 'It does: Microsoft’s [support page](https://support.microsoft.com/en-us/microsoft-copilot/getting-started-with-copilot-on-windows) describes Copilot as an app for Windows that you can download from the Microsoft Store if it is not already on your PC. This list covers separate apps, which their makers describe with extras such as a choice of local models, your own files or chat apps; PromptQuorum did not compare them with Copilot.' },
      { q: 'Do these assistants run on Windows on Arm or on an older Windows version?', a: 'Row-Bot, Enconvo, Local by Base Compute, Mercury Agent, LobsterAI and Jarvis (isair) name 64-bit or x64 builds, Row-Bot and LobsterAI list Windows 10 and 11, and [Enconvo’s site](https://enconvo.com) lists Windows 10 version 2004 or later. OpenHuman and Locul do not say which processors they support, and no maker page for these picks names Windows on Arm, so check each maker’s page before you install on an Arm PC.' },
      { q: 'Do I need a GPU or an NPU for these assistants?', a: 'The makers give little: Local by Base Compute names NVIDIA GPUs and AMD Ryzen AI chips, and Row-Bot can download a model that fits your graphics card. Braina’s maker says file transcription runs on the processor or the graphics card. The other picks give no GPU or NPU details on the pages linked here; an app that sends text to a hosted model does not run that model on your PC, and a local model’s memory needs depend on the model you choose.' },
      { q: 'Which of these Windows assistants are free?', a: 'Row-Bot, Mercury Agent and OpenHuman are listed as free, Jarvis (isair) is free for personal use only under a non-commercial licence, Enconvo has a free plan with limits next to paid licences, and LobsterAI is listed as freemium. Local by Base Compute is listed as free but its page states no price, and Locul describes a 7-day free trial and then paid Pro plans, so check the Price column and each review before you rely on a price.' },
      { q: 'Do these assistants install without administrator rights, and are the installers signed?', a: 'Row-Bot’s [README](https://github.com/siddsachar/row-bot) describes a per-user install without administrator rights, and [Mercury Agent’s site](https://mercuryagent.sh) says its desktop app is not code-signed yet, so your computer asks once before the first launch. The pages linked for the other picks do not describe either, so read each prompt and install only from the maker’s page.' },
      { q: 'Can these assistants run a model on the PC itself, and do they need the internet?', a: 'Several name local routes: Row-Bot Ollama, LM Studio, vLLM and llama.cpp, Enconvo Ollama and LM Studio, Mercury Agent Ollama, LobsterAI Ollama and LM Studio, Jarvis (isair) Ollama or an OpenAI-compatible server, OpenHuman Ollama and LM Studio, and Locul Ollama, LM Studio, llama.cpp, vLLM and Jan. Local models are usually downloaded once, so you need a connection first; the maker of Local by Base Compute says the app keeps working offline afterwards, while web search, cloud models and remote MCP servers need the internet.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Microsoft Support: Copilot on Windows](https://support.microsoft.com/en-us/microsoft-copilot/getting-started-with-copilot-on-windows): the built-in assistant mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the parent list with picks for every device.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac), [for iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone) and [for Android](/power-local-llm/best-local-ai-personal-assistants-for-android): the sibling lists for the other devices.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): plain chat apps and other app types for a Windows PC; this page is for assistants that act on your own data.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents) and [Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): agents that work alone for hours.',
      '[Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents): agents that drive your screen.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Personal assistants', 'Windows', 'Local AI'],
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
  slug: 'best-local-ai-personal-assistants-for-windows',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-personal-assistants',
  roundup: { cats: ['personal-assistants'], plat: 'win', exclude: ['ai-notebook', 'anarlog', 'asiden', 'backglance', 'better-vault', 'freestyle', 'joebro', 'loyal-ai', 'meetily', 'memmy-agent', 'open-notebook', 'perfect-memory', 'second-me', 'selene', 'siyuan', 'super-agent-party', 'timesheetme'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
