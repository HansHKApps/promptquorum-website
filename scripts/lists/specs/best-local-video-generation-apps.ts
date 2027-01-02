import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-video-generation-apps/de'
import { copy as fr } from './best-local-video-generation-apps/fr'
import { copy as ja } from './best-local-video-generation-apps/ja'
import { copy as zh } from './best-local-video-generation-apps/zh'
import { copy as es } from './best-local-video-generation-apps/es'
import { copy as pt } from './best-local-video-generation-apps/pt'
import { copy as ar } from './best-local-video-generation-apps/ar'
import { copy as ko } from './best-local-video-generation-apps/ko'

// List #29 (wave 1): video generation. Question answered: "which local app do I pick to generate video clips from text or images on my own computer?"
// Still images live on best-local-image-generation-apps; editing and cutting clips is a different job (local-ai-video-editing-compared); the model-versus-cloud
// decision lives on local-ai-video-generation-vs-cloud (hold group: linked one way only, never edited). Hardware is quoted only as each maker's own stated requirement.
export const en: ListCopy = {
  title: 'Best Local AI Video Generator Apps: 11 Picks for Windows, Mac and Linux',
  seoTitle: 'Best Local AI Video Generator Apps: 11 for PC and Mac',
  metaDescription: 'Eleven local AI video generator apps for Windows, Mac and Linux: Amuse, LTX Desktop, Phosphene, Mold, Guaardvark and more, with platforms and hardware.',
  twitterDescription: 'Which app should you pick to generate video clips on your own computer? Eleven picks for Windows, Mac and Linux, with platforms, licence and the makers’ stated hardware needs.',
  intro: 'Eleven apps cover the main ways to generate video clips from text or images on your own computer: {app:sdnext}, {app:ai-playground}, {app:ia-locale-facile-studio}, {app:amuse}, {app:ltx-desktop}, {app:phosphene}, {app:phasyn-studio}, {app:mold}, {app:guaardvark}, {app:mix-studio} and {app:iv-studio}. This list tells you which one to pick for your operating system and your graphics card or chip, and it quotes each maker’s own hardware requirements instead of a minimum of its own. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged video generation.',
  audience: 'People who want to generate short video clips from text or still images on their own Windows PC, Mac or Linux computer and need an app that fits their graphics card or chip and the amount of setup they accept',
  readTime: '9 min read',
  primaryTerm: 'best local ai video generator',
  targetKeywords: ['best local ai video generator', 'local ai video generator', 'text to video offline', 'image to video local', 'run ltx video locally', 'wan 2.2 local app', 'ai video generator for pc', 'ai video generator mac'],
  leadAnswerBlock: '**Pick by your computer: Amuse on Windows, Phosphene on Apple silicon Macs, LTX Desktop for LTX models on Windows, Linux or Mac. On Linux with an NVIDIA card choose Phasyn Studio or Guaardvark; Mold suits a command line, Mix Studio sits on ComfyUI, IV Studio builds short films.**',
  quickAnswer: {
    question: 'Which app should I pick to generate video clips on my own computer?',
    answer: 'It depends on your computer and on your graphics memory. Amuse is the Windows pick for NVIDIA, AMD and Intel cards, Phosphene is the Mac pick, and LTX Desktop runs the LTX models on Windows, Linux and Mac. Phasyn Studio, Guaardvark, Mold, Mix Studio and IV Studio cover Linux, an all-in-one studio, a command line, a simple interface on ComfyUI and short films.',
    bullets: [
      'Windows PC: Amuse (free; Apache-2.0 source code, compiled releases under their own licence).',
      'Mac with Apple silicon: Phosphene (freemium, MIT) or LTX Desktop (free, Apache-2.0 app).',
      'Linux with an NVIDIA card: Phasyn Studio (free, Apache-2.0 software) or Guaardvark (free, MIT).',
      'More control on any system: Mold (free, MIT), Mix Studio (free, GPL-3.0) or IV Studio (free).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven video generation apps are picked by operating system and graphics hardware, with price, platforms and licence read from each app’s directory record and hardware figures taken from the makers’ own pages.',
    plain: 'Local video generation means an app on your computer turns a text prompt or a still image into a short clip with a video model that you download once. The app and the model are two different things, and each model carries its own licence, which can limit commercial use or even where a clip may be used. “Local” means the work runs on your own graphics card or chip; some apps in the table call online video models instead, so check the Runs column.',
    items: [
      'Windows: {app:amuse}. Mac with Apple silicon: {app:phosphene}. LTX models on Windows, Linux or Mac: {app:ltx-desktop}.',
      'Linux with an NVIDIA card: {app:phasyn-studio} for planning shots and {app:guaardvark} as an all-in-one studio; {app:mold} adds a command line and a desktop app.',
      'Simple controls on top of ComfyUI: {app:mix-studio}. A film studio with recurring characters: {app:iv-studio}.',
      'Video asks for a lot of graphics memory and disk space, so this list quotes the makers’ own requirements and invents no minimum.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about video quality or speed.',
      'Windows with no node wiring: {app:ia-locale-facile-studio}.',
      'One browser interface for images and video across many graphics cards: {app:sdnext}.',
      'Intel Core Ultra or Arc PC: {app:ai-playground}.',
    ],
  },
  which: {
    title: 'Which App for Which Computer',
    text: '**Pick by your computer first, then by what you want to make.** Each line names the app to try first.',
    items: [
      '**Windows PC with an NVIDIA, AMD or Intel graphics card:** {app:amuse}. **Windows with a large NVIDIA card and the LTX models:** {app:ltx-desktop}.',
      '**Mac with Apple silicon:** {app:phosphene} (freemium, MIT) or {app:ltx-desktop}; the LTX Desktop README lists 48 GB or more of memory for every local job on a Mac and 32 GB as the advertised minimum, so check it before you install.',
      '**Linux with an NVIDIA card:** {app:phasyn-studio} for planning shots and cutting takes, {app:guaardvark} for an all-in-one studio, {app:ltx-desktop} for a desktop app and {app:mold} for a command line.',
      '**A simple interface on ComfyUI, also from a phone on your network:** {app:mix-studio}. **Short films with recurring characters:** {app:iv-studio}. **A command line, a desktop app and an API from one tool:** {app:mold}.',
      '**Video from online models, directed from your computer:** {app:arcreel}, {app:localminidrama} and {app:cozyclay} send video generation to online providers that you connect with your own keys or accounts, according to their READMEs, and {app:nodetool} runs supported text and image models locally and takes your own provider keys for other models. Their Runs column says Hybrid, so read each review before you assume the clips are made on your computer.',
      '**An AI coding assistant that produces whole videos:** {app:openmontage}; its README lists online provider keys and an optional local video setup for GPU owners. **Cloud models first, a local engine as an option:** {app:open-generative-ai}, whose README describes a desktop app that can drive a Wan2GP install for local video.',
      '**AnimateDiff:** {app:animatediff} is still a familiar name from older guides, but its directory record shows no update for more than three months, so the table carries a warning; the [AnimateDiff Guide](/power-local-llm/animatediff-video-generation-guide) explains what it does.',
      '**A model rather than an app (Wan, LTX, HunyuanVideo):** see [Invideo vs Local AI Video](/power-local-llm/local-ai-video-generation-vs-cloud), which compares local video models with a cloud service.',
      '**Windows PC with an NVIDIA or Intel Arc card and no wish to wire nodes:** {app:ia-locale-facile-studio}.',
      '**One device only:** a separate list with its own picks exists for [Windows](/power-local-llm/best-local-video-generation-apps-for-windows).',
      '**NVIDIA, AMD, Intel or Apple graphics and one browser interface for images and video:** {app:sdnext}.',
      '**Intel Core Ultra or Arc PC with images, video and chat in one app:** {app:ai-playground}.',
    ],
  },
  picks: [
    {
      slug: 'amuse',
      role: 'Free Windows Studio for NVIDIA, AMD and Intel Graphics Cards',
      bestFor: 'Windows PC, any graphics card brand',
      why: '**Amuse is a free Windows app that generates video and images on your own graphics card.** According to its website it needs no sign-up, works with NVIDIA, AMD and Intel cards and lists text-to-video, image-to-video and video-to-video modes with models such as Wan 2.2 and LTX. The source code is Apache-2.0, the compiled releases use a separate Amuse 2.0 License, and each model carries its own licence.',
      skip: 'Skip it if you use a Mac or Linux: its website says it is Windows only. The site recommends 16 GB or more of video memory for video and larger models, compared with 8 GB for smaller image models, and it tells you to check each model’s terms before you use outputs commercially.',
    },
    {
      slug: 'ltx-desktop',
      role: 'Desktop App for the LTX Video Models From Lightricks',
      bestFor: 'LTX models on Windows, Linux or Apple silicon Macs',
      why: '**LTX Desktop is a free, Apache-2.0 desktop app from Lightricks that generates video with LTX models on your own hardware.** According to its README it offers text to video, image to video with an optional end frame and audio to video, installs from Windows, macOS and Linux packages on GitHub, and runs on supported NVIDIA GPUs and Apple silicon Macs. Model weights are downloaded separately and can carry additional licences.',
      skip: 'Skip it if your hardware is modest: the README lists an NVIDIA GPU with 24 GB or more of VRAM on Windows and Linux, an Apple silicon Mac with 48 GB or more of memory and 100 GB or more of free disk space. The Runs column says Hybrid because the README names optional cloud features such as API text encoding and Gemini prompt enhancement.',
    },
    {
      slug: 'phosphene',
      role: 'Free Open-Source Video Studio for Apple Silicon Macs',
      bestFor: 'Mac with Apple silicon, free to start',
      why: '**Phosphene is a Mac app that makes video with sound, images, songs and speech on your own Apple silicon Mac.** According to its README it runs LTX-2.5 and other models locally with MLX, offers text-to-video and image-to-video, is MIT-licensed and free, and has an optional paid Pro tier. The README lists what each amount of unified memory can run and says memory decides what you can run.',
      skip: 'Skip it on Windows, Linux or an Intel Mac: the README says Apple silicon only and mentions Linux on Apple silicon only as a community port. Plan for disk space, since the README lists 18 GB free for setup and about 27.5 GB for LTX-2.5 video, and read the Hailuo H3 licence note under Common Mistakes.',
    },
    {
      slug: 'phasyn-studio',
      role: 'Linux Studio for Planning Shots and Cutting Takes With Sound',
      bestFor: 'Linux with an NVIDIA GPU, film-style work',
      why: '**Phasyn Studio is a free, Apache-2.0 Linux app for making animated shorts with sound on your own NVIDIA GPU.** According to its README you plan a shot on a storyboard, generate picture and sound together with MiniMax-H3, start from text, first and last frames or references, render several variants and cut the takes on one timeline. Image Studio and Video Studio share a project.',
      skip: 'Skip it if you do not run Linux or have no NVIDIA card: the README asks for a driver that supports CUDA 13.0 and about 200 GB for video weights, and installs with a git clone and an install script. The models are not included; the README says MiniMax-H3 and the videos it makes may not be used or shown in the EU, the UK, South Korea or the US.',
    },
    {
      slug: 'mold',
      role: 'Command Line, Desktop App and API for Images and Video',
      bestFor: 'NVIDIA CUDA or Apple silicon, one tool for scripts',
      why: '**Mold is a free, MIT-licensed tool for local image and video generation on NVIDIA CUDA or Apple silicon Metal, with a command line, a desktop app, a web studio and a REST API built on one engine.** According to its README it supports text-to-video and image-to-video with models such as LTX Video, Wan and MiniMax H3, and model weights keep their own licences.',
      skip: 'Skip it on Windows if you want local generation from a ready installer: the README says the published Windows build is CPU and remote-hosts only, and a local CUDA build follows a recipe in its desktop guide. The Mac Studio app needs macOS 26 or later, and the Windows installer is self-signed, so verify the certificate as the README asks.',
    },
    {
      slug: 'guaardvark',
      role: 'Self-Hosted Studio for Chat, Agents and Video on One GPU',
      bestFor: 'Linux with an NVIDIA card, one app for many jobs',
      why: '**Guaardvark is a free, MIT-licensed self-hosted studio that, according to its README, runs chat with your files, agents and local video, image, music and voice generation on your own GPU.** Its video page lists Wan 2.2 as the default model with text and image to video, and its hardware table lists the 5B model from 6 GB of VRAM and the whole studio on a 16 GB NVIDIA card. It includes an MCP server for coding agents.',
      skip: 'Skip it if you only want a video generator: it is a large studio with many parts. The main install is Linux with an NVIDIA GPU, the README lists other routes for Windows 11 through WSL2, Docker and macOS on Apple silicon, and its two larger MiniMax H3 builds are listed at 24 GB and 48 GB.',
    },
    {
      slug: 'mix-studio',
      role: 'Simple Web Interface for Video Workflows on ComfyUI',
      bestFor: 'ComfyUI users who want focused controls, also from a phone',
      why: '**Mix Studio is a free, GPL-3.0 local web interface that builds ComfyUI graphs for image, edit, video, motion-transfer and upscale jobs from focused controls.** According to its README it detects an existing ComfyUI install, curates model families such as LTX 2.5, LTX 2.3, Wan 2.2 and MiniMax H3, and can be opened from a phone on the same Wi-Fi or through Tailscale.',
      skip: 'Skip it if you do not want ComfyUI underneath it. The README says Windows with NVIDIA supports the full workflow set, Apple silicon uses a smaller subset, AMD ROCm is experimental and 24 GB of VRAM is recommended for larger video workflows; model weights keep their own licences.',
    },
    {
      slug: 'iv-studio',
      role: 'Desktop Film Studio With Recurring Characters',
      bestFor: 'Short films on Windows or Linux with ComfyUI',
      why: '**IV Studio is a free desktop film studio that, according to its README, keeps characters, faces and voices consistent from shot to shot and adds pictures, music and an editor.** It works through your own ComfyUI on Windows 10 or 11 and Linux, offers seven video models in one picker, some of which run on your PC and some through your own online accounts, and can render on a GPU in your own RunPod or Modal account if you have no strong card.',
      skip: 'Skip it if you want everything on your own computer or use a Mac: the README says Macs render in the cloud. It recommends an NVIDIA card with 24 GB of VRAM (16 GB works), ComfyUI 0.33 or newer and 64 GB of system RAM, and says using MiniMax H3 through IV Studio means agreeing to terms that carry MiniMax’s use restrictions.',
    },
    {
      slug: 'ia-locale-facile-studio',
      role: 'Windows Studio for Images and Video Without Nodes',
      bestFor: 'No node wiring, Windows',
      why: '**IA Locale Facile Studio is a Windows app that, according to [its README](https://github.com/gm59110-blip/ia-locale-facile-studio), installs the ComfyUI engine and models into its own folder and needs no node wiring.** It covers images, short Wan 2.2 video clips, audio and chat, with a free edition and a one-time Premium licence.',
      skip: 'Skip it if you have an AMD graphics card, a Mac or Linux, or if you require open source. The maker names 6 GB of video memory, 16 GB of RAM and 40 GB of disk as the minimum. The app is very new, made by one person, and the free edition contacts a licence server.',
    },
    {
      slug: 'sdnext',
      role: 'Browser Interface for Images and Video Across Many GPU Types',
      bestFor: 'One web interface on NVIDIA, AMD, Intel or Apple',
      why: '**SD.Next is a free, open-source web interface that creates and edits images and video with diffusion models on your own hardware.** According to its [repository](https://github.com/vladmandic/sdnext) it covers NVIDIA, AMD, Intel and Apple hardware, added a Vulkan backend in December 2026 and includes inpainting, ControlNet and LoRA. A launcher installs it on Windows; the licence file is Apache-2.0.',
      skip: 'Skip it if you want a very simple app: it is a full web interface, and on Linux and macOS you clone the repository and run a script. The documentation names no minimum video memory, the Windows launcher needs 6 GB or more of free disk space before any models, and each model carries its own licence.',
    },
    {
      slug: 'ai-playground',
      role: 'Intel’s Installer for Local Images, Video and Chat',
      bestFor: 'Intel Core Ultra or Arc PCs',
      why: '**AI Playground is Intel’s free, MIT-licensed desktop app that creates images and video and runs chat on your own PC.** According to its [README](https://github.com/intel/AI-Playground) it installs from a Windows installer, with an experimental Linux package, and offers image models such as SDXL, Flux.1 and Z-Image and video models such as LTX and Wan.',
      skip: 'Skip it if you do not have supported Intel hardware: the README names a Core Series 3 chip with 12 GB of memory for Essentials mode, and a Core Ultra processor or an Arc card with at least 8 GB of video memory for Studio mode. It is beta software, recommends 82 GB or more of disk space, has optional cloud models you add with your own keys, and each model carries its own licence.',
    },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your computer.** Amuse and IA Locale Facile Studio run on Windows only, Phosphene on Apple silicon Macs only and Phasyn Studio on Linux only; the other picks list several systems, but a build can do less on one of them, such as Mold’s published Windows build (CPU and remote hosts only) or IV Studio on a Mac (renders in the cloud).',
      '**Compare the maker’s hardware figures with your own card or chip.** The figures differ widely: Amuse’s website recommends 16 GB or more of video memory for video, Guaardvark’s README lists its default Wan 2.2 model from 6 GB, and LTX Desktop’s README lists 24 GB or more of VRAM on Windows and Linux. PromptQuorum has no minimum of its own.',
      '**Plan the disk space.** Video models are large downloads: LTX Desktop’s README asks for 100 GB or more of free disk space, and Phasyn Studio’s README for about 200 GB of video weights.',
      '**Decide how much setup you accept.** Amuse, LTX Desktop and Phosphene start from an installer, Phasyn Studio and Guaardvark start from a script, Mix Studio and IV Studio both work through ComfyUI, and Mold adds a command line next to its apps.',
      '**Keep the app licence and the model licence apart.** An app can be MIT, Apache-2.0 or GPL while the model you load is non-commercial or limited by region; read the model’s licence before you share or sell clips.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid: LTX Desktop names optional cloud features, IV Studio can render on a GPU in your own cloud account, and the online-model apps in the table call providers that you connect.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and on this page.',
    ],
  },
  all: {
    title: 'All {N} Video Generation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video generation. It also contains studios that call online video models, chat apps with a video feature and older projects, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks and the hardware figures follow each maker’s website or README, linked under Sources. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about video quality, speed or how closely a clip follows a prompt.',
      'An app is only listed with its own PromptQuorum review. The picks cover different computers and levels of setup and are not ranked against each other, apps whose video models run online are described as such and are not picked, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing the app before checking your graphics memory and disk space.** The makers’ own figures differ: Amuse’s website recommends 16 GB or more of video memory for video, LTX Desktop’s README lists 24 GB or more of VRAM on Windows and Linux and 100 GB or more of free disk space, and Phosphene’s README lists what each amount of unified memory can run.',
      '**Treating the app licence as the licence for your clips.** The app can be open source while the model is restricted: Phosphene’s README says the licence of its Hailuo H3 model does not cover the EU, the UK, South Korea or the US, Phasyn Studio’s README says MiniMax-H3 and the videos it makes may not be used or shown there, and LTX Desktop’s README says model weights can carry additional licences.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: LTX Desktop names optional cloud features, IV Studio can render on a GPU in your own cloud account, and the online-model apps in the table call providers that you connect and pay for separately.',
      '**Skipping the check of terms, likeness and local law.** Local apps run whatever model you load, so the model’s licence and the law where you live decide what you may generate and share; this is especially true for clips that show real people, whose likeness and personal-data rules differ by country. This is general information, not legal advice.',
      '**Downloading from an unofficial site.** Take installers from the maker’s own page or GitHub release page; Mold’s README, for example, calls its Windows installer self-signed and asks you to verify the release certificate before you install it.',
      '**Reading a maker’s speed figure as your own.** PromptQuorum did not run these apps, and timings on maker pages come from the maker’s hardware: Phosphene’s README, for example, labels its render times with the Mac they were measured on and says yours will differ.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI video generator?', a: 'There is no single best one, because it depends on your computer, your graphics memory and the setup you accept. Start with Amuse on Windows, Phosphene on an Apple silicon Mac and LTX Desktop for the LTX models; choose Phasyn Studio, Guaardvark, Mold, Mix Studio or IV Studio for Linux, an all-in-one studio, a command line, a ComfyUI interface or short films. This list compares platforms, licences and the makers’ stated requirements, not video quality.' },
      { q: 'How much graphics memory do I need to generate video locally?', a: 'PromptQuorum did not test these apps and has no minimum of its own, so read each maker’s figures. Amuse’s website recommends 16 GB or more of video memory for video, Guaardvark’s README lists its default Wan 2.2 model from 6 GB of VRAM and the whole studio on a 16 GB NVIDIA card, and LTX Desktop’s README lists 24 GB or more of VRAM on Windows and Linux and 48 GB or more of memory on a Mac. Check the maker’s page for the current figure.' },
      { q: 'Which video generator app is best for a Mac?', a: 'Phosphene is built for Apple silicon Macs: according to its README it runs LTX-2.5 and other models on the Mac, and unified memory decides what you can run. LTX Desktop’s README lists macOS 26 or later and 48 GB or more of memory for every local job on a Mac, with 32 GB as the advertised minimum. Mix Studio’s README says Apple silicon uses a smaller workflow subset, IV Studio’s README says Macs render in the cloud, and Mold’s Mac Studio app needs macOS 26 or later.' },
      { q: 'Can I generate video without a strong graphics card?', a: 'Local generation needs a capable graphics card or chip, and the makers say so. Without one, IV Studio’s README describes rendering on a GPU in your own RunPod or Modal account, and Mold’s README says its published Windows build is CPU and remote hosts only; the video is then made on a remote machine, such as a cloud GPU you rent or another computer on your network, not on the one you sit at.' },
      { q: 'Can these apps turn a still image into a video?', a: 'Yes, according to the makers’ pages: Amuse lists image-to-video, LTX Desktop offers image to video with an optional end frame, Phosphene lists text-to-video and image-to-video, Guaardvark’s default Wan 2.2 model does text and image to video, Mold lists text-to-video and image-to-video, and Phasyn Studio lets you set first and last frames. This list does not compare how well any of them animates a picture.' },
      { q: 'Which apps in the table use online video models?', a: 'ArcReel, LocalMiniDrama and CozyClay send video generation to online providers that you connect, according to their READMEs, and NodeTool’s README describes running supported text and image models locally and connecting your own provider keys for other models. Open Generative AI offers cloud models with an optional local engine, and OpenMontage’s README lists online provider keys and an optional local video setup for GPU owners. The Runs column shows Local or Hybrid for every app, so read the review before you rely on one for local-only work.' },
      { q: 'Does the app licence cover the clips I generate?', a: 'Not by itself. The app is the program you open; the model is the set of learned weights it loads, such as Wan, LTX or Hailuo H3, and each model has its own licence. Phosphene’s and Phasyn Studio’s READMEs say the Hailuo H3 licence excludes the EU, the UK, South Korea and the US, and Phasyn Studio’s README marks Qwen-Image 2.1 as non-commercial. Read the model’s licence and check local law, especially for clips of real people; this is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[Amuse website](https://amuse-ai.com): platforms, graphics card support, video modes, video memory recommendation and licences.',
      '[LTX Desktop README](https://github.com/Lightricks/LTX-Desktop): modes, platforms, hardware, disk space and licence.',
      '[Phosphene README](https://github.com/mrbizarro/phosphene): platforms, memory tiers, disk space, licence and the Hailuo H3 licence note.',
      '[Phasyn Studio README](https://github.com/phasyn/phasyn-studio): Linux and NVIDIA requirements, disk space, install method and model licences.',
      '[Mold README](https://github.com/utensils/mold): CUDA and Metal support, Windows build, licence and model weights.',
      '[Guaardvark README](https://github.com/guaardvark/guaardvark): video models, hardware table, install routes and licence.',
      '[Mix Studio README](https://github.com/BlackMixture/Mix-Studio) and [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md): platforms, hardware guidance and licence.',
      '[IV Studio README](https://github.com/hollisorg/iv-studio): platforms, hardware, cloud rendering and MiniMax terms.',
      'The READMEs of [NodeTool](https://github.com/nodetool-ai/nodetool), [ArcReel](https://github.com/ArcReel/ArcReel), [LocalMiniDrama](https://github.com/xuanyustudio/LocalMiniDrama), [CozyClay](https://github.com/HaD0Yun/CozyClay), [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) and [Open Generative AI](https://github.com/Anil-matcha/Open-Generative-AI): online providers, provider keys and optional local engines.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      '[SD.Next README](https://github.com/vladmandic/sdnext): README and project site: platforms, hardware, install method and licence.',
      '[AI Playground README](https://github.com/intel/AI-Playground): README and project site: platforms, hardware, install method and licence.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image and video generation tools with vision and OCR tools, one job at a time.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the list for generating still images on your own computer.',
      '[Invideo vs Local AI Video](/power-local-llm/local-ai-video-generation-vs-cloud): the comparison of local video models with a cloud service, including licences and the hardware gate.',
      '[Local AI Video Editing Apps Compared](/power-local-llm/local-ai-video-editing-compared): the guide for cutting and finishing clips after you generate them.',
      '[Best Local AI Video Generator Apps for Windows](/power-local-llm/best-local-video-generation-apps-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video generation', 'Text-to-video', 'Local AI'],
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
  slug: 'best-local-video-generation-apps',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['video-generation'], include: ['ai-playground'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
