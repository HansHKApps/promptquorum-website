import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-personal-assistants-for-mac/de'
import { copy as fr } from './best-local-ai-personal-assistants-for-mac/fr'
import { copy as ja } from './best-local-ai-personal-assistants-for-mac/ja'
import { copy as zh } from './best-local-ai-personal-assistants-for-mac/zh'
import { copy as es } from './best-local-ai-personal-assistants-for-mac/es'
import { copy as pt } from './best-local-ai-personal-assistants-for-mac/pt'
import { copy as ar } from './best-local-ai-personal-assistants-for-mac/ar'
import { copy as ko } from './best-local-ai-personal-assistants-for-mac/ko'

// Sub-list of best-local-ai-personal-assistants (wave 2): "which local AI personal assistant should I pick on a Mac?"
// Assistants = apps that act on your own mail, notes, files or apps; plain chat windows belong to best-local-llm-apps-mac, agents that work alone or drive the screen to the agents and computer-use lists.
// Picks chosen for the Mac (chip, macOS version, hotkey or menu-bar start, install route, Apple apps they read); each verified on the maker's own page or README on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Personal Assistants for Mac: 9 Picks for Apple Silicon and Apple Apps',
  seoTitle: 'Best Local AI Personal Assistants for Mac: 9 Picks',
  metaDescription: 'Nine local AI personal assistants for Mac: Arden, Sentient OS, LocalMCP, Kerlig and more. Chip, macOS version, install route, price and licence for each.',
  twitterDescription: 'Which local AI personal assistant should you pick on a Mac? Nine apps for Apple silicon and Intel Macs, by chip, macOS version, hotkey and install route, with facts from the app records.',
  intro: 'Nine apps cover the main ways to get a personal assistant on a Mac: {app:arden}, {app:sentient-os}, {app:localmcp}, {app:kerlig}, {app:enconvo}, {app:local-by-base-compute}, {app:zeno}, {app:grux-ai} and {app:akatheon}. This list is for assistants that act on your own mail, notes, files or apps and are chosen for the Mac (chip, macOS version, how they start and install); for plain chat windows see the [Mac chat apps list](/power-local-llm/best-local-llm-apps-mac), and for every device the [parent list](/power-local-llm/best-local-ai-personal-assistants). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists {N} reviewed Mac apps tagged personal assistants.',
  audience: 'Mac users who want an assistant that works with their mail, notes, files or apps and prefer a model that can run on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'local ai personal assistants for Mac',
  targetKeywords: ['local ai assistant mac', 'ai personal assistant for mac', 'best local ai assistant for macos', 'offline ai assistant mac', 'open source ai assistant mac', 'ai assistant apple silicon', 'mac menu bar ai assistant', 'local ai assistant mac app'],
  leadAnswerBlock: '**Start with Arden: a free, open-source assistant for Apple silicon Macs that opens over any app with a hotkey and works in your files, apps and accounts. Pick Sentient OS to read Apple Mail, Calendar and Notes, or LocalMCP if you already use an AI client.**',
  quickAnswer: {
    question: 'What is the best local AI personal assistant for Mac?',
    answer: 'It depends on your Mac’s chip, how you want the assistant to start and what it should read. Arden is the free open-source pick for Apple silicon, Sentient OS reads Apple Mail, Calendar and Notes, LocalMCP is the Mac App Store bridge for your own AI client, and Kerlig works from a hotkey in any app.',
    bullets: [
      'Free, open source, Apple silicon, hotkey over any app: Arden. Reads Apple Mail, Calendar, Notes and iMessage: Sentient OS.',
      'Mac App Store and your own AI client: LocalMCP. Select text in any app and press a hotkey: Kerlig.',
      'An Intel Mac: Kerlig or Enconvo, whose makers list Intel. A manager with a team of agents on open models: Local by Base Compute.',
      'The model in the download: Zeno. Shell undo and a plain-text log, as its maker describes them: Grux AI.',
      'Plain chat windows are a different job: see the [Mac chat apps list](/power-local-llm/best-local-llm-apps-mac).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac assistants are picked by chip, macOS version, how they start and how they install, with platforms, price and licence read from each app’s directory record.',
    plain: 'A personal assistant reads your mail, notes, files or apps and does tasks for you, which a plain chat window does not. “Local” means the app can use a model that runs on your own Mac, and many also offer hosted models, so check the Runs column. The chip and macOS limits come from the makers’ own pages, not from PromptQuorum tests.',
    items: [
      'Free and open source on Apple silicon: {app:arden}. Apple Mail, Calendar and Notes on macOS 15.4 or later: {app:sentient-os}.',
      'Mac App Store and your own AI client: {app:localmcp}. A global hotkey in any app: {app:kerlig}.',
      'An Intel Mac: {app:kerlig} or {app:enconvo}. A manager with agents on open models: {app:local-by-base-compute}.',
      'The model in the download: {app:zeno}. Shell undo and a plain-text log, as its maker describes them: {app:grux-ai}.',
      'Plain chat windows and agents that drive the screen are different jobs: see the [Mac chat apps list](/power-local-llm/best-local-llm-apps-mac) and the [computer-use agents list](/power-local-llm/best-local-computer-use-agents).',
    ],
  },
  which: {
    title: 'Which Assistant for Which Situation on a Mac',
    text: '**Check your Mac’s chip and macOS version first, then choose by how you want the assistant to start and which Apple apps it should read.** Each line below names the app to try first. The same question for other devices is answered in the lists for [Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows), [iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone) and [Android](/power-local-llm/best-local-ai-personal-assistants-for-android), and the [parent list](/power-local-llm/best-local-ai-personal-assistants) covers every device.',
    items: [
      '**A free, open-source assistant that opens over any app on an Apple silicon Mac:** {app:arden}. **An Intel Mac:** {app:kerlig} or {app:enconvo}.',
      '**An assistant that reads Apple Mail, Calendar and Notes:** {app:sentient-os} on macOS 15.4 or later. **Your own AI client with access to those apps:** {app:localmcp}.',
      '**Install from the Mac App Store:** {app:localmcp}. **Install with Homebrew:** {app:sentient-os} or {app:grux-ai}.',
      '**Several coding agents that should share one memory on an Apple silicon Mac:** {app:akatheon}.',
      '**Select text in any app and press a hotkey:** {app:kerlig}. **Skills that start from a hotkey or a schedule:** {app:enconvo}.',
      '**Everything in one download, model included:** {app:zeno}. **A manager with a team of agents on open models:** {app:local-by-base-compute}.',
      '**Shell undo and a plain-text log, as its maker describes them:** {app:grux-ai}. **Agents that work alone for hours or drive your screen:** see the [agents list](/power-local-llm/best-local-ai-agents) and the [computer-use agents list](/power-local-llm/best-local-computer-use-agents).',
    ],
  },
  picks: [
    {
      slug: 'arden',
      role: 'Free Open-Source Assistant That Opens Over Any Mac App',
      bestFor: 'Apple silicon, hotkey over any app',
      why: '**Arden is a free, Apache-2.0 assistant for Apple silicon Macs that keeps working on your goals between conversations and watches your inbox and calendar.** Its [README](https://github.com/arden-hq/arden) says the ⌥⌘ hotkey opens its Aside panel over any app, that memory is kept in a local Markdown wiki, and that models can come from a ChatGPT sign-in, API keys, local llama.cpp or any OpenAI-compatible endpoint.',
      skip: 'Skip it if you have an Intel Mac, because the [README](https://github.com/arden-hq/arden) says the desktop download is for Apple silicon only. A hosted model receives the text you send it, so check the Runs column and your model setting, and look at what you let its background tasks reach.',
    },
    {
      slug: 'sentient-os',
      role: 'Mac-Native Assistant for Apple Mail, Calendar and Notes',
      bestFor: 'Apple Mail, Calendar, Notes',
      why: '**Sentient OS is an open-source assistant that reads the Apple Mail, Calendar, Notes, iMessage and WhatsApp data and the files you enable, and drafts replies from them.** Its [README](https://github.com/Sentient-OS-Labs/sentient-os) says it runs in the menu bar, opens from the notch or the right Command key, needs an Apple silicon Mac on macOS 15.4 or later, and installs from the GitHub releases page or with Homebrew.',
      skip: 'Skip it if you do not want a tool that reads message databases or acts without confirming each step: the [README](https://github.com/Sentient-OS-Labs/sentient-os) says reading Messages, WhatsApp, Notes and Mail needs Full Disk Access and that, once you hand off a task, the app takes the needed steps without confirming each click. It also lists cloud services for some features, such as summaries and voice dictation, so check them before you connect private messages.',
    },
    {
      slug: 'localmcp',
      role: 'Mac App Store Bridge Between Your Apple Apps and Your AI Client',
      bestFor: 'Mac App Store, your own AI client',
      why: '**LocalMCP is a Mac App Store app that starts a local MCP server so a compatible AI client can search your Mail, Calendar, Contacts, Reminders and Notes, limited to the sources you approve.** [The maker’s page](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp) says it needs macOS 15 or later, is a one-time purchase, offers custom Shortcuts that are off by default, and uses Apple’s local language model for its text tools on macOS 26 with Apple Intelligence turned on.',
      skip: 'Skip it if you want an assistant you can talk to straight away, because LocalMCP needs an MCP client such as Claude Code or a local client. [The maker’s page](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp) says shared content goes to the connected client, so a cloud-based client may process it further; use a local client and a local model if the data should stay on your Mac.',
    },
    {
      slug: 'kerlig',
      role: 'Hotkey Writing and Chat Helper in Any Mac App',
      bestFor: 'Select text, press a hotkey',
      why: '**Kerlig is a paid Mac app that works inside other apps: you select text, press a global hotkey, choose an action and paste the result back.** [The maker’s site](https://kerlig.com) lists macOS 12 or later on Apple silicon and Intel, Apple Foundation Models, Ollama and LM Studio as local options next to your own API keys, an Agentic Mode with built-in read-only tools and MCP server support, and a one-time payment.',
      skip: 'Skip it if you want a free or open-source app or an assistant that runs tasks on its own: [the site](https://kerlig.com) presents Kerlig as a writing app, says Agentic Mode needs a model that supports tool calling and that you need an API key or a local model. It also says messages go directly to the AI provider you choose and that reading window content needs macOS Accessibility permission.',
    },
    {
      slug: 'enconvo',
      role: 'Native Mac App With an Intel Build and Local MLX Models',
      bestFor: 'Intel Macs, MLX models',
      why: '**Enconvo is a native Mac app that the maker describes as an AI assistant and agent for Mac, Windows and Linux.** [The maker’s site](https://enconvo.com) lists macOS 14 or later with an Apple silicon build and an Intel version, a DMG install, local models through Ollama, LM Studio or MLX, and skills and workflows that start from a hotkey or a schedule.',
      skip: 'Skip it if you want open-source code or no account: [the site](https://enconvo.com) says the desktop app is closed source, that you sign in with a free account to download it, and that cloud models, web search and remote MCP servers need an internet connection. The free plan has usage limits.',
    },
    {
      slug: 'local-by-base-compute',
      role: 'Manager and Team of Agents on Open Models for Apple Silicon',
      bestFor: 'Agents on open models, Mail connector',
      why: '**Local by Base Compute is a desktop app with a manager and a team of agents for meetings, calendar, research, slides, email and engineering that run open models on your own computer.** [The maker’s page](https://www.basecompute.co/local) lists Macs with Apple silicon on macOS 14 or newer, suggests a model that fits your chip and memory, lets you set each connector, Mail included, to Read, Act, Always, Ask or Never, and says that after the app and a model are downloaded everything runs offline.',
      skip: 'Skip it if you need to know the licence or the price first: [the maker’s page](https://www.basecompute.co/local) states neither for the app itself. The same page says web search runs through Tavily, so search queries leave your Mac when you use it, and that you need a connection to download a model.',
    },
    {
      slug: 'zeno',
      role: 'One Download With the Model Included',
      bestFor: 'Bundled model, 16 GB or more',
      why: '**Zeno is a free Mac download that bundles its own model and, according to the maker, edits documents and runs recurring tasks on your computer.** [The maker’s page](https://icosa.co/zeno) says it needs an Apple silicon Mac with 16 GB or more of memory, is a single download of about 33 GB with no sign-up, and keeps working with Wi-Fi turned off.',
      skip: 'Skip it if you have an Intel Mac, less memory or little free disk space, or if you want to read the code: the page lists Apple silicon with 16 GB or more and a download of about 33 GB, and it states no licence or macOS version. Treat the offline statement as the maker’s own and try one task with the network off before you rely on it.',
    },
    {
      slug: 'grux-ai',
      role: 'Free Mac Agent With Shell Undo and a Plain-Text Log',
      bestFor: 'Undo and an audit log',
      why: '**Grux AI is a free, MIT-licensed agent for Apple silicon Macs whose shell commands can be undone: the maker says snapshots are taken before commands run and every command is written to a plain-text log.** [The maker’s site](https://gruxai.com) and [README](https://github.com/dotcomjack/grux) list macOS 14 or later, a signed and notarized DMG or a Homebrew cask, and chat through Ollama without a key or through your own Anthropic or OpenAI-compatible key.',
      skip: 'Skip it if you want no cloud keys at all: the [README](https://github.com/dotcomjack/grux) says its Focus log sends screenshots of your display to Anthropic every few seconds and needs an Anthropic API key, and that its agents need a Claude sign-in and its research feature a web search key. Intel Macs are not supported.',
    },
    {
      slug: 'akatheon',
      role: 'Shared Memory for Coding Agents on Apple Silicon',
      bestFor: 'One memory for coding agents',
      why: '**Akatheon gives Claude Code, Codex, Cursor and other agents one memory kept in files on your computer, and its Mac app adds notes, to-dos and agents that run on a schedule.** The app’s chat can use a local model through Ollama or LM Studio, or your own OpenRouter key. It is paid: $1 for the first week, then a Pro plan.',
      skip: 'Skip it if you use an Intel Mac, since the maker’s [download page](https://www.akatheon.com/download) says it cannot run it, or if you want a free or open-source app. The Mac app needs macOS 15 or later.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Start Method and What the App Can Read',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: Arden, Sentient OS, Local by Base Compute, Zeno, Grux AI and Akatheon list Apple silicon, Sentient OS needs macOS 15.4 or later, LocalMCP needs macOS 15, and only Kerlig and Enconvo mention Intel.',
      '**Decide how you want to start it.** Arden opens with a hotkey, Kerlig works from a global hotkey in any app, Sentient OS runs in the menu bar and opens from the notch or the right Command key, and Enconvo starts skills from a hotkey or a schedule; check that a key does not clash with a shortcut you already use.',
      '**Check how it installs.** LocalMCP comes from the Mac App Store; the others state a direct download, a DMG, a GitHub release or a Homebrew cask, so open the maker’s page linked in each pick and install only from there.',
      '**Look at what it can read and which macOS permissions it asks for.** Sentient OS says Full Disk Access is needed for Messages, Mail and Notes data and Kerlig says Accessibility permission is needed to read window content; grant only what the job needs and start with one mailbox or folder.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model; Kerlig, Enconvo, Arden and Grux AI each name local routes such as Ollama, MLX, llama.cpp or Apple Foundation Models.',
      '**Read the update date and plan for disk and memory.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page; Zeno states 16 GB of memory and a download of about 33 GB, and for other picks the model you choose decides.',
    ],
  },
  all: {
    title: '{N} Personal Assistant Apps for Mac in the Directory',
    text: 'This table lists the apps with a PromptQuorum review that are tagged personal assistants and whose record lists Mac under platforms. It still holds agent frameworks, self-hosted servers and apps with several platforms, so use the Platforms, Runs and Best-for columns, and apps whose main job is meeting notes, dictation, notebooks or screen tracking are left out. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads or connects carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the chip, macOS version and install route they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well an assistant finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review, and assistants built into macOS are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”. Picks are chosen for the Mac and are not a filtered copy of the parent list.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a chat window as an assistant.** A chat app answers questions, while an assistant also reads your mail, notes or files and acts on them; plain chat apps are covered in the [Mac chat apps list](/power-local-llm/best-local-llm-apps-mac).',
      '**Installing an Apple silicon app on an Intel Mac.** The [Arden README](https://github.com/arden-hq/arden), the [Grux README](https://github.com/dotcomjack/grux) and [Zeno’s page](https://icosa.co/zeno) name Apple silicon, so check your chip under About This Mac first.',
      '**Granting Full Disk Access, Accessibility or Automation without reading the prompt.** These permissions let an app read message databases, window content or other apps, so allow only what the job needs and install only from the maker’s own page or a Homebrew entry you trust.',
      '**Letting an assistant act with no way back.** Apps that run shell commands, send messages or edit files can change things you cannot easily restore; start with one mailbox or folder, keep approvals on, and use undo or log features where a maker describes them. This is general information, not legal advice or a safety guarantee.',
      '**Assuming “local” covers every setting.** Check the Runs column and the model setting: [Kerlig’s site](https://kerlig.com) says messages go directly to the provider you choose, and the [Sentient OS README](https://github.com/Sentient-OS-Labs/sentient-os) lists cloud services for some features.',
      '**Connecting message apps without thinking of the other people in them.** iMessage and WhatsApp threads hold other people’s words, and rules on processing them differ by country, so connect them only if you are comfortable with that. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI personal assistant for Mac?', a: 'It depends on your Mac and what the assistant should read. Arden is the free open-source pick for Apple silicon Macs, Sentient OS reads Apple Mail, Calendar and Notes, LocalMCP is the Mac App Store bridge for your own AI client, and Kerlig works from a hotkey in any app. The picks above give the reason for each.' },
      { q: 'Which of these assistants work on an Intel Mac?', a: 'Only two of the nine picks mention Intel. [Kerlig’s site](https://kerlig.com) lists macOS 12 or later on Apple silicon and Intel, and [Enconvo’s site](https://enconvo.com) offers an Intel version next to the Apple silicon build. Arden, Sentient OS, Local by Base Compute, Zeno, Grux AI and Akatheon name Apple silicon, so check each maker’s page for your Mac.' },
      { q: 'Which assistants can read Apple Mail, Calendar and Notes?', a: 'Sentient OS reads Apple Mail, Calendar and Notes, and LocalMCP gives a compatible AI client search access to Mail, Calendar, Contacts, Reminders and Notes; Local by Base Compute lists a Mail connector. The table also lists {app:keeploop}, a menu-bar app that gives AI apps you connect access to Mail, Calendar, Messages and Notes, but its [site](https://keeploop.app) names cloud AI apps and does not say whether local models work.' },
      { q: 'Does a Mac not already have a built-in assistant?', a: 'It does: Apple’s [Mac guide](https://support.apple.com/guide/mac-help/find-info-and-get-things-done-mchl6b029310/mac) describes Siri as a way to find information and get things done on a Mac. This list covers separate apps, which their makers describe with extras such as a choice of models, hotkeys in any app or access to your own files; PromptQuorum did not compare them with the built-in feature.' },
      { q: 'Which of these Mac assistants are free?', a: 'Arden, Grux AI and Zeno are listed as free, Enconvo has a free plan next to paid licences, and Kerlig and LocalMCP are one-time purchases according to their makers. The makers of Sentient OS and Local by Base Compute describe a free offer for early users or state no price, so check the Price column and each review before you rely on a price. Akatheon is paid, with a $1 first week.' },
      { q: 'Can these assistants run a model on the Mac itself, and do they need the internet?', a: 'Several name local routes: Kerlig lists Apple Foundation Models, Ollama and LM Studio, Enconvo Ollama, LM Studio and MLX, Arden local llama.cpp, Grux AI Ollama, and Zeno bundles its model. Local models are usually downloaded once, so you need a connection first; the makers of Local by Base Compute and Zeno say the app keeps working offline afterwards, while web search, cloud models and remote MCP servers need the internet.' },
      { q: 'How do these Mac assistants install, and which permissions do they ask for?', a: 'LocalMCP is the one whose maker lists the Mac App Store; the others state a direct download, a DMG, a GitHub release or a Homebrew cask. The makers name Full Disk Access (Sentient OS), Accessibility (Kerlig) and Automation permissions for notes and messages (LocalMCP), so read each prompt and install only from the maker’s own page.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Apple’s Mac guide to Siri](https://support.apple.com/guide/mac-help/find-info-and-get-things-done-mchl6b029310/mac): the built-in assistant mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the parent list with picks for every device.',
      '[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows), [for iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone) and [for Android](/power-local-llm/best-local-ai-personal-assistants-for-android): the sibling lists for the other devices.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): plain chat apps for a Mac; this page is for assistants that act on your own data.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents) and [Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac): agents that work alone for hours.',
      '[Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents): agents that drive your screen.',
      '[Best Local MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac): the neighbour list for the job LocalMCP does.',
      '[Best Mac for Local AI](/power-local-llm/best-mac-for-local-ai-2026): which Mac to buy for running models.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Personal assistants', 'macOS', 'Local AI'],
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
  slug: 'best-local-ai-personal-assistants-for-mac',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-personal-assistants',
  roundup: { cats: ['personal-assistants'], plat: 'mac', exclude: ['ai-notebook', 'anarlog', 'backglance', 'better-vault', 'dayflow', 'freestyle', 'humla', 'joebro', 'loyal-ai', 'meetily', 'memmy-agent', 'open-notebook', 'perfect-memory', 'second-me', 'selene', 'siyuan', 'super-agent-party', 'timesheetme'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
