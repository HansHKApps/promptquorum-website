import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-apps-for-windows/de'
import { copy as fr } from './best-local-ai-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-apps-for-windows/zh'
import { copy as es } from './best-local-ai-apps-for-windows/es'
import { copy as pt } from './best-local-ai-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-apps-for-windows/ko'

// Device list (wave 1): Windows PC. Question answered: "which local AI apps should I install on a Windows PC?" One pick per job;
// the job lists are the detail pages. Hardware only as each maker's own stated requirements. Low-end PCs are sent to
// best-local-ai-app-low-end-pc (one-way link, that page is never edited).
export const en: ListCopy = {
  title: 'Best Local AI Apps for Windows: 8 Picks for Chat, Images, Voice and Code',
  seoTitle: 'Best Local AI Apps for a Windows PC: 8 Picks by Job',
  metaDescription: 'Eight local AI apps for a Windows PC, one per job: Jan, Vibe, Amuse, AnythingLLM, Inferpal, Ollama, Text Grab and Yogurt. Requirements and licences.',
  twitterDescription: 'Which local AI apps should you install on a Windows PC? Eight picks, one per job, checked against each maker’s own Windows requirements.',
  intro: 'Eight apps cover the main jobs of local AI on a Windows PC, one per job: {app:jan} for chat, {app:vibe-transcribe} for speech to text, {app:amuse} for images, {app:anythingllm} for your documents, {app:inferpal} for code in Visual Studio, {app:ollama} as the engine, {app:text-grab} for screen OCR and {app:yogurt} for meeting notes. Each pick is checked against the Windows requirements its maker names. Price, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps under the job tags it covers.',
  audience: 'People with a Windows PC who want to know which local AI apps to install for chat, voice, images, documents, code and everyday tasks',
  readTime: '8 min read',
  primaryTerm: 'local AI apps for Windows',
  targetKeywords: ['best local ai app for windows', 'local ai apps windows', 'local ai windows 11', 'run ai locally on windows', 'offline ai apps windows pc', 'free local ai software windows', 'local llm windows app'],
  leadAnswerBlock: '**Install Jan for chat, Vibe for speech to text, Amuse for images, AnythingLLM for your documents and Ollama as the engine other apps use. Add Inferpal for code in Visual Studio, Text Grab for screen OCR and Yogurt for meeting notes. Each maker lists Windows support.**',
  quickAnswer: {
    question: 'Which local AI apps should I install on a Windows PC?',
    answer: 'Pick by job instead of looking for one app that does everything. Jan is the chat app, Vibe turns recordings into text, Amuse makes images, AnythingLLM answers from your documents and Ollama is the engine other apps can use. Inferpal, Text Grab and Yogurt cover code, screen OCR and meeting notes.',
    bullets: [
      'Chat: Jan. Documents: AnythingLLM. Engine for other apps: Ollama.',
      'Voice: Vibe for recordings (typing by voice has its own list). Calls: Yogurt.',
      'Images: Amuse (Windows only; the maker lists NVIDIA, AMD and Intel GPUs).',
      'Code in Visual Studio or VS Code: Inferpal. Text from screenshots: Text Grab.',
      'Little RAM or no dedicated graphics card: start with the low-end PC page linked below.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI apps for Windows, one per job, each checked against the Windows requirements its maker names.',
    plain: '“Local” means the app runs the AI model on your own computer instead of sending your data to a web service. A Windows PC needs a supported Windows version, the right graphics driver for some apps and enough memory for the model you pick, and each maker states its own requirements. Some apps can also connect to online services, so check the Runs column.',
    items: [
      'Chat and documents: {app:jan} and {app:anythingllm}.',
      'Voice and calls: {app:vibe-transcribe} for recordings, {app:yogurt} for meeting notes.',
      'Images: {app:amuse}. Text from the screen: {app:text-grab}.',
      'Code and engine: {app:inferpal} for Visual Studio and VS Code, {app:ollama} for other apps.',
      'Little RAM or no dedicated graphics card: use [Best Local AI Apps for Low-End PCs](/power-local-llm/best-local-ai-app-low-end-pc) first.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by job first, then open the job list for more choices.** Each line names the app to try first and links to the list that compares more apps.',
    items: [
      '**Chat with a local model:** {app:jan}. More: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
      '**Questions about your own documents:** {app:anythingllm}. More on finding things in files and notes: [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps).',
      '**Recordings to text:** {app:vibe-transcribe}. More: [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps), and for typing by voice [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps).',
      '**Images:** {app:amuse}. More: [Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps), and for editing and upscaling photos [Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps).',
      '**Code in Visual Studio or VS Code:** {app:inferpal}. More: [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants) and [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents).',
      '**An engine that other apps call:** {app:ollama}. More: [Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines), which includes {app:fastflowlm}; its [README](https://github.com/FastFlowLM/FastFlowLM) lists AMD Ryzen AI chips with XDNA2 NPUs and asks for a recent AMD NPU driver.',
      '**Text from a screenshot, image or PDF:** {app:text-grab}. More: [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps).',
      '**Notes from calls and meetings:** {app:yogurt}. More: [Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps).',
      '**Reading text aloud or translating:** see [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps) and [Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps).',
    ],
  },
  picks: [
    {
      slug: 'jan',
      role: 'Free Chat App With Built-In Model Downloads',
      bestFor: 'Everyday chat',
      why: '**Jan is a free open-source chat app that downloads and runs language models on your own Windows PC.** Its [README](https://github.com/janhq/jan) describes models from Hugging Face run by a bundled llama.cpp engine, lists Windows 10 or newer with GPU support for NVIDIA, AMD and Intel Arc, and mentions MCP integration and optional connections to cloud providers such as OpenAI and Anthropic.',
      skip: 'Skip it if your main job is questions about your own files with source passages: AnythingLLM is built around that. Because Jan can also connect to cloud providers, check which model you select if the chat must stay on your PC.',
    },
    {
      slug: 'vibe-transcribe',
      role: 'Free App for Recordings and Video Files',
      bestFor: 'Speech to text',
      why: '**Vibe is a free MIT-licensed app that turns audio and video files into text on your own PC.** Its [README](https://github.com/thewh1teagle/vibe) lists Windows, macOS and Linux, GPU optimization for NVIDIA, AMD and Intel through Vulkan, Whisper, Nemotron and Parakeet models, and speaker diarization.',
      skip: 'Skip it if you want to type by voice into other windows: that is dictation, a different job with its own list, [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps).',
    },
    {
      slug: 'amuse',
      role: 'Windows-Only Studio for Images and Video',
      bestFor: 'Image generation on your GPU',
      why: '**Amuse is a free Windows-only studio that generates images, video, music and speech on your own PC.** [The maker’s site](https://www.amuse-ai.com) says it is a native Windows app for Windows 10 (1809 or newer) or Windows 11, 64-bit, that works with NVIDIA, AMD and Intel GPUs and needs no sign-up. It adds that the source is Apache 2.0, compiled releases use the Amuse 2.0 License and each model carries its own licence.',
      skip: 'Skip it if your PC has little video memory: the maker names 8 GB of VRAM for smaller image models and 16 GB or more for video and larger models, and says support varies by GPU and driver.',
    },
    {
      slug: 'anythingllm',
      role: 'Desktop App for Chatting With Your Documents',
      bestFor: 'Documents with source citations',
      why: '**AnythingLLM is a free MIT-licensed desktop app for chatting with your own documents.** Its [README](https://github.com/Mintplex-Labs/anything-llm) describes document chat with source citations, a bundled engine for local models on CPU or GPU, and support for Ollama and LM Studio; [the maker’s site](https://anythingllm.com/desktop) lists native Windows builds for x64 and ARM.',
      skip: 'Skip it if you only want plain chat without documents: Jan is simpler. Its Runs value is Hybrid, so check the model and embedding settings if your documents must stay on your PC.',
    },
    {
      slug: 'inferpal',
      role: 'Coding Agent for Visual Studio and VS Code',
      bestFor: 'Code in Visual Studio',
      why: '**Inferpal is a free GPL-3.0 coding agent that works inside Visual Studio and VS Code with a model server on your own PC.** [The maker’s site](https://inferpal.estaxnet.fr) lists Visual Studio 2026 and 2022 from 17.14 plus VS Code on Windows, and names Ollama, LM Studio, llama.cpp and vLLM as servers it talks to. It also says every write, command and web call waits for your approval and that on Windows it can install Ollama for you.',
      skip: 'Skip it if you write code in another editor such as JetBrains or Neovim: [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants) covers those.',
    },
    {
      slug: 'ollama',
      role: 'Engine That Other Apps Use',
      bestFor: 'Serving models to other apps',
      why: '**Ollama is an MIT-licensed model runner that installs on Windows and serves local models to other apps.** Its [Windows documentation](https://docs.ollama.com/windows) lists Windows 10 22H2 or newer, an NVIDIA driver 551.61 or newer for NVIDIA cards, and a ROCm v7 or Vulkan-capable driver for AMD cards, and says the install does not need Administrator rights.',
      skip: 'Skip it if you only want a ready-made chat window: Jan and AnythingLLM give you one, and AnythingLLM and Inferpal list Ollama as a supported server. Its optional [cloud models](https://docs.ollama.com/cloud) run on Ollama’s servers and need an account, so leave them off if everything must stay on your PC.',
    },
    {
      slug: 'text-grab',
      role: 'Windows Screen OCR That Uses the Built-In Engine',
      bestFor: 'Copying text from the screen',
      why: '**Text Grab is an MIT-licensed Windows app that copies text from anything visible on your screen, from images and from PDFs.** Its [README](https://github.com/TheJoeFin/Text-Grab) says it uses the OCR engine that ships with Windows 10 or later, or Tesseract as an alternative, and describes OCR with no internet connection or cloud service.',
      skip: 'Skip it if you need to turn long scanned PDFs into structured data: [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps) covers document parsers. The README ties its Windows AI features to a Copilot+ PC with the Microsoft Store install.',
    },
    {
      slug: 'yogurt',
      role: 'Free Meeting Notes Without a Bot',
      bestFor: 'Notes from calls',
      why: '**Yogurt is a free MIT-licensed app that records calls without a bot joining and writes notes on your own computer.** [The maker’s site](https://yogurt.so) lists Windows 10 (version 2004) or newer, 64-bit, says transcription and summaries run locally after a one-time model download, and states that each supported computer needs at least 8 GB of memory.',
      skip: 'Skip it if you only need to transcribe a recording file: Vibe does that. Tell the other people on the call that you are recording, as the maker itself advises.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job, not the app.** One app rarely covers chat, images, voice and code equally well, so the picks above are one per job.',
      '**Check the Windows version and the graphics driver.** Jan, Amuse, Ollama and Yogurt each name a minimum Windows version, and Jan, Amuse, Ollama and Vibe name NVIDIA, AMD or Intel GPU support in some form; read the maker’s line before you download a large model.',
      '**Match the model to your memory.** Amuse names 8 GB of VRAM for smaller image models and Yogurt names at least 8 GB of memory; larger models may need more, so read the model’s own page.',
      '**With little RAM or no dedicated graphics card, start with the low-end PC page.** [Best Local AI Apps for Low-End PCs](/power-local-llm/best-local-ai-app-low-end-pc) is written for that case, while this page follows each maker’s own Windows requirements.',
      '**On a laptop with an NPU, check the maker’s page before you count on it.** Text Grab’s README ties its Windows AI features to a Copilot+ PC, and the engines list covers NPU runtimes such as FastFlowLM.',
      '**Check where the work happens and when the app last changed.** The Runs column shows Local or Hybrid, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Windows Apps for Images, Runtimes, Installers and OCR',
    text: 'This table lists every app with a PromptQuorum review that runs on Windows and carries one of four job tags: image generation, runtimes and model managers, one-click installers, or OCR and document parsing. It also adds the picks that sit outside those tags. Chat, speech to text, dictation, code, search and meeting notes have their own job lists, which hold the apps this table leaves out.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'Each pick follows the maker’s own site, README or documentation, linked in its entry, for the Windows version, driver and memory requirements it names. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed or output quality.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing one app for every job.** Chat, image, voice and code apps ask different things of your graphics card and memory, so install per job.',
      '**Downloading a large model before reading the requirements.** The makers state Windows versions, drivers and memory; an image model that needs a lot of video memory may not run on a PC that chats fine.',
      '**Assuming “local” means nothing leaves the PC.** Jan’s README mentions cloud providers and Ollama offers cloud models that run on its servers; both are optional. Check the Runs column and the model you select.',
      '**Approving a coding agent’s changes without reading them.** Inferpal’s site says every write, command and web call waits for your approval; reading each one before you approve is your part. This is general information, not a security guarantee.',
      '**Recording calls without telling people.** Yogurt records without a bot joining, and its maker says to tell the others on the call. Rules on recording differ by country, so get consent where the law requires it. This page is not legal advice.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local AI apps should I install on Windows?', a: 'Jan for chat, Vibe for speech to text, Amuse for images, AnythingLLM for documents, Ollama as the engine, Inferpal for code in Visual Studio, Text Grab for screen OCR and Yogurt for meeting notes. You do not need all eight; install the ones for jobs you actually do. Each maker lists Windows support.' },
      { q: 'Do I need a graphics card to run local AI on Windows?', a: 'It depends on the app. Text Grab uses the OCR engine built into Windows, Amuse names 8 GB of VRAM for smaller image models and Ollama’s documentation lists NVIDIA and AMD driver requirements. If your PC has little RAM or no dedicated graphics card, start with [Best Local AI Apps for Low-End PCs](/power-local-llm/best-local-ai-app-low-end-pc).' },
      { q: 'Which apps work on a Windows laptop with an NPU?', a: 'Check each maker’s page for NPU support. The README of FastFlowLM lists AMD Ryzen AI chips with XDNA2 NPUs, and Text Grab’s README ties its Windows AI features to a Copilot+ PC with the Microsoft Store install. More runtimes are on [Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines).' },
      { q: 'Are these apps free?', a: 'Jan, Vibe, Amuse, AnythingLLM, Inferpal, Ollama and Yogurt are listed as free and Text Grab as freemium. Ollama’s cloud models are a separate service that needs an account. Check each review for limits and optional paid parts.' },
      { q: 'Do these apps send my files or recordings online?', a: 'The Runs column shows Local or Hybrid for each app, and Hybrid apps can also use online services. Jan can connect to cloud providers and Ollama offers cloud models, both as options. Read the app’s own privacy information before you process sensitive files or recordings.' },
      { q: 'What is the difference between Ollama and Jan?', a: 'Ollama is an engine: it downloads and serves models, and apps such as AnythingLLM and Inferpal list it as a supported server. Jan is a chat app whose README describes a bundled llama.cpp engine, so you do not need Ollama to use it.' },
      { q: 'Which pick works with Visual Studio?', a: 'Inferpal: its site lists Visual Studio 2026 and 2022 from 17.14 as well as VS Code. For other editors see [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked in its entry above.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps and Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares desktop, mobile and self-hosted chat apps side by side.',
      '[Local Inference Engines, Runtimes and Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide to the engines that run and serve models.',
      '[Best Local AI Apps for Low-End PCs](/power-local-llm/best-local-ai-app-low-end-pc): the page for PCs with little RAM and no dedicated graphics card.',
      '[Easiest Local AI App for Windows, Mac and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux): a shorter comparison of three chat apps across the three desktop systems.',
      '[Mac vs Windows vs Linux for Local LLMs](/local-llms/mac-vs-windows-vs-linux-local-llm): how the three systems compare for running models.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI', 'Windows', 'Ollama'],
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
  slug: 'best-local-ai-apps-for-windows',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['image-generation', 'runtimes-managers', 'one-click-installers', 'ocr-document-parsing'], plat: 'win', include: ['vibe-transcribe', 'anythingllm', 'inferpal', 'yogurt'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
