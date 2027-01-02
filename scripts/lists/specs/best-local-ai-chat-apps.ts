import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-chat-apps/de'
import { copy as fr } from './best-local-ai-chat-apps/fr'
import { copy as ja } from './best-local-ai-chat-apps/ja'
import { copy as zh } from './best-local-ai-chat-apps/zh'
import { copy as es } from './best-local-ai-chat-apps/es'
import { copy as pt } from './best-local-ai-chat-apps/pt'
import { copy as ar } from './best-local-ai-chat-apps/ar'
import { copy as ko } from './best-local-ai-chat-apps/ko'

// List #1 (wave 1): chat apps. Question answered: "which app should I pick to chat with a local AI model on my own computer or phone?"
// Overlap (checked 2026-12-26): best-local-llm-frontends (frontends for Ollama), local-ai-app-non-technical-users (beginner list), the Mac/iPhone/Android lists (one platform each)
// and the chat-assistants guide. This list picks one app per need across desktop, phone, browser and server, so it links those pages instead of repeating them.
export const en: ListCopy = {
  title: 'Best Local AI Chat Apps: 9 Picks for Desktop, Phone and Browser',
  seoTitle: 'Best Local AI Chat Apps: 9 Picks for Desktop and Phone',
  metaDescription: 'Nine local AI chat apps to pick from: Jan, Msty, Cherry Studio, Ensu, Chatbox, Page Assist, Open WebUI and LibreChat. Platforms, licence and price.',
  twitterDescription: 'Which app should you pick to chat with a local AI model? Nine chat apps for desktop, phone, browser and your own server, with price, platforms and licence from the app records.',
  intro: 'Nine apps cover most ways to chat with a local AI model on your own computer, phone or server: {app:ai-go}, {app:jan}, {app:msty}, {app:cherry-studio}, {app:ensu}, {app:chatbox}, {app:page-assist}, {app:open-webui} and {app:librechat}. This list tells you which one to pick by what you need first: a free desktop start, more features, a phone app, a browser sidebar or a web interface for your own server. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged as general chat apps.',
  audience: 'People who want an app for chatting with a local AI model on their own computer, phone or server',
  readTime: '8 min read',
  primaryTerm: 'local ai chat apps',
  targetKeywords: ['local ai chat app', 'best local ai chat apps', 'local llm chat app', 'best local ai chatbot', 'offline ai chat app', 'open source ai chat app', 'self-hosted ai chat', 'chatgpt alternative that runs locally'],
  leadAnswerBlock: '**For most people, start with Jan: free, open source, for Mac, Windows and Linux. Pick Msty for local and cloud models together, Ensu for a phone, Chatbox for every device, Page Assist for a browser, and Open WebUI or LibreChat for a self-hosted web interface.**',
  quickAnswer: {
    question: 'What is the best local AI chat app?',
    answer: 'It depends on where you want to chat and how much setup you accept. Jan is the all-round desktop start, Msty and Cherry Studio add polish and features, and Ensu runs models on a phone. Chatbox, Page Assist, Open WebUI and LibreChat mostly connect to a model server such as Ollama or to a hosted model.',
    bullets: [
      'Desktop on Mac, Windows or Linux: Jan (free, Apache 2.0 variant), Msty (freemium, paid licence for work use), Cherry Studio (free, AGPL-3.0).',
      'Phone and every device: Ensu (free, AGPL-3.0) runs models on the phone; Chatbox (free, GPL-3.0) is one app for desktop, phone and web.',
      'Browser: Page Assist (free, MIT) is a sidebar for Chrome, Firefox and Edge that talks to local models.',
      'Your own server: Open WebUI (free, own licence with a branding clause) and LibreChat (free, MIT) are web interfaces for one person or a team.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine local AI chat apps are picked by where you chat and how much setup you accept, with price, platforms and licence read from each app’s directory record.',
    plain: 'A chat app is the window where you talk to a model. “Local” means the model runs on your own computer, phone or server, or the app connects to one you host. Many also offer hosted models, so check the Runs column.',
    items: [
      'Desktop on Mac, Windows or Linux: {app:jan} to start, {app:msty} for local and cloud models side by side, {app:cherry-studio} for agents and tools.',
      'Phone: {app:ensu} runs models on the device; {app:chatbox} is one app for desktop, phone and web that needs a model server or a key.',
      'Browser: {app:page-assist}, a chat sidebar for Chrome, Firefox and Edge.',
      'Your own server: {app:open-webui} or {app:librechat} in a browser, for one person or a team.',
      'Lists for one device (Mac, iPhone, Android) go deeper; this list picks by need.',
      'Several computers sharing the work: {app:ai-go} (Mac, Windows, Linux).',
    ],
  },
  which: {
    title: 'Which Chat App for Which Need',
    text: '**Pick by where you want to chat first, then by how much setup you accept.** Each line names the app to try first.',
    items: [
      '**A free, open-source desktop start on Mac, Windows or Linux:** {app:jan}. **Local and cloud models in one window:** {app:msty}.',
      '**The most features in one desktop app (agents, tools, knowledge bases):** {app:cherry-studio}.',
      '**A phone app that runs the model on the device:** {app:ensu}. **The same chat app on desktop, phone and web, connected to your own server:** {app:chatbox}.',
      '**Chatting in your browser while you read a page:** {app:page-assist}.',
      '**A web interface for your home server or your team:** {app:open-webui}, or {app:librechat} if you want an MIT licence.',
      '**Only one device:** see the lists for [Mac](/power-local-llm/best-local-llm-apps-mac), [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android). The table below also lists phone apps such as {app:private-mind} and {app:pocketpal-ai}.',
      '**More than one computer at home or in a small team:** {app:ai-go}.',
      '**A narrower list:** a separate list with its own picks exists for [open-source apps](/power-local-llm/best-local-ai-chat-apps-open-source), [offline apps](/power-local-llm/best-local-ai-chat-apps-offline) and [Linux](/power-local-llm/best-local-ai-chat-apps-for-linux).',
    ],
  },
  picks: [
    {
      slug: 'jan',
      role: 'Free Open-Source Desktop App to Start With',
      bestFor: 'A free open-source desktop start',
      why: '**Jan is a free, open-source desktop chat app that runs models on your own computer through a built-in llama.cpp engine, with optional connections to cloud providers.** It downloads models from its built-in Hub or from Hugging Face and also offers a local API server and MCP tool support. According to the maker’s [quickstart](https://docs.jan.ai/desktop/quickstart), local models need no API key, while cloud models do.',
      skip: 'Skip it if you want a phone app or a web interface for other people, because the [README](https://github.com/janhq/jan) offers downloads for Windows, macOS and Linux only. The [LICENSE file](https://github.com/janhq/jan/blob/dev/LICENSE) is Apache 2.0 with an added request for attribution, and models carry their own licences.',
    },
    {
      slug: 'msty',
      role: 'Polished Desktop Chat for Local and Cloud Models',
      bestFor: 'Local and cloud models in one window',
      why: '**Msty is a desktop chat app that puts local and cloud models in one window and can compare them side by side with Split Chats.** Knowledge Stacks let you ask questions about your own files. It runs on Mac, Windows and Linux.',
      skip: 'Skip it if you need open-source code or the right to redistribute the app: the maker’s [terms](https://msty.ai/terms) treat distributing the app without written pre-approval as misuse. The same terms allow the free tier for your own, private, non-commercial purposes, so work use calls for a paid licence, and some features are only in the paid tier.',
    },
    {
      slug: 'cherry-studio',
      role: 'Feature-Rich Desktop App With Agents and Tools',
      bestFor: 'The most features on a desktop',
      why: '**Cherry Studio is a free, AGPL-3.0 desktop app that adds agents, MCP tools and knowledge bases to a multi-provider chat.** It works with local models through Ollama and LM Studio and with many hosted providers. Desktop builds exist for Windows, Mac and Linux.',
      skip: 'Skip it if you want one plain chat window: the [README](https://github.com/CherryHQ/cherry-studio) describes an AI workstation with agents, Skills, MCP servers and local knowledge bases, which is more than a simple chat needs. It is a desktop app for one person, so for a shared server look at Open WebUI or LibreChat below.',
    },
    {
      slug: 'ensu',
      role: 'Free Open-Source App for Phone and Computer',
      bestFor: 'Chatting on a phone, no account',
      why: '**Ensu is a free, open-source chat app from Ente Labs that runs downloaded language models on your phone or computer, without an account.** According to the maker’s [FAQ](https://ente.com/help/ensu/faq/), it needs no Ente account and supports image attachments and voice dictation that is transcribed on the device. It runs on iPhone, Android, Mac, Windows and Linux, and its source code is in Ente’s [GitHub repository](https://github.com/ente-io/ente), which is labelled AGPL-3.0.',
      skip: 'Skip it if you want a finished all-rounder today: the maker’s [launch post](https://ente.com/blog/ensu/) says it is currently not as powerful as ChatGPT or Claude Code, and the FAQ says it has no web search and that encrypted chat sync is built but not enabled in the current release. The web version is experimental, and the models you download carry their own licences.',
    },
    {
      slug: 'chatbox',
      role: 'One Chat App on Desktop, Phone and the Web',
      bestFor: 'The same app on every device',
      why: '**Chatbox is a free chat client with apps for Windows, Mac, Linux, iPhone, Android and the web.** It does not run a model itself: you connect your own API keys or a local server such as Ollama. Its [README](https://github.com/chatboxai/chatbox) says the Community Edition is open-sourced under GPLv3.',
      skip: 'Skip it if you want an app that downloads and runs a model by itself, because Chatbox needs a model server or a key. The maker’s [Terms of Service](https://chatboxai.app/en/terms) add conditions on modifying the app and on some commercial uses, and its [Chatbox AI FAQ](https://chatboxai.app/help-center/chatbox-ai-service-faqs) says the separate hosted Chatbox AI service sends your messages to its servers.',
    },
    {
      slug: 'page-assist',
      role: 'Browser Sidebar for Chatting With a Local Model',
      bestFor: 'Chatting inside your browser',
      why: '**Page Assist is a free, MIT-licensed browser extension that adds a chat sidebar and a full-page chat interface for local models.** It works in Chrome, Firefox and Edge and connects to Ollama, Chrome’s built-in model or any OpenAI-compatible endpoint. Its main feature is asking questions about the web page you have open.',
      skip: 'Skip it if you want a stand-alone app: it needs a model source, usually Ollama on your computer, unless you use Chrome’s built-in model. According to its [README](https://github.com/n4ze3m/page-assist), Opera and Arc get only the full-page chat interface, not the sidebar.',
    },
    {
      slug: 'open-webui',
      role: 'Self-Hosted Web Interface for a Home or Team Server',
      bestFor: 'A self-hosted web interface',
      why: '**Open WebUI is a free, self-hosted chat interface that you open in a browser, in front of Ollama or any OpenAI-compatible API.** You install it with Docker or pip, or use its desktop app for Mac, Windows and Linux, and it has built-in document chat and multi-user support. Several people can use it from their own browsers.',
      skip: 'Skip it if you want a zero-setup desktop app for one person. It uses its own licence: the maker’s [licence page](https://docs.openwebui.com/license/) says versions from 0.6.6 add a branding clause and that the licence is not OSI-approved open source, so read it before you rebrand or redistribute the app. LibreChat below is MIT-licensed.',
    },
    {
      slug: 'librechat',
      role: 'MIT-Licensed Self-Hosted Chat for Teams',
      bestFor: 'Self-hosted chat under an MIT licence',
      why: '**LibreChat is a free, MIT-licensed chat platform that you host yourself with Docker and open in a browser.** It connects to local servers such as Ollama and to hosted providers, and it adds agents, MCP tools, file chat and sign-in options for several users. You can run it for yourself or give a team accounts.',
      skip: 'Skip it if you do not want to run a server: you host it yourself, and the [README](https://github.com/danny-avila/LibreChat) bundles Docker Compose stacks for setup. Plan for a Docker setup and regular updates.',
    },
    {
      slug: 'ai-go',
      role: 'One App That Pools the Computers on Your Network',
      bestFor: 'Several computers, one model',
      why: '**AI:GO is a free app from Lablup that, according to [its site](https://go.backend.ai), runs local models and can pool the computers on your network.** It combines model downloads, chat, documents and agents, needs no account and offers a Mac installer, a Windows installer and Linux AppImage, deb and rpm files.',
      skip: 'Skip it if you require published source code, because the builds are Apache-2.0 but the source is not published, or if you have an Intel Mac. The maker names 8 GB of memory as the minimum. A cloud model you add receives your prompt and attached text.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with where you want to chat.** A desktop app, a phone app, a browser sidebar and a web interface on a server are different installs; each pick’s line names its platforms.',
      '**Decide who runs the model.** Jan, Msty and Ensu can download and run a model themselves, while Chatbox, Page Assist, Open WebUI and LibreChat mainly connect to a server such as Ollama or to a hosted API.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model.',
      '**Compare the extras you care about.** Chatting with your own documents, MCP tools, agents, comparing two models side by side and sign-in for several users are in some apps and missing in others, so check the record before you install.',
      '**Check the licence, the setup and the update date.** Licences range from MIT and AGPL-3.0 to a maker’s own terms, a server needs Docker and upkeep, and an app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Chat Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged as a general chat app. It covers desktop apps, phone apps, browser extensions and self-hosted web interfaces, and a few are terminal tools or agent apps whose main job is different, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed, answer quality or how large a model an app can handle.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. The category is large, so the list picks one app per need instead of ranking every app in the table. Each pick’s last update date is shown in its facts line and in the table’s Last update column, and an app with no update for more than three months carries a warning.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing by the app alone.** The app is only the window: the answers come from the model you load, and a small local model can be weaker than a large hosted one, whichever app you use.',
      '**Expecting a large model on a phone.** Phone apps download models that take up storage and use the phone’s memory, so start with a small model and check each app’s page for supported devices.',
      '**Installing a client with no model behind it.** Chatbox, Page Assist, Open WebUI and LibreChat need a model server such as Ollama or a hosted API key before they can answer.',
      '**Assuming “local” means no data goes online.** Check the Runs column and the model setting: a hosted model receives the text you send it.',
      '**Opening a self-hosted server to the internet without a sign-in layer.** If you share Open WebUI or LibreChat beyond your own network, put a VPN or a login in front of it and keep it updated.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI chat app?', a: 'For most people on a computer, Jan: it is free, open source and runs models on Mac, Windows and Linux. For local and cloud models in one window it is Msty, for a phone Ensu, and for a web interface on your own server Open WebUI or LibreChat. The right pick depends on where you want to chat and how much setup you accept.' },
      { q: 'What is the difference between a local chat app and a model runner like Ollama?', a: 'A chat app is the window you type in, while a model runner such as Ollama loads the model and serves it to apps. Some chat apps include their own engine, like Jan, and clients such as Chatbox or Open WebUI connect to a runner. The [run-and-serve guide](/power-local-llm/local-llm-run-serve-compared) compares the runners.' },
      { q: 'Which local AI chat apps work on a phone?', a: 'Ensu runs models on iPhone and Android, and the table also lists {app:private-mind}, {app:off-grid-ai}, {app:layla} and {app:pocketpal-ai}. Chatbox, {app:conduit} and {app:reins} connect a phone to a model on your own computer or server instead. The [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android) lists compare phone apps in depth.' },
      { q: 'Which chat apps can I host for a team?', a: 'Open WebUI and LibreChat are web interfaces you host yourself, and both support several users. LibreChat is MIT-licensed, while Open WebUI uses its own licence with a branding clause. The table also lists {app:lobechat}, {app:libre-webui} and {app:lollms-webui}; a server that several people reach needs a sign-in layer and regular updates.' },
      { q: 'Can I chat with my own documents in a local chat app?', a: 'Some apps can. Msty offers Knowledge Stacks, Cherry Studio knowledge bases, Open WebUI built-in document chat and LibreChat file chat, and the table also lists {app:anythingllm}, which is built for document chat. [Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared) goes deeper.' },
      { q: 'Does a local AI chat app send my data anywhere?', a: 'It can. The Runs column shows Local or Hybrid, and a hybrid app can use a hosted model, which receives the text you send it, or cloud services for single features. Read the data section of the app’s review before you chat about private matters.' },
      { q: 'Are local chat apps as good as ChatGPT?', a: 'The app is only the window, and the answers depend on the model you load. A local model is usually smaller than the largest hosted ones, so some answers will be weaker, and some apps have no web search. PromptQuorum did not benchmark any app for this list; [Local LLMs vs ChatGPT Plus](/local-llms/local-llms-vs-chatgpt-plus) compares the costs.' },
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
      '[Best Local AI App for Non-Technical Users](/power-local-llm/local-ai-app-non-technical-users): a beginner-first list of apps that install without a terminal.',
      '[Best Local LLM Frontends & Chat UIs](/local-llms/best-local-llm-frontends): web and desktop interfaces for Ollama in depth.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac), [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android): the lists for one device.',
      '[Best Open-Source Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-open-source): a separate list for open-source apps with its own picks.',
      '[Best Offline Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-offline): a separate list for offline use with its own picks.',
      '[Best Local AI Chat Apps for Linux](/power-local-llm/best-local-ai-chat-apps-for-linux): a separate list for Linux with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Chat apps', 'Local AI', 'Self-hosting'],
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
  slug: 'best-local-ai-chat-apps',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['general-chat-clients'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
