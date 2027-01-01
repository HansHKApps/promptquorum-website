import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-photo-libraries-for-windows/de'
import { copy as fr } from './best-local-ai-photo-libraries-for-windows/fr'
import { copy as ja } from './best-local-ai-photo-libraries-for-windows/ja'
import { copy as zh } from './best-local-ai-photo-libraries-for-windows/zh'
import { copy as es } from './best-local-ai-photo-libraries-for-windows/es'
import { copy as pt } from './best-local-ai-photo-libraries-for-windows/pt'
import { copy as ar } from './best-local-ai-photo-libraries-for-windows/ar'
import { copy as ko } from './best-local-ai-photo-libraries-for-windows/ko'

// Sub-list of best-local-ai-photo-libraries (wave 2): "which photo library app should I pick on a Windows PC?"
// Picks chosen for Windows: Windows version and installer, import route (folders, Picasa, OneDrive), face grouping and search as each maker states it, where the index lives.
// Each pick was read on the maker's own page on 2026-12-26. Face grouping handles data about identifiable people: one neutral Common Mistakes line, no privacy-guarantee wording.
// Different from the photo editing list for Windows (RAW development, retouching, upscaling): RAW editors and culling tools appear only in the all-apps table.
export const en: ListCopy = {
  title: 'Best Local AI Photo Library Apps for Windows: 9 Picks for Searching and Sorting Photos',
  seoTitle: 'Best Local AI Photo Library Apps for Windows: 9 Picks',
  metaDescription: 'Nine Windows photo library apps with face or text search: digiKam, PhotoLife, Excire Foto, Mylio Photos and more. Windows version, import, price, licence.',
  twitterDescription: 'Which photo library app should you pick on a Windows PC? Nine apps by Windows version, import route, face grouping, search type and where the index lives, with facts from the app records.',
  intro: 'Nine apps cover the main ways to organize and search a photo library on a Windows PC: {app:digikam}, {app:photolife}, {app:excire-foto}, {app:mylio-photos}, {app:ente-photos}, {app:pictopy}, {app:rollfilm}, {app:refto} and {app:photoprism}. This list is for a PC that holds or reaches your pictures: which apps name a Windows version, how photos get in and where the search index lives, as each maker states it. For other computers, see the [photo library list for every device](/power-local-llm/best-local-ai-photo-libraries) and the [Mac list](/power-local-llm/best-local-ai-photo-libraries-for-mac). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged as photo libraries.',
  audience: 'Windows PC owners who want to organize, search and tag their own photo library, with or without the built-in Photos app, and prefer apps that analyze the pictures on their own PC',
  readTime: '8 min read',
  primaryTerm: 'local AI photo library apps for Windows',
  targetKeywords: ['photo organizer windows', 'photo management software windows', 'windows photos alternative', 'windows photo library app with face recognition', 'offline photo organizer windows', 'ai photo search windows', 'free photo manager for windows', 'self-hosted photo library windows'],
  leadAnswerBlock: '**Start with digiKam, a free photo manager with a 64-bit installer for Windows 10 or later and built-in face detection. Pick PhotoLife for a Windows-only library with a one-time license, or Excire Foto to search by description for a one-time price.**',
  quickAnswer: {
    question: 'What is the best local photo library app for Windows?',
    answer: 'It depends on your Windows version, on how your pictures get in and on how you want to pay. digiKam is the free desktop pick, PhotoLife is a Windows-only library with a one-time license, Excire Foto searches by description for a one-time price, and Mylio Photos links your PC to phones and lists Windows on ARM.',
    bullets: [
      'Free desktop library: digiKam. Free apps with a Windows installer: PictoPy for face grouping and Rollfilm for search by description.',
      'A Windows-only library bought once: PhotoLife. Search by description for a one-time price: Excire Foto.',
      'One library across a PC and phones, with folders copied, moved or linked: Mylio Photos. A backup service with a Windows app: Ente Photos.',
      'A browser library served from your PC: PhotoPrism, which runs in Docker.',
      'Retouching and RAW development are a different job: see the [photo editing and upscaling list](/power-local-llm/best-local-photo-editing-upscaling-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Windows photo library apps are picked by Windows version, import route, search type and index location, with price, platforms and licence read from each app’s directory record.',
    plain: 'A photo library app indexes your pictures so you can find them by person, place, date or description. “Local” means the analysis runs on your own PC instead of a web service. Some apps also offer hosted backup or online parts, so check the Runs column.',
    items: [
      'Free desktop library with a 64-bit Windows installer: {app:digikam}. A Windows-only library bought once: {app:photolife}.',
      'Search by description for a one-time price: {app:excire-foto}. One library across PC and phones: {app:mylio-photos}.',
      'Free apps with a Windows installer: {app:pictopy} for face grouping and {app:rollfilm} for search by description.',
      'A backup service with a Windows app: {app:ente-photos}. A browser library served from your PC: {app:photoprism}.',
      'A library for pictures, PDFs and web pages (beta on Windows): {app:refto}.',
      'Face grouping handles data about identifiable people; read Common Mistakes before you switch it on.',
    ],
  },
  which: {
    title: 'Pick by Windows Version, Import Route and Where the Index Lives',
    text: '**Decide first how your pictures get in, then check your Windows version and where each app stores its index.** The [photo library list for every device](/power-local-llm/best-local-ai-photo-libraries) covers servers and phones; each line below names the app to try first on a Windows PC.',
    items: [
      '**A free desktop library with face detection:** {app:digikam}. **A Windows-only library bought once:** {app:photolife}, which lists import from folders, drives, NAS, Picasa and Windows Live Photo Gallery.',
      '**Search by description for a one-time price:** {app:excire-foto}.',
      '**One library across a PC, phones and tablets:** {app:mylio-photos}, which adds folders by copying, moving or linking them and lists Windows on ARM.',
      '**Free apps with a Windows installer:** {app:pictopy} for face grouping and object tags, {app:rollfilm} for search by description and a library folder you can move.',
      '**A backup service with a desktop app:** {app:ente-photos}. **A browser library served from your PC:** {app:photoprism}.',
      '**One library for pictures, PDFs and web pages, a beta on Windows:** {app:refto}.',
      '**More in the table:** {app:librephotos} (self-hosted, Docker), {app:tonfotos} (archive manager with duplicate removal and family trees) and RAW editors with a library such as {app:darktable}; the [photo editing list for Windows](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows) covers those.',
      '**Another computer:** the [Mac photo library list](/power-local-llm/best-local-ai-photo-libraries-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'digikam',
      role: 'Free Desktop Library With a 64-Bit Windows Installer',
      bestFor: 'Free library on Windows 10 or later',
      why: '**digiKam is a free photo manager with a 64-bit Windows installer.** The [download page](https://www.digikam.org/download/) lists one Windows build, headed “Windows Intel 10 or later”, and the [maker’s site](https://www.digikam.org/) lists automatic face detection and tagging, AI-driven tagging and rating, and a database that can sit on local or remote servers. The [feature list](https://digikam.org/about/features/) names SQLite, MariaDB and PostgreSQL and says collections can live on local, removable or network media.',
      skip: 'Skip it if you use a Windows on ARM PC, because the download page lists only the build headed Windows Intel 10 or later. The [feature list](https://digikam.org/about/features/) names cameras, USB storage, remote storage and scanners as import sources and no cloud photo service, so copy cloud pictures to a folder first.',
    },
    {
      slug: 'photolife',
      role: 'Windows-Only Library With Face Recognition on the PC',
      bestFor: 'A Windows library bought once',
      why: '**PhotoLife is a paid, closed-source photo and video manager for Windows 10 and Windows 11.** The [homepage](https://www.lunarship.com/) says face recognition runs locally on your CPU and GPU and the library stays on your computer, and lists import from folders, drives, NAS, memory cards, an iPhone, Picasa and Windows Live Photo Gallery. The [pricing page](https://www.lunarship.com/pricing/) lists a one-time purchase with a lifetime license and 12 months of free updates, and the [download page](https://www.lunarship.com/download/) lists a 7-day trial with up to 5,000 photos.',
      skip: 'Skip it if you use a Mac or want a free app, because it is Windows-only and paid. The pages do not say where the library database is stored and do not mention Windows Photos or OneDrive as sources.',
    },
    {
      slug: 'excire-foto',
      role: 'Paid Windows App to Search Photos by Description',
      bestFor: 'Search by description, one-time price',
      why: '**Excire Foto is a paid photo manager for Windows and Mac that finds pictures by what they show.** [The maker’s page](https://excire.com/en/excire-foto/) lists free-text search for content, faces, scenes, text and moods, a search for individual people and a Windows installer (.exe), and says the AI analyzes your photos on your computer with no cloud solution. It describes a one-time purchase with no subscription and a free trial, and says upgrades with major new features are paid.',
      skip: 'Skip it if you want a free or open-source app, or a library that reaches your phone: it is a closed-source desktop app. The page does not state a Windows version or say where its index is stored, so try it on a copy of a small folder first.',
    },
    {
      slug: 'mylio-photos',
      role: 'One Library Across a Windows PC and Your Phones',
      bestFor: 'PC and phones in one library',
      why: '**Mylio Photos is a library for Windows, Mac, iPhone, iPad and Android that adds folders by copying, moving or linking them.** [The manual](https://manual.mylio.com/topic/add-media-folders) says a linked folder stays where it is on your drive, and the [support page](https://support.mylio.com/minimum-system-requirements) lists Windows 10 (version 21H2 or later, 64-bit) and Windows 11, plus Windows on ARM. [The maker’s site](https://mylio.com/) says face recognition and its AI features run on your own devices and that syncing between devices needs no cloud upload.',
      skip: 'Skip it if you want open-source code or no paid plans: it is closed source, with a free download and paid plans, and the Runs column shows Hybrid. The manual says OneDrive can be added as a device that stores library media, but that Mylio does not import media already stored on OneDrive.',
    },
    {
      slug: 'ente-photos',
      role: 'Photo Backup Service With a Windows Desktop App',
      bestFor: 'A backup service with a desktop app',
      why: '**Ente Photos is an open-source photo backup service with a Windows desktop app, which [Ente](https://ente.com/) describes as end-to-end encrypted.** The [desktop download page](https://ente.com/download/desktop) offers a Windows download. Ente’s [machine learning guide](https://ente.com/help/photos/features/search-and-discovery/machine-learning) says face recognition and natural-language search are opt-in and run on your device.',
      skip: 'Skip it if you want the library only on your PC: the Runs column shows Hybrid, because the backup goes to Ente’s service unless you host it yourself. The machine learning guide says face groupings are view-only on the desktop and edited on a phone, and the download page does not state a Windows version.',
    },
    {
      slug: 'pictopy',
      role: 'Free Open-Source Gallery With Face Grouping',
      bestFor: 'Free faces and objects on Windows',
      why: '**PictoPy is a free, GPL-3.0 desktop gallery that groups faces and tags objects.** Its [README](https://github.com/AOSSIE-Org/PictoPy) links a Windows x64 installer (.exe) and lists automatic face grouping, object tags from YOLOv11, search with simple words and on-device models, with data held in SQLite.',
      skip: 'Skip it if you need a stated Windows version or hardware list, because the README names neither. It also does not say where the SQLite file lives, so test it on a small folder before you import a large library.',
    },
    {
      slug: 'rollfilm',
      role: 'Free Library Folder With Local Search by Description',
      bestFor: 'A library folder you can move',
      why: '**Rollfilm is a free, MIT-licensed photo manager and RAW editor whose library is a folder you choose, on your PC or a NAS.** [The maker’s site](https://rollfilm.org) lists a Windows 10 or later installer (.exe), an import that copies the photos or leaves them where they are, search by description computed locally with a CLIP model, and a database and thumbnails kept in a hidden .photomanager folder inside the library folder. Sync to an Immich server is optional.',
      skip: 'Skip it if you want face grouping: the site describes AI subject selection for edit masks, not grouping photos by person. The site also says the installer is not signed with a paid certificate, so SmartScreen shows an unknown publisher until you choose More info and Run anyway.',
    },
    {
      slug: 'photoprism',
      role: 'Browser Library Served From Your PC With Docker',
      bestFor: 'A web library on an always-on PC',
      why: '**PhotoPrism is a self-hosted photo library that you run with Docker and open in a browser.** Its [getting-started guide](https://docs.photoprism.app/getting-started/) recommends Docker Compose, links Docker’s install page for Windows, offers images for 64-bit AMD, Intel and ARM processors and lists SQLite and MariaDB as database options. The [README](https://github.com/photoprism/photoprism) says it labels pictures by content and location and recognizes faces.',
      skip: 'Skip it if you do not want to run Docker or leave a server process running on your PC: the guide lists at least 2 cores and 3 GB of memory and says face recognition is disabled on systems with 1 GB or less. The Community edition is free, and the [editions page](https://www.photoprism.app/editions) lists paid memberships with extra features such as more user roles.',
    },
    {
      slug: 'refto',
      role: 'Library for Pictures, PDFs and Web Pages, in Beta on Windows',
      bestFor: 'One Windows library for pictures and documents',
      why: '**Refto is a paid, closed-source library for Windows (in beta) and Mac that keeps pictures, videos, audio, PDFs and web pages together and finds them by what they show and say.** The [download page](https://refto.one/app/download) lists a Windows beta for Windows 10 (2004 or later) or 11, 64-bit (x64 or Arm64), as an installer or a portable zip. According to the [maker’s site](https://refto.one), the AI runs on your computer by default and the library stays there. Its [privacy policy](https://refto.one/privacy) describes an optional Cloud AI (beta) that is off until you turn it on and then sends scaled-down copies of the items you choose to a cloud service. The [pricing page](https://refto.one/app/pricing) lists a 15-day free trial on each computer, then a one-time purchase with updates included.',
      skip: 'Skip it if you need face or people search or a stable release on Windows: the maker’s pages do not mention face recognition, and the Windows beta has no speech-to-text yet and lacks some Mac features. The maker says the Windows installer is not code-signed yet, so Windows may warn you, and the download needs a free account.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Windows Version, Import Route, Search Type and Index Location',
    items: [
      '**Check your Windows version first.** digiKam lists a build headed Windows Intel 10 or later, PhotoLife lists Windows 10 and Windows 11, Mylio Photos lists Windows 10 (21H2 or later, 64-bit), Windows 11 and Windows on ARM, and Rollfilm lists Windows 10 or later. Refto lists Windows 10 (2004 or later) or 11, 64-bit, on x64 or Arm64. Excire Foto, Ente Photos and PictoPy do not state a version; you find yours under Settings, System, About.',
      '**Decide how the pictures get in.** Mylio Photos adds folders by copying, moving or linking, PhotoLife lists folders, drives, NAS, memory cards, an iPhone, Picasa and Windows Live Photo Gallery, and Rollfilm copies the photos or leaves them in place. The pages read for this list do not name the Windows Photos app or OneDrive as an import source, so put the files in a folder on the PC first. According to its documentation, Refto can link files where they are instead of copying them into the library.',
      '**Find out where the index lives.** digiKam and PhotoPrism document their database options, and Rollfilm keeps its database in a hidden folder inside the library folder. The pages of PhotoLife, Excire Foto and PictoPy do not say, so test a small folder first. Refto, according to its documentation, keeps its database inside the library folder you choose.',
      '**Separate the kinds of search.** digiKam, PhotoLife, Excire Foto, Mylio Photos, Ente Photos, PictoPy and PhotoPrism list face features, while Excire Foto, Rollfilm, Ente Photos, PictoPy and Refto list search by description or content. Read the pick’s line, because the two are different features.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Ente Photos, Mylio Photos and Refto are Hybrid, which means they can also use hosted services; for Refto that is the optional Cloud AI.',
      '**Look at price, licence and update date.** Free, freemium and paid apps appear side by side, and the licence shown is the app’s, not that of the models it downloads. An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Photo Library Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged as a photo library and whose record lists Windows under platforms. It also contains RAW editors and culling tools whose main job is editing or selecting photos, and server apps that you run on the PC with Docker, so read the Platforms and Runs columns. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so the table and the facts line under each pick come from the same source. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, documentation or help pages, linked in the picks, including the Windows version and import details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about recognition accuracy, search quality or speed.',
      'An app is only listed with its own PromptQuorum review. The built-in Photos app is not in the directory and not ranked here, the picks are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting OneDrive pictures to be imported.** Mylio’s [manual](https://manual.mylio.com/topic/add-media-folders) says OneDrive can store library media but that Mylio does not import media already stored on OneDrive. Check that the photo files are on this PC, not only in the cloud, before you add the folder.',
      '**Assuming every Windows PC can run the installer.** digiKam lists a build headed Windows Intel 10 or later, while Mylio Photos’ [support page](https://support.mylio.com/minimum-system-requirements) and Refto’s [download page](https://refto.one/app/download) name Windows on ARM; check your version and chip under Settings, System, About first.',
      '**Expecting HEIC and RAW files to open without extras.** The [Excire Foto page](https://excire.com/en/excire-foto/) says Windows does not support HEIC natively and recommends installing the Microsoft Raw image extension; read the maker’s notes on file formats.',
      '**Treating the library app as the only copy.** Keep a separate backup of the original files, for example on an external drive or with a backup tool you already use, because a catalog or index is not a backup.',
      '**Switching on face grouping without thinking about the people in the photos.** Face grouping processes data about identifiable people, not only about you, and data-protection law such as the GDPR may apply depending on your country and use. This is general information, not legal advice.',
      '**Reading “local” as one setting.** The Runs column shows Local or Hybrid, and Ente Photos keeps its backup in the maker’s service unless you host it yourself; check where the library and the backup are stored before you add private photos. Refto has an optional Cloud AI (beta) that, once you turn it on, sends scaled-down copies of the items you choose to a cloud service.',
      '**Clicking past SmartScreen without reading the maker’s steps.** [Rollfilm’s site](https://rollfilm.org) says its installer is not signed with a paid certificate and that Windows shows an unknown publisher; install only from the maker’s own page and read each step first. Refto’s site says its Windows installer is not code-signed yet either.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local photo library app for Windows?', a: 'It depends on your Windows version and on how your pictures get in. digiKam is the free pick with a 64-bit installer, PhotoLife is a Windows-only library with a one-time license, Excire Foto searches by description for a one-time price, and Mylio Photos suits one library across a PC and phones. The picks above give the reason for each.' },
      { q: 'Does Windows not already have a photo app?', a: 'It does: Microsoft’s [Photos app guide](https://support.microsoft.com/en-us/windows/manage-photos-and-videos-with-microsoft-photos-app-c0c6422f-d4cb-2e3d-eb65-7069071b2f9b) says the Gallery brings together photos and videos from your PC, OneDrive and Apple iCloud and that you can collect them in albums, and the page does not mention grouping by person. This list covers separate apps, which their makers describe with extras such as search by description, a library folder you control or an index you can choose; PromptQuorum did not compare them with the built-in app.' },
      { q: 'Can these apps import from OneDrive or the Windows Photos app?', a: 'The pages read do not name either as an import source. Mylio Photos adds folders by copying, moving or linking them and says it does not import media already stored on OneDrive, and PhotoLife lists folders, drives, NAS, memory cards, an iPhone, Picasa and Windows Live Photo Gallery. Put the originals in a folder on the PC first.' },
      { q: 'Which of these photo apps work on which Windows version?', a: 'It depends on the app. digiKam lists a build headed Windows Intel 10 or later, PhotoLife lists Windows 10 and Windows 11, Mylio Photos lists Windows 10 (21H2 or later, 64-bit), Windows 11 and Windows on ARM, and Rollfilm lists Windows 10 or later. Refto lists Windows 10 (2004 or later) or 11, 64-bit, on x64 or Arm64. Excire Foto, Ente Photos and PictoPy do not state a version, and PhotoPrism offers images for 64-bit AMD, Intel and ARM processors through Docker.' },
      { q: 'Which of these Windows photo apps are free?', a: 'digiKam, PictoPy and Rollfilm are listed as free. Mylio Photos, Ente Photos and PhotoPrism are freemium, with a free download, tier or edition and paid options, and PhotoLife and Excire Foto are paid with a one-time purchase according to their makers. Check each review for limits and optional paid parts. Refto is paid too, with a 15-day free trial and then a one-time purchase, according to its site.' },
      { q: 'Which of these apps group faces?', a: 'digiKam, PhotoLife, Excire Foto, Mylio Photos, Ente Photos, PictoPy and PhotoPrism list face features on their makers’ pages. The pages of Rollfilm and Refto do not mention grouping photos by person. Face grouping handles data about identifiable people, so read Common Mistakes before you switch it on.' },
      { q: 'Does local mean my photos stay on my PC?', a: 'Not automatically. The Runs column shows Local or Hybrid, and Ente Photos backs up to the maker’s service unless you host it yourself, while Mylio Photos also syncs between your devices. Check where the library and the backup are stored before you add private photos. According to its privacy policy, Refto has an optional Cloud AI that is off until you turn it on.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or help pages, linked from its pick and from its PromptQuorum review.',
      'Pages read for this list: [digiKam download](https://www.digikam.org/download/) and [features](https://digikam.org/about/features/), [PhotoLife](https://www.lunarship.com/), [pricing](https://www.lunarship.com/pricing/) and [download](https://www.lunarship.com/download/), [Excire Foto](https://excire.com/en/excire-foto/), [Mylio manual](https://manual.mylio.com/topic/add-media-folders) and [system requirements](https://support.mylio.com/minimum-system-requirements), [Ente machine learning guide](https://ente.com/help/photos/features/search-and-discovery/machine-learning) and [desktop download](https://ente.com/download/desktop), [PictoPy README](https://github.com/AOSSIE-Org/PictoPy), [Rollfilm](https://rollfilm.org), [PhotoPrism README](https://github.com/photoprism/photoprism) and [getting started](https://docs.photoprism.app/getting-started/). Pages read for Refto: [website](https://refto.one), [download page](https://refto.one/app/download), [pricing](https://refto.one/app/pricing) and [privacy policy](https://refto.one/privacy).',
      '[Microsoft’s Photos app guide](https://support.microsoft.com/en-us/windows/manage-photos-and-videos-with-microsoft-photos-app-c0c6422f-d4cb-2e3d-eb65-7069071b2f9b): the built-in app mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image generation, vision, OCR and photo library tools side by side.',
      '[Best Local AI Photo Libraries](/power-local-llm/best-local-ai-photo-libraries): the parent list, with server, desktop and phone picks.',
      '[Best Local AI Photo Libraries for Mac](/power-local-llm/best-local-ai-photo-libraries-for-mac): the sibling list for Macs.',
      '[Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps) and [the Windows version](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows): the neighbour lists for retouching, RAW development and upscaling.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for searching files by meaning and reading text in pictures.',
      '[Best Local AI Security Camera Apps](/power-local-llm/best-local-ai-security-camera-apps) and [Local AI Camera and Smart Home Tools Compared](/power-local-llm/local-ai-camera-smart-home-compared): for camera footage rather than a photo collection.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): more local AI apps for the same PC.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Photo library', 'Face recognition', 'Windows'],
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
  slug: 'best-local-ai-photo-libraries-for-windows',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-photo-libraries',
  roundup: { cats: ['photo-libraries'], plat: 'win', exclude: ['pixafind'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
