import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-roleplay-companion-apps/de'
import { copy as fr } from './best-local-ai-roleplay-companion-apps/fr'
import { copy as ja } from './best-local-ai-roleplay-companion-apps/ja'
import { copy as zh } from './best-local-ai-roleplay-companion-apps/zh'
import { copy as es } from './best-local-ai-roleplay-companion-apps/es'
import { copy as pt } from './best-local-ai-roleplay-companion-apps/pt'
import { copy as ar } from './best-local-ai-roleplay-companion-apps/ar'
import { copy as ko } from './best-local-ai-roleplay-companion-apps/ko'

// List #28 (wave 1): roleplay and companions. Question answered: "which local app do I pick for character chat, roleplay and AI companions on my own computer or phone?"
// Overlap (checked 2026-12-26): sillytavern-vs-agnai-vs-risuai-roleplay (a three-way frontend comparison, a different question), best-local-llm-creative-writing and
// local-llms/best-local-llms-for-creative-writing (models for writing, not apps), best-local-ai-chat-apps (general chat) and best-local-ai-personal-assistants (task assistants).
// This list picks one app per need across computer, phone, browser, voice and avatar, so it links those pages instead of repeating them.
// Content rules: no adult, explicit or "uncensored" targeting in any text; no claims about content filters; age, emotional-reliance and character-licence FAQs are neutral general information.
export const en: ListCopy = {
  title: 'Best Local AI Roleplay and Companion Apps: 8 Picks for Character Chat',
  seoTitle: 'Best Local AI Roleplay and Companion Apps: 8 Picks',
  metaDescription: 'Eight local AI roleplay and companion apps: SillyTavern, Front Porch AI, LettuceAI, RisuAI, Castmates, TokForge, AIRI and Rin Chat, by device and licence.',
  twitterDescription: 'Which local AI app should you pick for character chat and roleplay? Eight apps for computer, iPhone, Android and browser, with price, platforms and licence from the app records.',
  intro: 'Eight apps cover most ways to run character chat, roleplay and an AI companion on your own computer or phone: {app:sillytavern}, {app:front-porch-ai}, {app:lettuceai}, {app:risuai}, {app:castmates}, {app:tokforge}, {app:airi} and {app:rin-chat}. This list tells you which one to pick by device and by how much setup you accept. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps in the roleplay and companions category.',
  audience: 'People who want an app for character chat, roleplay or an AI companion on their own computer or phone, and who want to know where the model runs',
  readTime: '8 min read',
  primaryTerm: 'local ai roleplay apps',
  targetKeywords: ['local ai roleplay', 'local ai character chat', 'local ai companion app', 'ai roleplay app for local models', 'sillytavern alternative', 'character ai alternative local', 'open source ai companion', 'offline ai character chat'],
  leadAnswerBlock: '**On a computer, you can start with SillyTavern if you are happy to connect a model yourself; it is free and open source. Front Porch AI is a desktop app, Castmates (iPhone) and TokForge (Android) run models on the phone, and AIRI adds voice and an animated character.**',
  quickAnswer: {
    question: 'Which local AI roleplay app should I try first?',
    answer: 'It depends on your device and on how much setup you accept. SillyTavern is a flexible choice on a computer but needs a model connection; Front Porch AI, Castmates and TokForge are simpler starts. AIRI suits voice and avatar companions, and Rin Chat suits dice-based story play.',
    bullets: [
      'Computer: SillyTavern (free, AGPL-3.0, you connect a model) or Front Porch AI (free, AGPL-3.0, models run on your own GPU according to its site).',
      'Phone: Castmates on iPhone (freemium), TokForge on Android (free), LettuceAI on Android and desktop (free).',
      'Browser: RisuAI (free, GPL-3.0) with a mobile-friendly layout according to its README.',
      'Voice and an animated character: AIRI (MIT licence). Game-master dice and stats: Rin Chat (proprietary, free for personal non-commercial use).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI roleplay and companion apps are picked by device and by where the model runs, with price, platforms and licence read from each app’s directory record.',
    plain: 'A roleplay app lets you chat with characters that you pick or create, often with background notes called lorebooks and with several characters in one scene. “Local” means the model runs on your own computer or phone, or on a server you choose; some apps only connect to a model and others also offer hosted ones, so check the Runs column.',
    items: [
      'Computer, many backends: {app:sillytavern} (you connect a model). Ready-to-use desktop app: {app:front-porch-ai}.',
      'Phone: {app:castmates} (iPhone), {app:tokforge} (Android) or {app:lettuceai} (Android and desktop).',
      'Browser and mobile-friendly layout: {app:risuai}.',
      'Voice and an animated character: {app:airi}. Dice and stats for story play: {app:rin-chat}.',
      'Plain chat without characters is covered in [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps), and assistants that work on your tasks in [Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants).',
    ],
  },
  which: {
    title: 'Which App for Which Need',
    text: '**Pick by device first, then by how much setup you accept.** Each line names the app to try first.',
    items: [
      '**A wide choice of model backends and character tools on a computer:** {app:sillytavern}.',
      '**Ready-to-use desktop app, no account:** {app:front-porch-ai}.',
      '**The same app on Android and on a computer:** {app:lettuceai}.',
      '**A browser app with a mobile-friendly layout:** {app:risuai}.',
      '**iPhone, model on the phone:** {app:castmates}. **Android, model on the phone:** {app:tokforge}.',
      '**Voice chat with an animated character:** {app:airi}.',
      '**Story play with a game master, dice and a character sheet:** {app:rin-chat}.',
      '**One device only:** a separate list with its own picks exists for [Windows](/power-local-llm/best-local-ai-roleplay-companion-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'sillytavern',
      role: 'Free Frontend for Many Model Backends',
      bestFor: 'Choice of model backends',
      why: '**SillyTavern is a free interface for character chat that connects to a model you provide.** Its [README](https://github.com/SillyTavern/SillyTavern) calls it a locally installed interface, names KoboldAI/CPP, Ooba, Tabby, OpenAI and OpenRouter among the supported backends, shows an AGPL-3.0 licence and lists install guides for Windows, macOS, Linux, Android (Termux) and Docker. The [documentation](https://docs.sillytavern.app/) lists World Info (lorebooks) and multi-bot rooms for group chats.',
      skip: 'Skip it if you want an app that already contains a model: the [documentation](https://docs.sillytavern.app/) says SillyTavern is only an interface and needs an LLM backend, so you set one up first.',
    },
    {
      slug: 'front-porch-ai',
      role: 'Ready-to-Use Desktop App With Models on Your GPU',
      bestFor: 'Desktop character chat, no account',
      why: '**Front Porch AI is a free, open-source desktop app for character chat on Windows, macOS and Linux.** [The maker’s site](https://frontporchai.app) calls it AGPL-3.0 with no account and no subscription, says its AI models run locally on your GPU with remote APIs as an opt-in, and says SillyTavern and Backyard character cards work in it.',
      skip: 'Skip it if you want a phone or browser app, or have no graphics card: [the maker’s site](https://frontporchai.app) lists desktop systems only and describes models running on your GPU.',
    },
    {
      slug: 'lettuceai',
      role: 'Free App for Android and Desktop',
      bestFor: 'One app on phone and computer',
      why: '**LettuceAI is a free, open-source roleplay and character-chat app for Android, Windows, macOS and Linux.** [The maker’s site](https://lettuceai.app) lists memory, lorebooks, character cards and group chats, says the desktop apps can run GGUF models through built-in llama.cpp or use your own API key, and says characters and chats are stored on your device.',
      skip: 'Skip it if you need models running on the Android phone itself: [the maker’s site](https://lettuceai.app) describes a connection to Ollama or another server on your network, or an API key, on Android; TokForge is the Android pick that downloads models to the phone.',
    },
    {
      slug: 'risuai',
      role: 'Browser-Friendly Roleplay Frontend',
      bestFor: 'Browser and mobile-friendly layout',
      why: '**RisuAI is a free roleplay front end that runs as a web app and on desktop.** Its [README](https://github.com/kwaroran/RisuAI) describes a cross-platform chat application with group chats, lorebooks, plugins, long-term memory options, a mobile-friendly layout and connections to APIs such as OpenAI, Claude, Gemini, OpenRouter and Ooba; [the maker’s site](https://risuai.net) lists Windows, macOS, Linux, Android and web.',
      skip: 'Skip it if you want one install that bundles a model: the [README](https://github.com/kwaroran/RisuAI) lists API connections, so you bring a model source such as Ooba or a hosted API key.',
    },
    {
      slug: 'castmates',
      role: 'iPhone Character Chat With the Model on the Phone',
      bestFor: 'iPhone, no account',
      why: '**Castmates is an iPhone app for character chat that runs its model on the phone.** [The maker’s site](https://get-castmates.com) says the model is a one-time download after which the app works with no connection, that no sign-up is needed, and that it includes ready-made characters and custom characters; it also lists iPhone memory and iOS requirements, so check them before you install.',
      skip: 'Skip it if you use Android or a computer, or want unlimited use without paying: it is iPhone only, and [the maker’s site](https://get-castmates.com) describes daily limits on the free tier and a paid Pro plan, as a subscription or a one-time purchase.',
    },
    {
      slug: 'tokforge',
      role: 'Android Roleplay Characters on the Phone',
      bestFor: 'Android, models on the phone',
      why: '**TokForge is a free Android app that runs chat models on the phone and lets you create or import roleplay characters.** [The maker’s site](https://tokforge.ai) says conversations are stored on the phone, that characters can be imported from SillyTavern, Layla and PocketPal cards, that group chats let several characters share one conversation, and that once a model is downloaded the app keeps answering in airplane mode.',
      skip: 'Skip it if you need open-source software or an iPhone app: [the maker’s site](https://tokforge.ai) states no open-source licence and describes the iPhone version only as a public beta on TestFlight.',
    },
    {
      slug: 'airi',
      role: 'Voice and Avatar Companion',
      bestFor: 'Voice chat with an animated character',
      why: '**AIRI is an MIT-licensed companion project with voice chat and animated Live2D or VRM characters.** Its [README](https://github.com/moeru-ai/airi) lists a web version, desktop installers for Windows and macOS, Linux releases, local model options such as Ollama and vLLM next to cloud providers, and optional links to Discord, Telegram and games such as Minecraft.',
      skip: 'Skip it if you want lorebooks and character-card import for text roleplay: the [README](https://github.com/moeru-ai/airi) describes avatars, voice and integrations rather than those features.',
    },
    {
      slug: 'rin-chat',
      role: 'Game Master, Dice and Stats for Story Play',
      bestFor: 'Tabletop-style story play',
      why: '**Rin Chat is a free desktop app for roleplay with a game-master mode, dice and a character sheet.** [The maker’s site](https://rin.chat) lists Windows and Linux builds, lorebooks, group chats and a Forge for building character cards, says it works with any OpenAI-compatible endpoint, and says cards and chats are stored on your computer.',
      skip: 'Skip it if you use a Mac, need open-source software or want commercial use: [the maker’s site](https://rin.chat) says macOS is not released, and its [licence page](https://rin.chat/license) calls the app proprietary and free for personal, non-commercial use.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your device.** Castmates is iPhone only and TokForge is Android only; the other picks run on a computer, in a browser or on both a computer and Android.',
      '**Decide where the model runs.** It can run on the phone or your own GPU (Castmates, TokForge, Front Porch AI), come from a backend you provide (SillyTavern, RisuAI, Rin Chat), or both (LettuceAI, AIRI).',
      '**Match the app to the kind of play.** Text roleplay with lorebooks and groups, voice with an animated character, and dice-based story play are different features: read the pick’s line above.',
      '**Check the Runs column.** It shows Local or Hybrid. Hybrid apps can also use online services.',
      '**Read the licence and the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Roleplay and Companion Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review in the roleplay and companions category. It also contains apps that are not picks, such as browser apps, voice companions and apps with no recent update, so read the Runs, Platforms and Last update columns. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads or connects to carry their own licences.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about reply quality, memory length or speed.',
      'An app is only listed with its own PromptQuorum review. Picks were chosen among apps with a dated update when the list was written; apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing a frontend and expecting a model inside.** SillyTavern, RisuAI and Rin Chat connect to a model or API that you provide, while Castmates, TokForge and Front Porch AI describe models running on your own device.',
      '**Assuming “local” means nothing leaves your device.** Check the Runs column and the provider settings: when you add an API key, your messages go to that provider, as the [LettuceAI site](https://lettuceai.app) and the [Rin Chat site](https://rin.chat) describe.',
      '**Paying twice without noticing.** An app can be free while the hosted model behind your API key is billed by its provider, so read the provider’s price page first.',
      '**Handing an app to a child or teenager without checking it.** An app may not filter what a model writes, and character cards come from third parties, so read the app’s own page for age ratings or settings and supervise minors. This page is general information, not legal advice.',
      '**Treating a companion as a replacement for people.** An app that remembers you and answers warmly is still software; if it starts to crowd out sleep, work or time with people, take a break and talk to someone you trust.',
      '**Sharing characters you do not have the rights to.** Cards and characters based on films, games or other creators’ work can carry copyright and trademark limits, so check the source’s terms before you share or sell them. This page is not legal advice.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local AI roleplay app should I try first?', a: 'On a computer, you can try SillyTavern if you are happy to connect a model yourself: its [README](https://github.com/SillyTavern/SillyTavern) describes a locally installed interface that works with several model back ends, and its [documentation](https://docs.sillytavern.app/) says it needs a back end that you set up. Front Porch AI is a desktop app whose [site](https://frontporchai.app) says its models run on your GPU, and on a phone you can look at Castmates (iPhone) or TokForge (Android). Which to try first depends on your device, on where you want the model to run, and on whether you want text roleplay, voice or an animated character.' },
      { q: 'Which of these apps run the model on my own device?', a: 'According to their makers, Castmates and TokForge run models on the phone after a download, Front Porch AI runs models on your GPU, and LettuceAI’s desktop apps can run GGUF models through built-in llama.cpp. SillyTavern, RisuAI and Rin Chat connect to a model backend or API that you provide, and AIRI offers local and cloud providers. The Runs column in the table shows Local or Hybrid for each app.' },
      { q: 'Which apps work on an iPhone or an Android phone?', a: 'Castmates is the iPhone pick, and TokForge and LettuceAI are the Android picks; TokForge describes its iPhone version only as a public beta on TestFlight. RisuAI’s maker lists Android, and SillyTavern’s README describes an Android install through Termux. The table at the end lists every app that shows iOS or Android under Platforms.' },
      { q: 'Is there a local alternative to hosted character chat services such as Character.AI?', a: 'These apps are alternatives in one sense only: you choose the model and, in most of them, where it runs. They are different products, and PromptQuorum has not compared their characters or replies with any hosted service. Hosted services run on the provider’s servers, so check the Runs column and each app’s settings if it matters where your chat is processed.' },
      { q: 'What are character cards and lorebooks?', a: 'A character card describes a character’s personality and first message; a lorebook (also called World Info) stores background facts that the app adds to the prompt when they are relevant. The makers of Front Porch AI and TokForge say their apps can use SillyTavern cards, and the Rin Chat site describes a Forge for building cards. Check where a card comes from and its terms before you import it.' },
      { q: 'Are these apps suitable for children and teenagers?', a: 'PromptQuorum does not rate these apps for age, and an app may not filter what a model writes; models and character cards often come from third parties. Some makers describe age settings on their own pages, for example Castmates and Front Porch AI, so read the maker’s page and the store age rating before a minor uses an app, and supervise minors. This is general information, not legal or parenting advice.' },
      { q: 'Can I become too attached to an AI companion?', a: 'It can happen to some people: companion apps are built to answer warmly and to remember you, but they are software, not a person. If you notice that a character crowds out sleep, work or time with people, or that it affects your mood, take a break and talk to someone you trust or a qualified professional. In a crisis, contact your local emergency number or crisis line. This is general information, not medical advice.' },
      { q: 'Can I use characters from films, games or other creators?', a: 'Only within the rights you have. Characters, names, pictures and character cards made by others can be protected by copyright, trademark or the terms of the site you got them from, and models have their own licences; private use and sharing or selling are treated differently in many countries. Check the source’s terms before you share or sell a character, and ask a lawyer if the use is commercial. This is general information, not legal advice.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      'Pages used for the picks: [SillyTavern README](https://github.com/SillyTavern/SillyTavern) and [documentation](https://docs.sillytavern.app/), [Front Porch AI](https://frontporchai.app), [LettuceAI](https://lettuceai.app), [RisuAI README](https://github.com/kwaroran/RisuAI) and [site](https://risuai.net), [Castmates](https://get-castmates.com), [TokForge](https://tokforge.ai), [AIRI README](https://github.com/moeru-ai/airi), [Rin Chat](https://rin.chat) and its [licence page](https://rin.chat/license).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps and assistants side by side.',
      '[Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the list for plain chat with a local model, without characters.',
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the list for assistants that work on your tasks instead of playing characters.',
      '[SillyTavern vs Agnai vs RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay): a closer three-way comparison of roleplay frontends.',
      '[Best Local AI Roleplay and Companion Apps for Windows](/power-local-llm/best-local-ai-roleplay-companion-apps-for-windows): a separate list for Windows with its own picks.',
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
  slug: 'best-local-ai-roleplay-companion-apps',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['roleplay-companions'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
