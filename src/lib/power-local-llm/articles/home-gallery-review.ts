// Home-Gallery Review: Self-Hosted Photo Gallery With AI Search
// Slug: home-gallery-review
// Companion to: immich-review, photoprism-review, facet-review, photoview-review, librephotos-review, ente-photos-review
// Sources (all read 2026-12-22, no hands-on testing): home-gallery.org (home, /docs/install/binary.html, /docs/install/docker-compose.html, /docs/api-server, /docs/configuration, /docs/faq),
// the GitHub repo and API (xemle/home-gallery: license MIT, pushed_at 2026-11-07, tags v1.22.0 / v1.21.0 / v1.20.0 / v1.19.0, no GitHub Releases), README.md ("Binary Downloads",
// "External Services and Privacy", "Limits", "Target Users"), packages/api-server/README.md (MobileNet v1, Coco SSD, face-api.js on TensorFlow.js; BACKEND node/wasm/cpu), CHANGELOG.md
// ([1.22.0] 2026-11-07, [1.21.0] 2026-03-01, [1.20.0] 2025-08-14, [1.19.0] 2025-01-05; no Unreleased section), LICENSE (copyright Sebastian Felis, 2025) and the download index
// dl.home-gallery.org/dist (1.22.0 and latest dated 07-Nov-2026). Third-party: Synology Photos pages (de-de, fr-fr, es-es, ja-jp, ko-kr; en-global for en/pt/zh/ar), Marius Hosting Synology guide (v1.19.0).
// The request came from the site owner (link from localhosted.com), not from the maker: no maker comment, no founder-review badge.
// Data flow: similar-image search, object detection and face recognition call the public API at api.home-gallery.org with preview images by default (README: all preview images; FAQ: low-resolution
// preview images; "No images or privacy data are kept" = the project's own statement, not verified); the API server can be self-hosted (xemle/home-gallery-api-server, amd64 + arm64) via
// extractor.apiServer.url; extractor.apiServer.disable lists similarDetection, objectDetection, faceDetection (FAQ: fresh installs only; existing installs must disable the mappers and rebuild);
// Nominatim receives coordinates only. No authentication by default (FAQ), Basic Auth only. Locality on the tile = hybrid. hqCountry stays unset (no privacy policy or impressum page exists).
// Last upstream update 2026-11-07 (v1.22.0 tag, build and push) => no stale warning. No separate privacy-policy page was found (stated in the Get It note).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-en.webp',
    title: 'Home-Gallery Review: Self-Hosted Photo Gallery With AI Search',
    seoTitle: 'Home-Gallery Review: Self-Hosted Photo Gallery, AI Search',
    intro:
      'Home-Gallery is a free, MIT-licensed web gallery that you host yourself to browse, tag and search a large collection of photos and videos. Its AI features (similar-image search, object detection and face recognition) are done by an API server, and the project\'s README says that by default this is its public API. This review is based on the project\'s website, README, documentation, FAQ, changelog and tags, read on 22 December 2026.',
    metaDescription:
      'Home-Gallery review: free MIT-licensed self-hosted photo and video gallery with tagging and AI search. Binary or Docker setup, what the AI sends out.',
    twitterDescription:
      "Home-Gallery review: a self-hosted photo and video web gallery. Binary or Docker setup, AI features that call a public API by default, how to self-host that API and what PromptQuorum could not verify.",
    audience:
      'Self-hosters with a large local photo and video archive who want to know the setup effort, which AI step leaves the machine by default, how to keep it local and what the sources do not confirm.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Home-Gallery review',
    targetKeywords: [
      'home-gallery review',
      'self-hosted photo gallery',
      'self-hosted photo gallery face recognition',
      'home gallery xemle github',
      'private photo gallery nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery (latest tag v1.22.0, built 7 November 2026) is a free, MIT-licensed web gallery you host yourself for large photo and video folders, with tagging and AI discovery.** It runs from a terminal-started binary or a Docker image, not an installer.',
    quickAnswerTop: {
      en: {
        question: 'Do Home-Gallery\'s AI features run on your own machine by default?',
        answer:
          "No. Per its README, similar-image search, object detection and face recognition send preview images to the project's public API at api.home-gallery.org unless you run the API server yourself. The project says no images or privacy data are kept; PromptQuorum could not verify that.",
        bullets: [
          'The three AI features are similar-image search, object detection and face recognition.',
          'Each can be switched off in the configuration file.',
          'Reverse geocoding calls OpenStreetMap\'s Nominatim service with coordinates only.',
          'The self-hostable API server image supports amd64 and arm64.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Home-Gallery?', anchor: 'what-is-home-gallery' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Key Features', anchor: 'key-features' },
      { label: 'Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What PromptQuorum Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery is a self-hosted web gallery that serves your own photo and video folders to a browser, with tagging and AI-based similar-image, object and face discovery.',
          },
          {
            type: 'plain-terms',
            text:
              'You start a small server on a computer or NAS, point it at your media folders, and browse, tag and search them from any device on your network.',
          },
        ],
        items: [
          'Maintenance: the newest tag is v1.22.0, built on 7 November 2026, and the repository\'s last push was the same day, so no stale warning applies. The repository has no GitHub Releases.',
          'Operator: the README calls it a private pet and spare-time project without any warranty; the LICENSE file names Sebastian Felis as copyright holder.',
          'Setup: download a binary for Linux, macOS or Windows (x64) or use Docker; a terminal is required.',
          'Cost: free; no paid tier was found.',
          'Scale: the README says the whole media database is loaded into the browser, with size figures given under Key Features.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'This review is based on the project\'s website, README, documentation, FAQ, changelog, API-server README and tags, read on 22 December 2026. PromptQuorum has not installed Home-Gallery, so speed, search quality and face-recognition accuracy are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'What Is Home-Gallery?',
        content: [
          '**Home-Gallery is a self-hosted gallery for photos and videos that stay in your own folders.** The README says its author keeps media on a NAS at home, wants the gallery close to that source, and found that cloud services did not cover their privacy concerns.',
          'It is aimed at what the README calls computer-savvy users who solve their own problems, and it names one user only, with all files served, as a design target. A small web server reads your media folders; you use it through a browser or an installable web app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Home-Gallery is delivered as a prebuilt command-line binary for Linux, macOS and Windows (x64 builds) or as a Docker image; there is no double-click installer or app-store listing.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Linux binary',
            'How to get it': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64), then make it executable',
          },
          {
            Option: 'macOS binary',
            'How to get it': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (x64 build)',
          },
          {
            Option: 'Windows binary',
            'How to get it': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            Option: 'Docker',
            'How to get it': '[xemle/home-gallery on Docker Hub](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            Option: 'Website',
            'How to get it': '[home-gallery.org](https://home-gallery.org/) (demo gallery linked there)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            Option: 'All builds',
            'How to get it': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) (all versions)',
          },
        ],
        note:
          'Version reviewed: v1.22.0, dated 7 November 2026 in the download index, the changelog and the git tag; the repository has no GitHub Releases. The binaries are x64 builds, and the Docker image supports amd64 and arm64. Installation needs a terminal. Per the binary install guide, the first start is slow, and security software on macOS or Windows may block the app until you allow it. A third-party guide to running it on a Synology NAS with Docker exists (written for v1.19.0, per its page); PromptQuorum did not test it. No separate privacy-policy page was found on the project site or in the documentation read; privacy-related statements are in the README, the FAQ and the API-server pages. The [install guide](https://home-gallery.org/docs/install/index.html) covers Docker Compose, and the download index also lists unstable builds.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          "**These steps follow the project's README and documentation; PromptQuorum has not run them.**",
        ],
        numberedItems: [
          {
            title: 'Download the binary or pull the image',
            whyItMatters: 'Fetch the build for your system from the download index, make it executable on Linux or macOS, or use the Docker quickstart from the README.',
          },
          {
            title: 'Initialise the configuration with your photo folder',
            whyItMatters: 'The init command takes one or more media source folders and writes gallery.config.yml in the current directory.',
          },
          {
            title: 'Start the server and open the gallery',
            whyItMatters: 'Run the server command and open localhost:3000 in a browser; your media import while the page is open.',
          },
          {
            title: 'Decide where the AI step runs',
            whyItMatters: 'Keep the public API default, point the gallery at your own API server, or switch the AI features off in the configuration.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Key Features',
        content: [
          '**Every item below comes from the project\'s website, README or documentation; none has been tested by PromptQuorum.**',
        ],
        items: [
          '**Browse.** A web gallery for photos and videos that is described as mobile-friendly and is listed as installable (PWA) on the website.',
          '**Tag.** Single-image and multi-image tagging.',
          '**Discover.** Similar-image search that can find sunsets, food or buildings without manual tags, object detection, face detection and a search for similar faces.',
          '**Combine sources.** Several media source folders, such as a hard drive, camera files and phone files, are served in one gallery.',
          '**Files and sources.** Per the FAQ, RAW images are handled through a JPG sidecar file or the preview embedded in the file (read with exiftool). The README also lists video transcoding, XMP sidecar export, a static gallery export, read-only and offline sources, and duplicate detection by content.',
          '**Resource settings.** Per the configuration page, database.maxMemory defaults to 2048 MB, with 4096 MB recommended above 50,000 images. The FAQ gives a rule of thumb of about 20% of the original size for the storage folder with previews, and says the first import can take hours to days for images and days to weeks for videos.',
        ],
        note:
          'The README says the complete database is loaded into the browser: about 100,000 media files are roughly 100 MB of plain JSON and 12 MB compressed, and one user reported a successful setup with over 400,000 files.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          "**By default, similar-image search, object detection and face recognition use the project's public API at api.home-gallery.org, and the README says all preview images are sent to it.** It adds that no images or privacy data are kept; that is the project's statement and PromptQuorum could not check it. The README adds that this public API supports low-powered devices such as the Raspberry Pi.",
          'The API server can run locally instead, as the Docker image xemle/home-gallery-api-server, and the gallery configuration can point at it or switch each AI feature off. Home-Gallery is therefore hybrid out of the box and local only once you host the API server. Per the API-server README, the models are MobileNet v1 for similarity, Coco SSD for object detection and face-api.js for face detection, all on TensorFlow.js, and its example face output lists a face box with age, gender and expression scores; what Home-Gallery stores from that output was not checked. For reverse geocoding the gallery queries OpenStreetMap\'s Nominatim service and, per the README, sends only geo coordinates. The FAQ words the same transfer as all low-resolution preview images.',
          'Access: per the FAQ, the gallery serves the images without any user authentication by default, and the only built-in authentication is HTTP Basic Auth, which the FAQ calls insecure without HTTPS. The configuration page documents a default listen address of 0.0.0.0 on port 3000, so unless you configure users or a reverse proxy, anything that can reach that port can reach the gallery (PromptQuorum\'s reading of the docs). The 1.22.0 changelog adds a server.trustProxy option with proxy trust off by default, and the 1.21.0 changelog lists a fix for arbitrary file access via the source API; PromptQuorum did not assess either.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'These are the project\'s statements and PromptQuorum\'s reading of its documentation. Network traffic was not inspected and the source code was not audited. Photos of identifiable people can be personal data under privacy law; this page is not legal advice.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Self-hosters with a NAS or home server** who want their existing photo and video folders served in a browser without a cloud account.',
          '**Owners of very large archives** who want everything searchable in one gallery and can accept the whole index loading in the browser.',
          '**Privacy-minded users who can run Docker** and are willing to host the API server themselves.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What PromptQuorum Could Not Verify',
        items: [
          '**AI quality and speed.** The API-server README names the models (MobileNet v1, Coco SSD and face-api.js), but search relevance, face-recognition accuracy and speed were not tested.',
          '**Hardware needs.** The docs give no minimum RAM or CPU for the gallery. They do give a database memory setting (default 2048 MB), and the API-server README says its fastest backend, node, needs a CPU with AVX instructions, with wasm (the default) and cpu as the other backends. Whether a given device is fast enough was not tested.',
          '**Fully local operation.** Running with a self-hosted API server and no internet was not tested.',
          '**Apple Silicon.** Only an x64 macOS build is listed; whether it runs on newer Macs is not stated.',
          '**Release cadence and support.** The changelog dates are 5 January 2025, 14 August 2025, 1 March 2026 and 7 November 2026, and the README calls it a private spare-time project without any warranty. Response times on issues were not assessed.',
          '**Install steps.** The setup steps come from the documentation and were not run by PromptQuorum.',
          '**Platform testing.** The docs say the most tested platform is Linux/Debian and that Mac and Windows are barely tested.',
          '**Backups and mobile sync.** The FAQ says Home-Gallery provides no file sync from mobile devices and no backup of your pictures. Restoring from the backup files it names (events.db plus the configuration and storage folders) was not tested.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        content: [
          'The directory has four other reviewed photo library tools in the same segment.',
          'NAS makers ship their own photo apps. Synology\'s Synology Photos page, read on 22 December 2026, says the app runs on a Synology NAS, has no premium tier, builds automatic albums from face and object recognition, geolocation and tags, and supports RAW: [Synology Photos](https://www.synology.com/en-global/dsm/feature/photos).',
        ],
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Immich](/power-local-llm/immich-review)',
            Platforms: 'Server (Docker), iOS, Android, browser',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Phone apps with backup and on-server smart search; no native Home-Gallery app was found, only a web app',
          },
          {
            App: '[PhotoPrism](/power-local-llm/photoprism-review)',
            Platforms: 'Server (Docker), browser',
            'Price / license': 'Free Community / AGPL-3.0',
            'Key difference': 'Built-in AI labels and faces run on your server per its review, while Home-Gallery hands that step to an API server',
          },
          {
            App: '[Facet](/power-local-llm/facet-review)',
            Platforms: 'Docker or script, browser',
            'Price / license': 'Free / MIT',
            'Key difference': 'Scores and culls photos on your own machine; Home-Gallery focuses on browsing, tagging and discovery',
          },
          {
            App: '[Photoview](/power-local-llm/photoview-review)',
            Platforms: 'Server (Docker), browser',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Folder-based gallery; per its review, face recognition runs inside the server process, while Home-Gallery hands this step to an API server',
          },
        ],
        note: "Confirm each app's current price, license and platforms on its own page.",
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How do I keep the AI step on my own machine?',
            a:
              'Run the Docker image xemle/home-gallery-api-server (amd64 and arm64) and set extractor.apiServer.url in gallery.config.yml to its address; the documentation shows port 3001 as an example. You can also switch features off with extractor.apiServer.disable, which accepts similarDetection, objectDetection and faceDetection. Per the FAQ, that setting works for a fresh installation; an existing installation must disable the similarity, object and face mappers and rebuild the database.',
          },
          {
            q: 'Can I use Home-Gallery from my phone?',
            a:
              'The README lists viewing your own media from a mobile phone as a goal, and the website lists a PWA. No native phone app was found.',
          },
          {
            q: 'Does it support several users?',
            a:
              'The README names one user as its target, while the configuration page describes users, access rules and per-user filters. PromptQuorum did not test multi-user setups.',
          },
          {
            q: 'How do I update it?',
            a:
              'The binary guide says to stop the server, replace the binary and run the import command before starting the server again.',
          },
          {
            q: 'Is there a login by default?',
            a:
              'No. Per the FAQ, the gallery serves the images without any user authentication by default. The built-in option is HTTP Basic Auth, which the FAQ calls insecure without HTTPS, so its warning applies if the gallery is reachable beyond your home network. PromptQuorum did not test the authentication settings.',
          },
          {
            q: 'How long does the first import take and how much space does it need?',
            a:
              'Per the FAQ, the first import can take hours to days for images and days to weeks for videos, and the storage folder with previews needs roughly 20% of the original media size as a rule of thumb. The configuration page lists database.maxMemory at 2048 MB by default and recommends 4096 MB above 50,000 images. These figures come from the documentation; PromptQuorum did not measure them.',
          },
          {
            q: 'Does it sync photos from my phone or back them up?',
            a:
              'No. Per the FAQ, Home-Gallery provides no file sync from mobile devices and no backup of your pictures; it recommends SyncThing for syncing and tools such as BorgBackup or Restic for backups. It says to back up events.db (your manual tag events) together with the configuration and storage folders; everything else can be recreated. PromptQuorum did not test restoring.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Home-Gallery is a free, MIT-licensed way to serve a large photo and video archive from your own server, with tagging and AI discovery. On the other side, setup needs a terminal, the AI features send preview images to the project\'s public API unless you host the API server, the gallery has no login by default (per the FAQ), and nothing about AI quality could be verified here. Releases are infrequent but current: the newest tag, v1.22.0, is dated 7 November 2026. It suits self-hosters comfortable with Docker or a command line; anyone who wants a double-click app, phone backup or fully local AI from the start should look at other tools.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home-Gallery website](https://home-gallery.org/) — overview, platforms and documentation links, read on 22 December 2026.',
          '[Home-Gallery documentation](https://home-gallery.org/docs/index.html) — documentation index, read on 22 December 2026; it states that Linux/Debian is the most tested platform and that Mac and Windows are barely tested.',
          '[Home-Gallery README](https://github.com/xemle/home-gallery/blob/master/README.md) — motivation, quick start, limits, and the external services and privacy sections, read on 22 December 2026.',
          '[Home-Gallery FAQ](https://home-gallery.org/docs/faq/index.html) — authentication, backups, public API, storage and disabling the AI features, read on 22 December 2026.',
          '[API server documentation](https://home-gallery.org/docs/api-server/index.html) — the public API and the local Docker setup, read on 22 December 2026.',
          '[API-server README](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — models and backends, read on 22 December 2026.',
          '[Configuration documentation](https://home-gallery.org/docs/configuration/index.html) — server, authentication, extractor and database settings, read on 22 December 2026.',
          '[Binary install guide](https://home-gallery.org/docs/install/binary.html) — platforms, first start and upgrade notes, read on 22 December 2026.',
          '[Docker Compose install guide](https://home-gallery.org/docs/install/docker-compose.html) — gallery and API server side by side, read on 22 December 2026.',
          '[Changelog](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — release dates and changes for v1.19.0 to v1.22.0, read on 22 December 2026.',
          '[Home-Gallery on GitHub](https://github.com/xemle/home-gallery/tags) — tags, license and commit activity, read on 22 December 2026.',
          '[Synology Photos](https://www.synology.com/en-global/dsm/feature/photos) — the NAS maker\'s own photo app, per Synology\'s page, read on 22 December 2026.',
          '[Home-Gallery on a Synology NAS (Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — a third-party Docker guide for v1.19.0, read on 22 December 2026. PromptQuorum did not try it.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Immich Review](/power-local-llm/immich-review) — a self-hosted photo library with phone apps and on-server smart search.',
          '[PhotoPrism Review](/power-local-llm/photoprism-review) — another self-hosted photo library with built-in AI labels.',
          '[Facet Review](/power-local-llm/facet-review) — local photo scoring, culling and a face-grouping gallery.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          '[Photoview Review](/power-local-llm/photoview-review) — a folder-based self-hosted gallery with face recognition inside the server.',
          '[LibrePhotos Review](/power-local-llm/librephotos-review) — an MIT-licensed self-hosted photo manager whose AI models run on your own computer or server.',
          '[Ente Photos Review](/power-local-llm/ente-photos-review) — end-to-end encrypted photo storage with on-device machine learning.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Home-Gallery Review: Self-Hosted Photo Gallery With AI Search',
      description:
        'Home-Gallery review: a free, MIT-licensed self-hosted photo and video gallery with tagging and AI search. Binary or Docker setup, what the AI features send out, and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/home-gallery-review',
      inLanguage: 'en',
      datePublished: '2026-10-30',
      dateModified: '2026-12-22',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Self-hosters evaluating a private photo and video gallery with AI search',
      },
      about: [
        { '@type': 'Thing', name: 'Home-Gallery' },
        { '@type': 'Thing', name: 'Self-hosted photo gallery' },
        { '@type': 'Thing', name: 'Face recognition' },
        { '@type': 'Thing', name: 'Docker' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/home-gallery-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Home-Gallery Review', item: 'https://www.promptquorum.com/power-local-llm/home-gallery-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-de.webp',
    title: 'Home-Gallery-Rezension: selbst gehostete Fotogalerie mit KI-Suche',
    seoTitle: 'Home-Gallery: Fotogalerie selbst hosten mit KI-Suche',
    intro:
      'Home-Gallery ist eine kostenlose, MIT-lizenzierte Web-Galerie, die Sie selbst hosten, um große Sammlungen von Fotos und Videos zu durchsuchen, zu taggen und zu finden. Die KI-Funktionen (Suche nach ähnlichen Bildern, Objekterkennung und Gesichtserkennung) übernimmt ein API-Server, und laut README ist das standardmäßig die öffentliche API des Projekts. Diese Rezension beruht auf Website, README, Dokumentation, FAQ, Changelog und Tags des Projekts, gelesen am 22. Dezember 2026.',
    metaDescription:
      'Home-Gallery-Rezension: kostenlose, MIT-lizenzierte Foto- und Videogalerie zum Selbsthosten mit Tags und KI-Suche. Einrichtung per Binärdatei oder Docker.',
    twitterDescription:
      'Home-Gallery-Rezension: eine selbst gehostete Web-Galerie für Fotos und Videos. Einrichtung per Binärdatei oder Docker, KI-Funktionen, die standardmäßig eine öffentliche API aufrufen, eigener API-Server und was PromptQuorum nicht überprüfen konnte.',
    audience:
      'Selbsthoster mit einem großen lokalen Foto- und Videoarchiv, die wissen möchten, wie aufwendig die Einrichtung ist, welcher KI-Schritt standardmäßig den Rechner verlässt, wie sich alles lokal halten lässt und was die Quellen nicht bestätigen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Home-Gallery Rezension',
    targetKeywords: [
      'home-gallery rezension',
      'fotogalerie selbst hosten',
      'selbst gehostete fotogalerie gesichtserkennung',
      'home gallery xemle github',
      'private fotogalerie nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery (neuester Tag v1.22.0, gebaut am 7. November 2026) ist eine kostenlose, MIT-lizenzierte Web-Galerie zum Selbsthosten für große Foto- und Videoordner, mit Tags und KI-gestützter Bildsuche.** Sie läuft als im Terminal gestartete Binärdatei oder als Docker-Image, nicht über einen Installer.',
    quickAnswerTop: {
      de: {
        question: 'Laufen die KI-Funktionen von Home-Gallery standardmäßig auf Ihrem eigenen Rechner?',
        answer:
          'Nein. Laut README schicken Ähnlichkeitssuche, Objekterkennung und Gesichtserkennung Vorschaubilder an die öffentliche API des Projekts unter api.home-gallery.org, solange Sie den API-Server nicht selbst betreiben. Das Projekt gibt an, dass keine Bilder oder Privatdaten gespeichert werden; PromptQuorum konnte das nicht überprüfen.',
        bullets: [
          'Die drei KI-Funktionen sind Ähnlichkeitssuche, Objekterkennung und Gesichtserkennung.',
          'Jede lässt sich in der Konfigurationsdatei abschalten.',
          'Die Rückwärts-Geokodierung fragt den Nominatim-Dienst von OpenStreetMap ab und übermittelt nur Koordinaten.',
          'Das selbst hostbare API-Server-Image unterstützt amd64 und arm64.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Home-Gallery?', anchor: 'what-is-home-gallery' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Wichtige Funktionen', anchor: 'key-features' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Für wen sich die Software eignet', anchor: 'who-should-use' },
      { label: 'Was PromptQuorum nicht überprüfen konnte', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery ist eine selbst gehostete Weboberfläche, die Ihre eigenen Foto- und Videoordner im Browser bereitstellt, mit Verschlagwortung und KI-gestützter Suche nach ähnlichen Bildern, Objekten und Gesichtern.',
          },
          {
            type: 'plain-terms',
            text:
              'Sie starten einen kleinen Server auf einem Computer oder NAS, zeigen ihm Ihre Medienordner und durchsuchen, verschlagworten und finden sie von jedem Gerät in Ihrem Netzwerk aus.',
          },
        ],
        items: [
          'Pflege: Der neueste Tag ist v1.22.0, gebaut am 7. November 2026, und der letzte Push ins Repository erfolgte am selben Tag, daher gilt keine Warnung vor einem eingeschlafenen Projekt. Das Repository hat keine GitHub Releases.',
          'Betreiber: Das README nennt es ein privates Hobby- und Freizeitprojekt ohne jede Gewährleistung; die LICENSE-Datei nennt Sebastian Felis als Rechteinhaber.',
          'Einrichtung: Binärdatei für Linux, macOS oder Windows (x64) herunterladen oder Docker nutzen; ein Terminal ist nötig.',
          'Kosten: kostenlos; ein Bezahltarif wurde nicht gefunden.',
          'Umfang: Laut README wird die gesamte Mediendatenbank in den Browser geladen; Größenangaben stehen unter Wichtige Funktionen.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Diese Rezension beruht auf Website, README, Dokumentation, FAQ, Changelog, API-Server-README und Tags des Projekts, gelesen am 22. Dezember 2026. PromptQuorum hat Home-Gallery nicht installiert, daher wurden Geschwindigkeit, Suchqualität und Genauigkeit der Gesichtserkennung nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'Was ist Home-Gallery?',
        content: [
          '**Home-Gallery ist eine selbst gehostete Galerie für Fotos und Videos, die in Ihren eigenen Ordnern bleiben.** Laut README liegen die Medien des Projekts auf einem NAS zu Hause, die Galerie soll nah an dieser Quelle laufen, und Cloud-Dienste deckten die Datenschutzbedenken nicht ab.',
          'Zielgruppe sind laut README technikaffine Nutzer, die ihre Probleme selbst lösen; als Entwurfsziel nennt es nur einen Nutzer, dem alle Dateien bereitgestellt werden. Ein kleiner Webserver liest Ihre Medienordner, und Sie nutzen ihn im Browser oder als installierbare Web-App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Home-Gallery wird als vorgebaute Kommandozeilen-Binärdatei für Linux, macOS und Windows (x64-Builds) oder als Docker-Image geliefert; einen Doppelklick-Installer oder einen App-Store-Eintrag gibt es nicht.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'Linux-Binärdatei',
            Bezug: '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64), danach ausführbar machen',
          },
          {
            Option: 'macOS-Binärdatei',
            Bezug: '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (x64-Build)',
          },
          {
            Option: 'Windows-Binärdatei',
            Bezug: '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            Option: 'Docker',
            Bezug: '[xemle/home-gallery auf Docker Hub](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            Option: 'Dokumentation',
            Bezug: '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            Option: 'Website',
            Bezug: '[home-gallery.org](https://home-gallery.org/) (dort ist eine Demo-Galerie verlinkt)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            Option: 'Alle Builds',
            Bezug: '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) (alle Versionen)',
          },
        ],
        note:
          'Betrachtete Version: v1.22.0, im Download-Index, im Changelog und im Git-Tag auf den 7. November 2026 datiert; das Repository hat keine GitHub Releases. Die Binärdateien sind x64-Builds, das Docker-Image unterstützt amd64 und arm64. Die Installation erfordert ein Terminal. Laut Binär-Installationsanleitung startet die App beim ersten Mal langsam, und Sicherheitssoftware unter macOS oder Windows kann sie blockieren, bis Sie sie freigeben. Eine Drittanbieter-Anleitung für den Betrieb auf einem Synology-NAS mit Docker existiert (laut ihrer Seite für v1.19.0 geschrieben); PromptQuorum hat sie nicht getestet. Auf der Projektseite und in der gelesenen Dokumentation wurde keine eigene Datenschutzerklärung gefunden; Aussagen zum Datenschutz stehen im README, in der FAQ und auf den Seiten zum API-Server. Die [Installationsanleitung](https://home-gallery.org/docs/install/index.html) behandelt Compose, und der Download-Index listet auch instabile Builds.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Diese Schritte folgen README und Dokumentation des Projekts; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Binärdatei laden oder Image ziehen',
            whyItMatters: 'Laden Sie den Build für Ihr System vom Download-Index, machen Sie ihn unter Linux oder macOS ausführbar, oder nutzen Sie den Docker-Schnellstart aus dem README.',
          },
          {
            title: 'Konfiguration mit Ihrem Fotoordner anlegen',
            whyItMatters: 'Der Init-Befehl nimmt einen oder mehrere Medienordner entgegen und schreibt gallery.config.yml in das aktuelle Verzeichnis.',
          },
          {
            title: 'Server starten und Galerie öffnen',
            whyItMatters: 'Starten Sie den Server-Befehl und öffnen Sie localhost:3000 im Browser; Ihre Medien werden importiert, solange die Seite geöffnet ist.',
          },
          {
            title: 'Festlegen, wo der KI-Schritt läuft',
            whyItMatters: 'Behalten Sie die öffentliche API als Standard, verweisen Sie die Galerie auf Ihren eigenen API-Server oder schalten Sie die KI-Funktionen in der Konfiguration ab.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Wichtige Funktionen',
        content: [
          '**Alles Folgende stammt aus Website, README oder Dokumentation des Projekts; nichts davon hat PromptQuorum getestet.**',
        ],
        items: [
          '**Durchsuchen.** Eine Web-Galerie für Fotos und Videos, die als mobilfreundlich beschrieben wird und auf der Website als installierbar (PWA) aufgeführt ist.',
          '**Verschlagworten.** Tags für einzelne und für mehrere Bilder.',
          '**Entdecken.** Ähnlichkeitssuche, die Sonnenuntergänge, Essen oder Gebäude ohne manuelle Tags findet, außerdem Objekterkennung, Gesichtserkennung und eine Suche nach ähnlichen Gesichtern.',
          '**Quellen kombinieren.** Mehrere Medienordner, etwa von Festplatte, Kamera und Smartphone, werden in einer Galerie bereitgestellt.',
          '**Dateien und Quellen.** Laut FAQ werden RAW-Bilder über eine JPG-Sidecar-Datei oder die in der Datei eingebettete Vorschau (mit exiftool gelesen) verarbeitet. Das README nennt außerdem Videotranskodierung, XMP-Sidecar-Export, einen statischen Galerie-Export, schreibgeschützte und Offline-Quellen sowie die Erkennung von Duplikaten anhand des Inhalts.',
          '**Ressourcen-Einstellungen.** Laut Konfigurationsseite ist database.maxMemory standardmäßig 2048 MB, ab 50.000 Bildern werden 4096 MB empfohlen. Die FAQ nennt als Faustregel etwa 20 % der Originalgröße für den Speicherordner mit den Vorschauen und sagt, der erste Import könne bei Bildern Stunden bis Tage und bei Videos Tage bis Wochen dauern.',
        ],
        note:
          'Laut README wird die komplette Datenbank in den Browser geladen: rund 100.000 Mediendateien entsprechen etwa 100 MB reinem JSON und 12 MB komprimiert, und ein Nutzer berichtete von einer funktionierenden Einrichtung mit über 400.000 Dateien.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Standardmäßig nutzen Ähnlichkeitssuche, Objekterkennung und Gesichtserkennung die öffentliche API des Projekts unter api.home-gallery.org, und laut README werden alle Vorschaubilder dorthin gesendet.** Das README ergänzt, dass keine Bilder oder Privatdaten gespeichert werden; das ist eine Aussage des Projekts, die PromptQuorum nicht prüfen konnte. Außerdem sagt das README, dass diese öffentliche API schwache Geräte wie den Raspberry Pi unterstützt.',
          'Der API-Server lässt sich stattdessen lokal betreiben, als Docker-Image xemle/home-gallery-api-server, und die Galerie-Konfiguration kann darauf verweisen oder jede KI-Funktion abschalten. Damit ist Home-Gallery ab Werk hybrid und erst lokal, wenn Sie den API-Server selbst hosten. Laut README des API-Servers sind die Modelle MobileNet v1 für die Ähnlichkeit, Coco SSD für die Objekterkennung und face-api.js für die Gesichtserkennung, alle auf TensorFlow.js; die Beispielausgabe zur Gesichtserkennung enthält ein Gesichtsrechteck mit Werten für Alter, Geschlecht und Gesichtsausdruck. Was Home-Gallery aus dieser Ausgabe speichert, wurde nicht geprüft. Für die Rückwärts-Geokodierung fragt die Galerie den Nominatim-Dienst von OpenStreetMap ab und sendet laut README nur Geokoordinaten. Die FAQ beschreibt dieselbe Übertragung als alle Vorschaubilder in niedriger Auflösung.',
          'Zugriff: Laut FAQ liefert die Galerie die Bilder standardmäßig ohne Benutzerauthentifizierung aus, und die einzige eingebaute Authentifizierung ist HTTP Basic Auth, die die FAQ ohne HTTPS als unsicher bezeichnet. Die Konfigurationsseite nennt als Standard-Listen-Adresse 0.0.0.0 auf Port 3000; solange Sie keine Benutzer oder einen Reverse Proxy einrichten, kann also alles, was diesen Port erreicht, die Galerie öffnen (so liest PromptQuorum die Dokumentation). Der Changelog zu 1.22.0 ergänzt die Option server.trustProxy, bei der das Vertrauen in Proxys standardmäßig aus ist, und der Changelog zu 1.21.0 nennt eine Korrektur für beliebigen Dateizugriff über die Source-API; PromptQuorum hat beides nicht bewertet.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Das sind Aussagen des Projekts und PromptQuorums Lesart seiner Dokumentation. Der Netzwerkverkehr wurde nicht untersucht und der Quellcode nicht geprüft. Fotos erkennbarer Personen können nach dem Datenschutzrecht personenbezogene Daten sein; diese Seite ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Selbsthoster mit NAS oder Heimserver**, die ihre vorhandenen Foto- und Videoordner ohne Cloud-Konto im Browser bereitstellen möchten.',
          '**Besitzer sehr großer Archive**, die alles in einer Galerie durchsuchen möchten und akzeptieren, dass der gesamte Index im Browser geladen wird.',
          '**Datenschutzbewusste Nutzer mit Docker-Kenntnissen**, die den API-Server selbst betreiben wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was PromptQuorum nicht überprüfen konnte',
        items: [
          '**KI-Qualität und Geschwindigkeit.** Das README des API-Servers nennt die Modelle (MobileNet v1, Coco SSD und face-api.js), doch Suchrelevanz, Genauigkeit der Gesichtserkennung und Geschwindigkeit wurden nicht getestet.',
          '**Hardware-Anforderungen.** Die Dokumentation nennt keinen Mindest-RAM und keine Mindest-CPU für die Galerie. Sie nennt eine Einstellung für den Datenbankspeicher (Standard 2048 MB), und laut README des API-Servers braucht dessen schnellstes Backend, node, eine CPU mit AVX-Befehlen; wasm (Standard) und cpu sind die anderen Backends. Ob ein bestimmtes Gerät schnell genug ist, wurde nicht getestet.',
          '**Rein lokaler Betrieb.** Der Betrieb mit selbst gehostetem API-Server ohne Internet wurde nicht getestet.',
          '**Apple Silicon.** Aufgeführt ist nur ein x64-Build für macOS; ob er auf neueren Macs läuft, steht nirgends.',
          '**Release-Rhythmus und Support.** Der Changelog datiert die Releases auf den 5. Januar 2025, 14. August 2025, 1. März 2026 und 7. November 2026, und das README nennt es ein privates Freizeitprojekt ohne jede Gewährleistung. Reaktionszeiten bei Issues wurden nicht bewertet.',
          '**Installationsschritte.** Die Schritte stammen aus der Dokumentation und wurden von PromptQuorum nicht ausgeführt.',
          '**Plattform-Tests.** Laut Dokumentation ist Linux/Debian die am besten getestete Plattform, Mac und Windows seien kaum getestet.',
          '**Backups und Handy-Sync.** Laut FAQ bietet Home-Gallery keine Dateisynchronisation von Mobilgeräten und kein Backup Ihrer Bilder. Die Wiederherstellung aus den dort genannten Sicherungsdateien (events.db sowie Konfigurations- und Speicherordner) wurde nicht getestet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        content: [
          'Im Verzeichnis gibt es vier weitere rezensierte Foto-Bibliotheken im selben Segment.',
          'NAS-Hersteller liefern eigene Foto-Apps. Auf der Seite zu Synology Photos, gelesen am 22. Dezember 2026, steht, dass die App auf einem Synology-NAS läuft, keine Premium-Stufe hat, automatische Alben aus Gesichts- und Objekterkennung, Geodaten und Tags erstellt und RAW unterstützt: [Synology Photos](https://www.synology.com/de-de/dsm/feature/photos).',
        ],
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Immich](/de/power-local-llm/immich-review)',
            Plattformen: 'Server (Docker), iOS, Android, Browser',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Apps mit Handy-Sicherung und intelligenter Suche auf dem Server; von Home-Gallery wurde keine native App gefunden, nur eine Web-App',
          },
          {
            App: '[PhotoPrism](/de/power-local-llm/photoprism-review)',
            Plattformen: 'Server (Docker), Browser',
            'Preis / Lizenz': 'Kostenlose Community / AGPL-3.0',
            'Wichtigster Unterschied': 'Eingebaute KI für Labels und Gesichter läuft laut Rezension auf Ihrem Server, während Home-Gallery diesen Schritt an einen API-Server übergibt',
          },
          {
            App: '[Facet](/de/power-local-llm/facet-review)',
            Plattformen: 'Docker oder Skript, Browser',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Bewertet und sortiert Fotos auf Ihrem eigenen Rechner aus; Home-Gallery konzentriert sich auf Durchsuchen, Verschlagworten und Entdecken',
          },
          {
            App: '[Photoview](/de/power-local-llm/photoview-review)',
            Plattformen: 'Server (Docker), Browser',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Ordnerbasierte Galerie; laut Rezension läuft die Gesichtserkennung im Serverprozess, während Home-Gallery diesen Schritt an einen API-Server abgibt',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie halte ich den KI-Schritt auf meinem eigenen Rechner?',
            a:
              'Starten Sie das Docker-Image xemle/home-gallery-api-server (amd64 und arm64) und tragen Sie in gallery.config.yml bei extractor.apiServer.url dessen Adresse ein; die Dokumentation zeigt Port 3001 als Beispiel. Mit extractor.apiServer.disable lassen sich Funktionen auch abschalten (möglich sind similarDetection, objectDetection und faceDetection). Laut FAQ funktioniert diese Einstellung bei einer frischen Installation; bei einer bestehenden Installation müssen die Mapper für Ähnlichkeit, Objekte und Gesichter deaktiviert und die Datenbank neu aufgebaut werden.',
          },
          {
            q: 'Kann ich Home-Gallery vom Smartphone aus nutzen?',
            a:
              'Das README nennt das Ansehen eigener Medien auf dem Smartphone als Ziel, und die Website führt eine PWA auf. Eine native Smartphone-App wurde nicht gefunden.',
          },
          {
            q: 'Unterstützt es mehrere Nutzer?',
            a:
              'Das README nennt einen Nutzer als Zielbild, während die Konfigurationsseite Nutzer, Zugriffsregeln und Filter pro Nutzer beschreibt. PromptQuorum hat Mehrnutzer-Einrichtungen nicht getestet.',
          },
          {
            q: 'Wie aktualisiere ich es?',
            a:
              'Laut Anleitung für die Binärdatei stoppen Sie den Server, ersetzen die Binärdatei und führen den Import-Befehl aus, bevor Sie den Server wieder starten.',
          },
          {
            q: 'Gibt es standardmäßig einen Login?',
            a:
              'Nein. Laut FAQ liefert die Galerie die Bilder standardmäßig ohne Benutzerauthentifizierung aus. Die eingebaute Option ist HTTP Basic Auth, die die FAQ ohne HTTPS als unsicher bezeichnet; ihre Warnung gilt also, wenn die Galerie über Ihr Heimnetz hinaus erreichbar ist. PromptQuorum hat die Authentifizierungs-Einstellungen nicht getestet.',
          },
          {
            q: 'Wie lange dauert der erste Import und wie viel Platz braucht er?',
            a:
              'Laut FAQ kann der erste Import bei Bildern Stunden bis Tage und bei Videos Tage bis Wochen dauern, und der Speicherordner mit den Vorschauen braucht als Faustregel etwa 20 % der Originalgröße. Die Konfigurationsseite nennt für database.maxMemory standardmäßig 2048 MB und empfiehlt ab 50.000 Bildern 4096 MB. Diese Zahlen stammen aus der Dokumentation; PromptQuorum hat sie nicht gemessen.',
          },
          {
            q: 'Synchronisiert es Fotos vom Handy oder sichert es sie?',
            a:
              'Nein. Laut FAQ bietet Home-Gallery keine Dateisynchronisation von Mobilgeräten und kein Backup Ihrer Bilder; für die Synchronisation empfiehlt sie SyncThing, für Backups Werkzeuge wie BorgBackup oder Restic. Zu sichern sind events.db (Ihre manuellen Tag-Ereignisse) sowie Konfigurations- und Speicherordner; alles andere lasse sich neu erzeugen. PromptQuorum hat die Wiederherstellung nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Home-Gallery ist ein kostenloser, MIT-lizenzierter Weg, ein großes Foto- und Videoarchiv vom eigenen Server auszuliefern, mit Tags und KI-gestützter Suche. Dagegen erfordert die Einrichtung ein Terminal, die KI-Funktionen senden Vorschaubilder an die öffentliche API des Projekts, sofern Sie den API-Server nicht selbst hosten, die Galerie hat standardmäßig keinen Login (laut FAQ), und zur KI-Qualität ließ sich hier nichts überprüfen. Neue Versionen erscheinen selten, aber aktuell: Der neueste Tag, v1.22.0, ist auf den 7. November 2026 datiert. Es passt zu Selbsthostern, die mit Docker oder der Kommandozeile zurechtkommen; wer eine App zum Doppelklicken, ein Handy-Backup oder von Anfang an rein lokale KI will, sollte andere Werkzeuge ansehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Home-Gallery-Website](https://home-gallery.org/) — Überblick, Plattformen und Links zur Dokumentation, gelesen am 22. Dezember 2026.',
          '[Home-Gallery-Dokumentation](https://home-gallery.org/docs/index.html) — Dokumentationsübersicht, gelesen am 22. Dezember 2026; sie nennt Linux/Debian als am besten getestete Plattform und Mac und Windows als kaum getestet.',
          '[Home-Gallery-README](https://github.com/xemle/home-gallery/blob/master/README.md) — Motivation, Schnellstart, Grenzen sowie die Abschnitte zu externen Diensten und Datenschutz, gelesen am 22. Dezember 2026.',
          '[Home-Gallery-FAQ](https://home-gallery.org/docs/faq/index.html) — Authentifizierung, Backups, öffentliche API, Speicher und Abschalten der KI-Funktionen, gelesen am 22. Dezember 2026.',
          '[Dokumentation des API-Servers](https://home-gallery.org/docs/api-server/index.html) — öffentliche API und lokale Docker-Einrichtung, gelesen am 22. Dezember 2026.',
          '[README des API-Servers](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — Modelle und Backends, gelesen am 22. Dezember 2026.',
          '[Konfigurationsdokumentation](https://home-gallery.org/docs/configuration/index.html) — Server-, Authentifizierungs-, Extraktor- und Datenbank-Einstellungen, gelesen am 22. Dezember 2026.',
          '[Binär-Installationsanleitung](https://home-gallery.org/docs/install/binary.html) — Plattformen, erster Start und Upgrade-Hinweise, gelesen am 22. Dezember 2026.',
          '[Docker-Compose-Installationsanleitung](https://home-gallery.org/docs/install/docker-compose.html) — Galerie und API-Server nebeneinander, gelesen am 22. Dezember 2026.',
          '[Changelog](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — Release-Daten und Änderungen von v1.19.0 bis v1.22.0, gelesen am 22. Dezember 2026.',
          '[Home-Gallery auf GitHub](https://github.com/xemle/home-gallery/tags) — Tags, Lizenz und Commit-Aktivität, gelesen am 22. Dezember 2026.',
          '[Synology Photos](https://www.synology.com/de-de/dsm/feature/photos) — die Foto-App des NAS-Herstellers, laut Synology-Seite, gelesen am 22. Dezember 2026.',
          '[Home-Gallery auf einem Synology-NAS (Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — eine Docker-Anleitung eines Dritten, für v1.19.0 geschrieben, von PromptQuorum nicht getestet, gelesen am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Immich-Rezension](/de/power-local-llm/immich-review) — eine selbst gehostete Fotobibliothek mit Handy-Apps und intelligenter Suche auf dem Server.',
          '[PhotoPrism-Rezension](/de/power-local-llm/photoprism-review) — eine weitere selbst gehostete Fotobibliothek mit eingebauten KI-Labels.',
          '[Facet-Rezension](/de/power-local-llm/facet-review) — lokale Foto-Bewertung, Aussortieren und eine Galerie mit Gesichtsgruppen.',
          '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
          '[Photoview-Rezension](/de/power-local-llm/photoview-review) — eine ordnerbasierte, selbst gehostete Galerie mit Gesichtserkennung im Server.',
          '[LibrePhotos-Rezension](/de/power-local-llm/librephotos-review) — ein MIT-lizenzierter, selbst gehosteter Fotomanager, dessen KI-Modelle auf Ihrem eigenen Rechner oder Server laufen.',
          '[Ente-Photos-Rezension](/de/power-local-llm/ente-photos-review) — Ende-zu-Ende-verschlüsselte Fotospeicherung mit maschinellem Lernen auf dem Gerät.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-es.webp',
    title: 'Análisis de Home-Gallery: galería de fotos autoalojada con búsqueda por IA',
    seoTitle: 'Home-Gallery: galería de fotos autoalojada con búsqueda IA',
    intro:
      'Home-Gallery es una galería web gratuita con licencia MIT que alojas tú mismo para explorar, etiquetar y buscar grandes colecciones de fotos y vídeos. Sus funciones de IA (búsqueda de imágenes similares, detección de objetos y reconocimiento facial) las realiza un servidor de API, y según el README, por defecto es la API pública del proyecto. Este análisis se basa en el sitio web, el README, la documentación, las preguntas frecuentes, el registro de cambios y las etiquetas del proyecto, leídos el 22 de diciembre de 2026.',
    metaDescription:
      'Análisis de Home-Gallery: galería autoalojada de fotos y vídeos, gratis y MIT, con etiquetas y búsqueda por IA. Instalación con binario o Docker.',
    twitterDescription:
      'Análisis de Home-Gallery: una galería web autoalojada de fotos y vídeos. Instalación con binario o Docker, funciones de IA que llaman por defecto a una API pública, cómo alojar esa API y lo que PromptQuorum no pudo verificar.',
    audience:
      'Personas que se autoalojan y tienen un gran archivo local de fotos y vídeos y quieren saber cuánto cuesta la instalación, qué paso de IA sale del equipo por defecto, cómo mantenerlo local y qué no confirman las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análisis de Home-Gallery',
    targetKeywords: [
      'análisis home-gallery',
      'galería de fotos autoalojada',
      'galería de fotos autoalojada reconocimiento facial',
      'home gallery xemle github',
      'galería de fotos privada nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery (última etiqueta v1.22.0, 7 de noviembre de 2026) es una galería web gratuita con licencia MIT, alojada por ti, para carpetas grandes de fotos y vídeos, con etiquetas y búsqueda con IA.** Se ejecuta con un binario desde la terminal o con Docker, sin instalador.',
    quickAnswerTop: {
      es: {
        question: '¿Las funciones de IA de Home-Gallery se ejecutan por defecto en tu propio equipo?',
        answer:
          'No. Según su README, la búsqueda de imágenes similares, la detección de objetos y el reconocimiento facial envían imágenes de vista previa a la API pública del proyecto en api.home-gallery.org, salvo que alojes tú mismo el servidor de API. El proyecto afirma que no se conservan imágenes ni datos privados; PromptQuorum no pudo verificarlo.',
        bullets: [
          'Las tres funciones de IA son la búsqueda de imágenes similares, la detección de objetos y el reconocimiento facial.',
          'Cada una se puede desactivar en el archivo de configuración.',
          'La geocodificación inversa consulta el servicio Nominatim de OpenStreetMap y envía solo coordenadas.',
          'La imagen del servidor de API que puedes alojar admite amd64 y arm64.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Home-Gallery?', anchor: 'what-is-home-gallery' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones principales', anchor: 'key-features' },
      { label: 'Flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que PromptQuorum no pudo verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery es una galería web autoalojada que sirve tus propias carpetas de fotos y vídeos a un navegador, con etiquetado y descubrimiento por IA de imágenes similares, objetos y caras.',
          },
          {
            type: 'plain-terms',
            text:
              'Arrancas un pequeño servidor en un ordenador o NAS, le indicas tus carpetas de medios y las exploras, etiquetas y buscas desde cualquier dispositivo de tu red.',
          },
        ],
        items: [
          'Mantenimiento: la última etiqueta es v1.22.0, compilada el 7 de noviembre de 2026, y el último push al repositorio fue el mismo día, por lo que no se aplica ningún aviso de proyecto abandonado. El repositorio no tiene GitHub Releases.',
          'Responsable: el README lo describe como un proyecto personal de tiempo libre y sin garantía alguna; el archivo LICENSE nombra a Sebastian Felis como titular de los derechos.',
          'Instalación: descarga un binario para Linux, macOS o Windows (x64) o usa Docker; hace falta una terminal.',
          'Coste: gratuito; no se encontró ningún plan de pago.',
          'Escala: el README dice que toda la base de datos de medios se carga en el navegador; las cifras de tamaño están en Funciones principales.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Este análisis se basa en el sitio web, el README, la documentación, las preguntas frecuentes, el registro de cambios, el README del servidor de API y las etiquetas del proyecto, leídos el 22 de diciembre de 2026. PromptQuorum no ha instalado Home-Gallery, así que no se evalúan la velocidad, la calidad de la búsqueda ni la precisión del reconocimiento facial.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: '¿Qué es Home-Gallery?',
        content: [
          '**Home-Gallery es una galería autoalojada para fotos y vídeos que permanecen en tus propias carpetas.** Según el README, quien lo creó guarda sus medios en un NAS en casa, quiere la galería cerca de esa fuente y comprobó que los servicios en la nube no cubrían sus preocupaciones de privacidad.',
          'Va dirigido, según el README, a usuarios con conocimientos informáticos que resuelven sus propios problemas, y fija como objetivo de diseño un solo usuario al que se sirven todos los archivos. Un pequeño servidor web lee tus carpetas de medios y lo usas desde el navegador o como aplicación web instalable.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Home-Gallery se distribuye como un binario de línea de comandos ya compilado para Linux, macOS y Windows (compilaciones x64) o como imagen de Docker; no hay instalador con doble clic ni ficha en una tienda de aplicaciones.**',
        ],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
          {
            Opción: 'Binario para Linux',
            'Cómo conseguirlo': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64), luego permiso de ejecución',
          },
          {
            Opción: 'Binario para macOS',
            'Cómo conseguirlo': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (compilación x64)',
          },
          {
            Opción: 'Binario para Windows',
            'Cómo conseguirlo': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            Opción: 'Docker',
            'Cómo conseguirlo': '[xemle/home-gallery en Docker Hub](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            Opción: 'Documentación',
            'Cómo conseguirlo': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[home-gallery.org](https://home-gallery.org/) (con galería de demostración)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            Opción: 'Todas las compilaciones',
            'Cómo conseguirlo': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) (todas las versiones)',
          },
        ],
        note:
          'Versión analizada: v1.22.0, fechada el 7 de noviembre de 2026 en el índice de descargas, en el registro de cambios y en la etiqueta de git; el repositorio no tiene GitHub Releases. Los binarios son compilaciones x64 y la imagen de Docker admite amd64 y arm64. La instalación requiere una terminal. Según la guía de instalación del binario, el primer arranque es lento y el software de seguridad de macOS o Windows puede bloquear la app hasta que se permita. Existe una guía de terceros para ejecutarlo en un NAS Synology con Docker (escrita para v1.19.0, según su página); PromptQuorum no la ha probado. No se encontró una página de política de privacidad propia en el sitio del proyecto ni en la documentación leída; las declaraciones sobre privacidad están en el README, en las preguntas frecuentes y en las páginas del servidor de API. La [guía de instalación](https://home-gallery.org/docs/install/index.html) cubre Compose, y el índice de descargas también lista compilaciones inestables.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Estos pasos siguen el README y la documentación del proyecto; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Descarga el binario o la imagen',
            whyItMatters: 'Descarga la compilación para tu sistema desde el índice de descargas y dale permiso de ejecución en Linux o macOS, o usa el inicio rápido con Docker del README.',
          },
          {
            title: 'Inicializa la configuración con tu carpeta de fotos',
            whyItMatters: 'El comando init recibe una o varias carpetas de medios y escribe gallery.config.yml en el directorio actual.',
          },
          {
            title: 'Inicia el servidor y abre la galería',
            whyItMatters: 'Ejecuta el comando del servidor y abre localhost:3000 en un navegador; tus medios se importan mientras la página está abierta.',
          },
          {
            title: 'Decide dónde se ejecuta el paso de IA',
            whyItMatters: 'Mantén la API pública por defecto, apunta la galería a tu propio servidor de API o desactiva las funciones de IA en la configuración.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones principales',
        content: [
          '**Todo lo siguiente procede del sitio web, el README o la documentación del proyecto; PromptQuorum no ha probado nada.**',
        ],
        items: [
          '**Explorar.** Una galería web para fotos y vídeos que se describe como apta para móviles y que el sitio web lista como instalable (PWA).',
          '**Etiquetar.** Etiquetado de una sola imagen y de varias a la vez.',
          '**Descubrir.** Búsqueda de imágenes similares que encuentra puestas de sol, comida o edificios sin etiquetas manuales, además de detección de objetos, detección de caras y búsqueda de caras parecidas.',
          '**Combinar fuentes.** Varias carpetas de medios, como un disco duro, archivos de cámara y archivos del móvil, se sirven en una sola galería.',
          '**Archivos y fuentes.** Según las preguntas frecuentes, las imágenes RAW se gestionan con un archivo JPG auxiliar o con la vista previa incrustada en el archivo (leída con exiftool). El README también menciona la transcodificación de vídeo, la exportación de archivos XMP auxiliares, una exportación de galería estática, fuentes de solo lectura y sin conexión, y la detección de duplicados por contenido.',
          '**Ajustes de recursos.** Según la página de configuración, database.maxMemory es de 2048 MB por defecto y se recomiendan 4096 MB a partir de 50.000 imágenes. Las preguntas frecuentes dan como regla general un 20 % del tamaño original para la carpeta de almacenamiento con las vistas previas, y dicen que la primera importación puede tardar de horas a días con imágenes y de días a semanas con vídeos.',
        ],
        note:
          'El README dice que la base de datos completa se carga en el navegador: unos 100.000 archivos de medios ocupan aproximadamente 100 MB de JSON sin comprimir y 12 MB comprimidos, y un usuario informó de una instalación correcta con más de 400.000 archivos.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Por defecto, la búsqueda de imágenes similares, la detección de objetos y el reconocimiento facial usan la API pública del proyecto en api.home-gallery.org, y según el README todas las imágenes de vista previa se envían allí.** El README añade que no se conservan imágenes ni datos privados; es una declaración del proyecto que PromptQuorum no pudo comprobar. También dice que esta API pública admite dispositivos de poca potencia como la Raspberry Pi.',
          'El servidor de API puede ejecutarse en local como imagen de Docker xemle/home-gallery-api-server, y la configuración de la galería puede apuntar a él o desactivar cada función de IA. Por eso Home-Gallery es híbrido de fábrica y solo es local cuando alojas tú el servidor de API. Según el README del servidor de API, los modelos son MobileNet v1 para la similitud, Coco SSD para la detección de objetos y face-api.js para la detección de rostros, todos sobre TensorFlow.js; su ejemplo de salida facial incluye un recuadro del rostro con valores de edad, género y expresión. No se comprobó qué guarda Home-Gallery de esa salida. Para la geocodificación inversa, la galería consulta el servicio Nominatim de OpenStreetMap y, según el README, solo envía coordenadas geográficas. Las preguntas frecuentes describen la misma transferencia como todas las vistas previas de baja resolución.',
          'Acceso: según las preguntas frecuentes, la galería sirve las imágenes por defecto sin autenticación de usuarios, y la única autenticación integrada es HTTP Basic Auth, que las preguntas frecuentes califican de insegura sin HTTPS. La página de configuración documenta como dirección de escucha por defecto 0.0.0.0 en el puerto 3000, de modo que, salvo que se configuren usuarios o un proxy inverso, cualquier cosa que alcance ese puerto puede abrir la galería (lectura de PromptQuorum de la documentación). El registro de cambios de 1.22.0 añade la opción server.trustProxy, con la confianza en proxies desactivada por defecto, y el de 1.21.0 enumera una corrección de acceso arbitrario a archivos mediante la API de fuentes; PromptQuorum no evaluó ninguna de las dos.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Son declaraciones del proyecto y la lectura que PromptQuorum hace de su documentación. No se inspeccionó el tráfico de red ni se auditó el código fuente. Las fotos de personas identificables pueden ser datos personales según la normativa de protección de datos; esta página no es asesoramiento jurídico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes se autoalojan con un NAS o servidor doméstico** y quieren servir sus carpetas de fotos y vídeos existentes en un navegador sin una cuenta en la nube.',
          '**Dueños de archivos muy grandes** que quieren buscarlo todo en una sola galería y aceptan que todo el índice se cargue en el navegador.',
          '**Usuarios atentos a la privacidad que manejan Docker** y están dispuestos a alojar ellos mismos el servidor de API.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que PromptQuorum no pudo verificar',
        items: [
          '**Calidad de la IA y velocidad.** El README del servidor de API nombra los modelos (MobileNet v1, Coco SSD y face-api.js), pero no se probaron la relevancia de la búsqueda, la precisión del reconocimiento facial ni la velocidad.',
          '**Requisitos de hardware.** La documentación no indica una RAM ni una CPU mínimas para la galería. Sí da un ajuste de memoria de la base de datos (2048 MB por defecto), y según el README del servidor de API su backend más rápido, node, necesita una CPU con instrucciones AVX; wasm (por defecto) y cpu son los otros backends. No se probó si un dispositivo concreto es lo bastante rápido.',
          '**Funcionamiento totalmente local.** No se probó el uso con un servidor de API autoalojado y sin internet.',
          '**Apple Silicon.** Solo se lista una compilación x64 para macOS; no se indica si funciona en los Mac más recientes.',
          '**Ritmo de versiones y soporte.** El registro de cambios fecha las versiones el 5 de enero de 2025, el 14 de agosto de 2025, el 1 de marzo de 2026 y el 7 de noviembre de 2026, y el README lo describe como un proyecto privado de tiempo libre sin ninguna garantía. No se evaluaron los tiempos de respuesta en los issues.',
          '**Pasos de instalación.** Los pasos proceden de la documentación y PromptQuorum no los ejecutó.',
          '**Pruebas por plataforma.** La documentación dice que la plataforma más probada es Linux/Debian y que Mac y Windows apenas se han probado.',
          '**Copias de seguridad y sincronización móvil.** Según las preguntas frecuentes, Home-Gallery no ofrece sincronización de archivos desde dispositivos móviles ni copia de seguridad de tus imágenes. No se probó restaurar desde los archivos de copia que menciona (events.db más las carpetas de configuración y almacenamiento).',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        content: [
          'El directorio incluye otras cuatro herramientas de bibliotecas de fotos analizadas en el mismo segmento.',
          'Los fabricantes de NAS incluyen sus propias apps de fotos. La página de Synology Photos, leída el 22 de diciembre de 2026, dice que la app funciona en un NAS Synology, no tiene nivel premium, crea álbumes automáticos a partir del reconocimiento de rostros y objetos, la geolocalización y las etiquetas, y admite RAW: [Synology Photos](https://www.synology.com/es-es/dsm/feature/photos).',
        ],
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Immich](/es/power-local-llm/immich-review)',
            Plataformas: 'Servidor (Docker), iOS, Android, navegador',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Apps con copia de seguridad del móvil y búsqueda inteligente en el servidor; de Home-Gallery no se encontró una app nativa, solo una aplicación web',
          },
          {
            App: '[PhotoPrism](/es/power-local-llm/photoprism-review)',
            Plataformas: 'Servidor (Docker), navegador',
            'Precio / licencia': 'Community gratis / AGPL-3.0',
            'Diferencia clave': 'La IA integrada para etiquetas y caras se ejecuta en tu servidor según su análisis, mientras que Home-Gallery delega ese paso en un servidor de API',
          },
          {
            App: '[Facet](/es/power-local-llm/facet-review)',
            Plataformas: 'Docker o script, navegador',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Puntúa y selecciona fotos en tu propio equipo; Home-Gallery se centra en explorar, etiquetar y descubrir',
          },
          {
            App: '[Photoview](/es/power-local-llm/photoview-review)',
            Plataformas: 'Servidor (Docker), navegador',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Galería basada en carpetas; según su análisis, el reconocimiento facial se ejecuta dentro del proceso del servidor, mientras que Home-Gallery delega ese paso en un servidor de API',
          },
        ],
        note: 'Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cómo mantengo el paso de IA en mi propio equipo?',
            a:
              'Ejecuta la imagen de Docker xemle/home-gallery-api-server (amd64 y arm64) e indica su dirección en extractor.apiServer.url de gallery.config.yml; la documentación muestra el puerto 3001 como ejemplo. También puedes desactivar funciones con extractor.apiServer.disable, que admite similarDetection, objectDetection y faceDetection. Según las preguntas frecuentes, ese ajuste funciona en una instalación nueva; en una instalación existente hay que desactivar los mapeadores de similitud, objetos y rostros y reconstruir la base de datos.',
          },
          {
            q: '¿Puedo usar Home-Gallery desde el móvil?',
            a:
              'El README menciona como objetivo ver tus propios medios desde un móvil, y el sitio web lista una PWA. No se encontró ninguna app nativa para móvil.',
          },
          {
            q: '¿Admite varios usuarios?',
            a:
              'El README fija un solo usuario como objetivo, mientras que la página de configuración describe usuarios, reglas de acceso y filtros por usuario. PromptQuorum no probó configuraciones con varios usuarios.',
          },
          {
            q: '¿Cómo lo actualizo?',
            a:
              'La guía del binario indica detener el servidor, sustituir el binario y ejecutar el comando de importación antes de volver a iniciar el servidor.',
          },
          {
            q: '¿Hay un inicio de sesión por defecto?',
            a:
              'No. Según las preguntas frecuentes, la galería sirve las imágenes por defecto sin autenticación de usuarios. La opción integrada es HTTP Basic Auth, que las preguntas frecuentes califican de insegura sin HTTPS; su advertencia se aplica si la galería es accesible fuera de tu red doméstica. PromptQuorum no probó los ajustes de autenticación.',
          },
          {
            q: '¿Cuánto tarda la primera importación y cuánto espacio necesita?',
            a:
              'Según las preguntas frecuentes, la primera importación puede tardar de horas a días con imágenes y de días a semanas con vídeos, y la carpeta de almacenamiento con las vistas previas necesita, como regla general, un 20 % del tamaño original. La página de configuración indica database.maxMemory en 2048 MB por defecto y recomienda 4096 MB a partir de 50.000 imágenes. Estas cifras proceden de la documentación; PromptQuorum no las midió.',
          },
          {
            q: '¿Sincroniza las fotos del móvil o hace copias de seguridad?',
            a:
              'No. Según las preguntas frecuentes, Home-Gallery no ofrece sincronización de archivos desde dispositivos móviles ni copia de seguridad de tus imágenes; para sincronizar recomiendan SyncThing y para las copias, herramientas como BorgBackup o Restic. Indican respaldar events.db (tus eventos de etiquetas manuales) junto con las carpetas de configuración y almacenamiento; todo lo demás se puede recrear. PromptQuorum no probó la restauración.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Home-Gallery es una forma gratuita y con licencia MIT de servir un gran archivo de fotos y vídeos desde tu propio servidor, con etiquetas y descubrimiento con IA. En contra, la instalación requiere una terminal, las funciones de IA envían imágenes de vista previa a la API pública del proyecto salvo que alojes el servidor de API, la galería no tiene inicio de sesión por defecto (según las preguntas frecuentes) y aquí no se pudo verificar nada sobre la calidad de la IA. Las versiones son poco frecuentes pero recientes: la última etiqueta, v1.22.0, está fechada el 7 de noviembre de 2026. Encaja con quienes alojan sus propios servicios y se manejan con Docker o la línea de comandos; quien quiera una app de doble clic, copia de seguridad del móvil o IA totalmente local desde el principio debería mirar otras herramientas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Home-Gallery](https://home-gallery.org/) — resumen, plataformas y enlaces a la documentación, leído el 22 de diciembre de 2026.',
          '[Documentación de Home-Gallery](https://home-gallery.org/docs/index.html) — índice de la documentación, leído el 22 de diciembre de 2026; indica que Linux/Debian es la plataforma más probada y que Mac y Windows apenas se han probado.',
          '[README de Home-Gallery](https://github.com/xemle/home-gallery/blob/master/README.md) — motivación, inicio rápido, límites y las secciones de servicios externos y privacidad, leído el 22 de diciembre de 2026.',
          '[Preguntas frecuentes de Home-Gallery](https://home-gallery.org/docs/faq/index.html) — autenticación, copias de seguridad, API pública, almacenamiento y desactivación de la IA, leído el 22 de diciembre de 2026.',
          '[Documentación del servidor de API](https://home-gallery.org/docs/api-server/index.html) — la API pública y la configuración local con Docker, leído el 22 de diciembre de 2026.',
          '[README del servidor de API](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — modelos y backends, leído el 22 de diciembre de 2026.',
          '[Documentación de configuración](https://home-gallery.org/docs/configuration/index.html) — ajustes del servidor, la autenticación, el extractor y la base de datos, leído el 22 de diciembre de 2026.',
          '[Guía de instalación del binario](https://home-gallery.org/docs/install/binary.html) — plataformas, primer arranque y notas de actualización, leído el 22 de diciembre de 2026.',
          '[Guía de instalación con Docker Compose](https://home-gallery.org/docs/install/docker-compose.html) — galería y servidor de API juntos, leído el 22 de diciembre de 2026.',
          '[Registro de cambios](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — fechas y cambios de v1.19.0 a v1.22.0, leído el 22 de diciembre de 2026.',
          '[Home-Gallery en GitHub](https://github.com/xemle/home-gallery/tags) — etiquetas, licencia y actividad de commits, leído el 22 de diciembre de 2026.',
          '[Synology Photos](https://www.synology.com/es-es/dsm/feature/photos) — la app de fotos del fabricante de NAS, según la página de Synology, leído el 22 de diciembre de 2026.',
          '[Home-Gallery en un NAS Synology (Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — una guía de Docker de terceros, escrita para v1.19.0, no probada por PromptQuorum, leída el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Immich](/es/power-local-llm/immich-review) — una biblioteca de fotos autoalojada con apps para el móvil y búsqueda inteligente en el servidor.',
          '[Análisis de PhotoPrism](/es/power-local-llm/photoprism-review) — otra biblioteca de fotos autoalojada con etiquetas de IA integradas.',
          '[Análisis de Facet](/es/power-local-llm/facet-review) — puntuación y selección local de fotos y una galería con agrupación de caras.',
          '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA locales.',
          '[Análisis de Photoview](/es/power-local-llm/photoview-review) — una galería autoalojada basada en carpetas, con reconocimiento facial dentro del servidor.',
          '[Análisis de LibrePhotos](/es/power-local-llm/librephotos-review) — un gestor de fotos autoalojado con licencia MIT cuyos modelos de IA se ejecutan en tu propio equipo o servidor.',
          '[Análisis de Ente Photos](/es/power-local-llm/ente-photos-review) — almacenamiento de fotos con cifrado de extremo a extremo y aprendizaje automático en el dispositivo.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-fr.webp',
    title: 'Avis sur Home-Gallery : galerie photo auto-hébergée avec recherche par IA',
    seoTitle: 'Home-Gallery : galerie photo auto-hébergée et recherche IA',
    intro:
      'Home-Gallery est une galerie web gratuite sous licence MIT que vous hébergez vous-même pour parcourir, étiqueter et rechercher de grandes collections de photos et de vidéos. Ses fonctions d’IA (recherche d’images similaires, détection d’objets et reconnaissance faciale) sont assurées par un serveur d’API, et d’après le README, c’est par défaut l’API publique du projet. Cet avis s’appuie sur le site web, le README, la documentation, la FAQ, le journal des modifications et les tags du projet, lus le 22 décembre 2026.',
    metaDescription:
      'Avis sur Home-Gallery : galerie photo et vidéo auto-hébergée, gratuite et MIT, avec étiquettes et recherche par IA. Installation par binaire ou Docker.',
    twitterDescription:
      'Avis sur Home-Gallery : une galerie web auto-hébergée de photos et de vidéos. Installation par binaire ou Docker, fonctions d’IA qui appellent par défaut une API publique, comment héberger cette API et ce que PromptQuorum n’a pas pu vérifier.',
    audience:
      'Auto-hébergeurs disposant d’une grande archive locale de photos et de vidéos, qui veulent savoir quel effort l’installation demande, quelle étape d’IA quitte la machine par défaut, comment tout garder en local et ce que les sources ne confirment pas.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis sur Home-Gallery',
    targetKeywords: [
      'avis home-gallery',
      'galerie photo auto-hébergée',
      'galerie photo auto-hébergée reconnaissance faciale',
      'home gallery xemle github',
      'galerie photo privée nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery (dernier tag v1.22.0, 7 novembre 2026) est une galerie web gratuite sous licence MIT, à héberger soi-même, pour de gros dossiers de photos et de vidéos, avec étiquettes et recherche d’images par IA.** Elle fonctionne avec un binaire lancé depuis un terminal ou Docker, sans installeur.',
    quickAnswerTop: {
      fr: {
        question: 'Les fonctions d’IA de Home-Gallery s’exécutent-elles par défaut sur votre propre machine ?',
        answer:
          'Non. Selon son README, la recherche d’images similaires, la détection d’objets et la reconnaissance des visages envoient des aperçus à l’API publique du projet, api.home-gallery.org, sauf si vous hébergez vous-même le serveur d’API. Le projet affirme qu’aucune image ni donnée privée n’est conservée ; PromptQuorum n’a pas pu le vérifier.',
        bullets: [
          'Les trois fonctions d’IA sont la recherche d’images similaires, la détection d’objets et la reconnaissance des visages.',
          'Chacune peut être désactivée dans le fichier de configuration.',
          'Le géocodage inverse interroge le service Nominatim d’OpenStreetMap et n’envoie que des coordonnées.',
          'L’image du serveur d’API que vous pouvez héberger prend en charge amd64 et arm64.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce que Home-Gallery ?', anchor: 'what-is-home-gallery' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions principales', anchor: 'key-features' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'À qui il s’adresse', anchor: 'who-should-use' },
      { label: 'Ce que PromptQuorum n’a pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery est une galerie web auto-hébergée qui sert vos propres dossiers de photos et de vidéos dans un navigateur, avec étiquetage et découverte par IA d’images similaires, d’objets et de visages.',
          },
          {
            type: 'plain-terms',
            text:
              'Vous lancez un petit serveur sur un ordinateur ou un NAS, vous lui indiquez vos dossiers de médias, puis vous les parcourez, les étiquetez et les recherchez depuis n’importe quel appareil de votre réseau.',
          },
        ],
        items: [
          'Maintenance : le dernier tag est v1.22.0, compilé le 7 novembre 2026, et le dernier push sur le dépôt date du même jour, donc aucun avertissement de projet à l’abandon ne s’applique. Le dépôt n’a pas de GitHub Releases.',
          'Éditeur : le README le décrit comme un projet personnel mené sur le temps libre, sans aucune garantie ; le fichier LICENSE désigne Sebastian Felis comme titulaire des droits.',
          'Installation : télécharger un binaire pour Linux, macOS ou Windows (x64) ou utiliser Docker ; un terminal est nécessaire.',
          'Coût : gratuit ; aucune offre payante n’a été trouvée.',
          'Échelle : le README indique que toute la base de données des médias est chargée dans le navigateur ; les chiffres de taille figurent sous Fonctions principales.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Cet avis s’appuie sur le site web, le README, la documentation, la FAQ, le journal des modifications, le README du serveur d’API et les tags du projet, lus le 22 décembre 2026. PromptQuorum n’a pas installé Home-Gallery : la vitesse, la qualité de la recherche et la précision de la reconnaissance faciale ne sont donc pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'Qu’est-ce que Home-Gallery ?',
        content: [
          '**Home-Gallery est une galerie auto-hébergée pour des photos et des vidéos qui restent dans vos propres dossiers.** Le README explique que son auteur conserve ses médias sur un NAS à la maison, veut la galerie au plus près de cette source et a constaté que les services cloud ne répondaient pas à ses préoccupations de confidentialité.',
          'Elle s’adresse, selon le README, à des utilisateurs à l’aise avec l’informatique qui résolvent eux-mêmes leurs problèmes, et elle retient comme objectif de conception un seul utilisateur à qui tous les fichiers sont servis. Un petit serveur web lit vos dossiers de médias, et vous l’utilisez dans un navigateur ou comme application web installable.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Home-Gallery est livré sous forme de binaire en ligne de commande précompilé pour Linux, macOS et Windows (versions x64) ou d’image Docker ; il n’existe ni installateur à double-clic ni fiche sur une boutique d’applications.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Binaire Linux',
            'Comment l’obtenir': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64), puis le rendre exécutable',
          },
          {
            Option: 'Binaire macOS',
            'Comment l’obtenir': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (version x64)',
          },
          {
            Option: 'Binaire Windows',
            'Comment l’obtenir': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '[xemle/home-gallery sur Docker Hub](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[home-gallery.org](https://home-gallery.org/) (une galerie de démonstration y est liée)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            Option: 'Toutes les versions',
            'Comment l’obtenir': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) (toutes les versions)',
          },
        ],
        note:
          'Version examinée : v1.22.0, datée du 7 novembre 2026 dans l’index de téléchargement, le journal des modifications et le tag git ; le dépôt n’a pas de GitHub Releases. Les binaires sont des builds x64, et l’image Docker prend en charge amd64 et arm64. L’installation nécessite un terminal. D’après le guide d’installation du binaire, le premier démarrage est lent, et un logiciel de sécurité sous macOS ou Windows peut bloquer l’application jusqu’à ce que vous l’autorisiez. Un guide tiers explique comment l’exécuter sur un NAS Synology avec Docker (écrit pour la v1.19.0, d’après sa page) ; PromptQuorum ne l’a pas testé. Aucune page de politique de confidentialité distincte n’a été trouvée sur le site du projet ni dans la documentation lue ; les déclarations relatives à la confidentialité figurent dans le README, la FAQ et les pages du serveur d’API. Le [guide d’installation](https://home-gallery.org/docs/install/index.html) couvre Compose, et l’index de téléchargement liste aussi les builds instables.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Ces étapes suivent le README et la documentation du projet ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Télécharger le binaire ou récupérer l’image',
            whyItMatters: 'Téléchargez la version adaptée à votre système depuis l’index de téléchargement et rendez-la exécutable sous Linux ou macOS, ou suivez le démarrage rapide Docker du README.',
          },
          {
            title: 'Initialiser la configuration avec votre dossier de photos',
            whyItMatters: 'La commande init prend un ou plusieurs dossiers de médias et écrit gallery.config.yml dans le répertoire courant.',
          },
          {
            title: 'Démarrer le serveur et ouvrir la galerie',
            whyItMatters: 'Lancez la commande du serveur et ouvrez localhost:3000 dans un navigateur ; vos médias s’importent tant que la page reste ouverte.',
          },
          {
            title: 'Choisir où s’exécute l’étape d’IA',
            whyItMatters: 'Gardez l’API publique par défaut, pointez la galerie vers votre propre serveur d’API ou désactivez les fonctions d’IA dans la configuration.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions principales',
        content: [
          '**Tout ce qui suit provient du site web, du README ou de la documentation du projet ; PromptQuorum n’a rien testé.**',
        ],
        items: [
          '**Parcourir.** Une galerie web pour photos et vidéos, décrite comme adaptée au mobile et listée sur le site web comme installable (PWA).',
          '**Étiqueter.** Étiquetage d’une seule image ou de plusieurs images à la fois.',
          '**Découvrir.** Recherche d’images similaires qui retrouve des couchers de soleil, de la nourriture ou des bâtiments sans étiquettes manuelles, ainsi que détection d’objets, détection des visages et recherche de visages similaires.',
          '**Combiner des sources.** Plusieurs dossiers de médias, par exemple un disque dur, des fichiers d’appareil photo et de téléphone, sont servis dans une même galerie.',
          '**Fichiers et sources.** D’après la FAQ, les images RAW sont gérées via un fichier JPG annexe ou l’aperçu intégré au fichier (lu avec exiftool). Le README mentionne aussi le transcodage vidéo, l’export de fichiers annexes XMP, un export de galerie statique, des sources en lecture seule et hors ligne, ainsi que la détection de doublons d’après le contenu.',
          '**Paramètres de ressources.** D’après la page de configuration, database.maxMemory vaut 2048 Mo par défaut, et 4096 Mo sont recommandés au-delà de 50 000 images. La FAQ donne comme règle empirique environ 20 % de la taille d’origine pour le dossier de stockage contenant les aperçus, et indique que la première importation peut prendre de quelques heures à quelques jours pour les images et de quelques jours à quelques semaines pour les vidéos.',
        ],
        note:
          'Le README indique que la base de données complète est chargée dans le navigateur : environ 100 000 fichiers de médias représentent à peu près 100 Mo de JSON brut et 12 Mo compressés, et un utilisateur a signalé une installation réussie avec plus de 400 000 fichiers.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Par défaut, la recherche d’images similaires, la détection d’objets et la reconnaissance des visages utilisent l’API publique du projet, api.home-gallery.org, et d’après le README tous les aperçus y sont envoyés.** Le README ajoute qu’aucune image ni donnée privée n’est conservée ; c’est une déclaration du projet que PromptQuorum n’a pas pu vérifier. Il précise aussi que cette API publique prend en charge des appareils peu puissants comme le Raspberry Pi.',
          'Le serveur d’API peut à la place s’exécuter en local, sous la forme de l’image Docker xemle/home-gallery-api-server, et la configuration de la galerie peut le désigner ou désactiver chaque fonction d’IA. Home-Gallery est donc hybride dès l’installation et ne devient local que si vous hébergez le serveur d’API. D’après le README du serveur d’API, les modèles sont MobileNet v1 pour la similarité, Coco SSD pour la détection d’objets et face-api.js pour la détection de visages, tous sur TensorFlow.js ; son exemple de sortie faciale comprend un cadre de visage avec des valeurs d’âge, de genre et d’expression. Ce que Home-Gallery conserve de cette sortie n’a pas été vérifié. Pour le géocodage inverse, la galerie interroge le service Nominatim d’OpenStreetMap et, d’après le README, n’envoie que des coordonnées géographiques. La FAQ décrit le même transfert comme l’envoi de tous les aperçus en basse résolution.',
          'Accès : d’après la FAQ, la galerie sert les images par défaut sans aucune authentification d’utilisateur, et la seule authentification intégrée est HTTP Basic Auth, que la FAQ juge peu sûre sans HTTPS. La page de configuration documente comme adresse d’écoute par défaut 0.0.0.0 sur le port 3000 ; sauf si vous configurez des utilisateurs ou un proxy inverse, tout ce qui atteint ce port peut donc ouvrir la galerie (lecture de la documentation par PromptQuorum). Le journal des modifications de la 1.22.0 ajoute l’option server.trustProxy, avec la confiance dans les proxys désactivée par défaut, et celui de la 1.21.0 mentionne un correctif pour un accès arbitraire aux fichiers via l’API de sources ; PromptQuorum n’a évalué ni l’un ni l’autre.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Ce sont des déclarations du projet et la lecture que PromptQuorum fait de sa documentation. Le trafic réseau n’a pas été inspecté et le code source n’a pas été audité. Les photos de personnes identifiables peuvent constituer des données personnelles au regard du droit de la protection des données ; cette page ne constitue pas un conseil juridique.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les auto-hébergeurs disposant d’un NAS ou d’un serveur domestique** qui veulent servir leurs dossiers de photos et de vidéos existants dans un navigateur, sans compte cloud.',
          '**Les propriétaires d’archives très volumineuses** qui veulent tout rechercher dans une seule galerie et acceptent que l’index entier soit chargé dans le navigateur.',
          '**Les utilisateurs soucieux de confidentialité qui maîtrisent Docker** et sont prêts à héberger eux-mêmes le serveur d’API.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que PromptQuorum n’a pas pu vérifier',
        items: [
          '**Qualité de l’IA et vitesse.** Le README du serveur d’API nomme les modèles (MobileNet v1, Coco SSD et face-api.js), mais la pertinence de la recherche, la précision de la reconnaissance faciale et la vitesse n’ont pas été testées.',
          '**Besoins matériels.** La documentation n’indique ni RAM ni CPU minimum pour la galerie. Elle donne un réglage de mémoire pour la base de données (2048 Mo par défaut), et d’après le README du serveur d’API, son backend le plus rapide, node, exige un CPU avec instructions AVX ; wasm (par défaut) et cpu sont les autres backends. Savoir si un appareil donné est assez rapide n’a pas été testé.',
          '**Fonctionnement entièrement local.** L’utilisation avec un serveur d’API auto-hébergé et sans internet n’a pas été testée.',
          '**Apple Silicon.** Seule une version x64 pour macOS est listée ; rien n’indique si elle fonctionne sur les Mac récents.',
          '**Rythme des versions et support.** Le journal des modifications date les versions du 5 janvier 2025, du 14 août 2025, du 1er mars 2026 et du 7 novembre 2026, et le README décrit un projet privé mené sur le temps libre, sans aucune garantie. Les délais de réponse sur les issues n’ont pas été évalués.',
          '**Étapes d’installation.** Les étapes proviennent de la documentation et PromptQuorum ne les a pas exécutées.',
          '**Tests par plateforme.** La documentation indique que la plateforme la plus testée est Linux/Debian et que Mac et Windows sont à peine testés.',
          '**Sauvegardes et synchronisation mobile.** D’après la FAQ, Home-Gallery n’offre ni synchronisation de fichiers depuis les appareils mobiles ni sauvegarde de vos images. La restauration à partir des fichiers de sauvegarde qu’elle cite (events.db plus les dossiers de configuration et de stockage) n’a pas été testée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        content: [
          'L’annuaire compte quatre autres outils de photothèque passés en revue dans le même segment.',
          'Les fabricants de NAS proposent leurs propres applications photo. La page de Synology Photos, lue le 22 décembre 2026, indique que l’application fonctionne sur un NAS Synology, n’a pas d’offre premium, crée des albums automatiques à partir de la reconnaissance des visages et des objets, de la géolocalisation et des étiquettes, et prend en charge le RAW : [Synology Photos](https://www.synology.com/fr-fr/dsm/feature/photos).',
        ],
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            Application: '[Immich](/fr/power-local-llm/immich-review)',
            Plateformes: 'Serveur (Docker), iOS, Android, navigateur',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Applications avec sauvegarde du téléphone et recherche intelligente sur le serveur ; aucune application native de Home-Gallery n’a été trouvée, seulement une application web',
          },
          {
            Application: '[PhotoPrism](/fr/power-local-llm/photoprism-review)',
            Plateformes: 'Serveur (Docker), navigateur',
            'Prix / licence': 'Community gratuite / AGPL-3.0',
            'Différence clé': 'L’IA intégrée pour les étiquettes et les visages tourne sur votre serveur selon son analyse, alors que Home-Gallery confie cette étape à un serveur d’API',
          },
          {
            Application: '[Facet](/fr/power-local-llm/facet-review)',
            Plateformes: 'Docker ou script, navigateur',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Note et trie les photos sur votre propre machine ; Home-Gallery se concentre sur la navigation, l’étiquetage et la découverte',
          },
          {
            Application: '[Photoview](/fr/power-local-llm/photoview-review)',
            Plateformes: 'Serveur (Docker), navigateur',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Galerie basée sur des dossiers ; d’après son analyse, la reconnaissance faciale s’exécute dans le processus du serveur, alors que Home-Gallery confie cette étape à un serveur d’API',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Comment garder l’étape d’IA sur ma propre machine ?',
            a:
              'Lancez l’image Docker xemle/home-gallery-api-server (amd64 et arm64) et indiquez son adresse dans extractor.apiServer.url de gallery.config.yml ; la documentation donne le port 3001 en exemple. Vous pouvez aussi désactiver des fonctions avec extractor.apiServer.disable, qui accepte similarDetection, objectDetection et faceDetection. D’après la FAQ, ce réglage fonctionne pour une installation neuve ; pour une installation existante, il faut désactiver les mappeurs de similarité, d’objets et de visages, puis reconstruire la base de données.',
          },
          {
            q: 'Puis-je utiliser Home-Gallery depuis mon téléphone ?',
            a:
              'Le README cite comme objectif la consultation de vos propres médias depuis un téléphone, et le site web liste une PWA. Aucune application native pour téléphone n’a été trouvée.',
          },
          {
            q: 'Gère-t-il plusieurs utilisateurs ?',
            a:
              'Le README retient un seul utilisateur comme cible, tandis que la page de configuration décrit des utilisateurs, des règles d’accès et des filtres par utilisateur. PromptQuorum n’a pas testé les installations multi-utilisateurs.',
          },
          {
            q: 'Comment le mettre à jour ?',
            a:
              'Le guide du binaire indique d’arrêter le serveur, de remplacer le binaire et de lancer la commande d’import avant de redémarrer le serveur.',
          },
          {
            q: 'Y a-t-il une connexion par défaut ?',
            a:
              'Non. D’après la FAQ, la galerie sert les images par défaut sans aucune authentification d’utilisateur. L’option intégrée est HTTP Basic Auth, que la FAQ juge peu sûre sans HTTPS ; son avertissement s’applique donc si la galerie est accessible au-delà de votre réseau domestique. PromptQuorum n’a pas testé les réglages d’authentification.',
          },
          {
            q: 'Combien de temps dure la première importation et quelle place faut-il ?',
            a:
              'D’après la FAQ, la première importation peut prendre de quelques heures à quelques jours pour les images et de quelques jours à quelques semaines pour les vidéos, et le dossier de stockage avec les aperçus demande, en règle empirique, environ 20 % de la taille d’origine. La page de configuration indique database.maxMemory à 2048 Mo par défaut et recommande 4096 Mo au-delà de 50 000 images. Ces chiffres viennent de la documentation ; PromptQuorum ne les a pas mesurés.',
          },
          {
            q: 'Synchronise-t-elle les photos du téléphone ou les sauvegarde-t-elle ?',
            a:
              'Non. D’après la FAQ, Home-Gallery n’offre ni synchronisation de fichiers depuis les appareils mobiles ni sauvegarde de vos images ; elle recommande SyncThing pour la synchronisation et des outils comme BorgBackup ou Restic pour les sauvegardes. Elle indique de sauvegarder events.db (vos événements d’étiquetage manuels) avec les dossiers de configuration et de stockage ; tout le reste peut être recréé. PromptQuorum n’a pas testé la restauration.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Home-Gallery est un moyen gratuit, sous licence MIT, de servir une grande archive de photos et de vidéos depuis votre propre serveur, avec étiquettes et découverte par IA. En revanche, l’installation demande un terminal, les fonctions d’IA envoient des aperçus à l’API publique du projet sauf si vous hébergez le serveur d’API, la galerie n’a pas de connexion par défaut (d’après la FAQ), et rien n’a pu être vérifié ici sur la qualité de l’IA. Les versions sont peu fréquentes mais récentes : le dernier tag, v1.22.0, est daté du 7 novembre 2026. Elle convient aux auto-hébergeurs à l’aise avec Docker ou la ligne de commande ; qui veut une application à double-cliquer, une sauvegarde du téléphone ou une IA entièrement locale dès le départ devrait regarder d’autres outils.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de Home-Gallery](https://home-gallery.org/) — aperçu, plateformes et liens vers la documentation, lu le 22 décembre 2026.',
          '[Documentation de Home-Gallery](https://home-gallery.org/docs/index.html) — index de la documentation, lu le 22 décembre 2026 ; il indique que Linux/Debian est la plateforme la plus testée et que Mac et Windows sont à peine testés.',
          '[README de Home-Gallery](https://github.com/xemle/home-gallery/blob/master/README.md) — motivation, démarrage rapide, limites, et sections sur les services externes et la confidentialité, lu le 22 décembre 2026.',
          '[FAQ de Home-Gallery](https://home-gallery.org/docs/faq/index.html) — authentification, sauvegardes, API publique, stockage et désactivation de l’IA, lu le 22 décembre 2026.',
          '[Documentation du serveur d’API](https://home-gallery.org/docs/api-server/index.html) — l’API publique et la mise en place locale avec Docker, lu le 22 décembre 2026.',
          '[README du serveur d’API](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — modèles et backends, lu le 22 décembre 2026.',
          '[Documentation de configuration](https://home-gallery.org/docs/configuration/index.html) — réglages du serveur, de l’authentification, de l’extracteur et de la base de données, lu le 22 décembre 2026.',
          '[Guide d’installation du binaire](https://home-gallery.org/docs/install/binary.html) — plateformes, premier démarrage et notes de mise à jour, lu le 22 décembre 2026.',
          '[Guide d’installation avec Docker Compose](https://home-gallery.org/docs/install/docker-compose.html) — galerie et serveur d’API côte à côte, lu le 22 décembre 2026.',
          '[Journal des modifications](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — dates et changements de v1.19.0 à v1.22.0, lu le 22 décembre 2026.',
          '[Home-Gallery sur GitHub](https://github.com/xemle/home-gallery/tags) — tags, licence et activité des commits, lu le 22 décembre 2026.',
          '[Synology Photos](https://www.synology.com/fr-fr/dsm/feature/photos) — l’application photo du fabricant de NAS, d’après la page de Synology, lue le 22 décembre 2026.',
          '[Home-Gallery sur un NAS Synology (Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — un guide Docker tiers, écrit pour la v1.19.0, non testé par PromptQuorum, lu le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test d’Immich](/fr/power-local-llm/immich-review) — une photothèque auto-hébergée avec applications mobiles et recherche intelligente sur le serveur.',
          '[Test de PhotoPrism](/fr/power-local-llm/photoprism-review) — une autre photothèque auto-hébergée avec étiquettes d’IA intégrées.',
          '[Test de Facet](/fr/power-local-llm/facet-review) — notation et tri locaux des photos et galerie avec regroupement des visages.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locaux.',
          '[Test de Photoview](/fr/power-local-llm/photoview-review) — une galerie auto-hébergée basée sur des dossiers, avec reconnaissance faciale dans le serveur.',
          '[Test de LibrePhotos](/fr/power-local-llm/librephotos-review) — un gestionnaire de photos auto-hébergé sous licence MIT, dont les modèles d’IA s’exécutent sur votre propre ordinateur ou serveur.',
          '[Test d’Ente Photos](/fr/power-local-llm/ente-photos-review) — un stockage de photos chiffré de bout en bout avec apprentissage automatique sur l’appareil.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-ja.webp',
    title: 'Home-Galleryレビュー：AI検索付きセルフホスト型フォトギャラリー',
    seoTitle: 'Home-Galleryレビュー：セルフホスト型フォトギャラリー',
    intro:
      'Home-Galleryは、大量の写真や動画を閲覧・タグ付け・検索するために自分でホストする、無料のMITライセンスのWebギャラリーです。AI機能（類似画像検索、物体検出、顔認識）はAPIサーバーが処理し、READMEによるとデフォルトではプロジェクトの公開APIを使います。このレビューは、2026年12月22日に読み取ったプロジェクトのWebサイト、README、ドキュメント、FAQ、変更履歴、タグに基づいています。',
    metaDescription:
      'Home-Galleryのレビュー：タグ付けとAI検索を備えた、無料・MITライセンスのセルフホスト型写真・動画ギャラリー。バイナリまたはDockerで導入し、AIが送信するデータも解説します。',
    twitterDescription:
      'Home-Galleryのレビュー：セルフホスト型の写真・動画Webギャラリー。バイナリまたはDockerでの導入、既定で公開APIを呼び出すAI機能、そのAPIの自前運用、確認できなかった点を整理します。',
    audience:
      '大量の写真・動画をローカルに持つセルフホスト利用者で、導入の手間、既定でマシンの外に出るAI処理、ローカルに保つ方法、情報源が確認していない点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Home-Galleryレビュー',
    targetKeywords: [
      'home-gallery レビュー',
      'セルフホスト フォトギャラリー',
      'セルフホスト 写真 顔認識',
      'home gallery xemle github',
      'プライベート フォトギャラリー nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery（最新タグv1.22.0、2026年11月7日ビルド）は、大きな写真・動画フォルダーを自分でホストして使う、無料のMITライセンスのWebギャラリーで、タグ付けとAIによる画像探索を備えています。** インストーラーではなく、ターミナルから起動するバイナリまたはDockerイメージで動きます。',
    quickAnswerTop: {
      ja: {
        question: 'Home-GalleryのAI機能は、既定で自分のマシン上で動きますか？',
        answer:
          'いいえ。READMEによると、類似画像検索、物体検出、顔認識は、APIサーバーを自分で運用しない限り、プレビュー画像をプロジェクトの公開API（api.home-gallery.org）に送ります。プロジェクトは画像や個人データを保持しないとしていますが、PromptQuorumでは確認できていません。',
        bullets: [
          'AI機能は類似画像検索、物体検出、顔認識の3つです。',
          'それぞれ設定ファイルで無効にできます。',
          '逆ジオコーディングはOpenStreetMapのNominatimサービスに座標のみを送ります。',
          '自前運用できるAPIサーバーのイメージはamd64とarm64に対応しています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Home-Galleryとは', anchor: 'what-is-home-gallery' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '主な機能', anchor: 'key-features' },
      { label: 'データの流れとプライバシー', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Galleryは、自分の写真・動画フォルダをブラウザに提供するセルフホスト型のWebギャラリーで、タグ付けと、AIによる類似画像・物体・顔の探索を備えています。',
          },
          {
            type: 'plain-terms',
            text:
              'パソコンやNAS上で小さなサーバーを起動してメディアフォルダを指定すると、ネットワーク内のどの端末からでも閲覧・タグ付け・検索できます。',
          },
        ],
        items: [
          'メンテナンス：最新タグはv1.22.0で、2026年11月7日にビルドされ、リポジトリへの最後のプッシュも同じ日なので、放置プロジェクトの警告は当てはまりません。リポジトリにGitHub Releasesはありません。',
          '運営：READMEは「保証のない個人の趣味・余暇プロジェクト」と説明しており、LICENSEファイルの著作権者はSebastian Felisです。',
          '導入：Linux、macOS、Windows（x64）向けバイナリをダウンロードするかDockerを使います。ターミナルが必要です。',
          '費用：無料です。有料プランは見つかりませんでした。',
          '規模：READMEによると、メディアのデータベース全体がブラウザに読み込まれます。サイズの目安は「主な機能」にあります。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'このレビューは、2026年12月22日に読み取ったプロジェクトのWebサイト、README、ドキュメント、FAQ、変更履歴、APIサーバーのREADME、タグに基づいています。PromptQuorumはHome-Galleryをインストールしていないため、速度、検索品質、顔認識の精度は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'Home-Galleryとは',
        content: [
          '**Home-Galleryは、自分のフォルダに置いたままの写真と動画を提供するセルフホスト型ギャラリーです。** READMEによると、作者は自宅のNASにメディアを保管しており、ギャラリーをその保管先の近くに置きたいと考え、クラウドサービスではプライバシー面の懸念が解消されなかったとしています。',
          'READMEは、自分で問題を解決できるコンピューターに詳しい利用者を想定し、設計上の対象を「全ファイルを提供する1人のユーザー」としています。小さなWebサーバーがメディアフォルダを読み込み、ブラウザまたはインストール可能なWebアプリから利用します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Home-Galleryは、Linux、macOS、Windows向け（x64ビルド）のビルド済みコマンドラインバイナリ、またはDockerイメージとして配布されています。ダブルクリックで入るインストーラーやアプリストアの掲載はありません。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          {
            '項目': 'Linux用バイナリ',
            '入手方法': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64)。ダウンロード後に実行権限を付与します',
          },
          {
            '項目': 'macOS用バイナリ',
            '入手方法': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64)（x64ビルド）',
          },
          {
            '項目': 'Windows用バイナリ',
            '入手方法': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            '項目': 'Docker',
            '入手方法': '[Docker HubのDockerイメージ xemle/home-gallery](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            '項目': 'Webサイト',
            '入手方法': '[home-gallery.org](https://home-gallery.org/)（デモギャラリーへのリンクあり）',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery)（MIT）',
          },
          {
            '項目': 'すべてのビルド',
            '入手方法': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist)に全バージョンと不安定版が並んでいます',
          },
        ],
        note:
          '対象バージョン：v1.22.0。ダウンロード索引、変更履歴、gitタグのいずれでも2026年11月7日の日付です。リポジトリにGitHub Releasesはありません。バイナリはx64ビルドで、Dockerイメージはamd64とarm64に対応します。インストールにはターミナルが必要です。バイナリのインストールガイドによると、初回起動は遅く、macOSやWindowsのセキュリティソフトがアプリをブロックし、許可が必要になることがあります。SynologyのNASでDockerを使って動かす第三者のガイドがあります（そのページによるとv1.19.0向けに書かれたもの）。PromptQuorumは試していません。プロジェクトのサイトと読み取ったドキュメントには独立したプライバシーポリシーのページが見つからず、プライバシーに関する記述はREADME、FAQ、APIサーバーのページにあります。[インストールガイド](https://home-gallery.org/docs/install/index.html)にComposeの手順があり、ダウンロード索引には不安定版のビルドも載っています。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**以下の手順はプロジェクトのREADMEとドキュメントに沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'バイナリをダウンロードするかイメージを取得する',
            whyItMatters: 'ダウンロード一覧から自分の環境向けのビルドを取得し、LinuxやmacOSでは実行権限を付けます。READMEのDockerクイックスタートでも構いません。',
          },
          {
            title: '写真フォルダを指定して設定を初期化する',
            whyItMatters: 'initコマンドに1つ以上のメディアフォルダを渡すと、カレントディレクトリにgallery.config.ymlが作られます。',
          },
          {
            title: 'サーバーを起動してギャラリーを開く',
            whyItMatters: 'サーバーのコマンドを実行し、ブラウザでlocalhost:3000を開きます。ページを開いている間にメディアが取り込まれます。',
          },
          {
            title: 'AI処理をどこで動かすか決める',
            whyItMatters: '既定の公開APIのまま使うか、自前のAPIサーバーを指定するか、設定でAI機能を無効にします。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はすべてプロジェクトのWebサイト、README、ドキュメントの記載で、PromptQuorumは検証していません。**',
        ],
        items: [
          '**閲覧。** 写真と動画のWebギャラリーで、モバイル対応とされ、Webサイトではインストール可能（PWA）と記載されています。',
          '**タグ付け。** 画像1枚単位でも複数まとめてでもタグを付けられます。',
          '**探索。** 夕焼け、食べ物、建物などを手動のタグなしで探せる類似画像検索、物体検出、顔検出、似た顔の検索があります。',
          '**複数ソースの統合。** ハードディスク、カメラのファイル、スマートフォンのファイルなど複数のメディアフォルダを1つのギャラリーで提供します。',
          '**ファイルとソース。** FAQによると、RAW画像はJPGのサイドカーファイル、またはファイルに埋め込まれたプレビュー（exiftoolで読み取り）で扱われます。READMEには、動画のトランスコード、XMPサイドカーの書き出し、静的ギャラリーの書き出し、読み取り専用・オフラインのソース、内容による重複検出も挙げられています。',
          '**リソース設定。** 設定ページによると、database.maxMemoryの既定値は2048 MBで、5万枚を超える場合は4096 MBが推奨されています。FAQは、プレビューを含む保存フォルダーの目安として元のサイズの約20%を挙げ、初回インポートは画像で数時間から数日、動画で数日から数週間かかることがあると述べています。',
        ],
        note:
          'READMEによると、データベース全体がブラウザに読み込まれます。約10万件のメディアで、プレーンなJSONが約100 MB、圧縮すると約12 MBで、40万件を超えるファイルで問題なく動いたという利用者の報告があります。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**既定では、類似画像検索、物体検出、顔認識はプロジェクトの公開API（api.home-gallery.org）を使い、READMEによるとすべてのプレビュー画像がそこに送られます。** READMEは画像や個人データは保持されないと付け加えていますが、これはプロジェクト自身の記載で、PromptQuorumでは確認できていません。また、この公開APIはRaspberry Piのような低性能の端末に対応するとREADMEは述べています。',
          'APIサーバーはDockerイメージxemle/home-gallery-api-serverとしてローカルで動かすこともでき、ギャラリーの設定でそのサーバーを指定したり、各AI機能をオフにしたりできます。そのためHome-Galleryは初期状態ではハイブリッドで、APIサーバーを自分でホストして初めてローカルになります。APIサーバーのREADMEによると、モデルは類似度にMobileNet v1、物体検出にCoco SSD、顔検出にface-api.jsで、いずれもTensorFlow.js上で動きます。顔検出の出力例には、顔の枠と、年齢・性別・表情のスコアが含まれています。Home-Galleryがその出力から何を保存するかは確認していません。逆ジオコーディングでは、ギャラリーがOpenStreetMapのNominatimサービスに問い合わせ、READMEによると送るのは地理座標のみです。FAQは、同じ送信を低解像度のプレビュー画像すべてと表現しています。',
          'アクセス：FAQによると、ギャラリーはデフォルトではユーザー認証なしで画像を配信し、組み込みの認証はHTTP Basic認証のみで、FAQはHTTPSなしでは安全でないとしています。設定ページには、既定のリッスンアドレスが0.0.0.0、ポートが3000と記載されているため、ユーザーやリバースプロキシを設定しない限り、そのポートに到達できるものはギャラリーを開けます（ドキュメントに対するPromptQuorumの解釈）。1.22.0の変更履歴にはプロキシへの信頼が既定でオフのserver.trustProxyオプションの追加が、1.21.0の変更履歴にはsource APIによる任意ファイルアクセスの修正が記載されています。PromptQuorumはどちらも評価していません。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'これらはプロジェクトの記載と、そのドキュメントに対するPromptQuorumの解釈です。ネットワーク通信は調べておらず、ソースコードも監査していません。個人を識別できる人物の写真は、プライバシー関連の法令で個人情報に当たる場合があります。このページは法的助言ではありません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**NASやホームサーバーを持つセルフホスト利用者。** クラウドのアカウントなしで、既存の写真・動画フォルダをブラウザから使いたい方。',
          '**非常に大きなアーカイブの持ち主。** すべてを1つのギャラリーで検索したく、インデックス全体がブラウザに読み込まれることを許容できる方。',
          '**Dockerを扱えるプライバシー重視の利用者。** APIサーバーを自分で運用する意思のある方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**AIの品質と速度。** APIサーバーのREADMEにはモデル（MobileNet v1、Coco SSD、face-api.js）が記載されていますが、検索の関連性、顔認識の精度、速度はテストしていません。',
          '**ハードウェア要件。** ドキュメントには、ギャラリー本体の最小RAMやCPUは記載されていません。データベースのメモリ設定（既定2048 MB）はあり、APIサーバーのREADMEによると最速のバックエンドnodeにはAVX命令対応のCPUが必要で、wasm（既定）とcpuが他のバックエンドです。特定のデバイスで十分な速度が出るかはテストしていません。',
          '**完全なローカル運用。** 自前のAPIサーバーを使いインターネットなしで動かす検証はしていません。',
          '**Apple Silicon。** macOS向けはx64ビルドのみ記載されており、新しいMacで動くかどうかは書かれていません。',
          '**リリースの頻度とサポート。** 変更履歴の日付は2025年1月5日、2025年8月14日、2026年3月1日、2026年11月7日で、READMEは保証のない個人の余暇プロジェクトとしています。Issueへの応答時間は評価していません。',
          '**導入手順。** 手順はドキュメントに基づくもので、PromptQuorumは実行していません。',
          '**プラットフォームごとのテスト状況。** ドキュメントは、最もテストされているのはLinux/Debianで、MacとWindowsはほとんどテストされていないと述べています。',
          '**バックアップとモバイル同期。** FAQによると、Home-Galleryにはモバイル端末からのファイル同期も、写真のバックアップ機能もありません。そこで挙げられているバックアップ対象（events.dbと設定・保存フォルダー）からの復元はテストしていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        content: [
          'ディレクトリには、同じ分野でレビュー済みの写真ライブラリツールがほかに4つあります。',
          'NASメーカーは独自の写真アプリを提供しています。2026年12月22日に読み取ったSynology Photosのページによると、このアプリはSynology NASで動作し、プレミアム版はなく、顔・物体認識、位置情報、タグから自動でアルバムを作り、RAWに対応しています：[Synology Photos](https://www.synology.com/ja-jp/dsm/feature/photos)。',
        ],
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Immich](/ja/power-local-llm/immich-review)',
            '対応プラットフォーム': 'サーバー（Docker）、iOS、Android、ブラウザ',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'スマートフォンのバックアップ付きアプリとサーバー側のスマート検索があります。Home-Galleryにはネイティブアプリは見つからず、Webアプリのみです',
          },
          {
            'アプリ': '[PhotoPrism](/ja/power-local-llm/photoprism-review)',
            '対応プラットフォーム': 'サーバー（Docker）、ブラウザ',
            '価格／ライセンス': '無料のCommunity／AGPL-3.0',
            '主な違い': 'レビューによると、ラベルと顔の内蔵AIは自分のサーバーで動きます。Home-GalleryはこのAI処理をAPIサーバーに任せます',
          },
          {
            'アプリ': '[Facet](/ja/power-local-llm/facet-review)',
            '対応プラットフォーム': 'Dockerまたはスクリプト、ブラウザ',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '自分のマシンで写真をスコアリングして選別します。Home-Galleryは閲覧、タグ付け、探索に重点があります',
          },
          {
            'アプリ': '[Photoview](/ja/power-local-llm/photoview-review)',
            '対応プラットフォーム': 'サーバー（Docker）、ブラウザ',
            '価格／ライセンス': '無料 / AGPL-3.0',
            '主な違い': 'フォルダーベースのギャラリー。レビューによると顔認識はサーバー内で動作し、Home-Galleryはこの工程をAPIサーバーに任せます',
          },
        ],
        note: '各アプリの最新の価格、ライセンス、対応プラットフォームは、それぞれのページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AI処理を自分のマシンに留めるには？',
            a:
              'Dockerイメージxemle/home-gallery-api-server（amd64とarm64）を実行し、gallery.config.ymlのextractor.apiServer.urlにそのアドレスを設定します。ドキュメントにはポート3001の例があります。extractor.apiServer.disableで機能を無効にすることもでき、similarDetection、objectDetection、faceDetectionを指定できます。FAQによると、この設定は新規インストールで有効です。既存のインストールでは、類似度・物体・顔のマッパーを無効にしてデータベースを再構築する必要があります。',
          },
          {
            q: 'スマートフォンから使えますか？',
            a:
              'READMEはスマートフォンで自分のメディアを見ることを目標に挙げており、WebサイトにはPWAの記載があります。ネイティブのスマホアプリは見つかりませんでした。',
          },
          {
            q: '複数ユーザーに対応していますか？',
            a:
              'READMEは1人のユーザーを想定としていますが、設定ページにはユーザー、アクセスルール、ユーザーごとのフィルターの説明があります。PromptQuorumは複数ユーザー構成を検証していません。',
          },
          {
            q: 'どうやって更新しますか？',
            a:
              'バイナリのガイドによると、サーバーを止めてバイナリを置き換え、サーバーを再起動する前にインポートのコマンドを実行します。',
          },
          {
            q: 'デフォルトでログインはありますか。',
            a:
              'いいえ。FAQによると、ギャラリーはデフォルトではユーザー認証なしで画像を配信します。組み込みの選択肢はHTTP Basic認証で、FAQはHTTPSなしでは安全でないとしているため、ギャラリーが自宅ネットワークの外から到達できる場合はその警告が当てはまります。PromptQuorumは認証設定をテストしていません。',
          },
          {
            q: '初回インポートにはどのくらい時間がかかり、どのくらいの容量が必要ですか。',
            a:
              'FAQによると、初回インポートは画像で数時間から数日、動画で数日から数週間かかることがあり、プレビューを含む保存フォルダーには目安として元のメディアの約20%の容量が必要です。設定ページはdatabase.maxMemoryの既定を2048 MBとし、5万枚を超える場合は4096 MBを推奨しています。これらの数値はドキュメントに基づくもので、PromptQuorumは測定していません。',
          },
          {
            q: 'スマートフォンの写真を同期したり、バックアップしたりできますか。',
            a:
              'いいえ。FAQによると、Home-Galleryにはモバイル端末からのファイル同期も写真のバックアップ機能もなく、同期にはSyncThing、バックアップにはBorgBackupやResticなどのツールを勧めています。バックアップするのはevents.db（手動のタグイベント）と設定・保存フォルダーで、それ以外は再作成できるとしています。PromptQuorumは復元をテストしていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Home-Galleryは、大きな写真・動画アーカイブを自分のサーバーから、タグ付けとAI探索つきで配信できる、無料のMITライセンスの方法です。一方で、セットアップにはターミナルが必要で、APIサーバーを自分でホストしない限りAI機能はプレビュー画像をプロジェクトの公開APIに送り、ギャラリーにはデフォルトでログインがなく（FAQによる）、AIの品質についてはここでは何も確認できませんでした。リリースは頻繁ではありませんが最近のもので、最新タグv1.22.0は2026年11月7日の日付です。Dockerやコマンドラインになじみのあるセルフホスターに向いています。ダブルクリックで使えるアプリ、スマートフォンのバックアップ、最初から完全にローカルなAIを求める方は、他のツールを検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Home-GalleryのWebサイト](https://home-gallery.org/) — 概要、対応プラットフォーム、ドキュメントへのリンク。2026年12月22日に読み取った。',
          '[Home-Galleryのドキュメント](https://home-gallery.org/docs/index.html) — ドキュメントの索引。2026年12月22日に読み取った。最もテストされているのはLinux/Debianで、MacとWindowsはほとんどテストされていないと記載。',
          '[Home-GalleryのREADME](https://github.com/xemle/home-gallery/blob/master/README.md) — 動機、クイックスタート、制限、外部サービスとプライバシーの節。2026年12月22日に読み取った。',
          '[Home-GalleryのFAQ](https://home-gallery.org/docs/faq/index.html) — 認証、バックアップ、公開API、ストレージ、AI機能の無効化。2026年12月22日に読み取った。',
          '[APIサーバーのドキュメント](https://home-gallery.org/docs/api-server/index.html) — 公開APIとローカルのDocker構成。2026年12月22日に読み取った。',
          '[APIサーバーのREADME](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — モデルとバックエンド。2026年12月22日に読み取った。',
          '[設定ドキュメント](https://home-gallery.org/docs/configuration/index.html) — サーバー、認証、抽出器、データベースの設定。2026年12月22日に読み取った。',
          '[バイナリのインストールガイド](https://home-gallery.org/docs/install/binary.html) — 対応プラットフォーム、初回起動、アップグレードの注意点。2026年12月22日に読み取った。',
          '[Docker Composeのインストールガイド](https://home-gallery.org/docs/install/docker-compose.html) — ギャラリーとAPIサーバーを並べた構成。2026年12月22日に読み取った。',
          '[変更履歴](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — v1.19.0からv1.22.0までのリリース日と変更点。2026年12月22日に読み取った。',
          '[GitHubのHome-Gallery](https://github.com/xemle/home-gallery/tags) — タグ、ライセンス、コミットの動き。2026年12月22日に読み取った。',
          '[Synology Photos](https://www.synology.com/ja-jp/dsm/feature/photos) — NASメーカー自身の写真アプリ。Synologyのページによる。2026年12月22日に読み取った。',
          '[SynologyのNASでHome-Gallery（Marius Hosting）](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — 第三者によるDockerガイド。v1.19.0向けで、PromptQuorumは試していない。2026年12月22日に読み取った。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Immichレビュー](/ja/power-local-llm/immich-review) — スマホアプリとサーバー側のスマート検索を備えたセルフホスト型フォトライブラリ。',
          '[PhotoPrismレビュー](/ja/power-local-llm/photoprism-review) — 内蔵AIラベルを備えた、もう1つのセルフホスト型フォトライブラリ。',
          '[Facetレビュー](/ja/power-local-llm/facet-review) — ローカルでの写真スコアリング・選別と、顔のグループ化ができるギャラリー。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
          '[Photoviewレビュー](/ja/power-local-llm/photoview-review) — フォルダーベースのセルフホスト型ギャラリーで、顔認識はサーバー内で動きます。',
          '[LibrePhotosレビュー](/ja/power-local-llm/librephotos-review) — MITライセンスのセルフホスト型フォトマネージャーで、AIモデルは自分のコンピューターやサーバーで動きます。',
          '[Ente Photosレビュー](/ja/power-local-llm/ente-photos-review) — エンドツーエンド暗号化の写真ストレージで、機械学習は端末上で動きます。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-pt.webp',
    title: 'Análise do Home-Gallery: galeria de fotos auto-hospedada com busca por IA',
    seoTitle: 'Home-Gallery: galeria de fotos auto-hospedada com busca IA',
    intro:
      'O Home-Gallery é uma galeria web gratuita com licença MIT que você hospeda por conta própria para navegar, etiquetar e pesquisar grandes coleções de fotos e vídeos. Seus recursos de IA (busca por imagens semelhantes, detecção de objetos e reconhecimento facial) são feitos por um servidor de API e, segundo o README, por padrão é a API pública do projeto. Esta análise se baseia no site, no README, na documentação, no FAQ, no histórico de alterações e nas tags do projeto, lidos em 22 de dezembro de 2026.',
    metaDescription:
      'Análise do Home-Gallery: galeria de fotos e vídeos auto-hospedada, grátis e MIT, com etiquetas e busca por IA. Instalação por binário ou Docker.',
    twitterDescription:
      'Análise do Home-Gallery: uma galeria web auto-hospedada de fotos e vídeos. Instalação por binário ou Docker, recursos de IA que chamam por padrão uma API pública, como hospedar essa API e o que a PromptQuorum não conseguiu verificar.',
    audience:
      'Quem se auto-hospeda e tem um grande acervo local de fotos e vídeos e quer saber o esforço de instalação, qual etapa de IA sai do computador por padrão, como manter tudo local e o que as fontes não confirmam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Home-Gallery',
    targetKeywords: [
      'análise home-gallery',
      'galeria de fotos auto-hospedada',
      'galeria de fotos auto-hospedada reconhecimento facial',
      'home gallery xemle github',
      'galeria de fotos privada nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**O Home-Gallery (última tag v1.22.0, 7 de novembro de 2026) é uma galeria web gratuita com licença MIT, hospedada por você, para pastas grandes de fotos e vídeos, com etiquetas e busca por IA.** Roda com um binário iniciado no terminal ou com Docker, sem instalador.',
    quickAnswerTop: {
      pt: {
        question: 'Os recursos de IA do Home-Gallery rodam por padrão no seu próprio computador?',
        answer:
          'Não. Segundo o README, a busca de imagens semelhantes, a detecção de objetos e o reconhecimento facial enviam imagens de pré-visualização para a API pública do projeto em api.home-gallery.org, a menos que você hospede o servidor de API por conta própria. O projeto afirma que nenhuma imagem ou dado privado é guardado; a PromptQuorum não conseguiu verificar isso.',
        bullets: [
          'Os três recursos de IA são busca de imagens semelhantes, detecção de objetos e reconhecimento facial.',
          'Cada um pode ser desativado no arquivo de configuração.',
          'A geocodificação reversa consulta o serviço Nominatim do OpenStreetMap e envia apenas coordenadas.',
          'A imagem do servidor de API que você pode hospedar oferece suporte a amd64 e arm64.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Home-Gallery?', anchor: 'what-is-home-gallery' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Principais recursos', anchor: 'key-features' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que a PromptQuorum não conseguiu verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'O Home-Gallery é uma galeria web auto-hospedada que serve suas próprias pastas de fotos e vídeos a um navegador, com etiquetagem e descoberta por IA de imagens semelhantes, objetos e rostos.',
          },
          {
            type: 'plain-terms',
            text:
              'Você inicia um pequeno servidor em um computador ou NAS, indica suas pastas de mídia e as navega, etiqueta e busca de qualquer dispositivo da sua rede.',
          },
        ],
        items: [
          'Manutenção: a tag mais recente é a v1.22.0, compilada em 7 de novembro de 2026, e o último push no repositório foi no mesmo dia, então nenhum aviso de projeto abandonado se aplica. O repositório não tem GitHub Releases.',
          'Responsável: o README o descreve como um projeto pessoal de tempo livre e sem nenhuma garantia; o arquivo LICENSE nomeia Sebastian Felis como titular dos direitos.',
          'Instalação: baixar um binário para Linux, macOS ou Windows (x64) ou usar Docker; é preciso um terminal.',
          'Custo: gratuito; nenhum plano pago foi encontrado.',
          'Escala: o README diz que todo o banco de dados de mídia é carregado no navegador; os números de tamanho estão em Principais recursos.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Esta análise se baseia no site, no README, na documentação, no FAQ, no histórico de alterações, no README do servidor de API e nas tags do projeto, lidos em 22 de dezembro de 2026. A PromptQuorum não instalou o Home-Gallery, então velocidade, qualidade da busca e precisão do reconhecimento facial não foram avaliadas.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'O que é o Home-Gallery?',
        content: [
          '**O Home-Gallery é uma galeria auto-hospedada para fotos e vídeos que continuam nas suas próprias pastas.** Segundo o README, quem criou o projeto guarda a mídia em um NAS em casa, quer a galeria perto dessa fonte e concluiu que os serviços em nuvem não atendiam às suas preocupações de privacidade.',
          'O público-alvo, conforme o README, são usuários com afinidade por computadores que resolvem os próprios problemas, e o objetivo de projeto é um único usuário, para quem todos os arquivos são servidos. Um pequeno servidor web lê suas pastas de mídia, e você o usa pelo navegador ou como aplicativo web instalável.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Home-Gallery é distribuído como um binário de linha de comando já compilado para Linux, macOS e Windows (builds x64) ou como imagem Docker; não há instalador de duplo clique nem página em loja de aplicativos.**',
        ],
        columns: ['Opção', 'Onde obter'],
        rows: [
          {
            'Opção': 'Binário para Linux',
            'Onde obter': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64), depois torná-lo executável',
          },
          {
            'Opção': 'Binário para macOS',
            'Onde obter': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (build x64)',
          },
          {
            'Opção': 'Binário para Windows',
            'Onde obter': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            'Opção': 'Docker',
            'Onde obter': '[xemle/home-gallery no Docker Hub](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            'Opção': 'Documentação',
            'Onde obter': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[home-gallery.org](https://home-gallery.org/) (há uma galeria de demonstração linkada lá)',
          },
          {
            'Opção': 'Código-fonte',
            'Onde obter': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            'Opção': 'Todos os builds',
            'Onde obter': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) (todas as versões)',
          },
        ],
        note:
          'Versão analisada: v1.22.0, datada de 7 de novembro de 2026 no índice de downloads, no histórico de alterações e na tag do git; o repositório não tem GitHub Releases. Os binários são builds x64 e a imagem Docker oferece suporte a amd64 e arm64. A instalação exige um terminal. Segundo o guia de instalação do binário, a primeira inicialização é lenta, e o software de segurança do macOS ou do Windows pode bloquear o app até você liberá-lo. Existe um guia de terceiros para rodá-lo em um NAS Synology com Docker (escrito para a v1.19.0, segundo a página dele); a PromptQuorum não o testou. Não foi encontrada uma página de política de privacidade própria no site do projeto nem na documentação lida; as declarações sobre privacidade estão no README, no FAQ e nas páginas do servidor de API. O [guia de instalação](https://home-gallery.org/docs/install/index.html) cobre o Compose, e o índice de downloads também lista builds instáveis.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Estes passos seguem o README e a documentação do projeto; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Baixe o binário ou obtenha a imagem',
            whyItMatters: 'Baixe o build do seu sistema no índice de downloads e torne-o executável no Linux ou no macOS, ou use o início rápido com Docker do README.',
          },
          {
            title: 'Inicialize a configuração com a sua pasta de fotos',
            whyItMatters: 'O comando init recebe uma ou mais pastas de mídia e grava o gallery.config.yml no diretório atual.',
          },
          {
            title: 'Inicie o servidor e abra a galeria',
            whyItMatters: 'Execute o comando do servidor e abra localhost:3000 no navegador; suas mídias são importadas enquanto a página está aberta.',
          },
          {
            title: 'Decida onde a etapa de IA roda',
            whyItMatters: 'Mantenha a API pública padrão, aponte a galeria para o seu próprio servidor de API ou desative os recursos de IA na configuração.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Principais recursos',
        content: [
          '**Tudo a seguir vem do site, do README ou da documentação do projeto; a PromptQuorum não testou nada.**',
        ],
        items: [
          '**Navegar.** Uma galeria web para fotos e vídeos descrita como adequada a celulares e listada no site como instalável (PWA).',
          '**Etiquetar.** Etiquetagem de uma imagem ou de várias de uma vez.',
          '**Descobrir.** Busca de imagens semelhantes que encontra pores do sol, comida ou prédios sem etiquetas manuais, além de detecção de objetos, detecção de rostos e busca por rostos parecidos.',
          '**Combinar fontes.** Várias pastas de mídia, como disco rígido, arquivos de câmera e arquivos do celular, são servidas em uma única galeria.',
          '**Arquivos e fontes.** Segundo o FAQ, imagens RAW são tratadas por um arquivo JPG auxiliar ou pela prévia incorporada ao arquivo (lida com o exiftool). O README também lista transcodificação de vídeo, exportação de arquivos XMP auxiliares, exportação de galeria estática, fontes somente leitura e offline, e detecção de duplicatas pelo conteúdo.',
          '**Configurações de recursos.** Segundo a página de configuração, database.maxMemory tem padrão de 2048 MB, com 4096 MB recomendados acima de 50.000 imagens. O FAQ dá como regra prática cerca de 20% do tamanho original para a pasta de armazenamento com as prévias e diz que a primeira importação pode levar de horas a dias para imagens e de dias a semanas para vídeos.',
        ],
        note:
          'O README diz que o banco de dados completo é carregado no navegador: cerca de 100.000 arquivos de mídia equivalem a aproximadamente 100 MB de JSON simples e 12 MB compactados, e um usuário relatou uma instalação bem-sucedida com mais de 400.000 arquivos.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Por padrão, a busca de imagens semelhantes, a detecção de objetos e o reconhecimento facial usam a API pública do projeto em api.home-gallery.org, e segundo o README todas as imagens de pré-visualização são enviadas para lá.** O README acrescenta que nenhuma imagem ou dado privado é guardado; é uma declaração do projeto que a PromptQuorum não conseguiu checar. Ele também diz que essa API pública atende dispositivos de baixa potência, como o Raspberry Pi.',
          'O servidor de API pode rodar localmente, como a imagem Docker xemle/home-gallery-api-server, e a configuração da galeria pode apontar para ele ou desativar cada recurso de IA. Por isso o Home-Gallery é híbrido de fábrica e só fica local quando você hospeda o servidor de API. Segundo o README do servidor de API, os modelos são MobileNet v1 para similaridade, Coco SSD para detecção de objetos e face-api.js para detecção de rostos, todos em TensorFlow.js; o exemplo de saída facial inclui uma caixa do rosto com valores de idade, gênero e expressão. O que o Home-Gallery armazena dessa saída não foi verificado. Na geocodificação reversa, a galeria consulta o serviço Nominatim do OpenStreetMap e, segundo o README, envia apenas coordenadas geográficas. O FAQ descreve a mesma transferência como todas as prévias em baixa resolução.',
          'Acesso: segundo o FAQ, a galeria serve as imagens por padrão sem autenticação de usuário, e a única autenticação embutida é o HTTP Basic Auth, que o FAQ considera inseguro sem HTTPS. A página de configuração documenta como endereço de escuta padrão 0.0.0.0 na porta 3000; a menos que você configure usuários ou um proxy reverso, qualquer coisa que alcance essa porta pode abrir a galeria (leitura da documentação pela PromptQuorum). O histórico de alterações da 1.22.0 acrescenta a opção server.trustProxy, com a confiança em proxies desativada por padrão, e o da 1.21.0 lista uma correção de acesso arbitrário a arquivos pela API de fontes; a PromptQuorum não avaliou nenhum dos dois.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Estas são declarações do projeto e a leitura que a PromptQuorum faz da documentação dele. O tráfego de rede não foi inspecionado e o código-fonte não foi auditado. Fotos de pessoas identificáveis podem ser dados pessoais segundo a lei de proteção de dados; esta página não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem se auto-hospeda com um NAS ou servidor doméstico** e quer servir suas pastas de fotos e vídeos existentes no navegador, sem conta na nuvem.',
          '**Donos de acervos muito grandes** que querem buscar tudo em uma só galeria e aceitam que o índice inteiro seja carregado no navegador.',
          '**Usuários preocupados com privacidade que dominam o Docker** e topam hospedar o servidor de API por conta própria.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que a PromptQuorum não conseguiu verificar',
        items: [
          '**Qualidade da IA e velocidade.** O README do servidor de API cita os modelos (MobileNet v1, Coco SSD e face-api.js), mas relevância da busca, precisão do reconhecimento facial e velocidade não foram testadas.',
          '**Requisitos de hardware.** A documentação não dá RAM nem CPU mínimas para a galeria. Ela dá uma configuração de memória do banco de dados (padrão 2048 MB) e, segundo o README do servidor de API, o backend mais rápido, node, exige uma CPU com instruções AVX; wasm (padrão) e cpu são os outros backends. Se um dispositivo específico é rápido o bastante não foi testado.',
          '**Operação totalmente local.** O uso com servidor de API próprio e sem internet não foi testado.',
          '**Apple Silicon.** Só há um build x64 para macOS listado; não se diz se ele roda nos Macs mais novos.',
          '**Ritmo de versões e suporte.** O histórico de alterações data os lançamentos de 5 de janeiro de 2025, 14 de agosto de 2025, 1º de março de 2026 e 7 de novembro de 2026, e o README o descreve como um projeto particular de tempo livre, sem qualquer garantia. Os tempos de resposta nos issues não foram avaliados.',
          '**Passos de instalação.** Os passos vêm da documentação e não foram executados pela PromptQuorum.',
          '**Testes por plataforma.** A documentação diz que a plataforma mais testada é Linux/Debian e que Mac e Windows quase não foram testados.',
          '**Backups e sincronização do celular.** Segundo o FAQ, o Home-Gallery não oferece sincronização de arquivos de dispositivos móveis nem backup das suas imagens. Restaurar a partir dos arquivos de backup que ele cita (events.db mais as pastas de configuração e armazenamento) não foi testado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        content: [
          'O diretório tem outras quatro ferramentas de biblioteca de fotos analisadas no mesmo segmento.',
          'Fabricantes de NAS oferecem seus próprios apps de fotos. A página do Synology Photos, lida em 22 de dezembro de 2026, diz que o app roda em um NAS Synology, não tem nível premium, cria álbuns automáticos a partir do reconhecimento de rostos e objetos, da geolocalização e das etiquetas, e oferece suporte a RAW: [Synology Photos](https://www.synology.com/en-global/dsm/feature/photos).',
        ],
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            App: '[Immich](/pt/power-local-llm/immich-review)',
            Plataformas: 'Servidor (Docker), iOS, Android, navegador',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Apps com backup do celular e busca inteligente no servidor; do Home-Gallery não foi encontrado app nativo, só um aplicativo web',
          },
          {
            App: '[PhotoPrism](/pt/power-local-llm/photoprism-review)',
            Plataformas: 'Servidor (Docker), navegador',
            'Preço / licença': 'Community grátis / AGPL-3.0',
            'Diferença principal': 'A IA integrada para rótulos e rostos roda no seu servidor segundo a análise dele, enquanto o Home-Gallery entrega essa etapa a um servidor de API',
          },
          {
            App: '[Facet](/pt/power-local-llm/facet-review)',
            Plataformas: 'Docker ou script, navegador',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Pontua e seleciona fotos no seu próprio computador; o Home-Gallery foca em navegar, etiquetar e descobrir',
          },
          {
            App: '[Photoview](/pt/power-local-llm/photoview-review)',
            Plataformas: 'Servidor (Docker), navegador',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Galeria baseada em pastas; segundo a análise dele, o reconhecimento facial roda dentro do processo do servidor, enquanto o Home-Gallery delega essa etapa a um servidor de API',
          },
        ],
        note: 'Confirme o preço, a licença e as plataformas atuais de cada app na página dele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Como mantenho a etapa de IA no meu próprio computador?',
            a:
              'Execute a imagem Docker xemle/home-gallery-api-server (amd64 e arm64) e informe o endereço dela em extractor.apiServer.url no gallery.config.yml; a documentação mostra a porta 3001 como exemplo. Você também pode desativar recursos com extractor.apiServer.disable, que aceita similarDetection, objectDetection e faceDetection. Segundo o FAQ, essa configuração funciona em uma instalação nova; em uma instalação existente é preciso desativar os mapeadores de similaridade, objetos e rostos e reconstruir o banco de dados.',
          },
          {
            q: 'Posso usar o Home-Gallery pelo celular?',
            a:
              'O README cita como objetivo ver as próprias mídias pelo celular, e o site lista uma PWA. Nenhum app nativo para celular foi encontrado.',
          },
          {
            q: 'Ele aceita vários usuários?',
            a:
              'O README indica um único usuário como alvo, enquanto a página de configuração descreve usuários, regras de acesso e filtros por usuário. A PromptQuorum não testou instalações com vários usuários.',
          },
          {
            q: 'Como atualizo?',
            a:
              'O guia do binário diz para parar o servidor, substituir o binário e executar o comando de importação antes de iniciar o servidor de novo.',
          },
          {
            q: 'Há login por padrão?',
            a:
              'Não. Segundo o FAQ, a galeria serve as imagens por padrão sem autenticação de usuário. A opção embutida é o HTTP Basic Auth, que o FAQ considera inseguro sem HTTPS; por isso o aviso dele vale se a galeria for acessível além da sua rede doméstica. A PromptQuorum não testou as configurações de autenticação.',
          },
          {
            q: 'Quanto tempo leva a primeira importação e quanto espaço ela exige?',
            a:
              'Segundo o FAQ, a primeira importação pode levar de horas a dias para imagens e de dias a semanas para vídeos, e a pasta de armazenamento com as prévias exige, como regra prática, cerca de 20% do tamanho original. A página de configuração lista database.maxMemory em 2048 MB por padrão e recomenda 4096 MB acima de 50.000 imagens. Esses números vêm da documentação; a PromptQuorum não os mediu.',
          },
          {
            q: 'Ele sincroniza as fotos do celular ou faz backup delas?',
            a:
              'Não. Segundo o FAQ, o Home-Gallery não oferece sincronização de arquivos de dispositivos móveis nem backup das suas imagens; para sincronizar ele recomenda o SyncThing, e para backup ferramentas como BorgBackup ou Restic. Ele diz para fazer backup do events.db (seus eventos de etiquetas manuais) junto com as pastas de configuração e armazenamento; todo o resto pode ser recriado. A PromptQuorum não testou a restauração.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'O Home-Gallery é uma forma gratuita, com licença MIT, de servir um grande acervo de fotos e vídeos a partir do seu próprio servidor, com etiquetas e descoberta por IA. Em contrapartida, a configuração exige um terminal, os recursos de IA enviam imagens de prévia à API pública do projeto, a menos que você hospede o servidor de API, a galeria não tem login por padrão (segundo o FAQ), e nada sobre a qualidade da IA pôde ser verificado aqui. As versões são pouco frequentes, mas recentes: a tag mais recente, v1.22.0, é datada de 7 de novembro de 2026. Serve para quem hospeda por conta própria e se sente à vontade com Docker ou a linha de comando; quem quer um app de clique duplo, backup do celular ou IA totalmente local desde o início deve olhar outras ferramentas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Home-Gallery](https://home-gallery.org/) — visão geral, plataformas e links da documentação, lido em 22 de dezembro de 2026.',
          '[Documentação do Home-Gallery](https://home-gallery.org/docs/index.html) — índice da documentação, lido em 22 de dezembro de 2026; indica que Linux/Debian é a plataforma mais testada e que Mac e Windows quase não foram testados.',
          '[README do Home-Gallery](https://github.com/xemle/home-gallery/blob/master/README.md) — motivação, início rápido, limites e as seções sobre serviços externos e privacidade, lido em 22 de dezembro de 2026.',
          '[FAQ do Home-Gallery](https://home-gallery.org/docs/faq/index.html) — autenticação, backups, API pública, armazenamento e desativação dos recursos de IA, lido em 22 de dezembro de 2026.',
          '[Documentação do servidor de API](https://home-gallery.org/docs/api-server/index.html) — a API pública e a configuração local com Docker, lida em 22 de dezembro de 2026.',
          '[README do servidor de API](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — modelos e backends, lido em 22 de dezembro de 2026.',
          '[Documentação de configuração](https://home-gallery.org/docs/configuration/index.html) — configurações de servidor, autenticação, extrator e banco de dados, lida em 22 de dezembro de 2026.',
          '[Guia de instalação do binário](https://home-gallery.org/docs/install/binary.html) — plataformas, primeira inicialização e notas de atualização, lido em 22 de dezembro de 2026.',
          '[Guia de instalação com Docker Compose](https://home-gallery.org/docs/install/docker-compose.html) — galeria e servidor de API lado a lado, lido em 22 de dezembro de 2026.',
          '[Histórico de alterações](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — datas e mudanças da v1.19.0 à v1.22.0, lido em 22 de dezembro de 2026.',
          '[Home-Gallery no GitHub](https://github.com/xemle/home-gallery/tags) — tags, licença e atividade de commits, lido em 22 de dezembro de 2026.',
          '[Synology Photos](https://www.synology.com/en-global/dsm/feature/photos) — o app de fotos do fabricante de NAS, segundo a página da Synology, lida em 22 de dezembro de 2026.',
          '[Home-Gallery em um NAS Synology (Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — um guia de Docker de terceiros, escrito para a v1.19.0, não testado pela PromptQuorum, lido em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Immich](/pt/power-local-llm/immich-review) — uma biblioteca de fotos auto-hospedada com apps para celular e busca inteligente no servidor.',
          '[Análise do PhotoPrism](/pt/power-local-llm/photoprism-review) — outra biblioteca de fotos auto-hospedada com rótulos de IA integrados.',
          '[Análise do Facet](/pt/power-local-llm/facet-review) — pontuação e seleção local de fotos e uma galeria com agrupamento de rostos.',
          '[Diretório de software de LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA locais.',
          '[Análise do Photoview](/pt/power-local-llm/photoview-review) — uma galeria auto-hospedada baseada em pastas, com reconhecimento facial dentro do servidor.',
          '[Análise do LibrePhotos](/pt/power-local-llm/librephotos-review) — um gerenciador de fotos auto-hospedado com licença MIT, cujos modelos de IA rodam no seu próprio computador ou servidor.',
          '[Análise do Ente Photos](/pt/power-local-llm/ente-photos-review) — armazenamento de fotos com criptografia de ponta a ponta e aprendizado de máquina no próprio dispositivo.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-ar.webp',
    title: 'مراجعة Home-Gallery: معرض صور مستضاف ذاتيًا مع بحث بالذكاء الاصطناعي',
    seoTitle: 'مراجعة Home-Gallery: معرض صور ذاتي الاستضافة وبحث ذكي',
    intro:
      'Home-Gallery معرض ويب مجاني بترخيص MIT تستضيفه بنفسك لتصفّح مجموعات كبيرة من الصور والفيديوهات ووسمها والبحث فيها. تتولى خادم API ميزات الذكاء الاصطناعي فيه (البحث عن صور مشابهة واكتشاف الكائنات والتعرّف على الوجوه)، وبحسب ملف README فإن الخيار الافتراضي هو واجهة API العامة للمشروع. تستند هذه المراجعة إلى موقع المشروع وملف README والوثائق والأسئلة الشائعة وسجل التغييرات والوسوم، وقد قُرئت في 22 ديسمبر 2026.',
    metaDescription:
      'مراجعة Home-Gallery: معرض صور وفيديو مجاني بترخيص MIT مستضاف ذاتيًا مع وسوم وبحث بالذكاء الاصطناعي. التثبيت بملف تنفيذي أو Docker وما تُرسله ميزاته.',
    twitterDescription:
      'مراجعة Home-Gallery: معرض ويب مستضاف ذاتيًا للصور والفيديو. التثبيت بملف تنفيذي أو Docker، وميزات ذكاء اصطناعي تستدعي افتراضيًا واجهة عامة، وكيفية استضافة تلك الواجهة، وما لم تتمكن PromptQuorum من التحقق منه.',
    audience:
      'من يستضيفون خدماتهم بأنفسهم ولديهم أرشيف محلي كبير من الصور والفيديو، ويريدون معرفة جهد التثبيت، وأي خطوة ذكاء اصطناعي تغادر الجهاز افتراضيًا، وكيف يبقى كل شيء محليًا، وما لا تؤكده المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Home-Gallery',
    targetKeywords: [
      'مراجعة home-gallery',
      'معرض صور مستضاف ذاتيا',
      'معرض صور ذاتي الاستضافة التعرف على الوجوه',
      'home gallery xemle github',
      'معرض صور خاص nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery (أحدث وسم v1.22.0، بُني في 7 نوفمبر 2026) معرض ويب مجاني بترخيص MIT تستضيفه بنفسك لمجلدات الصور والفيديوهات الكبيرة، مع الوسوم واكتشاف الصور بالذكاء الاصطناعي.** يعمل بملف تنفيذي يُشغَّل من الطرفية أو بصورة Docker، لا بمثبّت.',
    quickAnswerTop: {
      ar: {
        question: 'هل تعمل ميزات الذكاء الاصطناعي في Home-Gallery على جهازك افتراضيًا؟',
        answer:
          'لا. بحسب ملف README، ترسل ميزات البحث عن صور مشابهة وكشف الأجسام والتعرف على الوجوه صور معاينة إلى الواجهة العامة للمشروع على api.home-gallery.org ما لم تستضف خادم API بنفسك. يذكر المشروع أنه لا تُحفَظ صور ولا بيانات خاصة، ولم تتمكن PromptQuorum من التحقق من ذلك.',
        bullets: [
          'ميزات الذكاء الاصطناعي الثلاث هي البحث عن صور مشابهة وكشف الأجسام والتعرف على الوجوه.',
          'يمكن إيقاف كل منها في ملف الإعدادات.',
          'يستعلم الترميز الجغرافي العكسي من خدمة Nominatim التابعة لـ OpenStreetMap ويرسل الإحداثيات فقط.',
          'صورة خادم API القابلة للاستضافة الذاتية تدعم amd64 وarm64.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Home-Gallery؟', anchor: 'what-is-home-gallery' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات الرئيسية', anchor: 'key-features' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم تتمكن PromptQuorum من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery معرض ويب مستضاف ذاتيًا يقدّم مجلدات الصور والفيديو الخاصة بك إلى المتصفح، مع الوسوم واكتشاف الصور المشابهة والأجسام والوجوه بالذكاء الاصطناعي.',
          },
          {
            type: 'plain-terms',
            text:
              'تشغّل خادمًا صغيرًا على حاسوب أو جهاز NAS، وتحدد له مجلدات وسائطك، ثم تتصفحها وتضع لها وسومًا وتبحث فيها من أي جهاز في شبكتك.',
          },
        ],
        items: [
          'الصيانة: أحدث وسم هو v1.22.0 وقد بُني في 7 نوفمبر 2026، وكان آخر push إلى المستودع في اليوم نفسه، لذا لا ينطبق تحذير المشروع المتوقف. ولا يحتوي المستودع على GitHub Releases.',
          'الجهة المشغّلة: يصفه ملف README بأنه مشروع شخصي في وقت الفراغ بلا أي ضمان، ويذكر ملف LICENSE اسم Sebastian Felis صاحبًا لحقوق النشر.',
          'التثبيت: تنزيل ملف تنفيذي لنظام Linux أو macOS أو Windows (x64) أو استخدام Docker؛ ويلزم استخدام الطرفية.',
          'التكلفة: مجاني؛ ولم نعثر على خطة مدفوعة.',
          'الحجم: يقول ملف README إن قاعدة بيانات الوسائط كاملة تُحمَّل في المتصفح، وأرقام الأحجام موجودة تحت «الميزات الرئيسية».',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'تستند هذه المراجعة إلى موقع المشروع وملف README والوثائق والأسئلة الشائعة وسجل التغييرات وملف README الخاص بخادم API والوسوم، وقد قُرئت في 22 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Home-Gallery، لذا لم تُقيَّم السرعة ولا جودة البحث ولا دقة التعرّف على الوجوه.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'ما هو Home-Gallery؟',
        content: [
          '**Home-Gallery معرض مستضاف ذاتيًا للصور والفيديو التي تبقى في مجلداتك الخاصة.** يذكر ملف README أن وسائط المشروع محفوظة على جهاز NAS في المنزل، وأن المعرض ينبغي أن يكون قريبًا من هذا المصدر، وأن الخدمات السحابية لا تعالج مخاوف الخصوصية.',
          'يستهدف المشروع بحسب README مستخدمين متمرسين في الحاسوب يحلّون مشكلاتهم بأنفسهم، ويضع هدفًا تصميميًا هو مستخدم واحد تُقدَّم له كل الملفات. يقرأ خادم ويب صغير مجلدات وسائطك، وتستخدمه من المتصفح أو كتطبيق ويب قابل للتثبيت.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُوزَّع Home-Gallery كملف تنفيذي جاهز يعمل من سطر الأوامر لأنظمة Linux وmacOS وWindows (إصدارات x64) أو كصورة Docker؛ ولا يوجد مثبّت بنقرتين ولا صفحة في متجر تطبيقات.**',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          {
            'الخيار': 'ملف Linux التنفيذي',
            'مصدر الحصول عليه': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64)، ثم منحه صلاحية التنفيذ',
          },
          {
            'الخيار': 'ملف macOS التنفيذي',
            'مصدر الحصول عليه': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (إصدار x64)',
          },
          {
            'الخيار': 'ملف Windows التنفيذي',
            'مصدر الحصول عليه': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            'الخيار': 'Docker',
            'مصدر الحصول عليه': '[xemle/home-gallery على Docker Hub](https://hub.docker.com/r/xemle/home-gallery)',
          },
          {
            'الخيار': 'التوثيق',
            'مصدر الحصول عليه': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            'الخيار': 'الموقع الإلكتروني',
            'مصدر الحصول عليه': '[home-gallery.org](https://home-gallery.org/) (يوجد فيه رابط لمعرض تجريبي)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'مصدر الحصول عليه': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            'الخيار': 'جميع الإصدارات',
            'مصدر الحصول عليه': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) (كل الإصدارات)',
          },
        ],
        note:
          'النسخة المعتمدة في المراجعة: v1.22.0، وتاريخها 7 نوفمبر 2026 في فهرس التنزيل وسجل التغييرات ووسم git؛ ولا يحتوي المستودع على GitHub Releases. الملفات التنفيذية بنيات x64، وصورة Docker تدعم amd64 وarm64. يتطلب التثبيت طرفية. بحسب دليل تثبيت الملف التنفيذي فإن التشغيل الأول بطيء، وقد يحجب برنامج الأمان في macOS أو Windows التطبيق حتى تسمح به. يوجد دليل من جهة خارجية لتشغيله على Synology NAS عبر Docker (كُتب للإصدار v1.19.0 بحسب صفحته)؛ ولم تختبره PromptQuorum. لم يُعثر على صفحة مستقلة لسياسة الخصوصية في موقع المشروع ولا في الوثائق المقروءة؛ وتوجد البيانات المتعلقة بالخصوصية في README والأسئلة الشائعة وصفحات خادم API. ويغطي [دليل التثبيت](https://home-gallery.org/docs/install/index.html) إعداد Compose، ويسرد فهرس التنزيل أيضًا البنيات غير المستقرة.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع هذه الخطوات ملف README والتوثيق الخاصين بالمشروع؛ ولم تنفذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'نزّل الملف التنفيذي أو اسحب الصورة',
            whyItMatters: 'نزّل الإصدار المناسب لنظامك من فهرس التنزيلات وامنحه صلاحية التنفيذ في Linux أو macOS، أو استخدم البدء السريع بـ Docker من README.',
          },
          {
            title: 'هيّئ الإعدادات بمجلد صورك',
            whyItMatters: 'يأخذ أمر init مجلد وسائط واحدًا أو أكثر ويكتب الملف gallery.config.yml في المجلد الحالي.',
          },
          {
            title: 'شغّل الخادم وافتح المعرض',
            whyItMatters: 'نفّذ أمر الخادم وافتح localhost:3000 في المتصفح؛ وتُستورد وسائطك ما دامت الصفحة مفتوحة.',
          },
          {
            title: 'قرّر أين تعمل خطوة الذكاء الاصطناعي',
            whyItMatters: 'أبقِ الواجهة العامة الافتراضية، أو وجّه المعرض إلى خادم API الخاص بك، أو أوقف ميزات الذكاء الاصطناعي من الإعدادات.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات الرئيسية',
        content: [
          '**كل ما يلي مأخوذ من موقع المشروع أو README أو التوثيق؛ ولم تختبر PromptQuorum أيًّا منه.**',
        ],
        items: [
          '**التصفح.** معرض ويب للصور والفيديو يوصف بأنه ملائم للهاتف، ويُدرجه الموقع كتطبيق قابل للتثبيت (PWA).',
          '**الوسم.** وسم صورة واحدة أو عدة صور معًا.',
          '**الاكتشاف.** بحث عن صور مشابهة يجد غروب الشمس أو الطعام أو المباني بلا وسوم يدوية، إضافة إلى كشف الأجسام وكشف الوجوه والبحث عن وجوه مشابهة.',
          '**دمج المصادر.** تُقدَّم عدة مجلدات وسائط، مثل القرص الصلب وملفات الكاميرا وملفات الهاتف، في معرض واحد.',
          '**الملفات والمصادر.** بحسب الأسئلة الشائعة، تُعالَج صور RAW عبر ملف JPG مرافق أو المعاينة المضمّنة في الملف (تُقرأ بأداة exiftool). ويذكر README أيضًا تحويل ترميز الفيديو وتصدير ملفات XMP المرافقة وتصدير معرض ثابت ومصادر للقراءة فقط أو دون اتصال، وكشف التكرار بحسب المحتوى.',
          '**إعدادات الموارد.** بحسب صفحة الإعدادات، القيمة الافتراضية لـ database.maxMemory هي 2048 MB، ويُوصى بـ 4096 MB عند تجاوز 50,000 صورة. وتذكر الأسئلة الشائعة قاعدة تقريبية هي نحو 20% من الحجم الأصلي لمجلد التخزين الذي يضم المعاينات، وتقول إن الاستيراد الأول قد يستغرق من ساعات إلى أيام للصور ومن أيام إلى أسابيع للفيديوهات.',
        ],
        note:
          'يقول README إن قاعدة البيانات الكاملة تُحمَّل في المتصفح: نحو 100,000 ملف وسائط تعادل قرابة 100 MB من JSON عادي و12 MB مضغوطة، وأبلغ مستخدم عن تشغيل ناجح مع أكثر من 400,000 ملف.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**افتراضيًا تستخدم ميزات البحث عن صور مشابهة وكشف الأجسام والتعرف على الوجوه الواجهة العامة للمشروع على api.home-gallery.org، وبحسب README تُرسَل كل صور المعاينة إليها.** ويضيف README أنه لا تُحفَظ صور ولا بيانات خاصة؛ وهذا تصريح من المشروع لم تتمكن PromptQuorum من التحقق منه. كما يقول README إن هذه الواجهة العامة تدعم الأجهزة ضعيفة القدرة مثل Raspberry Pi.',
          'يمكن تشغيل خادم API محليًا بدلًا من ذلك، بصورة Docker باسم xemle/home-gallery-api-server، وتستطيع إعدادات المعرض الإشارة إليه أو إيقاف كل ميزة ذكاء اصطناعي. لذلك فإن Home-Gallery هجين افتراضيًا، ولا يصبح محليًا إلا إذا استضفت خادم API بنفسك. بحسب README الخاص بخادم API فإن النماذج هي MobileNet v1 للتشابه وCoco SSD لاكتشاف الكائنات وface-api.js لاكتشاف الوجوه، وكلها على TensorFlow.js؛ ويتضمن مثال مخرجات الوجوه مربع الوجه مع قيم للعمر والجنس والتعبير. ولم يُفحص ما الذي يخزّنه Home-Gallery من هذه المخرجات. وفي الترميز الجغرافي العكسي يستعلم المعرض خدمة Nominatim من OpenStreetMap، وبحسب README لا يرسل سوى الإحداثيات الجغرافية. وتصف الأسئلة الشائعة عملية الإرسال نفسها بأنها جميع صور المعاينة منخفضة الدقة.',
          'الوصول: بحسب الأسئلة الشائعة، يقدّم المعرض الصور افتراضيًا دون أي مصادقة للمستخدمين، والمصادقة المدمجة الوحيدة هي HTTP Basic Auth التي تصفها الأسئلة الشائعة بأنها غير آمنة دون HTTPS. وتذكر صفحة الإعدادات أن عنوان الاستماع الافتراضي هو 0.0.0.0 على المنفذ 3000، وبالتالي فما لم تُعدّ مستخدمين أو وكيلًا عكسيًا (reverse proxy)، يمكن لأي جهاز يصل إلى هذا المنفذ فتح المعرض (هذه قراءة PromptQuorum للوثائق). يضيف سجل التغييرات للإصدار 1.22.0 الخيار server.trustProxy مع تعطيل الثقة بالوكلاء افتراضيًا، ويذكر سجل الإصدار 1.21.0 إصلاحًا للوصول التعسفي إلى الملفات عبر source API؛ ولم تقيّم PromptQuorum أيًّا منهما.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'هذه تصريحات المشروع وقراءة PromptQuorum لتوثيقه. لم تُفحص حركة الشبكة ولم تُراجَع الشيفرة المصدرية. قد تُعد صور الأشخاص الذين يمكن التعرّف عليهم بيانات شخصية بموجب قوانين الخصوصية؛ وهذه الصفحة ليست استشارة قانونية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يستضيفون خدماتهم ذاتيًا على جهاز NAS أو خادم منزلي** ويريدون عرض مجلدات صورهم وفيديوهاتهم الحالية في المتصفح بلا حساب سحابي.',
          '**أصحاب الأرشيفات الكبيرة جدًا** الذين يريدون البحث في كل شيء من معرض واحد ويقبلون تحميل الفهرس كاملًا في المتصفح.',
          '**المهتمون بالخصوصية ممن يجيدون Docker** ويرغبون في استضافة خادم API بأنفسهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم تتمكن PromptQuorum من التحقق منه',
        items: [
          '**جودة الذكاء الاصطناعي والسرعة.** يذكر README الخاص بخادم API النماذج (MobileNet v1 وCoco SSD وface-api.js)، لكن لم تُختبر صلة نتائج البحث ولا دقة التعرّف على الوجوه ولا السرعة.',
          '**متطلبات العتاد.** لا تذكر الوثائق حدًّا أدنى لذاكرة RAM أو المعالج للمعرض. وهي تذكر إعدادًا لذاكرة قاعدة البيانات (الافتراضي 2048 MB)، وبحسب README الخاص بخادم API فإن أسرع واجهة خلفية، node، تحتاج إلى معالج يدعم تعليمات AVX، بينما wasm (الافتراضية) وcpu هما الواجهتان الأخريان. ولم يُختبر ما إذا كان جهاز معيّن سريعًا بما يكفي.',
          '**التشغيل المحلي بالكامل.** لم يُختبر التشغيل بخادم API ذاتي الاستضافة وبلا إنترنت.',
          '**Apple Silicon.** المدرج هو إصدار x64 فقط لنظام macOS؛ ولا يُذكر ما إذا كان يعمل على أجهزة Mac الأحدث.',
          '**وتيرة الإصدارات والدعم.** يؤرّخ سجل التغييرات الإصدارات في 5 يناير 2025 و14 أغسطس 2025 و1 مارس 2026 و7 نوفمبر 2026، ويصفه README بأنه مشروع شخصي في وقت الفراغ دون أي ضمان. ولم تُقيَّم أوقات الاستجابة في issues.',
          '**خطوات التثبيت.** الخطوات مأخوذة من التوثيق ولم تنفذها PromptQuorum.',
          '**اختبار المنصات.** تقول الوثائق إن المنصة الأكثر اختبارًا هي Linux/Debian وإن Mac وWindows بالكاد اختُبرتا.',
          '**النسخ الاحتياطي والمزامنة من الهاتف.** بحسب الأسئلة الشائعة لا يوفّر Home-Gallery مزامنة للملفات من الأجهزة المحمولة ولا نسخًا احتياطيًا لصورك. ولم تُختبر الاستعادة من ملفات النسخ الاحتياطي التي تذكرها (events.db مع مجلدي الإعدادات والتخزين).',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        content: [
          'يضم الدليل أربع أدوات أخرى لمكتبات الصور جرت مراجعتها في الفئة نفسها.',
          'تقدّم الشركات المصنّعة لأجهزة NAS تطبيقات صور خاصة بها. تقول صفحة Synology Photos، التي قُرئت في 22 ديسمبر 2026، إن التطبيق يعمل على Synology NAS وليس له مستوى مميز، وينشئ ألبومات تلقائية من التعرّف على الوجوه والكائنات والموقع الجغرافي والوسوم، ويدعم RAW: [Synology Photos](https://www.synology.com/en-global/dsm/feature/photos).',
        ],
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          {
            'التطبيق': '[Immich](/ar/power-local-llm/immich-review)',
            'المنصات': 'خادم (Docker)، iOS، Android، متصفح',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق الأبرز': 'تطبيقات للهاتف مع نسخ احتياطي وبحث ذكي على الخادم؛ ولم تجد PromptQuorum تطبيقًا أصليًا لـ Home-Gallery بل تطبيق ويب فقط',
          },
          {
            'التطبيق': '[PhotoPrism](/ar/power-local-llm/photoprism-review)',
            'المنصات': 'خادم (Docker)، متصفح',
            'السعر / الرخصة': 'Community مجاني / AGPL-3.0',
            'الفرق الأبرز': 'يعمل الذكاء الاصطناعي المدمج للتصنيفات والوجوه على خادمك بحسب مراجعته، بينما يسند Home-Gallery هذه الخطوة إلى خادم API',
          },
          {
            'التطبيق': '[Facet](/ar/power-local-llm/facet-review)',
            'المنصات': 'Docker أو سكربت، متصفح',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأبرز': 'يقيّم الصور ويفرزها على جهازك؛ بينما يركز Home-Gallery على التصفح والوسم والاكتشاف',
          },
          {
            'التطبيق': '[Photoview](/ar/power-local-llm/photoview-review)',
            'المنصات': 'خادم (Docker)، متصفح',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق الأبرز': 'معرض قائم على المجلدات؛ بحسب مراجعته يعمل التعرّف على الوجوه داخل عملية الخادم، بينما يوكل Home-Gallery هذه الخطوة إلى خادم API',
          },
        ],
        note: 'تحقق من السعر والرخصة والمنصات الحالية لكل تطبيق في صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كيف أُبقي خطوة الذكاء الاصطناعي على جهازي؟',
            a:
              'شغّل صورة Docker باسم xemle/home-gallery-api-server (تدعم amd64 وarm64) واكتب عنوانها في extractor.apiServer.url داخل gallery.config.yml؛ وتعرض الوثائق المنفذ 3001 مثالًا. ويمكنك أيضًا إيقاف الميزات عبر extractor.apiServer.disable الذي يقبل similarDetection وobjectDetection وfaceDetection. بحسب الأسئلة الشائعة يعمل هذا الإعداد في التثبيت الجديد؛ أما في تثبيت قائم فيجب تعطيل مُعيِّنات (mappers) التشابه والكائنات والوجوه وإعادة بناء قاعدة البيانات.',
          },
          {
            q: 'هل يمكنني استخدام Home-Gallery من هاتفي؟',
            a:
              'يذكر README عرض وسائطك من الهاتف هدفًا، ويدرج الموقع تطبيق PWA. ولم تجد PromptQuorum تطبيقًا أصليًا للهاتف.',
          },
          {
            q: 'هل يدعم عدة مستخدمين؟',
            a:
              'يضع README مستخدمًا واحدًا هدفًا، بينما تصف صفحة الإعدادات المستخدمين وقواعد الوصول ومرشحات لكل مستخدم. ولم تختبر PromptQuorum إعدادات تعدد المستخدمين.',
          },
          {
            q: 'كيف أُحدّثه؟',
            a:
              'يوصي دليل الملف التنفيذي بإيقاف الخادم واستبدال الملف التنفيذي وتشغيل أمر الاستيراد قبل تشغيل الخادم من جديد.',
          },
          {
            q: 'هل يوجد تسجيل دخول افتراضيًا؟',
            a:
              'لا. بحسب الأسئلة الشائعة يقدّم المعرض الصور افتراضيًا دون أي مصادقة للمستخدمين. والخيار المدمج هو HTTP Basic Auth التي تصفها الأسئلة الشائعة بأنها غير آمنة دون HTTPS، فينطبق تحذيرها إذا كان المعرض متاحًا خارج شبكتك المنزلية. ولم تختبر PromptQuorum إعدادات المصادقة.',
          },
          {
            q: 'كم يستغرق الاستيراد الأول وكم مساحة يحتاج؟',
            a:
              'بحسب الأسئلة الشائعة قد يستغرق الاستيراد الأول من ساعات إلى أيام للصور ومن أيام إلى أسابيع للفيديوهات، ويحتاج مجلد التخزين الذي يضم المعاينات إلى نحو 20% من حجم الوسائط الأصلي كقاعدة تقريبية. وتذكر صفحة الإعدادات أن القيمة الافتراضية لـ database.maxMemory هي 2048 MB وتوصي بـ 4096 MB عند تجاوز 50,000 صورة. هذه الأرقام من الوثائق؛ ولم تقِسها PromptQuorum.',
          },
          {
            q: 'هل يزامن صور الهاتف أو ينسخها احتياطيًا؟',
            a:
              'لا. بحسب الأسئلة الشائعة لا يوفّر Home-Gallery مزامنة للملفات من الأجهزة المحمولة ولا نسخًا احتياطيًا لصورك؛ وتوصي بـ SyncThing للمزامنة وبأدوات مثل BorgBackup أو Restic للنسخ الاحتياطي. وتقول بنسخ events.db (أحداث الوسوم اليدوية) احتياطيًا مع مجلدي الإعدادات والتخزين؛ ويمكن إعادة إنشاء كل ما عدا ذلك. ولم تختبر PromptQuorum الاستعادة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Home-Gallery طريقة مجانية وبترخيص MIT لتقديم أرشيف كبير من الصور والفيديوهات من خادمك الخاص، مع الوسوم والاكتشاف بالذكاء الاصطناعي. في المقابل يتطلب الإعداد طرفية، وترسل ميزات الذكاء الاصطناعي صور المعاينة إلى واجهة API العامة للمشروع ما لم تستضف خادم API بنفسك، ولا يوجد تسجيل دخول افتراضي في المعرض (بحسب الأسئلة الشائعة)، ولم يمكن التحقق هنا من أي شيء عن جودة الذكاء الاصطناعي. الإصدارات غير متكررة لكنها حديثة: أحدث وسم، v1.22.0، مؤرّخ في 7 نوفمبر 2026. وهو مناسب لمن يستضيف خدماته بنفسه ويرتاح لاستخدام Docker أو سطر الأوامر؛ أما من يريد تطبيقًا بنقرتين أو نسخًا احتياطيًا من الهاتف أو ذكاءً اصطناعيًا محليًا بالكامل من البداية فعليه النظر في أدوات أخرى.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Home-Gallery](https://home-gallery.org/) — نظرة عامة والمنصات وروابط الوثائق، قُرئ في 22 ديسمبر 2026.',
          '[وثائق Home-Gallery](https://home-gallery.org/docs/index.html) — فهرس الوثائق، قُرئ في 22 ديسمبر 2026؛ وفيه أن المنصة الأكثر اختبارًا هي Linux/Debian وأن Mac وWindows بالكاد اختُبرتا.',
          '[README الخاص بـ Home-Gallery](https://github.com/xemle/home-gallery/blob/master/README.md) — الدافع والبدء السريع والحدود وقسما الخدمات الخارجية والخصوصية، قُرئ في 22 ديسمبر 2026.',
          '[الأسئلة الشائعة لـ Home-Gallery](https://home-gallery.org/docs/faq/index.html) — المصادقة والنسخ الاحتياطي وواجهة API العامة والتخزين وإيقاف ميزات الذكاء الاصطناعي، قُرئ في 22 ديسمبر 2026.',
          '[وثائق خادم API](https://home-gallery.org/docs/api-server/index.html) — واجهة API العامة وإعداد Docker المحلي، قُرئ في 22 ديسمبر 2026.',
          '[README الخاص بخادم API](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — النماذج والواجهات الخلفية، قُرئ في 22 ديسمبر 2026.',
          '[وثائق الإعدادات](https://home-gallery.org/docs/configuration/index.html) — إعدادات الخادم والمصادقة والمستخرِج وقاعدة البيانات، قُرئ في 22 ديسمبر 2026.',
          '[دليل تثبيت الملف التنفيذي](https://home-gallery.org/docs/install/binary.html) — المنصات والتشغيل الأول وملاحظات الترقية، قُرئ في 22 ديسمبر 2026.',
          '[دليل التثبيت عبر Docker Compose](https://home-gallery.org/docs/install/docker-compose.html) — المعرض وخادم API جنبًا إلى جنب، قُرئ في 22 ديسمبر 2026.',
          '[سجل التغييرات](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — تواريخ الإصدارات والتغييرات من v1.19.0 إلى v1.22.0، قُرئ في 22 ديسمبر 2026.',
          '[Home-Gallery على GitHub](https://github.com/xemle/home-gallery/tags) — الوسوم والترخيص ونشاط الـ commits، قُرئ في 22 ديسمبر 2026.',
          '[Synology Photos](https://www.synology.com/en-global/dsm/feature/photos) — تطبيق الصور الخاص بالشركة المصنّعة لـ NAS بحسب صفحة Synology، قُرئ في 22 ديسمبر 2026.',
          '[Home-Gallery على Synology NAS (Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — دليل Docker من جهة خارجية، كُتب للإصدار v1.19.0 ولم تختبره PromptQuorum، قُرئ في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Immich](/ar/power-local-llm/immich-review) — مكتبة صور مستضافة ذاتيًا مع تطبيقات للهاتف وبحث ذكي على الخادم.',
          '[مراجعة PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور أخرى مستضافة ذاتيًا مع تصنيفات ذكاء اصطناعي مدمجة.',
          '[مراجعة Facet](/ar/power-local-llm/facet-review) — تقييم الصور وفرزها محليًا ومعرض بتجميع الوجوه.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
          '[مراجعة Photoview](/ar/power-local-llm/photoview-review) — معرض مستضاف ذاتيًا قائم على المجلدات مع تعرّف على الوجوه داخل الخادم.',
          '[مراجعة LibrePhotos](/ar/power-local-llm/librephotos-review) — مدير صور مستضاف ذاتيًا بترخيص MIT تعمل نماذج الذكاء الاصطناعي فيه على حاسوبك أو خادمك.',
          '[مراجعة Ente Photos](/ar/power-local-llm/ente-photos-review) — تخزين صور بتشفير تام بين الطرفين مع تعلّم آلي على الجهاز.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-zh.webp',
    title: 'Home-Gallery 评测：支持 AI 搜索的自托管照片图库',
    seoTitle: 'Home-Gallery 评测：自托管照片图库与 AI 搜索',
    intro:
      'Home-Gallery 是一款免费、采用 MIT 许可证的网页图库，由你自己托管，用来浏览、打标签和搜索大量照片与视频。它的 AI 功能（相似图片搜索、物体检测和人脸识别）由 API 服务器完成，而按 README 所述，默认使用的是项目的公共 API。本评测基于 2026 年 12 月 22 日读取的项目官网、README、文档、常见问题、更新日志和标签。',
    metaDescription:
      'Home-Gallery 评测：免费、MIT 许可证的自托管照片与视频图库，支持标签和 AI 搜索。可用二进制文件或 Docker 部署，并说明 AI 功能会发送哪些数据。',
    twitterDescription:
      'Home-Gallery 评测：自托管的照片与视频网页图库。二进制文件或 Docker 部署、默认调用公共 API 的 AI 功能、如何自建该 API，以及 PromptQuorum 未能核实的内容。',
    audience:
      '拥有大量本地照片和视频、自行托管服务的用户，想了解部署成本、默认有哪一步 AI 处理会离开本机、如何保持本地运行，以及哪些内容来源并未确认。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Home-Gallery 评测',
    targetKeywords: [
      'home-gallery 评测',
      '自托管照片图库',
      '自托管照片图库 人脸识别',
      'home gallery xemle github',
      '私有照片图库 nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery（最新标签 v1.22.0，构建于 2026 年 11 月 7 日）是一款免费、采用 MIT 许可证的网页图库，由你自己托管，用于大型照片和视频文件夹，支持标签和 AI 图片发现。** 它通过终端启动的二进制文件或 Docker 镜像运行，而不是安装程序。',
    quickAnswerTop: {
      zh: {
        question: 'Home-Gallery 的 AI 功能默认在你自己的机器上运行吗？',
        answer:
          '不是。按其 README，相似图片搜索、物体检测和人脸识别会把预览图发送到项目的公共 API（api.home-gallery.org），除非你自己运行 API 服务器。项目称不会保留图片或隐私数据，PromptQuorum 无法核实这一点。',
        bullets: [
          '三项 AI 功能是相似图片搜索、物体检测和人脸识别。',
          '每一项都可以在配置文件中关闭。',
          '反向地理编码会向 OpenStreetMap 的 Nominatim 服务查询，只发送坐标。',
          '可自托管的 API 服务器镜像支持 amd64 和 arm64。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Home-Gallery 是什么？', anchor: 'what-is-home-gallery' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '主要功能', anchor: 'key-features' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: 'PromptQuorum 未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery 是一款自托管的网页图库，把你自己的照片和视频文件夹提供给浏览器，支持标签，并用 AI 发现相似图片、物体和人脸。',
          },
          {
            type: 'plain-terms',
            text:
              '你在电脑或 NAS 上启动一个小型服务器，指定媒体文件夹，然后就能在局域网内的任何设备上浏览、打标签和搜索。',
          },
        ],
        items: [
          '维护情况：最新标签是 v1.22.0，构建于 2026 年 11 月 7 日，仓库最近一次推送也在同一天，因此不适用停更警告。该仓库没有 GitHub Releases。',
          '运营方：README 称其为没有任何担保的个人业余项目；LICENSE 文件把 Sebastian Felis 列为版权持有人。',
          '部署：下载适用于 Linux、macOS 或 Windows（x64）的二进制文件，或使用 Docker；需要终端。',
          '费用：免费；未发现付费套餐。',
          '规模：README 称整个媒体数据库会加载到浏览器中；大小数据见“主要功能”。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '本评测基于 2026 年 12 月 22 日读取的项目官网、README、文档、常见问题、更新日志、API 服务器 README 和标签。PromptQuorum 没有安装 Home-Gallery，因此未评估速度、搜索质量和人脸识别准确度。',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'Home-Gallery 是什么？',
        content: [
          '**Home-Gallery 是一款自托管图库，照片和视频仍保存在你自己的文件夹里。** README 说明，项目作者把媒体存放在家中的 NAS 上，希望图库离数据源更近，并认为云服务无法解决其隐私顾虑。',
          'README 面向的是懂电脑、能自己解决问题的用户，并把“只有一个用户、提供所有文件”列为设计目标。一个小型网页服务器读取你的媒体文件夹，你通过浏览器或可安装的网页应用使用它。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Home-Gallery 以适用于 Linux、macOS 和 Windows（x64 版本）的预构建命令行二进制文件或 Docker 镜像形式提供；没有双击安装程序，也没有应用商店页面。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          {
            '选项': 'Linux 二进制文件',
            '获取方式': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64)，下载后赋予可执行权限',
          },
          {
            '选项': 'macOS 二进制文件',
            '获取方式': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64)（x64 版本）',
          },
          {
            '选项': 'Windows 二进制文件',
            '获取方式': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            '选项': 'Docker',
            '获取方式': '[Docker Hub 上的 xemle/home-gallery](https://hub.docker.com/r/xemle/home-gallery)；[安装指南](https://home-gallery.org/docs/install/index.html)涵盖 Compose',
          },
          {
            '选项': '文档',
            '获取方式': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            '选项': '官网',
            '获取方式': '[home-gallery.org](https://home-gallery.org/)（页面中链接了演示图库）',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery)（MIT）',
          },
          {
            '选项': '所有构建',
            '获取方式': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist) 列出所有版本和不稳定构建',
          },
        ],
        note:
          '评测版本：v1.22.0，下载索引、更新日志和 git 标签上的日期均为 2026 年 11 月 7 日；该仓库没有 GitHub Releases。二进制文件是 x64 构建，Docker 镜像支持 amd64 和 arm64。安装需要终端。根据二进制安装指南，首次启动较慢，macOS 或 Windows 的安全软件可能拦截该应用，需要手动放行。有一份第三方指南介绍如何在 Synology NAS 上用 Docker 运行它（按其页面所述为 v1.19.0 编写）；PromptQuorum 没有测试过。在项目网站和已阅读的文档中没有找到独立的隐私政策页面；隐私相关说明见 README、常见问题和 API 服务器页面。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤依据项目的 README 和文档，PromptQuorum 未实际执行。**',
        ],
        numberedItems: [
          {
            title: '下载二进制文件或拉取镜像',
            whyItMatters: '从下载索引获取适合你系统的构建，在 Linux 或 macOS 上赋予可执行权限，或使用 README 中的 Docker 快速开始。',
          },
          {
            title: '用你的照片文件夹初始化配置',
            whyItMatters: 'init 命令接受一个或多个媒体文件夹，并在当前目录写入 gallery.config.yml。',
          },
          {
            title: '启动服务器并打开图库',
            whyItMatters: '运行服务器命令，在浏览器中打开 localhost:3000；页面打开期间，媒体会被导入。',
          },
          {
            title: '决定 AI 步骤在哪里运行',
            whyItMatters: '保留默认的公共 API，把图库指向你自己的 API 服务器，或在配置中关闭 AI 功能。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下各项均来自项目官网、README 或文档，PromptQuorum 没有测试其中任何一项。**',
        ],
        items: [
          '**浏览。** 照片和视频的网页图库，被描述为适合手机使用，官网列出可安装（PWA）。',
          '**标签。** 可为单张或多张图片打标签。',
          '**发现。** 相似图片搜索，无需手动标签即可找到日落、食物或建筑，另有物体检测、人脸检测和相似人脸搜索。',
          '**合并来源。** 多个媒体文件夹（如硬盘、相机文件和手机文件）可在同一个图库中提供。',
          '**文件与来源。** 按常见问题所述，RAW 图片通过 JPG 附属文件或文件内嵌的预览图（用 exiftool 读取）处理。README 还列出了视频转码、XMP 附属文件导出、静态图库导出、只读和离线来源，以及按内容检测重复文件。',
          '**资源设置。** 按配置页面所述，database.maxMemory 默认值为 2048 MB，超过 5 万张图片时建议 4096 MB。常见问题给出的经验值是：带预览的存储文件夹约为原始大小的 20%，并称首次导入图片可能需要数小时到数天，视频则需要数天到数周。',
        ],
        note:
          'README 称整个数据库会加载到浏览器中：约 10 万个媒体文件对应约 100 MB 的纯 JSON，压缩后约 12 MB，并有用户报告成功运行了超过 40 万个文件。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**默认情况下，相似图片搜索、物体检测和人脸识别使用项目位于 api.home-gallery.org 的公共 API，按 README 所述，所有预览图都会发送到那里。** README 补充说不会保留图片或隐私数据；这是项目自己的说法，PromptQuorum 无法核实。README 还提到，这个公共 API 支持树莓派（Raspberry Pi）等低性能设备。',
          'API 服务器也可以作为 Docker 镜像 xemle/home-gallery-api-server 在本地运行，图库配置可以指向它，或关闭每一项 AI 功能。因此 Home-Gallery 开箱即为混合模式，自行托管 API 服务器后才是本地模式。按 API 服务器 README 所述，所用模型为：相似度用 MobileNet v1，物体检测用 Coco SSD，人脸检测用 face-api.js，均基于 TensorFlow.js；其人脸检测输出示例包含人脸框以及年龄、性别和表情的分值。Home-Gallery 会从这些输出中保存什么，未作检查。反向地理编码时，图库会向 OpenStreetMap 的 Nominatim 服务查询，按 README 只传输地理坐标。常见问题把同一传输表述为所有低分辨率预览图。',
          '访问方面：按常见问题所述，图库默认不经任何用户认证就提供图片，内置的认证只有 HTTP Basic 认证，常见问题称其在没有 HTTPS 时不安全。配置页面记载的默认监听地址是 0.0.0.0、端口 3000，因此除非你配置用户或反向代理，能连到该端口的任何设备都能打开图库（这是 PromptQuorum 对文档的理解）。1.22.0 的更新日志新增了 server.trustProxy 选项，默认不信任代理；1.21.0 的更新日志列出了对通过 source API 任意访问文件问题的修复；PromptQuorum 没有评估这两项。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '以上是项目的说法，以及 PromptQuorum 对其文档的理解。未检查网络流量，也未审计源代码。可识别个人的照片在隐私法律下可能属于个人数据；本页面不构成法律意见。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有 NAS 或家用服务器的自托管用户**，希望不用云账号，就在浏览器中提供现有的照片和视频文件夹。',
          '**拥有超大档案库的用户**，希望在一个图库中搜索全部内容，并能接受整个索引加载到浏览器中。',
          '**重视隐私且会用 Docker 的用户**，愿意自己托管 API 服务器。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum 未能核实的内容',
        items: [
          '**AI 质量与速度。** API 服务器 README 列出了模型（MobileNet v1、Coco SSD 和 face-api.js），但搜索相关性、人脸识别准确度和速度均未测试。',
          '**硬件需求。** 文档没有给出图库本身的最低内存或 CPU 要求，只给出数据库内存设置（默认 2048 MB）；按 API 服务器 README 所述，其最快的后端 node 需要支持 AVX 指令的 CPU，wasm（默认）和 cpu 是另外两个后端。具体设备是否足够快，未测试。',
          '**完全本地运行。** 使用自托管 API 服务器且断网的运行方式未测试。',
          '**Apple Silicon。** macOS 只列出了 x64 构建；文中没有说明它能否在较新的 Mac 上运行。',
          '**发布节奏与支持。** 更新日志把版本日期记为 2025 年 1 月 5 日、2025 年 8 月 14 日、2026 年 3 月 1 日和 2026 年 11 月 7 日，README 称其为没有任何担保的个人业余项目。Issue 的响应时间未评估。',
          '**安装步骤。** 这些步骤来自文档，PromptQuorum 没有执行。',
          '**各平台的测试情况。** 文档称测试最充分的平台是 Linux/Debian，Mac 和 Windows 几乎没有测试。',
          '**备份与手机同步。** 按常见问题所述，Home-Gallery 不提供来自移动设备的文件同步，也不备份你的图片。从其所列备份文件（events.db 加配置和存储文件夹）恢复的过程未测试。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        content: [
          '目录中同一细分领域还有四款已评测的照片库工具。',
          'NAS 厂商自带照片应用。2026 年 12 月 22 日读取的 Synology Photos 页面称，该应用运行在 Synology NAS 上，没有高级版，会根据人脸和物体识别、地理位置和标签自动生成相册，并支持 RAW：[Synology Photos](https://www.synology.com/en-global/dsm/feature/photos)。',
        ],
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Immich](/zh/power-local-llm/immich-review)',
            '平台': '服务器（Docker）、iOS、Android、浏览器',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '手机应用支持备份，服务器端有智能搜索；未发现 Home-Gallery 的原生应用，只有网页应用',
          },
          {
            '应用': '[PhotoPrism](/zh/power-local-llm/photoprism-review)',
            '平台': '服务器（Docker）、浏览器',
            '价格 / 许可证': '免费 Community / AGPL-3.0',
            '主要区别': '据其评测，内置 AI 的标签和人脸识别在你的服务器上运行，而 Home-Gallery 把这一步交给 API 服务器',
          },
          {
            '应用': '[Facet](/zh/power-local-llm/facet-review)',
            '平台': 'Docker 或脚本、浏览器',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '在你自己的机器上为照片评分和筛选；Home-Gallery 侧重浏览、标签和发现',
          },
          {
            '应用': '[Photoview](/zh/power-local-llm/photoview-review)',
            '平台': '服务器（Docker）、浏览器',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '基于文件夹的图库；据其评测，人脸识别在服务器进程内运行，而 Home-Gallery 把这一步交给 API 服务器',
          },
        ],
        note: '请在各应用自己的页面确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '怎样让 AI 步骤留在我自己的机器上？',
            a:
              '运行 Docker 镜像 xemle/home-gallery-api-server（支持 amd64 和 arm64），并在 gallery.config.yml 的 extractor.apiServer.url 中填入它的地址；文档给出了端口 3001 的示例。也可以用 extractor.apiServer.disable 关闭功能，可选值为 similarDetection、objectDetection 和 faceDetection。按常见问题所述，该设置适用于全新安装；已有的安装还需要停用相似度、物体和人脸这三个映射器，并重建数据库。',
          },
          {
            q: '可以在手机上使用 Home-Gallery 吗？',
            a:
              'README 把在手机上查看自己的媒体列为目标，官网列出了 PWA。未发现原生手机应用。',
          },
          {
            q: '它支持多个用户吗？',
            a:
              'README 以一个用户为目标，而配置页面介绍了用户、访问规则和按用户设置的过滤器。PromptQuorum 没有测试多用户配置。',
          },
          {
            q: '如何更新？',
            a:
              '二进制安装指南说明：先停止服务器，替换二进制文件，并在重新启动服务器之前运行导入命令。',
          },
          {
            q: '默认有登录吗？',
            a:
              '没有。按常见问题所述，图库默认不经任何用户认证就提供图片。内置选项是 HTTP Basic 认证，常见问题称其在没有 HTTPS 时不安全，因此如果图库能从家庭网络之外访问，这一警告就适用。PromptQuorum 没有测试认证设置。',
          },
          {
            q: '首次导入要多久，需要多少空间？',
            a:
              '按常见问题所述，首次导入图片可能需要数小时到数天，视频则需要数天到数周；带预览的存储文件夹按经验值需要约原始媒体大小的 20%。配置页面把 database.maxMemory 默认值列为 2048 MB，并建议超过 5 万张图片时使用 4096 MB。这些数字来自文档，PromptQuorum 没有测量。',
          },
          {
            q: '它能同步手机照片或备份照片吗？',
            a:
              '不能。按常见问题所述，Home-Gallery 不提供来自移动设备的文件同步，也不备份你的图片；它推荐用 SyncThing 同步，用 BorgBackup 或 Restic 等工具备份。它称应备份 events.db（你手动打的标签事件）以及配置和存储文件夹，其余内容都可以重新生成。PromptQuorum 没有测试恢复过程。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Home-Gallery 是一种免费、采用 MIT 许可证的方式，可以从你自己的服务器提供大型照片和视频档案，并带有标签和 AI 发现功能。另一方面，部署需要终端，除非你自己托管 API 服务器，否则 AI 功能会把预览图发送到项目的公共 API，图库默认没有登录（按常见问题所述），而且关于 AI 质量的说法这里都无法核实。版本发布不频繁，但并不过时：最新标签 v1.22.0 的日期是 2026 年 11 月 7 日。它适合习惯使用 Docker 或命令行的自托管用户；想要双击即用的应用、手机备份或开箱即完全本地的 AI 的用户，应该另选其他工具。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Home-Gallery 官网](https://home-gallery.org/) — 概览、平台和文档链接，2026 年 12 月 22 日读取。',
          '[Home-Gallery 文档](https://home-gallery.org/docs/index.html) — 文档索引，2026 年 12 月 22 日读取；其中称测试最充分的平台是 Linux/Debian，Mac 和 Windows 几乎没有测试。',
          '[Home-Gallery README](https://github.com/xemle/home-gallery/blob/master/README.md) — 动机、快速开始、限制，以及外部服务与隐私章节，2026 年 12 月 22 日读取。',
          '[Home-Gallery 常见问题](https://home-gallery.org/docs/faq/index.html) — 认证、备份、公共 API、存储以及关闭 AI 功能，2026 年 12 月 22 日读取。',
          '[API 服务器文档](https://home-gallery.org/docs/api-server/index.html) — 公共 API 与本地 Docker 部署，2026 年 12 月 22 日读取。',
          '[API 服务器 README](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — 模型与后端，2026 年 12 月 22 日读取。',
          '[配置文档](https://home-gallery.org/docs/configuration/index.html) — 服务器、认证、提取器和数据库设置，2026 年 12 月 22 日读取。',
          '[二进制安装指南](https://home-gallery.org/docs/install/binary.html) — 平台、首次启动和升级说明，2026 年 12 月 22 日读取。',
          '[Docker Compose 安装指南](https://home-gallery.org/docs/install/docker-compose.html) — 图库与 API 服务器并排部署，2026 年 12 月 22 日读取。',
          '[更新日志](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — v1.19.0 到 v1.22.0 的发布日期和改动，2026 年 12 月 22 日读取。',
          '[GitHub 上的 Home-Gallery](https://github.com/xemle/home-gallery/tags) — 标签、许可证和提交活动，2026 年 12 月 22 日读取。',
          '[Synology Photos](https://www.synology.com/en-global/dsm/feature/photos) — NAS 厂商自己的照片应用，据 Synology 页面，2026 年 12 月 22 日读取。',
          '[在 Synology NAS 上运行 Home-Gallery（Marius Hosting）](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — 第三方 Docker 指南，为 v1.19.0 编写，PromptQuorum 未测试，2026 年 12 月 22 日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Immich 评测](/zh/power-local-llm/immich-review) — 自托管照片库，带手机应用和服务器端智能搜索。',
          '[PhotoPrism 评测](/zh/power-local-llm/photoprism-review) — 另一款内置 AI 标签的自托管照片库。',
          '[Facet 评测](/zh/power-local-llm/facet-review) — 本地照片评分、筛选和带人脸分组的图库。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
          '[Photoview 评测](/zh/power-local-llm/photoview-review) — 基于文件夹的自托管图库，人脸识别在服务器内运行。',
          '[LibrePhotos 评测](/zh/power-local-llm/librephotos-review) — 采用 MIT 许可证的自托管照片管理器，AI 模型在你自己的电脑或服务器上运行。',
          '[Ente Photos 评测](/zh/power-local-llm/ente-photos-review) — 端到端加密的照片存储，机器学习在设备上运行。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Image & Video Generation',
    heroImage: '/images/home-gallery-review-hero-ko.webp',
    title: 'Home-Gallery 리뷰: AI 검색을 갖춘 셀프 호스팅 사진 갤러리',
    seoTitle: 'Home-Gallery 리뷰: 셀프 호스팅 사진 갤러리, AI 검색',
    intro:
      'Home-Gallery는 많은 사진과 동영상을 둘러보고 태그를 붙이고 검색하기 위해 직접 운영하는 무료 MIT 라이선스 웹 갤러리입니다. AI 기능(유사 이미지 검색, 객체 감지, 얼굴 인식)은 API 서버가 처리하며, README에 따르면 기본값은 프로젝트의 공개 API입니다. 이 리뷰는 2026년 12월 22일에 읽은 웹사이트, README, 문서, FAQ, 변경 이력, 태그를 바탕으로 합니다.',
    metaDescription:
      'Home-Gallery 리뷰: 태그와 AI 검색을 갖춘 무료 MIT 라이선스 셀프 호스팅 사진·동영상 갤러리. 바이너리 또는 Docker로 설치하고, AI가 보내는 데이터도 정리했습니다.',
    twitterDescription:
      'Home-Gallery 리뷰: 셀프 호스팅 사진·동영상 웹 갤러리. 바이너리 또는 Docker 설치, 기본적으로 공개 API를 호출하는 AI 기능, 그 API를 직접 운영하는 방법, 확인하지 못한 사항을 정리했습니다.',
    audience:
      '로컬에 사진과 동영상 보관함이 크고 셀프 호스팅을 하는 분들 중, 설치에 드는 수고, 기본적으로 기기 밖으로 나가는 AI 단계, 로컬로 유지하는 방법, 출처가 확인해 주지 않는 내용을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Home-Gallery 리뷰',
    targetKeywords: [
      'home-gallery 리뷰',
      '셀프 호스팅 사진 갤러리',
      '셀프 호스팅 사진 갤러리 얼굴 인식',
      'home gallery xemle github',
      '프라이빗 사진 갤러리 nas',
      'api.home-gallery.org',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**Home-Gallery(최신 태그 v1.22.0, 2026년 11월 7일 빌드)는 큰 사진·동영상 폴더를 위해 직접 운영하는 무료 MIT 라이선스 웹 갤러리로, 태그와 AI 이미지 탐색을 제공합니다.** 설치 프로그램이 아니라 터미널에서 시작하는 바이너리 또는 Docker 이미지로 실행합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Home-Gallery의 AI 기능은 기본적으로 내 컴퓨터에서 실행됩니까?',
        answer:
          '아닙니다. README에 따르면 유사 이미지 검색, 객체 감지, 얼굴 인식은 API 서버를 직접 운영하지 않는 한 미리보기 이미지를 프로젝트의 공개 API(api.home-gallery.org)로 보냅니다. 프로젝트는 이미지나 개인 데이터를 보관하지 않는다고 밝히지만, PromptQuorum은 이를 확인하지 못했습니다.',
        bullets: [
          'AI 기능은 유사 이미지 검색, 객체 감지, 얼굴 인식 세 가지입니다.',
          '각 기능은 설정 파일에서 끌 수 있습니다.',
          '역지오코딩은 OpenStreetMap의 Nominatim 서비스에 좌표만 보내 조회합니다.',
          '직접 운영할 수 있는 API 서버 이미지는 amd64와 arm64를 지원합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Home-Gallery란?', anchor: 'what-is-home-gallery' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '주요 기능', anchor: 'key-features' },
      { label: '데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 제품과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Home-Gallery는 내 사진·동영상 폴더를 브라우저로 제공하는 셀프 호스팅 웹 갤러리로, 태그와 함께 AI 기반의 유사 이미지·객체·얼굴 탐색을 지원합니다.',
          },
          {
            type: 'plain-terms',
            text:
              '컴퓨터나 NAS에서 작은 서버를 실행하고 미디어 폴더를 지정하면, 네트워크 안의 어떤 기기에서든 둘러보고 태그를 붙이고 검색할 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 최신 태그는 v1.22.0으로 2026년 11월 7일에 빌드되었고 저장소의 마지막 푸시도 같은 날이므로 개발 중단 경고는 적용되지 않습니다. 저장소에는 GitHub Releases가 없습니다.',
          '운영 주체: README는 보증이 전혀 없는 개인 취미·여가 프로젝트라고 설명하며, LICENSE 파일은 Sebastian Felis를 저작권자로 적고 있습니다.',
          '설치: Linux, macOS, Windows(x64)용 바이너리를 내려받거나 Docker를 사용하며, 터미널이 필요합니다.',
          '비용: 무료이며, 유료 요금제는 찾지 못했습니다.',
          '규모: README에 따르면 미디어 데이터베이스 전체가 브라우저에 로드되며, 크기 수치는 주요 기능 항목에 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '이 리뷰는 2026년 12월 22일에 읽은 프로젝트의 웹사이트, README, 문서, FAQ, 변경 이력, API 서버 README, 태그를 바탕으로 합니다. PromptQuorum은 Home-Gallery를 설치하지 않았으므로 속도, 검색 품질, 얼굴 인식 정확도는 평가하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-home-gallery',
        title: 'Home-Gallery란?',
        content: [
          '**Home-Gallery는 내 폴더에 그대로 두는 사진과 동영상을 제공하는 셀프 호스팅 갤러리입니다.** README에 따르면 제작자는 집의 NAS에 미디어를 보관하고, 갤러리를 그 원본 가까이에 두고 싶었으며, 클라우드 서비스로는 개인정보 우려가 해소되지 않는다고 판단했습니다.',
          'README는 스스로 문제를 해결하는 컴퓨터에 능숙한 사용자를 대상으로 하며, 모든 파일을 제공받는 사용자 한 명을 설계 목표로 둡니다. 작은 웹 서버가 미디어 폴더를 읽고, 사용자는 브라우저나 설치할 수 있는 웹 앱으로 이용합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Home-Gallery는 Linux, macOS, Windows용(x64 빌드) 빌드된 명령줄 바이너리 또는 Docker 이미지로 제공되며, 더블클릭 설치 프로그램이나 앱 스토어 등록은 없습니다.**',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          {
            '옵션': 'Linux 바이너리',
            '입수 방법': '[home-gallery-latest-linux-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-linux-x64), 내려받은 뒤 실행 권한 부여',
          },
          {
            '옵션': 'macOS 바이너리',
            '입수 방법': '[home-gallery-latest-darwin-x64](https://dl.home-gallery.org/dist/latest/home-gallery-latest-darwin-x64) (x64 빌드)',
          },
          {
            '옵션': 'Windows 바이너리',
            '입수 방법': '[home-gallery-latest-win-x64.exe](https://dl.home-gallery.org/dist/latest/home-gallery-latest-win-x64.exe)',
          },
          {
            '옵션': 'Docker',
            '입수 방법': '[Docker Hub의 xemle/home-gallery](https://hub.docker.com/r/xemle/home-gallery), [설치 가이드](https://home-gallery.org/docs/install/index.html)에 Compose 설명이 있습니다',
          },
          {
            '옵션': '문서',
            '입수 방법': '[home-gallery.org/docs](https://home-gallery.org/docs/index.html)',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[home-gallery.org](https://home-gallery.org/) (데모 갤러리 링크 있음)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/xemle/home-gallery](https://github.com/xemle/home-gallery) (MIT)',
          },
          {
            '옵션': '모든 빌드',
            '입수 방법': '[dl.home-gallery.org/dist](https://dl.home-gallery.org/dist)에 모든 버전과 불안정 빌드가 나열되어 있습니다',
          },
        ],
        note:
          '리뷰한 버전: v1.22.0으로, 다운로드 색인, 변경 이력, git 태그 모두 2026년 11월 7일로 표시됩니다. 저장소에 GitHub Releases는 없습니다. 바이너리는 x64 빌드이며 Docker 이미지는 amd64와 arm64를 지원합니다. 설치에는 터미널이 필요합니다. 바이너리 설치 가이드에 따르면 첫 실행은 느리며, macOS나 Windows의 보안 소프트웨어가 앱을 차단해 직접 허용해야 할 수 있습니다. Synology NAS에서 Docker로 실행하는 제3자 가이드가 있습니다(해당 페이지에 따르면 v1.19.0용으로 작성). PromptQuorum은 이를 테스트하지 않았습니다. 프로젝트 사이트와 읽은 문서에서 별도의 개인정보 처리방침 페이지는 찾지 못했고, 개인정보 관련 설명은 README, FAQ, API 서버 페이지에 있습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**아래 단계는 프로젝트의 README와 문서를 따른 것이며, PromptQuorum이 직접 실행하지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '바이너리를 내려받거나 이미지를 가져옵니다',
            whyItMatters: '다운로드 색인에서 내 시스템용 빌드를 받아 Linux나 macOS에서는 실행 권한을 주거나, README의 Docker 빠른 시작을 사용합니다.',
          },
          {
            title: '사진 폴더로 설정을 초기화합니다',
            whyItMatters: 'init 명령에 미디어 폴더를 하나 이상 지정하면 현재 디렉터리에 gallery.config.yml이 만들어집니다.',
          },
          {
            title: '서버를 시작하고 갤러리를 엽니다',
            whyItMatters: '서버 명령을 실행하고 브라우저에서 localhost:3000을 엽니다. 페이지를 열어 둔 동안 미디어가 가져와집니다.',
          },
          {
            title: 'AI 단계를 어디서 실행할지 정합니다',
            whyItMatters: '기본 공개 API를 그대로 쓰거나, 갤러리가 내 API 서버를 가리키게 하거나, 설정에서 AI 기능을 끕니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래 내용은 모두 프로젝트의 웹사이트, README, 문서에서 가져온 것이며, PromptQuorum이 테스트한 것은 없습니다.**',
        ],
        items: [
          '**둘러보기.** 사진과 동영상을 위한 웹 갤러리로, 모바일 친화적이라고 설명되며 웹사이트에는 설치 가능(PWA)으로 나와 있습니다.',
          '**태그.** 이미지 한 장 또는 여러 장에 한꺼번에 태그를 붙일 수 있습니다.',
          '**탐색.** 수동 태그 없이 노을, 음식, 건물 등을 찾는 유사 이미지 검색과 함께 객체 감지, 얼굴 감지, 비슷한 얼굴 검색이 있습니다.',
          '**여러 소스 통합.** 하드 디스크, 카메라 파일, 휴대폰 파일 등 여러 미디어 폴더를 하나의 갤러리로 제공합니다.',
          '**파일과 소스.** FAQ에 따르면 RAW 이미지는 JPG 사이드카 파일 또는 파일에 내장된 미리보기(exiftool로 읽음)로 처리됩니다. README에는 동영상 트랜스코딩, XMP 사이드카 내보내기, 정적 갤러리 내보내기, 읽기 전용·오프라인 소스, 내용 기반 중복 감지도 나와 있습니다.',
          '**리소스 설정.** 설정 페이지에 따르면 database.maxMemory의 기본값은 2048 MB이며, 이미지가 5만 장을 넘으면 4096 MB가 권장됩니다. FAQ는 미리보기를 담은 저장 폴더에 대해 원본 크기의 약 20%라는 경험칙을 제시하고, 첫 가져오기는 이미지는 몇 시간에서 며칠, 동영상은 며칠에서 몇 주가 걸릴 수 있다고 말합니다.',
        ],
        note:
          'README에 따르면 전체 데이터베이스가 브라우저에 로드됩니다. 미디어 약 10만 개는 일반 JSON으로 약 100 MB, 압축하면 약 12 MB이며, 40만 개가 넘는 파일로 성공적으로 설치했다는 사용자 보고가 있습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**기본적으로 유사 이미지 검색, 객체 감지, 얼굴 인식은 api.home-gallery.org의 프로젝트 공개 API를 사용하며, README에 따르면 모든 미리보기 이미지가 그곳으로 전송됩니다.** README는 이미지나 개인 데이터를 보관하지 않는다고 덧붙이지만, 이는 프로젝트의 설명이며 PromptQuorum은 확인하지 못했습니다. README는 또한 이 공개 API가 Raspberry Pi 같은 저사양 기기를 지원한다고 말합니다.',
          'API 서버는 대신 Docker 이미지 xemle/home-gallery-api-server로 로컬에서 실행할 수 있고, 갤러리 설정에서 그 서버를 지정하거나 각 AI 기능을 끌 수 있습니다. 따라서 Home-Gallery는 기본 상태에서는 하이브리드이고, API 서버를 직접 운영하면 로컬이 됩니다. API 서버 README에 따르면 모델은 유사도에 MobileNet v1, 객체 감지에 Coco SSD, 얼굴 감지에 face-api.js이며, 모두 TensorFlow.js 기반입니다. 얼굴 감지 출력 예시에는 얼굴 상자와 나이, 성별, 표정 점수가 들어 있습니다. Home-Gallery가 그 출력에서 무엇을 저장하는지는 확인하지 않았습니다. 역지오코딩에서는 갤러리가 OpenStreetMap의 Nominatim 서비스에 조회하며, README에 따르면 지리 좌표만 전송합니다. FAQ는 같은 전송을 모든 저해상도 미리보기 이미지라고 표현합니다.',
          '접근: FAQ에 따르면 갤러리는 기본적으로 사용자 인증 없이 이미지를 제공하고, 내장 인증은 HTTP Basic 인증뿐이며 FAQ는 HTTPS 없이는 안전하지 않다고 말합니다. 설정 페이지에는 기본 수신 주소가 0.0.0.0, 포트가 3000으로 문서화되어 있으므로, 사용자나 리버스 프록시를 설정하지 않으면 그 포트에 닿는 모든 것이 갤러리를 열 수 있습니다(문서에 대한 PromptQuorum의 해석). 1.22.0 변경 이력에는 프록시 신뢰가 기본적으로 꺼진 server.trustProxy 옵션의 추가가, 1.21.0 변경 이력에는 source API를 통한 임의 파일 접근의 수정이 기재되어 있습니다. PromptQuorum은 둘 다 평가하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '이는 프로젝트의 설명과 문서에 대한 PromptQuorum의 해석입니다. 네트워크 트래픽은 점검하지 않았고 소스 코드도 감사하지 않았습니다. 신원을 식별할 수 있는 사람의 사진은 개인정보 보호법상 개인정보에 해당할 수 있으며, 이 페이지는 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**NAS나 홈 서버로 셀프 호스팅하는 분.** 클라우드 계정 없이 기존 사진·동영상 폴더를 브라우저로 제공하고 싶은 경우.',
          '**아주 큰 보관함을 가진 분.** 모든 것을 하나의 갤러리에서 검색하고 싶고, 색인 전체가 브라우저에 로드되는 것을 감수할 수 있는 경우.',
          '**Docker를 다룰 수 있는 개인정보 중시 사용자.** API 서버를 직접 운영할 의향이 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**AI 품질과 속도.** API 서버 README에 모델(MobileNet v1, Coco SSD, face-api.js)이 나와 있지만, 검색 관련도, 얼굴 인식 정확도, 속도는 테스트하지 않았습니다.',
          '**하드웨어 요구 사항.** 문서에는 갤러리의 RAM·CPU 최소 사양이 나와 있지 않습니다. 데이터베이스 메모리 설정(기본 2048 MB)은 나와 있고, API 서버 README에 따르면 가장 빠른 백엔드인 node에는 AVX 명령을 지원하는 CPU가 필요하며 wasm(기본값)과 cpu가 다른 백엔드입니다. 특정 기기가 충분히 빠른지는 테스트하지 않았습니다.',
          '**완전한 로컬 운영.** 직접 운영하는 API 서버로 인터넷 없이 쓰는 경우는 테스트하지 않았습니다.',
          '**Apple Silicon.** macOS용으로는 x64 빌드만 나와 있으며, 최신 Mac에서 실행되는지는 명시되어 있지 않습니다.',
          '**릴리스 주기와 지원.** 변경 이력의 날짜는 2025년 1월 5일, 2025년 8월 14일, 2026년 3월 1일, 2026년 11월 7일이며, README는 보증이 전혀 없는 개인 여가 프로젝트라고 설명합니다. 이슈 응답 시간은 평가하지 않았습니다.',
          '**설치 단계.** 단계는 문서에서 가져온 것이며 PromptQuorum이 실행하지 않았습니다.',
          '**플랫폼별 테스트.** 문서는 가장 많이 테스트된 플랫폼이 Linux/Debian이며 Mac과 Windows는 거의 테스트되지 않았다고 말합니다.',
          '**백업과 모바일 동기화.** FAQ에 따르면 Home-Gallery는 모바일 기기의 파일 동기화도, 사진 백업도 제공하지 않습니다. FAQ가 언급한 백업 파일(events.db와 설정·저장 폴더)로 복원하는 과정은 테스트하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        content: [
          '디렉터리에는 같은 분야에서 리뷰한 사진 라이브러리 도구가 네 가지 더 있습니다.',
          'NAS 제조사는 자체 사진 앱을 제공합니다. 2026년 12월 22일에 읽은 Synology Photos 페이지에 따르면 이 앱은 Synology NAS에서 실행되고, 프리미엄 요금제가 없으며, 얼굴·객체 인식, 위치 정보, 태그로 자동 앨범을 만들고, RAW를 지원합니다: [Synology Photos](https://www.synology.com/ko-kr/dsm/feature/photos).',
        ],
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          {
            '앱': '[Immich](/ko/power-local-llm/immich-review)',
            '플랫폼': '서버(Docker), iOS, Android, 브라우저',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이점': '휴대폰 백업 앱과 서버 측 스마트 검색을 제공합니다. Home-Gallery의 네이티브 앱은 찾지 못했고 웹 앱만 있습니다',
          },
          {
            '앱': '[PhotoPrism](/ko/power-local-llm/photoprism-review)',
            '플랫폼': '서버(Docker), 브라우저',
            '가격 / 라이선스': '무료 Community / AGPL-3.0',
            '핵심 차이점': '리뷰에 따르면 라벨과 얼굴용 내장 AI가 내 서버에서 실행되지만, Home-Gallery는 이 단계를 API 서버에 맡깁니다',
          },
          {
            '앱': '[Facet](/ko/power-local-llm/facet-review)',
            '플랫폼': 'Docker 또는 스크립트, 브라우저',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이점': '내 컴퓨터에서 사진을 점수화하고 선별합니다. Home-Gallery는 둘러보기, 태그, 탐색에 집중합니다',
          },
          {
            '앱': '[Photoview](/ko/power-local-llm/photoview-review)',
            '플랫폼': '서버(Docker), 브라우저',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이점': '폴더 기반 갤러리. 리뷰에 따르면 얼굴 인식이 서버 프로세스 안에서 실행되지만, Home-Gallery는 이 단계를 API 서버에 맡깁니다',
          },
        ],
        note: '각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AI 단계를 내 컴퓨터에 두려면 어떻게 합니까?',
            a:
              'Docker 이미지 xemle/home-gallery-api-server(amd64, arm64)를 실행하고 gallery.config.yml의 extractor.apiServer.url에 그 주소를 지정합니다. 문서에는 포트 3001 예시가 있습니다. extractor.apiServer.disable로 기능을 끌 수도 있으며, similarDetection, objectDetection, faceDetection을 지정할 수 있습니다. FAQ에 따르면 이 설정은 새로 설치한 경우에 동작하며, 기존 설치에서는 유사도·객체·얼굴 매퍼를 끄고 데이터베이스를 다시 만들어야 합니다.',
          },
          {
            q: '휴대폰에서 Home-Gallery를 쓸 수 있습니까?',
            a:
              'README는 휴대폰에서 내 미디어를 보는 것을 목표로 들고 있고, 웹사이트에는 PWA가 나와 있습니다. 네이티브 휴대폰 앱은 찾지 못했습니다.',
          },
          {
            q: '여러 사용자를 지원합니까?',
            a:
              'README는 한 명의 사용자를 목표로 하지만, 설정 페이지에는 사용자, 접근 규칙, 사용자별 필터가 설명되어 있습니다. PromptQuorum은 다중 사용자 구성을 테스트하지 않았습니다.',
          },
          {
            q: '어떻게 업데이트합니까?',
            a:
              '바이너리 가이드에 따르면 서버를 멈추고 바이너리를 교체한 뒤, 서버를 다시 시작하기 전에 가져오기 명령을 실행합니다.',
          },
          {
            q: '기본적으로 로그인이 있습니까?',
            a:
              '아니요. FAQ에 따르면 갤러리는 기본적으로 사용자 인증 없이 이미지를 제공합니다. 내장 옵션은 HTTP Basic 인증이며 FAQ는 HTTPS 없이는 안전하지 않다고 말하므로, 갤러리가 집 네트워크 밖에서 접근 가능하다면 그 경고가 적용됩니다. PromptQuorum은 인증 설정을 테스트하지 않았습니다.',
          },
          {
            q: '첫 가져오기는 얼마나 걸리고 공간은 얼마나 필요합니까?',
            a:
              'FAQ에 따르면 첫 가져오기는 이미지는 몇 시간에서 며칠, 동영상은 며칠에서 몇 주가 걸릴 수 있고, 미리보기를 담은 저장 폴더는 경험칙으로 원본 미디어 크기의 약 20%가 필요합니다. 설정 페이지는 database.maxMemory 기본값을 2048 MB로 적고, 이미지가 5만 장을 넘으면 4096 MB를 권장합니다. 이 수치는 문서에서 가져온 것이며 PromptQuorum이 측정하지 않았습니다.',
          },
          {
            q: '휴대폰 사진을 동기화하거나 백업해 줍니까?',
            a:
              '아니요. FAQ에 따르면 Home-Gallery는 모바일 기기의 파일 동기화도 사진 백업도 제공하지 않으며, 동기화에는 SyncThing, 백업에는 BorgBackup이나 Restic 같은 도구를 권합니다. events.db(수동 태그 이벤트)를 설정·저장 폴더와 함께 백업하라고 하며, 나머지는 다시 만들 수 있다고 합니다. PromptQuorum은 복원을 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Home-Gallery는 큰 사진·동영상 보관함을 내 서버에서 태그와 AI 탐색 기능과 함께 제공하는 무료 MIT 라이선스 방법입니다. 반면 설치에는 터미널이 필요하고, API 서버를 직접 운영하지 않으면 AI 기능이 미리보기 이미지를 프로젝트의 공개 API로 보내며, 갤러리에는 (FAQ에 따르면) 기본 로그인이 없고, AI 품질에 관한 주장은 여기서 확인할 수 없었습니다. 릴리스는 드물지만 최근의 것으로, 최신 태그 v1.22.0은 2026년 11월 7일자입니다. Docker나 명령줄에 익숙한 셀프 호스팅 사용자에게 적합하며, 더블클릭으로 쓰는 앱, 휴대폰 백업, 처음부터 완전히 로컬인 AI를 원한다면 다른 도구를 찾는 편이 좋습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Home-Gallery 웹사이트](https://home-gallery.org/) — 개요, 플랫폼, 문서 링크. 2026년 12월 22일에 읽음.',
          '[Home-Gallery 문서](https://home-gallery.org/docs/index.html) — 문서 색인. 2026년 12월 22일에 읽음. 가장 많이 테스트된 플랫폼은 Linux/Debian이며 Mac과 Windows는 거의 테스트되지 않았다고 적혀 있음.',
          '[Home-Gallery README](https://github.com/xemle/home-gallery/blob/master/README.md) — 동기, 빠른 시작, 한계, 외부 서비스와 개인정보 항목. 2026년 12월 22일에 읽음.',
          '[Home-Gallery FAQ](https://home-gallery.org/docs/faq/index.html) — 인증, 백업, 공개 API, 저장 공간, AI 기능 끄기. 2026년 12월 22일에 읽음.',
          '[API 서버 문서](https://home-gallery.org/docs/api-server/index.html) — 공개 API와 로컬 Docker 구성. 2026년 12월 22일에 읽음.',
          '[API 서버 README](https://github.com/xemle/home-gallery/blob/master/packages/api-server/README.md) — 모델과 백엔드. 2026년 12월 22일에 읽음.',
          '[설정 문서](https://home-gallery.org/docs/configuration/index.html) — 서버, 인증, 추출기, 데이터베이스 설정. 2026년 12월 22일에 읽음.',
          '[바이너리 설치 가이드](https://home-gallery.org/docs/install/binary.html) — 플랫폼, 첫 실행, 업그레이드 안내. 2026년 12월 22일에 읽음.',
          '[Docker Compose 설치 가이드](https://home-gallery.org/docs/install/docker-compose.html) — 갤러리와 API 서버를 나란히 구성. 2026년 12월 22일에 읽음.',
          '[변경 이력](https://github.com/xemle/home-gallery/blob/master/CHANGELOG.md) — v1.19.0부터 v1.22.0까지의 릴리스 날짜와 변경 사항. 2026년 12월 22일에 읽음.',
          '[GitHub의 Home-Gallery](https://github.com/xemle/home-gallery/tags) — 태그, 라이선스, 커밋 활동. 2026년 12월 22일에 읽음.',
          '[Synology Photos](https://www.synology.com/ko-kr/dsm/feature/photos) — NAS 제조사의 자체 사진 앱, Synology 페이지에 따름. 2026년 12월 22일에 읽음.',
          '[Synology NAS에서 Home-Gallery 실행(Marius Hosting)](https://mariushosting.com/how-to-install-home-gallery-on-your-synology-nas/) — 제3자의 Docker 가이드. v1.19.0용이며 PromptQuorum은 테스트하지 않음. 2026년 12월 22일에 읽음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Immich 리뷰](/ko/power-local-llm/immich-review) — 휴대폰 앱과 서버 측 스마트 검색을 갖춘 셀프 호스팅 사진 라이브러리.',
          '[PhotoPrism 리뷰](/ko/power-local-llm/photoprism-review) — 내장 AI 라벨을 갖춘 또 다른 셀프 호스팅 사진 라이브러리.',
          '[Facet 리뷰](/ko/power-local-llm/facet-review) — 로컬 사진 점수화·선별과 얼굴 그룹화 갤러리.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
          '[Photoview 리뷰](/ko/power-local-llm/photoview-review) — 서버 안에서 얼굴 인식이 실행되는 폴더 기반 셀프 호스팅 갤러리.',
          '[LibrePhotos 리뷰](/ko/power-local-llm/librephotos-review) — AI 모델이 내 컴퓨터나 서버에서 실행되는 MIT 라이선스 셀프 호스팅 사진 관리자.',
          '[Ente Photos 리뷰](/ko/power-local-llm/ente-photos-review) — 종단간 암호화 사진 저장소로, 머신러닝은 기기에서 실행됩니다.',
        ],
      },
    },
  },
}
