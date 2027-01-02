import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-photo-editing-upscaling-apps/de'
import { copy as fr } from './best-local-photo-editing-upscaling-apps/fr'
import { copy as ja } from './best-local-photo-editing-upscaling-apps/ja'
import { copy as zh } from './best-local-photo-editing-upscaling-apps/zh'
import { copy as es } from './best-local-photo-editing-upscaling-apps/es'
import { copy as pt } from './best-local-photo-editing-upscaling-apps/pt'
import { copy as ar } from './best-local-photo-editing-upscaling-apps/ar'
import { copy as ko } from './best-local-photo-editing-upscaling-apps/ko'

// List #16 (wave 1): photo editing and upscaling. Question answered: "which local app should I pick to edit, restore or upscale photos on my own computer?"
// Generating new images from text is the image-generation list (best-local-image-generation-apps); the side-by-side feature table is local-ai-photo-editing-upscaling-compared;
// photo libraries (organising, searching, culling) get their own list. This one is the choice between apps for changing a photo you already have.
export const en: ListCopy = {
  title: 'Best Local AI Photo Editing and Upscaling Apps: 9 Picks for PC and Mac',
  seoTitle: 'Best Local AI Photo Editing and Upscaling Apps: 9 Picks',
  metaDescription: 'Nine local AI apps to edit, restore and upscale photos on your computer: Upscayl, darktable, Kokon, chaiNNer, Topaz Photo and more. Price and licence.',
  twitterDescription: 'Which app should you pick to edit, restore or upscale photos on your own computer? Nine picks by job and platform, with price and licence from the app records.',
  intro: 'Nine apps cover the main ways to edit, restore and upscale photos with local AI on your own computer: {app:upscayl}, {app:crisp-video}, {app:topaz-photo}, {app:darktable}, {app:calibraw}, {app:kokon}, {app:chainner}, {app:pixelmator-pro} and {app:unbagrnd}. This list tells you which one to pick for your operating system, your graphics card and the job: enlarging a small image, developing a RAW file, repairing faces and scratches, changing part of a photo or cutting out a background. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} photo apps tagged editing and upscaling.',
  audience: 'People who want to edit, restore or upscale photos on their own computer and need an app that fits their operating system, graphics card and budget',
  readTime: '8 min read',
  primaryTerm: 'local ai photo editing and upscaling apps',
  targetKeywords: ['local ai photo upscaler', 'offline ai image upscaler', 'free ai image upscaler for pc', 'ai photo editor offline', 'restore old photos with ai', 'raw photo editor with ai', 'offline background remover', 'upscaler local'],
  leadAnswerBlock: '**Pick by the job: Upscayl to enlarge images, darktable or CalibRaw to develop RAW files, Kokon to change part of a photo from a description, unbagrnd to cut out backgrounds, chaiNNer for restoration pipelines. Paid: Topaz Photo for noise, sharpening and faces; Pixelmator Pro for Mac and iPad.**',
  quickAnswer: {
    question: 'Which app should I pick to edit, restore or upscale photos on my own computer?',
    answer: 'It depends on the job and on your graphics card. Upscayl is the free pick for enlarging images, darktable and CalibRaw are free RAW editors, and Kokon changes part of a photo from a written description. Topaz Photo is the paid enhancer, Pixelmator Pro the Mac and iPad editor, chaiNNer the pipeline builder and unbagrnd the background remover.',
    bullets: [
      'Enlarge images for free: Upscayl (Windows, macOS, Linux; free, AGPL-3.0). Crisp Video also upscales photos on Apple silicon from macOS 14, free for one photo at a time.',
      'Develop RAW files for free: darktable (GPL-3.0) or CalibRaw (GPL-3.0-or-later, desktop and Android).',
      'Change part of a photo from a description: Kokon (free, AGPL-3.0). Cut out backgrounds: unbagrnd (free, MIT).',
      'Paid: Topaz Photo for noise, sharpening, upscaling and faces (Mac, Windows); Pixelmator Pro for Mac and iPad.',
      'Pipelines of upscaling, face restoration and background removal: chaiNNer (free, GPL-3.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine photo apps are picked by job and platform, with price, platforms and licence read from each app’s directory record.',
    plain: 'Upscaling enlarges an image and lets a model fill in the extra detail; restoring cleans up noise, scratches or faces; editing changes light, colour or content. “Local” means the app does the work on your own computer instead of on a web service. Some apps also offer optional cloud features, so check the Runs column.',
    items: [
      'Enlarge images for free: {app:upscayl} (Windows, macOS, Linux). Photos and video: {app:crisp-video} has, on a Mac, a free copy for one photo at a time and a one-time Pro licence.',
      'Develop RAW files for free: {app:darktable} on a computer, {app:calibraw} on a computer or Android.',
      'Change part of a photo from a description: {app:kokon}. Cut out a background: {app:unbagrnd}.',
      'Paid: {app:topaz-photo} (Mac, Windows) and {app:pixelmator-pro} (Mac, iPad).',
      'Repeatable pipelines of upscaling and face restoration: {app:chainner}.',
      'Making new images from text is a different job and has its own list; photo libraries get theirs.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the job first, then by your computer.** Each line names the app to try first.',
    items: [
      '**Enlarge a small image, free:** {app:upscayl}. {app:crisp-video} also covers video, from macOS 14 on Apple silicon.',
      '**Remove noise, sharpen, recover faces or repair dust and scratches, paid:** {app:topaz-photo}.',
      '**Develop RAW files, free:** {app:darktable} on a computer; {app:calibraw} if you also want an Android app.',
      '**Change, remove or replace part of a photo by describing it:** {app:kokon}, on a computer with a capable graphics card.',
      '**Build a repeatable pipeline of upscaling, face restoration and background removal:** {app:chainner}.',
      '**One editor for Mac and iPad:** {app:pixelmator-pro}.',
      '**Cut out backgrounds:** {app:unbagrnd}; on an iPhone, the table at the end also lists {app:ai-cutoutwerk}.',
      '**One device only:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac) and [Windows](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'upscayl',
      role: 'Free Image Upscaler for Windows, Mac and Linux',
      bestFor: 'Free image upscaling',
      why: '**Upscayl is a free, open-source desktop app that enlarges images with AI models.** It is licensed AGPL-3.0 and runs on Windows, macOS and Linux, and its record lists batch mode and custom model support. Its GitHub page says it needs a Vulkan-compatible graphics card.',
      skip: 'Skip it if you want an editor with sliders, masks and RAW support: Upscayl is an upscaler, so darktable or Pixelmator Pro cover editing. Its website also promotes a separate product, Upscayl Cloud; this list is about the desktop app.',
    },
    {
      slug: 'topaz-photo',
      role: 'Paid Enhancer for Noise, Sharpness and Faces',
      bestFor: 'Paid photo enhancement',
      why: '**Topaz Photo is a paid enhancer for Mac and Windows that removes noise, sharpens, upscales and recovers faces.** Its page also lists object removal and dust-and-scratch repair, and says it renders either on your own graphics card or in the cloud, so check which mode you use. It runs standalone or as a plug-in for hosts such as Photoshop and Lightroom Classic.',
      skip: 'Skip it if you want a free app or a one-time purchase: Topaz Labs sells it as a subscription, and its Runs value is Hybrid because cloud rendering is an option.',
    },
    {
      slug: 'darktable',
      role: 'Free RAW Editor With Opt-In Local AI',
      bestFor: 'Free RAW development',
      why: '**darktable is a free RAW developer and photo organiser for macOS, Windows and Linux, licensed GPL-3.0.** Its AI masks, denoise and upscaling are opt-in: the project’s release notes say AI features are disabled by default and that models are downloaded from a configurable repository.',
      skip: 'Skip it if you only want to enlarge one image or change part of a photo from a description: Upscayl and Kokon are narrower tools for those jobs.',
    },
    {
      slug: 'calibraw',
      role: 'Free RAW Editor for Desktop and Android',
      bestFor: 'RAW editing on Android',
      why: '**CalibRaw is a free RAW editor for macOS, Windows, Linux and Android, licensed GPL-3.0-or-later.** Its website says the AI masks, object removal and denoise run on your own device and that the AI models are downloaded once, after you agree.',
      skip: 'Skip it if you need upscaling: its record does not list it, while Upscayl, darktable and Topaz Photo do.',
    },
    {
      slug: 'kokon',
      role: 'Edit Part of a Photo From a Written Description',
      bestFor: 'Describe-and-edit changes',
      why: '**Kokon is a free, open-source photo editor where you brush an area, describe the change and a local model edits it on your own graphics card.** It is licensed AGPL-3.0, uses the Qwen-Image model, and its site lists Windows, macOS and Linux, with macOS and Linux marked beta. The site says images from the default model are for non-commercial use.',
      skip: 'Skip it if your graphics card has little memory or you need commercial output from the default model: the site lists the graphics memory it needs, and the default model’s terms are non-commercial.',
    },
    {
      slug: 'chainner',
      role: 'Node Pipelines for Upscaling and Restoration',
      bestFor: 'Repeatable restoration pipelines',
      why: '**chaiNNer is a free, GPL-3.0 node-based editor where you chain upscaling, face restoration, background removal and other steps into a pipeline.** It runs on Windows, macOS and Linux on your own graphics card or CPU, and its website says most upscaling models come from the community library OpenModelDB.',
      skip: 'Skip it if you want sliders and presets: you build graphs of nodes yourself, and its website says the first launch downloads an isolated Python environment.',
    },
    {
      slug: 'pixelmator-pro',
      role: 'Paid Editor for Mac and iPad',
      bestFor: 'Mac and iPad editing',
      why: '**Pixelmator Pro is an image editor for Mac and iPad with machine-learning tools for background removal, upscaling and noise removal.** Apple lists a one-time purchase for the Mac version and an Apple Creator Studio subscription that includes it, and notes that some features require internet access.',
      skip: 'Skip it if you use Windows or Linux or want a free app: it runs on Apple devices only and is paid.',
    },
    {
      slug: 'unbagrnd',
      role: 'Free Background Remover for Desktop and Android',
      bestFor: 'Background removal',
      why: '**unbagrnd is a free, MIT-licensed background remover for macOS, Windows, Linux and Android.** Its README describes a neural network that runs on your machine without an account or cloud API and needs no internet after a one-time setup step; desktop builds check GitHub for new releases.',
      skip: 'Skip it if you want a full editor: it centres on cutouts. On a Mac it needs Apple silicon, and the Android app shows ads, according to its README.',
    },
    {
      slug: 'crisp-video',
      role: 'Photo and Video Upscaler With a Free Copy for the Mac',
      bestFor: 'Photos and video on a Mac',
      why: '**Crisp Video upscales and restores still photos and video on a Mac, and its maker states that photo upscales never carry a mark.** [Its home page](https://crispvideo.app/) says you can drop in a JPEG, PNG or HEIC file and that the work happens on your own computer, and [its pricing page](https://crispvideo.app/pricing/) says the free copy does one photo at a time, while Pro is a one-time purchase that adds batch processing and the generative Photo Max mode.',
      skip: 'For photos on Windows, pick another app: the maker describes the photo upscaling for the Mac only. Skip it on an Intel Mac or a macOS before 14: the maker lists Apple silicon (M1 or later) and macOS 14.0 or later. Photo Max uses an optional download of about 4.6 GB, activating and checking a Pro licence needs the internet, the app is closed source and PromptQuorum did not test its output.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job.** Enlarging an image, developing a RAW file, repairing faces and cutting out a background are different features, and the picks above are grouped that way.',
      '**Check the hardware line on the app’s page.** Upscayl names a Vulkan-compatible graphics card and Kokon lists the graphics memory it needs, while chaiNNer says its backends fall back to the CPU. Crisp Video lists Apple silicon and macOS 14 or later.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid apps such as Topaz Photo (optional cloud rendering) and Pixelmator Pro (some features need internet access, per Apple) can also use online services.',
      '**Read the licence and the model terms.** A free app does not make every result free to use commercially: Kokon’s site says images from its default model are for non-commercial use.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Photo Editing and Upscaling Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged editing and upscaling, except apps whose main job is video, subtitles or manga translation. It still contains photo managers, toolkits and background removers that handle images next to other jobs. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or release notes. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about output quality, sharpness or speed.',
      'An app is only listed with its own PromptQuorum review. The picks cover different jobs and platforms and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting an upscaler to recover detail the camera never captured.** A model adds detail it infers, so faces, text and fine patterns can change; keep the original file and compare before you use the result.',
      '**Using the wrong kind of app for the job.** An upscaler enlarges, a RAW editor develops sensor data and a describe-and-edit app changes content, so pick by the job and not by the longest feature list.',
      '**Assuming “local” means the whole app stays offline.** Check the Runs column and the app’s page: Topaz Photo offers cloud rendering, Pixelmator Pro says some features need internet access, and Upscayl’s website also promotes a separate cloud product.',
      '**Treating a free app as free for any use.** Kokon’s site says images from its default model are for non-commercial use; read the licence of the app and of the model before you sell or publish results.',
      '**Changing photos of real people without their consent.** Editing apps can alter faces and bodies in ways that mislead; get the person’s consent and check the law where you live before you share the result. This is general information, not legal advice.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local app should I try first to upscale photos?', a: 'Upscayl is a good first choice: it is free, AGPL-3.0 licensed and runs on Windows, macOS and Linux. Topaz Photo is the paid option, and chaiNNer fits if you want to chain upscaling with other steps. Upscayl’s GitHub page says it needs a Vulkan-compatible graphics card. Crisp Video also upscales photos on Apple silicon from macOS 14, free for one photo at a time.' },
      { q: 'Which app restores old or damaged photos?', a: 'Topaz Photo lists face recovery and dust-and-scratch repair on its page, and chaiNNer has nodes for face restoration. {app:pcai-photo-retouch} lists old-photo restoration for iPhone, iPad and Mac; check its last update date in the table before you rely on it. Compare the result with the original, because a model infers the detail it adds.' },
      { q: 'Which app can develop RAW files?', a: 'darktable and CalibRaw are the two RAW editors among the picks, and both are free; CalibRaw also runs on Android. The table at the end lists more RAW editors with AI tools, such as {app:rembrandt} and {app:rapidraw}.' },
      { q: 'Do I need a graphics card?', a: 'It depends on the app. Upscayl’s GitHub page says it needs a Vulkan-compatible graphics card, Kokon’s site lists the graphics memory it needs, and chaiNNer’s site says its backends fall back to the CPU. darktable’s release notes say it retries on the CPU when GPU inference fails; check the app’s page for the current requirement.' },
      { q: 'Which apps run on a Mac, an iPhone or an Android phone?', a: 'All nine picks list a Mac version, but check the requirements: Kokon’s site names Apple silicon and a minimum macOS version and marks the Mac version beta, and unbagrnd’s README says Apple silicon only. Pixelmator Pro also runs on iPad, CalibRaw and unbagrnd on Android, and for iPhone the table lists apps such as {app:ai-cutoutwerk} for backgrounds and {app:localsr} for upscaling.' },
      { q: 'Can AI upscaling restore detail that is missing?', a: 'An upscaler adds detail that a model infers rather than detail the camera captured, so faces, text and fine patterns can differ from the original. Keep the original file and compare the two before you use the result for anything that must be accurate.' },
      { q: 'Can I use the results commercially?', a: 'That depends on the licence of the app and of the model it loads. Upscayl, darktable, CalibRaw, Kokon, chaiNNer and unbagrnd are listed as free and Topaz Photo and Pixelmator Pro as paid, but Kokon’s site says images from its default model are for non-commercial use. Crisp Video has a free copy and a paid Pro licence. Read the terms before you sell or publish results; this is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[Upscayl on GitHub](https://github.com/upscayl/upscayl): licence, platforms and the Vulkan requirement.',
      '[Topaz Photo page](https://www.topazlabs.com/topaz-photo): platforms, features, local and cloud rendering and plans.',
      '[darktable website](https://www.darktable.org/) and [release notes](https://github.com/darktable-org/darktable/releases): licence, AI features, models and platforms.',
      '[CalibRaw website](https://calibraw.dueckis.de): platforms, licence and the one-time model download.',
      '[Kokon website](https://kokon.app): licence, model terms, platforms and hardware needs.',
      '[chaiNNer website](https://chainner.app): licence, platforms, backends and model sources.',
      '[Pixelmator Pro page](https://www.apple.com/pixelmator-pro/): platforms, purchase options and tools.',
      '[unbagrnd README](https://github.com/zidniryi/unbagrnd): licence, platforms and on-device processing.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image and video generation tools with vision and OCR tools, one job at a time.',
      '[Local AI Photo Editing and Upscaling Apps Compared](/power-local-llm/local-ai-photo-editing-upscaling-compared): the side-by-side feature table for upscaling, noise reduction, background removal, plug-ins, price and licence.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the other direction, making new images from text instead of changing photos you already have.',
      '[Best Local AI Photo Editing and Upscaling Apps for Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Photo Editing and Upscaling Apps for Windows](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Image upscaling', 'Photo editing', 'Local AI'],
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

// Table: every reviewed app tagged editing-upscaling EXCEPT apps whose main job is video, subtitles or manga translation
// (they carry the same tag but are not photo apps). Remove `exclude` to list the whole category.
export const spec: ListSpec = {
  slug: 'best-local-photo-editing-upscaling-apps',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: {
    cats: ['editing-upscaling'],
    exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'],
  },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
