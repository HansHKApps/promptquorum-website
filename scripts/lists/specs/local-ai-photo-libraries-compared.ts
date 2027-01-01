import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-photo-libraries-compared/de'
import { copy as fr } from './local-ai-photo-libraries-compared/fr'
import { copy as ja } from './local-ai-photo-libraries-compared/ja'
import { copy as zh } from './local-ai-photo-libraries-compared/zh'
import { copy as es } from './local-ai-photo-libraries-compared/es'
import { copy as pt } from './local-ai-photo-libraries-compared/pt'
import { copy as ar } from './local-ai-photo-libraries-compared/ar'
import { copy as ko } from './local-ai-photo-libraries-compared/ko'

// Guide: photo libraries. Question answered: "which kinds of local AI photo library apps exist and how do they differ?" (where face and scene analysis runs, phone apps, import, RAW, licence).
// The list page best-local-ai-photo-libraries answers "which one should I pick?"; its sub-lists (Mac, Windows) have their own picks. This guide has no picks and no ranking.
// Overlap: the umbrella guide local-llm-images-video-compared compares image, video, vision and OCR tools by attribute (photo libraries are one segment of its vision job);
// local-ai-photo-editing-upscaling-compared compares editing and upscaling apps (several apps carry both tags: darktable, RapidRAW, ON1 Photo RAW, Rollfilm, Aftershoot, Photomator, ACDSee).
// This guide is the cross-app overview of the photo-libraries tag only, sorted by product shape (self-hosted library, folder gallery, desktop manager, cross-device backup, RAW editor with a library, culling tool, meaning-search app).
// Table = every reviewed app with the photo-libraries tag (same set as the list page); no include/exclude: the apps whose main job is editing, culling or file search are covered by their own kinds.
export const en: GuideCopy = {
  title: 'Local AI Photo Library Apps Compared: Kinds, Search and Platforms',
  seoTitle: 'Local AI Photo Library Apps Compared: Kinds and Search',
  metaDescription: 'Local AI photo library apps compared by kind: self-hosted servers, desktop managers, backup apps and RAW editors. Face search, phones, import and licence.',
  twitterDescription: 'Seven kinds of local AI photo library apps and how they differ: where face search runs, phone apps, import, RAW and licence, with every app in one table.',
  intro: 'Photo library apps are not one kind of product: some are servers you run at home, some are desktop programs, some back up a phone, and some are RAW editors, culling tools or search apps that carry the photo library tag. This guide sorts the {N} reviewed apps in the PromptQuorum directory with that tag into seven kinds and shows how they differ in where face and scene analysis runs, phone apps, import, RAW handling, price and licence. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local AI photo library apps who first need to know which kind fits their photos: a home server, a desktop manager, a phone backup, a RAW editor or a search app',
  readTime: '10 min read',
  primaryTerm: 'local ai photo library apps compared',
  targetKeywords: ['local ai photo library apps compared', 'photo management software comparison', 'self-hosted photo library comparison', 'types of photo library apps', 'google photos alternatives self-hosted', 'photo organizer with face recognition comparison', 'offline photo manager comparison', 'ai photo search app comparison'],
  leadAnswerBlock: '**The {N} photo library apps in the directory fall into seven kinds: self-hosted libraries, folder galleries, desktop managers, phone backup apps, RAW editors with a library, culling tools and meaning-search apps. They differ in where face analysis runs, phone apps, import and licence.**',
  quickAnswer: {
    question: 'What kinds of local AI photo library apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds by what the product is: a self-hosted library, a folder gallery, a desktop manager, a cross-device backup app, a RAW editor with a library, a culling tool or a meaning-search app. Within a kind, apps differ in where face and scene analysis runs (Local or Hybrid), whether they have phone apps, what they import, how they handle RAW files, and in price and licence.',
    bullets: [
      'On a server at home: self-hosted libraries and folder galleries, used from a browser or a phone app.',
      'On one computer: desktop managers, RAW editors with a library and culling tools.',
      'Across devices: backup and sync apps with phone apps, and meaning-search apps for a phone or a Mac.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local AI photo library apps differ first by kind, from self-hosted servers and desktop managers to backup apps and RAW editors, and then by where face and scene analysis runs, phone apps, import, RAW handling, price and licence.',
    plain: 'A photo library app indexes your pictures so you can browse them by person, place, date or content. “Local” means the analysis runs on your own computer or server; “Hybrid” means parts can use a cloud service, a hosted backup or a remote model, so check the Runs column and the maker’s page.',
    items: [
      'Seven kinds: self-hosted libraries, folder galleries, desktop managers, cross-device backup apps, RAW editors with a library, culling tools and meaning-search apps.',
      'Apps differ in where face analysis runs, whether they have phone apps, what they import and which RAW formats they handle.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI photo library apps](/power-local-llm/best-local-ai-photo-libraries).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Local AI Photo Library Apps',
    text: 'The kinds follow what each maker says its product is. The tag mixes libraries, editors, culling tools and search apps, and one app can fit more than one kind; the example apps are clear cases, not a ranking.',
    items: [
      '**Self-hosted photo libraries with face and scene search.** You run a server on a home computer or a NAS, often with Docker, and open the library in a browser or an app. The [Immich docs](https://docs.immich.app/features/facial-recognition) describe a separate machine learning service on your server that processes preview images for faces, and the [LibrePhotos](https://docs.librephotos.com) page describes a photo library that stays on your machine, with face detection and semantic search. Examples: {app:immich}, {app:photoprism}, {app:librephotos}, {app:trailsnap}.',
      '**Self-hosted galleries for folders you already have.** They are built around a folder tree and show it as a web gallery. [Photoview](https://photoview.github.io) turns each folder you configure into an album and rescans for new media, [Home-Gallery](https://home-gallery.org) describes a private photo gallery for your files, and [Lumio](https://lumio-app.de) describes a Docker Compose gallery platform for professional studios. Examples: {app:photoview}, {app:home-gallery}, {app:lumio}.',
      '**Desktop photo managers.** You install them like any other program on a Windows PC, a Mac or a Linux computer and point them at your photo folders. [digiKam](https://www.digikam.org) describes open-source photo management with automatic face detection and tagging, [Excire Foto](https://excire.com) lists Windows 11 and macOS and describes search by motif, person and face, and [PhotoLife](https://lunarship.com) is a Windows manager that says face recognition runs locally on the CPU and GPU. Examples: {app:digikam}, {app:excire-foto}, {app:photolife}, {app:tonfotos}.',
      '**Cross-device libraries with phone apps and backup.** They keep one library in step between a phone and a computer. [Ente Photos](https://ente.com) describes end-to-end encrypted photo backup and sync, and [Mylio Photos](https://www.mylio.com) describes a library for iOS, Android, Windows and macOS that syncs peer to peer between your devices. The [Immich](https://immich.app) mobile app can also upload selected albums to your own server. Examples: {app:ente-photos}, {app:mylio-photos}, {app:immich}.',
      '**RAW editors that double as libraries.** Their main job is developing RAW files and retouching, with an organiser attached. [darktable](https://www.darktable.org) describes itself as an open source lighttable and darkroom, [RapidRAW](https://getrapidraw.com) describes a RAW editor where you can cull, rate, tag and sort into albums locally or on your Immich server, and [ON1 Photo RAW](https://www.on1.com/products/photo-raw/) describes an organizer and editor in one app. The [photo editing comparison](/power-local-llm/local-ai-photo-editing-upscaling-compared) goes deeper. Examples: {app:darktable}, {app:rapidraw}, {app:on1-photo-raw}, {app:rollfilm}.',
      '**Culling and curation tools.** They score, rate or sort a batch so you keep the frames you want instead of managing a whole archive. [Aftershoot](https://aftershoot.com) describes culling, editing, retouching and client galleries for Windows and macOS, [SuperPicky](https://superpicky.app) describes a culling tool for bird photographers, [Facet](https://ncoevoet.github.io/facet) describes self-hosted scoring, culling and browsing with models that run locally, and [Pictaria Server](https://pictaria.ai) is a self-hosted server that works alongside an existing Immich library. Examples: {app:aftershoot}, {app:superpicky}, {app:facet}, {app:pictaria-server}.',
      '**Meaning-search apps for photos and files.** They find pictures, and sometimes documents, by what they show or say instead of by file name, and they are not album managers. [Media Search](https://github.com/sohamw03/media-search) is an Android app that searches photos, videos, audio and documents by meaning, [Refto](https://refto.one) is a Mac and Windows app that keeps images, videos, audio, PDFs and web pages in one library, [PixaFind](https://pixafind.com) finds documents, photos and code by meaning on Windows, macOS and Linux, and [Meme Search](https://meme-search.neonwatty.com) is a self-hosted search for memes. Examples: {app:media-search}, {app:refto}, {app:pixafind}, {app:meme-search}.',
    ],
  },
  differ: {
    title: 'How Local AI Photo Library Apps Differ',
    items: [
      '**Where face and scene analysis runs.** The Runs column shows Local or Hybrid. Local means the models run on your own computer or server; Hybrid means parts can use a cloud service or a remote model. Makers describe it in different ways: the [Immich docs](https://docs.immich.app/features/facial-recognition) describe a machine learning service on your server, the [Ente help page](https://ente.com/help/photos/features/machine-learning/) describes on-device machine learning for face recognition and search, and [PhotoLife](https://lunarship.com) says face recognition runs locally on the CPU and GPU. Some apps have optional online parts: [ON1 Photo RAW](https://www.on1.com/products/photo-raw/) says Restore AI uses cloud processing, [Pictaria Server](https://pictaria.ai) describes local models or your own keys for AI tagging, and [TrailSnap](https://trailsnap.cn) describes sending photos or text to the provider you choose if you connect an external AI service.',
      '**Server, desktop app or phone.** The Interface column shows a desktop app, web UI, mobile app or command-line interface. A self-hosted library needs a machine that stays on: [Lumio](https://lumio-app.de) is installed as a Docker Compose stack, [Facet](https://ncoevoet.github.io/facet) offers a Docker quick start or an install script, [Meme Search](https://meme-search.neonwatty.com) runs in Docker, and [TrailSnap](https://trailsnap.cn) lists desktop installers, Docker and a NAS package. Desktop managers are installed on one computer: [Excire Foto](https://excire.com) lists Windows 11 and macOS, and [PhotoLife](https://lunarship.com) is for Windows.',
      '**Phone apps and backup.** Phone support varies widely. The [Immich docs](https://docs.immich.app/features/mobile-app) describe a mobile app that uploads the albums you select to your own server, [Ente](https://ente.com) describes end-to-end encrypted backup and sync, [Mylio](https://www.mylio.com) describes peer-to-peer sync between iOS, Android, Windows and macOS devices with an optional encrypted cloud, and [Tonfotos](https://tonfotos.com) describes a separate TonfotosSync app for iOS and Android that sends new phone photos to your archive. [Media Search](https://github.com/sohamw03/media-search) is an Android app that searches the phone itself. Many desktop and server apps have no phone app, so check the Platforms column and the maker’s page.',
      '**How you search.** Apps describe search in different ways. [digiKam](https://www.digikam.org) lists search by tags, labels, dates and geolocation and says its 9.2.0 release focuses on natural language search, [Excire Foto](https://excire.com) describes search by motif, person, face, mood and visible text, [Rollfilm](https://rollfilm.org) describes search by description with a local CLIP model downloaded on first start, and the [Immich docs](https://docs.immich.app/features/smart-search) describe contextual search with CLIP-style models, a machine learning service and a Postgres database with the VectorChord extension. The table has no column for search, so check the maker’s page for supported languages and models.',
      '**Import and links to other libraries.** [PhotoLife](https://lunarship.com) lists imports from drives, NAS, memory cards and iPhone, and from Picasa and Windows Live Photo Gallery libraries. [RapidRAW](https://getrapidraw.com) and [Rollfilm](https://rollfilm.org) both describe Immich as a place to keep finished photos, and the [digiKam](https://www.digikam.org) page mentions an Immich webservice plugin. [Pictaria Server](https://pictaria.ai) says it needs only a limited-permissions API key and never alters your original files, and [Ente](https://ente.com) links a migration guide for people leaving another service. There is no import column in the table.',
      '**RAW and file formats.** Handling ranges from full RAW development to previews only. [darktable](https://www.darktable.org) describes RAW processing and photo management in one app, [Rollfilm](https://rollfilm.org) describes non-destructive editing for RAW and JPEG files, [Lumio](https://lumio-app.de) lists Canon CR3, Nikon NEF, Sony ARW and Fuji RAF with server-generated previews and unchanged original downloads, [Photoview](https://photoview.github.io) says darktable handles RAW conversion, and [PhotoLife](https://lunarship.com) mentions RAW, HEIC and AVIF support. Check the maker’s page for your camera’s format.',
      '**Price, licence and last update.** Each app is labelled Free, Freemium or Paid, and the review says what the free tier includes. Licences range from open source, such as MIT for [Facet](https://ncoevoet.github.io/facet) and [Rollfilm](https://rollfilm.org) or AGPL-3.0 for [SuperPicky](https://superpicky.app), to source-available and closed: the [Lumio](https://lumio-app.de) page describes FSL-1.1, which turns each release into Apache-2.0 after two years. Paid models differ too: [Refto](https://refto.one) describes a free trial and then a one-time purchase, [ON1 Photo RAW](https://www.on1.com/products/photo-raw/) describes a single payment or a subscription, and [Aftershoot](https://aftershoot.com) describes a subscription with a free trial. Reviews state the last update date where one is recorded; a date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Photo Library Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the photo libraries tag, including RAW editors, culling tools and search apps. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review and read down a column to compare one fact; PromptQuorum has not run speed or quality comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, GPL-3.0, AGPL-3.0 or Proprietary. A label can carry a note such as “source-available”, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the record lists, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted. One app can list several, and a phone app is only listed if the maker offers one.',
      '**Runs:** Local means the analysis runs on your own computer or server. Hybrid means parts can use a cloud service, a hosted backup or a remote model server; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Web UI or Command-line interface. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of local AI photo library apps](/power-local-llm/best-local-ai-photo-libraries).',
      'It makes no claim about search quality, face-matching accuracy or speed. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or quality comparisons on these apps. The table has no columns for face recognition, phone apps, import or RAW formats, so check the maker’s page for those.',
      'Facts change. Prices, licences, platforms, supported formats and defaults change with new releases, so check the maker’s page before you install or pay.',
      'Local does not mean private by default. Hybrid apps can send data to a cloud service, and a self-hosted library is only as protected as the server and the access settings you choose. Photos and face groupings are personal data about identifiable people, so read the app’s privacy information before you switch face recognition on.',
      'This guide is general information, not legal or security advice, and it makes no statement about compliance with data protection law. Rules on photos and face data differ by country, and running a library at home makes you responsible for updates, access and backups.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page, and the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the app itself; the models an app uses carry their own licences.',
      'PromptQuorum has not run speed or quality comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is a local AI photo library app?', a: 'It is an app that indexes your pictures so you can browse them by person, place, date or content, with the analysis running on your own computer or server instead of a hosted web service. The Runs column shows Local or Hybrid for each app. Some apps in the tag are not libraries in the strict sense but RAW editors, culling tools or search apps, and the kinds section separates them.' },
      { q: 'What kinds of local AI photo library apps exist?', a: 'The directory has seven kinds: self-hosted libraries with face and scene search, self-hosted galleries for folders, desktop photo managers, cross-device libraries with phone apps and backup, RAW editors that double as libraries, culling and curation tools, and meaning-search apps for photos and files. Many apps fit more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'Does face recognition run on my own device or in the cloud?', a: 'The Runs column answers it per app: Local means the analysis runs on your own computer or server, and Hybrid means parts can use a cloud service or a remote model. Makers describe it in their own words, for example the [Immich docs](https://docs.immich.app/features/facial-recognition) describe a machine learning service on your server and the [Ente help page](https://ente.com/help/photos/features/machine-learning/) describes on-device machine learning. Read the maker’s privacy information before you switch face recognition on.' },
      { q: 'Do I need a server, or is there a desktop or phone app?', a: 'It depends on the kind. Self-hosted libraries and galleries need a computer or NAS that stays on, usually with Docker, and you open them in a browser or an app. Desktop managers such as [digiKam](https://www.digikam.org) are installed on one computer, and backup apps such as [Ente](https://ente.com) and [Mylio](https://www.mylio.com) describe phone apps next to desktop apps. The Platforms and Interface columns show what each app lists.' },
      { q: 'Can I search my photos by describing them?', a: 'Several apps describe plain-language search: [digiKam](https://www.digikam.org) says its 9.2.0 release focuses on natural language search, [Rollfilm](https://rollfilm.org) describes search by description with a local CLIP model, and the [Immich docs](https://docs.immich.app/features/smart-search) describe contextual search with CLIP-style models. Supported languages and model downloads differ by app, and the table has no search column, so check the maker’s page.' },
      { q: 'Can these apps import from other libraries and handle RAW files?', a: 'Some can, and the maker’s page says how. [PhotoLife](https://lunarship.com) lists imports from Picasa and Windows Live Photo Gallery, [Ente](https://ente.com) links a migration guide, and [Rollfilm](https://rollfilm.org) can mirror finished photos to an Immich server. For RAW, [darktable](https://www.darktable.org) is a RAW developer, [Lumio](https://lumio-app.de) lists several camera RAW formats, and [Photoview](https://photoview.github.io) says darktable handles RAW conversion.' },
      { q: 'Which local AI photo library apps are free or open source?', a: 'Read down the Price and Licence columns: every app has a Free, Freemium or Paid label and a licence label. Free does not always mean open source, because some free apps are closed source, some are source-available with limits, and some open-source apps have paid tiers or paid cloud options. The models an app uses can carry their own licences.' },
      { q: 'Which local AI photo library app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local AI photo library apps](/power-local-llm/best-local-ai-photo-libraries), or use the list for one device: [Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac) or [Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for self-hosted photo libraries: [Immich](https://docs.immich.app/features/facial-recognition), [PhotoPrism](https://photoprism.app), [LibrePhotos](https://docs.librephotos.com), [TrailSnap](https://trailsnap.cn).',
      'Maker pages checked for self-hosted galleries for folders: [Photoview](https://photoview.github.io), [Home-Gallery](https://home-gallery.org), [Lumio](https://lumio-app.de).',
      'Maker pages checked for desktop photo managers: [digiKam](https://www.digikam.org), [Excire Foto](https://excire.com), [PhotoLife](https://lunarship.com), [Tonfotos](https://tonfotos.com).',
      'Maker pages checked for cross-device libraries with phone apps and backup: [Ente Photos](https://ente.com/help/photos/features/machine-learning/), [Mylio Photos](https://www.mylio.com), [Immich mobile app](https://docs.immich.app/features/mobile-app).',
      'Maker pages checked for RAW editors that double as libraries: [darktable](https://www.darktable.org), [RapidRAW](https://getrapidraw.com), [ON1 Photo RAW](https://www.on1.com/products/photo-raw/), [Rollfilm](https://rollfilm.org).',
      'Maker pages checked for culling and curation tools: [Aftershoot](https://aftershoot.com), [SuperPicky](https://superpicky.app), [Facet](https://ncoevoet.github.io/facet), [Pictaria Server](https://pictaria.ai).',
      'Maker pages checked for meaning-search apps: [Media Search](https://github.com/sohamw03/media-search), [Refto](https://refto.one), [PixaFind](https://pixafind.com), [Meme Search](https://meme-search.neonwatty.com).',
      'Search documentation checked: [Immich smart search](https://docs.immich.app/features/smart-search).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Photo Library Apps](/power-local-llm/best-local-ai-photo-libraries): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Photo Library Apps for Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac): a separate list with its own picks for one device.',
      '[Best Local AI Photo Library Apps for Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows): a separate list with its own picks for one device.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the umbrella guide that compares image, video, vision and OCR tools by attribute; this guide sorts every app with the photo libraries tag into kinds, with face analysis, phone apps and import as the axes.',
      '[Local AI Photo Editing and Upscaling Apps Compared](/power-local-llm/local-ai-photo-editing-upscaling-compared): the same kind of comparison for editors and upscalers; several apps carry both tags, and this guide looks at the library side.',
      '[Local AI Search Apps Compared](/power-local-llm/local-ai-search-apps-compared): the same kind of comparison for apps that search your files and documents, the idea behind the meaning-search kind.',
      '[Best Local Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the picks lists for the neighbouring jobs of retouching photos and reading text in images.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Photo library', 'Face recognition', 'Self-hosted software'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-photo-libraries-compared',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-ai-photo-libraries',
  roundup: { cats: ['photo-libraries'], columns: ['interfaces'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
