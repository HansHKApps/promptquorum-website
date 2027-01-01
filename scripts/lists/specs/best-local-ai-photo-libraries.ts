import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-photo-libraries/de'
import { copy as fr } from './best-local-ai-photo-libraries/fr'
import { copy as ja } from './best-local-ai-photo-libraries/ja'
import { copy as zh } from './best-local-ai-photo-libraries/zh'
import { copy as es } from './best-local-ai-photo-libraries/es'
import { copy as pt } from './best-local-ai-photo-libraries/pt'
import { copy as ar } from './best-local-ai-photo-libraries/ar'
import { copy as ko } from './best-local-ai-photo-libraries/ko'

// List #17 (wave 1): photo libraries. Question answered: "which local app do I pick to organise, search and tag my photo library on my own computer or server?"
// Different from best-local-image-generation-apps (making new pictures) and from the photo editing list (retouching, RAW development, upscaling); RAW editors and culling tools appear only in the all-apps table.
// Face recognition handles data about identifiable people: one neutral Common Mistakes line, no privacy-guarantee wording.
export const en: ListCopy = {
  title: 'Best Local AI Photo Library Apps: 9 Picks for Organizing and Searching Photos',
  seoTitle: 'Best Local AI Photo Library Apps for Search and Tags',
  metaDescription: 'Nine apps that organize, search and tag photos on your own computer or server: Immich, PhotoPrism, LibrePhotos, digiKam and more. Price and licence.',
  twitterDescription: 'Which app should you pick to organize and search your photo library? Nine apps for a home server, a desktop or an Android phone, with price and licence from the app records.',
  intro: 'Nine apps cover the main ways to organize, search and tag a photo library on your own hardware: {app:immich}, {app:photoprism}, {app:librephotos}, {app:digikam}, {app:ente-photos}, {app:excire-foto}, {app:photolife}, {app:refto} and {app:media-search}. This list tells you which one to pick for a home server, a desktop computer or an Android phone. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged as photo libraries.',
  audience: 'People who want to organize, search and tag their own photo library, including faces and scenes, on a home server, a desktop computer or a phone',
  readTime: '8 min read',
  primaryTerm: 'local AI photo library apps',
  targetKeywords: ['local ai photo organizer', 'self-hosted photo management', 'photo library app with face recognition', 'offline photo organizer', 'ai photo search app', 'self-hosted google photos alternative', 'photo management software'],
  leadAnswerBlock: '**For a library with phone backup on your own server, pick Immich; for a free desktop app on Windows, macOS or Linux, pick digiKam. Ente Photos backs up across devices, Excire Foto and PhotoLife are paid desktop apps, and Media Search searches an Android phone.**',
  quickAnswer: {
    question: 'What is the best local app to organize and search a photo library?',
    answer: 'It depends on where the library should live. Immich is the self-hosted pick with iPhone and Android apps, digiKam is the free desktop pick, and Ente Photos is a backup service with optional self-hosting. PhotoPrism and LibrePhotos are the other self-hosted choices, and Excire Foto, PhotoLife and Media Search cover paid desktop use and Android search. Refto is another paid choice, for Mac and, in beta, Windows.',
    bullets: [
      'Home server with phone apps: Immich (free, AGPL-3.0).',
      'Other self-hosted libraries: PhotoPrism (freemium) and LibrePhotos (free, MIT).',
      'Desktop app without a server: digiKam (free; Windows, macOS, Linux), Excire Foto (paid; Windows, macOS) or PhotoLife (paid; Windows). Also paid: Refto (macOS; Windows beta).',
      'Backup across devices: Ente Photos (freemium, hybrid). Searching an Android phone: Media Search (free, Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine photo library apps are picked by where the library lives and what you need to find, with price, platforms and licence read from each app’s directory record.',
    plain: 'A photo library app indexes your pictures so you can browse them by person, place, date or content. “Local” means the indexing and face recognition run on your own computer or server instead of a web service. Some apps also offer hosted backup or optional online parts, so check the Runs column.',
    items: [
      'Self-hosted with phone apps: {app:immich}. Other self-hosted libraries: {app:photoprism} and {app:librephotos}.',
      'Free desktop app, no server: {app:digikam} (Windows, macOS, Linux).',
      'Backup across devices: {app:ente-photos}. Paid desktop apps: {app:excire-foto} (Windows, macOS) and {app:photolife} (Windows).',
      'Android search by meaning: {app:media-search}.',
      'A paid library for pictures, PDFs and web pages, on Mac and in beta on Windows: {app:refto}.',
      'Face recognition handles data about identifiable people; read Common Mistakes before you switch it on.',
    ],
  },
  which: {
    title: 'Which App for Which Need',
    text: '**Pick by where the library should live first, then by what you want to find.** Each line names the app to try first.',
    items: [
      '**Your own server, with iPhone and Android apps:** {app:immich}.',
      '**Your own server, AI labels and faces, free edition plus paid memberships:** {app:photoprism}. **MIT-licensed:** {app:librephotos}.',
      '**A free desktop app on Windows, macOS or Linux:** {app:digikam}.',
      '**Backup across iPhone, Android and desktop, with optional self-hosting:** {app:ente-photos}.',
      '**A paid desktop app with free-text search, on Mac or Windows:** {app:excire-foto}. **Windows only, with face recognition:** {app:photolife}.',
      '**Finding files on an Android phone by meaning:** {app:media-search}.',
      '**One library for pictures, PDFs and web pages, on Mac and in beta on Windows:** {app:refto}.',
      '**More options in the table:** {app:mylio-photos} (phone and desktop apps), {app:tonfotos} and {app:pictopy} (desktop) and {app:facet} (self-hosted scoring and culling).',
      '**One operating system only:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac) and [Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'immich',
      role: 'Self-Hosted Library With iPhone and Android Apps',
      bestFor: 'Phone backup on your own server',
      why: '**Immich is a self-hosted photo and video library with iPhone and Android apps.** Its [README](https://github.com/immich-app/immich) lists facial recognition and clustering and search by metadata, objects, faces and CLIP, and the [quick start](https://docs.immich.app/overview/quick-start) installs it with Docker Compose. It is free and AGPL-3.0 licensed.',
      skip: 'Skip it if you do not want to run Docker on a server or home computer; digiKam is a desktop install instead. The quick start also says the database holds only metadata, so back up the stored photos separately.',
    },
    {
      slug: 'photoprism',
      role: 'Self-Hosted Library With AI Labels and Faces',
      bestFor: 'A server library with a free edition',
      why: '**PhotoPrism is a self-hosted photo and video app that labels pictures by content and location and recognizes faces.** Its [README](https://github.com/photoprism/photoprism) says it uses AI and runs in Docker. The Community edition is free, and the maker sells paid memberships with extra features.',
      skip: 'Skip it if you do not want to run Docker, or if you need features that its [editions page](https://www.photoprism.app/editions) puts behind a paid membership, such as additional user roles.',
    },
    {
      slug: 'librephotos',
      role: 'MIT-Licensed Self-Hosted Library',
      bestFor: 'Faces, captions and search on your server',
      why: '**LibrePhotos is a self-hosted, MIT-licensed photo manager that scans your existing folders.** Its [documentation](https://docs.librephotos.com/) lists face grouping, semantic search with OpenCLIP, generated captions and a places map. You install it with Docker, Unraid or Kubernetes.',
      skip: 'Skip it if automatic upload from a phone matters: check the LibrePhotos documentation for phone-app support before you rely on it, or pick Immich or Ente Photos.',
    },
    {
      slug: 'digikam',
      role: 'Free Desktop Photo Manager',
      bestFor: 'A desktop library without a server',
      why: '**digiKam is a free, open-source photo manager with downloads for Windows, macOS and Linux.** The [maker’s site](https://www.digikam.org/) lists face detection and AI-driven tagging and rating. The database can sit on local or remote servers, and collections can live on local, removable or network media.',
      skip: 'Skip it if you want a phone app or a library that backs up your phone: it is a desktop application. Immich and Ente Photos list phone apps.',
    },
    {
      slug: 'ente-photos',
      role: 'Photo Backup Service With Optional Self-Hosting',
      bestFor: 'Backup across iPhone, Android and desktop',
      why: '**Ente Photos is an open-source photo backup service with apps for iOS, Android, desktop and the web.** Its [README](https://github.com/ente-io/ente) describes it as end-to-end encrypted and lists face detection and semantic search. It has a free storage tier and paid plans, and you can host it yourself.',
      skip: 'Skip it if you want the library on your own hardware by default: the Runs column shows Hybrid, because the maker’s hosted service holds the backup unless you host it yourself.',
    },
    {
      slug: 'excire-foto',
      role: 'Paid Desktop App With Free-Text Search',
      bestFor: 'Searching photos by description on Mac or Windows',
      why: '**Excire Foto is a paid photo and video manager for Windows and macOS with AI search.** The [maker’s page](https://excire.com/en/excire-foto/) lists free-text content search, people and face search, text recognition and culling, and says the AI runs on your computer. It is a one-time purchase with a free trial, and major upgrades are paid.',
      skip: 'Skip it if you want open-source code, a free app, Linux or a phone app: it is closed source and desktop only.',
    },
    {
      slug: 'photolife',
      role: 'Windows Photo Manager With Face Recognition',
      bestFor: 'Windows, paid licence',
      why: '**PhotoLife is a Windows photo and video manager, the successor to Phototheca.** The [maker’s site](https://www.lunarship.com/) says its face recognition runs on your PC, with no cloud required. It is paid and offers a free trial.',
      skip: 'Skip it if you use macOS or Linux, or want free or open-source software: it is a paid, closed-source Windows app.',
    },
    {
      slug: 'media-search',
      role: 'Free Android App for Search by Meaning',
      bestFor: 'Searching an Android phone',
      why: '**Media Search is a free, Apache-2.0 Android app that finds photos, videos, audio and documents by meaning.** Its [README](https://github.com/sohamw03/media-search) names the EmbeddingGemma 2 model, which carries its own licence, and describes a one-time model download. The project says the app does not use the network afterwards; that is the maker’s claim, not a test result.',
      skip: 'Skip it if you want a full library with backup or a desktop version: it is Android only, and its README describes search, not backup. It installs from a GitHub APK or Obtainium.',
    },
    {
      slug: 'refto',
      role: 'Library for Pictures, PDFs and Web Pages on Mac and Windows',
      bestFor: 'Pictures, PDFs and web pages together',
      why: '**Refto is a paid, closed-source library for Mac and, in beta, Windows that keeps pictures, videos, audio, PDFs and web pages together and finds them by what they show and say.** The [download page](https://refto.one/app/download) lists macOS 15 or later on Apple silicon and, as a beta, Windows 10 (2004 or later) or 11, 64-bit. According to the [maker’s site](https://refto.one), the AI runs on your computer by default and the library stays there. Its [privacy policy](https://refto.one/privacy) describes an optional Cloud AI (beta) that is off until you turn it on and then sends scaled-down copies of the items you choose to a cloud service. The [pricing page](https://refto.one/app/pricing) lists a 15-day free trial on each computer, then a one-time purchase with updates included.',
      skip: 'Skip it if you need face or people search, a phone app, Linux or an Intel Mac: the maker’s pages do not mention face recognition and list no phone app, Linux build or Intel Mac build. The maker says the Windows installer is not code-signed yet, so Windows may warn you, and the download needs a free account.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with where the library should live.** Immich, PhotoPrism and LibrePhotos are server apps; digiKam, Excire Foto, PhotoLife and Refto install on a computer; Media Search lives on an Android phone.',
      '**Decide how photos get in.** Phone backup needs an app on the phone: Immich and Ente Photos list one. Desktop apps work with the folders and drives of that computer.',
      '**Separate the kinds of search.** Face grouping, free-text search by description, labels and tags are different features: read the pick’s line above.',
      '**Check where the work happens.** The Runs column in the table shows Local or Hybrid. Hybrid apps can also use hosted services.',
      '**Look at price, licence and update date.** Free, freemium and paid apps appear side by side, and the licence shown is the app’s, not that of the models it downloads, which carry their own licences. An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Photo Library Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged as a photo library. It also contains RAW editors and culling tools whose main job is editing or selecting photos, not organizing them. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so the table and the facts line under each pick come from the same source.',
      'The picks follow each maker’s website, README or documentation. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about recognition accuracy, search quality or speed.',
      'An app is only listed with its own PromptQuorum review. The picks are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating the library app as the only copy.** Immich’s [quick start](https://docs.immich.app/overview/quick-start) says its database holds only metadata and that you must set up backups of the stored photos and videos yourself. Keep a separate backup of the originals for every app on this list.',
      '**Reading “local” as one setting.** The Runs column shows Local or Hybrid, and some apps offer hosted backup or online parts; check where the library and the backup are stored before you add private photos.',
      '**Switching on face recognition without thinking about the people in the photos.** Face grouping processes data about identifiable people, not only about you, and data-protection law such as the GDPR may apply depending on your country and use. This is general information, not legal advice.',
      '**Expecting phone upload from every app.** Only some picks list iPhone or Android apps; check the Platforms column before you plan a setup around your phone.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local app to organize a photo library?', a: 'It depends on where the library should live. Immich suits a home server with iPhone and Android apps, digiKam suits a free desktop setup on Windows, macOS or Linux, and Ente Photos suits backup across devices. The other picks cover paid desktop apps, more self-hosted libraries and Android search.' },
      { q: 'Which of these apps are free?', a: 'Immich, LibrePhotos, digiKam and Media Search are listed as free. PhotoPrism and Ente Photos are freemium, with a free edition or tier and paid options. Excire Foto and PhotoLife are paid and offer a free trial, according to their makers; check each review for limits and optional paid parts. Refto is paid too, with a 15-day free trial and then a one-time purchase, according to its site.' },
      { q: 'Which apps have iPhone or Android apps?', a: 'Immich and Ente Photos have iPhone and Android apps, and Media Search is an Android app. For LibrePhotos, check the documentation for phone-app support, and PhotoPrism’s home page points to its developer guide for mobile apps. The Platforms column in the table shows which tagged apps list iOS or Android.' },
      { q: 'Do I need a server to use these apps?', a: 'Not for all of them. Immich, PhotoPrism and LibrePhotos are server apps; PhotoPrism’s site, for example, lists guides for Docker, Raspberry Pi and Synology NAS. digiKam, Excire Foto, PhotoLife and Refto install on a computer, and Media Search runs on an Android phone.' },
      { q: 'Which apps recognize faces?', a: 'Immich, PhotoPrism, LibrePhotos, digiKam, Ente Photos, Excire Foto and PhotoLife list face or people features on their makers’ pages. Media Search’s README describes search by meaning, not face recognition. Face grouping handles data about identifiable people, so read Common Mistakes before you switch it on. The maker’s pages for Refto do not mention face recognition.' },
      { q: 'Can I search photos by describing them?', a: 'Several can. Immich lists CLIP search, LibrePhotos uses OpenCLIP for semantic search, Excire Foto lists free-text content search, Ente Photos lists semantic search, and Media Search finds files by meaning with an on-device model. PhotoPrism labels pictures by content and location, and digiKam lists AI-driven tagging. Refto says it finds pictures by what they show, with models that run on your computer by default.' },
      { q: 'Does local mean my photos stay on my own machine?', a: 'Not automatically. The Runs column shows Local or Hybrid, and a hybrid app such as Ente Photos can use the maker’s hosted service unless you host it yourself. Check where the library and the backup are stored before you add private photos. According to its privacy policy, Refto has an optional Cloud AI that is off until you turn it on.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its PromptQuorum review.',
      'Pages read for this list: [Immich README](https://github.com/immich-app/immich) and [quick start](https://docs.immich.app/overview/quick-start), [PhotoPrism editions](https://www.photoprism.app/editions) and [README](https://github.com/photoprism/photoprism), [LibrePhotos documentation](https://docs.librephotos.com/), [digiKam](https://www.digikam.org/), [Ente README](https://github.com/ente-io/ente), [Excire Foto](https://excire.com/en/excire-foto/), [PhotoLife](https://www.lunarship.com/) and [Media Search README](https://github.com/sohamw03/media-search). Pages read for Refto: [website](https://refto.one), [download page](https://refto.one/app/download), [pricing](https://refto.one/app/pricing) and [privacy policy](https://refto.one/privacy).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image generation, vision, OCR and photo library tools side by side.',
      '[Local AI Photo Library Apps Compared](/power-local-llm/local-ai-photo-libraries-compared): the guide that sorts local AI photo library apps into kinds and compares where face and scene analysis runs, which have phone apps, how they import photos and how they handle RAW files.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the pick list for searching files, notes and the web by meaning.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the opposite direction, from a text prompt to new pictures.',
      '[Best Local AI Photo Library Apps for Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Photo Library Apps for Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Photo library', 'Face recognition', 'Photo management'],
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
  slug: 'best-local-ai-photo-libraries',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['photo-libraries'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
