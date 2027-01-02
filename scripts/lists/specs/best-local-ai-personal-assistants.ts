import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-personal-assistants/de'
import { copy as fr } from './best-local-ai-personal-assistants/fr'
import { copy as ja } from './best-local-ai-personal-assistants/ja'
import { copy as zh } from './best-local-ai-personal-assistants/zh'
import { copy as es } from './best-local-ai-personal-assistants/es'
import { copy as pt } from './best-local-ai-personal-assistants/pt'
import { copy as ar } from './best-local-ai-personal-assistants/ar'
import { copy as ko } from './best-local-ai-personal-assistants/ko'

// List #3 (wave 1): personal assistants. Question answered: "which local AI assistant should I pick to handle my mail, notes, files or daily tasks?"
// Plain chat windows (the chat-apps guide) and autonomous or coding agents are different jobs; this list is for assistants that act on your own data.
export const en: ListCopy = {
  title: 'Best Local AI Personal Assistants: 10 Picks for Mail, Notes and Daily Tasks',
  seoTitle: 'Best Local AI Assistants for Mail, Notes and Daily Tasks',
  metaDescription: 'Ten local AI personal assistants for mail, calendar, notes and daily tasks: Rowboat, Khoj, Sentient OS, QwenPaw and more. Platforms, price, licence.',
  twitterDescription: 'Which local AI personal assistant should you pick? Ten apps for mail, notes, tasks, phone and home, with price, platforms and licence from the app records.',
  intro: 'Ten apps cover most ways to get a personal assistant that runs on your own computer, phone or server: {app:braina}, {app:rowboat}, {app:khoj}, {app:sentient-os}, {app:taskuary}, {app:qwenpaw}, {app:nekoni}, {app:jenny}, {app:tater} and {app:akatheon}. This list tells you which one to pick for your mail, notes, files or home. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged personal assistants.',
  audience: 'People who want an assistant for their mail, calendar, notes, files or daily tasks that runs on their own computer, phone or server',
  readTime: '8 min read',
  primaryTerm: 'local ai personal assistants',
  targetKeywords: ['local ai assistant', 'local ai personal assistant', 'best local ai assistant', 'self-hosted ai assistant', 'open source personal ai assistant', 'local ai assistant for mac', 'ai assistant for email and calendar'],
  leadAnswerBlock: '**On a Mac, Windows or Linux computer, start with Rowboat: it is free, open source and turns your email and meetings into notes you keep as files. Pick Khoj for notes, Sentient OS on an Apple silicon Mac, Taskuary for one task list and Jenny on Android.**',
  quickAnswer: {
    question: 'What is the best local AI personal assistant?',
    answer: 'It depends on what you want handled and where it should run. Rowboat is the all-round desktop pick for mail and meetings, Khoj fits notes and documents, and Sentient OS fits an Apple silicon Mac. Nekoni, QwenPaw and Tater run on your own computer or server, and Jenny runs on an Android phone.',
    bullets: [
      'Mail and meetings on Mac, Windows or Linux: Rowboat (free, Apache-2.0).',
      'Notes and documents: Khoj (free, AGPL-3.0). Apple silicon Mac: Sentient OS (open source, AGPL-3.0).',
      'One task list from mail, chat and tickets: Taskuary (free, MIT). Assistant in your chat apps: QwenPaw (free, Apache-2.0).',
      'Phone and home: Jenny on Android, Nekoni with an iPhone app, Tater with voice satellites for your home.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten local AI personal assistants are picked by the job they handle and where they run, with price, platforms and licence read from each app’s directory record.',
    plain: 'A personal assistant reads your mail, notes, files or calendar and does tasks for you, which a plain chat window does not. “Local” means the app runs on your own computer, phone or server and can use a model you host. Many also offer hosted models, so check the Runs column.',
    items: [
      'Mail and meetings on a computer: {app:rowboat} (Mac, Windows, Linux). Notes and documents: {app:khoj}.',
      'Apple silicon Mac: {app:sentient-os}. One task list from mail, chat and tickets: {app:taskuary}.',
      'Your own computer or server: {app:qwenpaw} for chat apps, {app:nekoni} for an iPhone app, {app:tater} for the home.',
      'Android phone: {app:jenny}.',
      'Plain chat windows and autonomous agents are different jobs; the chat guide covers the first.',
      'Voice commands and macros on Windows: {app:braina}.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the job you want handled first, then by where it should run.** Each line names the app to try first.',
    items: [
      '**Mail and meetings on a Mac, Windows or Linux computer:** {app:rowboat}.',
      '**Your own notes and documents:** {app:khoj}. **An Apple silicon Mac that reads Mail, Calendar and Notes:** {app:sentient-os}.',
      '**One task list from mail, chat and tickets:** {app:taskuary}.',
      '**An assistant you reach from your chat apps:** {app:qwenpaw}. **From an iPhone, to a computer at home:** {app:nekoni}.',
      '**An Android phone:** {app:jenny}. **Voice and smart-home help from your own server:** {app:tater}.',
      '**One memory for several coding agents, plus to-dos and scheduled checks:** {app:akatheon}.',
      '**Only chatting with a model, no tasks:** use a chat app, see [Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared). Agents that work alone for hours or write code are a different job.',
      '**Controlling a Windows PC by voice:** {app:braina}.',
      '**One device only:** a separate list with its own picks exists for [Android](/power-local-llm/best-local-ai-personal-assistants-for-android), [iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone), [Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac) and [Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'rowboat',
      role: 'Mail and Meetings Assistant for Your Desktop',
      bestFor: 'Mail and meetings',
      why: '**Rowboat is a free, open-source assistant that turns your email and meetings into linked Markdown notes on your computer and uses them to draft replies and run background tasks.** It connects Gmail, Calendar and Drive, and you choose a local model through Ollama, LM Studio or Rapid-MLX, or a hosted one. Desktop apps exist for Mac, Windows and Linux.',
      skip: 'Skip it if you want no hosted part at all: the [README](https://github.com/rowboatlabs/rowboat) says its shared Spaces come with a hosted server, and a hosted model receives the text you send it. Skip it also if you only want to search your own notes; Khoj is built for that.',
    },
    {
      slug: 'khoj',
      role: 'Second Brain for Your Notes and Documents',
      bestFor: 'Notes and documents',
      why: '**Khoj is a free, open-source app that lets you chat with and search your own notes and documents.** You open it in the browser, Obsidian or Emacs, and it can index Markdown, PDF, Word and Notion content. It works with a local model through Ollama or with a cloud one, and you host it yourself on Mac, Windows or Linux.',
      skip: 'Skip it if you want a hosted service or an assistant that works in your mail and calendar. The [README](https://github.com/khoj-ai/khoj) says Khoj Cloud is no longer available and that Khoj is self-hosted only, and its focus is notes and documents.',
    },
    {
      slug: 'sentient-os',
      role: 'On-Device Assistant for Apple Silicon Macs',
      bestFor: 'Apple silicon Macs',
      why: '**Sentient OS is an open-source Mac app that reads your Apple Mail, Calendar, Notes, iMessage, WhatsApp and files to draft replies and keep a knowledge base as Markdown files on your Mac.** A built-in model does the first reading on the Mac, and for other work you can choose a ChatGPT or Claude plan, an API provider or a compatible local model. It needs an Apple silicon Mac with macOS 15.4 or later.',
      skip: 'Skip it if you use Linux or an Intel Mac, since the maker’s [site](https://sentient-os.ai) lists Windows only as alpha. The [README](https://github.com/Sentient-OS-Labs/sentient-os) says some features, such as summaries, proofreading and voice dictation, use cloud services, and describes a free-for-life offer for its next 1,000 users, so check both before you connect private messages.',
    },
    {
      slug: 'taskuary',
      role: 'One Task List From Mail, Chat and Tickets',
      bestFor: 'A single task list',
      why: '**Taskuary is a free, MIT-licensed app that gathers your email, chat and tickets into one task list on your own computer, where agents prepare drafts and you approve what gets sent.** The maker’s [site](https://taskuary.com) lists Outlook, Gmail, Slack, Teams and WhatsApp as connectors, the [README](https://github.com/ldbumble/taskuary) names GitHub issues as a source, and you can choose a local model. The inbox and reports run on Windows, macOS and Linux.',
      skip: 'Skip it if you want agents on Linux: the [README](https://github.com/ldbumble/taskuary) says running agents requires Windows or macOS. It also warns that a coding agent on a connected GitHub or GitLab repository can push, comment and merge pull requests without asking unless you set that connection to read.',
    },
    {
      slug: 'qwenpaw',
      role: 'Self-Hosted Assistant With Memory and Chat Apps',
      bestFor: 'Assistant in your chat apps',
      why: '**QwenPaw is a free, Apache-2.0 assistant you run yourself, with long-term memory, skills and access through chat apps.** It connects to channels such as Discord, Telegram, WeChat, DingTalk and iMessage, and it can run a model locally through its built-in runtime, Ollama or LM Studio. You install it with pip, a script or Docker, or try the beta desktop app for Windows and macOS.',
      skip: 'Skip it if you want a finished installer app: the [README](https://github.com/agentscope-ai/QwenPaw) says the desktop app is in beta and that its macOS build is not notarized, so Gatekeeper may warn you.',
    },
    {
      slug: 'nekoni',
      role: 'Self-Hosted Assistant You Reach From an iPhone',
      bestFor: 'iPhone access to a home computer',
      why: '**Nekoni is a free, MIT-licensed assistant that runs on your own Mac or Linux computer with Ollama, and you chat with it from an iPhone app or a browser.** It can answer questions about your documents and run scheduled prompts, and the project describes the phone link as direct and encrypted. Setup is one terminal command that installs its dependencies, pulls a default model and starts the agent.',
      skip: 'Skip it if you use Windows without WSL2 or want an Android app: the [README](https://github.com/nekonihq/nekoni) supports Windows only through WSL2, and the [website](https://nekoni.dev) lists Android as coming soon. Neither the website nor the README names an author, so check the repository’s activity before you rely on it.',
    },
    {
      slug: 'jenny',
      role: 'Free Android Agent With Memory on the Phone',
      bestFor: 'Android phones',
      why: '**Jenny is a free, open-source Android agent that keeps its memory and files on your phone and works on schedules.** You connect your own API key or a model server you run, such as Ollama or LM Studio. It needs Android 8.0 or later and is installed from the maker’s GitHub releases.',
      skip: 'Skip it if you use an iPhone, because the maker’s [site](https://jenny.flagdizero.com) says it is not for iOS users. The site also warns that provider API keys are stored in plain text in its workspace config and that prompt injection is not solved, and it suggests trying it on a spare phone first.',
    },
    {
      slug: 'tater',
      role: 'Local Assistant for Your Home, With Voice',
      bestFor: 'Home assistant with voice',
      why: '**Tater is a free, AGPL-3.0 assistant for your home that runs on your own computer or server with a language model you host.** You chat with it in a browser, a Mac app or a phone companion app, and voice satellites let you talk to it from other rooms. It also connects to Home Assistant, HomeKit, Discord and Telegram.',
      skip: 'Skip it if you want a Windows installer, since the [README](https://github.com/TaterTotterson/tater) mentions none. The maker’s [accounts guide](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md) says login runs over plain HTTP on your local network and advises HTTPS or a secure VPN outside your home. The Mac app needs an Apple silicon Mac, and model files carry their own licences.',
    },
    {
      slug: 'akatheon',
      role: 'Shared Memory for Your AI Agents',
      bestFor: 'One memory for AI agents',
      why: '**Akatheon gives Claude Code, Codex, Cursor and other agents one memory kept in files on your computer, and its Mac app adds notes, to-dos and agents that run on a schedule.** The app’s chat can use a local model through Ollama or LM Studio, or your own OpenRouter key. It is paid: $1 for the first week, then a Pro plan.',
      skip: 'Skip it if you want a free or open-source app. The program is closed and needs an account, the agents you connect still send questions to their own AI providers, and the [Customer Terms](https://www.akatheon.com/legal/customer-terms) say usage counts go to the maker by default on a single-person machine and can be turned off.',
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
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job.** Mail and meetings, notes, a task list, a chat-app assistant and a phone agent are different apps; each pick’s line says what it reads and acts on.',
      '**Decide where it should run.** A desktop app needs only an install, while a server or a home assistant needs you to secure and update it.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model.',
      '**Look at what it can reach.** An assistant that acts on mail, calendar or files holds access to your accounts, so read its permission and approval settings before you connect real ones.',
      '**Check the update date and the licence.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; most picks are open source, from MIT to AGPL-3.0, while Akatheon is closed source; models carry their own licences.',
    ],
  },
  all: {
    title: 'All {N} Personal Assistant Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged personal assistants. Many are agent frameworks, meeting-note apps or voice apps whose main job is a different one, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well an assistant finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. The category also holds coding agents and plain chat clients; this list leaves them out and picks assistants that act on your own mail, notes, files or home.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a chat window as an assistant.** A chat app answers questions, while an assistant also reads your accounts or files and acts on them; plain chat apps are covered in [Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared).',
      '**Giving an assistant full access on day one.** Start with one mailbox or folder you can afford to expose, and keep approvals on until you trust the results.',
      '**Leaving a self-hosted server open on your network or the internet.** Some projects state in their documentation that a login or settings page has no encryption or no authentication of its own; put a VPN or a sign-in layer in front.',
      '**Assuming “local” means no data goes online.** Check the Runs column and the model setting: a hosted model receives the text you send it.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI personal assistant?', a: 'For most people on a computer, Rowboat: it is free, runs on Mac, Windows and Linux and turns your email and meetings into notes you keep as files. For your own notes it is Khoj, on an Apple silicon Mac Sentient OS, on Android Jenny. The right pick depends on what you want handled and where it should run.' },
      { q: 'What is the difference between a local AI assistant and a local chat app?', a: 'A chat app answers questions in a window. An assistant also connects to your mail, calendar, notes or files, or to your chat apps, and acts on them, so it holds access to your accounts. If you only want to talk to a model, use a chat app: the [chat apps guide](/power-local-llm/local-llm-chat-assistants-compared) compares them.' },
      { q: 'Which assistants can read my email and calendar?', a: 'Rowboat connects Gmail, Calendar and Drive, Sentient OS reads Apple Mail and Calendar, and Taskuary reads Gmail and Outlook. The table also lists {app:open-assistant} (mail, calendar and files), {app:gaia} (mail, calendar and workflows) and {app:inbox-zero} (email); check where each one runs and what its licence allows first.' },
      { q: 'Which assistants can I run on my own server?', a: 'Nekoni, QwenPaw and Tater are built to run on your own computer or server, and you can host Khoj yourself too. The Runs column lists Nekoni and Tater as Local, QwenPaw and Khoj as Hybrid. A server that reaches your accounts needs a VPN or a sign-in layer in front of it; Tater’s documentation, for example, says its login runs over plain HTTP on your network.' },
      { q: 'Which assistants work on a phone?', a: 'Jenny runs on the phone itself, on Android. Nekoni has an iPhone app and Tater a phone companion app; both connect to an assistant that runs on your own computer or server. {app:home-assistant-assist} adds voice control for a Home Assistant home, and the table lists every tagged app that shows iOS or Android under Platforms.' },
      { q: 'Does a local AI assistant send my data anywhere?', a: 'It can. The Runs column shows Local or Hybrid, and a hybrid assistant can use a hosted model, which receives the text you send it, or cloud services for single features. Read the maker’s privacy policy or data notes before you connect real mail or messages.' },
      { q: 'What hardware does a local AI assistant need?', a: 'Most picks state no fixed minimum, because the model you choose decides it; a few, such as Sentient OS, give a figure for their built-in model. If you connect a hosted model with your own key, the model work moves to that provider.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Local AI Agents: What Actually Works](/power-local-llm/autonomous-local-agents-actually-work): what works and what still fails with agents that act on their own.',
      '[Build a Personal Knowledge Base With Local AI](/power-local-llm/local-llm-personal-knowledge-base): a stack guide for notes and documents, the job Khoj is built for.',
      '[Local AI Personal Assistants Compared: Kinds, Memory and Platforms](/power-local-llm/local-ai-personal-assistants-compared): the topic guide that compares the kinds, memory and platforms of local AI personal assistants side by side.',
      '[Best Local AI Personal Assistants for Android](/power-local-llm/best-local-ai-personal-assistants-for-android): a separate list for Android with its own picks.',
      '[Best Local AI Personal Assistants for iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone): a separate list for iPhone with its own picks.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Personal assistants', 'Local AI', 'Self-hosting'],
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
  slug: 'best-local-ai-personal-assistants',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['personal-assistants'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
