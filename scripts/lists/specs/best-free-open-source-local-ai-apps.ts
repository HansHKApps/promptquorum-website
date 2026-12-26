import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-free-open-source-local-ai-apps/de'
import { copy as fr } from './best-free-open-source-local-ai-apps/fr'
import { copy as ja } from './best-free-open-source-local-ai-apps/ja'
import { copy as zh } from './best-free-open-source-local-ai-apps/zh'
import { copy as es } from './best-free-open-source-local-ai-apps/es'
import { copy as pt } from './best-free-open-source-local-ai-apps/pt'
import { copy as ar } from './best-free-open-source-local-ai-apps/ar'
import { copy as ko } from './best-free-open-source-local-ai-apps/ko'

// Audience list (wave 1): free and open-source apps. Question answered: "which free, open-source local AI apps should I install?"
// One pick per job (chat, engine, documents, images, speech to text, code, text to speech, photos); the job lists are the detail pages.
// "Free" = no payment needed for the use described. "Open source" = a standard licence as the maker's own repository or documentation states it.
// Source-available, non-commercial and custom licences are never picks (Open WebUI is the named example in Common Mistakes).
// Not touched on purpose: the frozen title-test apps (LM Studio is not mentioned at all so this page cannot compete for its test queries).
export const en: ListCopy = {
  title: 'Best Free and Open Source Local AI Apps: 8 Picks for Chat, Voice, Images and Code',
  seoTitle: 'Best Free and Open Source Local AI Apps: 8 Picks by Job',
  metaDescription: 'Eight free, open-source local AI apps, one per job: Ensu, Ollama, AnythingLLM, ComfyUI, Vibe, Nanocoder, Parrot and Immich, with licences from the makers.',
  twitterDescription: 'Which free, open-source local AI apps should you install? Eight picks, one per job, each with a licence read from the maker’s own repository or documentation.',
  intro: 'Eight apps cover the main jobs of local AI for free under an open-source licence: {app:ensu} for chat, {app:ollama} as the engine, {app:anythingllm} for your documents, {app:comfyui} for images, {app:vibe-transcribe} for speech to text, {app:nanocoder} for code, {app:parrot} for reading text aloud and {app:immich} for photos. Each pick is free for the use described and has a licence that its maker’s repository or documentation names. Price, licence and last update in the facts lines come from each app’s directory record, and the table at the end lists all {N} apps that match.',
  audience: 'People who want local AI apps that cost nothing and publish their code under an open-source licence, and who want to know which ones to install for chat, voice, images, documents and code',
  readTime: '8 min read',
  primaryTerm: 'free open source local AI apps',
  targetKeywords: ['best free open source local ai apps', 'open source local ai apps', 'free local ai apps', 'free open source ai software', 'open source local llm apps', 'open source ai tools to run locally', 'foss local ai'],
  leadAnswerBlock: '**Start with Ensu for chat, then add one app per job: Ollama (engine), AnythingLLM (documents), ComfyUI (images), Vibe (speech to text), Nanocoder (code), Parrot (read aloud) and Immich (photos). All are free, and each maker names an open-source licence.**',
  quickAnswer: {
    question: 'Which free, open-source local AI apps should I install?',
    answer: 'Pick one app per job instead of one app for everything. Ensu is the free chat app, Ollama is the engine other apps use, AnythingLLM answers from your documents and ComfyUI makes images. Vibe, Nanocoder, Parrot and Immich cover speech to text, code, reading text aloud and photos.',
    bullets: [
      'Chat: Ensu (the maker lists iPhone, Android, Mac, Windows and Linux). Documents: AnythingLLM. Engine for other apps: Ollama.',
      'Images: ComfyUI. Speech to text: Vibe. Reading text aloud: Parrot.',
      'Code in the terminal: Nanocoder. Photos on your own server: Immich.',
      'Apps with source-available, non-commercial or custom licences are not on this page, however free the download.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight free apps with open-source licences, one per job, each licence read from the maker’s own repository or documentation.',
    plain: '“Free” here means the app costs nothing for the use described. “Open source” means the maker publishes the code under a standard licence such as MIT, Apache 2.0, GPL or AGPL. That says nothing about whether anyone reviewed the code, and the models an app downloads carry their own licences.',
    items: [
      'Chat and documents: {app:ensu} for chat, {app:anythingllm} for your own files.',
      'Engine and images: {app:ollama} runs models for other apps, {app:comfyui} builds image workflows.',
      'Voice: {app:vibe-transcribe} turns recordings into text, {app:parrot} reads text aloud.',
      'Code and photos: {app:nanocoder} in the terminal, {app:immich} on your own server.',
      'A free download is not enough: check the licence, as the Common Mistakes section explains.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by job, then open the job list for more choices.** The job lists also include paid apps and apps with other licences, so check the Licence column there before you install.',
    items: [
      '**Chat with a local model:** {app:ensu}. More: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
      '**An engine that other apps call:** {app:ollama}. More: [Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines).',
      '**Questions about your own documents:** {app:anythingllm}. More on finding files and notes: [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps).',
      '**Images:** {app:comfyui}. More: [Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps), and for editing and upscaling photos [Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps).',
      '**Recordings to text:** {app:vibe-transcribe}. More: [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps), and for typing by voice [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps).',
      '**Code with a local model:** {app:nanocoder}. More: [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants).',
      '**Reading text aloud:** {app:parrot}. More: [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps).',
      '**Photos on your own server:** {app:immich}. More: [Best Local AI Photo Library Apps](/power-local-llm/best-local-ai-photo-libraries).',
      '**Text from images and PDFs, or translation:** see [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps) and [Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps).',
    ],
  },
  picks: [
    {
      slug: 'ensu',
      role: 'Free Chat App for Phone and Computer',
      bestFor: 'Everyday chat on every device',
      why: '**Ensu is a free, open-source chat app from Ente Labs that runs language models on your own phone or computer.** [The maker’s announcement](https://ente.com/blog/ensu) lists iOS, Android, macOS, Linux and Windows, calls the app open source and zero cost, and links the code on [GitHub](https://github.com/ente-io/ente), whose repository states the AGPL-3.0 licence.',
      skip: 'Skip it if you want questions about your own files with source passages (AnythingLLM is built for that) or a finished product: [the maker’s page](https://ente.com/ensu) calls Ensu an early step, the announcement says it is not as capable as ChatGPT or Claude Code and has no web search, and it does not say whether paid features will come later.',
    },
    {
      slug: 'ollama',
      role: 'Free Engine That Other Apps Use',
      bestFor: 'Running models for other apps',
      why: '**Ollama is an MIT-licensed tool that runs open models on your own computer and offers a REST API for other apps.** Its [README](https://github.com/ollama/ollama) names the MIT licence, lists installs for macOS, Windows and Linux plus an official Docker image, and describes the REST API; AnythingLLM and Nanocoder name Ollama as a supported model server.',
      skip: 'Skip it if you only want a ready-made chat window: Ensu and AnythingLLM give you one. Ollama also offers paid plans for cloud models: its [pricing page](https://ollama.com/pricing) lists them and describes running models on your own hardware as unlimited, and its [cloud documentation](https://docs.ollama.com/cloud) says cloud models run on Ollama’s servers and need an account, so leave them off if everything must stay on your computer.',
    },
    {
      slug: 'anythingllm',
      role: 'Desktop App for Chatting With Your Documents',
      bestFor: 'Questions about your own files',
      why: '**AnythingLLM is a free MIT-licensed desktop app for chatting with your own documents.** Its [README](https://github.com/Mintplex-Labs/anything-llm) says the project is MIT licensed and lists PDF, TXT and DOCX support, a built-in local engine and Ollama among its model providers, and [the maker’s desktop page](https://anythingllm.com/desktop) offers a free download for macOS, Windows and Linux with no account needed.',
      skip: 'Skip it if you only want plain chat: Ensu is simpler. The README also lists cloud providers such as OpenAI and Anthropic and the desktop page lists a separate cloud product for teams, so choose the local engine and check the settings if your documents must stay on your computer.',
    },
    {
      slug: 'comfyui',
      role: 'Node-Based App for Image Workflows',
      bestFor: 'Image generation workflows',
      why: '**ComfyUI is a GPL-3.0 app that builds image workflows from a graph of connected nodes and runs them on your own computer.** Its [README](https://github.com/comfyanonymous/ComfyUI) names the GPL-3.0 licence, lists Windows, Linux and macOS, names image models such as Stable Diffusion 1.5, SDXL, SD3.5 and Flux.1, and says a node graph lets you build workflows without coding; every model you load carries its own licence.',
      skip: 'Skip it if you want a single prompt box: ComfyUI works with a graph of nodes, and [Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps) covers simpler apps. The README also mentions optional partner API nodes, which a flag can switch off, and separate Comfy Cloud and Enterprise products.',
    },
    {
      slug: 'vibe-transcribe',
      role: 'Free App for Recordings and Video Files',
      bestFor: 'Speech to text',
      why: '**Vibe is a free MIT-licensed desktop app that turns audio and video files into text on your own computer.** Its [README](https://github.com/thewh1teagle/vibe) names the MIT licence, lists Windows, macOS and Linux, speaker diarization and export to SRT, VTT, TXT, HTML, PDF, JSON and DOCX; the speech models it uses carry their own licences.',
      skip: 'Skip it if you want to type by voice into other windows: that is dictation, a different job with its own list, [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps).',
    },
    {
      slug: 'nanocoder',
      role: 'Free Terminal Coding Agent for Local Models',
      bestFor: 'Code with a local model',
      why: '**Nanocoder is a free, MIT-licensed coding agent for your terminal that works with local models through Ollama or any OpenAI-compatible API.** Its [README](https://github.com/Nano-Collective/nanocoder) says there are no paid tiers gating the useful parts, describes a community collective rather than a company as its maker and lists installs through npm, Homebrew and Nix, and its [LICENSE file](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE.md) is the MIT text.',
      skip: 'Skip it if you want an editor extension or a company behind the product: it runs in a terminal and its README names a community collective as its maker. [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants) covers editor plugins.',
    },
    {
      slug: 'parrot',
      role: 'Free Voice That Reads Selected Text Aloud',
      bestFor: 'Reading text aloud',
      why: '**Parrot is a free MIT-licensed app that reads selected text aloud with a speech model that runs on your own computer.** [The maker’s site](https://parrot.rishiskhare.com/) lists macOS, Windows and Linux, and the [README](https://github.com/rishiskhare/parrot) names the MIT licence, Kokoro-82M as the default voice model, a model download on first launch and Apache 2.0 for the Kokoro voices.',
      skip: 'Skip it if you want audiobooks or cloned voices: [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps) covers those. The README says macOS needs Apple Silicon and that the Windows installer is not code-signed yet.',
    },
    {
      slug: 'immich',
      role: 'Self-Hosted Photo Library With Smart Search',
      bestFor: 'Photo backup and search',
      why: '**Immich is a free, AGPL-3.0 photo and video library that you run on your own server, with mobile apps and a web interface.** Its [documentation](https://docs.immich.app/overview/introduction) says it is open source under the GNU AGPL v3 licence, its [support page](https://docs.immich.app/overview/support-the-project) says all features will be free and nothing will be put behind a paywall, and its [README](https://github.com/immich-app/immich) lists search by objects, faces and CLIP plus facial recognition.',
      skip: 'Skip it if you do not want to run a server: the documentation installs it with Docker Compose. The support page presents buying Immich as a way to support the project, and the README says to follow a 3-2-1 backup plan for your photos, so treat Immich as one copy, not your only one.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job, not the app.** One app rarely covers chat, images, voice, code and photos, so the picks are one per job; install only the jobs you do.',
      '**Open the maker’s repository and read the licence file.** “Open source” means a standard licence such as MIT, Apache 2.0, GPL or AGPL; a free download alone does not say that, and licences with extra terms are not picks here.',
      '**Keep the app licence and the model licence apart.** Each pick’s licence covers the app, and the models it downloads carry their own; [Open Weight vs. Open Source AI Models](/local-llms/open-weight-vs-open-source-ai-models) explains the difference.',
      '**Know the layers.** An engine such as Ollama runs models and serves them to other apps, and AnythingLLM and Nanocoder name it as a supported server; install an engine only when an app needs one.',
      '**Check where the work happens and what else the maker sells.** The Runs column shows Local or Hybrid, and the picks name the cloud plans or purchases that sit next to the free app.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Free Open-Source Apps for Images, Documents, Search and Speech',
    text: 'This table lists every app with a PromptQuorum review whose directory record gives the price as free and a standard open-source licence label (MIT, Apache 2.0, GPL, AGPL, BSD, MPL, ISC, EUPL or Unlicense) under four job tags: image generation, document chat, local search and text to speech. It also adds the picks for chat, engines, speech to text and code, whose job lists hold the rest. Apps whose records show extra licence terms, a source-available, non-commercial or custom licence, or a price other than free are not listed here.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. “Free” here means no payment is needed for the use described, and “open source” means a standard licence as the maker’s own repository or documentation states it; source-available, non-commercial, personal-use-only and custom licences were never picks.',
      'Each pick follows the maker’s repository, documentation or website, linked in its entry. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed or output quality, and an open-source licence is not a statement that the code was reviewed or audited. The models an app downloads carry their own licences.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “the code is visible” as “open source”.** Some licences publish the source but add terms. Open WebUI’s own [licence page](https://docs.openwebui.com/license/) says that from version 0.6.6 its licence is not an OSI-approved open-source licence because it adds a branding clause, so apps like it are not picks here.',
      '**Reading “free download” as “nothing else to pay for”.** Ollama, ComfyUI, AnythingLLM and Immich are free for the use described, and their makers also name cloud products or a voluntary purchase; each pick’s lines say which.',
      '**Mixing up the app licence and the model licence.** An app’s licence covers the app. The models it downloads carry their own licences, and some limit commercial use, so check the model’s page too.',
      '**Reading “open source” as “audited”.** A licence says what you may do with the code, not that anyone reviewed it. Install from the maker’s official page and read what an app can access; this is general information, not a security guarantee.',
      '**Approving a coding agent’s changes without reading them.** A coding agent such as Nanocoder can change files and run commands on your computer, so read each change before you approve it.',
      '**Assuming “local” rules out online services.** Ollama’s cloud models run on Ollama’s servers and need an account, and the Runs column shows Hybrid for AnythingLLM and Nanocoder, which means they can also use online services.',
      '**Transcribing other people without telling them.** Vibe turns recordings into text, but rules on recording calls and interviews differ by country, and some require everyone’s consent. Get consent where the law requires it; this page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which free, open-source local AI apps should I install?', a: 'Install one app per job: Ensu for chat, Ollama as the engine, AnythingLLM for documents, ComfyUI for images, Vibe for speech to text, Nanocoder for code, Parrot to read text aloud and Immich for photos. You do not need all eight; pick the jobs you actually do. Each maker’s repository or documentation names the open-source licence.' },
      { q: 'Is “open source” the same as “free”?', a: 'No. Open source is about the licence: the code is published under terms that let you use, study and change it. Free is about the price, and an app can be free and closed source, or open source with paid cloud plans or support, so check the licence in the maker’s repository and the pricing page.' },
      { q: 'What is the difference between open source and open weight?', a: 'Open source describes a software licence, while open weight means the model files can be downloaded, often under their own licence terms. An open-source app can download models with different licences, so read both. [Open Weight vs. Open Source AI Models](/local-llms/open-weight-vs-open-source-ai-models) explains the difference in detail.' },
      { q: 'Which of these apps work on a phone?', a: 'Ensu: its announcement lists iOS and Android next to macOS, Linux and Windows. Immich has mobile apps that connect to the server you run. The other picks are for computers, and the Platforms column in the table shows each app’s systems.' },
      { q: 'Are these apps really free?', a: 'Yes for the use described, with caveats. Ollama also offers paid plans for cloud models, ComfyUI’s README mentions optional partner API nodes and separate cloud products, AnythingLLM’s desktop page lists a separate team cloud product, Immich offers a voluntary purchase to support the project, and Ensu’s announcement does not say whether paid features will come later.' },
      { q: 'Does open source mean an app is safe or private?', a: 'No. An open-source licence says what you may do with the code, not that anyone reviewed it, and it says nothing about where the work happens. Check the Runs column (Local or Hybrid), read the app’s own privacy information and install only from the maker’s official page; this is general information, not a security guarantee.' },
      { q: 'Is Open WebUI open source?', a: 'Its own [licence page](https://docs.openwebui.com/license/) says code up to version 0.6.5 stays under BSD-3-Clause and that its licence from version 0.6.6 onward adds a branding clause and is not an OSI-approved open-source licence. That is why it is not on this page. Read its licence before you rebrand or redistribute it.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s own repository, documentation or website, linked in its entry above.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps and Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares desktop, mobile and self-hosted chat apps side by side.',
      '[Local Inference Engines, Runtimes and Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide to the engines that run and serve models.',
      '[AI & Open-Source Software Licenses Explained](/power-local-llm/ai-tool-licenses-explained): what MIT, Apache, GPL and AGPL allow.',
      '[Open Weight vs. Open Source AI Models](/local-llms/open-weight-vs-open-source-ai-models): why a downloadable model is not the same as open-source software.',
      '[Best Open-Source Alternatives to ChatGPT Plus](/prompt-bites/best-open-source-alternatives-to-chatgpt-plus): the page for replacing a paid chat subscription with free models.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows) and [Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux): the same one-pick-per-job idea by operating system.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Open-source software', 'Free software', 'Local AI'],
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
  slug: 'best-free-open-source-local-ai-apps',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['image-generation', 'document-pdf-chat', 'local-search', 'text-to-speech'], openSource: true, include: ['ensu', 'ollama', 'vibe-transcribe', 'nanocoder'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
