import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-personal-assistants-for-iphone/de'
import { copy as fr } from './best-local-ai-personal-assistants-for-iphone/fr'
import { copy as ja } from './best-local-ai-personal-assistants-for-iphone/ja'
import { copy as zh } from './best-local-ai-personal-assistants-for-iphone/zh'
import { copy as es } from './best-local-ai-personal-assistants-for-iphone/es'
import { copy as pt } from './best-local-ai-personal-assistants-for-iphone/pt'
import { copy as ar } from './best-local-ai-personal-assistants-for-iphone/ar'
import { copy as ko } from './best-local-ai-personal-assistants-for-iphone/ko'

// Sub-list (wave 2): personal assistants on iPhone. Question answered: "which local AI personal assistant app should I install on an iPhone?"
// Parent: best-local-ai-personal-assistants. Siblings: -for-android, -for-mac, -for-windows. Neighbours: best-local-ai-agents, best-local-computer-use-agents,
// best-offline-dictation-apps-for-iphone, best-local-ai-apps-for-ipad, best-local-llm-apps-iphone (plain chat; this page is about assistants that act for you).
// Picks checked on the App Store listing, TestFlight route, README or maker page (2026-12-26): a pick must have an iPhone app the maker describes, App Store or TestFlight.
// Checked and NOT picked (reasons are in the FAQ): ownai (README says App Store but does not say where the agent runs; roadmap still lists mobile apps), rowboat (iPhone app is a Spaces-only client),
// inbox-zero (email assistant, narrower job), raycast (launcher), siyuan (notes workspace), joebro (Mac coding-agent workspace; iPhone app lives in a separate repo).
// Table excludes: on-device-ai-translator (iPhone translation app, not an assistant that acts for you).
export const en: ListCopy = {
  title: 'Best Local AI Personal Assistants for iPhone: 8 Picks for Tasks and Messages on a Phone',
  seoTitle: 'Best Local AI Personal Assistants for iPhone: 8 Picks',
  metaDescription: 'Eight local AI assistant apps for iPhone: Skales, Home Assistant Assist, MindRoom, OpenBot and more. Install route, licence and where the model runs.',
  twitterDescription: 'Which local AI personal assistant should you install on an iPhone? Eight apps by install route, licence and where the model runs, from the app records.',
  intro: 'Eight apps cover the main ways to get a local AI personal assistant on an iPhone: {app:skales}, {app:home-assistant-assist}, {app:mindroom}, {app:openbot}, {app:nekoni}, {app:cowagent}, {app:pibot} and {app:linger}. This list is about assistants that act for you, such as running reminders, working with files or controlling your home, and not about plain chat windows; for those see the [iPhone chat apps list](/power-local-llm/best-local-llm-apps-iphone). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed apps that list iOS.',
  audience: 'People who want an assistant on an iPhone that handles tasks, reminders, files or their home, and who prefer one they can point at a model they run themselves',
  readTime: '8 min read',
  primaryTerm: 'local ai personal assistants for iphone',
  targetKeywords: ['local ai assistant iphone', 'personal ai assistant iphone app', 'ai agent iphone', 'open source ai assistant iphone', 'self-hosted ai assistant iphone', 'ai assistant iphone that runs locally', 'home assistant iphone voice assistant', 'ollama iphone assistant'],
  leadAnswerBlock: '**Install Skales for an App Store agent that works on its own and can pair with a desktop, or Home Assistant Assist to control your home. Pick MindRoom, OpenBot or Nekoni to reach agents that run on your own computer.**',
  quickAnswer: {
    question: 'What is the best local AI personal assistant for iPhone?',
    answer: 'It depends on where you want the assistant to run. Skales works on its own on the phone and can pair with a desktop, CowAgent can run an agent on the phone or connect to a computer, and MindRoom, OpenBot, Nekoni, PiBot and Linger are the iPhone end of agents on your own computer.',
    bullets: [
      'An App Store app that works on its own and can pair with a desktop: Skales (free for private use).',
      'Voice control of a smart home: Home Assistant Assist, which needs a Home Assistant server.',
      'Reach agents on your own computer: MindRoom (Apache-2.0), Nekoni (MIT) or OpenBot (PolyForm Noncommercial).',
      'TestFlight betas: CowAgent (MIT, freemium), PiBot (Apache-2.0) or Linger.',
      'Plain chat with a model on the phone is a different job: see the [iPhone chat apps list](/power-local-llm/best-local-llm-apps-iphone).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI personal assistants for iPhone are picked by where they run, on the phone or on a computer you reach from it, with price, platforms and licence read from each app’s directory record.',
    plain: 'A personal assistant does tasks for you, such as reminders, files or controlling your home, which a plain chat window does not. “Local” here means you can point the app at a model on your own computer or server, and in one case on the phone. Most picks need an agent or host running on a computer, and three are TestFlight betas.',
    items: [
      'Works on its own from the App Store: {app:skales}, which can also pair with a desktop.',
      'Smart-home voice assistant: {app:home-assistant-assist}, which needs a Home Assistant server.',
      'iPhone end of agents on your own computer: {app:mindroom}, {app:openbot} and {app:nekoni}, all App Store apps.',
      'TestFlight betas: {app:cowagent}, {app:pibot} and {app:linger}.',
      'Plain chat apps and dictation keyboards are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Pick by Where the Assistant Runs, Then by Install Route and Licence',
    text: '**Pick by where you want the assistant to run first, then by install route, licence and what it may reach on your iPhone.** Each line names the app to try first; the [main personal assistants list](/power-local-llm/best-local-ai-personal-assistants) covers computers and other phones.',
    items: [
      '**You want an App Store app that works on its own and can also pair with a desktop:** {app:skales}.',
      '**You run a smart home:** {app:home-assistant-assist}, which needs a Home Assistant server.',
      '**You want to message agents that run on your own computer:** {app:mindroom}, {app:openbot} for a team of agents if your use is noncommercial, or {app:nekoni} for a model on your own Ollama.',
      '**You accept a TestFlight beta:** {app:cowagent}, which can run an agent on the phone, or {app:pibot} and {app:linger}, which work with your computer.',
      '**You use an Android phone, a Mac or a Windows PC instead:** see the lists for [Android](/power-local-llm/best-local-ai-personal-assistants-for-android), [Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac) and [Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows).',
      '**You want chat, dictation or agents that work alone:** the [iPhone chat apps list](/power-local-llm/best-local-llm-apps-iphone), the [iPhone dictation list](/power-local-llm/best-offline-dictation-apps-for-iphone), the [local AI agents list](/power-local-llm/best-local-ai-agents) and the [computer use agents list](/power-local-llm/best-local-computer-use-agents) cover those jobs.',
      '**You also use an iPad, or want the background on local AI on an iPhone:** see the [iPad apps list](/power-local-llm/best-local-ai-apps-for-ipad) and the [local AI on iPhone guide](/power-local-llm/local-ai-on-iphone-guide).',
    ],
  },
  picks: [
    {
      slug: 'skales',
      role: 'Standalone iPhone Agent That Can Pair With a Desktop',
      bestFor: 'Works alone or paired',
      why: '**Skales is an iPhone app that works on its own, plans multi-step jobs with tools for reminders, calendar events and files, and can pair with the free Skales desktop app.** [The App Store listing](https://apps.apple.com/us/app/skales/id6763328966) says it requires iOS 15.1 or later and that every action that touches the outside world asks first, and that Skales Local (beta) downloads a model once and answers directly on the phone.',
      skip: 'Skip it if you want open-source code: [the maker’s site](https://skales.app) calls the software proprietary, free for private use, education and businesses of up to two people. The listing says permission levels run from off and read only to drafts and acting with your approval, marks the on-device model as a beta, and says there is no native Shortcuts action yet.',
    },
    {
      slug: 'home-assistant-assist',
      role: 'Voice Assistant for Your Smart Home',
      bestFor: 'Controlling a Home Assistant home',
      why: '**Home Assistant Assist lets you talk or type to your home from an iPhone: you open Assist from the Home Assistant Companion app, or from a Shortcuts action, back tap, the Action button or a Lock Screen widget.** [Home Assistant’s Apple docs](https://www.home-assistant.io/voice_control/apple/) describe these routes, its [voice docs](https://www.home-assistant.io/voice_control/) say Assist can run on your own hardware and can add conversation agents through integrations such as Ollama, and the [Companion app docs](https://companion.home-assistant.io/docs/getting_started/) list iOS 16.4 or later.',
      skip: 'Skip it if you do not run Home Assistant: the Companion app connects to a Home Assistant server, so you need one first. The Apple docs say wake word is not natively supported, name a Voice Control phrase that runs the shortcut as the closest option, and say that may not be as fast as Siri or a hardware button.',
    },
    {
      slug: 'mindroom',
      role: 'Chat App for Agents That Run on Your Own Computer',
      bestFor: 'Agents on your computer, chat from the phone',
      why: '**MindRoom has an iPhone chat client for AI agents, built on Matrix, where connected agents can schedule follow-ups and recurring checks and use configured tools for research, code, email and smart-home tasks.** [The App Store listing](https://apps.apple.com/us/app/mindroom-ai/id6760272172) calls it an open-source Matrix client and requires iOS 16.4 or later, and [the maker’s site](https://app.mindroom.chat/) says you can choose a local or cloud model per agent and names Apache 2.0 as the licence.',
      skip: 'Skip it if you want an app that works alone: the listing says the agent features depend on a MindRoom runtime you connect to, and that agents, models, tools and retention depend on the services you connect. The listing names the hosted service at mindroom.chat as one option, while the maker’s site says hosted MindRoom is not accepting new customers, so check which applies before you rely on it.',
    },
    {
      slug: 'openbot',
      role: 'Phone Companion for a Team of Agents on Your Computer',
      bestFor: 'Agent teams, noncommercial use',
      why: '**OpenBot brings a team of AI agents, each with its own role, instructions and workspace, to the iPhone and pairs with your OpenBot workspace.** [The App Store listing](https://apps.apple.com/us/app/openbot-run/id6807024266) requires iOS 16.4 or later, says agents run through your connected OpenBot host, and its version notes mention Gmail, Google Calendar and deadline tracking.',
      skip: 'Skip it for commercial use: the [repository](https://github.com/openbot-hub/openbot) names PolyForm Noncommercial 1.0.0 as the licence, which covers noncommercial use only. The listing says a compatible provider account or subscription may be required, and the app needs that host, so it does not work on its own.',
    },
    {
      slug: 'nekoni',
      role: 'iPhone Client for a Private Agent on Your Own Computer',
      bestFor: 'Ollama on your own computer',
      why: '**Nekoni is a free iPhone app that chats with an agent running on your own computer, which can search the PDF, text and markdown files you upload and run saved prompt templates called Skills on demand or on a schedule.** [The App Store listing](https://apps.apple.com/us/app/nekoni/id6760954228) requires iOS 15.1 or later and says the app needs the agent software running on a computer you control, and the [README](https://github.com/nekonihq/nekoni) names the MIT licence and macOS or Linux, with Windows through WSL2.',
      skip: 'Skip it if you want an app that works alone: the model runs on your computer through Ollama, and the README says the phone connects over a direct WebRTC channel that a public signalling server only sets up. The README’s install command downloads and runs a script, so read the script before you run it.',
    },
    {
      slug: 'cowagent',
      role: 'Public-Beta Agent for the iPhone or a Paired Computer',
      bestFor: 'Chat-app channels, TestFlight beta',
      why: '**CowAgent is an MIT-licensed personal agent with memory, tools and chat-app channels, and its public-beta iPhone app can run an agent on the phone or connect to CowAgent on your computer or server.** [The download page](https://cowagent.ai/download/) lists iOS 15.1 or later, installed through TestFlight, and the [README](https://github.com/zhayujie/CowAgent) lists Telegram, Slack, Discord, WeChat and other channels.',
      skip: 'Skip it if you want an App Store app: the download page calls the mobile app a public beta and says store listings are still rolling out. The README says the agent has access to your local operating system, so deploy it only in trusted environments, and that agent mode uses substantially more tokens than regular chat.',
    },
    {
      slug: 'pibot',
      role: 'Phone Remote for a Team of Bots on Your Computer',
      bestFor: 'TestFlight beta, desktop pairing',
      why: '**PiBot is a free, open-source desktop app where named AI Bots work on your computer, and its iPhone version, in public testing through TestFlight, pairs with the desktop app or directly with a Linux host.** [The maker’s download page](https://pibot.space/download) describes the TestFlight route and the pairing, [the site](https://pibot.space) lists a local model through Ollama among its options, and the [README](https://github.com/pibotspace/PiBot) names the Apache License 2.0.',
      skip: 'Skip it if you want an App Store app or an assistant that lives on the phone: the iPhone version is a TestFlight beta, and the Bots work on your computer or host. The download page states no iOS version requirement.',
    },
    {
      slug: 'linger',
      role: 'iPhone Companion for the Linger Agent on Your Computer',
      bestFor: 'Lock Screen approvals, TestFlight beta',
      why: '**Linger Mobile connects to the Linger agent on your computer, so you can approve or deny agent actions from the iPhone Lock Screen, talk in live voice calls and record meetings that sync to your library.** [Linger’s README](https://github.com/simplexai-labs/linger) lists iOS as a beta you join through TestFlight and says the app connects directly to Linger on your computer, with an end-to-end encrypted relay or Tailscale as the fallback when you are off Wi-Fi.',
      skip: 'Skip it if you want an app that works alone or an App Store release: the README describes the iPhone app as a TestFlight beta, and the functions it lists work through a connection to Linger on your computer. The README says Linger Mobile needs Linger Desktop on that computer.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts in the table come from the directory records.',
  },
  how: {
    title: 'Choose by Where It Runs, What It Can Reach and How You Install It',
    items: [
      '**Decide where the assistant runs.** Skales works on its own on the phone, CowAgent can run an agent on the phone or connect to a computer, and MindRoom, OpenBot, Nekoni, PiBot, Linger and Home Assistant Assist need a computer, host or server you run.',
      '**Decide where the model runs.** Skales’ App Store listing describes a model that answers on the phone, as a beta; the other picks, as far as their makers describe it, use a provider’s model or one on a computer you control. The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model.',
      '**Check what it can reach.** An assistant that works with files, a calendar, reminders, email or your home holds access to them, so read each app’s permission and approval settings, and the iPhone permissions you grant, before you allow access.',
      '**Choose the install route.** Skales, MindRoom, OpenBot and Nekoni have App Store listings and the Home Assistant Companion app is on the App Store too; CowAgent, PiBot and Linger are TestFlight betas, so install Apple’s TestFlight first and join only through the maker’s own link.',
      '**Check your iOS version and the update date.** The minimums the makers state range from iOS 15.1 for Skales, Nekoni and CowAgent to iOS 16.4 for the Home Assistant Companion app, MindRoom and OpenBot, and an app with no update for more than three months carries a warning in the table.',
    ],
  },
  all: {
    title: 'All {N} Personal Assistant Apps That List iOS',
    text: 'This table lists every reviewed app tagged personal assistants whose record lists iOS as a platform, except a translation app that is not an assistant. It fills itself from the directory records, so new apps appear without a manual edit, and platform and licence come from those records, not from PromptQuorum tests. Many rows are companions of a computer or server, or a launcher, notes tool or email app, so read the Runs column and the review before you install.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and this page reads them from there. A licence named here covers the app itself; models carry their own licences.',
      'The picks follow each maker’s App Store listing, website, README or download page. PromptQuorum did not install, run or benchmark these apps for this list, so it makes no claim about how well an assistant finishes tasks, its speed or its battery use.',
      'A pick has its own PromptQuorum review and, according to its maker, an iPhone app you can install from the App Store or TestFlight. Apps that only list iOS in a record are not picks unless the maker describes an iPhone app, and plain chat apps and dictation keyboards are covered by their own lists.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a chat app as an assistant.** A chat app answers questions, while an assistant also works with files, accounts or other apps; for plain chat with a model on the phone see the [iPhone chat apps list](/power-local-llm/best-local-llm-apps-iphone).',
      '**Giving an assistant broad access on day one.** Start with one folder, one chat channel or one device and keep approval prompts on until you trust the results; Skales, for example, lets you set each tool from off and read only to drafts and acting with your approval. This is general information, not security advice.',
      '**Assuming “local” means the model runs on the phone.** [Nekoni’s App Store listing](https://apps.apple.com/us/app/nekoni/id6760954228) says the app needs the agent software running on a computer you control, and [OpenBot’s listing](https://apps.apple.com/us/app/openbot-run/id6807024266) says agents run through your connected host. Check the Runs column and the model setting, because a hosted model receives the text you send it.',
      '**Leaving a server you host open to the internet.** MindRoom, OpenBot, Nekoni, PiBot, Linger and Home Assistant need a computer or server you run; read each maker’s security notes before you make it reachable from outside your home network.',
      '**Joining a TestFlight beta from an unofficial link.** Install Apple’s TestFlight app and join only through the link on the maker’s own page, as [PiBot’s download page](https://pibot.space/download) and [CowAgent’s download page](https://cowagent.ai/download/) describe for their betas; a beta can change between builds.',
      '**Ignoring the beta label and the update date.** [CowAgent’s download page](https://cowagent.ai/download/) calls its mobile app a public beta, [PiBot’s download page](https://pibot.space/download) calls its iPhone version public testing, and an app with no update for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI personal assistant for iPhone?', a: 'For an App Store agent that works on its own and can pair with a desktop, Skales; for a smart home, Home Assistant Assist; for the iPhone end of agents on your own computer, MindRoom, OpenBot or Nekoni. The right pick depends on where you want the assistant and the model to run.' },
      { q: 'What is the difference between an assistant and a chat app on iPhone?', a: 'A chat app answers questions in a window. An assistant also works with files, reminders, email accounts or your home, so it holds access to them. If you only want to talk to a model, use the [iPhone chat apps list](/power-local-llm/best-local-llm-apps-iphone).' },
      { q: 'Can an iPhone run the model itself?', a: 'For these assistants it usually does not: the Skales listing describes Skales Local (beta), which downloads a model once and answers on the phone, while the other picks run the agent or the model on a computer, a host or a provider. PromptQuorum did not measure speed or battery use for any of them.' },
      { q: 'Which of these assistants can use a model on my own computer?', a: 'Nekoni’s listing says you chat with your local Ollama model on a computer you control. MindRoom lets you choose a local model per agent, PiBot lists a local model through Ollama, and Home Assistant can add Ollama as a conversation agent. Skales lists Ollama and LM Studio on its site.' },
      { q: 'Which of these assistants are free?', a: 'Skales, Home Assistant Assist, MindRoom, Nekoni, PiBot and Linger are listed as free, with Skales free for private use under a proprietary licence, and OpenBot and CowAgent are listed as freemium. Hosted models and provider subscriptions are billed by the provider you choose, so check each review for limits.' },
      { q: 'Which of these can I install from the App Store?', a: 'According to their makers, Skales, MindRoom, OpenBot and Nekoni have App Store listings, and the Home Assistant Companion app is the iPhone app behind Assist. CowAgent, PiBot and Linger are TestFlight betas, installed by joining the test through the link on the maker’s page or README, and CowAgent’s download page says store listings are still rolling out.' },
      { q: 'Do these assistants work with Siri or Shortcuts?', a: 'Home Assistant’s Apple docs describe an “Assist in app” action for the Shortcuts app and triggers such as back tap, the Action button and a Lock Screen widget, and say shortcuts triggered via Siri use Siri’s language. The Skales listing says it has no native Shortcuts action yet. Check each listing before you install, because the makers’ pages differ.' },
      { q: 'Which iPhone apps in the table are not picks, and why?', a: '{app:ownai} has an iPhone app on the App Store according to its README, which does not say where the agent runs and still lists mobile apps on its roadmap, and {app:rowboat} has an iPhone app that its README calls a Spaces-only mobile client. {app:inbox-zero} is an email assistant with an iPhone app, a narrower job than the picks. {app:raycast}, {app:siyuan} and {app:joebro} list iOS but are a launcher, a notes workspace and a Mac workspace for coding agents.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official App Store listing, website, README, download page or release notes, linked in its pick above and in its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the main list for computers and phones; this page is for iPhone only.',
      '[Best Local AI Personal Assistants for Android](/power-local-llm/best-local-ai-personal-assistants-for-android): the same job on an Android phone.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac): the same job on a Mac.',
      '[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows): the same job on a Windows PC.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): agents that work on their own for hours, a different job from an assistant you message.',
      '[Best Local Computer Use Agents](/power-local-llm/best-local-computer-use-agents): agents that operate a screen, keyboard and mouse.',
      '[Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone): typing by voice on an iPhone.',
      '[Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone): local chat apps for iPhone, a different job from an assistant that acts.',
      '[Best Local AI Apps for iPad](/power-local-llm/best-local-ai-apps-for-ipad): local AI apps for the iPad.',
      '[Local AI on iPhone Guide](/power-local-llm/local-ai-on-iphone-guide): what local AI can and cannot do on an iPhone.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Personal assistants', 'Local AI', 'iPhone', 'Self-hosting'],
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
  slug: 'best-local-ai-personal-assistants-for-iphone',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-personal-assistants',
  roundup: { cats: ['personal-assistants'], plat: 'ios', exclude: ['on-device-ai-translator'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
