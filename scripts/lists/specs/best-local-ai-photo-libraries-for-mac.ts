import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-photo-libraries-for-mac/de'
import { copy as fr } from './best-local-ai-photo-libraries-for-mac/fr'
import { copy as ja } from './best-local-ai-photo-libraries-for-mac/ja'
import { copy as zh } from './best-local-ai-photo-libraries-for-mac/zh'
import { copy as es } from './best-local-ai-photo-libraries-for-mac/es'
import { copy as pt } from './best-local-ai-photo-libraries-for-mac/pt'
import { copy as ar } from './best-local-ai-photo-libraries-for-mac/ar'
import { copy as ko } from './best-local-ai-photo-libraries-for-mac/ko'

// Sub-list of best-local-ai-photo-libraries (wave 2): "which photo library app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), link or import route for an Apple Photos library, face grouping and search as each maker states it, where the index lives.
// Each pick was read on the maker's own page on 2026-12-26. Face grouping handles data about identifiable people: one neutral Common Mistakes line, no privacy-guarantee wording.
// Different from the photo editing list for Mac (RAW development, retouching, upscaling): RAW editors and culling tools appear only in the all-apps table.
export const en: ListCopy = {
  title: 'Best Local AI Photo Library Apps for Mac: 8 Picks for Searching and Sorting Photos',
  seoTitle: 'Best Local AI Photo Library Apps for Mac: 8 Picks',
  metaDescription: 'Eight Mac photo library apps with face or text search: digiKam, Mylio Photos, Ente Photos, Excire Foto and more. Chip, Apple Photos link, price, licence.',
  twitterDescription: 'Which photo library app should you pick on a Mac? Eight apps by chip, Apple Photos link, face grouping, search type and where the index lives, with facts from the app records.',
  intro: 'Eight apps cover the main ways to organize and search a photo library on a Mac: {app:digikam}, {app:mylio-photos}, {app:excire-foto}, {app:ente-photos}, {app:pictopy}, {app:rollfilm}, {app:refto} and {app:photoprism}. This list is for a Mac that holds or reaches your pictures: which apps link to Apple Photos, which name an Apple silicon build and where the search index lives, as each maker states it. For other computers, see the [photo library list for every device](/power-local-llm/best-local-ai-photo-libraries) and the [Windows list](/power-local-llm/best-local-ai-photo-libraries-for-windows). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged as photo libraries.',
  audience: 'Mac owners who want to organize, search and tag their own photo library, with or without an Apple Photos library, and prefer apps that analyze the pictures on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'local AI photo library apps for Mac',
  targetKeywords: ['photo organizer mac', 'photo management software mac', 'apple photos alternative mac', 'mac photo library app with face recognition', 'offline photo organizer mac', 'ai photo search mac', 'free photo manager for mac', 'self-hosted photo library mac'],
  leadAnswerBlock: '**Start with digiKam, a free photo manager with separate Mac installers for Apple silicon and Intel and built-in face detection. Pick Mylio Photos to link your Apple Photos library, or Excire Foto to search by description for a one-time price.**',
  quickAnswer: {
    question: 'What is the best local photo library app for a Mac?',
    answer: 'It depends on your chip, on whether you keep an Apple Photos library and on how you want to pay. digiKam is the free desktop pick with installers for Apple silicon and Intel, Mylio Photos links to an Apple Photos library, Excire Foto searches by description for a one-time price, and Ente Photos adds a backup service with a Mac app.',
    bullets: [
      'Free desktop library on Apple silicon or Intel: digiKam. Free Apple silicon apps: PictoPy for face grouping and Rollfilm for search by description.',
      'Link or move an Apple Photos library: Mylio Photos links to it, Ente Photos describes an export from Photos and an upload.',
      'Search by description for a one-time price: Excire Foto. A Mac library for pictures, PDFs and web pages: Refto.',
      'A browser library served from your Mac: PhotoPrism, which runs in Docker.',
      'Retouching and RAW development are a different job: see the [photo editing and upscaling list](/power-local-llm/best-local-photo-editing-upscaling-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Mac photo library apps are picked by chip, Apple Photos link, search type and index location, with price, platforms and licence read from each app’s directory record.',
    plain: 'A photo library app indexes your pictures so you can find them by person, place, date or description. “Local” means the analysis runs on your own Mac instead of a web service. Some apps also offer hosted backup or online parts, so check the Runs column.',
    items: [
      'Free desktop library with Mac installers for Apple silicon and Intel: {app:digikam}. A link to your Apple Photos library: {app:mylio-photos}.',
      'Search by description for a one-time price: {app:excire-foto}. A backup service with a Mac app: {app:ente-photos}.',
      'Free apps with an Apple silicon build: {app:pictopy} for face grouping and {app:rollfilm} for search by description.',
      'A Mac library for pictures and documents: {app:refto}. A browser library served from your Mac: {app:photoprism}.',
      'Face grouping handles data about identifiable people; read Common Mistakes before you switch it on.',
    ],
  },
  which: {
    title: 'Pick by Apple Photos Link, Chip and Where the Index Lives',
    text: '**Decide first whether you keep an Apple Photos library, then check your chip and where each app stores its index.** The [photo library list for every device](/power-local-llm/best-local-ai-photo-libraries) covers servers and phones; each line below names the app to try first on a Mac.',
    items: [
      '**You keep Apple Photos and want a second library with search:** {app:mylio-photos}, which links to the Apple Photos library. **You want to move the pictures out:** {app:ente-photos}, which describes an export from Photos and an upload in its Mac app.',
      '**A free desktop library with face detection, on an Apple silicon or an Intel Mac:** {app:digikam}.',
      '**Search by description for a one-time price:** {app:excire-foto}.',
      '**Free apps with an Apple silicon build:** {app:pictopy} for face grouping and object tags, {app:rollfilm} for search by description and a library folder you can move.',
      '**One Mac library for pictures, PDFs and web pages:** {app:refto}. **A browser library served from your Mac:** {app:photoprism}.',
      '**More in the table:** {app:librephotos} (self-hosted, Docker), {app:tonfotos} (archive manager with duplicate removal and family trees) and RAW editors with a library such as {app:darktable}; the [photo editing list for Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac) covers those.',
      '**Another computer:** the [Windows photo library list](/power-local-llm/best-local-ai-photo-libraries-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'digikam',
      role: 'Free Desktop Library for Apple Silicon and Intel Macs',
      bestFor: 'Free library on either Mac chip',
      why: '**digiKam is a free photo manager with a separate Mac installer package for Apple silicon and for Intel.** The [download page](https://www.digikam.org/download/) lists both packages, and the [maker’s site](https://www.digikam.org/) lists automatic face detection and tagging, AI-driven tagging and rating, and a database that can sit on local or remote servers. The [feature list](https://digikam.org/about/features/) names SQLite, MariaDB and PostgreSQL and says collections can live on local, removable or network media.',
      skip: 'Skip it if you want your Apple Photos library linked for you: the [feature list](https://digikam.org/about/features/) names cameras, USB storage, remote storage and scanners as import sources, not Apple Photos. It is also a desktop application, so check that your pictures are on the Mac.',
    },
    {
      slug: 'mylio-photos',
      role: 'Library That Links to Your Apple Photos Library',
      bestFor: 'Apple Photos plus a second library',
      why: '**Mylio Photos is a library for Mac, Windows, iPhone, iPad and Android that can link to the Apple Photos library on your Mac.** [The manual](https://manual.mylio.com/topic/add-media-apple-photos) describes a one-way link: you choose Apple Photos in the Add Media dialog and new photos and videos are added automatically. [The maker’s site](https://mylio.com/) says face recognition and its AI features run on your own devices and that syncing between devices needs no cloud upload, and the [support page](https://support.mylio.com/minimum-system-requirements) lists macOS 11 or later.',
      skip: 'Skip it if you want open-source code or no paid plans: it is closed source, with a free download and paid plans, and the Runs column shows Hybrid. The manual also says edits and deletions are not synced with Apple Photos and that iCloud Shared Photo Libraries are not supported.',
    },
    {
      slug: 'excire-foto',
      role: 'Paid Mac App to Search Photos by Description',
      bestFor: 'Search by description, one-time price',
      why: '**Excire Foto is a paid photo manager for Mac and Windows that finds pictures by what they show.** [The maker’s page](https://excire.com/en/excire-foto/) lists free-text search for content, faces, scenes, text and moods, names Apple ARM processors among the supported ones, and says the AI analyzes your photos on your computer with no cloud solution. It is a one-time purchase with a free trial, and upgrades with major new features are paid.',
      skip: 'Skip it if you want a free or open-source app, or a library that reaches your phone: it is a closed-source desktop app. The page does not say where its index is stored or mention an Apple Photos library, so try it on a copy of a small folder first.',
    },
    {
      slug: 'ente-photos',
      role: 'Photo Backup Service With a Mac App and an Apple Photos Route',
      bestFor: 'Moving out of Apple Photos',
      why: '**Ente Photos is an open-source photo backup service with a Mac app, which [Ente](https://ente.com/) describes as end-to-end encrypted.** The [desktop download page](https://ente.com/download/desktop) offers a macOS DMG. Ente’s [machine learning guide](https://ente.com/help/photos/features/search-and-discovery/machine-learning) says face recognition and natural-language search are opt-in and run on your device, and its [Apple Photos guide](https://ente.com/help/photos/migration/from-apple-photos/) describes exporting the originals from Photos on a Mac and uploading them in the desktop app.',
      skip: 'Skip it if you want the library only on your Mac: the Runs column shows Hybrid, because the backup goes to Ente’s service unless you host it yourself. The Apple Photos guide says favorites, albums and People are not included in the Mac export, and the machine learning guide says face groupings are view-only on the desktop and edited on a phone.',
    },
    {
      slug: 'pictopy',
      role: 'Free Open-Source Gallery With Face Grouping',
      bestFor: 'Free faces and objects on Apple silicon',
      why: '**PictoPy is a free, GPL-3.0 desktop gallery that groups faces and tags objects.** Its [README](https://github.com/AOSSIE-Org/PictoPy) lists a macOS download built for aarch64 (Apple silicon), automatic face grouping, object tags from YOLOv11, search with simple words and on-device models, with data held in SQLite.',
      skip: 'Skip it if you have an Intel Mac, because the README lists only an aarch64 macOS build. It also does not say where the SQLite file lives, so test it on a small folder before you import a large library.',
    },
    {
      slug: 'rollfilm',
      role: 'Free Library Folder With Local Search by Description',
      bestFor: 'A library folder you can move',
      why: '**Rollfilm is a free, MIT-licensed photo manager and RAW editor whose library is an ordinary folder on your Mac or a NAS.** [The maker’s site](https://rollfilm.org) lists an Apple silicon DMG, an import that copies the photos or leaves them where they are, search by description computed locally with a CLIP model, and a database and thumbnails kept in a hidden .photomanager folder inside the library folder. Sync to an Immich server is optional.',
      skip: 'Skip it if you want face grouping or have an Intel Mac: the site describes AI subject selection for edit masks, not grouping photos by person, and lists only an Apple silicon DMG. The app is unsigned, so the site tells you to run one Terminal command before macOS lets it open.',
    },
    {
      slug: 'refto',
      role: 'Mac Library for Pictures, PDFs and Web Pages',
      bestFor: 'One Mac library for pictures and documents',
      why: '**Refto is a library for Mac (and, in beta, Windows) that keeps pictures, videos, audio, PDFs and web pages together and finds them by what they show and say.** [The maker’s page](https://refto.one) requires macOS 15 or later on Apple silicon and says the AI runs on the Mac by default and the library stays on your Mac. Its [privacy policy](https://refto.one/privacy) describes an optional Cloud AI (beta) that is off until you turn it on and then sends scaled-down copies of the items you choose to a cloud service. The [pricing page](https://refto.one/pricing) lists a free trial on each Mac, then a one-time purchase with updates included.',
      skip: 'Skip it if you need face or people search or have an Intel Mac: the maker’s pages do not mention face recognition and for Macs name only Apple silicon. A free Refto account is needed to download the trial.',
    },
    {
      slug: 'photoprism',
      role: 'Browser Library Served From Your Mac With Docker',
      bestFor: 'A web library on an always-on Mac',
      why: '**PhotoPrism is a self-hosted photo library that you run with Docker and open in a browser.** Its [README](https://github.com/photoprism/photoprism) names Mac among the supported servers, offers multi-arch images for AMD, Intel and ARM processors, labels pictures by content and location and recognizes faces. The [getting-started guide](https://docs.photoprism.app/getting-started/) recommends Docker Compose, links Docker Desktop’s Mac guide and lists SQLite and MariaDB as database options.',
      skip: 'Skip it if you do not want to run Docker or leave a server process running on your Mac. The Community edition is free, and the [editions page](https://www.photoprism.app/editions) lists paid memberships with extra features such as more user roles.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, Apple Photos Link, Search Type and Index Location',
    items: [
      '**Check your chip and macOS version first.** digiKam lists a package for each chip, Mylio Photos lists macOS 11 or later, Refto lists macOS 15 or later on Apple silicon, and PictoPy and Rollfilm list Apple silicon builds. You find your chip under About This Mac.',
      '**Decide how the pictures get in.** Mylio Photos links to an Apple Photos library, and Ente Photos describes an export from Photos followed by an upload. The other makers read for this list do not mention Apple Photos, so export the originals to a folder first.',
      '**Find out where the index lives.** digiKam and PhotoPrism document their database options, and Rollfilm keeps its database in a hidden folder inside the library folder. The pages of Excire Foto, Refto and PictoPy do not say, so test a small folder first.',
      '**Separate the kinds of search.** digiKam, Excire Foto, Mylio Photos, Ente Photos, PictoPy and PhotoPrism list face features, while Excire Foto, Rollfilm, Ente Photos, PictoPy and Refto list search by description or content. Read the pick’s line, because the two are different features.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Ente Photos, Mylio Photos and Refto are Hybrid, which means they can also use hosted services; for Refto that is the optional Cloud AI.',
      '**Look at price, licence and update date.** Free, freemium and paid apps appear side by side, and the licence shown is the app’s, not that of the models it downloads. An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Photo Library Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged as a photo library and whose record lists Mac under platforms. It also contains RAW editors and culling tools whose main job is editing or selecting photos, and server apps that you run on the Mac with Docker, so read the Platforms and Runs columns. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so the table and the facts line under each pick come from the same source. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, documentation or help pages, linked in the picks, including the chip, macOS and Apple Photos details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about recognition accuracy, search quality or speed.',
      'An app is only listed with its own PromptQuorum review. The built-in Photos app is not in the directory and not ranked here, the picks are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting albums and people names to carry over from Apple Photos.** Ente’s [Apple Photos guide](https://ente.com/help/photos/migration/from-apple-photos/) says favorites, albums and People are not included in the Mac export, and Mylio’s [manual](https://manual.mylio.com/topic/add-media-apple-photos) says edits and deletions are not synced in either direction. Keep Apple Photos until you have checked the new library.',
      '**Installing an Apple silicon build on an Intel Mac.** Refto, Rollfilm and PictoPy list only Apple silicon builds, while digiKam offers a separate Intel package; check your chip under About This Mac first.',
      '**Treating the library app as the only copy.** Keep a separate backup of the original files, for example with Time Machine or on an external drive, because a catalog or index is not a backup.',
      '**Switching on face grouping without thinking about the people in the photos.** Face grouping processes data about identifiable people, not only about you, and data-protection law such as the GDPR may apply depending on your country and use. This is general information, not legal advice.',
      '**Reading “local” as one setting.** The Runs column shows Local or Hybrid, and Ente Photos keeps its backup in the maker’s service unless you host it yourself; check where the library and the backup are stored before you add private photos.',
      '**Opening an unsigned app without reading the maker’s steps.** [Rollfilm’s site](https://rollfilm.org) says its Mac app is unsigned and needs a Terminal command before macOS opens it; install only from the maker’s own page and read each step first.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local photo library app for a Mac?', a: 'It depends on your chip and on whether you keep an Apple Photos library. digiKam is the free pick with installers for Apple silicon and Intel, Mylio Photos links to an Apple Photos library, Excire Foto searches by description for a one-time price, and Ente Photos suits moving out of Apple Photos with its backup service. The picks above give the reason for each.' },
      { q: 'Does the Mac not already have a photo app with faces?', a: 'It does: Apple’s [Photos guide for Mac](https://support.apple.com/guide/photos/phtad9d981ab/mac) describes a People & Pets album where you can name, merge and hide the people it finds. This list covers separate apps, which their makers describe with extras such as search by description, a library folder you control or an index you can choose; PromptQuorum did not compare them with the built-in app.' },
      { q: 'Can these apps read my Apple Photos library?', a: 'Two of them say so. Mylio Photos has a one-way link that adds new photos and videos automatically, and Ente Photos describes exporting the originals from Photos and uploading them in its desktop app. For the other picks the pages read do not mention Apple Photos, so export the originals to a folder; digiKam, for example, says collections can sit on local, removable or network media.' },
      { q: 'Which of these photo apps work on an Intel Mac?', a: 'It depends on the app. digiKam lists a separate Intel package, and Mylio Photos lists macOS 11 or later without naming a chip. Refto, Rollfilm and PictoPy list only Apple silicon builds, and PhotoPrism offers images for Intel and ARM processors through Docker. Check the maker’s page for your macOS version before you install.' },
      { q: 'Which of these Mac photo apps are free?', a: 'digiKam, PictoPy and Rollfilm are listed as free. Mylio Photos, Ente Photos and PhotoPrism are freemium, with a free download, tier or edition and paid options, and Excire Foto and Refto are paid with a free trial and a one-time purchase according to their makers. Check each review for limits and optional paid parts.' },
      { q: 'Which of these apps group faces?', a: 'digiKam, Excire Foto, Mylio Photos, Ente Photos, PictoPy and PhotoPrism list face features on their makers’ pages. The pages of Rollfilm and Refto do not mention grouping photos by person. Face grouping handles data about identifiable people, so read Common Mistakes before you switch it on.' },
      { q: 'Does local mean my photos stay on my Mac?', a: 'Not automatically. The Runs column shows Local or Hybrid, and Ente Photos backs up to the maker’s service unless you host it yourself, while Mylio Photos also syncs between your devices and, according to its privacy policy, Refto has an optional Cloud AI that is off until you turn it on. Check where the library and the backup are stored before you add private photos.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or help pages, linked from its pick and from its PromptQuorum review.',
      'Pages read for this list: [digiKam download](https://www.digikam.org/download/) and [features](https://digikam.org/about/features/), [Mylio manual](https://manual.mylio.com/topic/add-media-apple-photos) and [system requirements](https://support.mylio.com/minimum-system-requirements), [Excire Foto](https://excire.com/en/excire-foto/), [Ente machine learning guide](https://ente.com/help/photos/features/search-and-discovery/machine-learning), [Ente Apple Photos guide](https://ente.com/help/photos/migration/from-apple-photos/) and [desktop download](https://ente.com/download/desktop), [PictoPy README](https://github.com/AOSSIE-Org/PictoPy), [Rollfilm](https://rollfilm.org), [Refto](https://refto.one), [Refto pricing](https://refto.one/pricing) and [Refto privacy policy](https://refto.one/privacy), [PhotoPrism README](https://github.com/photoprism/photoprism) and [getting started](https://docs.photoprism.app/getting-started/).',
      '[Apple’s Photos guide for Mac](https://support.apple.com/guide/photos/phtad9d981ab/mac): the built-in app mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image generation, vision, OCR and photo library tools side by side.',
      '[Best Local AI Photo Libraries](/power-local-llm/best-local-ai-photo-libraries): the parent list, with server, desktop and phone picks.',
      '[Best Local AI Photo Libraries for Windows](/power-local-llm/best-local-ai-photo-libraries-for-windows): the sibling list for Windows PCs.',
      '[Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps) and [the Mac version](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac): the neighbour lists for retouching, RAW development and upscaling.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for searching files by meaning and reading text in pictures.',
      '[Best Local AI Security Camera Apps](/power-local-llm/best-local-ai-security-camera-apps) and [Local AI Camera and Smart Home Tools Compared](/power-local-llm/local-ai-camera-smart-home-compared): for camera footage rather than a photo collection.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): chat apps for the same Mac.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Photo library', 'Face recognition', 'macOS'],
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
  slug: 'best-local-ai-photo-libraries-for-mac',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-photo-libraries',
  roundup: { cats: ['photo-libraries'], plat: 'mac', exclude: ['pictaria-server', 'pixafind'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
