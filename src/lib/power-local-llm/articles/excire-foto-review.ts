// Excire Foto Review: Local AI Photo and Video Manager for Windows and Mac
// Slug: excire-foto-review
// Companion to: immich-review, photoprism-review, ente-photos-review
// Sources (read 2026-12-13, no hands-on testing): excire.com product, shop, trial and news pages, the 2027 launch post, the 9 November 2026 update post, support.excire.com download
// article (version 5.1.1), the FastSpring checkout (EUR 229), the website privacy statement, installer HTTP headers (Last-Modified 18 November 2026); upgrade prices from photoworkout.com.
// No maker comment, no founder-review badge, no affiliate links. Not stated by Excire and NOT claimed: offline use after activation, GPU needs, the AI models used.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-en.webp',
    title: 'Excire Foto Review: Local AI Photo Manager for Windows and Mac',
    seoTitle: 'Excire Foto Review: Local AI Photo Manager, Win and Mac',
    intro:
      'Excire Foto is a closed-source photo and video manager for Windows and macOS whose AI search, people search, text recognition and culling run on your own computer, according to its maker in Germany. It is sold as a one-time purchase and needs an Excire account and an activation code. The current release is Excire Foto 2027, version 5.1.1; the installers are dated 18 November 2026. This review is based on the maker\'s published information.',
    metaDescription:
      'Excire Foto review: Windows and Mac photo manager that, per its maker, runs AI search and text recognition locally. One-time purchase, 14-day trial.',
    twitterDescription:
      'Excire Foto review: a one-time-purchase photo and video manager for Windows and Mac whose AI search and culling run locally, per its maker. Version 5.1 video search, price, requirements and privacy.',
    audience:
      'Photographers on Windows or Mac who want AI search and culling without uploading their library to a cloud service, and who need to know what the sources confirm, what activation involves and whether the product is still being updated.',
    readTime: '9 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Excire Foto review',
    targetKeywords: [
      'excire foto review',
      'excire foto 2027',
      'local ai photo manager',
      'photo organizer with face recognition offline',
      'ai photo culling software',
      'lightroom alternative photo search',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto is a closed-source photo and video manager for Windows 11 and macOS 12 or later that, according to Excire, analyses your library locally with AI search, people search, text recognition and culling.** It is a one-time purchase (€229 at Excire\'s checkout on 13 December 2026) with a 14-day trial, and it needs an Excire account and activation code. The free 5.1 update added search inside videos.',
    quickAnswerTop: {
      en: {
        question: 'Does Excire Foto keep your photos on your own computer?',
        answer:
          'Per Excire, yes: its product page says "Everything runs locally, your photos stay on your computer" and that no data is sent to external parties. Activation needs an Excire account and a code, optional cloud sharing is separate, and Excire does not say whether the app works offline after activation. PromptQuorum has not inspected network traffic.',
        bullets: [
          'Closed source, one-time purchase with no subscription; €229 at Excire\'s checkout on 13 December 2026, $249 list price per Excire.',
          'Windows 11 (x86, 64-bit) and macOS 12 or later, Apple silicon and Intel; 8 GB RAM minimum, 16 GB recommended.',
          'Features: free-text, people and text search, auto-keywording, duplicate search, culling and, since 5.1, search inside videos.',
          '14-day trial that needs no payment method; a major version is a paid upgrade at a discount.',
          'Current version 5.1.1, installers dated 18 November 2026; interface in German and English.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Excire Foto?', anchor: 'what-is-excire-foto' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Key Features', anchor: 'key-features' },
      { label: 'AI Features and Where They Run', anchor: 'ai-features' },
      { label: 'Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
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
            text: 'Excire Foto is a paid, closed-source desktop app for Windows and Mac that, per its maker, searches photos by content, groups people, reads text in images and ranks shots, all on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'You install it, point it at your photo folders, let it analyse them once, and then search by typing what is in the picture; Excire says nothing is uploaded, though activation needs an Excire account.',
          },
        ],
        items: [
          'Maintenance: Excire announced a free major update on 9 November 2026, and the version 5.1.1 installers are dated 18 November 2026.',
          'Maker: Pattern Recognition Company GmbH in Lübeck, Germany, which trades as Excire; the product launched as Excire Foto 2027 on 16 June 2026.',
          'Setup: a normal installer for Windows or macOS, then activation with an Excire account and an activation code, or the 14-day trial.',
          'Cost: one-time purchase, €229 at checkout on 13 December 2026 ($249 list price); major versions are paid upgrades with a discount.',
          'Scope: photo and video management with AI search and culling; there is no chat or language-model assistant.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'New in the free [5.1 update](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/): videos are searchable by content, a result opens at the matching moment, single frames can be saved as photos, and existing GPS data can be turned into city and country names.',
          },
          {
            type: 'note',
            text: 'This review is based on Excire\'s website, shop, trial page, update posts, support articles and privacy statement. PromptQuorum has not installed Excire Foto, so search quality, speed and accuracy are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'What Is Excire Foto?',
        content: [
          '**Excire Foto is a standalone photo and video management program for Windows and macOS that adds AI search and selection tools to a local photo library.** Excire states that everything runs on your computer and that the program does not send data to external parties. Excire Foto 2027 was announced on 15 June 2026 and became available on 16 June 2026.',
          'The maker is Pattern Recognition Company GmbH in Lübeck, Germany. Excire also sells Excire Search, a separate plugin for Adobe Lightroom Classic, and an Excire Foto Office Edition for Windows 11 on a subscription; this review covers the consumer product Excire Foto 2027. On 9 November 2026 Excire announced a free major update for Excire Foto 2027 owners. Its news page lists a TIPA World Award entry dated 17 April 2026 and an EISA award entry dated 18 September 2026; PromptQuorum did not check those awards with the award bodies.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Excire Foto is a double-click installer for Windows and macOS; you then sign in with an Excire account and activate it with a code or start the 14-day trial.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'Product page', 'How to get it': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { 'Option': 'Free trial', 'How to get it': '[14-day trial](https://excire.com/en/trial/), no payment method required' },
          { 'Option': 'Buy', 'How to get it': '[Excire shop](https://excire.com/en/shop/): one-time purchase; checkout showed €229 on 13 December 2026' },
          { 'Option': 'Windows', 'How to get it': 'Installer .exe for Windows 11, linked from the [download article](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { 'Option': 'Mac', 'How to get it': 'Separate Apple silicon and Intel .dmg downloads, same download article' },
          { 'Option': 'Privacy statement', 'How to get it': '[Excire privacy statement](https://excire.com/en/datenschutzerklaerung/): covers the website, not in-app behaviour' },
          { 'Option': 'Source code', 'How to get it': 'None: proprietary software' },
        ],
        note: 'Version reviewed: Excire Foto 2027, version 5.1.1. Price: €229 at Excire\'s checkout on 13 December 2026; Excire\'s [launch post](https://excire.com/en/excire-foto-2027-is-here/) gives $249 as the regular US price. [PhotoWorkout](https://www.photoworkout.com/?p=155339) lists the upgrade price as $79 for owners of the 2025 release and $99 for owners of the 2024 one. Taxes and currency can differ by country.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Excire lists Windows 11 or macOS 12 or later, a 64-bit processor with AVX support, and at least 8 GB of RAM, with 16 GB or more recommended.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          { 'Item': 'Operating system', 'What the sources say': 'macOS 12 or later, or Windows 11 (x86, 64-bit); the shop page says it is not optimized for Snapdragon/ARM Windows' },
          { 'Item': 'Mac processors', 'What the sources say': 'Separate downloads for Apple silicon and Intel Macs' },
          { 'Item': 'Processor', 'What the sources say': 'Multi-core 64-bit CPU with AVX; older AMD Phenom II/Athlon II and Intel Core 2 Duo are not supported' },
          { 'Item': 'Memory', 'What the sources say': '8 GB minimum, 16 GB or more recommended' },
          { 'Item': 'Disk space', 'What the sources say': 'About 900 MB per 100,000 photos for databases, and about 25 GB for previews at the highest quality with RAW files' },
          { 'Item': 'GPU', 'What the sources say': 'No GPU requirement is listed' },
          { 'Item': 'Windows HEIC', 'What the sources say': 'HEIC files need the Microsoft HEIF and HEVC extensions to display' },
          { 'Item': 'App language', 'What the sources say': 'German and English (shop page)' },
        ],
        note: 'These minimums come from Excire\'s shop and product pages; PromptQuorum did not measure analysis time or memory use on any hardware.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**These steps follow Excire\'s product, trial and download pages; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Download the installer',
            whyItMatters: 'Take the Windows .exe or the Apple silicon or Intel .dmg from Excire\'s download article, then run the installer or mount the disk image.',
          },
          {
            title: 'Create an account and activate',
            whyItMatters: 'Excire says an Excire user account is required and the software must be activated once with an activation code; the trial runs for 14 days without a payment method.',
          },
          {
            title: 'Back up, then add your folders',
            whyItMatters: 'Excire advises backing up an existing database first, because a database migrated to version 5.x cannot be opened by older versions.',
          },
          {
            title: 'Let the analysis finish',
            whyItMatters: 'Photos must be analysed before content search works; Excire says existing photos need re-analysis to use the new text search.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Key Features',
        content: [
          '**Every item below comes from Excire\'s product page, launch post or version comparison; none has been tested by PromptQuorum.** The video and place-name items come from the November update post.',
        ],
        items: [
          '**Search.** Free-text content search, similar-image search, people search, scene and object recognition, and a combined search and filter bar.',
          '**Text recognition.** Excire Foto 2027 reads text in images, such as signs and documents, and highlights matches in the preview.',
          '**Keywords and duplicates.** Automatic keywording for photos and videos, and a duplicate search.',
          '**Culling.** Sharpness checks, a smart selection, a survey view for comparing images, a 3×3 grid and focus peaking.',
          '**Library.** Collections, ratings, colour labels, flags, metadata editing, a world map view, a timeline graph and RAW support.',
          '**Sharing.** Collection sharing through Dropbox, Google Drive, Microsoft OneDrive and Nextcloud.',
          '**Video search.** Since 5.1, frames from each video are indexed, a search result opens at the matching moment, and a frame can be saved as a photo.',
          '**Place names.** Reverse geocoding adds city and country from GPS data already in a file; it does not guess a location from the picture.',
        ],
        note: 'Excire\'s version comparison lists text recognition, the map view and the timeline graph as new in Excire Foto 2027 and absent from the 2025 and 2024 versions.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI Features and Where They Run',
        content: [
          '**The AI is image-based: it recognises content, faces and text in your photos so you can search and select them; no chat assistant or language model is described.**',
        ],
        items: [
          '**Content search.** You type what is in the picture and the program finds matching photos; Excire does not name the models behind it.',
          '**People.** Faces are found and grouped so you can search for and name people, and write person names to files when saving metadata.',
          '**Text in images.** New in 2027; existing photos must be analysed again before their text can be searched.',
          '**Where it runs.** Excire says all processing happens locally on your computer with no cloud dependency and that photos are not uploaded for analysis.',
          '**Videos.** Excire picks representative frames for the AI search; you can add or remove frames without changing the video file.',
        ],
        note: 'These are Excire\'s own statements. PromptQuorum did not test search relevance, face-grouping accuracy, text recognition in other languages or speed.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Excire\'s product page says "Everything runs locally, your photos stay on your computer" and "Excire Foto does not send any data to external parties".** In the product FAQ, Excire answers "No" to whether photos are uploaded for analysis and says it does not use a cloud solution.',
          'Three things reach outside according to the sources. Activation needs an Excire user account and an activation code; the website privacy statement says activation codes are generated by the provider 10Duke and that registration processes data such as name, email address, address fields, password, a hardware identifier, the product name and a timestamp. Checkout runs through FastSpring. Cloud sharing through Dropbox, Google Drive, OneDrive or Nextcloud sends the shared photos to those services when you use it. The privacy statement covers the website, and it does not describe update checks, crash reports or what the program does on a network after activation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the vendor\'s declarations, not audit results. Excire does not state whether the program works fully offline after activation, and PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Photographers with large local libraries** who want search by content, people and text without uploading to a cloud service.',
          '**People who dislike subscriptions** and prefer a one-time purchase, accepting paid major upgrades.',
          '**Users who cull many similar shots** and want sharpness checks and a comparison view.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Changelog.** Excire publishes update posts, but we found no dated changelog for version 5.1.1; the date comes from the installer files.',
          '**AI quality.** Search relevance, face grouping, text recognition and speed were not tested.',
          '**Offline use.** Excire\'s [activation article](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase) says the code is entered only once and that afterwards logging in to (and staying logged in to) your Excire account activates the software; it does not say whether this works without an internet connection.',
          '**Price elsewhere.** €229 is what the checkout showed us; other countries, taxes or promotions can change the amount.',
          '**GPU and AI models.** No GPU requirement or benefit and no model names are listed in the sources read.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        content: [
          'Immich, PhotoPrism and Ente Photos list an AGPL-3.0 licence; Mylio Photos and Tonfotos are closed source like Excire Foto.',
        ],
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Immich](/power-local-llm/immich-review)', 'Platforms': 'Server (Docker), phone apps, browser', 'Price / license': 'Free / AGPL-3.0', 'Key difference': 'Self-hosted server with phone backup; setup needs Docker, and it is open source' },
          { 'App': '[PhotoPrism](/power-local-llm/photoprism-review)', 'Platforms': 'Server (Docker), browser', 'Price / license': 'Free Community / AGPL-3.0', 'Key difference': 'Self-hosted web app with built-in AI labels, not a desktop program' },
          { 'App': '[Ente Photos](/power-local-llm/ente-photos-review)', 'Platforms': 'iOS, Android, desktop, web', 'Price / license': 'Free 10 GB, paid plans / AGPL-3.0', 'Key difference': 'Encrypted cloud storage with on-device AI; no local library manager' },
          { 'App': '[Mylio Photos](/power-local-llm/mylio-photos-review)', 'Platforms': 'Windows, Mac, iOS, Android', 'Price / license': 'Free download, paid subscription / closed source', 'Key difference': 'Syncs one library across computers and phones' },
          { 'App': '[Tonfotos](/power-local-llm/tonfotos-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free tier or one-time licence / closed source', 'Key difference': 'Runs on Linux too; free tier limits tagged people' },
        ],
        note: 'Confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Excire Foto a local LLM?',
            a: 'No. The sources describe image, face and text recognition for photo search, and they name no chat feature or language model.',
          },
          {
            q: 'Does Excire Foto work offline?',
            a: 'Excire says processing runs locally on your computer, but it also says an Excire account and an activation code are required to activate the software; whether it runs without internet after activation is not stated.',
          },
          {
            q: 'How much does Excire Foto cost?',
            a: '€229 at Excire\'s checkout on 13 December 2026; Excire lists $249 as the regular US price. It is a one-time purchase, and the trial is free for 14 days.',
          },
          {
            q: 'Do I have to pay for updates?',
            a: 'Excire says bug fixes and minor improvements are free, while upgrades with major improvements are paid, with a substantial discount for existing customers.',
          },
          {
            q: 'Can I try it before buying?',
            a: 'Yes: Excire offers a 14-day trial for Windows or Mac and says no payment method is required. The trial page does not list feature limits.',
          },
          {
            q: 'Is the project still maintained?',
            a: 'Yes, as of the latest check: Excire announced a free update on 9 November 2026, and the version 5.1.1 installers are dated 18 November 2026.',
          },
          {
            q: 'Which languages does Excire Foto support?',
            a: 'Excire’s shop page lists German and English as the supported languages of Excire Foto 2027. Other interface languages are not listed.',
          },
          {
            q: 'Can Excire Foto search videos?',
            a: 'Yes, since the free 5.1 update. Excire says it indexes frames from each video, supports text, people, keyword, similarity and visible-text search, and opens the video at the match. PromptQuorum has not tested it.',
          },
          {
            q: 'What are the drawbacks of Excire Foto?',
            a: 'It is closed source, needs an Excire account and activation, is a photo manager rather than a retouching editor, offers German and English only, and major versions cost extra. Excire does not state offline behaviour after activation.',
          },
          {
            q: 'What does the upgrade from Excire Foto 2025 cost?',
            a: 'According to PhotoWorkout, 2025 owners pay $79 and 2024 owners pay $99. Excire’s shop sends previous paying users their discount code; check the amount there.',
          },
          {
            q: 'Do I need Excire Foto or Excire Search?',
            a: 'Excire Foto is a standalone program. Excire Search is a plugin for Adobe Lightroom Classic. Excire says their databases are independent, so photos must be analysed separately in each.',
          },
          {
            q: 'Is there a free version of Excire Foto?',
            a: 'Excire lists no permanent free version, only a 14-day trial without a payment method. It says the 5.1 update lets you try the program again. Download installers from Excire only.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Excire Foto offers AI search, people search, text recognition, video search and culling that run on your own computer, for a one-time purchase with a 14-day trial, according to its maker. Against that, it is closed source, it requires an Excire account and activation code, its offline behaviour after activation is not stated, the interface is German or English only, and major versions are paid upgrades. It suits Windows 11 and macOS photographers who value a local, subscription-free tool and will run the trial first; anyone who needs an open-source or self-hosted solution should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Excire Foto product page](https://excire.com/en/excire-foto/) — features, local-processing statements, activation and upgrade policy.',
          '[Excire shop](https://excire.com/en/shop/) — current version, languages, system requirements and checkout.',
          '[Excire trial page](https://excire.com/en/trial/) — 14-day trial terms.',
          '[Excire Foto 2027 launch post](https://excire.com/en/excire-foto-2027-is-here/) — release date and regular price, 15 June 2026.',
          '[Excire update post](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — video search and reverse geocoding, 9 November 2026.',
          '[Excire news](https://excire.com/en/news/) — update and award entries.',
          '[Excire support download article](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — version 5.1.1 and installers.',
          '[Excire privacy statement](https://excire.com/en/datenschutzerklaerung/) — website data processing, activation provider and checkout.',
          '[PhotoWorkout review](https://www.photoworkout.com/?p=155339) — third-party source for upgrade prices.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Immich Review](/power-local-llm/immich-review) — a self-hosted photo library with phone backup and smart search.',
          '[PhotoPrism Review](/power-local-llm/photoprism-review) — another self-hosted photo library with built-in AI labels.',
          '[Ente Photos Review](/power-local-llm/ente-photos-review) — encrypted photo backup with on-device face and natural-language search.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Excire Foto Review: Local AI Photo Manager for Windows and Mac',
      description:
        'Excire Foto review: a closed-source Windows and Mac photo and video manager with local AI search, people search, text recognition and culling. Version 5.1, price, requirements and privacy.',
      url: 'https://www.promptquorum.com/power-local-llm/excire-foto-review',
      inLanguage: 'en',
      datePublished: '2026-10-28',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Photographers evaluating a local AI photo manager for Windows or Mac' },
      about: [
        { '@type': 'Thing', name: 'Excire Foto' },
        { '@type': 'Thing', name: 'Photo management software' },
        { '@type': 'Thing', name: 'Face recognition' },
        { '@type': 'Thing', name: 'Photo culling' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/excire-foto-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Excire Foto Review', item: 'https://www.promptquorum.com/power-local-llm/excire-foto-review' },
      ],
    },
  },

  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-de.webp',
    title: 'Excire-Foto-Rezension: lokaler KI-Fotomanager für Windows und Mac',
    seoTitle: 'Excire-Foto-Rezension: lokaler KI-Fotomanager, Win und Mac',
    intro:
      'Excire Foto ist ein nicht quelloffener Foto- und Video-Manager für Windows und macOS, dessen KI-Suche, Personensuche, Texterkennung und Bildauswahl laut dem deutschen Hersteller auf Ihrem eigenen Computer laufen. Verkauft wird er als Einmalkauf, und er benötigt ein Excire-Konto sowie einen Aktivierungscode. Aktuell ist Excire Foto 2027, Version 5.1.1; die Installationsdateien sind vom 18. November 2026. Diese Rezension beruht auf den veröffentlichten Angaben des Herstellers.',
    metaDescription:
      'Excire-Foto-Rezension: Foto-Manager für Windows und Mac, dessen KI-Suche und Texterkennung laut Hersteller lokal laufen. Einmalkauf, 14 Tage testen.',
    twitterDescription:
      'Excire-Foto-Rezension: Foto- und Video-Manager im Einmalkauf für Windows und Mac, dessen KI-Suche laut Hersteller lokal läuft. Videosuche in Version 5.1, Preis, Anforderungen und Datenschutz.',
    audience:
      'Fotografinnen und Fotografen unter Windows oder Mac, die KI-Suche und Bildauswahl wollen, ohne ihre Bibliothek bei einem Cloud-Dienst hochzuladen, und die wissen müssen, was die Quellen bestätigen, was die Aktivierung bedeutet und ob das Produkt noch aktualisiert wird.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Excire Foto Rezension',
    targetKeywords: [
      'excire foto rezension',
      'excire foto 2027',
      'lokaler ki fotomanager',
      'fotos verwalten gesichtserkennung offline',
      'ki bildauswahl software',
      'lightroom alternative fotosuche',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto ist ein nicht quelloffener Foto- und Video-Manager für Windows 11 und macOS 12 oder neuer, der Ihre Bibliothek laut Excire lokal mit KI-Suche, Personensuche, Texterkennung und Bildauswahl analysiert.** Er wird einmalig bezahlt (229 € an Excires Kasse am 13. Dezember 2026), bietet 14 Tage Testzeit und benötigt ein Excire-Konto und einen Aktivierungscode. Das kostenlose Update 5.1 brachte die Suche in Videos.',
    quickAnswerTop: {
      de: {
        question: 'Bleiben Ihre Fotos bei Excire Foto auf Ihrem eigenen Computer?',
        answer:
          'Laut Excire ja: Die Produktseite sagt „Everything runs locally, your photos stay on your computer“ und dass keine Daten an Dritte gesendet werden. Die Aktivierung braucht ein Excire-Konto und einen Code, das Teilen über die Cloud ist optional und getrennt, und Excire sagt nicht, ob die App nach der Aktivierung offline funktioniert. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
        bullets: [
          'Nicht quelloffen, Einmalkauf ohne Abo; 229 € an Excires Kasse am 13. Dezember 2026, laut Excire 249 US-Dollar US-Listenpreis.',
          'Windows 11 (x86, 64-Bit) und macOS 12 oder neuer, Apple Silicon und Intel; mindestens 8 GB RAM, empfohlen 16 GB.',
          'Funktionen: Freitext-, Personen- und Textsuche, Verschlagwortung, Duplikatsuche, Bildauswahl und seit 5.1 Suche in Videos.',
          '14 Tage Testversion ohne Zahlungsmittel; eine neue Hauptversion ist ein kostenpflichtiges Upgrade mit Rabatt.',
          'Aktuelle Version 5.1.1, Installationsdateien vom 18. November 2026; Oberfläche auf Deutsch und Englisch.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Excire Foto?', anchor: 'what-is-excire-foto' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'So starten Sie', anchor: 'getting-started' },
      { label: 'Wichtige Funktionen', anchor: 'key-features' },
      { label: 'KI-Funktionen und wo sie laufen', anchor: 'ai-features' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Alternativen und Konkurrenz', anchor: 'vs-alternatives' },
      { label: 'Häufige Fragen', anchor: 'faq' },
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
            text: 'Excire Foto ist eine kostenpflichtige, nicht quelloffene Desktop-App für Windows und Mac, die laut Hersteller Fotos nach Inhalt durchsucht, Personen gruppiert, Text in Bildern liest und Aufnahmen bewertet, alles auf Ihrem eigenen Computer.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie, wählen Ihre Foto-Ordner, lassen sie einmal analysieren und suchen dann, indem Sie eintippen, was auf dem Bild zu sehen ist; laut Excire wird nichts hochgeladen, die Aktivierung braucht aber ein Excire-Konto.',
          },
        ],
        items: [
          'Pflege: Excire hat am 9. November 2026 ein großes kostenloses Update angekündigt, die Installer der Version 5.1.1 sind vom 18. November 2026.',
          'Hersteller: Pattern Recognition Company GmbH in Lübeck, die unter dem Namen Excire auftritt; das Produkt erschien am 16. Juni 2026 als Excire Foto 2027.',
          'Einrichtung: ein normales Installationsprogramm für Windows oder macOS, danach Aktivierung mit Excire-Konto und Aktivierungscode oder die 14-Tage-Testversion.',
          'Kosten: Einmalkauf, 229 € an der Kasse am 13. Dezember 2026 (249 US-Dollar Listenpreis); neue Hauptversionen sind kostenpflichtige Upgrades mit Rabatt.',
          'Umfang: Foto- und Videoverwaltung mit KI-Suche und Bildauswahl; einen Chat oder Sprachmodell-Assistenten gibt es nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Neu im kostenlosen [Update 5.1](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/): Videos lassen sich nach Inhalt durchsuchen, ein Treffer öffnet die passende Stelle, Einzelbilder lassen sich als Foto speichern, und vorhandene GPS-Daten werden zu Orts- und Ländernamen.',
          },
          {
            type: 'note',
            text: 'Diese Rezension beruht auf Website, Shop, Testseite, Update-Beiträgen, Support-Artikeln und Datenschutzerklärung von Excire. PromptQuorum hat Excire Foto nicht installiert; Suchqualität, Geschwindigkeit und Genauigkeit sind daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'Was ist Excire Foto?',
        content: [
          '**Excire Foto ist ein eigenständiges Programm zur Foto- und Videoverwaltung für Windows und macOS, das einer lokalen Fotobibliothek KI-Suche und Auswahlwerkzeuge hinzufügt.** Excire gibt an, dass alles auf Ihrem Computer läuft und das Programm keine Daten an Dritte sendet. Excire Foto 2027 wurde am 15. Juni 2026 angekündigt und ist seit dem 16. Juni 2026 erhältlich.',
          'Hersteller ist die Pattern Recognition Company GmbH in Lübeck. Excire verkauft außerdem Excire Search, ein getrenntes Plug-in für Adobe Lightroom Classic, und eine Excire Foto Office Edition für Windows 11 im Abo; diese Rezension behandelt das Verbraucherprodukt Excire Foto 2027. Am 9. November 2026 kündigte Excire ein großes kostenloses Update für Besitzer von Excire Foto 2027 an. Die Nachrichtenseite nennt einen TIPA-World-Award-Eintrag vom 17. April 2026 und einen EISA-Award-Eintrag vom 18. September 2026; PromptQuorum hat diese Auszeichnungen nicht bei den Preisvergebern geprüft.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Excire Foto ist ein Installationsprogramm für Windows und macOS; anschließend melden Sie sich mit einem Excire-Konto an und aktivieren es mit einem Code oder starten die 14-Tage-Testversion.**',
        ],
        columns: ['Option', 'So erhalten Sie es'],
        rows: [
          { 'Option': 'Produktseite', 'So erhalten Sie es': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { 'Option': 'Kostenlose Testversion', 'So erhalten Sie es': '[14-Tage-Test](https://excire.com/en/trial/), kein Zahlungsmittel nötig' },
          { 'Option': 'Kaufen', 'So erhalten Sie es': '[Excire-Shop](https://excire.com/en/shop/): Einmalkauf; an der Kasse standen am 13. Dezember 2026 229 €' },
          { 'Option': 'Windows', 'So erhalten Sie es': 'Installer (.exe) für Windows 11, verlinkt im [Download-Artikel](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { 'Option': 'Mac', 'So erhalten Sie es': 'Getrennte .dmg-Downloads für Apple Silicon und Intel, im selben Download-Artikel' },
          { 'Option': 'Datenschutzerklärung', 'So erhalten Sie es': '[Datenschutzerklärung von Excire](https://excire.com/en/datenschutzerklaerung/): betrifft die Website, nicht das Verhalten der App' },
          { 'Option': 'Quellcode', 'So erhalten Sie es': 'Keiner: proprietäre Software' },
        ],
        note: 'Geprüfte Version: Excire Foto 2027, Version 5.1.1. Preis: 229 € an Excires Kasse am 13. Dezember 2026; der [Launch-Beitrag](https://excire.com/en/excire-foto-2027-is-here/) nennt 249 US-Dollar als regulären US-Preis. [PhotoWorkout](https://www.photoworkout.com/?p=155339) nennt Upgrades für 79 US-Dollar von Excire Foto 2025 und 99 US-Dollar von 2024. Steuern und Währung können je nach Land abweichen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Excire nennt Windows 11 oder macOS 12 oder neuer, einen 64-Bit-Prozessor mit AVX-Unterstützung und mindestens 8 GB RAM, empfohlen sind 16 GB oder mehr.**',
        ],
        columns: ['Punkt', 'Was die Quellen sagen'],
        rows: [
          { 'Punkt': 'Betriebssystem', 'Was die Quellen sagen': 'macOS 12 oder neuer oder Windows 11 (x86, 64-Bit); laut Shop-Seite nicht für Snapdragon/ARM-Windows optimiert' },
          { 'Punkt': 'Mac-Prozessoren', 'Was die Quellen sagen': 'Getrennte Downloads für Apple-Silicon- und Intel-Macs' },
          { 'Punkt': 'Prozessor', 'Was die Quellen sagen': 'Mehrkern-64-Bit-CPU mit AVX; ältere AMD Phenom II/Athlon II und Intel Core 2 Duo werden nicht unterstützt' },
          { 'Punkt': 'Arbeitsspeicher', 'Was die Quellen sagen': 'Mindestens 8 GB, empfohlen 16 GB oder mehr' },
          { 'Punkt': 'Speicherplatz', 'Was die Quellen sagen': 'Etwa 900 MB je 100.000 Fotos für Datenbanken und etwa 25 GB für Vorschauen in höchster Qualität mit RAW-Dateien' },
          { 'Punkt': 'GPU', 'Was die Quellen sagen': 'Es wird keine GPU-Anforderung genannt' },
          { 'Punkt': 'HEIC unter Windows', 'Was die Quellen sagen': 'HEIC-Dateien benötigen zur Anzeige die Microsoft-Erweiterungen HEIF und HEVC' },
          { 'Punkt': 'Sprache der App', 'Was die Quellen sagen': 'Deutsch und Englisch (Shop-Seite)' },
        ],
        note: 'Diese Mindestanforderungen stammen aus den Shop- und Produktseiten von Excire; PromptQuorum hat weder Analysezeit noch Speicherbedarf auf einer Hardware gemessen.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So starten Sie',
        content: [
          '**Diese Schritte folgen den Produkt-, Test- und Download-Seiten von Excire; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Installer herunterladen',
            whyItMatters: 'Laden Sie aus dem Download-Artikel von Excire die Windows-.exe oder die .dmg für Apple Silicon oder Intel, dann starten Sie den Installer oder öffnen das Disk-Image.',
          },
          {
            title: 'Konto anlegen und aktivieren',
            whyItMatters: 'Excire sagt, ein Excire-Benutzerkonto sei erforderlich und die Software müsse einmalig mit einem Aktivierungscode aktiviert werden; die Testversion läuft 14 Tage ohne Zahlungsmittel.',
          },
          {
            title: 'Sichern, dann Ordner hinzufügen',
            whyItMatters: 'Excire rät, eine vorhandene Datenbank vorher zu sichern, weil eine auf Version 5.x migrierte Datenbank nicht mit älteren Versionen geöffnet werden kann.',
          },
          {
            title: 'Analyse abwarten',
            whyItMatters: 'Fotos müssen analysiert sein, bevor die Inhaltssuche funktioniert; laut Excire müssen vorhandene Fotos für die neue Textsuche erneut analysiert werden.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Wichtige Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Excires Produktseite, Launch-Beitrag oder Versionsvergleich; PromptQuorum hat keinen davon getestet.** Die Punkte zu Video und Ortsnamen stammen aus dem Update-Beitrag vom November.',
        ],
        items: [
          '**Suche.** Freitext-Inhaltssuche, Suche nach ähnlichen Bildern, Personensuche, Szenen- und Objekterkennung sowie eine kombinierte Such- und Filterleiste.',
          '**Texterkennung.** Excire Foto 2027 liest Text in Bildern, etwa auf Schildern und Dokumenten, und hebt Treffer in der Vorschau hervor.',
          '**Schlagwörter und Duplikate.** Automatische Verschlagwortung für Fotos und Videos sowie eine Duplikatsuche.',
          '**Bildauswahl.** Schärfeprüfung, eine intelligente Auswahl, eine Übersichtsansicht zum Vergleichen, ein 3×3-Raster und Focus Peaking.',
          '**Bibliothek.** Sammlungen, Bewertungen, Farbmarkierungen, Flaggen, Metadaten-Bearbeitung, eine Weltkarte, ein Zeitleistendiagramm und RAW-Unterstützung.',
          '**Teilen.** Teilen von Sammlungen über Dropbox, Google Drive, Microsoft OneDrive und Nextcloud.',
          '**Videosuche.** Seit 5.1 werden Einzelbilder jedes Videos indexiert, ein Treffer öffnet die passende Stelle, und ein Bild lässt sich als Foto speichern.',
          '**Ortsnamen.** Reverse Geocoding ergänzt Stadt und Land aus vorhandenen GPS-Daten; aus dem Bildinhalt wird kein Ort geraten.',
        ],
        note: 'Excires Versionsvergleich führt Texterkennung, Kartenansicht und Zeitleistendiagramm als neu in Excire Foto 2027 und als nicht enthalten in den Versionen 2025 und 2024.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'KI-Funktionen und wo sie laufen',
        content: [
          '**Die KI arbeitet bildbasiert: Sie erkennt Inhalte, Gesichter und Text in Ihren Fotos, damit Sie suchen und auswählen können; ein Chat-Assistent oder Sprachmodell wird nicht beschrieben.**',
        ],
        items: [
          '**Inhaltssuche.** Sie tippen ein, was auf dem Bild zu sehen ist, und das Programm findet passende Fotos; welche Modelle dahinter stehen, nennt Excire nicht.',
          '**Personen.** Gesichter werden gefunden und gruppiert, sodass Sie nach Personen suchen, sie benennen und Namen beim Speichern der Metadaten in Dateien schreiben können.',
          '**Text in Bildern.** Neu in 2027; vorhandene Fotos müssen erneut analysiert werden, bevor ihr Text durchsuchbar ist.',
          '**Wo es läuft.** Excire sagt, die gesamte Verarbeitung geschehe lokal auf Ihrem Computer ohne Cloud-Abhängigkeit, und Fotos würden nicht zur Analyse hochgeladen.',
          '**Videos.** Excire wählt repräsentative Einzelbilder für die KI-Suche; Sie können Bilder hinzufügen oder entfernen, ohne die Videodatei zu ändern.',
        ],
        note: 'Dies sind Excires eigene Angaben. PromptQuorum hat weder Suchrelevanz noch Genauigkeit der Gesichtsgruppierung, Texterkennung in anderen Sprachen oder Geschwindigkeit getestet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Excires Produktseite sagt „Everything runs locally, your photos stay on your computer“ und „Excire Foto does not send any data to external parties“.** In den Produkt-FAQ antwortet Excire mit „No“ auf die Frage, ob Fotos zur Analyse hochgeladen werden, und sagt, es nutze keine Cloud-Lösung.',
          'Drei Dinge reichen laut den Quellen nach außen. Die Aktivierung braucht ein Excire-Benutzerkonto und einen Aktivierungscode; laut Datenschutzerklärung der Website erzeugt der Anbieter 10Duke die Aktivierungscodes, und die Registrierung verarbeitet unter anderem Name, E-Mail-Adresse, Adressfelder, Passwort, eine Hardware-Kennung, den Produktnamen und einen Zeitstempel. Die Kasse läuft über FastSpring. Das Teilen über Dropbox, Google Drive, OneDrive oder Nextcloud sendet die geteilten Fotos an diese Dienste, sobald Sie es nutzen. Die Datenschutzerklärung betrifft die Website; sie beschreibt weder Update-Prüfungen noch Absturzberichte noch das Netzwerkverhalten nach der Aktivierung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Herstellers, keine Prüfergebnisse. Excire sagt nicht, ob das Programm nach der Aktivierung vollständig offline funktioniert, und PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Fotografen mit großen lokalen Bibliotheken**, die nach Inhalt, Personen und Text suchen möchten, ohne etwas bei einem Cloud-Dienst hochzuladen.',
          '**Menschen, die Abonnements meiden** und einen Einmalkauf bevorzugen und dafür kostenpflichtige Hauptversions-Upgrades akzeptieren.',
          '**Nutzer, die viele ähnliche Aufnahmen aussortieren** und Schärfeprüfung sowie eine Vergleichsansicht wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Änderungsprotokoll.** Excire veröffentlicht Update-Beiträge, ein datiertes Änderungsprotokoll zu 5.1.1 haben wir nicht gefunden; das Datum stammt von den Installationsdateien.',
          '**KI-Qualität.** Suchrelevanz, Gesichtsgruppierung, Texterkennung und Geschwindigkeit wurden nicht getestet.',
          '**Offline-Nutzung.** Laut dem [Aktivierungsartikel](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase) von Excire wird der Code nur einmal eingegeben, danach genügt die Anmeldung beim Excire-Konto (angemeldet bleiben), um die Software zu aktivieren; ob das ohne Internetverbindung funktioniert, sagt Excire nicht.',
          '**Preis anderswo.** 229 € zeigte uns die Kasse; Land, Steuern oder Aktionen können den Betrag ändern.',
          '**GPU und KI-Modelle.** Weder GPU-Anforderung noch GPU-Nutzen oder Modellnamen werden in den gelesenen Quellen genannt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Konkurrenz',
        content: [
          'Immich, PhotoPrism und Ente Photos nennen eine AGPL-3.0-Lizenz; Mylio Photos und Tonfotos sind wie Excire Foto nicht quelloffen.',
        ],
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Hauptunterschied'],
        rows: [
          { 'App': '[Immich](/de/power-local-llm/immich-review)', 'Plattformen': 'Server (Docker), Handy-Apps, Browser', 'Preis / Lizenz': 'Kostenlos / AGPL-3.0', 'Hauptunterschied': 'Selbst gehosteter Server mit Handy-Backup; Einrichtung per Docker, Open Source' },
          { 'App': '[PhotoPrism](/de/power-local-llm/photoprism-review)', 'Plattformen': 'Server (Docker), Browser', 'Preis / Lizenz': 'Community kostenlos / AGPL-3.0', 'Hauptunterschied': 'Selbst gehostete Web-App mit integrierten KI-Labels, kein Desktop-Programm' },
          { 'App': '[Ente Photos](/de/power-local-llm/ente-photos-review)', 'Plattformen': 'iOS, Android, Desktop, Web', 'Preis / Lizenz': '10 GB kostenlos, Bezahlpläne / AGPL-3.0', 'Hauptunterschied': 'Verschlüsselter Cloud-Speicher mit KI auf dem Gerät; kein lokaler Bibliotheksmanager' },
          { 'App': '[Mylio Photos](/de/power-local-llm/mylio-photos-review)', 'Plattformen': 'Windows, Mac, iOS, Android', 'Preis / Lizenz': 'Gratis-Download, Abo / nicht quelloffen', 'Hauptunterschied': 'Gleicht eine Bibliothek über Rechner und Handys ab' },
          { 'App': '[Tonfotos](/de/power-local-llm/tonfotos-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Gratisstufe oder Einmallizenz / nicht quelloffen', 'Hauptunterschied': 'Auch für Linux; Gratisstufe begrenzt markierte Personen' },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Excire Foto ein lokales LLM?',
            a: 'Nein. Die Quellen beschreiben Bild-, Gesichts- und Texterkennung für die Fotosuche und nennen weder eine Chat-Funktion noch ein Sprachmodell.',
          },
          {
            q: 'Funktioniert Excire Foto offline?',
            a: 'Excire sagt, die Verarbeitung laufe lokal auf Ihrem Computer, nennt aber ein Excire-Konto und einen Aktivierungscode als Voraussetzung für die Aktivierung; ob es nach der Aktivierung ohne Internet läuft, steht nirgends.',
          },
          {
            q: 'Was kostet Excire Foto?',
            a: '229 € an Excires Kasse am 13. Dezember 2026; als regulären US-Preis nennt Excire 249 US-Dollar. Es ist ein Einmalkauf, die Testversion ist 14 Tage kostenlos.',
          },
          {
            q: 'Muss ich für Updates bezahlen?',
            a: 'Laut Excire sind Fehlerbehebungen und kleine Verbesserungen kostenlos, Upgrades mit großen Verbesserungen kostenpflichtig, mit einem deutlichen Rabatt für Bestandskunden.',
          },
          {
            q: 'Kann ich es vor dem Kauf ausprobieren?',
            a: 'Ja: Excire bietet eine 14-Tage-Testversion für Windows oder Mac an und sagt, es sei kein Zahlungsmittel nötig. Die Testseite nennt keine Funktionsgrenzen.',
          },
          {
            q: 'Wird das Projekt noch gepflegt?',
            a: 'Ja, nach letztem Stand: Excire hat am 9. November 2026 ein kostenloses Update angekündigt, und die Installer der Version 5.1.1 sind vom 18. November 2026.',
          },
          {
            q: 'Welche Sprachen unterstützt Excire Foto?',
            a: 'Die Shop-Seite nennt Deutsch und Englisch als unterstützte Sprachen von Excire Foto 2027. Weitere Oberflächensprachen sind nicht aufgeführt.',
          },
          {
            q: 'Kann Excire Foto Videos durchsuchen?',
            a: 'Ja, seit dem kostenlosen Update 5.1. Laut Excire werden Einzelbilder jedes Videos indexiert, Text-, Personen-, Schlagwort-, Ähnlichkeits- und Schriftsuche funktionieren, und das Video öffnet an der Fundstelle. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Was spricht gegen Excire Foto?',
            a: 'Es ist nicht quelloffen, braucht ein Excire-Konto und eine Aktivierung, ist kein Werkzeug für die Bildretusche, gibt es nur auf Deutsch und Englisch, und neue Hauptversionen kosten extra. Zum Offline-Verhalten nach der Aktivierung sagt Excire nichts.',
          },
          {
            q: 'Was kostet das Upgrade von Excire Foto 2025?',
            a: 'PhotoWorkout nennt 79 US-Dollar von Excire Foto 2025 und 99 US-Dollar von 2024. Bisherige zahlende Nutzer erhalten ihren Rabattcode über Excires Shop; prüfen Sie den Betrag dort.',
          },
          {
            q: 'Was unterscheidet Excire Foto von Excire Search?',
            a: 'Excire Foto ist ein eigenständiges Programm, Excire Search ein Plug-in für Adobe Lightroom Classic. Laut Excire sind die Datenbanken unabhängig, Fotos müssen also in jedem Produkt getrennt analysiert werden.',
          },
          {
            q: 'Gibt es eine kostenlose Version von Excire Foto?',
            a: 'Excire nennt keine dauerhaft kostenlose Version, nur eine 14-Tage-Testversion ohne Zahlungsmittel, die sich laut Excire mit Update 5.1 erneut nutzen lässt. Laden Sie Installationsdateien nur bei Excire.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Excire Foto bietet laut Hersteller KI-Suche, Personensuche, Texterkennung, Videosuche und Bildauswahl auf Ihrem eigenen Computer, im Einmalkauf und mit 14 Tagen Testzeit. Dagegen steht: nicht quelloffen, Excire-Konto und Aktivierungscode sind Pflicht, das Offline-Verhalten nach der Aktivierung ist nicht angegeben, die Oberfläche gibt es nur auf Deutsch und Englisch, und Hauptversionen sind kostenpflichtige Upgrades. Geeignet für Fotografen unter Windows 11 und macOS, die ein lokales Werkzeug ohne Abo schätzen und zuerst testen; wer eine quelloffene oder selbst gehostete Lösung braucht, sollte sich anderswo umsehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Excire-Foto-Produktseite](https://excire.com/en/excire-foto/) — Funktionen, lokale Verarbeitung, Aktivierung und Upgrade-Regeln.',
          '[Excire-Shop](https://excire.com/en/shop/) — aktuelle Version, Sprachen, Systemanforderungen und Kasse.',
          '[Excire-Testseite](https://excire.com/en/trial/) — Bedingungen der 14-Tage-Testversion.',
          '[Launch-Beitrag zu Excire Foto 2027](https://excire.com/en/excire-foto-2027-is-here/) — Erscheinungsdatum und regulärer Preis, 15. Juni 2026.',
          '[Update-Beitrag von Excire](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — Videosuche und Reverse Geocoding, 9. November 2026.',
          '[Excire-Neuigkeiten](https://excire.com/en/news/) — Einträge zu Updates und Auszeichnungen.',
          '[Download-Artikel im Excire-Support](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — Version 5.1.1 und Installer.',
          '[Datenschutzerklärung von Excire](https://excire.com/en/datenschutzerklaerung/) — Datenverarbeitung der Website, Aktivierungsanbieter und Kasse.',
          '[PhotoWorkout-Rezension](https://www.photoworkout.com/?p=155339) — Drittquelle für die Upgrade-Preise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Immich-Rezension](/de/power-local-llm/immich-review) — eine selbst gehostete Fotobibliothek mit Handy-Backup und Smart Search.',
          '[PhotoPrism-Rezension](/de/power-local-llm/photoprism-review) — eine weitere selbst gehostete Fotobibliothek mit integrierten KI-Labels.',
          '[Ente-Photos-Rezension](/de/power-local-llm/ente-photos-review) — verschlüsselte Foto-Sicherung mit Gesichtserkennung und Suche in natürlicher Sprache auf dem Gerät.',
          '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-es.webp',
    title: 'Reseña de Excire Foto: gestor de fotos con IA local para Windows y Mac',
    seoTitle: 'Reseña de Excire Foto: gestor de fotos con IA local',
    intro:
      'Excire Foto es un gestor de fotos y vídeos de código cerrado para Windows y macOS cuya búsqueda por IA, búsqueda de personas, reconocimiento de texto y selección se ejecutan en tu propio ordenador, según su fabricante en Alemania. Se vende como pago único y requiere una cuenta de Excire y un código de activación. La versión actual es Excire Foto 2027, 5.1.1; los instaladores son del 18 de noviembre de 2026. Esta reseña se basa en la información publicada por el fabricante.',
    metaDescription:
      'Reseña de Excire Foto: gestor de fotos para Windows y Mac con búsqueda con IA y reconocimiento de texto en local, según su fabricante. Pago único.',
    twitterDescription:
      'Reseña de Excire Foto: gestor de fotos y vídeos de pago único para Windows y Mac con búsqueda por IA local, según su fabricante. Búsqueda en vídeos de la 5.1, precio, requisitos y privacidad.',
    audience:
      'Fotógrafos con Windows o Mac que quieren búsqueda con IA y selección de imágenes sin subir su biblioteca a un servicio en la nube, y que necesitan saber qué confirman las fuentes, qué implica la activación y si el producto sigue actualizándose.',
    readTime: '9 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Excire Foto',
    targetKeywords: [
      'reseña excire foto',
      'excire foto 2027',
      'gestor de fotos con ia local',
      'organizador de fotos con reconocimiento facial sin conexión',
      'software de selección de fotos con ia',
      'alternativa a lightroom búsqueda de fotos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto es un gestor de fotos y vídeos de código cerrado para Windows 11 y macOS 12 o posterior que, según Excire, analiza tu biblioteca en local con búsqueda por IA, búsqueda de personas, reconocimiento de texto y selección.** Es un pago único (229 € en la caja de Excire el 13 de diciembre de 2026), con prueba de 14 días, y necesita una cuenta de Excire y un código de activación. La actualización gratuita 5.1 añadió la búsqueda dentro de vídeos.',
    quickAnswerTop: {
      es: {
        question: '¿Excire Foto mantiene tus fotos en tu propio ordenador?',
        answer:
          'Según Excire, sí: su página de producto dice «Everything runs locally, your photos stay on your computer» y que no se envían datos a terceros. La activación requiere una cuenta de Excire y un código, compartir en la nube es una función opcional aparte, y Excire no indica si la app funciona sin conexión tras la activación. PromptQuorum no ha inspeccionado el tráfico de red.',
        bullets: [
          'Código cerrado, pago único sin suscripción; 229 € en la caja de Excire el 13 de diciembre de 2026 y 249 USD de precio de lista según Excire.',
          'Windows 11 (x86, 64 bits) y macOS 12 o posterior, Apple silicon e Intel; mínimo 8 GB de RAM, 16 GB recomendados.',
          'Funciones: búsqueda libre, de personas y de texto, palabras clave, duplicados, selección y, desde la 5.1, búsqueda en vídeos.',
          'Prueba de 14 días sin método de pago; una versión principal nueva es una actualización de pago con descuento.',
          'Versión actual 5.1.1, instaladores del 18 de noviembre de 2026; interfaz en alemán e inglés.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Excire Foto?', anchor: 'what-is-excire-foto' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones principales', anchor: 'key-features' },
      { label: 'Funciones de IA y dónde se ejecutan', anchor: 'ai-features' },
      { label: 'Flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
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
            text: 'Excire Foto es una app de escritorio de pago y código cerrado para Windows y Mac que, según su fabricante, busca fotos por contenido, agrupa personas, lee texto en imágenes y puntúa tomas, todo en tu propio ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas, indicas tus carpetas de fotos, dejas que las analice una vez y luego buscas escribiendo lo que aparece en la imagen; Excire dice que no se sube nada, aunque la activación requiere una cuenta de Excire.',
          },
        ],
        items: [
          'Mantenimiento: Excire anunció una gran actualización gratuita el 9 de noviembre de 2026 y los instaladores 5.1.1 son del 18 de noviembre de 2026.',
          'Fabricante: Pattern Recognition Company GmbH, en Lübeck (Alemania), que opera con el nombre Excire; el producto salió como Excire Foto 2027 el 16 de junio de 2026.',
          'Instalación: un instalador normal para Windows o macOS y después activación con cuenta de Excire y código de activación, o la prueba de 14 días.',
          'Coste: pago único, 229 € en la caja el 13 de diciembre de 2026 (249 USD de lista); las versiones mayores son actualizaciones de pago con descuento.',
          'Alcance: gestión de fotos y vídeos con búsqueda por IA y selección de imágenes; no hay chat ni asistente de modelo de lenguaje.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Novedad de la [actualización gratuita 5.1](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/): los vídeos se buscan por contenido, el resultado se abre en el momento exacto, un fotograma se guarda como foto y los datos GPS se convierten en ciudad y país.',
          },
          {
            type: 'note',
            text: 'Esta reseña se basa en la web, la tienda, la página de prueba, las entradas sobre actualizaciones, los artículos de soporte y la declaración de privacidad de Excire. PromptQuorum no ha instalado Excire Foto, así que no valora la calidad de búsqueda, la velocidad ni la precisión.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: '¿Qué es Excire Foto?',
        content: [
          '**Excire Foto es un programa independiente de gestión de fotos y vídeos para Windows y macOS que añade búsqueda con IA y herramientas de selección a una biblioteca de fotos local.** Excire afirma que todo se ejecuta en tu ordenador y que el programa no envía datos a terceros. Excire Foto 2027 se anunció el 15 de junio de 2026 y está disponible desde el 16 de junio de 2026.',
          'El fabricante es Pattern Recognition Company GmbH, de Lübeck (Alemania). Excire también vende Excire Search, un complemento para Adobe Lightroom Classic, y una Excire Foto Office Edition para Windows 11 por suscripción; esta reseña trata el producto de consumo Excire Foto 2027. El 9 de noviembre de 2026 Excire anunció una gran actualización gratuita para quienes tienen Excire Foto 2027. Su página de noticias cita un premio TIPA World (17 de abril de 2026) y un premio EISA (18 de septiembre de 2026); PromptQuorum no los comprobó con las entidades que los otorgan.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Excire Foto se instala con un instalador para Windows y macOS; después inicias sesión con una cuenta de Excire y lo activas con un código o empiezas la prueba de 14 días.**',
        ],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
          { 'Opción': 'Página del producto', 'Cómo conseguirlo': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { 'Opción': 'Prueba gratuita', 'Cómo conseguirlo': '[Prueba de 14 días](https://excire.com/en/trial/), sin método de pago' },
          { 'Opción': 'Comprar', 'Cómo conseguirlo': '[Tienda de Excire](https://excire.com/en/shop/): pago único; la caja mostraba 229 € el 13 de diciembre de 2026' },
          { 'Opción': 'Windows', 'Cómo conseguirlo': 'Instalador .exe para Windows 11, enlazado en el [artículo de descarga](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { 'Opción': 'Mac', 'Cómo conseguirlo': 'Descargas .dmg separadas para Apple silicon e Intel, en el mismo artículo de descarga' },
          { 'Opción': 'Declaración de privacidad', 'Cómo conseguirlo': '[Declaración de privacidad de Excire](https://excire.com/en/datenschutzerklaerung/): cubre el sitio web, no el comportamiento de la app' },
          { 'Opción': 'Código fuente', 'Cómo conseguirlo': 'Ninguno: software propietario' },
        ],
        note: 'Versión reseñada: Excire Foto 2027, 5.1.1. Precio: 229 € en la caja de Excire el 13 de diciembre de 2026; la [entrada de lanzamiento](https://excire.com/en/excire-foto-2027-is-here/) da 249 USD como precio regular en EE. UU. [PhotoWorkout](https://www.photoworkout.com/?p=155339) indica actualizaciones por 79 USD desde Excire Foto 2025 y 99 USD desde 2024. Impuestos y moneda pueden variar según el país.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Excire indica Windows 11 o macOS 12 o posterior, un procesador de 64 bits con AVX y al menos 8 GB de RAM, con 16 GB o más recomendados.**',
        ],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          { 'Elemento': 'Sistema operativo', 'Qué dicen las fuentes': 'macOS 12 o posterior, o Windows 11 (x86, 64 bits); según la tienda, no está optimizado para Windows en Snapdragon/ARM' },
          { 'Elemento': 'Procesadores Mac', 'Qué dicen las fuentes': 'Descargas separadas para Mac con Apple silicon e Intel' },
          { 'Elemento': 'Procesador', 'Qué dicen las fuentes': 'CPU multinúcleo de 64 bits con AVX; no se admiten AMD Phenom II/Athlon II ni Intel Core 2 Duo antiguos' },
          { 'Elemento': 'Memoria', 'Qué dicen las fuentes': 'Mínimo 8 GB, recomendado 16 GB o más' },
          { 'Elemento': 'Espacio en disco', 'Qué dicen las fuentes': 'Unos 900 MB por cada 100.000 fotos para las bases de datos y unos 25 GB para vistas previas en máxima calidad con RAW' },
          { 'Elemento': 'GPU', 'Qué dicen las fuentes': 'No se indica ningún requisito de GPU' },
          { 'Elemento': 'HEIC en Windows', 'Qué dicen las fuentes': 'Los archivos HEIC necesitan las extensiones HEIF y HEVC de Microsoft para mostrarse' },
          { 'Elemento': 'Idioma de la app', 'Qué dicen las fuentes': 'Alemán e inglés (tienda)' },
        ],
        note: 'Estos mínimos proceden de la tienda y de la página del producto de Excire; PromptQuorum no midió el tiempo de análisis ni el uso de memoria en ningún equipo.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Estos pasos siguen las páginas de producto, prueba y descarga de Excire; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Descarga el instalador',
            whyItMatters: 'Toma el .exe de Windows o el .dmg para Apple silicon o Intel del artículo de descarga de Excire y luego ejecuta el instalador o monta la imagen de disco.',
          },
          {
            title: 'Crea una cuenta y activa',
            whyItMatters: 'Excire dice que hace falta una cuenta de usuario de Excire y que el software debe activarse una vez con un código de activación; la prueba dura 14 días sin método de pago.',
          },
          {
            title: 'Haz una copia y añade tus carpetas',
            whyItMatters: 'Excire aconseja copiar antes una base de datos existente, porque una base de datos migrada a la versión 5.x no puede abrirse con versiones anteriores.',
          },
          {
            title: 'Deja que termine el análisis',
            whyItMatters: 'Las fotos deben analizarse antes de que funcione la búsqueda por contenido; según Excire, las fotos existentes deben reanalizarse para usar la nueva búsqueda de texto.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones principales',
        content: [
          '**Todo lo siguiente procede de la página de producto, la publicación de lanzamiento o la comparación de versiones de Excire; PromptQuorum no ha probado nada.** Los puntos sobre vídeo y lugares proceden de la entrada de actualización de noviembre.',
        ],
        items: [
          '**Búsqueda.** Búsqueda de contenido en texto libre, búsqueda de imágenes similares, búsqueda de personas, reconocimiento de escenas y objetos y una barra combinada de búsqueda y filtros.',
          '**Reconocimiento de texto.** Excire Foto 2027 lee el texto de las imágenes, como carteles y documentos, y resalta las coincidencias en la vista previa.',
          '**Palabras clave y duplicados.** Palabras clave automáticas para fotos y vídeos y una búsqueda de duplicados.',
          '**Selección.** Comprobación de nitidez, una selección inteligente, una vista de comparación, una cuadrícula 3×3 y focus peaking.',
          '**Biblioteca.** Colecciones, valoraciones, etiquetas de color, banderas, edición de metadatos, un mapa mundial, un gráfico de línea de tiempo y compatibilidad con RAW.',
          '**Compartir.** Colecciones compartidas mediante Dropbox, Google Drive, Microsoft OneDrive y Nextcloud.',
          '**Búsqueda en vídeos.** Desde la 5.1 se indexan fotogramas de cada vídeo, el resultado se abre en el momento exacto y un fotograma puede guardarse como foto.',
          '**Nombres de lugar.** La geocodificación inversa añade ciudad y país a partir del GPS del archivo; no adivina el lugar por la imagen.',
        ],
        note: 'La comparación de versiones de Excire indica que el reconocimiento de texto, la vista de mapa y el gráfico de línea de tiempo son novedades de Excire Foto 2027 y no figuran en las versiones 2025 y 2024.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'Funciones de IA y dónde se ejecutan',
        content: [
          '**La IA trabaja sobre imágenes: reconoce contenido, rostros y texto en tus fotos para que puedas buscarlas y seleccionarlas; no se describe ningún asistente de chat ni modelo de lenguaje.**',
        ],
        items: [
          '**Búsqueda por contenido.** Escribes lo que aparece en la imagen y el programa encuentra las fotos que coinciden; Excire no indica qué modelos hay detrás.',
          '**Personas.** Se detectan y agrupan los rostros para que puedas buscar y nombrar personas y escribir nombres de personas en los archivos al guardar los metadatos.',
          '**Texto en imágenes.** Novedad de 2027; las fotos existentes deben analizarse de nuevo antes de poder buscar su texto.',
          '**Dónde se ejecuta.** Excire dice que todo el procesamiento ocurre en local en tu ordenador, sin dependencia de la nube, y que las fotos no se suben para su análisis.',
          '**Vídeos.** Excire elige fotogramas representativos para la búsqueda por IA; puedes añadir o quitar fotogramas sin cambiar el archivo.',
        ],
        note: 'Son afirmaciones de la propia Excire. PromptQuorum no probó la relevancia de la búsqueda, la precisión de la agrupación de rostros, el reconocimiento de texto en otros idiomas ni la velocidad.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La página de producto de Excire dice «Everything runs locally, your photos stay on your computer» y «Excire Foto does not send any data to external parties».** En las preguntas frecuentes del producto, Excire responde «No» a si las fotos se suben para su análisis y dice que no usa una solución en la nube.',
          'Según las fuentes, tres cosas salen al exterior. La activación requiere una cuenta de Excire y un código; la declaración de privacidad de la web dice que el proveedor 10Duke genera los códigos y que el registro trata datos como nombre, correo, campos de dirección, contraseña, un identificador de hardware, el nombre del producto y una marca de tiempo. El pago se hace con FastSpring. Compartir mediante Dropbox, Google Drive, OneDrive o Nextcloud envía las fotos compartidas a esos servicios cuando lo usas. La declaración cubre la web y no describe comprobaciones de actualizaciones, informes de fallos ni el comportamiento en red tras la activación.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante, no resultados de una auditoría. Excire no indica si el programa funciona totalmente sin conexión tras la activación, y PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Fotógrafos con grandes bibliotecas locales** que quieren buscar por contenido, personas y texto sin subir nada a un servicio en la nube.',
          '**Personas que evitan las suscripciones** y prefieren un pago único, aceptando las actualizaciones principales de pago.',
          '**Usuarios que descartan muchas tomas parecidas** y quieren comprobación de nitidez y una vista de comparación.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Registro de cambios.** Excire publica entradas sobre actualizaciones, pero no hallamos un registro fechado de la 5.1.1; la fecha procede de los instaladores.',
          '**Calidad de la IA.** No se probaron la relevancia de la búsqueda, la agrupación de rostros, el reconocimiento de texto ni la velocidad.',
          '**Uso sin conexión.** Según el [artículo de activación](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase) de Excire, el código se introduce una sola vez y después basta con iniciar sesión en tu cuenta de Excire (y mantenerla iniciada) para activar el software; no dice si eso funciona sin conexión a internet.',
          '**Precio en otros sitios.** 229 € es lo que nos mostró la caja; país, impuestos u ofertas pueden cambiarlo.',
          '**GPU y modelos de IA.** Las fuentes leídas no indican requisito ni ventaja de GPU ni nombres de modelos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        content: [
          'Immich, PhotoPrism y Ente Photos declaran licencia AGPL-3.0; Mylio Photos y Tonfotos son de código cerrado, como Excire Foto.',
        ],
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[Immich](/es/power-local-llm/immich-review)', 'Plataformas': 'Servidor (Docker), apps móviles, navegador', 'Precio / licencia': 'Gratis / AGPL-3.0', 'Diferencia clave': 'Servidor autoalojado con copia desde el móvil; se instala con Docker y es de código abierto' },
          { 'App': '[PhotoPrism](/es/power-local-llm/photoprism-review)', 'Plataformas': 'Servidor (Docker), navegador', 'Precio / licencia': 'Community gratis / AGPL-3.0', 'Diferencia clave': 'Aplicación web autoalojada con etiquetas de IA integradas, no es un programa de escritorio' },
          { 'App': '[Ente Photos](/es/power-local-llm/ente-photos-review)', 'Plataformas': 'iOS, Android, escritorio, web', 'Precio / licencia': '10 GB gratis, planes de pago / AGPL-3.0', 'Diferencia clave': 'Almacenamiento cifrado en la nube con IA en el dispositivo; no es un gestor de biblioteca local' },
          { 'App': '[Mylio Photos](/es/power-local-llm/mylio-photos-review)', 'Plataformas': 'Windows, Mac, iOS, Android', 'Precio / licencia': 'Descarga gratis, suscripción / código cerrado', 'Diferencia clave': 'Sincroniza una biblioteca entre ordenadores y móviles' },
          { 'App': '[Tonfotos](/es/power-local-llm/tonfotos-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Nivel gratis o licencia única / código cerrado', 'Diferencia clave': 'También en Linux; el nivel gratis limita personas etiquetadas' },
        ],
        note: 'Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Excire Foto es un LLM local?',
            a: 'No. Las fuentes describen reconocimiento de imágenes, rostros y texto para buscar fotos y no mencionan ninguna función de chat ni modelo de lenguaje.',
          },
          {
            q: '¿Excire Foto funciona sin conexión?',
            a: 'Excire dice que el procesamiento se ejecuta en local en tu ordenador, pero también que hacen falta una cuenta de Excire y un código de activación para activar el software; no indica si funciona sin internet tras la activación.',
          },
          {
            q: '¿Cuánto cuesta Excire Foto?',
            a: '229 € en la caja de Excire el 13 de diciembre de 2026; Excire indica 249 USD como precio regular en EE. UU. Es un pago único y la prueba es gratuita durante 14 días.',
          },
          {
            q: '¿Tengo que pagar las actualizaciones?',
            a: 'Según Excire, las correcciones de errores y las mejoras menores son gratuitas, mientras que las actualizaciones con mejoras importantes son de pago, con un descuento sustancial para clientes existentes.',
          },
          {
            q: '¿Puedo probarlo antes de comprar?',
            a: 'Sí: Excire ofrece una prueba de 14 días para Windows o Mac y dice que no hace falta método de pago. La página de prueba no indica límites de funciones.',
          },
          {
            q: '¿El proyecto sigue mantenido?',
            a: 'Sí, según la última comprobación: Excire anunció una actualización gratuita el 9 de noviembre de 2026 y los instaladores 5.1.1 son del 18 de noviembre de 2026.',
          },
          {
            q: '¿En qué idiomas está Excire Foto?',
            a: 'La tienda de Excire indica alemán e inglés para Excire Foto 2027. No figuran otros idiomas de interfaz.',
          },
          {
            q: '¿Excire Foto busca en vídeos?',
            a: 'Sí, desde la actualización gratuita 5.1. Según Excire, indexa fotogramas de cada vídeo, admite búsqueda por texto, personas, palabras clave, similitud y texto visible, y abre el vídeo en el punto hallado. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Cuáles son los inconvenientes de Excire Foto?',
            a: 'Es de código cerrado, necesita cuenta y activación, no es un editor de retoque, solo está en alemán e inglés y las versiones mayores se pagan aparte. Excire no indica cómo funciona sin conexión tras activarlo.',
          },
          {
            q: '¿Cuánto cuesta actualizar desde Excire Foto 2025?',
            a: 'PhotoWorkout indica 79 USD desde Excire Foto 2025 y 99 USD desde 2024. La tienda de Excire envía el código de descuento a quienes ya pagaron; comprueba allí el importe.',
          },
          {
            q: '¿En qué se diferencian Excire Foto y Excire Search?',
            a: 'Excire Foto es un programa independiente; Excire Search es un complemento de Adobe Lightroom Classic. Según Excire, sus bases de datos son independientes y las fotos se analizan por separado.',
          },
          {
            q: '¿Hay una versión gratuita de Excire Foto?',
            a: 'Excire no ofrece una versión gratuita permanente, solo una prueba de 14 días sin método de pago, que con la 5.1 puede repetirse. Descarga los instaladores solo desde Excire.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Excire Foto ofrece, según su fabricante, búsqueda por IA, de personas, reconocimiento de texto, búsqueda en vídeos y selección en tu propio ordenador, con pago único y 14 días de prueba. En contra: código cerrado, cuenta y código de activación obligatorios, no se indica su comportamiento sin conexión, interfaz solo en alemán e inglés y versiones mayores de pago. Encaja con fotógrafos en Windows 11 y macOS que quieran una herramienta local sin suscripción y la prueben antes; quien necesite código abierto o autoalojado debe mirar otra opción.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ficha de Excire Foto](https://excire.com/en/excire-foto/) — funciones, procesamiento local, activación y política de actualizaciones.',
          '[Tienda de Excire](https://excire.com/en/shop/) — versión actual, idiomas, requisitos y caja.',
          '[Página de prueba de Excire](https://excire.com/en/trial/) — condiciones de la prueba de 14 días.',
          '[Entrada de lanzamiento de Excire Foto 2027](https://excire.com/en/excire-foto-2027-is-here/) — fecha y precio regular, 15 de junio de 2026.',
          '[Entrada de la actualización de Excire](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — búsqueda en vídeos y geocodificación inversa, 9 de noviembre de 2026.',
          '[Noticias de Excire](https://excire.com/en/news/) — actualizaciones y premios.',
          '[Artículo de descarga del soporte de Excire](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — versión 5.1.1 e instaladores.',
          '[Declaración de privacidad de Excire](https://excire.com/en/datenschutzerklaerung/) — datos de la web, proveedor de activación y pago.',
          '[Reseña de PhotoWorkout](https://www.photoworkout.com/?p=155339) — fuente externa de los precios de actualización.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Immich](/es/power-local-llm/immich-review) — una biblioteca de fotos autoalojada con copia desde el móvil y búsqueda inteligente.',
          '[Reseña de PhotoPrism](/es/power-local-llm/photoprism-review) — otra biblioteca de fotos autoalojada con etiquetas de IA integradas.',
          '[Reseña de Ente Photos](/es/power-local-llm/ente-photos-review) — copia de fotos cifrada con búsqueda de rostros y en lenguaje natural en el dispositivo.',
          '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-fr.webp',
    title: 'Test d’Excire Foto : gestionnaire de photos IA local pour Windows et Mac',
    seoTitle: 'Test d’Excire Foto : gestionnaire de photos IA local',
    intro:
      'Excire Foto est un gestionnaire de photos et de vidéos propriétaire pour Windows et macOS dont la recherche par IA, la recherche de personnes, la reconnaissance de texte et le tri s’exécutent sur votre ordinateur, selon son éditeur allemand. Il est vendu en achat unique et exige un compte Excire et un code d’activation. La version actuelle est Excire Foto 2027, 5.1.1 ; les installateurs datent du 18 novembre 2026. Ce test repose sur les informations publiées par l’éditeur.',
    metaDescription:
      'Test d’Excire Foto : gestionnaire de photos Windows et Mac dont la recherche IA et la reconnaissance de texte sont locales, selon l’éditeur. Achat unique.',
    twitterDescription:
      'Test d’Excire Foto : gestionnaire de photos et de vidéos en achat unique pour Windows et Mac, avec recherche par IA locale selon l’éditeur. Recherche vidéo de la 5.1, prix, prérequis et confidentialité.',
    audience:
      'Photographes sous Windows ou Mac qui veulent une recherche IA et un tri des images sans envoyer leur photothèque vers un service cloud, et qui doivent savoir ce que confirment les sources, ce qu’implique l’activation et si le produit est encore mis à jour.',
    readTime: '9 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test Excire Foto',
    targetKeywords: [
      'test excire foto',
      'excire foto 2027',
      'gestionnaire de photos ia local',
      'organiseur de photos reconnaissance faciale hors ligne',
      'logiciel de tri de photos par ia',
      'alternative à lightroom recherche de photos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto est un gestionnaire de photos et de vidéos propriétaire pour Windows 11 et macOS 12 ou plus récent qui, selon Excire, analyse votre bibliothèque en local avec recherche par IA, recherche de personnes, reconnaissance de texte et tri.** C’est un achat unique (229 € à la caisse d’Excire le 13 décembre 2026), avec 14 jours d’essai, qui exige un compte Excire et un code d’activation. La mise à jour gratuite 5.1 a ajouté la recherche dans les vidéos.',
    quickAnswerTop: {
      fr: {
        question: 'Excire Foto garde-t-il vos photos sur votre propre ordinateur ?',
        answer:
          'Selon Excire, oui : sa page produit indique « Everything runs locally, your photos stay on your computer » et qu’aucune donnée n’est envoyée à des tiers. L’activation exige un compte Excire et un code, le partage cloud est une fonction facultative distincte, et Excire ne dit pas si l’application fonctionne hors ligne après l’activation. PromptQuorum n’a pas inspecté le trafic réseau.',
        bullets: [
          'Propriétaire, achat unique sans abonnement ; 229 € à la caisse d’Excire le 13 décembre 2026, et 249 USD de prix catalogue selon Excire.',
          'Windows 11 (x86, 64 bits) et macOS 12 ou ultérieur, Apple silicon et Intel ; 8 Go de RAM minimum, 16 Go recommandés.',
          'Fonctions : recherche libre, de personnes et de texte, mots-clés, doublons, tri et, depuis la 5.1, recherche dans les vidéos.',
          'Essai de 14 jours sans moyen de paiement ; une nouvelle version majeure est une mise à niveau payante avec remise.',
          'Version actuelle 5.1.1, installateurs du 18 novembre 2026 ; interface en allemand et en anglais.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce qu’Excire Foto ?', anchor: 'what-is-excire-foto' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Prérequis', anchor: 'requirements' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions principales', anchor: 'key-features' },
      { label: 'Fonctions d’IA et où elles s’exécutent', anchor: 'ai-features' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'À qui il s’adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n’avons pas pu vérifier', anchor: 'who-should-not-use' },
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
            text: 'Excire Foto est une application de bureau payante à code fermé pour Windows et Mac qui, selon son éditeur, recherche les photos par contenu, regroupe les personnes, lit le texte des images et note les prises de vue, le tout sur votre propre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez, indiquez vos dossiers de photos, la laissez les analyser une fois, puis cherchez en tapant ce que montre l’image ; Excire affirme que rien n’est envoyé, mais l’activation exige un compte Excire.',
          },
        ],
        items: [
          'Suivi : Excire a annoncé une grande mise à jour gratuite le 9 novembre 2026, et les installateurs 5.1.1 datent du 18 novembre 2026.',
          'Éditeur : Pattern Recognition Company GmbH, à Lübeck (Allemagne), qui exerce sous le nom Excire ; le produit est sorti sous le nom d’Excire Foto 2027 le 16 juin 2026.',
          'Installation : un installateur classique pour Windows ou macOS, puis activation avec un compte Excire et un code d’activation, ou l’essai de 14 jours.',
          'Coût : achat unique, 229 € à la caisse le 13 décembre 2026 (249 USD au catalogue) ; les versions majeures sont des mises à niveau payantes avec remise.',
          'Périmètre : gestion de photos et de vidéos avec recherche IA et tri des images ; il n’y a ni chat ni assistant à modèle de langage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nouveautés de la [mise à jour gratuite 5.1](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) : recherche dans les vidéos par contenu, ouverture au bon moment, enregistrement d’une image en photo et conversion des données GPS en noms de ville et de pays.',
          },
          {
            type: 'note',
            text: 'Ce test repose sur le site, la boutique, la page d’essai, les billets de mise à jour, les articles d’assistance et la déclaration de confidentialité d’Excire. PromptQuorum n’a pas installé Excire Foto : la qualité de recherche, la vitesse et la précision ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'Qu’est-ce qu’Excire Foto ?',
        content: [
          '**Excire Foto est un logiciel autonome de gestion de photos et de vidéos pour Windows et macOS qui ajoute recherche IA et outils de sélection à une photothèque locale.** Excire affirme que tout s’exécute sur votre ordinateur et que le logiciel n’envoie aucune donnée à des tiers. Excire Foto 2027 a été annoncé le 15 juin 2026 et est disponible depuis le 16 juin 2026.',
          'L’éditeur est Pattern Recognition Company GmbH, à Lübeck (Allemagne). Excire vend aussi Excire Search, un module pour Adobe Lightroom Classic, et une Excire Foto Office Edition pour Windows 11 par abonnement ; ce test porte sur le produit grand public Excire Foto 2027. Le 9 novembre 2026, Excire a annoncé une grande mise à jour gratuite pour les détenteurs d’Excire Foto 2027. Sa page d’actualités cite un prix TIPA World (17 avril 2026) et un prix EISA (18 septembre 2026) ; PromptQuorum ne les a pas vérifiés auprès des organismes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Excire Foto s’installe avec un installateur pour Windows et macOS ; vous vous connectez ensuite avec un compte Excire et l’activez avec un code, ou vous lancez l’essai de 14 jours.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          { 'Option': 'Page produit', 'Comment l’obtenir': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { 'Option': 'Essai gratuit', 'Comment l’obtenir': '[Essai de 14 jours](https://excire.com/en/trial/), sans moyen de paiement' },
          { 'Option': 'Acheter', 'Comment l’obtenir': '[Boutique Excire](https://excire.com/en/shop/) : achat unique ; la caisse affichait 229 € le 13 décembre 2026' },
          { 'Option': 'Windows', 'Comment l’obtenir': 'Installateur .exe pour Windows 11, lié dans l’[article de téléchargement](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { 'Option': 'Mac', 'Comment l’obtenir': 'Téléchargements .dmg distincts pour Apple silicon et Intel, dans le même article' },
          { 'Option': 'Confidentialité', 'Comment l’obtenir': '[Déclaration de confidentialité d’Excire](https://excire.com/en/datenschutzerklaerung/) : elle couvre le site web, pas le comportement de l’application' },
          { 'Option': 'Code source', 'Comment l’obtenir': 'Aucun : logiciel propriétaire' },
        ],
        note: 'Version testée : Excire Foto 2027, 5.1.1. Prix : 229 € à la caisse d’Excire le 13 décembre 2026 ; le [billet de lancement](https://excire.com/en/excire-foto-2027-is-here/) donne 249 USD comme prix normal aux États-Unis. [PhotoWorkout](https://www.photoworkout.com/?p=155339) indique des mises à niveau à 79 USD depuis Excire Foto 2025 et 99 USD depuis 2024. Taxes et devise peuvent varier selon le pays.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Excire indique Windows 11 ou macOS 12 ou ultérieur, un processeur 64 bits avec AVX et au moins 8 Go de RAM, 16 Go ou plus étant recommandés.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          { 'Élément': 'Système d’exploitation', 'Ce que disent les sources': 'macOS 12 ou ultérieur, ou Windows 11 (x86, 64 bits) ; selon la boutique, non optimisé pour Windows sur Snapdragon/ARM' },
          { 'Élément': 'Processeurs Mac', 'Ce que disent les sources': 'Téléchargements distincts pour les Mac Apple silicon et Intel' },
          { 'Élément': 'Processeur', 'Ce que disent les sources': 'CPU 64 bits multicœur avec AVX ; les anciens AMD Phenom II/Athlon II et Intel Core 2 Duo ne sont pas pris en charge' },
          { 'Élément': 'Mémoire', 'Ce que disent les sources': '8 Go minimum, 16 Go ou plus recommandés' },
          { 'Élément': 'Espace disque', 'Ce que disent les sources': 'Environ 900 Mo pour 100 000 photos pour les bases de données et environ 25 Go pour les aperçus en qualité maximale avec RAW' },
          { 'Élément': 'GPU', 'Ce que disent les sources': 'Aucune exigence de GPU n’est indiquée' },
          { 'Élément': 'HEIC sous Windows', 'Ce que disent les sources': 'Les fichiers HEIC exigent les extensions Microsoft HEIF et HEVC pour s’afficher' },
          { 'Élément': 'Langue de l’app', 'Ce que disent les sources': 'Allemand et anglais (boutique)' },
        ],
        note: 'Ces minimums proviennent de la boutique et de la page produit d’Excire ; PromptQuorum n’a mesuré ni le temps d’analyse ni l’utilisation de la mémoire sur aucun matériel.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Ces étapes suivent les pages produit, essai et téléchargement d’Excire ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Télécharger l’installateur',
            whyItMatters: 'Prenez le .exe Windows ou le .dmg pour Apple silicon ou Intel dans l’article de téléchargement d’Excire, puis lancez l’installateur ou montez l’image disque.',
          },
          {
            title: 'Créer un compte et activer',
            whyItMatters: 'Excire indique qu’un compte utilisateur Excire est requis et que le logiciel doit être activé une fois avec un code d’activation ; l’essai dure 14 jours sans moyen de paiement.',
          },
          {
            title: 'Sauvegarder, puis ajouter vos dossiers',
            whyItMatters: 'Excire conseille de sauvegarder d’abord une base de données existante, car une base migrée vers la version 5.x ne peut pas être ouverte par les versions antérieures.',
          },
          {
            title: 'Laisser l’analyse se terminer',
            whyItMatters: 'Les photos doivent être analysées avant que la recherche par contenu fonctionne ; selon Excire, les photos existantes doivent être analysées à nouveau pour utiliser la nouvelle recherche de texte.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions principales',
        content: [
          '**Tout ce qui suit provient de la page produit, de l’annonce de lancement ou du comparatif des versions d’Excire ; PromptQuorum n’en a testé aucun point.** Les points sur la vidéo et les lieux viennent du billet de mise à jour de novembre.',
        ],
        items: [
          '**Recherche.** Recherche de contenu en texte libre, recherche d’images similaires, recherche de personnes, reconnaissance de scènes et d’objets et barre combinée de recherche et de filtres.',
          '**Reconnaissance de texte.** Excire Foto 2027 lit le texte des images, par exemple sur des panneaux et des documents, et surligne les résultats dans l’aperçu.',
          '**Mots-clés et doublons.** Mots-clés automatiques pour les photos et les vidéos, et recherche de doublons.',
          '**Tri des images.** Contrôle de la netteté, sélection intelligente, vue de comparaison, grille 3×3 et focus peaking.',
          '**Photothèque.** Collections, notes, étiquettes de couleur, drapeaux, édition des métadonnées, carte du monde, graphique chronologique et prise en charge du RAW.',
          '**Partage.** Partage de collections via Dropbox, Google Drive, Microsoft OneDrive et Nextcloud.',
          '**Recherche vidéo.** Depuis la 5.1, des images de chaque vidéo sont indexées, le résultat s’ouvre au bon moment et une image peut être enregistrée en photo.',
          '**Noms de lieux.** Le géocodage inverse ajoute ville et pays à partir du GPS du fichier ; il ne devine pas le lieu d’après l’image.',
        ],
        note: 'Le comparatif des versions d’Excire présente la reconnaissance de texte, la vue carte et le graphique chronologique comme nouveautés d’Excire Foto 2027, absentes des versions 2025 et 2024.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'Fonctions d’IA et où elles s’exécutent',
        content: [
          '**L’IA travaille sur les images : elle reconnaît contenus, visages et texte dans vos photos pour que vous puissiez les rechercher et les sélectionner ; aucun assistant de chat ni modèle de langage n’est décrit.**',
        ],
        items: [
          '**Recherche par contenu.** Vous tapez ce que montre l’image et le logiciel trouve les photos correspondantes ; Excire ne nomme pas les modèles utilisés.',
          '**Personnes.** Les visages sont détectés et regroupés pour que vous puissiez rechercher et nommer des personnes, et écrire leurs noms dans les fichiers lors de l’enregistrement des métadonnées.',
          '**Texte dans les images.** Nouveauté de 2027 ; les photos existantes doivent être analysées à nouveau avant que leur texte soit consultable.',
          '**Où cela s’exécute.** Excire affirme que tout le traitement a lieu en local sur votre ordinateur, sans dépendance au cloud, et que les photos ne sont pas envoyées pour analyse.',
          '**Vidéos.** Excire choisit des images représentatives pour la recherche par IA ; vous pouvez en ajouter ou en retirer sans modifier le fichier.',
        ],
        note: 'Il s’agit des déclarations d’Excire elle-même. PromptQuorum n’a testé ni la pertinence de la recherche, ni la précision du regroupement des visages, ni la reconnaissance de texte dans d’autres langues, ni la vitesse.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La page produit d’Excire indique « Everything runs locally, your photos stay on your computer » et « Excire Foto does not send any data to external parties ».** Dans la FAQ du produit, Excire répond « No » à la question de savoir si les photos sont envoyées pour analyse et dit ne pas utiliser de solution cloud.',
          'Selon les sources, trois choses sortent de l’ordinateur. L’activation exige un compte Excire et un code ; la déclaration de confidentialité du site indique que le prestataire 10Duke génère les codes et que l’inscription traite notamment le nom, l’adresse e-mail, des champs d’adresse, le mot de passe, un identifiant matériel, le nom du produit et un horodatage. Le paiement passe par FastSpring. Le partage via Dropbox, Google Drive, OneDrive ou Nextcloud envoie les photos partagées à ces services lorsque vous l’utilisez. La déclaration couvre le site et ne décrit ni les vérifications de mise à jour, ni les rapports de plantage, ni le comportement réseau après activation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit de déclarations de l’éditeur, pas de résultats d’audit. Excire ne dit pas si le logiciel fonctionne entièrement hors ligne après l’activation, et PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les photographes avec de grandes photothèques locales** qui veulent chercher par contenu, personnes et texte sans rien envoyer à un service cloud.',
          '**Les personnes qui évitent les abonnements** et préfèrent un achat unique, en acceptant des mises à niveau majeures payantes.',
          '**Les utilisateurs qui trient beaucoup de prises de vue similaires** et veulent un contrôle de netteté et une vue de comparaison.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Journal des modifications.** Excire publie des billets de mise à jour, mais nous n’avons pas trouvé de journal daté pour la 5.1.1 ; la date vient des installateurs.',
          '**Qualité de l’IA.** La pertinence de la recherche, le regroupement des visages, la reconnaissance de texte et la vitesse n’ont pas été testés.',
          '**Usage hors ligne.** Selon l’[article d’activation](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase) d’Excire, le code n’est saisi qu’une fois, puis il suffit de se connecter à votre compte Excire (et d’y rester connecté) pour activer le logiciel ; Excire ne dit pas si cela fonctionne sans connexion internet.',
          '**Prix ailleurs.** 229 € est le montant affiché par la caisse ; pays, taxes ou promotions peuvent le modifier.',
          '**GPU et modèles d’IA.** Les sources lues n’indiquent ni exigence ni apport d’un GPU, ni noms de modèles.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        content: [
          'Immich, PhotoPrism et Ente Photos affichent une licence AGPL-3.0 ; Mylio Photos et Tonfotos sont propriétaires, comme Excire Foto.',
        ],
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Application': '[Immich](/fr/power-local-llm/immich-review)', 'Plateformes': 'Serveur (Docker), applis mobiles, navigateur', 'Prix / licence': 'Gratuit / AGPL-3.0', 'Différence clé': 'Serveur auto-hébergé avec sauvegarde depuis le téléphone ; installation via Docker, open source' },
          { 'Application': '[PhotoPrism](/fr/power-local-llm/photoprism-review)', 'Plateformes': 'Serveur (Docker), navigateur', 'Prix / licence': 'Community gratuite / AGPL-3.0', 'Différence clé': 'Application web auto-hébergée avec étiquettes IA intégrées, pas un logiciel de bureau' },
          { 'Application': '[Ente Photos](/fr/power-local-llm/ente-photos-review)', 'Plateformes': 'iOS, Android, bureau, web', 'Prix / licence': '10 Go gratuits, offres payantes / AGPL-3.0', 'Différence clé': 'Stockage cloud chiffré avec IA sur l’appareil ; pas de gestionnaire de photothèque local' },
          { 'Application': '[Mylio Photos](/fr/power-local-llm/mylio-photos-review)', 'Plateformes': 'Windows, Mac, iOS, Android', 'Prix / licence': 'Téléchargement gratuit, abonnement / propriétaire', 'Différence clé': 'Synchronise une bibliothèque entre ordinateurs et mobiles' },
          { 'Application': '[Tonfotos](/fr/power-local-llm/tonfotos-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Offre gratuite ou licence unique / propriétaire', 'Différence clé': 'Aussi sous Linux ; l’offre gratuite limite les personnes' },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Excire Foto est-il un LLM local ?',
            a: 'Non. Les sources décrivent la reconnaissance d’images, de visages et de texte pour la recherche de photos et ne mentionnent ni fonction de chat ni modèle de langage.',
          },
          {
            q: 'Excire Foto fonctionne-t-il hors ligne ?',
            a: 'Excire dit que le traitement s’exécute en local sur votre ordinateur, mais aussi qu’un compte Excire et un code d’activation sont requis pour activer le logiciel ; le fonctionnement sans internet après l’activation n’est pas précisé.',
          },
          {
            q: 'Combien coûte Excire Foto ?',
            a: '229 € à la caisse d’Excire le 13 décembre 2026 ; Excire indique 249 USD comme prix normal aux États-Unis. C’est un achat unique, avec un essai gratuit de 14 jours.',
          },
          {
            q: 'Dois-je payer les mises à jour ?',
            a: 'Selon Excire, les corrections de bogues et les petites améliorations sont gratuites, tandis que les mises à niveau apportant des améliorations majeures sont payantes, avec une remise importante pour les clients existants.',
          },
          {
            q: 'Puis-je l’essayer avant d’acheter ?',
            a: 'Oui : Excire propose un essai de 14 jours pour Windows ou Mac et indique qu’aucun moyen de paiement n’est requis. La page d’essai ne précise pas les limites de fonctions.',
          },
          {
            q: 'Le projet est-il encore maintenu ?',
            a: 'Oui, au dernier contrôle : Excire a annoncé une mise à jour gratuite le 9 novembre 2026 et les installateurs 5.1.1 datent du 18 novembre 2026.',
          },
          {
            q: 'En quelles langues Excire Foto est-il disponible ?',
            a: 'La boutique d’Excire indique l’allemand et l’anglais pour Excire Foto 2027. Aucune autre langue d’interface n’est mentionnée.',
          },
          {
            q: 'Excire Foto sait-il chercher dans les vidéos ?',
            a: 'Oui, depuis la mise à jour gratuite 5.1. Selon Excire, des images de chaque vidéo sont indexées pour la recherche par texte, personnes, mots-clés, similarité et texte visible, et la vidéo s’ouvre au bon endroit. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Quels sont les inconvénients d’Excire Foto ?',
            a: 'Il est propriétaire, exige un compte et une activation, n’est pas un outil de retouche, n’existe qu’en allemand et en anglais, et les versions majeures sont payantes. Excire n’indique pas le comportement hors ligne après activation.',
          },
          {
            q: 'Combien coûte la mise à niveau depuis Excire Foto 2025 ?',
            a: 'PhotoWorkout indique 79 USD depuis Excire Foto 2025 et 99 USD depuis 2024. La boutique d’Excire envoie le code de remise aux anciens clients payants ; vérifiez le montant.',
          },
          {
            q: 'Quelle différence entre Excire Foto et Excire Search ?',
            a: 'Excire Foto est un programme autonome ; Excire Search est un module pour Adobe Lightroom Classic. Selon Excire, les bases de données sont indépendantes : les photos sont analysées séparément.',
          },
          {
            q: 'Existe-t-il une version gratuite d’Excire Foto ?',
            a: 'Excire ne propose pas de version gratuite permanente, seulement un essai de 14 jours sans moyen de paiement, renouvelable avec la 5.1. Téléchargez les installateurs uniquement chez Excire.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Excire Foto propose, selon son éditeur, recherche par IA, recherche de personnes, reconnaissance de texte, recherche vidéo et tri sur votre ordinateur, en achat unique avec 14 jours d’essai. En face : logiciel propriétaire, compte et code d’activation obligatoires, fonctionnement hors ligne non précisé, interface en allemand ou anglais seulement et versions majeures payantes. Il convient aux photographes sous Windows 11 et macOS qui veulent un outil local sans abonnement et l’essaient d’abord ; pour de l’open source ou de l’auto-hébergement, cherchez ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit Excire Foto](https://excire.com/en/excire-foto/) — fonctions, traitement local, activation et mises à niveau.',
          '[Boutique Excire](https://excire.com/en/shop/) — version actuelle, langues, prérequis et caisse.',
          '[Page d’essai Excire](https://excire.com/en/trial/) — conditions de l’essai de 14 jours.',
          '[Billet de lancement d’Excire Foto 2027](https://excire.com/en/excire-foto-2027-is-here/) — date et prix normal, 15 juin 2026.',
          '[Billet de mise à jour Excire](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — recherche vidéo et géocodage inverse, 9 novembre 2026.',
          '[Actualités Excire](https://excire.com/en/news/) — mises à jour et prix.',
          '[Article de téléchargement de l’assistance Excire](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — version 5.1.1 et installateurs.',
          '[Déclaration de confidentialité Excire](https://excire.com/en/datenschutzerklaerung/) — données du site, prestataire d’activation et paiement.',
          '[Test de PhotoWorkout](https://www.photoworkout.com/?p=155339) — source tierce pour les prix de mise à niveau.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test d’Immich](/fr/power-local-llm/immich-review) — une photothèque auto-hébergée avec sauvegarde depuis le téléphone et recherche intelligente.',
          '[Test de PhotoPrism](/fr/power-local-llm/photoprism-review) — une autre photothèque auto-hébergée avec étiquettes IA intégrées.',
          '[Test d’Ente Photos](/fr/power-local-llm/ente-photos-review) — sauvegarde de photos chiffrée avec recherche de visages et en langage naturel sur l’appareil.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-ja.webp',
    title: 'Excire Fotoレビュー：WindowsとMac向けのローカルAI写真管理ソフト',
    seoTitle: 'Excire Fotoレビュー：ローカルAI写真管理ソフト',
    intro:
      'Excire FotoはWindowsとmacOS向けのクローズドソースの写真・動画管理ソフトです。ドイツの開発元によれば、AI検索、人物検索、文字認識、写真選別は自分のコンピューター上で動作します。買い切りで、Excireアカウントとアクティベーションコードが必要です。現行版はExcire Foto 2027のバージョン5.1.1で、インストーラーの日付は2026年11月18日です。本レビューは開発元の公開情報に基づきます。',
    metaDescription:
      'Excire Fotoレビュー：AI検索と文字認識がローカルで動作するとされる、Windows/Mac向けの写真管理ソフト。買い切り型、14日間の試用あり。',
    twitterDescription:
      'Excire Fotoレビュー：開発元によればAI検索がローカルで動くWindows/Mac向け買い切り写真・動画管理ソフト。5.1の動画内検索、価格、動作要件、プライバシー。',
    audience:
      'ライブラリをクラウドにアップロードせずにAI検索や選別を使いたいWindows/Macの写真家のうち、情報源が確認している点、アクティベーションの内容、製品がまだ更新されているかを知りたい方。',
    readTime: '9分で読めます',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Excire Foto レビュー',
    targetKeywords: [
      'excire foto レビュー',
      'excire foto 2027',
      'ローカル ai 写真管理',
      '顔認識 写真整理 オフライン',
      'ai 写真 選別 ソフト',
      'lightroom 代替 写真検索',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Fotoは、Windows 11とmacOS 12以降向けのクローズドソース写真・動画管理ソフトです。Excireによれば、AI検索、人物検索、文字認識、写真選別でライブラリをローカル解析します。** 買い切り（2026年12月13日時点のExcireの決済画面で229ユーロ、米ドル定価は249ドル）で14日間の試用があり、Excireアカウントとアクティベーションコードが必要です。無料の5.1アップデートで動画内検索が追加されました。',
    quickAnswerTop: {
      ja: {
        question: 'Excire Fotoは写真を自分のコンピューターの中にとどめますか？',
        answer:
          'Excireによれば、はい。製品ページには「Everything runs locally, your photos stay on your computer」とあり、第三者にデータを送らないとされています。アクティベーションにはExcireアカウントとコードが必要で、クラウド共有は別の任意機能です。アクティベーション後にオフラインで動くかどうかは、Excireは述べていません。PromptQuorumはネットワーク通信を検査していません。',
        bullets: [
          'クローズドソースの買い切りでサブスクリプションなし。2026年12月13日の決済画面では229ユーロ、Excireの米ドル定価は249ドル。',
          'Windows 11（x86、64ビット）とmacOS 12以降（Apple siliconとIntel）。メモリは最低8GB、推奨16GBです。',
          '機能：自由文・人物・文字検索、自動キーワード付け、重複検索、写真選別、5.1からは動画内検索。',
          '支払い方法不要の14日間試用。新しいメジャーバージョンは割引付きの有料アップグレードです。',
          '現行版は5.1.1（インストーラーは2026年11月18日付）。画面表示はドイツ語と英語。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Excire Fotoとは', anchor: 'what-is-excire-foto' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '主な機能', anchor: 'key-features' },
      { label: 'AI機能と実行場所', anchor: 'ai-features' },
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
            text: 'Excire Fotoは、WindowsとMac向けの有料クローズドソースのデスクトップアプリで、開発元によると、写真を内容で検索し、人物をまとめ、画像内の文字を読み取り、写真を評価する処理をすべて自分のコンピューター上で行います。',
          },
          {
            type: 'plain-terms',
            text: 'インストールして写真フォルダーを指定し、一度解析させたあと、写っているものを入力して探します。Excireはアップロードしないとしていますが、アクティベーションにはExcireアカウントが必要です。',
          },
        ],
        items: [
          '保守状況：Excireは2026年11月9日に大型の無料アップデートを告知し、5.1.1のインストーラーは2026年11月18日付です。',
          '開発元：ドイツ・リューベックのPattern Recognition Company GmbH（Excireの名称で事業展開）。製品はExcire Foto 2027として2026年6月16日に発売されました。',
          '導入：WindowsまたはmacOS向けの通常のインストーラーで、そのあとExcireアカウントとアクティベーションコードで有効化するか、14日間の試用を使います。',
          '費用：買い切り。2026年12月13日の決済画面で229ユーロ（米ドル定価249ドル）。メジャー版は割引付きの有料アップグレードです。',
          '範囲：AI検索と選別を備えた写真・動画管理ソフトで、チャットや言語モデルのアシスタントはありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '無料の[5.1アップデート](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/)の新機能：動画を内容で検索でき、結果は該当場面から開き、フレームを写真として保存でき、GPS情報から都市名と国名を付けられます。',
          },
          {
            type: 'note',
            text: '本レビューはExcireのウェブサイト、ショップ、試用ページ、アップデート記事、サポート記事、プライバシー声明に基づきます。PromptQuorumはExcire Fotoをインストールしていないため、検索精度、速度、正確さは評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'Excire Fotoとは',
        content: [
          '**Excire Fotoは、WindowsとmacOS向けの単体の写真・動画管理ソフトで、ローカルの写真ライブラリにAI検索と選別ツールを加えます。** Excireは、すべてがコンピューター上で動作し、第三者にデータを送らないと述べています。Excire Foto 2027は2026年6月15日に発表され、2026年6月16日から入手できます。',
          '開発元はドイツ・リューベックのPattern Recognition Company GmbHです。ExcireはAdobe Lightroom Classic用プラグインのExcire Search、Windows 11向けサブスクリプション版のExcire Foto Office Editionも販売しています。本レビューの対象は一般向けのExcire Foto 2027です。2026年11月9日、ExcireはExcire Foto 2027の所有者向けに大型の無料アップデートを告知しました。ニュースページには2026年4月17日のTIPA World Awardと2026年9月18日のEISA賞の記事がありますが、PromptQuorumは授賞団体での確認をしていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Excire FotoはWindowsとmacOS向けのインストーラーで導入します。そのあとExcireアカウントでサインインし、コードで有効化するか、14日間の試用を開始します。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': '製品ページ', '入手方法': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { '項目': '無料試用', '入手方法': '[14日間の試用](https://excire.com/en/trial/)、支払い方法は不要' },
          { '項目': '購入', '入手方法': '[Excireショップ](https://excire.com/en/shop/)：買い切り。2026年12月13日の決済画面は229ユーロ' },
          { '項目': 'Windows', '入手方法': 'Windows 11向けの.exeインストーラー（[ダウンロード記事](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)からリンク）' },
          { '項目': 'Mac', '入手方法': 'Apple silicon用とIntel用の別々の.dmg（同じダウンロード記事）' },
          { '項目': 'プライバシー', '入手方法': '[Excireのプライバシーに関する声明](https://excire.com/en/datenschutzerklaerung/)：対象はウェブサイトで、アプリの動作ではない' },
          { '項目': 'ソースコード', '入手方法': 'なし：プロプライエタリソフトウェア' },
        ],
        note: 'レビュー対象：Excire Foto 2027 バージョン5.1.1。価格：2026年12月13日のExcireの決済画面で229ユーロ。[発売記事](https://excire.com/en/excire-foto-2027-is-here/)は米国の通常価格を249ドルとしています。[PhotoWorkout](https://www.photoworkout.com/?p=155339)によるとアップグレードは2025版から79ドル、2024版から99ドルです。税や通貨は国により異なります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Excireは、Windows 11またはmacOS 12以降、AVX対応の64ビットプロセッサー、最低8GBのメモリ（推奨は16GB以上）を挙げています。**',
        ],
        columns: ['項目', '情報源の記載'],
        rows: [
          { '項目': 'OS', '情報源の記載': 'macOS 12以降、またはWindows 11（x86、64ビット）。ショップによるとSnapdragon/ARM版Windowsには最適化されていません' },
          { '項目': 'Macのプロセッサー', '情報源の記載': 'Apple siliconとIntelのMacで別々のダウンロード' },
          { '項目': 'プロセッサー', '情報源の記載': 'AVX対応のマルチコア64ビットCPU。古いAMD Phenom II/Athlon IIとIntel Core 2 Duoは非対応' },
          { '項目': 'メモリ', '情報源の記載': '最低8GB、推奨16GB以上' },
          { '項目': 'ディスク容量', '情報源の記載': 'データベースは10万枚あたり約900MB、RAWを含む最高画質のプレビューは約25GB' },
          { '項目': 'GPU', '情報源の記載': 'GPU要件の記載なし' },
          { '項目': 'WindowsのHEIC', '情報源の記載': 'HEICファイルの表示にはMicrosoftのHEIFおよびHEVC拡張機能が必要' },
          { '項目': 'アプリの言語', '情報源の記載': 'ドイツ語と英語（ショップ掲載）' },
        ],
        note: 'これらの最低要件はExcireのショップと製品ページによるものです。PromptQuorumは、どのハードウェアでも解析時間やメモリ使用量を測定していません。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**以下の手順はExcireの製品ページ、試用ページ、ダウンロードページに基づくもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'インストーラーをダウンロードする',
            whyItMatters: 'Excireのダウンロード記事から、Windows用.exe、またはApple silicon用かIntel用の.dmgを入手し、インストーラーを実行するかディスクイメージをマウントします。',
          },
          {
            title: 'アカウントを作成して有効化する',
            whyItMatters: 'Excireによると、Excireユーザーアカウントが必須で、ソフトウェアはアクティベーションコードで一度有効化する必要があります。試用は支払い方法なしで14日間です。',
          },
          {
            title: 'バックアップしてからフォルダーを追加する',
            whyItMatters: 'バージョン5.xに移行したデータベースは古いバージョンでは開けないため、Excireは既存のデータベースを先にバックアップするよう勧めています。',
          },
          {
            title: '解析の完了を待つ',
            whyItMatters: '内容検索が機能する前に写真を解析しておく必要があります。Excireによると、新しい文字検索を使うには既存の写真を再解析する必要があります。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はすべてExcireの製品ページ、発売告知、バージョン比較に基づくもので、PromptQuorumが試したものはありません。**動画と地名の項目は11月のアップデート記事に基づきます。',
        ],
        items: [
          '**検索。** 自由文による内容検索、類似画像検索、人物検索、シーン・物体認識、検索とフィルターを一体にしたバー。',
          '**文字認識。** Excire Foto 2027は、看板や書類など画像内の文字を読み取り、プレビュー上で一致箇所を強調表示します。',
          '**キーワードと重複。** 写真と動画の自動キーワード付けと、重複検索。',
          '**選別。** シャープネスのチェック、スマート選択、比較用のサーベイビュー、3×3グリッド、フォーカスピーキング。',
          '**ライブラリ。** コレクション、レーティング、カラーラベル、フラグ、メタデータ編集、世界地図ビュー、タイムライングラフ、RAW対応。',
          '**共有。** Dropbox、Google Drive、Microsoft OneDrive、Nextcloudを通じたコレクションの共有。',
          '**動画内検索。** 5.1から各動画のフレームが索引化され、結果は該当場面から開き、フレームを写真として保存できます。',
          '**地名の付与。** 逆ジオコーディングはファイル内のGPS情報から都市と国を追加します。画像から場所を推測するものではありません。',
        ],
        note: 'Excireのバージョン比較では、文字認識、地図ビュー、タイムライングラフはExcire Foto 2027の新機能で、2025版と2024版にはないとされています。',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI機能と実行場所',
        content: [
          '**AIは画像ベースで、写真の内容、顔、文字を認識して検索と選別を助けます。チャットアシスタントや言語モデルについての記載はありません。**',
        ],
        items: [
          '**内容検索。** 写っているものを入力すると、一致する写真が見つかります。背後のモデル名はExcireから示されていません。',
          '**人物。** 顔が検出されてまとめられ、人物の検索や名前付けができ、メタデータ保存時に人物名をファイルに書き込めます。',
          '**画像内の文字。** 2027年版の新機能です。文字を検索するには、既存の写真を再解析する必要があります。',
          '**実行場所。** Excireは、すべての処理はクラウドに依存せずコンピューター上でローカルに行われ、写真は解析のためにアップロードされないと述べています。',
          '**動画。** ExcireがAI検索用の代表フレームを選びます。動画ファイルを変えずにフレームを追加・削除できます。',
        ],
        note: 'これらはExcire自身の説明です。PromptQuorumは、検索の関連性、顔のグループ化の精度、他言語の文字認識、速度を検証していません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**Excireの製品ページには「Everything runs locally, your photos stay on your computer」「Excire Foto does not send any data to external parties」とあります。** 製品のFAQでは、写真が解析のためにアップロードされるかという問いに「No」と答え、クラウドのソリューションは使っていないとしています。',
          '情報源によると外部に出るのは3点です。アクティベーションにはExcireアカウントとコードが必要で、ウェブサイトのプライバシー声明は、コードを事業者10Dukeが発行し、登録では氏名、メールアドレス、住所欄、パスワード、ハードウェア識別子、製品名、タイムスタンプなどを処理するとしています。決済はFastSpringです。Dropbox、Google Drive、OneDrive、Nextcloudでの共有は、利用時に共有した写真を各サービスへ送ります。声明はウェブサイトが対象で、更新確認、クラッシュ報告、認証後の通信については記載がありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の表明であり、監査結果ではありません。Excireは、アクティベーション後に完全オフラインで動作するかどうかを述べていません。PromptQuorumはネットワーク通信を検査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**大規模なローカルライブラリを持つ写真家**：クラウドにアップロードせず、内容・人物・文字で検索したい方。',
          '**サブスクリプションを避けたい方**：買い切り型を好み、有料のメジャーアップグレードを受け入れられる方。',
          '**似た写真を大量に選別する方**：シャープネスのチェックと比較ビューが欲しい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**変更履歴。** Excireはアップデート記事を公開していますが、5.1.1の日付入り変更履歴は見つかりませんでした。日付はインストーラーから取っています。',
          '**AIの品質。** 検索の関連性、顔のグループ化、文字認識、速度は検証していません。',
          '**オフライン利用。** Excireの[アクティベーション記事](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase)によると、コードの入力は一度だけで、その後はExcireアカウントにログインし続けることでソフトウェアが有効化されます。これがインターネット接続なしで機能するかどうかは述べられていません。',
          '**他地域の価格。** 229ユーロは当方に表示された金額です。国、税、セールで変わる場合があります。',
          '**GPUとAIモデル。** GPUの要件や効果、モデル名は確認した情報源に記載がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        content: [
          'Immich、PhotoPrism、Ente PhotosはAGPL-3.0を掲げています。Mylio PhotosとTonfotosはExcire Fotoと同じくクローズドソースです。',
        ],
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Immich](/ja/power-local-llm/immich-review)', '対応プラットフォーム': 'サーバー（Docker）、スマホアプリ、ブラウザ', '価格／ライセンス': '無料／AGPL-3.0', '主な違い': 'スマホのバックアップ付きセルフホストサーバー。Dockerでの導入が必要でオープンソース' },
          { 'アプリ': '[PhotoPrism](/ja/power-local-llm/photoprism-review)', '対応プラットフォーム': 'サーバー（Docker）、ブラウザ', '価格／ライセンス': 'Community版は無料／AGPL-3.0', '主な違い': 'AIラベルを内蔵するセルフホスト型のウェブアプリで、デスクトップソフトではない' },
          { 'アプリ': '[Ente Photos](/ja/power-local-llm/ente-photos-review)', '対応プラットフォーム': 'iOS、Android、デスクトップ、ウェブ', '価格／ライセンス': '10GBまで無料、有料プランあり／AGPL-3.0', '主な違い': '端末上のAIを使う暗号化クラウドストレージ。ローカルのライブラリ管理ソフトではない' },
          { 'アプリ': '[Mylio Photos](/ja/power-local-llm/mylio-photos-review)', '対応プラットフォーム': 'Windows、Mac、iOS、Android', '価格／ライセンス': '無料DL・有料サブスク／非公開ソース', '主な違い': 'PCとスマホでライブラリを同期' },
          { 'アプリ': '[Tonfotos](/ja/power-local-llm/tonfotos-review)', '対応プラットフォーム': 'Windows、macOS、Linux', '価格／ライセンス': '無料版または買い切り／非公開ソース', '主な違い': 'Linux対応。無料版は人物タグ数に制限' },
        ],
        note: '各アプリの最新の価格、ライセンス、対応プラットフォームは、それぞれの公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Excire FotoはローカルのLLMですか？',
            a: 'いいえ。情報源が説明しているのは写真検索のための画像・顔・文字の認識で、チャット機能や言語モデルの記載はありません。',
          },
          {
            q: 'Excire Fotoはオフラインで使えますか？',
            a: 'Excireは処理がコンピューター上でローカルに行われると述べていますが、有効化にはExcireアカウントとアクティベーションコードが必要だとも述べています。アクティベーション後にインターネットなしで動くかどうかは記載がありません。',
          },
          {
            q: 'Excire Fotoの価格はいくらですか？',
            a: '2026年12月13日のExcireの決済画面で229ユーロ、Excireが示す米国の通常価格は249ドルです。買い切りで、試用は14日間無料です。',
          },
          {
            q: 'アップデートは有料ですか？',
            a: 'Excireによると、バグ修正と軽微な改善は無料で、大きな改善を含むアップグレードは有料です。既存の顧客には大幅な割引があるとされています。',
          },
          {
            q: '購入前に試せますか？',
            a: 'はい。ExcireはWindows/Mac向けに14日間の試用を提供しており、支払い方法は不要としています。試用ページには機能の制限は記載されていません。',
          },
          {
            q: 'プロジェクトはまだメンテナンスされていますか？',
            a: 'はい（直近の確認時点）。Excireは2026年11月9日に無料アップデートを告知し、5.1.1のインストーラーは2026年11月18日付です。',
          },
          {
            q: 'Excire Fotoは何語に対応していますか？',
            a: 'Excireのショップには、Excire Foto 2027の対応言語としてドイツ語と英語が掲載されています。日本語の画面表示は記載されていません。',
          },
          {
            q: 'Excire Fotoは動画を検索できますか？',
            a: 'はい、無料の5.1アップデート以降です。Excireによると各動画のフレームを索引化し、文章、人物、キーワード、類似、画面内文字で検索でき、該当場面から再生します。PromptQuorumは未検証です。',
          },
          {
            q: 'Excire Fotoの欠点は何ですか？',
            a: 'クローズドソースで、アカウントと認証が必要、レタッチ用の編集ソフトではなく、画面はドイツ語と英語のみ、メジャー版は有料です。認証後のオフライン動作は明記されていません。',
          },
          {
            q: 'Excire Foto 2025からのアップグレードはいくらですか？',
            a: 'PhotoWorkoutによると2025版から79ドル、2024版から99ドルです。有料の旧版ユーザーにはExcireのショップで割引コードが案内されるので、金額はそこで確認してください。',
          },
          {
            q: 'Excire FotoとExcire Searchの違いは？',
            a: 'Excire Fotoは単体ソフト、Excire SearchはAdobe Lightroom Classic用プラグインです。Excireによるとデータベースは別なので、写真はそれぞれで解析が必要です。',
          },
          {
            q: 'Excire Fotoに無料版はありますか？',
            a: '恒久的な無料版は掲載されておらず、支払い方法なしの14日間試用のみです。5.1で再度試せるとExcireは述べています。インストーラーはExcireから入手してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          '開発元によればExcire Fotoは、AI検索、人物検索、文字認識、動画内検索、写真選別を自分のコンピューターで行え、買い切りで14日間試せます。一方、クローズドソースで、Excireアカウントとコードが必須、認証後のオフライン動作は不明、画面はドイツ語と英語のみ、メジャー版は有料です。サブスクなしのローカルツールを求め、まず試用するWindows 11・macOSの写真ユーザーに向きます。オープンソースや自前サーバーが必要なら他を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Excire Foto製品ページ](https://excire.com/en/excire-foto/) — 機能、ローカル処理、認証、アップグレード方針。',
          '[Excireショップ](https://excire.com/en/shop/) — 現行版、対応言語、動作要件、決済。',
          '[Excire試用ページ](https://excire.com/en/trial/) — 14日間試用の条件。',
          '[Excire Foto 2027発売記事](https://excire.com/en/excire-foto-2027-is-here/) — 発売日と通常価格（2026年6月15日）。',
          '[Excireアップデート記事](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — 動画内検索と逆ジオコーディング（2026年11月9日）。',
          '[Excireニュース](https://excire.com/en/news/) — アップデートと受賞の記事。',
          '[Excireサポートのダウンロード記事](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — バージョン5.1.1とインストーラー。',
          '[Excireプライバシー声明](https://excire.com/en/datenschutzerklaerung/) — ウェブサイトのデータ処理、認証事業者、決済。',
          '[PhotoWorkoutのレビュー](https://www.photoworkout.com/?p=155339) — アップグレード価格の第三者情報。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Immichレビュー](/ja/power-local-llm/immich-review) — スマホのバックアップとスマート検索を備えたセルフホスト型の写真ライブラリ。',
          '[PhotoPrismレビュー](/ja/power-local-llm/photoprism-review) — AIラベルを内蔵する、もうひとつのセルフホスト型写真ライブラリ。',
          '[Ente Photosレビュー](/ja/power-local-llm/ente-photos-review) — 端末上の顔検索と自然言語検索を備えた暗号化写真バックアップ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-pt.webp',
    title: 'Análise do Excire Foto: gerenciador de fotos com IA local para Windows e Mac',
    seoTitle: 'Análise do Excire Foto: gerenciador de fotos com IA local',
    intro:
      'O Excire Foto é um gerenciador de fotos e vídeos de código fechado para Windows e macOS cuja busca por IA, busca de pessoas, reconhecimento de texto e seleção rodam no seu próprio computador, segundo a fabricante alemã. É vendido em compra única e exige uma conta Excire e um código de ativação. A versão atual é o Excire Foto 2027, 5.1.1; os instaladores são de 18 de novembro de 2026. Esta análise se baseia nas informações publicadas pela fabricante.',
    metaDescription:
      'Análise do Excire Foto: gerenciador de fotos para Windows e Mac com busca por IA e reconhecimento de texto locais, segundo o fabricante. Compra única.',
    twitterDescription:
      'Análise do Excire Foto: gerenciador de fotos e vídeos de compra única para Windows e Mac com busca por IA local, segundo a fabricante. Busca em vídeos da 5.1, preço, requisitos e privacidade.',
    audience:
      'Fotógrafos com Windows ou Mac que querem busca com IA e seleção de imagens sem enviar a biblioteca para um serviço na nuvem, e que precisam saber o que as fontes confirmam, o que a ativação envolve e se o produto ainda recebe atualizações.',
    readTime: '9 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise Excire Foto',
    targetKeywords: [
      'análise excire foto',
      'excire foto 2027',
      'gerenciador de fotos com ia local',
      'organizador de fotos com reconhecimento facial offline',
      'software de seleção de fotos com ia',
      'alternativa ao lightroom busca de fotos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**O Excire Foto é um gerenciador de fotos e vídeos de código fechado para Windows 11 e macOS 12 ou mais recente que, segundo a Excire, analisa sua biblioteca localmente com busca por IA, busca de pessoas, reconhecimento de texto e seleção.** É uma compra única (229 € no checkout da Excire em 13 de dezembro de 2026; preço de tabela de US$ 249), com teste de 14 dias, e exige conta Excire e código de ativação. A atualização gratuita 5.1 adicionou a busca dentro de vídeos.',
    quickAnswerTop: {
      pt: {
        question: 'O Excire Foto mantém suas fotos no seu próprio computador?',
        answer:
          'Segundo a Excire, sim: a página do produto diz "Everything runs locally, your photos stay on your computer" e que nenhum dado é enviado a terceiros. A ativação exige uma conta Excire e um código, o compartilhamento na nuvem é um recurso opcional separado, e a Excire não diz se o app funciona offline após a ativação. A PromptQuorum não inspecionou o tráfego de rede.',
        bullets: [
          'Código fechado, compra única sem assinatura; 229 € no checkout em 13 de dezembro de 2026 e US$ 249 de tabela segundo a Excire.',
          'Windows 11 (x86, 64 bits) e macOS 12 ou posterior, Apple silicon e Intel; mínimo de 8 GB de RAM, 16 GB recomendados.',
          'Recursos: busca livre, de pessoas e de texto, palavras-chave, duplicatas, seleção e, desde a 5.1, busca em vídeos.',
          'Teste de 14 dias sem forma de pagamento; uma nova versão principal é uma atualização paga com desconto.',
          'Versão atual 5.1.1, instaladores de 18 de novembro de 2026; interface em alemão e inglês.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Excire Foto?', anchor: 'what-is-excire-foto' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Principais recursos', anchor: 'key-features' },
      { label: 'Recursos de IA e onde eles rodam', anchor: 'ai-features' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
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
            text: 'O Excire Foto é um app de desktop pago e de código fechado para Windows e Mac que, segundo o fabricante, busca fotos pelo conteúdo, agrupa pessoas, lê texto em imagens e avalia as fotos, tudo no seu próprio computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala, indica suas pastas de fotos, deixa que ele as analise uma vez e depois pesquisa digitando o que aparece na imagem; a Excire diz que nada é enviado, mas a ativação exige uma conta Excire.',
          },
        ],
        items: [
          'Manutenção: a Excire anunciou uma grande atualização gratuita em 9 de novembro de 2026, e os instaladores 5.1.1 são de 18 de novembro de 2026.',
          'Fabricante: Pattern Recognition Company GmbH, em Lübeck (Alemanha), que atua sob o nome Excire; o produto foi lançado como Excire Foto 2027 em 16 de junho de 2026.',
          'Instalação: um instalador comum para Windows ou macOS, depois ativação com conta Excire e código de ativação, ou o teste de 14 dias.',
          'Custo: compra única, 229 € no checkout em 13 de dezembro de 2026 (US$ 249 de tabela); versões principais são upgrades pagos com desconto.',
          'Escopo: gerenciamento de fotos e vídeos com busca por IA e seleção de imagens; não há chat nem assistente de modelo de linguagem.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Novidades da [atualização gratuita 5.1](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/): vídeos pesquisáveis pelo conteúdo, resultado aberto no momento certo, quadro salvo como foto e dados de GPS convertidos em cidade e país.',
          },
          {
            type: 'note',
            text: 'Esta análise se baseia no site, na loja, na página de teste, nos textos sobre atualizações, nos artigos de suporte e na declaração de privacidade da Excire. O PromptQuorum não instalou o Excire Foto, portanto não avalia qualidade da busca, velocidade nem precisão.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'O que é o Excire Foto?',
        content: [
          '**O Excire Foto é um programa independente de gerenciamento de fotos e vídeos para Windows e macOS que acrescenta busca por IA e ferramentas de seleção a uma biblioteca local de fotos.** A Excire afirma que tudo roda no seu computador e que o programa não envia dados a terceiros. O Excire Foto 2027 foi anunciado em 15 de junho de 2026 e está disponível desde 16 de junho de 2026.',
          'A fabricante é a Pattern Recognition Company GmbH, de Lübeck (Alemanha). A Excire também vende o Excire Search, um plugin para o Adobe Lightroom Classic, e a Excire Foto Office Edition para Windows 11 por assinatura; esta análise trata do produto de consumo Excire Foto 2027. Em 9 de novembro de 2026, a Excire anunciou uma grande atualização gratuita para donos do Excire Foto 2027. Sua página de notícias cita um prêmio TIPA World (17 de abril de 2026) e um prêmio EISA (18 de setembro de 2026); o PromptQuorum não os conferiu com as entidades.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Excire Foto é instalado com um instalador para Windows e macOS; depois você entra com uma conta Excire e o ativa com um código ou inicia o teste de 14 dias.**',
        ],
        columns: ['Opção', 'Onde obter'],
        rows: [
          { 'Opção': 'Página do produto', 'Onde obter': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { 'Opção': 'Teste gratuito', 'Onde obter': '[Teste de 14 dias](https://excire.com/en/trial/), sem forma de pagamento' },
          { 'Opção': 'Comprar', 'Onde obter': '[Loja da Excire](https://excire.com/en/shop/): compra única; o checkout mostrava 229 € em 13 de dezembro de 2026' },
          { 'Opção': 'Windows', 'Onde obter': 'Instalador .exe para Windows 11, linkado no [artigo de download](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { 'Opção': 'Mac', 'Onde obter': 'Downloads .dmg separados para Apple silicon e Intel, no mesmo artigo de download' },
          { 'Opção': 'Privacidade', 'Onde obter': '[Declaração de privacidade da Excire](https://excire.com/en/datenschutzerklaerung/): cobre o site, não o comportamento do app' },
          { 'Opção': 'Código-fonte', 'Onde obter': 'Nenhum: software proprietário' },
        ],
        note: 'Versão analisada: Excire Foto 2027, 5.1.1. Preço: 229 € no checkout da Excire em 13 de dezembro de 2026; o [texto de lançamento](https://excire.com/en/excire-foto-2027-is-here/) informa US$ 249 como preço regular nos EUA. A [PhotoWorkout](https://www.photoworkout.com/?p=155339) informa upgrades por US$ 79 a partir do Excire Foto 2025 e US$ 99 a partir do 2024. Impostos e moeda variam conforme o país.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A Excire indica Windows 11 ou macOS 12 ou posterior, um processador de 64 bits com AVX e pelo menos 8 GB de RAM, com 16 GB ou mais recomendados.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          { 'Item': 'Sistema operacional', 'O que dizem as fontes': 'macOS 12 ou posterior, ou Windows 11 (x86, 64 bits); segundo a loja, não é otimizado para Windows em Snapdragon/ARM' },
          { 'Item': 'Processadores Mac', 'O que dizem as fontes': 'Downloads separados para Macs com Apple silicon e Intel' },
          { 'Item': 'Processador', 'O que dizem as fontes': 'CPU multinúcleo de 64 bits com AVX; AMD Phenom II/Athlon II e Intel Core 2 Duo antigos não são suportados' },
          { 'Item': 'Memória', 'O que dizem as fontes': 'Mínimo de 8 GB, recomendado 16 GB ou mais' },
          { 'Item': 'Espaço em disco', 'O que dizem as fontes': 'Cerca de 900 MB por 100.000 fotos para os bancos de dados e cerca de 25 GB para prévias em qualidade máxima com RAW' },
          { 'Item': 'GPU', 'O que dizem as fontes': 'Nenhum requisito de GPU é informado' },
          { 'Item': 'HEIC no Windows', 'O que dizem as fontes': 'Arquivos HEIC precisam das extensões HEIF e HEVC da Microsoft para serem exibidos' },
          { 'Item': 'Idioma do app', 'O que dizem as fontes': 'Alemão e inglês (loja)' },
        ],
        note: 'Esses mínimos vêm da loja e da página do produto da Excire; a PromptQuorum não mediu o tempo de análise nem o uso de memória em nenhum hardware.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Estes passos seguem as páginas de produto, teste e download da Excire; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Baixe o instalador',
            whyItMatters: 'Pegue o .exe do Windows ou o .dmg para Apple silicon ou Intel no artigo de download da Excire e execute o instalador ou monte a imagem de disco.',
          },
          {
            title: 'Crie uma conta e ative',
            whyItMatters: 'A Excire diz que uma conta de usuário Excire é obrigatória e que o software precisa ser ativado uma vez com um código de ativação; o teste dura 14 dias sem forma de pagamento.',
          },
          {
            title: 'Faça backup e adicione suas pastas',
            whyItMatters: 'A Excire recomenda fazer backup antes de um banco de dados existente, porque um banco migrado para a versão 5.x não pode ser aberto por versões antigas.',
          },
          {
            title: 'Deixe a análise terminar',
            whyItMatters: 'As fotos precisam ser analisadas antes de a busca por conteúdo funcionar; segundo a Excire, fotos existentes precisam ser reanalisadas para usar a nova busca de texto.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Principais recursos',
        content: [
          '**Tudo o que segue vem da página do produto, do anúncio de lançamento ou da comparação de versões da Excire; a PromptQuorum não testou nenhum item.** Os itens sobre vídeo e lugares vêm do texto de atualização de novembro.',
        ],
        items: [
          '**Busca.** Busca de conteúdo em texto livre, busca de imagens semelhantes, busca de pessoas, reconhecimento de cenas e objetos e uma barra combinada de busca e filtros.',
          '**Reconhecimento de texto.** O Excire Foto 2027 lê texto em imagens, como placas e documentos, e destaca os resultados na prévia.',
          '**Palavras-chave e duplicatas.** Palavras-chave automáticas para fotos e vídeos e busca de duplicatas.',
          '**Seleção.** Verificação de nitidez, seleção inteligente, visão de comparação, grade 3×3 e focus peaking.',
          '**Biblioteca.** Coleções, avaliações, rótulos de cor, bandeiras, edição de metadados, mapa-múndi, gráfico de linha do tempo e suporte a RAW.',
          '**Compartilhamento.** Compartilhamento de coleções por Dropbox, Google Drive, Microsoft OneDrive e Nextcloud.',
          '**Busca em vídeos.** Desde a 5.1, quadros de cada vídeo são indexados, o resultado abre no momento certo e um quadro pode ser salvo como foto.',
          '**Nomes de lugares.** A geocodificação reversa adiciona cidade e país a partir do GPS do arquivo; não adivinha o local pela imagem.',
        ],
        note: 'A comparação de versões da Excire lista reconhecimento de texto, mapa e gráfico de linha do tempo como novidades do Excire Foto 2027, ausentes nas versões 2025 e 2024.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'Recursos de IA e onde eles rodam',
        content: [
          '**A IA trabalha com imagens: reconhece conteúdo, rostos e texto nas suas fotos para que você as pesquise e selecione; nenhum assistente de chat ou modelo de linguagem é descrito.**',
        ],
        items: [
          '**Busca por conteúdo.** Você digita o que aparece na imagem e o programa encontra as fotos correspondentes; a Excire não informa quais modelos usa.',
          '**Pessoas.** Rostos são detectados e agrupados para que você pesquise e nomeie pessoas e grave nomes nos arquivos ao salvar os metadados.',
          '**Texto em imagens.** Novidade de 2027; fotos existentes precisam ser analisadas de novo antes de seu texto poder ser pesquisado.',
          '**Onde roda.** A Excire diz que todo o processamento acontece localmente no seu computador, sem dependência da nuvem, e que as fotos não são enviadas para análise.',
          '**Vídeos.** A Excire escolhe quadros representativos para a busca por IA; você pode adicionar ou remover quadros sem alterar o arquivo.',
        ],
        note: 'Estas são declarações da própria Excire. A PromptQuorum não testou relevância da busca, precisão do agrupamento de rostos, reconhecimento de texto em outros idiomas nem velocidade.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A página do produto da Excire diz "Everything runs locally, your photos stay on your computer" e "Excire Foto does not send any data to external parties".** No FAQ do produto, a Excire responde "No" à pergunta sobre fotos serem enviadas para análise e diz que não usa uma solução na nuvem.',
          'Segundo as fontes, três coisas saem para fora. A ativação exige conta Excire e código; a declaração de privacidade do site diz que o provedor 10Duke gera os códigos e que o registro processa dados como nome, e-mail, campos de endereço, senha, identificador de hardware, nome do produto e carimbo de data e hora. O pagamento passa pela FastSpring. Compartilhar por Dropbox, Google Drive, OneDrive ou Nextcloud envia as fotos compartilhadas a esses serviços quando você usa o recurso. A declaração cobre o site e não descreve verificações de atualização, relatórios de falha nem o comportamento de rede após a ativação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do fabricante, não resultados de auditoria. A Excire não diz se o programa funciona totalmente offline após a ativação, e a PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Fotógrafos com grandes bibliotecas locais** que querem pesquisar por conteúdo, pessoas e texto sem enviar nada a um serviço na nuvem.',
          '**Pessoas que evitam assinaturas** e preferem compra única, aceitando atualizações principais pagas.',
          '**Usuários que descartam muitas fotos parecidas** e querem verificação de nitidez e uma visão de comparação.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Registro de mudanças.** A Excire publica textos sobre atualizações, mas não encontramos um registro datado da 5.1.1; a data vem dos instaladores.',
          '**Qualidade da IA.** Relevância da busca, agrupamento de rostos, reconhecimento de texto e velocidade não foram testados.',
          '**Uso offline.** Segundo o [artigo de ativação](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase) da Excire, o código é inserido apenas uma vez e depois basta entrar na sua conta Excire (e permanecer conectado) para ativar o software; a Excire não diz se isso funciona sem conexão com a internet.',
          '**Preço em outros lugares.** 229 € foi o que o checkout nos mostrou; país, impostos ou promoções podem mudar o valor.',
          '**GPU e modelos de IA.** As fontes lidas não informam exigência nem ganho de GPU, nem nomes de modelos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        content: [
          'Immich, PhotoPrism e Ente Photos declaram licença AGPL-3.0; Mylio Photos e Tonfotos são de código fechado, como o Excire Foto.',
        ],
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Immich](/pt/power-local-llm/immich-review)', 'Plataformas': 'Servidor (Docker), apps móveis, navegador', 'Preço / licença': 'Grátis / AGPL-3.0', 'Diferença principal': 'Servidor auto-hospedado com backup do celular; instalação via Docker, código aberto' },
          { 'App': '[PhotoPrism](/pt/power-local-llm/photoprism-review)', 'Plataformas': 'Servidor (Docker), navegador', 'Preço / licença': 'Community grátis / AGPL-3.0', 'Diferença principal': 'App web auto-hospedado com rótulos de IA integrados, não é um programa de desktop' },
          { 'App': '[Ente Photos](/pt/power-local-llm/ente-photos-review)', 'Plataformas': 'iOS, Android, desktop, web', 'Preço / licença': '10 GB grátis, planos pagos / AGPL-3.0', 'Diferença principal': 'Armazenamento criptografado na nuvem com IA no dispositivo; não é um gerenciador de biblioteca local' },
          { 'App': '[Mylio Photos](/pt/power-local-llm/mylio-photos-review)', 'Plataformas': 'Windows, Mac, iOS, Android', 'Preço / licença': 'Download grátis, assinatura / código fechado', 'Diferença principal': 'Sincroniza uma biblioteca entre computadores e celulares' },
          { 'App': '[Tonfotos](/pt/power-local-llm/tonfotos-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Plano grátis ou licença única / código fechado', 'Diferença principal': 'Também no Linux; plano grátis limita pessoas marcadas' },
        ],
        note: 'Confirme o preço, a licença e as plataformas atuais de cada app na própria página.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Excire Foto é um LLM local?',
            a: 'Não. As fontes descrevem reconhecimento de imagens, rostos e texto para busca de fotos e não citam nenhum recurso de chat nem modelo de linguagem.',
          },
          {
            q: 'O Excire Foto funciona offline?',
            a: 'A Excire diz que o processamento roda localmente no seu computador, mas também que uma conta Excire e um código de ativação são obrigatórios para ativar o software; se ele funciona sem internet após a ativação não é informado.',
          },
          {
            q: 'Quanto custa o Excire Foto?',
            a: '229 € no checkout da Excire em 13 de dezembro de 2026; a Excire informa US$ 249 como preço regular nos EUA. É compra única, com teste grátis de 14 dias.',
          },
          {
            q: 'Preciso pagar pelas atualizações?',
            a: 'Segundo a Excire, correções de bugs e melhorias menores são gratuitas, enquanto atualizações com melhorias importantes são pagas, com um desconto substancial para clientes existentes.',
          },
          {
            q: 'Posso testar antes de comprar?',
            a: 'Sim: a Excire oferece um teste de 14 dias para Windows ou Mac e diz que nenhuma forma de pagamento é exigida. A página de teste não lista limites de recursos.',
          },
          {
            q: 'O projeto ainda é mantido?',
            a: 'Sim, na última verificação: a Excire anunciou uma atualização gratuita em 9 de novembro de 2026, e os instaladores 5.1.1 são de 18 de novembro de 2026.',
          },
          {
            q: 'Em quais idiomas o Excire Foto está disponível?',
            a: 'A loja da Excire lista alemão e inglês para o Excire Foto 2027. Não há indicação de interface em português.',
          },
          {
            q: 'O Excire Foto pesquisa vídeos?',
            a: 'Sim, desde a atualização gratuita 5.1. Segundo a Excire, quadros de cada vídeo são indexados para busca por texto, pessoas, palavras-chave, semelhança e texto visível, e o vídeo abre no trecho encontrado. O PromptQuorum não testou.',
          },
          {
            q: 'Quais são as desvantagens do Excire Foto?',
            a: 'É de código fechado, exige conta e ativação, não é um editor de retoque, só tem alemão e inglês e versões principais são pagas. A Excire não informa o comportamento offline após a ativação.',
          },
          {
            q: 'Quanto custa o upgrade do Excire Foto 2025?',
            a: 'A PhotoWorkout informa US$ 79 a partir do Excire Foto 2025 e US$ 99 a partir do 2024. A loja da Excire envia o código de desconto a quem já pagou; confira o valor lá.',
          },
          {
            q: 'Qual a diferença entre Excire Foto e Excire Search?',
            a: 'O Excire Foto é um programa independente; o Excire Search é um plugin do Adobe Lightroom Classic. Segundo a Excire, os bancos de dados são separados e as fotos são analisadas em cada um.',
          },
          {
            q: 'Existe versão gratuita do Excire Foto?',
            a: 'A Excire não lista versão gratuita permanente, só um teste de 14 dias sem forma de pagamento, que pode ser repetido com a 5.1. Baixe os instaladores apenas da Excire.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Segundo a fabricante, o Excire Foto oferece busca por IA, busca de pessoas, reconhecimento de texto, busca em vídeos e seleção no seu próprio computador, em compra única e com 14 dias de teste. Contra: código fechado, conta e código de ativação obrigatórios, comportamento offline não informado, interface só em alemão e inglês e versões principais pagas. Serve a fotógrafos no Windows 11 e macOS que querem uma ferramenta local sem assinatura e testam antes; quem precisa de código aberto ou hospedagem própria deve procurar outra.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do Excire Foto](https://excire.com/en/excire-foto/) — recursos, processamento local, ativação e política de upgrade.',
          '[Loja da Excire](https://excire.com/en/shop/) — versão atual, idiomas, requisitos e checkout.',
          '[Página de teste da Excire](https://excire.com/en/trial/) — condições do teste de 14 dias.',
          '[Texto de lançamento do Excire Foto 2027](https://excire.com/en/excire-foto-2027-is-here/) — data e preço regular, 15 de junho de 2026.',
          '[Texto da atualização da Excire](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — busca em vídeos e geocodificação reversa, 9 de novembro de 2026.',
          '[Notícias da Excire](https://excire.com/en/news/) — atualizações e prêmios.',
          '[Artigo de download do suporte da Excire](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — versão 5.1.1 e instaladores.',
          '[Declaração de privacidade da Excire](https://excire.com/en/datenschutzerklaerung/) — dados do site, provedor de ativação e pagamento.',
          '[Análise da PhotoWorkout](https://www.photoworkout.com/?p=155339) — fonte terceira dos preços de upgrade.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Immich](/pt/power-local-llm/immich-review) — uma biblioteca de fotos auto-hospedada com backup do celular e busca inteligente.',
          '[Análise do PhotoPrism](/pt/power-local-llm/photoprism-review) — outra biblioteca de fotos auto-hospedada com rótulos de IA integrados.',
          '[Análise do Ente Photos](/pt/power-local-llm/ente-photos-review) — backup de fotos criptografado com busca de rostos e em linguagem natural no dispositivo.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-ar.webp',
    title: 'مراجعة Excire Foto: مدير صور بذكاء اصطناعي محلي',
    seoTitle: 'مراجعة Excire Foto: مدير صور بذكاء اصطناعي محلي',
    intro:
      'Excire Foto برنامج مغلق المصدر لإدارة الصور والفيديو على Windows وmacOS، وتقول الشركة الألمانية المطوّرة إن البحث بالذكاء الاصطناعي والبحث عن الأشخاص والتعرف على النص وانتقاء الصور تعمل على حاسوبك. يُباع بشراء لمرة واحدة ويتطلب حساب Excire ورمز تفعيل. الإصدار الحالي Excire Foto 2027 رقم 5.1.1، وملفات التثبيت مؤرخة 18 نوفمبر 2026. تستند هذه المراجعة إلى المعلومات التي تنشرها الشركة.',
    metaDescription:
      'مراجعة Excire Foto: مدير صور لـWindows وMac يعمل بحثه بالذكاء الاصطناعي وتعرفه على النص محليًا بحسب الشركة. شراء مرة واحدة وتجربة 14 يومًا.',
    twitterDescription:
      'مراجعة Excire Foto: برنامج صور وفيديو بشراء لمرة واحدة على Windows وMac مع بحث محلي بالذكاء الاصطناعي بحسب المطوّر. البحث في الفيديو في 5.1 والسعر والمتطلبات والخصوصية.',
    audience:
      'المصورون على Windows أو Mac الذين يريدون البحث بالذكاء الاصطناعي وانتقاء الصور دون رفع مكتبتهم إلى خدمة سحابية، ويحتاجون إلى معرفة ما تؤكده المصادر وما يتطلبه التفعيل وهل ما زال المنتج يُحدَّث.',
    readTime: 'قراءة 9 دقائق',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Excire Foto',
    targetKeywords: [
      'مراجعة excire foto',
      'excire foto 2027',
      'مدير صور بذكاء اصطناعي محلي',
      'تنظيم الصور بالتعرف على الوجوه دون اتصال',
      'برنامج انتقاء الصور بالذكاء الاصطناعي',
      'بديل lightroom للبحث في الصور',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto برنامج مغلق المصدر لإدارة الصور والفيديو على Windows 11 وmacOS 12 أو أحدث، وبحسب Excire فإنه يحلّل مكتبتك محليًا بالبحث بالذكاء الاصطناعي والبحث عن الأشخاص والتعرف على النص وانتقاء الصور.** شراؤه لمرة واحدة (229 يورو في صفحة الدفع لدى Excire يوم 13 ديسمبر 2026، والسعر المعلن بالدولار 249)، مع تجربة 14 يومًا، ويتطلب حساب Excire ورمز تفعيل. وأضاف التحديث المجاني 5.1 البحث داخل الفيديو.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Excire Foto صورك على حاسوبك الخاص؟',
        answer:
          'بحسب Excire نعم: تقول صفحة المنتج "Everything runs locally, your photos stay on your computer" وإنه لا تُرسل بيانات إلى أطراف خارجية. يتطلب التفعيل حساب Excire ورمزًا، والمشاركة السحابية ميزة اختيارية منفصلة، ولا تذكر Excire هل يعمل التطبيق دون اتصال بعد التفعيل. لم تفحص PromptQuorum حركة الشبكة.',
        bullets: [
          'مغلق المصدر، شراء لمرة واحدة بلا اشتراك؛ 229 يورو في صفحة الدفع يوم 13 ديسمبر 2026 و249 دولارًا سعرًا معلنًا بحسب Excire.',
          'Windows 11 (x86، 64 بت) وmacOS 12 أو أحدث، بمعالجات Apple silicon وIntel؛ الحد الأدنى 8 GB من الذاكرة والموصى به 16 GB.',
          'المزايا: بحث حر وعن الأشخاص والنص، وكلمات مفتاحية، وكشف المكررات، وانتقاء الصور، ومنذ 5.1 البحث داخل الفيديو.',
          'تجربة 14 يومًا دون وسيلة دفع؛ والإصدار الرئيسي الجديد ترقية مدفوعة بخصم.',
          'الإصدار الحالي 5.1.1، وملفات التثبيت بتاريخ 18 نوفمبر 2026؛ الواجهة بالألمانية والإنجليزية.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Excire Foto؟', anchor: 'what-is-excire-foto' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات الرئيسية', anchor: 'key-features' },
      { label: 'ميزات الذكاء الاصطناعي وأين تعمل', anchor: 'ai-features' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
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
            text: 'Excire Foto تطبيق مكتبي مدفوع ومغلق المصدر لنظامي Windows وMac، وهو بحسب الشركة المطوّرة يبحث في الصور حسب المحتوى ويجمّع الأشخاص ويقرأ النص داخل الصور ويقيّم اللقطات، وكل ذلك على حاسوبك الخاص.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته وتحدد مجلدات صورك وتتركه يحللها مرة واحدة ثم تبحث بكتابة ما يظهر في الصورة؛ تقول Excire إنه لا يُرفع شيء، لكن التفعيل يتطلب حساب Excire.',
          },
        ],
        items: [
          'الصيانة: أعلنت Excire تحديثًا مجانيًا كبيرًا في 9 نوفمبر 2026، وملفات تثبيت 5.1.1 بتاريخ 18 نوفمبر 2026.',
          'الجهة المطوّرة: شركة Pattern Recognition Company GmbH في لوبيك بألمانيا وتعمل باسم Excire؛ وصدر المنتج باسم Excire Foto 2027 في 16 يونيو 2026.',
          'الإعداد: ملف تثبيت عادي لنظام Windows أو macOS، ثم التفعيل بحساب Excire ورمز التفعيل أو استخدام تجربة 14 يومًا.',
          'التكلفة: شراء لمرة واحدة، 229 يورو في صفحة الدفع يوم 13 ديسمبر 2026 (249 دولارًا سعرًا معلنًا)؛ والإصدارات الرئيسية ترقيات مدفوعة بخصم.',
          'النطاق: إدارة الصور والفيديو مع بحث بالذكاء الاصطناعي وانتقاء للصور؛ لا توجد محادثة ولا مساعد بنموذج لغوي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'جديد [التحديث المجاني 5.1](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/): البحث في الفيديو حسب المحتوى، وفتح النتيجة عند اللحظة المطابقة، وحفظ لقطة كصورة، وتحويل بيانات GPS إلى اسم المدينة والبلد.',
          },
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى موقع Excire ومتجرها وصفحة التجربة ومنشورات التحديث ومقالات الدعم وبيان الخصوصية. لم يثبّت PromptQuorum برنامج Excire Foto، لذا لا يقيّم جودة البحث أو السرعة أو الدقة.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'ما هو Excire Foto؟',
        content: [
          '**Excire Foto برنامج مستقل لإدارة الصور والفيديو على Windows وmacOS يضيف بحثًا بالذكاء الاصطناعي وأدوات انتقاء إلى مكتبة صور محلية.** تقول Excire إن كل شيء يعمل على حاسوبك وإن البرنامج لا يرسل بيانات إلى أطراف خارجية. أُعلن عن Excire Foto 2027 في 15 يونيو 2026 وهو متاح منذ 16 يونيو 2026.',
          'المطوّر هو Pattern Recognition Company GmbH في لوبيك بألمانيا. تبيع Excire أيضًا Excire Search، وهي إضافة منفصلة لـ Adobe Lightroom Classic، ونسخة Excire Foto Office Edition لنظام Windows 11 بالاشتراك؛ وتتناول هذه المراجعة المنتج الموجّه للأفراد Excire Foto 2027. في 9 نوفمبر 2026 أعلنت Excire تحديثًا مجانيًا كبيرًا لمالكي Excire Foto 2027. وتذكر صفحة أخبارها جائزة TIPA World بتاريخ 17 أبريل 2026 وجائزة EISA بتاريخ 18 سبتمبر 2026؛ ولم يتحقق PromptQuorum منهما لدى الجهات المانحة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Excire Foto بملف تثبيت لنظامي Windows وmacOS؛ ثم تسجّل الدخول بحساب Excire وتفعّله برمز أو تبدأ تجربة 14 يومًا.**',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          { 'الخيار': 'صفحة المنتج', 'مصدر الحصول عليه': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { 'الخيار': 'تجربة مجانية', 'مصدر الحصول عليه': '[تجربة 14 يومًا](https://excire.com/en/trial/)، دون وسيلة دفع' },
          { 'الخيار': 'الشراء', 'مصدر الحصول عليه': '[متجر Excire](https://excire.com/en/shop/): شراء لمرة واحدة؛ أظهرت صفحة الدفع 229 يورو يوم 13 ديسمبر 2026' },
          { 'الخيار': 'Windows', 'مصدر الحصول عليه': 'ملف تثبيت .exe لنظام Windows 11، رابطه في [مقال التنزيل](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { 'الخيار': 'Mac', 'مصدر الحصول عليه': 'ملفا .dmg منفصلان لـ Apple silicon وIntel في مقال التنزيل نفسه' },
          { 'الخيار': 'الخصوصية', 'مصدر الحصول عليه': '[بيان خصوصية Excire](https://excire.com/en/datenschutzerklaerung/): يغطي الموقع لا سلوك التطبيق' },
          { 'الخيار': 'الشفرة المصدرية', 'مصدر الحصول عليه': 'لا توجد: برنامج احتكاري' },
        ],
        note: 'الإصدار المُراجَع: Excire Foto 2027 رقم 5.1.1. السعر: 229 يورو في صفحة الدفع يوم 13 ديسمبر 2026؛ ويذكر [منشور الإطلاق](https://excire.com/en/excire-foto-2027-is-here/) 249 دولارًا سعرًا عاديًا في الولايات المتحدة. ويذكر [PhotoWorkout](https://www.photoworkout.com/?p=155339) أن الترقية من Excire Foto 2025 بسعر 79 دولارًا ومن 2024 بسعر 99 دولارًا. قد تختلف الضرائب والعملة حسب البلد.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تذكر Excire نظام Windows 11 أو macOS 12 أو أحدث، ومعالجًا 64 بت يدعم AVX، وذاكرة لا تقل عن 8 GB مع التوصية بـ 16 GB أو أكثر.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          { 'البند': 'نظام التشغيل', 'ما تقوله المصادر': 'macOS 12 أو أحدث، أو Windows 11 (x86، 64 بت)؛ وتقول صفحة المتجر إنه غير محسَّن لـ Windows على Snapdragon/ARM' },
          { 'البند': 'معالجات Mac', 'ما تقوله المصادر': 'ملفات تنزيل منفصلة لأجهزة Mac بمعالج Apple silicon وIntel' },
          { 'البند': 'المعالج', 'ما تقوله المصادر': 'معالج متعدد النوى 64 بت يدعم AVX؛ ولا يُدعم AMD Phenom II/Athlon II وIntel Core 2 Duo القديمان' },
          { 'البند': 'الذاكرة', 'ما تقوله المصادر': 'الحد الأدنى 8 GB والموصى به 16 GB أو أكثر' },
          { 'البند': 'مساحة القرص', 'ما تقوله المصادر': 'نحو 900 MB لكل 100,000 صورة لقواعد البيانات، ونحو 25 GB للمعاينات بأعلى جودة مع ملفات RAW' },
          { 'البند': 'GPU', 'ما تقوله المصادر': 'لا يُذكر أي شرط لبطاقة الرسوميات' },
          { 'البند': 'HEIC على Windows', 'ما تقوله المصادر': 'تحتاج ملفات HEIC إلى امتدادي HEIF وHEVC من Microsoft لعرضها' },
          { 'البند': 'لغة البرنامج', 'ما تقوله المصادر': 'الألمانية والإنجليزية (صفحة المتجر)' },
        ],
        note: 'هذه الحدود الدنيا من متجر Excire وصفحة منتجها؛ ولم تقِس PromptQuorum زمن التحليل أو استهلاك الذاكرة على أي جهاز.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع هذه الخطوات صفحات المنتج والتجربة والتنزيل لدى Excire؛ ولم تنفذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'نزّل ملف التثبيت',
            whyItMatters: 'خذ ملف .exe لنظام Windows أو ملف .dmg لـ Apple silicon أو Intel من مقال التنزيل لدى Excire، ثم شغّل المثبّت أو افتح صورة القرص.',
          },
          {
            title: 'أنشئ حسابًا وفعّل',
            whyItMatters: 'تقول Excire إن حساب مستخدم Excire مطلوب وإنه يجب تفعيل البرنامج مرة واحدة برمز تفعيل؛ وتستمر التجربة 14 يومًا دون وسيلة دفع.',
          },
          {
            title: 'انسخ احتياطيًا ثم أضف مجلداتك',
            whyItMatters: 'تنصح Excire بنسخ قاعدة بيانات موجودة احتياطيًا أولًا، لأن قاعدة البيانات المنقولة إلى الإصدار 5.x لا تفتحها الإصدارات الأقدم.',
          },
          {
            title: 'اترك التحليل ينتهي',
            whyItMatters: 'يجب تحليل الصور قبل أن يعمل البحث بالمحتوى؛ وتقول Excire إن الصور الموجودة تحتاج إلى إعادة تحليل لاستخدام البحث الجديد في النص.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات الرئيسية',
        content: [
          '**كل ما يلي من صفحة منتج Excire أو إعلان الإطلاق أو مقارنة الإصدارات؛ ولم تختبر PromptQuorum أيًّا منه.** أما بندا الفيديو وأسماء الأماكن فمن منشور تحديث نوفمبر.',
        ],
        items: [
          '**البحث.** بحث بنص حر في المحتوى، والبحث عن صور مشابهة، والبحث عن الأشخاص، والتعرف على المشاهد والأجسام، وشريط موحّد للبحث والتصفية.',
          '**التعرف على النص.** يقرأ Excire Foto 2027 النص داخل الصور، مثل اللافتات والمستندات، ويبرز النتائج المطابقة في المعاينة.',
          '**الكلمات المفتاحية والمكررات.** كلمات مفتاحية تلقائية للصور والفيديو، وبحث عن المكررات.',
          '**الانتقاء.** فحص الحدّة، وتحديد ذكي، وعرض مسح للمقارنة، وشبكة 3×3، وتمييز التركيز (focus peaking).',
          '**المكتبة.** مجموعات وتقييمات وتسميات لونية وأعلام وتحرير البيانات الوصفية وخريطة العالم ومخطط زمني ودعم RAW.',
          '**المشاركة.** مشاركة المجموعات عبر Dropbox وGoogle Drive وMicrosoft OneDrive وNextcloud.',
          '**البحث في الفيديو.** منذ 5.1 تُفهرس لقطات من كل فيديو، وتُفتح النتيجة عند اللحظة المطابقة، ويمكن حفظ اللقطة صورةً.',
          '**أسماء الأماكن.** يضيف الترميز الجغرافي العكسي المدينة والبلد من بيانات GPS الموجودة في الملف، ولا يخمّن المكان من الصورة.',
        ],
        note: 'تعدّ مقارنة الإصدارات لدى Excire التعرف على النص وعرض الخريطة والمخطط الزمني جديدةً في Excire Foto 2027 وغير موجودة في إصداري 2025 و2024.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'ميزات الذكاء الاصطناعي وأين تعمل',
        content: [
          '**الذكاء الاصطناعي هنا قائم على الصور: يتعرف على المحتوى والوجوه والنص في صورك لتبحث فيها وتنتقيها؛ ولا يُوصف مساعد محادثة ولا نموذج لغوي.**',
        ],
        items: [
          '**البحث بالمحتوى.** تكتب ما يظهر في الصورة فيجد البرنامج الصور المطابقة؛ ولا تذكر Excire النماذج التي تقف وراءه.',
          '**الأشخاص.** تُكتشف الوجوه وتُجمَّع لتبحث عن الأشخاص وتسمّيهم، وتكتب أسماء الأشخاص في الملفات عند حفظ البيانات الوصفية.',
          '**النص في الصور.** جديد في 2027؛ وتحتاج الصور الموجودة إلى تحليل جديد قبل أن يصبح نصها قابلًا للبحث.',
          '**أين يعمل.** تقول Excire إن المعالجة كلها تجري محليًا على حاسوبك دون اعتماد على السحابة، وإن الصور لا تُرفع للتحليل.',
          '**الفيديو.** تختار Excire لقطات ممثِّلة للبحث بالذكاء الاصطناعي؛ ويمكنك إضافتها أو حذفها دون تغيير ملف الفيديو.',
        ],
        note: 'هذه أقوال Excire نفسها. لم تختبر PromptQuorum صلة نتائج البحث ولا دقة تجميع الوجوه ولا التعرف على النص بلغات أخرى ولا السرعة.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول صفحة منتج Excire "Everything runs locally, your photos stay on your computer" و"Excire Foto does not send any data to external parties".** وفي الأسئلة الشائعة للمنتج تجيب Excire بـ "No" عن سؤال رفع الصور للتحليل وتقول إنها لا تستخدم حلًا سحابيًا.',
          'بحسب المصادر، تخرج ثلاثة أمور إلى الشبكة. يتطلب التفعيل حساب Excire ورمزًا؛ ويذكر بيان خصوصية الموقع أن المزوّد 10Duke يُنشئ رموز التفعيل، وأن التسجيل يعالج بيانات منها الاسم والبريد الإلكتروني وحقول العنوان وكلمة المرور ومعرّف العتاد واسم المنتج والطابع الزمني. ويتم الدفع عبر FastSpring. وعند استخدام المشاركة عبر Dropbox أو Google Drive أو OneDrive أو Nextcloud تُرسل الصور المشاركة إلى تلك الخدمات. يغطي البيان الموقع، ولا يصف فحص التحديثات أو تقارير الأعطال أو سلوك البرنامج على الشبكة بعد التفعيل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إقرارات من الشركة المطوّرة وليست نتائج تدقيق. لا تذكر Excire هل يعمل البرنامج دون اتصال تمامًا بعد التفعيل، ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المصورون أصحاب المكتبات المحلية الكبيرة** الذين يريدون البحث بالمحتوى والأشخاص والنص دون رفع شيء إلى خدمة سحابية.',
          '**من يتجنبون الاشتراكات** ويفضلون الشراء مرة واحدة مع قبول الترقيات الرئيسية المدفوعة.',
          '**من ينتقون من لقطات متشابهة كثيرة** ويريدون فحص الحدّة وعرض مقارنة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**سجل التغييرات.** تنشر Excire منشورات عن التحديثات، لكننا لم نجد سجلًا مؤرخًا للإصدار 5.1.1؛ والتاريخ مأخوذ من ملفات التثبيت.',
          '**جودة الذكاء الاصطناعي.** لم تُختبر صلة نتائج البحث ولا تجميع الوجوه ولا التعرف على النص ولا السرعة.',
          '**الاستخدام دون اتصال.** بحسب [مقال التفعيل](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase) لدى Excire، يُدخَل الرمز مرة واحدة فقط ثم يكفي تسجيل الدخول إلى حساب Excire (مع البقاء مسجلًا) لتفعيل البرنامج؛ ولا تذكر Excire هل يعمل ذلك دون اتصال بالإنترنت.',
          '**السعر في أماكن أخرى.** 229 يورو هو ما عرضته لنا صفحة الدفع؛ وقد يتغير بالبلد أو الضرائب أو العروض.',
          '**المعالج الرسومي ونماذج الذكاء الاصطناعي.** لا تذكر المصادر المقروءة اشتراط GPU أو فائدته ولا أسماء النماذج.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        content: [
          'تذكر Immich وPhotoPrism وEnte Photos رخصة AGPL-3.0؛ أما Mylio Photos وTonfotos فمغلقا المصدر مثل Excire Foto.',
        ],
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          { 'التطبيق': '[Immich](/ar/power-local-llm/immich-review)', 'المنصات': 'خادم (Docker) وتطبيقات هاتف ومتصفح', 'السعر / الرخصة': 'مجاني / AGPL-3.0', 'الفرق الأبرز': 'خادم ذاتي الاستضافة مع نسخ احتياطي من الهاتف؛ يتطلب Docker ومفتوح المصدر' },
          { 'التطبيق': '[PhotoPrism](/ar/power-local-llm/photoprism-review)', 'المنصات': 'خادم (Docker) ومتصفح', 'السعر / الرخصة': 'Community مجاني / AGPL-3.0', 'الفرق الأبرز': 'تطبيق ويب ذاتي الاستضافة بتسميات ذكاء اصطناعي مدمجة، وليس برنامج سطح مكتب' },
          { 'التطبيق': '[Ente Photos](/ar/power-local-llm/ente-photos-review)', 'المنصات': 'iOS وAndroid وسطح المكتب والويب', 'السعر / الرخصة': '10 GB مجانًا وخطط مدفوعة / AGPL-3.0', 'الفرق الأبرز': 'تخزين سحابي مشفّر مع ذكاء اصطناعي على الجهاز؛ وليس مدير مكتبة محلية' },
          { 'التطبيق': '[Mylio Photos](/ar/power-local-llm/mylio-photos-review)', 'المنصات': 'Windows وMac وiOS وAndroid', 'السعر / الرخصة': 'تنزيل مجاني واشتراك مدفوع / مغلق المصدر', 'الفرق الأبرز': 'يزامن مكتبة واحدة بين الحواسيب والهواتف' },
          { 'التطبيق': '[Tonfotos](/ar/power-local-llm/tonfotos-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الرخصة': 'فئة مجانية أو رخصة لمرة واحدة / مغلق المصدر', 'الفرق الأبرز': 'يعمل على Linux؛ المجانية تقيّد عدد الأشخاص' },
        ],
        note: 'تأكد من السعر والرخصة والمنصات الحالية لكل تطبيق في صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Excire Foto نموذج لغوي محلي؟',
            a: 'لا. تصف المصادر التعرف على الصور والوجوه والنص للبحث في الصور، ولا تذكر ميزة محادثة ولا نموذجًا لغويًا.',
          },
          {
            q: 'هل يعمل Excire Foto دون اتصال بالإنترنت؟',
            a: 'تقول Excire إن المعالجة تجري محليًا على حاسوبك، لكنها تقول أيضًا إن حساب Excire ورمز التفعيل مطلوبان لتفعيل البرنامج؛ ولا يُذكر هل يعمل دون إنترنت بعد التفعيل.',
          },
          {
            q: 'كم يكلف Excire Foto؟',
            a: '229 يورو في صفحة الدفع لدى Excire يوم 13 ديسمبر 2026، وتذكر Excire 249 دولارًا سعرًا عاديًا في الولايات المتحدة. الشراء لمرة واحدة والتجربة مجانية 14 يومًا.',
          },
          {
            q: 'هل أدفع مقابل التحديثات؟',
            a: 'بحسب Excire، إصلاحات الأخطاء والتحسينات الصغيرة مجانية، بينما الترقيات ذات التحسينات الكبرى مدفوعة مع خصم كبير للعملاء الحاليين.',
          },
          {
            q: 'هل يمكنني تجربته قبل الشراء؟',
            a: 'نعم: تقدم Excire تجربة 14 يومًا لنظام Windows أو Mac وتقول إنه لا حاجة إلى وسيلة دفع. ولا تذكر صفحة التجربة قيودًا على الميزات.',
          },
          {
            q: 'هل ما زال المشروع تحت الصيانة؟',
            a: 'نعم بحسب آخر تحقق: أعلنت Excire تحديثًا مجانيًا في 9 نوفمبر 2026، وملفات تثبيت 5.1.1 بتاريخ 18 نوفمبر 2026.',
          },
          {
            q: 'ما اللغات التي يدعمها Excire Foto؟',
            a: 'تذكر صفحة المتجر الألمانية والإنجليزية لغتَي Excire Foto 2027، ولا تُدرج واجهة عربية.',
          },
          {
            q: 'هل يبحث Excire Foto في الفيديو؟',
            a: 'نعم منذ التحديث المجاني 5.1. تقول Excire إنها تفهرس لقطات من كل فيديو للبحث بالنص والأشخاص والكلمات المفتاحية والتشابه والنص الظاهر، وتفتح الفيديو عند موضع النتيجة. لم يختبر PromptQuorum ذلك.',
          },
          {
            q: 'ما عيوب Excire Foto؟',
            a: 'مغلق المصدر، ويتطلب حسابًا وتفعيلًا، وليس محررًا لتنقيح الصور، ولا تتوفر واجهته إلا بالألمانية والإنجليزية، والإصدارات الرئيسية مدفوعة. ولا تذكر Excire سلوكه دون اتصال بعد التفعيل.',
          },
          {
            q: 'كم تكلفة الترقية من Excire Foto 2025؟',
            a: 'يذكر PhotoWorkout أنها 79 دولارًا من 2025 و99 دولارًا من 2024. ويحصل العملاء السابقون على رمز الخصم عبر متجر Excire؛ تحقق من المبلغ هناك.',
          },
          {
            q: 'ما الفرق بين Excire Foto وExcire Search؟',
            a: 'Excire Foto برنامج مستقل، وExcire Search إضافة لـ Adobe Lightroom Classic. وتقول Excire إن قاعدتَي البيانات منفصلتان، فيجب تحليل الصور في كل منهما.',
          },
          {
            q: 'هل توجد نسخة مجانية من Excire Foto؟',
            a: 'لا تعرض Excire نسخة مجانية دائمة، بل تجربة 14 يومًا دون وسيلة دفع، ويمكن تكرارها مع 5.1 بحسب Excire. نزّل ملفات التثبيت من Excire فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'يقدّم Excire Foto، بحسب مطوّره، البحث بالذكاء الاصطناعي وعن الأشخاص والتعرف على النص والبحث في الفيديو وانتقاء الصور على حاسوبك، بشراء لمرة واحدة وتجربة 14 يومًا. في المقابل: مغلق المصدر، ويشترط حسابًا ورمز تفعيل، وسلوكه دون اتصال غير مذكور، والواجهة بالألمانية أو الإنجليزية فقط، والإصدارات الرئيسية مدفوعة. يناسب المصورين على Windows 11 وmacOS الذين يريدون أداة محلية بلا اشتراك ويجرّبونها أولًا؛ ومن يحتاج إلى حل مفتوح المصدر أو مستضاف ذاتيًا فليبحث عن غيره.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة منتج Excire Foto](https://excire.com/en/excire-foto/) — المزايا والمعالجة المحلية والتفعيل وسياسة الترقية.',
          '[متجر Excire](https://excire.com/en/shop/) — الإصدار الحالي واللغات والمتطلبات والدفع.',
          '[صفحة تجربة Excire](https://excire.com/en/trial/) — شروط التجربة لمدة 14 يومًا.',
          '[منشور إطلاق Excire Foto 2027](https://excire.com/en/excire-foto-2027-is-here/) — تاريخ الإصدار والسعر العادي، 15 يونيو 2026.',
          '[منشور تحديث Excire](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — البحث في الفيديو والترميز الجغرافي العكسي، 9 نوفمبر 2026.',
          '[أخبار Excire](https://excire.com/en/news/) — التحديثات والجوائز.',
          '[مقال التنزيل في دعم Excire](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — الإصدار 5.1.1 وملفات التثبيت.',
          '[بيان خصوصية Excire](https://excire.com/en/datenschutzerklaerung/) — بيانات الموقع ومزوّد التفعيل والدفع.',
          '[مراجعة PhotoWorkout](https://www.photoworkout.com/?p=155339) — مصدر خارجي لأسعار الترقية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Immich](/ar/power-local-llm/immich-review) — مكتبة صور ذاتية الاستضافة مع نسخ احتياطي من الهاتف وبحث ذكي.',
          '[مراجعة PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور أخرى ذاتية الاستضافة بتسميات ذكاء اصطناعي مدمجة.',
          '[مراجعة Ente Photos](/ar/power-local-llm/ente-photos-review) — نسخ احتياطي مشفّر للصور مع بحث عن الوجوه وباللغة الطبيعية على الجهاز.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-zh.webp',
    title: 'Excire Foto 评测：适用于 Windows 和 Mac 的本地 AI 照片管理软件',
    seoTitle: 'Excire Foto 评测：本地 AI 照片管理软件',
    intro:
      'Excire Foto 是一款面向 Windows 和 macOS 的闭源照片与视频管理软件。据其德国开发商介绍，AI 搜索、人物搜索、文字识别和选片都在你自己的电脑上运行。软件为一次性购买，需要 Excire 账户和激活码。当前版本是 Excire Foto 2027 的 5.1.1，安装包日期为 2026年11月18日。本评测基于开发商公开的信息。',
    metaDescription:
      'Excire Foto 评测：据开发商称，AI 搜索和文字识别在本地运行的 Windows 和 Mac 照片管理软件。一次性购买，提供 14 天试用。',
    twitterDescription:
      'Excire Foto 评测：一次性购买的 Windows/Mac 照片与视频管理软件，开发商称 AI 搜索在本地运行。5.1 视频内搜索、价格、系统要求与隐私。',
    audience:
      '使用 Windows 或 Mac、希望在不把照片库上传到云服务的前提下使用 AI 搜索和选片的摄影师，并且需要了解资料来源确认了什么、激活涉及什么，以及产品是否仍在更新。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Excire Foto 评测',
    targetKeywords: [
      'excire foto 评测',
      'excire foto 2027',
      '本地 ai 照片管理',
      '离线人脸识别照片整理',
      'ai 选片软件',
      'lightroom 替代 照片搜索',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto 是面向 Windows 11 和 macOS 12 及以上版本的闭源照片与视频管理软件；据 Excire 称，它在本地用 AI 搜索、人物搜索、文字识别和选片功能分析你的图库。** 一次性购买（2026年12月13日 Excire 结账页显示 229 欧元，美元标价 249 美元），提供 14 天试用，需要 Excire 账户和激活码。免费的 5.1 更新增加了视频内搜索。',
    quickAnswerTop: {
      zh: {
        question: 'Excire Foto 会把照片保留在你自己的电脑上吗？',
        answer:
          '据 Excire 称，是的：其产品页写着“Everything runs locally, your photos stay on your computer”，并称不会向第三方发送数据。激活需要 Excire 账户和激活码，云端共享是另一项可选功能，Excire 没有说明激活后应用能否离线运行。PromptQuorum 未检查网络流量。',
        bullets: [
          '闭源，一次性购买、无订阅；2026年12月13日结账页为 229 欧元，Excire 的美元标价为 249 美元。',
          'Windows 11（x86，64 位）和 macOS 12 及更高版本，支持 Apple silicon 与 Intel；内存最低 8 GB，推荐 16 GB。',
          '功能：自由文本、人物和文字搜索、自动关键词、查重、选片，5.1 起支持视频内搜索。',
          '14 天试用，无需支付方式；新的大版本为有折扣的付费升级。',
          '当前版本 5.1.1，安装包日期 2026年11月18日；界面为德语和英语。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Excire Foto 是什么？', anchor: 'what-is-excire-foto' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '运行要求', anchor: 'requirements' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '主要功能', anchor: 'key-features' },
      { label: 'AI 功能及运行位置', anchor: 'ai-features' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '我们未能核实的内容', anchor: 'who-should-not-use' },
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
            text: 'Excire Foto 是适用于 Windows 和 Mac 的付费闭源桌面应用，据开发商称，它按内容搜索照片、归并人物、读取图片中的文字并给照片打分，全部在你自己的电脑上完成。',
          },
          {
            type: 'plain-terms',
            text: '安装后指定照片文件夹，让它分析一次，然后输入画面里有什么即可搜索；Excire 称不会上传任何内容，但激活需要 Excire 账户。',
          },
        ],
        items: [
          '维护情况：Excire 于 2026年11月9日发布大型免费更新公告，5.1.1 安装包日期为 2026年11月18日。',
          '开发商：位于德国吕贝克的 Pattern Recognition Company GmbH，以 Excire 名义运营；产品于 2026 年 6 月 16 日以 Excire Foto 2027 发布。',
          '安装：Windows 或 macOS 的常规安装程序，然后用 Excire 账户和激活码激活，或使用 14 天试用。',
          '费用：一次性购买，2026年12月13日结账页为 229 欧元（美元标价 249 美元）；大版本升级需付费并有折扣。',
          '范围：带 AI 搜索和选片功能的照片与视频管理软件，没有聊天或语言模型助手。',
        ],
        callouts: [
          {
            type: 'note',
            text: '免费 [5.1 更新](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/)新增：按内容搜索视频，结果直接跳到对应时刻，单帧可另存为照片，并可把已有 GPS 数据转换为城市和国家名称。',
          },
          {
            type: 'note',
            text: '本评测基于 Excire 的网站、商店、试用页面、更新文章、支持文章和隐私声明。PromptQuorum 未安装 Excire Foto，因此不评价搜索质量、速度和准确度。',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'Excire Foto 是什么？',
        content: [
          '**Excire Foto 是适用于 Windows 和 macOS 的独立照片与视频管理程序，为本地照片库增加 AI 搜索和选片工具。** Excire 称一切都在你的电脑上运行，程序不会向第三方发送数据。Excire Foto 2027 于 2026 年 6 月 15 日公布，自 2026 年 6 月 16 日起可用。',
          '开发商是位于德国吕贝克的 Pattern Recognition Company GmbH。Excire 还销售 Adobe Lightroom Classic 插件 Excire Search，以及面向 Windows 11 的订阅版 Excire Foto Office Edition；本评测针对消费版 Excire Foto 2027。2026年11月9日，Excire 宣布为 Excire Foto 2027 用户提供大型免费更新。其新闻页面列有 2026年4月17日的 TIPA World Award 和 2026年9月18日的 EISA 奖项；PromptQuorum 未向颁奖机构核实。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Excire Foto 通过适用于 Windows 和 macOS 的安装程序安装；之后用 Excire 账户登录，并用激活码激活，或开始 14 天试用。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': '产品页', '获取方式': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { '选项': '免费试用', '获取方式': '[14 天试用](https://excire.com/en/trial/)，无需支付方式' },
          { '选项': '购买', '获取方式': '[Excire 商店](https://excire.com/en/shop/)：一次性购买；2026年12月13日结账页显示 229 欧元' },
          { '选项': 'Windows', '获取方式': '适用于 Windows 11 的 .exe 安装程序，链接见[下载文章](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)' },
          { '选项': 'Mac', '获取方式': 'Apple silicon 与 Intel 各有独立的 .dmg 下载，见同一篇下载文章' },
          { '选项': '隐私声明', '获取方式': '[Excire 隐私声明](https://excire.com/en/datenschutzerklaerung/)：涵盖网站，不涵盖应用内行为' },
          { '选项': '源代码', '获取方式': '无：专有软件' },
        ],
        note: '评测版本：Excire Foto 2027 版本 5.1.1。价格：2026年12月13日 Excire 结账页为 229 欧元；[发布文章](https://excire.com/en/excire-foto-2027-is-here/)给出的美国常规价为 249 美元。[PhotoWorkout](https://www.photoworkout.com/?p=155339) 称从 Excire Foto 2025 升级为 79 美元，从 2024 升级为 99 美元。税费和货币因国家而异。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Excire 列出 Windows 11 或 macOS 12 及更高版本、支持 AVX 的 64 位处理器，以及至少 8 GB 内存，推荐 16 GB 或更多。**',
        ],
        columns: ['项目', '来源说明'],
        rows: [
          { '项目': '操作系统', '来源说明': 'macOS 12 及更高版本，或 Windows 11（x86，64 位）；商店页称未针对 Snapdragon/ARM 版 Windows 优化' },
          { '项目': 'Mac 处理器', '来源说明': 'Apple silicon 与 Intel Mac 提供各自独立的下载' },
          { '项目': '处理器', '来源说明': '支持 AVX 的多核 64 位 CPU；不支持较旧的 AMD Phenom II/Athlon II 和 Intel Core 2 Duo' },
          { '项目': '内存', '来源说明': '最低 8 GB，推荐 16 GB 或更多' },
          { '项目': '磁盘空间', '来源说明': '数据库约每 10 万张照片 900 MB，含 RAW 的最高画质预览约 25 GB' },
          { '项目': 'GPU', '来源说明': '未列出 GPU 要求' },
          { '项目': 'Windows 上的 HEIC', '来源说明': 'HEIC 文件需要 Microsoft 的 HEIF 和 HEVC 扩展才能显示' },
          { '项目': '软件语言', '来源说明': '德语和英语（商店页面）' },
        ],
        note: '这些最低要求来自 Excire 的商店和产品页面；PromptQuorum 未在任何硬件上测量分析时间或内存占用。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤依据 Excire 的产品页、试用页和下载页；PromptQuorum 未实际执行。**',
        ],
        numberedItems: [
          {
            title: '下载安装程序',
            whyItMatters: '从 Excire 的下载文章中获取 Windows 的 .exe，或 Apple silicon 或 Intel 的 .dmg，然后运行安装程序或挂载磁盘映像。',
          },
          {
            title: '创建账户并激活',
            whyItMatters: 'Excire 称需要 Excire 用户账户，软件必须用激活码激活一次；试用为 14 天，无需支付方式。',
          },
          {
            title: '先备份，再添加文件夹',
            whyItMatters: 'Excire 建议先备份现有数据库，因为迁移到 5.x 版本的数据库无法被旧版本打开。',
          },
          {
            title: '等待分析完成',
            whyItMatters: '照片需先经过分析，内容搜索才能工作；Excire 称要使用新的文字搜索，现有照片需要重新分析。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下各项均来自 Excire 的产品页、发布文章或版本对比；PromptQuorum 均未测试。**视频和地名两项来自 11 月的更新文章。',
        ],
        items: [
          '**搜索。** 自由文本内容搜索、相似图片搜索、人物搜索、场景与物体识别，以及合并搜索与筛选的栏。',
          '**文字识别。** Excire Foto 2027 读取图片中的文字，例如招牌和文档，并在预览中高亮匹配项。',
          '**关键词与重复项。** 照片和视频的自动关键词，以及重复项搜索。',
          '**选片。** 清晰度检查、智能选择、用于比较的对比视图、3×3 网格和对焦峰值。',
          '**照片库。** 收藏集、评分、颜色标签、旗标、元数据编辑、世界地图视图、时间线图和 RAW 支持。',
          '**共享。** 通过 Dropbox、Google Drive、Microsoft OneDrive 和 Nextcloud 共享收藏集。',
          '**视频搜索。** 5.1 起为每段视频的画面建立索引，结果直接跳到对应时刻，单帧可另存为照片。',
          '**地名。** 反向地理编码根据文件中已有的 GPS 数据补充城市和国家，不会凭画面猜测地点。',
        ],
        note: 'Excire 的版本对比把文字识别、地图视图和时间线图列为 Excire Foto 2027 的新功能，2025 和 2024 版本中没有。',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI 功能及运行位置',
        content: [
          '**这里的 AI 以图像为基础：它识别照片中的内容、人脸和文字，便于搜索与挑选；资料中没有描述聊天助手或语言模型。**',
        ],
        items: [
          '**内容搜索。** 输入画面里有什么，程序就找出匹配的照片；Excire 没有说明背后使用了哪些模型。',
          '**人物。** 检测并归并人脸，便于按人物搜索和命名，并在保存元数据时把人名写入文件。',
          '**图片中的文字。** 2027 版新增；现有照片需要重新分析后，其中的文字才能被搜索。',
          '**运行位置。** Excire 称所有处理都在你的电脑上本地完成、不依赖云，照片不会为分析而上传。',
          '**视频。** Excire 挑选代表性画面供 AI 搜索；可增删画面，不改动视频文件。',
        ],
        note: '以上是 Excire 自己的说法。PromptQuorum 未测试搜索相关性、人脸归并准确度、其他语言的文字识别或速度。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**Excire 产品页写着“Everything runs locally, your photos stay on your computer”和“Excire Foto does not send any data to external parties”。** 在产品常见问题中，Excire 对“照片是否会上传分析”回答“No”，并称不使用云方案。',
          '据资料，有三类数据会对外传输。激活需要 Excire 账户和激活码；网站隐私声明称激活码由服务商 10Duke 生成，注册会处理姓名、邮箱、地址字段、密码、硬件标识、产品名称和时间戳等数据。结账通过 FastSpring。使用 Dropbox、Google Drive、OneDrive 或 Nextcloud 分享时，所分享的照片会发送到这些服务。该声明针对网站，未说明更新检查、崩溃报告或激活后的联网行为。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是厂商的声明，不是审计结果。Excire 没有说明激活后程序能否完全离线运行，PromptQuorum 也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有大型本地照片库的摄影师**：想按内容、人物和文字搜索，又不想上传到云服务。',
          '**不喜欢订阅的人**：偏好一次性购买，并能接受付费的大版本升级。',
          '**需要筛选大量相似照片的用户**：想要清晰度检查和对比视图。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**更新日志。** Excire 发布更新文章，但我们未找到 5.1.1 带日期的更新日志；日期取自安装包。',
          '**AI 质量。** 搜索相关性、人脸归并、文字识别和速度均未测试。',
          '**离线使用。** 据 Excire 的[激活文章](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase)，激活码只需输入一次，之后登录 Excire 账户（并保持登录）即可激活软件；Excire 没有说明这在没有互联网连接时能否工作。',
          '**其他地区价格。** 229 欧元是结账页向我们显示的金额；国家、税费或促销可能使其不同。',
          '**GPU 与 AI 模型。** 所读资料未列出 GPU 要求或收益，也未公布模型名称。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        content: [
          'Immich、PhotoPrism 和 Ente Photos 标注 AGPL-3.0 许可；Mylio Photos 和 Tonfotos 与 Excire Foto 一样是闭源软件。',
        ],
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[Immich](/zh/power-local-llm/immich-review)', '平台': '服务器（Docker）、手机应用、浏览器', '价格 / 许可证': '免费 / AGPL-3.0', '主要区别': '带手机备份的自托管服务器；需用 Docker 部署，开源' },
          { '应用': '[PhotoPrism](/zh/power-local-llm/photoprism-review)', '平台': '服务器（Docker）、浏览器', '价格 / 许可证': 'Community 版免费 / AGPL-3.0', '主要区别': '内置 AI 标签的自托管网页应用，不是桌面程序' },
          { '应用': '[Ente Photos](/zh/power-local-llm/ente-photos-review)', '平台': 'iOS、Android、桌面、网页', '价格 / 许可证': '10 GB 免费，另有付费方案 / AGPL-3.0', '主要区别': '带设备端 AI 的加密云存储；不是本地照片库管理软件' },
          { '应用': '[Mylio Photos](/zh/power-local-llm/mylio-photos-review)', '平台': 'Windows、Mac、iOS、Android', '价格 / 许可证': '免费下载、付费订阅 / 闭源', '主要区别': '在电脑和手机间同步图库' },
          { '应用': '[Tonfotos](/zh/power-local-llm/tonfotos-review)', '平台': 'Windows、macOS、Linux', '价格 / 许可证': '免费档或一次性授权 / 闭源', '主要区别': '支持 Linux；免费档限制人物标记数' },
        ],
        note: '请在各应用自己的页面确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Excire Foto 是本地大语言模型吗？',
            a: '不是。资料描述的是用于照片搜索的图像、人脸和文字识别，没有提到聊天功能或语言模型。',
          },
          {
            q: 'Excire Foto 能离线使用吗？',
            a: 'Excire 称处理在你的电脑上本地运行，但也称激活软件需要 Excire 账户和激活码；激活后能否在没有互联网的情况下运行，资料中没有说明。',
          },
          {
            q: 'Excire Foto 多少钱？',
            a: '2026年12月13日 Excire 结账页为 229 欧元，Excire 给出的美国常规价为 249 美元。一次性购买，可免费试用 14 天。',
          },
          {
            q: '更新需要付费吗？',
            a: '据 Excire 称，错误修复和小幅改进免费，包含重大改进的升级需要付费，现有客户可享受大幅折扣。',
          },
          {
            q: '购买前可以先试用吗？',
            a: '可以：Excire 为 Windows 或 Mac 提供 14 天试用，并称无需支付方式。试用页面没有列出功能限制。',
          },
          {
            q: '这个项目还在维护吗？',
            a: '是（以最近一次核查为准）：Excire 于 2026年11月9日公布免费更新，5.1.1 安装包日期为 2026年11月18日。',
          },
          {
            q: 'Excire Foto 支持哪些语言？',
            a: 'Excire 商店页面列出 Excire Foto 2027 支持德语和英语，未列出中文界面。',
          },
          {
            q: 'Excire Foto 能搜索视频吗？',
            a: '可以，自免费 5.1 更新起。Excire 称会为视频画面建立索引，支持文本、人物、关键词、相似图和画面文字搜索，并跳到匹配处播放。PromptQuorum 未测试。',
          },
          {
            q: 'Excire Foto 有哪些缺点？',
            a: '闭源，需要账户和激活，不是修图软件，界面只有德语和英语，大版本升级另行收费。Excire 未说明激活后能否离线使用。',
          },
          {
            q: '从 Excire Foto 2025 升级多少钱？',
            a: 'PhotoWorkout 称从 2025 版升级为 79 美元，从 2024 版为 99 美元。付费老用户可在 Excire 商店获取折扣码，请以那里的金额为准。',
          },
          {
            q: 'Excire Foto 和 Excire Search 有何区别？',
            a: 'Excire Foto 是独立软件，Excire Search 是 Adobe Lightroom Classic 插件。Excire 称两者数据库独立，照片需分别分析。',
          },
          {
            q: 'Excire Foto 有免费版吗？',
            a: 'Excire 未提供永久免费版，只有无需支付方式的 14 天试用；Excire 称 5.1 发布后可再次试用。请只从 Excire 下载安装包。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '据开发商介绍，Excire Foto 在你自己的电脑上提供 AI 搜索、人物搜索、文字识别、视频搜索和选片，一次性购买并可试用 14 天。不足之处：闭源，必须使用 Excire 账户和激活码，激活后的离线行为未说明，界面仅德语和英语，大版本升级收费。适合想要本地、无订阅工具并愿意先试用的 Windows 11 和 macOS 摄影用户；需要开源或自托管方案的用户应另寻。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Excire Foto 产品页](https://excire.com/en/excire-foto/) — 功能、本地处理、激活与升级政策。',
          '[Excire 商店](https://excire.com/en/shop/) — 当前版本、语言、系统要求与结账。',
          '[Excire 试用页面](https://excire.com/en/trial/) — 14 天试用条款。',
          '[Excire Foto 2027 发布文章](https://excire.com/en/excire-foto-2027-is-here/) — 发布日期与常规价（2026年6月15日）。',
          '[Excire 更新文章](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — 视频搜索与反向地理编码（2026年11月9日）。',
          '[Excire 新闻](https://excire.com/en/news/) — 更新与获奖信息。',
          '[Excire 支持中心下载文章](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — 版本 5.1.1 与安装包。',
          '[Excire 隐私声明](https://excire.com/en/datenschutzerklaerung/) — 网站数据处理、激活服务商与结账。',
          '[PhotoWorkout 评测](https://www.photoworkout.com/?p=155339) — 升级价格的第三方来源。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Immich 评测](/zh/power-local-llm/immich-review) — 带手机备份和智能搜索的自托管照片库。',
          '[PhotoPrism 评测](/zh/power-local-llm/photoprism-review) — 另一款内置 AI 标签的自托管照片库。',
          '[Ente Photos 评测](/zh/power-local-llm/ente-photos-review) — 带设备端人脸与自然语言搜索的加密照片备份。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },

  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-28',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-28',
    theme: 'Image & Video Generation',
    heroImage: '/images/excire-foto-review-hero-ko.webp',
    title: 'Excire Foto 리뷰: Windows·Mac용 로컬 AI 사진 관리 프로그램',
    seoTitle: 'Excire Foto 리뷰: 로컬 AI 사진 관리 (Win/Mac)',
    intro:
      'Excire Foto는 Windows와 macOS용 비공개 소스 사진·동영상 관리 소프트웨어입니다. 독일 개발사에 따르면 AI 검색, 인물 검색, 텍스트 인식, 사진 선별이 내 컴퓨터에서 실행됩니다. 일회성 구매이며 Excire 계정과 활성화 코드가 필요합니다. 현재 버전은 Excire Foto 2027 5.1.1이고 설치 파일 날짜는 2026년 11월 18일입니다. 이 리뷰는 개발사가 공개한 정보를 바탕으로 합니다.',
    metaDescription:
      'Excire Foto 리뷰: 개발사에 따르면 AI 검색과 텍스트 인식이 로컬에서 실행되는 Windows·Mac용 사진 관리 프로그램. 일회성 구매, 14일 체험판.',
    twitterDescription:
      'Excire Foto 리뷰: 개발사에 따르면 AI 검색이 로컬에서 실행되는 Windows/Mac용 일회성 구매 사진·동영상 관리 소프트웨어. 5.1 동영상 검색, 가격, 요구 사양, 개인정보.',
    audience:
      '라이브러리를 클라우드에 올리지 않고 AI 검색과 사진 선별을 쓰고 싶은 Windows·Mac 사용 사진가 중, 출처가 확인한 내용과 활성화 과정, 그리고 제품이 아직 업데이트되는지를 알아야 하는 분.',
    readTime: '읽는 데 9분',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Excire Foto 리뷰',
    targetKeywords: [
      'excire foto 리뷰',
      'excire foto 2027',
      '로컬 ai 사진 관리',
      '오프라인 얼굴 인식 사진 정리',
      'ai 사진 선별 소프트웨어',
      'lightroom 대안 사진 검색',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple silicon'],
    leadAnswerBlock:
      '**Excire Foto는 Windows 11과 macOS 12 이상을 위한 비공개 소스 사진·동영상 관리 소프트웨어로, Excire에 따르면 AI 검색, 인물 검색, 텍스트 인식, 사진 선별로 라이브러리를 로컬에서 분석합니다.** 일회성 구매(2026년 12월 13일 Excire 결제 화면 229유로, 달러 정가 249달러)이며 14일 체험이 있고 Excire 계정과 활성화 코드가 필요합니다. 무료 5.1 업데이트로 동영상 내부 검색이 추가되었습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Excire Foto는 사진을 내 컴퓨터 안에만 보관합니까?',
        answer:
          'Excire에 따르면 그렇습니다. 제품 페이지에 "Everything runs locally, your photos stay on your computer"라고 적혀 있고 외부에 데이터를 보내지 않는다고 합니다. 활성화에는 Excire 계정과 코드가 필요하고, 클라우드 공유는 별도의 선택 기능이며, 활성화 후 오프라인으로 동작하는지는 Excire가 밝히지 않습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
        bullets: [
          '비공개 소스, 구독 없는 일회성 구매; 2026년 12월 13일 결제 화면 229유로, Excire가 밝힌 달러 정가 249달러.',
          'Windows 11(x86, 64비트)과 macOS 12 이상(Apple silicon·Intel), 메모리 최소 8 GB, 권장 16 GB입니다.',
          '기능: 자유 텍스트·인물·글자 검색, 자동 키워드, 중복 검색, 사진 선별, 5.1부터 동영상 내부 검색.',
          '결제 수단 없이 14일 체험할 수 있으며, 새 메이저 버전은 할인이 적용되는 유료 업그레이드입니다.',
          '현재 버전 5.1.1, 설치 파일은 2026년 11월 18일자; 화면 언어는 독일어와 영어.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Excire Foto란?', anchor: 'what-is-excire-foto' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '주요 기능', anchor: 'key-features' },
      { label: 'AI 기능과 실행 위치', anchor: 'ai-features' },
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
            text: 'Excire Foto는 Windows와 Mac용 유료 비공개 소스 데스크톱 앱으로, 개발사에 따르면 사진을 내용으로 검색하고 인물을 묶고 이미지 속 글자를 읽고 사진을 평가하는 작업을 모두 내 컴퓨터에서 처리합니다.',
          },
          {
            type: 'plain-terms',
            text: '설치한 뒤 사진 폴더를 지정하고 한 번 분석하게 한 다음, 사진에 무엇이 있는지 입력해 검색합니다. Excire는 아무것도 업로드하지 않는다고 하지만 활성화에는 Excire 계정이 필요합니다.',
          },
        ],
        items: [
          '유지보수: Excire는 2026년 11월 9일 대규모 무료 업데이트를 발표했고 5.1.1 설치 파일은 2026년 11월 18일자입니다.',
          '개발사: 독일 뤼베크의 Pattern Recognition Company GmbH이며 Excire라는 이름으로 활동합니다. 제품은 2026년 6월 16일 Excire Foto 2027로 출시되었습니다.',
          '설치: Windows 또는 macOS용 일반 설치 프로그램을 실행한 뒤 Excire 계정과 활성화 코드로 활성화하거나 14일 체험판을 사용합니다.',
          '비용: 일회성 구매, 2026년 12월 13일 결제 화면 229유로(달러 정가 249달러); 주요 버전은 할인된 유료 업그레이드입니다.',
          '범위: AI 검색과 사진 선별을 갖춘 사진·동영상 관리 프로그램이며 채팅이나 언어 모델 어시스턴트는 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '무료 [5.1 업데이트](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) 새 기능: 동영상을 내용으로 검색하고, 결과를 해당 장면부터 열며, 프레임을 사진으로 저장하고, GPS 정보를 도시·국가 이름으로 바꿉니다.',
          },
          {
            type: 'note',
            text: '이 리뷰는 Excire의 웹사이트, 상점, 체험 페이지, 업데이트 게시물, 지원 문서, 개인정보 처리방침을 바탕으로 합니다. PromptQuorum은 Excire Foto를 설치하지 않았으므로 검색 품질, 속도, 정확도는 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-excire-foto',
        title: 'Excire Foto란?',
        content: [
          '**Excire Foto는 Windows와 macOS용 독립 실행형 사진·동영상 관리 프로그램으로, 로컬 사진 라이브러리에 AI 검색과 선별 도구를 더합니다.** Excire는 모든 처리가 사용자의 컴퓨터에서 이루어지며 프로그램이 외부에 데이터를 보내지 않는다고 밝힙니다. Excire Foto 2027은 2026년 6월 15일에 발표되었고 2026년 6월 16일부터 구입할 수 있습니다.',
          '개발사는 독일 뤼베크의 Pattern Recognition Company GmbH입니다. Excire는 Adobe Lightroom Classic용 플러그인 Excire Search와 Windows 11용 구독형 Excire Foto Office Edition도 판매합니다. 이 리뷰의 대상은 일반 사용자용 Excire Foto 2027입니다. 2026년 11월 9일 Excire는 Excire Foto 2027 소유자를 위한 대규모 무료 업데이트를 발표했습니다. 뉴스 페이지에는 2026년 4월 17일 TIPA World Award와 2026년 9월 18일 EISA 수상 소식이 있으나 PromptQuorum은 시상 기관에 확인하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Excire Foto는 Windows와 macOS용 설치 프로그램으로 설치합니다. 이후 Excire 계정으로 로그인해 코드로 활성화하거나 14일 체험판을 시작합니다.**',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          { '옵션': '제품 페이지', '입수 방법': '[excire.com/en/excire-foto](https://excire.com/en/excire-foto/)' },
          { '옵션': '무료 체험', '입수 방법': '[14일 체험판](https://excire.com/en/trial/), 결제 수단 불필요' },
          { '옵션': '구매', '입수 방법': '[Excire 상점](https://excire.com/en/shop/): 일회성 구매; 2026년 12월 13일 결제 화면 229유로' },
          { '옵션': 'Windows', '입수 방법': 'Windows 11용 .exe 설치 파일, [다운로드 문서](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026)에 링크됨' },
          { '옵션': 'Mac', '입수 방법': 'Apple silicon용과 Intel용 .dmg가 따로 있으며 같은 다운로드 문서에 있음' },
          { '옵션': '개인정보', '입수 방법': '[Excire 개인정보 처리방침](https://excire.com/en/datenschutzerklaerung/): 웹사이트가 대상이며 앱 동작은 다루지 않음' },
          { '옵션': '소스 코드', '입수 방법': '없음: 독점 소프트웨어' },
        ],
        note: '리뷰 버전: Excire Foto 2027 5.1.1. 가격: 2026년 12월 13일 Excire 결제 화면 229유로; [출시 게시물](https://excire.com/en/excire-foto-2027-is-here/)은 미국 정가를 249달러로 안내합니다. [PhotoWorkout](https://www.photoworkout.com/?p=155339)에 따르면 업그레이드는 2025 버전에서 79달러, 2024 버전에서 99달러입니다. 세금과 통화는 국가마다 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Excire는 Windows 11 또는 macOS 12 이상, AVX를 지원하는 64비트 프로세서, 최소 8 GB 메모리(권장 16 GB 이상)를 제시합니다.**',
        ],
        columns: ['항목', '출처의 설명'],
        rows: [
          { '항목': '운영 체제', '출처의 설명': 'macOS 12 이상 또는 Windows 11(x86, 64비트). 상점 페이지는 Snapdragon/ARM용 Windows에 최적화되지 않았다고 밝힘' },
          { '항목': 'Mac 프로세서', '출처의 설명': 'Apple silicon Mac과 Intel Mac용 다운로드가 따로 있음' },
          { '항목': '프로세서', '출처의 설명': 'AVX를 지원하는 멀티코어 64비트 CPU. 오래된 AMD Phenom II/Athlon II와 Intel Core 2 Duo는 지원되지 않음' },
          { '항목': '메모리', '출처의 설명': '최소 8 GB, 권장 16 GB 이상' },
          { '항목': '디스크 공간', '출처의 설명': '데이터베이스는 사진 10만 장당 약 900 MB, RAW 포함 최고 화질 미리보기는 약 25 GB' },
          { '항목': 'GPU', '출처의 설명': 'GPU 요구 사항은 제시되지 않음' },
          { '항목': 'Windows의 HEIC', '출처의 설명': 'HEIC 파일을 표시하려면 Microsoft HEIF·HEVC 확장이 필요함' },
          { '항목': '앱 언어', '출처의 설명': '독일어와 영어(상점 페이지)' },
        ],
        note: '이 최소 사양은 Excire의 상점과 제품 페이지에서 가져왔으며, PromptQuorum은 어떤 하드웨어에서도 분석 시간이나 메모리 사용량을 측정하지 않았습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**이 단계는 Excire의 제품, 체험판, 다운로드 페이지를 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '설치 파일 다운로드',
            whyItMatters: 'Excire의 다운로드 문서에서 Windows용 .exe 또는 Apple silicon용·Intel용 .dmg를 받아 설치 프로그램을 실행하거나 디스크 이미지를 마운트합니다.',
          },
          {
            title: '계정 만들기와 활성화',
            whyItMatters: 'Excire는 Excire 사용자 계정이 필요하고 소프트웨어를 활성화 코드로 한 번 활성화해야 한다고 밝힙니다. 체험판은 결제 수단 없이 14일 동안 사용할 수 있습니다.',
          },
          {
            title: '백업한 뒤 폴더 추가',
            whyItMatters: '버전 5.x로 이전한 데이터베이스는 이전 버전에서 열 수 없으므로, Excire는 기존 데이터베이스를 먼저 백업하라고 권합니다.',
          },
          {
            title: '분석이 끝날 때까지 기다리기',
            whyItMatters: '내용 검색이 동작하려면 사진을 먼저 분석해야 합니다. Excire에 따르면 새 텍스트 검색을 쓰려면 기존 사진을 다시 분석해야 합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래 항목은 모두 Excire의 제품 페이지, 출시 안내, 버전 비교에서 가져온 것이며 PromptQuorum이 테스트한 것은 없습니다.** 동영상과 지명 항목은 11월 업데이트 게시물에서 가져왔습니다.',
        ],
        items: [
          '**검색.** 자유 텍스트 내용 검색, 유사 이미지 검색, 인물 검색, 장면·객체 인식, 검색과 필터를 합친 바.',
          '**텍스트 인식.** Excire Foto 2027은 간판이나 문서 같은 이미지 속 글자를 읽고 미리보기에서 일치하는 부분을 강조합니다.',
          '**키워드와 중복.** 사진과 동영상의 자동 키워드, 중복 검색.',
          '**선별.** 선명도 확인, 스마트 선택, 비교용 서베이 뷰, 3×3 격자, 포커스 피킹.',
          '**라이브러리.** 컬렉션, 별점, 색상 라벨, 플래그, 메타데이터 편집, 세계 지도 보기, 타임라인 그래프, RAW 지원.',
          '**공유.** Dropbox, Google Drive, Microsoft OneDrive, Nextcloud를 통한 컬렉션 공유.',
          '**동영상 검색.** 5.1부터 각 동영상의 프레임을 색인하고, 결과를 해당 장면부터 열며, 프레임을 사진으로 저장할 수 있습니다.',
          '**지명.** 역지오코딩은 파일의 GPS 정보로 도시와 국가를 추가하며, 화면을 보고 장소를 추측하지는 않습니다.',
        ],
        note: 'Excire의 버전 비교는 텍스트 인식, 지도 보기, 타임라인 그래프를 Excire Foto 2027의 새 기능으로 보며 2025·2024 버전에는 없다고 표시합니다.',
      },
      aiFeatures: {
        id: 'ai-features',
        title: 'AI 기능과 실행 위치',
        content: [
          '**AI는 이미지 기반입니다. 사진 속 내용, 얼굴, 글자를 인식해 검색과 선별을 돕고, 채팅 어시스턴트나 언어 모델은 설명되어 있지 않습니다.**',
        ],
        items: [
          '**내용 검색.** 사진에 무엇이 있는지 입력하면 프로그램이 일치하는 사진을 찾습니다. 어떤 모델을 쓰는지는 Excire가 밝히지 않습니다.',
          '**인물.** 얼굴을 찾아 묶어 인물을 검색하고 이름을 붙일 수 있으며, 메타데이터를 저장할 때 인물 이름을 파일에 기록할 수 있습니다.',
          '**이미지 속 글자.** 2027 버전의 새 기능이며, 글자를 검색하려면 기존 사진을 다시 분석해야 합니다.',
          '**실행 위치.** Excire는 모든 처리가 클라우드 의존 없이 컴퓨터에서 로컬로 이루어지며 사진을 분석용으로 업로드하지 않는다고 밝힙니다.',
          '**동영상.** Excire가 AI 검색용 대표 프레임을 고르며, 동영상 파일을 바꾸지 않고 프레임을 추가하거나 뺄 수 있습니다.',
        ],
        note: '이는 Excire 자체의 설명입니다. PromptQuorum은 검색 관련성, 얼굴 묶기 정확도, 다른 언어의 텍스트 인식, 속도를 테스트하지 않았습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**Excire의 제품 페이지에는 "Everything runs locally, your photos stay on your computer"와 "Excire Foto does not send any data to external parties"라고 적혀 있습니다.** 제품 FAQ에서 Excire는 사진이 분석을 위해 업로드되느냐는 질문에 "No"라고 답하고 클라우드 솔루션을 쓰지 않는다고 밝힙니다.',
          '자료에 따르면 세 가지가 외부로 나갑니다. 활성화에는 Excire 계정과 코드가 필요하며, 웹사이트 개인정보 처리방침은 10Duke가 코드를 발급하고 등록 시 이름, 이메일, 주소 항목, 비밀번호, 하드웨어 식별자, 제품명, 시각 정보 등을 처리한다고 밝힙니다. 결제는 FastSpring을 거칩니다. Dropbox, Google Drive, OneDrive, Nextcloud 공유를 사용하면 공유한 사진이 해당 서비스로 전송됩니다. 이 방침은 웹사이트에 관한 것이며 업데이트 확인, 오류 보고, 활성화 이후의 네트워크 동작은 설명하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 표명이며 감사 결과가 아닙니다. Excire는 활성화 후 프로그램이 완전히 오프라인으로 동작하는지 밝히지 않으며, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**대규모 로컬 라이브러리를 가진 사진가**: 클라우드에 올리지 않고 내용, 인물, 글자로 검색하고 싶은 분.',
          '**구독을 피하고 싶은 분**: 일회성 구매를 선호하고 유료 메이저 업그레이드를 받아들일 수 있는 분.',
          '**비슷한 사진을 많이 골라내는 분**: 선명도 확인과 비교 보기가 필요한 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**변경 기록.** Excire는 업데이트 게시물을 내지만 5.1.1의 날짜가 있는 변경 기록은 찾지 못했습니다. 날짜는 설치 파일 기준입니다.',
          '**AI 품질.** 검색 관련성, 얼굴 묶기, 텍스트 인식, 속도는 테스트하지 않았습니다.',
          '**오프라인 사용.** Excire의 [활성화 문서](https://support.excire.com/portal/en/kb/articles/how-do-i-activate-my-excire-software-after-purchase)에 따르면 코드는 한 번만 입력하며, 이후에는 Excire 계정에 로그인(로그인 상태 유지)하면 소프트웨어가 활성화됩니다. 인터넷 연결 없이 이것이 동작하는지는 밝히지 않습니다.',
          '**다른 지역 가격.** 229유로는 저희에게 표시된 금액이며 국가, 세금, 할인에 따라 달라질 수 있습니다.',
          '**GPU와 AI 모델.** 확인한 자료에는 GPU 요구 사항이나 이점, 모델 이름이 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        content: [
          'Immich, PhotoPrism, Ente Photos는 AGPL-3.0 라이선스를 표기합니다. Mylio Photos와 Tonfotos는 Excire Foto처럼 비공개 소스입니다.',
        ],
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          { '앱': '[Immich](/ko/power-local-llm/immich-review)', '플랫폼': '서버(Docker), 모바일 앱, 브라우저', '가격 / 라이선스': '무료 / AGPL-3.0', '핵심 차이점': '휴대폰 백업이 있는 셀프 호스팅 서버. Docker로 설치하며 오픈소스' },
          { '앱': '[PhotoPrism](/ko/power-local-llm/photoprism-review)', '플랫폼': '서버(Docker), 브라우저', '가격 / 라이선스': 'Community 무료 / AGPL-3.0', '핵심 차이점': 'AI 라벨을 내장한 셀프 호스팅 웹 앱이며 데스크톱 프로그램이 아님' },
          { '앱': '[Ente Photos](/ko/power-local-llm/ente-photos-review)', '플랫폼': 'iOS, Android, 데스크톱, 웹', '가격 / 라이선스': '10 GB 무료, 유료 요금제 / AGPL-3.0', '핵심 차이점': '기기 내 AI를 쓰는 암호화 클라우드 저장소이며 로컬 라이브러리 관리 프로그램이 아님' },
          { '앱': '[Mylio Photos](/ko/power-local-llm/mylio-photos-review)', '플랫폼': 'Windows, Mac, iOS, Android', '가격 / 라이선스': '무료 다운로드, 유료 구독 / 비공개 소스', '핵심 차이점': '컴퓨터와 휴대폰 간 라이브러리 동기화' },
          { '앱': '[Tonfotos](/ko/power-local-llm/tonfotos-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 등급 또는 일회성 라이선스 / 비공개 소스', '핵심 차이점': 'Linux 지원; 무료 등급은 인물 태그 수 제한' },
        ],
        note: '각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Excire Foto는 로컬 LLM입니까?',
            a: '아닙니다. 출처는 사진 검색을 위한 이미지, 얼굴, 텍스트 인식을 설명하며 채팅 기능이나 언어 모델은 언급하지 않습니다.',
          },
          {
            q: 'Excire Foto는 오프라인에서 동작합니까?',
            a: 'Excire는 처리가 컴퓨터에서 로컬로 이루어진다고 하면서, 소프트웨어를 활성화하려면 Excire 계정과 활성화 코드가 필요하다고도 밝힙니다. 활성화 후 인터넷 없이 동작하는지는 나와 있지 않습니다.',
          },
          {
            q: 'Excire Foto의 가격은 얼마입니까?',
            a: '2026년 12월 13일 Excire 결제 화면에서 229유로이며, Excire가 안내하는 미국 정가는 249달러입니다. 일회성 구매이고 14일 무료 체험이 있습니다.',
          },
          {
            q: '업데이트는 유료입니까?',
            a: 'Excire에 따르면 버그 수정과 소규모 개선은 무료이고, 큰 개선이 포함된 업그레이드는 유료이며 기존 고객에게는 상당한 할인이 적용됩니다.',
          },
          {
            q: '구매 전에 써 볼 수 있습니까?',
            a: '네. Excire는 Windows·Mac용 14일 체험판을 제공하며 결제 수단은 필요 없다고 밝힙니다. 체험판 페이지에는 기능 제한이 나와 있지 않습니다.',
          },
          {
            q: '프로젝트는 아직 유지보수되고 있습니까?',
            a: '네(마지막 확인 기준). Excire는 2026년 11월 9일 무료 업데이트를 발표했고 5.1.1 설치 파일은 2026년 11월 18일자입니다.',
          },
          {
            q: 'Excire Foto는 어떤 언어를 지원하나요?',
            a: 'Excire 상점은 Excire Foto 2027의 지원 언어로 독일어와 영어를 안내합니다. 한국어 화면은 안내되어 있지 않습니다.',
          },
          {
            q: 'Excire Foto로 동영상을 검색할 수 있나요?',
            a: '네, 무료 5.1 업데이트부터 가능합니다. Excire에 따르면 동영상 프레임을 색인해 문장, 인물, 키워드, 유사 이미지, 화면 속 글자로 검색하고 해당 장면부터 재생합니다. PromptQuorum은 시험하지 않았습니다.',
          },
          {
            q: 'Excire Foto의 단점은 무엇인가요?',
            a: '비공개 소스이고, 계정과 활성화가 필요하며, 보정용 편집기가 아니고, 화면은 독일어와 영어뿐이며, 주요 버전은 유료입니다. 활성화 후 오프라인 동작은 명시되어 있지 않습니다.',
          },
          {
            q: 'Excire Foto 2025에서 업그레이드하는 비용은?',
            a: 'PhotoWorkout에 따르면 2025 버전에서 79달러, 2024 버전에서 99달러입니다. 기존 유료 사용자는 Excire 상점에서 할인 코드를 받으므로 금액은 거기서 확인하세요.',
          },
          {
            q: 'Excire Foto와 Excire Search의 차이는?',
            a: 'Excire Foto는 독립 프로그램이고 Excire Search는 Adobe Lightroom Classic 플러그인입니다. Excire에 따르면 데이터베이스가 서로 독립적이라 사진을 각각 분석해야 합니다.',
          },
          {
            q: 'Excire Foto 무료 버전이 있나요?',
            a: '영구 무료 버전은 없고 결제 수단 없이 쓰는 14일 체험만 있습니다. Excire는 5.1 이후 다시 체험할 수 있다고 밝힙니다. 설치 파일은 Excire에서만 받으세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          '개발사에 따르면 Excire Foto는 AI 검색, 인물 검색, 텍스트 인식, 동영상 검색, 사진 선별을 내 컴퓨터에서 제공하며 일회성 구매에 14일 체험이 있습니다. 반면 비공개 소스이고, Excire 계정과 코드가 필수이며, 활성화 후 오프라인 동작이 명시되지 않았고, 화면은 독일어와 영어뿐이며, 주요 버전은 유료입니다. 구독 없는 로컬 도구를 원하고 먼저 체험할 Windows 11·macOS 사진 사용자에게 맞습니다. 오픈소스나 자체 호스팅이 필요하면 다른 도구를 찾으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Excire Foto 제품 페이지](https://excire.com/en/excire-foto/) — 기능, 로컬 처리, 활성화, 업그레이드 정책.',
          '[Excire 상점](https://excire.com/en/shop/) — 현재 버전, 언어, 요구 사양, 결제.',
          '[Excire 체험 페이지](https://excire.com/en/trial/) — 14일 체험 조건.',
          '[Excire Foto 2027 출시 게시물](https://excire.com/en/excire-foto-2027-is-here/) — 출시일과 정가(2026년 6월 15일).',
          '[Excire 업데이트 게시물](https://excire.com/en/excire-foto-2027-video-search-reverse-geocoding-update/) — 동영상 검색과 역지오코딩(2026년 11월 9일).',
          '[Excire 뉴스](https://excire.com/en/news/) — 업데이트와 수상 소식.',
          '[Excire 지원 다운로드 문서](https://support.excire.com/portal/en/kb/articles/download-excire-foto-2027-16-6-2026) — 버전 5.1.1과 설치 파일.',
          '[Excire 개인정보 처리방침](https://excire.com/en/datenschutzerklaerung/) — 웹사이트 데이터, 활성화 업체, 결제.',
          '[PhotoWorkout 리뷰](https://www.photoworkout.com/?p=155339) — 업그레이드 가격의 제3자 출처.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Immich 리뷰](/ko/power-local-llm/immich-review) — 휴대폰 백업과 스마트 검색을 갖춘 셀프 호스팅 사진 라이브러리.',
          '[PhotoPrism 리뷰](/ko/power-local-llm/photoprism-review) — AI 라벨을 내장한 또 다른 셀프 호스팅 사진 라이브러리.',
          '[Ente Photos 리뷰](/ko/power-local-llm/ente-photos-review) — 기기 내 얼굴 검색과 자연어 검색을 갖춘 암호화 사진 백업.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
