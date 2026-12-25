// AmberSight Review: noncommercial license and setup limits
// Slug: ambersight-review
// Companion to: frigate-review, viseron-review, zoneminder-review, opennvr-review
// Sources (all read 2026-12-25, no hands-on testing): ambersight.app (home, privacy page dated 2026-12-17, robots.txt allows all), the HuskerMinion/AmberSight GitHub
// repository (README, install guide, PolyForm Noncommercial 1.0.0 license, release v0.13.22 published 2026-12-24). No company, address or country named: no HQ flag. Free, no prices to localise.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://ambersight.app',
    nugget: {
      angle: 'free only for noncommercial use',
      fact: 'The README says AmberSight is source-available, not open source, under the PolyForm Noncommercial License 1.0.0, and that businesses must ask the copyright holder for a separate license.',
      sourceUrl: 'https://github.com/HuskerMinion/AmberSight',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight Is Free Only for Noncommercial Use, and Intel Macs Get No Built-in AI',
    seoTitle: 'Before You Install AmberSight: Noncommercial License',
    intro: '[AmberSight](https://ambersight.app) is a self-hosted camera recorder written in Rust that runs object detection on your own computer; it is free for noncommercial use under a source-available license. Version 0.13.22 was released on 24 December 2026. This review reflects the maker\'s site, privacy page and install guide plus the GitHub README and release page, read on 25 December 2026; PromptQuorum has not installed or tested AmberSight.',
    metaDescription: 'AmberSight is free only for noncommercial use and Intel Macs get no built-in AI. What the recorder does, setup limits, privacy facts and alternatives.',
    twitterDescription: 'AmberSight is free only for noncommercial use and Intel Macs get no built-in AI. What the recorder does, setup limits, privacy facts and alternatives.',
    audience: 'Home users and hobbyists who want to know what AmberSight costs, what it runs on, how its local AI detection and data handling work, and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AmberSight review',
    targetKeywords: [
      'ambersight review',
      'ambersight nvr',
      'ambersight camera recorder',
      'ambersight license',
      'ambersight vs frigate',
      'self-hosted camera recorder local ai',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight (version 0.13.22) is a self-hosted camera recorder with built-in local AI detection, free for noncommercial use.** **It is source-available, not open source, so businesses need a separate license from the copyright holder.**',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run AmberSight?',
        answer: 'A computer that stays on, running Windows, macOS, Linux or Docker, and cameras that offer RTSP or ONVIF streams. AI detection runs on the processor or a graphics card; Intel Macs have no built-in AI, per the README.',
        bullets: [
          'Install: a Windows setup.exe, .deb and .rpm packages, a .tar.gz with a setup command, or a Docker image.',
          'Linux packages: Debian 13, Ubuntu 25.04 or Fedora 42 or newer, per the README.',
          'Viewing apps: iPhone, iPad, Apple TV, Android, Android TV and Fire TV.',
          'Cost: free for noncommercial use per the maker; a donation link is optional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install AmberSight',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is AmberSight?',
        anchor: 'what-is-ambersight',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Privacy and Network Use',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight is a self-hosted program that records your IP cameras and uses AI on your own hardware to flag people, vehicles and animals.',
          },
          {
            type: 'plain-terms',
            text: 'You install the server on a computer that stays on, add your cameras, and the maker says video stays on that server unless you switch on an optional outside service.',
          },
        ],
        items: [
          'Maintenance: version 0.13.22 was released on 24 December 2026 and the repository dates from 12 November 2026, so no stale-project warning applies.',
          'License: PolyForm Noncommercial License 1.0.0. The README calls AmberSight source-available, not open source, and says businesses can ask for a separate license.',
          'Platforms: server on Windows, macOS, Linux, Docker and Unraid; viewing apps for iPhone, iPad, Apple TV, Android, Android TV and Fire TV.',
          'AI: built-in YOLOX object detection on the processor or a GPU; face recognition and search by description are listed as options.',
          'Basis: the maker pages and GitHub files, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked AmberSight. Statements about detection accuracy, privacy and local operation are the maker\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install AmberSight',
        content: '**AmberSight is free only for noncommercial use, and Intel Macs have no built-in AI.**',
        items: [
          'License: the [README](https://github.com/HuskerMinion/AmberSight) says AmberSight is licensed under the PolyForm Noncommercial License 1.0.0 and is source-available, not open source. It may be used at home, for a hobby, for study or at a school, charity or public body, but not in a business; a business can ask the copyright holder for a separate license.',
          'Platform limits: per the README, the Linux packages need Debian 13, Ubuntu 25.04, Fedora 42 or newer, Fedora also needs RPM Fusion, and Intel Macs need an AI server or an external detector because they have no built-in AI.',
          'Open by default: the README warns that with no user account, anyone who can reach the server\'s port can watch every camera and change every setting; it advises adding a user account and turning on HTTPS before using it on a network.',
          'Cameras and faces: recording people, public places or neighbours, and using face recognition, can be regulated where you live. This is not legal advice; check your local rules or ask a lawyer before you point a camera outside your own property.',
          'Alternatives: [Frigate](/power-local-llm/frigate-review), [Viseron](/power-local-llm/viseron-review) or [ZoneMinder](/power-local-llm/zoneminder-review) for a self-hosted camera recorder with a different license.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested AmberSight.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'What Is AmberSight?',
        content: [
          '**AmberSight is a camera recording server written in Rust that serves a web dashboard and a JSON API.** Per the README it takes RTSP and other ffmpeg-readable streams, detects motion, records continuous segments and motion clips with pre- and post-roll, and shows live view, a timeline and an event list.',
          'Detection uses a built-in YOLOX model on the processor or a graphics card, with optional face recognition and search by description. The code is published at [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight); the site describes it as made by one developer and names no company.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The AmberSight server is a free download for Windows, Debian, Ubuntu, Fedora, macOS, Linux and Docker, with separate viewing apps for phones and TVs.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows 10/11, 64-bit',
            'How to get it': '[setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) installer with a Windows service',
          },
          {
            Option: 'Debian, Ubuntu, Raspberry Pi OS',
            'How to get it': '[.deb package](https://github.com/HuskerMinion/AmberSight/releases/latest) or the maker\'s package repository',
          },
          {
            Option: 'Fedora',
            'How to get it': '[.rpm package](https://github.com/HuskerMinion/AmberSight/releases/latest); add RPM Fusion first',
          },
          {
            Option: 'macOS and other Linux',
            'How to get it': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest), then ./ambersight setup',
          },
          {
            Option: 'Docker, Unraid',
            'How to get it': '[ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight) image, with :cuda and :openvino variants',
          },
          {
            Option: 'iPhone, iPad, Apple TV',
            'How to get it': '[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370) on the App Store',
          },
          {
            Option: 'Android, Android TV',
            'How to get it': '[AmberSight on Google Play](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free for noncommercial use; optional donation',
          },
          {
            Option: 'Website',
            'How to get it': '[ambersight.app](https://ambersight.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: 'Version reviewed: 0.13.22, released on 24 December 2026 per the [GitHub release](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), which is the latest upstream update at the time of checking.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The server needs a computer that stays on; a graphics card speeds up AI detection but is not required.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Server OS',
            'What the sources say': 'Windows 10/11 (64-bit), macOS, Linux, Docker',
          },
          {
            Item: 'Linux packages',
            'What the sources say': 'Debian 13, Ubuntu 25.04, Fedora 42 or newer; 64-bit Raspberry Pi OS (trixie)',
          },
          {
            Item: 'Cameras',
            'What the sources say': 'RTSP or ONVIF streams; brand notes in the camera guide',
          },
          {
            Item: 'AI hardware',
            'What the sources say': 'Processor or GPU (DirectML, CUDA, OpenVINO, WebGPU or Core ML); Intel Macs need an AI server',
          },
          {
            Item: 'ffmpeg',
            'What the sources say': 'Downloaded once on Windows and macOS if missing; required on Linux (packages install it)',
          },
          {
            Item: 'Network',
            'What the sources say': 'Web page on port 8090; remote access is direct, and the site suggests a VPN such as Tailscale',
          },
          {
            Item: 'Disk space',
            'What the sources say': 'Not stated; by default recordings use what the disk can spare and keep 10% free',
          },
        ],
        note: 'Sources: the website, the README and the install guide in the repository.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s pages or the repository; none has been tested.**',
        ],
        items: [
          '**Recording.** Continuous segments or motion clips with pre- and post-roll, a timeline across cameras, an event list and retention by days or disk space.',
          '**AI detection.** Built-in YOLOX detection for people, vehicles, animals and packages, with a Tiny, Small or Large model downloaded on request; the README says it learns fixed spots it mistakes for a person and ignores parked vehicles.',
          '**Optional AI features.** Face recognition and search by description (CLIP) are listed in the README; the maker\'s accuracy claims were not checked.',
          '**Alerts and integrations.** Push, Telegram, ntfy, Pushover, email, webhooks, MQTT with Home Assistant discovery and Apple Home.',
          '**Access control.** Viewer, operator and admin roles, two-step codes and HTTPS with a private certificate authority.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The privacy page, dated 17 December 2026, says video stays on your own server and AmberSight has no cloud account.** The site says its Android app connects with no cloud relay and suggests a VPN such as Tailscale for remote access.',
          'The page lists what can leave the machine: a GitHub update check every 12 hours, model downloads, alert services you switch on, backups, and clip copies to OneDrive or Google Drive folders if you set them up. The website uses Cloudflare Web Analytics, and the demo server logs IP addresses, per the same page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. The source is public, but PromptQuorum has not audited the code or the network traffic. The page names no company, address or country. Whether recording people or using face recognition is lawful depends on where you live; this is not legal advice.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Home users and hobbyists** who want a self-hosted camera recorder with AI detection that runs on their own hardware.',
          '**People who like a single program** that installs as a Windows service or Linux package and has phone and TV viewing apps.',
          '**Schools, charities and public bodies,** which the README lists as permitted noncommercial users.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Detection quality.** PromptQuorum ran no cameras, so accuracy, false alerts and face recognition are untested.',
          '**Privacy statements.** The no-cloud and local-only claims were not checked against the code or the network traffic.',
          '**Commercial use.** The license excludes business use; PromptQuorum did not check whether a separate license is offered.',
          '**Maker.** No company, address or country is named, and the repository was created on 12 November 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Frigate](/power-local-llm/frigate-review)',
            Platforms: 'Linux, macOS',
            'Price / license': 'Free / MIT',
            'Key difference': 'Docker NVR with local detection and optional local LLM event descriptions',
          },
          {
            App: '[Viseron](/power-local-llm/viseron-review)',
            Platforms: 'Linux, Raspberry Pi',
            'Price / license': 'Free / MIT',
            'Key difference': 'Docker recorder with local object, face and plate detection',
          },
          {
            App: '[ZoneMinder](/power-local-llm/zoneminder-review)',
            Platforms: 'Linux',
            'Price / license': 'Free / GPL-2.0',
            'Key difference': 'Long-established open-source recorder; AI detection comes from an add-on',
          },
        ],
        note: 'Compare current price, license and platforms on each app\'s own page before choosing; none of these was tested against AmberSight.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is AmberSight free for business use?',
            a: 'The README says the PolyForm Noncommercial License 1.0.0 does not allow use in a business and that a business can ask the copyright holder for a separate license. The site says it is free for home use.',
          },
          {
            q: 'Does AmberSight need a cloud account?',
            a: 'Per the website there is no cloud account to sign up for; the server runs on your own computer. Optional services such as push alerts or off-site backups involve outside providers.',
          },
          {
            q: 'Do I need a GPU for AmberSight?',
            a: 'The site says a graphics card speeds up AI but is not required. The README lists detection on the processor or on a GPU, and says Intel Macs have no built-in AI.',
          },
          {
            q: 'Who makes AmberSight?',
            a: 'The site describes it as made by one developer and names no company; the code sits under the GitHub account HuskerMinion.',
          },
          {
            q: 'What is the latest version of AmberSight?',
            a: 'The latest release on GitHub is [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), published on 24 December 2026. Checked on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AmberSight is a self-hosted camera recorder with built-in local AI detection that is free for home and other noncommercial use, installs as a service on Windows, macOS and Linux, and has phone and TV viewing apps. It is updated often. Against that, the license rules out business use, Intel Macs have no built-in AI, the Linux packages need recent distributions, per the README a new install is open until you add a user account, the maker is not named, and every accuracy and privacy statement is the maker\'s own. It suits home users who accept those limits; readers who want another route can compare [Frigate](/power-local-llm/frigate-review) or [Viseron](/power-local-llm/viseron-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AmberSight website](https://ambersight.app) — product description, platforms and price, checked 25 December 2026.',
          '[AmberSight privacy page](https://ambersight.app/privacy/) — data handling, dated 17 December 2026.',
          '[AmberSight on GitHub](https://github.com/HuskerMinion/AmberSight) — README, install guide, PolyForm Noncommercial license and the [v0.13.22 release](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Frigate](/power-local-llm/frigate-review) — a self-hosted camera recorder with local object detection.',
          '[Viseron](/power-local-llm/viseron-review) — a self-hosted camera recorder with local face and plate detection.',
          '[ZoneMinder](/power-local-llm/zoneminder-review) — an open-source Linux camera recorder.',
          '[OpenNVR](/power-local-llm/opennvr-review) — a self-hosted camera recorder with add-on AI apps.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AmberSight Is Free Only for Noncommercial Use, and Intel Macs Get No Built-in AI',
      description: 'AmberSight review: a self-hosted camera recorder with built-in local AI detection, free for noncommercial use under a source-available license. Setup limits, privacy and what is unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/ambersight-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Home users and hobbyists evaluating a self-hosted camera recorder with local AI detection',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'AmberSight',
        },
        {
          '@type': 'Thing',
          name: 'Network video recorder',
        },
        {
          '@type': 'Thing',
          name: 'Local AI object detection',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted security cameras',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ambersight-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'AmberSight Review',
          item: 'https://www.promptquorum.com/power-local-llm/ambersight-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight ist nur nichtkommerziell kostenlos, Intel-Macs haben keine eingebaute KI',
    seoTitle: 'Vor der Installation von AmberSight: Lizenz-Grenzen',
    intro: '[AmberSight](https://ambersight.app) ist ein selbst gehosteter, in Rust geschriebener Kamerarekorder, der die Objekterkennung auf Ihrem eigenen Rechner ausführt; er ist für nichtkommerzielle Nutzung kostenlos und steht unter einer Source-available-Lizenz. Version 0.13.22 erschien am 24. Dezember 2026. Diese Rezension stützt sich auf Website, Datenschutzseite und Installationsanleitung des Entwicklers sowie auf README und Release-Seite auf GitHub, gelesen am 25. Dezember 2026; PromptQuorum hat AmberSight weder installiert noch getestet.',
    metaDescription: 'AmberSight ist nur nichtkommerziell kostenlos, Intel-Macs haben keine eingebaute KI. Was der Kamerarekorder leistet, Grenzen, Datenschutz, Alternativen.',
    twitterDescription: 'AmberSight ist nur nichtkommerziell kostenlos, Intel-Macs haben keine eingebaute KI. Was der Kamerarekorder leistet, Grenzen, Datenschutz, Alternativen.',
    audience: 'Privatnutzer und Bastler, die wissen möchten, was AmberSight kostet, worauf es läuft, wie die lokale KI-Erkennung und der Umgang mit Daten funktionieren und welche Aussagen die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AmberSight Rezension',
    targetKeywords: [
      'ambersight rezension',
      'ambersight nvr',
      'ambersight kamerarekorder',
      'ambersight lizenz',
      'ambersight vs frigate',
      'selbst gehosteter kamerarekorder lokale ki',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight (Version 0.13.22) ist ein selbst gehosteter Kamerarekorder mit eingebauter lokaler KI-Erkennung, kostenlos für nichtkommerzielle Nutzung.** **Die Software ist source-available, nicht Open Source; Unternehmen brauchen eine eigene Lizenz vom Rechteinhaber.**',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um AmberSight zu nutzen?',
        answer: 'Einen Rechner, der durchläuft, mit Windows, macOS, Linux oder Docker, und Kameras mit RTSP- oder ONVIF-Streams. Die KI-Erkennung läuft auf dem Prozessor oder einer Grafikkarte; Intel-Macs haben laut README keine eingebaute KI.',
        bullets: [
          'Installation: eine Windows-setup.exe, .deb- und .rpm-Pakete, ein .tar.gz mit Setup-Befehl oder ein Docker-Image.',
          'Linux-Pakete: laut README Debian 13, Ubuntu 25.04 oder Fedora 42 oder neuer.',
          'Anzeige-Apps: iPhone, iPad, Apple TV, Android, Android TV und Fire TV.',
          'Kosten: laut Entwickler kostenlos für nichtkommerzielle Nutzung; ein Spendenlink ist optional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Bevor Sie AmberSight installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist AmberSight?',
        anchor: 'what-is-ambersight',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenschutz und Netzwerknutzung',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight ist ein selbst gehostetes Programm, das Ihre IP-Kameras aufzeichnet und mit KI auf Ihrer eigenen Hardware Personen, Fahrzeuge und Tiere markiert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren den Server auf einem Rechner, der durchläuft, fügen Ihre Kameras hinzu, und laut Entwickler bleibt das Video auf diesem Server, solange Sie keinen optionalen externen Dienst einschalten.',
          },
        ],
        items: [
          'Pflege: Version 0.13.22 erschien am 24. Dezember 2026, das Repository stammt vom 12. November 2026; eine Warnung vor einem veralteten Projekt gilt daher nicht.',
          'Lizenz: PolyForm Noncommercial License 1.0.0. Das README nennt AmberSight source-available, nicht Open Source, und sagt, Unternehmen könnten eine eigene Lizenz anfragen.',
          'Plattformen: Server unter Windows, macOS, Linux, Docker und Unraid; Anzeige-Apps für iPhone, iPad, Apple TV, Android, Android TV und Fire TV.',
          'KI: eingebaute YOLOX-Objekterkennung auf Prozessor oder GPU; Gesichtserkennung und Suche per Beschreibung werden als Optionen genannt.',
          'Grundlage: die Seiten des Entwicklers und die GitHub-Dateien, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat AmberSight weder installiert noch ausgeführt oder gemessen. Aussagen zu Erkennungsqualität, Datenschutz und lokalem Betrieb stammen vom Entwickler.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie AmberSight installieren',
        content: '**AmberSight ist nur für nichtkommerzielle Nutzung kostenlos, und Intel-Macs haben keine eingebaute KI.**',
        items: [
          'Lizenz: Laut [README](https://github.com/HuskerMinion/AmberSight) steht AmberSight unter der PolyForm Noncommercial License 1.0.0 und ist source-available, nicht Open Source. Erlaubt ist die Nutzung zu Hause, für ein Hobby, zum Lernen oder an einer Schule, in einer Wohltätigkeitsorganisation oder Behörde, nicht aber in einem Unternehmen; ein Unternehmen kann beim Rechteinhaber eine eigene Lizenz anfragen.',
          'Plattformgrenzen: Laut README brauchen die Linux-Pakete Debian 13, Ubuntu 25.04, Fedora 42 oder neuer, Fedora zusätzlich RPM Fusion, und Intel-Macs brauchen einen KI-Server oder einen externen Detektor, weil sie keine eingebaute KI haben.',
          'Standardmäßig offen: Das README warnt, dass ohne Benutzerkonto jeder, der den Port des Servers erreicht, alle Kameras ansehen und alle Einstellungen ändern kann; es rät, vor dem Einsatz im Netzwerk ein Benutzerkonto anzulegen und HTTPS einzuschalten.',
          'Kameras und Gesichter: Das Aufzeichnen von Personen, öffentlichen Orten oder Nachbarn und der Einsatz von Gesichtserkennung können an Ihrem Wohnort reguliert sein. Dies ist keine Rechtsberatung; klären Sie die örtlichen Regeln oder fragen Sie eine Anwältin oder einen Anwalt, bevor Sie eine Kamera über Ihr eigenes Grundstück hinaus ausrichten.',
          'Alternativen: [Frigate](/de/power-local-llm/frigate-review), [Viseron](/de/power-local-llm/viseron-review) oder [ZoneMinder](/de/power-local-llm/zoneminder-review) als selbst gehosteter Kamerarekorder mit anderer Lizenz.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat AmberSight nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'Was ist AmberSight?',
        content: [
          '**AmberSight ist ein in Rust geschriebener Kameraaufzeichnungs-Server mit Web-Dashboard und JSON-API.** Laut README nimmt er RTSP- und andere mit ffmpeg lesbare Streams entgegen, erkennt Bewegung, zeichnet fortlaufende Segmente und Bewegungsclips mit Vor- und Nachlauf auf und zeigt Live-Ansicht, Zeitleiste und Ereignisliste.',
          'Die Erkennung nutzt ein eingebautes YOLOX-Modell auf Prozessor oder Grafikkarte, optional mit Gesichtserkennung und Suche per Beschreibung. Der Code liegt unter [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight); die Website beschreibt ihn als Werk eines einzelnen Entwicklers und nennt kein Unternehmen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Der AmberSight-Server ist ein kostenloser Download für Windows, Debian, Ubuntu, Fedora, macOS, Linux und Docker, mit getrennten Anzeige-Apps für Handys und Fernseher.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Windows 10/11, 64-Bit',
            'So erhalten Sie es': '[setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest)-Installer mit Windows-Dienst',
          },
          {
            Option: 'Debian, Ubuntu, Raspberry Pi OS',
            'So erhalten Sie es': '[.deb-Paket](https://github.com/HuskerMinion/AmberSight/releases/latest) oder Paketquelle des Entwicklers',
          },
          {
            Option: 'Fedora',
            'So erhalten Sie es': '[.rpm-Paket](https://github.com/HuskerMinion/AmberSight/releases/latest); zuerst RPM Fusion hinzufügen',
          },
          {
            Option: 'macOS und andere Linux',
            'So erhalten Sie es': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest), danach ./ambersight setup',
          },
          {
            Option: 'Docker, Unraid',
            'So erhalten Sie es': 'Image [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight), mit :cuda und :openvino',
          },
          {
            Option: 'iPhone, iPad, Apple TV',
            'So erhalten Sie es': '[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370) im App Store',
          },
          {
            Option: 'Android, Android TV',
            'So erhalten Sie es': '[AmberSight bei Google Play](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos für nichtkommerzielle Nutzung; Spende optional',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[ambersight.app](https://ambersight.app)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: 'Geprüfte Version: 0.13.22, veröffentlicht am 24. Dezember 2026 laut [GitHub-Release](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22); das ist zum Prüfzeitpunkt das jüngste Update des Projekts.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Server braucht einen Rechner, der durchläuft; eine Grafikkarte beschleunigt die KI-Erkennung, ist aber nicht nötig.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Server-Betriebssystem',
            'Was die Quellen sagen': 'Windows 10/11 (64-Bit), macOS, Linux, Docker',
          },
          {
            Punkt: 'Linux-Pakete',
            'Was die Quellen sagen': 'Debian 13, Ubuntu 25.04, Fedora 42 oder neuer; 64-Bit-Raspberry-Pi-OS (trixie)',
          },
          {
            Punkt: 'Kameras',
            'Was die Quellen sagen': 'RTSP- oder ONVIF-Streams; Hinweise je Marke im Kamera-Leitfaden',
          },
          {
            Punkt: 'KI-Hardware',
            'Was die Quellen sagen': 'Prozessor oder GPU (DirectML, CUDA, OpenVINO, WebGPU oder Core ML); Intel-Macs brauchen einen KI-Server',
          },
          {
            Punkt: 'ffmpeg',
            'Was die Quellen sagen': 'Unter Windows und macOS einmalig geladen, falls es fehlt; unter Linux nötig (Pakete installieren es)',
          },
          {
            Punkt: 'Netzwerk',
            'Was die Quellen sagen': 'Webseite auf Port 8090; Fernzugriff erfolgt direkt, die Seite empfiehlt ein VPN wie Tailscale',
          },
          {
            Punkt: 'Speicherplatz',
            'Was die Quellen sagen': 'Nicht angegeben; standardmäßig nutzen Aufnahmen, was die Platte entbehren kann, und lassen 10 % frei',
          },
        ],
        note: 'Quellen: Website, README und Installationsanleitung im Repository.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt von den Seiten des Entwicklers oder aus dem Repository; nichts davon wurde getestet.**',
        ],
        items: [
          '**Aufzeichnung.** Fortlaufende Segmente oder Bewegungsclips mit Vor- und Nachlauf, eine Zeitleiste über alle Kameras, eine Ereignisliste und Aufbewahrung nach Tagen oder Speicherplatz.',
          '**KI-Erkennung.** Eingebaute YOLOX-Erkennung für Personen, Fahrzeuge, Tiere und Pakete mit einem auf Anfrage geladenen Modell (Tiny, Small oder Large); laut README lernt sie feste Stellen, die sie für eine Person hält, und ignoriert geparkte Fahrzeuge.',
          '**Optionale KI-Funktionen.** Gesichtserkennung und Suche per Beschreibung (CLIP) werden im README genannt; die Genauigkeitsangaben des Entwicklers wurden nicht geprüft.',
          '**Alarme und Integrationen.** Push, Telegram, ntfy, Pushover, E-Mail, Webhooks, MQTT mit Home-Assistant-Erkennung und Apple Home.',
          '**Zugriffskontrolle.** Rollen für Betrachter, Bediener und Admins, Zwei-Schritt-Codes und HTTPS mit einer privaten Zertifizierungsstelle.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Datenschutzseite, datiert auf den 17. Dezember 2026, bleibt das Video auf Ihrem eigenen Server, und AmberSight hat kein Cloud-Konto.** Die Website sagt, die Android-App verbinde sich ohne Cloud-Relay, und empfiehlt für den Fernzugriff ein VPN wie Tailscale.',
          'Die Seite nennt, was den Rechner verlassen kann: eine GitHub-Update-Prüfung alle 12 Stunden, Modell-Downloads, von Ihnen eingeschaltete Alarmdienste, Backups und Clip-Kopien in OneDrive- oder Google-Drive-Ordner, wenn Sie das einrichten. Die Website nutzt Cloudflare Web Analytics, und der Demo-Server protokolliert IP-Adressen, laut derselben Seite.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Entwicklers. Der Quellcode ist öffentlich, doch PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft. Die Seite nennt kein Unternehmen, keine Adresse und kein Land. Ob das Aufzeichnen von Personen oder Gesichtserkennung zulässig ist, hängt von Ihrem Wohnort ab; dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Privatnutzer und Bastler,** die einen selbst gehosteten Kamerarekorder mit KI-Erkennung auf eigener Hardware möchten.',
          '**Menschen, die ein einziges Programm bevorzugen,** das als Windows-Dienst oder Linux-Paket läuft und Anzeige-Apps für Handy und Fernseher hat.',
          '**Schulen, Wohltätigkeitsorganisationen und Behörden,** die das README als erlaubte nichtkommerzielle Nutzer nennt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Erkennungsqualität.** PromptQuorum hat keine Kameras betrieben; Genauigkeit, Fehlalarme und Gesichtserkennung sind ungeprüft.',
          '**Datenschutzaussagen.** Die Angaben zu fehlender Cloud und rein lokalem Betrieb wurden nicht mit dem Code oder dem Netzwerkverkehr abgeglichen.',
          '**Kommerzielle Nutzung.** Die Lizenz schließt geschäftliche Nutzung aus; ob eine eigene Lizenz angeboten wird, hat PromptQuorum nicht geprüft.',
          '**Entwickler.** Weder Unternehmen noch Adresse oder Land sind genannt, und das Repository wurde am 12. November 2026 angelegt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Frigate](/de/power-local-llm/frigate-review)',
            Plattformen: 'Linux, macOS',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Docker-NVR mit lokaler Erkennung und optionalen Ereignisbeschreibungen durch ein lokales LLM',
          },
          {
            App: '[Viseron](/de/power-local-llm/viseron-review)',
            Plattformen: 'Linux, Raspberry Pi',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Docker-Rekorder mit lokaler Objekt-, Gesichts- und Kennzeichenerkennung',
          },
          {
            App: '[ZoneMinder](/de/power-local-llm/zoneminder-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-2.0',
            'Wichtigster Unterschied': 'Lange etablierter Open-Source-Rekorder; KI-Erkennung kommt über ein Add-on',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite der App, bevor Sie sich entscheiden; keine dieser Apps wurde gegen AmberSight getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist AmberSight für geschäftliche Nutzung kostenlos?',
            a: 'Laut README erlaubt die PolyForm Noncommercial License 1.0.0 keine Nutzung in einem Unternehmen, und ein Unternehmen kann beim Rechteinhaber eine eigene Lizenz anfragen. Die Website nennt es kostenlos für die private Nutzung.',
          },
          {
            q: 'Braucht AmberSight ein Cloud-Konto?',
            a: 'Laut Website gibt es kein Cloud-Konto zum Anmelden; der Server läuft auf Ihrem eigenen Rechner. Optionale Dienste wie Push-Alarme oder externe Backups beziehen Drittanbieter ein.',
          },
          {
            q: 'Brauche ich für AmberSight eine GPU?',
            a: 'Laut Website beschleunigt eine Grafikkarte die KI, ist aber nicht nötig. Das README nennt Erkennung auf dem Prozessor oder auf einer GPU und sagt, Intel-Macs hätten keine eingebaute KI.',
          },
          {
            q: 'Wer steht hinter AmberSight?',
            a: 'Die Website beschreibt es als Werk eines einzelnen Entwicklers und nennt kein Unternehmen; der Code liegt unter dem GitHub-Konto HuskerMinion.',
          },
          {
            q: 'Was ist die aktuelle Version von AmberSight?',
            a: 'Das neueste Release auf GitHub ist [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), veröffentlicht am 24. Dezember 2026. Geprüft am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'AmberSight ist ein selbst gehosteter Kamerarekorder mit eingebauter lokaler KI-Erkennung, kostenlos für private und andere nichtkommerzielle Nutzung, als Dienst unter Windows, macOS und Linux installierbar und mit Anzeige-Apps für Handy und Fernseher. Das Projekt wird oft aktualisiert. Dagegen schließt die Lizenz geschäftliche Nutzung aus, Intel-Macs haben keine eingebaute KI, die Linux-Pakete brauchen aktuelle Distributionen, laut README ist eine neue Installation offen, bis Sie ein Benutzerkonto anlegen, der Entwickler bleibt ungenannt, und jede Aussage zu Erkennung und Datenschutz stammt von ihm selbst. Es eignet sich für Privatnutzer, die diese Grenzen akzeptieren; wer einen anderen Weg sucht, kann [Frigate](/de/power-local-llm/frigate-review) oder [Viseron](/de/power-local-llm/viseron-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[AmberSight-Website](https://ambersight.app) — Produktbeschreibung, Plattformen und Preis, geprüft am 25. Dezember 2026.',
          '[AmberSight-Datenschutzseite](https://ambersight.app/privacy/) — Datenverarbeitung, datiert auf den 17. Dezember 2026.',
          '[AmberSight auf GitHub](https://github.com/HuskerMinion/AmberSight) — README, Installationsanleitung, PolyForm-Noncommercial-Lizenz und das [Release v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Frigate](/de/power-local-llm/frigate-review) — ein selbst gehosteter Kamerarekorder mit lokaler Objekterkennung.',
          '[Viseron](/de/power-local-llm/viseron-review) — ein selbst gehosteter Kamerarekorder mit lokaler Gesichts- und Kennzeichenerkennung.',
          '[ZoneMinder](/de/power-local-llm/zoneminder-review) — ein Open-Source-Kamerarekorder für Linux.',
          '[OpenNVR](/de/power-local-llm/opennvr-review) — ein selbst gehosteter Kamerarekorder mit KI-Zusatz-Apps.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight n’est gratuit que hors usage commercial, et les Mac Intel n’ont pas d’IA intégrée',
    seoTitle: 'Avant d’installer AmberSight : licence non commerciale',
    intro: '[AmberSight](https://ambersight.app) est un enregistreur de caméras auto-hébergé, écrit en Rust, qui exécute la détection d’objets sur votre propre ordinateur ; il est gratuit pour un usage non commercial, sous une licence à code source disponible. La version 0.13.22 est sortie le 24 décembre 2026. Cet avis s’appuie sur le site, la page de confidentialité et le guide d’installation de l’éditeur, ainsi que sur le README et la page de version GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé AmberSight.',
    metaDescription: 'AmberSight n’est gratuit que hors usage commercial et les Mac Intel n’ont pas d’IA intégrée. Ce que fait l’enregistreur, limites, vie privée, alternatives.',
    twitterDescription: 'AmberSight n’est gratuit que hors usage commercial et les Mac Intel n’ont pas d’IA intégrée. Ce que fait l’enregistreur, limites, vie privée, alternatives.',
    audience: 'Particuliers et bricoleurs qui veulent savoir ce que coûte AmberSight, sur quoi il tourne, comment fonctionnent sa détection par IA locale et le traitement des données, et ce que les sources laissent non confirmé.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis AmberSight',
    targetKeywords: [
      'avis ambersight',
      'ambersight nvr',
      'ambersight enregistreur caméras',
      'licence ambersight',
      'ambersight vs frigate',
      'enregistreur caméras auto-hébergé ia locale',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight (version 0.13.22) est un enregistreur de caméras auto-hébergé avec détection par IA locale intégrée, gratuit pour un usage non commercial.** **Son code est visible mais n’est pas open source : une entreprise doit obtenir une licence distincte auprès du titulaire des droits.**',
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour utiliser AmberSight ?',
        answer: 'D’un ordinateur qui reste allumé sous Windows, macOS, Linux ou Docker, et de caméras proposant des flux RTSP ou ONVIF. La détection par IA tourne sur le processeur ou une carte graphique ; selon le README, les Mac Intel n’ont pas d’IA intégrée.',
        bullets: [
          'Installation : un setup.exe Windows, des paquets .deb et .rpm, un .tar.gz avec une commande de setup, ou une image Docker.',
          'Paquets Linux : selon le README, Debian 13, Ubuntu 25.04 ou Fedora 42 ou plus récent.',
          'Applis de visionnage : iPhone, iPad, Apple TV, Android, Android TV et Fire TV.',
          'Coût : gratuit pour un usage non commercial selon l’éditeur ; un lien de don est facultatif.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer AmberSight',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’AmberSight ?',
        anchor: 'what-is-ambersight',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Confidentialité et usage du réseau',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Lectures associées',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight est un programme auto-hébergé qui enregistre vos caméras IP et utilise une IA sur votre propre matériel pour repérer personnes, véhicules et animaux.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez le serveur sur un ordinateur qui reste allumé, vous ajoutez vos caméras, et selon l’éditeur la vidéo reste sur ce serveur tant que vous n’activez pas un service externe facultatif.',
          },
        ],
        items: [
          'Maintenance : la version 0.13.22 est sortie le 24 décembre 2026 et le dépôt date du 12 novembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : PolyForm Noncommercial License 1.0.0. Le README qualifie AmberSight de source disponible, non open source, et dit que les entreprises peuvent demander une licence distincte.',
          'Plateformes : serveur sous Windows, macOS, Linux, Docker et Unraid ; applis de visionnage pour iPhone, iPad, Apple TV, Android, Android TV et Fire TV.',
          'IA : détection d’objets YOLOX intégrée sur le processeur ou un GPU ; la reconnaissance faciale et la recherche par description sont citées comme options.',
          'Base : les pages de l’éditeur et les fichiers GitHub, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré AmberSight. Les affirmations sur la qualité de détection, la confidentialité et le fonctionnement local sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer AmberSight',
        content: '**AmberSight n’est gratuit que pour un usage non commercial, et les Mac Intel n’ont pas d’IA intégrée.**',
        items: [
          'Licence : d’après le [README](https://github.com/HuskerMinion/AmberSight), AmberSight est sous PolyForm Noncommercial License 1.0.0 et son code est disponible sans être open source. Il peut servir à la maison, pour un loisir, pour l’étude ou dans une école, une association caritative ou un organisme public, mais pas dans une entreprise ; une entreprise peut demander une licence distincte au titulaire des droits.',
          'Limites de plateforme : selon le README, les paquets Linux exigent Debian 13, Ubuntu 25.04, Fedora 42 ou plus récent, Fedora demande en plus RPM Fusion, et les Mac Intel ont besoin d’un serveur d’IA ou d’un détecteur externe faute d’IA intégrée.',
          'Ouvert par défaut : le README avertit que sans compte utilisateur, toute personne atteignant le port du serveur peut voir toutes les caméras et modifier tous les réglages ; il conseille d’ajouter un compte et d’activer HTTPS avant un usage en réseau.',
          'Caméras et visages : filmer des personnes, des lieux publics ou des voisins, et utiliser la reconnaissance faciale, peut être encadré là où vous vivez. Ceci ne constitue pas un conseil juridique ; renseignez-vous sur les règles locales ou consultez un avocat avant d’orienter une caméra au-delà de votre propriété.',
          'Alternatives : [Frigate](/fr/power-local-llm/frigate-review), [Viseron](/fr/power-local-llm/viseron-review) ou [ZoneMinder](/fr/power-local-llm/zoneminder-review) comme enregistreur de caméras auto-hébergé sous une autre licence.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé AmberSight.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'Qu’est-ce qu’AmberSight ?',
        content: [
          '**AmberSight est un serveur d’enregistrement de caméras écrit en Rust, avec un tableau de bord web et une API JSON.** Selon le README, il accepte des flux RTSP et d’autres flux lisibles par ffmpeg, détecte le mouvement, enregistre des segments continus et des clips de mouvement avec pré- et post-enregistrement, et propose vue en direct, chronologie et liste d’événements.',
          'La détection utilise un modèle YOLOX intégré sur le processeur ou une carte graphique, avec reconnaissance faciale et recherche par description en option. Le code est publié sur [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight) ; le site le présente comme l’œuvre d’un seul développeur et ne nomme aucune société.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le serveur AmberSight se télécharge gratuitement pour Windows, Debian, Ubuntu, Fedora, macOS, Linux et Docker, avec des applis de visionnage distinctes pour téléphones et téléviseurs.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows 10/11, 64 bits',
            'Comment l’obtenir': 'Installeur [setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) avec service Windows',
          },
          {
            Option: 'Debian, Ubuntu, Raspberry Pi OS',
            'Comment l’obtenir': '[Paquet .deb](https://github.com/HuskerMinion/AmberSight/releases/latest) ou dépôt de paquets de l’éditeur',
          },
          {
            Option: 'Fedora',
            'Comment l’obtenir': '[Paquet .rpm](https://github.com/HuskerMinion/AmberSight/releases/latest) ; ajouter d’abord RPM Fusion',
          },
          {
            Option: 'macOS et autres Linux',
            'Comment l’obtenir': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest), puis ./ambersight setup',
          },
          {
            Option: 'Docker, Unraid',
            'Comment l’obtenir': 'Image [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight), avec :cuda et :openvino',
          },
          {
            Option: 'iPhone, iPad, Apple TV',
            'Comment l’obtenir': '[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370) sur l’App Store',
          },
          {
            Option: 'Android, Android TV',
            'Comment l’obtenir': '[AmberSight sur Google Play](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit pour un usage non commercial ; don facultatif',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[ambersight.app](https://ambersight.app)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: 'Version examinée : 0.13.22, publiée le 24 décembre 2026 selon la [version GitHub](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), soit la dernière mise à jour du projet au moment de la vérification.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Le serveur exige un ordinateur qui reste allumé ; une carte graphique accélère la détection par IA mais n’est pas obligatoire.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système du serveur',
            'Ce que disent les sources': 'Windows 10/11 (64 bits), macOS, Linux, Docker',
          },
          {
            'Élément': 'Paquets Linux',
            'Ce que disent les sources': 'Debian 13, Ubuntu 25.04, Fedora 42 ou plus récent ; Raspberry Pi OS 64 bits (trixie)',
          },
          {
            'Élément': 'Caméras',
            'Ce que disent les sources': 'Flux RTSP ou ONVIF ; notes par marque dans le guide des caméras',
          },
          {
            'Élément': 'Matériel d’IA',
            'Ce que disent les sources': 'Processeur ou GPU (DirectML, CUDA, OpenVINO, WebGPU ou Core ML) ; les Mac Intel ont besoin d’un serveur d’IA',
          },
          {
            'Élément': 'ffmpeg',
            'Ce que disent les sources': 'Téléchargé une fois sous Windows et macOS s’il manque ; requis sous Linux (les paquets l’installent)',
          },
          {
            'Élément': 'Réseau',
            'Ce que disent les sources': 'Page web sur le port 8090 ; l’accès à distance est direct, le site suggère un VPN comme Tailscale',
          },
          {
            'Élément': 'Espace disque',
            'Ce que disent les sources': 'Non indiqué ; par défaut, les enregistrements prennent ce que le disque peut céder et laissent 10 % libres',
          },
        ],
        note: 'Sources : le site, le README et le guide d’installation du dépôt.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient des pages de l’éditeur ou du dépôt ; rien n’a été testé.**',
        ],
        items: [
          '**Enregistrement.** Segments continus ou clips de mouvement avec pré- et post-enregistrement, chronologie commune aux caméras, liste d’événements et conservation par jours ou par espace disque.',
          '**Détection par IA.** Détection YOLOX intégrée pour personnes, véhicules, animaux et colis, avec un modèle Tiny, Small ou Large téléchargé à la demande ; selon le README, elle apprend les endroits fixes qu’elle prend pour une personne et ignore les véhicules garés.',
          '**Fonctions d’IA facultatives.** Reconnaissance faciale et recherche par description (CLIP) sont citées dans le README ; les chiffres de précision de l’éditeur n’ont pas été vérifiés.',
          '**Alertes et intégrations.** Notifications push, Telegram, ntfy, Pushover, e-mail, webhooks, MQTT avec découverte Home Assistant et Apple Home.',
          '**Contrôle d’accès.** Rôles spectateur, opérateur et administrateur, codes en deux étapes et HTTPS avec une autorité de certification privée.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**La page de confidentialité, datée du 17 décembre 2026, affirme que la vidéo reste sur votre propre serveur et qu’AmberSight n’a pas de compte cloud.** Le site indique que l’appli Android se connecte sans relais cloud et suggère un VPN comme Tailscale pour l’accès à distance.',
          'La page énumère ce qui peut quitter la machine : une vérification de mise à jour sur GitHub toutes les 12 heures, des téléchargements de modèles, les services d’alerte que vous activez, des sauvegardes et des copies de clips vers des dossiers OneDrive ou Google Drive si vous les configurez. Le site utilise Cloudflare Web Analytics, et le serveur de démonstration journalise les adresses IP, selon la même page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. Le code source est public, mais PromptQuorum n’a audité ni le code ni le trafic réseau. La page ne nomme ni société, ni adresse, ni pays. La légalité de filmer des personnes ou d’utiliser la reconnaissance faciale dépend de votre lieu de résidence ; ceci ne constitue pas un conseil juridique.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Particuliers et bricoleurs** qui veulent un enregistreur de caméras auto-hébergé avec détection par IA sur leur propre matériel.',
          '**Ceux qui préfèrent un seul programme** installé comme service Windows ou paquet Linux, avec des applis de visionnage pour téléphone et téléviseur.',
          '**Écoles, associations caritatives et organismes publics,** que le README cite parmi les utilisateurs non commerciaux autorisés.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité de détection.** PromptQuorum n’a fait tourner aucune caméra ; précision, fausses alertes et reconnaissance faciale ne sont pas vérifiées.',
          '**Déclarations de confidentialité.** L’absence de cloud et le fonctionnement purement local n’ont pas été comparés au code ni au trafic réseau.',
          '**Usage commercial.** La licence exclut l’usage en entreprise ; PromptQuorum n’a pas vérifié si une licence distincte est proposée.',
          '**Éditeur.** Aucune société, adresse ni pays n’est nommé, et le dépôt a été créé le 12 novembre 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Frigate](/fr/power-local-llm/frigate-review)',
            Plateformes: 'Linux, macOS',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'NVR Docker avec détection locale et descriptions d’événements facultatives par un LLM local',
          },
          {
            Application: '[Viseron](/fr/power-local-llm/viseron-review)',
            Plateformes: 'Linux, Raspberry Pi',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Enregistreur Docker avec détection locale d’objets, de visages et de plaques',
          },
          {
            Application: '[ZoneMinder](/fr/power-local-llm/zoneminder-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / GPL-2.0',
            'Différence principale': 'Enregistreur open source établi de longue date ; la détection par IA passe par un module complémentaire',
          },
        ],
        note: 'Comparez prix, licence et plateformes sur la page de chaque appli avant de choisir ; aucune n’a été testée face à AmberSight.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'AmberSight est-il gratuit pour un usage professionnel ?',
            a: 'Selon le README, la PolyForm Noncommercial License 1.0.0 n’autorise pas l’usage en entreprise, et une entreprise peut demander une licence distincte au titulaire des droits. Le site le dit gratuit pour un usage domestique.',
          },
          {
            q: 'AmberSight exige-t-il un compte cloud ?',
            a: 'Selon le site, il n’y a aucun compte cloud à créer ; le serveur tourne sur votre propre ordinateur. Les services facultatifs comme les alertes push ou les sauvegardes externes passent par des prestataires tiers.',
          },
          {
            q: 'Me faut-il un GPU pour AmberSight ?',
            a: 'Selon le site, une carte graphique accélère l’IA sans être obligatoire. Le README cite la détection sur le processeur ou un GPU et dit que les Mac Intel n’ont pas d’IA intégrée.',
          },
          {
            q: 'Qui développe AmberSight ?',
            a: 'Le site le présente comme l’œuvre d’un seul développeur et ne nomme aucune société ; le code se trouve sous le compte GitHub HuskerMinion.',
          },
          {
            q: 'Quelle est la dernière version d’AmberSight ?',
            a: 'La dernière version sur GitHub est la [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), publiée le 24 décembre 2026. Vérifié le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AmberSight est un enregistreur de caméras auto-hébergé avec détection par IA locale intégrée, gratuit pour un usage domestique et non commercial, installable comme service sous Windows, macOS et Linux, avec des applis de visionnage pour téléphones et téléviseurs. Il est mis à jour souvent. En contrepartie, la licence exclut l’usage en entreprise, les Mac Intel n’ont pas d’IA intégrée, les paquets Linux exigent des distributions récentes, selon le README, une nouvelle installation reste ouverte tant qu’on n’ajoute pas de compte utilisateur, l’éditeur n’est pas nommé, et chaque affirmation sur la détection et la confidentialité vient de lui. Il convient aux particuliers qui acceptent ces limites ; ceux qui cherchent une autre voie peuvent comparer [Frigate](/fr/power-local-llm/frigate-review) ou [Viseron](/fr/power-local-llm/viseron-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site AmberSight](https://ambersight.app) — description du produit, plateformes et prix, vérifiés le 25 décembre 2026.',
          '[Page de confidentialité d’AmberSight](https://ambersight.app/privacy/) — traitement des données, datée du 17 décembre 2026.',
          '[AmberSight sur GitHub](https://github.com/HuskerMinion/AmberSight) — README, guide d’installation, licence PolyForm Noncommercial et [version v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Frigate](/fr/power-local-llm/frigate-review) — un enregistreur de caméras auto-hébergé avec détection locale d’objets.',
          '[Viseron](/fr/power-local-llm/viseron-review) — un enregistreur de caméras auto-hébergé avec détection locale de visages et de plaques.',
          '[ZoneMinder](/fr/power-local-llm/zoneminder-review) — un enregistreur de caméras open source pour Linux.',
          '[OpenNVR](/fr/power-local-llm/opennvr-review) — un enregistreur de caméras auto-hébergé avec applis d’IA complémentaires.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight solo es gratis para uso no comercial, y los Mac Intel no traen IA integrada',
    seoTitle: 'Antes de instalar AmberSight: licencia no comercial',
    intro: '[AmberSight](https://ambersight.app) es un grabador de cámaras autoalojado, escrito en Rust, que ejecuta la detección de objetos en tu propio equipo; es gratis para uso no comercial con una licencia de código disponible. La versión 0.13.22 salió el 24 de diciembre de 2026. Esta reseña se basa en el sitio, la página de privacidad y la guía de instalación del desarrollador, además del README y la página de la versión en GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado AmberSight.',
    metaDescription: 'AmberSight solo es gratis para uso no comercial y los Mac Intel no traen IA integrada. Qué hace el grabador de cámaras, límites, privacidad y alternativas.',
    twitterDescription: 'AmberSight solo es gratis para uso no comercial y los Mac Intel no traen IA integrada. Qué hace el grabador de cámaras, límites, privacidad y alternativas.',
    audience: 'Usuarios domésticos y aficionados que quieren saber cuánto cuesta AmberSight, en qué funciona, cómo operan su detección con IA local y el tratamiento de datos, y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de AmberSight',
    targetKeywords: [
      'reseña ambersight',
      'ambersight nvr',
      'ambersight grabador de cámaras',
      'licencia ambersight',
      'ambersight vs frigate',
      'grabador de cámaras autoalojado ia local',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight (versión 0.13.22) es un grabador de cámaras autoalojado con detección de IA local integrada, gratis para uso no comercial.** **Su código está disponible pero no es de código abierto, así que una empresa necesita otra licencia del titular de los derechos.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para usar AmberSight?',
        answer: 'Un equipo que permanezca encendido con Windows, macOS, Linux o Docker, y cámaras con flujos RTSP u ONVIF. La detección con IA se ejecuta en el procesador o en una tarjeta gráfica; según el README, los Mac Intel no traen IA integrada.',
        bullets: [
          'Instalación: un setup.exe de Windows, paquetes .deb y .rpm, un .tar.gz con un comando de instalación o una imagen de Docker.',
          'Paquetes de Linux: según el README, Debian 13, Ubuntu 25.04 o Fedora 42 o posterior.',
          'Apps de visualización: iPhone, iPad, Apple TV, Android, Android TV y Fire TV.',
          'Coste: gratis para uso no comercial según el desarrollador; el enlace de donación es opcional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar AmberSight',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es AmberSight?',
        anchor: 'what-is-ambersight',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Privacidad y uso de la red',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight es un programa autoalojado que graba tus cámaras IP y usa IA en tu propio hardware para marcar personas, vehículos y animales.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas el servidor en un equipo que permanezca encendido, añades tus cámaras y, según el desarrollador, el vídeo se queda en ese servidor mientras no actives un servicio externo opcional.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.13.22 salió el 24 de diciembre de 2026 y el repositorio es del 12 de noviembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Licencia: PolyForm Noncommercial License 1.0.0. El README llama a AmberSight de código disponible, no de código abierto, y dice que las empresas pueden pedir una licencia aparte.',
          'Plataformas: servidor en Windows, macOS, Linux, Docker y Unraid; apps de visualización para iPhone, iPad, Apple TV, Android, Android TV y Fire TV.',
          'IA: detección de objetos YOLOX integrada en el procesador o una GPU; el reconocimiento facial y la búsqueda por descripción figuran como opciones.',
          'Base: las páginas del desarrollador y los archivos de GitHub, consultados el 25 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido AmberSight. Las afirmaciones sobre calidad de detección, privacidad y funcionamiento local son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar AmberSight',
        content: '**AmberSight solo es gratis para uso no comercial, y los Mac Intel no traen IA integrada.**',
        items: [
          'Licencia: según el [README](https://github.com/HuskerMinion/AmberSight), AmberSight usa la PolyForm Noncommercial License 1.0.0 y su código está disponible sin ser de código abierto. Se puede usar en casa, como afición, para estudiar o en una escuela, una organización benéfica o un organismo público, pero no en una empresa; una empresa puede pedir al titular de los derechos una licencia aparte.',
          'Límites de plataforma: según el README, los paquetes de Linux exigen Debian 13, Ubuntu 25.04, Fedora 42 o posterior, Fedora necesita además RPM Fusion, y los Mac Intel requieren un servidor de IA o un detector externo porque no traen IA integrada.',
          'Abierto por defecto: el README advierte de que sin cuenta de usuario cualquiera que llegue al puerto del servidor puede ver todas las cámaras y cambiar todos los ajustes; aconseja crear una cuenta y activar HTTPS antes de usarlo en una red.',
          'Cámaras y rostros: grabar a personas, lugares públicos o vecinos, y usar el reconocimiento facial, puede estar regulado donde vives. Esto no es asesoramiento legal; consulta las normas locales o a un abogado antes de orientar una cámara fuera de tu propiedad.',
          'Alternativas: [Frigate](/es/power-local-llm/frigate-review), [Viseron](/es/power-local-llm/viseron-review) o [ZoneMinder](/es/power-local-llm/zoneminder-review) como grabador de cámaras autoalojado con otra licencia.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado AmberSight.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: '¿Qué es AmberSight?',
        content: [
          '**AmberSight es un servidor de grabación de cámaras escrito en Rust, con panel web y API JSON.** Según el README, acepta flujos RTSP y otros que ffmpeg pueda leer, detecta movimiento, graba segmentos continuos y clips de movimiento con pregrabación y poscaptura, y ofrece vista en directo, línea de tiempo y lista de eventos.',
          'La detección usa un modelo YOLOX integrado en el procesador o en una tarjeta gráfica, con reconocimiento facial y búsqueda por descripción opcionales. El código se publica en [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight); el sitio lo describe como obra de un solo desarrollador y no nombra ninguna empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**El servidor de AmberSight se descarga gratis para Windows, Debian, Ubuntu, Fedora, macOS, Linux y Docker, con apps de visualización aparte para móviles y televisores.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Windows 10/11, 64 bits',
            'Cómo conseguirlo': 'Instalador [setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) con servicio de Windows',
          },
          {
            'Opción': 'Debian, Ubuntu, Raspberry Pi OS',
            'Cómo conseguirlo': '[Paquete .deb](https://github.com/HuskerMinion/AmberSight/releases/latest) o el repositorio de paquetes del desarrollador',
          },
          {
            'Opción': 'Fedora',
            'Cómo conseguirlo': '[Paquete .rpm](https://github.com/HuskerMinion/AmberSight/releases/latest); añade antes RPM Fusion',
          },
          {
            'Opción': 'macOS y otros Linux',
            'Cómo conseguirlo': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest) y luego ./ambersight setup',
          },
          {
            'Opción': 'Docker, Unraid',
            'Cómo conseguirlo': 'Imagen [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight), con :cuda y :openvino',
          },
          {
            'Opción': 'iPhone, iPad, Apple TV',
            'Cómo conseguirlo': '[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370) en la App Store',
          },
          {
            'Opción': 'Android, Android TV',
            'Cómo conseguirlo': '[AmberSight en Google Play](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis para uso no comercial; donación opcional',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[ambersight.app](https://ambersight.app)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: 'Versión revisada: 0.13.22, publicada el 24 de diciembre de 2026 según la [versión de GitHub](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), que es la última actualización del proyecto en el momento de la comprobación.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**El servidor necesita un equipo que permanezca encendido; una tarjeta gráfica acelera la detección con IA, pero no es obligatoria.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema del servidor',
            'Qué dicen las fuentes': 'Windows 10/11 (64 bits), macOS, Linux, Docker',
          },
          {
            Elemento: 'Paquetes de Linux',
            'Qué dicen las fuentes': 'Debian 13, Ubuntu 25.04, Fedora 42 o posterior; Raspberry Pi OS de 64 bits (trixie)',
          },
          {
            Elemento: 'Cámaras',
            'Qué dicen las fuentes': 'Flujos RTSP u ONVIF; notas por marca en la guía de cámaras',
          },
          {
            Elemento: 'Hardware de IA',
            'Qué dicen las fuentes': 'Procesador o GPU (DirectML, CUDA, OpenVINO, WebGPU o Core ML); los Mac Intel necesitan un servidor de IA',
          },
          {
            Elemento: 'ffmpeg',
            'Qué dicen las fuentes': 'Se descarga una vez en Windows y macOS si falta; obligatorio en Linux (los paquetes lo instalan)',
          },
          {
            Elemento: 'Red',
            'Qué dicen las fuentes': 'Página web en el puerto 8090; el acceso remoto es directo y el sitio sugiere una VPN como Tailscale',
          },
          {
            Elemento: 'Espacio en disco',
            'Qué dicen las fuentes': 'No se indica; por defecto las grabaciones usan lo que el disco puede ceder y dejan un 10 % libre',
          },
        ],
        note: 'Fuentes: el sitio, el README y la guía de instalación del repositorio.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de las páginas del desarrollador o del repositorio; nada se ha probado.**',
        ],
        items: [
          '**Grabación.** Segmentos continuos o clips de movimiento con pregrabación y poscaptura, una línea de tiempo común a las cámaras, una lista de eventos y retención por días o por espacio en disco.',
          '**Detección con IA.** Detección YOLOX integrada para personas, vehículos, animales y paquetes, con un modelo Tiny, Small o Large descargado a petición; según el README, aprende los puntos fijos que confunde con una persona e ignora los vehículos aparcados.',
          '**Funciones de IA opcionales.** El README menciona el reconocimiento facial y la búsqueda por descripción (CLIP); no se comprobaron las afirmaciones de precisión del desarrollador.',
          '**Alertas e integraciones.** Notificaciones push, Telegram, ntfy, Pushover, correo, webhooks, MQTT con descubrimiento de Home Assistant y Apple Home.',
          '**Control de acceso.** Roles de espectador, operador y administrador, códigos de dos pasos y HTTPS con una autoridad certificadora privada.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**La página de privacidad, fechada el 17 de diciembre de 2026, dice que el vídeo se queda en tu propio servidor y que AmberSight no tiene cuenta en la nube.** El sitio afirma que la app de Android se conecta sin relé en la nube y sugiere una VPN como Tailscale para el acceso remoto.',
          'La página enumera lo que puede salir del equipo: una comprobación de actualizaciones en GitHub cada 12 horas, descargas de modelos, servicios de alerta que actives, copias de seguridad y copias de clips en carpetas de OneDrive o Google Drive si las configuras. El sitio usa Cloudflare Web Analytics y el servidor de demostración registra direcciones IP, según la misma página.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador. El código fuente es público, pero PromptQuorum no ha auditado el código ni el tráfico de red. La página no nombra empresa, dirección ni país. Que grabar a personas o usar el reconocimiento facial sea lícito depende de dónde vivas; esto no es asesoramiento legal.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios domésticos y aficionados** que quieren un grabador de cámaras autoalojado con detección de IA en su propio hardware.',
          '**Quien prefiere un único programa** que se instala como servicio de Windows o paquete de Linux y tiene apps de visualización para móvil y televisor.',
          '**Escuelas, organizaciones benéficas y organismos públicos,** que el README cita entre los usuarios no comerciales permitidos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de detección.** PromptQuorum no hizo funcionar ninguna cámara; la precisión, las falsas alertas y el reconocimiento facial no se han probado.',
          '**Declaraciones de privacidad.** La ausencia de nube y el funcionamiento solo local no se compararon con el código ni con el tráfico de red.',
          '**Uso comercial.** La licencia excluye el uso empresarial; PromptQuorum no comprobó si se ofrece una licencia aparte.',
          '**Desarrollador.** No se nombra empresa, dirección ni país, y el repositorio se creó el 12 de noviembre de 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Frigate](/es/power-local-llm/frigate-review)',
            Plataformas: 'Linux, macOS',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'NVR en Docker con detección local y descripciones de eventos opcionales con un LLM local',
          },
          {
            App: '[Viseron](/es/power-local-llm/viseron-review)',
            Plataformas: 'Linux, Raspberry Pi',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Grabador en Docker con detección local de objetos, rostros y matrículas',
          },
          {
            App: '[ZoneMinder](/es/power-local-llm/zoneminder-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / GPL-2.0',
            'Diferencia clave': 'Grabador de código abierto veterano; la detección con IA llega mediante un complemento',
          },
        ],
        note: 'Compara precio, licencia y plataformas en la página de cada app antes de elegir; ninguna se probó frente a AmberSight.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es AmberSight gratis para uso empresarial?',
            a: 'Según el README, la PolyForm Noncommercial License 1.0.0 no permite el uso en una empresa, y una empresa puede pedir una licencia aparte al titular de los derechos. El sitio lo presenta como gratis para uso doméstico.',
          },
          {
            q: '¿Necesita AmberSight una cuenta en la nube?',
            a: 'Según el sitio, no hay cuenta en la nube que crear; el servidor funciona en tu propio equipo. Los servicios opcionales, como las alertas push o las copias de seguridad externas, implican a proveedores externos.',
          },
          {
            q: '¿Necesito una GPU para AmberSight?',
            a: 'Según el sitio, una tarjeta gráfica acelera la IA pero no es obligatoria. El README menciona la detección en el procesador o en una GPU y dice que los Mac Intel no traen IA integrada.',
          },
          {
            q: '¿Quién hace AmberSight?',
            a: 'El sitio lo describe como obra de un solo desarrollador y no nombra ninguna empresa; el código está en la cuenta de GitHub HuskerMinion.',
          },
          {
            q: '¿Cuál es la última versión de AmberSight?',
            a: 'La última versión en GitHub es la [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), publicada el 24 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'AmberSight es un grabador de cámaras autoalojado con detección de IA local integrada, gratis para uso doméstico y otros usos no comerciales, que se instala como servicio en Windows, macOS y Linux y tiene apps de visualización para móviles y televisores. Se actualiza con frecuencia. En contra, la licencia excluye el uso empresarial, los Mac Intel no traen IA integrada, los paquetes de Linux exigen distribuciones recientes, según el README, una instalación nueva queda abierta hasta que se crea una cuenta de usuario, el desarrollador no está nombrado y toda afirmación sobre detección y privacidad es suya. Encaja con usuarios domésticos que aceptan esos límites; quien busque otra vía puede comparar [Frigate](/es/power-local-llm/frigate-review) o [Viseron](/es/power-local-llm/viseron-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de AmberSight](https://ambersight.app) — descripción del producto, plataformas y precio, comprobados el 25 de diciembre de 2026.',
          '[Página de privacidad de AmberSight](https://ambersight.app/privacy/) — tratamiento de datos, fechada el 17 de diciembre de 2026.',
          '[AmberSight en GitHub](https://github.com/HuskerMinion/AmberSight) — README, guía de instalación, licencia PolyForm Noncommercial y la [versión v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Frigate](/es/power-local-llm/frigate-review) — un grabador de cámaras autoalojado con detección local de objetos.',
          '[Viseron](/es/power-local-llm/viseron-review) — un grabador de cámaras autoalojado con detección local de rostros y matrículas.',
          '[ZoneMinder](/es/power-local-llm/zoneminder-review) — un grabador de cámaras de código abierto para Linux.',
          '[OpenNVR](/es/power-local-llm/opennvr-review) — un grabador de cámaras autoalojado con apps de IA complementarias.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'O AmberSight só é gratuito para uso não comercial, e os Macs Intel não têm IA integrada',
    seoTitle: 'Antes de instalar o AmberSight: licença não comercial',
    intro: 'O [AmberSight](https://ambersight.app) é um gravador de câmeras auto-hospedado, escrito em Rust, que executa a detecção de objetos no seu próprio computador; é gratuito para uso não comercial sob uma licença de código disponível. A versão 0.13.22 foi lançada em 24 de dezembro de 2026. Esta análise se baseia no site, na página de privacidade e no guia de instalação do desenvolvedor, além do README e da página de lançamento no GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o AmberSight.',
    metaDescription: 'O AmberSight só é gratuito para uso não comercial e Macs Intel não têm IA integrada. O que o gravador de câmeras faz, limites, privacidade e alternativas.',
    twitterDescription: 'O AmberSight só é gratuito para uso não comercial e Macs Intel não têm IA integrada. O que o gravador de câmeras faz, limites, privacidade e alternativas.',
    audience: 'Usuários domésticos e entusiastas que querem saber quanto custa o AmberSight, onde ele roda, como funcionam sua detecção por IA local e o tratamento de dados, e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do AmberSight',
    targetKeywords: [
      'análise ambersight',
      'ambersight nvr',
      'ambersight gravador de câmeras',
      'licença ambersight',
      'ambersight vs frigate',
      'gravador de câmeras auto-hospedado ia local',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**O AmberSight (versão 0.13.22) é um gravador de câmeras auto-hospedado com detecção por IA local integrada, gratuito para uso não comercial.** **O código é visível, mas não é de código aberto, então uma empresa precisa de outra licença do titular dos direitos.**',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para usar o AmberSight?',
        answer: 'Um computador que fique ligado, com Windows, macOS, Linux ou Docker, e câmeras com fluxos RTSP ou ONVIF. A detecção por IA roda no processador ou numa placa gráfica; segundo o README, Macs Intel não têm IA integrada.',
        bullets: [
          'Instalação: um setup.exe do Windows, pacotes .deb e .rpm, um .tar.gz com comando de instalação ou uma imagem Docker.',
          'Pacotes Linux: segundo o README, Debian 13, Ubuntu 25.04 ou Fedora 42 ou mais recente.',
          'Apps de visualização: iPhone, iPad, Apple TV, Android, Android TV e Fire TV.',
          'Custo: gratuito para uso não comercial segundo o desenvolvedor; o link de doação é opcional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o AmberSight',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o AmberSight?',
        anchor: 'what-is-ambersight',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Privacidade e uso da rede',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O AmberSight é um programa auto-hospedado que grava suas câmeras IP e usa IA no seu próprio hardware para marcar pessoas, veículos e animais.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o servidor num computador que fique ligado, adiciona suas câmeras e, segundo o desenvolvedor, o vídeo fica nesse servidor enquanto você não ativar um serviço externo opcional.',
          },
        ],
        items: [
          'Manutenção: a versão 0.13.22 foi lançada em 24 de dezembro de 2026 e o repositório é de 12 de novembro de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Licença: PolyForm Noncommercial License 1.0.0. O README chama o AmberSight de código disponível, não de código aberto, e diz que empresas podem pedir uma licença separada.',
          'Plataformas: servidor em Windows, macOS, Linux, Docker e Unraid; apps de visualização para iPhone, iPad, Apple TV, Android, Android TV e Fire TV.',
          'IA: detecção de objetos YOLOX integrada no processador ou numa GPU; reconhecimento facial e busca por descrição são citados como opções.',
          'Base: as páginas do desenvolvedor e os arquivos do GitHub, consultados em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o AmberSight. As afirmações sobre qualidade de detecção, privacidade e operação local são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o AmberSight',
        content: '**O AmberSight só é gratuito para uso não comercial, e os Macs Intel não têm IA integrada.**',
        items: [
          'Licença: segundo o [README](https://github.com/HuskerMinion/AmberSight), o AmberSight usa a PolyForm Noncommercial License 1.0.0 e tem código disponível sem ser de código aberto. Pode ser usado em casa, como hobby, para estudo ou numa escola, organização beneficente ou órgão público, mas não numa empresa; uma empresa pode pedir ao titular dos direitos uma licença separada.',
          'Limites de plataforma: segundo o README, os pacotes Linux exigem Debian 13, Ubuntu 25.04, Fedora 42 ou mais recente, o Fedora precisa também do RPM Fusion, e Macs Intel precisam de um servidor de IA ou de um detector externo por não terem IA integrada.',
          'Aberto por padrão: o README avisa que, sem conta de usuário, qualquer pessoa que alcance a porta do servidor pode ver todas as câmeras e alterar todas as configurações; recomenda criar uma conta e ativar HTTPS antes de usar em rede.',
          'Câmeras e rostos: gravar pessoas, locais públicos ou vizinhos e usar reconhecimento facial pode ser regulado onde você mora. Isto não é aconselhamento jurídico; consulte as regras locais ou um advogado antes de apontar uma câmera para além da sua propriedade.',
          'Alternativas: [Frigate](/pt/power-local-llm/frigate-review), [Viseron](/pt/power-local-llm/viseron-review) ou [ZoneMinder](/pt/power-local-llm/zoneminder-review) como gravador de câmeras auto-hospedado com outra licença.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o AmberSight.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'O que é o AmberSight?',
        content: [
          '**O AmberSight é um servidor de gravação de câmeras escrito em Rust, com painel web e API JSON.** Segundo o README, ele aceita fluxos RTSP e outros que o ffmpeg consiga ler, detecta movimento, grava segmentos contínuos e clipes de movimento com pré e pós-gravação, e oferece visualização ao vivo, linha do tempo e lista de eventos.',
          'A detecção usa um modelo YOLOX integrado no processador ou numa placa gráfica, com reconhecimento facial e busca por descrição opcionais. O código está publicado em [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight); o site o descreve como obra de um único desenvolvedor e não cita nenhuma empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O servidor do AmberSight é um download gratuito para Windows, Debian, Ubuntu, Fedora, macOS, Linux e Docker, com apps de visualização separados para celulares e TVs.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows 10/11, 64 bits',
            'Como obter': 'Instalador [setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) com serviço do Windows',
          },
          {
            'Opção': 'Debian, Ubuntu, Raspberry Pi OS',
            'Como obter': '[Pacote .deb](https://github.com/HuskerMinion/AmberSight/releases/latest) ou o repositório de pacotes do desenvolvedor',
          },
          {
            'Opção': 'Fedora',
            'Como obter': '[Pacote .rpm](https://github.com/HuskerMinion/AmberSight/releases/latest); adicione antes o RPM Fusion',
          },
          {
            'Opção': 'macOS e outros Linux',
            'Como obter': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest) e depois ./ambersight setup',
          },
          {
            'Opção': 'Docker, Unraid',
            'Como obter': 'Imagem [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight), com :cuda e :openvino',
          },
          {
            'Opção': 'iPhone, iPad, Apple TV',
            'Como obter': '[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370) na App Store',
          },
          {
            'Opção': 'Android, Android TV',
            'Como obter': '[AmberSight no Google Play](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito para uso não comercial; doação opcional',
          },
          {
            'Opção': 'Site',
            'Como obter': '[ambersight.app](https://ambersight.app)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: 'Versão analisada: 0.13.22, lançada em 24 de dezembro de 2026 segundo a [versão no GitHub](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), que é a atualização mais recente do projeto no momento da verificação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O servidor precisa de um computador que fique ligado; uma placa gráfica acelera a detecção por IA, mas não é obrigatória.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema do servidor',
            'O que as fontes dizem': 'Windows 10/11 (64 bits), macOS, Linux, Docker',
          },
          {
            Item: 'Pacotes Linux',
            'O que as fontes dizem': 'Debian 13, Ubuntu 25.04, Fedora 42 ou mais recente; Raspberry Pi OS de 64 bits (trixie)',
          },
          {
            Item: 'Câmeras',
            'O que as fontes dizem': 'Fluxos RTSP ou ONVIF; notas por marca no guia de câmeras',
          },
          {
            Item: 'Hardware de IA',
            'O que as fontes dizem': 'Processador ou GPU (DirectML, CUDA, OpenVINO, WebGPU ou Core ML); Macs Intel precisam de um servidor de IA',
          },
          {
            Item: 'ffmpeg',
            'O que as fontes dizem': 'Baixado uma vez no Windows e no macOS se faltar; obrigatório no Linux (os pacotes o instalam)',
          },
          {
            Item: 'Rede',
            'O que as fontes dizem': 'Página web na porta 8090; o acesso remoto é direto e o site sugere uma VPN como o Tailscale',
          },
          {
            Item: 'Espaço em disco',
            'O que as fontes dizem': 'Não informado; por padrão as gravações usam o que o disco puder ceder e deixam 10 % livres',
          },
        ],
        note: 'Fontes: o site, o README e o guia de instalação no repositório.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue vem das páginas do desenvolvedor ou do repositório; nada foi testado.**',
        ],
        items: [
          '**Gravação.** Segmentos contínuos ou clipes de movimento com pré e pós-gravação, uma linha do tempo comum às câmeras, uma lista de eventos e retenção por dias ou por espaço em disco.',
          '**Detecção por IA.** Detecção YOLOX integrada para pessoas, veículos, animais e pacotes, com um modelo Tiny, Small ou Large baixado sob demanda; segundo o README, ela aprende pontos fixos que confunde com uma pessoa e ignora veículos estacionados.',
          '**Recursos de IA opcionais.** Reconhecimento facial e busca por descrição (CLIP) são citados no README; as afirmações de precisão do desenvolvedor não foram verificadas.',
          '**Alertas e integrações.** Notificações push, Telegram, ntfy, Pushover, e-mail, webhooks, MQTT com descoberta do Home Assistant e Apple Home.',
          '**Controle de acesso.** Papéis de espectador, operador e administrador, códigos em duas etapas e HTTPS com uma autoridade certificadora privada.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**A página de privacidade, datada de 17 de dezembro de 2026, diz que o vídeo fica no seu próprio servidor e que o AmberSight não tem conta na nuvem.** O site afirma que o app Android se conecta sem retransmissão na nuvem e sugere uma VPN como o Tailscale para o acesso remoto.',
          'A página lista o que pode sair da máquina: uma verificação de atualização no GitHub a cada 12 horas, downloads de modelos, serviços de alerta que você ativar, backups e cópias de clipes em pastas do OneDrive ou do Google Drive se você configurar. O site usa o Cloudflare Web Analytics e o servidor de demonstração registra endereços IP, segundo a mesma página.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor. O código-fonte é público, mas a PromptQuorum não auditou o código nem o tráfego de rede. A página não cita empresa, endereço nem país. Se gravar pessoas ou usar reconhecimento facial é lícito depende de onde você mora; isto não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários domésticos e entusiastas** que querem um gravador de câmeras auto-hospedado com detecção por IA no próprio hardware.',
          '**Quem prefere um único programa** que se instala como serviço do Windows ou pacote Linux e tem apps de visualização para celular e TV.',
          '**Escolas, organizações beneficentes e órgãos públicos,** que o README cita entre os usuários não comerciais permitidos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade de detecção.** A PromptQuorum não operou nenhuma câmera; precisão, alertas falsos e reconhecimento facial não foram testados.',
          '**Declarações de privacidade.** A ausência de nuvem e a operação somente local não foram comparadas com o código nem com o tráfego de rede.',
          '**Uso comercial.** A licença exclui o uso empresarial; a PromptQuorum não verificou se há uma licença separada.',
          '**Desenvolvedor.** Nenhuma empresa, endereço ou país é citado, e o repositório foi criado em 12 de novembro de 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Frigate](/pt/power-local-llm/frigate-review)',
            Plataformas: 'Linux, macOS',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'NVR em Docker com detecção local e descrições de eventos opcionais por um LLM local',
          },
          {
            App: '[Viseron](/pt/power-local-llm/viseron-review)',
            Plataformas: 'Linux, Raspberry Pi',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Gravador em Docker com detecção local de objetos, rostos e placas',
          },
          {
            App: '[ZoneMinder](/pt/power-local-llm/zoneminder-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / GPL-2.0',
            'Principal diferença': 'Gravador de código aberto consolidado; a detecção por IA vem de um complemento',
          },
        ],
        note: 'Compare preço, licença e plataformas na página de cada app antes de escolher; nenhum deles foi testado contra o AmberSight.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O AmberSight é gratuito para uso empresarial?',
            a: 'Segundo o README, a PolyForm Noncommercial License 1.0.0 não permite o uso numa empresa, e uma empresa pode pedir ao titular dos direitos uma licença separada. O site o apresenta como gratuito para uso doméstico.',
          },
          {
            q: 'O AmberSight precisa de uma conta na nuvem?',
            a: 'Segundo o site, não há conta na nuvem para criar; o servidor roda no seu próprio computador. Serviços opcionais, como alertas push ou backups externos, envolvem provedores de terceiros.',
          },
          {
            q: 'Preciso de uma GPU para o AmberSight?',
            a: 'Segundo o site, uma placa gráfica acelera a IA, mas não é obrigatória. O README cita a detecção no processador ou numa GPU e diz que Macs Intel não têm IA integrada.',
          },
          {
            q: 'Quem faz o AmberSight?',
            a: 'O site o descreve como obra de um único desenvolvedor e não cita nenhuma empresa; o código está na conta do GitHub HuskerMinion.',
          },
          {
            q: 'Qual é a versão mais recente do AmberSight?',
            a: 'A versão mais recente no GitHub é a [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22), publicada em 24 de dezembro de 2026. Verificado em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O AmberSight é um gravador de câmeras auto-hospedado com detecção por IA local integrada, gratuito para uso doméstico e outros usos não comerciais, instalável como serviço no Windows, macOS e Linux e com apps de visualização para celulares e TVs. É atualizado com frequência. Em contrapartida, a licença exclui o uso empresarial, Macs Intel não têm IA integrada, os pacotes Linux exigem distribuições recentes, segundo o README, uma instalação nova fica aberta até que se crie uma conta de usuário, o desenvolvedor não é nomeado e toda afirmação sobre detecção e privacidade é dele mesmo. Serve a usuários domésticos que aceitam esses limites; quem procura outro caminho pode comparar [Frigate](/pt/power-local-llm/frigate-review) ou [Viseron](/pt/power-local-llm/viseron-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do AmberSight](https://ambersight.app) — descrição do produto, plataformas e preço, verificados em 25 de dezembro de 2026.',
          '[Página de privacidade do AmberSight](https://ambersight.app/privacy/) — tratamento de dados, datada de 17 de dezembro de 2026.',
          '[AmberSight no GitHub](https://github.com/HuskerMinion/AmberSight) — README, guia de instalação, licença PolyForm Noncommercial e a [versão v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Frigate](/pt/power-local-llm/frigate-review) — um gravador de câmeras auto-hospedado com detecção local de objetos.',
          '[Viseron](/pt/power-local-llm/viseron-review) — um gravador de câmeras auto-hospedado com detecção local de rostos e placas.',
          '[ZoneMinder](/pt/power-local-llm/zoneminder-review) — um gravador de câmeras de código aberto para Linux.',
          '[OpenNVR](/pt/power-local-llm/opennvr-review) — um gravador de câmeras auto-hospedado com apps de IA complementares.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSightは非商用のみ無料、Intel Macには内蔵AIなし',
    seoTitle: 'AmberSight導入前に：非商用ライセンスの注意点',
    intro: '[AmberSight](https://ambersight.app)は、Rustで書かれたセルフホスト型のカメラ録画ソフトで、物体検出を自分のコンピューター上で実行します。非商用に限り無料で、ソースが公開されるライセンス（Source-available）で提供されています。バージョン0.13.22は2026年12月24日に公開されました。この記事は、開発者のサイト、プライバシーページ、インストールガイドと、GitHubのREADMEおよびリリースページを2026年12月25日に確認した内容に基づきます。PromptQuorumはAmberSightをインストールもテストもしていません。',
    metaDescription: 'AmberSightは非商用のみ無料で、Intel Macには内蔵AIがありません。録画ソフトの機能、導入時の制限、プライバシー、代替アプリをまとめました。',
    twitterDescription: 'AmberSightは非商用のみ無料で、Intel Macには内蔵AIがありません。録画ソフトの機能、導入時の制限、プライバシー、代替アプリをまとめました。',
    audience: 'AmberSightの費用、動作環境、ローカルAI検出とデータの扱い、そして情報源が確認していない主張を知りたい家庭ユーザーや愛好家向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AmberSight レビュー',
    targetKeywords: [
      'ambersight レビュー',
      'ambersight nvr',
      'ambersight カメラ録画',
      'ambersight ライセンス',
      'ambersight frigate 比較',
      'セルフホスト カメラ録画 ローカルai',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight（バージョン0.13.22）は、ローカルAI検出を内蔵したセルフホスト型のカメラ録画ソフトで、非商用なら無料です。** **ソースは公開されていますがオープンソースではないため、企業は権利者から別のライセンスを得る必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'AmberSightを動かすには何が必要ですか？',
        answer: '常時起動できるコンピューター（Windows、macOS、Linux、またはDocker）と、RTSPまたはONVIFのストリームを出せるカメラです。AI検出はプロセッサーまたはグラフィックスカードで動き、READMEによるとIntel Macには内蔵AIがありません。',
        bullets: [
          'インストール：Windows用setup.exe、.debと.rpmのパッケージ、セットアップコマンド付きの.tar.gz、またはDockerイメージ。',
          'Linuxパッケージ：READMEによるとDebian 13、Ubuntu 25.04、Fedora 42以降が必要。',
          '視聴アプリ：iPhone、iPad、Apple TV、Android、Android TV、Fire TV。',
          '費用：開発者によると非商用なら無料で、寄付リンクは任意です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'AmberSightをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'AmberSightとは',
        anchor: 'what-is-ambersight',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'プライバシーとネットワーク利用',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSightは、IPカメラを録画し、自分のハードウェア上のAIで人・車両・動物を検出するセルフホスト型のプログラムです。',
          },
          {
            type: 'plain-terms',
            text: '常時起動のコンピューターにサーバーを入れてカメラを追加します。開発者によると、任意の外部サービスをオンにしない限り、映像はそのサーバーに残ります。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.13.22は2026年12月24日に公開され、リポジトリは2026年11月12日の作成です。放置プロジェクトの警告は該当しません。',
          'ライセンス：PolyForm Noncommercial License 1.0.0。READMEはAmberSightをオープンソースではなくソース公開（source-available）と説明し、企業は別ライセンスを求められるとしています。',
          '対応環境：サーバーはWindows、macOS、Linux、Docker、Unraid。視聴アプリはiPhone、iPad、Apple TV、Android、Android TV、Fire TV向け。',
          'AI：プロセッサーまたはGPUで動くYOLOX物体検出を内蔵。顔認識と説明文による検索がオプションとして挙げられています。',
          '根拠：開発者のページとGitHubのファイル（2026年12月25日に確認）で、実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはAmberSightをインストールも実行も計測もしていません。検出精度、プライバシー、ローカル動作に関する記述は開発者自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AmberSightをインストールする前に',
        content: '**AmberSightは非商用に限り無料で、Intel Macには内蔵AIがありません。**',
        items: [
          'ライセンス：[README](https://github.com/HuskerMinion/AmberSight)によると、AmberSightはPolyForm Noncommercial License 1.0.0で提供され、ソース公開ですがオープンソースではありません。自宅、趣味、学習、または学校・慈善団体・公的機関での利用は可能ですが、企業での利用は不可で、企業は権利者に別ライセンスを求められるとされています。',
          'プラットフォームの制限：READMEによると、LinuxパッケージにはDebian 13、Ubuntu 25.04、Fedora 42以降が必要で、Fedoraでは追加でRPM Fusionが必要です。Intel Macは内蔵AIがないため、AIサーバーか外部の検出プログラムが必要です。',
          '初期状態は開放：READMEは、ユーザーアカウントがないとサーバーのポートに到達できる人なら誰でも全カメラを見て全設定を変更できると警告し、ネットワークで使う前にアカウントの追加とHTTPSの有効化を勧めています。',
          'カメラと顔：人物・公共の場所・隣人の撮影や顔認識の利用は、お住まいの地域で規制されている場合があります。これは法的助言ではありません。自分の敷地の外に向けてカメラを設置する前に、地域のルールを確認するか弁護士に相談してください。',
          '代替：ライセンスが異なるセルフホスト型カメラ録画ソフトとして、[Frigate](/ja/power-local-llm/frigate-review)、[Viseron](/ja/power-local-llm/viseron-review)、[ZoneMinder](/ja/power-local-llm/zoneminder-review)があります。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはAmberSightをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'AmberSightとは',
        content: [
          '**AmberSightは、Rustで書かれたカメラ録画サーバーで、WebダッシュボードとJSON APIを備えています。** READMEによると、RTSPやffmpegで読める他のストリームを取り込み、動きを検出し、連続録画のセグメントと前後のバッファ付きモーションクリップを保存し、ライブ表示、タイムライン、イベント一覧を提供します。',
          '検出はプロセッサーまたはグラフィックスカード上の内蔵YOLOXモデルで行い、顔認識と説明文による検索は任意です。コードは[HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)で公開されており、サイトは個人開発者の作品と説明し、会社名は挙げていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**AmberSightサーバーは、Windows、Debian、Ubuntu、Fedora、macOS、Linux、Dockerの各環境向けに無料でダウンロードでき、スマートフォンやテレビ向けの視聴アプリは別になっています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windows 10/11（64ビット）',
            '入手方法': 'Windowsサービス付きの[setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest)インストーラー',
          },
          {
            '項目': 'Debian、Ubuntu、Raspberry Pi OS',
            '入手方法': '[.debパッケージ](https://github.com/HuskerMinion/AmberSight/releases/latest)または開発者のパッケージリポジトリ',
          },
          {
            '項目': 'Fedora',
            '入手方法': '[.rpmパッケージ](https://github.com/HuskerMinion/AmberSight/releases/latest)。先にRPM Fusionを追加',
          },
          {
            '項目': 'macOSとその他のLinux',
            '入手方法': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest)を展開して./ambersight setupを実行',
          },
          {
            '項目': 'Docker、Unraid',
            '入手方法': 'イメージ[ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight)（:cudaと:openvinoあり）',
          },
          {
            '項目': 'iPhone、iPad、Apple TV',
            '入手方法': 'App Storeの[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370)',
          },
          {
            '項目': 'Android、Android TV',
            '入手方法': '[Google PlayのAmberSight](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            '項目': '価格',
            '入手方法': '非商用なら無料。寄付は任意',
          },
          {
            '項目': 'ウェブサイト',
            '入手方法': '[ambersight.app](https://ambersight.app)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: '確認したバージョン：0.13.22。[GitHubのリリース](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)によると2026年12月24日に公開され、確認時点でのプロジェクト最新の更新です。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**サーバーには常時起動のコンピューターが必要です。グラフィックスカードはAI検出を速めますが必須ではありません。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'サーバーOS',
            '情報源の記述': 'Windows 10/11（64ビット）、macOS、Linux、Docker',
          },
          {
            '項目': 'Linuxパッケージ',
            '情報源の記述': 'Debian 13、Ubuntu 25.04、Fedora 42以降。64ビット版Raspberry Pi OS（trixie）',
          },
          {
            '項目': 'カメラ',
            '情報源の記述': 'RTSPまたはONVIFのストリーム。ブランド別の注意点はカメラガイドに記載',
          },
          {
            '項目': 'AIハードウェア',
            '情報源の記述': 'プロセッサーまたはGPU（DirectML、CUDA、OpenVINO、WebGPU、Core ML）。Intel MacにはAIサーバーが必要',
          },
          {
            '項目': 'ffmpeg',
            '情報源の記述': 'WindowsとmacOSでは未導入なら初回に自動ダウンロード。Linuxでは必須（パッケージが導入）',
          },
          {
            '項目': 'ネットワーク',
            '情報源の記述': 'ポート8090のWebページ。リモート接続は直接で、サイトはTailscaleなどのVPNを提案',
          },
          {
            '項目': 'ディスク容量',
            '情報源の記述': '記載なし。既定では、録画はディスクの空きを使い、10 %を空けたままにする',
          },
        ],
        note: '情報源：ウェブサイト、README、リポジトリ内のインストールガイド。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発者のページまたはリポジトリに基づく内容で、テストはしていません。**',
        ],
        items: [
          '**録画。** 連続セグメントまたは前後のバッファ付きモーションクリップ、全カメラ共通のタイムライン、イベント一覧、日数またはディスク容量による保持。',
          '**AI検出。** 人・車両・動物・荷物向けのYOLOX検出を内蔵し、Tiny、Small、Largeのモデルを必要に応じてダウンロード。READMEによると、人と誤認する固定の場所を学習し、駐車中の車両は無視します。',
          '**任意のAI機能。** 顔認識と説明文による検索（CLIP）がREADMEに記載されています。開発者の精度に関する主張は確認していません。',
          '**通知と連携。** プッシュ通知、Telegram、ntfy、Pushover、メール、Webhook、Home Assistantの自動検出に対応したMQTT、Apple Home。',
          '**アクセス制御。** 閲覧者・オペレーター・管理者のロール、2段階コード、プライベート認証局によるHTTPS。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**2026年12月17日付のプライバシーページによると、映像は自分のサーバーに残り、AmberSightにはクラウドアカウントがありません。** サイトは、Androidアプリはクラウド中継なしで接続すると述べ、リモートアクセスにはTailscaleなどのVPNを勧めています。',
          '同ページは、マシンの外に出うるものを挙げています。12時間ごとのGitHubでの更新確認、モデルのダウンロード、オンにしたアラートサービス、バックアップ、設定した場合のOneDriveやGoogle Driveフォルダーへのクリップのコピーです。同ページによると、ウェブサイトはCloudflare Web Analyticsを使い、デモサーバーはIPアドレスを記録します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者自身の記述です。ソースは公開されていますが、PromptQuorumはコードもネットワーク通信も監査していません。ページには会社名、住所、国の記載がありません。人の撮影や顔認識の利用が適法かどうかは居住地によって異なります。これは法的助言ではありません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**家庭ユーザーや愛好家**で、自分のハードウェア上でAI検出が動くセルフホスト型のカメラ録画ソフトを求める人。',
          '**単一のプログラムを好む人**で、Windowsサービスやパッケージとして動き、スマートフォンやテレビ向けの視聴アプリがあるものを求める人。',
          '**学校、慈善団体、公的機関。** READMEが許可された非商用の利用者として挙げています。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**検出品質。** PromptQuorumはカメラを動かしていないため、精度、誤報、顔認識は未検証です。',
          '**プライバシーに関する記述。** クラウドなし・ローカルのみという主張は、コードやネットワーク通信と照合していません。',
          '**商用利用。** ライセンスは業務利用を認めていません。別ライセンスが提供されているかは確認していません。',
          '**開発者。** 会社、住所、国は示されておらず、リポジトリは2026年11月12日に作成されました。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Frigate](/ja/power-local-llm/frigate-review)',
            '対応': 'Linux、macOS',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'ローカル検出を備えたDocker型NVR。ローカルLLMによるイベント説明は任意',
          },
          {
            'アプリ': '[Viseron](/ja/power-local-llm/viseron-review)',
            '対応': 'Linux、Raspberry Pi',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'ローカルで物体・顔・ナンバーを検出するDocker型レコーダー',
          },
          {
            'アプリ': '[ZoneMinder](/ja/power-local-llm/zoneminder-review)',
            '対応': 'Linux',
            '価格／ライセンス': '無料 / GPL-2.0',
            '主な違い': '歴史の長いオープンソースのレコーダー。AI検出はアドオンで追加',
          },
        ],
        note: '選ぶ前に、各アプリのページで最新の価格、ライセンス、対応プラットフォームを確認してください。AmberSightとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AmberSightは業務利用でも無料ですか？',
            a: 'READMEによると、PolyForm Noncommercial License 1.0.0は企業での利用を認めておらず、企業は権利者に別ライセンスを求められます。サイトは家庭利用なら無料としています。',
          },
          {
            q: 'AmberSightにクラウドアカウントは必要ですか？',
            a: 'サイトによると、登録するクラウドアカウントはなく、サーバーは自分のコンピューターで動きます。プッシュ通知や外部バックアップなどの任意サービスには外部事業者が関わります。',
          },
          {
            q: 'AmberSightにGPUは必要ですか？',
            a: 'サイトによると、グラフィックスカードはAIを速めますが必須ではありません。READMEはプロセッサーまたはGPUでの検出を挙げ、Intel Macには内蔵AIがないとしています。',
          },
          {
            q: 'AmberSightは誰が作っていますか？',
            a: 'サイトは個人開発者の作品と説明し、会社名は挙げていません。コードはGitHubアカウントHuskerMinionの下にあります。',
          },
          {
            q: 'AmberSightの最新バージョンは何ですか？',
            a: 'GitHubの最新リリースは[v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)で、2026年12月24日に公開されました。2026年12月25日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'AmberSightは、ローカルAI検出を内蔵したセルフホスト型のカメラ録画ソフトで、家庭などの非商用なら無料です。Windows、macOS、Linuxでサービスとして導入でき、スマートフォンやテレビ向けの視聴アプリもあり、更新も頻繁です。一方で、ライセンスは業務利用を認めず、Intel Macには内蔵AIがなく、Linuxパッケージは新しいディストリビューションを要し、READMEによると新規インストールはユーザーアカウントを追加するまで開放状態で、開発者は名前を明かしておらず、検出とプライバシーに関する記述はすべて開発者自身のものです。これらの制限を受け入れられる家庭ユーザーに向いています。別の選択肢は[Frigate](/ja/power-local-llm/frigate-review)や[Viseron](/ja/power-local-llm/viseron-review)と比較できます。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[AmberSightのウェブサイト](https://ambersight.app) — 製品説明、対応環境、価格。2026年12月25日に確認。',
          '[AmberSightのプライバシーページ](https://ambersight.app/privacy/) — データの扱い。2026年12月17日付。',
          '[GitHubのAmberSight](https://github.com/HuskerMinion/AmberSight) — README、インストールガイド、PolyForm Noncommercialライセンス、[v0.13.22リリース](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Frigate](/ja/power-local-llm/frigate-review) — ローカル物体検出を備えたセルフホスト型カメラ録画ソフト。',
          '[Viseron](/ja/power-local-llm/viseron-review) — ローカルで顔とナンバーを検出するセルフホスト型カメラ録画ソフト。',
          '[ZoneMinder](/ja/power-local-llm/zoneminder-review) — Linux向けのオープンソースのカメラ録画ソフト。',
          '[OpenNVR](/ja/power-local-llm/opennvr-review) — 追加AIアプリを備えたセルフホスト型カメラ録画ソフト。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight 仅限非商业免费，Intel Mac 无内置 AI',
    seoTitle: 'AmberSight 安装前：非商业许可与使用限制',
    intro: '[AmberSight](https://ambersight.app) 是一款用 Rust 编写的自托管摄像头录像软件，在你自己的电脑上运行目标检测；非商业使用免费，采用源码可见（source-available）许可。0.13.22 版于 2026 年 12 月 24 日发布。本文依据开发者网站、隐私页面和安装指南，以及 GitHub 上的 README 和发布页面，查阅日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 AmberSight。',
    metaDescription: 'AmberSight 仅限非商业免费，Intel Mac 没有内置 AI。介绍这款摄像头录像软件的功能、安装限制、隐私说明与替代方案，基于开发者公开资料整理。',
    twitterDescription: 'AmberSight 仅限非商业免费，Intel Mac 没有内置 AI。介绍这款摄像头录像软件的功能、安装限制、隐私说明与替代方案，基于开发者公开资料整理。',
    audience: '想了解 AmberSight 费用、运行环境、本地 AI 检测与数据处理方式，以及哪些说法来源未能证实的家庭用户和爱好者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AmberSight 点评',
    targetKeywords: [
      'ambersight 点评',
      'ambersight nvr',
      'ambersight 摄像头录像',
      'ambersight 许可证',
      'ambersight 对比 frigate',
      '自托管摄像头录像 本地ai',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight（0.13.22 版）是一款内置本地 AI 检测的自托管摄像头录像软件，非商业使用免费。** **它是源码可见而非开源，企业需要向版权方另行申请许可。**',
    quickAnswerTop: {
      zh: {
        question: '运行 AmberSight 需要什么？',
        answer: '一台能持续开机的电脑（Windows、macOS、Linux 或 Docker），以及提供 RTSP 或 ONVIF 视频流的摄像头。AI 检测在处理器或显卡上运行；据 README，Intel Mac 没有内置 AI。',
        bullets: [
          '安装：Windows 的 setup.exe、.deb 和 .rpm 软件包、带安装命令的 .tar.gz，或 Docker 镜像。',
          'Linux 软件包：据 README，需要 Debian 13、Ubuntu 25.04 或 Fedora 42 及更新版本。',
          '观看应用：iPhone、iPad、Apple TV、Android、Android TV 和 Fire TV。',
          '费用：据开发者称非商业使用免费，捐赠链接为可选。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 AmberSight 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'AmberSight 是什么？',
        anchor: 'what-is-ambersight',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '隐私与网络使用',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight 是一个自托管程序，录制你的 IP 摄像头，并用你自己硬件上的 AI 标记人、车辆和动物。',
          },
          {
            type: 'plain-terms',
            text: '你把服务器装在一台持续开机的电脑上并添加摄像头；据开发者称，除非你开启可选的外部服务，视频会留在这台服务器上。',
          },
        ],
        items: [
          '维护：0.13.22 版于 2026 年 12 月 24 日发布，仓库创建于 2026 年 11 月 12 日，因此不适用项目停更警告。',
          '许可：PolyForm Noncommercial License 1.0.0。README 称 AmberSight 是源码可见而非开源，并说企业可以申请另行许可。',
          '平台：服务器支持 Windows、macOS、Linux、Docker 和 Unraid；观看应用覆盖 iPhone、iPad、Apple TV、Android、Android TV 和 Fire TV。',
          'AI：内置在处理器或 GPU 上运行的 YOLOX 目标检测；人脸识别和按描述搜索被列为可选功能。',
          '依据：开发者页面和 GitHub 文件，查阅于 2026 年 12 月 25 日，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 AmberSight。关于检测准确度、隐私和本地运行的说法均出自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 AmberSight 之前',
        content: '**AmberSight 仅限非商业使用免费，Intel Mac 没有内置 AI。**',
        items: [
          '许可：据 [README](https://github.com/HuskerMinion/AmberSight)，AmberSight 采用 PolyForm Noncommercial License 1.0.0，源码可见但不是开源。可在家中、出于爱好、学习，或在学校、慈善机构、公共机构使用，但不能用于企业；企业可向版权方申请另行许可。',
          '平台限制：据 README，Linux 软件包需要 Debian 13、Ubuntu 25.04、Fedora 42 或更新版本，Fedora 还需先添加 RPM Fusion；Intel Mac 没有内置 AI，需要 AI 服务器或外部检测程序。',
          '默认开放：README 警告，没有用户账号时，任何能访问服务器端口的人都可以查看所有摄像头并更改所有设置；建议在联网使用前添加用户账号并开启 HTTPS。',
          '摄像头与人脸：拍摄人员、公共场所或邻居，以及使用人脸识别，在你所在地可能受到监管。这不是法律建议；把摄像头对准自家范围之外前，请了解当地规定或咨询律师。',
          '替代方案：[Frigate](/zh/power-local-llm/frigate-review)、[Viseron](/zh/power-local-llm/viseron-review) 或 [ZoneMinder](/zh/power-local-llm/zoneminder-review)，同为自托管摄像头录像软件，许可不同。',
        ],
        note: '查阅于 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 AmberSight。',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'AmberSight 是什么？',
        content: [
          '**AmberSight 是一个用 Rust 编写的摄像头录像服务器，提供网页仪表盘和 JSON API。** 据 README，它接收 RTSP 和其他 ffmpeg 可读取的视频流，检测运动，录制连续片段和带前后缓冲的运动剪辑，并提供实时画面、时间线和事件列表。',
          '检测使用处理器或显卡上的内置 YOLOX 模型，人脸识别和按描述搜索为可选。代码发布在 [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)；网站称其由一位开发者制作，未提及任何公司。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**AmberSight 服务器可免费下载，支持 Windows、Debian、Ubuntu、Fedora、macOS、Linux 和 Docker，手机和电视的观看应用另行提供。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Windows 10/11（64 位）',
            '获取方式': '带 Windows 服务的 [setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) 安装程序',
          },
          {
            '选项': 'Debian、Ubuntu、Raspberry Pi OS',
            '获取方式': '[.deb 软件包](https://github.com/HuskerMinion/AmberSight/releases/latest)或开发者的软件源',
          },
          {
            '选项': 'Fedora',
            '获取方式': '[.rpm 软件包](https://github.com/HuskerMinion/AmberSight/releases/latest)；先添加 RPM Fusion',
          },
          {
            '选项': 'macOS 和其他 Linux',
            '获取方式': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest)，然后运行 ./ambersight setup',
          },
          {
            '选项': 'Docker、Unraid',
            '获取方式': '镜像 [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight)，含 :cuda 和 :openvino 版本',
          },
          {
            '选项': 'iPhone、iPad、Apple TV',
            '获取方式': 'App Store 上的 [AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370)',
          },
          {
            '选项': 'Android、Android TV',
            '获取方式': '[Google Play 上的 AmberSight](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            '选项': '价格',
            '获取方式': '非商业使用免费；捐赠可选',
          },
          {
            '选项': '网站',
            '获取方式': '[ambersight.app](https://ambersight.app)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: '查阅的版本：0.13.22，据 [GitHub 发布页](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)于 2026 年 12 月 24 日发布，是核查时项目的最新更新。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**服务器需要一台持续开机的电脑；显卡可加快 AI 检测，但不是必需。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '服务器系统',
            '来源的说法': 'Windows 10/11（64 位）、macOS、Linux、Docker',
          },
          {
            '项目': 'Linux 软件包',
            '来源的说法': 'Debian 13、Ubuntu 25.04、Fedora 42 或更新；64 位 Raspberry Pi OS（trixie）',
          },
          {
            '项目': '摄像头',
            '来源的说法': 'RTSP 或 ONVIF 视频流；各品牌说明见摄像头指南',
          },
          {
            '项目': 'AI 硬件',
            '来源的说法': '处理器或 GPU（DirectML、CUDA、OpenVINO、WebGPU 或 Core ML）；Intel Mac 需要 AI 服务器',
          },
          {
            '项目': 'ffmpeg',
            '来源的说法': 'Windows 和 macOS 缺失时首次自动下载；Linux 必需（软件包会安装）',
          },
          {
            '项目': '网络',
            '来源的说法': '8090 端口的网页；远程访问为直连，网站建议使用 Tailscale 等 VPN',
          },
          {
            '项目': '磁盘空间',
            '来源的说法': '未说明；默认录像使用磁盘可让出的空间，并保留 10% 空闲',
          },
        ],
        note: '来源：网站、README 以及仓库中的安装指南。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自开发者页面或代码仓库，均未经测试。**',
        ],
        items: [
          '**录像。** 连续片段或带前后缓冲的运动剪辑、跨摄像头的统一时间线、事件列表，以及按天数或磁盘空间保留。',
          '**AI 检测。** 内置 YOLOX 检测，可识别人、车辆、动物和包裹，Tiny、Small 或 Large 模型按需下载；据 README，它会学习被误认为人的固定位置，并忽略停放的车辆。',
          '**可选 AI 功能。** README 列出了人脸识别和按描述搜索（CLIP）；开发者关于准确度的说法未经核实。',
          '**告警与集成。** 推送、Telegram、ntfy、Pushover、电子邮件、Webhook、支持 Home Assistant 自动发现的 MQTT，以及 Apple Home。',
          '**访问控制。** 观看者、操作员和管理员角色、两步验证码，以及使用私有证书颁发机构的 HTTPS。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**2026 年 12 月 17 日的隐私页面称，视频留在你自己的服务器上，AmberSight 没有云账号。** 网站称其 Android 应用无需云中继即可连接，并建议用 Tailscale 等 VPN 做远程访问。',
          '该页面列出了可能离开本机的内容：每 12 小时一次的 GitHub 更新检查、模型下载、你开启的告警服务、备份，以及在你设置后复制到 OneDrive 或 Google Drive 文件夹的剪辑。同一页面称，网站使用 Cloudflare Web Analytics，演示服务器会记录 IP 地址。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发者的说法。源代码是公开的，但 PromptQuorum 未审计代码或网络流量。页面未提及公司、地址或国家。拍摄人员或使用人脸识别是否合法取决于你所在地；这不是法律建议。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**家庭用户和爱好者**，想要在自己硬件上运行 AI 检测的自托管摄像头录像软件。',
          '**偏好单一程序的人**，希望它作为 Windows 服务或 Linux 软件包运行，并有手机和电视观看应用。',
          '**学校、慈善机构和公共机构**，README 将其列为允许的非商业使用者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**检测质量。** PromptQuorum 没有运行任何摄像头，因此准确度、误报和人脸识别均未验证。',
          '**隐私说法。** 无云和纯本地运行的说法未与代码或网络流量核对。',
          '**商业使用。** 许可不允许企业使用；PromptQuorum 未核实是否提供另行许可。',
          '**开发者。** 未提及公司、地址或国家，仓库创建于 2026 年 11 月 12 日。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Frigate](/zh/power-local-llm/frigate-review)',
            '平台': 'Linux、macOS',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于 Docker 的 NVR，本地检测，可选本地大模型生成事件描述',
          },
          {
            '应用': '[Viseron](/zh/power-local-llm/viseron-review)',
            '平台': 'Linux、Raspberry Pi',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于 Docker 的录像软件，本地检测物体、人脸和车牌',
          },
          {
            '应用': '[ZoneMinder](/zh/power-local-llm/zoneminder-review)',
            '平台': 'Linux',
            '价格 / 许可证': '免费 / GPL-2.0',
            '主要区别': '历史悠久的开源录像软件；AI 检测通过附加组件实现',
          },
        ],
        note: '选择前请在各应用自己的页面核对最新价格、许可和平台；这些应用均未与 AmberSight 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'AmberSight 商业使用免费吗？',
            a: '据 README，PolyForm Noncommercial License 1.0.0 不允许在企业中使用，企业可向版权方申请另行许可。网站称其对家庭使用免费。',
          },
          {
            q: 'AmberSight 需要云账号吗？',
            a: '据网站，无需注册云账号；服务器运行在你自己的电脑上。推送告警或异地备份等可选服务会涉及外部提供商。',
          },
          {
            q: '使用 AmberSight 需要 GPU 吗？',
            a: '据网站，显卡可加快 AI，但不是必需。README 列出了在处理器或 GPU 上检测，并说 Intel Mac 没有内置 AI。',
          },
          {
            q: '谁制作了 AmberSight？',
            a: '网站称其由一位开发者制作，未提及公司；代码位于 GitHub 账号 HuskerMinion 下。',
          },
          {
            q: 'AmberSight 的最新版本是什么？',
            a: 'GitHub 上的最新发布是 [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)，于 2026 年 12 月 24 日发布。核查于 2026 年 12 月 25 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'AmberSight 是一款内置本地 AI 检测的自托管摄像头录像软件，家庭和其他非商业使用免费，可在 Windows、macOS 和 Linux 上作为服务安装，并有手机和电视观看应用，更新也很频繁。另一方面，许可排除了企业使用，Intel Mac 没有内置 AI，Linux 软件包需要较新的发行版，据 README，全新安装在添加用户账号前处于开放状态，开发者没有具名，关于检测和隐私的说法全部出自开发者本人。它适合能接受这些限制的家庭用户；想换条路的读者可以对比 [Frigate](/zh/power-local-llm/frigate-review) 或 [Viseron](/zh/power-local-llm/viseron-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[AmberSight 网站](https://ambersight.app) — 产品说明、平台和价格，核查于 2026 年 12 月 25 日。',
          '[AmberSight 隐私页面](https://ambersight.app/privacy/) — 数据处理，页面日期为 2026 年 12 月 17 日。',
          '[GitHub 上的 AmberSight](https://github.com/HuskerMinion/AmberSight) — README、安装指南、PolyForm Noncommercial 许可以及 [v0.13.22 发布](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Frigate](/zh/power-local-llm/frigate-review) — 具备本地目标检测的自托管摄像头录像软件。',
          '[Viseron](/zh/power-local-llm/viseron-review) — 具备本地人脸和车牌检测的自托管摄像头录像软件。',
          '[ZoneMinder](/zh/power-local-llm/zoneminder-review) — 面向 Linux 的开源摄像头录像软件。',
          '[OpenNVR](/zh/power-local-llm/opennvr-review) — 带附加 AI 应用的自托管摄像头录像软件。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight مجاني للاستخدام غير التجاري فقط، وأجهزة Mac بمعالج Intel بلا ذكاء اصطناعي مدمج',
    seoTitle: 'قبل تثبيت AmberSight: الترخيص غير التجاري وحدود التشغيل',
    intro: '[AmberSight](https://ambersight.app) مسجّل كاميرات تستضيفه بنفسك، مكتوب بلغة Rust، ينفّذ كشف الأجسام على حاسوبك الخاص؛ وهو مجاني للاستخدام غير التجاري بترخيص يتيح الاطلاع على الشيفرة (source-available). صدر الإصدار 0.13.22 في 24 ديسمبر 2026. تستند هذه المراجعة إلى موقع المطوّر وصفحة الخصوصية ودليل التثبيت، وإلى ملف README وصفحة الإصدار على GitHub، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت AmberSight أو اختباره.',
    metaDescription: 'AmberSight مجاني للاستخدام غير التجاري فقط، وأجهزة Mac بمعالج Intel بلا ذكاء اصطناعي مدمج. ما يفعله المسجّل وحدود التثبيت والخصوصية والبدائل.',
    twitterDescription: 'AmberSight مجاني للاستخدام غير التجاري فقط، وأجهزة Mac بمعالج Intel بلا ذكاء اصطناعي مدمج. ما يفعله المسجّل وحدود التثبيت والخصوصية والبدائل.',
    audience: 'المستخدمون المنزليون وهواة التقنية الذين يريدون معرفة تكلفة AmberSight وما يعمل عليه وكيف يعمل كشفه بالذكاء الاصطناعي المحلي وتعامله مع البيانات، وما تتركه المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة AmberSight',
    targetKeywords: [
      'مراجعة ambersight',
      'ambersight nvr',
      'ambersight مسجل كاميرات',
      'ترخيص ambersight',
      'ambersight مقابل frigate',
      'مسجل كاميرات مستضاف ذاتيا ذكاء اصطناعي محلي',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight (الإصدار 0.13.22) مسجّل كاميرات تستضيفه بنفسك مع كشف بالذكاء الاصطناعي المحلي مدمج، ومجاني للاستخدام غير التجاري.** **شيفرته متاحة للاطلاع لكنها ليست مفتوحة المصدر، لذا تحتاج الشركات إلى ترخيص منفصل من صاحب الحقوق.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل AmberSight؟',
        answer: 'حاسوبًا يبقى قيد التشغيل بنظام Windows أو macOS أو Linux أو Docker، وكاميرات توفّر بثّ RTSP أو ONVIF. يعمل كشف الذكاء الاصطناعي على المعالج أو بطاقة الرسوميات؛ وبحسب README لا تتضمن أجهزة Mac بمعالج Intel ذكاءً اصطناعيًا مدمجًا.',
        bullets: [
          'التثبيت: ملف setup.exe لنظام Windows أو حزم .deb و.rpm أو ملف .tar.gz مع أمر إعداد أو صورة Docker.',
          'حزم Linux: بحسب README تلزم Debian 13 أو Ubuntu 25.04 أو Fedora 42 أو أحدث.',
          'تطبيقات المشاهدة: iPhone وiPad وApple TV وAndroid وAndroid TV وFire TV.',
          'التكلفة: مجاني للاستخدام غير التجاري بحسب المطوّر؛ رابط التبرع اختياري.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت AmberSight',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو AmberSight؟',
        anchor: 'what-is-ambersight',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'الخصوصية واستخدام الشبكة',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight برنامج تستضيفه بنفسك يسجّل كاميرات IP لديك ويستخدم ذكاءً اصطناعيًا على عتادك الخاص لرصد الأشخاص والمركبات والحيوانات.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت الخادم على حاسوب يبقى قيد التشغيل وتضيف كاميراتك، وبحسب المطوّر يبقى الفيديو على هذا الخادم ما لم تفعّل خدمة خارجية اختيارية.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.13.22 في 24 ديسمبر 2026 وأُنشئ المستودع في 12 نوفمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: PolyForm Noncommercial License 1.0.0. يصف README البرنامج بأنه متاح المصدر وليس مفتوح المصدر، ويقول إن بإمكان الشركات طلب ترخيص منفصل.',
          'المنصات: الخادم على Windows وmacOS وLinux وDocker وUnraid؛ وتطبيقات المشاهدة لـ iPhone وiPad وApple TV وAndroid وAndroid TV وFire TV.',
          'الذكاء الاصطناعي: كشف أجسام YOLOX مدمج يعمل على المعالج أو وحدة الرسوميات؛ ويُذكر التعرّف على الوجوه والبحث بالوصف خيارين اختياريين.',
          'الأساس: صفحات المطوّر وملفات GitHub، اطّلعنا عليها في 25 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تقم PromptQuorum بتثبيت AmberSight أو تشغيله أو قياسه. العبارات المتعلقة بدقة الكشف والخصوصية والتشغيل المحلي هي من المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت AmberSight',
        content: '**AmberSight مجاني للاستخدام غير التجاري فقط، وأجهزة Mac بمعالج Intel بلا ذكاء اصطناعي مدمج.**',
        items: [
          'الترخيص: بحسب [README](https://github.com/HuskerMinion/AmberSight) يعمل AmberSight بترخيص PolyForm Noncommercial License 1.0.0 وهو متاح المصدر وليس مفتوح المصدر. يمكن استخدامه في المنزل أو كهواية أو للدراسة أو في مدرسة أو جمعية خيرية أو جهة عامة، لكن لا يجوز استخدامه في شركة؛ ويمكن للشركة أن تطلب من صاحب الحقوق ترخيصًا منفصلًا.',
          'حدود المنصات: بحسب README تتطلب حزم Linux نظام Debian 13 أو Ubuntu 25.04 أو Fedora 42 أو أحدث، ويحتاج Fedora أيضًا إلى RPM Fusion، وتحتاج أجهزة Mac بمعالج Intel إلى خادم ذكاء اصطناعي أو كاشف خارجي لأنها بلا ذكاء اصطناعي مدمج.',
          'مفتوح افتراضيًا: يحذّر README من أنه عند غياب حساب مستخدم يستطيع كل من يصل إلى منفذ الخادم مشاهدة جميع الكاميرات وتغيير جميع الإعدادات؛ وينصح بإضافة حساب وتفعيل HTTPS قبل الاستخدام على شبكة.',
          'الكاميرات والوجوه: قد يكون تصوير الأشخاص أو الأماكن العامة أو الجيران، واستخدام التعرّف على الوجوه، خاضعًا لتنظيم في بلدك. هذه ليست استشارة قانونية؛ تحقّق من القواعد المحلية أو استشر محاميًا قبل توجيه كاميرا خارج حدود ملكيتك.',
          'البدائل: [Frigate](/ar/power-local-llm/frigate-review) أو [Viseron](/ar/power-local-llm/viseron-review) أو [ZoneMinder](/ar/power-local-llm/zoneminder-review) كمسجّل كاميرات تستضيفه بنفسك بترخيص مختلف.',
        ],
        note: 'اطّلعنا عليه في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت AmberSight أو اختباره.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'ما هو AmberSight؟',
        content: [
          '**AmberSight خادم لتسجيل الكاميرات مكتوب بلغة Rust، يوفّر لوحة ويب وواجهة JSON.** بحسب README يستقبل بثّ RTSP وأي بثّ يقرؤه ffmpeg، ويكشف الحركة، ويسجّل مقاطع متواصلة ومقاطع حركة بما قبل الحدث وبعده، ويعرض البث المباشر والجدول الزمني وقائمة الأحداث.',
          'يعتمد الكشف على نموذج YOLOX مدمج يعمل على المعالج أو بطاقة الرسوميات، مع تعرّف اختياري على الوجوه وبحث بالوصف. الشيفرة منشورة في [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)؛ ويصفه الموقع بأنه من صنع مطوّر واحد ولا يذكر شركة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**خادم AmberSight متاح للتنزيل مجانًا لأنظمة Windows وDebian وUbuntu وFedora وmacOS وLinux وDocker، مع تطبيقات مشاهدة منفصلة للهواتف والتلفزيونات.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows 10/11، 64 بت',
            'طريقة الحصول عليه': 'مثبّت [setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) مع خدمة Windows',
          },
          {
            'الخيار': 'Debian وUbuntu وRaspberry Pi OS',
            'طريقة الحصول عليه': '[حزمة .deb](https://github.com/HuskerMinion/AmberSight/releases/latest) أو مستودع حزم المطوّر',
          },
          {
            'الخيار': 'Fedora',
            'طريقة الحصول عليه': '[حزمة .rpm](https://github.com/HuskerMinion/AmberSight/releases/latest)؛ أضف RPM Fusion أولًا',
          },
          {
            'الخيار': 'macOS وأنظمة Linux الأخرى',
            'طريقة الحصول عليه': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest) ثم الأمر ./ambersight setup',
          },
          {
            'الخيار': 'Docker وUnraid',
            'طريقة الحصول عليه': 'صورة [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight) مع إصدارَي :cuda و:openvino',
          },
          {
            'الخيار': 'iPhone وiPad وApple TV',
            'طريقة الحصول عليه': '[AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370) على App Store',
          },
          {
            'الخيار': 'Android وAndroid TV',
            'طريقة الحصول عليه': '[AmberSight على Google Play](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني للاستخدام غير التجاري؛ التبرع اختياري',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[ambersight.app](https://ambersight.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: 'الإصدار الذي راجعناه: 0.13.22، صدر في 24 ديسمبر 2026 بحسب [إصدار GitHub](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)، وهو آخر تحديث للمشروع وقت التحقق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج الخادم إلى حاسوب يبقى قيد التشغيل؛ وبطاقة الرسوميات تسرّع كشف الذكاء الاصطناعي لكنها ليست إلزامية.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام الخادم',
            'ما تقوله المصادر': 'Windows 10/11 (64 بت) وmacOS وLinux وDocker',
          },
          {
            'البند': 'حزم Linux',
            'ما تقوله المصادر': 'Debian 13 وUbuntu 25.04 وFedora 42 أو أحدث؛ وRaspberry Pi OS بـ 64 بت (trixie)',
          },
          {
            'البند': 'الكاميرات',
            'ما تقوله المصادر': 'بثّ RTSP أو ONVIF؛ وملاحظات كل علامة في دليل الكاميرات',
          },
          {
            'البند': 'عتاد الذكاء الاصطناعي',
            'ما تقوله المصادر': 'المعالج أو وحدة الرسوميات (DirectML أو CUDA أو OpenVINO أو WebGPU أو Core ML)؛ وتحتاج أجهزة Mac بمعالج Intel إلى خادم ذكاء اصطناعي',
          },
          {
            'البند': 'ffmpeg',
            'ما تقوله المصادر': 'يُنزَّل مرة واحدة على Windows وmacOS إن لم يوجد؛ وهو لازم على Linux (تثبّته الحزم)',
          },
          {
            'البند': 'الشبكة',
            'ما تقوله المصادر': 'صفحة ويب على المنفذ 8090؛ والوصول عن بُعد مباشر ويقترح الموقع شبكة VPN مثل Tailscale',
          },
          {
            'البند': 'مساحة القرص',
            'ما تقوله المصادر': 'غير مذكورة؛ افتراضيًا تستخدم التسجيلات ما يستطيع القرص التخلي عنه وتترك 10% فارغة',
          },
        ],
        note: 'المصادر: الموقع وREADME ودليل التثبيت في المستودع.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من صفحات المطوّر أو المستودع؛ ولم يُختبر منه شيء.**',
        ],
        items: [
          '**التسجيل.** مقاطع متواصلة أو مقاطع حركة بما قبل الحدث وبعده، وجدول زمني موحّد للكاميرات، وقائمة أحداث، والاحتفاظ بحسب الأيام أو مساحة القرص.',
          '**كشف الذكاء الاصطناعي.** كشف YOLOX مدمج للأشخاص والمركبات والحيوانات والطرود، مع نموذج Tiny أو Small أو Large يُنزَّل عند الطلب؛ وبحسب README يتعلّم المواضع الثابتة التي يخلط بينها وبين شخص ويتجاهل المركبات المتوقفة.',
          '**ميزات ذكاء اصطناعي اختيارية.** يذكر README التعرّف على الوجوه والبحث بالوصف (CLIP)؛ ولم نتحقق من ادعاءات الدقة لدى المطوّر.',
          '**التنبيهات والتكامل.** إشعارات فورية وTelegram وntfy وPushover والبريد وWebhook وMQTT مع اكتشاف Home Assistant وApple Home.',
          '**التحكم بالوصول.** أدوار المشاهد والمشغّل والمسؤول، ورموز التحقق بخطوتين، وHTTPS بسلطة شهادات خاصة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول صفحة الخصوصية، المؤرخة في 17 ديسمبر 2026، إن الفيديو يبقى على خادمك الخاص وإن AmberSight لا يتطلب حسابًا سحابيًا.** ويذكر الموقع أن تطبيق Android يتصل بلا وسيط سحابي، ويقترح شبكة VPN مثل Tailscale للوصول عن بُعد.',
          'تسرد الصفحة ما قد يغادر الجهاز: فحص تحديثات من GitHub كل 12 ساعة، وتنزيلات النماذج، وخدمات التنبيه التي تفعّلها، والنسخ الاحتياطية، ونسخ المقاطع إلى مجلدات OneDrive أو Google Drive إذا أعددتها. ويستخدم الموقع Cloudflare Web Analytics، ويسجّل خادم العرض التجريبي عناوين IP، بحسب الصفحة نفسها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات المطوّر. الشيفرة المصدرية عامة، لكن PromptQuorum لم تدقق الشيفرة ولا حركة الشبكة. لا تذكر الصفحة شركة ولا عنوانًا ولا بلدًا. وكون تصوير الأشخاص أو استخدام التعرّف على الوجوه قانونيًا يتوقف على مكان إقامتك؛ وهذه ليست استشارة قانونية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المستخدمون المنزليون والهواة** الذين يريدون مسجّل كاميرات تستضيفه بنفسك مع كشف بالذكاء الاصطناعي على عتادهم الخاص.',
          '**من يفضّلون برنامجًا واحدًا** يعمل كخدمة Windows أو حزمة Linux وله تطبيقات مشاهدة للهاتف والتلفزيون.',
          '**المدارس والجمعيات الخيرية والجهات العامة،** التي يذكرها README ضمن المستخدمين غير التجاريين المسموح لهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الكشف.** لم تشغّل PromptQuorum أي كاميرا، لذا لم تُختبر الدقة ولا التنبيهات الخاطئة ولا التعرّف على الوجوه.',
          '**عبارات الخصوصية.** لم تُقارن عبارات غياب السحابة والتشغيل المحلي فقط بالشيفرة أو بحركة الشبكة.',
          '**الاستخدام التجاري.** يستثني الترخيص الاستخدام في الشركات؛ ولم تتحقق PromptQuorum من توفّر ترخيص منفصل.',
          '**المطوّر.** لا تُذكر شركة ولا عنوان ولا بلد، وأُنشئ المستودع في 12 نوفمبر 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': '[Frigate](/ar/power-local-llm/frigate-review)',
            'المنصات': 'Linux وmacOS',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'مسجّل NVR عبر Docker بكشف محلي ووصف اختياري للأحداث بنموذج LLM محلي',
          },
          {
            'التطبيق': '[Viseron](/ar/power-local-llm/viseron-review)',
            'المنصات': 'Linux وRaspberry Pi',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'مسجّل عبر Docker بكشف محلي للأجسام والوجوه واللوحات',
          },
          {
            'التطبيق': '[ZoneMinder](/ar/power-local-llm/zoneminder-review)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / GPL-2.0',
            'الفرق الأبرز': 'مسجّل مفتوح المصدر عريق؛ ويأتي كشف الذكاء الاصطناعي من إضافة',
          },
        ],
        note: 'قارن السعر والترخيص والمنصات في صفحة كل تطبيق قبل الاختيار؛ لم يُختبر أي منها مقابل AmberSight.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل AmberSight مجاني للاستخدام في الأعمال؟',
            a: 'بحسب README لا يسمح ترخيص PolyForm Noncommercial License 1.0.0 بالاستخدام في شركة، ويمكن للشركة أن تطلب من صاحب الحقوق ترخيصًا منفصلًا. ويصفه الموقع بأنه مجاني للاستخدام المنزلي.',
          },
          {
            q: 'هل يحتاج AmberSight إلى حساب سحابي؟',
            a: 'بحسب الموقع لا يوجد حساب سحابي للتسجيل فيه؛ ويعمل الخادم على حاسوبك الخاص. أما الخدمات الاختيارية مثل تنبيهات الدفع أو النسخ الاحتياطي الخارجي فتشمل مزوّدين خارجيين.',
          },
          {
            q: 'هل أحتاج إلى وحدة رسوميات لتشغيل AmberSight؟',
            a: 'بحسب الموقع تسرّع بطاقة الرسوميات الذكاء الاصطناعي لكنها ليست إلزامية. ويذكر README الكشف على المعالج أو وحدة الرسوميات، ويقول إن أجهزة Mac بمعالج Intel بلا ذكاء اصطناعي مدمج.',
          },
          {
            q: 'من يصنع AmberSight؟',
            a: 'يصفه الموقع بأنه من صنع مطوّر واحد ولا يذكر شركة؛ والشيفرة منشورة تحت حساب GitHub باسم HuskerMinion.',
          },
          {
            q: 'ما أحدث إصدار من AmberSight؟',
            a: 'أحدث إصدار على GitHub هو [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)، صدر في 24 ديسمبر 2026. تم التحقق في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'AmberSight مسجّل كاميرات تستضيفه بنفسك مع كشف بالذكاء الاصطناعي المحلي مدمج، ومجاني للاستخدام المنزلي وغيره من الاستخدامات غير التجارية، ويُثبَّت كخدمة على Windows وmacOS وLinux وله تطبيقات مشاهدة للهواتف والتلفزيونات، ويُحدَّث كثيرًا. في المقابل يستثني الترخيص الاستخدام في الشركات، وأجهزة Mac بمعالج Intel بلا ذكاء اصطناعي مدمج، وحزم Linux تتطلب توزيعات حديثة، وبحسب README يبقى التثبيت الجديد مفتوحًا حتى تضيف حساب مستخدم، والمطوّر غير مسمّى، وكل عبارة عن الكشف والخصوصية هي منه هو. يناسب المستخدمين المنزليين الذين يقبلون هذه الحدود؛ ومن يريد طريقًا آخر يمكنه مقارنة [Frigate](/ar/power-local-llm/frigate-review) أو [Viseron](/ar/power-local-llm/viseron-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع AmberSight](https://ambersight.app) — وصف المنتج والمنصات والسعر، تم التحقق منها في 25 ديسمبر 2026.',
          '[صفحة خصوصية AmberSight](https://ambersight.app/privacy/) — معالجة البيانات، مؤرخة في 17 ديسمبر 2026.',
          '[AmberSight على GitHub](https://github.com/HuskerMinion/AmberSight) — README ودليل التثبيت وترخيص PolyForm Noncommercial و[إصدار v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Frigate](/ar/power-local-llm/frigate-review) — مسجّل كاميرات تستضيفه بنفسك مع كشف محلي للأجسام.',
          '[Viseron](/ar/power-local-llm/viseron-review) — مسجّل كاميرات تستضيفه بنفسك مع كشف محلي للوجوه واللوحات.',
          '[ZoneMinder](/ar/power-local-llm/zoneminder-review) — مسجّل كاميرات مفتوح المصدر لنظام Linux.',
          '[OpenNVR](/ar/power-local-llm/opennvr-review) — مسجّل كاميرات تستضيفه بنفسك مع تطبيقات ذكاء اصطناعي إضافية.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'AmberSight는 비상업 용도만 무료, Intel Mac은 내장 AI 없음',
    seoTitle: 'AmberSight 설치 전: 비상업 라이선스 확인',
    intro: '[AmberSight](https://ambersight.app)는 Rust로 작성된 자체 호스팅 카메라 녹화 프로그램으로, 객체 감지를 내 컴퓨터에서 실행합니다. 비상업 용도에 한해 무료이며 소스가 공개되는 라이선스(Source-available)로 제공됩니다. 버전 0.13.22는 2026년 12월 24일에 공개되었습니다. 이 글은 개발자의 사이트, 개인정보 페이지, 설치 가이드와 GitHub의 README, 릴리스 페이지를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 AmberSight를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'AmberSight는 비상업 용도만 무료이고 Intel Mac에는 내장 AI가 없습니다. 카메라 녹화 프로그램의 기능, 설치 제한, 개인정보 처리, 대안을 정리했습니다.',
    twitterDescription: 'AmberSight는 비상업 용도만 무료이고 Intel Mac에는 내장 AI가 없습니다. 카메라 녹화 프로그램의 기능, 설치 제한, 개인정보 처리, 대안을 정리했습니다.',
    audience: 'AmberSight의 비용, 구동 환경, 로컬 AI 감지와 데이터 처리 방식, 그리고 출처가 확인하지 못한 주장을 알고 싶은 가정 사용자와 애호가를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AmberSight 리뷰',
    targetKeywords: [
      'ambersight 리뷰',
      'ambersight nvr',
      'ambersight 카메라 녹화',
      'ambersight 라이선스',
      'ambersight frigate 비교',
      '자체 호스팅 카메라 녹화 로컬 ai',
      'ambersight docker',
    ],
    current_hardware_mentioned: [
      'Windows, macOS or Linux PC',
      'Optional GPU for faster detection',
    ],
    leadAnswerBlock: '**AmberSight(버전 0.13.22)는 로컬 AI 감지를 내장한 자체 호스팅 카메라 녹화 프로그램이며, 비상업 용도는 무료입니다.** **소스는 공개되지만 오픈소스가 아니므로, 기업은 권리자에게 별도 라이선스를 받아야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'AmberSight를 쓰려면 무엇이 필요한가요?',
        answer: '항상 켜 둘 수 있는 컴퓨터(Windows, macOS, Linux 또는 Docker)와 RTSP 또는 ONVIF 스트림을 제공하는 카메라입니다. AI 감지는 프로세서나 그래픽 카드에서 실행되며, README에 따르면 Intel Mac에는 내장 AI가 없습니다.',
        bullets: [
          '설치: Windows용 setup.exe, .deb·.rpm 패키지, 설정 명령이 있는 .tar.gz 또는 Docker 이미지.',
          'Linux 패키지: README에 따르면 Debian 13, Ubuntu 25.04, Fedora 42 이상이 필요합니다.',
          '시청 앱: iPhone, iPad, Apple TV, Android, Android TV, Fire TV.',
          '비용: 개발자에 따르면 비상업 용도는 무료이며 후원 링크는 선택 사항입니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'AmberSight를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'AmberSight란?',
        anchor: 'what-is-ambersight',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '개인정보 보호와 네트워크 사용',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AmberSight는 IP 카메라를 녹화하고 내 하드웨어의 AI로 사람, 차량, 동물을 표시하는 자체 호스팅 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '항상 켜 둔 컴퓨터에 서버를 설치하고 카메라를 추가합니다. 개발자에 따르면 선택 사항인 외부 서비스를 켜지 않는 한 영상은 그 서버에 남습니다.',
          },
        ],
        items: [
          '유지 관리: 버전 0.13.22는 2026년 12월 24일에 공개되었고 저장소는 2026년 11월 12일에 만들어져, 방치된 프로젝트 경고는 해당되지 않습니다.',
          '라이선스: PolyForm Noncommercial License 1.0.0. README는 AmberSight를 오픈소스가 아닌 소스 공개(source-available)로 설명하며, 기업은 별도 라이선스를 요청할 수 있다고 합니다.',
          '플랫폼: 서버는 Windows, macOS, Linux, Docker, Unraid. 시청 앱은 iPhone, iPad, Apple TV, Android, Android TV, Fire TV용.',
          'AI: 프로세서나 GPU에서 실행되는 YOLOX 객체 감지 내장. 얼굴 인식과 설명 검색은 선택 기능으로 언급됩니다.',
          '근거: 개발자 페이지와 GitHub 파일(2026년 12월 25일 확인)이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 AmberSight를 설치, 실행, 측정하지 않았습니다. 감지 정확도, 개인정보, 로컬 동작에 관한 서술은 개발자 본인의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AmberSight를 설치하기 전에',
        content: '**AmberSight는 비상업 용도에 한해 무료이며, Intel Mac에는 내장 AI가 없습니다.**',
        items: [
          '라이선스: [README](https://github.com/HuskerMinion/AmberSight)에 따르면 AmberSight는 PolyForm Noncommercial License 1.0.0으로 제공되며 소스 공개이지만 오픈소스는 아닙니다. 집, 취미, 학습, 또는 학교·자선단체·공공기관에서는 쓸 수 있지만 기업에서는 쓸 수 없고, 기업은 권리자에게 별도 라이선스를 요청할 수 있다고 합니다.',
          '플랫폼 제한: README에 따르면 Linux 패키지에는 Debian 13, Ubuntu 25.04, Fedora 42 이상이 필요하고 Fedora는 RPM Fusion도 추가해야 합니다. Intel Mac은 내장 AI가 없어 AI 서버나 외부 감지 프로그램이 필요합니다.',
          '기본 상태는 열림: README는 사용자 계정이 없으면 서버 포트에 접근할 수 있는 누구나 모든 카메라를 보고 모든 설정을 바꿀 수 있다고 경고하며, 네트워크에서 쓰기 전에 계정을 추가하고 HTTPS를 켜라고 권합니다.',
          '카메라와 얼굴: 사람, 공공장소, 이웃을 촬영하거나 얼굴 인식을 쓰는 일은 거주 지역에서 규제될 수 있습니다. 법률 자문이 아닙니다. 카메라를 내 부지 밖으로 향하게 하기 전에 지역 규정을 확인하거나 변호사와 상담하세요.',
          '대안: 라이선스가 다른 자체 호스팅 카메라 녹화 프로그램으로 [Frigate](/ko/power-local-llm/frigate-review), [Viseron](/ko/power-local-llm/viseron-review), [ZoneMinder](/ko/power-local-llm/zoneminder-review)이 있습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 AmberSight를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-ambersight',
        title: 'AmberSight란?',
        content: [
          '**AmberSight는 Rust로 작성된 카메라 녹화 서버로, 웹 대시보드와 JSON API를 제공합니다.** README에 따르면 RTSP와 ffmpeg가 읽을 수 있는 다른 스트림을 받아 움직임을 감지하고, 연속 녹화 구간과 전후 버퍼가 있는 모션 클립을 저장하며, 실시간 보기, 타임라인, 이벤트 목록을 보여 줍니다.',
          '감지는 프로세서나 그래픽 카드에서 실행되는 내장 YOLOX 모델이 맡고, 얼굴 인식과 설명 검색은 선택 사항입니다. 코드는 [HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)에 공개되어 있으며, 사이트는 개발자 한 사람의 작품이라고 설명할 뿐 회사 이름은 밝히지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**AmberSight 서버는 Windows, Debian, Ubuntu, Fedora, macOS, Linux, Docker용으로 무료로 내려받을 수 있고, 휴대폰과 TV용 시청 앱은 따로 제공됩니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'Windows 10/11(64비트)',
            '입수 방법': 'Windows 서비스가 포함된 [setup.exe](https://github.com/HuskerMinion/AmberSight/releases/latest) 설치 프로그램',
          },
          {
            '옵션': 'Debian, Ubuntu, Raspberry Pi OS',
            '입수 방법': '[.deb 패키지](https://github.com/HuskerMinion/AmberSight/releases/latest) 또는 개발자의 패키지 저장소',
          },
          {
            '옵션': 'Fedora',
            '입수 방법': '[.rpm 패키지](https://github.com/HuskerMinion/AmberSight/releases/latest). 먼저 RPM Fusion 추가',
          },
          {
            '옵션': 'macOS 및 기타 Linux',
            '입수 방법': '[.tar.gz](https://github.com/HuskerMinion/AmberSight/releases/latest) 압축 해제 후 ./ambersight setup 실행',
          },
          {
            '옵션': 'Docker, Unraid',
            '입수 방법': '이미지 [ghcr.io/huskerminion/ambersight](https://github.com/HuskerMinion/AmberSight)(:cuda, :openvino 포함)',
          },
          {
            '옵션': 'iPhone, iPad, Apple TV',
            '입수 방법': 'App Store의 [AmberSight Camera Viewer](https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370)',
          },
          {
            '옵션': 'Android, Android TV',
            '입수 방법': '[Google Play의 AmberSight](https://play.google.com/store/apps/details?id=app.ambersight.view)',
          },
          {
            '옵션': '가격',
            '입수 방법': '비상업 용도는 무료, 후원은 선택',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[ambersight.app](https://ambersight.app)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[ambersight.app/privacy](https://ambersight.app/privacy/)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/HuskerMinion/AmberSight](https://github.com/HuskerMinion/AmberSight)',
          },
        ],
        note: '확인한 버전: 0.13.22. [GitHub 릴리스](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)에 따르면 2026년 12월 24일에 공개되었으며, 확인 시점의 프로젝트 최신 업데이트입니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**서버에는 항상 켜 둘 컴퓨터가 필요합니다. 그래픽 카드는 AI 감지를 빠르게 하지만 필수는 아닙니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '서버 OS',
            '출처의 설명': 'Windows 10/11(64비트), macOS, Linux, Docker',
          },
          {
            '항목': 'Linux 패키지',
            '출처의 설명': 'Debian 13, Ubuntu 25.04, Fedora 42 이상, 64비트 Raspberry Pi OS(trixie)',
          },
          {
            '항목': '카메라',
            '출처의 설명': 'RTSP 또는 ONVIF 스트림, 브랜드별 참고는 카메라 가이드에 있음',
          },
          {
            '항목': 'AI 하드웨어',
            '출처의 설명': '프로세서 또는 GPU(DirectML, CUDA, OpenVINO, WebGPU, Core ML), Intel Mac은 AI 서버 필요',
          },
          {
            '항목': 'ffmpeg',
            '출처의 설명': 'Windows와 macOS에서는 없으면 처음에 한 번 내려받음, Linux에서는 필수(패키지가 설치)',
          },
          {
            '항목': '네트워크',
            '출처의 설명': '포트 8090의 웹 페이지, 원격 접속은 직접 연결이며 사이트는 Tailscale 같은 VPN을 권장',
          },
          {
            '항목': '디스크 공간',
            '출처의 설명': '명시 없음, 기본적으로 녹화는 디스크의 여유 공간을 쓰고 10 %를 비워 둠',
          },
        ],
        note: '출처: 웹사이트, README, 저장소의 설치 가이드.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래는 모두 개발자의 페이지나 저장소에서 나온 내용이며, 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹화.** 연속 구간 또는 전후 버퍼가 있는 모션 클립, 모든 카메라를 아우르는 타임라인, 이벤트 목록, 일수 또는 디스크 용량 기준 보관.',
          '**AI 감지.** 사람, 차량, 동물, 택배를 위한 YOLOX 감지를 내장하며 Tiny, Small, Large 모델을 필요할 때 내려받습니다. README에 따르면 사람으로 오인하는 고정 위치를 학습하고 주차된 차량은 무시합니다.',
          '**선택 AI 기능.** 얼굴 인식과 설명 검색(CLIP)이 README에 나옵니다. 개발자의 정확도 주장은 확인하지 않았습니다.',
          '**알림과 연동.** 푸시, Telegram, ntfy, Pushover, 이메일, 웹훅, Home Assistant 자동 검색을 지원하는 MQTT, Apple Home.',
          '**접근 제어.** 시청자, 운영자, 관리자 역할, 2단계 코드, 자체 인증 기관을 쓰는 HTTPS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**2026년 12월 17일자 개인정보 페이지에 따르면 영상은 내 서버에 남고 AmberSight에는 클라우드 계정이 없습니다.** 사이트는 Android 앱이 클라우드 중계 없이 연결된다고 밝히고, 원격 접속에는 Tailscale 같은 VPN을 권합니다.',
          '이 페이지는 기기 밖으로 나갈 수 있는 것을 나열합니다. 12시간마다 하는 GitHub 업데이트 확인, 모델 다운로드, 켜 둔 알림 서비스, 백업, 설정한 경우 OneDrive나 Google Drive 폴더로의 클립 복사입니다. 같은 페이지에 따르면 웹사이트는 Cloudflare Web Analytics를 쓰고 데모 서버는 IP 주소를 기록합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자 본인의 서술입니다. 소스는 공개되어 있지만 PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다. 페이지에는 회사, 주소, 국가가 나오지 않습니다. 사람을 촬영하거나 얼굴 인식을 쓰는 것이 적법한지는 거주 지역에 따라 다르며, 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**가정 사용자와 애호가**로, 자기 하드웨어에서 AI 감지가 도는 자체 호스팅 카메라 녹화 프로그램을 원하는 사람.',
          '**하나의 프로그램을 선호하는 사람**으로, Windows 서비스나 Linux 패키지로 설치되고 휴대폰·TV 시청 앱이 있는 것을 원하는 사람.',
          '**학교, 자선단체, 공공기관.** README가 허용된 비상업 사용자로 꼽습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**감지 품질.** PromptQuorum은 카메라를 운용하지 않았으므로 정확도, 오탐, 얼굴 인식은 검증되지 않았습니다.',
          '**개인정보 서술.** 클라우드 없음과 로컬 전용이라는 주장은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**상업적 이용.** 라이선스는 기업 사용을 제외합니다. 별도 라이선스가 제공되는지는 확인하지 않았습니다.',
          '**개발자.** 회사, 주소, 국가가 밝혀져 있지 않고 저장소는 2026년 11월 12일에 만들어졌습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Frigate](/ko/power-local-llm/frigate-review)',
            '플랫폼': 'Linux, macOS',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 감지를 갖춘 Docker형 NVR, 로컬 LLM의 이벤트 설명은 선택',
          },
          {
            '앱': '[Viseron](/ko/power-local-llm/viseron-review)',
            '플랫폼': 'Linux, Raspberry Pi',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬에서 객체·얼굴·번호판을 감지하는 Docker형 녹화기',
          },
          {
            '앱': '[ZoneMinder](/ko/power-local-llm/zoneminder-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / GPL-2.0',
            '주요 차이': '역사가 긴 오픈소스 녹화기, AI 감지는 애드온으로 추가',
          },
        ],
        note: '고르기 전에 각 앱의 페이지에서 최신 가격, 라이선스, 지원 플랫폼을 확인하세요. 이 앱들을 AmberSight와 비교 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AmberSight는 업무용으로도 무료인가요?',
            a: 'README에 따르면 PolyForm Noncommercial License 1.0.0은 기업에서의 사용을 허용하지 않으며, 기업은 권리자에게 별도 라이선스를 요청할 수 있습니다. 사이트는 가정용으로는 무료라고 밝힙니다.',
          },
          {
            q: 'AmberSight에 클라우드 계정이 필요한가요?',
            a: '사이트에 따르면 가입할 클라우드 계정은 없고 서버는 내 컴퓨터에서 실행됩니다. 푸시 알림이나 외부 백업 같은 선택 서비스에는 외부 사업자가 관여합니다.',
          },
          {
            q: 'AmberSight에 GPU가 필요한가요?',
            a: '사이트에 따르면 그래픽 카드는 AI를 빠르게 하지만 필수는 아닙니다. README는 프로세서나 GPU에서의 감지를 언급하며 Intel Mac에는 내장 AI가 없다고 합니다.',
          },
          {
            q: 'AmberSight는 누가 만드나요?',
            a: '사이트는 개발자 한 사람의 작품이라고 설명할 뿐 회사 이름을 밝히지 않습니다. 코드는 GitHub 계정 HuskerMinion 아래에 있습니다.',
          },
          {
            q: 'AmberSight의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 [v0.13.22](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22)로 2026년 12월 24일에 공개되었습니다. 2026년 12월 25일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'AmberSight는 로컬 AI 감지를 내장한 자체 호스팅 카메라 녹화 프로그램으로, 가정 등 비상업 용도는 무료이고 Windows, macOS, Linux에서 서비스로 설치할 수 있으며 휴대폰과 TV용 시청 앱도 있고 업데이트도 잦습니다. 반면 라이선스는 기업 사용을 제외하고, Intel Mac에는 내장 AI가 없으며, Linux 패키지는 최신 배포판이 필요하고, README에 따르면 새로 설치하면 사용자 계정을 추가하기 전까지 열린 상태이며, 개발자는 이름을 밝히지 않았고, 감지와 개인정보에 관한 모든 서술은 개발자 본인의 것입니다. 이런 제한을 받아들일 수 있는 가정 사용자에게 맞고, 다른 길을 찾는 독자는 [Frigate](/ko/power-local-llm/frigate-review)나 [Viseron](/ko/power-local-llm/viseron-review)와 비교해 볼 수 있습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[AmberSight 웹사이트](https://ambersight.app) — 제품 설명, 지원 플랫폼, 가격. 2026년 12월 25일 확인.',
          '[AmberSight 개인정보 페이지](https://ambersight.app/privacy/) — 데이터 처리. 2026년 12월 17일자.',
          '[GitHub의 AmberSight](https://github.com/HuskerMinion/AmberSight) — README, 설치 가이드, PolyForm Noncommercial 라이선스, [v0.13.22 릴리스](https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Frigate](/ko/power-local-llm/frigate-review) — 로컬 객체 감지를 갖춘 자체 호스팅 카메라 녹화 프로그램.',
          '[Viseron](/ko/power-local-llm/viseron-review) — 로컬 얼굴·번호판 감지를 갖춘 자체 호스팅 카메라 녹화 프로그램.',
          '[ZoneMinder](/ko/power-local-llm/zoneminder-review) — Linux용 오픈소스 카메라 녹화 프로그램.',
          '[OpenNVR](/ko/power-local-llm/opennvr-review) — 추가 AI 앱을 갖춘 자체 호스팅 카메라 녹화 프로그램.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
