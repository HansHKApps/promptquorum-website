import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-chat-apps-for-linux/de'
import { copy as fr } from './best-local-ai-chat-apps-for-linux/fr'
import { copy as ja } from './best-local-ai-chat-apps-for-linux/ja'
import { copy as zh } from './best-local-ai-chat-apps-for-linux/zh'
import { copy as es } from './best-local-ai-chat-apps-for-linux/es'
import { copy as pt } from './best-local-ai-chat-apps-for-linux/pt'
import { copy as ar } from './best-local-ai-chat-apps-for-linux/ar'
import { copy as ko } from './best-local-ai-chat-apps-for-linux/ko'

// Sub-list of best-local-ai-chat-apps (wave 3): "which chat app should I pick on Linux?"
// Question: chat with a local model on a Linux desktop or home server, chosen by the install route each maker documents
// (Flatpak, .deb, .rpm, AppImage, Snap, pip, Docker). Not the one-app-per-job list best-local-ai-apps-for-linux.
// Install routes, driver and sandbox notes are the makers' own words (docs, READMEs, release pages read 2026-12-26).
export const en: ListCopy = {
  title: 'Best Local AI Chat Apps for Linux: 10 Picks for Flatpak, AppImage and Docker',
  seoTitle: 'Best Local AI Chat Apps for Linux: 10 Picks to Try',
  metaDescription: 'Ten local AI chat apps for Linux: Jan, Alpaca, Newelle, Chatbox, GreenCube, PyGPT, Open WebUI and more, with the install routes each maker names.',
  twitterDescription: 'Which local AI chat app should you pick on Linux? Ten apps by install route (Flatpak, .deb, AppImage, Snap, pip, Docker), with price, platforms and licence from the app records.',
  intro: 'Ten apps cover the main ways to chat with a local AI model on a Linux desktop or home server: {app:ai-go}, {app:jan}, {app:alpaca}, {app:newelle}, {app:cherry-studio}, {app:deepchat}, {app:chatbox}, {app:greencube}, {app:pygpt} and {app:open-webui}. This list is about chat apps on Linux, so each pick names the install routes its maker documents (Flatpak, .deb, .rpm, AppImage, Snap, pip or Docker) and what the maker says about drivers and sandboxing. For one app per job on Linux, see the [Linux list for every job](/power-local-llm/best-local-ai-apps-for-linux), and for all systems the [chat app list](/power-local-llm/best-local-ai-chat-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} chat apps whose record lists Linux.',
  audience: 'Linux users who want an app for chatting with a local AI model and care about how it installs: Flatpak, .deb, AppImage, Snap, pip or Docker',
  readTime: '8 min read',
  primaryTerm: 'local AI chat apps for Linux',
  targetKeywords: ['local ai chat app linux', 'best local llm chat app linux', 'ollama frontend linux', 'ollama gui linux', 'alpaca linux', 'linux ai chat app appimage', 'open source ai chat app linux', 'ai chatbot desktop linux'],
  leadAnswerBlock: '**For a chat app on Linux, start with Jan: its maker documents Flatpak, .deb and AppImage installs, and the app runs models by itself. Pick Alpaca or Newelle for a Flatpak from Flathub, and Open WebUI for a chat page on a home server or a team machine.**',
  quickAnswer: {
    question: 'What is the best local AI chat app for Linux?',
    answer: 'It depends on how you want to install the app and whether it brings its own engine. Jan runs models itself and offers Flatpak, .deb and AppImage installs, Alpaca and Newelle are Flatpaks from Flathub, and Cherry Studio, DeepChat and Chatbox come as AppImage or .deb files. Open WebUI is a browser interface for a server.',
    bullets: [
      'Own engine and three install routes: Jan (free; Flatpak, .deb or AppImage).',
      'Flatpak from Flathub: Alpaca (an Ollama client for GNOME) and Newelle (voice, documents and tools).',
      'AppImage, .deb or .rpm: Cherry Studio, DeepChat and Chatbox. Snap, AppImage or pip: PyGPT.',
      'A chat page in the browser for a home server or a team: Open WebUI, with Docker, pip or a desktop app.',
      'Chat apps for every system: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten local AI chat apps for Linux are picked by install route and engine, with each maker’s package formats named and price, platforms and licence read from the app records.',
    plain: 'A chat app is the window where you talk to a model. On Linux, apps reach you as a Flatpak, a .deb or .rpm package, an AppImage, a Snap, a pip package or a Docker image, so the install line of each pick matters. “Local” means the model runs on your own computer or server, and some apps also connect to hosted models, so check the Runs column.',
    items: [
      'An app that runs models itself: {app:jan}. An Ollama client as a Flatpak: {app:alpaca}. Chat with voice, documents and tools: {app:newelle}.',
      'AppImage, .deb or .rpm builds: {app:cherry-studio}, {app:deepchat} and {app:chatbox}. Snap, AppImage or pip: {app:pygpt}.',
      'A free MIT-licensed app with its own engine, as an AppImage or .deb: {app:greencube}.',
      'A web chat page for a server: {app:open-webui}, with Docker, pip or a desktop app.',
      'GPU and sandbox notes differ per app; the picks quote each maker, and this page sets no minimums.',
      'Chat apps by licence or by where the model runs have their own lists, linked in the next section.',
      'Several computers sharing the work: {app:ai-go} (Mac, Windows, Linux).',
    ],
  },
  which: {
    title: 'Which Chat App for Which Linux Setup',
    text: '**Pick by how you want to install the app first, then by whether it brings its own engine.** This page covers chat apps on Linux; the [chat list for every system](/power-local-llm/best-local-ai-chat-apps) has the wider spread, and each line below names the app to try first.',
    items: [
      '**A chat app that runs models itself and installs from Flathub, as a .deb or as an AppImage:** {app:jan}.',
      '**A Flatpak from Flathub that talks to Ollama:** {app:alpaca}. **A Flatpak with voice chat, documents and tools:** {app:newelle}.',
      '**An AppImage, .deb or .rpm on Ubuntu, Debian or Fedora:** {app:cherry-studio} for agents, MCP servers and knowledge bases, {app:deepchat} to manage Ollama models from a window, {app:chatbox} for a plain client.',
      '**A free, MIT-licensed app with a built-in engine, as an AppImage or .deb:** {app:greencube}.',
      '**A Snap, an AppImage or a pip install:** {app:pygpt}.',
      '**A chat page for a home server or a team, with Docker or pip:** {app:open-webui}.',
      '**More than one computer at home or in a small team:** {app:ai-go}.',
      '**Chat apps by licence or by where the model runs:** the [open-source chat apps](/power-local-llm/best-local-ai-chat-apps-open-source) and [offline chat apps](/power-local-llm/best-local-ai-chat-apps-offline) lists. **Another system:** the [Mac](/power-local-llm/best-local-llm-apps-mac), [iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Android](/power-local-llm/best-local-llm-apps-android) lists.',
    ],
  },
  picks: [
    {
      slug: 'jan',
      role: 'Chat App With Its Own Engine and Three Linux Install Routes',
      bestFor: 'A desktop app that runs models itself',
      why: '**Jan is a free chat app that runs models on your own computer with its own engine, and its Linux guide names three ways to install it: Flatpak, a .deb package and an AppImage.** The maker’s [Linux install guide](https://docs.jan.ai/desktop/install/linux) calls Flatpak from Flathub the recommended route and describes NVIDIA support with a bundled CUDA 13 engine and a Vulkan fallback for other graphics drivers. The [README](https://github.com/janhq/jan) adds optional cloud providers, MCP tools and a local OpenAI-compatible server.',
      skip: 'Skip it if your computer is old or short on memory: the install guide lists a CPU with AVX2 and 8 GB of memory as the minimum. The guide also says the in-app updater is off for the Flatpak and does not update the .deb, so those routes update through Flathub or by installing a newer file.',
    },
    {
      slug: 'alpaca',
      role: 'GNOME Flatpak for Chatting With Ollama Models',
      bestFor: 'A Flatpak client for Ollama',
      why: '**Alpaca is a free GPL-3.0 chat app built for the GNOME desktop that you install as a Flatpak from Flathub.** Its [README](https://github.com/Jeffser/Alpaca) calls it an Ollama client for managing and chatting with several models, and its [Flathub listing](https://flathub.org/apps/com.jeffser.Alpaca) shows x86_64 and aarch64 builds and describes image, plain-text and PDF recognition and chat import and export.',
      skip: 'Skip it if you want to install some other way: the maker’s [install wiki](https://github.com/Jeffser/Alpaca/wiki/Installation) calls Flathub and the Flatpak bundles on its releases page official and the AUR and Nix packages unofficial, and says the AUR install is not sandboxed. The README also says the project is not affiliated with Ollama.',
    },
    {
      slug: 'newelle',
      role: 'Flathub Chat Assistant With Voice, Documents and Tools',
      bestFor: 'Chat with voice and documents',
      why: '**Newelle is a free GPL-3.0 chat assistant for Linux that its README recommends installing from Flathub.** The [README](https://github.com/qwersyk/Newelle) says you can download local models inside the app and run them with Llama.cpp or Ollama, chat with your own documents and talk hands-free, and it describes a Nix route and a source build as other ways to get it.',
      skip: 'Skip it if you need the app to reach all your files: the README says the Flathub version is limited to its own folder and that widening file or terminal access lowers security. It also describes connecting other model providers, so check the Runs column and your settings if the chat must stay on your computer.',
    },
    {
      slug: 'cherry-studio',
      role: 'Feature-Rich Client With AppImage, .deb and .rpm Builds',
      bestFor: 'One client for local and hosted models',
      why: '**Cherry Studio is a free AGPL-3.0 desktop app that connects local models through Ollama and LM Studio and many hosted providers, with agents, MCP servers and knowledge bases.** The maker’s [GitHub releases page](https://github.com/CherryHQ/cherry-studio/releases/latest) lists AppImage, .deb and .rpm files for x64 and arm64 Linux, so it covers both .deb-based and .rpm-based distributions.',
      skip: 'Skip it if you want one plain chat window or Linux-specific setup notes: the [README](https://github.com/CherryHQ/cherry-studio) describes a larger workstation and gives no Linux install steps. It also says cloud providers receive the content of your requests, so a hosted model is a separate choice.',
    },
    {
      slug: 'deepchat',
      role: 'Apache-2.0 Client That Manages Ollama Models in a Window',
      bestFor: 'Managing Ollama models from a window',
      why: '**DeepChat is a free Apache-2.0 desktop chat and agent client with built-in management of Ollama model downloads and runs.** Its [README](https://github.com/ThinkInAIXYZ/deepchat) lists AppImage and .deb builds for amd64 and arm64, calls it local-first and says local data storage reduces the risk of leaking information.',
      skip: 'Skip it on an older distribution: the README says the bundled OCR component needs glibc 2.38 with a recent libstdc++ on both architectures. Cloud providers such as OpenAI or Gemini need a network connection, so check the Runs column.',
    },
    {
      slug: 'chatbox',
      role: 'Plain Client for an Ollama Server or Your Own Keys',
      bestFor: 'A plain client for a model server',
      why: '**Chatbox is a free chat client for Windows, Mac and Linux, and its README calls this release the Community Edition under GPLv3.** Its [README](https://github.com/chatboxai/chatbox) tells Linux users to download an AppImage and lists Ollama among the providers, and its [install page](https://chatboxai.app/en/install) points to bringing your own API key, so plan for a model server or a key rather than a model that downloads itself.',
      skip: 'Skip it if you want to be sure of the package type before you download: the README names an AppImage for x64, while the [latest release page](https://github.com/chatboxai/chatbox/releases/latest) lists .deb packages for x86_64 and arm64, so open the releases and pick the file that matches your system.',
    },
    {
      slug: 'greencube',
      role: 'Free MIT App With a Built-In Engine and AppImage or .deb Installs',
      bestFor: 'A free app with a built-in engine',
      why: '**GreenCube is a free desktop AI app under the MIT licence for Windows and Linux, and its own site says that after it downloads the AI once, it works fully offline.** The [your-data page](https://greencube.app/your-data) says that, the [download page](https://greencube.app/download) lists 8 GB of memory and says no graphics card is needed, the [repository](https://github.com/greencube-ai/greencube) carries the MIT licence, and the [v0.1.58 release](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) lists a Linux AppImage and a .deb package.',
      skip: 'Skip it if you need email, Google or bookings on Linux: the maker’s [connections page](https://greencube.app/connections) says these are not ready there yet. The first run also downloads a model of a few GB and an optional web search switch uses the internet, so check the Runs column.',
    },
    {
      slug: 'pygpt',
      role: 'Desktop Assistant With Snap, AppImage and pip Installs',
      bestFor: 'Snap, AppImage or pip',
      why: '**PyGPT is a free, MIT-licensed desktop assistant whose README documents four Linux install routes: a prebuilt archive, an AppImage, a Snap and a PyPI package, plus a source build.** The [README](https://github.com/szczyglis-dev/py-gpt) says local models served through Ollama need no API keys, and the PyPI route needs Python 3.10 to 3.13.',
      skip: 'Skip it if you want the Snap to work without setup: the README says camera, microphone, audio and Docker access in the Snap each need a separate snap connect command. The prebuilt archive needs glibc 2.35 or newer, and models from online providers need a network connection and a key.',
    },
    {
      slug: 'open-webui',
      role: 'Browser Chat Page for a Linux Server, With Docker, pip or a Desktop App',
      bestFor: 'A chat page for a home server',
      why: '**Open WebUI is a free chat interface that you open in a browser, and the maker’s docs call Linux the recommended platform for production.** The [quick start](https://docs.openwebui.com/getting-started/quick-start/) documents Docker, a pip install on Python 3.11 or 3.12 and Kubernetes with Helm, and the separate [desktop app](https://github.com/open-webui/desktop) lists .deb, AppImage, Snap and Flatpak packages for x64 and ARM64 Linux.',
      skip: 'Skip it if you need a standard open-source licence or an AMD GPU image: the [licence page](https://docs.openwebui.com/license/) says versions from v0.6.6 are not OSI-approved open source because of a branding clause, and the quick start says there is no ROCm image, so AMD users run Ollama’s ROCm image for GPU inference.',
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
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Install Route, Engine, Drivers and Sandbox',
    items: [
      '**Start with the package format your system uses.** The makers document Flathub, .deb, .rpm, AppImage, Snap, pip and Docker routes; each pick’s text names the ones its maker lists, and the file must match your distribution and CPU architecture.',
      '**Decide whether the app brings its own engine.** Jan runs models itself, Alpaca’s README calls it an Ollama client, and Chatbox and Open WebUI connect to a server or a key, so you may need to install Ollama first.',
      '**Read the driver notes before you install.** Jan’s guide names the NVIDIA driver with a bundled CUDA 13 engine and a Vulkan fallback, and Open WebUI’s docs name CUDA images and say there is no ROCm image; follow the maker’s wording, not a general rule.',
      '**Check the sandbox.** A Flatpak limits what the app can reach, and Newelle’s README says widening that access lowers security; Alpaca’s wiki says its AUR install is not sandboxed, and PyGPT’s Snap needs connect commands for the microphone and camera.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model.',
      '**Plan the updates.** Jan’s Flatpak updates through Flathub, its AppImage has an updater and its .deb needs a newer file; an app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Chat Apps for Linux in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged as a general chat app and whose record lists Linux under platforms. It also contains terminal tools, agent apps and server-side chat pages next to desktop apps, so use the Platforms, Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s documentation, README, release page or store listing, read for Linux support, install route and stated driver or sandbox notes, and linked in the picks. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed or answer quality, and no maker page read for it states Wayland or X11 support.',
      'An app is only listed with its own PromptQuorum review, and the category is large, so the list picks one app per install route and need instead of ranking every app in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Downloading a file that does not match your system.** Chat apps ship as Flatpak, .deb, .rpm, AppImage or Snap, for x86_64 and sometimes arm64; Chatbox’s README and release page, for example, name different formats, so read the maker’s page for the file that matches your distribution and CPU.',
      '**Installing a client with no model behind it.** Alpaca, Chatbox and Open WebUI connect to a model server such as Ollama or to an API key before they can answer, while Jan can download and run models itself.',
      '**Assuming “local” means no data goes online.** Check the Runs column and the model setting: Newelle’s README describes connecting other model providers, Cherry Studio’s README says cloud providers receive request content, and a hosted model receives the text you send it.',
      '**Widening a sandbox without thinking.** Newelle’s README says giving its Flatpak access to your files or terminal lowers security, and agent features in apps such as Cherry Studio and DeepChat can act on your files, so review permissions and changes before you accept them. This is general information, not security advice.',
      '**Expecting a large model on weak hardware.** Jan’s guide lists a CPU with AVX2 and 8 GB of memory as the minimum, and a model takes disk space and memory on top of the app, so start with a small model.',
      '**Opening a server to the internet without a sign-in layer.** If you share Open WebUI beyond your own network, put a VPN or a login in front of it and keep it updated.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI chat app for Linux?', a: 'Start with Jan: its maker documents Flatpak, .deb and AppImage installs and the app runs models by itself. Alpaca and Newelle are the Flatpak picks from Flathub, Cherry Studio, DeepChat and Chatbox are AppImage or .deb apps, PyGPT offers Snap, AppImage and pip, and Open WebUI is a browser interface for a server. The right pick depends on your install route and engine.' },
      { q: 'Which of these chat apps install as a Flatpak?', a: 'Alpaca and Newelle are installed from Flathub according to their READMEs, and Jan’s Linux guide calls Flatpak from Flathub its recommended route. The Open WebUI desktop app lists Flatpak among its Linux packages. Cherry Studio, DeepChat and Chatbox name AppImage, .deb or .rpm files instead.' },
      { q: 'Do I need Ollama to use these chat apps?', a: 'It depends on the app. Jan runs models with its own engine, Newelle can run local models with Llama.cpp or Ollama, DeepChat manages Ollama downloads, and Alpaca’s README calls it an Ollama client. Chatbox and Open WebUI mainly connect to Ollama or another server or key. The [Linux list for every job](/power-local-llm/best-local-ai-apps-for-linux) covers Ollama itself.' },
      { q: 'Do these chat apps need a GPU or special drivers?', a: 'It depends on the app, and the makers word it differently. Jan’s guide names the NVIDIA driver with a bundled CUDA 13 engine and a Vulkan fallback, and Open WebUI’s docs describe CUDA images that need the NVIDIA Container Toolkit and say there is no ROCm image. The other pages read for this list give no driver steps, and this page sets no minimums.' },
      { q: 'Do these chat apps work on Wayland and X11?', a: 'The maker pages read for this list do not state Wayland or X11 support for any of the ten picks, so this page makes no claim either way. Check each project’s documentation or issue tracker for your desktop session before you rely on a feature such as global shortcuts.' },
      { q: 'How do these chat apps update on Linux?', a: 'It depends on the route. Jan’s Flatpak updates through Flathub, its AppImage has an updater and its .deb needs a newer file; PyGPT’s README describes sudo snap refresh for the Snap. Check each maker’s page for the route you chose.' },
      { q: 'Are these Linux chat apps free?', a: 'All ten are listed as free in the directory records, and the table shows each licence. Open WebUI’s licence page says its licence from v0.6.6 is not OSI-approved open source, and models an app downloads carry their own licences. Check each review for optional paid parts such as hosted services.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its pick and from its PromptQuorum review.',
      'Pages read for this list: [Jan’s Linux install guide](https://docs.jan.ai/desktop/install/linux) and [README](https://github.com/janhq/jan), the [Alpaca README](https://github.com/Jeffser/Alpaca), [install wiki](https://github.com/Jeffser/Alpaca/wiki/Installation) and [Flathub listing](https://flathub.org/apps/com.jeffser.Alpaca), the [Newelle README](https://github.com/qwersyk/Newelle), [Cherry Studio’s README](https://github.com/CherryHQ/cherry-studio) and [releases](https://github.com/CherryHQ/cherry-studio/releases/latest), the [DeepChat README](https://github.com/ThinkInAIXYZ/deepchat), the [Chatbox README](https://github.com/chatboxai/chatbox) and [releases](https://github.com/chatboxai/chatbox/releases/latest), the [PyGPT README](https://github.com/szczyglis-dev/py-gpt), and Open WebUI’s [quick start](https://docs.openwebui.com/getting-started/quick-start/), [licence page](https://docs.openwebui.com/license/) and [desktop app](https://github.com/open-webui/desktop).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the parent list with picks for desktop, phone, browser and server.',
      '[Best Open-Source Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-open-source) and [Best Offline Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-offline): the sibling lists by licence and by where the model runs.',
      '[Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux): one app per job on Linux, from speech to images and code; this page is only about chat.',
      '[Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines): the apps that load and serve the models a chat client talks to.',
      '[Best Local LLM Frontends & Chat UIs](/local-llms/best-local-llm-frontends): web and desktop interfaces for Ollama in depth.',
      '[Easiest Local AI App for Windows, Mac and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux): a narrower comparison of three beginner-friendly chat apps across three systems.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Chat apps', 'Linux', 'Local AI'],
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
  slug: 'best-local-ai-chat-apps-for-linux',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-chat-apps',
  roundup: { cats: ['general-chat-clients'], plat: 'linux', exclude: ['panelize', 'conduit', 'nosignal-ai', 'capka', 'lumabrowser'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
