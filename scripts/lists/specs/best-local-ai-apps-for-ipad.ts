import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-apps-for-ipad/de'
import { copy as fr } from './best-local-ai-apps-for-ipad/fr'
import { copy as ja } from './best-local-ai-apps-for-ipad/ja'
import { copy as zh } from './best-local-ai-apps-for-ipad/zh'
import { copy as es } from './best-local-ai-apps-for-ipad/es'
import { copy as pt } from './best-local-ai-apps-for-ipad/pt'
import { copy as ar } from './best-local-ai-apps-for-ipad/ar'
import { copy as ko } from './best-local-ai-apps-for-ipad/ko'

// Device list (wave 1): iPad. Question answered: "which local AI apps should I install on an iPad?" One pick per job; the job lists
// are the detail pages. Requirements only as each maker's own App Store listing or site states them. Different from
// run-ai-on-tablet-ipad-android (how to run a chat LLM on a tablet): that page is never edited, this one links to it one way.
export const en: ListCopy = {
  title: 'Best Local AI Apps for iPad: 8 Picks for Chat, Voice, Notes, Images and Reading',
  seoTitle: 'Best Local AI Apps for iPad: 8 Picks, One per Job',
  metaDescription: 'Eight local AI apps for iPad, one per job: Pocketbot, Reins, Aiko, LocalBrief, Local AI Notes, Conjure, Pixelmator Pro and Sandbook, with iPadOS needs.',
  twitterDescription: 'Which local AI apps should you install on an iPad? Eight picks, one per job, checked against each App Store listing’s iPadOS requirements.',
  intro: 'Eight apps cover the main jobs of local AI on an iPad, one per job: {app:pocketbot} for chat on the iPad itself, {app:reins} for chat with a model on your own Mac or PC, {app:aiko} for speech to text, {app:localbrief} for meeting notes, {app:local-ai-notes} for notes and documents, {app:conjure} for images, {app:pixelmator-pro} for photo editing and {app:sandbook} for reading aloud. Each pick is checked against its App Store listing or maker page, which names the iPadOS version it needs. Price type, licence and last update come from each app’s directory record, and the table at the end lists all {N} iPad apps under the job tags it covers.',
  audience: 'People with an iPad who want to know which local AI apps to install for chat, voice, notes, documents, images and reading aloud',
  readTime: '8 min read',
  primaryTerm: 'local AI apps for iPad',
  targetKeywords: ['best local ai apps for ipad', 'local ai on ipad', 'local ai ipad', 'ipad local llm app', 'offline ai apps for ipad', 'run ai locally on ipad', 'ipad ai app that works offline'],
  leadAnswerBlock: '**Install Pocketbot for chat on the iPad, Reins for a model on your Mac or PC, Aiko for speech to text, LocalBrief for meeting notes and Local AI Notes for notes and documents. Add Conjure for images, Pixelmator Pro for photo editing and Sandbook for reading aloud.**',
  quickAnswer: {
    question: 'Which local AI apps should I install on an iPad?',
    answer: 'Pick by job instead of looking for one app that does everything. Pocketbot runs chat models on the iPad itself, Reins talks to a model on your own computer, Aiko turns recordings into text and Local AI Notes answers from your notes and documents. LocalBrief, Conjure, Pixelmator Pro and Sandbook cover meeting notes, images, photo editing and reading aloud.',
    bullets: [
      'Chat on the iPad: Pocketbot. Chat with a model on your Mac or PC: Reins.',
      'Voice: Aiko for recordings, LocalBrief for meetings (typing by voice has its own list).',
      'Notes and documents: Local AI Notes. Reading aloud: Sandbook.',
      'Images: Conjure to generate them, Pixelmator Pro to edit photos.',
      'Check the iPadOS version on each listing: four picks name an iPadOS 26 release as the minimum.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI apps for iPad, one per job, each checked against the iPadOS version its App Store listing or maker page names.',
    plain: '“Local” means the app runs the AI model on your own device instead of sending your data to a web service. An iPad needs a supported iPadOS version, and some apps also name a chip or a memory minimum, so read each listing; every maker states its own requirements. Some apps can also connect to servers or online services, so check the Runs column.',
    items: [
      'Chat: {app:pocketbot} on the iPad, {app:reins} for a model on your own computer.',
      'Voice: {app:aiko} for recordings, {app:localbrief} for meetings.',
      'Notes, documents and reading: {app:local-ai-notes} and {app:sandbook}.',
      'Images: {app:conjure} to generate, {app:pixelmator-pro} to edit photos.',
      'Ollama or LM Studio on a computer: [Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android) covers the setup.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by job first, then open the job list for more choices.** Each line names the app to try first and links to the list that compares more apps.',
    items: [
      '**Chat on the iPad itself:** {app:pocketbot}. More: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
      '**Chat with a model on your own Mac or PC:** {app:reins}. More: [Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines) for the software that serves the model, and [Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android) for the setup over Wi-Fi.',
      '**Recordings to text:** {app:aiko}. More: [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps), and for typing by voice [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps).',
      '**Notes from meetings and calls:** {app:localbrief}. More: [Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps).',
      '**Notes and questions about your documents:** {app:local-ai-notes}. More: [Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps) and, for finding things in files, [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps).',
      '**Images from a text prompt:** {app:conjure}. More: [Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps).',
      '**Editing, enhancing and upscaling photos:** {app:pixelmator-pro}. More: [Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps), and for a photo library [Best Local AI Photo Library Apps](/power-local-llm/best-local-ai-photo-libraries).',
      '**Reading text aloud:** {app:sandbook}. More: [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps).',
      '**Text from a photo or scan, or translating:** see [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps) and [Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps).',
    ],
  },
  picks: [
    {
      slug: 'pocketbot',
      role: 'Chat App With On-Device Models and a Free Tier',
      bestFor: 'Chat on the iPad itself',
      why: '**Pocketbot is a chat app that runs language models you download to your iPad, with a free tier and a one-time Pro purchase.** Its [App Store listing](https://apps.apple.com/app/pocketbot-private-ai-chat/id6832368909) shows the app as “Designed for iPad”, names iPadOS 26.0 as the minimum and describes models you download once, from a catalog that includes Gemma 4 and Phi-4 mini, with the size shown before you tap Download. [The maker’s site](https://pocketbotapp.com) adds that it rates each model against your device’s memory as Good fit, Demanding or Too heavy, and that chat needs no connection after a model is downloaded.',
      skip: 'Skip it if your iPad runs an older iPadOS: the listing and the maker’s site both name iPadOS 26. The listing marks photo questions and spoken answers as Pro features, and for a model larger than your iPad’s memory allows, Reins reaches one on your own computer.',
    },
    {
      slug: 'reins',
      role: 'Chat App for a Model on Your Own Mac or PC',
      bestFor: 'Using Ollama or LM Studio from the iPad',
      why: '**Reins is an iPhone and iPad chat app that connects to an Ollama or LM Studio server you run yourself.** Its [App Store listing](https://apps.apple.com/us/app/id6739738501) names Ollama, LM Studio and any OpenAI-compatible server, says the app can also run MLX models directly on iPhone and iPad, and lists iPadOS 17.0 or later as the minimum. It is a free download with in-app purchases.',
      skip: 'Skip it if you have no computer to host a model: Pocketbot runs models on the iPad alone. Its Runs value is Hybrid, so check which server or model you select before you send private text.',
    },
    {
      slug: 'aiko',
      role: 'One-Time-Purchase Whisper Transcriber',
      bestFor: 'Turning recordings into text',
      why: '**Aiko is a paid speech-to-text app that transcribes audio with a local copy of OpenAI’s Whisper on your own device.** [The maker’s page](https://sindresorhus.com/aiko) says it works on Mac, iPhone, iPad and Apple Vision Pro, supports audio in 100 languages (some with lower quality than others), is a one-time purchase with a free TestFlight trial and includes Shortcuts support. Its [App Store listing](https://apps.apple.com/us/app/id1672085276) lists an iPad version and says transcription happens on the device.',
      skip: 'Skip it if you need live captions or speaker labels: the listing says it does not do live transcription or speaker detection, and the app must stay open while it transcribes. LocalBrief is the meeting pick.',
    },
    {
      slug: 'localbrief',
      role: 'Meeting Recorder With On-Device Briefs',
      bestFor: 'Meeting and interview notes',
      why: '**LocalBrief is an iPhone, iPad and Mac app that records meetings, transcribes them and writes a brief on your own device.** Its [App Store listing](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) lists iPadOS 17.0 or later, describes speaker separation and Whisper models for 99 languages, and says it works in Airplane Mode. It describes offline recording, transcription and general meeting briefs as always free, with a one-time Pro purchase for the rest.',
      skip: 'Skip it if you only need one recording file transcribed: Aiko is simpler. Tell the other people that you are recording, because rules on recording differ by country.',
    },
    {
      slug: 'local-ai-notes',
      role: 'Free Notes App That Answers From Your Notes and Documents',
      bestFor: 'Notes and documents with cited answers',
      why: '**Local AI Notes is a free notes app for iPhone, iPad and Mac that organizes notes by meaning and answers questions from your notes and documents.** Its [App Store listing](https://apps.apple.com/us/app/local-ai-notes/id6761732368) lists iPad separately with iPadOS 26.2 or later, describes chat with cited sources, says the AI runs on your device and that an optional Smart Mode downloads a local language model.',
      skip: 'Skip it if you write in a language other than English or German, which are the two the listing names. It mentions encrypted backups to a folder you choose, not sync between devices.',
    },
    {
      slug: 'conjure',
      role: 'Free Image Generator That Runs on the iPad',
      bestFor: 'Generating images from text',
      why: '**Conjure is a free app that generates images from text on your iPad with Stable Diffusion XL.** [The maker’s site](https://conjure.photos) names iPad Pro and iPad Air models with an M1 chip or newer, at least 6 GB of memory and iPadOS 18.6 or later, and says it works offline once installed. Its [App Store listing](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) adds a photo editor with style presets such as anime, oil painting and sketch.',
      skip: 'Skip it if your iPad is older than those models or has less memory. The listing carries an 18+ age rating, so check it before a child uses the iPad.',
    },
    {
      slug: 'pixelmator-pro',
      role: 'Image Editor With Machine-Learning Tools',
      bestFor: 'Editing, enhancing and upscaling photos',
      why: '**Pixelmator Pro is an image editor for Mac and iPad with machine-learning tools for removing backgrounds, upscaling and denoising.** [Apple’s page](https://www.apple.com/pixelmator-pro/) lists Super Resolution, one-click background removal and Intelligent Denoise, names an iPad with an M1 chip or later (or an iPad mini with A17 Pro or later) and iPadOS 26, and notes Apple Pencil support, sold separately. The [App Store listing](https://apps.apple.com/us/app/pixelmator-pro-edit-images/id6746662575) shows it as part of Apple Creator Studio.',
      skip: 'Skip it if every step must stay on the iPad: Apple’s page says some features require internet access without naming which, and its Runs value is Hybrid. Apple offers the iPad version through the Apple Creator Studio subscription, so read the pricing on its page first.',
    },
    {
      slug: 'sandbook',
      role: 'Free Reader That Reads Books and PDFs Aloud',
      bestFor: 'Reading aloud',
      why: '**Sandbook is a free reader that reads EPUB, PDF, Word files and web pages aloud with voices that run on your iPad.** Its [App Store listing](https://apps.apple.com/app/id6745732885) lists iPadOS 18.2 or later with an A12 Bionic chip or later, says it works offline with no account, subscription or ads, and names English, French, Hindi, Italian, Portuguese and Spanish.',
      skip: 'Skip it if you need a voice for a language the listing does not name. More voices and languages are on [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps).',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job, not the app.** One app rarely covers chat, voice, notes and images equally well, so the picks above are one per job.',
      '**Check the iPadOS version and the chip before you download.** Aiko, Pocketbot, Local AI Notes and Pixelmator Pro name an iPadOS 26 release as the minimum, Conjure names iPadOS 18.6, Sandbook iPadOS 18.2, and Reins and LocalBrief iPadOS 17.0. Conjure and Pixelmator Pro also name M-series iPads.',
      '**Match the model to your iPad’s memory.** Pocketbot shows the download size first and rates each model against your device, and Conjure names at least 6 GB of memory. Larger models may need more, so read the model’s own page, or host the model on a computer and connect with Reins.',
      '**Decide where the model runs.** Pocketbot, Aiko, LocalBrief, Local AI Notes, Conjure and Sandbook describe work on the device, while Reins connects to a server you run on another computer. [Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android) covers that setup.',
      '**Check what is free.** The Price column shows free, freemium or paid as the directory records it: Pocketbot, LocalBrief and Reins are freemium, Aiko and Pixelmator Pro are paid, and the other three are free. Read each listing for what the free tier includes.',
      '**Check where the work happens and when the app last changed.** The Runs column shows Local or Hybrid, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} iPad Apps for Chat, Voice, Notes, Documents, Images and Reading',
    text: 'This table lists every app with a PromptQuorum review whose directory record includes iPad and that carries one of eight job tags: chat clients, speech to text, meeting notes, notes, document chat, image generation, editing and upscaling, or text to speech. The iPad tag comes from the record; only the eight picks above were checked against a store listing or maker page. Dictation, photo libraries, code, search and agents have their own lists, which hold the apps this table leaves out.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price type, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'Each pick follows its App Store listing or the maker’s own page, linked in its entry, for the iPadOS version, chip and memory requirements it names. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about speed or output quality.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing one app for every job.** Chat, image, voice and photo apps ask different things of your iPad’s memory and storage, so install per job.',
      '**Downloading a large model before reading the requirements.** The listings name iPadOS versions, chips and memory; an app that names a high minimum, such as Conjure’s 6 GB of memory, may not run on an iPad that handles small chat models.',
      '**Assuming “local” means nothing leaves the iPad.** Reins connects to a server you choose, Apple’s page says some Pixelmator Pro features require internet access, and Hybrid apps can use online services. Check the Runs column and the app’s own privacy information.',
      '**Recording people without telling them.** LocalBrief records meetings, and Aiko and LocalBrief turn voices into text. Rules on recording differ by country, so get consent where the law requires it. This page is not legal advice.',
      '**Installing an 18+ app on an iPad a child uses.** Conjure’s listing carries an 18+ age rating, so check the rating of every app on a shared iPad.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local AI apps should I install on an iPad?', a: 'Pocketbot for chat on the iPad, Reins to reach a model on your own Mac or PC, Aiko for speech to text, LocalBrief for meeting notes, Local AI Notes for notes and documents, Conjure for images, Pixelmator Pro for photo editing and Sandbook for reading aloud. You do not need all eight; install the ones for jobs you actually do. Each listing names the iPadOS version it needs.' },
      { q: 'Can I use Ollama or LM Studio with an iPad?', a: 'Yes, as a server on another computer: the App Store listing of Reins names Ollama, LM Studio and any OpenAI-compatible server, and the model then runs on that computer, not on the iPad. The listing adds that Reins can also run MLX models on the iPad itself. For the setup in detail see [Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android).' },
      { q: 'Which iPad do I need for local AI?', a: 'It depends on the app, and each listing names its own minimum. Conjure names an iPad Pro or iPad Air with an M1 chip or newer and at least 6 GB of memory, Pixelmator Pro names an M1 chip or later or an iPad mini with A17 Pro or later, and Sandbook names an A12 Bionic chip or later. Read the listing before you download an app or a large model.' },
      { q: 'Which apps work offline on an iPad?', a: 'The listings or sites of Pocketbot, LocalBrief, Conjure and Sandbook describe working offline once a model is downloaded or the app is set up, and Aiko’s page says transcription runs locally on the device. Reins needs a reachable server for models you host elsewhere, and Apple’s page says some Pixelmator Pro features require internet access. Check the Runs column.' },
      { q: 'Are these apps free?', a: 'Local AI Notes, Conjure and Sandbook are listed as free, Pocketbot, LocalBrief and Reins as freemium, and Aiko and Pixelmator Pro as paid. Freemium means a free download with paid upgrades. Check each store listing for the current terms.' },
      { q: 'Do these apps send my recordings, notes or photos online?', a: 'The Runs column shows Local or Hybrid for each app, and Hybrid apps can also use servers or online services. Reins and Pixelmator Pro are Hybrid; the other six are listed as Local. Read the app’s own privacy information before you process sensitive recordings, notes or photos.' },
      { q: 'How is this page different from the iPad tablet guide?', a: '[Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android) covers running chat models on iPad and Android tablets, while this page picks one app per job across chat, voice, notes, images and reading aloud. For the phone, see [Best Local AI Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s App Store listing or maker page, linked in its entry above.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps and Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares desktop, mobile and self-hosted chat apps side by side.',
      '[Local Inference Engines, Runtimes and Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide to the engines that run and serve models.',
      '[Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android): the guide to chat models on iPad and Android tablets, on the device or over Wi-Fi.',
      '[Best Local AI Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android): the phone pages for chat apps.',
      'If your iPad connects to a computer that hosts the model, see [Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac), [Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows) and [Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux).',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI', 'iPad', 'iPadOS'],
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
  slug: 'best-local-ai-apps-for-ipad',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['general-chat-clients', 'speech-to-text', 'meeting-notes', 'notes-integrations', 'document-pdf-chat', 'editing-upscaling', 'image-generation', 'text-to-speech'], plat: 'ipados' },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
