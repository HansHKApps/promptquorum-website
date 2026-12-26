import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-apps-for-linux/de'
import { copy as fr } from './best-local-ai-apps-for-linux/fr'
import { copy as ja } from './best-local-ai-apps-for-linux/ja'
import { copy as zh } from './best-local-ai-apps-for-linux/zh'
import { copy as es } from './best-local-ai-apps-for-linux/es'
import { copy as pt } from './best-local-ai-apps-for-linux/pt'
import { copy as ar } from './best-local-ai-apps-for-linux/ar'
import { copy as ko } from './best-local-ai-apps-for-linux/ko'

// Device list (wave 1): Linux desktop. Question answered: "which local AI apps should I install on a Linux desktop?"
// One pick per job (chat, model server, documents, speech to text, dictation, images, code, photos); the job lists hold the detail.
// Packaging and driver notes are only the makers' own words (README / docs / download pages read 2026-12-26).
export const en: ListCopy = {
  title: 'Best Local AI Apps for Linux: 8 Picks for Chat, Voice, Images and Code',
  seoTitle: 'Best Local AI Apps for Linux: Chat, Voice, Images, Code',
  metaDescription: 'Eight local AI apps for a Linux desktop, one per job: Newelle, Ollama, AnythingLLM, Vocalinux, ComfyUI, Zed and more, with each maker’s install route.',
  twitterDescription: 'Which local AI apps should you install on Linux? Eight picks, one per job, with the install route each maker names, plus price and licence from the app records.',
  intro: 'Eight apps cover the main jobs of a local AI setup on a Linux desktop: {app:newelle}, {app:ollama}, {app:anythingllm}, {app:transcribe-offline}, {app:vocalinux}, {app:comfyui}, {app:zed} and {app:digikam}. This list tells you which one to install for chat, documents, speech, images, code and photos, and how each maker says it installs on Linux. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps it covers.',
  audience: 'People who use Linux on a desktop or laptop and want local AI apps for chat, documents, speech, images, code and photos, one app per job',
  readTime: '8 min read',
  primaryTerm: 'local AI apps for Linux',
  targetKeywords: ['best local ai apps for linux', 'local ai linux', 'linux local llm apps', 'run llm locally on linux', 'free ai apps for linux', 'ollama gui linux', 'offline ai linux desktop'],
  leadAnswerBlock: '**Install one app per job on a Linux desktop: Newelle for chat, Ollama as the model server, AnythingLLM for your documents, Transcribe Offline for recordings, Vocalinux for dictation, ComfyUI for images, Zed for code and digiKam for photos.**',
  quickAnswer: {
    question: 'Which local AI apps should I install on a Linux desktop?',
    answer: 'Start with Newelle if you want one chat app that also handles documents and voice, and add the others only for the jobs you need. Ollama serves models to other apps, AnythingLLM answers questions about your files, and Transcribe Offline and Vocalinux handle speech. ComfyUI, Zed and digiKam cover images, code and photos.',
    bullets: [
      'Chat and voice: Newelle (free, from Flathub). Model server: Ollama (free, install script).',
      'Documents: AnythingLLM (free, AppImage installer).',
      'Speech: Transcribe Offline for recordings (free, APT or pacman), Vocalinux for dictation (free, X11 and Wayland).',
      'Images: ComfyUI (free, manual install). Code: Zed (freemium, uses Vulkan graphics). Photos: digiKam (free, AppImage).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI apps cover the main jobs on a Linux desktop, one per job, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI app runs the model on your own computer instead of a web service. On Linux, apps reach you in different forms, such as Flatpak, AppImage, a package repository, an install script or a source build, so read each pick’s install line. Some apps also connect to online services, so check the Runs column.',
    items: [
      '{app:newelle} for chat and voice, {app:ollama} as the model server, {app:anythingllm} for your documents.',
      '{app:transcribe-offline} for recordings and {app:vocalinux} for dictation; both name the Linux distributions they support.',
      '{app:comfyui} for images, {app:zed} for code, {app:digikam} for photos.',
      'GPU and driver notes differ per app; the picks quote them as each maker words them, and this page sets no minimums.',
      'Speech, OCR, translation, subtitles and other jobs have their own lists, linked in the next section.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by job first, then read the install line.** Each line names the app to try first and links the list for that job.',
    items: [
      '**Chat and voice assistant on the desktop:** {app:newelle}. More chat apps: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
      '**A model server for other apps and the terminal:** {app:ollama}. More engines: [Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines).',
      '**Questions about your own documents:** {app:anythingllm}. Searching files and notes: [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps).',
      '**Transcribing recordings:** {app:transcribe-offline}. More apps: [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps).',
      '**Dictation into any window:** {app:vocalinux}. More apps: [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps).',
      '**Generating images:** {app:comfyui}. More apps: [Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps).',
      '**Coding with local models:** {app:zed}. More apps: [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants) and, for the terminal, [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents).',
      '**Organizing photos:** {app:digikam}. More apps: [Best Local AI Photo Library Apps](/power-local-llm/best-local-ai-photo-libraries).',
      '**Other jobs:** [text to speech](/power-local-llm/best-local-text-to-speech-apps), [OCR](/power-local-llm/best-local-ocr-apps), [translation](/power-local-llm/best-offline-translation-apps) and [subtitles and dubbing](/power-local-llm/best-local-subtitle-dubbing-apps) have their own lists; check the Platforms column in each table for Linux.',
    ],
  },
  picks: [
    {
      slug: 'newelle',
      role: 'Chat and Voice Assistant From Flathub',
      bestFor: 'Chat, documents and voice',
      why: '**Newelle is a free chat assistant for Linux that you install from Flathub.** Its [README](https://github.com/qwersyk/Newelle) lists local models that run with Llama.cpp or Ollama, chat with your own documents, hands-free voice chat, MCP tools and memory of earlier chats, and the [Flathub listing](https://flathub.org/apps/io.github.qwersyk.Newelle) shows x86_64 and aarch64 builds. The README also describes connecting other model providers, so check the Runs column and your settings if the chat must stay on your computer.',
      skip: 'Skip it if you do not want a sandboxed app: the README says the Flathub version is restricted to its own folder, and that widening its file or terminal access lowers security.',
    },
    {
      slug: 'ollama',
      role: 'Model Server for Other Apps and the Terminal',
      bestFor: 'Running models for other apps',
      why: '**Ollama is a free local model server that you install on Linux with an install script.** The [Linux docs](https://docs.ollama.com/linux) also describe a manual tarball install and a systemd service, and give optional setup steps for NVIDIA (CUDA drivers) and AMD (ROCm). Other picks can connect to it: [Newelle’s README](https://github.com/qwersyk/Newelle) and [Zed’s local model docs](https://zed.dev/docs/ai/use-a-local-model) both name Ollama.',
      skip: 'Skip it if you want a window as your first step: the Linux docs describe a terminal and service setup, so start with an app that has a window, such as Newelle or AnythingLLM.',
    },
    {
      slug: 'anythingllm',
      role: 'Document Chat in a Desktop App',
      bestFor: 'Questions about your files',
      why: '**AnythingLLM is a free MIT-licensed app for chatting with your own documents, with a desktop version for Linux.** Its [Linux docs](https://docs.anythingllm.com/installation-desktop/linux) describe an installer script that sets up an AppImage for x64 and arm64, refuses to run as root, and offers an AppArmor rule that the page says Ubuntu needs. The [README](https://github.com/Mintplex-Labs/anything-llm) lists PDF, TXT and DOCX support with source citations and a built-in vector database.',
      skip: 'Skip it if you need several users with roles: the README lists multi-user permissions as Docker-only. It also describes anonymous usage telemetry that you can turn off in the app.',
    },
    {
      slug: 'transcribe-offline',
      role: 'Speech to Text From Files, With APT and pacman Packages',
      bestFor: 'Transcribing recordings',
      why: '**Transcribe Offline is a free MIT-licensed app that transcribes audio and video files and live speech.** Its [README](https://gitlab.com/openresearchtools/transcribeoffline) gives an APT repository for Debian 13+ and Ubuntu 24.04 and 26.04+ and a pacman repository for Arch and Omarchy, and describes speaker diarisation, subtitle output, a transcript editor and Vulkan GPU support on Linux, with CUDA added on x86_64.',
      skip: 'Skip it if you use Fedora or another distribution outside that list: the README names packages only for those systems and describes a source build for the rest.',
    },
    {
      slug: 'vocalinux',
      role: 'Dictation Into Any Window on X11 and Wayland',
      bestFor: 'Dictation on Linux',
      why: '**Vocalinux is a free AGPL-3.0 app that types your speech into the focused window.** Its [README](https://github.com/jatinkrmalik/vocalinux) says it supports X11 and Wayland, uses whisper.cpp by default with VOSK and Parakeet as other engines, and installs through a script, .deb or .rpm packages, an AppImage, the AUR, Snap or a Flatpak bundle that is not on Flathub. It names Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch and openSUSE Tumbleweed as supported distributions.',
      skip: 'Skip it on Ubuntu 22.04 or Debian 11, which the README says are below its Python 3.11 minimum. KDE Plasma users should also read the README’s notes on the Snap package first.',
    },
    {
      slug: 'comfyui',
      role: 'Node-Based Image Generation With a Manual Linux Install',
      bestFor: 'Image generation workflows',
      why: '**ComfyUI is a free GPL-3.0 app for generating images with node-based workflows.** The [README](https://github.com/comfyanonymous/ComfyUI) lists Windows, Linux and macOS, shows a manual install on Linux (install PyTorch first, then the repository’s requirements), and says NVIDIA cards from the 20 series up need PyTorch cu130 or newer. It points to its installation guide for AMD ROCm and Intel Arc.',
      skip: 'Skip it if you want an installer: the README lists the Desktop installer only for Windows and macOS, so Linux needs the manual install. The [image generation list](/power-local-llm/best-local-image-generation-apps) covers other apps.',
    },
    {
      slug: 'zed',
      role: 'Code Editor With Local Model Support',
      bestFor: 'Coding with local models',
      why: '**Zed is a code editor with a Linux build and support for local model servers.** Its [Linux docs](https://zed.dev/docs/linux) describe an install script, a tarball and community packages including Flathub, and say Zed uses Vulkan; its [local model docs](https://zed.dev/docs/ai/use-a-local-model) list Ollama, llama.cpp, LM Studio and other OpenAI-compatible local servers.',
      skip: 'Skip it if your graphics driver has no Vulkan support: the Linux docs say Zed requires a GPU to run effectively, and RHEL 8.x, Rocky 8 and AlmaLinux 8 need a source build.',
    },
    {
      slug: 'digikam',
      role: 'Photo Manager With Face Recognition and AI Tagging',
      bestFor: 'Organizing photos',
      why: '**digiKam is a free photo manager whose official Linux download is an AppImage.** The [download page](https://www.digikam.org/download/) lists a 64-bit AppImage that needs glibc 2.31 or later, distribution packages (which it warns may be outdated) and a source build, and the [maker’s site](https://www.digikam.org/) lists face detection and recognition and AI-driven tagging and rating.',
      skip: 'Skip it if you want a gallery you host on a home server and open in a browser: digiKam is a desktop app, and the [photo library list](/power-local-llm/best-local-ai-photo-libraries) covers server-based apps.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your distribution and desktop.** Makers name different package formats and distributions, such as Flathub, AppImage, APT or pacman, and some name none, so read the install line of each pick.',
      '**Choose by job, not by brand.** One app rarely does chat, speech, images and code equally well; install the pick for the job you need now and add others later.',
      '**Read the GPU notes before you install.** Ollama, Zed, ComfyUI and Transcribe Offline each state driver or graphics requirements in their own docs; follow the maker’s wording, not a general rule.',
      '**Check where the work happens.** The Runs column in the table shows Local or Hybrid. Hybrid apps can also use online services.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Local AI Apps for Linux in the Directory',
    text: 'This table lists every app with a PromptQuorum review that runs on Linux and is tagged as a model runner or manager, image generator, AI code editor, one-click installer or terminal chat client, plus the other picks on this page. Apps for speech, documents, photos and other jobs are in the job lists linked above. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, documentation or store listing, read for Linux support, install route and stated driver requirements. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed or quality, and the distributions named are the makers’ own lists.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Looking for one app that does everything.** Chat, speech, images, code and photos are different jobs; the picks are one app per job, and each job has its own list.',
      '**Assuming “local” settles the privacy question.** Check the Runs column and each app’s settings: Newelle’s README describes connecting other model providers, Vocalinux’s README describes an optional remote API that stays off unless you configure it, and AnythingLLM’s README describes anonymous usage telemetry that can be turned off.',
      '**Giving an app wider access than it needs.** Newelle’s README warns that widening the file or terminal access of its Flathub sandbox lowers security, and apps that run tools or edit code can change your files, so review permissions and changes before you accept them. This is general information, not security advice.',
      '**Skipping the driver notes.** Zed and Transcribe Offline name Vulkan, ComfyUI names a PyTorch build for NVIDIA cards and Ollama names CUDA or ROCm steps; Zed’s docs, for example, describe a NoSupportedDeviceFound error when Vulkan finds no compatible GPU.',
      '**Using Wayland dictation without checking text injection.** Vocalinux’s README lists several tools for typing into other windows (xdotool, IBus, wtype, ydotool or a clipboard fallback) and KDE-specific notes, so check what your desktop session needs.',
      '**Recording other people without telling them.** Rules on recording calls and interviews differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local AI apps should I install on a Linux desktop?', a: 'Install one app per job. This page picks Newelle for chat, Ollama as a model server, AnythingLLM for documents, Transcribe Offline for recordings, Vocalinux for dictation, ComfyUI for images, Zed for code and digiKam for photos. If you want to start with one, begin with Newelle.' },
      { q: 'How do these apps install on Linux?', a: 'Each maker names its own route. Newelle uses Flathub, Ollama an install script, AnythingLLM an installer script that sets up an AppImage, Transcribe Offline an APT or pacman repository, Vocalinux a script or packages, ComfyUI a manual install, Zed an install script or tarball and digiKam an AppImage.' },
      { q: 'Do I need a GPU or special drivers?', a: 'It depends on the app, and the makers word it differently. Ollama’s docs give optional NVIDIA CUDA and AMD ROCm steps, Zed says it uses Vulkan and needs a GPU to run effectively, Transcribe Offline lists Vulkan on Linux with CUDA on x86_64, and ComfyUI names a PyTorch build for NVIDIA cards. Check each maker’s page for your hardware; this page sets no minimums.' },
      { q: 'Which Linux distributions do the makers name?', a: 'Vocalinux names Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch and openSUSE Tumbleweed. Transcribe Offline names Debian 13+, Ubuntu 24.04 and 26.04+, and Arch-based Omarchy, and Zed says it tests mainly on vanilla Ubuntu. The other pages read for this list give no distribution list.' },
      { q: 'Does dictation work on Wayland?', a: 'Vocalinux says it supports X11 and Wayland and types text with tools such as xdotool, IBus, wtype or ydotool, or with a clipboard fallback. Its README lists KDE-specific notes for the Snap package. The [dictation list](/power-local-llm/best-offline-dictation-apps) covers other apps; check the Platforms column for Linux.' },
      { q: 'Are these apps free?', a: 'Newelle, Ollama, AnythingLLM, Transcribe Offline, Vocalinux, ComfyUI and digiKam are listed as free; Zed is listed as freemium. The table shows each licence, and the models an app downloads carry their own licences. Check each review for optional paid parts.' },
      { q: 'Do these apps send my data anywhere?', a: 'It depends on the app and its settings. The Runs column in the table shows Local or Hybrid, and Newelle, AnythingLLM and Zed are marked Hybrid there, meaning they can also use online services. AnythingLLM’s README also describes anonymous usage telemetry with a switch to turn it off, so read the data section of each review before you process sensitive files.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its PromptQuorum review.',
      'Pages read for this list: the [Newelle README](https://github.com/qwersyk/Newelle) and [Flathub listing](https://flathub.org/apps/io.github.qwersyk.Newelle), [Ollama Linux docs](https://docs.ollama.com/linux), [AnythingLLM Linux docs](https://docs.anythingllm.com/installation-desktop/linux) and [README](https://github.com/Mintplex-Labs/anything-llm), [Transcribe Offline README](https://gitlab.com/openresearchtools/transcribeoffline), [Vocalinux README](https://github.com/jatinkrmalik/vocalinux), [ComfyUI README](https://github.com/comfyanonymous/ComfyUI), [Zed Linux docs](https://zed.dev/docs/linux) and [local model docs](https://zed.dev/docs/ai/use-a-local-model), [digiKam download page](https://www.digikam.org/download/) and [site](https://www.digikam.org/).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide to the engines that run and serve models.',
      '[Easiest Local AI App for Windows, Mac and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux): a narrower comparison of three chat apps across three systems.',
      '[Mac vs Windows vs Linux for Local LLMs](/local-llms/mac-vs-windows-vs-linux-local-llm): how the three systems differ for local models, from the hardware side.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Linux', 'Local AI apps', 'Local LLM'],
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
  slug: 'best-local-ai-apps-for-linux',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: {
    cats: ['runtimes-managers', 'image-generation', 'ai-code-editors', 'one-click-installers', 'terminal-chat-clients'],
    plat: 'linux',
    include: ['newelle', 'anythingllm', 'transcribe-offline', 'vocalinux', 'digikam'],
  },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
