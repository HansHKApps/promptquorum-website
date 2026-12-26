import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-video-generation-apps-for-mac/de'
import { copy as fr } from './best-local-video-generation-apps-for-mac/fr'
import { copy as ja } from './best-local-video-generation-apps-for-mac/ja'
import { copy as zh } from './best-local-video-generation-apps-for-mac/zh'
import { copy as es } from './best-local-video-generation-apps-for-mac/es'
import { copy as pt } from './best-local-video-generation-apps-for-mac/pt'
import { copy as ar } from './best-local-video-generation-apps-for-mac/ar'
import { copy as ko } from './best-local-video-generation-apps-for-mac/ko'

// Sub-list of best-local-video-generation-apps (wave 3): "which video generation app should I pick on a Mac?"
// Picks chosen for the Mac: Apple silicon, unified memory, macOS version, install route (App Store, direct download, Terminal script); each checked on the maker's own page on 2026-12-26.
// Left off the picks after the device check: Guaardvark (its INSTALL.md says no video render on a Mac is on file), IV Studio (its README: on a Mac the cloud is the GPU),
// Open Generative AI (README: local video engine has no Apple silicon path), NodeTool (video through provider keys), AnimateDiff (no recent update), Amuse and Phasyn Studio (no Mac build).
// Draw Things is a title-test app and is picked only because fewer than eight other apps really fit a Mac (reported to the orchestrator).
export const en: ListCopy = {
  title: 'Best Local AI Video Generator Apps for Mac: 8 Picks for Apple Silicon and macOS',
  seoTitle: 'Best Local AI Video Generator Apps for Mac: 8 Picks',
  metaDescription: 'Eight local AI video generator apps for Mac: Phosphene, Mold, LTX Desktop, ComfyUI, MLX Studio and more, with the makers’ memory and macOS limits.',
  twitterDescription: 'Which app should you pick to generate video on a Mac? Eight picks by unified memory, macOS version and install route, with the makers’ own limits and facts from the app records.',
  intro: 'Eight apps cover the main ways to generate video clips on a Mac: {app:phosphene}, {app:mold}, {app:draw-things}, {app:ltx-desktop}, {app:mlx-studio}, {app:comfyui}, {app:mix-studio} and {app:locally-uncensored}. This list tells you which one to pick for your Mac’s memory, chip and macOS version, and it quotes each maker’s own limits instead of a minimum of its own; for other systems see the [list for every system](/power-local-llm/best-local-video-generation-apps) and the [Windows list](/power-local-llm/best-local-video-generation-apps-for-windows). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed Mac apps for video generation, including ones that call online models.',
  audience: 'Mac owners who want to generate short video clips from text or still images and need an app that fits their chip, their unified memory and their macOS version',
  readTime: '9 min read',
  primaryTerm: 'best local ai video generator for mac',
  targetKeywords: ['ai video generator mac', 'local ai video generator mac', 'text to video mac apple silicon', 'image to video mac offline', 'run ltx video on mac', 'wan 2.2 mac app', 'comfyui video generation mac', 'best video generation app apple silicon'],
  leadAnswerBlock: '**Start with Phosphene, a Mac-only app that is free to start, or Mold for a native Mac app with a command line. Draw Things installs from the App Store, and LTX Desktop suits a Mac with 48 GB or more of memory.**',
  quickAnswer: {
    question: 'Which app should I pick to generate video on a Mac?',
    answer: 'It depends on your Mac’s memory, your macOS version and how you want to install. Phosphene is the Mac-only pick, Mold the native Mac app on Apple’s Metal engine, Draw Things the App Store install and LTX Desktop the app for the LTX models on a Mac with a lot of memory. ComfyUI, Mix Studio, MLX Studio and Locally Uncensored cover node graphs, a simpler interface on ComfyUI, an all-round Mac app and a beta Mac build of a Windows-first studio.',
    bullets: [
      'Mac-only app, free to start: Phosphene (freemium, MIT).',
      'Native Mac app plus a command line: Mold (free, MIT). Install from the App Store: Draw Things (freemium).',
      'The LTX models on a Mac with 48 GB or more of memory: LTX Desktop (free, Apache-2.0 app).',
      'Node graphs: ComfyUI (free, GPL-3.0). A simpler interface on top of ComfyUI: Mix Studio (free, GPL-3.0).',
      'Chat, images and video in one Mac app: MLX Studio (free). A Windows PC instead: see the [Windows list](/power-local-llm/best-local-video-generation-apps-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight video generation apps are picked by Mac memory, macOS version and install route, with price, platforms and licence read from each app’s directory record and the limits taken from the makers’ own pages.',
    plain: 'Local video generation means an app on your Mac turns a text prompt or a still image into a short clip with a video model that you download once. A Mac has no separate graphics memory: the unified memory is shared with macOS and your other apps, so the amount of memory decides which models an app offers. “Local” means the work runs on your own chip; some apps also offer online options, so check the Runs column.',
    items: [
      'Mac only: {app:phosphene}. Native Mac app with a command line: {app:mold}. App Store install: {app:draw-things}.',
      'The LTX models: {app:ltx-desktop}, whose README lists 48 GB or more of memory for every local job and macOS 26 or later.',
      'Node graphs: {app:comfyui}. A simpler interface on ComfyUI: {app:mix-studio}. An all-round Mac app: {app:mlx-studio}.',
      'A beta Mac build of a Windows-first studio: {app:locally-uncensored}.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about video quality or speed.',
    ],
  },
  which: {
    title: 'Pick by Memory and macOS Version First, Then by Install Route',
    text: '**Check your Mac’s memory and macOS version first, then choose by how you want to install the app and how much control you want.** Each line names the app to try first; for other systems see the [list for every system](/power-local-llm/best-local-video-generation-apps) and the [Windows list](/power-local-llm/best-local-video-generation-apps-for-windows).',
    items: [
      '**A Mac-only app that is free to start:** {app:phosphene}. **A native Mac app with a command line and a REST API:** {app:mold}, whose README lists Mold Studio for Apple silicon on macOS 26 or later.',
      '**An install from the App Store:** {app:draw-things}; its App Store listing names Wan 2.2, LTX-2.3 and MiniMax H3 for video and describes the app as free with in-app purchases.',
      '**The LTX models on a Mac with plenty of memory:** {app:ltx-desktop}; its README lists 48 GB or more for every local job, 32 GB as the advertised minimum and macOS 26 or later for local generation.',
      '**Node graphs and many video models:** {app:comfyui} through its Comfy Desktop app. **A simpler interface on top of ComfyUI:** {app:mix-studio}, which offers a smaller set of workflows on a Mac.',
      '**One Mac app for chat, images and video:** {app:mlx-studio}. **A beta Mac build of a Windows-first studio:** {app:locally-uncensored}, whose README says the app has run on one Mac so far.',
      '**Online video models directed from a Mac:** {app:arcreel} manages online model providers and {app:cozyclay} stages shots in 3D as a reference for a video model, according to their READMEs; neither is a local generator and neither is a pick. **Still images, cutting clips or music instead:** the [Mac image list](/power-local-llm/best-local-image-generation-apps-for-mac), the [Mac video editing list](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and the [music and audio list](/power-local-llm/best-local-ai-music-audio-apps).',
    ],
  },
  picks: [
    {
      slug: 'phosphene',
      role: 'Mac-Only Video Studio for Apple Silicon',
      bestFor: 'Apple silicon Macs, free to start',
      why: '**Phosphene is a Mac app that makes video with sound, pictures, songs and speech on your own Apple silicon Mac.** According to its [README](https://github.com/mrbizarro/phosphene) it runs LTX-2.5 and MiniMax H3 locally with MLX, offers text-to-video and image-to-video, is MIT-licensed, is free to start with an optional paid Pro tier and installs as a Mac app from [phosphene.video](https://phosphene.video). The README lists what each amount of unified memory can run and says memory decides what you can run.',
      skip: 'Skip it on an Intel Mac or a Windows PC, because the README says Apple silicon only. Plan for disk space (the README lists 18 GB free for setup and about 27.5 GB for LTX-2.5 video) and read its note that the MiniMax H3 licence does not cover the EU, the UK, South Korea or the US. The README also says anonymous usage counts are on by default and can be switched off in Settings.',
    },
    {
      slug: 'mold',
      role: 'Native Mac App on Apple’s Metal Engine, With a Command Line',
      bestFor: 'Mac users who also want scripts or other machines',
      why: '**Mold is a free, MIT-licensed tool for local image and video generation on Apple silicon Metal or NVIDIA CUDA, with a native Mac app, a command line and a REST API built on one engine.** According to its [README](https://github.com/utensils/mold) Mold Studio for Mac is a native app for Apple silicon on macOS 26 or later with the Metal engine built in, and the video models it lists include LTX Video, Wan and MiniMax H3. The README names Wan 1.3B and 5B and MiniMax H3’s compact runtime for Apple Metal and says MiniMax H3 requests on Metal are checked against free unified memory.',
      skip: 'Skip it if your Mac runs an older macOS and you want the native app: Mold Studio needs macOS 26 or later, while the second Mac app, Mold Desktop, lists macOS 12 or newer. Model weights keep their own licences according to the README, so read each model page before you share clips.',
    },
    {
      slug: 'draw-things',
      role: 'App Store Install With Image and Video on Apple Devices',
      bestFor: 'App Store install, Mac and iPhone',
      why: '**Draw Things is an App Store app for Mac and iPhone that generates images locally and also lists video.** Its [App Store listing](https://apps.apple.com/us/app/draw-things-offline-ai-art/id6444050820) names Wan 2.2, LTX-2.3 and MiniMax H3 for video, requires macOS 12.4 or later and describes the app as free with in-app purchases. The [maker’s site](https://drawthings.ai) says the free edition runs locally and that cloud compute is optional.',
      skip: 'Skip it if you need to know the memory a video model asks for before you download it: the listing and the site read for this list state no memory figure for video. The Runs column says Hybrid because the site offers optional cloud compute, so check which mode a job uses.',
    },
    {
      slug: 'ltx-desktop',
      role: 'Desktop App for the LTX Models on Macs With Plenty of Memory',
      bestFor: 'LTX models, Mac with 48 GB or more',
      why: '**LTX Desktop is a free, Apache-2.0 desktop app from Lightricks that generates video with LTX models on Apple silicon Macs.** According to its [README](https://github.com/Lightricks/LTX-Desktop) it offers text to video, image to video with an optional end frame and audio to video, installs from a DMG for Apple silicon and downloads model weights separately. For every local job on a Mac the README lists 48 GB or more of memory, with 32 GB as the advertised minimum.',
      skip: 'Skip it on a Mac with less memory or an older macOS: the README says local generation is not available on macOS 14 and 15 and that Macs with less than 24 GB, and Intel Macs, use only the Gen Space API. It also asks for 100 GB or more of free disk space, and the Runs column says Hybrid because the README names optional cloud features such as Gemini prompt enhancement.',
    },
    {
      slug: 'mlx-studio',
      role: 'All-Round Mac App With a Local Video Mode',
      bestFor: 'Chat, images and video in one Mac app',
      why: '**MLX Studio is a free Mac app for Apple silicon that bundles chat, image generation and local video generation on the open-source vMLX engine.** Its [README](https://github.com/jjang-ai/mlxstudio) lists Wan 2.1 and 2.2, LTX-2, 2.3 and 2.5 and MiniMax H3 for video, a signed DMG download and an Apache-2.0 licence. The [maker’s site](https://mlx.studio) says it runs offline with no account and needs the internet only to download models.',
      skip: 'Skip it if video is all you want: the README presents video as one feature next to chat, image and API tools, and the site gives 8 GB of unified memory as the minimum and 16 GB or more as recommended for the app as a whole, not for video. Check the exact macOS minimum on the download page, because the README and the site name slightly different versions.',
    },
    {
      slug: 'comfyui',
      role: 'Node-Based Studio With a Mac Desktop App',
      bestFor: 'Control over every step, many video models',
      why: '**ComfyUI is a free, GPL-3.0 node-based studio whose Comfy Desktop app installs on Macs with Apple silicon.** The [maker’s documentation](https://docs.comfy.org/installation/desktop/macos) lists macOS 13 or later, a Mac with Apple silicon (M1 or later) and a DMG install, and its [README](https://github.com/Comfy-Org/ComfyUI) names video models such as Wan 2.1 and 2.2, LTX-Video 2 and 2.3 and HunyuanVideo 1.5. The [download page](https://www.comfy.org/download) says open models such as Wan 2.1 and LTX can run locally.',
      skip: 'Skip it if you want a ready-made window with one prompt box: you work with node graphs and download models yourself, and the pages read for this list give no memory figure for a Mac. Whether a given video model runs on Metal depends on the model; Mix Studio’s guide, for example, lists several of its curated video routes as unavailable on Apple Metal, so check each model’s own page.',
    },
    {
      slug: 'mix-studio',
      role: 'Simple Web Interface on ComfyUI With a Mac Workflow Subset',
      bestFor: 'ComfyUI on a Mac with focused controls',
      why: '**Mix Studio is a free, GPL-3.0 local web interface that builds ComfyUI graphs for image, edit, video and upscale jobs from focused controls.** According to its [README](https://github.com/BlackMixture/Mix-Studio) Apple silicon macOS uses a Metal-compatible subset with the official BF16 LTX 2.3 weights, and its [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) lists Git, Node.js 22 or newer and a source-based ComfyUI environment as the Mac setup.',
      skip: 'Skip it if you want the full model list on a Mac: the README says the LTX 2.5 and MiniMax H3 routes use NVIDIA-specific weights and are unavailable on Apple Metal, and the guide lists Wan 2.2 as unavailable there too. It installs by running a .command script in Terminal, and the guide advises closing memory-heavy apps before larger LTX runs.',
    },
    {
      slug: 'locally-uncensored',
      role: 'Beta Mac Build of a Windows-First Studio',
      bestFor: 'Trying a Windows-first studio on a Mac',
      why: '**Locally Uncensored is a desktop app for chat, images and video whose Apple silicon Mac build is labelled beta.** According to its [README](https://github.com/PurpleDoubleD/locally-uncensored) it is AGPL-3.0-licensed, the Mac DMG needs macOS 14 or newer, Intel Macs are not supported, and on a Mac the Create page makes images and video on the Mac itself without ComfyUI.',
      skip: 'Skip it if you want a Mac app with a track record: the README itself says the app has run on one Mac so far, that computer control is not fully tested on macOS and that the automatic update is not confirmed there. The ComfyUI-based video models and the VRAM figures in its README describe Windows and Linux, not the Mac. Its name says uncensored, so read what its README says about content filters before you use it, and remember that the model’s licence and local law still decide what you may generate and share.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Check your Mac’s memory first.** A Mac shares one pool of unified memory between macOS, your other apps and the video model, and the makers state their own figures: Phosphene’s README lists what each amount can run and LTX Desktop’s README lists 48 GB or more for every local job. PromptQuorum has no minimum of its own.',
      '**Check your chip and macOS version.** Phosphene lists Apple silicon only, Mold Studio and LTX Desktop list macOS 26 or later for local generation, Comfy Desktop lists macOS 13 or later, Draw Things lists macOS 12.4 or later and MLX Studio lists macOS 14 or later.',
      '**Choose the install route.** Draw Things comes from the App Store; Phosphene, LTX Desktop, Mold Studio, MLX Studio and Comfy Desktop are downloads from the maker; Mix Studio runs a .command script in Terminal and needs a ComfyUI source install.',
      '**Plan the disk space.** Video models are large downloads: Phosphene’s README lists 18 GB free for setup plus about 27.5 GB for LTX-2.5 video, and LTX Desktop’s README asks for 100 GB or more of free disk space.',
      '**Keep the app licence and the model licence apart.** An app can be MIT or Apache-2.0 while the model you load is limited by region or use; Phosphene’s README says the MiniMax H3 licence does not cover the EU, the UK, South Korea or the US.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid: LTX Desktop names optional cloud features, Draw Things offers optional cloud compute, and some apps in the table call online video models that you connect.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Video Generation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video generation and whose record lists Mac under platforms, plus ComfyUI, Draw Things and MLX Studio, which their makers describe as able to make video. It also contains studios that call online video models and older projects, so use the Platforms, Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the video models an app downloads carry their own licences.',
      'The picks and the memory and macOS limits follow each maker’s website, README or store listing, linked in the picks and under Sources. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about video quality, speed or how closely a clip follows a prompt.',
      'An app is only listed with its own PromptQuorum review. Apps whose maker page says that local video does not run on a Mac, or that a Mac renders in the cloud, are not picks, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing the app before checking your Mac’s memory and macOS version.** The makers’ own limits differ: Phosphene lists Apple silicon only, LTX Desktop’s README lists 48 GB or more of memory and macOS 26 or later for local jobs, and Mold Studio needs macOS 26 or later.',
      '**Treating the app licence as the licence for your clips.** The app can be open source while the model is restricted: Phosphene’s README says the MiniMax H3 licence does not cover the EU, the UK, South Korea or the US, and the READMEs of LTX Desktop and Mold say model weights carry their own licences. Local apps run whatever model you load, so the model’s licence and the law where you live decide what you may generate and share, especially for clips of real people; this is general information, not legal advice.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: LTX Desktop names optional cloud features, Draw Things offers optional cloud compute, and Phosphene’s README says it checks for updates and contacts Hugging Face or CivitAI when you download models, with anonymous usage counts on by default.',
      '**Leaving a local server or API open to the network.** The vMLX README lists 0.0.0.0 as the default bind address of its standalone server, Phosphene’s README lists a local HTTP API and an MCP server for agents and says its studio listens on 127.0.0.1 only, and Mix Studio’s guide describes phone access over Wi-Fi or Tailscale. Before you switch such access on, read what the maker says about who can reach it.',
      '**Running an install script without reading it.** Mold’s README offers a one-line installer from its own GitHub repository and Mix Studio asks you to run a .command file in Terminal; take installers from the maker’s own page and read a script before you run it.',
      '**Reading a maker’s speed figure as your own.** PromptQuorum did not run these apps, and timings on maker pages come from the maker’s hardware: Phosphene’s README, for example, labels its timings with the Mac they were measured on and says yours will differ.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI video generator for Mac?', a: 'There is no single best one, because it depends on your Mac’s memory, your macOS version and how you want to install. Phosphene is the Mac-only pick, Mold the native Mac app with a command line, Draw Things the App Store install and LTX Desktop the app for the LTX models on a Mac with 48 GB or more of memory. This list compares platforms, licences and the makers’ stated limits, not video quality.' },
      { q: 'How much memory does a Mac need to generate video locally?', a: 'PromptQuorum did not test these apps and has no minimum of its own, so read each maker’s figures. LTX Desktop’s README lists 48 GB or more for every local job on a Mac with 32 GB as the advertised minimum, Phosphene’s README lists what each amount of unified memory can run, and the pages read for this list give no video figure for Draw Things or ComfyUI. Check the maker’s page for the current number.' },
      { q: 'Does video generation work on an Intel Mac?', a: 'The makers’ pages say mostly no. Phosphene lists Apple silicon only, LTX Desktop’s README says Intel Macs use only its Gen Space API, Locally Uncensored’s README says Intel Macs are not supported, and the Comfy Desktop documentation lists Apple silicon (M1 or later). Draw Things’ listing requires macOS 12.4 or later without naming a minimum chip.' },
      { q: 'Which of these apps come from the Mac App Store?', a: 'Draw Things does: its App Store listing describes it as free with in-app purchases. The maker pages of the other picks describe a direct download, a DMG from GitHub or the maker’s site, or, for Mix Studio, a script that you run in Terminal. Store listings change, so open the maker’s page linked in each pick for the current install route.' },
      { q: 'Why are some video generator apps for Mac not picks?', a: 'As read at the time of the last refresh, their makers’ own pages show no working local video route on a Mac. Guaardvark’s install guide says video generation through ComfyUI on Metal is not verified and no Mac render is on file, IV Studio’s README says that on a Mac the cloud is the GPU, Open Generative AI’s README says its local video engine has no Apple silicon path, and NodeTool’s README says it runs supported text and image models locally and uses your own provider keys for other models. Amuse and Phasyn Studio have no Mac build.' },
      { q: 'Can these apps turn a still image into a video?', a: 'Yes, according to the makers’ pages: Phosphene and LTX Desktop list image-to-video, Draw Things’ site lists image-to-video, MLX Studio’s README lists Wan image-to-video, and ComfyUI and Mix Studio use models that support it. Which models run on a Mac differs by app, and this list does not compare how well any of them animates a picture.' },
      { q: 'Does the app licence cover the clips I generate?', a: 'Not by itself. The app is the program you open; the model is the set of learned weights it loads, such as LTX, Wan or MiniMax H3, and each model has its own licence. Phosphene’s README says the MiniMax H3 licence does not cover the EU, the UK, South Korea or the US. Read the model’s licence and check local law, especially for clips of real people; this is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Phosphene README](https://github.com/mrbizarro/phosphene): Apple silicon requirement, memory tiers, disk space, licence and the MiniMax H3 licence note.',
      '[Mold README](https://github.com/utensils/mold): Mold Studio for Mac, Metal support, video models and model licences.',
      '[Draw Things App Store listing](https://apps.apple.com/us/app/draw-things-offline-ai-art/id6444050820) and [Draw Things website](https://drawthings.ai): video models, macOS version, price model and cloud compute.',
      '[LTX Desktop README](https://github.com/Lightricks/LTX-Desktop): modes, macOS and memory requirements, disk space and licence.',
      '[MLX Studio README](https://github.com/jjang-ai/mlxstudio), [MLX Studio website](https://mlx.studio) and [vMLX README](https://github.com/jjang-ai/vmlx): video models, macOS and memory, install and server defaults.',
      '[Comfy Desktop macOS documentation](https://docs.comfy.org/installation/desktop/macos), [ComfyUI README](https://github.com/Comfy-Org/ComfyUI) and [ComfyUI download page](https://www.comfy.org/download): Mac requirements, video models and licence.',
      '[Mix Studio README](https://github.com/BlackMixture/Mix-Studio) and [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md): the Mac workflow subset and setup.',
      '[Locally Uncensored README](https://github.com/PurpleDoubleD/locally-uncensored): the beta Mac build, macOS version and licence.',
      'The READMEs of [Guaardvark](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md), [IV Studio](https://github.com/hollisorg/iv-studio), [Open Generative AI](https://github.com/Anil-matcha/Open-Generative-AI), [NodeTool](https://github.com/nodetool-ai/nodetool), [ArcReel](https://github.com/ArcReel/ArcReel) and [CozyClay](https://github.com/HaD0Yun/CozyClay): why these apps are not Mac picks.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image and video generation tools with vision and OCR tools, one job at a time.',
      '[Best Local AI Video Generator Apps](/power-local-llm/best-local-video-generation-apps): the parent list with picks for Windows, Mac and Linux.',
      '[Best Local AI Video Generator Apps for Windows](/power-local-llm/best-local-video-generation-apps-for-windows): the sibling list for Windows PCs with NVIDIA, AMD or Intel graphics.',
      '[Best Local AI Image Generator Apps for Mac](/power-local-llm/best-local-image-generation-apps-for-mac) and [Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the neighbour lists for still images.',
      '[Best Local AI Video Editing Apps for Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps): the neighbour lists for cutting and finishing clips after you generate them.',
      '[Best Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps): the neighbour list for songs and sound, which some video apps also make.',
      '[Invideo vs Local AI Video](/power-local-llm/local-ai-video-generation-vs-cloud): the comparison of local video models with a cloud service, including licences and the hardware gate.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video generation', 'Apple silicon', 'macOS'],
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
  slug: 'best-local-video-generation-apps-for-mac',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-video-generation-apps',
  roundup: { cats: ['video-generation'], plat: 'mac', include: ['comfyui', 'draw-things', 'mlx-studio'], exclude: ['loci-ai', 'open-generative-ai', 'iv-studio', 'cozyclay'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
