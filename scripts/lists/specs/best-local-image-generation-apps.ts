import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-image-generation-apps/de'
import { copy as fr } from './best-local-image-generation-apps/fr'
import { copy as ja } from './best-local-image-generation-apps/ja'
import { copy as zh } from './best-local-image-generation-apps/zh'
import { copy as es } from './best-local-image-generation-apps/es'
import { copy as pt } from './best-local-image-generation-apps/pt'
import { copy as ar } from './best-local-image-generation-apps/ar'
import { copy as ko } from './best-local-image-generation-apps/ko'

// List #15 (wave 1): image generation. Question answered: "which app should I pick to generate images with AI on my own computer?"
// The model comparison (FLUX, Stable Diffusion 3.5, Qwen-Image; local vs cloud) lives on local-ai-image-generation-vs-cloud, the category guide on local-llm-images-video-compared; this list is the choice between apps.
export const en: ListCopy = {
  title: 'Best Local AI Image Generator Apps: 11 Picks for Windows, Mac and Linux',
  seoTitle: 'Best Local AI Image Generator Apps: 11 for PC and Mac',
  metaDescription: 'Eleven local AI image generator apps for Windows, Mac and Linux: Amuse, Easy Diffusion, ComfyUI, Invoke, DiffusionBear and more, by platform and licence.',
  twitterDescription: 'Which app should you pick to generate images on your own computer? Eleven picks for Windows, Mac and Linux, with platforms, licence and last update from the app records.',
  intro: 'Eleven apps cover the main ways to generate images with AI on your own computer: {app:sdnext}, {app:ai-playground}, {app:ia-locale-facile-studio}, {app:amuse}, {app:easy-diffusion}, {app:stability-matrix}, {app:comfyui}, {app:invoke-ai}, {app:krita-ai-diffusion}, {app:diffusionbear} and {app:radiant-canvas}. This list tells you which one to pick for your operating system, your graphics card or chip and the amount of setup you accept. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged image generation.',
  audience: 'People who want to generate images with AI on their own Windows PC, Mac or Linux computer and need an app that fits their hardware and the amount of setup they accept',
  readTime: '9 min read',
  primaryTerm: 'best local ai image generator',
  targetKeywords: ['best local ai image generator', 'local ai image generator', 'stable diffusion app', 'run flux locally', 'offline ai image generator', 'ai image generator for pc', 'ai image generator mac', 'local image generation software'],
  leadAnswerBlock: '**Pick by your computer: Amuse on Windows, DiffusionBear or Radiant Canvas on an Apple silicon Mac, Easy Diffusion for a one-click start on any system. Choose ComfyUI for node workflows, Invoke for a layered canvas, Krita AI Diffusion inside Krita, Stability Matrix to install and switch interfaces.**',
  quickAnswer: {
    question: 'Which app should I pick to generate images on my own computer?',
    answer: 'It depends on your computer and on how much setup you accept. Amuse is the Windows pick for NVIDIA, AMD and Intel graphics cards, DiffusionBear and Radiant Canvas are the Mac picks, and Easy Diffusion is a one-click start on any system. ComfyUI, Invoke and Krita AI Diffusion add node graphs, a layered canvas and painting, and Stability Matrix installs several interfaces for you.',
    bullets: [
      'Windows PC: Amuse (free; Apache-2.0 source code, compiled releases under their own licence).',
      'Mac with Apple silicon: DiffusionBear (free, MIT) or Radiant Canvas (freemium, closed source).',
      'Any system, easy start: Easy Diffusion (free, custom licence with use restrictions) or Stability Matrix (free, AGPL-3.0 source code).',
      'More control: ComfyUI (free, GPL-3.0), Invoke (Apache-2.0) and Krita AI Diffusion (freemium, GPL-3.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven image generation apps are picked by operating system and amount of setup, with price, platforms and licence read from each app’s directory record.',
    plain: 'Local image generation means an app on your computer turns a text prompt into a picture with an image model that you download once. The app and the model are two different things, and each model carries its own licence, which can limit commercial use. “Local” means the work runs on your own graphics card or chip; a few apps also offer optional online features, so check the Runs column.',
    items: [
      'Windows: {app:amuse} for NVIDIA, AMD and Intel cards. Any system with a one-click start: {app:easy-diffusion}.',
      'Mac with Apple silicon: {app:diffusionbear} (free, open source) or {app:radiant-canvas} (Mac App Store, freemium).',
      'More control: {app:comfyui} for node graphs, {app:invoke-ai} for a canvas and {app:krita-ai-diffusion} inside Krita; {app:stability-matrix} installs and switches between several interfaces.',
      'The app and the model are separate: every image model has its own licence, so read it before you share or sell images.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about image quality or speed.',
      'Windows with no node wiring: {app:ia-locale-facile-studio}.',
      'One browser interface for images and video across many graphics cards: {app:sdnext}.',
      'Intel Core Ultra or Arc PC: {app:ai-playground}.',
    ],
  },
  which: {
    title: 'Which App for Which Computer',
    text: '**Pick by your computer first, then by how much control you want.** Each line names the app to try first.',
    items: [
      '**Windows PC with an NVIDIA, AMD or Intel graphics card:** {app:amuse}. **Any system, one-click start, with a CPU option in its README:** {app:easy-diffusion}.',
      '**Several interfaces from one launcher:** {app:stability-matrix}. **Full control with node graphs:** {app:comfyui}; {app:mix-studio} puts simpler controls on top of a ComfyUI install you already have, and {app:nodetool} is a node-workflow studio that can use local engines or your own provider accounts.',
      '**A canvas with inpainting and layers:** {app:invoke-ai}. **Painting in Krita:** {app:krita-ai-diffusion}. **Editing a photo by brushing an area and describing the change:** {app:kokon}.',
      '**Apple silicon Mac:** {app:diffusionbear} (free, MIT) or {app:radiant-canvas} (Mac App Store). Both list a recent macOS as a requirement; on an older macOS look at {app:invoke-ai}, {app:stability-matrix}, {app:comfyui} or {app:easy-diffusion}.',
      '**iPhone, iPad or Android:** the table lists {app:conjure}, {app:genva}, {app:localpix} and {app:sdai}.',
      '**AUTOMATIC1111, Fooocus or DiffusionBee:** {app:automatic1111-webui}, {app:fooocus} and {app:diffusionbee} are still familiar names, but their directory records show no update for more than three months, so the table carries a warning. {app:stability-matrix} lists AUTOMATIC1111 and Fooocus among the interfaces it installs.',
      '**A model rather than an app (FLUX, Stable Diffusion 3.5, Qwen-Image):** see [Local AI Images vs Cloud](/power-local-llm/local-ai-image-generation-vs-cloud), which compares model families by licence and video memory.',
      '**Windows PC with an NVIDIA or Intel Arc card and no wish to wire nodes:** {app:ia-locale-facile-studio}.',
      '**One device only:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-image-generation-apps-for-mac).',
      '**NVIDIA, AMD, Intel or Apple graphics and one browser interface for images and video:** {app:sdnext}.',
      '**Intel Core Ultra or Arc PC with images, video and chat in one app:** {app:ai-playground}.',
    ],
  },
  picks: [
    {
      slug: 'amuse',
      role: 'Free Windows Studio for NVIDIA, AMD and Intel Graphics Cards',
      bestFor: 'Windows PC, any graphics card brand',
      why: '**Amuse is a free Windows app that generates images on your own graphics card.** According to its website it needs no account, works with NVIDIA, AMD and Intel cards and also makes video, music, speech and text. The source code is Apache-2.0, the compiled releases use a separate Amuse 2.0 License, and each model carries its own licence.',
      skip: 'Skip it if you use a Mac or Linux: it is Windows only. Its site lists 8 GB of video memory for smaller image models and 16 GB or more for video and larger models, and its review notes that PromptQuorum did not check the maker’s speed and privacy statements.',
    },
    {
      slug: 'easy-diffusion',
      role: 'One-Click Installer With a Browser Interface',
      bestFor: 'Simple start on Windows, Mac or Linux',
      why: '**Easy Diffusion is a free one-click installer for local Stable Diffusion with a browser interface, a task queue and community plugins.** According to its README it runs on Windows, Linux and Mac, on an NVIDIA or AMD graphics card or on a CPU, and its newer engine adds Flux models. The record lists inpainting and low-VRAM support.',
      skip: 'Skip it if you want node graphs or a layered canvas: ComfyUI and Invoke are built around those. Its licence is custom: according to the README it carries the CreativeML Open RAIL-M use restrictions, so read them before you share or sell images.',
    },
    {
      slug: 'stability-matrix',
      role: 'Installer and Launcher for Several Image Interfaces',
      bestFor: 'Trying several interfaces from one launcher',
      why: '**Stability Matrix is a free desktop package manager that installs and updates local image interfaces such as ComfyUI, AUTOMATIC1111, InvokeAI and Fooocus from one window.** According to its README it also has a built-in inference interface, a model browser for CivitAI and Hugging Face and a portable mode. It runs on Windows, Linux and Apple silicon Macs.',
      skip: 'Skip it if you want one finished app with its own support: each interface it installs keeps its own requirements and licence, and the README lists no minimum hardware. The source code is AGPL-3.0, and the pre-built binaries use the Lykos end user licence agreement.',
    },
    {
      slug: 'comfyui',
      role: 'Node-Graph Editor for Advanced Workflows',
      bestFor: 'Full control over each generation step',
      why: '**ComfyUI is a free, GPL-3.0 interface where you build image workflows as a graph of connected nodes, without code.** According to its README it runs on Windows, Linux and macOS, offers a desktop installer for Windows and macOS and a portable Windows build, and can run large open models on as little as 4 GB of VRAM and 8 GB of RAM. The README also describes a local API for other programs.',
      skip: 'Skip it if you want one prompt box and a few sliders: ComfyUI is built around a graph of nodes. Its README mentions optional paid API nodes that call online services, and the `--offline` option turns them off.',
    },
    {
      slug: 'invoke-ai',
      role: 'Canvas With Layers for Inpainting and Outpainting',
      bestFor: 'Editing and compositing on a canvas',
      why: '**Invoke is an Apache-2.0 open-source creative engine for images and video that runs on your own hardware, built around a canvas with inpainting, outpainting, regional prompts and control layers.** According to its README it also offers node-based workflows and runs on Windows, Linux and Apple silicon Macs with NVIDIA, AMD, Intel Arc or Apple graphics. The Invoke Launcher installs and updates it.',
      skip: 'Skip it if you want a bare-bones generator. According to its README, each model family has its own licence, some of them non-commercial, and hosted providers such as OpenAI and Google Gemini can be added and are billed to your own account, so leave them off if images must stay on your computer.',
    },
    {
      slug: 'krita-ai-diffusion',
      role: 'Inpainting and Live Painting Inside Krita',
      bestFor: 'Artists who paint in Krita',
      why: '**Krita AI Diffusion is a GPL-3.0 plugin that adds generative fill, expand, live painting and upscaling to the Krita painting app.** According to its README it runs on Windows, Linux and macOS and uses ComfyUI as its local backend, which the plugin can install for you. The record lists it as freemium and hybrid because the optional Interstice.cloud service is paid.',
      skip: 'Skip it if you do not paint in Krita or your graphics card is small: the README recommends at least 6 GB of VRAM on NVIDIA for local use and says a CPU works but is very slow. Choose the local server, not Interstice.cloud, if images must stay on your computer.',
    },
    {
      slug: 'diffusionbear',
      role: 'Free Open-Source Image Studio for Apple Silicon Macs',
      bestFor: 'Mac with Apple silicon, free',
      why: '**DiffusionBear is a free, MIT-licensed image app for Apple silicon Macs that runs FLUX, Qwen-Image, Z-Image and SDXL-family models on Apple’s MLX framework.** According to its website, generation runs on the Mac once the model weights are downloaded; it offers masked editing and a local REST API and is not affiliated with DiffusionBee. Model weights keep their upstream licences, some of them non-commercial or capped by revenue.',
      skip: 'Skip it on an Intel Mac, Windows or Linux, or if your Mac runs an older macOS: its website says Apple silicon only and macOS 26.2 or later, and recommends 16 GB of unified memory.',
    },
    {
      slug: 'radiant-canvas',
      role: 'Mac App Store Image Generator With a Free Tier',
      bestFor: 'Mac, installed from the App Store',
      why: '**Radiant Canvas is a Mac App Store app that makes and edits images on an Apple silicon Mac, with a free tier and an optional PRO tier.** Its page lists image models such as FLUX.2 Klein, Qwen Image Edit and Z-Image, model comparison, upscaling and a node-based Studio, and says creating and editing run on the Mac once the models are downloaded. PRO is sold as a monthly, yearly or one-time purchase.',
      skip: 'Skip it on Windows, Linux, an Intel Mac or a Mac before macOS 26.2, or if you want open-source code: it is closed source. Per its page, manual controls, negative prompts and LoRA or LoKr adapters sit in the PRO tier, and model licences differ and are shown before each download.',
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
      '**Start with your computer.** Amuse and IA Locale Facile Studio run on Windows only, DiffusionBear and Radiant Canvas on Apple silicon Macs only, AI Playground on Windows and Linux, and the other picks list Windows, Mac and Linux; check the Platforms column.',
      '**Match the model to your graphics memory.** The model, not the app, decides how much video memory or unified memory you need: Invoke’s README lists a minimum for each model family, and Amuse’s website gives different figures for smaller image models and for video.',
      '**Decide how much setup you accept.** Amuse, Easy Diffusion and the two Mac apps start from an installer or the App Store, Stability Matrix installs other interfaces for you, and ComfyUI and Invoke add node workflows and a layered canvas.',
      '**Keep the app licence and the model licence apart.** An app can be MIT, Apache-2.0 or GPL while the model you load is non-commercial or capped by revenue; read the model’s licence before you share or sell images.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid: Krita AI Diffusion can use the paid Interstice.cloud service, Invoke’s README says hosted providers can be added, and ComfyUI’s README mentions optional paid API nodes.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; in their records, all eleven picks show an update within three months at the time of writing.',
    ],
  },
  all: {
    title: 'All {N} Image Generation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged image generation. It also contains phone apps, plugins, video studios and chat apps that make images next to their main job, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about image quality, speed or how closely an image follows a prompt.',
      'An app is only listed with its own PromptQuorum review. The picks cover different computers and levels of setup and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing the app before checking your graphics memory.** The model you load decides what fits: Invoke’s README lists a minimum per model family, Krita AI Diffusion recommends at least 6 GB of VRAM on NVIDIA, and DiffusionBear recommends 16 GB of unified memory.',
      '**Treating the app licence as the licence for your images.** The app can be open source while the model is non-commercial or capped by revenue; Invoke’s README, DiffusionBear’s website and Amuse’s website each say models carry their own terms.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: Krita AI Diffusion can use the paid Interstice.cloud service, Invoke can add hosted providers, and ComfyUI has optional paid API nodes that its `--offline` option disables.',
      '**Skipping the check of terms and local law.** Local apps run whatever model you load, and this list does not record content-filter settings for the picks; read the model’s licence and use restrictions (Easy Diffusion’s README lists restrictions for content that breaks laws or causes harm) and check the law where you live before you generate or share images, especially of real people. This is general information, not legal advice.',
      '**Downloading from an unofficial site.** Take the installer from the maker’s own page or GitHub release page, as the Amuse review advises, and take model files from the model’s official page.',
      '**Picking an older name by habit.** AUTOMATIC1111, Fooocus and DiffusionBee are still familiar names, but their directory records show no recent update; DiffusionBear is a different, newer project, not a new version of DiffusionBee.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI image generator?', a: 'There is no single best one, because it depends on your computer and the setup you accept. On Windows start with Amuse, on an Apple silicon Mac with DiffusionBear or Radiant Canvas, and on any system with Easy Diffusion; choose ComfyUI, Invoke or Krita AI Diffusion for node graphs, a canvas or painting. This list compares platforms, licences and setup, not image quality.' },
      { q: 'Do I need a graphics card to generate images locally?', a: 'A graphics card makes local generation practical, but the picks differ. According to its README, Easy Diffusion runs on an NVIDIA or AMD card or on a CPU, and Krita AI Diffusion says a CPU works but is very slow and recommends at least 6 GB of VRAM on NVIDIA. On a Mac, DiffusionBear and Radiant Canvas use the Apple silicon chip, and DiffusionBear recommends 16 GB of unified memory.' },
      { q: 'Which image generator app is best for a Mac?', a: 'DiffusionBear (free, MIT) and Radiant Canvas (freemium, Mac App Store) are built for Apple silicon, but according to their pages both need macOS 26.2 or later and neither runs on an Intel Mac. On an older macOS, Invoke’s README lists macOS 14 or later for Apple silicon, and ComfyUI, Stability Matrix and Easy Diffusion also list Mac support. Check each project page for the current requirement.' },
      { q: 'Which of these apps is easiest to start with?', a: 'PromptQuorum did not install or time these apps, so it cannot rank ease of use. Easy Diffusion calls itself a one-click installer, Amuse and the two Mac apps install like ordinary apps, and Stability Matrix installs other interfaces for you. ComfyUI builds images from a node graph, which gives more control and is a different way of working.' },
      { q: 'Is DiffusionBear the same as DiffusionBee?', a: 'No. DiffusionBear’s website says it is not affiliated with DiffusionBee and offers a read-only import of DiffusionBee files. DiffusionBee’s directory record shows no update for more than three months, so its table row carries a warning, while DiffusionBear’s record lists a recent update.' },
      { q: 'Can I use the images I generate commercially?', a: 'That depends on the licence of the model you load, not only on the app. Invoke’s README lists a licence for each model family and marks some as non-commercial, DiffusionBear’s website says some model weights are non-commercial or capped by revenue, and Amuse’s website says each model has its own terms. Read the model’s licence and check local law for what you generate and share; this is general information, not legal advice.' },
      { q: 'What is the difference between an image app and an image model?', a: 'The app is the program you open; the model is the set of learned weights it loads to make pictures, such as FLUX, Stable Diffusion, Qwen-Image or Z-Image. Most apps here can load several models, which you download separately and which carry their own licences. [Local AI Images vs Cloud](/power-local-llm/local-ai-image-generation-vs-cloud) compares model families.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[Amuse website](https://amuse-ai.com): platforms, graphics card support, price and model licences.',
      '[Easy Diffusion README](https://github.com/easydiffusion/easydiffusion): platforms, hardware, install method and licence.',
      '[Stability Matrix README](https://github.com/LykosAI/StabilityMatrix): supported interfaces, platforms and licence.',
      '[ComfyUI README](https://github.com/Comfy-Org/ComfyUI): platforms, desktop installer, hardware notes and API nodes.',
      '[Invoke README](https://github.com/invoke-ai/InvokeAI): licence, platforms, model licences and hosted providers.',
      '[Krita AI Diffusion README](https://github.com/Acly/krita-ai-diffusion): licence, platforms, hardware and cloud option.',
      '[DiffusionBear website](https://www.diffusionbear.com): Apple silicon requirement, licence and model weights.',
      '[Radiant Canvas page](https://radiantbeargames.com/radiant-canvas): requirements, tiers and model licences.',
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
      '[Local AI Images vs Cloud](/power-local-llm/local-ai-image-generation-vs-cloud): the model comparison for FLUX, Stable Diffusion 3.5 and Qwen-Image, with licence terms, VRAM needs and cloud services.',
      '[Best Local AI Image Generator Apps for Mac](/power-local-llm/best-local-image-generation-apps-for-mac): a separate list for Mac with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Image generation', 'Stable Diffusion', 'Local AI'],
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
  slug: 'best-local-image-generation-apps',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['image-generation'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
