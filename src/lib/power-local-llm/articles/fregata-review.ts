// Fregata Review: license heartbeat, update window and camera-law caution for a macOS NVR (FeatureAppPost)
// Slug: fregata-review
// Companion to: frigate-review, scrypted-review, blue-iris-review, viseron-review
// Sources (all read 2026-12-26, no hands-on testing): fregata.app (home, /terms last updated 2026-05-27, /privacy last updated 2026-12-18; robots.txt allows all),
// docs.fregata.app (system requirements, privacy and telemetry, recordings and retention, Fregata vs Frigate, Fregata vs other NVRs, updates and renewals; robots.txt allows all),
// 3rdBitLabs/Fregata GitHub (release v0.18.4.0 published 2026-12-14 with notes; open issues 55 and 111), releases.fregata.app Fregata-0.18.4.0.dmg (484 MB, Last-Modified 2026-12-14).
// Price: USD only (vendor-billed one-time license, Stripe): de/fr/es/ja/pt/ko keep USD with the canonical fallback note in the Get It note. zh/ar stay USD.
// HQ: terms are governed by New Mexico, U.S.A. law (3rd Bit Labs LLC) -> flag US. Camera/recording-law warning callout in the privacy section (all 9 locales).
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://fregata.app',
    nugget: {
      angle: 'license heartbeat cannot be disabled',
      fact: 'The license heartbeat to Fregata servers about every six hours cannot be disabled while the app stays activated, telemetry is on by default (opt-out by environment variable), and updates last 12 months from purchase.',
      sourceUrl: 'https://docs.fregata.app/reference/privacy-and-telemetry/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Fregata Review: Mac NVR That Checks Its License Every 6 Hours',
    seoTitle: 'Fregata: Mac NVR With a License Check Every 6 Hours',
    intro: 'Fregata is a native macOS network video recorder that, per its maker 3rd Bit Labs, is built on the open-source Frigate engine and runs object detection on the Apple Neural Engine. This review reflects its website, terms, privacy policy, documentation and GitHub release read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Fregata runs Frigate detection on the Neural Engine for a one-time $10. Its docs say the license check cannot be switched off and updates last 12 months.',
    twitterDescription: 'Fregata runs Frigate detection on the Neural Engine for a one-time $10. Its docs say the license check cannot be switched off and updates last 12 months.',
    audience: 'Mac owners who want a local camera recorder with on-device detection and need to know the license terms, what the app sends out, and the legal care that cameras require.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'fregata review',
      'fregata nvr',
      'fregata mac',
      'fregata frigate macos',
      'fregata neural engine',
      'fregata license heartbeat',
      'mac nvr apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata (version 0.18.4.0, released 14 December 2026) is a proprietary macOS camera recorder for Apple Silicon with a one-time $10 license, and per its docs its license heartbeat reaches the maker’s servers about every six hours and cannot be disabled while the app stays activated.** Every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Does Fregata send anything out, and what does $10 buy?',
        answer: 'Per the privacy policy and docs, camera streams and recordings stay on your Mac, but a signed license heartbeat goes out about every six hours, telemetry is on by default but can be turned off, and a daily update check runs. The $10 license covers 12 months of updates; installed versions keep working afterwards.',
        bullets: [
          'Needs macOS 14 or newer on Apple Silicon; Intel Macs are not supported.',
          'Detection runs on the Apple Neural Engine, per the maker, using any RTSP camera.',
          'A 30-day free trial unlocks every feature; the maker offers a 14-day refund.',
          'You are responsible for camera and recording laws; the terms say so.',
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
        label: 'Before You Install Fregata',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Fregata?',
        anchor: 'what-is-fregata',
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
        label: 'Data Flow and Privacy',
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
            text: 'Fregata is a native Mac app that runs the Frigate camera recorder with object detection on the Apple Neural Engine, sold for a one-time fee.',
          },
          {
            type: 'plain-terms',
            text: 'You install it like any Mac app, add RTSP cameras, and the app records video and detects people and objects on your Mac, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 0.18.4.0 was released on 14 December 2026, the latest of several releases since 24 November; no stale-project warning applies.',
          'Price: $10 one-time includes 12 months of updates; a renewal for another year is $10 per the website.',
          'Hardware: macOS 14 or newer, Apple Silicon, about 2 GB of free disk space for the app and bundled model.',
          'Maker: 3rd Bit Labs LLC; the terms are governed by New Mexico law.',
          'Basis: website, terms, privacy policy, docs and GitHub release read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Fregata. Speed, detection quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Fregata',
        content: '**Fregata needs a recurring license check to stay activated, updates stop after 12 months unless renewed, and a camera system carries legal duties that are yours.**',
        items: [
          'What the website does not lead with: per the [privacy docs](https://docs.fregata.app/reference/privacy-and-telemetry/), the license heartbeat cannot be disabled while activated, telemetry is on by default (opt-out with an environment variable), and a restart after more than 7 days offline needs a network round-trip.',
          'Known limits: Intel Macs are not supported; the app is sold only on fregata.app, not the Mac App Store; and the [GitHub tracker](https://github.com/3rdBitLabs/Fregata/issues) showed 2 open items on 26 December 2026, including a request to keep sensitive environment values in the macOS Keychain.',
          'Be careful: recording people is regulated. The [terms](https://fregata.app/terms) say you alone must follow video-surveillance, privacy, employment and notice-of-recording laws, and that Fregata is not a substitute for a monitored security service. Remote access options listed include port forwarding, while the website recommends a VPN such as Tailscale.',
          'Alternatives: [Frigate](/power-local-llm/frigate-review), the engine underneath, [Scrypted](/power-local-llm/scrypted-review), [Blue Iris](/power-local-llm/blue-iris-review) on Windows or [Viseron](/power-local-llm/viseron-review).',
          'What this page adds: license and data-flow facts and the legal care in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Fregata. This is not legal advice.',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'What Is Fregata?',
        content: [
          '**Fregata is a macOS app from 3rd Bit Labs that wraps the open-source Frigate NVR engine in a signed, notarized Mac application with no Docker or terminal setup.** Per the website, the Frigate Python core is open source, while the macOS port, the Apple Silicon optimizations and the Fregata brand are proprietary. It lives in the menu bar and serves Frigate’s web interface.',
          'The product site is [fregata.app](https://fregata.app), the documentation is at [docs.fregata.app](https://docs.fregata.app), and releases are listed in the [GitHub repository](https://github.com/3rdBitLabs/Fregata). The terms say Fregata is an independent derivative product, not affiliated with or endorsed by Frigate, Inc. A free companion app, Fregata Mobile, exists for iPhone, iPad and Apple Watch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Fregata is a direct download from the maker; there is a 30-day free trial and then a one-time $10 license.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'How to get it': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg) (macOS 14 or newer)',
          },
          {
            Option: 'Trial and license',
            'How to get it': '[fregata.app](https://fregata.app): 30-day trial, then $10 with 12 months of updates',
          },
          {
            Option: 'Documentation',
            'How to get it': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            Option: 'Terms',
            'How to get it': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            Option: 'Releases',
            'How to get it': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            Option: 'Mobile companion',
            'How to get it': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: 'Version reviewed: 0.18.4.0, published on 14 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The download is about 484 MB per the release host; the maker states about 2 GB of free disk space for the app and bundled model, plus space for recordings. PromptQuorum did not download or run the installer.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Fregata needs an Apple Silicon Mac on macOS 14 or newer, and the maker publishes disk guidance but no RAM minimum.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple Silicon (M1 or newer); Intel not supported',
          },
          {
            Item: 'macOS',
            'What the sources say': '14 (Sonoma) or newer; Apple Intelligence features need 27 or newer',
          },
          {
            Item: 'Disk',
            'What the sources say': 'About 2 GB for app and model; recordings default to ~/Fregata/media/',
          },
          {
            Item: 'Cameras',
            'What the sources say': 'Any RTSP camera; go2rtc handles ONVIF, RTMP, HLS and WebRTC',
          },
          {
            Item: 'Network',
            'What the sources say': 'Wired or strong wireless path to the cameras',
          },
          {
            Item: 'License',
            'What the sources say': 'Activation online; restart after 7+ days offline needs the network',
          },
        ],
        note: 'No RAM minimum is published, so performance with many cameras on your Mac is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or docs; none has been tested.**',
        ],
        items: [
          '**Neural Engine detection.** A Core ML detector with a bundled YOLOv9-tiny model, which the website puts at about 1 to 4 ms per frame; Frigate+ and custom ONNX models are also supported.',
          '**Recording.** Continuous, motion, alert and detection footage with retention set in days, kept under ~/Fregata/media/ by default.',
          '**Adaptive streaming.** Optional HLS transcoding on the Mac’s media engine for slow connections, which the docs say is not in upstream Frigate.',
          '**Apple Home.** Cameras can appear in the Home app, with optional HomeKit Secure Video recording to iCloud under an iCloud+ plan.',
          '**Integrations.** Home Assistant through the Frigate integration and MQTT, per the docs.',
          '**Optional GenAI.** On macOS 27 or newer an Apple Intelligence provider runs on the Mac; other GenAI providers need your own keys.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, camera streams and recordings live on your Mac and network, and Fregata’s servers never see video, camera URLs or detection events.** What does leave is a signed license heartbeat with a hashed hardware identifier, optional technical telemetry such as Mac model, camera count and detector timing, and an anonymous daily update-manifest request.',
          'The [docs](https://docs.fregata.app/reference/privacy-and-telemetry/) say telemetry is on by default and can be turned off with the environment variable FREGATA_TELEMETRY_DISABLED, while the heartbeat cannot be turned off. Apple Home is off unless you enable it; when on, video reaches your Apple devices and, for away-from-home viewing and HomeKit Secure Video, Apple’s services.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not read the code in depth or inspected network traffic.',
          },
          {
            type: 'warning',
            text: 'Cameras and recordings are legally regulated. Depending on where you live, notice, consent, audio recording and workplace rules can apply, and filming a neighbour’s property or public space can be unlawful, including under EU data-protection law. Fregata’s terms say you alone are responsible for complying, and 3rd Bit Labs gives no legal advice. This is not legal advice; ask a lawyer or your data-protection authority.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac owners on Apple Silicon** who want a local camera recorder without Docker and accept a proprietary app.',
          '**Frigate users on a Mac** who want the same engine as a native app, per the maker’s migration guide.',
          '**Apple Home users** who want cameras in the Home app and a one-time price instead of a per-camera subscription.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Detection quality and speed.** The maker’s 1 to 4 ms figure and accuracy claims were not measured by PromptQuorum.',
          '**Privacy statements.** The heartbeat and telemetry descriptions were not checked against network traffic.',
          '**Hardware needs.** No RAM minimum is published.',
          '**Long-term support.** Updates beyond 12 months need a renewal, and the terms say features are not guaranteed indefinitely.',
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
            Platforms: 'Linux, Mac (Docker)',
            'Price / license': 'Free / MIT',
            'Key difference': 'The open-source engine underneath; runs in Docker',
          },
          {
            App: '[Scrypted](/power-local-llm/scrypted-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / mixed',
            'Key difference': 'Camera hub for many brands; its NVR plugin is paid',
          },
          {
            App: '[Blue Iris](/power-local-llm/blue-iris-review)',
            Platforms: 'Windows',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Windows recorder with built-in AI; no Mac version',
          },
          {
            App: '[Viseron](/power-local-llm/viseron-review)',
            Platforms: 'Linux, self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Docker-based recorder with local detection',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Fregata.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Fregata work offline?',
            a: 'Per the docs, Fregata keeps running without internet while the app stays up, but a restart after more than 7 days offline needs a network connection to reactivate. PromptQuorum has not tested this.',
          },
          {
            q: 'What does the $10 license include?',
            a: 'Per the terms, 12 months of updates, personal and business use, no per-camera fee and up to three license transfers between Macs per 30 days. Versions released in that window keep working after it ends.',
          },
          {
            q: 'Is Fregata open source?',
            a: 'Not entirely. The website says the Frigate core is open source while the macOS port, Apple Silicon optimizations and the Fregata brand are proprietary.',
          },
          {
            q: 'Who makes Fregata?',
            a: '3rd Bit Labs LLC, per the terms, which are governed by New Mexico law; the directory shows a United States flag based on that governing-law clause.',
          },
          {
            q: 'What is the latest version of Fregata?',
            a: 'The latest release on GitHub is [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0), published on 14 December 2026, built on Frigate 0.18.4. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Fregata is an actively updated, proprietary Mac wrapper around Frigate that, per its maker, runs detection on the Neural Engine and keeps video on your Mac for a one-time $10. Against that, its license heartbeat cannot be disabled, updates last 12 months, Intel Macs are excluded, and none of its speed or privacy claims was tested here. Camera use also carries legal duties that are yours. Read the terms and privacy policy, then try the 30-day trial with cameras you are entitled to record.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Fregata website](https://fregata.app) — product summary, checked 26 December 2026.',
          '[Fregata terms](https://fregata.app/terms) — license, price, governing law and user responsibilities.',
          '[Fregata privacy policy](https://fregata.app/privacy) — data sent to the maker.',
          '[Fregata documentation](https://docs.fregata.app) — requirements, retention, telemetry and Apple Home.',
          '[Fregata on GitHub](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — release v0.18.4.0 notes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Frigate Review](/power-local-llm/frigate-review) — the open-source engine Fregata is built on.',
          '[Scrypted Review](/power-local-llm/scrypted-review) — a camera hub with a paid NVR plugin.',
          '[Blue Iris Review](/power-local-llm/blue-iris-review) — a Windows camera recorder with built-in AI.',
          '[Viseron Review](/power-local-llm/viseron-review) — a self-hosted recorder with local detection.',
          '[Local AI App Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Fregata Review: Mac NVR That Checks Its License Every 6 Hours',
      description: 'Fregata review: native macOS NVR built on Frigate with Neural Engine detection. One-time license, license heartbeat, data flow and camera-law caution.',
      url: 'https://www.promptquorum.com/power-local-llm/fregata-review',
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
        audienceType: 'Mac owners evaluating a local camera recorder with on-device detection',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Fregata',
          url: 'https://fregata.app',
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'macOS',
          softwareVersion: '0.18.4.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/fregata-review',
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
          name: 'Fregata Review',
          item: 'https://www.promptquorum.com/power-local-llm/fregata-review',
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
    theme: 'Overview & Reference',
    title: 'Fregata Review: Mac-NVR mit Lizenzprüfung alle 6 Stunden',
    seoTitle: 'Fregata: Mac-NVR mit Lizenzprüfung alle 6 Stunden',
    intro: 'Fregata ist ein nativer Netzwerk-Videorekorder für macOS, der laut Entwickler 3rd Bit Labs auf der Open-Source-Engine Frigate aufbaut und die Objekterkennung auf der Apple Neural Engine ausführt. Dieser Check beruht auf Website, Nutzungsbedingungen, Datenschutzerklärung, Dokumentation und GitHub-Release, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Fregata führt Frigate-Erkennung auf der Neural Engine aus, einmalig 10 $. Laut Doku ist die Lizenzprüfung nicht abschaltbar; Updates gelten 12 Monate.',
    twitterDescription: 'Fregata führt Frigate-Erkennung auf der Neural Engine aus, einmalig 10 $. Laut Doku ist die Lizenzprüfung nicht abschaltbar; Updates gelten 12 Monate.',
    audience: 'Mac-Besitzer, die einen lokalen Kamera-Rekorder mit Erkennung auf dem Gerät suchen und wissen wollen, welche Lizenzbedingungen gelten, was die App nach außen sendet und welche rechtliche Sorgfalt Kameras verlangen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'Fregata Test',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata Lizenz Heartbeat',
      'Mac NVR Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata (Version 0.18.4.0, veröffentlicht am 14. Dezember 2026) ist ein proprietärer Kamera-Rekorder für macOS auf Apple Silicon mit einmaliger 10-$-Lizenz; laut Doku erreicht sein Lizenz-Heartbeat etwa alle sechs Stunden die Server des Entwicklers und lässt sich bei aktivierter App nicht abschalten.** Alle hier beschriebenen Funktionen sind Angaben des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Sendet Fregata etwas nach außen, und was bringen die 10 $?',
        answer: 'Laut Datenschutzerklärung und Doku bleiben Kamerastreams und Aufnahmen auf Ihrem Mac, aber etwa alle sechs Stunden geht ein signierter Lizenz-Heartbeat hinaus, Telemetrie ist standardmäßig an, lässt sich aber abschalten, und täglich läuft eine Update-Abfrage. Die 10-$-Lizenz umfasst 12 Monate Updates; installierte Versionen laufen danach weiter.',
        bullets: [
          'Erfordert macOS 14 oder neuer auf Apple Silicon; Intel-Macs werden nicht unterstützt.',
          'Die Erkennung läuft laut Entwickler auf der Apple Neural Engine, mit beliebigen RTSP-Kameras.',
          'Eine 30-Tage-Testversion schaltet alle Funktionen frei; der Entwickler bietet 14 Tage Rückgaberecht.',
          'Für Kamera- und Aufnahmerecht sind Sie selbst verantwortlich; die Bedingungen sagen das ausdrücklich.',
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
        label: 'Vor der Installation von Fregata',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Fregata?',
        anchor: 'what-is-fregata',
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
        label: 'Datenfluss und Datenschutz',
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
            text: 'Fregata ist eine native Mac-App, die den Kamera-Rekorder Frigate mit Objekterkennung auf der Apple Neural Engine ausführt und gegen eine Einmalgebühr verkauft wird.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie wie jede Mac-App, fügen RTSP-Kameras hinzu, und die App zeichnet Video auf und erkennt Personen und Objekte auf Ihrem Mac, so der Entwickler.',
          },
        ],
        items: [
          'Pflege: Version 0.18.4.0 erschien am 14. Dezember 2026 als jüngste von mehreren Versionen seit dem 24. November; keine Warnung wegen veralteten Projekts.',
          'Preis: 10 $ einmalig inklusive 12 Monaten Updates; laut Website kostet die Verlängerung um ein Jahr ebenfalls 10 $.',
          'Hardware: macOS 14 oder neuer, Apple Silicon, rund 2 GB freier Speicher für App und mitgeliefertes Modell.',
          'Entwickler: 3rd Bit Labs LLC; die Bedingungen unterliegen dem Recht von New Mexico.',
          'Grundlage: Website, Bedingungen, Datenschutzerklärung, Doku und GitHub-Release, gelesen am 26. Dezember 2026, ohne praktischen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Fregata weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Erkennungsqualität und Datenschutz stammen vom Entwickler.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Fregata',
        content: '**Fregata braucht eine wiederkehrende Lizenzprüfung, um aktiviert zu bleiben, Updates enden nach 12 Monaten ohne Verlängerung, und ein Kamerasystem bringt rechtliche Pflichten mit sich, die bei Ihnen liegen.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Laut [Datenschutz-Doku](https://docs.fregata.app/reference/privacy-and-telemetry/) lässt sich der Lizenz-Heartbeat bei aktivierter App nicht abschalten, Telemetrie ist standardmäßig an (Opt-out per Umgebungsvariable), und ein Neustart nach mehr als 7 Tagen offline braucht eine Netzverbindung.',
          'Bekannte Grenzen: Intel-Macs werden nicht unterstützt; die App wird nur über fregata.app verkauft, nicht im Mac App Store; und der [GitHub-Tracker](https://github.com/3rdBitLabs/Fregata/issues) zeigte am 26. Dezember 2026 zwei offene Punkte, darunter den Wunsch, sensible Umgebungswerte im macOS-Schlüsselbund abzulegen.',
          'Vorsicht: Das Aufzeichnen von Menschen ist reguliert. Die [Bedingungen](https://fregata.app/terms) sagen, dass allein Sie Videoüberwachungs-, Datenschutz-, Arbeits- und Aufzeichnungshinweisrecht einhalten müssen und dass Fregata kein Ersatz für einen überwachten Sicherheitsdienst ist. Zu den Fernzugriff-Optionen zählt Portweiterleitung, während die Website ein VPN wie Tailscale empfiehlt.',
          'Alternativen: [Frigate](/de/power-local-llm/frigate-review), die zugrunde liegende Engine, [Scrypted](/de/power-local-llm/scrypted-review), [Blue Iris](/de/power-local-llm/blue-iris-review) unter Windows oder [Viseron](/de/power-local-llm/viseron-review).',
          'Was diese Seite ergänzt: Lizenz- und Datenfluss-Fakten sowie die rechtliche Sorgfalt an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Fregata weder installiert noch getestet. Dies ist keine Rechtsberatung.',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'Was ist Fregata?',
        content: [
          '**Fregata ist eine macOS-App von 3rd Bit Labs, die die Open-Source-NVR-Engine Frigate in eine signierte, notarisierte Mac-Anwendung ohne Docker und ohne Terminal-Einrichtung verpackt.** Laut Website ist der Frigate-Python-Kern Open Source, während die macOS-Portierung, die Apple-Silicon-Optimierungen und die Marke Fregata proprietär sind. Sie läuft in der Menüleiste und stellt Frigates Weboberfläche bereit.',
          'Die Produktseite ist [fregata.app](https://fregata.app), die Dokumentation liegt unter [docs.fregata.app](https://docs.fregata.app), und Releases stehen im [GitHub-Repository](https://github.com/3rdBitLabs/Fregata). Laut Bedingungen ist Fregata ein eigenständiges abgeleitetes Produkt, nicht mit Frigate, Inc. verbunden oder von ihr empfohlen. Eine kostenlose Begleit-App, Fregata Mobile, gibt es für iPhone, iPad und Apple Watch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Fregata ist ein Direkt-Download des Entwicklers; es gibt 30 Tage kostenlos testen, danach eine einmalige Lizenz für 10 $.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'So bekommen Sie es': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg) (macOS 14 oder neuer)',
          },
          {
            Option: 'Test und Lizenz',
            'So bekommen Sie es': '[fregata.app](https://fregata.app): 30 Tage Test, danach 10 $ mit 12 Monaten Updates',
          },
          {
            Option: 'Dokumentation',
            'So bekommen Sie es': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            Option: 'Bedingungen',
            'So bekommen Sie es': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            Option: 'Releases',
            'So bekommen Sie es': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            Option: 'Mobile Begleit-App',
            'So bekommen Sie es': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: 'Geprüfte Version: 0.18.4.0, laut GitHub-Release-Seite am 14. Dezember 2026 veröffentlicht; das ist das jüngste Upstream-Update zum Zeitpunkt der Prüfung. Der Download ist laut Release-Host rund 484 MB groß; der Entwickler nennt etwa 2 GB freien Speicher für App und mitgeliefertes Modell plus Platz für Aufnahmen. PromptQuorum hat den Installer weder heruntergeladen noch ausgeführt. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Fregata braucht einen Apple-Silicon-Mac mit macOS 14 oder neuer; der Entwickler nennt Speicherplatz, aber kein RAM-Minimum.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'Apple Silicon (M1 oder neuer); Intel nicht unterstützt',
          },
          {
            Punkt: 'macOS',
            'Was die Quellen sagen': '14 (Sonoma) oder neuer; Apple-Intelligence-Funktionen brauchen 27 oder neuer',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Etwa 2 GB für App und Modell; Aufnahmen standardmäßig in ~/Fregata/media/',
          },
          {
            Punkt: 'Kameras',
            'Was die Quellen sagen': 'Jede RTSP-Kamera; go2rtc beherrscht ONVIF, RTMP, HLS und WebRTC',
          },
          {
            Punkt: 'Netzwerk',
            'Was die Quellen sagen': 'Kabelgebundener oder stabiler Funkweg zu den Kameras',
          },
          {
            Punkt: 'Lizenz',
            'Was die Quellen sagen': 'Aktivierung online; Neustart nach über 7 Tagen offline braucht das Netz',
          },
        ],
        note: 'Es ist kein RAM-Minimum veröffentlicht; die Leistung mit vielen Kameras auf Ihrem Mac ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Website oder Doku; keiner wurde getestet.**',
        ],
        items: [
          '**Neural-Engine-Erkennung.** Ein Core-ML-Detektor mit mitgeliefertem Modell YOLOv9-tiny, den die Website mit etwa 1 bis 4 ms pro Bild angibt; Frigate+ und eigene ONNX-Modelle werden ebenfalls unterstützt.',
          '**Aufnahme.** Dauer-, Bewegungs-, Alarm- und Erkennungsaufnahmen mit Aufbewahrung in Tagen, standardmäßig unter ~/Fregata/media/ abgelegt.',
          '**Adaptives Streaming.** Optionale HLS-Transkodierung auf der Media Engine des Macs für langsame Verbindungen, die laut Doku im ursprünglichen Frigate fehlt.',
          '**Apple Home.** Kameras können in der Home-App erscheinen, optional mit HomeKit Secure Video in iCloud, was einen iCloud+-Tarif voraussetzt.',
          '**Integrationen.** Home Assistant über die Frigate-Integration und MQTT, laut Doku.',
          '**Optionale GenAI.** Ab macOS 27 läuft ein Apple-Intelligence-Anbieter auf dem Mac; andere GenAI-Anbieter brauchen eigene Schlüssel.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung bleiben Kamerastreams und Aufnahmen auf Ihrem Mac und in Ihrem Netz, und die Server von Fregata sehen weder Video noch Kamera-URLs noch Erkennungsereignisse.** Nach außen gehen ein signierter Lizenz-Heartbeat mit gehashter Hardware-Kennung, optionale technische Telemetrie wie Mac-Modell, Kameraanzahl und Erkennungszeit sowie eine anonyme tägliche Abfrage des Update-Manifests.',
          'Die [Doku](https://docs.fregata.app/reference/privacy-and-telemetry/) sagt, Telemetrie sei standardmäßig an und lasse sich mit der Umgebungsvariable FREGATA_TELEMETRY_DISABLED abschalten, der Heartbeat dagegen nicht. Apple Home ist aus, bis Sie es einschalten; dann gelangt Video zu Ihren Apple-Geräten und, für Zugriff von unterwegs und HomeKit Secure Video, zu Apples Diensten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Entwicklers, keine Prüfergebnisse. PromptQuorum hat den Code nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
          {
            type: 'warning',
            text: 'Kameras und Aufnahmen sind rechtlich reguliert. Je nach Wohnort können Hinweis-, Einwilligungs-, Tonaufnahme- und Arbeitsplatzregeln gelten, und das Filmen von Nachbargrundstücken oder öffentlichem Raum kann unzulässig sein, auch nach EU-Datenschutzrecht. Laut Fregatas Bedingungen sind allein Sie für die Einhaltung verantwortlich, und 3rd Bit Labs gibt keine Rechtsberatung. Dies ist keine Rechtsberatung; fragen Sie eine Anwältin, einen Anwalt oder Ihre Datenschutzbehörde.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac-Besitzer mit Apple Silicon**, die einen lokalen Kamera-Rekorder ohne Docker wollen und eine proprietäre App akzeptieren.',
          '**Frigate-Nutzer auf dem Mac**, die dieselbe Engine als native App möchten, laut Migrationsanleitung des Entwicklers.',
          '**Apple-Home-Nutzer**, die Kameras in der Home-App und einen Einmalpreis statt eines Abos pro Kamera wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Erkennungsqualität und Tempo.** Die Angabe von 1 bis 4 ms und die Genauigkeitsaussagen des Entwicklers hat PromptQuorum nicht gemessen.',
          '**Datenschutzaussagen.** Die Beschreibungen von Heartbeat und Telemetrie wurden nicht mit dem Netzwerkverkehr abgeglichen.',
          '**Hardware-Bedarf.** Es ist kein RAM-Minimum veröffentlicht.',
          '**Langfristiger Support.** Updates nach 12 Monaten brauchen eine Verlängerung, und laut Bedingungen sind Funktionen nicht unbegrenzt garantiert.',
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
            Plattformen: 'Linux, Mac (Docker)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Die zugrunde liegende Open-Source-Engine; läuft in Docker',
          },
          {
            App: '[Scrypted](/de/power-local-llm/scrypted-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / gemischt',
            'Wichtigster Unterschied': 'Kamera-Hub für viele Marken; das NVR-Plugin ist kostenpflichtig',
          },
          {
            App: '[Blue Iris](/de/power-local-llm/blue-iris-review)',
            Plattformen: 'Windows',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Windows-Rekorder mit eingebauter KI; keine Mac-Version',
          },
          {
            App: '[Viseron](/de/power-local-llm/viseron-review)',
            Plattformen: 'Linux, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Docker-Rekorder mit lokaler Erkennung',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Fregata getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Fregata offline?',
            a: 'Laut Doku läuft Fregata ohne Internet weiter, solange die App geöffnet bleibt, aber ein Neustart nach mehr als 7 Tagen offline braucht eine Netzverbindung zur Reaktivierung. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Was umfasst die 10-$-Lizenz?',
            a: 'Laut Bedingungen 12 Monate Updates, private und geschäftliche Nutzung, keine Gebühr pro Kamera und bis zu drei Lizenzübertragungen zwischen Macs je 30 Tage. In diesem Zeitraum erschienene Versionen laufen danach weiter.',
          },
          {
            q: 'Ist Fregata Open Source?',
            a: 'Nicht vollständig. Laut Website ist der Frigate-Kern Open Source, während die macOS-Portierung, die Apple-Silicon-Optimierungen und die Marke Fregata proprietär sind.',
          },
          {
            q: 'Wer entwickelt Fregata?',
            a: 'Laut Bedingungen 3rd Bit Labs LLC; sie unterliegen dem Recht von New Mexico, weshalb das Verzeichnis anhand dieser Rechtswahlklausel eine US-Flagge zeigt.',
          },
          {
            q: 'Was ist die aktuelle Version von Fregata?',
            a: 'Das jüngste GitHub-Release ist [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0), veröffentlicht am 14. Dezember 2026 und auf Frigate 0.18.4 aufgebaut. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Fregata ist ein aktiv gepflegter, proprietärer Mac-Wrapper um Frigate, der laut Entwickler die Erkennung auf der Neural Engine ausführt und Video für einmalig 10 $ auf Ihrem Mac hält. Dagegen lässt sich der Lizenz-Heartbeat nicht abschalten, Updates gelten 12 Monate, Intel-Macs sind ausgeschlossen, und keine Aussage zu Tempo oder Datenschutz wurde hier getestet. Der Kameraeinsatz bringt zudem rechtliche Pflichten mit sich, die bei Ihnen liegen. Lesen Sie Bedingungen und Datenschutzerklärung und probieren Sie dann die 30-Tage-Testversion mit Kameras, die Sie aufzeichnen dürfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Fregata-Website](https://fregata.app) — Produktübersicht, geprüft am 26. Dezember 2026.',
          '[Fregata-Bedingungen](https://fregata.app/terms) — Lizenz, Preis, Rechtswahl und Pflichten der Nutzer.',
          '[Fregata-Datenschutzerklärung](https://fregata.app/privacy) — an den Entwickler gesendete Daten.',
          '[Fregata-Dokumentation](https://docs.fregata.app) — Anforderungen, Aufbewahrung, Telemetrie und Apple Home.',
          '[Fregata auf GitHub](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — Notizen zu Release v0.18.4.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Frigate im Check](/de/power-local-llm/frigate-review) — die Open-Source-Engine, auf der Fregata aufbaut.',
          '[Scrypted im Check](/de/power-local-llm/scrypted-review) — ein Kamera-Hub mit kostenpflichtigem NVR-Plugin.',
          '[Blue Iris im Check](/de/power-local-llm/blue-iris-review) — ein Windows-Kamerarekorder mit eingebauter KI.',
          '[Viseron im Check](/de/power-local-llm/viseron-review) — ein selbst gehosteter Rekorder mit lokaler Erkennung.',
          '[Verzeichnis für lokale KI-Apps](/de/directory)',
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
    theme: 'Overview & Reference',
    title: 'Análisis de Fregata: NVR para Mac que revisa su licencia cada 6 h',
    seoTitle: 'Fregata: NVR para Mac con revisión de licencia cada 6 h',
    intro: 'Fregata es un grabador de vídeo en red nativo para macOS que, según su desarrollador 3rd Bit Labs, se basa en el motor de código abierto Frigate y ejecuta la detección de objetos en el Apple Neural Engine. Este análisis se basa en el sitio web, los términos, la política de privacidad, la documentación y la versión de GitHub leídos el 26 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'Fregata ejecuta Frigate en el Neural Engine por 10 $ únicos. Según su doc, la revisión de licencia no se puede apagar; las actualizaciones duran 12 meses.',
    twitterDescription: 'Fregata ejecuta Frigate en el Neural Engine por 10 $ únicos. Según su doc, la revisión de licencia no se puede apagar; las actualizaciones duran 12 meses.',
    audience: 'Dueños de Mac que quieren un grabador de cámaras local con detección en el dispositivo y necesitan conocer los términos de licencia, qué envía la app y el cuidado legal que exigen las cámaras.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'análisis Fregata',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata licencia heartbeat',
      'NVR Mac Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata (versión 0.18.4.0, publicada el 14 de diciembre de 2026) es un grabador de cámaras propietario para macOS en Apple Silicon con una licencia única de 10 $; según su doc, su señal de licencia llega a los servidores del desarrollador cada seis horas aproximadamente y no se puede desactivar mientras la app siga activada.** Todo lo descrito aquí es declaración del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Envía Fregata algo al exterior y qué compran los 10 $?',
        answer: 'Según la política de privacidad y la doc, las transmisiones de cámaras y las grabaciones permanecen en tu Mac, pero una señal de licencia firmada sale cada seis horas aproximadamente, la telemetría viene activada por defecto aunque se puede apagar, y cada día se comprueban las actualizaciones. La licencia de 10 $ cubre 12 meses de actualizaciones; las versiones instaladas siguen funcionando después.',
        bullets: [
          'Requiere macOS 14 o superior en Apple Silicon; los Mac con Intel no son compatibles.',
          'La detección corre en el Apple Neural Engine, según el desarrollador, con cualquier cámara RTSP.',
          'Una prueba gratuita de 30 días desbloquea todas las funciones; el desarrollador ofrece reembolso en 14 días.',
          'Eres responsable de la ley sobre cámaras y grabaciones; los términos lo dicen.',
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
        label: 'Antes de instalar Fregata',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Fregata?',
        anchor: 'what-is-fregata',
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
        label: 'Flujo de datos y privacidad',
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
            text: 'Fregata es una app nativa de Mac que ejecuta el grabador de cámaras Frigate con detección de objetos en el Apple Neural Engine, vendida por un pago único.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas como cualquier app de Mac, añades cámaras RTSP y la app graba vídeo y detecta personas y objetos en tu Mac, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.18.4.0 salió el 14 de diciembre de 2026, la última de varias desde el 24 de noviembre; no se aplica aviso de proyecto abandonado.',
          'Precio: 10 $ únicos con 12 meses de actualizaciones; según el sitio, renovar otro año cuesta también 10 $.',
          'Hardware: macOS 14 o superior, Apple Silicon, unos 2 GB de disco libre para la app y el modelo incluido.',
          'Desarrollador: 3rd Bit Labs LLC; los términos se rigen por la ley de Nuevo México.',
          'Base: sitio web, términos, política de privacidad, doc y versión de GitHub leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Fregata. Las afirmaciones sobre velocidad, calidad de detección y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Fregata',
        content: '**Fregata necesita una revisión de licencia recurrente para seguir activada, las actualizaciones terminan a los 12 meses sin renovación y un sistema de cámaras conlleva obligaciones legales que son tuyas.**',
        items: [
          'Lo que el sitio no destaca: según la [doc de privacidad](https://docs.fregata.app/reference/privacy-and-telemetry/), la señal de licencia no se puede desactivar mientras la app esté activada, la telemetría viene activada por defecto (se desactiva con una variable de entorno) y reiniciar tras más de 7 días sin conexión requiere red.',
          'Límites conocidos: los Mac con Intel no son compatibles; la app se vende solo en fregata.app, no en la Mac App Store; y el [seguimiento de GitHub](https://github.com/3rdBitLabs/Fregata/issues) mostraba 2 puntos abiertos el 26 de diciembre de 2026, entre ellos una petición de guardar valores de entorno sensibles en el llavero de macOS.',
          'Ten cuidado: grabar a personas está regulado. Los [términos](https://fregata.app/terms) dicen que solo tú debes cumplir las leyes de videovigilancia, privacidad, empleo y aviso de grabación, y que Fregata no sustituye a un servicio de seguridad monitorizado. Entre las opciones de acceso remoto figura la redirección de puertos, mientras que el sitio recomienda una VPN como Tailscale.',
          'Alternativas: [Frigate](/es/power-local-llm/frigate-review), el motor de base, [Scrypted](/es/power-local-llm/scrypted-review), [Blue Iris](/es/power-local-llm/blue-iris-review) en Windows o [Viseron](/es/power-local-llm/viseron-review).',
          'Lo que añade esta página: datos de licencia y flujo de datos y el cuidado legal en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Fregata. Esto no es asesoramiento legal.',
      },
      overview: {
        id: 'what-is-fregata',
        title: '¿Qué es Fregata?',
        content: [
          '**Fregata es una app de macOS de 3rd Bit Labs que envuelve el motor NVR de código abierto Frigate en una aplicación de Mac firmada y notarizada, sin Docker ni configuración por terminal.** Según el sitio, el núcleo Python de Frigate es de código abierto, mientras que el port a macOS, las optimizaciones para Apple Silicon y la marca Fregata son propietarios. Vive en la barra de menús y sirve la interfaz web de Frigate.',
          'El sitio del producto es [fregata.app](https://fregata.app), la documentación está en [docs.fregata.app](https://docs.fregata.app) y las versiones aparecen en el [repositorio de GitHub](https://github.com/3rdBitLabs/Fregata). Según los términos, Fregata es un producto derivado independiente, sin afiliación ni respaldo de Frigate, Inc. Existe una app complementaria gratuita, Fregata Mobile, para iPhone, iPad y Apple Watch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Fregata se descarga directamente del desarrollador; hay una prueba gratuita de 30 días y después una licencia única de 10 $.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac, Apple Silicon',
            'Cómo conseguirlo': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg) (macOS 14 o superior)',
          },
          {
            'Opción': 'Prueba y licencia',
            'Cómo conseguirlo': '[fregata.app](https://fregata.app): prueba de 30 días, luego 10 $ con 12 meses de actualizaciones',
          },
          {
            'Opción': 'Documentación',
            'Cómo conseguirlo': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            'Opción': 'Términos',
            'Cómo conseguirlo': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            'Opción': 'Versiones',
            'Cómo conseguirlo': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            'Opción': 'App móvil complementaria',
            'Cómo conseguirlo': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: 'Versión revisada: 0.18.4.0, publicada el 14 de diciembre de 2026 según la página de versiones de GitHub, la última actualización del proyecto en el momento de la comprobación. La descarga pesa unos 484 MB según el servidor de versiones; el desarrollador indica unos 2 GB de disco libre para la app y el modelo incluido, más espacio para grabaciones. PromptQuorum no descargó ni ejecutó el instalador. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Fregata necesita un Mac con Apple Silicon y macOS 14 o superior; el desarrollador publica espacio en disco pero ningún mínimo de RAM.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'Apple Silicon (M1 o posterior); Intel no es compatible',
          },
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': '14 (Sonoma) o superior; las funciones de Apple Intelligence requieren 27 o superior',
          },
          {
            Elemento: 'Disco',
            'Lo que dicen las fuentes': 'Unos 2 GB para app y modelo; grabaciones por defecto en ~/Fregata/media/',
          },
          {
            Elemento: 'Cámaras',
            'Lo que dicen las fuentes': 'Cualquier cámara RTSP; go2rtc gestiona ONVIF, RTMP, HLS y WebRTC',
          },
          {
            Elemento: 'Red',
            'Lo que dicen las fuentes': 'Conexión cableada o inalámbrica sólida a las cámaras',
          },
          {
            Elemento: 'Licencia',
            'Lo que dicen las fuentes': 'Activación en línea; reiniciar tras más de 7 días sin conexión requiere red',
          },
        ],
        note: 'No se publica ningún mínimo de RAM, así que el rendimiento con muchas cámaras en tu Mac es desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del sitio web o la doc; nada se ha probado.**',
        ],
        items: [
          '**Detección en el Neural Engine.** Un detector Core ML con el modelo YOLOv9-tiny incluido, que el sitio sitúa en torno a 1 a 4 ms por fotograma; también se admiten modelos Frigate+ y ONNX propios.',
          '**Grabación.** Grabación continua, por movimiento, de alertas y de detecciones con retención en días, guardada por defecto en ~/Fregata/media/.',
          '**Transmisión adaptativa.** Transcodificación HLS opcional en el motor multimedia del Mac para conexiones lentas, que según la doc no está en el Frigate original.',
          '**Apple Home.** Las cámaras pueden aparecer en la app Casa, con HomeKit Secure Video opcional en iCloud, que requiere un plan iCloud+.',
          '**Integraciones.** Home Assistant mediante la integración de Frigate y MQTT, según la doc.',
          '**GenAI opcional.** Desde macOS 27 un proveedor de Apple Intelligence se ejecuta en el Mac; otros proveedores de GenAI requieren tus propias claves.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, las transmisiones de cámaras y las grabaciones viven en tu Mac y tu red, y los servidores de Fregata nunca ven vídeo, URL de cámaras ni eventos de detección.** Lo que sale es una señal de licencia firmada con un identificador de hardware cifrado, telemetría técnica opcional como modelo de Mac, número de cámaras y tiempo de detección, y una consulta anónima diaria del manifiesto de actualizaciones.',
          'La [doc](https://docs.fregata.app/reference/privacy-and-telemetry/) dice que la telemetría viene activada por defecto y se apaga con la variable de entorno FREGATA_TELEMETRY_DISABLED, mientras que la señal de licencia no. Apple Home está desactivado hasta que lo actives; activado, el vídeo llega a tus dispositivos Apple y, para ver fuera de casa y HomeKit Secure Video, a los servicios de Apple.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha leído el código en profundidad ni inspeccionado el tráfico de red.',
          },
          {
            type: 'warning',
            text: 'Las cámaras y las grabaciones están reguladas por ley. Según dónde vivas, pueden aplicarse normas de aviso, consentimiento, grabación de audio y laborales, y grabar la propiedad de un vecino o el espacio público puede ser ilícito, también según la normativa europea de protección de datos. Los términos de Fregata dicen que solo tú eres responsable de cumplirlas, y 3rd Bit Labs no ofrece asesoramiento legal. Esto no es asesoramiento legal; consulta a un abogado o a tu autoridad de protección de datos.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Dueños de Mac con Apple Silicon** que quieren un grabador de cámaras local sin Docker y aceptan una app propietaria.',
          '**Usuarios de Frigate en Mac** que quieren el mismo motor como app nativa, según la guía de migración del desarrollador.',
          '**Usuarios de Apple Home** que quieren sus cámaras en la app Casa y un precio único en lugar de una suscripción por cámara.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de detección y velocidad.** La cifra de 1 a 4 ms y las afirmaciones de precisión del desarrollador no fueron medidas por PromptQuorum.',
          '**Declaraciones de privacidad.** Las descripciones de la señal de licencia y la telemetría no se contrastaron con el tráfico de red.',
          '**Necesidades de hardware.** No se publica ningún mínimo de RAM.',
          '**Soporte a largo plazo.** Las actualizaciones pasados 12 meses requieren renovación y, según los términos, las funciones no están garantizadas indefinidamente.',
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
            Plataformas: 'Linux, Mac (Docker)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'El motor de código abierto de base; se ejecuta en Docker',
          },
          {
            App: '[Scrypted](/es/power-local-llm/scrypted-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / mixta',
            'Diferencia clave': 'Centro de cámaras de muchas marcas; su plugin NVR es de pago',
          },
          {
            App: '[Blue Iris](/es/power-local-llm/blue-iris-review)',
            Plataformas: 'Windows',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'Grabador para Windows con IA integrada; sin versión para Mac',
          },
          {
            App: '[Viseron](/es/power-local-llm/viseron-review)',
            Plataformas: 'Linux, autoalojado',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Grabador en Docker con detección local',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en cada ficha. Ninguna se probó frente a Fregata.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Fregata sin conexión?',
            a: 'Según la doc, Fregata sigue funcionando sin internet mientras la app permanezca abierta, pero reiniciar tras más de 7 días sin conexión requiere red para reactivarla. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Qué incluye la licencia de 10 $?',
            a: 'Según los términos, 12 meses de actualizaciones, uso personal y profesional, sin cuota por cámara y hasta tres traslados de licencia entre Mac cada 30 días. Las versiones publicadas en ese plazo siguen funcionando después.',
          },
          {
            q: '¿Es Fregata de código abierto?',
            a: 'No del todo. Según el sitio, el núcleo de Frigate es de código abierto, mientras que el port a macOS, las optimizaciones para Apple Silicon y la marca Fregata son propietarios.',
          },
          {
            q: '¿Quién desarrolla Fregata?',
            a: '3rd Bit Labs LLC según los términos, que se rigen por la ley de Nuevo México; por eso el directorio muestra una bandera de Estados Unidos basada en esa cláusula.',
          },
          {
            q: '¿Cuál es la última versión de Fregata?',
            a: 'La última versión en GitHub es la [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0), publicada el 14 de diciembre de 2026 y basada en Frigate 0.18.4. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Fregata es una envoltura propietaria de Frigate para Mac, actualizada con frecuencia, que según su desarrollador ejecuta la detección en el Neural Engine y mantiene el vídeo en tu Mac por 10 $ únicos. En contra, su señal de licencia no se puede desactivar, las actualizaciones duran 12 meses, los Mac con Intel quedan fuera y ninguna afirmación de velocidad o privacidad se probó aquí. Además, usar cámaras conlleva obligaciones legales que son tuyas. Lee los términos y la política de privacidad y prueba después los 30 días gratuitos con cámaras que tengas derecho a grabar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Fregata](https://fregata.app) — resumen del producto, comprobado el 26 de diciembre de 2026.',
          '[Términos de Fregata](https://fregata.app/terms) — licencia, precio, ley aplicable y responsabilidades del usuario.',
          '[Política de privacidad de Fregata](https://fregata.app/privacy) — datos enviados al desarrollador.',
          '[Documentación de Fregata](https://docs.fregata.app) — requisitos, retención, telemetría y Apple Home.',
          '[Fregata en GitHub](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — notas de la versión v0.18.4.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Frigate](/es/power-local-llm/frigate-review) — el motor de código abierto en el que se basa Fregata.',
          '[Análisis de Scrypted](/es/power-local-llm/scrypted-review) — un centro de cámaras con plugin NVR de pago.',
          '[Análisis de Blue Iris](/es/power-local-llm/blue-iris-review) — un grabador de cámaras para Windows con IA integrada.',
          '[Análisis de Viseron](/es/power-local-llm/viseron-review) — un grabador autoalojado con detección local.',
          '[Directorio de apps de IA local](/es/directory)',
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
    theme: 'Overview & Reference',
    title: 'Avis Fregata : NVR Mac, licence vérifiée toutes les 6 heures',
    seoTitle: 'Fregata : NVR Mac, licence vérifiée toutes les 6 heures',
    intro: 'Fregata est un enregistreur vidéo réseau natif pour macOS qui, selon son éditeur 3rd Bit Labs, repose sur le moteur open source Frigate et exécute la détection d’objets sur l’Apple Neural Engine. Cet avis s’appuie sur le site, les conditions, la politique de confidentialité, la documentation et la version GitHub lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'Fregata exécute Frigate sur le Neural Engine pour 10 $. Selon sa doc, la vérification de licence est impossible à couper ; mises à jour 12 mois.',
    twitterDescription: 'Fregata exécute Frigate sur le Neural Engine pour 10 $. Selon sa doc, la vérification de licence est impossible à couper ; mises à jour 12 mois.',
    audience: 'Propriétaires de Mac qui veulent un enregistreur de caméras local avec détection sur l’appareil et doivent connaître les conditions de licence, ce que l’app envoie et la prudence juridique qu’exigent les caméras.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'avis Fregata',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata licence heartbeat',
      'NVR Mac Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata (version 0.18.4.0, publiée le 14 décembre 2026) est un enregistreur de caméras propriétaire pour macOS sur Apple Silicon, avec une licence unique à 10 $ ; selon sa doc, son signal de licence atteint les serveurs de l’éditeur environ toutes les six heures et ne peut pas être désactivé tant que l’app reste activée.** Tout ce qui est décrit ici est déclaré par le projet.',
    quickAnswerTop: {
      fr: {
        question: 'Fregata envoie-t-il quelque chose à l’extérieur, et que donnent les 10 $ ?',
        answer: 'Selon la politique de confidentialité et la doc, les flux de caméras et les enregistrements restent sur votre Mac, mais un signal de licence signé part environ toutes les six heures, la télémétrie est activée par défaut mais peut être coupée, et une vérification de mise à jour a lieu chaque jour. La licence à 10 $ couvre 12 mois de mises à jour ; les versions installées continuent de fonctionner ensuite.',
        bullets: [
          'Exige macOS 14 ou plus récent sur Apple Silicon ; les Mac Intel ne sont pas pris en charge.',
          'La détection tourne sur l’Apple Neural Engine, selon l’éditeur, avec toute caméra RTSP.',
          'Un essai gratuit de 30 jours débloque toutes les fonctions ; l’éditeur propose un remboursement sous 14 jours.',
          'Vous êtes responsable du droit applicable aux caméras et aux enregistrements ; les conditions le disent.',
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
        label: 'Avant d’installer Fregata',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Fregata ?',
        anchor: 'what-is-fregata',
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
        label: 'Flux de données et confidentialité',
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
            text: 'Fregata est une app Mac native qui exécute l’enregistreur de caméras Frigate avec détection d’objets sur l’Apple Neural Engine, vendue contre un paiement unique.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez comme n’importe quelle app Mac, ajoutez des caméras RTSP, et l’app enregistre la vidéo et détecte personnes et objets sur votre Mac, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 0.18.4.0 est sortie le 14 décembre 2026, la dernière de plusieurs versions depuis le 24 novembre ; aucun avertissement de projet abandonné.',
          'Prix : 10 $ une fois, avec 12 mois de mises à jour ; selon le site, la prolongation d’un an coûte aussi 10 $.',
          'Matériel : macOS 14 ou plus récent, Apple Silicon, environ 2 Go d’espace disque pour l’app et le modèle fourni.',
          'Éditeur : 3rd Bit Labs LLC ; les conditions relèvent du droit du Nouveau-Mexique.',
          'Base : site, conditions, politique de confidentialité, doc et version GitHub lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Fregata. Les affirmations sur la vitesse, la qualité de détection et la confidentialité viennent de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Fregata',
        content: '**Fregata exige une vérification de licence récurrente pour rester activé, les mises à jour s’arrêtent après 12 mois sans renouvellement, et un système de caméras entraîne des obligations juridiques qui vous incombent.**',
        items: [
          'Ce que le site ne met pas en avant : selon la [doc de confidentialité](https://docs.fregata.app/reference/privacy-and-telemetry/), le signal de licence ne peut pas être désactivé tant que l’app est activée, la télémétrie est activée par défaut (désactivation par variable d’environnement) et un redémarrage après plus de 7 jours hors ligne exige une connexion réseau.',
          'Limites connues : les Mac Intel ne sont pas pris en charge ; l’app est vendue uniquement sur fregata.app, pas sur le Mac App Store ; et le [suivi GitHub](https://github.com/3rdBitLabs/Fregata/issues) montrait 2 points ouverts le 26 décembre 2026, dont une demande de stocker les valeurs d’environnement sensibles dans le trousseau macOS.',
          'Prudence : filmer des personnes est réglementé. Les [conditions](https://fregata.app/terms) précisent que vous seul devez respecter les lois sur la vidéosurveillance, la vie privée, l’emploi et l’information sur l’enregistrement, et que Fregata ne remplace pas un service de sécurité surveillé. Parmi les options d’accès à distance figure la redirection de ports, alors que le site recommande un VPN comme Tailscale.',
          'Alternatives : [Frigate](/fr/power-local-llm/frigate-review), le moteur sous-jacent, [Scrypted](/fr/power-local-llm/scrypted-review), [Blue Iris](/fr/power-local-llm/blue-iris-review) sous Windows ou [Viseron](/fr/power-local-llm/viseron-review).',
          'Ce que cette page ajoute : faits de licence et de flux de données et prudence juridique au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Fregata. Ceci ne constitue pas un conseil juridique.',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'Qu’est-ce que Fregata ?',
        content: [
          '**Fregata est une app macOS de 3rd Bit Labs qui enveloppe le moteur NVR open source Frigate dans une application Mac signée et notariée, sans Docker ni installation au terminal.** Selon le site, le cœur Python de Frigate est open source, tandis que le portage macOS, les optimisations Apple Silicon et la marque Fregata sont propriétaires. Elle vit dans la barre des menus et sert l’interface web de Frigate.',
          'Le site produit est [fregata.app](https://fregata.app), la documentation est sur [docs.fregata.app](https://docs.fregata.app), et les versions figurent dans le [dépôt GitHub](https://github.com/3rdBitLabs/Fregata). Selon les conditions, Fregata est un produit dérivé indépendant, non affilié ni approuvé par Frigate, Inc. Une app compagnon gratuite, Fregata Mobile, existe pour iPhone, iPad et Apple Watch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Fregata se télécharge directement chez l’éditeur ; un essai gratuit de 30 jours précède une licence unique de 10 $.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'Comment l’obtenir': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg) (macOS 14 ou plus récent)',
          },
          {
            Option: 'Essai et licence',
            'Comment l’obtenir': '[fregata.app](https://fregata.app) : essai de 30 jours, puis 10 $ avec 12 mois de mises à jour',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            Option: 'Conditions',
            'Comment l’obtenir': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            Option: 'Versions',
            'Comment l’obtenir': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            Option: 'App mobile compagnon',
            'Comment l’obtenir': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: 'Version examinée : 0.18.4.0, publiée le 14 décembre 2026 selon la page de version GitHub, soit la dernière mise à jour amont au moment de la vérification. Le téléchargement pèse environ 484 Mo selon l’hôte des versions ; l’éditeur indique environ 2 Go d’espace libre pour l’app et le modèle fourni, plus la place des enregistrements. PromptQuorum n’a ni téléchargé ni exécuté l’installeur. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Fregata exige un Mac Apple Silicon sous macOS 14 ou plus récent ; l’éditeur publie l’espace disque mais aucun minimum de RAM.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'Apple Silicon (M1 ou plus récent) ; Intel non pris en charge',
          },
          {
            'Élément': 'macOS',
            'Ce que disent les sources': '14 (Sonoma) ou plus récent ; les fonctions Apple Intelligence exigent 27 ou plus',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'Environ 2 Go pour l’app et le modèle ; enregistrements par défaut dans ~/Fregata/media/',
          },
          {
            'Élément': 'Caméras',
            'Ce que disent les sources': 'Toute caméra RTSP ; go2rtc gère ONVIF, RTMP, HLS et WebRTC',
          },
          {
            'Élément': 'Réseau',
            'Ce que disent les sources': 'Liaison filaire ou sans fil solide vers les caméras',
          },
          {
            'Élément': 'Licence',
            'Ce que disent les sources': 'Activation en ligne ; redémarrage après plus de 7 jours hors ligne : réseau requis',
          },
        ],
        note: 'Aucun minimum de RAM n’est publié ; les performances avec de nombreuses caméras sur votre Mac sont donc inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou de la doc ; aucun n’a été testé.**',
        ],
        items: [
          '**Détection sur le Neural Engine.** Un détecteur Core ML avec le modèle YOLOv9-tiny fourni, que le site situe autour de 1 à 4 ms par image ; les modèles Frigate+ et ONNX personnalisés sont aussi pris en charge.',
          '**Enregistrement.** Séquences continues, de mouvement, d’alerte et de détection avec conservation en jours, stockées par défaut sous ~/Fregata/media/.',
          '**Streaming adaptatif.** Transcodage HLS optionnel sur le moteur multimédia du Mac pour les connexions lentes, absent de Frigate d’origine selon la doc.',
          '**Apple Home.** Les caméras peuvent apparaître dans l’app Maison, avec en option HomeKit Secure Video dans iCloud, qui exige une offre iCloud+.',
          '**Intégrations.** Home Assistant via l’intégration Frigate et MQTT, selon la doc.',
          '**GenAI optionnelle.** À partir de macOS 27, un fournisseur Apple Intelligence tourne sur le Mac ; les autres fournisseurs GenAI exigent vos propres clés.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, les flux de caméras et les enregistrements restent sur votre Mac et votre réseau, et les serveurs de Fregata ne voient ni vidéo, ni URL de caméra, ni événements de détection.** Ce qui sort : un signal de licence signé avec identifiant matériel haché, une télémétrie technique optionnelle (modèle de Mac, nombre de caméras, temps de détection) et une requête anonyme quotidienne du manifeste de mise à jour.',
          'La [doc](https://docs.fregata.app/reference/privacy-and-telemetry/) indique que la télémétrie est activée par défaut et peut être coupée avec la variable d’environnement FREGATA_TELEMETRY_DISABLED, contrairement au signal de licence. Apple Home est désactivé tant que vous ne l’activez pas ; activé, la vidéo atteint vos appareils Apple et, pour l’accès hors du domicile et HomeKit Secure Video, les services d’Apple.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas lu le code en détail ni inspecté le trafic réseau.',
          },
          {
            type: 'warning',
            text: 'Les caméras et les enregistrements sont encadrés par la loi. Selon l’endroit où vous vivez, des règles d’information, de consentement, d’enregistrement sonore et de travail peuvent s’appliquer, et filmer la propriété d’un voisin ou l’espace public peut être illicite, y compris au regard du droit européen de la protection des données. Les conditions de Fregata disent que vous seul êtes responsable de leur respect, et 3rd Bit Labs ne donne aucun conseil juridique. Ceci ne constitue pas un conseil juridique ; consultez un avocat ou votre autorité de protection des données.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Propriétaires de Mac Apple Silicon** qui veulent un enregistreur de caméras local sans Docker et acceptent une app propriétaire.',
          '**Utilisateurs de Frigate sur Mac** qui veulent le même moteur sous forme d’app native, selon le guide de migration de l’éditeur.',
          '**Utilisateurs d’Apple Home** qui veulent leurs caméras dans l’app Maison et un prix unique plutôt qu’un abonnement par caméra.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité de détection et vitesse.** Le chiffre de 1 à 4 ms et les affirmations de précision de l’éditeur n’ont pas été mesurés par PromptQuorum.',
          '**Déclarations de confidentialité.** Les descriptions du signal de licence et de la télémétrie n’ont pas été comparées au trafic réseau.',
          '**Besoins matériels.** Aucun minimum de RAM n’est publié.',
          '**Support à long terme.** Les mises à jour au-delà de 12 mois exigent un renouvellement, et selon les conditions les fonctions ne sont pas garanties indéfiniment.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[Frigate](/fr/power-local-llm/frigate-review)',
            Plateformes: 'Linux, Mac (Docker)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Le moteur open source sous-jacent ; tourne dans Docker',
          },
          {
            App: '[Scrypted](/fr/power-local-llm/scrypted-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / mixte',
            'Différence clé': 'Hub de caméras multimarques ; son plugin NVR est payant',
          },
          {
            App: '[Blue Iris](/fr/power-local-llm/blue-iris-review)',
            Plateformes: 'Windows',
            'Prix / licence': 'Payant / code fermé',
            'Différence clé': 'Enregistreur Windows avec IA intégrée ; pas de version Mac',
          },
          {
            App: '[Viseron](/fr/power-local-llm/viseron-review)',
            Plateformes: 'Linux, auto-hébergé',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Enregistreur sous Docker avec détection locale',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune de ces apps n’a été testée face à Fregata.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Fregata fonctionne-t-il hors ligne ?',
            a: 'Selon la doc, Fregata continue de fonctionner sans internet tant que l’app reste lancée, mais un redémarrage après plus de 7 jours hors ligne exige une connexion pour réactiver. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Que comprend la licence à 10 $ ?',
            a: 'Selon les conditions, 12 mois de mises à jour, un usage personnel et professionnel, aucun frais par caméra et jusqu’à trois transferts de licence entre Mac par période de 30 jours. Les versions sorties pendant cette période continuent de fonctionner ensuite.',
          },
          {
            q: 'Fregata est-il open source ?',
            a: 'Pas entièrement. Selon le site, le cœur Frigate est open source, tandis que le portage macOS, les optimisations Apple Silicon et la marque Fregata sont propriétaires.',
          },
          {
            q: 'Qui édite Fregata ?',
            a: '3rd Bit Labs LLC selon les conditions, qui relèvent du droit du Nouveau-Mexique ; l’annuaire affiche donc un drapeau américain d’après cette clause de droit applicable.',
          },
          {
            q: 'Quelle est la dernière version de Fregata ?',
            a: 'La dernière version sur GitHub est la [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0), publiée le 14 décembre 2026 et fondée sur Frigate 0.18.4. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Fregata est une enveloppe Mac propriétaire de Frigate, activement mise à jour, qui, selon son éditeur, exécute la détection sur le Neural Engine et garde la vidéo sur votre Mac pour 10 $ une fois. En face, son signal de licence ne peut pas être désactivé, les mises à jour durent 12 mois, les Mac Intel sont exclus, et aucune affirmation de vitesse ou de confidentialité n’a été testée ici. L’usage de caméras entraîne en outre des obligations juridiques qui vous incombent. Lisez les conditions et la politique de confidentialité, puis essayez l’essai de 30 jours avec des caméras que vous avez le droit d’enregistrer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Fregata](https://fregata.app) — présentation du produit, vérifiée le 26 décembre 2026.',
          '[Conditions de Fregata](https://fregata.app/terms) — licence, prix, droit applicable et responsabilités de l’utilisateur.',
          '[Politique de confidentialité de Fregata](https://fregata.app/privacy) — données envoyées à l’éditeur.',
          '[Documentation de Fregata](https://docs.fregata.app) — prérequis, conservation, télémétrie et Apple Home.',
          '[Fregata sur GitHub](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — notes de la version v0.18.4.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Frigate](/fr/power-local-llm/frigate-review) — le moteur open source sur lequel repose Fregata.',
          '[Avis Scrypted](/fr/power-local-llm/scrypted-review) — un hub de caméras avec plugin NVR payant.',
          '[Avis Blue Iris](/fr/power-local-llm/blue-iris-review) — un enregistreur de caméras Windows avec IA intégrée.',
          '[Avis Viseron](/fr/power-local-llm/viseron-review) — un enregistreur auto-hébergé avec détection locale.',
          '[Annuaire des applications d’IA locale](/fr/directory)',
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
    theme: 'Overview & Reference',
    title: 'Fregata レビュー：6時間ごとにライセンス確認するMac用NVR',
    seoTitle: 'Fregata：6時間ごとにライセンス確認するMac用NVR',
    intro: 'Fregataは、開発元3rd Bit Labsによると、オープンソースのFrigateエンジンを土台にし、物体検出をApple Neural Engineで実行するmacOSネイティブのネットワークビデオレコーダーです。このレビューは、2026年12月26日に確認した公式サイト、利用規約、プライバシーポリシー、ドキュメント、GitHubリリースに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'FregataはFrigateをNeural Engineで動かし、買い切り10ドル。ドキュメントではライセンス確認は止められず、更新は12か月です。',
    twitterDescription: 'FregataはFrigateをNeural Engineで動かし、買い切り10ドル。ドキュメントではライセンス確認は止められず、更新は12か月です。',
    audience: '端末内で検出するローカルなカメラレコーダーを探すMacユーザーで、ライセンス条件、アプリが外部へ送る情報、カメラに必要な法的配慮を知りたい方。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'Fregata レビュー',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata ライセンス ハートビート',
      'Mac NVR Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata（バージョン0.18.4.0、2026年12月14日公開）は、Apple Silicon向けの独自仕様（プロプライエタリ）のmacOS用カメラレコーダーで、ライセンスは買い切り10ドルです。ドキュメントによると、ライセンスのハートビートは約6時間ごとに開発元のサーバーへ届き、アプリが有効化されている間は無効にできません。** ここに書いた動作はすべてプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Fregataは外部へ何かを送りますか？ 10ドルで何が得られますか？',
        answer: 'プライバシーポリシーとドキュメントによると、カメラの映像と録画はMacの中にとどまりますが、署名付きのライセンスハートビートが約6時間ごとに送られ、テレメトリは既定でオン（オフにも可能）、更新確認も毎日行われます。10ドルのライセンスは12か月分の更新を含み、インストール済みのバージョンはその後も動作します。',
        bullets: [
          'Apple SiliconのmacOS 14以降が必要で、Intel Macは非対応です。',
          '開発元によると、検出はApple Neural Engineで動き、RTSPカメラならどれでも使えます。',
          '30日間の無料試用で全機能が使え、開発元は14日以内の返金に対応しています。',
          'カメラと録画に関する法令の順守は利用者の責任であると、利用規約に明記されています。',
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
        label: 'Fregataをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Fregataとは？',
        anchor: 'what-is-fregata',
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
        label: 'データの流れとプライバシー',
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
            text: 'Fregataは、カメラレコーダーFrigateをApple Neural Engineでの物体検出付きで動かすネイティブMacアプリで、買い切りで販売されています。',
          },
          {
            type: 'plain-terms',
            text: '通常のMacアプリと同じようにインストールしてRTSPカメラを追加すると、開発元によれば、アプリがMac上で録画し、人や物体を検出します。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.18.4.0は2026年12月14日公開で、11月24日以降の複数リリースの最新です。放置プロジェクトの警告は出ていません。',
          '価格：買い切り10ドルで12か月分の更新付き。公式サイトによると、1年の更新延長も10ドルです。',
          'ハードウェア：macOS 14以降、Apple Silicon、アプリと同梱モデルに約2GBの空き容量。',
          '開発元：3rd Bit Labs LLC。利用規約の準拠法はニューメキシコ州法です。',
          '根拠：2026年12月26日に確認した公式サイト、利用規約、プライバシーポリシー、ドキュメント、GitHubリリース。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはFregataをインストール・実行・計測していません。速度、検出品質、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Fregataをインストールする前に',
        content: '**Fregataは有効状態を保つために定期的なライセンス確認が必要で、更新は更新延長をしないと12か月で終わり、カメラシステムには利用者自身が負う法的義務が伴います。**',
        items: [
          '公式サイトが前面に出していない点：[プライバシー関連ドキュメント](https://docs.fregata.app/reference/privacy-and-telemetry/)によると、アプリが有効化されている間はライセンスのハートビートを無効にできず、テレメトリは既定でオン（環境変数でオフ）で、7日を超えるオフライン後の再起動にはネットワーク接続が必要です。',
          '既知の制約：Intel Macは非対応で、アプリはMac App Storeではなくfregata.appでのみ販売されています。また[GitHubのトラッカー](https://github.com/3rdBitLabs/Fregata/issues)には2026年12月26日時点で2件が未解決で、その中に機密性のある環境変数をmacOSキーチェーンに保存する要望があります。',
          '注意：人を撮影・録画することは規制の対象です。[利用規約](https://fregata.app/terms)は、防犯カメラ、プライバシー、雇用、録画通知に関する法令を守る責任は利用者のみにあり、Fregataは監視サービスの代わりにならないと述べています。リモートアクセスの選択肢にはポート転送も挙げられていますが、公式サイトはTailscaleなどのVPNを推奨しています。',
          '代替：土台のエンジン[Frigate](/ja/power-local-llm/frigate-review)、[Scrypted](/ja/power-local-llm/scrypted-review)、Windowsの[Blue Iris](/ja/power-local-llm/blue-iris-review)、[Viseron](/ja/power-local-llm/viseron-review)。',
          'このページが加えるもの：ライセンスとデータの流れの事実、そして法的配慮を一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはFregataをインストールもテストもしていません。法的助言ではありません。',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'Fregataとは？',
        content: [
          '**Fregataは、3rd Bit Labsが提供するmacOSアプリで、オープンソースのNVRエンジンFrigateを、DockerやターミナルでのセットアップなしのMac用の署名・公証済みアプリとしてまとめたものです。** 公式サイトによると、FrigateのPythonコアはオープンソースで、macOS移植、Apple Silicon向け最適化、Fregataのブランドは独自仕様です。メニューバーに常駐し、Frigateのウェブ画面を提供します。',
          '製品サイトは[fregata.app](https://fregata.app)、ドキュメントは[docs.fregata.app](https://docs.fregata.app)、リリースは[GitHubリポジトリ](https://github.com/3rdBitLabs/Fregata)にあります。利用規約によると、FregataはFrigate, Inc.とは提携も推奨もされていない独立した派生製品です。iPhone、iPad、Apple Watch向けの無料の補助アプリFregata Mobileもあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Fregataは開発元から直接ダウンロードします。30日間の無料試用のあと、買い切り10ドルのライセンスになります。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'Mac、Apple Silicon',
            '入手方法': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg)（macOS 14以降）',
          },
          {
            '入手先': '試用とライセンス',
            '入手方法': '[fregata.app](https://fregata.app)：30日試用、その後10ドルで12か月分の更新',
          },
          {
            '入手先': 'ドキュメント',
            '入手方法': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            '入手先': '利用規約',
            '入手方法': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            '入手先': 'プライバシーポリシー',
            '入手方法': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            '入手先': 'リリース',
            '入手方法': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            '入手先': 'モバイル補助アプリ',
            '入手方法': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: '確認したバージョン：0.18.4.0。GitHubのリリースページによれば2026年12月14日公開で、確認時点での最新のアップストリーム更新です。ダウンロードサイズはリリース用ホストによると約484MBで、開発元はアプリと同梱モデルに約2GBの空き容量、加えて録画用の容量が必要としています。PromptQuorumはインストーラーをダウンロードも実行もしていません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**FregataにはmacOS 14以降のApple Silicon搭載Macが必要で、開発元はディスク容量は示していますが、最低RAMは公表していません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': 'Apple Silicon（M1以降）。Intelは非対応',
          },
          {
            '項目': 'macOS',
            '情報源の記載': '14（Sonoma）以降。Apple Intelligence機能は27以降',
          },
          {
            '項目': 'ディスク',
            '情報源の記載': 'アプリとモデルで約2GB。録画の既定の保存先は~/Fregata/media/',
          },
          {
            '項目': 'カメラ',
            '情報源の記載': 'RTSPカメラならどれでも可。go2rtcがONVIF、RTMP、HLS、WebRTCに対応',
          },
          {
            '項目': 'ネットワーク',
            '情報源の記載': 'カメラまで有線または安定した無線',
          },
          {
            '項目': 'ライセンス',
            '情報源の記載': 'オンラインで有効化。7日超のオフライン後の再起動にはネットワークが必要',
          },
        ],
        note: '最低RAMは公表されていないため、多数のカメラを接続したときのMacでの性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイトまたはドキュメントの記載で、テストはしていません。**',
        ],
        items: [
          '**Neural Engineでの検出。** 同梱のYOLOv9-tinyモデルを使うCore MLの検出器で、公式サイトは1フレームあたり約1〜4msとしています。Frigate+や独自のONNXモデルにも対応します。',
          '**録画。** 常時、動き、アラート、検出の各録画を日数単位の保持期間付きで管理し、既定では~/Fregata/media/に保存します。',
          '**アダプティブストリーミング。** 低速回線向けに、Macのメディアエンジンで行うHLSトランスコードを任意で使えます。ドキュメントによると、元のFrigateにはありません。',
          '**Apple Home。** カメラをホームアプリに表示でき、iCloud+プランが必要なHomeKitセキュアビデオでのiCloud録画も任意で使えます。',
          '**連携。** ドキュメントによると、FrigateのインテグレーションとMQTTでHome Assistantと連携します。',
          '**任意のGenAI。** macOS 27以降ではApple IntelligenceのプロバイダーがMac上で動作し、他のGenAIプロバイダーには自分のキーが必要です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、カメラの映像と録画はMacとネットワークの中にあり、Fregataのサーバーが映像、カメラのURL、検出イベントを見ることはありません。** 外へ出るのは、ハッシュ化したハードウェア識別子付きの署名付きライセンスハートビート、Macのモデル・カメラ台数・検出時間などの任意の技術テレメトリ、そして匿名の毎日の更新マニフェスト取得です。',
          '[ドキュメント](https://docs.fregata.app/reference/privacy-and-telemetry/)によると、テレメトリは既定でオンで、環境変数FREGATA_TELEMETRY_DISABLEDでオフにできますが、ハートビートはオフにできません。Apple Homeは有効にしない限りオフで、オンにすると映像はお持ちのAppleデバイスへ、外出先での視聴やHomeKitセキュアビデオではAppleのサービスへ届きます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
          {
            type: 'warning',
            text: 'カメラと録画は法律で規制されています。お住まいの地域によっては、告知、同意、音声録音、職場に関するルールが適用されることがあり、隣家の敷地や公共の場所を撮影すると違法になる場合があります。EUの個人データ保護法も同様です。Fregataの利用規約は、順守の責任は利用者のみにあるとし、3rd Bit Labsは法的助言を行いません。これは法的助言ではありません。弁護士やお住まいの地域のデータ保護当局にご相談ください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple Silicon搭載Macの持ち主**で、Dockerなしのローカルなカメラレコーダーが欲しく、独自仕様のアプリを許容できる方。',
          '**MacでFrigateを使っている人**で、開発元の移行ガイドによれば、同じエンジンをネイティブアプリとして使いたい方。',
          '**Apple Homeユーザー**で、カメラをホームアプリで見たく、カメラごとのサブスクリプションより買い切りを望む方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**検出品質と速度。** 開発元の1〜4msという数値や精度の主張は、PromptQuorumは計測していません。',
          '**プライバシーの説明。** ハートビートとテレメトリの説明は、ネットワーク通信と照合していません。',
          '**必要なハードウェア。** 最低RAMは公表されていません。',
          '**長期サポート。** 12か月を超える更新には延長が必要で、利用規約によれば機能が無期限に維持される保証もありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Frigate](/ja/power-local-llm/frigate-review)',
            '対応環境': 'Linux、Mac（Docker）',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '土台のオープンソースエンジン。Dockerで動作',
          },
          {
            'アプリ': '[Scrypted](/ja/power-local-llm/scrypted-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': 'フリーミアム / 混在',
            '主な違い': '多数のメーカーに対応するカメラハブ。NVRプラグインは有料',
          },
          {
            'アプリ': '[Blue Iris](/ja/power-local-llm/blue-iris-review)',
            '対応環境': 'Windows',
            '価格 / ライセンス': '有料 / クローズドソース',
            '主な違い': 'AI内蔵のWindows用レコーダー。Mac版なし',
          },
          {
            'アプリ': '[Viseron](/ja/power-local-llm/viseron-review)',
            '対応環境': 'Linux、セルフホスト',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ローカル検出付きのDockerベースのレコーダー',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式情報で確認してください。Fregataとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Fregataはオフラインで使えますか？',
            a: 'ドキュメントによると、アプリが起動している間はインターネットなしでも動作しますが、7日を超えるオフライン後の再起動では再有効化のためにネットワークが必要です。PromptQuorumは試していません。',
          },
          {
            q: '10ドルのライセンスには何が含まれますか？',
            a: '利用規約によると、12か月分の更新、個人・業務の両方での利用、カメラ台数ごとの料金なし、30日間にMac間で最大3回のライセンス移行が含まれます。その期間内に公開されたバージョンは、その後も使い続けられます。',
          },
          {
            q: 'Fregataはオープンソースですか？',
            a: '完全にはそうではありません。公式サイトによると、Frigateのコアはオープンソースですが、macOS移植、Apple Silicon向け最適化、Fregataのブランドは独自仕様です。',
          },
          {
            q: 'Fregataは誰が開発していますか？',
            a: '利用規約によると3rd Bit Labs LLCです。規約の準拠法はニューメキシコ州法で、ディレクトリはこの準拠法条項に基づいて米国の国旗を表示しています。',
          },
          {
            q: 'Fregataの最新バージョンは？',
            a: 'GitHubの最新リリースは[v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0)で、2026年12月14日公開、Frigate 0.18.4がベースです。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Fregataは、頻繁に更新されるFrigateの独自仕様のMac向けラッパーで、開発元によれば、検出をNeural Engineで行い、映像をMacの中にとどめます。価格は買い切り10ドルです。一方で、ライセンスのハートビートは無効にできず、更新は12か月で、Intel Macは対象外であり、速度やプライバシーに関する主張はここでは検証していません。カメラの利用には利用者自身が負う法的義務も伴います。利用規約とプライバシーポリシーを読み、録画する権限のあるカメラで30日間の試用をしてみてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Fregata公式サイト](https://fregata.app) — 製品概要、2026年12月26日確認。',
          '[Fregata利用規約](https://fregata.app/terms) — ライセンス、価格、準拠法、利用者の責任。',
          '[Fregataプライバシーポリシー](https://fregata.app/privacy) — 開発元に送られるデータ。',
          '[Fregataドキュメント](https://docs.fregata.app) — 要件、保持期間、テレメトリ、Apple Home。',
          '[GitHubのFregata](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — リリースv0.18.4.0のノート。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Frigateレビュー](/ja/power-local-llm/frigate-review) — Fregataの土台となるオープンソースエンジン。',
          '[Scryptedレビュー](/ja/power-local-llm/scrypted-review) — 有料NVRプラグインのあるカメラハブ。',
          '[Blue Irisレビュー](/ja/power-local-llm/blue-iris-review) — AI内蔵のWindows用カメラレコーダー。',
          '[Viseronレビュー](/ja/power-local-llm/viseron-review) — ローカル検出付きのセルフホスト型レコーダー。',
          '[ローカルAIアプリ一覧](/ja/directory)',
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
    theme: 'Overview & Reference',
    title: 'Análise do Fregata: NVR para Mac que confere a licença a cada 6 h',
    seoTitle: 'Fregata: NVR para Mac, licença conferida a cada 6 h',
    intro: 'O Fregata é um gravador de vídeo em rede nativo para macOS que, segundo a desenvolvedora 3rd Bit Labs, se baseia no motor de código aberto Frigate e executa a detecção de objetos no Apple Neural Engine. Esta análise se baseia no site, nos termos, na política de privacidade, na documentação e na versão do GitHub lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Fregata roda o Frigate no Neural Engine por US$ 10 únicos. Segundo a doc, a conferência de licença não pode ser desligada; atualizações por 12 meses.',
    twitterDescription: 'O Fregata roda o Frigate no Neural Engine por US$ 10 únicos. Segundo a doc, a conferência de licença não pode ser desligada; atualizações por 12 meses.',
    audience: 'Donos de Mac que querem um gravador de câmeras local com detecção no aparelho e precisam saber os termos de licença, o que o app envia e o cuidado jurídico que câmeras exigem.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'análise Fregata',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata licença heartbeat',
      'NVR Mac Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**O Fregata (versão 0.18.4.0, lançada em 14 de dezembro de 2026) é um gravador de câmeras proprietário para macOS em Apple Silicon com licença única de US$ 10; segundo a doc, o sinal de licença chega aos servidores da desenvolvedora cerca de a cada seis horas e não pode ser desativado enquanto o app estiver ativado.** Tudo o que é descrito aqui é declaração do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O Fregata envia algo para fora, e o que os US$ 10 compram?',
        answer: 'Segundo a política de privacidade e a doc, os fluxos das câmeras e as gravações ficam no seu Mac, mas um sinal de licença assinado sai cerca de a cada seis horas, a telemetria vem ligada por padrão mas pode ser desligada, e uma verificação de atualização roda por dia. A licença de US$ 10 cobre 12 meses de atualizações; as versões instaladas continuam funcionando depois.',
        bullets: [
          'Exige macOS 14 ou superior em Apple Silicon; Macs com Intel não são compatíveis.',
          'A detecção roda no Apple Neural Engine, segundo a desenvolvedora, com qualquer câmera RTSP.',
          'Um teste gratuito de 30 dias libera todos os recursos; a desenvolvedora oferece reembolso em 14 dias.',
          'Você é responsável pela lei sobre câmeras e gravações; os termos dizem isso.',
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
        label: 'Antes de instalar o Fregata',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Fregata?',
        anchor: 'what-is-fregata',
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
        label: 'Fluxo de dados e privacidade',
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
            text: 'O Fregata é um app nativo de Mac que executa o gravador de câmeras Frigate com detecção de objetos no Apple Neural Engine, vendido por pagamento único.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala como qualquer app de Mac, adiciona câmeras RTSP e o app grava vídeo e detecta pessoas e objetos no seu Mac, segundo a desenvolvedora.',
          },
        ],
        items: [
          'Manutenção: a versão 0.18.4.0 saiu em 14 de dezembro de 2026, a mais recente de várias desde 24 de novembro; sem aviso de projeto abandonado.',
          'Preço: US$ 10 únicos com 12 meses de atualizações; segundo o site, renovar por mais um ano custa também US$ 10.',
          'Hardware: macOS 14 ou superior, Apple Silicon, cerca de 2 GB de disco livre para o app e o modelo incluído.',
          'Desenvolvedora: 3rd Bit Labs LLC; os termos seguem a lei do Novo México.',
          'Base: site, termos, política de privacidade, doc e versão do GitHub lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Fregata. As afirmações sobre velocidade, qualidade de detecção e privacidade são da desenvolvedora.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Fregata',
        content: '**O Fregata precisa de uma conferência de licença recorrente para continuar ativado, as atualizações acabam após 12 meses sem renovação e um sistema de câmeras traz obrigações legais que são suas.**',
        items: [
          'O que o site não destaca: segundo a [doc de privacidade](https://docs.fregata.app/reference/privacy-and-telemetry/), o sinal de licença não pode ser desativado enquanto o app estiver ativado, a telemetria vem ligada por padrão (desligada por variável de ambiente) e reiniciar após mais de 7 dias offline exige rede.',
          'Limites conhecidos: Macs com Intel não são compatíveis; o app só é vendido em fregata.app, não na Mac App Store; e o [rastreador do GitHub](https://github.com/3rdBitLabs/Fregata/issues) mostrava 2 itens abertos em 26 de dezembro de 2026, entre eles um pedido para guardar valores de ambiente sensíveis no Keychain do macOS.',
          'Cuidado: gravar pessoas é regulado. Os [termos](https://fregata.app/terms) dizem que só você deve cumprir as leis de videovigilância, privacidade, trabalho e aviso de gravação, e que o Fregata não substitui um serviço de segurança monitorado. Entre as opções de acesso remoto está o redirecionamento de portas, enquanto o site recomenda uma VPN como o Tailscale.',
          'Alternativas: [Frigate](/pt/power-local-llm/frigate-review), o motor por baixo, [Scrypted](/pt/power-local-llm/scrypted-review), [Blue Iris](/pt/power-local-llm/blue-iris-review) no Windows ou [Viseron](/pt/power-local-llm/viseron-review).',
          'O que esta página acrescenta: fatos de licença e fluxo de dados e o cuidado jurídico em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Fregata. Isto não é aconselhamento jurídico.',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'O que é o Fregata?',
        content: [
          '**O Fregata é um app de macOS da 3rd Bit Labs que envolve o motor NVR de código aberto Frigate em um aplicativo de Mac assinado e notarizado, sem Docker nem configuração por terminal.** Segundo o site, o núcleo Python do Frigate é de código aberto, enquanto o port para macOS, as otimizações para Apple Silicon e a marca Fregata são proprietários. Ele fica na barra de menus e serve a interface web do Frigate.',
          'O site do produto é [fregata.app](https://fregata.app), a documentação está em [docs.fregata.app](https://docs.fregata.app) e as versões aparecem no [repositório do GitHub](https://github.com/3rdBitLabs/Fregata). Segundo os termos, o Fregata é um produto derivado independente, sem afiliação nem aval da Frigate, Inc. Existe um app complementar gratuito, o Fregata Mobile, para iPhone, iPad e Apple Watch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Fregata é um download direto da desenvolvedora; há um teste gratuito de 30 dias e depois uma licença única de US$ 10.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac, Apple Silicon',
            'Como obter': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg) (macOS 14 ou superior)',
          },
          {
            'Opção': 'Teste e licença',
            'Como obter': '[fregata.app](https://fregata.app): teste de 30 dias, depois US$ 10 com 12 meses de atualizações',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            'Opção': 'Termos',
            'Como obter': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            'Opção': 'Versões',
            'Como obter': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            'Opção': 'App móvel complementar',
            'Como obter': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: 'Versão analisada: 0.18.4.0, publicada em 14 de dezembro de 2026 segundo a página de versões do GitHub, a atualização mais recente do projeto no momento da verificação. O download tem cerca de 484 MB segundo o servidor de versões; a desenvolvedora indica cerca de 2 GB de disco livre para o app e o modelo incluído, mais espaço para gravações. A PromptQuorum não baixou nem executou o instalador. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Fregata precisa de um Mac com Apple Silicon e macOS 14 ou superior; a desenvolvedora publica espaço em disco, mas nenhum mínimo de RAM.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que as fontes dizem': 'Apple Silicon (M1 ou posterior); Intel não é compatível',
          },
          {
            Item: 'macOS',
            'O que as fontes dizem': '14 (Sonoma) ou superior; os recursos do Apple Intelligence exigem 27 ou superior',
          },
          {
            Item: 'Disco',
            'O que as fontes dizem': 'Cerca de 2 GB para app e modelo; gravações por padrão em ~/Fregata/media/',
          },
          {
            Item: 'Câmeras',
            'O que as fontes dizem': 'Qualquer câmera RTSP; o go2rtc lida com ONVIF, RTMP, HLS e WebRTC',
          },
          {
            Item: 'Rede',
            'O que as fontes dizem': 'Conexão cabeada ou sem fio estável até as câmeras',
          },
          {
            Item: 'Licença',
            'O que as fontes dizem': 'Ativação online; reiniciar após mais de 7 dias offline exige rede',
          },
        ],
        note: 'Nenhum mínimo de RAM é publicado, então o desempenho com muitas câmeras no seu Mac é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou da doc; nenhum foi testado.**',
        ],
        items: [
          '**Detecção no Neural Engine.** Um detector Core ML com o modelo YOLOv9-tiny incluído, que o site situa em torno de 1 a 4 ms por quadro; modelos Frigate+ e ONNX próprios também são aceitos.',
          '**Gravação.** Gravação contínua, por movimento, de alertas e de detecções com retenção em dias, guardada por padrão em ~/Fregata/media/.',
          '**Streaming adaptativo.** Transcodificação HLS opcional no motor de mídia do Mac para conexões lentas, que segundo a doc não existe no Frigate original.',
          '**Apple Home.** As câmeras podem aparecer no app Casa, com HomeKit Secure Video opcional no iCloud, que exige um plano iCloud+.',
          '**Integrações.** Home Assistant pela integração do Frigate e MQTT, segundo a doc.',
          '**GenAI opcional.** A partir do macOS 27 um provedor do Apple Intelligence roda no Mac; outros provedores de GenAI exigem suas próprias chaves.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, os fluxos das câmeras e as gravações ficam no seu Mac e na sua rede, e os servidores do Fregata nunca veem vídeo, URLs de câmeras nem eventos de detecção.** O que sai é um sinal de licença assinado com identificador de hardware em hash, telemetria técnica opcional como modelo do Mac, número de câmeras e tempo de detecção, e uma consulta anônima diária do manifesto de atualização.',
          'A [doc](https://docs.fregata.app/reference/privacy-and-telemetry/) diz que a telemetria vem ligada por padrão e pode ser desligada com a variável de ambiente FREGATA_TELEMETRY_DISABLED, ao contrário do sinal de licença. O Apple Home fica desligado até você ativá-lo; ativado, o vídeo chega aos seus dispositivos Apple e, para ver fora de casa e no HomeKit Secure Video, aos serviços da Apple.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da desenvolvedora, não resultados de auditoria. A PromptQuorum não leu o código em profundidade nem inspecionou o tráfego de rede.',
          },
          {
            type: 'warning',
            text: 'Câmeras e gravações são reguladas por lei. Dependendo de onde você mora, podem valer regras de aviso, consentimento, gravação de áudio e de trabalho, e filmar a propriedade de um vizinho ou o espaço público pode ser ilícito, inclusive pela lei de proteção de dados da UE. Os termos do Fregata dizem que só você é responsável por cumpri-las, e a 3rd Bit Labs não dá aconselhamento jurídico. Isto não é aconselhamento jurídico; consulte um advogado ou a autoridade de proteção de dados.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de Mac com Apple Silicon** que querem um gravador de câmeras local sem Docker e aceitam um app proprietário.',
          '**Usuários do Frigate no Mac** que querem o mesmo motor como app nativo, segundo o guia de migração da desenvolvedora.',
          '**Usuários do Apple Home** que querem as câmeras no app Casa e um preço único em vez de assinatura por câmera.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade de detecção e velocidade.** O número de 1 a 4 ms e as afirmações de precisão da desenvolvedora não foram medidos pela PromptQuorum.',
          '**Declarações de privacidade.** As descrições do sinal de licença e da telemetria não foram conferidas com o tráfego de rede.',
          '**Necessidades de hardware.** Nenhum mínimo de RAM é publicado.',
          '**Suporte de longo prazo.** Atualizações após 12 meses exigem renovação e, segundo os termos, os recursos não são garantidos indefinidamente.',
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
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Frigate](/pt/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac (Docker)',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'O motor de código aberto por baixo; roda em Docker',
          },
          {
            App: '[Scrypted](/pt/power-local-llm/scrypted-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / mista',
            'Diferença principal': 'Central de câmeras de muitas marcas; o plugin NVR é pago',
          },
          {
            App: '[Blue Iris](/pt/power-local-llm/blue-iris-review)',
            Plataformas: 'Windows',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'Gravador para Windows com IA integrada; sem versão para Mac',
          },
          {
            App: '[Viseron](/pt/power-local-llm/viseron-review)',
            Plataformas: 'Linux, auto-hospedado',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Gravador em Docker com detecção local',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas em cada página. Nenhum foi testado contra o Fregata.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Fregata funciona offline?',
            a: 'Segundo a doc, o Fregata continua funcionando sem internet enquanto o app estiver aberto, mas reiniciar após mais de 7 dias offline exige rede para reativar. A PromptQuorum não testou isso.',
          },
          {
            q: 'O que a licença de US$ 10 inclui?',
            a: 'Segundo os termos, 12 meses de atualizações, uso pessoal e comercial, sem taxa por câmera e até três transferências de licença entre Macs a cada 30 dias. As versões lançadas nesse período continuam funcionando depois.',
          },
          {
            q: 'O Fregata é de código aberto?',
            a: 'Não totalmente. Segundo o site, o núcleo do Frigate é de código aberto, enquanto o port para macOS, as otimizações para Apple Silicon e a marca Fregata são proprietários.',
          },
          {
            q: 'Quem desenvolve o Fregata?',
            a: 'A 3rd Bit Labs LLC, segundo os termos, que seguem a lei do Novo México; por isso o diretório mostra uma bandeira dos Estados Unidos com base nessa cláusula.',
          },
          {
            q: 'Qual é a versão mais recente do Fregata?',
            a: 'A versão mais recente no GitHub é a [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0), publicada em 14 de dezembro de 2026 e baseada no Frigate 0.18.4. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Fregata é um invólucro proprietário do Frigate para Mac, atualizado com frequência, que segundo a desenvolvedora executa a detecção no Neural Engine e mantém o vídeo no seu Mac por US$ 10 únicos. Em contrapartida, o sinal de licença não pode ser desativado, as atualizações duram 12 meses, Macs com Intel ficam de fora e nenhuma afirmação de velocidade ou privacidade foi testada aqui. Além disso, usar câmeras traz obrigações legais que são suas. Leia os termos e a política de privacidade e depois experimente os 30 dias gratuitos com câmeras que você tem o direito de gravar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Fregata](https://fregata.app) — resumo do produto, verificado em 26 de dezembro de 2026.',
          '[Termos do Fregata](https://fregata.app/terms) — licença, preço, lei aplicável e responsabilidades do usuário.',
          '[Política de privacidade do Fregata](https://fregata.app/privacy) — dados enviados à desenvolvedora.',
          '[Documentação do Fregata](https://docs.fregata.app) — requisitos, retenção, telemetria e Apple Home.',
          '[Fregata no GitHub](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — notas da versão v0.18.4.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Frigate](/pt/power-local-llm/frigate-review) — o motor de código aberto em que o Fregata se baseia.',
          '[Análise do Scrypted](/pt/power-local-llm/scrypted-review) — uma central de câmeras com plugin NVR pago.',
          '[Análise do Blue Iris](/pt/power-local-llm/blue-iris-review) — um gravador de câmeras para Windows com IA integrada.',
          '[Análise do Viseron](/pt/power-local-llm/viseron-review) — um gravador auto-hospedado com detecção local.',
          '[Diretório de apps de IA local](/pt/directory)',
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
    theme: 'Overview & Reference',
    title: 'مراجعة Fregata: مسجّل كاميرات لماك يفحص الترخيص كل 6 ساعات',
    seoTitle: 'Fregata: مسجّل كاميرات لماك يفحص الترخيص كل 6 ساعات',
    intro: 'Fregata مسجّل فيديو شبكي أصلي لنظام macOS، وبحسب مطوّره 3rd Bit Labs يقوم على محرك Frigate مفتوح المصدر وينفّذ كشف الأجسام على Apple Neural Engine. تستند هذه المراجعة إلى الموقع والشروط وسياسة الخصوصية والوثائق وإصدار GitHub التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يشغّل Fregata محرك Frigate على Neural Engine بسعر 10 دولارات لمرة واحدة. تقول الوثائق إن فحص الترخيص لا يمكن إيقافه، والتحديثات 12 شهرًا.',
    twitterDescription: 'يشغّل Fregata محرك Frigate على Neural Engine بسعر 10 دولارات لمرة واحدة. تقول الوثائق إن فحص الترخيص لا يمكن إيقافه، والتحديثات 12 شهرًا.',
    audience: 'مالكو أجهزة ماك الذين يريدون مسجّل كاميرات محليًا بكشف على الجهاز ويحتاجون إلى معرفة شروط الترخيص وما يرسله التطبيق والحذر القانوني الذي تتطلبه الكاميرات.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'مراجعة Fregata',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata ترخيص heartbeat',
      'NVR Mac Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata (الإصدار 0.18.4.0 الصادر في 14 ديسمبر 2026) مسجّل كاميرات مملوك الملكية لنظام macOS على Apple Silicon بترخيص لمرة واحدة بسعر 10 دولارات؛ وبحسب وثائقه تصل نبضة الترخيص إلى خوادم المطوّر نحو كل ست ساعات ولا يمكن تعطيلها ما دام التطبيق مفعّلًا.** كل ما يُوصف هنا هو من أقوال المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Fregata شيئًا إلى الخارج، وماذا تشتري 10 دولارات؟',
        answer: 'بحسب سياسة الخصوصية والوثائق تبقى بثوث الكاميرات والتسجيلات على جهاز ماك لديك، لكن تخرج نبضة ترخيص موقّعة نحو كل ست ساعات، والقياس عن بُعد مفعّل افتراضيًا ويمكن إيقافه، ويجري فحص تحديث يوميًا. يشمل ترخيص 10 دولارات 12 شهرًا من التحديثات، وتستمر النسخ المثبّتة في العمل بعدها.',
        bullets: [
          'يتطلب macOS 14 أو أحدث على Apple Silicon؛ أجهزة ماك بمعالج Intel غير مدعومة.',
          'يعمل الكشف على Apple Neural Engine بحسب المطوّر، مع أي كاميرا RTSP.',
          'تجربة مجانية لمدة 30 يومًا تفتح كل الميزات؛ ويعرض المطوّر استرداد المبلغ خلال 14 يومًا.',
          'المسؤولية عن قوانين الكاميرات والتسجيل عليك؛ وتنص الشروط على ذلك.',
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
        label: 'قبل تثبيت Fregata',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Fregata؟',
        anchor: 'what-is-fregata',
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
        label: 'تدفق البيانات والخصوصية',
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
            text: 'Fregata تطبيق ماك أصلي يشغّل مسجّل الكاميرات Frigate مع كشف الأجسام على Apple Neural Engine، ويُباع برسم لمرة واحدة.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته كأي تطبيق ماك وتضيف كاميرات RTSP، فيسجّل الفيديو ويكشف الأشخاص والأجسام على جهازك، بحسب المطوّر.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.18.4.0 في 14 ديسمبر 2026 وهو أحدث إصدارات عدة منذ 24 نوفمبر؛ ولا ينطبق تحذير المشروع المهجور.',
          'السعر: 10 دولارات لمرة واحدة تشمل 12 شهرًا من التحديثات؛ وبحسب الموقع يكلّف التجديد لعام آخر 10 دولارات أيضًا.',
          'العتاد: macOS 14 أو أحدث وApple Silicon ونحو 2 GB من المساحة الحرة للتطبيق والنموذج المرفق.',
          'المطوّر: 3rd Bit Labs LLC؛ وتخضع الشروط لقانون ولاية نيو مكسيكو.',
          'الأساس: الموقع والشروط وسياسة الخصوصية والوثائق وإصدار GitHub التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Fregata ولم تشغّله ولم تقِس أداءه. الأقوال أدناه عن السرعة وجودة الكشف والخصوصية هي أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Fregata',
        content: '**يحتاج Fregata إلى فحص ترخيص متكرر ليبقى مفعّلًا، وتنتهي التحديثات بعد 12 شهرًا دون تجديد، وتحمل منظومة الكاميرات التزامات قانونية تقع عليك.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [وثائق الخصوصية](https://docs.fregata.app/reference/privacy-and-telemetry/) لا يمكن تعطيل نبضة الترخيص ما دام التطبيق مفعّلًا، والقياس عن بُعد مفعّل افتراضيًا (يُوقف بمتغير بيئة)، وإعادة التشغيل بعد أكثر من 7 أيام دون اتصال تتطلب شبكة.',
          'حدود معروفة: أجهزة ماك بمعالج Intel غير مدعومة؛ ويُباع التطبيق عبر fregata.app فقط لا عبر Mac App Store؛ وأظهر [متتبع GitHub](https://github.com/3rdBitLabs/Fregata/issues) بندين مفتوحين في 26 ديسمبر 2026، منها طلب حفظ قيم البيئة الحساسة في سلسلة مفاتيح macOS.',
          'تنبيه: تسجيل الأشخاص خاضع للتنظيم القانوني. تقول [الشروط](https://fregata.app/terms) إنك وحدك مسؤول عن الالتزام بقوانين المراقبة بالفيديو والخصوصية والعمل والإشعار بالتسجيل، وإن Fregata ليس بديلًا عن خدمة أمن مراقَبة. ومن خيارات الوصول عن بُعد إعادة توجيه المنافذ، بينما يوصي الموقع باستخدام VPN مثل Tailscale.',
          'البدائل: [Frigate](/ar/power-local-llm/frigate-review) وهو المحرك الأساسي، و[Scrypted](/ar/power-local-llm/scrypted-review)، و[Blue Iris](/ar/power-local-llm/blue-iris-review) على ويندوز، أو [Viseron](/ar/power-local-llm/viseron-review).',
          'ما تضيفه هذه الصفحة: حقائق الترخيص وتدفق البيانات والحذر القانوني في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Fregata ولم تختبره. هذا ليس استشارة قانونية.',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'ما هو Fregata؟',
        content: [
          '**Fregata تطبيق macOS من 3rd Bit Labs يغلّف محرك NVR المفتوح المصدر Frigate في تطبيق ماك موقّع وموثَّق دون Docker ودون إعداد عبر الطرفية.** وبحسب الموقع فإن نواة Frigate المكتوبة بلغة Python مفتوحة المصدر، بينما النقل إلى macOS وتحسينات Apple Silicon وعلامة Fregata مملوكة. يعمل في شريط القوائم ويقدّم واجهة الويب الخاصة بـ Frigate.',
          'موقع المنتج هو [fregata.app](https://fregata.app) والوثائق على [docs.fregata.app](https://docs.fregata.app) والإصدارات في [مستودع GitHub](https://github.com/3rdBitLabs/Fregata). وبحسب الشروط فإن Fregata منتج مشتق مستقل، غير تابع لشركة Frigate, Inc. ولا مدعوم منها. وهناك تطبيق مرافق مجاني هو Fregata Mobile لآيفون وآيباد وApple Watch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Fregata مباشرة من المطوّر؛ تجربة مجانية لمدة 30 يومًا ثم ترخيص لمرة واحدة بسعر 10 دولارات.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'ماك، Apple Silicon',
            'طريقة الحصول عليه': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg) (macOS 14 أو أحدث)',
          },
          {
            'الخيار': 'التجربة والترخيص',
            'طريقة الحصول عليه': '[fregata.app](https://fregata.app): تجربة 30 يومًا ثم 10 دولارات مع 12 شهرًا من التحديثات',
          },
          {
            'الخيار': 'الوثائق',
            'طريقة الحصول عليه': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            'الخيار': 'الشروط',
            'طريقة الحصول عليه': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            'الخيار': 'الإصدارات',
            'طريقة الحصول عليه': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            'الخيار': 'التطبيق المحمول المرافق',
            'طريقة الحصول عليه': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: 'النسخة المراجعة: 0.18.4.0، صدرت في 14 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهي آخر تحديث من المصدر عند التحقق. حجم التنزيل نحو 484 MB بحسب خادم الإصدارات؛ ويذكر المطوّر نحو 2 GB من المساحة الحرة للتطبيق والنموذج المرفق إضافة إلى مساحة التسجيلات. لم تنزّل PromptQuorum المثبّت ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Fregata إلى جهاز ماك بمعالج Apple Silicon ونظام macOS 14 أو أحدث؛ ينشر المطوّر المساحة المطلوبة لكن لا حدًا أدنى للذاكرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'ماك',
            'ما تقوله المصادر': 'Apple Silicon (M1 أو أحدث)؛ Intel غير مدعوم',
          },
          {
            'البند': 'macOS',
            'ما تقوله المصادر': '14 (Sonoma) أو أحدث؛ وميزات Apple Intelligence تتطلب 27 أو أحدث',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'نحو 2 GB للتطبيق والنموذج؛ والتسجيلات افتراضيًا في ~/Fregata/media/',
          },
          {
            'البند': 'الكاميرات',
            'ما تقوله المصادر': 'أي كاميرا RTSP؛ ويتعامل go2rtc مع ONVIF وRTMP وHLS وWebRTC',
          },
          {
            'البند': 'الشبكة',
            'ما تقوله المصادر': 'مسار سلكي أو لاسلكي قوي إلى الكاميرات',
          },
          {
            'البند': 'الترخيص',
            'ما تقوله المصادر': 'تفعيل عبر الإنترنت؛ وإعادة التشغيل بعد أكثر من 7 أيام دون اتصال تتطلب الشبكة',
          },
        ],
        note: 'لا يُنشر حد أدنى للذاكرة، لذا فالأداء مع كاميرات كثيرة على جهازك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره الموقع أو الوثائق؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**كشف على Neural Engine.** كاشف Core ML مع نموذج YOLOv9-tiny المرفق، ويضعه الموقع عند نحو 1 إلى 4 ملّي ثانية للإطار؛ كما تُدعم نماذج Frigate+ ونماذج ONNX المخصصة.',
          '**التسجيل.** تسجيل مستمر وعند الحركة وعند التنبيهات والكشف مع مدة احتفاظ بالأيام، ويُحفظ افتراضيًا في ~/Fregata/media/.',
          '**بث متكيّف.** ترميز HLS اختياري على محرك الوسائط في الجهاز للاتصالات البطيئة، وبحسب الوثائق ليس في Frigate الأصلي.',
          '**Apple Home.** يمكن أن تظهر الكاميرات في تطبيق Home، مع تسجيل HomeKit Secure Video اختياري في iCloud ويتطلب خطة iCloud+.',
          '**التكامل.** Home Assistant عبر تكامل Frigate وMQTT بحسب الوثائق.',
          '**GenAI اختياري.** على macOS 27 أو أحدث يعمل مزوّد Apple Intelligence على الجهاز؛ وتتطلب بقية مزوّدات GenAI مفاتيحك الخاصة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية تبقى بثوث الكاميرات والتسجيلات على جهاز ماك وشبكتك، ولا ترى خوادم Fregata الفيديو ولا عناوين الكاميرات ولا أحداث الكشف.** وما يخرج هو نبضة ترخيص موقّعة بمعرّف عتاد مشفَّر بالتجزئة، وقياس تقني اختياري مثل طراز الجهاز وعدد الكاميرات وزمن الكشف، وطلب يومي مجهول لبيان التحديثات.',
          'تقول [الوثائق](https://docs.fregata.app/reference/privacy-and-telemetry/) إن القياس عن بُعد مفعّل افتراضيًا ويمكن إيقافه بمتغير البيئة FREGATA_TELEMETRY_DISABLED، أما النبضة فلا. ويبقى Apple Home معطّلًا حتى تفعّله؛ وعند تفعيله يصل الفيديو إلى أجهزة Apple لديك، وإلى خدمات Apple عند المشاهدة خارج المنزل ومع HomeKit Secure Video.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة بعمق ولم تفحص حركة الشبكة.',
          },
          {
            type: 'warning',
            text: 'الكاميرات والتسجيلات منظَّمة قانونيًا. بحسب مكان إقامتك قد تنطبق قواعد الإشعار والموافقة وتسجيل الصوت والعمل، وقد يكون تصوير ملك الجار أو الأماكن العامة غير قانوني، بما في ذلك بموجب قانون حماية البيانات الأوروبي. تنص شروط Fregata على أنك وحدك المسؤول عن الالتزام، ولا تقدّم 3rd Bit Labs استشارة قانونية. هذا ليس استشارة قانونية؛ استشر محاميًا أو جهة حماية البيانات في بلدك.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مالكو أجهزة ماك بمعالج Apple Silicon** الذين يريدون مسجّل كاميرات محليًا دون Docker ويقبلون تطبيقًا مملوكًا.',
          '**مستخدمو Frigate على ماك** الذين يريدون المحرك نفسه كتطبيق أصلي، بحسب دليل الترحيل لدى المطوّر.',
          '**مستخدمو Apple Home** الذين يريدون كاميراتهم في تطبيق Home وسعرًا لمرة واحدة بدل اشتراك لكل كاميرا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الكشف والسرعة.** لم تقِس PromptQuorum رقم 1 إلى 4 ملّي ثانية ولا أقوال الدقة لدى المطوّر.',
          '**أقوال الخصوصية.** لم تُطابَق أوصاف النبضة والقياس عن بُعد مع حركة الشبكة.',
          '**متطلبات العتاد.** لا يُنشر حد أدنى للذاكرة.',
          '**الدعم طويل الأمد.** التحديثات بعد 12 شهرًا تتطلب تجديدًا، وبحسب الشروط لا تُضمن الميزات إلى أجل غير مسمى.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Frigate](/ar/power-local-llm/frigate-review)',
            'المنصات': 'Linux، Mac (Docker)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'المحرك مفتوح المصدر الأساسي؛ يعمل في Docker',
          },
          {
            'التطبيق': '[Scrypted](/ar/power-local-llm/scrypted-review)',
            'المنصات': 'Mac، Windows، Linux',
            'السعر / الترخيص': 'مجاني بميزات مدفوعة / مختلط',
            'الفرق الرئيسي': 'مركز كاميرات لعلامات كثيرة؛ وملحق NVR مدفوع',
          },
          {
            'التطبيق': '[Blue Iris](/ar/power-local-llm/blue-iris-review)',
            'المنصات': 'Windows',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'مسجّل لويندوز بذكاء اصطناعي مدمج؛ لا نسخة لماك',
          },
          {
            'التطبيق': '[Viseron](/ar/power-local-llm/viseron-review)',
            'المنصات': 'Linux، استضافة ذاتية',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مسجّل على Docker بكشف محلي',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Fregata.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Fregata دون اتصال بالإنترنت؟',
            a: 'بحسب الوثائق يواصل Fregata العمل دون إنترنت ما دام التطبيق مفتوحًا، لكن إعادة التشغيل بعد أكثر من 7 أيام دون اتصال تتطلب شبكة لإعادة التفعيل. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'ماذا يشمل ترخيص 10 دولارات؟',
            a: 'بحسب الشروط: 12 شهرًا من التحديثات، واستخدام شخصي وتجاري، ولا رسوم لكل كاميرا، وحتى ثلاث عمليات نقل للترخيص بين أجهزة ماك كل 30 يومًا. وتستمر النسخ الصادرة في هذه المدة في العمل بعدها.',
          },
          {
            q: 'هل Fregata مفتوح المصدر؟',
            a: 'ليس بالكامل. بحسب الموقع نواة Frigate مفتوحة المصدر، بينما النقل إلى macOS وتحسينات Apple Silicon وعلامة Fregata مملوكة.',
          },
          {
            q: 'من يطوّر Fregata؟',
            a: 'شركة 3rd Bit Labs LLC بحسب الشروط، وهي تخضع لقانون ولاية نيو مكسيكو؛ ولذلك يعرض الدليل علم الولايات المتحدة استنادًا إلى بند القانون الواجب التطبيق.',
          },
          {
            q: 'ما أحدث إصدار من Fregata؟',
            a: 'أحدث إصدار على GitHub هو [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) الصادر في 14 ديسمبر 2026 والمبني على Frigate 0.18.4. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Fregata غلاف مملوك لـ Frigate على ماك، يُحدَّث بنشاط، وبحسب مطوّره ينفّذ الكشف على Neural Engine ويُبقي الفيديو على جهازك مقابل 10 دولارات لمرة واحدة. في المقابل لا يمكن تعطيل نبضة الترخيص، والتحديثات 12 شهرًا، وأجهزة Intel مستبعدة، ولم يُختبر هنا أي قول عن السرعة أو الخصوصية. كما يحمل استخدام الكاميرات التزامات قانونية تقع عليك. اقرأ الشروط وسياسة الخصوصية ثم جرّب التجربة المجانية لمدة 30 يومًا مع كاميرات يحق لك تسجيلها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Fregata](https://fregata.app) — ملخص المنتج، جرى التحقق في 26 ديسمبر 2026.',
          '[شروط Fregata](https://fregata.app/terms) — الترخيص والسعر والقانون الواجب التطبيق ومسؤوليات المستخدم.',
          '[سياسة خصوصية Fregata](https://fregata.app/privacy) — البيانات المرسلة إلى المطوّر.',
          '[وثائق Fregata](https://docs.fregata.app) — المتطلبات والاحتفاظ والقياس عن بُعد وApple Home.',
          '[Fregata على GitHub](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — ملاحظات الإصدار v0.18.4.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Frigate](/ar/power-local-llm/frigate-review) — المحرك مفتوح المصدر الذي يقوم عليه Fregata.',
          '[مراجعة Scrypted](/ar/power-local-llm/scrypted-review) — مركز كاميرات بملحق NVR مدفوع.',
          '[مراجعة Blue Iris](/ar/power-local-llm/blue-iris-review) — مسجّل كاميرات لويندوز بذكاء اصطناعي مدمج.',
          '[مراجعة Viseron](/ar/power-local-llm/viseron-review) — مسجّل مستضاف ذاتيًا بكشف محلي.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)',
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
    theme: 'Overview & Reference',
    title: 'Fregata 评测：每 6 小时校验一次许可证的 Mac NVR',
    seoTitle: 'Fregata：每 6 小时校验许可证的 Mac NVR',
    intro: 'Fregata 是一款原生 macOS 网络视频录像机，据开发方 3rd Bit Labs 称，它基于开源的 Frigate 引擎，并在 Apple Neural Engine 上运行目标检测。本评测基于 2026 年 12 月 26 日阅读的官网、条款、隐私政策、文档和 GitHub 发布页；PromptQuorum 未安装也未运行该应用。',
    metaDescription: 'Fregata 在 Neural Engine 上运行 Frigate，一次性 $10。文档称许可证校验无法关闭，更新期为 12 个月，使用摄像头还需留意相关法律。',
    twitterDescription: 'Fregata 在 Neural Engine 上运行 Frigate，一次性 $10。文档称许可证校验无法关闭，更新期为 12 个月，使用摄像头还需留意相关法律。',
    audience: '想要在本机检测的本地摄像头录像软件的 Mac 用户，需要了解许可条款、应用会向外发送什么，以及使用摄像头需要的法律注意事项。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'Fregata 评测',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata 许可证 心跳',
      'Mac NVR Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata（版本 0.18.4.0，2026 年 12 月 14 日发布）是面向 Apple Silicon 的专有 macOS 摄像头录像软件，一次性授权 $10；据其文档，许可证心跳约每六小时发送到开发方服务器，应用保持激活时无法关闭。** 此处描述的所有行为均为项目自身的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Fregata 会向外发送数据吗？$10 买到什么？',
        answer: '据隐私政策和文档，摄像头视频流和录像留在你的 Mac 上，但约每六小时会发送一次签名的许可证心跳，遥测默认开启但可以关闭，每天还会检查一次更新。$10 的许可证包含 12 个月更新；已安装的版本之后仍可使用。',
        bullets: [
          '需要 Apple Silicon 上的 macOS 14 或更高版本；不支持 Intel Mac。',
          '据开发方称，检测在 Apple Neural Engine 上运行，任何 RTSP 摄像头均可使用。',
          '30 天免费试用解锁全部功能；开发方提供 14 天内退款。',
          '摄像头和录像相关法律由你自己负责，条款对此有明确说明。',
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
        label: '安装 Fregata 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Fregata 是什么？',
        anchor: 'what-is-fregata',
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
        label: '数据流向与隐私',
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
            text: 'Fregata 是一款原生 Mac 应用，在 Apple Neural Engine 上运行带目标检测的 Frigate 摄像头录像软件，一次性付费。',
          },
          {
            type: 'plain-terms',
            text: '像普通 Mac 应用一样安装，添加 RTSP 摄像头，据开发方称，应用会在你的 Mac 上录像并检测人和物体。',
          },
        ],
        items: [
          '维护情况：版本 0.18.4.0 于 2026 年 12 月 14 日发布，是 11 月 24 日以来多个版本中的最新一个；无停止维护警告。',
          '价格：一次性 $10，含 12 个月更新；据官网，再续一年同样是 $10。',
          '硬件：macOS 14 或更高版本、Apple Silicon，应用和内置模型约需 2 GB 可用磁盘空间。',
          '开发方：3rd Bit Labs LLC；条款适用新墨西哥州法律。',
          '依据：2026 年 12 月 26 日阅读的官网、条款、隐私政策、文档和 GitHub 发布页，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 Fregata。下文关于速度、检测质量和隐私的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Fregata 之前',
        content: '**Fregata 需要定期校验许可证才能保持激活，更新在 12 个月后需续费才能继续，而摄像头系统带来的法律义务由你自己承担。**',
        items: [
          '官网没有突出的信息：据[隐私文档](https://docs.fregata.app/reference/privacy-and-telemetry/)，应用保持激活时许可证心跳无法关闭，遥测默认开启（可用环境变量关闭），离线超过 7 天后重启需要联网。',
          '已知限制：不支持 Intel Mac；应用仅在 fregata.app 销售，不在 Mac App Store 上架；[GitHub 跟踪页](https://github.com/3rdBitLabs/Fregata/issues)在 2026 年 12 月 26 日显示有 2 项未解决，其中包括把敏感环境变量值存入 macOS 钥匙串的请求。',
          '注意：录制他人受法律规范。[条款](https://fregata.app/terms)称，遵守视频监控、隐私、劳动和录制告知方面的法律完全是你的责任，Fregata 也不能替代受监控的安防服务。远程访问选项包括端口转发，而官网推荐使用 Tailscale 等 VPN。',
          '替代方案：底层引擎 [Frigate](/zh/power-local-llm/frigate-review)、[Scrypted](/zh/power-local-llm/scrypted-review)、Windows 上的 [Blue Iris](/zh/power-local-llm/blue-iris-review) 或 [Viseron](/zh/power-local-llm/viseron-review)。',
          '本页补充的内容：许可、数据流向和法律注意事项，集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 未安装也未测试 Fregata。本文不构成法律建议。',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'Fregata 是什么？',
        content: [
          '**Fregata 是 3rd Bit Labs 推出的 macOS 应用，它把开源 NVR 引擎 Frigate 封装为经过签名和公证的 Mac 应用，无需 Docker，也无需终端配置。** 据官网，Frigate 的 Python 核心是开源的，而 macOS 移植、Apple Silicon 优化和 Fregata 品牌是专有的。它驻留在菜单栏，并提供 Frigate 的网页界面。',
          '产品官网是 [fregata.app](https://fregata.app)，文档在 [docs.fregata.app](https://docs.fregata.app)，版本发布见 [GitHub 仓库](https://github.com/3rdBitLabs/Fregata)。据条款，Fregata 是独立的衍生产品，与 Frigate, Inc. 无关联也未获其认可。另有免费的配套应用 Fregata Mobile，支持 iPhone、iPad 和 Apple Watch。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Fregata 直接从开发方下载；有 30 天免费试用，之后是一次性 $10 授权。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac，Apple Silicon',
            '获取方式': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg)（macOS 14 或更高）',
          },
          {
            '选项': '试用与许可证',
            '获取方式': '[fregata.app](https://fregata.app)：30 天试用，之后 $10，含 12 个月更新',
          },
          {
            '选项': '文档',
            '获取方式': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            '选项': '条款',
            '获取方式': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            '选项': '版本发布',
            '获取方式': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            '选项': '移动配套应用',
            '获取方式': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: '评测版本：0.18.4.0，据 GitHub 发布页于 2026 年 12 月 14 日发布，是核查时最新的上游更新。据发布主机，下载约 484 MB；开发方称应用和内置模型约需 2 GB 可用磁盘空间，另需录像空间。PromptQuorum 未下载或运行安装程序。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Fregata 需要运行 macOS 14 或更高版本的 Apple Silicon Mac；开发方公布了磁盘空间，但未公布最低内存。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源所述': 'Apple Silicon（M1 或更新）；不支持 Intel',
          },
          {
            '项目': 'macOS',
            '来源所述': '14（Sonoma）或更高；Apple Intelligence 功能需要 27 或更高',
          },
          {
            '项目': '磁盘',
            '来源所述': '应用和模型约 2 GB；录像默认存放在 ~/Fregata/media/',
          },
          {
            '项目': '摄像头',
            '来源所述': '任意 RTSP 摄像头；go2rtc 支持 ONVIF、RTMP、HLS 和 WebRTC',
          },
          {
            '项目': '网络',
            '来源所述': '到摄像头的有线或稳定的无线链路',
          },
          {
            '项目': '许可证',
            '来源所述': '联网激活；离线超过 7 天后重启需要联网',
          },
        ],
        note: '未公布最低内存，因此在你的 Mac 上接入多路摄像头时的性能未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网或文档，均未经测试。**',
        ],
        items: [
          '**Neural Engine 检测。** 使用内置 YOLOv9-tiny 模型的 Core ML 检测器，官网称每帧约 1 到 4 毫秒；也支持 Frigate+ 和自定义 ONNX 模型。',
          '**录像。** 连续、移动、警报和检测录像，保留期以天为单位，默认保存在 ~/Fregata/media/。',
          '**自适应流。** 可选的 HLS 转码在 Mac 的媒体引擎上运行，用于慢速连接，据文档上游 Frigate 没有此功能。',
          '**Apple Home。** 摄像头可出现在“家庭”App 中，可选的 HomeKit 安全视频录像到 iCloud，需要 iCloud+ 套餐。',
          '**集成。** 据文档，通过 Frigate 集成和 MQTT 接入 Home Assistant。',
          '**可选 GenAI。** 在 macOS 27 或更高版本上，Apple Intelligence 提供方在 Mac 本机运行；其他 GenAI 提供方需要你自己的密钥。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，摄像头视频流和录像保留在你的 Mac 和网络内，Fregata 的服务器不会看到视频、摄像头 URL 或检测事件。** 会发送出去的是：带哈希硬件标识的签名许可证心跳、可选的技术遥测（如 Mac 型号、摄像头数量和检测耗时），以及每天一次匿名的更新清单请求。',
          '[文档](https://docs.fregata.app/reference/privacy-and-telemetry/)称，遥测默认开启，可通过环境变量 FREGATA_TELEMETRY_DISABLED 关闭，而心跳无法关闭。Apple Home 在你开启之前处于关闭状态；开启后，视频会到达你的 Apple 设备，外出观看和 HomeKit 安全视频则会经过 Apple 的服务。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发方的说法，不是审计结果。PromptQuorum 未深入阅读代码，也未检查网络流量。',
          },
          {
            type: 'warning',
            text: '摄像头和录像受法律监管。视你所在的地区，可能适用告知、同意、音频录制和职场方面的规定，拍摄邻居的住所或公共空间也可能违法，欧盟数据保护法同样如此。Fregata 的条款称遵守法律完全是你自己的责任，3rd Bit Labs 不提供法律建议。本文不构成法律建议；请咨询律师或你所在地的数据保护机构。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Apple Silicon Mac 用户**：想要无需 Docker 的本地摄像头录像软件，并能接受专有应用。',
          '**Mac 上的 Frigate 用户**：据开发方的迁移指南，想以原生应用使用同一引擎。',
          '**Apple Home 用户**：想在“家庭”App 中查看摄像头，并希望一次性付费而非按摄像头订阅。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**检测质量与速度。** 开发方所称 1 到 4 毫秒的数据和准确度说法，PromptQuorum 未测量。',
          '**隐私说法。** 对心跳和遥测的描述未对照网络流量核实。',
          '**硬件需求。** 未公布最低内存。',
          '**长期支持。** 超过 12 个月的更新需要续费，且据条款功能不保证无限期保留。',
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
            '平台': 'Linux、Mac（Docker）',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '底层的开源引擎；在 Docker 中运行',
          },
          {
            '应用': '[Scrypted](/zh/power-local-llm/scrypted-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / 混合',
            '主要区别': '支持多品牌的摄像头中枢；其 NVR 插件需付费',
          },
          {
            '应用': '[Blue Iris](/zh/power-local-llm/blue-iris-review)',
            '平台': 'Windows',
            '价格 / 许可证': '付费 / 闭源',
            '主要区别': '内置 AI 的 Windows 录像软件；无 Mac 版',
          },
          {
            '应用': '[Viseron](/zh/power-local-llm/viseron-review)',
            '平台': 'Linux、自托管',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于 Docker、带本地检测的录像软件',
          },
        ],
        note: '竞品信息经常变化；请在各应用页面确认当前价格、许可证和平台。均未与 Fregata 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Fregata 可以离线使用吗？',
            a: '据文档，应用保持运行时 Fregata 在没有互联网的情况下也能继续工作，但离线超过 7 天后重启需要联网重新激活。PromptQuorum 未测试过。',
          },
          {
            q: '$10 的许可证包含什么？',
            a: '据条款，包含 12 个月更新、个人和商业使用、不按摄像头收费，以及每 30 天最多在 Mac 之间转移三次许可证。在此期间发布的版本之后仍可继续使用。',
          },
          {
            q: 'Fregata 是开源的吗？',
            a: '不完全是。据官网，Frigate 核心是开源的，而 macOS 移植、Apple Silicon 优化和 Fregata 品牌是专有的。',
          },
          {
            q: 'Fregata 是谁开发的？',
            a: '据条款是 3rd Bit Labs LLC；条款适用新墨西哥州法律，因此目录依据这一适用法律条款显示美国国旗。',
          },
          {
            q: 'Fregata 的最新版本是什么？',
            a: 'GitHub 上的最新发布是 [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0)，2026 年 12 月 14 日发布，基于 Frigate 0.18.4。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Fregata 是 Frigate 的一个更新活跃的专有 Mac 封装，据开发方称，它在 Neural Engine 上运行检测，并把视频保留在你的 Mac 上，一次性收费 $10。不足在于：许可证心跳无法关闭，更新期为 12 个月，不支持 Intel Mac，而它关于速度和隐私的说法此处均未测试。使用摄像头还带来由你自己承担的法律义务。请先阅读条款和隐私政策，再用你有权录制的摄像头试用 30 天。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Fregata 官网](https://fregata.app) — 产品概述，核查于 2026 年 12 月 26 日。',
          '[Fregata 条款](https://fregata.app/terms) — 许可、价格、适用法律和用户责任。',
          '[Fregata 隐私政策](https://fregata.app/privacy) — 发送给开发方的数据。',
          '[Fregata 文档](https://docs.fregata.app) — 要求、保留期、遥测和 Apple Home。',
          '[GitHub 上的 Fregata](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — 版本 v0.18.4.0 的发布说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Frigate 评测](/zh/power-local-llm/frigate-review) — Fregata 所基于的开源引擎。',
          '[Scrypted 评测](/zh/power-local-llm/scrypted-review) — 带付费 NVR 插件的摄像头中枢。',
          '[Blue Iris 评测](/zh/power-local-llm/blue-iris-review) — 内置 AI 的 Windows 摄像头录像软件。',
          '[Viseron 评测](/zh/power-local-llm/viseron-review) — 带本地检测的自托管录像软件。',
          '[本地 AI 应用目录](/zh/directory)',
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
    theme: 'Overview & Reference',
    title: 'Fregata 리뷰: 6시간마다 라이선스를 확인하는 Mac NVR',
    seoTitle: 'Fregata: 6시간마다 라이선스를 확인하는 Mac NVR',
    intro: 'Fregata는 개발사 3rd Bit Labs에 따르면 오픈소스 Frigate 엔진을 바탕으로 하고 객체 감지를 Apple Neural Engine에서 실행하는 macOS 네이티브 네트워크 비디오 레코더입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 약관, 개인정보 처리방침, 문서, GitHub 릴리스를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Fregata는 Neural Engine에서 Frigate를 실행하며 10달러 일회성입니다. 문서상 라이선스 확인은 끌 수 없고 업데이트는 12개월입니다.',
    twitterDescription: 'Fregata는 Neural Engine에서 Frigate를 실행하며 10달러 일회성입니다. 문서상 라이선스 확인은 끌 수 없고 업데이트는 12개월입니다.',
    audience: '기기 안에서 감지하는 로컬 카메라 레코더를 찾는 Mac 사용자로, 라이선스 조건, 앱이 외부로 보내는 정보, 카메라에 필요한 법적 주의를 알고 싶은 분.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Fregata review',
    targetKeywords: [
      'Fregata 리뷰',
      'Fregata NVR',
      'Fregata Mac',
      'Fregata Frigate macOS',
      'Fregata Neural Engine',
      'Fregata 라이선스 하트비트',
      'Mac NVR Apple Silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**Fregata(버전 0.18.4.0, 2026년 12월 14일 공개)는 Apple Silicon용 독점 macOS 카메라 레코더로 라이선스는 10달러 일회성이며, 문서에 따르면 라이선스 하트비트가 약 6시간마다 개발사 서버에 도달하고 앱이 활성화된 동안에는 끌 수 없습니다.** 여기에 적은 동작은 모두 프로젝트 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Fregata는 외부로 무언가를 보냅니까? 10달러로 무엇을 얻습니까?',
        answer: '개인정보 처리방침과 문서에 따르면 카메라 스트림과 녹화는 Mac 안에 남지만, 서명된 라이선스 하트비트가 약 6시간마다 나가고, 텔레메트리는 기본적으로 켜져 있으며 끌 수 있고, 업데이트 확인이 매일 실행됩니다. 10달러 라이선스는 12개월 업데이트를 포함하며, 설치한 버전은 그 뒤에도 계속 작동합니다.',
        bullets: [
          'Apple Silicon의 macOS 14 이상이 필요하며 Intel Mac은 지원하지 않습니다.',
          '개발사에 따르면 감지는 Apple Neural Engine에서 실행되며 모든 RTSP 카메라를 쓸 수 있습니다.',
          '30일 무료 체험으로 모든 기능을 쓸 수 있고, 개발사는 14일 이내 환불을 제공합니다.',
          '카메라와 녹화에 관한 법 준수는 사용자의 책임이라고 약관에 명시되어 있습니다.',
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
        label: 'Fregata를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Fregata란?',
        anchor: 'what-is-fregata',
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
        label: '데이터 흐름과 개인정보 보호',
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
            text: 'Fregata는 카메라 레코더 Frigate를 Apple Neural Engine 객체 감지와 함께 실행하는 네이티브 Mac 앱으로, 일회성 요금으로 판매됩니다.',
          },
          {
            type: 'plain-terms',
            text: '일반 Mac 앱처럼 설치하고 RTSP 카메라를 추가하면, 개발사 설명에 따라 앱이 Mac에서 녹화하고 사람과 사물을 감지합니다.',
          },
        ],
        items: [
          '유지보수: 버전 0.18.4.0은 2026년 12월 14일에 공개되었으며 11월 24일 이후 여러 릴리스 중 최신입니다. 방치된 프로젝트 경고는 해당되지 않습니다.',
          '가격: 12개월 업데이트를 포함해 10달러 일회성이며, 공식 사이트에 따르면 1년 연장도 10달러입니다.',
          '하드웨어: macOS 14 이상, Apple Silicon, 앱과 포함된 모델에 약 2GB의 여유 공간.',
          '개발사: 3rd Bit Labs LLC이며, 약관은 뉴멕시코주 법을 준거법으로 합니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 약관, 개인정보 처리방침, 문서, GitHub 릴리스이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Fregata를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 감지 품질, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Fregata를 설치하기 전에',
        content: '**Fregata는 활성 상태를 유지하려면 주기적인 라이선스 확인이 필요하고, 연장하지 않으면 12개월 뒤 업데이트가 끝나며, 카메라 시스템에는 사용자가 직접 지는 법적 의무가 따릅니다.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [개인정보 관련 문서](https://docs.fregata.app/reference/privacy-and-telemetry/)에 따르면 앱이 활성화된 동안 라이선스 하트비트는 끌 수 없고, 텔레메트리는 기본적으로 켜져 있으며(환경 변수로 끔), 7일 넘게 오프라인이었다면 재시작에 네트워크가 필요합니다.',
          '알려진 제약: Intel Mac은 지원하지 않으며, 앱은 Mac App Store가 아니라 fregata.app에서만 판매됩니다. 또 [GitHub 트래커](https://github.com/3rdBitLabs/Fregata/issues)에는 2026년 12월 26일 기준 미해결 항목이 2건 있으며, 그중에는 민감한 환경 변수 값을 macOS 키체인에 저장해 달라는 요청이 있습니다.',
          '주의: 사람을 녹화하는 일은 법으로 규제됩니다. [약관](https://fregata.app/terms)은 영상 감시, 개인정보, 고용, 녹화 고지에 관한 법을 지킬 책임은 오직 사용자에게 있으며 Fregata는 모니터링되는 보안 서비스를 대체하지 않는다고 말합니다. 원격 접속 옵션에는 포트 포워딩도 있으나, 공식 사이트는 Tailscale 같은 VPN을 권장합니다.',
          '대안: 기반 엔진인 [Frigate](/ko/power-local-llm/frigate-review), [Scrypted](/ko/power-local-llm/scrypted-review), Windows용 [Blue Iris](/ko/power-local-llm/blue-iris-review), [Viseron](/ko/power-local-llm/viseron-review).',
          '이 페이지가 더하는 것: 라이선스와 데이터 흐름의 사실, 그리고 법적 주의를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Fregata를 설치하거나 테스트하지 않았습니다. 법률 자문이 아닙니다.',
      },
      overview: {
        id: 'what-is-fregata',
        title: 'Fregata란?',
        content: [
          '**Fregata는 3rd Bit Labs의 macOS 앱으로, 오픈소스 NVR 엔진 Frigate를 Docker나 터미널 설정 없이 서명·공증된 Mac 앱으로 감싼 것입니다.** 공식 사이트에 따르면 Frigate의 Python 코어는 오픈소스이고, macOS 이식, Apple Silicon 최적화, Fregata 브랜드는 독점입니다. 메뉴 막대에 상주하며 Frigate의 웹 인터페이스를 제공합니다.',
          '제품 사이트는 [fregata.app](https://fregata.app), 문서는 [docs.fregata.app](https://docs.fregata.app), 릴리스는 [GitHub 저장소](https://github.com/3rdBitLabs/Fregata)에 있습니다. 약관에 따르면 Fregata는 Frigate, Inc.와 제휴하거나 보증받지 않은 독립 파생 제품입니다. iPhone, iPad, Apple Watch용 무료 보조 앱 Fregata Mobile도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Fregata는 개발사에서 직접 내려받으며, 30일 무료 체험 뒤 10달러 일회성 라이선스입니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'Mac, Apple Silicon',
            '입수 방법': '[Fregata-0.18.4.0.dmg](https://releases.fregata.app/Fregata-0.18.4.0.dmg)(macOS 14 이상)',
          },
          {
            '옵션': '체험과 라이선스',
            '입수 방법': '[fregata.app](https://fregata.app): 30일 체험, 이후 10달러에 12개월 업데이트',
          },
          {
            '옵션': '문서',
            '입수 방법': '[docs.fregata.app](https://docs.fregata.app)',
          },
          {
            '옵션': '약관',
            '입수 방법': '[fregata.app/terms](https://fregata.app/terms)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[fregata.app/privacy](https://fregata.app/privacy)',
          },
          {
            '옵션': '릴리스',
            '입수 방법': '[github.com/3rdBitLabs/Fregata](https://github.com/3rdBitLabs/Fregata/releases)',
          },
          {
            '옵션': '모바일 보조 앱',
            '입수 방법': '[mobile.fregata.app](https://mobile.fregata.app)',
          },
        ],
        note: '확인한 버전: 0.18.4.0으로, GitHub 릴리스 페이지에 따르면 2026년 12월 14일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. 다운로드 크기는 릴리스 호스트 기준 약 484MB이며, 개발사는 앱과 포함된 모델에 약 2GB의 여유 공간과 녹화용 공간이 필요하다고 밝힙니다. PromptQuorum은 설치 파일을 내려받거나 실행하지 않았습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Fregata에는 macOS 14 이상의 Apple Silicon Mac이 필요하며, 개발사는 디스크 공간은 밝히지만 최소 RAM은 공개하지 않습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'Apple Silicon(M1 이상), Intel 미지원',
          },
          {
            '항목': 'macOS',
            '출처의 설명': '14(Sonoma) 이상, Apple Intelligence 기능은 27 이상',
          },
          {
            '항목': '디스크',
            '출처의 설명': '앱과 모델에 약 2GB, 녹화는 기본적으로 ~/Fregata/media/',
          },
          {
            '항목': '카메라',
            '출처의 설명': '모든 RTSP 카메라, go2rtc가 ONVIF, RTMP, HLS, WebRTC 처리',
          },
          {
            '항목': '네트워크',
            '출처의 설명': '카메라까지 유선 또는 안정적인 무선 경로',
          },
          {
            '항목': '라이선스',
            '출처의 설명': '온라인 활성화, 7일 넘는 오프라인 뒤 재시작에는 네트워크 필요',
          },
        ],
        note: '최소 RAM이 공개되어 있지 않아 Mac에서 카메라를 많이 연결했을 때의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트나 문서에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**Neural Engine 감지.** 포함된 YOLOv9-tiny 모델을 쓰는 Core ML 감지기로, 공식 사이트는 프레임당 약 1~4ms라고 밝힙니다. Frigate+와 사용자 ONNX 모델도 지원합니다.',
          '**녹화.** 연속, 움직임, 알림, 감지 녹화를 일 단위 보관 기간으로 관리하며 기본 저장 위치는 ~/Fregata/media/입니다.',
          '**적응형 스트리밍.** 느린 연결을 위해 Mac의 미디어 엔진에서 처리하는 HLS 트랜스코딩을 선택적으로 쓸 수 있으며, 문서에 따르면 원래 Frigate에는 없습니다.',
          '**Apple Home.** 카메라를 홈 앱에 표시할 수 있고, iCloud+ 요금제가 필요한 HomeKit 보안 비디오 녹화도 선택할 수 있습니다.',
          '**연동.** 문서에 따르면 Frigate 연동과 MQTT를 통해 Home Assistant와 연결합니다.',
          '**선택형 GenAI.** macOS 27 이상에서는 Apple Intelligence 제공자가 Mac에서 실행되고, 다른 GenAI 제공자는 자신의 키가 필요합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 카메라 스트림과 녹화는 Mac과 사용자 네트워크 안에 있으며 Fregata 서버는 영상, 카메라 URL, 감지 이벤트를 보지 않습니다.** 외부로 나가는 것은 해시된 하드웨어 식별자가 포함된 서명 라이선스 하트비트, Mac 모델·카메라 수·감지 시간 같은 선택적 기술 텔레메트리, 익명의 일일 업데이트 매니페스트 요청입니다.',
          '[문서](https://docs.fregata.app/reference/privacy-and-telemetry/)에 따르면 텔레메트리는 기본적으로 켜져 있고 환경 변수 FREGATA_TELEMETRY_DISABLED로 끌 수 있지만 하트비트는 끌 수 없습니다. Apple Home은 켜기 전에는 꺼져 있으며, 켜면 영상이 사용자의 Apple 기기로, 외출 중 시청과 HomeKit 보안 비디오에서는 Apple 서비스로 전달됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 코드를 깊이 읽거나 네트워크 트래픽을 점검하지 않았습니다.',
          },
          {
            type: 'warning',
            text: '카메라와 녹화는 법으로 규제됩니다. 거주 지역에 따라 고지, 동의, 음성 녹음, 직장 관련 규정이 적용될 수 있으며, 이웃의 사유지나 공공 장소를 촬영하는 것은 불법일 수 있습니다. 유럽연합의 개인정보 보호법도 마찬가지입니다. Fregata 약관은 준수 책임이 오직 사용자에게 있다고 하며, 3rd Bit Labs는 법률 자문을 하지 않습니다. 이는 법률 자문이 아닙니다. 변호사나 거주 지역의 개인정보 보호 당국에 문의하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple Silicon Mac 사용자**로 Docker 없는 로컬 카메라 레코더를 원하고 독점 앱을 받아들일 수 있는 분.',
          '**Mac에서 Frigate를 쓰는 분**으로 개발사의 마이그레이션 가이드에 따라 같은 엔진을 네이티브 앱으로 쓰고 싶은 분.',
          '**Apple Home 사용자**로 카메라를 홈 앱에서 보고 싶고 카메라별 구독 대신 일회성 가격을 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**감지 품질과 속도.** 개발사가 밝힌 1~4ms 수치와 정확도 주장은 PromptQuorum이 측정하지 않았습니다.',
          '**개인정보 관련 설명.** 하트비트와 텔레메트리 설명은 네트워크 트래픽과 대조하지 않았습니다.',
          '**하드웨어 요구 사항.** 최소 RAM은 공개되어 있지 않습니다.',
          '**장기 지원.** 12개월이 지난 업데이트에는 연장이 필요하며, 약관에 따르면 기능이 무기한 유지된다는 보장은 없습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Frigate](/ko/power-local-llm/frigate-review)',
            '플랫폼': 'Linux, Mac(Docker)',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '기반이 되는 오픈소스 엔진, Docker에서 실행',
          },
          {
            '앱': '[Scrypted](/ko/power-local-llm/scrypted-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / 혼합',
            '핵심 차이': '여러 제조사를 지원하는 카메라 허브, NVR 플러그인은 유료',
          },
          {
            '앱': '[Blue Iris](/ko/power-local-llm/blue-iris-review)',
            '플랫폼': 'Windows',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': 'AI 내장 Windows용 레코더, Mac 버전 없음',
          },
          {
            '앱': '[Viseron](/ko/power-local-llm/viseron-review)',
            '플랫폼': 'Linux, 자체 호스팅',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 감지를 갖춘 Docker 기반 레코더',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱의 공식 페이지에서 가격, 라이선스, 플랫폼을 확인하십시오. Fregata와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Fregata는 오프라인에서 작동합니까?',
            a: '문서에 따르면 앱이 실행 중인 동안에는 인터넷 없이도 작동하지만, 7일 넘게 오프라인이었다면 재시작 시 재활성화를 위해 네트워크가 필요합니다. PromptQuorum은 시험하지 않았습니다.',
          },
          {
            q: '10달러 라이선스에는 무엇이 포함됩니까?',
            a: '약관에 따르면 12개월 업데이트, 개인과 업무 모두 사용 가능, 카메라별 요금 없음, 30일 동안 Mac 사이 최대 세 번의 라이선스 이전이 포함됩니다. 그 기간에 나온 버전은 이후에도 계속 사용할 수 있습니다.',
          },
          {
            q: 'Fregata는 오픈소스입니까?',
            a: '완전히는 아닙니다. 공식 사이트에 따르면 Frigate 코어는 오픈소스이지만 macOS 이식, Apple Silicon 최적화, Fregata 브랜드는 독점입니다.',
          },
          {
            q: 'Fregata는 누가 만듭니까?',
            a: '약관에 따르면 3rd Bit Labs LLC이며, 약관은 뉴멕시코주 법을 준거법으로 하므로 디렉터리는 이 준거법 조항에 근거해 미국 국기를 표시합니다.',
          },
          {
            q: 'Fregata의 최신 버전은 무엇입니까?',
            a: 'GitHub의 최신 릴리스는 2026년 12월 14일에 공개된 [v0.18.4.0](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0)이며 Frigate 0.18.4를 기반으로 합니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Fregata는 자주 업데이트되는 Frigate의 독점 Mac용 래퍼로, 개발사에 따르면 감지를 Neural Engine에서 실행하고 영상을 Mac 안에 두며 가격은 10달러 일회성입니다. 반면 라이선스 하트비트는 끌 수 없고, 업데이트는 12개월이며, Intel Mac은 제외되고, 속도나 개인정보 관련 주장은 여기서 검증하지 않았습니다. 카메라 사용에는 사용자가 직접 지는 법적 의무도 따릅니다. 약관과 개인정보 처리방침을 읽고, 녹화할 권한이 있는 카메라로 30일 체험을 해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Fregata 공식 사이트](https://fregata.app) — 제품 개요, 2026년 12월 26일 확인.',
          '[Fregata 약관](https://fregata.app/terms) — 라이선스, 가격, 준거법, 사용자 책임.',
          '[Fregata 개인정보 처리방침](https://fregata.app/privacy) — 개발사로 전송되는 데이터.',
          '[Fregata 문서](https://docs.fregata.app) — 요구 사항, 보관, 텔레메트리, Apple Home.',
          '[GitHub의 Fregata](https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0) — 릴리스 v0.18.4.0 노트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Frigate 리뷰](/ko/power-local-llm/frigate-review) — Fregata의 기반이 되는 오픈소스 엔진.',
          '[Scrypted 리뷰](/ko/power-local-llm/scrypted-review) — 유료 NVR 플러그인이 있는 카메라 허브.',
          '[Blue Iris 리뷰](/ko/power-local-llm/blue-iris-review) — AI 내장 Windows용 카메라 레코더.',
          '[Viseron 리뷰](/ko/power-local-llm/viseron-review) — 로컬 감지를 갖춘 자체 호스팅 레코더.',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
