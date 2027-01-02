import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-image-generation-apps-for-mac/de'
import { copy as fr } from './best-local-image-generation-apps-for-mac/fr'
import { copy as ja } from './best-local-image-generation-apps-for-mac/ja'
import { copy as zh } from './best-local-image-generation-apps-for-mac/zh'
import { copy as es } from './best-local-image-generation-apps-for-mac/es'
import { copy as pt } from './best-local-image-generation-apps-for-mac/pt'
import { copy as ar } from './best-local-image-generation-apps-for-mac/ar'
import { copy as ko } from './best-local-image-generation-apps-for-mac/ko'

// Sub-list of best-local-image-generation-apps (wave 3): "which image generator app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route (Mac App Store, DMG, Homebrew, ZIP and script), memory notes only as each maker states them.
// Each pick was checked on the maker's own page or README on 2026-12-26. Frozen title-test apps (Draw Things, Stable Diffusion WebUI Forge, StableSwarmUI) are not picks and are not named in the text; they can only appear in the auto table.
export const en: ListCopy = {
  title: 'Best Local AI Image Generator Apps for Mac: 9 Picks by Chip and macOS Version',
  seoTitle: 'Best Local AI Image Generator Apps for Mac: 9 Picks',
  metaDescription: 'Nine image generator apps for Mac: Radiant Canvas, DiffusionBear, Nativ, Invoke, ComfyUI and more, with macOS version, install route and licence per app.',
  twitterDescription: 'Which image generator app should you pick on a Mac? Nine apps sorted by chip, macOS version and install route, with facts from the makers and the app records.',
  intro: 'Nine apps cover the main ways to generate images with local AI on a Mac: {app:sdnext}, {app:radiant-canvas}, {app:diffusionbear}, {app:nativ}, {app:invoke-ai}, {app:comfyui}, {app:krita-ai-diffusion}, {app:easy-diffusion} and {app:mold}. This list sorts them by what a Mac decides: the chip, the macOS version and how each app installs. For Windows and Linux readers, the [image generator list for every system](/power-local-llm/best-local-image-generation-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged image generation.',
  audience: 'Mac owners who want to generate images from text prompts on their own Mac and need an app that fits their chip, their macOS version and the setup they accept',
  readTime: '8 min read',
  primaryTerm: 'local ai image generator for mac',
  targetKeywords: ['local ai image generator mac', 'stable diffusion macos', 'stable diffusion mac', 'ai image generator mac offline', 'run flux on mac', 'free ai image generator mac', 'comfyui mac', 'best ai image generator app for mac'],
  leadAnswerBlock: '**Pick DiffusionBear for a free, open-source Mac app or Radiant Canvas for the Mac App Store; both list Apple silicon and macOS 26.2 or later. On an older macOS, try Invoke, whose README lists macOS 14 or later, or Krita AI Diffusion inside Krita.**',
  quickAnswer: {
    question: 'Which image generator app should I pick on a Mac?',
    answer: 'It depends on your chip, your macOS version and how you want to install. DiffusionBear is the free open-source pick and Radiant Canvas the Mac App Store pick, both for Apple silicon and macOS 26.2 or later. Invoke lists macOS 14 or later, ComfyUI has a desktop app for macOS, and Nativ puts chat and images in one Mac app.',
    bullets: [
      'Free and open source on Apple silicon: DiffusionBear (MIT). From the Mac App Store, with a free tier: Radiant Canvas.',
      'Chat and images in one free Mac app: Nativ (MIT; Apple silicon, macOS 26 or later).',
      'An older macOS: Invoke (Apache-2.0; macOS 14 or later) or Krita AI Diffusion (GPL-3.0; the README lists MPS on macOS 14 or later).',
      'Node graphs: ComfyUI (GPL-3.0, desktop app for macOS). Terminal or desktop studio on Metal: Mold (MIT).',
      'A browser interface started from a script: Easy Diffusion (free, custom licence with use restrictions).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac image generator apps are picked by chip, macOS version and install route, with price, platforms and licence read from each app’s directory record.',
    plain: 'Local image generation means an app on your Mac turns a text prompt into a picture with an image model that you download once. The app and the model are two different things, and each model carries its own licence. “Local” means the work runs on your own Mac; a few apps also offer optional online features, so check the Runs column.',
    items: [
      'Free, open source, Apple silicon: {app:diffusionbear}. The Mac App Store with a free tier: {app:radiant-canvas}. Chat and images in one app: {app:nativ}.',
      'macOS 26 or later is listed for {app:diffusionbear}, {app:radiant-canvas} and {app:nativ}; {app:invoke-ai} lists macOS 14 or later.',
      'More control: {app:comfyui} for node graphs, {app:invoke-ai} for a layered canvas and {app:krita-ai-diffusion} inside Krita.',
      'A script or terminal start: {app:easy-diffusion} from a ZIP, {app:mold} as a command-line tool with Mac desktop apps.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about image quality or speed.',
      'A browser interface for images and video, started from a script: {app:sdnext}.',
    ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by Install Route and Control',
    text: '**Check your Mac’s chip and macOS version first, then choose by how you want to install and how much control you want.** This page covers the Mac only; each line below names the app to try first.',
    items: [
      '**A free, open-source app on an Apple silicon Mac with macOS 26.2 or later:** {app:diffusionbear}. **The Mac App Store with a free tier:** {app:radiant-canvas}.',
      '**An older macOS:** {app:invoke-ai} for a layered canvas and {app:krita-ai-diffusion} for painting in Krita both list macOS 14 or later; open each maker’s page for the current requirement.',
      '**Chat, images and a local API in one Mac app:** {app:nativ}, whose README lists Apple silicon and macOS 26 or later.',
      '**Node graphs:** {app:comfyui}, which has a desktop app for macOS. {app:mix-studio} puts simpler controls on top of a ComfyUI install you already have.',
      '**A script or terminal start:** {app:easy-diffusion} from a ZIP and a start script, or {app:mold} as a command-line tool. **Several interfaces from one launcher:** {app:stability-matrix}, whose README lists an Apple silicon download.',
      '**Other Mac image apps in the table, such as DiffusionBee (a different project from DiffusionBear), AUTOMATIC1111 and Fooocus:** {app:diffusionbee}, {app:automatic1111-webui} and {app:fooocus} still list a Mac version, and the table shows each one’s last update date with a warning when it is more than three months old.',
      '**Another system or another job:** the [image generator list for every system](/power-local-llm/best-local-image-generation-apps), [photo editing and upscaling on a Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac) for changing a photo you already have, and [video generation](/power-local-llm/best-local-video-generation-apps) for moving pictures.',
      '**A browser interface for images and video from a cloned repository:** {app:sdnext}.',
    ],
  },
  picks: [
    {
      slug: 'radiant-canvas',
      role: 'Mac App Store Image Generator With a Free Tier',
      bestFor: 'Mac App Store, free tier',
      why: '**Radiant Canvas is a Mac App Store app that generates and edits images on an Apple silicon Mac, with a free tier and a paid PRO tier.** According to [the maker’s page](https://radiantbeargames.com/radiant-canvas) it offers eight image models and an upscaler and works offline once the models are downloaded. The free tier includes all eight models; PRO adds manual controls and LoRA adapters and is sold monthly, yearly or as a one-time purchase.',
      skip: 'Skip it on an Intel Mac, on a macOS before 26.2 or if you want open-source code: the page requires Apple silicon and macOS 26.2 or later, says Intel Macs are not supported, and the app is closed source. The page says most models need 16 GB of memory, with higher figures for some, and that model licences differ and are shown before each download.',
    },
    {
      slug: 'diffusionbear',
      role: 'Free Open-Source Studio Built on Apple’s MLX',
      bestFor: 'Free open-source app',
      why: '**DiffusionBear is a free, MIT-licensed image app for Apple silicon Macs that runs open image models on Apple’s MLX framework.** [The maker’s site](https://www.diffusionbear.com) describes masked editing, a local REST API, model downloads from inside the app and generation that runs offline once the weights are downloaded. It installs from a DMG or a ZIP, and the site says the app is ad-hoc signed and gives a terminal command to run on the first launch.',
      skip: 'Skip it on an Intel Mac or a macOS before 26.2: the site lists macOS 26.2 or later, says there is no Intel path and recommends 16 GB of unified memory. Model weights keep their own upstream licences, which vary.',
    },
    {
      slug: 'nativ',
      role: 'Free Mac App for Chat and Images on MLX',
      bestFor: 'Chat and images in one app',
      why: '**Nativ is a free, MIT-licensed Mac app that runs open models on Apple silicon with MLX and has an Images tab next to its chat window.** According to [its README](https://github.com/Neywa-Labs/nativ) the tab generates and edits images locally with compatible MLX image models, and inference runs on your Mac after a model has been downloaded. The README lists a DMG download from GitHub Releases and a Homebrew option.',
      skip: 'Skip it if you only want image generation or run a macOS before 26: the README requires Apple silicon and macOS 26 or newer and does not name image model families, and [the maker’s site](https://runnativ.ai) gives general memory figures (8 GB for small models, 16 GB or more for mid-size ones). Read [its privacy policy](https://runnativ.ai/privacy), which describes a Nativ Connect relay that is not end-to-end encrypted.',
    },
    {
      slug: 'invoke-ai',
      role: 'Layered Canvas for Inpainting, From macOS 14',
      bestFor: 'Canvas editing on an older macOS',
      why: '**Invoke is an Apache-2.0 open-source creative engine whose canvas combines inpainting, outpainting, regional prompts and control layers, with node workflows for repeatable runs.** According to [its README](https://github.com/invoke-ai/InvokeAI) the Mac download is a DMG for Apple silicon on macOS 14 or later, and the Invoke Launcher installs, updates and starts it.',
      skip: 'Skip it if you want a bare-bones generator. The README lists a minimum video memory per model family but no figure for a Mac, says each model family has its own licence, some of them non-commercial, and says hosted providers can be added and are billed to your own account, so leave them off if images must stay on your Mac.',
    },
    {
      slug: 'comfyui',
      role: 'Node-Graph Editor With a Desktop App for macOS',
      bestFor: 'Node graphs, full control',
      why: '**ComfyUI is a free, GPL-3.0 interface where you build image workflows as a graph of connected nodes.** According to [its README](https://github.com/Comfy-Org/ComfyUI) the Desktop app is the recommended route on Windows and macOS, while comfy-cli or a manual install need a working PyTorch setup. The README says core downloads nothing unless you request it.',
      skip: 'Skip it if you want one prompt box and a few sliders: ComfyUI is built around graphs of nodes, and the README gives no Mac-specific memory figure. Its optional paid API nodes call online services, and the README says the `--offline` flag turns them off.',
    },
    {
      slug: 'krita-ai-diffusion',
      role: 'Inpainting and Live Painting Inside Krita',
      bestFor: 'Artists who paint in Krita',
      why: '**Krita AI Diffusion is a GPL-3.0 plugin that adds inpainting, live painting and upscaling to the Krita painting app.** According to [its README](https://github.com/Acly/krita-ai-diffusion) it lists macOS among its systems, MPS on macOS 14 or later for Apple silicon, and you install it from a ZIP inside Krita. Its Configure button starts a local server installation or connects to an existing one.',
      skip: 'Skip it if you do not paint in Krita: it is a plugin, not a stand-alone app. The README recommends at least 6 GB of VRAM on NVIDIA for local use, gives no Mac memory figure and says a CPU works but is very slow; it also mentions cloud generation, so use the local server if images must stay on your Mac.',
    },
    {
      slug: 'easy-diffusion',
      role: 'Browser Interface Started From a ZIP and a Script',
      bestFor: 'Simple browser start',
      why: '**Easy Diffusion is a free app for local Stable Diffusion with a browser interface, a task queue and plugins.** According to [its README](https://github.com/easydiffusion/easydiffusion) the Mac download is a ZIP that you unpack and start with a script from a terminal, its hardware list names M1 to M4 Macs, and its newer engine supports Flux models. The record lists inpainting and low-VRAM support.',
      skip: 'Skip it if you want node graphs or a layered canvas, or need a stated macOS minimum: the README gives none and does not say which Macs run its Flux support. Its licence is custom: the README says it carries the CreativeML Open RAIL-M use restrictions, so read them before you share or sell images.',
    },
    {
      slug: 'mold',
      role: 'Command-Line Tool and Mac Apps on Apple’s Metal',
      bestFor: 'Terminal users on Apple silicon',
      why: '**Mold is a free, MIT-licensed image and video generator written in Rust that uses Metal on Apple silicon.** According to [the maker’s page](https://utensils.io/mold) it offers two Mac apps as DMG downloads, Mold Studio for macOS 26 or later and Mold Desktop for macOS 12 or later, and [its README](https://github.com/utensils/mold) adds a command-line tool and lists FLUX, Stable Diffusion, Z-Image and Qwen-Image among its supported models.',
      skip: 'Skip it if you want a step-by-step tutorial or have an Intel Mac: the Mac downloads are Apple silicon builds, the README says models download automatically on first use and points to its model catalog for hardware needs. It also describes remote hosts (LAN, Tailscale, RunPod), so leave those unset if images must stay on your Mac.',
    },
    {
      slug: 'sdnext',
      role: 'Web Interface for Images and Video Started From a Script',
      bestFor: 'A browser interface on a Mac',
      why: '**SD.Next is a free, open-source web interface for creating and editing images and video with local diffusion models, and its [repository](https://github.com/vladmandic/sdnext) lists Apple MPS among its backends.** On a Mac you clone the repository and run `./webui.sh`, then use it in your browser. The licence file is Apache-2.0.',
      skip: 'Skip it if you want a Mac app from a disk image or the App Store: the setup is developer-style. The documentation names no minimum memory, and each model carries its own licence.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Install Route and Memory',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: DiffusionBear and Radiant Canvas list Apple silicon and macOS 26.2 or later, Nativ lists macOS 26 or later, Invoke’s README lists macOS 14 or later, and Krita AI Diffusion’s README lists MPS on macOS 14 or later.',
      '**Choose how you want to install.** Radiant Canvas comes from the Mac App Store; DiffusionBear, Invoke and Mold offer DMG downloads, and Nativ adds a Homebrew option; ComfyUI offers a desktop app, Easy Diffusion is a ZIP with a start script and Krita AI Diffusion installs from a ZIP inside Krita.',
      '**Match the model to your memory.** The model, not the app, decides how much memory you need, and the makers’ figures differ: DiffusionBear recommends 16 GB of unified memory, Radiant Canvas says most models need 16 GB with higher figures for some, and Nativ’s site gives general figures for models. ComfyUI’s and Invoke’s READMEs give no figure for a Mac.',
      '**Keep the app licence and the model licence apart.** An app can be MIT, Apache-2.0 or GPL-3.0 while the model you load is non-commercial; read the model’s licence before you share or sell images.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid: Krita AI Diffusion’s README mentions cloud generation, Invoke’s README says hosted providers can be added, ComfyUI has optional paid API nodes, and Mold can use remote hosts.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Image Generation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged image generation and whose record lists Mac under platforms, except code libraries and models that are not Mac apps. It also contains plugins, video studios and chat apps that make images next to their main job, and apps that use an online engine by default, so use the Runs and Best-for columns. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the image models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the chip, macOS and memory statements they make. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about image quality, speed or how closely an image follows a prompt.',
      'An app is only listed with its own PromptQuorum review. The picks are sorted by Mac situation, not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an Apple silicon app on an Intel Mac.** DiffusionBear’s site says there is no Intel path, Radiant Canvas’s page and Nativ’s site say Intel Macs are not supported, and the Mold downloads are Apple silicon builds, so check your chip under About This Mac first.',
      '**Choosing the app before checking your macOS version.** DiffusionBear, Radiant Canvas, Nativ and Mold Studio list macOS 26 or later, while Invoke’s README lists macOS 14 or later, so an older macOS narrows the choice; open the maker’s page for the current requirement.',
      '**Treating the app licence as the licence for your images.** DiffusionBear’s site says model weights keep their own licences, Radiant Canvas shows each model’s licence before its download, and Invoke’s README marks some model families non-commercial; read the model’s terms before you sell or publish images.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: Krita AI Diffusion’s README mentions cloud generation, Invoke’s README says hosted providers can be added, ComfyUI has optional paid API nodes, and Nativ’s privacy policy describes a Nativ Connect relay.',
      '**Running a terminal command from a download page without reading it.** DiffusionBear’s site gives a first-launch command, Easy Diffusion’s README starts it with a script and Mold’s page shows an install script; read what a command does and download only from the maker’s own page.',
      '**Skipping the check of terms and local law.** Local apps run whatever model you load, and this list does not record content-filter settings for the picks; read the model’s licence and use restrictions (Easy Diffusion’s README lists restrictions for content that breaks laws or causes harm) and check the law where you live before you generate or share images, especially of real people. This is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI image generator for a Mac?', a: 'There is no single best one, because it depends on your chip, your macOS version and how you want to install. DiffusionBear is the free open-source pick and Radiant Canvas the Mac App Store pick, both for Apple silicon and macOS 26.2 or later; on an older macOS look at Invoke or Krita AI Diffusion. This list compares install routes, requirements and licences, not image quality.' },
      { q: 'Do these image generator apps run on an Intel Mac?', a: 'Mostly not. DiffusionBear’s site says there is no Intel path, Radiant Canvas’s page and Nativ’s site say Intel Macs are not supported, and the Mold Mac downloads are Apple silicon builds. Easy Diffusion’s README names an Intel Mac with an AMD graphics card and a CPU option, and does not say how well either works, so check the page of the app you want.' },
      { q: 'How much memory does a Mac need to generate images?', a: 'It depends on the model, and the makers give different figures. DiffusionBear recommends 16 GB of unified memory, Radiant Canvas says most models need 16 GB with higher figures for some, and Nativ’s site gives general figures of 8 GB for small models and 16 GB or more for mid-size ones. PromptQuorum did not measure memory use, so check the page of the app and the model you plan to load.' },
      { q: 'What do MLX, Metal and MPS mean in these apps’ descriptions?', a: 'They name the Apple technologies that let a model use the Mac’s GPU: MLX is Apple’s open-source machine-learning framework for Apple silicon, Metal is Apple’s graphics and compute interface, and MPS is the Metal-based backend that PyTorch uses on a Mac. DiffusionBear’s site names MLX, Nativ’s site names MLX and Metal, Mold’s page names Metal and Krita AI Diffusion’s README names MPS. The label says what an app is built on, not how fast it is, and PromptQuorum did not compare speeds.' },
      { q: 'Can I use the images I generate commercially?', a: 'That depends on the licence of the model you load, not only on the app. Invoke’s README marks some model families non-commercial, DiffusionBear’s site says model weights keep their own licences, Radiant Canvas shows each model’s licence before its download, and the Mold README names a non-commercial research licence for one model. Read the model’s licence and check local law; this is general information, not legal advice.' },
      { q: 'Do I need the internet to generate images on a Mac?', a: 'Usually once, to download the model: DiffusionBear’s site says the internet is needed only to fetch the model weights, and Radiant Canvas’s page says new model downloads, purchases and restoring need a connection. After that the makers describe generation as working without one, but the Runs column shows Local or Hybrid. To check your own setup, switch Wi-Fi off after the download and generate one image.' },
      { q: 'What is the difference between an image app and an image model?', a: 'The app is the program you open; the model is the set of learned weights it loads to make pictures, such as FLUX, Stable Diffusion, Qwen-Image or Z-Image. Most apps here can load several models, which you download separately and which carry their own licences. [Local AI Images vs Cloud](/power-local-llm/local-ai-image-generation-vs-cloud) compares model families.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Radiant Canvas page](https://radiantbeargames.com/radiant-canvas): requirements, tiers, install route and model licences.',
      '[DiffusionBear website](https://www.diffusionbear.com): Apple silicon and macOS requirement, install, memory and model weights.',
      '[Nativ README](https://github.com/Neywa-Labs/nativ), [Nativ website](https://runnativ.ai) and [Nativ privacy policy](https://runnativ.ai/privacy): requirements, install, Images tab and data handling.',
      '[Invoke README](https://github.com/invoke-ai/InvokeAI): macOS download, licence, model licences and hosted providers.',
      '[ComfyUI README](https://github.com/Comfy-Org/ComfyUI): desktop app, install routes, offline flag and API nodes.',
      '[Krita AI Diffusion README](https://github.com/Acly/krita-ai-diffusion): macOS line, Krita version, hardware and cloud option.',
      '[Easy Diffusion README](https://github.com/easydiffusion/easydiffusion): Mac download, hardware list and use restrictions.',
      '[Mold website](https://utensils.io/mold) and [Mold README](https://github.com/utensils/mold): Mac apps, Metal, models and remote hosts.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      '[SD.Next README](https://github.com/vladmandic/sdnext): README and project site: platforms, hardware, install method and licence.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image and video generation tools with vision and OCR tools, one job at a time.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the parent list with picks for Windows, Mac and Linux.',
      '[Local AI Images vs Cloud](/power-local-llm/local-ai-image-generation-vs-cloud): the model comparison for FLUX, Stable Diffusion 3.5 and Qwen-Image, with licence terms and video memory needs.',
      '[Best Local AI Photo Editing and Upscaling Apps for Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac) and [Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps): the neighbour lists for changing a photo you already have; this page is for making new images from text.',
      '[Best Local AI Video Generation Apps](/power-local-llm/best-local-video-generation-apps): the neighbour list for making video from text or images.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): the Mac list for chat apps that run language models on your own Mac.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Image generation', 'macOS', 'Local AI'],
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
  slug: 'best-local-image-generation-apps-for-mac',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-image-generation-apps',
  // Table: every reviewed image-generation app whose record lists Mac, except code libraries and models that are not Mac apps.
  roundup: { cats: ['image-generation'], plat: 'mac', exclude: ['animatediff', 'controlnet', 'stable-diffusion'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
