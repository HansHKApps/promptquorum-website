import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-photo-editing-upscaling-apps-for-mac/de'
import { copy as fr } from './best-local-photo-editing-upscaling-apps-for-mac/fr'
import { copy as ja } from './best-local-photo-editing-upscaling-apps-for-mac/ja'
import { copy as zh } from './best-local-photo-editing-upscaling-apps-for-mac/zh'
import { copy as es } from './best-local-photo-editing-upscaling-apps-for-mac/es'
import { copy as pt } from './best-local-photo-editing-upscaling-apps-for-mac/pt'
import { copy as ar } from './best-local-photo-editing-upscaling-apps-for-mac/ar'
import { copy as ko } from './best-local-photo-editing-upscaling-apps-for-mac/ko'

// Sub-list of best-local-photo-editing-upscaling-apps (wave 3): "which photo editing or upscaling app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route (Mac App Store, DMG, Homebrew, MacPorts), what stays on the Mac, memory notes only as each maker states them.
// Each pick was checked on the maker's own page, README, docs or store listing on 2026-12-26. Own picks, not a filtered copy of the parent: the parent's pixelmator-pro, upscayl and darktable are re-checked here for the Mac; rapidraw, rembrandt, on1-photo-raw, topaz-gigapixel and ai-cutoutwerk are Mac-side picks.
export const en: ListCopy = {
  title: 'Best Local AI Photo Editing and Upscaling Apps for Mac: 9 Picks by Chip and macOS Version',
  seoTitle: 'Best Local AI Photo Editing and Upscaling Apps for Mac',
  metaDescription: 'Nine photo editing and upscaling apps for Mac: darktable, RapidRAW, Rembrandt, Pixelmator Pro, Topaz Gigapixel and more, with macOS version and install.',
  twitterDescription: 'Which photo editing or upscaling app should you pick on a Mac? Nine apps sorted by chip, macOS version and install route, with facts from the makers and the app records.',
  intro: 'Nine apps cover the main ways to edit and upscale photos with local AI on a Mac: {app:darktable}, {app:rapidraw}, {app:rembrandt}, {app:pixelmator-pro}, {app:on1-photo-raw}, {app:topaz-gigapixel}, {app:upscayl}, {app:crisp-video} and {app:ai-cutoutwerk}. This list sorts them by what a Mac decides: the chip, the macOS version, how each app installs and what stays on the Mac. For other systems, the [photo editing and upscaling list for every system](/power-local-llm/best-local-photo-editing-upscaling-apps) has the wider spread, and the [comparison guide](/power-local-llm/local-ai-photo-editing-upscaling-compared) explains the jobs. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged photo editing and upscaling.',
  audience: 'Mac owners who want to edit, enlarge or cut out photos with AI on their own Mac and need an app that fits their chip, their macOS version and the install route they accept',
  readTime: '9 min read',
  primaryTerm: 'local ai photo editor for mac',
  targetKeywords: ['local ai photo editor mac', 'ai photo upscaler mac', 'best photo upscaler mac offline', 'raw photo editor mac apple silicon', 'free ai photo editor mac', 'ai background remover mac offline', 'upscayl mac', 'topaz gigapixel mac'],
  leadAnswerBlock: '**Pick darktable or RapidRAW for a free RAW editor, Pixelmator Pro for a Mac App Store editor, and Upscayl or Topaz Gigapixel for upscaling. Each maker states its own macOS minimum, from macOS 12 to macOS 26, so check your macOS version first.**',
  quickAnswer: {
    question: 'Which photo editing or upscaling app should I pick on a Mac?',
    answer: 'It depends on the job, your macOS version and how you want to install. darktable, RapidRAW and Rembrandt are free RAW editors, Pixelmator Pro is the Mac App Store editor for macOS 26, and Upscayl and Topaz Gigapixel enlarge photos. The makers state minimums from macOS 12 to macOS 26.',
    bullets: [
      'Free RAW editors: darktable (GPL-3.0; arm64 DMG, no official Intel releases), RapidRAW (AGPL-3.0; macOS 14 or newer on Apple silicon) and Rembrandt (GPL-3.0-or-later; Apple silicon and Intel DMGs).',
      'The Mac App Store: Pixelmator Pro (macOS 26; one-time purchase or Apple Creator Studio).',
      'A RAW workflow with a one-time purchase: ON1 Photo RAW (macOS 13 or newer; Restore AI uses cloud processing).',
      'Upscaling: Upscayl (free download, macOS 12 or newer) or Topaz Gigapixel (subscription; 16 GB of memory on Apple silicon). Crisp Video also upscales photos on Apple silicon from macOS 14, free for one photo at a time.',
      'Background removal: AI CutoutWerk (free with in-app purchases; macOS 12.0 or later; local Core ML models per its listing).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac photo editing and upscaling apps are picked by chip, macOS version, install route and what stays on the Mac, with price, platforms and licence read from each app’s directory record.',
    plain: 'Local photo editing means an app on your Mac edits or enlarges a photo with AI models that run on your own Mac. Some apps send part of the work to the maker’s cloud, and the Runs column and each pick say which. An upscaler makes a photo larger and fills in detail with a model, so check the result against your original.',
    items: [
      'Free RAW editors: {app:darktable} and {app:rapidraw} on Apple silicon, {app:rembrandt} with Apple silicon and Intel downloads. The Mac App Store: {app:pixelmator-pro}.',
      'The macOS minimums the makers state run from macOS 12 ({app:upscayl}, {app:ai-cutoutwerk}) through macOS 13 ({app:on1-photo-raw}, {app:topaz-gigapixel}) and macOS 14 ({app:rapidraw}) to macOS 26 ({app:pixelmator-pro}).',
      'Upscaling: {app:upscayl} is a free download, {app:topaz-gigapixel} is a paid subscription with local and cloud rendering. Photos and video: {app:crisp-video} has a free copy for one photo at a time and a one-time Pro licence.',
      'Cloud use: {app:on1-photo-raw} says Restore AI uses cloud processing and {app:topaz-gigapixel} offers cloud rendering; check the Runs column.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about image quality or speed.',
    ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by Job, Install Route and Price Model',
    text: '**Check your Mac’s chip and macOS version first, then choose by the job, by how you want to install and by whether you accept a free app, a one-time purchase or a subscription.** This page covers the Mac only; each line below names the app to try first.',
    items: [
      '**A free RAW editor on Apple silicon:** {app:darktable} for a RAW developer and photo organiser, {app:rapidraw} for local AI masks with Core ML acceleration. **Apple silicon or Intel:** {app:rembrandt}, which has a DMG for each.',
      '**The Mac App Store:** {app:pixelmator-pro}, whose page lists macOS 26, and {app:ai-cutoutwerk} for background removal from macOS 12.0.',
      '**A RAW workflow with a one-time purchase:** {app:on1-photo-raw}, whose page lists macOS 13 or later and Apple silicon.',
      '**Upscaling only:** {app:upscayl} for a free download from macOS 12, or {app:topaz-gigapixel} for a paid subscription app with local and cloud rendering. {app:crisp-video} also covers video, from macOS 14 on Apple silicon.',
      '**Background removal:** {app:ai-cutoutwerk}; {app:unbagrnd} is a free, MIT-licensed alternative in the table.',
      '**Other Mac apps in the table, such as Luminar Neo, Radiant Photo, Aftershoot, Photomator and CalibRaw:** {app:luminar-neo}, {app:radiant-photo}, {app:aftershoot}, {app:photomator} and {app:calibraw} are listed with their record data, and the table shows each one’s last update date with a warning when it is more than three months old.',
      '**Another system or another job:** the [photo editing and upscaling list for every system](/power-local-llm/best-local-photo-editing-upscaling-apps), the [same list for Windows](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows), [photo libraries on a Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac) for sorting photos and [image generation on a Mac](/power-local-llm/best-local-image-generation-apps-for-mac) for making new pictures.',
    ],
  },
  picks: [
    {
      slug: 'darktable',
      role: 'Free RAW Developer With an Apple Silicon DMG',
      bestFor: 'Free RAW developer',
      why: '**darktable is a free, GPL-3.0 RAW developer and photo organiser with AI features such as object masks and neural restore.** According to [its install page](https://www.darktable.org/install/) the macOS download is an arm64 DMG for Apple silicon, there are no official releases for Intel Macs, and MacPorts is listed as another route. The [5.8.0 release notes](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) describe AI object masks and neural restore for denoise and upscale, with AI models that can be installed from additional repositories.',
      skip: 'Skip it on an Intel Mac or if you want one macOS number to rely on: the install page lists bundles for macOS 13.5 or later and an arm64 download labelled macOS 14.0, while the release notes say macOS versions older than 15.0 have not been supported on Apple silicon since release 5.6, so check the page before you download. The install page gives Terminal steps if macOS blocks the app, and the release notes mention a preference to turn off automatic AI model update checks.',
    },
    {
      slug: 'rapidraw',
      role: 'RAW Editor With Local AI Masks and Core ML',
      bestFor: 'RAW editor with AI masks',
      why: '**RapidRAW is an AGPL-3.0 RAW editor and photo library with a free core, and its built-in AI tools, according to its README, run entirely on your local machine.** [The README](https://github.com/CyberTimon/RapidRAW) lists AI masking, denoise, object removal and automatic tagging, names Core ML and WebGPU acceleration on macOS, and gives macOS 14 or newer on Apple silicon (macOS 13 or newer on Intel) as the minimum tested requirement.',
      skip: 'Skip it if images must never reach a server: the README describes optional generative edits through a backend you host yourself (ComfyUI) or through a paid RapidRAW Cloud subscription, so leave both off. The README calls its minimum a tested one and says tethering on macOS needs a separate build.',
    },
    {
      slug: 'rembrandt',
      role: 'Free Editor With Metal and Core ML Tools, Apple Silicon and Intel DMGs',
      bestFor: 'Free editor, Apple silicon or Intel',
      why: '**Rembrandt is a free, GPL-3.0-or-later photo editor and RAW developer whose masks, Super Resolution and AI denoise run on your computer, according to its README.** [The README](https://github.com/thesnarkitecht/rembrandt) lists separate Apple silicon and Intel DMG downloads, says Super Resolution uses Metal on Apple silicon and says Generative Remove runs on the Neural Engine through Core ML.',
      skip: 'Skip it if you need a signed, settled app: the README says the builds are not code-signed yet, so a downloaded DMG needs Open Anyway under Privacy & Security in System Settings, it calls the project young and says the editing engine is still changing, and it states no minimum macOS version. It also says some models are downloaded once from external hosts.',
    },
    {
      slug: 'pixelmator-pro',
      role: 'Mac App Store Image Editor for macOS 26',
      bestFor: 'Mac App Store editor',
      why: '**Pixelmator Pro is an image editor for Mac and iPad that Apple sells as a one-time Mac App Store purchase or includes in an Apple Creator Studio subscription.** [Apple’s page](https://www.apple.com/pixelmator-pro/) lists subject-isolating masks, Super Resolution and noise removal, says the app is available on macOS 26 and mentions Apple silicon performance.',
      skip: 'Skip it on a macOS before 26 or if the work must stay on your Mac: the page does not say where its tools process images, says some features require internet access and says some Apple Creator Studio features need an Apple Intelligence-capable device. The page gives no memory figure and the app is closed source.',
    },
    {
      slug: 'on1-photo-raw',
      role: 'RAW Editor and Organizer, Bought Once or by Subscription',
      bestFor: 'RAW workflow, one-time purchase',
      why: '**ON1 Photo RAW is a RAW editor and organizer for Mac and Windows that its maker sells as a one-time purchase or by subscription.** According to [the maker’s page](https://www.on1.com/products/photo-raw/) the Mac requirements list macOS 13 or later (macOS 15 recommended), Apple silicon and a four-core Intel processor, at least 8 GB of memory (16 GB if shared with the GPU) and optional integration with Photoshop, Lightroom Classic and Apple Photos.',
      skip: 'Skip it if all processing must stay on your Mac: the page says Restore AI uses cloud processing, says the MAX edition adds cloud AI rendering for Generative Erase and Crop, and does not say which other AI features run locally. The Adobe plug-in compatibility is listed for the MAX edition, not the standard one, and installation needs a high-speed internet connection and an account.',
    },
    {
      slug: 'topaz-gigapixel',
      role: 'Dedicated Upscaler With Local and Cloud Rendering',
      bestFor: 'Large upscales on 16 GB or more',
      why: '**Topaz Gigapixel is a paid photo upscaler for Mac and Windows that runs standalone or as a plug-in for Photoshop and Lightroom Classic.** [The product page](https://www.topazlabs.com/topaz-gigapixel) offers local and cloud rendering, and [the system requirements](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) list macOS 13, an M-series chip and 16 GB of memory as the Apple silicon minimum, with macOS 15, 24 GB or more and an M-series Pro, Max or Ultra chip recommended.',
      skip: 'Skip it if you want a free app or a one-time purchase, or have an Intel Mac: the page sells monthly or annual plans, and the docs list Intel Macs from 2016 but say they run previews and exports much slower and that generative models need cloud rendering there. The docs also say generative models need macOS 14 or newer and that local previews and exports are only supported for Core Models.',
    },
    {
      slug: 'upscayl',
      role: 'Free Upscaler From a DMG, Homebrew or the Mac App Store',
      bestFor: 'Free batch upscaling',
      why: '**Upscayl is a free, AGPL-3.0 desktop upscaler built on Real-ESRGAN.** [Its README](https://github.com/upscayl/upscayl) lists macOS 12 and later, a DMG download, a Homebrew cask (`brew install --cask upscayl`) and a link to a Mac App Store listing, and [the maker’s site](https://upscayl.org) calls the app free and open source.',
      skip: 'Skip it if you want one price across routes: [the Mac App Store listing](https://apps.apple.com/us/app/upscayl/id6468265473) is a paid listing that requires macOS 12.0 or later, while the maker’s site calls the app free. The README says a Vulkan-compatible GPU is needed and does not mention Apple silicon or Intel.',
    },
    {
      slug: 'ai-cutoutwerk',
      role: 'Offline Background Remover From the Mac App Store',
      bestFor: 'Background removal',
      why: '**AI CutoutWerk is an app for Mac, iPhone and iPad that removes image backgrounds and arranges the cutouts into compositions.** According to [its App Store listing](https://apps.apple.com/us/app/ai-cutoutcraft/id6745748800?platform=mac), where it appears as AI CutoutCraft, the Mac version requires macOS 12.0 or later and removes backgrounds with local Core ML models that work offline, and [the maker’s page](https://apps.h53d.xyz/apps/cutoutcraft/detail.html) says everything is processed locally.',
      skip: 'Skip it if you want RAW editing or upscaling: it only cuts out subjects. The listing is free with in-app purchases, its privacy label says the developer collects no data and that Apple has not verified this, and the maker’s page states no Apple silicon requirement.',
    },
    {
      slug: 'crisp-video',
      role: 'Photo and Video Upscaler With a Free Copy for Apple Silicon',
      bestFor: 'Photos and video in one app',
      why: '**Crisp Video upscales and restores still photos and video on a Mac, and its maker states that photo upscales never carry a mark.** [Its home page](https://crispvideo.app/) says you can drop in a JPEG, PNG or HEIC file and that the work happens on your own computer, and [its pricing page](https://crispvideo.app/pricing/) says the free copy does one photo at a time, while Pro is a one-time purchase that adds batch processing and the generative Photo Max mode.',
      skip: 'Skip it on an Intel Mac or a macOS before 14: the maker lists Apple silicon (M1 or later) and macOS 14.0 or later. Photo Max uses an optional download of about 4.6 GB, activating and checking a Pro licence needs the internet, the app is closed source and PromptQuorum did not test its output.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Install Route and Memory',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: darktable lists an arm64 download and no official Intel releases, Rembrandt has Apple silicon and Intel DMGs, Topaz Gigapixel lists an M-series minimum and Intel Macs from 2016, ON1 Photo RAW lists Apple silicon and a four-core Intel processor, and RapidRAW lists macOS 14 or newer on Apple silicon. Pixelmator Pro lists macOS 26; Upscayl and AI CutoutWerk list macOS 12. Crisp Video lists Apple silicon and macOS 14 or later.',
      '**Choose how you want to install.** Pixelmator Pro comes from the Mac App Store; Upscayl and AI CutoutWerk have Mac App Store listings, and Upscayl also offers a DMG and a Homebrew cask; darktable and Rembrandt are DMG downloads, and darktable also lists MacPorts; RapidRAW, ON1 Photo RAW and Topaz Gigapixel are downloads from the maker. Crisp Video is a DMG download from the maker.',
      '**Match the memory to the job.** The makers’ figures differ: Topaz Gigapixel lists 16 GB as the Apple silicon minimum and 24 GB for large upscales, and ON1 Photo RAW lists 8 GB (16 GB if shared with the GPU). For the other picks, open the maker’s page; PromptQuorum did not measure memory use.',
      '**Check what stays on the Mac.** ON1 Photo RAW says Restore AI uses cloud processing, Topaz Gigapixel offers cloud rendering, RapidRAW describes an optional paid cloud and a self-hosted backend for generative edits, and Pixelmator Pro says some features require internet access. The Runs column shows Local or Hybrid.',
      '**Check the price model.** darktable and Rembrandt are free, RapidRAW has a free core, Upscayl’s site calls it free, ON1 Photo RAW and Pixelmator Pro offer a one-time purchase, Topaz Gigapixel sells monthly or annual plans, and AI CutoutWerk is free with in-app purchases. Amounts change, so read them on the maker’s page. Crisp Video has a free copy and a one-time Pro licence.',
      '**Check the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Photo Editing and Upscaling Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged photo editing and upscaling and whose record lists Mac under platforms, except video tools and manga translators. It also contains RAW editors, culling tools, background removers and self-hosted toolkits, so use the Runs and Best-for columns. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself.',
      'The picks follow each maker’s website, README, documentation or store listing, linked in the picks, including the chip, macOS and memory statements they make. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about image quality, speed or how natural an edit looks.',
      'An app is only listed with its own PromptQuorum review. The picks are sorted by Mac situation, not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an Apple silicon build on an Intel Mac.** darktable’s install page says there are no official releases for Intel Macs, Topaz Gigapixel’s docs say generative models need cloud rendering on Intel Macs, and Rembrandt offers an Intel DMG, so check your chip under About This Mac first.',
      '**Choosing the app before checking your macOS version.** Pixelmator Pro lists macOS 26, RapidRAW macOS 14 or newer on Apple silicon, ON1 Photo RAW and Topaz Gigapixel macOS 13, and Upscayl and AI CutoutWerk macOS 12, while darktable’s pages name different minimums; open the maker’s page for the current requirement.',
      '**Opening an unsigned download without reading the prompt.** Rembrandt’s README says its builds are not code-signed yet, and darktable’s install page gives Terminal steps if macOS blocks the app; read what a step does and download only from the maker’s own page.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the settings: ON1 Photo RAW says Restore AI uses cloud processing, Topaz Gigapixel offers cloud rendering, RapidRAW describes an optional paid cloud, and Pixelmator Pro says some features require internet access.',
      '**Missing that a store listing can cost money while the maker’s download is free.** Upscayl’s site calls the app free, while its Mac App Store listing carries a price; compare the routes on the maker’s page before you pay.',
      '**Overwriting originals or publishing edits without checking rights.** Photo apps change files on your disk, and upscalers and generative tools can add detail the camera did not record; keep your original files and check the rights and local law that apply before you publish or sell edited photos, especially of other people. This is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI photo editor for a Mac?', a: 'There is no single best one, because it depends on the job, your chip, your macOS version and how you want to install. darktable, RapidRAW and Rembrandt are free RAW editors, Pixelmator Pro is the Mac App Store editor for macOS 26, and Upscayl and Topaz Gigapixel enlarge photos. This list compares requirements, install routes and licences, not image quality.' },
      { q: 'Do these photo apps run on an Intel Mac?', a: 'Some do. Rembrandt offers an Intel DMG, RapidRAW’s README lists macOS 13 or newer on Intel, Topaz Gigapixel’s docs list Intel Macs from 2016 but say previews and exports run much slower, and ON1 Photo RAW lists a four-core Intel processor. darktable’s install page says there are no official releases for Intel Macs, so check the page of the app you want.' },
      { q: 'How much memory does a Mac need to upscale or edit photos?', a: 'It depends on the app and the file size, and the makers give different figures. Topaz Gigapixel’s docs list 16 GB as the Apple silicon minimum and 24 GB for large upscales, and ON1 Photo RAW lists 8 GB (16 GB if shared with the GPU). PromptQuorum did not measure memory use, so check the page of the app you plan to use.' },
      { q: 'Which of these photo apps work offline?', a: 'The makers describe parts of several apps as running on your device: RapidRAW’s README says its built-in AI tools run entirely on your local machine, Rembrandt’s README says its AI runs on your computer, and AI CutoutWerk’s listing says everything works offline. ON1 Photo RAW says Restore AI uses cloud processing, Topaz Gigapixel offers cloud rendering and Pixelmator Pro says some features require internet access, so check the Runs column. To check your own setup, switch Wi-Fi off after installing and edit one photo.' },
      { q: 'Should I install from the Mac App Store or download from the maker?', a: 'It depends on the app. Pixelmator Pro is sold in the Mac App Store, and Upscayl and AI CutoutWerk have store listings, while darktable, Rembrandt, RapidRAW, ON1 Photo RAW and Topaz Gigapixel are downloads from the maker. Upscayl’s site calls the app free while its store listing carries a price, so compare the routes before you pay. Crisp Video is also a download from the maker.' },
      { q: 'Which of these apps edit RAW files?', a: 'The directory records describe darktable and Rembrandt as RAW developers and RapidRAW and ON1 Photo RAW as RAW editors. Upscayl, Topaz Gigapixel and AI CutoutWerk are an upscaler, an upscaler and a cutout tool, so check the maker’s page for the file formats you use.' },
      { q: 'What do Core ML, Metal and the Neural Engine mean in these apps’ descriptions?', a: 'They name Apple technologies that let an app use the Mac’s chip: Core ML is Apple’s framework for running machine-learning models on the device, Metal is Apple’s graphics and compute interface, and the Neural Engine is a part of Apple silicon built for such models. Rembrandt’s README names Metal and Core ML, RapidRAW’s README names Core ML and WebGPU, and AI CutoutWerk’s listing names Core ML. The label says what an app is built on, not how fast it is, and PromptQuorum did not compare speeds.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its pick and from its PromptQuorum review.',
      '[darktable install page](https://www.darktable.org/install/) and [darktable 5.8.0 release notes](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0): macOS bundles, Intel status, install routes and AI features.',
      '[RapidRAW README](https://github.com/CyberTimon/RapidRAW): macOS minimum, Core ML acceleration, local AI tools and optional cloud.',
      '[Rembrandt README](https://github.com/thesnarkitecht/rembrandt): Apple silicon and Intel downloads, Metal and Core ML, code signing.',
      '[Pixelmator Pro page](https://www.apple.com/pixelmator-pro/): macOS 26, Mac App Store purchase, Apple Creator Studio and internet use.',
      '[ON1 Photo RAW page](https://www.on1.com/products/photo-raw/): Mac requirements, purchase options, cloud processing and plug-ins.',
      '[Topaz Gigapixel page](https://www.topazlabs.com/topaz-gigapixel) and [system requirements](https://docs.topazlabs.com/topaz-gigapixel/system-requirements): plans, local and cloud rendering, macOS and memory figures.',
      '[Upscayl README](https://github.com/upscayl/upscayl), [Upscayl site](https://upscayl.org) and [Mac App Store listing](https://apps.apple.com/us/app/upscayl/id6468265473): macOS version, install routes and price.',
      '[AI CutoutCraft App Store listing](https://apps.apple.com/us/app/ai-cutoutcraft/id6745748800?platform=mac) and [maker’s page](https://apps.h53d.xyz/apps/cutoutcraft/detail.html): macOS version, Core ML and offline use.',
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
      '[Best Local AI Photo Editing and Upscaling Apps for Windows](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows): the Windows list for the same jobs.',
      '[Best Local AI Image Generator Apps for Mac](/power-local-llm/best-local-image-generation-apps-for-mac): the Mac list for making new images from text; this page is for changing photos you already have.',
      '[Best Local AI Photo Libraries for Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac): the Mac list for sorting and searching a photo collection.',
      '[Best Local AI Video Generation Apps](/power-local-llm/best-local-video-generation-apps): the neighbour list for making video from text or images.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Photo editing', 'Image upscaling', 'macOS'],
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
  slug: 'best-local-photo-editing-upscaling-apps-for-mac',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-photo-editing-upscaling-apps',
  // Table: every reviewed editing-upscaling app whose record lists Mac, except the video tools and manga translators the parent also leaves out.
  roundup: {
    cats: ['editing-upscaling'],
    plat: 'mac',
    exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'],
  },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
