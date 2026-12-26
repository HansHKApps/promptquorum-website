import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-personal-assistants-for-android/de'
import { copy as fr } from './best-local-ai-personal-assistants-for-android/fr'
import { copy as ja } from './best-local-ai-personal-assistants-for-android/ja'
import { copy as zh } from './best-local-ai-personal-assistants-for-android/zh'
import { copy as es } from './best-local-ai-personal-assistants-for-android/es'
import { copy as pt } from './best-local-ai-personal-assistants-for-android/pt'
import { copy as ar } from './best-local-ai-personal-assistants-for-android/ar'
import { copy as ko } from './best-local-ai-personal-assistants-for-android/ko'

// Sub-list (wave 2): personal assistants on Android. Question answered: "which local AI personal assistant app should I install on an Android phone?"
// Parent: best-local-ai-personal-assistants. Siblings: -for-iphone, -for-mac, -for-windows. Neighbours: best-local-ai-agents, best-local-computer-use-agents,
// best-offline-dictation-apps-for-android, best-local-llm-apps-android (plain chat; this page is about assistants that act for you).
// Picks checked on each maker's own Android page, README, download page or release notes (2026-12-26): a pick must have an Android app the maker describes.
// Checked and NOT picked (reasons are in the FAQ): openbot (companion of a desktop app, noncommercial source licence), ownai (README does not say where the agent runs),
// aori (public beta, quiet warning), picoclaw (quiet warning), linger (beta companion of the desktop app), localghost (nothing on sale yet, Android is the only client),
// nuxiva (Android client of a Linux server), prefy (APK link only), local-ai-mail (email client, not verified on a primary page), siyuan (notes workspace).
// Table excludes: nullclaw (README and site never mention Android or a phone app; the Android entry is a command-line binary), inbox-zero (maker site lists its email app for web, desktop and iPhone only).
export const en: ListCopy = {
  title: 'Best Local AI Personal Assistants for Android: 8 Picks for Tasks and Messages on a Phone',
  seoTitle: 'Best Local AI Personal Assistants for Android: 8 Picks',
  metaDescription: 'Eight local AI assistant apps for Android phones: Jenny, SeekerClaw, Skales, YouCoded and more. Install route, licence and where the model runs.',
  twitterDescription: 'Which local AI personal assistant should you install on an Android phone? Eight apps by install route, licence and where the model runs, from the app records.',
  intro: 'Eight apps cover the main ways to get a local AI personal assistant on an Android phone: {app:jenny}, {app:seekerclaw}, {app:skales}, {app:youcoded}, {app:cowagent}, {app:home-assistant-assist}, {app:mindroom} and {app:pibot}. This list is about assistants that act for you, such as running reminders, working with files or controlling your home, and not about plain chat windows; for those see the [Android chat apps list](/power-local-llm/best-local-llm-apps-android). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed apps that list Android.',
  audience: 'People who want an assistant on an Android phone that handles tasks, reminders, files or their home, and who prefer one they can point at a model they run themselves',
  readTime: '8 min read',
  primaryTerm: 'local ai personal assistants for android',
  targetKeywords: ['local ai assistant android', 'personal ai assistant android app', 'ai agent android', 'open source ai assistant android', 'self-hosted ai assistant android', 'ai assistant android that runs locally', 'home assistant android voice assistant', 'ollama android assistant'],
  leadAnswerBlock: '**Install Jenny for an open-source agent that lives on the phone and can use a model you host, or SeekerClaw for a Google Play install you chat with in Telegram. Pick Home Assistant Assist for your home, or MindRoom to reach an assistant on your own computer.**',
  quickAnswer: {
    question: 'What is the best local AI personal assistant for Android?',
    answer: 'It depends on where you want the assistant to run. Jenny and SeekerClaw run on the phone, Skales and CowAgent can run on the phone or pair with a computer, and MindRoom and PiBot are the phone end of an assistant on your own computer.',
    bullets: [
      'Open source, with a model you host: Jenny (free, AGPL-3.0). Google Play install: SeekerClaw (free, MIT).',
      'A phone app that also pairs with a desktop: Skales (free for private use) or CowAgent (MIT, freemium, public beta).',
      'Your own Claude or ChatGPT plan: YouCoded (free, MIT).',
      'Voice control of a smart home: Home Assistant Assist, which needs a Home Assistant server.',
      'Reach an assistant on your own computer: MindRoom or PiBot (both Apache-2.0).',
      'Plain chat with a model on the phone is a different job: see the [Android chat apps list](/power-local-llm/best-local-llm-apps-android).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI personal assistants for Android are picked by where they run, on the phone or on a computer you reach from it, with price, platforms and licence read from each app’s directory record.',
    plain: 'A personal assistant does tasks for you, such as reminders, files or controlling your home, which a plain chat window does not. “Local” here means you can point the app at a model on your own computer or server, and in one case on the phone. Most picks also offer hosted models, so check the Runs column.',
    items: [
      'Agent on the phone: {app:jenny} (open source, APK from GitHub), {app:seekerclaw} (Google Play) and {app:youcoded} (APK from the maker’s GitHub).',
      'A phone app that can also pair with a computer: {app:skales} and {app:cowagent}, which is a public beta.',
      'Smart-home voice assistant: {app:home-assistant-assist}, which needs a Home Assistant server.',
      'Phone end of an assistant on your own computer: {app:mindroom} and {app:pibot}.',
      'Plain chat apps and dictation keyboards are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Pick by Where the Assistant Runs, Then by Install Route and Licence',
    text: '**Pick by where you want the assistant to run first, then by install route, licence and what it may reach on your phone.** Each line names the app to try first; the [main personal assistants list](/power-local-llm/best-local-ai-personal-assistants) covers computers and other phones.',
    items: [
      '**You want the assistant to live on the phone and use a model you host:** {app:jenny}, which can point at Ollama or LM Studio on your network.',
      '**You want a Google Play install and to talk to it in Telegram or Discord:** {app:seekerclaw}.',
      '**You want an app that works on its own and can also pair with a desktop:** {app:skales}, or {app:cowagent} if you accept a public beta.',
      '**You already pay for Claude or ChatGPT:** {app:youcoded} can run on your own plan.',
      '**You run a smart home, or an assistant on your own computer:** {app:home-assistant-assist} for the home; {app:mindroom} or {app:pibot} for the phone end of an assistant on your computer.',
      '**You use an iPhone, a Mac or a Windows PC instead:** see the lists for [iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone), [Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac) and [Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows).',
      '**You want chat, dictation or agents that work alone:** the [Android chat apps list](/power-local-llm/best-local-llm-apps-android), the [Android dictation list](/power-local-llm/best-offline-dictation-apps-for-android), the [local AI agents list](/power-local-llm/best-local-ai-agents) and the [computer use agents list](/power-local-llm/best-local-computer-use-agents) cover those jobs.',
    ],
  },
  picks: [
    {
      slug: 'jenny',
      role: 'Open-Source Agent on the Phone, With a Model You Host',
      bestFor: 'Open source, own model server',
      why: '**Jenny is a free, open-source agent that lives on your Android phone, keeps its memory as Markdown files on the device and runs reminders and recurring jobs.** [The maker’s site](https://jenny.flagdizero.com) says you bring your own API key or point it at Ollama or LM Studio on your own network, and its [README](https://github.com/flagdizero/jenny-android-ai-agent) names AGPL-3.0 as the licence and Android 8 or newer.',
      skip: 'Skip it if you want a store install: the free build is an APK you sideload from GitHub Releases, and the README says it has no Play Store or F-Droid listing. The site warns that provider keys are stored in plain text in its workspace config and that prompt injection is not solved, and the README says on-device storage is not on-device inference, so the model runs elsewhere. A Google Play app named Jenny also exists, which the maker’s pages describe as a separate subscription build, so this pick covers the free GitHub APK only.',
    },
    {
      slug: 'seekerclaw',
      role: 'Phone Agent You Chat With in Telegram or Discord',
      bestFor: 'Google Play install, Telegram chat',
      why: '**SeekerClaw turns an Android phone into an agent you talk to in Telegram or Discord, with tools for reminders, scheduled briefings, files and web search.** [The maker’s site](https://seekerclaw.xyz) lists these tools, and its [README](https://github.com/sepivip/SeekerClaw) lists Google Play, an APK from GitHub Releases and the Solana dApp Store as install routes, names the MIT licence and says it works on Android 14 or newer.',
      skip: 'Skip it if you want the model on the phone or no crypto features: the README says the model answers from your provider’s servers or your own, and the app includes a Solana wallet whose optional burner wallet can spend within caps you set. The README also calls prompt injection a real risk and asks for a battery-optimization exemption so Android does not stop the app.',
    },
    {
      slug: 'skales',
      role: 'Standalone Phone Agent That Can Pair With a Desktop',
      bestFor: 'Works alone or paired',
      why: '**Skales is a phone app that works on its own, with tools for the calendar, notes, tasks and files, and that can pair with the Skales desktop app by QR code.** [The maker’s mobile page](https://skales.app/mobile) lists Google Play and Android 10 or newer, and says Skales Local runs a model on the phone, so it can answer without a signal.',
      skip: 'Skip it if you want open-source code: [the maker’s site](https://skales.app) calls the software proprietary, free for private use, education and businesses of up to two people. The mobile page says the on-device model needs a reasonably recent phone and that cloud models still need a connection.',
    },
    {
      slug: 'youcoded',
      role: 'Open-Source Assistant That Runs on the Phone Itself',
      bestFor: 'Your own Claude or ChatGPT plan',
      why: '**YouCoded is a free, MIT-licensed assistant whose [README](https://github.com/itsdestin/youcoded) says that on Android it runs on the phone itself.** [The maker’s site](https://youcoded.ai) says you can use your own Claude or ChatGPT subscription, pay-as-you-go models through OpenRouter or free offline models on your own computer, and links the Android download to GitHub Releases.',
      skip: 'Skip it if you want a local model on the phone: the maker’s pages describe offline models only on your own computer, not on Android. The site lists some integrations as early previews and warns that full-auto mode lets the assistant act without asking, and the README says bundled third-party components, including the Android runtime, keep their own licences.',
    },
    {
      slug: 'cowagent',
      role: 'Public-Beta Agent for the Phone or a Paired Computer',
      bestFor: 'Chat-app channels, Android 7',
      why: '**CowAgent is an MIT-licensed personal agent with memory, tools and chat-app channels, and its public-beta mobile app can run an agent on the phone or connect to CowAgent on your computer or server.** [The download page](https://cowagent.ai/download/) lists Android 7.0 or later as an APK installer, and the [README](https://github.com/zhayujie/CowAgent) lists Telegram, Slack, Discord, WeChat and other channels.',
      skip: 'Skip it if you want a finished store app: the download page calls the mobile app a public beta and says store listings are still rolling out. The README says the agent has access to your local operating system, so deploy it only in trusted environments, and that agent mode uses substantially more tokens than regular chat.',
    },
    {
      slug: 'home-assistant-assist',
      role: 'Voice Assistant for Your Smart Home',
      bestFor: 'Controlling a Home Assistant home',
      why: '**Home Assistant Assist lets you talk or type to your home from the Android phone: you set the Home Assistant Companion app as the default assistant and open it with a gesture or a home screen shortcut.** [Home Assistant’s Android docs](https://www.home-assistant.io/voice_control/android/) describe the setup, its [voice docs](https://www.home-assistant.io/voice_control/) say Assist can run on your own hardware and can add conversation agents through integrations such as Ollama, and the [Android app repository](https://github.com/home-assistant/android) names Apache-2.0.',
      skip: 'Skip it if you do not run Home Assistant: the [Companion app docs](https://companion.home-assistant.io/docs/getting_started/) say it connects to a Home Assistant server, so you need one first. The Android docs call wake word detection experimental and say it has a noticeable impact on battery life.',
    },
    {
      slug: 'mindroom',
      role: 'Chat App for Agents That Run on Your Own Computer',
      bestFor: 'Agents on your computer, chat from the phone',
      why: '**MindRoom has its own Android chat app for AI agents that run on your computer, with agents for reminders, a calendar, notes and email triage.** [The maker’s site](https://app.mindroom.chat/) links Google Play, says you start the backend with one command and pair it with the app and that you approve each email draft before it is sent, lets you choose a local or cloud model per agent and names Apache 2.0 as the licence.',
      skip: 'Skip it if you want an app that works alone, because the agents run on your computer or server and the phone is the chat window. The site says hosted MindRoom is not accepting new customers, so you self-host, and that sandboxed code execution is switched on by default only in the hosted version.',
    },
    {
      slug: 'pibot',
      role: 'Phone Remote for a Team of Bots on Your Computer',
      bestFor: 'Approving steps from the phone',
      why: '**PiBot is a free, open-source desktop app where named AI Bots work on your computer, and its Android app lets you start tasks, approve steps and see results from the phone.** [The maker’s site](https://pibot.space) lists a local model through Ollama among its options and links an Android APK on its download page, and the [README](https://github.com/pibotspace/PiBot) names the Apache License 2.0.',
      skip: 'Skip it if you want an assistant that lives on the phone: the Android app links to the PiBot desktop app on your computer. The [release notes](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) describe an optional phone-control mode, off by default, in which a Bot can see the screen, tap and type, and the site says Windows commands are not isolated, so every command is confirmed.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts in the table come from the directory records.',
  },
  how: {
    title: 'Choose by Where It Runs, What It Can Reach and How You Install It',
    items: [
      '**Decide where the assistant runs.** Jenny, SeekerClaw and YouCoded run on the phone, Skales and CowAgent can run on the phone or pair with a computer, and MindRoom, PiBot and Home Assistant Assist need a computer or server you run.',
      '**Decide where the model runs.** Skales’ maker describes a model running on the phone; according to their makers, the other picks use a model at a provider or on a computer you control. The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model.',
      '**Check what it can reach.** An assistant that works with files, a calendar, contacts, chat accounts or your home holds access to them, so read each app’s permission and approval settings before you grant access.',
      '**Choose the install route.** The makers list Google Play for SeekerClaw, Skales and MindRoom, and the Home Assistant Companion app is on Google Play too; Jenny, YouCoded, CowAgent and PiBot are downloaded as an APK, so take it only from the maker’s own site or release page.',
      '**Check your Android version and the update date.** The minimums the makers state range from Android 6 for the Home Assistant Companion app to Android 14 for SeekerClaw, and an app with no update for more than three months carries a warning in the table.',
    ],
  },
  all: {
    title: 'All {N} Personal Assistant Apps That List Android',
    text: 'This table lists every reviewed app tagged personal assistants whose record lists Android as a platform, except a command-line runtime and a hosted email assistant whose makers describe no Android app. It fills itself from the directory records, so new apps appear without a manual edit, and platform and licence come from those records, not from PromptQuorum tests. Many rows are companions of a computer or server, so read the Runs column and the review before you install.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and this page reads them from there. A licence named here covers the app itself; models carry their own licences.',
      'The picks follow each maker’s website, README, download page or release notes. PromptQuorum did not install, run or benchmark these apps for this list, so it makes no claim about how well an assistant finishes tasks, its speed or its battery use.',
      'A pick has its own PromptQuorum review and, according to its maker, an Android app you can install. Apps whose makers describe no Android app are not picks even when a record lists Android, and plain chat apps and dictation keyboards are covered by their own lists.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a chat app as an assistant.** A chat app answers questions, while an assistant also works with files, accounts or other apps; for plain chat with a model on the phone see the [Android chat apps list](/power-local-llm/best-local-llm-apps-android).',
      '**Giving an assistant broad access on day one.** Start with one folder, one chat channel or one device and keep approval prompts on until you trust the results; PiBot’s phone-control mode and SeekerClaw’s wallet features are optional, so leave them off unless you need them. This is general information, not security advice.',
      '**Assuming “local” means the model runs on the phone.** [Jenny’s README](https://github.com/flagdizero/jenny-android-ai-agent) says on-device storage is not on-device inference, and [SeekerClaw’s README](https://github.com/sepivip/SeekerClaw) says the model answers from your provider’s servers or your own. Check the Runs column and the model setting, because a hosted model receives the text you send it.',
      '**Leaving a server you host open to the internet.** MindRoom, PiBot and Home Assistant need a computer or server you run; read each maker’s security notes before you make it reachable from outside your home network.',
      '**Installing an APK from an unofficial site.** Download an APK only from the maker’s own site or release page and compare the checksum where the maker publishes one, as [Jenny’s site](https://jenny.flagdizero.com) describes for its releases.',
      '**Ignoring the beta label and the update date.** [CowAgent’s download page](https://cowagent.ai/download/) calls its mobile app a public beta, and an app with no update for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI personal assistant for Android?', a: 'For an agent that lives on the phone and can use a model you host, Jenny; for a Google Play install you chat with in Telegram, SeekerClaw; for a smart home, Home Assistant Assist; for the phone end of an assistant on your own computer, MindRoom or PiBot. The right pick depends on where you want the assistant and the model to run.' },
      { q: 'What is the difference between an assistant and a chat app on Android?', a: 'A chat app answers questions in a window. An assistant also works with files, reminders, chat accounts or your home, so it holds access to them. If you only want to talk to a model, use the [Android chat apps list](/power-local-llm/best-local-llm-apps-android).' },
      { q: 'Can an Android phone run the model itself?', a: 'For these assistants it usually does not: Skales’ maker describes a model running on the phone, and its mobile page says that needs a reasonably recent phone. Jenny and SeekerClaw run the agent on the phone and the model at a provider or on a server you run. PromptQuorum did not measure speed or battery use for any of them.' },
      { q: 'Which of these assistants can use a model on my own computer?', a: 'Jenny and SeekerClaw can point at a server you run, such as Ollama or LM Studio, according to their READMEs and Jenny’s site. MindRoom lets you choose a local model per agent, PiBot lists a local model through Ollama, and Home Assistant can add Ollama as a conversation agent. Skales lists Ollama and LM Studio on its site.' },
      { q: 'Which of these assistants are free?', a: 'Jenny, SeekerClaw, YouCoded, Home Assistant Assist, MindRoom and PiBot are listed as free, Skales is listed as free for private use under a proprietary licence, and CowAgent is listed as freemium. Hosted models are billed by the provider you choose, so check each review for limits.' },
      { q: 'Which of these can I install from Google Play?', a: 'According to their makers, SeekerClaw, Skales and MindRoom list Google Play, and the Home Assistant Companion app has a Play Store listing linked from its [repository](https://github.com/home-assistant/android). Jenny, YouCoded, CowAgent and PiBot are downloaded as an APK from the maker’s site or GitHub Releases, and CowAgent’s download page says store listings are still rolling out.' },
      { q: 'Which Android apps in the table are not picks, and why?', a: '{app:openbot} is a companion of a desktop app whose source licence allows noncommercial use only, and the README of {app:ownai} describes a direct APK but not where the agent runs. {app:aori} and {app:picoclaw} carry a quiet warning, {app:linger} has a beta Android app that connects to Linger on your computer, and {app:localghost} and {app:nuxiva} have Android apps that are clients of a server you build, which for LocalGhost its maker says is not on sale yet. See each review for details.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, download page or release notes, linked in its pick above and in its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the main list for computers and phones; this page is for Android only.',
      '[Best Local AI Personal Assistants for iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone): the same job on an iPhone.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac): the same job on a Mac.',
      '[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows): the same job on a Windows PC.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): agents that work on their own for hours, a different job from an assistant you message.',
      '[Best Local Computer Use Agents](/power-local-llm/best-local-computer-use-agents): agents that operate a screen, keyboard and mouse.',
      '[Best Offline Dictation Apps for Android](/power-local-llm/best-offline-dictation-apps-for-android): typing by voice on an Android phone.',
      '[Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android): local chat apps for Android phones, a different job from an assistant that acts.',
      '[Local AI on Android Guide](/power-local-llm/local-ai-on-android-guide): what local AI can and cannot do on an Android phone.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Personal assistants', 'Local AI', 'Android', 'Self-hosting'],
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
  slug: 'best-local-ai-personal-assistants-for-android',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-personal-assistants',
  roundup: { cats: ['personal-assistants'], plat: 'android', exclude: ['nullclaw', 'inbox-zero'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
