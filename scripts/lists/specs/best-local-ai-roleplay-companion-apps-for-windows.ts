import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-roleplay-companion-apps-for-windows/de'
import { copy as fr } from './best-local-ai-roleplay-companion-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-roleplay-companion-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-roleplay-companion-apps-for-windows/zh'
import { copy as es } from './best-local-ai-roleplay-companion-apps-for-windows/es'
import { copy as pt } from './best-local-ai-roleplay-companion-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-roleplay-companion-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-roleplay-companion-apps-for-windows/ko'

// Sub-list of best-local-ai-roleplay-companion-apps (wave 2): "which local roleplay or companion app do I pick on a Windows PC?"
// Job = pick a Windows app for character chat, roleplay or an AI companion by price type, where the model runs and the kind of play.
// The Windows route of every pick (Windows build, installer, setup guide or minimum system) was read on the maker's own page on 2026-12-26.
// Content rules: no adult, explicit or "uncensored" targeting in any text; no claims about content filters; age, emotional-reliance and character-rights notes are neutral general information.
// Table excludes proposed: backyard-ai and synfu (both records have no dated update).
export const en: ListCopy = {
  title: 'Best Local AI Roleplay and Companion Apps for Windows: 8 Picks for Character Chat',
  seoTitle: 'Best Local AI Roleplay Apps for Windows: 8 Picks',
  metaDescription: 'Eight local AI roleplay apps for Windows: Front Porch AI, SillyTavern, Rin Chat, Asiden, Voxta and more, with price type, licence and model location.',
  twitterDescription: 'Which local AI app should you pick for character chat and roleplay on a Windows PC? Eight apps with price type, licence and where the model runs, from the maker pages.',
  intro: 'Eight apps cover the main ways to run character chat, roleplay and an AI companion on a Windows PC: {app:front-porch-ai}, {app:sillytavern}, {app:rin-chat}, {app:lettuceai}, {app:airi}, {app:super-agent-party}, {app:asiden} and {app:voxta}. This list tells you which one to pick by price type, by where the model runs and by the kind of play. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps in the roleplay and companions category.',
  audience: 'People with a Windows PC who want an app for character chat, roleplay or an AI companion and want to know where the model runs and what the app costs',
  readTime: '8 min read',
  primaryTerm: 'local ai roleplay apps for windows',
  targetKeywords: ['local ai roleplay windows', 'ai roleplay app for windows pc', 'local ai character chat windows', 'ai companion app windows', 'offline ai roleplay pc', 'sillytavern alternative windows', 'open source ai companion windows', 'ai chat characters on pc'],
  leadAnswerBlock: '**On Windows, start with Front Porch AI for a free desktop app that runs models on your own graphics card, or with SillyTavern if you will connect a model yourself. Asiden and Voxta are companion apps with paid parts, and AIRI adds voice and an animated character.**',
  quickAnswer: {
    question: 'Which local AI roleplay app should I try first on Windows?',
    answer: 'It depends on price, setup and the kind of play. Front Porch AI is a free desktop app whose models run on your GPU, SillyTavern is a flexible interface that needs a model you connect, and Rin Chat suits dice-based story play. Asiden and Voxta are companion apps with paid parts, and AIRI adds voice and an animated character.',
    bullets: [
      'Free desktop apps: Front Porch AI (AGPL-3.0, models on your GPU), Rin Chat (proprietary, free for personal use) and LettuceAI (free, built-in llama.cpp).',
      'Flexible interface: SillyTavern (free, AGPL-3.0, you connect a model).',
      'Voice and avatars: AIRI (MIT licence), Super Agent Party (AGPLv3 by default) and Voxta (voice first).',
      'Paid parts: Asiden is a one-time purchase for local chat, and Voxta needs a paid plan for local AI.',
      'Check the Runs column: several apps can also use cloud models.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI roleplay and companion apps for Windows are picked by price type, by where the model runs and by the kind of play, with facts read from each maker’s page.',
    plain: 'A roleplay app lets you chat with characters that you pick or create, often with background notes called lorebooks and with several characters in one scene. “Local” means the model runs on your own PC, or on a server you choose; some apps only connect to a model and others also offer hosted ones, so check the Runs column.',
    items: [
      'Free desktop apps: {app:front-porch-ai}, {app:rin-chat} and {app:lettuceai}. A flexible free interface that needs a model you connect: {app:sillytavern}.',
      'Voice and avatar companions: {app:airi}, {app:super-agent-party} and {app:voxta}.',
      'Paid parts: {app:asiden} is a one-time purchase for local chat with optional monthly plans, and {app:voxta} needs a paid plan for local AI.',
      'Plain chat without characters is covered in [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps), and roleplay apps for phones and browsers in the [list for every device](/power-local-llm/best-local-ai-roleplay-companion-apps).',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about reply quality or speed.',
    ],
  },
  which: {
    title: 'Which App for Which Need',
    text: '**Pick by price type first, then by where the model runs and the kind of play.** Each line names the app to try first.',
    items: [
      '**A free Windows app with models on your GPU:** {app:front-porch-ai}.',
      '**A wide choice of model backends and character tools:** {app:sillytavern}.',
      '**Story play with a game master, dice and a character sheet:** {app:rin-chat}.',
      '**A free app with a built-in local model runner and a companion mode:** {app:lettuceai}.',
      '**Voice chat with an animated character:** {app:airi}. **A desktop pet with voice and Tavern cards:** {app:super-agent-party}.',
      '**A companion you buy once for Windows 11:** {app:asiden}. **A voice-first app with a paid local-AI plan:** {app:voxta}.',
      '**Another angle:** the [list for every device](/power-local-llm/best-local-ai-roleplay-companion-apps) and the [all-purpose list for a Windows PC](/power-local-llm/best-local-ai-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'front-porch-ai',
      role: 'Free Desktop App With Models on Your GPU',
      bestFor: 'A free Windows app, no account',
      why: '**Front Porch AI is a free, open-source desktop app for character chat that has a Windows version.** [The maker’s site](https://frontporchai.app) lists Windows, macOS and Linux, calls the app AGPL-3.0 with no account and no subscription, says its AI models run locally on your GPU with remote APIs as an opt-in, and says SillyTavern and Backyard character cards work in it.',
      skip: 'Skip it if you have no graphics card or want a phone app: [the maker’s site](https://frontporchai.app) describes models running on your GPU and lists desktop systems only. It links the downloads on GitHub and gives no details about a Windows installer.',
    },
    {
      slug: 'sillytavern',
      role: 'Free Interface for Many Model Backends',
      bestFor: 'Choice of model backends and character tools',
      why: '**SillyTavern is a free interface for character chat that connects to a model you provide.** Its [README](https://github.com/SillyTavern/SillyTavern) calls it a locally installed interface, names KoboldAI/CPP, Ooba, Tabby, OpenAI and OpenRouter among the supported backends and shows an AGPL-3.0 licence. The [Windows guide](https://docs.sillytavern.app/installation/windows/) installs it with Git and NodeJS and starts it with Start.bat, or through the SillyTavern Launcher.',
      skip: 'Skip it if you want an app that already contains a model: the [documentation](https://docs.sillytavern.app/) says SillyTavern is an interface and needs an LLM backend that you set up first. The Windows guide also says not to install it into a Windows-controlled folder such as Program Files or System32, and not to run Start.bat with admin permissions.',
    },
    {
      slug: 'rin-chat',
      role: 'Free Windows App With a Game Master, Dice and Lorebooks',
      bestFor: 'Tabletop-style story play',
      why: '**Rin Chat is a free desktop app for roleplay with a game-master mode that rolls dice and keeps character sheets.** [The maker’s site](https://rin.chat) lists Windows 10 and 11 on 64-bit, plus Linux and Android, and describes lorebooks, group chats and a Forge that turns an idea into a character card. It says the app works with any OpenAI-compatible endpoint, that you pay your AI provider for the key you bring, and that cards and chats are stored on your computer, encrypted with AES-256-GCM.',
      skip: 'Skip it if you use a Mac, need open-source software or want commercial use: [the maker’s site](https://rin.chat) says macOS is not released, and its [licence page](https://rin.chat/license) calls the app proprietary and free for personal, non-commercial use. It does not include a model, and the site names no local tools, so a local model needs a server that offers an OpenAI-compatible endpoint.',
    },
    {
      slug: 'lettuceai',
      role: 'Free App With Windows Builds for CPU, NVIDIA and Vulkan',
      bestFor: 'A built-in local model runner and a companion mode',
      why: '**LettuceAI is a free roleplay and character-chat app with Windows builds for CPU, NVIDIA or Vulkan.** [The maker’s site](https://lettuceai.app) says you can run GGUF models with the built-in llama.cpp or bring your own API key, and lists memory, group chats and a companion mode in which closeness, trust and mood change as you talk. It also says characters and chats live on your device and that there is no account and no subscription.',
      skip: 'Skip it if you need a named licence before you install: the site calls the app open source and links its code on GitHub, but the page names no licence, so read the licence in the repository; the table shows the label from the directory record. The page does not name a Windows installer format either.',
    },
    {
      slug: 'airi',
      role: 'MIT-Licensed Voice and Avatar Companion With a Windows Setup File',
      bestFor: 'Voice chat with an animated character',
      why: '**AIRI is an MIT-licensed companion project with realtime voice chat and animated Live2D or VRM characters.** Its [README](https://github.com/moeru-ai/airi) offers a Windows setup file and installs with winget or Scoop. It lists local providers such as Ollama and vLLM next to cloud services, local Kokoro speech output and optional links to Discord, Telegram and Minecraft.',
      skip: 'Skip it if you want lorebooks and character-card import for text roleplay: the [README](https://github.com/moeru-ai/airi) describes avatars, voice and integrations rather than those features. Cloud providers sit next to local ones, so check which provider you set before you rely on local use.',
    },
    {
      slug: 'super-agent-party',
      role: 'Desktop Companion With a VRM Pet, Voice and Character Cards',
      bestFor: 'A desktop pet with voice and Tavern cards',
      why: '**Super Agent Party is an open-source desktop companion with a customisable VRM pet and voice interaction.** Its [README](https://github.com/Super-Agent-Party/super-agent-party) offers a Windows installer and a portable package, says it supports Tavern character cards with long-term memory, and names locally deployed engines such as Ollama and Dify next to cloud APIs. It is licensed under AGPLv3 by default, with a commercial licence for closed-source commercial use.',
      skip: 'Skip it if you only want a plain character-chat window: the README describes a broad project with an announcer bot and engine connections such as Dify next to the desktop pet. Read its licence section before you use it commercially.',
    },
    {
      slug: 'asiden',
      role: 'Paid Windows 11 Companion With Local Chat and Voices',
      bestFor: 'A Windows 11 companion you buy once',
      why: '**Asiden is a Windows 11 desktop companion that runs chat locally with Gemma or Qwen models.** [The maker’s site](https://asiden.ai) lists a signed setup file, local voices, optional screen vision that you can keep off, and a one-time purchase for local chat with optional monthly plans for cloud features. It labels the app Early Access, made by a solo creator.',
      skip: 'Skip it if you use Windows 10, want free software or have little graphics memory: [the maker’s site](https://asiden.ai) lists Windows 11 x64, 16 GB of RAM and 8 GB of dedicated graphics memory as the minimum for local use, says you need internet for setup and says the app is for adults aged 18 and over. It also warns to expect rough edges in Early Access.',
    },
    {
      slug: 'voxta',
      role: 'Voice-First Character App With a Paid Local-AI Plan',
      bestFor: 'Talking to a character by voice',
      why: '**Voxta is a voice-first character app whose desktop app runs on Windows 10 and 11.** [The maker’s site](https://voxta.ai) describes voice in and voice out that you can interrupt mid-sentence, long-term memory across conversations, and voice options from ElevenLabs and Fish Audio to fully local ones. Linux is supported through a browser, with a few Windows-only features such as screen capture unavailable.',
      skip: 'Skip it if you want local models without paying: the site says the free Lite plan runs only on Voxta Cloud with no local AI, and that local AI comes with paid plans billed monthly. It says a high-end graphics card is needed only if you run models locally.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the price type.** Front Porch AI, LettuceAI and Rin Chat describe themselves as free, Asiden is a one-time purchase with optional monthly plans, and Voxta needs a paid plan for local AI; the Price column shows the directory record.',
      '**Decide where the model runs.** Front Porch AI and LettuceAI run models on your PC, Asiden runs chat locally with Gemma or Qwen, SillyTavern and Rin Chat connect to a model you provide, and AIRI, Super Agent Party and Voxta offer local and cloud routes.',
      '**Match the app to the kind of play.** Text roleplay with lorebooks and groups, dice-based story play, voice with an animated character and a desktop pet are different features: read the pick’s line above.',
      '**Check your hardware.** Asiden lists 16 GB of RAM and 8 GB of dedicated graphics memory as a local minimum, Front Porch AI uses your GPU, LettuceAI offers a CPU build and Voxta says a high-end graphics card is needed only for local models.',
      '**Check the Runs column and the update date.** The column shows Local or Hybrid, and Hybrid apps can also use online services. An app with no update for more than three months carries a warning on its directory tile and on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Roleplay and Companion Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review in the roleplay and companions category that the directory shows for Windows. It also contains apps that are not picks, such as a browser-first frontend, voice companions and apps with an older update, so read the Runs, Price and Last update columns. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads or connects to carry their own licences.',
      'Each pick follows the maker’s own site or README, linked in the pick, and its Windows route was read on that page. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about reply quality, memory length or speed.',
      'An app is only listed with its own PromptQuorum review. Picks were chosen among apps with a dated update inside the last three months when the list was written. The table leaves out two apps with no dated update, Backyard AI and Synfu.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing a frontend and expecting a model inside.** SillyTavern and Rin Chat connect to a model or endpoint that you provide, while Front Porch AI, LettuceAI and Asiden describe models running on your own PC.',
      '**Assuming “local” means nothing leaves your PC.** Check the Runs column and the provider settings: when you add an API key or choose a cloud plan, your messages go to that provider, as the [Rin Chat site](https://rin.chat) and the [Asiden page](https://asiden.ai) describe.',
      '**Paying without noticing.** An app can be free while the hosted model behind your API key is billed by its provider, or it can be a one-time purchase with optional monthly plans, as [Asiden](https://asiden.ai) describes, so read the price page first.',
      '**Skipping the install notes.** The [SillyTavern Windows guide](https://docs.sillytavern.app/installation/windows/) says not to install into Program Files or System32 and not to run Start.bat with admin permissions; download installers only from the maker’s own page.',
      '**Handing an app to a child or teenager without checking it.** Models and character cards often come from third parties and PromptQuorum does not rate these apps for age, so read the maker’s page and any store age rating and supervise minors; [Asiden’s page](https://asiden.ai) says its app is for adults aged 18 and over. This page is general information, not legal advice.',
      '**Treating a companion as a replacement for people.** An app that remembers you and answers warmly is still software; if it starts to crowd out sleep, work or time with people, take a break and talk to someone you trust.',
      '**Sharing characters you do not have the rights to.** Cards and characters based on films, games or other creators’ work can carry copyright and trademark limits, so check the source’s terms before you share or sell them. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local AI roleplay app should I try first on Windows?', a: 'Front Porch AI is a free desktop app whose [site](https://frontporchai.app) says its models run on your GPU, and SillyTavern is the flexible choice if you will connect a model yourself: its [Windows guide](https://docs.sillytavern.app/installation/windows/) uses Git and NodeJS. Rin Chat suits dice-based story play, and AIRI suits voice and an animated character. Which to try first depends on price, setup and the kind of play.' },
      { q: 'Which of these apps run the model on my own PC, and do I need a graphics card?', a: 'According to their makers, Front Porch AI runs models on your GPU, LettuceAI’s desktop apps can run GGUF models through built-in llama.cpp and come as CPU, NVIDIA or Vulkan builds, and Asiden runs chat locally with Gemma or Qwen models and lists 8 GB of dedicated graphics memory as a minimum. SillyTavern and Rin Chat connect to a backend or endpoint that you provide, and AIRI, Super Agent Party and Voxta offer local and cloud routes. The Runs column in the table shows Local or Hybrid for each app.' },
      { q: 'Which of these apps are free and which cost money?', a: 'Front Porch AI, LettuceAI and Rin Chat describe themselves as free on their own sites, and Rin Chat is free for personal, non-commercial use only. [Asiden](https://asiden.ai) sells local chat as a one-time purchase with optional monthly plans, and [Voxta](https://voxta.ai) has a free Lite plan that runs only in the cloud, with local AI on paid plans billed monthly. A model that you reach with an API key is billed by its provider.' },
      { q: 'What are character cards and lorebooks?', a: 'A character card describes a character’s personality and first message; a lorebook (also called World Info) stores background facts that the app adds to the prompt when they are relevant. Front Porch AI says SillyTavern and Backyard cards work in it, Super Agent Party says it supports Tavern character cards, and Rin Chat describes a Forge for building cards. Check where a card comes from and its terms before you import it.' },
      { q: 'Are these apps suitable for children and teenagers?', a: 'PromptQuorum does not rate these apps for age, and models and character cards often come from third parties, so what a chat contains depends on the model and the card you choose. [Asiden’s page](https://asiden.ai) says its app is for adults aged 18 and over; for the other apps read the maker’s page and any store age rating before a minor uses an app, and supervise minors. This is general information, not legal or parenting advice.' },
      { q: 'Can I become too attached to an AI companion?', a: 'It can happen to some people: companion apps are built to answer warmly and to remember you, but they are software, not a person. If you notice that a character crowds out sleep, work or time with people, or that it affects your mood, take a break and talk to someone you trust or a qualified professional. In a crisis, contact your local emergency number or crisis line. This is general information, not medical advice.' },
      { q: 'Can I use characters from films, games or other creators?', a: 'Only within the rights you have. Characters, names, pictures and character cards made by others can be protected by copyright, trademark or the terms of the site you got them from, and models have their own licences; private use and sharing or selling are treated differently in many countries. Check the source’s terms before you share or sell a character, and ask a lawyer if the use is commercial. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      'Pages used for the picks: [Front Porch AI](https://frontporchai.app), [SillyTavern README](https://github.com/SillyTavern/SillyTavern) and [Windows guide](https://docs.sillytavern.app/installation/windows/), [Rin Chat](https://rin.chat) and its [licence page](https://rin.chat/license), [LettuceAI](https://lettuceai.app), [AIRI README](https://github.com/moeru-ai/airi), [Super Agent Party README](https://github.com/Super-Agent-Party/super-agent-party), [Asiden](https://asiden.ai) and [Voxta](https://voxta.ai).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps and assistants side by side.',
      '[Best Local AI Roleplay and Companion Apps](/power-local-llm/best-local-ai-roleplay-companion-apps): the parent list with picks for computer, phone and browser.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the all-purpose list for a Windows PC.',
      '[Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the list for plain chat with a local model, without characters.',
      '[SillyTavern vs Agnai vs RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay): a closer three-way comparison of roleplay frontends.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Roleplay', 'AI companions', 'Character chat'],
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
  slug: 'best-local-ai-roleplay-companion-apps-for-windows',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-roleplay-companion-apps',
  roundup: { cats: ['roleplay-companions'], plat: 'win', exclude: ['backyard-ai', 'synfu'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
