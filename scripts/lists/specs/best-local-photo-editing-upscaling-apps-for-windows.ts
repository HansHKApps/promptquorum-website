import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-photo-editing-upscaling-apps-for-windows/de'
import { copy as fr } from './best-local-photo-editing-upscaling-apps-for-windows/fr'
import { copy as ja } from './best-local-photo-editing-upscaling-apps-for-windows/ja'
import { copy as zh } from './best-local-photo-editing-upscaling-apps-for-windows/zh'
import { copy as es } from './best-local-photo-editing-upscaling-apps-for-windows/es'
import { copy as pt } from './best-local-photo-editing-upscaling-apps-for-windows/pt'
import { copy as ar } from './best-local-photo-editing-upscaling-apps-for-windows/ar'
import { copy as ko } from './best-local-photo-editing-upscaling-apps-for-windows/ko'

// Sub-list of best-local-photo-editing-upscaling-apps (wave 3): "which photo editing or upscaling app should I pick on a Windows PC?"
// Picks chosen for Windows: Windows version, graphics card and driver (Vulkan, Direct3D 12, DirectML, CUDA), install route (installer, portable, Windows on ARM), what stays on the PC, memory notes only as each maker states them.
// Each pick was checked on the maker's own page, README, docs or release notes on 2026-12-26. Own picks, not a filtered copy of the parent or of the Mac list: calibraw, chainner, waifu2x-extension-gui and topaz-photo are Windows-side picks; darktable, rapidraw, upscayl and on1-photo-raw are re-checked here for Windows.
export const en: ListCopy = {
  title: 'Best Local AI Photo Editing and Upscaling Apps for Windows: 8 Picks by Windows Version and GPU',
  seoTitle: 'Best Local AI Photo Editing and Upscaling Apps for Windows',
  metaDescription: 'Eight photo editing and upscaling apps for Windows: darktable, RapidRAW, CalibRaw, Upscayl, Topaz Photo and more, with Windows version, GPU and install.',
  twitterDescription: 'Which photo editing or upscaling app should you pick on Windows? Eight apps sorted by Windows version, graphics card and install route, with facts from the makers and the app records.',
  intro: 'Eight apps cover the main ways to edit and upscale photos with local AI on a Windows PC: {app:darktable}, {app:rapidraw}, {app:calibraw}, {app:chainner}, {app:upscayl}, {app:waifu2x-extension-gui}, {app:topaz-photo} and {app:on1-photo-raw}. This list sorts them by what a Windows PC decides: the Windows version, the graphics card and its driver, how each app installs and what stays on the PC. For other systems, the [photo editing and upscaling list for every system](/power-local-llm/best-local-photo-editing-upscaling-apps) has the wider spread, and the [comparison guide](/power-local-llm/local-ai-photo-editing-upscaling-compared) explains the jobs. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged photo editing and upscaling.',
  audience: 'Windows PC owners who want to edit, enlarge or restore photos with AI on their own PC and need an app that fits their Windows version, their graphics card and the install route they accept',
  readTime: '9 min read',
  primaryTerm: 'local ai photo editor for windows',
  targetKeywords: ['local ai photo editor windows', 'ai photo upscaler windows', 'best free photo upscaler pc offline', 'raw photo editor windows free', 'ai photo upscaler no nvidia gpu', 'waifu2x extension gui', 'upscayl windows', 'topaz photo windows'],
  leadAnswerBlock: '**Pick darktable, RapidRAW or CalibRaw for a free RAW editor, Upscayl for free upscaling and Topaz Photo for a paid enhancer. Each maker states its own Windows version and graphics card needs, from Windows 10 to Windows 11, so check both first.**',
  quickAnswer: {
    question: 'Which photo editing or upscaling app should I pick on Windows?',
    answer: 'It depends on the job, your Windows version and your graphics card. darktable, RapidRAW and CalibRaw are free RAW editors, Upscayl, chaiNNer and Waifu2x-Extension-GUI upscale for free, Topaz Photo is a paid enhancer and ON1 Photo RAW is a one-time purchase that lists Windows 11.',
    bullets: [
      'Free RAW editors: darktable (GPL-3.0; x64 and Windows on ARM installers), RapidRAW (AGPL-3.0; Windows 10 or newer, DirectML acceleration) and CalibRaw (GPL-3.0-or-later; Windows 10 or 11, installer or portable).',
      'Free upscaling: Upscayl (Windows 10 and later; needs a Vulkan-compatible GPU), chaiNNer (GPL-3.0; NVIDIA, AMD or Intel) and Waifu2x-Extension-GUI (portable; personal use only).',
      'A paid enhancer: Topaz Photo (subscription; Windows 10 or 11; a dedicated GPU with 6 GB of VRAM as the minimum).',
      'A RAW workflow with a one-time purchase: ON1 Photo RAW (Windows 11; Restore AI uses cloud processing).',
      'Check your Windows version and graphics card first: where a maker states a VRAM figure, it runs from 4 GB (ON1 Photo RAW) to 6 GB (Topaz Photo).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Windows photo editing and upscaling apps are picked by Windows version, graphics card, install route and what stays on the PC, with price, platforms and licence read from each app’s directory record.',
    plain: 'Local photo editing means an app on your PC edits or enlarges a photo with AI models that run on your own PC, usually on the graphics card. Some apps send part of the work to the maker’s cloud, and the Runs column and each pick say which. An upscaler makes a photo larger and fills in detail with a model, so check the result against your original.',
    items: [
      'Free RAW editors: {app:darktable}, {app:rapidraw} and {app:calibraw}. Free upscaling: {app:upscayl}, {app:waifu2x-extension-gui} and the node-based {app:chainner}.',
      'The Windows versions the makers state are Windows 10 and later ({app:upscayl}), Windows 10 or newer ({app:rapidraw}), Windows 10 or 11 ({app:calibraw}, {app:topaz-photo}) and Windows 11 ({app:on1-photo-raw}); {app:darktable} and {app:waifu2x-extension-gui} name none.',
      'Price models differ: {app:topaz-photo} is a paid subscription, {app:on1-photo-raw} a one-time purchase or subscription, and {app:waifu2x-extension-gui} is free for personal use only.',
      'Cloud use: {app:on1-photo-raw} says Restore AI uses cloud processing and {app:topaz-photo} offers cloud rendering; check the Runs column.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about image quality or speed.',
    ],
  },
  which: {
    title: 'Pick by Windows Version and Graphics Card First, Then by Job, Install Route and Price Model',
    text: '**Check your Windows version and your graphics card first, then choose by the job, by how you want to install and by whether you accept a free app, a one-time purchase or a subscription.** This page covers Windows only; each line below names the app to try first.',
    items: [
      '**A free RAW editor:** {app:darktable} for a RAW developer and photo organiser, {app:rapidraw} for local AI masks with DirectML acceleration, {app:calibraw} for AI masks with an installer or a portable build on x64 and ARM64.',
      '**Free upscaling:** {app:upscayl} for a Windows installer and a Vulkan-compatible GPU, {app:waifu2x-extension-gui} for a portable app with several engines on AMD, NVIDIA or Intel graphics, {app:chainner} for node-based pipelines.',
      '**A paid enhancer with local and cloud rendering:** {app:topaz-photo}, whose docs list Windows 10 or 11 and a dedicated GPU with 6 GB of VRAM.',
      '**A RAW workflow with a one-time purchase:** {app:on1-photo-raw}, whose page lists Windows 11 and a DirectX 12 compatible card with 4 GB of VRAM.',
      '**Background removal or a change by description:** {app:unbagrnd} is a free, MIT-licensed background remover in the table, and {app:kokon} changes part of a photo from a written description on your own GPU.',
      '**Other Windows apps in the table, such as Luminar Neo, Radiant Photo, Aftershoot and LocalSR:** {app:luminar-neo}, {app:radiant-photo}, {app:aftershoot} and {app:localsr} are listed with their record data, and the table shows each one’s last update date with a warning when it is more than three months old.',
      '**Another system or another job:** the [photo editing and upscaling list for every system](/power-local-llm/best-local-photo-editing-upscaling-apps), the [same list for a Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac), [photo libraries on Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows) for sorting photos and [image generators](/power-local-llm/best-local-image-generation-apps) for making new pictures.',
    ],
  },
  picks: [
    {
      slug: 'darktable',
      role: 'Free RAW Developer With x64 and Windows on ARM Installers',
      bestFor: 'Free RAW developer',
      why: '**darktable is a free, GPL-3.0 RAW developer and photo organiser with AI features such as object masks and neural restore.** According to [its install page](https://www.darktable.org/install/) the Windows downloads are an x64 .exe and a Windows on ARM .exe, and the page names no minimum Windows version. The [5.8.0 release notes](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) describe AI object masks and neural restore for denoise and upscale, with AI models that can be installed from additional repositories, and a Windows installer option to add or skip a File Explorer context menu entry.',
      skip: 'Skip it if you need a stated Windows minimum or a graphics card figure: the install page names no minimum Windows version, and the release notes give no Windows-specific hardware requirement for the AI features. The install page links a known-issues note about Windows SmartScreen, and the release notes mention a preference to turn off automatic AI model update checks.',
    },
    {
      slug: 'rapidraw',
      role: 'RAW Editor With Local AI Masks and DirectML Acceleration',
      bestFor: 'RAW editor with AI masks',
      why: '**RapidRAW is an AGPL-3.0 RAW editor and photo library with a free core, and its built-in AI tools, according to its README, run locally, accelerated by your GPU through DirectML on Windows with a CPU fallback.** [The README](https://github.com/CyberTimon/RapidRAW) lists AI masking, denoise, object removal and automatic tagging, gives Windows 10 or newer, recommends a dedicated GPU and 16 GB of memory or more, and offers DirectX 12 as a processing backend.',
      skip: 'Skip it if images must never reach a server or you want tethered shooting: the README describes optional generative edits through a backend you host yourself (ComfyUI) or through a paid RapidRAW Cloud subscription, so leave both off, and it says tethering is not supported on Windows. The README gives no VRAM figure.',
    },
    {
      slug: 'calibraw',
      role: 'Free RAW Editor With Installer or Portable Build, x64 and ARM64',
      bestFor: 'Free RAW editor, installer or portable',
      why: '**CalibRaw is a free, GPL-3.0-or-later RAW editor with AI masks, object removal and denoise that, according to its site, run on your own device.** [The download page](https://calibraw.dueckis.de/download/) lists Windows 10 or 11 on Intel, AMD or ARM, an installer and a portable zip for x86_64 and ARM64, and Direct3D 12 or Vulkan graphics, and [the maker’s site](https://calibraw.dueckis.de) says AI models download once after you agree and the app then works without a connection.',
      skip: 'Skip it if your graphics driver supports only OpenGL: the download page says a GPU with only an OpenGL driver cannot be used. The page does not say whether the Windows build has every feature of the Linux and Android versions, and [the repository README](https://github.com/Duecki1/CalibRaw) says the portable zip is not registered under Open with, so you pick calibraw.exe by hand.',
    },
    {
      slug: 'chainner',
      role: 'Node-Based Pipelines for Upscaling, Face Restoration and Background Removal',
      bestFor: 'Repeatable upscaling pipelines',
      why: '**chaiNNer is a free, GPL-3.0 node-based image editor in which you connect upscaling, face restoration and background removal steps into pipelines.** [The README](https://github.com/chaiNNer-org/chaiNNer) names Windows 8.1 and older as unsupported, gives NVIDIA full support through PyTorch (CUDA), ONNX and TensorRT, lists NCNN inference for AMD and Intel, and says every framework can fall back to the CPU, and [the maker’s site](https://chainner.app) offers installers and portable builds and says the app downloads an isolated Python build on first launch.',
      skip: 'Skip it if you want a one-click editor: you build a graph of nodes and pick models yourself, and the README tells NCNN users to select their GPU in the settings because NCNN may default to integrated graphics. Neither the README nor the site states in so many words where each step runs, so check the Runs column.',
    },
    {
      slug: 'upscayl',
      role: 'Free Upscaler With a Windows Installer and a Vulkan GPU',
      bestFor: 'Free batch upscaling',
      why: '**Upscayl is a free, AGPL-3.0 desktop upscaler built on Real-ESRGAN.** [Its README](https://github.com/upscayl/upscayl) lists Windows 10 and later, a Windows installer (.exe) and a Vulkan-compatible GPU as a requirement, and [the maker’s site](https://upscayl.org) calls the app free and open source.',
      skip: 'Skip it if your PC has only integrated graphics: the README says many integrated GPUs do not work, and its FAQ says Upscayl does not work with most integrated GPUs or CPUs. If Windows shows an unverified publisher warning, the README gives steps to run the installer anyway; read them and download only from the maker’s site or releases page.',
    },
    {
      slug: 'waifu2x-extension-gui',
      role: 'Portable Windows App With Several Upscaling Engines',
      bestFor: 'Upscaling images, GIFs and video',
      why: '**Waifu2x-Extension-GUI is a Windows app that upscales images, GIFs and video and interpolates frames with bundled engines such as Waifu2x, Real-ESRGAN and Real-CUGAN.** [Its README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) targets Windows x64, says it works with AMD, NVIDIA and Intel GPUs (most engines use Vulkan, one uses CUDA), ships as a portable package you unzip and start, and says the software does not upload anything and goes online only for update checks and a donation QR code.',
      skip: 'Skip it for paid work or if you want an open-source licence: the README says the software is free for personal use only and points to a Premium version, sold through Patreon, for commercial use. The README gives no minimum Windows version, driver or VRAM figure, and the release the record cites is tagged beta.',
    },
    {
      slug: 'topaz-photo',
      role: 'Paid Enhancer With Local and Cloud Rendering',
      bestFor: 'Denoise, sharpen and face recovery',
      why: '**Topaz Photo is a paid photo enhancer for Windows and Mac that denoises, sharpens, upscales and recovers faces, as a standalone app or as a plug-in for editors such as Photoshop and Lightroom Classic.** [The product page](https://www.topazlabs.com/topaz-photo) offers local and cloud rendering and sells subscription plans, and [the system requirements](https://docs.topazlabs.com/topaz-photo/system-requirements) list Windows 10 (build 19045 or later) or Windows 11, 16 GB of memory and a dedicated NVIDIA, AMD or Intel Arc GPU with 6 GB of VRAM as the minimum, with Windows 11, 24 GB and 8 GB of VRAM or more recommended.',
      skip: 'Skip it if you have only integrated graphics or want a free app: the docs say an Intel UHD 600 or Iris Xe integrated GPU works only with 16 GB of memory, processing is slow and generative models do not run, and generative models need 8 GB of VRAM to run locally. On Windows on ARM the docs say generative features are available only through cloud processing and the Photoshop plug-in is not supported, and the product page ties commercial use to the plan tier.',
    },
    {
      slug: 'on1-photo-raw',
      role: 'RAW Editor and Organizer for Windows 11, Bought Once or by Subscription',
      bestFor: 'RAW workflow, one-time purchase',
      why: '**ON1 Photo RAW is a RAW editor and organizer for Windows and Mac that its maker sells as a one-time purchase or by subscription.** According to [the maker’s page](https://www.on1.com/products/photo-raw/) the Windows requirements list Windows 11 (x86 or ARM, 64-bit), a four-core processor, at least 8 GB of memory (16 GB if shared with the GPU) and a graphics card compatible with DirectX 12, DirectML, Vulkan 1.1 and OpenGL 4.2 with 4 GB of VRAM.',
      skip: 'Skip it if all processing must stay on your PC or you run Windows 10: the page lists Windows 11, says Restore AI uses cloud processing, says the MAX edition adds cloud AI rendering for Generative Erase and Crop, and does not say which other AI features run locally. Installation, activation and update checks need a high-speed internet connection and an account, and the Photoshop and Lightroom plug-ins belong to the MAX edition.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Windows Version, Graphics Card, Memory and Install Route',
    items: [
      '**Check your Windows version first.** The makers state their own limits: Upscayl lists Windows 10 and later, RapidRAW Windows 10 or newer, CalibRaw Windows 10 or 11, Topaz Photo Windows 10 (build 19045 or later) or Windows 11 and ON1 Photo RAW Windows 11, while chaiNNer names Windows 8.1 and older as unsupported. darktable and Waifu2x-Extension-GUI name no minimum.',
      '**Check your graphics card and driver.** Upscayl needs a Vulkan-compatible GPU, CalibRaw needs Direct3D 12 or Vulkan, RapidRAW recommends a dedicated GPU and uses DirectML, ON1 Photo RAW lists a DirectX 12 compatible card with 4 GB of VRAM, Topaz Photo lists 6 GB of VRAM on a dedicated GPU, chaiNNer supports NVIDIA through CUDA and TensorRT and AMD and Intel through NCNN, and Waifu2x-Extension-GUI lists AMD, NVIDIA and Intel.',
      '**Match the memory to the job.** The makers’ figures differ: Topaz Photo lists 16 GB as the minimum and says large upscales may need 24 GB, ON1 Photo RAW lists 8 GB (16 GB if shared with the GPU) and RapidRAW recommends 16 GB or more. For the other picks, open the maker’s page; PromptQuorum did not measure memory use.',
      '**Choose how you want to install, and check Windows on ARM.** Upscayl, darktable and CalibRaw are installers, CalibRaw and chaiNNer also offer portable builds, Waifu2x-Extension-GUI is a portable package, and RapidRAW, ON1 Photo RAW and Topaz Photo come from the maker. darktable, CalibRaw and ON1 Photo RAW list Windows on ARM builds, and Topaz Photo lists it with limits.',
      '**Check what stays on the PC.** ON1 Photo RAW says Restore AI uses cloud processing, Topaz Photo offers cloud rendering, RapidRAW describes an optional paid cloud and a self-hosted backend for generative edits, CalibRaw downloads its AI models once after you agree, and Waifu2x-Extension-GUI says it uploads nothing. The Runs column shows Local or Hybrid.',
      '**Check the price model, the licence and the update date.** darktable and CalibRaw are free, RapidRAW has a free core, Upscayl’s site calls it free, Waifu2x-Extension-GUI is free for personal use only, Topaz Photo is a subscription and ON1 Photo RAW is a one-time purchase or subscription; amounts change, so read them on the maker’s page. An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Photo Editing and Upscaling Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged photo editing and upscaling and whose record lists Windows under platforms, except video tools and manga translators. It also contains RAW editors, culling tools, background removers and self-hosted toolkits, so use the Runs and Best-for columns. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself.',
      'The picks follow each maker’s website, README, documentation or release notes, linked in the picks, including the Windows version, graphics card and memory statements they make. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about image quality, speed or how natural an edit looks.',
      'An app is only listed with its own PromptQuorum review. The picks are sorted by Windows situation, not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an app your graphics card cannot use.** Upscayl’s README says many integrated GPUs do not work, CalibRaw’s download page says a GPU with only an OpenGL driver cannot be used, and Topaz Photo’s docs say generative models do not run on integrated graphics; open the maker’s page before you buy or install.',
      '**Choosing the app before checking your Windows version.** ON1 Photo RAW lists Windows 11, Topaz Photo Windows 10 (build 19045 or later) or Windows 11, and chaiNNer names Windows 8.1 and older as unsupported, while darktable names no minimum; open the maker’s page for the current requirement.',
      '**Running an installer warning past without reading it.** Upscayl’s README gives steps if Windows shows an unverified publisher warning, and darktable’s install page links a known-issues note about Windows SmartScreen; read what a step does and download only from the maker’s own page.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: ON1 Photo RAW says Restore AI uses cloud processing and needs an account to install, Topaz Photo offers cloud rendering, RapidRAW describes an optional paid cloud, and CalibRaw downloads its AI models once.',
      '**Using a personal-use app for paid work.** Waifu2x-Extension-GUI’s README says it is free for personal use only, and Topaz Photo’s page ties commercial use to the plan tier; read each maker’s terms before you edit photos for clients.',
      '**Overwriting originals or publishing edits without checking rights.** Photo apps change files on your disk, and upscalers and generative tools can add detail the camera did not record; keep your original files and check the rights and local law that apply before you publish or sell edited photos, especially of other people. This is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI photo editor for Windows?', a: 'There is no single best one, because it depends on the job, your Windows version, your graphics card and how you want to install. darktable, RapidRAW and CalibRaw are free RAW editors, Upscayl, chaiNNer and Waifu2x-Extension-GUI upscale for free, Topaz Photo is a paid enhancer and ON1 Photo RAW is a one-time purchase. This list compares requirements, install routes and licences, not image quality.' },
      { q: 'Which of these apps run without an NVIDIA graphics card?', a: 'Several do. Upscayl needs a Vulkan-compatible GPU, CalibRaw uses Direct3D 12 or Vulkan, Waifu2x-Extension-GUI lists AMD, NVIDIA and Intel GPUs, chaiNNer lists NCNN inference for AMD and Intel, and Topaz Photo lists NVIDIA, AMD or Intel Arc cards with 6 GB of VRAM as the minimum. ON1 Photo RAW lists a card compatible with DirectX 12 and DirectML, so check the page of the app you want.' },
      { q: 'Do these photo apps run on Windows 10?', a: 'Some do. Upscayl’s README lists Windows 10 and later, RapidRAW lists Windows 10 or newer, CalibRaw lists Windows 10 or 11 and Topaz Photo lists Windows 10 (build 19045 or later) or Windows 11. ON1 Photo RAW lists Windows 11, and darktable and Waifu2x-Extension-GUI name no minimum Windows version, so check the maker’s page.' },
      { q: 'How much memory does a Windows PC need to upscale or edit photos?', a: 'It depends on the app and the file size, and the makers give different figures. Topaz Photo’s docs list 16 GB as the minimum and say large upscales may need 24 GB, ON1 Photo RAW lists 8 GB (16 GB if shared with the GPU) and RapidRAW recommends 16 GB or more. Topaz Photo’s docs also say generative models need 8 GB of VRAM to run locally. PromptQuorum did not measure memory use, so check the page of the app you plan to use.' },
      { q: 'Which of these photo apps work offline?', a: 'The makers describe parts of several apps as running on your device: RapidRAW’s README says its built-in AI tools run locally, CalibRaw’s site says the app works without a connection after its models are downloaded, and Waifu2x-Extension-GUI’s README says it uploads nothing. ON1 Photo RAW says Restore AI uses cloud processing and Topaz Photo offers cloud rendering, so check the Runs column. To check your own setup, disconnect from the network after installing and edit one photo.' },
      { q: 'Do these apps run on Windows on ARM?', a: 'Some list it. darktable offers a Windows on ARM installer, CalibRaw offers ARM64 builds, ON1 Photo RAW lists Windows 11 on x86 or ARM and Topaz Photo lists Windows on ARM with limits: its docs say generative features there are available only through cloud processing and the Photoshop plug-in is not supported. For the other picks, check the maker’s page for an ARM build first.' },
      { q: 'Can I use these apps for paid work?', a: 'It depends on each maker’s terms. Waifu2x-Extension-GUI’s README says it is free for personal use only and points to a Premium version for commercial use, and Topaz Photo’s page ties commercial use to the plan tier, so read the terms of the app you plan to use. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or release notes, linked from its pick and from its PromptQuorum review.',
      '[darktable install page](https://www.darktable.org/install/) and [darktable 5.8.0 release notes](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0): Windows downloads, installer options and AI features.',
      '[RapidRAW README](https://github.com/CyberTimon/RapidRAW): Windows version, DirectML acceleration, local AI tools, optional cloud and tethering.',
      '[CalibRaw download page](https://calibraw.dueckis.de/download/), [CalibRaw site](https://calibraw.dueckis.de) and [CalibRaw README](https://github.com/Duecki1/CalibRaw): Windows builds, graphics APIs and local AI models.',
      '[chaiNNer README](https://github.com/chaiNNer-org/chaiNNer) and [chaiNNer site](https://chainner.app): Windows support, GPU backends and installers.',
      '[Upscayl README](https://github.com/upscayl/upscayl) and [Upscayl site](https://upscayl.org): Windows version, Vulkan GPU requirement and installer.',
      '[Waifu2x-Extension-GUI README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI): supported GPUs, portable package, personal-use licence and privacy statement.',
      '[Topaz Photo page](https://www.topazlabs.com/topaz-photo) and [system requirements](https://docs.topazlabs.com/topaz-photo/system-requirements): plans, local and cloud rendering, Windows and memory figures.',
      '[ON1 Photo RAW page](https://www.on1.com/products/photo-raw/): Windows requirements, purchase options, cloud processing and plug-ins.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image and video tools with vision and OCR tools, one job at a time.',
      '[Local AI Photo Editing and Upscaling Compared](/power-local-llm/local-ai-photo-editing-upscaling-compared): the guide that compares the apps by job, such as RAW editing, upscaling and background removal.',
      '[Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps): the parent list with picks for Windows, Mac and Linux.',
      '[Best Local AI Photo Editing and Upscaling Apps for Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac): the Mac list for the same jobs.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the list for making new images from text; this page is for changing photos you already have.',
      '[Best Local AI Photo Libraries for Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows): the Windows list for sorting and searching a photo collection.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the wider Windows list across chat, search, notes and more.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Photo editing', 'Image upscaling', 'Windows'],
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
  slug: 'best-local-photo-editing-upscaling-apps-for-windows',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-photo-editing-upscaling-apps',
  // Table: every reviewed editing-upscaling app whose record lists Windows, except the video tools and manga translators the parent also leaves out.
  roundup: {
    cats: ['editing-upscaling'],
    plat: 'win',
    exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'],
  },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
