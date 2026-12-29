import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-chat-apps-open-source/de'
import { copy as fr } from './best-local-ai-chat-apps-open-source/fr'
import { copy as ja } from './best-local-ai-chat-apps-open-source/ja'
import { copy as zh } from './best-local-ai-chat-apps-open-source/zh'
import { copy as es } from './best-local-ai-chat-apps-open-source/es'
import { copy as pt } from './best-local-ai-chat-apps-open-source/pt'
import { copy as ar } from './best-local-ai-chat-apps-open-source/ar'
import { copy as ko } from './best-local-ai-chat-apps-open-source/ko'

// Sub-list of best-local-ai-chat-apps (wave 3): "which open-source chat app should I pick?"
// Question: chat apps whose maker publishes the code under a standard open-source licence, chosen by licence family and use.
// Chat only; the all-category list is best-free-open-source-local-ai-apps. Not a Windows, Mac, iPhone or Android list (owner rule for chat apps).
// Each licence was read on the maker's own repository (LICENSE file or README). Source-available, branding-clause and non-commercial licences are never picks.
// Open WebUI is deliberately not a pick: its licence page says versions from v0.6.6 are not OSI-approved.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Chat Apps: 9 Picks With the Licence Named',
  seoTitle: 'Best Open-Source Local AI Chat Apps: 9 Picks to Try',
  metaDescription: 'Nine open-source local AI chat apps with the licence read from each maker’s repository: Jan, AnythingLLM, GreenCube, LibreChat, Hollama and four more.',
  twitterDescription: 'Which open-source local AI chat app should you pick? Nine apps by licence family (MIT, Apache 2.0, GPL, AGPL) and use, each licence read from the maker’s own repository.',
  intro: 'Nine chat apps publish their code under a standard open-source licence and talk to local models: {app:jan}, {app:anythingllm}, {app:greencube}, {app:librechat}, {app:hollama}, {app:chatbox}, {app:cherry-studio}, {app:ensu} and {app:libre-webui}. This list is about chat apps only, so each pick names the licence its maker’s repository states, the form it comes in (desktop app, phone app, self-hosted server) and what that licence family asks of you. For open-source apps across every job, see [Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps), and for chat apps under any licence the [chat app list](/power-local-llm/best-local-ai-chat-apps). Price, licence and last update come from each app’s directory record, and the table at the end lists all {N} open-source chat apps in the directory.',
  audience: 'People who want a chat app for local AI models whose code is published under an open-source licence, and want to know which licence and which form (desktop, phone, self-hosted) each app has',
  readTime: '8 min read',
  primaryTerm: 'open-source local AI chat apps',
  targetKeywords: ['open source ai chat app', 'open source local ai chat app', 'open source llm chat interface', 'open source frontend for llm', 'open source chatgpt alternative self hosted', 'open source ai chat app mit apache gpl', 'is open webui open source', 'anythingllm open source'],
  leadAnswerBlock: '**For an open-source chat app that runs models on your computer, start with Jan: its repository carries an Apache License 2.0 file. Use AnythingLLM (MIT) for questions about your documents, LibreChat (MIT) for a self-hosted chat for several users, and Hollama (MIT) for a small client to a model server.**',
  quickAnswer: {
    question: 'What is the best open-source local AI chat app?',
    answer: 'It depends on the form and the licence you want. Jan is a desktop app with its own engine under Apache 2.0, AnythingLLM and LibreChat are MIT apps for documents and for self-hosted teams, and Hollama is a small MIT client for Ollama and OpenAI servers. Chatbox, Cherry Studio and Ensu use GPL-3.0 or AGPL-3.0 in their repositories.',
    bullets: [
      'Permissive licences (MIT, Apache 2.0): Jan, AnythingLLM, LibreChat, Hollama and Libre WebUI.',
      'Copyleft licences (GPL-3.0, AGPL-3.0): Chatbox, Cherry Studio and Ensu.',
      'A phone and computer app that runs a downloaded model: Ensu. A self-hosted server for several users: LibreChat or Libre WebUI.',
      'Open WebUI is not on the list: its licence page says versions from v0.6.6 are not OSI-approved open source.',
      'Chat apps under any licence: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine open-source local AI chat apps are picked by licence family and form, with each licence read from the maker’s own repository and price, platforms and update date from the app records.',
    plain: '“Open source” means the maker publishes the code under a standard licence. MIT and Apache 2.0 are permissive, while GPL and AGPL are copyleft and ask you to share the source of versions you distribute or, for AGPL, run as a network service. A licence says nothing about whether the code was audited, and the models an app downloads carry their own licences.',
    items: [
      'Desktop apps with their own engine or document tools: {app:jan} (Apache 2.0) and {app:anythingllm} (MIT).',
      'A desktop app for Windows and Linux with its own engine, under MIT: {app:greencube}.',
      'Self-hosted chat pages: {app:librechat} (MIT) and {app:libre-webui} (Apache 2.0); a small client for an existing model server: {app:hollama} (MIT).',
      'Copyleft apps: {app:chatbox} (GPL-3.0), {app:cherry-studio} (AGPL-3.0) and {app:ensu} (AGPL-3.0 in the repository).',
      'Apps whose licence is not OSI-approved, such as Open WebUI according to its own licence page, are not picks.',
      'Chat apps for one system or for offline use have their own lists, linked in the next section.',
    ],
  },
  which: {
    title: 'Which Open-Source Chat App for Which Need',
    text: '**Pick by the form you want first, then by what the licence family asks of you.** The lines below name the app to try first, and the table shows the licence of every open-source chat app in the directory.',
    items: [
      '**A desktop app that runs models itself, under a permissive licence:** {app:jan}.',
      '**A desktop app for Windows or Linux with its own engine, under the permissive MIT licence:** {app:greencube}.',
      '**Questions about your own documents, with a desktop app or Docker:** {app:anythingllm}.',
      '**A self-hosted chat page for several users:** {app:librechat} for sign-in options and an admin panel, {app:libre-webui} for a workspace with Ollama as the default path.',
      '**A small client for an Ollama or OpenAI-style server:** {app:hollama}, or {app:chatbox} if you want a desktop client with GPL-3.0.',
      '**A feature-rich desktop app or a phone and computer app under AGPL-3.0:** {app:cherry-studio} for agents and knowledge bases, {app:ensu} for a model that runs on your device.',
      '**Chat apps by system or by where the model runs:** [chat apps for Linux](/power-local-llm/best-local-ai-chat-apps-for-linux) and [offline chat apps](/power-local-llm/best-local-ai-chat-apps-offline), or the [Mac](/power-local-llm/best-local-llm-apps-mac), [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android) lists.',
    ],
  },
  picks: [
    {
      slug: 'jan',
      role: 'Apache-2.0 Desktop App That Runs Models Itself',
      bestFor: 'A desktop app with its own engine',
      why: '**Jan is a free desktop chat app that runs models on your own computer, and its repository carries an Apache License 2.0 file.** The [LICENSE](https://github.com/janhq/jan/blob/dev/LICENSE) names Apache License, Version 2.0 for Menlo Research, and the [README](https://github.com/janhq/jan) adds optional cloud providers, MCP tools and a local OpenAI-compatible server.',
      skip: 'Skip it if you need a licence file that is plain Apache 2.0: the LICENSE adds a request for attribution in user-facing documentation to the standard text, and the directory records it as “Apache 2.0 (variant)”. Read the file before you redistribute the app inside your own product.',
    },
    {
      slug: 'anythingllm',
      role: 'MIT Desktop and Docker App for Chatting With Your Documents',
      bestFor: 'Questions about your own documents',
      why: '**AnythingLLM is a free chat app with a built-in document workflow, and its repository carries a standard MIT licence.** The [README](https://github.com/Mintplex-Labs/anything-llm) lists a desktop app for Mac, Windows and Linux, a Docker version, an engine that runs local models on CPU or GPU, support for many cloud providers and LanceDB as the default vector database.',
      skip: 'Skip it if you need accounts and roles in the desktop app: the README marks multi-user support, custom roles and the embeddable chat widget as Docker version only. It also says telemetry is anonymous and can be switched off, and that using an outside model or database connects to that provider.',
    },
    {
      slug: 'greencube',
      role: 'Free MIT App for Windows and Linux With Its Own Engine',
      bestFor: 'A permissive desktop app with its own engine',
      why: '**GreenCube is a free desktop AI app under the MIT licence for Windows and Linux, and its own site says that after it downloads the AI once, it works fully offline.** The [your-data page](https://greencube.app/your-data) says that, the [download page](https://greencube.app/download) lists 8 GB of memory and says no graphics card is needed, the [repository](https://github.com/greencube-ai/greencube) carries the MIT licence, and the [v0.1.58 release](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) lists a Linux AppImage and a .deb package.',
      skip: 'Skip it if you need email, Google or bookings on Linux: the maker’s [connections page](https://greencube.app/connections) says these are not ready there yet. The first run also downloads a model of a few GB and an optional web search switch uses the internet, so check the Runs column.',
    },
    {
      slug: 'librechat',
      role: 'MIT Self-Hosted Chat Platform for Several Users',
      bestFor: 'A self-hosted chat for several users',
      why: '**LibreChat is a free, self-hosted chat platform whose LICENSE file is the standard MIT text with no extra conditions.** The [README](https://github.com/danny-avila/LibreChat) shows Docker and Helm files, OAuth2, LDAP and email sign-in, an admin panel for users and roles, Ollama among the providers and support for any OpenAI-compatible API.',
      skip: 'Skip it if you want a desktop app: it runs as a server that you open in a browser, and the directory lists only the web platform. Its provider list names hosted services first, so a local model needs Ollama or another OpenAI-compatible server behind it.',
    },
    {
      slug: 'hollama',
      role: 'Small MIT Chat Interface for Ollama and OpenAI Servers',
      bestFor: 'A minimal client for a model server',
      why: '**Hollama is a free, minimal chat app released under the MIT licence that runs in the browser, as a desktop app or in Docker.** Its [README](https://github.com/fmaclen/hollama) lists support for Ollama and OpenAI servers, multi-server support, desktop downloads for macOS, Windows and Linux, and import and export of the data it stores in your browser.',
      skip: 'Skip it if you want the app to run models by itself: it connects to servers you already run. The README says chats are stored in the browser, so use its export if you want a copy.',
    },
    {
      slug: 'chatbox',
      role: 'GPL-3.0 Community Edition Client for Windows, Mac and Linux',
      bestFor: 'A desktop client for a model server',
      why: '**Chatbox is a free chat client whose README calls this release the Community Edition and says it is open-sourced under the GPLv3 licence.** The [README](https://github.com/chatboxai/chatbox) says it is available on Windows, Mac and Linux and lists Ollama among its providers, so you connect it to a model server or an API key.',
      skip: 'Skip it if you want the whole product to be open source: the README says code is synced between this repository and the maker’s pro repository, so the Community Edition is one edition of the app. GPL-3.0 also asks you to share the source of versions you distribute.',
    },
    {
      slug: 'cherry-studio',
      role: 'AGPL-3.0 Desktop App With Agents, MCP and Knowledge Bases',
      bestFor: 'One client for local and hosted models',
      why: '**Cherry Studio is a free desktop app under the GNU Affero General Public License 3.0, and its LICENSE file is the standard text with no commercial clause or user limit.** The [README](https://github.com/CherryHQ/cherry-studio) describes local models through Ollama and LM Studio next to many hosted providers, with agents, MCP servers and knowledge bases.',
      skip: 'Skip it if your organisation avoids the AGPL: section 13 of the [licence](https://github.com/CherryHQ/cherry-studio/blob/main/LICENSE) says that if you modify the software and users interact with it over a network, you must offer them the source of your version. The README also says cloud providers receive the content of your requests.',
    },
    {
      slug: 'ensu',
      role: 'Open-Source Chat App That Runs a Downloaded Model on Phone and Computer',
      bestFor: 'A model on your phone and computer',
      why: '**Ensu is a free chat app from Ente that runs a downloaded model on your device, and Ente’s FAQ says it is fully open source.** The [FAQ](https://ente.com/help/ensu/faq/) lists iOS, Android, macOS, Windows, Linux and an experimental web version, and says Ensu does not currently need an Ente account. The LICENSE file of Ente’s [repository](https://github.com/ente-io/ente) is the AGPL-3.0.',
      skip: 'Skip it if you need the licence stated for Ensu itself: Ente’s FAQ and announcement call the app open source without naming a licence, so the repository’s AGPL-3.0 file is the licence text found. The model downloads on first launch, so the first start needs a connection.',
    },
    {
      slug: 'libre-webui',
      role: 'Apache-2.0 Self-Hosted Workspace With Ollama as the Default Path',
      bestFor: 'A self-hosted workspace for Ollama',
      why: '**Libre WebUI is a free, self-hosted chat workspace, and its README says it is licensed under the Apache License 2.0.** The [README](https://github.com/libre-webui/libre-webui) lists npx, Docker, Helm and a desktop client as install routes, names Ollama as the default local path, mentions llama.cpp and MLX LM, and says the app ships without application telemetry or analytics.',
      skip: 'Skip it if the chat must stay on your own machine: the README says that with remote providers prompts, responses, documents and tool results may be sent to that provider, and that its Work tasks have outbound internet access by design.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Licence Family, Form and Where the Model Runs',
    items: [
      '**Read the licence family first.** MIT and Apache 2.0 are permissive and ask mainly for the copyright notice, while GPL-3.0 and AGPL-3.0 are copyleft and ask you to share the source of versions you distribute; AGPL also covers modified versions run as a network service. This is general information, not legal advice.',
      '**Pick the form you will use.** A desktop app runs on one computer, a self-hosted server such as LibreChat or Libre WebUI serves several users through a browser, and Ensu also comes as a phone app.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model.',
      '**Open the licence on the maker’s repository, not only the review.** Jan’s file adds an attribution request, Chatbox’s README names a Community Edition and Ensu’s licence is found only in the repository; the table shows the directory’s label.',
      '**Remember that the model has its own licence.** An app’s licence covers the app; the models it downloads or calls carry their own terms.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Chat Apps in the Directory',
    text: 'This table lists every free app with a PromptQuorum review that is tagged as a general chat app and whose licence label is a standard open-source licence such as MIT, Apache 2.0, GPL or AGPL. It also contains terminal tools, agent apps and server-side chat pages next to the picks, so use the Platforms, Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give licence and platforms, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'An app counts as open source here when its maker’s own repository or documentation names a standard open-source licence, and each pick links the page that states it. Apps with source-available, branding-clause or non-commercial licences are not picks. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed or answer quality.',
      'An app is only listed with its own PromptQuorum review, and the category is large, so the list picks apps by licence family and form instead of ranking every app in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “the code is visible” as “open source”.** Some licences publish the source but add terms. Open WebUI’s own [licence page](https://docs.openwebui.com/license/) says that from version 0.6.6 its licence is not an OSI-approved open-source licence because it adds a branding clause, so it is not a pick here.',
      '**Reading “open source” as “audited” or “safe”.** A licence says what you may do with the code, not that anyone reviewed it. Install from the maker’s official page and read what an app can access; this is general information, not a security guarantee.',
      '**Mixing up the app licence and the model licence.** An app’s licence covers the app. The models it downloads or calls carry their own licences, and some limit commercial use, so check the model’s page too.',
      '**Skipping the copyleft conditions.** GPL-3.0 and AGPL-3.0 ask you to share the source of versions you distribute, and AGPL section 13 covers modified versions that users reach over a network. Read the licence text if you plan to change an app or offer it to others; this is not legal advice.',
      '**Assuming “local” means no data goes online.** Check the Runs column: Cherry Studio’s README says cloud providers receive the content of your requests, and Libre WebUI’s says remote providers may receive prompts and documents.',
      '**Letting an agent act on your files without a look.** Apps with agent or tool features, such as Cherry Studio, can change files, so review permissions and changes before you accept them.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained, whatever its licence.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI chat app?', a: 'Start with Jan: its repository carries an Apache License 2.0 file and the app runs models itself. AnythingLLM suits documents, LibreChat and Libre WebUI suit self-hosted use, Hollama and Chatbox are clients for a model server, and Cherry Studio and Ensu use AGPL-3.0 in their repositories. The right pick depends on the form and the licence family you want.' },
      { q: 'Which of these apps use permissive licences and which use copyleft?', a: 'Jan and Libre WebUI use Apache 2.0, and AnythingLLM, LibreChat and Hollama use MIT; these are permissive. Chatbox uses GPL-3.0, and Cherry Studio and Ensu use AGPL-3.0 in their repositories; these are copyleft. The table shows the label the directory records for each app.' },
      { q: 'Is Open WebUI open source?', a: 'Its source code is public, but the maker’s own [licence page](https://docs.openwebui.com/license/) says that versions from v0.6.6 are not under an OSI-approved open-source licence because of a branding clause. For that reason it is not a pick on this page; LibreChat (MIT) and Libre WebUI (Apache 2.0) are the self-hosted picks here.' },
      { q: 'Does open source mean the chat app is private or safe?', a: 'No. A licence only says what you may do with the code. Privacy depends on where the model runs and what the app sends, so check the Runs column and the maker’s notes, and treat the code being public as a chance to check, not as proof.' },
      { q: 'Are the models these apps run open source too?', a: 'Not necessarily. An app’s licence covers the app, while each model has its own terms, and “open weights” is not the same as open source. Check the model’s licence page before you use it in a product.' },
      { q: 'Can I use these apps at work?', a: 'Often yes, but the answer depends on the licence and on what you do with the app. Permissive licences ask mainly for the notice; GPL-3.0 and AGPL-3.0 add conditions if you distribute or serve a modified version. Read the licence text or ask your legal team; this page is not legal advice.' },
      { q: 'Do these chat apps run models locally?', a: 'Jan and Ensu run downloaded models on your device, and AnythingLLM’s README names a built-in engine for local models. The others connect to servers you run or to hosted providers, and the Runs column shows Local or Hybrid for each. For chat apps by system or by where the model runs, see the [Linux chat apps list](/power-local-llm/best-local-ai-chat-apps-for-linux) and the [offline chat apps list](/power-local-llm/best-local-ai-chat-apps-offline).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, licence file or store listing, linked from its pick and from its PromptQuorum review.',
      'Pages read for this list: the licence files and READMEs of [Jan](https://github.com/janhq/jan), [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm), [LibreChat](https://github.com/danny-avila/LibreChat), [Hollama](https://github.com/fmaclen/hollama), [Chatbox](https://github.com/chatboxai/chatbox), [Cherry Studio](https://github.com/CherryHQ/cherry-studio) and [Libre WebUI](https://github.com/libre-webui/libre-webui), Ente’s [Ensu FAQ](https://ente.com/help/ensu/faq/) and [repository](https://github.com/ente-io/ente), and Open WebUI’s [licence page](https://docs.openwebui.com/license/).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the parent list with picks for desktop, phone, browser and server.',
      '[Best Local AI Chat Apps for Linux](/power-local-llm/best-local-ai-chat-apps-for-linux) and [Best Offline Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-offline): the sibling lists by system and by where the model runs.',
      '[Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): open-source apps for every job; this page is only about chat.',
      '[Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines): the apps that load and serve the models a chat client talks to.',
      '[Best Open-Source Alternatives to ChatGPT Plus](/prompt-bites/best-open-source-alternatives-to-chatgpt-plus): the models, rather than the apps, behind an open-source ChatGPT replacement.',
      '[Easiest Local AI App for Windows, Mac and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux): a narrower comparison of three beginner-friendly chat apps across three systems.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Chat apps', 'Open source', 'Local AI'],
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
  slug: 'best-local-ai-chat-apps-open-source',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-chat-apps',
  roundup: { cats: ['general-chat-clients'], openSource: true, include: ['jan'], exclude: ['panelize', 'lumabrowser', 'capka', 'fabric', 'open-science-desktop'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
