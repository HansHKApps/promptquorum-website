// Tater Review: plain-HTTP login, Apple Silicon Mac app, English-only router
// Slug: tater-review
// Companion to: home-assistant-assist-review, mindroom-review, hermes-desktop-review
// Sources (all read 2026-12-25, no hands-on testing): taterassistant.com (home, integrations page, mobile app privacy page effective 2026-08-23; robots.txt has no Disallow), the TaterTotterson/Tater GitHub
// repository (README, installation, models and media, accounts docs, TRADEMARKS.md, AGPL-3.0 licence, release v3.1.2 published 2026-12-19). Trademark policy names Tater Totterson AI LLC; no address or country: no HQ flag. Free, no prices to localise.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://taterassistant.com',
    nugget: {
      angle: 'login over plain HTTP',
      fact: 'The account guide says password setup and login work over HTTP on your local network, that HTTP is not encrypted, and that you should use HTTPS or a secure VPN outside your home.',
      sourceUrl: 'https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Per Its Docs, Tater Logs You In Over Plain HTTP on Your Network, and the Mac App Needs Apple Silicon',
    seoTitle: 'Before You Install Tater: HTTP Login and Mac Limits',
    intro: '[Tater](https://taterassistant.com) is a free, AGPL-3.0 self-hosted assistant for your home that chats in a browser, a Mac app or a phone companion app, answers through voice satellites in your rooms and can make music, images and video with models you download. Version 3.1.2 was released on 19 December 2026. This review reflects the maker\'s site and mobile app privacy page plus the GitHub README, documentation and release page, read on 25 December 2026; PromptQuorum has not installed or tested Tater.',
    metaDescription: 'Per its docs, Tater logs you in over plain HTTP on your network, and its Mac app needs Apple Silicon. Install paths, downloads, privacy and alternatives.',
    twitterDescription: 'Per its docs, Tater logs you in over plain HTTP on your network, and its Mac app needs Apple Silicon. Install paths, downloads, privacy and alternatives.',
    audience: 'Home-lab users and Mac owners who want to know what Tater needs, what it costs, how its login and data handling work and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tater review',
    targetKeywords: [
      'tater review',
      'tater ai assistant',
      'tater assistant self-hosted',
      'tater voice satellite',
      'tater home assistant',
      'tater vs home assistant assist',
      'self-hosted home ai assistant',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater (version 3.1.2) is a free, open-source assistant for your home that runs on your own computer or server and uses a language model you host.** **Per the account guide, its password setup and login work over plain HTTP on your local network, so use HTTPS or a VPN away from home.**',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Tater?',
        answer: 'A host for it: an Apple Silicon Mac with macOS 15 or newer, a Linux machine with Docker, an Unraid server, Home Assistant or a Raspberry Pi image. It also needs a chat model, either a GGUF file it runs with llama.cpp on your hardware or a server you already run, such as Ollama or LM Studio.',
        bullets: [
          'Mac: the app needs Apple Silicon and macOS 15 or newer, per taterassistant.com.',
          'Linux: Docker images for CPU, NVIDIA and AMD, plus Unraid and Home Assistant installs.',
          'Login: password login works over plain HTTP on the local network, per the account guide.',
          'Cost: free, AGPL-3.0; models keep their own licenses.',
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
        label: 'Before You Install Tater',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Tater?',
        anchor: 'what-is-tater',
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
            text: 'Tater is a self-hosted assistant for your home that chats in a browser or phone app and can answer through voice speakers in your rooms.',
          },
          {
            type: 'plain-terms',
            text: 'You install it on a Mac or a Linux server, pick a language model that runs on your own hardware or on a server you already have, and optionally add voice satellites, smart-home connections and image, music or video models.',
          },
        ],
        items: [
          'Maintenance: version 3.1.2 was released on 19 December 2026 and the repository dates from 23 September 2025, so no stale-project warning applies.',
          'License: AGPL-3.0 for the code; the Tater name and logo fall under a separate trademark policy.',
          'Hardware: an Apple Silicon Mac, or Linux with CPU, NVIDIA or AMD images; video models download 9.7 GB or 28 GB.',
          'Interfaces: web interface, Mac app, phone companion app, voice satellites and chat portals such as Discord, Matrix and Telegram.',
          'Basis: the maker pages and GitHub files, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Tater. Statements about speed, quality, security, privacy and hardware needs are the maker\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Tater',
        content: '**Per its account guide, Tater\'s login works over plain HTTP on your local network, and its Mac app needs Apple Silicon.**',
        items: [
          'Login: per the [account guide](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md), password setup and login work over HTTP on your local network and HTTP is not encrypted. The guide says to use HTTPS or a secure VPN when you reach Tater outside your home, and passkeys need a stable, trusted HTTPS hostname.',
          'Platforms: the Mac app needs Apple Silicon and macOS 15 or newer, per [taterassistant.com](https://taterassistant.com). The Docker images use host networking and serve the web interface on port 8501, per the [installation guide](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md).',
          'Language and size: the Tater Dual decision router is on by default, supports English only and downloads about 108 MB on first start; the [models guide](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md) says to turn it off if you usually use another language. The video models download 9.7 GB (FastWan 2.2 5B) or 28 GB (LTX-2.3 Distilled 1.1).',
          'Microphones and people: voice satellites and the phone app use microphones, and the README lists firmware for supported, unlocked Amazon Echo devices. Recording people in your home can need their consent and can be regulated where you live; this is not legal advice.',
          'Licenses and name: the code is AGPL-3.0, and the [trademark policy](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md) says forks must remove the Tater name and logo and that commercial use of the name needs written permission. Model weights keep their own licenses, for example the ACE Music model license; check each one before commercial use. This is not legal advice.',
          'Alternatives: [Home Assistant Assist](/power-local-llm/home-assistant-assist-review), [MindRoom](/power-local-llm/mindroom-review) or [Hermes One](/power-local-llm/hermes-desktop-review) for a different kind of assistant.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Tater.',
      },
      overview: {
        id: 'what-is-tater',
        title: 'What Is Tater?',
        content: [
          '**Tater is a self-hosted assistant that combines a web interface called TaterOS, chat portals, voice satellites and a library of tools called Verbas.** Per the README, you can connect it to Discord, Home Assistant, HomeKit, IRC, macOS, Matrix, Meshtastic, Telegram and XBMC4Xbox, and the [integrations page](https://taterassistant.com/integrations/index.html) says optional integrations download only when you enable them.',
          'The code is published at [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater) under AGPL-3.0. The trademark policy names Tater Totterson AI LLC as the holder of the Tater name; it gives no address or country.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Tater is a free download for Mac, or an install on Linux, Unraid, Home Assistant or a Raspberry Pi.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon (macOS 15+)',
            'How to get it': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg), linked from the [website](https://taterassistant.com)',
          },
          {
            Option: 'Linux server',
            'How to get it': '[Docker images](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) for CPU, NVIDIA and AMD',
          },
          {
            Option: 'Unraid',
            'How to get it': 'Tater from Community Apps',
          },
          {
            Option: 'Home Assistant',
            'How to get it': '[Tater add-on](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) from the add-on repository',
          },
          {
            Option: 'Raspberry Pi Zero 2 W',
            'How to get it': '[Tater Embedded image](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest) with a Satellite1 HAT',
          },
          {
            Option: 'Linux or Mac from source',
            'How to get it': 'setup_tater.sh in the [repository](https://github.com/TaterTotterson/Tater)',
          },
          {
            Option: 'iPhone, iPad, Android',
            'How to get it': 'Phone companion: [App Store](https://apps.apple.com/app/little-spud/id6781400718), [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free (AGPL-3.0); model licenses vary',
          },
          {
            Option: 'Website',
            'How to get it': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            Option: 'Mobile app privacy policy',
            'How to get it': '[Privacy policy](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: 'Version reviewed: 3.1.2, released on 19 December 2026 per the [GitHub release](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), which is the latest upstream update at the time of checking.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Tater needs a host machine and a chat model; GPU use is optional and media models add large downloads.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple Silicon, macOS 15 or newer',
          },
          {
            Item: 'Linux',
            'What the sources say': 'Docker images: CPU, NVIDIA (CUDA), AMD (Vulkan, ROCm)',
          },
          {
            Item: 'Web interface',
            'What the sources say': 'Port 8501; Docker uses host networking',
          },
          {
            Item: 'Chat model',
            'What the sources say': 'GGUF via llama.cpp, or an OpenAI-compatible server',
          },
          {
            Item: 'Decision router',
            'What the sources say': 'About 108 MB, English only, can be turned off',
          },
          {
            Item: 'Video models',
            'What the sources say': '9.7 GB (FastWan) or 28 GB (LTX-2.3)',
          },
          {
            Item: 'Raspberry Pi',
            'What the sources say': 'microSD card of 16 GB or more; remote model and speech',
          },
        ],
        note: 'Sources: the installation guide, the models guide and taterassistant.com, read on 25 December 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s pages or the repository; none has been tested.**',
        ],
        items: [
          '**Chat.** A web interface, a Mac app and a phone companion app, with chat models via llama.cpp or an OpenAI-compatible server and an optional mode that assigns separate models to planning, verification and replies.',
          '**Voice.** Voice satellites in your rooms, including Voice PE, Satellite1, ReSpeaker XVF3800, ESP32-S3-BOX-3 and a Linux satellite, for talking to Tater from another room.',
          '**Home and chat portals.** Home Assistant, HomeKit, Discord, Matrix, Telegram and others, plus optional integrations and Verba tools that download when you enable them.',
          '**Media.** Music with ACE Music V1 Flash, images with Z-Image-Turbo, FLUX.2 Klein 4B or Qwen-Image models, and video with FastWan 2.2 5B or LTX-2.3 Distilled 1.1, loaded on demand.',
          '**Accounts.** Local login accounts, a People list with administrator-only tools and, with HTTPS, passkeys.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The mobile app privacy policy, effective 23 August 2026, says the Tater Assistant phone app has no hosted account service, ads, analytics or third-party tracking, and sends messages only to the Tater address you configure.** Push notifications use Apple Push Notification service on iOS and Firebase Cloud Messaging on Android as a wake-up, and the app then fetches the alert details from your Tater.',
          'On the server side, the models guide describes chat models that run on your own hardware with llama.cpp or on a server you run yourself. Optional integrations, such as web-search providers, are separate downloads that contact their own services when you enable them, per the integrations page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. The source is public under AGPL-3.0, but PromptQuorum has not audited the code or the network traffic, and the pages read name no country for the maker.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Home-lab users** who already run Docker, Unraid or Home Assistant and want a self-hosted assistant there.',
          '**Mac owners on Apple Silicon** who want an app that starts the server and opens the interface for them.',
          '**People with voice hardware** such as Voice PE or Satellite1 who want to talk to a self-hosted assistant in several rooms.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and quality.** PromptQuorum ran no chats, so answer quality, speed and voice latency are untested.',
          '**Privacy statements.** The phone app\'s no-analytics claims and the server\'s network traffic were not checked.',
          '**Security.** The login and account claims come from the documentation; PromptQuorum did not test them or an HTTPS setup.',
          '**Maker.** The trademark policy names Tater Totterson AI LLC; no address or country was found, and the repository was created on 23 September 2025.',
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
            App: '[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)',
            Platforms: 'Linux, web, iOS, Android',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Voice assistant built into Home Assistant',
          },
          {
            App: '[MindRoom](/power-local-llm/mindroom-review)',
            Platforms: 'macOS, Linux, iOS, Android',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'AI agents you message in Matrix chats',
          },
          {
            App: '[Hermes One](/power-local-llm/hermes-desktop-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Community desktop app for Hermes Agent',
          },
        ],
        note: 'Compare current price, license and platforms on each app\'s own page before choosing; none of these was tested against Tater.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is the Tater login encrypted?',
            a: 'Per the account guide, password setup and login work over HTTP on your local network, which is not encrypted. The guide says to use HTTPS or a secure VPN when you reach Tater outside your home.',
          },
          {
            q: 'Does Tater work on Windows?',
            a: 'The pages read list a Mac app, Docker on Linux, Unraid, Home Assistant, a Raspberry Pi image and a source setup for Linux or macOS; they list no Windows installer.',
          },
          {
            q: 'Does Tater need a GPU?',
            a: 'The installation guide offers a CPU Docker image, so a GPU is not required, but it says image and video models may render more slowly on the CPU. NVIDIA and AMD images use the GPU.',
          },
          {
            q: 'Does Tater work in languages other than English?',
            a: 'The Tater Dual router supports English only, and the models guide says to turn it off if you usually use another language; Tater then plans every request in full. Which languages the chat models and speech engines handle was not checked.',
          },
          {
            q: 'What is the latest version of Tater?',
            a: 'The latest release on GitHub is [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), published on 19 December 2026. Checked on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Tater is a free, AGPL-3.0 self-hosted assistant that brings a web interface, a Mac app, a phone companion, voice satellites and chat, smart-home and media tools together on your own hardware, and its documentation is detailed. Against that, per its account guide its login works over plain HTTP on your network unless you add HTTPS or a VPN, the Mac app needs Apple Silicon and macOS 15, the decision router is English-only, video models download up to 28 GB, the pages read name the maker only in a trademark policy, and every speed, quality, security and privacy statement is the maker\'s own. It suits home-lab users who accept those limits; readers who want another route can compare [Home Assistant Assist](/power-local-llm/home-assistant-assist-review) or [MindRoom](/power-local-llm/mindroom-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Tater website](https://taterassistant.com) and [integrations page](https://taterassistant.com/integrations/index.html) — product description and install options, checked 25 December 2026.',
          '[Tater mobile app privacy policy](https://taterassistant.com/privacy/mobile/index.html) — data handling, effective 23 August 2026.',
          '[Tater on GitHub](https://github.com/TaterTotterson/Tater) — README, installation, models and account guides, trademark policy, AGPL-3.0 license and the [v3.1.2 release](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Home Assistant Assist](/power-local-llm/home-assistant-assist-review) — the voice assistant built into Home Assistant.',
          '[MindRoom](/power-local-llm/mindroom-review) — AI agents you message in Matrix chats.',
          '[Hermes One](/power-local-llm/hermes-desktop-review) — a community desktop app for Hermes Agent.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Per Its Docs, Tater Logs You In Over Plain HTTP on Your Network, and the Mac App Needs Apple Silicon',
      description: 'Tater review: a free AGPL-3.0 self-hosted home AI assistant with chat, voice satellites, smart-home and media tools. Install paths, the HTTP login, model downloads, privacy and what is unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/tater-review',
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
        audienceType: 'Home-lab users and Mac owners evaluating a self-hosted home AI assistant',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Tater',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted home AI assistant',
        },
        {
          '@type': 'Thing',
          name: 'Voice satellites',
        },
        {
          '@type': 'Thing',
          name: 'Local AI media generation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/tater-review',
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
          name: 'Tater Review',
          item: 'https://www.promptquorum.com/power-local-llm/tater-review',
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
    title: 'Laut Doku läuft der Tater-Login im Heimnetz über unverschlüsseltes HTTP, die Mac-App braucht Apple Silicon',
    seoTitle: 'Tater installieren: HTTP-Anmeldung und Mac-Grenzen',
    intro: '[Tater](https://taterassistant.com) ist ein kostenloser, selbst gehosteter Assistent für zuhause unter AGPL-3.0, der im Browser, in einer Mac-App oder in einer Handy-Begleit-App chattet, über Sprachsatelliten in Ihren Räumen antwortet und mit heruntergeladenen Modellen Musik, Bilder und Videos erzeugen kann. Version 3.1.2 erschien am 19. Dezember 2026. Diese Rezension stützt sich auf die Website und die Datenschutzseite der mobilen App des Entwicklers sowie auf README, Dokumentation und Release-Seite auf GitHub, gelesen am 25. Dezember 2026; PromptQuorum hat Tater weder installiert noch getestet.',
    metaDescription: 'Laut Doku nutzt der Tater-Login im Heimnetz unverschlüsseltes HTTP, die Mac-App braucht Apple Silicon. Installation, Downloads, Datenschutz, Alternativen.',
    twitterDescription: 'Laut Doku nutzt der Tater-Login im Heimnetz unverschlüsseltes HTTP, die Mac-App braucht Apple Silicon. Installation, Downloads, Datenschutz, Alternativen.',
    audience: 'Home-Lab-Nutzer und Mac-Besitzer, die wissen möchten, was Tater braucht, was es kostet, wie Login und Datenumgang funktionieren und welche Aussagen die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tater Rezension',
    targetKeywords: [
      'tater rezension',
      'tater ki-assistent',
      'tater assistant selbst gehostet',
      'tater sprachsatellit',
      'tater home assistant',
      'tater vs home assistant assist',
      'selbst gehosteter ki-assistent zuhause',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater (Version 3.1.2) ist ein kostenloser, quelloffener Assistent für zuhause, der auf Ihrem eigenen Rechner oder Server läuft und ein Sprachmodell nutzt, das Sie selbst betreiben.** **Laut Konto-Anleitung laufen Passwort-Einrichtung und Login im Heimnetz über unverschlüsseltes HTTP; außerhalb des Hauses sollten Sie HTTPS oder ein VPN verwenden.**',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um Tater zu nutzen?',
        answer: 'Einen Host dafür: einen Apple-Silicon-Mac mit macOS 15 oder neuer, einen Linux-Rechner mit Docker, einen Unraid-Server, Home Assistant oder ein Raspberry-Pi-Image. Dazu ein Chatmodell, entweder eine GGUF-Datei, die Tater mit llama.cpp auf Ihrer Hardware ausführt, oder ein Server, den Sie schon betreiben, etwa Ollama oder LM Studio.',
        bullets: [
          'Mac: Die App braucht laut taterassistant.com Apple Silicon und macOS 15 oder neuer.',
          'Linux: Docker-Images für CPU, NVIDIA und AMD sowie Installationen für Unraid und Home Assistant.',
          'Login: Der Passwort-Login läuft laut Konto-Anleitung im lokalen Netz über unverschlüsseltes HTTP.',
          'Kosten: kostenlos, AGPL-3.0; Modelle behalten ihre eigenen Lizenzen.',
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
        label: 'Bevor Sie Tater installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Tater?',
        anchor: 'what-is-tater',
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
            text: 'Tater ist ein selbst gehosteter Assistent für zuhause, der im Browser oder in der Handy-App chattet und über Sprachlautsprecher in Ihren Räumen antworten kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren ihn auf einem Mac oder Linux-Server, wählen ein Sprachmodell, das auf Ihrer eigenen Hardware oder auf einem vorhandenen Server läuft, und ergänzen nach Wunsch Sprachsatelliten, Smart-Home-Anbindungen und Bild-, Musik- oder Videomodelle.',
          },
        ],
        items: [
          'Pflege: Version 3.1.2 erschien am 19. Dezember 2026, das Repository stammt vom 23. September 2025; eine Warnung vor einem veralteten Projekt gilt daher nicht.',
          'Lizenz: AGPL-3.0 für den Code; Name und Logo von Tater fallen unter eine eigene Markenrichtlinie.',
          'Hardware: ein Apple-Silicon-Mac oder Linux mit CPU-, NVIDIA- oder AMD-Images; Videomodelle laden 9,7 GB oder 28 GB herunter.',
          'Oberflächen: Weboberfläche, Mac-App, Handy-Begleit-App, Sprachsatelliten und Chat-Portale wie Discord, Matrix und Telegram.',
          'Grundlage: die Seiten des Entwicklers und die GitHub-Dateien, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Tater weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Qualität, Sicherheit, Datenschutz und Hardwarebedarf stammen vom Entwickler.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Tater installieren',
        content: '**Laut Konto-Anleitung läuft der Login von Tater im Heimnetz über unverschlüsseltes HTTP, und die Mac-App braucht Apple Silicon.**',
        items: [
          'Login: Laut [Konto-Anleitung](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md) laufen Passwort-Einrichtung und Login im lokalen Netz über HTTP, und HTTP ist nicht verschlüsselt. Die Anleitung rät zu HTTPS oder einem sicheren VPN, wenn Sie Tater außerhalb Ihres Hauses erreichen, und Passkeys brauchen einen stabilen, vertrauenswürdigen HTTPS-Hostnamen.',
          'Plattformen: Die Mac-App braucht laut [taterassistant.com](https://taterassistant.com) Apple Silicon und macOS 15 oder neuer. Die Docker-Images nutzen laut [Installationsanleitung](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) das Host-Netzwerk und stellen die Weboberfläche auf Port 8501 bereit.',
          'Sprache und Größe: Der Entscheidungsrouter Tater Dual ist standardmäßig aktiv, unterstützt nur Englisch und lädt beim ersten Start etwa 108 MB herunter; die [Modell-Anleitung](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md) rät, ihn abzuschalten, wenn Sie meist eine andere Sprache nutzen. Die Videomodelle laden 9,7 GB (FastWan 2.2 5B) oder 28 GB (LTX-2.3 Distilled 1.1) herunter.',
          'Mikrofone und Personen: Sprachsatelliten und die Handy-App nutzen Mikrofone, und das README nennt Firmware für unterstützte, entsperrte Amazon-Echo-Geräte. Personen in Ihrem Zuhause aufzunehmen, kann deren Einwilligung erfordern und an Ihrem Wohnort reguliert sein; dies ist keine Rechtsberatung.',
          'Lizenzen und Name: Der Code steht unter AGPL-3.0, und die [Markenrichtlinie](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md) verlangt, dass Forks den Namen und das Logo von Tater entfernen und dass die kommerzielle Nutzung des Namens eine schriftliche Erlaubnis braucht. Modellgewichte behalten ihre eigenen Lizenzen, zum Beispiel die Modelllizenz von ACE Music; prüfen Sie jede vor kommerzieller Nutzung. Dies ist keine Rechtsberatung.',
          'Alternativen: [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review), [MindRoom](/de/power-local-llm/mindroom-review) oder [Hermes One](/de/power-local-llm/hermes-desktop-review) für eine andere Art von Assistent.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Tater nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-tater',
        title: 'Was ist Tater?',
        content: [
          '**Tater ist ein selbst gehosteter Assistent, der eine Weboberfläche namens TaterOS, Chat-Portale, Sprachsatelliten und eine Bibliothek von Werkzeugen namens Verbas verbindet.** Laut README lässt er sich mit Discord, Home Assistant, HomeKit, IRC, macOS, Matrix, Meshtastic, Telegram und XBMC4Xbox verbinden, und die [Integrationsseite](https://taterassistant.com/integrations/index.html) sagt, dass optionale Integrationen erst beim Aktivieren heruntergeladen werden.',
          'Der Code liegt unter [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater) unter AGPL-3.0. Die Markenrichtlinie nennt Tater Totterson AI LLC als Inhaber des Namens Tater; sie nennt weder Adresse noch Land.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Tater ist ein kostenloser Download für den Mac oder eine Installation auf Linux, Unraid, Home Assistant oder einem Raspberry Pi.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon (macOS 15+)',
            'So erhalten Sie es': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg), verlinkt von der [Website](https://taterassistant.com)',
          },
          {
            Option: 'Linux-Server',
            'So erhalten Sie es': '[Docker-Images](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) für CPU, NVIDIA und AMD',
          },
          {
            Option: 'Unraid',
            'So erhalten Sie es': 'Tater aus den Community Apps',
          },
          {
            Option: 'Home Assistant',
            'So erhalten Sie es': '[Tater-Add-on](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) aus dem Add-on-Repository',
          },
          {
            Option: 'Raspberry Pi Zero 2 W',
            'So erhalten Sie es': '[Tater-Embedded-Image](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest) mit einem Satellite1 HAT',
          },
          {
            Option: 'Linux oder Mac aus dem Quellcode',
            'So erhalten Sie es': 'setup_tater.sh im [Repository](https://github.com/TaterTotterson/Tater)',
          },
          {
            Option: 'iPhone, iPad, Android',
            'So erhalten Sie es': 'Handy-Begleiter: [App Store](https://apps.apple.com/app/little-spud/id6781400718), [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos (AGPL-3.0); Modelllizenzen variieren',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            Option: 'Datenschutz der mobilen App',
            'So erhalten Sie es': '[Datenschutzerklärung](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: 'Geprüfte Version: 3.1.2, veröffentlicht am 19. Dezember 2026 laut [GitHub-Release](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2); das ist zum Prüfzeitpunkt das jüngste Update des Projekts.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Tater braucht einen Host-Rechner und ein Chatmodell; die GPU-Nutzung ist optional, und Medienmodelle bringen große Downloads mit.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'Apple Silicon, macOS 15 oder neuer',
          },
          {
            Punkt: 'Linux',
            'Was die Quellen sagen': 'Docker-Images: CPU, NVIDIA (CUDA), AMD (Vulkan, ROCm)',
          },
          {
            Punkt: 'Weboberfläche',
            'Was die Quellen sagen': 'Port 8501; Docker nutzt das Host-Netzwerk',
          },
          {
            Punkt: 'Chatmodell',
            'Was die Quellen sagen': 'GGUF über llama.cpp oder OpenAI-kompatibler Server',
          },
          {
            Punkt: 'Entscheidungsrouter',
            'Was die Quellen sagen': 'Etwa 108 MB, nur Englisch, abschaltbar',
          },
          {
            Punkt: 'Videomodelle',
            'Was die Quellen sagen': '9,7 GB (FastWan) oder 28 GB (LTX-2.3)',
          },
          {
            Punkt: 'Raspberry Pi',
            'Was die Quellen sagen': 'microSD ab 16 GB; Modell und Sprache extern',
          },
        ],
        note: 'Quellen: Installationsanleitung, Modell-Anleitung und taterassistant.com, gelesen am 25. Dezember 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt von den Seiten des Entwicklers oder aus dem Repository; nichts davon wurde getestet.**',
        ],
        items: [
          '**Chat.** Eine Weboberfläche, eine Mac-App und eine Handy-Begleit-App, mit Chatmodellen über llama.cpp oder einen OpenAI-kompatiblen Server und einem optionalen Modus, der Planung, Prüfung und Antworten getrennte Modelle zuweist.',
          '**Sprache.** Sprachsatelliten in Ihren Räumen, darunter Voice PE, Satellite1, ReSpeaker XVF3800, ESP32-S3-BOX-3 und ein Linux-Satellit, um aus einem anderen Raum mit Tater zu sprechen.',
          '**Zuhause und Chat-Portale.** Home Assistant, HomeKit, Discord, Matrix, Telegram und weitere, dazu optionale Integrationen und Verba-Werkzeuge, die beim Aktivieren heruntergeladen werden.',
          '**Medien.** Musik mit ACE Music V1 Flash, Bilder mit Z-Image-Turbo, FLUX.2 Klein 4B oder Qwen-Image-Modellen und Video mit FastWan 2.2 5B oder LTX-2.3 Distilled 1.1, bei Bedarf geladen.',
          '**Konten.** Lokale Login-Konten, eine Personenliste mit Werkzeugen nur für Administratoren und, mit HTTPS, Passkeys.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Die Datenschutzerklärung der mobilen App, gültig ab dem 23. August 2026, sagt, die Handy-App Tater Assistant habe keinen gehosteten Kontodienst, keine Werbung, keine Analysen und kein Tracking durch Dritte und sende Nachrichten nur an die von Ihnen eingestellte Tater-Adresse.** Push-Benachrichtigungen laufen als Weckruf über den Apple Push Notification Service unter iOS und über Firebase Cloud Messaging unter Android, und die App holt die Details dann von Ihrem Tater.',
          'Serverseitig beschreibt die Modell-Anleitung Chatmodelle, die mit llama.cpp auf Ihrer eigenen Hardware oder auf einem Server laufen, den Sie selbst betreiben. Optionale Integrationen, etwa Websuche-Anbieter, sind eigene Downloads und kontaktieren laut Integrationsseite beim Aktivieren ihre eigenen Dienste.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Entwicklers. Der Quellcode ist unter AGPL-3.0 öffentlich, aber PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft, und die gelesenen Seiten nennen kein Land des Entwicklers.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Home-Lab-Nutzer**, die schon Docker, Unraid oder Home Assistant betreiben und dort einen selbst gehosteten Assistenten wollen.',
          '**Mac-Besitzer mit Apple Silicon**, die eine App wollen, die den Server startet und die Oberfläche öffnet.',
          '**Menschen mit Sprachhardware** wie Voice PE oder Satellite1, die in mehreren Räumen mit einem selbst gehosteten Assistenten sprechen möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo und Qualität.** PromptQuorum hat keine Chats ausgeführt; Antwortqualität, Tempo und Sprachlatenz sind ungetestet.',
          '**Datenschutzaussagen.** Die Aussagen der Handy-App zu fehlenden Analysen und der Netzwerkverkehr des Servers wurden nicht geprüft.',
          '**Sicherheit.** Die Angaben zu Login und Konten stammen aus der Dokumentation; PromptQuorum hat sie und eine HTTPS-Einrichtung nicht getestet.',
          '**Entwickler.** Die Markenrichtlinie nennt Tater Totterson AI LLC; Adresse und Land wurden nicht gefunden, und das Repository wurde am 23. September 2025 angelegt.',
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
            App: '[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)',
            Plattformen: 'Linux, Web, iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'In Home Assistant eingebauter Sprachassistent',
          },
          {
            App: '[MindRoom](/de/power-local-llm/mindroom-review)',
            Plattformen: 'macOS, Linux, iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'KI-Agenten, denen Sie in Matrix-Chats schreiben',
          },
          {
            App: '[Hermes One](/de/power-local-llm/hermes-desktop-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Community-Desktop-App für Hermes Agent',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite der App, bevor Sie sich entscheiden; keine dieser Apps wurde gegen Tater getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist der Tater-Login verschlüsselt?',
            a: 'Laut Konto-Anleitung laufen Passwort-Einrichtung und Login im lokalen Netz über HTTP, das nicht verschlüsselt ist. Die Anleitung rät zu HTTPS oder einem sicheren VPN, wenn Sie Tater außerhalb Ihres Hauses erreichen.',
          },
          {
            q: 'Funktioniert Tater unter Windows?',
            a: 'Die gelesenen Seiten nennen eine Mac-App, Docker unter Linux, Unraid, Home Assistant, ein Raspberry-Pi-Image und eine Einrichtung aus dem Quellcode für Linux oder macOS; einen Windows-Installer nennen sie nicht.',
          },
          {
            q: 'Braucht Tater eine GPU?',
            a: 'Die Installationsanleitung bietet ein CPU-Docker-Image an, eine GPU ist also nicht nötig, doch Bild- und Videomodelle können auf der CPU langsamer rendern. NVIDIA- und AMD-Images nutzen die GPU.',
          },
          {
            q: 'Funktioniert Tater in anderen Sprachen als Englisch?',
            a: 'Der Router Tater Dual unterstützt nur Englisch, und die Modell-Anleitung rät, ihn abzuschalten, wenn Sie meist eine andere Sprache nutzen; Tater plant dann jede Anfrage vollständig. Welche Sprachen die Chatmodelle und Sprach-Engines beherrschen, wurde nicht geprüft.',
          },
          {
            q: 'Was ist die aktuelle Version von Tater?',
            a: 'Das neueste Release auf GitHub ist [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), veröffentlicht am 19. Dezember 2026. Geprüft am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Tater ist ein kostenloser, selbst gehosteter Assistent unter AGPL-3.0, der Weboberfläche, Mac-App, Handy-Begleiter, Sprachsatelliten sowie Chat-, Smart-Home- und Medienwerkzeuge auf Ihrer eigenen Hardware zusammenbringt, und seine Dokumentation ist ausführlich. Dagegen läuft der Login laut Konto-Anleitung im Heimnetz über unverschlüsseltes HTTP, solange Sie kein HTTPS oder VPN ergänzen, die Mac-App braucht Apple Silicon und macOS 15, der Entscheidungsrouter kann nur Englisch, Videomodelle laden bis zu 28 GB herunter, die gelesenen Seiten nennen den Entwickler nur in einer Markenrichtlinie, und jede Aussage zu Tempo, Qualität, Sicherheit und Datenschutz stammt vom Entwickler selbst. Es passt zu Home-Lab-Nutzern, die diese Grenzen akzeptieren; wer einen anderen Weg sucht, kann [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review) oder [MindRoom](/de/power-local-llm/mindroom-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Tater-Website](https://taterassistant.com) und [Integrationsseite](https://taterassistant.com/integrations/index.html) — Produktbeschreibung und Installationswege, geprüft am 25. Dezember 2026.',
          '[Datenschutzerklärung der Tater-App](https://taterassistant.com/privacy/mobile/index.html) — Datenverarbeitung, gültig ab dem 23. August 2026.',
          '[Tater auf GitHub](https://github.com/TaterTotterson/Tater) — README, Installations-, Modell- und Konto-Anleitung, Markenrichtlinie, AGPL-3.0-Lizenz und das [Release v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review) — der in Home Assistant eingebaute Sprachassistent.',
          '[MindRoom](/de/power-local-llm/mindroom-review) — KI-Agenten, denen Sie in Matrix-Chats schreiben.',
          '[Hermes One](/de/power-local-llm/hermes-desktop-review) — eine Community-Desktop-App für Hermes Agent.',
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
    title: 'Selon sa doc, Tater se connecte en HTTP non chiffré sur votre réseau, et son app Mac exige Apple Silicon',
    seoTitle: 'Avant d’installer Tater : connexion HTTP et limites Mac',
    intro: '[Tater](https://taterassistant.com) est un assistant gratuit, auto-hébergé et sous licence AGPL-3.0 pour la maison : il discute dans un navigateur, dans une app Mac ou dans une app mobile compagnon, répond par des satellites vocaux dans vos pièces et peut créer de la musique, des images et des vidéos avec des modèles que vous téléchargez. La version 3.1.2 est sortie le 19 décembre 2026. Cet avis s’appuie sur le site du développeur et sa page de confidentialité de l’app mobile, ainsi que sur le README, la documentation et la page de version sur GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Tater.',
    metaDescription: 'Selon sa doc, la connexion à Tater est en HTTP non chiffré sur votre réseau, et l’app Mac exige Apple Silicon. Installation, téléchargements, vie privée.',
    twitterDescription: 'Selon sa doc, la connexion à Tater est en HTTP non chiffré sur votre réseau, et l’app Mac exige Apple Silicon. Installation, téléchargements, vie privée.',
    audience: 'Les amateurs de home lab et les utilisateurs de Mac qui veulent savoir ce que Tater exige, ce qu’il coûte, comment fonctionnent sa connexion et son traitement des données, et ce que les sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Tater',
    targetKeywords: [
      'avis tater',
      'tater assistant ia',
      'tater assistant auto-hébergé',
      'tater satellite vocal',
      'tater home assistant',
      'tater vs home assistant assist',
      'assistant ia domestique auto-hébergé',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater (version 3.1.2) est un assistant gratuit et open source pour la maison, qui tourne sur votre propre ordinateur ou serveur et utilise un modèle de langage que vous hébergez.** **Selon le guide des comptes, la création du mot de passe et la connexion se font en HTTP non chiffré sur votre réseau local ; hors de chez vous, utilisez HTTPS ou un VPN.**',
    quickAnswerTop: {
      fr: {
        question: 'Que faut-il pour faire tourner Tater ?',
        answer: 'Une machine pour l’héberger : un Mac Apple Silicon sous macOS 15 ou plus récent, un ordinateur Linux avec Docker, un serveur Unraid, Home Assistant ou une image Raspberry Pi. Il faut aussi un modèle de chat, soit un fichier GGUF que Tater exécute avec llama.cpp sur votre matériel, soit un serveur que vous utilisez déjà, comme Ollama ou LM Studio.',
        bullets: [
          'Mac : l’app exige Apple Silicon et macOS 15 ou plus récent, selon taterassistant.com.',
          'Linux : images Docker pour CPU, NVIDIA et AMD, plus des installations pour Unraid et Home Assistant.',
          'Connexion : la connexion par mot de passe passe en HTTP non chiffré sur le réseau local, selon le guide des comptes.',
          'Coût : gratuit, AGPL-3.0 ; les modèles gardent leurs propres licences.',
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
        label: 'Avant d’installer Tater',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Tater ?',
        anchor: 'what-is-tater',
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
            text: 'Tater est un assistant auto-hébergé pour la maison qui discute dans un navigateur ou une app mobile et peut répondre par des enceintes vocales dans vos pièces.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez sur un Mac ou un serveur Linux, choisissez un modèle de langage qui tourne sur votre matériel ou sur un serveur existant, puis ajoutez au besoin des satellites vocaux, des connexions domotiques et des modèles d’image, de musique ou de vidéo.',
          },
        ],
        items: [
          'Maintenance : la version 3.1.2 est sortie le 19 décembre 2026 et le dépôt date du 23 septembre 2025 ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : AGPL-3.0 pour le code ; le nom et le logo de Tater relèvent d’une politique de marque distincte.',
          'Matériel : un Mac Apple Silicon, ou Linux avec des images CPU, NVIDIA ou AMD ; les modèles vidéo se téléchargent en 9,7 Go ou 28 Go.',
          'Interfaces : interface web, app Mac, app mobile compagnon, satellites vocaux et portails de chat comme Discord, Matrix et Telegram.',
          'Base : les pages du développeur et les fichiers GitHub, consultés le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Tater. Les affirmations sur la vitesse, la qualité, la sécurité, la vie privée et le matériel requis viennent du développeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Tater',
        content: '**Selon son guide des comptes, la connexion à Tater se fait en HTTP non chiffré sur votre réseau local, et son app Mac exige Apple Silicon.**',
        items: [
          'Connexion : selon le [guide des comptes](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md), la création du mot de passe et la connexion se font en HTTP sur votre réseau local, et HTTP n’est pas chiffré. Le guide conseille HTTPS ou un VPN sûr pour accéder à Tater hors de chez vous, et les clés d’accès exigent un nom d’hôte HTTPS stable et approuvé.',
          'Plateformes : l’app Mac exige Apple Silicon et macOS 15 ou plus récent, selon [taterassistant.com](https://taterassistant.com). Les images Docker utilisent le réseau de l’hôte et servent l’interface web sur le port 8501, selon le [guide d’installation](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md).',
          'Langue et taille : le routeur de décision Tater Dual est actif par défaut, ne gère que l’anglais et télécharge environ 108 Mo au premier démarrage ; le [guide des modèles](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md) conseille de le désactiver si vous parlez surtout une autre langue. Les modèles vidéo se téléchargent en 9,7 Go (FastWan 2.2 5B) ou 28 Go (LTX-2.3 Distilled 1.1).',
          'Micros et personnes : les satellites vocaux et l’app mobile utilisent des microphones, et le README mentionne un firmware pour des appareils Amazon Echo compatibles et déverrouillés. Enregistrer des personnes chez vous peut exiger leur consentement et être réglementé là où vous vivez ; ceci ne constitue pas un conseil juridique.',
          'Licences et nom : le code est sous AGPL-3.0, et la [politique de marque](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md) exige que les forks retirent le nom et le logo de Tater et que tout usage commercial du nom ait une autorisation écrite. Les poids des modèles gardent leurs propres licences, par exemple la licence du modèle ACE Music ; vérifiez chacune avant un usage commercial. Ceci ne constitue pas un conseil juridique.',
          'Alternatives : [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review), [MindRoom](/fr/power-local-llm/mindroom-review) ou [Hermes One](/fr/power-local-llm/hermes-desktop-review) pour un autre type d’assistant.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Tater.',
      },
      overview: {
        id: 'what-is-tater',
        title: 'Qu’est-ce que Tater ?',
        content: [
          '**Tater est un assistant auto-hébergé qui réunit une interface web nommée TaterOS, des portails de chat, des satellites vocaux et une bibliothèque d’outils appelés Verbas.** Selon le README, on peut le relier à Discord, Home Assistant, HomeKit, IRC, macOS, Matrix, Meshtastic, Telegram et XBMC4Xbox, et la [page des intégrations](https://taterassistant.com/integrations/index.html) précise que les intégrations facultatives ne se téléchargent qu’une fois activées.',
          'Le code est publié sur [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater) sous AGPL-3.0. La politique de marque désigne Tater Totterson AI LLC comme titulaire du nom Tater ; elle n’indique ni adresse ni pays.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Tater se télécharge gratuitement pour Mac, ou s’installe sur Linux, Unraid, Home Assistant ou un Raspberry Pi.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon (macOS 15+)',
            'Comment l’obtenir': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg), lié depuis le [site](https://taterassistant.com)',
          },
          {
            Option: 'Serveur Linux',
            'Comment l’obtenir': '[Images Docker](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) pour CPU, NVIDIA et AMD',
          },
          {
            Option: 'Unraid',
            'Comment l’obtenir': 'Tater depuis les Community Apps',
          },
          {
            Option: 'Home Assistant',
            'Comment l’obtenir': '[Add-on Tater](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) depuis le dépôt d’add-ons',
          },
          {
            Option: 'Raspberry Pi Zero 2 W',
            'Comment l’obtenir': '[Image Tater Embedded](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest) avec un Satellite1 HAT',
          },
          {
            Option: 'Linux ou Mac depuis les sources',
            'Comment l’obtenir': 'setup_tater.sh dans le [dépôt](https://github.com/TaterTotterson/Tater)',
          },
          {
            Option: 'iPhone, iPad, Android',
            'Comment l’obtenir': 'Compagnon mobile : [App Store](https://apps.apple.com/app/little-spud/id6781400718), [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit (AGPL-3.0) ; les licences des modèles varient',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            Option: 'Confidentialité de l’app mobile',
            'Comment l’obtenir': '[Politique de confidentialité](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: 'Version examinée : 3.1.2, publiée le 19 décembre 2026 selon la [version GitHub](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), soit la dernière mise à jour du projet au moment de la vérification.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Tater exige une machine hôte et un modèle de chat ; le GPU est facultatif et les modèles multimédias ajoutent de gros téléchargements.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'Apple Silicon, macOS 15 ou plus récent',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'Images Docker : CPU, NVIDIA (CUDA), AMD (Vulkan, ROCm)',
          },
          {
            'Élément': 'Interface web',
            'Ce que disent les sources': 'Port 8501 ; Docker utilise le réseau de l’hôte',
          },
          {
            'Élément': 'Modèle de chat',
            'Ce que disent les sources': 'GGUF via llama.cpp, ou serveur compatible OpenAI',
          },
          {
            'Élément': 'Routeur de décision',
            'Ce que disent les sources': 'Environ 108 Mo, anglais seul, désactivable',
          },
          {
            'Élément': 'Modèles vidéo',
            'Ce que disent les sources': '9,7 Go (FastWan) ou 28 Go (LTX-2.3)',
          },
          {
            'Élément': 'Raspberry Pi',
            'Ce que disent les sources': 'Carte microSD de 16 Go ou plus ; modèle et voix distants',
          },
        ],
        note: 'Sources : le guide d’installation, le guide des modèles et taterassistant.com, consultés le 25 décembre 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit vient des pages du développeur ou du dépôt ; rien n’a été testé.**',
        ],
        items: [
          '**Chat.** Une interface web, une app Mac et une app mobile compagnon, avec des modèles de chat via llama.cpp ou un serveur compatible OpenAI et un mode facultatif qui attribue des modèles distincts à la planification, à la vérification et aux réponses.',
          '**Voix.** Des satellites vocaux dans vos pièces, dont Voice PE, Satellite1, ReSpeaker XVF3800, ESP32-S3-BOX-3 et un satellite Linux, pour parler à Tater depuis une autre pièce.',
          '**Maison et portails de chat.** Home Assistant, HomeKit, Discord, Matrix, Telegram et d’autres, plus des intégrations facultatives et des outils Verba téléchargés à l’activation.',
          '**Multimédia.** Musique avec ACE Music V1 Flash, images avec Z-Image-Turbo, FLUX.2 Klein 4B ou des modèles Qwen-Image, et vidéo avec FastWan 2.2 5B ou LTX-2.3 Distilled 1.1, chargés à la demande.',
          '**Comptes.** Des comptes de connexion locaux, une liste de personnes avec des outils réservés aux administrateurs et, avec HTTPS, des clés d’accès.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**La politique de confidentialité de l’app mobile, en vigueur depuis le 23 août 2026, dit que l’app mobile Tater Assistant n’a ni service de compte hébergé, ni publicité, ni analyse, ni suivi par des tiers, et qu’elle n’envoie les messages qu’à l’adresse Tater que vous configurez.** Les notifications push passent par l’Apple Push Notification service sur iOS et Firebase Cloud Messaging sur Android comme simple réveil, puis l’app récupère le détail auprès de votre Tater.',
          'Côté serveur, le guide des modèles décrit des modèles de chat qui tournent sur votre propre matériel avec llama.cpp ou sur un serveur que vous gérez vous-même. Les intégrations facultatives, comme les fournisseurs de recherche web, sont des téléchargements séparés et contactent leurs propres services quand vous les activez, selon la page des intégrations.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les affirmations du développeur. Le code source est public sous AGPL-3.0, mais PromptQuorum n’a audité ni le code ni le trafic réseau, et les pages consultées n’indiquent aucun pays pour le développeur.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les amateurs de home lab** qui font déjà tourner Docker, Unraid ou Home Assistant et veulent y ajouter un assistant auto-hébergé.',
          '**Les propriétaires de Mac Apple Silicon** qui veulent une app qui démarre le serveur et ouvre l’interface à leur place.',
          '**Les personnes équipées en matériel vocal** comme Voice PE ou Satellite1 qui veulent parler à un assistant auto-hébergé dans plusieurs pièces.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et qualité.** PromptQuorum n’a lancé aucune conversation ; la qualité des réponses, la vitesse et la latence vocale ne sont pas testées.',
          '**Déclarations sur la vie privée.** L’absence d’analyse annoncée pour l’app mobile et le trafic réseau du serveur n’ont pas été vérifiés.',
          '**Sécurité.** Les indications sur la connexion et les comptes viennent de la documentation ; PromptQuorum ne les a pas testées, ni une configuration HTTPS.',
          '**Développeur.** La politique de marque nomme Tater Totterson AI LLC ; aucune adresse ni aucun pays n’ont été trouvés, et le dépôt a été créé le 23 septembre 2025.',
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
            Application: '[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)',
            Plateformes: 'Linux, web, iOS, Android',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Assistant vocal intégré à Home Assistant',
          },
          {
            Application: '[MindRoom](/fr/power-local-llm/mindroom-review)',
            Plateformes: 'macOS, Linux, iOS, Android',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Agents d’IA auxquels on écrit dans des discussions Matrix',
          },
          {
            Application: '[Hermes One](/fr/power-local-llm/hermes-desktop-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'App de bureau communautaire pour Hermes Agent',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes sur la page de chaque app avant de choisir ; aucune de ces apps n’a été testée face à Tater.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'La connexion à Tater est-elle chiffrée ?',
            a: 'Selon le guide des comptes, la création du mot de passe et la connexion se font en HTTP sur votre réseau local, ce qui n’est pas chiffré. Le guide conseille HTTPS ou un VPN sûr pour accéder à Tater hors de chez vous.',
          },
          {
            q: 'Tater fonctionne-t-il sous Windows ?',
            a: 'Les pages consultées citent une app Mac, Docker sous Linux, Unraid, Home Assistant, une image Raspberry Pi et une installation depuis les sources pour Linux ou macOS ; elles ne citent aucun installeur Windows.',
          },
          {
            q: 'Tater a-t-il besoin d’un GPU ?',
            a: 'Le guide d’installation propose une image Docker CPU, un GPU n’est donc pas obligatoire, mais les modèles d’image et de vidéo peuvent être plus lents sur le CPU. Les images NVIDIA et AMD utilisent le GPU.',
          },
          {
            q: 'Tater fonctionne-t-il dans d’autres langues que l’anglais ?',
            a: 'Le routeur Tater Dual ne gère que l’anglais, et le guide des modèles conseille de le désactiver si vous parlez surtout une autre langue ; Tater planifie alors chaque demande en entier. Les langues gérées par les modèles de chat et les moteurs vocaux n’ont pas été vérifiées.',
          },
          {
            q: 'Quelle est la dernière version de Tater ?',
            a: 'La dernière version sur GitHub est la [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), publiée le 19 décembre 2026. Vérifié le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Tater est un assistant gratuit, auto-hébergé et sous AGPL-3.0, qui réunit interface web, app Mac, compagnon mobile, satellites vocaux et outils de chat, de domotique et de multimédia sur votre propre matériel, avec une documentation détaillée. En contrepartie, selon son guide des comptes, sa connexion passe en HTTP non chiffré sur votre réseau tant que vous n’ajoutez ni HTTPS ni VPN, l’app Mac exige Apple Silicon et macOS 15, le routeur de décision ne gère que l’anglais, les modèles vidéo pèsent jusqu’à 28 Go, les pages consultées ne nomment le développeur que dans une politique de marque, et chaque affirmation sur la vitesse, la qualité, la sécurité et la vie privée vient du développeur. Il convient aux amateurs de home lab qui acceptent ces limites ; pour une autre voie, comparez [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) ou [MindRoom](/fr/power-local-llm/mindroom-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Tater](https://taterassistant.com) et [page des intégrations](https://taterassistant.com/integrations/index.html) — description du produit et modes d’installation, consultés le 25 décembre 2026.',
          '[Politique de confidentialité de l’app mobile Tater](https://taterassistant.com/privacy/mobile/index.html) — traitement des données, en vigueur depuis le 23 août 2026.',
          '[Tater sur GitHub](https://github.com/TaterTotterson/Tater) — README, guides d’installation, de modèles et de comptes, politique de marque, licence AGPL-3.0 et la [version v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) — l’assistant vocal intégré à Home Assistant.',
          '[MindRoom](/fr/power-local-llm/mindroom-review) — des agents d’IA auxquels on écrit dans des discussions Matrix.',
          '[Hermes One](/fr/power-local-llm/hermes-desktop-review) — une app de bureau communautaire pour Hermes Agent.',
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
    title: 'Según su documentación, Tater inicia sesión por HTTP sin cifrar en tu red, y su app de Mac exige Apple Silicon',
    seoTitle: 'Antes de instalar Tater: acceso HTTP y límites en Mac',
    intro: '[Tater](https://taterassistant.com) es un asistente gratuito, autoalojado y con licencia AGPL-3.0 para el hogar: conversa en un navegador, en una app de Mac o en una app móvil complementaria, responde por satélites de voz en tus habitaciones y puede crear música, imágenes y vídeo con modelos que descargas. La versión 3.1.2 salió el 19 de diciembre de 2026. Esta reseña se basa en el sitio del desarrollador y la página de privacidad de su app móvil, además del README, la documentación y la página de la versión en GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Tater.',
    metaDescription: 'Según su documentación, el acceso a Tater va por HTTP sin cifrar en tu red y su app de Mac exige Apple Silicon. Instalación, descargas y privacidad.',
    twitterDescription: 'Según su documentación, el acceso a Tater va por HTTP sin cifrar en tu red y su app de Mac exige Apple Silicon. Instalación, descargas y privacidad.',
    audience: 'Aficionados al home lab y usuarios de Mac que quieren saber qué necesita Tater, cuánto cuesta, cómo funcionan su inicio de sesión y el trato de datos, y qué dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Tater',
    targetKeywords: [
      'reseña tater',
      'tater asistente ia',
      'tater asistente autoalojado',
      'tater satélite de voz',
      'tater home assistant',
      'tater vs home assistant assist',
      'asistente de ia doméstico autoalojado',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater (versión 3.1.2) es un asistente gratuito y de código abierto para el hogar que se ejecuta en tu propio ordenador o servidor y usa un modelo de lenguaje que alojas tú.** **Según la guía de cuentas, la creación de la contraseña y el inicio de sesión funcionan por HTTP sin cifrar en tu red local; fuera de casa, usa HTTPS o una VPN.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para ejecutar Tater?',
        answer: 'Un equipo que lo aloje: un Mac con Apple Silicon y macOS 15 o posterior, un ordenador Linux con Docker, un servidor Unraid, Home Assistant o una imagen de Raspberry Pi. También un modelo de chat: un archivo GGUF que Tater ejecuta con llama.cpp en tu hardware, o un servidor que ya uses, como Ollama o LM Studio.',
        bullets: [
          'Mac: la app exige Apple Silicon y macOS 15 o posterior, según taterassistant.com.',
          'Linux: imágenes de Docker para CPU, NVIDIA y AMD, más instalaciones para Unraid y Home Assistant.',
          'Inicio de sesión: el acceso con contraseña funciona por HTTP sin cifrar en la red local, según la guía de cuentas.',
          'Coste: gratis, AGPL-3.0; los modelos conservan sus propias licencias.',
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
        label: 'Antes de instalar Tater',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Tater?',
        anchor: 'what-is-tater',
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
            text: 'Tater es un asistente autoalojado para el hogar que conversa en un navegador o una app móvil y puede responder por altavoces de voz en tus habitaciones.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas en un Mac o un servidor Linux, eliges un modelo de lenguaje que se ejecuta en tu hardware o en un servidor que ya tienes, y añades si quieres satélites de voz, conexiones de domótica y modelos de imagen, música o vídeo.',
          },
        ],
        items: [
          'Mantenimiento: la versión 3.1.2 salió el 19 de diciembre de 2026 y el repositorio es del 23 de septiembre de 2025, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Licencia: AGPL-3.0 para el código; el nombre y el logotipo de Tater se rigen por una política de marca aparte.',
          'Hardware: un Mac con Apple Silicon, o Linux con imágenes de CPU, NVIDIA o AMD; los modelos de vídeo descargan 9,7 GB o 28 GB.',
          'Interfaces: interfaz web, app de Mac, app móvil complementaria, satélites de voz y portales de chat como Discord, Matrix y Telegram.',
          'Base: las páginas del desarrollador y los archivos de GitHub, consultados el 25 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Tater. Las afirmaciones sobre velocidad, calidad, seguridad, privacidad y requisitos de hardware son del propio desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Tater',
        content: '**Según su guía de cuentas, el inicio de sesión de Tater funciona por HTTP sin cifrar en tu red local, y su app de Mac exige Apple Silicon.**',
        items: [
          'Inicio de sesión: según la [guía de cuentas](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md), la creación de la contraseña y el inicio de sesión funcionan por HTTP en tu red local, y HTTP no está cifrado. La guía recomienda HTTPS o una VPN segura para acceder a Tater fuera de casa, y las claves de acceso (passkeys) necesitan un nombre de host HTTPS estable y de confianza.',
          'Plataformas: la app de Mac exige Apple Silicon y macOS 15 o posterior, según [taterassistant.com](https://taterassistant.com). Las imágenes de Docker usan la red del host y sirven la interfaz web en el puerto 8501, según la [guía de instalación](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md).',
          'Idioma y tamaño: el enrutador de decisiones Tater Dual viene activado por defecto, solo admite inglés y descarga unos 108 MB en el primer arranque; la [guía de modelos](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md) aconseja desactivarlo si sueles usar otro idioma. Los modelos de vídeo descargan 9,7 GB (FastWan 2.2 5B) o 28 GB (LTX-2.3 Distilled 1.1).',
          'Micrófonos y personas: los satélites de voz y la app móvil usan micrófonos, y el README menciona firmware para dispositivos Amazon Echo compatibles y desbloqueados. Grabar a personas en tu casa puede requerir su consentimiento y estar regulado donde vives; esto no es asesoramiento legal.',
          'Licencias y nombre: el código es AGPL-3.0, y la [política de marca](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md) exige que los forks quiten el nombre y el logotipo de Tater y que el uso comercial del nombre cuente con permiso por escrito. Los pesos de los modelos conservan sus propias licencias, por ejemplo la licencia del modelo ACE Music; revisa cada una antes de un uso comercial. Esto no es asesoramiento legal.',
          'Alternativas: [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review), [MindRoom](/es/power-local-llm/mindroom-review) o [Hermes One](/es/power-local-llm/hermes-desktop-review) para otro tipo de asistente.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Tater.',
      },
      overview: {
        id: 'what-is-tater',
        title: '¿Qué es Tater?',
        content: [
          '**Tater es un asistente autoalojado que reúne una interfaz web llamada TaterOS, portales de chat, satélites de voz y una biblioteca de herramientas llamadas Verbas.** Según el README, se puede conectar con Discord, Home Assistant, HomeKit, IRC, macOS, Matrix, Meshtastic, Telegram y XBMC4Xbox, y la [página de integraciones](https://taterassistant.com/integrations/index.html) dice que las integraciones opcionales solo se descargan cuando las activas.',
          'El código está publicado en [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater) con licencia AGPL-3.0. La política de marca nombra a Tater Totterson AI LLC como titular del nombre Tater; no indica dirección ni país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Tater es una descarga gratuita para Mac, o una instalación en Linux, Unraid, Home Assistant o una Raspberry Pi.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Mac, Apple Silicon (macOS 15+)',
            'Cómo obtenerlo': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg), enlazado desde el [sitio web](https://taterassistant.com)',
          },
          {
            'Opción': 'Servidor Linux',
            'Cómo obtenerlo': '[Imágenes de Docker](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) para CPU, NVIDIA y AMD',
          },
          {
            'Opción': 'Unraid',
            'Cómo obtenerlo': 'Tater desde Community Apps',
          },
          {
            'Opción': 'Home Assistant',
            'Cómo obtenerlo': '[Complemento de Tater](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) desde el repositorio de complementos',
          },
          {
            'Opción': 'Raspberry Pi Zero 2 W',
            'Cómo obtenerlo': '[Imagen Tater Embedded](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest) con un Satellite1 HAT',
          },
          {
            'Opción': 'Linux o Mac desde el código',
            'Cómo obtenerlo': 'setup_tater.sh en el [repositorio](https://github.com/TaterTotterson/Tater)',
          },
          {
            'Opción': 'iPhone, iPad, Android',
            'Cómo obtenerlo': 'Complemento móvil: [App Store](https://apps.apple.com/app/little-spud/id6781400718), [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis (AGPL-3.0); las licencias de los modelos varían',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            'Opción': 'Privacidad de la app móvil',
            'Cómo obtenerlo': '[Política de privacidad](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: 'Versión revisada: 3.1.2, publicada el 19 de diciembre de 2026 según la [versión de GitHub](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), la última actualización del proyecto en el momento de la comprobación.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Tater necesita un equipo anfitrión y un modelo de chat; la GPU es opcional y los modelos multimedia añaden descargas grandes.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'Apple Silicon, macOS 15 o posterior',
          },
          {
            Elemento: 'Linux',
            'Qué dicen las fuentes': 'Imágenes Docker: CPU, NVIDIA (CUDA), AMD (Vulkan, ROCm)',
          },
          {
            Elemento: 'Interfaz web',
            'Qué dicen las fuentes': 'Puerto 8501; Docker usa la red del host',
          },
          {
            Elemento: 'Modelo de chat',
            'Qué dicen las fuentes': 'GGUF con llama.cpp, o servidor compatible con OpenAI',
          },
          {
            Elemento: 'Enrutador de decisiones',
            'Qué dicen las fuentes': 'Unos 108 MB, solo inglés, desactivable',
          },
          {
            Elemento: 'Modelos de vídeo',
            'Qué dicen las fuentes': '9,7 GB (FastWan) o 28 GB (LTX-2.3)',
          },
          {
            Elemento: 'Raspberry Pi',
            'Qué dicen las fuentes': 'microSD de 16 GB o más; modelo y voz remotos',
          },
        ],
        note: 'Fuentes: la guía de instalación, la guía de modelos y taterassistant.com, consultadas el 25 de diciembre de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de las páginas del desarrollador o del repositorio; nada se ha probado.**',
        ],
        items: [
          '**Chat.** Una interfaz web, una app de Mac y una app móvil complementaria, con modelos de chat mediante llama.cpp o un servidor compatible con OpenAI y un modo opcional que asigna modelos distintos a la planificación, la verificación y las respuestas.',
          '**Voz.** Satélites de voz en tus habitaciones, entre ellos Voice PE, Satellite1, ReSpeaker XVF3800, ESP32-S3-BOX-3 y un satélite Linux, para hablar con Tater desde otra habitación.',
          '**Hogar y portales de chat.** Home Assistant, HomeKit, Discord, Matrix, Telegram y otros, además de integraciones opcionales y herramientas Verba que se descargan al activarlas.',
          '**Multimedia.** Música con ACE Music V1 Flash, imágenes con Z-Image-Turbo, FLUX.2 Klein 4B o modelos Qwen-Image, y vídeo con FastWan 2.2 5B o LTX-2.3 Distilled 1.1, cargados bajo demanda.',
          '**Cuentas.** Cuentas de acceso locales, una lista de personas con herramientas solo para administradores y, con HTTPS, claves de acceso (passkeys).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**La política de privacidad de la app móvil, vigente desde el 23 de agosto de 2026, dice que la app móvil Tater Assistant no tiene servicio de cuentas alojado, publicidad, analíticas ni seguimiento de terceros, y que envía los mensajes solo a la dirección de Tater que configures.** Las notificaciones push usan el Apple Push Notification service en iOS y Firebase Cloud Messaging en Android como simple aviso, y después la app obtiene los detalles de tu Tater.',
          'En el servidor, la guía de modelos describe modelos de chat que se ejecutan en tu propio hardware con llama.cpp o en un servidor que gestionas tú. Las integraciones opcionales, como los proveedores de búsqueda web, son descargas aparte y contactan con sus propios servicios al activarlas, según la página de integraciones.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador. El código es público con licencia AGPL-3.0, pero PromptQuorum no ha auditado ni el código ni el tráfico de red, y las páginas consultadas no indican ningún país del desarrollador.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Aficionados al home lab** que ya ejecutan Docker, Unraid o Home Assistant y quieren un asistente autoalojado ahí.',
          '**Dueños de un Mac con Apple Silicon** que quieren una app que arranque el servidor y abra la interfaz por ellos.',
          '**Personas con hardware de voz** como Voice PE o Satellite1 que quieren hablar con un asistente autoalojado en varias habitaciones.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y calidad.** PromptQuorum no ejecutó ningún chat, así que la calidad de las respuestas, la velocidad y la latencia de voz no están probadas.',
          '**Declaraciones de privacidad.** No se comprobó que la app móvil no use analíticas ni el tráfico de red del servidor.',
          '**Seguridad.** Lo dicho sobre el inicio de sesión y las cuentas procede de la documentación; PromptQuorum no lo probó, ni tampoco una configuración HTTPS.',
          '**Desarrollador.** La política de marca nombra a Tater Totterson AI LLC; no se encontró dirección ni país, y el repositorio se creó el 23 de septiembre de 2025.',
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
            App: '[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)',
            Plataformas: 'Linux, web, iOS, Android',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Asistente de voz integrado en Home Assistant',
          },
          {
            App: '[MindRoom](/es/power-local-llm/mindroom-review)',
            Plataformas: 'macOS, Linux, iOS, Android',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Agentes de IA a los que escribes en chats de Matrix',
          },
          {
            App: '[Hermes One](/es/power-local-llm/hermes-desktop-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio de la comunidad para Hermes Agent',
          },
        ],
        note: 'Comprueba el precio, la licencia y las plataformas en la página de cada app antes de elegir; ninguna de estas apps se probó frente a Tater.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Está cifrado el inicio de sesión de Tater?',
            a: 'Según la guía de cuentas, la creación de la contraseña y el inicio de sesión funcionan por HTTP en tu red local, que no está cifrado. La guía recomienda HTTPS o una VPN segura para acceder a Tater fuera de casa.',
          },
          {
            q: '¿Funciona Tater en Windows?',
            a: 'Las páginas consultadas mencionan una app de Mac, Docker en Linux, Unraid, Home Assistant, una imagen de Raspberry Pi y una instalación desde el código para Linux o macOS; no mencionan ningún instalador para Windows.',
          },
          {
            q: '¿Necesita Tater una GPU?',
            a: 'La guía de instalación ofrece una imagen de Docker para CPU, así que la GPU no es obligatoria, pero los modelos de imagen y vídeo pueden tardar más en la CPU. Las imágenes de NVIDIA y AMD usan la GPU.',
          },
          {
            q: '¿Funciona Tater en otros idiomas además del inglés?',
            a: 'El enrutador Tater Dual solo admite inglés, y la guía de modelos aconseja desactivarlo si sueles usar otro idioma; Tater planifica entonces cada petición por completo. No se comprobó qué idiomas manejan los modelos de chat y los motores de voz.',
          },
          {
            q: '¿Cuál es la última versión de Tater?',
            a: 'La última versión en GitHub es la [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), publicada el 19 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Tater es un asistente gratuito, autoalojado y con licencia AGPL-3.0 que reúne en tu propio hardware una interfaz web, una app de Mac, un complemento móvil, satélites de voz y herramientas de chat, domótica y multimedia, con una documentación detallada. En contra, según su guía de cuentas, su inicio de sesión funciona por HTTP sin cifrar en tu red salvo que añadas HTTPS o una VPN, la app de Mac exige Apple Silicon y macOS 15, el enrutador de decisiones solo admite inglés, los modelos de vídeo descargan hasta 28 GB, las páginas consultadas solo nombran al desarrollador en una política de marca y toda afirmación sobre velocidad, calidad, seguridad y privacidad es del propio desarrollador. Encaja con aficionados al home lab que acepten esos límites; si buscas otro camino, compara [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) o [MindRoom](/es/power-local-llm/mindroom-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Tater](https://taterassistant.com) y [página de integraciones](https://taterassistant.com/integrations/index.html) — descripción del producto y formas de instalación, consultadas el 25 de diciembre de 2026.',
          '[Política de privacidad de la app móvil de Tater](https://taterassistant.com/privacy/mobile/index.html) — tratamiento de datos, vigente desde el 23 de agosto de 2026.',
          '[Tater en GitHub](https://github.com/TaterTotterson/Tater) — README, guías de instalación, de modelos y de cuentas, política de marca, licencia AGPL-3.0 y la [versión v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) — el asistente de voz integrado en Home Assistant.',
          '[MindRoom](/es/power-local-llm/mindroom-review) — agentes de IA a los que escribes en chats de Matrix.',
          '[Hermes One](/es/power-local-llm/hermes-desktop-review) — una app de escritorio de la comunidad para Hermes Agent.',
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
    title: 'Segundo a documentação, o acesso ao Tater usa HTTP sem criptografia na sua rede, e o app para Mac exige Apple Silicon',
    seoTitle: 'Antes de instalar o Tater: acesso HTTP e limites no Mac',
    intro: 'O [Tater](https://taterassistant.com) é um assistente gratuito, auto-hospedado e sob licença AGPL-3.0 para a casa: conversa no navegador, em um app para Mac ou em um app móvel complementar, responde por satélites de voz nos seus cômodos e pode criar música, imagens e vídeo com modelos que você baixa. A versão 3.1.2 foi lançada em 19 de dezembro de 2026. Esta análise se baseia no site do desenvolvedor e na página de privacidade do app móvel, além do README, da documentação e da página de lançamento no GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Tater.',
    metaDescription: 'Segundo a documentação, o acesso ao Tater usa HTTP sem criptografia na sua rede, e o app para Mac exige Apple Silicon. Instalação, downloads e privacidade.',
    twitterDescription: 'Segundo a documentação, o acesso ao Tater usa HTTP sem criptografia na sua rede, e o app para Mac exige Apple Silicon. Instalação, downloads e privacidade.',
    audience: 'Entusiastas de home lab e donos de Mac que querem saber o que o Tater exige, quanto custa, como funcionam o login e o tratamento de dados e o que as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Tater',
    targetKeywords: [
      'análise tater',
      'tater assistente de ia',
      'tater assistente auto-hospedado',
      'tater satélite de voz',
      'tater home assistant',
      'tater vs home assistant assist',
      'assistente de ia doméstico auto-hospedado',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**O Tater (versão 3.1.2) é um assistente gratuito e de código aberto para a casa, que roda no seu próprio computador ou servidor e usa um modelo de linguagem que você hospeda.** **Segundo o guia de contas, a criação da senha e o login funcionam por HTTP sem criptografia na sua rede local; fora de casa, use HTTPS ou uma VPN.**',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para rodar o Tater?',
        answer: 'Uma máquina para hospedá-lo: um Mac com Apple Silicon e macOS 15 ou mais recente, um computador Linux com Docker, um servidor Unraid, o Home Assistant ou uma imagem de Raspberry Pi. Também um modelo de chat: um arquivo GGUF que o Tater executa com llama.cpp no seu hardware, ou um servidor que você já usa, como Ollama ou LM Studio.',
        bullets: [
          'Mac: o app exige Apple Silicon e macOS 15 ou mais recente, segundo taterassistant.com.',
          'Linux: imagens Docker para CPU, NVIDIA e AMD, além de instalações para Unraid e Home Assistant.',
          'Login: o acesso por senha funciona por HTTP sem criptografia na rede local, segundo o guia de contas.',
          'Custo: gratuito, AGPL-3.0; os modelos mantêm suas próprias licenças.',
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
        label: 'Antes de instalar o Tater',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Tater?',
        anchor: 'what-is-tater',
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
            text: 'O Tater é um assistente auto-hospedado para a casa que conversa no navegador ou em um app móvel e pode responder por alto-falantes de voz nos seus cômodos.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala em um Mac ou servidor Linux, escolhe um modelo de linguagem que roda no seu hardware ou em um servidor que você já tem e, se quiser, acrescenta satélites de voz, conexões de casa inteligente e modelos de imagem, música ou vídeo.',
          },
        ],
        items: [
          'Manutenção: a versão 3.1.2 foi lançada em 19 de dezembro de 2026 e o repositório é de 23 de setembro de 2025, então nenhum aviso de projeto abandonado se aplica.',
          'Licença: AGPL-3.0 para o código; o nome e o logotipo do Tater seguem uma política de marca separada.',
          'Hardware: um Mac com Apple Silicon, ou Linux com imagens de CPU, NVIDIA ou AMD; os modelos de vídeo baixam 9,7 GB ou 28 GB.',
          'Interfaces: interface web, app para Mac, app móvel complementar, satélites de voz e portais de chat como Discord, Matrix e Telegram.',
          'Base: as páginas do desenvolvedor e os arquivos do GitHub, consultados em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Tater. As afirmações sobre velocidade, qualidade, segurança, privacidade e requisitos de hardware vêm do próprio desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Tater',
        content: '**Segundo o guia de contas, o login do Tater funciona por HTTP sem criptografia na sua rede local, e o app para Mac exige Apple Silicon.**',
        items: [
          'Login: segundo o [guia de contas](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md), a criação da senha e o login funcionam por HTTP na sua rede local, e o HTTP não é criptografado. O guia recomenda HTTPS ou uma VPN segura para acessar o Tater fora de casa, e as chaves de acesso (passkeys) exigem um nome de host HTTPS estável e confiável.',
          'Plataformas: o app para Mac exige Apple Silicon e macOS 15 ou mais recente, segundo [taterassistant.com](https://taterassistant.com). As imagens Docker usam a rede do host e servem a interface web na porta 8501, segundo o [guia de instalação](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md).',
          'Idioma e tamanho: o roteador de decisão Tater Dual vem ativado por padrão, só suporta inglês e baixa cerca de 108 MB na primeira inicialização; o [guia de modelos](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md) recomenda desativá-lo se você costuma usar outro idioma. Os modelos de vídeo baixam 9,7 GB (FastWan 2.2 5B) ou 28 GB (LTX-2.3 Distilled 1.1).',
          'Microfones e pessoas: os satélites de voz e o app móvel usam microfones, e o README cita firmware para dispositivos Amazon Echo compatíveis e desbloqueados. Gravar pessoas na sua casa pode exigir o consentimento delas e ser regulado onde você mora; isto não é aconselhamento jurídico.',
          'Licenças e nome: o código é AGPL-3.0, e a [política de marca](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md) exige que forks removam o nome e o logotipo do Tater e que o uso comercial do nome tenha permissão por escrito. Os pesos dos modelos mantêm suas próprias licenças, por exemplo a licença do modelo ACE Music; confira cada uma antes de um uso comercial. Isto não é aconselhamento jurídico.',
          'Alternativas: [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review), [MindRoom](/pt/power-local-llm/mindroom-review) ou [Hermes One](/pt/power-local-llm/hermes-desktop-review) para outro tipo de assistente.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Tater.',
      },
      overview: {
        id: 'what-is-tater',
        title: 'O que é o Tater?',
        content: [
          '**O Tater é um assistente auto-hospedado que reúne uma interface web chamada TaterOS, portais de chat, satélites de voz e uma biblioteca de ferramentas chamadas Verbas.** Segundo o README, ele se conecta a Discord, Home Assistant, HomeKit, IRC, macOS, Matrix, Meshtastic, Telegram e XBMC4Xbox, e a [página de integrações](https://taterassistant.com/integrations/index.html) diz que as integrações opcionais só são baixadas quando você as ativa.',
          'O código está publicado em [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater) sob AGPL-3.0. A política de marca nomeia a Tater Totterson AI LLC como titular do nome Tater; ela não informa endereço nem país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Tater é um download gratuito para Mac, ou uma instalação em Linux, Unraid, Home Assistant ou Raspberry Pi.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac, Apple Silicon (macOS 15+)',
            'Como obter': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg), com link no [site](https://taterassistant.com)',
          },
          {
            'Opção': 'Servidor Linux',
            'Como obter': '[Imagens Docker](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) para CPU, NVIDIA e AMD',
          },
          {
            'Opção': 'Unraid',
            'Como obter': 'Tater pelos Community Apps',
          },
          {
            'Opção': 'Home Assistant',
            'Como obter': '[Complemento do Tater](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) pelo repositório de complementos',
          },
          {
            'Opção': 'Raspberry Pi Zero 2 W',
            'Como obter': '[Imagem Tater Embedded](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest) com um Satellite1 HAT',
          },
          {
            'Opção': 'Linux ou Mac pelo código-fonte',
            'Como obter': 'setup_tater.sh no [repositório](https://github.com/TaterTotterson/Tater)',
          },
          {
            'Opção': 'iPhone, iPad, Android',
            'Como obter': 'Complemento móvel: [App Store](https://apps.apple.com/app/little-spud/id6781400718), [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito (AGPL-3.0); as licenças dos modelos variam',
          },
          {
            'Opção': 'Site',
            'Como obter': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            'Opção': 'Privacidade do app móvel',
            'Como obter': '[Política de privacidade](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: 'Versão analisada: 3.1.2, lançada em 19 de dezembro de 2026 segundo o [lançamento no GitHub](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), a atualização mais recente do projeto no momento da verificação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Tater precisa de uma máquina hospedeira e de um modelo de chat; a GPU é opcional e os modelos de mídia trazem downloads grandes.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'Apple Silicon, macOS 15 ou mais recente',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'Imagens Docker: CPU, NVIDIA (CUDA), AMD (Vulkan, ROCm)',
          },
          {
            Item: 'Interface web',
            'O que dizem as fontes': 'Porta 8501; o Docker usa a rede do host',
          },
          {
            Item: 'Modelo de chat',
            'O que dizem as fontes': 'GGUF via llama.cpp, ou servidor compatível com OpenAI',
          },
          {
            Item: 'Roteador de decisão',
            'O que dizem as fontes': 'Cerca de 108 MB, só inglês, pode ser desativado',
          },
          {
            Item: 'Modelos de vídeo',
            'O que dizem as fontes': '9,7 GB (FastWan) ou 28 GB (LTX-2.3)',
          },
          {
            Item: 'Raspberry Pi',
            'O que dizem as fontes': 'microSD de 16 GB ou mais; modelo e voz remotos',
          },
        ],
        note: 'Fontes: o guia de instalação, o guia de modelos e taterassistant.com, consultados em 25 de dezembro de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue vem das páginas do desenvolvedor ou do repositório; nada foi testado.**',
        ],
        items: [
          '**Chat.** Uma interface web, um app para Mac e um app móvel complementar, com modelos de chat via llama.cpp ou um servidor compatível com OpenAI e um modo opcional que atribui modelos separados ao planejamento, à verificação e às respostas.',
          '**Voz.** Satélites de voz nos seus cômodos, incluindo Voice PE, Satellite1, ReSpeaker XVF3800, ESP32-S3-BOX-3 e um satélite Linux, para falar com o Tater de outro cômodo.',
          '**Casa e portais de chat.** Home Assistant, HomeKit, Discord, Matrix, Telegram e outros, além de integrações opcionais e ferramentas Verba baixadas ao serem ativadas.',
          '**Mídia.** Música com o ACE Music V1 Flash, imagens com Z-Image-Turbo, FLUX.2 Klein 4B ou modelos Qwen-Image, e vídeo com FastWan 2.2 5B ou LTX-2.3 Distilled 1.1, carregados sob demanda.',
          '**Contas.** Contas de login locais, uma lista de pessoas com ferramentas só para administradores e, com HTTPS, chaves de acesso (passkeys).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**A política de privacidade do app móvel, em vigor desde 23 de agosto de 2026, diz que o app móvel Tater Assistant não tem serviço de conta hospedado, anúncios, análises nem rastreamento de terceiros, e envia as mensagens apenas ao endereço do Tater que você configurar.** As notificações push usam o Apple Push Notification service no iOS e o Firebase Cloud Messaging no Android apenas como aviso, e o app então busca os detalhes no seu Tater.',
          'No servidor, o guia de modelos descreve modelos de chat que rodam no seu próprio hardware com llama.cpp ou em um servidor que você mesmo opera. As integrações opcionais, como provedores de busca na web, são downloads separados e contatam seus próprios serviços quando ativadas, segundo a página de integrações.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são afirmações do desenvolvedor. O código-fonte é público sob AGPL-3.0, mas a PromptQuorum não auditou o código nem o tráfego de rede, e as páginas consultadas não indicam nenhum país do desenvolvedor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Entusiastas de home lab** que já rodam Docker, Unraid ou Home Assistant e querem um assistente auto-hospedado ali.',
          '**Donos de Mac com Apple Silicon** que querem um app que inicie o servidor e abra a interface por eles.',
          '**Pessoas com hardware de voz** como Voice PE ou Satellite1 que querem falar com um assistente auto-hospedado em vários cômodos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e qualidade.** A PromptQuorum não executou nenhum chat, então a qualidade das respostas, a velocidade e a latência de voz não foram testadas.',
          '**Declarações de privacidade.** Não foi verificado se o app móvel realmente não usa análises, nem o tráfego de rede do servidor.',
          '**Segurança.** O que se diz sobre login e contas vem da documentação; a PromptQuorum não o testou, nem uma configuração HTTPS.',
          '**Desenvolvedor.** A política de marca nomeia a Tater Totterson AI LLC; não foram encontrados endereço nem país, e o repositório foi criado em 23 de setembro de 2025.',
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
            App: '[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)',
            Plataformas: 'Linux, web, iOS, Android',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Assistente de voz integrado ao Home Assistant',
          },
          {
            App: '[MindRoom](/pt/power-local-llm/mindroom-review)',
            Plataformas: 'macOS, Linux, iOS, Android',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Agentes de IA com quem você conversa em chats Matrix',
          },
          {
            App: '[Hermes One](/pt/power-local-llm/hermes-desktop-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de desktop da comunidade para o Hermes Agent',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada app antes de escolher; nenhum destes apps foi testado em comparação com o Tater.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O login do Tater é criptografado?',
            a: 'Segundo o guia de contas, a criação da senha e o login funcionam por HTTP na sua rede local, que não é criptografado. O guia recomenda HTTPS ou uma VPN segura para acessar o Tater fora de casa.',
          },
          {
            q: 'O Tater funciona no Windows?',
            a: 'As páginas consultadas citam um app para Mac, Docker no Linux, Unraid, Home Assistant, uma imagem de Raspberry Pi e uma instalação pelo código-fonte para Linux ou macOS; não citam instalador para Windows.',
          },
          {
            q: 'O Tater precisa de GPU?',
            a: 'O guia de instalação oferece uma imagem Docker para CPU, então a GPU não é obrigatória, mas os modelos de imagem e vídeo podem renderizar mais devagar na CPU. As imagens NVIDIA e AMD usam a GPU.',
          },
          {
            q: 'O Tater funciona em outros idiomas além do inglês?',
            a: 'O roteador Tater Dual só suporta inglês, e o guia de modelos recomenda desativá-lo se você costuma usar outro idioma; o Tater passa então a planejar cada pedido por completo. Não foi verificado quais idiomas os modelos de chat e os motores de voz atendem.',
          },
          {
            q: 'Qual é a versão mais recente do Tater?',
            a: 'O lançamento mais recente no GitHub é a [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2), publicada em 19 de dezembro de 2026. Verificado em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Tater é um assistente gratuito, auto-hospedado e sob AGPL-3.0 que reúne, no seu próprio hardware, interface web, app para Mac, complemento móvel, satélites de voz e ferramentas de chat, casa inteligente e mídia, com documentação detalhada. Em contrapartida, segundo o guia de contas, o login funciona por HTTP sem criptografia na sua rede, a menos que você acrescente HTTPS ou uma VPN, o app para Mac exige Apple Silicon e macOS 15, o roteador de decisão só entende inglês, os modelos de vídeo baixam até 28 GB, as páginas consultadas só nomeiam o desenvolvedor em uma política de marca e toda afirmação sobre velocidade, qualidade, segurança e privacidade é do próprio desenvolvedor. Serve a entusiastas de home lab que aceitem esses limites; para outro caminho, compare [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) ou [MindRoom](/pt/power-local-llm/mindroom-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Tater](https://taterassistant.com) e [página de integrações](https://taterassistant.com/integrations/index.html) — descrição do produto e formas de instalação, consultados em 25 de dezembro de 2026.',
          '[Política de privacidade do app móvel do Tater](https://taterassistant.com/privacy/mobile/index.html) — tratamento de dados, em vigor desde 23 de agosto de 2026.',
          '[Tater no GitHub](https://github.com/TaterTotterson/Tater) — README, guias de instalação, de modelos e de contas, política de marca, licença AGPL-3.0 e o [lançamento v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) — o assistente de voz integrado ao Home Assistant.',
          '[MindRoom](/pt/power-local-llm/mindroom-review) — agentes de IA com quem você conversa em chats Matrix.',
          '[Hermes One](/pt/power-local-llm/hermes-desktop-review) — um app de desktop da comunidade para o Hermes Agent.',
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
    title: 'ドキュメントによると、Taterのログインは暗号化なしのHTTP、MacアプリはApple Silicon必須',
    seoTitle: 'Taterを入れる前に：HTTPログインとMacの制限',
    intro: '[Tater](https://taterassistant.com)は、AGPL-3.0の無料のセルフホスト型家庭用アシスタントで、ブラウザ、Macアプリ、スマートフォンの連携アプリでチャットでき、部屋に置いた音声サテライトで応答し、ダウンロードしたモデルで音楽、画像、動画も作れます。バージョン3.1.2は2026年12月19日に公開されました。この記事は、開発者のサイトとモバイルアプリのプライバシーページ、GitHubのREADME、ドキュメント、リリースページ（2026年12月25日に確認）に基づいており、PromptQuorumはTaterをインストールも検証もしていません。',
    metaDescription: 'ドキュメントによると、Taterのログインは自宅ネットワークで暗号化なしのHTTPを使い、MacアプリはApple Siliconが必要です。導入方法、容量、プライバシー、代替アプリをまとめました。',
    twitterDescription: 'ドキュメントによると、Taterのログインは自宅ネットワークで暗号化なしのHTTPを使い、MacアプリはApple Siliconが必要です。導入方法、容量、プライバシー、代替アプリをまとめました。',
    audience: 'Taterに何が必要か、費用、ログインとデータの扱い、そして情報源が確認していない主張を知りたいホームラボ利用者やMacユーザー向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tater レビュー',
    targetKeywords: [
      'tater レビュー',
      'tater aiアシスタント',
      'tater セルフホスト',
      'tater 音声サテライト',
      'tater home assistant',
      'tater home assistant assist 比較',
      '家庭用 aiアシスタント セルフホスト',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater（バージョン3.1.2）は、自分のコンピューターやサーバーで動き、自分でホストする言語モデルを使う、無料のオープンソースの家庭用アシスタントです。** **アカウントガイドによると、パスワードの設定とログインは自宅ネットワークでは暗号化されないHTTPで行われるため、外出先ではHTTPSかVPNを使ってください。**',
    quickAnswerTop: {
      ja: {
        question: 'Taterを動かすには何が必要ですか？',
        answer: '動かす先のマシンが必要です。macOS 15以降のApple Silicon Mac、Dockerを使えるLinux、Unraidサーバー、Home Assistant、Raspberry Piイメージのいずれかです。チャットモデルも必要で、llama.cppで自分のハードウェア上で動かすGGUFファイルか、OllamaやLM Studioなど、すでに使っているサーバーを使います。',
        bullets: [
          'Mac：taterassistant.comによると、アプリにはApple SiliconとmacOS 15以降が必要です。',
          'Linux：CPU、NVIDIA、AMD向けのDockerイメージと、UnraidおよびHome Assistant向けのインストールがあります。',
          'ログイン：アカウントガイドによると、パスワードログインはローカルネットワークでは暗号化なしのHTTPで動きます。',
          '費用：無料（AGPL-3.0）。モデルはそれぞれ独自のライセンスを持ちます。',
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
        label: 'Taterをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Taterとは',
        anchor: 'what-is-tater',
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
            text: 'Taterは、ブラウザやスマートフォンアプリでチャットでき、部屋に置いた音声スピーカーで応答もできる、セルフホスト型の家庭用アシスタントです。',
          },
          {
            type: 'plain-terms',
            text: 'MacかLinuxサーバーにインストールし、自分のハードウェアか既存のサーバーで動く言語モデルを選びます。必要に応じて、音声サテライト、スマートホーム連携、画像・音楽・動画のモデルを追加します。',
          },
        ],
        items: [
          'メンテナンス：バージョン3.1.2は2026年12月19日に公開され、リポジトリは2025年9月23日の作成です。放置プロジェクトの警告は該当しません。',
          'ライセンス：コードはAGPL-3.0。Taterの名称とロゴは別の商標ポリシーの対象です。',
          'ハードウェア：Apple Silicon Mac、またはCPU・NVIDIA・AMD向けイメージを使うLinux。動画モデルは9.7 GBか28 GBをダウンロードします。',
          'インターフェース：Webインターフェース、Macアプリ、スマートフォン連携アプリ、音声サテライト、Discord・Matrix・Telegramなどのチャットポータル。',
          '根拠：開発者のページとGitHubのファイル（2026年12月25日に確認）で、実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはTaterをインストールも実行も計測もしていません。速度、品質、セキュリティ、プライバシー、必要なハードウェアに関する記述は開発者自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Taterをインストールする前に',
        content: '**アカウントガイドによると、Taterのログインは自宅ネットワークでは暗号化なしのHTTPで動き、MacアプリにはApple Siliconが必要です。**',
        items: [
          'ログイン：[アカウントガイド](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md)によると、パスワードの設定とログインはローカルネットワークではHTTPで行われ、HTTPは暗号化されません。ガイドは、自宅の外からTaterに接続する場合はHTTPSか安全なVPNを使うよう勧めており、パスキーには安定した信頼できるHTTPSのホスト名が必要です。',
          'プラットフォーム：[taterassistant.com](https://taterassistant.com)によると、MacアプリにはApple SiliconとmacOS 15以降が必要です。[インストールガイド](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)によると、Dockerイメージはホストネットワークを使い、Webインターフェースをポート8501で提供します。',
          '言語とサイズ：判断ルーターのTater Dualは既定で有効で、英語のみ対応し、初回起動時に約108 MBをダウンロードします。[モデルガイド](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md)は、主に別の言語を使う場合はオフにするよう勧めています。動画モデルは9.7 GB（FastWan 2.2 5B）か28 GB（LTX-2.3 Distilled 1.1）をダウンロードします。',
          'マイクと人：音声サテライトとスマートフォンアプリはマイクを使い、READMEには対応するロック解除済みのAmazon Echo向けファームウェアが記載されています。自宅で人を録音するには本人の同意が必要になることがあり、お住まいの地域で規制されている場合があります。これは法的助言ではありません。',
          'ライセンスと名称：コードはAGPL-3.0で、[商標ポリシー](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md)は、フォークにTaterの名称とロゴを外すこと、名称を商用で使うには書面の許可が必要なことを求めています。モデルの重みはそれぞれ独自のライセンスで、たとえばACE Musicのモデルライセンスがあります。商用利用の前にそれぞれ確認してください。これは法的助言ではありません。',
          '代替アプリ：種類の異なるアシスタントとして、[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)、[MindRoom](/ja/power-local-llm/mindroom-review)、[Hermes One](/ja/power-local-llm/hermes-desktop-review)があります。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはTaterをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-tater',
        title: 'Taterとは',
        content: [
          '**Taterは、TaterOSというWebインターフェース、チャットポータル、音声サテライト、Verbaと呼ばれるツール群をまとめたセルフホスト型アシスタントです。** READMEによると、Discord、Home Assistant、HomeKit、IRC、macOS、Matrix、Meshtastic、Telegram、XBMC4Xboxと接続でき、[連携ページ](https://taterassistant.com/integrations/index.html)によると、任意の連携は有効にしたときだけダウンロードされます。',
          'コードは[TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)でAGPL-3.0で公開されています。商標ポリシーはTater Totterson AI LLCをTaterの名称の権利者としていますが、住所や国は記載していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Taterは、Mac向けの無料ダウンロード、またはLinux、Unraid、Home Assistant、Raspberry Piへのインストールで使えます。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'Mac、Apple Silicon（macOS 15以降）',
            '入手先': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg)（[公式サイト](https://taterassistant.com)からリンク）',
          },
          {
            '方法': 'Linuxサーバー',
            '入手先': 'CPU、NVIDIA、AMD向けの[Dockerイメージ](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)',
          },
          {
            '方法': 'Unraid',
            '入手先': 'Community AppsのTater',
          },
          {
            '方法': 'Home Assistant',
            '入手先': 'アドオンリポジトリの[Taterアドオン](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)',
          },
          {
            '方法': 'Raspberry Pi Zero 2 W',
            '入手先': 'Satellite1 HAT用の[Tater Embeddedイメージ](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest)',
          },
          {
            '方法': 'ソースからLinuxまたはMac',
            '入手先': '[リポジトリ](https://github.com/TaterTotterson/Tater)のsetup_tater.sh',
          },
          {
            '方法': 'iPhone、iPad、Android',
            '入手先': 'スマートフォン連携アプリ：[App Store](https://apps.apple.com/app/little-spud/id6781400718)、[Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            '方法': '価格',
            '入手先': '無料（AGPL-3.0）。モデルのライセンスは各モデルによる',
          },
          {
            '方法': '公式サイト',
            '入手先': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            '方法': 'モバイルアプリのプライバシー',
            '入手先': '[プライバシーポリシー](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: '確認したバージョン：3.1.2。[GitHubのリリース](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)によると2026年12月19日に公開され、確認時点でプロジェクトの最新の更新です。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Taterにはホストとなるマシンとチャットモデルが必要です。GPUは任意で、メディアモデルは大きなダウンロードを伴います。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記述': 'Apple Silicon、macOS 15以降',
          },
          {
            '項目': 'Linux',
            '情報源の記述': 'Dockerイメージ：CPU、NVIDIA（CUDA）、AMD（Vulkan、ROCm）',
          },
          {
            '項目': 'Webインターフェース',
            '情報源の記述': 'ポート8501。Dockerはホストネットワークを使用',
          },
          {
            '項目': 'チャットモデル',
            '情報源の記述': 'llama.cpp経由のGGUF、またはOpenAI互換サーバー',
          },
          {
            '項目': '判断ルーター',
            '情報源の記述': '約108 MB、英語のみ、オフにできる',
          },
          {
            '項目': '動画モデル',
            '情報源の記述': '9.7 GB（FastWan）または28 GB（LTX-2.3）',
          },
          {
            '項目': 'Raspberry Pi',
            '情報源の記述': '16 GB以上のmicroSD。モデルと音声は外部',
          },
        ],
        note: '情報源：インストールガイド、モデルガイド、taterassistant.com（2026年12月25日に確認）。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発者のページまたはリポジトリの記述で、いずれも検証していません。**',
        ],
        items: [
          '**チャット。** Webインターフェース、Macアプリ、スマートフォン連携アプリ。チャットモデルはllama.cppまたはOpenAI互換サーバー経由で、計画、検証、返信に別々のモデルを割り当てる任意のモードもあります。',
          '**音声。** 部屋に置く音声サテライト。Voice PE、Satellite1、ReSpeaker XVF3800、ESP32-S3-BOX-3、Linuxサテライトなどがあり、別の部屋からTaterに話しかけられます。',
          '**家とチャットポータル。** Home Assistant、HomeKit、Discord、Matrix、Telegramなどに加え、有効にしたときにダウンロードされる任意の連携とVerbaツールがあります。',
          '**メディア。** ACE Music V1 Flashで音楽、Z-Image-Turbo、FLUX.2 Klein 4B、Qwen-Imageのモデルで画像、FastWan 2.2 5BまたはLTX-2.3 Distilled 1.1で動画を、必要なときに読み込んで作ります。',
          '**アカウント。** ローカルのログインアカウント、管理者専用ツールのある人物リスト、HTTPSを使う場合はパスキー。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**2026年8月23日施行のモバイルアプリのプライバシーポリシーによると、Tater Assistantのスマートフォンアプリには、ホスト型のアカウントサービス、広告、分析、第三者のトラッキングがなく、メッセージは設定したTaterのアドレスにだけ送られます。** プッシュ通知は、iOSではApple Push Notification service、AndroidではFirebase Cloud Messagingを起動の合図としてだけ使い、その後アプリが詳細をTaterから取得します。',
          'サーバー側では、モデルガイドが、llama.cppで自分のハードウェア上で動かすか、自分で運用するサーバーで動かすチャットモデルを説明しています。Web検索プロバイダーなどの任意の連携は別のダウンロードで、連携ページによると、有効にすると各自のサービスに接続します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者自身の記述です。ソースコードはAGPL-3.0で公開されていますが、PromptQuorumはコードもネットワーク通信も監査しておらず、確認したページには開発者の国の記載はありません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**ホームラボ利用者**：すでにDocker、Unraid、Home Assistantを動かしていて、そこにセルフホスト型アシスタントを加えたい人。',
          '**Apple Silicon Macのユーザー**：サーバーの起動とインターフェースの表示をアプリに任せたい人。',
          '**音声ハードウェアを持つ人**：Voice PEやSatellite1などで、複数の部屋からセルフホスト型アシスタントに話しかけたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度と品質。** PromptQuorumはチャットを実行していないため、回答の品質、速度、音声の遅延は未検証です。',
          '**プライバシーの記述。** スマートフォンアプリが分析を使わないという記述と、サーバーのネットワーク通信は確認していません。',
          '**セキュリティ。** ログインとアカウントに関する記述はドキュメントによるもので、PromptQuorumはそれもHTTPSの設定も試していません。',
          '**開発者。** 商標ポリシーにTater Totterson AI LLCの名前がありますが、住所も国も見つからず、リポジトリは2025年9月23日の作成です。',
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
            'アプリ': '[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)',
            '対応': 'Linux、Web、iOS、Android',
            '価格／ライセンス': '無料 / Apache-2.0',
            '主な違い': 'Home Assistantに組み込まれた音声アシスタント',
          },
          {
            'アプリ': '[MindRoom](/ja/power-local-llm/mindroom-review)',
            '対応': 'macOS、Linux、iOS、Android',
            '価格／ライセンス': '無料 / Apache-2.0',
            '主な違い': 'Matrixのチャットで話しかけるAIエージェント',
          },
          {
            'アプリ': '[Hermes One](/ja/power-local-llm/hermes-desktop-review)',
            '対応': 'macOS、Windows、Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'Hermes Agent向けのコミュニティ製デスクトップアプリ',
          },
        ],
        note: '選ぶ前に、各アプリのページで最新の価格、ライセンス、対応プラットフォームを確認してください。Taterとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Taterのログインは暗号化されていますか？',
            a: 'アカウントガイドによると、パスワードの設定とログインはローカルネットワークではHTTPで行われ、暗号化されません。ガイドは、自宅の外からTaterに接続する場合はHTTPSか安全なVPNを使うよう勧めています。',
          },
          {
            q: 'TaterはWindowsで動きますか？',
            a: '確認したページには、Macアプリ、Linux上のDocker、Unraid、Home Assistant、Raspberry Piイメージ、LinuxまたはmacOS向けのソースからのセットアップが記載されていますが、Windows用のインストーラーは記載されていません。',
          },
          {
            q: 'TaterにGPUは必要ですか？',
            a: 'インストールガイドにはCPU用のDockerイメージがあるためGPUは必須ではありませんが、画像や動画のモデルはCPUでは描画に時間がかかることがあるとしています。NVIDIAとAMDのイメージはGPUを使います。',
          },
          {
            q: 'Taterは英語以外の言語で使えますか？',
            a: 'Tater Dualルーターは英語のみ対応で、モデルガイドは、主に別の言語を使う場合はオフにするよう勧めています。オフにするとTaterはすべての依頼を完全な計画で処理します。チャットモデルや音声エンジンが対応する言語は確認していません。',
          },
          {
            q: 'Taterの最新バージョンは？',
            a: 'GitHubの最新リリースは[v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)で、2026年12月19日に公開されました。2026年12月25日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Taterは、Webインターフェース、Macアプリ、スマートフォン連携、音声サテライト、チャット・スマートホーム・メディアのツールを自分のハードウェア上にまとめる、無料でAGPL-3.0のセルフホスト型アシスタントで、ドキュメントも詳細です。一方で、アカウントガイドによると、HTTPSやVPNを加えない限りログインは自宅ネットワークで暗号化なしのHTTPで動き、MacアプリはApple SiliconとmacOS 15が必要で、判断ルーターは英語のみ、動画モデルは最大28 GBをダウンロードし、確認したページで開発者の名前が出るのは商標ポリシーだけで、速度、品質、セキュリティ、プライバシーの記述はすべて開発者自身のものです。これらの制限を受け入れられるホームラボ利用者に向いており、別の選択肢を探すなら[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)や[MindRoom](/ja/power-local-llm/mindroom-review)と比べてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Taterの公式サイト](https://taterassistant.com)と[連携ページ](https://taterassistant.com/integrations/index.html) — 製品の説明とインストール方法。2026年12月25日に確認。',
          '[Taterモバイルアプリのプライバシーポリシー](https://taterassistant.com/privacy/mobile/index.html) — データの扱い。2026年8月23日施行。',
          '[GitHubのTater](https://github.com/TaterTotterson/Tater) — README、インストール・モデル・アカウントのガイド、商標ポリシー、AGPL-3.0ライセンス、[v3.1.2リリース](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review) — Home Assistantに組み込まれた音声アシスタント。',
          '[MindRoom](/ja/power-local-llm/mindroom-review) — Matrixのチャットで話しかけるAIエージェント。',
          '[Hermes One](/ja/power-local-llm/hermes-desktop-review) — Hermes Agent向けのコミュニティ製デスクトップアプリ。',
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
    title: '据文档，Tater 在局域网用未加密的 HTTP 登录，Mac 应用需要 Apple 芯片',
    seoTitle: 'Tater 安装前：HTTP 登录与 Mac 版本的限制',
    intro: '[Tater](https://taterassistant.com) 是一款免费、自托管、采用 AGPL-3.0 许可的家庭 AI 助手，可在浏览器、Mac 应用或手机配套应用中聊天，通过各房间的语音卫星设备回答，还能用你下载的模型生成音乐、图像和视频。3.1.2 版于 2026 年 12 月 19 日发布。本文依据开发者网站和移动应用隐私页面，以及 GitHub 上的 README、文档和发布页面，查阅日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 Tater。',
    metaDescription: '据其文档，Tater 在局域网内用未加密的 HTTP 登录，Mac 应用需要 Apple 芯片。介绍安装方式、下载体积、隐私说明与替代方案，基于公开资料整理。',
    twitterDescription: '据其文档，Tater 在局域网内用未加密的 HTTP 登录，Mac 应用需要 Apple 芯片。介绍安装方式、下载体积、隐私说明与替代方案，基于公开资料整理。',
    audience: '想了解 Tater 需要什么、费用多少、登录与数据处理如何运作，以及哪些说法来源尚未证实的家庭实验室用户和 Mac 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tater 评测',
    targetKeywords: [
      'tater 评测',
      'tater ai 助手',
      'tater 自托管',
      'tater 语音卫星',
      'tater home assistant',
      'tater 对比 home assistant assist',
      '自托管家庭 ai 助手',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater（3.1.2 版）是一款免费开源的家庭助手，运行在你自己的电脑或服务器上，使用你自己托管的语言模型。** **据账户指南，其密码设置和登录在局域网内通过未加密的 HTTP 进行，在家以外访问时请使用 HTTPS 或 VPN。**',
    quickAnswerTop: {
      zh: {
        question: '运行 Tater 需要什么？',
        answer: '需要一台运行它的主机：macOS 15 或更新版本的 Apple 芯片 Mac、装有 Docker 的 Linux 电脑、Unraid 服务器、Home Assistant 或树莓派镜像。还需要一个聊天模型：可以是 Tater 用 llama.cpp 在你的硬件上运行的 GGUF 文件，也可以是你已有的服务器，例如 Ollama 或 LM Studio。',
        bullets: [
          'Mac：据 taterassistant.com，应用需要 Apple 芯片和 macOS 15 或更新版本。',
          'Linux：提供 CPU、NVIDIA 和 AMD 的 Docker 镜像，另有 Unraid 和 Home Assistant 的安装方式。',
          '登录：据账户指南，密码登录在局域网内通过未加密的 HTTP 进行。',
          '费用：免费，AGPL-3.0；各模型保留自己的许可。',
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
        label: '安装 Tater 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Tater 是什么？',
        anchor: 'what-is-tater',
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
            text: 'Tater 是一款自托管的家庭助手，可在浏览器或手机应用中聊天，也能通过各房间的语音音箱回答。',
          },
          {
            type: 'plain-terms',
            text: '你把它安装在 Mac 或 Linux 服务器上，选择一个在自己硬件或现有服务器上运行的语言模型，再按需添加语音卫星设备、智能家居连接和图像、音乐或视频模型。',
          },
        ],
        items: [
          '维护情况：3.1.2 版于 2026 年 12 月 19 日发布，仓库创建于 2025 年 9 月 23 日，因此不适用项目停更警告。',
          '许可：代码为 AGPL-3.0；Tater 的名称和标志另受商标政策约束。',
          '硬件：Apple 芯片 Mac，或使用 CPU、NVIDIA、AMD 镜像的 Linux；视频模型需下载 9.7 GB 或 28 GB。',
          '界面：网页界面、Mac 应用、手机配套应用、语音卫星设备，以及 Discord、Matrix、Telegram 等聊天入口。',
          '依据：开发者页面和 GitHub 文件，查阅日期为 2026 年 12 月 25 日，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量过 Tater。关于速度、质量、安全、隐私和硬件要求的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Tater 之前',
        content: '**据账户指南，Tater 在局域网内用未加密的 HTTP 登录，其 Mac 应用需要 Apple 芯片。**',
        items: [
          '登录：据[账户指南](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md)，密码设置和登录在局域网内通过 HTTP 进行，而 HTTP 不加密。指南建议在家以外访问 Tater 时使用 HTTPS 或安全的 VPN，通行密钥（passkey）则需要稳定且受信任的 HTTPS 主机名。',
          '平台：据 [taterassistant.com](https://taterassistant.com)，Mac 应用需要 Apple 芯片和 macOS 15 或更新版本。据[安装指南](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)，Docker 镜像使用主机网络，并在 8501 端口提供网页界面。',
          '语言与体积：决策路由 Tater Dual 默认开启，只支持英语，首次启动时下载约 108 MB；[模型指南](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md)建议主要使用其他语言的用户将其关闭。视频模型需下载 9.7 GB（FastWan 2.2 5B）或 28 GB（LTX-2.3 Distilled 1.1）。',
          '麦克风与人：语音卫星设备和手机应用会用到麦克风，README 还列出了适用于受支持且已解锁的 Amazon Echo 设备的固件。在家中录制他人可能需要对方同意，也可能受你所在地区的法规约束；这不是法律建议。',
          '许可与名称：代码为 AGPL-3.0，[商标政策](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md)要求分支项目去掉 Tater 的名称和标志，商业使用该名称需书面许可。模型权重保留各自的许可，例如 ACE Music 的模型许可；商业使用前请逐一核对。这不是法律建议。',
          '替代方案：想要不同类型的助手，可以看看 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)、[MindRoom](/zh/power-local-llm/mindroom-review) 或 [Hermes One](/zh/power-local-llm/hermes-desktop-review)。',
        ],
        note: '查阅日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 Tater。',
      },
      overview: {
        id: 'what-is-tater',
        title: 'Tater 是什么？',
        content: [
          '**Tater 是一款自托管助手，把名为 TaterOS 的网页界面、聊天入口、语音卫星设备和名为 Verba 的工具库整合在一起。** 据 README，它可以连接 Discord、Home Assistant、HomeKit、IRC、macOS、Matrix、Meshtastic、Telegram 和 XBMC4Xbox；据[集成页面](https://taterassistant.com/integrations/index.html)，可选集成只在你启用时才下载。',
          '代码发布在 [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)，采用 AGPL-3.0。商标政策把 Tater Totterson AI LLC 列为 Tater 名称的持有者，但没有给出地址或国家。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Tater 提供免费的 Mac 下载，也可安装在 Linux、Unraid、Home Assistant 或树莓派上。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'Mac，Apple 芯片（macOS 15+）',
            '获取方法': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg)，由[官网](https://taterassistant.com)链接',
          },
          {
            '方式': 'Linux 服务器',
            '获取方法': '适用于 CPU、NVIDIA 和 AMD 的 [Docker 镜像](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)',
          },
          {
            '方式': 'Unraid',
            '获取方法': '从 Community Apps 安装 Tater',
          },
          {
            '方式': 'Home Assistant',
            '获取方法': '从加载项仓库安装 [Tater 加载项](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)',
          },
          {
            '方式': '树莓派 Zero 2 W',
            '获取方法': '搭配 Satellite1 HAT 的 [Tater Embedded 镜像](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest)',
          },
          {
            '方式': 'Linux 或 Mac 从源码安装',
            '获取方法': '[仓库](https://github.com/TaterTotterson/Tater)中的 setup_tater.sh',
          },
          {
            '方式': 'iPhone、iPad、Android',
            '获取方法': '手机配套应用：[App Store](https://apps.apple.com/app/little-spud/id6781400718)、[Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            '方式': '价格',
            '获取方法': '免费（AGPL-3.0）；模型许可各不相同',
          },
          {
            '方式': '官网',
            '获取方法': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            '方式': '移动应用隐私',
            '获取方法': '[隐私政策](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            '方式': '源代码',
            '获取方法': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: '查阅的版本：3.1.2，据 [GitHub 发布页](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)于 2026 年 12 月 19 日发布，是核查时该项目的最新更新。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Tater 需要一台主机和一个聊天模型；GPU 是可选的，媒体模型会带来较大的下载。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源的说法': 'Apple 芯片，macOS 15 或更新版本',
          },
          {
            '项目': 'Linux',
            '来源的说法': 'Docker 镜像：CPU、NVIDIA（CUDA）、AMD（Vulkan、ROCm）',
          },
          {
            '项目': '网页界面',
            '来源的说法': '8501 端口；Docker 使用主机网络',
          },
          {
            '项目': '聊天模型',
            '来源的说法': '经 llama.cpp 的 GGUF，或兼容 OpenAI 的服务器',
          },
          {
            '项目': '决策路由',
            '来源的说法': '约 108 MB，仅英语，可关闭',
          },
          {
            '项目': '视频模型',
            '来源的说法': '9.7 GB（FastWan）或 28 GB（LTX-2.3）',
          },
          {
            '项目': '树莓派',
            '来源的说法': '16 GB 以上 microSD 卡；模型和语音在远端',
          },
        ],
        note: '来源：安装指南、模型指南和 taterassistant.com，查阅日期为 2026 年 12 月 25 日。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自开发者页面或仓库，未经测试。**',
        ],
        items: [
          '**聊天。** 网页界面、Mac 应用和手机配套应用，聊天模型可经 llama.cpp 或兼容 OpenAI 的服务器接入，另有可选模式，为规划、校验和回复分别指定模型。',
          '**语音。** 各房间的语音卫星设备，包括 Voice PE、Satellite1、ReSpeaker XVF3800、ESP32-S3-BOX-3 和 Linux 卫星，可从另一个房间与 Tater 对话。',
          '**家居与聊天入口。** Home Assistant、HomeKit、Discord、Matrix、Telegram 等，以及启用时才下载的可选集成和 Verba 工具。',
          '**媒体。** 用 ACE Music V1 Flash 生成音乐，用 Z-Image-Turbo、FLUX.2 Klein 4B 或 Qwen-Image 模型生成图像，用 FastWan 2.2 5B 或 LTX-2.3 Distilled 1.1 生成视频，按需加载。',
          '**账户。** 本地登录账户、带管理员专用工具的人员列表，以及启用 HTTPS 后的通行密钥。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**据 2026 年 8 月 23 日生效的移动应用隐私政策，Tater Assistant 手机应用没有托管账户服务、广告、分析或第三方跟踪，只会把消息发送到你配置的 Tater 地址。** 推送通知在 iOS 上通过 Apple Push Notification service、在 Android 上通过 Firebase Cloud Messaging 仅作唤醒，随后应用再从你的 Tater 获取详情。',
          '服务器端，模型指南介绍的聊天模型可通过 llama.cpp 在你自己的硬件上运行，或在你自己运营的服务器上运行。据集成页面，网页搜索服务商等可选集成是单独下载的，启用后会联系它们各自的服务。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者自己的说法。源代码以 AGPL-3.0 公开，但 PromptQuorum 未审计代码或网络流量，所查阅的页面也没有写明开发者所在的国家。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**家庭实验室用户**：已在运行 Docker、Unraid 或 Home Assistant，想在上面加一个自托管助手。',
          '**Apple 芯片 Mac 用户**：希望由应用来启动服务器并打开界面。',
          '**有语音硬件的人**：例如拥有 Voice PE 或 Satellite1，想在多个房间与自托管助手对话。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度与质量。** PromptQuorum 没有运行任何对话，回答质量、速度和语音延迟均未测试。',
          '**隐私说法。** 手机应用不用分析的说法和服务器的网络流量均未核实。',
          '**安全。** 登录和账户方面的说法来自文档，PromptQuorum 没有测试它们，也没有测试 HTTPS 配置。',
          '**开发者。** 商标政策提到 Tater Totterson AI LLC；没有找到地址或国家，仓库创建于 2025 年 9 月 23 日。',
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
            '应用': '[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)',
            '平台': 'Linux、网页、iOS、Android',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '内置于 Home Assistant 的语音助手',
          },
          {
            '应用': '[MindRoom](/zh/power-local-llm/mindroom-review)',
            '平台': 'macOS、Linux、iOS、Android',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '在 Matrix 聊天中对话的 AI 智能体',
          },
          {
            '应用': '[Hermes One](/zh/power-local-llm/hermes-desktop-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': 'Hermes Agent 的社区桌面应用',
          },
        ],
        note: '选择前请在各应用自己的页面核对最新价格、许可和平台；这些应用均未与 Tater 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Tater 的登录是加密的吗？',
            a: '据账户指南，密码设置和登录在局域网内通过 HTTP 进行，而 HTTP 不加密。指南建议在家以外访问 Tater 时使用 HTTPS 或安全的 VPN。',
          },
          {
            q: 'Tater 能在 Windows 上运行吗？',
            a: '所查阅的页面列出了 Mac 应用、Linux 上的 Docker、Unraid、Home Assistant、树莓派镜像，以及适用于 Linux 或 macOS 的源码安装；没有列出 Windows 安装包。',
          },
          {
            q: 'Tater 需要 GPU 吗？',
            a: '安装指南提供 CPU 版 Docker 镜像，所以 GPU 不是必需的，但指南说图像和视频模型在 CPU 上渲染可能更慢。NVIDIA 和 AMD 镜像会使用 GPU。',
          },
          {
            q: 'Tater 支持英语以外的语言吗？',
            a: 'Tater Dual 路由只支持英语，模型指南建议主要使用其他语言的用户将其关闭；关闭后 Tater 会对每个请求做完整规划。聊天模型和语音引擎支持哪些语言，未做核实。',
          },
          {
            q: 'Tater 的最新版本是什么？',
            a: 'GitHub 上的最新发布是 [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)，发布于 2026 年 12 月 19 日。核查日期为 2026 年 12 月 25 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Tater 是一款免费、AGPL-3.0 许可的自托管助手，把网页界面、Mac 应用、手机配套应用、语音卫星设备以及聊天、智能家居和媒体工具集中到你自己的硬件上，文档也很详细。另一方面，据账户指南，除非另加 HTTPS 或 VPN，登录在局域网内用的是未加密的 HTTP，Mac 应用需要 Apple 芯片和 macOS 15，决策路由只支持英语，视频模型最多要下载 28 GB，所查阅的页面只在一份商标政策里提到开发者，所有关于速度、质量、安全和隐私的说法都来自开发者本人。它适合能接受这些限制的家庭实验室用户；想看其他路线，可以对比 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review) 或 [MindRoom](/zh/power-local-llm/mindroom-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Tater 官网](https://taterassistant.com)和[集成页面](https://taterassistant.com/integrations/index.html) — 产品介绍与安装方式，查阅日期为 2026 年 12 月 25 日。',
          '[Tater 移动应用隐私政策](https://taterassistant.com/privacy/mobile/index.html) — 数据处理，2026 年 8 月 23 日生效。',
          '[GitHub 上的 Tater](https://github.com/TaterTotterson/Tater) — README、安装、模型和账户指南、商标政策、AGPL-3.0 许可以及 [v3.1.2 发布](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review) — 内置于 Home Assistant 的语音助手。',
          '[MindRoom](/zh/power-local-llm/mindroom-review) — 在 Matrix 聊天中对话的 AI 智能体。',
          '[Hermes One](/zh/power-local-llm/hermes-desktop-review) — Hermes Agent 的社区桌面应用。',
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
    title: 'بحسب وثائقه، يقدّم Tater تسجيل الدخول عبر HTTP غير مشفّر في شبكتك، وتطبيق Mac يحتاج Apple Silicon',
    seoTitle: 'قبل تثبيت Tater: دخول HTTP غير مشفّر وحدود تطبيق Mac',
    intro: '[Tater](https://taterassistant.com) مساعد منزلي مجاني تستضيفه بنفسك بترخيص AGPL-3.0، يدردش في المتصفح أو في تطبيق Mac أو في تطبيق مرافق للهاتف، ويجيب عبر أقمار صوتية في غرفك، ويستطيع توليد الموسيقى والصور والفيديو بنماذج تنزّلها. صدر الإصدار 3.1.2 في 19 ديسمبر 2026. تستند هذه المراجعة إلى موقع المطوّر وصفحة خصوصية تطبيق الهاتف، وإلى ملف README والوثائق وصفحة الإصدار على GitHub، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج Tater ولم تختبره.',
    metaDescription: 'بحسب وثائقه، يعمل دخول Tater عبر HTTP غير مشفّر داخل شبكتك، ويحتاج تطبيق Mac إلى Apple Silicon. طرق التثبيت والتنزيلات والخصوصية والبدائل.',
    twitterDescription: 'بحسب وثائقه، يعمل دخول Tater عبر HTTP غير مشفّر داخل شبكتك، ويحتاج تطبيق Mac إلى Apple Silicon. طرق التثبيت والتنزيلات والخصوصية والبدائل.',
    audience: 'هواة المختبرات المنزلية ومستخدمو Mac الذين يريدون معرفة ما يحتاجه Tater وتكلفته وكيف يعمل تسجيل الدخول والتعامل مع البيانات، وما تتركه المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Tater',
    targetKeywords: [
      'مراجعة tater',
      'tater مساعد ذكاء اصطناعي',
      'tater استضافة ذاتية',
      'tater قمر صوتي',
      'tater home assistant',
      'tater مقابل home assistant assist',
      'مساعد ذكاء اصطناعي منزلي ذاتي الاستضافة',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater (الإصدار 3.1.2) مساعد منزلي مجاني ومفتوح المصدر يعمل على حاسوبك أو خادمك ويستخدم نموذج لغة تستضيفه بنفسك.** **بحسب دليل الحسابات، يعمل إعداد كلمة المرور وتسجيل الدخول عبر HTTP غير مشفّر داخل شبكتك المحلية، فاستخدم HTTPS أو VPN خارج المنزل.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل Tater؟',
        answer: 'جهازًا يستضيفه: جهاز Mac بمعالج Apple Silicon ونظام macOS 15 أو أحدث، أو حاسوب Linux عليه Docker، أو خادم Unraid، أو Home Assistant، أو صورة Raspberry Pi. ويحتاج أيضًا إلى نموذج دردشة: ملف GGUF يشغّله Tater بـ llama.cpp على عتادك، أو خادم تستخدمه أصلًا مثل Ollama أو LM Studio.',
        bullets: [
          'Mac: يحتاج التطبيق بحسب taterassistant.com إلى Apple Silicon ونظام macOS 15 أو أحدث.',
          'Linux: صور Docker لوحدة المعالجة المركزية وNVIDIA وAMD، إضافةً إلى تثبيتات Unraid وHome Assistant.',
          'الدخول: يعمل الدخول بكلمة المرور عبر HTTP غير مشفّر في الشبكة المحلية بحسب دليل الحسابات.',
          'التكلفة: مجاني، AGPL-3.0؛ وتحتفظ النماذج بتراخيصها الخاصة.',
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
        label: 'قبل تثبيت Tater',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Tater؟',
        anchor: 'what-is-tater',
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
            text: 'Tater مساعد منزلي تستضيفه بنفسك، يدردش في المتصفح أو تطبيق الهاتف ويمكنه الرد عبر مكبرات صوت في غرفك.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته على جهاز Mac أو خادم Linux، وتختار نموذج لغة يعمل على عتادك أو على خادم لديك، ثم تضيف عند الحاجة أقمارًا صوتية وربطًا بالمنزل الذكي ونماذج للصور أو الموسيقى أو الفيديو.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 3.1.2 في 19 ديسمبر 2026 وأُنشئ المستودع في 23 سبتمبر 2025، فلا ينطبق تحذير المشروع المتروك.',
          'الترخيص: AGPL-3.0 للشيفرة؛ أما اسم Tater وشعاره فتحكمهما سياسة علامة تجارية منفصلة.',
          'العتاد: جهاز Mac بمعالج Apple Silicon، أو Linux بصور CPU أو NVIDIA أو AMD؛ وتنزّل نماذج الفيديو 9.7 غيغابايت أو 28 غيغابايت.',
          'الواجهات: واجهة ويب وتطبيق Mac وتطبيق مرافق للهاتف وأقمار صوتية وبوابات دردشة مثل Discord وMatrix وTelegram.',
          'الأساس: صفحات المطوّر وملفات GitHub التي اطّلعنا عليها في 25 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج Tater ولم تشغّله أو تقِس أداءه. العبارات عن السرعة والجودة والأمان والخصوصية ومتطلبات العتاد هي من كلام المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Tater',
        content: '**بحسب دليل الحسابات، يعمل دخول Tater عبر HTTP غير مشفّر داخل شبكتك المحلية، ويحتاج تطبيق Mac إلى Apple Silicon.**',
        items: [
          'الدخول: بحسب [دليل الحسابات](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md)، يعمل إعداد كلمة المرور وتسجيل الدخول عبر HTTP في شبكتك المحلية، وHTTP غير مشفّر. ينصح الدليل باستخدام HTTPS أو VPN آمن عند الوصول إلى Tater من خارج المنزل، وتحتاج مفاتيح المرور (passkeys) إلى اسم مضيف HTTPS ثابت وموثوق.',
          'المنصات: يحتاج تطبيق Mac بحسب [taterassistant.com](https://taterassistant.com) إلى Apple Silicon ونظام macOS 15 أو أحدث. وتستخدم صور Docker شبكة المضيف وتقدّم واجهة الويب على المنفذ 8501 بحسب [دليل التثبيت](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md).',
          'اللغة والحجم: موجّه القرار Tater Dual مفعّل افتراضيًا ويدعم الإنجليزية فقط وينزّل نحو 108 ميغابايت عند أول تشغيل؛ وينصح [دليل النماذج](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md) بإيقافه إن كنت تستخدم لغة أخرى في الغالب. وتنزّل نماذج الفيديو 9.7 غيغابايت (FastWan 2.2 5B) أو 28 غيغابايت (LTX-2.3 Distilled 1.1).',
          'الميكروفونات والأشخاص: تستخدم الأقمار الصوتية وتطبيق الهاتف الميكروفونات، ويذكر README برنامجًا ثابتًا (firmware) لأجهزة Amazon Echo المدعومة والمفتوحة القفل. وقد يتطلب تسجيل الأشخاص في منزلك موافقتهم وقد ينظّمه القانون في مكان إقامتك؛ وهذه ليست استشارة قانونية.',
          'التراخيص والاسم: الشيفرة بترخيص AGPL-3.0، وتشترط [سياسة العلامة التجارية](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md) أن تزيل النسخ المتفرعة اسم Tater وشعاره وأن يحتاج الاستخدام التجاري للاسم إلى إذن مكتوب. وتحتفظ أوزان النماذج بتراخيصها، مثل ترخيص نموذج ACE Music؛ فراجع كل ترخيص قبل الاستخدام التجاري. وهذه ليست استشارة قانونية.',
          'بدائل: [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) أو [MindRoom](/ar/power-local-llm/mindroom-review) أو [Hermes One](/ar/power-local-llm/hermes-desktop-review) لنوع مختلف من المساعدين.',
        ],
        note: 'اطّلعنا عليه في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج Tater ولم تختبره.',
      },
      overview: {
        id: 'what-is-tater',
        title: 'ما هو Tater؟',
        content: [
          '**Tater مساعد تستضيفه بنفسك يجمع واجهة ويب اسمها TaterOS وبوابات دردشة وأقمارًا صوتية ومكتبة أدوات تُسمّى Verbas.** بحسب README يمكن ربطه بـ Discord وHome Assistant وHomeKit وIRC وmacOS وMatrix وMeshtastic وTelegram وXBMC4Xbox، وتقول [صفحة التكاملات](https://taterassistant.com/integrations/index.html) إن التكاملات الاختيارية لا تُنزَّل إلا عند تفعيلها.',
          'الشيفرة منشورة في [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater) بترخيص AGPL-3.0. وتذكر سياسة العلامة التجارية شركة Tater Totterson AI LLC مالكةً لاسم Tater، ولا تذكر عنوانًا أو بلدًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**Tater تنزيل مجاني لنظام Mac، أو تثبيت على Linux أو Unraid أو Home Assistant أو Raspberry Pi.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac بمعالج Apple Silicon (macOS 15+)',
            'كيف تحصل عليه': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg)، برابط من [الموقع](https://taterassistant.com)',
          },
          {
            'الخيار': 'خادم Linux',
            'كيف تحصل عليه': '[صور Docker](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) لوحدة المعالجة المركزية وNVIDIA وAMD',
          },
          {
            'الخيار': 'Unraid',
            'كيف تحصل عليه': 'Tater من Community Apps',
          },
          {
            'الخيار': 'Home Assistant',
            'كيف تحصل عليه': '[إضافة Tater](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md) من مستودع الإضافات',
          },
          {
            'الخيار': 'Raspberry Pi Zero 2 W',
            'كيف تحصل عليه': '[صورة Tater Embedded](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest) مع Satellite1 HAT',
          },
          {
            'الخيار': 'Linux أو Mac من المصدر',
            'كيف تحصل عليه': 'setup_tater.sh في [المستودع](https://github.com/TaterTotterson/Tater)',
          },
          {
            'الخيار': 'iPhone وiPad وAndroid',
            'كيف تحصل عليه': 'التطبيق المرافق للهاتف: [App Store](https://apps.apple.com/app/little-spud/id6781400718)، [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            'الخيار': 'السعر',
            'كيف تحصل عليه': 'مجاني (AGPL-3.0)؛ وتختلف تراخيص النماذج',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            'الخيار': 'خصوصية تطبيق الهاتف',
            'كيف تحصل عليه': '[سياسة الخصوصية](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 3.1.2، صدر في 19 ديسمبر 2026 بحسب [إصدار GitHub](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)، وهو آخر تحديث للمشروع وقت التحقق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Tater إلى جهاز مضيف ونموذج دردشة؛ واستخدام وحدة الرسوميات اختياري، وتضيف نماذج الوسائط تنزيلات كبيرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'Apple Silicon وmacOS 15 أو أحدث',
          },
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'صور Docker: CPU وNVIDIA (CUDA) وAMD (Vulkan وROCm)',
          },
          {
            'البند': 'واجهة الويب',
            'ما تقوله المصادر': 'المنفذ 8501؛ ويستخدم Docker شبكة المضيف',
          },
          {
            'البند': 'نموذج الدردشة',
            'ما تقوله المصادر': 'GGUF عبر llama.cpp، أو خادم متوافق مع OpenAI',
          },
          {
            'البند': 'موجّه القرار',
            'ما تقوله المصادر': 'نحو 108 ميغابايت، الإنجليزية فقط، ويمكن إيقافه',
          },
          {
            'البند': 'نماذج الفيديو',
            'ما تقوله المصادر': '9.7 غيغابايت (FastWan) أو 28 غيغابايت (LTX-2.3)',
          },
          {
            'البند': 'Raspberry Pi',
            'ما تقوله المصادر': 'بطاقة microSD بسعة 16 غيغابايت أو أكثر؛ النموذج والصوت عن بُعد',
          },
        ],
        note: 'المصادر: دليل التثبيت ودليل النماذج وtaterassistant.com، التي اطّلعنا عليها في 25 ديسمبر 2026.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي من صفحات المطوّر أو المستودع؛ ولم يُختبر منه شيء.**',
        ],
        items: [
          '**الدردشة.** واجهة ويب وتطبيق Mac وتطبيق مرافق للهاتف، مع نماذج دردشة عبر llama.cpp أو خادم متوافق مع OpenAI ووضع اختياري يخصّص نماذج منفصلة للتخطيط والتحقق والرد.',
          '**الصوت.** أقمار صوتية في غرفك، منها Voice PE وSatellite1 وReSpeaker XVF3800 وESP32-S3-BOX-3 وقمر Linux، لتتحدث إلى Tater من غرفة أخرى.',
          '**المنزل وبوابات الدردشة.** Home Assistant وHomeKit وDiscord وMatrix وTelegram وغيرها، إضافةً إلى تكاملات اختيارية وأدوات Verba تُنزَّل عند تفعيلها.',
          '**الوسائط.** موسيقى بـ ACE Music V1 Flash، وصور بنماذج Z-Image-Turbo أو FLUX.2 Klein 4B أو Qwen-Image، وفيديو بـ FastWan 2.2 5B أو LTX-2.3 Distilled 1.1، وتُحمَّل عند الطلب.',
          '**الحسابات.** حسابات دخول محلية وقائمة أشخاص بأدوات خاصة بالمسؤولين، ومفاتيح مرور عند استخدام HTTPS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول سياسة خصوصية تطبيق الهاتف، السارية منذ 23 أغسطس 2026، إن تطبيق Tater Assistant للهاتف لا يملك خدمة حسابات مستضافة ولا إعلانات ولا تحليلات ولا تتبعًا من أطراف ثالثة، وإنه يرسل الرسائل فقط إلى عنوان Tater الذي تضبطه.** وتستخدم الإشعارات الفورية خدمة Apple Push Notification على iOS وFirebase Cloud Messaging على Android للإيقاظ فقط، ثم يجلب التطبيق التفاصيل من Tater لديك.',
          'على جهة الخادم، يصف دليل النماذج نماذج دردشة تعمل على عتادك الخاص عبر llama.cpp أو على خادم تشغّله بنفسك. أما التكاملات الاختيارية، مثل مزوّدي البحث على الويب، فهي تنزيلات منفصلة تتصل بخدماتها الخاصة عند تفعيلها بحسب صفحة التكاملات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات المطوّر نفسه. الشيفرة المصدرية عامة بترخيص AGPL-3.0، لكن PromptQuorum لم تدقّق الشيفرة ولا حركة الشبكة، والصفحات التي اطّلعنا عليها لا تذكر بلد المطوّر.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**هواة المختبرات المنزلية** الذين يشغّلون Docker أو Unraid أو Home Assistant أصلًا ويريدون مساعدًا ذاتي الاستضافة عليها.',
          '**أصحاب أجهزة Mac بمعالج Apple Silicon** الذين يريدون تطبيقًا يشغّل الخادم ويفتح الواجهة بدلًا منهم.',
          '**أصحاب عتاد الصوت** مثل Voice PE أو Satellite1 الذين يريدون التحدث إلى مساعد ذاتي الاستضافة في عدة غرف.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والجودة.** لم تشغّل PromptQuorum أي دردشة، فجودة الإجابات والسرعة وتأخر الصوت غير مختبرة.',
          '**عبارات الخصوصية.** لم يُتحقق من خلو تطبيق الهاتف من التحليلات ولا من حركة شبكة الخادم.',
          '**الأمان.** ما يُقال عن الدخول والحسابات مأخوذ من الوثائق؛ ولم تختبره PromptQuorum ولا إعداد HTTPS.',
          '**المطوّر.** تذكر سياسة العلامة التجارية شركة Tater Totterson AI LLC؛ ولم نجد عنوانًا أو بلدًا، وأُنشئ المستودع في 23 سبتمبر 2025.',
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
            'التطبيق': '[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)',
            'المنصات': 'Linux وويب وiOS وAndroid',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'مساعد صوتي مدمج في Home Assistant',
          },
          {
            'التطبيق': '[MindRoom](/ar/power-local-llm/mindroom-review)',
            'المنصات': 'macOS وLinux وiOS وAndroid',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'وكلاء ذكاء اصطناعي تراسلهم في دردشات Matrix',
          },
          {
            'التطبيق': '[Hermes One](/ar/power-local-llm/hermes-desktop-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'تطبيق سطح مكتب مجتمعي لـ Hermes Agent',
          },
        ],
        note: 'قارن السعر والترخيص والمنصات في صفحة كل تطبيق قبل الاختيار؛ لم يُختبر أي منها مقابل Tater.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تسجيل الدخول في Tater مشفّر؟',
            a: 'بحسب دليل الحسابات، يعمل إعداد كلمة المرور وتسجيل الدخول عبر HTTP في شبكتك المحلية، وهو غير مشفّر. وينصح الدليل باستخدام HTTPS أو VPN آمن عند الوصول إلى Tater من خارج المنزل.',
          },
          {
            q: 'هل يعمل Tater على Windows؟',
            a: 'تذكر الصفحات التي اطّلعنا عليها تطبيق Mac وDocker على Linux وUnraid وHome Assistant وصورة Raspberry Pi وإعدادًا من المصدر لـ Linux أو macOS؛ ولا تذكر مثبّتًا لـ Windows.',
          },
          {
            q: 'هل يحتاج Tater إلى وحدة رسوميات؟',
            a: 'يوفّر دليل التثبيت صورة Docker لوحدة المعالجة المركزية، فوحدة الرسوميات ليست إلزامية، لكنه يقول إن نماذج الصور والفيديو قد تعرض أبطأ على المعالج. وتستخدم صور NVIDIA وAMD وحدة الرسوميات.',
          },
          {
            q: 'هل يعمل Tater بلغات غير الإنجليزية؟',
            a: 'يدعم موجّه Tater Dual الإنجليزية فقط، وينصح دليل النماذج بإيقافه إن كنت تستخدم لغة أخرى في الغالب؛ عندئذ يخطط Tater لكل طلب تخطيطًا كاملًا. ولم يُتحقق من اللغات التي تعالجها نماذج الدردشة ومحركات الصوت.',
          },
          {
            q: 'ما أحدث إصدار من Tater؟',
            a: 'أحدث إصدار على GitHub هو [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)، صدر في 19 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Tater مساعد مجاني ذاتي الاستضافة بترخيص AGPL-3.0 يجمع واجهة الويب وتطبيق Mac والتطبيق المرافق للهاتف والأقمار الصوتية وأدوات الدردشة والمنزل الذكي والوسائط على عتادك، ووثائقه مفصّلة. في المقابل، وبحسب دليل الحسابات، يعمل الدخول عبر HTTP غير مشفّر داخل شبكتك ما لم تضف HTTPS أو VPN، ويحتاج تطبيق Mac إلى Apple Silicon وmacOS 15، ويدعم موجّه القرار الإنجليزية فقط، وتنزّل نماذج الفيديو حتى 28 غيغابايت، ولا تذكر الصفحات التي اطّلعنا عليها المطوّر إلا في سياسة علامة تجارية، وكل عبارة عن السرعة والجودة والأمان والخصوصية هي من كلام المطوّر نفسه. يناسب هواة المختبرات المنزلية الذين يقبلون هذه الحدود؛ ومن يريد طريقًا آخر فليقارن [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) أو [MindRoom](/ar/power-local-llm/mindroom-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Tater](https://taterassistant.com) و[صفحة التكاملات](https://taterassistant.com/integrations/index.html) — وصف المنتج وطرق التثبيت، اطّلعنا عليهما في 25 ديسمبر 2026.',
          '[سياسة خصوصية تطبيق Tater للهاتف](https://taterassistant.com/privacy/mobile/index.html) — التعامل مع البيانات، سارية منذ 23 أغسطس 2026.',
          '[Tater على GitHub](https://github.com/TaterTotterson/Tater) — README وأدلة التثبيت والنماذج والحسابات وسياسة العلامة التجارية وترخيص AGPL-3.0 و[إصدار v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) — المساعد الصوتي المدمج في Home Assistant.',
          '[MindRoom](/ar/power-local-llm/mindroom-review) — وكلاء ذكاء اصطناعي تراسلهم في دردشات Matrix.',
          '[Hermes One](/ar/power-local-llm/hermes-desktop-review) — تطبيق سطح مكتب مجتمعي لـ Hermes Agent.',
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
    title: '문서에 따르면 Tater 로그인은 홈 네트워크에서 암호화 없는 HTTP, Mac 앱은 Apple Silicon 필요',
    seoTitle: 'Tater 설치 전: HTTP 로그인과 Mac 제한 확인',
    intro: '[Tater](https://taterassistant.com)는 AGPL-3.0 라이선스의 무료 자체 호스팅 가정용 어시스턴트로, 브라우저, Mac 앱, 휴대폰 동반 앱에서 채팅하고, 방마다 둔 음성 위성 기기로 답하며, 내려받은 모델로 음악, 이미지, 영상도 만들 수 있습니다. 버전 3.1.2는 2026년 12월 19일에 공개되었습니다. 이 리뷰는 개발자의 사이트와 모바일 앱 개인정보 페이지, GitHub의 README, 문서, 릴리스 페이지(2026년 12월 25일 확인)를 바탕으로 하며, PromptQuorum은 Tater를 설치하거나 테스트하지 않았습니다.',
    metaDescription: '문서에 따르면 Tater 로그인은 홈 네트워크에서 암호화 없는 HTTP로 동작하고 Mac 앱은 Apple Silicon이 필요합니다. 설치 방법, 용량, 개인정보, 대안을 정리했습니다.',
    twitterDescription: '문서에 따르면 Tater 로그인은 홈 네트워크에서 암호화 없는 HTTP로 동작하고 Mac 앱은 Apple Silicon이 필요합니다. 설치 방법, 용량, 개인정보, 대안을 정리했습니다.',
    audience: 'Tater에 무엇이 필요한지, 비용, 로그인과 데이터 처리 방식, 출처가 확인해 주지 않는 주장을 알고 싶은 홈랩 사용자와 Mac 사용자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tater 리뷰',
    targetKeywords: [
      'tater 리뷰',
      'tater ai 어시스턴트',
      'tater 자체 호스팅',
      'tater 음성 위성',
      'tater home assistant',
      'tater home assistant assist 비교',
      '자체 호스팅 가정용 ai 어시스턴트',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac or Linux server',
      'Optional NVIDIA or AMD GPU',
    ],
    leadAnswerBlock: '**Tater(버전 3.1.2)는 내 컴퓨터나 서버에서 돌아가고 직접 호스팅하는 언어 모델을 쓰는 무료 오픈소스 가정용 어시스턴트입니다.** **계정 안내서에 따르면 비밀번호 설정과 로그인은 로컬 네트워크에서 암호화되지 않은 HTTP로 이루어지므로, 집 밖에서는 HTTPS나 VPN을 쓰세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Tater를 돌리려면 무엇이 필요한가요?',
        answer: '돌릴 호스트가 필요합니다. macOS 15 이상의 Apple Silicon Mac, Docker를 쓰는 Linux 컴퓨터, Unraid 서버, Home Assistant, Raspberry Pi 이미지 중 하나입니다. 채팅 모델도 필요한데, Tater가 llama.cpp로 내 하드웨어에서 실행하는 GGUF 파일이나 Ollama, LM Studio 같은 이미 쓰는 서버를 쓸 수 있습니다.',
        bullets: [
          'Mac: taterassistant.com에 따르면 앱에는 Apple Silicon과 macOS 15 이상이 필요합니다.',
          'Linux: CPU, NVIDIA, AMD용 Docker 이미지와 Unraid, Home Assistant 설치 방법이 있습니다.',
          '로그인: 계정 안내서에 따르면 비밀번호 로그인은 로컬 네트워크에서 암호화 없는 HTTP로 동작합니다.',
          '비용: 무료(AGPL-3.0). 모델은 각자 라이선스를 가집니다.',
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
        label: 'Tater를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Tater란?',
        anchor: 'what-is-tater',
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
            text: 'Tater는 브라우저나 휴대폰 앱에서 채팅하고 방마다 둔 음성 스피커로 답할 수도 있는 자체 호스팅 가정용 어시스턴트입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Mac이나 Linux 서버에 설치하고, 내 하드웨어나 이미 있는 서버에서 돌아가는 언어 모델을 고른 뒤, 필요하면 음성 위성 기기, 스마트홈 연동, 이미지·음악·영상 모델을 더합니다.',
          },
        ],
        items: [
          '유지보수: 버전 3.1.2는 2026년 12월 19일에 공개되었고 저장소는 2025년 9월 23일에 만들어졌으므로, 방치된 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: 코드는 AGPL-3.0이며, Tater의 이름과 로고는 별도의 상표 정책을 따릅니다.',
          '하드웨어: Apple Silicon Mac, 또는 CPU·NVIDIA·AMD 이미지를 쓰는 Linux. 영상 모델은 9.7 GB 또는 28 GB를 내려받습니다.',
          '인터페이스: 웹 인터페이스, Mac 앱, 휴대폰 동반 앱, 음성 위성 기기, Discord·Matrix·Telegram 같은 채팅 포털.',
          '근거: 개발자의 페이지와 GitHub 파일(2026년 12월 25일 확인)이며, 직접 써 본 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Tater를 설치하거나 실행하거나 측정하지 않았습니다. 속도, 품질, 보안, 개인정보, 필요한 하드웨어에 관한 설명은 개발자 자신의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Tater를 설치하기 전에',
        content: '**계정 안내서에 따르면 Tater 로그인은 홈 네트워크에서 암호화 없는 HTTP로 동작하며, Mac 앱에는 Apple Silicon이 필요합니다.**',
        items: [
          '로그인: [계정 안내서](https://github.com/TaterTotterson/Tater/blob/main/docs/accounts.md)에 따르면 비밀번호 설정과 로그인은 로컬 네트워크에서 HTTP로 이루어지고, HTTP는 암호화되지 않습니다. 안내서는 집 밖에서 Tater에 접속할 때 HTTPS나 안전한 VPN을 쓰라고 하며, 패스키에는 안정적이고 신뢰할 수 있는 HTTPS 호스트 이름이 필요합니다.',
          '플랫폼: [taterassistant.com](https://taterassistant.com)에 따르면 Mac 앱에는 Apple Silicon과 macOS 15 이상이 필요합니다. [설치 안내서](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)에 따르면 Docker 이미지는 호스트 네트워크를 쓰고 웹 인터페이스를 8501번 포트로 제공합니다.',
          '언어와 용량: 판단 라우터 Tater Dual은 기본으로 켜져 있고 영어만 지원하며 첫 실행 때 약 108 MB를 내려받습니다. [모델 안내서](https://github.com/TaterTotterson/Tater/blob/main/docs/models_and_media.md)는 주로 다른 언어를 쓰면 끄라고 합니다. 영상 모델은 9.7 GB(FastWan 2.2 5B) 또는 28 GB(LTX-2.3 Distilled 1.1)를 내려받습니다.',
          '마이크와 사람: 음성 위성 기기와 휴대폰 앱은 마이크를 쓰며, README에는 지원되는 잠금 해제된 Amazon Echo 기기용 펌웨어가 나와 있습니다. 집에서 사람을 녹음하려면 상대의 동의가 필요할 수 있고 사는 지역의 규정을 받을 수 있습니다. 이는 법률 자문이 아닙니다.',
          '라이선스와 이름: 코드는 AGPL-3.0이고, [상표 정책](https://github.com/TaterTotterson/Tater/blob/main/TRADEMARKS.md)은 포크가 Tater의 이름과 로고를 제거해야 하며 이름을 상업적으로 쓰려면 서면 허가가 필요하다고 합니다. 모델 가중치는 각자의 라이선스를 가지며, 예를 들어 ACE Music 모델 라이선스가 있습니다. 상업적으로 쓰기 전에 각각 확인하세요. 이는 법률 자문이 아닙니다.',
          '대안: 종류가 다른 어시스턴트로 [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review), [MindRoom](/ko/power-local-llm/mindroom-review), [Hermes One](/ko/power-local-llm/hermes-desktop-review)가 있습니다.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 Tater를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-tater',
        title: 'Tater란?',
        content: [
          '**Tater는 TaterOS라는 웹 인터페이스, 채팅 포털, 음성 위성 기기, Verba라는 도구 모음을 묶은 자체 호스팅 어시스턴트입니다.** README에 따르면 Discord, Home Assistant, HomeKit, IRC, macOS, Matrix, Meshtastic, Telegram, XBMC4Xbox와 연결할 수 있고, [연동 페이지](https://taterassistant.com/integrations/index.html)에 따르면 선택 연동은 켤 때만 내려받습니다.',
          '코드는 [TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)에 AGPL-3.0으로 공개되어 있습니다. 상표 정책은 Tater Totterson AI LLC를 Tater 이름의 권리자로 밝히지만 주소나 국가는 적지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Tater는 Mac용 무료 다운로드로 받거나 Linux, Unraid, Home Assistant, Raspberry Pi에 설치할 수 있습니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': 'Mac, Apple Silicon(macOS 15 이상)',
            '받는 곳': '[Tater-v3.1.2.dmg](https://github.com/TaterTotterson/Tater/releases/download/v3.1.2/Tater-v3.1.2.dmg), [웹사이트](https://taterassistant.com)에서 링크',
          },
          {
            '방법': 'Linux 서버',
            '받는 곳': 'CPU, NVIDIA, AMD용 [Docker 이미지](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)',
          },
          {
            '방법': 'Unraid',
            '받는 곳': 'Community Apps의 Tater',
          },
          {
            '방법': 'Home Assistant',
            '받는 곳': '애드온 저장소의 [Tater 애드온](https://github.com/TaterTotterson/Tater/blob/main/docs/installation.md)',
          },
          {
            '방법': 'Raspberry Pi Zero 2 W',
            '받는 곳': 'Satellite1 HAT용 [Tater Embedded 이미지](https://github.com/TaterTotterson/Tater-SAT1-RPi/releases/latest)',
          },
          {
            '방법': '소스에서 Linux 또는 Mac',
            '받는 곳': '[저장소](https://github.com/TaterTotterson/Tater)의 setup_tater.sh',
          },
          {
            '방법': 'iPhone, iPad, Android',
            '받는 곳': '휴대폰 동반 앱: [App Store](https://apps.apple.com/app/little-spud/id6781400718), [Google Play](https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android)',
          },
          {
            '방법': '가격',
            '받는 곳': '무료(AGPL-3.0), 모델 라이선스는 모델마다 다름',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[taterassistant.com](https://taterassistant.com)',
          },
          {
            '방법': '모바일 앱 개인정보',
            '받는 곳': '[개인정보 처리방침](https://taterassistant.com/privacy/mobile/index.html)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[github.com/TaterTotterson/Tater](https://github.com/TaterTotterson/Tater)',
          },
        ],
        note: '확인한 버전: 3.1.2. [GitHub 릴리스](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)에 따르면 2026년 12월 19일에 공개되었으며, 확인 시점 기준 프로젝트의 최신 업데이트입니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Tater에는 호스트 컴퓨터와 채팅 모델이 필요합니다. GPU는 선택 사항이며 미디어 모델은 큰 다운로드를 동반합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'Apple Silicon, macOS 15 이상',
          },
          {
            '항목': 'Linux',
            '출처의 설명': 'Docker 이미지: CPU, NVIDIA(CUDA), AMD(Vulkan, ROCm)',
          },
          {
            '항목': '웹 인터페이스',
            '출처의 설명': '8501번 포트, Docker는 호스트 네트워크 사용',
          },
          {
            '항목': '채팅 모델',
            '출처의 설명': 'llama.cpp의 GGUF 또는 OpenAI 호환 서버',
          },
          {
            '항목': '판단 라우터',
            '출처의 설명': '약 108 MB, 영어만, 끌 수 있음',
          },
          {
            '항목': '영상 모델',
            '출처의 설명': '9.7 GB(FastWan) 또는 28 GB(LTX-2.3)',
          },
          {
            '항목': 'Raspberry Pi',
            '출처의 설명': '16 GB 이상 microSD, 모델과 음성은 원격',
          },
        ],
        note: '출처: 설치 안내서, 모델 안내서, taterassistant.com(2026년 12월 25일 확인).',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 개발자의 페이지나 저장소에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**채팅.** 웹 인터페이스, Mac 앱, 휴대폰 동반 앱. 채팅 모델은 llama.cpp나 OpenAI 호환 서버로 연결하며, 계획, 검증, 답변에 서로 다른 모델을 지정하는 선택 모드도 있습니다.',
          '**음성.** 방마다 두는 음성 위성 기기. Voice PE, Satellite1, ReSpeaker XVF3800, ESP32-S3-BOX-3, Linux 위성 기기 등이 있어 다른 방에서 Tater에게 말할 수 있습니다.',
          '**집과 채팅 포털.** Home Assistant, HomeKit, Discord, Matrix, Telegram 등과, 켤 때 내려받는 선택 연동 및 Verba 도구.',
          '**미디어.** ACE Music V1 Flash로 음악, Z-Image-Turbo, FLUX.2 Klein 4B, Qwen-Image 모델로 이미지, FastWan 2.2 5B 또는 LTX-2.3 Distilled 1.1로 영상을 필요할 때 불러와 만듭니다.',
          '**계정.** 로컬 로그인 계정, 관리자 전용 도구가 있는 사람 목록, HTTPS를 쓰면 패스키.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**2026년 8월 23일 시행된 모바일 앱 개인정보 처리방침에 따르면 Tater Assistant 휴대폰 앱에는 호스팅 계정 서비스, 광고, 분석, 제3자 추적이 없으며 메시지는 설정한 Tater 주소로만 전송됩니다.** 푸시 알림은 iOS에서는 Apple Push Notification service, Android에서는 Firebase Cloud Messaging을 깨우기 신호로만 쓰고, 이후 앱이 내 Tater에서 세부 내용을 가져옵니다.',
          '서버 쪽에서는 모델 안내서가 llama.cpp로 내 하드웨어에서 돌리거나 직접 운영하는 서버에서 돌리는 채팅 모델을 설명합니다. 웹 검색 제공업체 같은 선택 연동은 별도 다운로드이며, 연동 페이지에 따르면 켜면 각자의 서비스에 접속합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자 자신의 설명입니다. 소스 코드는 AGPL-3.0으로 공개되어 있지만 PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았고, 확인한 페이지에는 개발자의 국가가 적혀 있지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**홈랩 사용자**: 이미 Docker, Unraid, Home Assistant를 운영하며 그 위에 자체 호스팅 어시스턴트를 두고 싶은 사람.',
          '**Apple Silicon Mac 사용자**: 서버 시작과 인터페이스 열기를 앱에 맡기고 싶은 사람.',
          '**음성 하드웨어가 있는 사람**: Voice PE나 Satellite1 등으로 여러 방에서 자체 호스팅 어시스턴트에게 말하고 싶은 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도와 품질.** PromptQuorum은 채팅을 실행하지 않았으므로 답변 품질, 속도, 음성 지연은 테스트되지 않았습니다.',
          '**개인정보 설명.** 휴대폰 앱이 분석을 쓰지 않는다는 설명과 서버의 네트워크 트래픽은 확인하지 않았습니다.',
          '**보안.** 로그인과 계정에 관한 내용은 문서에서 가져왔으며, PromptQuorum은 이를 테스트하지 않았고 HTTPS 설정도 확인하지 않았습니다.',
          '**개발자.** 상표 정책에 Tater Totterson AI LLC가 나오지만 주소와 국가는 찾지 못했고, 저장소는 2025년 9월 23일에 만들어졌습니다.',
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
            '앱': '[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)',
            '플랫폼': 'Linux, 웹, iOS, Android',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Home Assistant에 내장된 음성 어시스턴트',
          },
          {
            '앱': '[MindRoom](/ko/power-local-llm/mindroom-review)',
            '플랫폼': 'macOS, Linux, iOS, Android',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Matrix 채팅에서 말을 거는 AI 에이전트',
          },
          {
            '앱': '[Hermes One](/ko/power-local-llm/hermes-desktop-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Hermes Agent용 커뮤니티 데스크톱 앱',
          },
        ],
        note: '고르기 전에 각 앱의 페이지에서 최신 가격, 라이선스, 지원 플랫폼을 확인하세요. 이 앱들을 Tater와 비교 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Tater 로그인은 암호화되나요?',
            a: '계정 안내서에 따르면 비밀번호 설정과 로그인은 로컬 네트워크에서 HTTP로 이루어지며, 이는 암호화되지 않습니다. 안내서는 집 밖에서 Tater에 접속할 때 HTTPS나 안전한 VPN을 쓰라고 합니다.',
          },
          {
            q: 'Tater는 Windows에서 되나요?',
            a: '확인한 페이지에는 Mac 앱, Linux의 Docker, Unraid, Home Assistant, Raspberry Pi 이미지, Linux나 macOS용 소스 설치가 나와 있으며 Windows 설치 파일은 나와 있지 않습니다.',
          },
          {
            q: 'Tater에 GPU가 필요한가요?',
            a: '설치 안내서에 CPU용 Docker 이미지가 있어 GPU는 필수가 아니지만, 이미지와 영상 모델은 CPU에서 렌더링이 느릴 수 있다고 합니다. NVIDIA와 AMD 이미지는 GPU를 씁니다.',
          },
          {
            q: 'Tater는 영어 외 언어에서도 되나요?',
            a: 'Tater Dual 라우터는 영어만 지원하며, 모델 안내서는 주로 다른 언어를 쓰면 끄라고 합니다. 끄면 Tater가 모든 요청을 전체 계획으로 처리합니다. 채팅 모델과 음성 엔진이 어떤 언어를 지원하는지는 확인하지 않았습니다.',
          },
          {
            q: 'Tater의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 [v3.1.2](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2)이며 2026년 12월 19일에 공개되었습니다. 2026년 12월 25일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Tater는 웹 인터페이스, Mac 앱, 휴대폰 동반 앱, 음성 위성 기기, 채팅·스마트홈·미디어 도구를 내 하드웨어에 모아 주는 무료 AGPL-3.0 자체 호스팅 어시스턴트이며 문서도 자세합니다. 반면 계정 안내서에 따르면 HTTPS나 VPN을 더하지 않으면 로그인은 홈 네트워크에서 암호화 없는 HTTP로 동작하고, Mac 앱은 Apple Silicon과 macOS 15가 필요하며, 판단 라우터는 영어만 지원하고, 영상 모델은 최대 28 GB를 내려받고, 확인한 페이지에서 개발자는 상표 정책에만 나오며, 속도, 품질, 보안, 개인정보에 관한 설명은 모두 개발자 자신의 것입니다. 이런 제한을 받아들일 수 있는 홈랩 사용자에게 맞으며, 다른 길을 찾는다면 [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)나 [MindRoom](/ko/power-local-llm/mindroom-review)와 비교해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Tater 웹사이트](https://taterassistant.com)와 [연동 페이지](https://taterassistant.com/integrations/index.html) — 제품 설명과 설치 방법, 2026년 12월 25일 확인.',
          '[Tater 모바일 앱 개인정보 처리방침](https://taterassistant.com/privacy/mobile/index.html) — 데이터 처리, 2026년 8월 23일 시행.',
          '[GitHub의 Tater](https://github.com/TaterTotterson/Tater) — README, 설치·모델·계정 안내서, 상표 정책, AGPL-3.0 라이선스, [v3.1.2 릴리스](https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review) — Home Assistant에 내장된 음성 어시스턴트.',
          '[MindRoom](/ko/power-local-llm/mindroom-review) — Matrix 채팅에서 말을 거는 AI 에이전트.',
          '[Hermes One](/ko/power-local-llm/hermes-desktop-review) — Hermes Agent용 커뮤니티 데스크톱 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
