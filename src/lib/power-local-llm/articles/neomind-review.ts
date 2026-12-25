// NeoMind Review: Local AI for IoT Devices and What It Exposes
// Slug: neomind-review
// Companion to: home-assistant-assist-review, frigate-review, home-generative-agent-review
// Sources (all read 2026-12-25, no hands-on testing): camthink.ai/product/neomind, wiki.camthink.ai install-setup, the camthink-ai/NeoMind README and its v1.5.4 release
// (published 2026-12-25, asset list), camthink.ai/privacy-policy. robots.txt of camthink.ai allows * (WordPress paths only disallowed).
// HQ CN: privacy policy names CamThink Technology Co., Ltd., Xiamen, Fujian, China. No prices: the software is free; cloud model providers bill separately, so no currency figures in any block.
// Benchmark figures in the README are the maker's own and are deliberately not quoted.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.camthink.ai/product/neomind/',
    nugget: {
      angle: 'the server listens on every network address by default',
      fact: 'The install guide says the NeoMind server binds to 0.0.0.0 by default and that the first account created on the first visit automatically becomes the admin; self-registration is off by default.',
      sourceUrl: 'https://wiki.camthink.ai/docs/neomind/user-guide/install-setup',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'NeoMind Review: Local AI for IoT Devices and What It Exposes',
    seoTitle: 'NeoMind: Local AI for IoT Devices and What It Exposes',
    intro: 'NeoMind is a free, Apache-2.0 edge AI and IoT platform from CamThink that runs a local language model next to a built-in MQTT broker, dashboards and a rule engine, as a desktop app or a server. This review reflects the product page, the install wiki, the GitHub README and the v1.5.4 release, read on 25 December 2026; PromptQuorum has not installed or tested NeoMind.',
    metaDescription: 'NeoMind runs a local model beside an MQTT broker and dashboards for IoT devices, but its server listens on all network addresses by default. Free.',
    twitterDescription: 'NeoMind runs a local AI model beside an MQTT broker and dashboards for IoT devices, and its server listens on every network address by default. What the sources say.',
    audience: 'People who want to know what NeoMind runs on their own hardware, what its server exposes on the network, what needs a cloud service and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NeoMind review',
    targetKeywords: [
      'neomind review',
      'neomind edge ai',
      'local ai iot platform',
      'mqtt broker local llm',
      'neomind privacy',
      'neomind camthink',
      'edge ai agents devices',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind (version 1.5.4, released 25 December 2026) is a free, Apache-2.0 edge AI and IoT platform that runs a local model beside a built-in MQTT broker, and its install guide says the server binds to all network addresses by default.** **Per the maker, it can work offline with the bundled local model, while cloud models and the alert channels it lists are optional and need an internet connection.**',
    quickAnswerTop: {
      en: {
        question: 'Does NeoMind work without the internet?',
        answer: 'Per the maker, yes: the product page calls it offline capable, and the desktop app and server bundle a local model runtime so no cloud account or Ollama is required. Cloud model providers and notification channels such as Slack or Telegram are optional and need a connection.',
        bullets: [
          'Desktop apps for Apple Silicon Macs, Windows x64 and Linux; a server install for Linux and macOS and a Docker image.',
          'Free and open source under the Apache License 2.0.',
          'Built-in MQTT broker, device types, rules, dashboards and an AI chat that can act on devices.',
          'The server binds 0.0.0.0 by default; the wiki advises exposing only ports 80 and 443 through a reverse proxy.',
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
        label: 'Before You Install NeoMind',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is NeoMind?',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind is a free platform that connects IoT devices and cameras to a local language model, with dashboards, rules and alerts in one program.',
          },
          {
            type: 'plain-terms',
            text: 'You install the desktop app or the server, create the first account, pick a local model and connect devices over MQTT or HTTP; the maker says it needs no cloud service.',
          },
        ],
        items: [
          'Maintenance: the repository dates from 3 February 2026 and release v1.5.4 was published on 25 December 2026, so no stale-project warning applies.',
          'License: Apache License 2.0 per the README; the software is free to self-host.',
          'Installers: the README calls the Mac app signed, while the install wiki says macOS Gatekeeper may block the first launch; Intel Macs and Windows on Arm need a source build.',
          'Maker: CamThink Technology Co., Ltd., Xiamen, China, per its privacy policy.',
          'Basis: the product page, install wiki, README and release page, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or tested NeoMind. Offline, speed and accuracy statements below are the maker\'s own, and its published model scores were not reproduced.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install NeoMind',
        content: '**NeoMind\'s server listens on every network address by default, so decide how it is reachable before you connect devices or cameras.**',
        items: [
          'What a quick look does not show: the [install wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) says the server binds 0.0.0.0 by default, that the first account created on the first visit automatically becomes the admin, and that self-registration is off by default.',
          'Known limits: per the wiki, official packages cover Apple Silicon Macs, Windows x64 and Linux x64 or arm64; Intel Macs and Windows on Arm need a build from source, and macOS Gatekeeper may block the first launch.',
          'Be careful: the wiki advises putting the server behind an nginx reverse proxy and exposing only ports 80 and 443, keeping ports 9375 and 1883 internal.',
          'Alternatives: [Home Assistant Assist](/power-local-llm/home-assistant-assist-review), [Frigate](/power-local-llm/frigate-review) or [Home Generative Agent](/power-local-llm/home-generative-agent-review).',
          'What this page adds: the network-exposure defaults, the platform limits and which parts need a cloud service in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested NeoMind.',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'What Is NeoMind?',
        content: [
          '**NeoMind is an edge AI and IoT platform written in Rust that combines a built-in MQTT broker, a time-series store, local language and vision model runtimes, a rule engine and dashboards in one program.** Per the [product page](https://www.camthink.ai/product/neomind/), you can talk to your devices in plain language and run agents on your own hardware.',
          'It runs as a Tauri desktop app, a web server or a Docker container, and extensions add bridges such as Home Assistant, Modbus, ONVIF and OPC UA. The code lives at [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**NeoMind is installed from the GitHub release page, a one-line server script or a Docker image; the desktop files are listed below.**',
        ],
        columns: [
          'System',
          'Download',
        ],
        rows: [
          {
            System: 'Windows (x64)',
            Download: '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            System: 'Windows (MSI)',
            Download: '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            System: 'Mac, Apple Silicon',
            Download: '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            System: 'Linux (x64)',
            Download: '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            System: 'Linux (arm64)',
            Download: '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            System: 'Linux (deb, rpm)',
            Download: '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) and [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            System: 'Docker',
            Download: 'docker run camthink/neomind (command from the README)',
          },
          {
            System: 'Website',
            Download: '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            System: 'Install guide',
            Download: '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            System: 'Source code',
            Download: '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            System: 'Price and license',
            Download: 'Free; Apache License 2.0',
          },
        ],
        note: 'Version reviewed: v1.5.4, published on 25 December 2026 per the GitHub release page. The README also lists a one-line server install that downloads a script from raw.githubusercontent.com; read a script before you pipe it to a shell.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'What You Need',
        content: [
          '**NeoMind needs a desktop or server computer, and the product page says the default local model runs in about 3 GB of RAM without a GPU.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS on Apple Silicon, Windows x64, Linux x64 or arm64; other platforms need a source build',
          },
          {
            Item: 'Default local model',
            'What the sources say': 'About 3 GB of RAM, no GPU or Ollama required, per the product page',
          },
          {
            Item: 'Accelerators',
            'What the sources say': 'Apple Metal, NVIDIA CUDA, Jetson Orin, Vulkan and Rockchip NPU runtimes are listed',
          },
          {
            Item: 'Ports',
            'What the sources say': '9375 for the web interface and API, 1883 for MQTT',
          },
          {
            Item: 'Cloud models',
            'What the sources say': 'Optional: OpenAI, Anthropic, Google Gemini and others, with your own key',
          },
          {
            Item: 'Disk',
            'What the sources say': 'Not stated; the README says models and runtimes are downloaded on demand',
          },
        ],
        note: 'Memory needs grow with the model and context size you pick. PromptQuorum could not confirm the RAM figure beyond the product page.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the product page or the README; none has been tested.**',
        ],
        items: [
          '**Local AI chat and agents.** Plain-language control of devices, camera image analysis through a local vision model and scheduled agents, using llama.cpp, Ollama or cloud models.',
          '**Device onboarding.** A built-in MQTT broker, HTTP and webhook intake, Bluetooth provisioning for CamThink hardware and 130 ready device definitions.',
          '**Rules and automations.** A rule engine with a read-only explainer for rules that did not fire, plus data transforms.',
          '**Dashboards and alerts.** Drag-and-drop dashboards, share links and seven notification channels: Webhook, Email, Telegram, WeCom, DingTalk, Slack and Feishu.',
          '**Extensions.** 27 official extensions run as isolated processes, including bridges for Home Assistant, Modbus, BACnet, ONVIF, OPC UA and LoRaWAN.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The product page calls NeoMind fully offline capable, and the README promises zero cloud lock-in; local models run through the bundled runtime.** Data stays on the machine that runs the server unless you add a cloud model provider or a notification channel.',
          'Several features do reach out: the install script and the extension marketplace use raw.githubusercontent.com, runtimes and models are downloaded on demand, and each alert channel sends to its own service. The wiki says to keep self-registration closed and expose only ports 80 and 443.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. PromptQuorum has not inspected the code or the network traffic, and what a cloud provider or alert service keeps is governed by its own terms.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want one program for devices, dashboards and a local model** and are comfortable running a server.',
          '**Edge and IoT builders with cameras or sensors** who can place the server behind a firewall or reverse proxy.',
          '**Anyone who reads the exposure defaults first,** because the server listens on all network addresses and the first account becomes admin.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Offline use.** PromptQuorum did not test the app with the network off; the product page says it works offline.',
          '**Model benchmark scores.** The README publishes the maker\'s own evaluation results; PromptQuorum did not reproduce them.',
          '**Mac signing.** The README calls the Mac app signed, while the wiki says Gatekeeper may block the first launch.',
          '**Maturity.** The repository dates from February 2026 and the project is run by one company; no independent audit was found.',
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
            Platforms: 'Linux, web, iPhone, Android',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Voice assistant inside Home Assistant; local Whisper and Piper, optional cloud and Ollama agents',
          },
          {
            App: '[Frigate](/power-local-llm/frigate-review)',
            Platforms: 'Linux, Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted NVR with local object detection for IP cameras',
          },
          {
            App: '[Home Generative Agent](/power-local-llm/home-generative-agent-review)',
            Platforms: 'Home Assistant',
            'Price / license': 'Free / MIT',
            'Key difference': 'Agent inside Home Assistant that writes automations and analyses cameras; Ollama or cloud models',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Who becomes the admin?',
            a: 'The install wiki says the first user created on the first visit to the web interface automatically becomes the admin, and that self-registration is off by default. Create that account yourself before the server is reachable by others.',
          },
          {
            q: 'Which models does NeoMind run?',
            a: 'The README lists a bundled llama.cpp runtime with Spark and Qwen model families, Ollama servers, and cloud providers such as OpenAI, Anthropic and Google Gemini. Model choice and speed depend on your hardware.',
          },
          {
            q: 'Does it run on an Intel Mac or Windows on Arm?',
            a: 'The wiki says official packages cover Apple Silicon Macs, Windows x64 and Linux x64 or arm64, and that Intel Macs and Windows on Arm need a source build.',
          },
          {
            q: 'Does it need a camera or a CamThink device?',
            a: 'No. The README lists CamThink hardware as first-class but also supports standard MQTT, HTTP webhooks and bridged sensors, and describes a virtual device that needs no hardware.',
          },
          {
            q: 'What is the latest version of NeoMind?',
            a: 'The latest release on GitHub is [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4), published on 25 December 2026. Checked on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'NeoMind is a free, open-source platform that puts an MQTT broker, dashboards, rules and a local language model in one program, with an offline mode and a published deployment checklist. Against that, the server listens on all network addresses by default, the first account becomes admin, Intel Macs and Windows on Arm need a source build, the published benchmark scores are the maker\'s own and the project is under a year old. It suits builders who will put it behind a reverse proxy and create the admin account first; readers who already run Home Assistant can compare [Home Assistant Assist](/power-local-llm/home-assistant-assist-review) or [Frigate](/power-local-llm/frigate-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NeoMind product page](https://www.camthink.ai/product/neomind/) — features, platforms, default model and offline claim, checked 25 December 2026.',
          '[Install and setup wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — packages, first-run admin account, bind address and hardening advice.',
          '[NeoMind on GitHub](https://github.com/camthink-ai/NeoMind) — README, ecosystem, supported hardware and Apache License 2.0.',
          '[v1.5.4 release](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — release date and installer files.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Home Assistant Assist Review](/power-local-llm/home-assistant-assist-review) — a voice assistant inside Home Assistant.',
          '[Frigate Review](/power-local-llm/frigate-review) — a self-hosted NVR with local object detection.',
          '[Home Generative Agent Review](/power-local-llm/home-generative-agent-review) — an agent inside Home Assistant.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'NeoMind Review: Local AI for IoT Devices and What It Exposes',
      description: 'NeoMind review: a free, Apache-2.0 edge AI and IoT platform that runs a local language model next to an MQTT broker, dashboards and rules. What stays local, what the server exposes on your network and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/neomind-review',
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
        audienceType: 'People evaluating a local AI platform for IoT devices, cameras and automations',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'NeoMind',
        },
        {
          '@type': 'Thing',
          name: 'Edge AI',
        },
        {
          '@type': 'Thing',
          name: 'MQTT',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/neomind-review',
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
          name: 'NeoMind Review',
          item: 'https://www.promptquorum.com/power-local-llm/neomind-review',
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
    title: 'NeoMind-Rezension: Lokale KI für IoT-Geräte und was sie offenlegt',
    seoTitle: 'NeoMind: Lokale KI für IoT-Geräte und was sie offenlegt',
    intro: 'NeoMind ist eine kostenlose Edge-KI- und IoT-Plattform von CamThink unter Apache-2.0, die ein lokales Sprachmodell neben einem eingebauten MQTT-Broker, Dashboards und einer Regel-Engine ausführt, als Desktop-App oder als Server. Diese Rezension gibt die Produktseite, das Installations-Wiki, die GitHub-README und das Release v1.5.4 wieder, gelesen am 25. Dezember 2026; PromptQuorum hat NeoMind weder installiert noch getestet.',
    metaDescription: 'NeoMind führt ein lokales Modell mit MQTT-Broker und Dashboards für IoT-Geräte aus, doch der Server lauscht standardmäßig auf allen Netzwerkadressen.',
    twitterDescription: 'NeoMind führt ein lokales KI-Modell neben MQTT-Broker und Dashboards für IoT-Geräte aus, und der Server lauscht standardmäßig auf allen Netzwerkadressen. Was die Quellen sagen.',
    audience: 'Menschen, die wissen möchten, was NeoMind auf der eigenen Hardware ausführt, was der Server im Netzwerk offenlegt, was einen Cloud-Dienst braucht und welche Aussagen die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NeoMind Rezension',
    targetKeywords: [
      'neomind rezension',
      'neomind edge ki',
      'lokale ki iot plattform',
      'mqtt broker lokales llm',
      'neomind datenschutz',
      'neomind camthink',
      'edge ki agenten geräte',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind (Version 1.5.4, veröffentlicht am 25. Dezember 2026) ist eine kostenlose Edge-KI- und IoT-Plattform unter Apache-2.0, die ein lokales Modell neben einem eingebauten MQTT-Broker ausführt, und laut Installationsanleitung bindet der Server standardmäßig an alle Netzwerkadressen.** **Laut Hersteller funktioniert es mit dem mitgelieferten lokalen Modell offline, während Cloud-Modelle und die genannten Alarmkanäle optional sind und eine Internetverbindung brauchen.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert NeoMind ohne Internet?',
        answer: 'Laut Hersteller ja: Die Produktseite nennt es offlinefähig, und Desktop-App und Server bringen eine lokale Modell-Laufzeit mit, sodass weder ein Cloud-Konto noch Ollama nötig ist. Cloud-Modellanbieter und Benachrichtigungskanäle wie Slack oder Telegram sind optional und brauchen eine Verbindung.',
        bullets: [
          'Desktop-Apps für Macs mit Apple Silicon, Windows x64 und Linux; eine Server-Installation für Linux und macOS und ein Docker-Image.',
          'Kostenlos und quelloffen unter der Apache License 2.0.',
          'Eingebauter MQTT-Broker, Gerätetypen, Regeln, Dashboards und ein KI-Chat, der auf Geräte einwirken kann.',
          'Der Server bindet standardmäßig 0.0.0.0; das Wiki rät, nur die Ports 80 und 443 über einen Reverse-Proxy freizugeben.',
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
        label: 'Bevor Sie NeoMind installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist NeoMind?',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind ist eine kostenlose Plattform, die IoT-Geräte und Kameras mit einem lokalen Sprachmodell verbindet, mit Dashboards, Regeln und Alarmen in einem Programm.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die Desktop-App oder den Server, legen das erste Konto an, wählen ein lokales Modell und verbinden Geräte über MQTT oder HTTP; laut Hersteller braucht es keinen Cloud-Dienst.',
          },
        ],
        items: [
          'Pflege: Das Repository stammt vom 3. Februar 2026 und Release v1.5.4 erschien am 25. Dezember 2026; es gilt keine Warnung vor einem veralteten Projekt.',
          'Lizenz: Apache License 2.0 laut README; die Software lässt sich kostenlos selbst betreiben.',
          'Installer: Die README nennt die Mac-App signiert, das Installations-Wiki sagt dagegen, macOS Gatekeeper könne den ersten Start blockieren; Intel-Macs und Windows auf Arm brauchen einen Build aus dem Quellcode.',
          'Hersteller: CamThink Technology Co., Ltd., Xiamen, China, laut seiner Datenschutzerklärung.',
          'Grundlage: Produktseite, Installations-Wiki, README und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat NeoMind weder installiert noch ausgeführt oder getestet. Aussagen zu Offline-Betrieb, Tempo und Genauigkeit stammen vom Hersteller, und seine veröffentlichten Modellwerte wurden nicht nachgemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie NeoMind installieren',
        content: '**Der NeoMind-Server lauscht standardmäßig auf allen Netzwerkadressen; entscheiden Sie daher, wie er erreichbar sein soll, bevor Sie Geräte oder Kameras verbinden.**',
        items: [
          'Was ein kurzer Blick nicht zeigt: Das [Installations-Wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) sagt, der Server binde standardmäßig 0.0.0.0, das beim ersten Besuch angelegte erste Konto werde automatisch zum Admin, und die Selbstregistrierung sei standardmäßig aus.',
          'Bekannte Grenzen: Laut Wiki decken die offiziellen Pakete Macs mit Apple Silicon, Windows x64 und Linux x64 oder arm64 ab; Intel-Macs und Windows auf Arm brauchen einen Build aus dem Quellcode, und macOS Gatekeeper kann den ersten Start blockieren.',
          'Vorsicht: Das Wiki rät, den Server hinter einen nginx-Reverse-Proxy zu stellen und nur die Ports 80 und 443 freizugeben, die Ports 9375 und 1883 aber intern zu halten.',
          'Alternativen: [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review), [Frigate](/de/power-local-llm/frigate-review) oder [Home Generative Agent](/de/power-local-llm/home-generative-agent-review).',
          'Was diese Seite ergänzt: die Standardwerte zur Netzwerkfreigabe, die Plattformgrenzen und welche Teile einen Cloud-Dienst brauchen, an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat NeoMind nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'Was ist NeoMind?',
        content: [
          '**NeoMind ist eine in Rust geschriebene Edge-KI- und IoT-Plattform, die einen eingebauten MQTT-Broker, einen Zeitreihenspeicher, Laufzeiten für lokale Sprach- und Bildmodelle, eine Regel-Engine und Dashboards in einem Programm vereint.** Laut [Produktseite](https://www.camthink.ai/product/neomind/) können Sie in normaler Sprache mit Ihren Geräten sprechen und Agenten auf eigener Hardware ausführen.',
          'Es läuft als Tauri-Desktop-App, als Webserver oder als Docker-Container, und Erweiterungen ergänzen Brücken wie Home Assistant, Modbus, ONVIF und OPC UA. Der Code liegt unter [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        itemHeadings: true,
        content: [
          '**NeoMind wird über die GitHub-Release-Seite, ein einzeiliges Server-Skript oder ein Docker-Image installiert; die Desktop-Dateien stehen unten.**',
        ],
        columns: [
          'System',
          'Download',
        ],
        rows: [
          {
            System: 'Windows (x64)',
            Download: '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            System: 'Windows (MSI)',
            Download: '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            System: 'Mac, Apple Silicon',
            Download: '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            System: 'Linux (x64)',
            Download: '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            System: 'Linux (arm64)',
            Download: '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            System: 'Linux (deb, rpm)',
            Download: '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) und [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            System: 'Docker',
            Download: 'docker run camthink/neomind (Befehl aus der README)',
          },
          {
            System: 'Website',
            Download: '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            System: 'Installationsanleitung',
            Download: '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            System: 'Quellcode',
            Download: '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            System: 'Preis und Lizenz',
            Download: 'Kostenlos; Apache License 2.0',
          },
        ],
        note: 'Geprüfte Version: v1.5.4, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht. Die README nennt außerdem eine einzeilige Server-Installation, die ein Skript von raw.githubusercontent.com lädt; lesen Sie ein Skript, bevor Sie es in eine Shell leiten.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Das brauchen Sie',
        content: [
          '**NeoMind braucht einen Desktop- oder Server-Rechner, und laut Produktseite läuft das lokale Standardmodell mit etwa 3 GB RAM ohne GPU.**',
        ],
        columns: [
          'Posten',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Posten: 'Betriebssystem',
            'Was die Quellen sagen': 'macOS mit Apple Silicon, Windows x64, Linux x64 oder arm64; andere Plattformen brauchen einen Build aus dem Quellcode',
          },
          {
            Posten: 'Lokales Standardmodell',
            'Was die Quellen sagen': 'Etwa 3 GB RAM, keine GPU und kein Ollama nötig, laut Produktseite',
          },
          {
            Posten: 'Beschleuniger',
            'Was die Quellen sagen': 'Genannt werden Apple Metal, NVIDIA CUDA, Jetson Orin, Vulkan und Rockchip-NPU-Laufzeiten',
          },
          {
            Posten: 'Ports',
            'Was die Quellen sagen': '9375 für Weboberfläche und API, 1883 für MQTT',
          },
          {
            Posten: 'Cloud-Modelle',
            'Was die Quellen sagen': 'Optional: OpenAI, Anthropic, Google Gemini und weitere, mit eigenem Schlüssel',
          },
          {
            Posten: 'Speicherplatz',
            'Was die Quellen sagen': 'Nicht angegeben; laut README werden Modelle und Laufzeiten bei Bedarf geladen',
          },
        ],
        note: 'Der Speicherbedarf wächst mit dem gewählten Modell und der Kontextgröße. PromptQuorum konnte die RAM-Angabe über die Produktseite hinaus nicht bestätigen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der Produktseite oder aus der README; keiner wurde getestet.**',
        ],
        items: [
          '**Lokaler KI-Chat und Agenten.** Steuerung von Geräten in normaler Sprache, Analyse von Kamerabildern mit einem lokalen Bildmodell und zeitgesteuerte Agenten, mit llama.cpp, Ollama oder Cloud-Modellen.',
          '**Geräte-Anbindung.** Ein eingebauter MQTT-Broker, HTTP- und Webhook-Eingang, Bluetooth-Einrichtung für CamThink-Hardware und 130 fertige Gerätedefinitionen.',
          '**Regeln und Automatisierungen.** Eine Regel-Engine mit schreibgeschütztem Erklärer für Regeln, die nicht ausgelöst haben, sowie Datentransformationen.',
          '**Dashboards und Alarme.** Dashboards per Drag-and-drop, Freigabelinks und sieben Benachrichtigungskanäle: Webhook, E-Mail, Telegram, WeCom, DingTalk, Slack und Feishu.',
          '**Erweiterungen.** 27 offizielle Erweiterungen laufen als isolierte Prozesse, darunter Brücken für Home Assistant, Modbus, BACnet, ONVIF, OPC UA und LoRaWAN.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Die Produktseite nennt NeoMind vollständig offlinefähig, und die README verspricht null Cloud-Abhängigkeit; lokale Modelle laufen über die mitgelieferte Laufzeit.** Daten bleiben auf dem Rechner des Servers, solange Sie keinen Cloud-Modellanbieter oder Benachrichtigungskanal hinzufügen.',
          'Einige Funktionen greifen nach außen: Das Installationsskript und der Erweiterungs-Marktplatz nutzen raw.githubusercontent.com, Laufzeiten und Modelle werden bei Bedarf geladen, und jeder Alarmkanal sendet an seinen eigenen Dienst. Das Wiki rät, die Selbstregistrierung geschlossen zu halten und nur die Ports 80 und 443 freizugeben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers. PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft, und was ein Cloud-Anbieter oder Alarmdienst speichert, richtet sich nach dessen eigenen Bedingungen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die ein Programm für Geräte, Dashboards und ein lokales Modell wollen** und einen Server betreiben können.',
          '**Edge- und IoT-Entwickler mit Kameras oder Sensoren,** die den Server hinter eine Firewall oder einen Reverse-Proxy stellen können.',
          '**Alle, die zuerst die Standardwerte zur Erreichbarkeit lesen,** denn der Server lauscht auf allen Netzwerkadressen und das erste Konto wird Admin.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Offline-Betrieb.** PromptQuorum hat die App nicht ohne Netzwerk getestet; laut Produktseite funktioniert sie offline.',
          '**Modell-Benchmarkwerte.** Die README veröffentlicht eigene Auswertungen des Herstellers; PromptQuorum hat sie nicht nachgemessen.',
          '**Mac-Signierung.** Die README nennt die Mac-App signiert, das Wiki sagt dagegen, Gatekeeper könne den ersten Start blockieren.',
          '**Reife.** Das Repository stammt vom Februar 2026 und das Projekt wird von einem Unternehmen betrieben; ein unabhängiges Audit wurde nicht gefunden.',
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)',
            Plattformen: 'Linux, Web, iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            Hauptunterschied: 'Sprachassistent in Home Assistant; lokales Whisper und Piper, optional Cloud- und Ollama-Agenten',
          },
          {
            App: '[Frigate](/de/power-local-llm/frigate-review)',
            Plattformen: 'Linux, Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Selbst gehosteter NVR mit lokaler Objekterkennung für IP-Kameras',
          },
          {
            App: '[Home Generative Agent](/de/power-local-llm/home-generative-agent-review)',
            Plattformen: 'Home Assistant',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Agent in Home Assistant, der Automatisierungen schreibt und Kameras analysiert; Ollama oder Cloud-Modelle',
          },
        ],
        note: 'Wettbewerberdaten ändern sich häufig; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wer wird Admin?',
            a: 'Das Installations-Wiki sagt, der erste beim ersten Besuch der Weboberfläche angelegte Nutzer werde automatisch Admin, und die Selbstregistrierung sei standardmäßig aus. Legen Sie dieses Konto selbst an, bevor der Server für andere erreichbar ist.',
          },
          {
            q: 'Welche Modelle führt NeoMind aus?',
            a: 'Die README nennt eine mitgelieferte llama.cpp-Laufzeit mit Modellfamilien wie Spark und Qwen, Ollama-Server und Cloud-Anbieter wie OpenAI, Anthropic und Google Gemini. Modellwahl und Tempo hängen von Ihrer Hardware ab.',
          },
          {
            q: 'Läuft es auf einem Intel-Mac oder Windows auf Arm?',
            a: 'Laut Wiki decken die offiziellen Pakete Macs mit Apple Silicon, Windows x64 und Linux x64 oder arm64 ab; Intel-Macs und Windows auf Arm brauchen einen Build aus dem Quellcode.',
          },
          {
            q: 'Braucht es eine Kamera oder ein CamThink-Gerät?',
            a: 'Nein. Die README nennt CamThink-Hardware erstklassig, unterstützt aber auch Standard-MQTT, HTTP-Webhooks und angebundene Sensoren und beschreibt ein virtuelles Gerät ohne Hardware.',
          },
          {
            q: 'Was ist die neueste Version von NeoMind?',
            a: 'Das neueste Release auf GitHub ist [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4), veröffentlicht am 25. Dezember 2026. Geprüft am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'NeoMind ist eine kostenlose, quelloffene Plattform, die MQTT-Broker, Dashboards, Regeln und ein lokales Sprachmodell in einem Programm vereint, mit Offline-Modus und veröffentlichter Checkliste für den Betrieb. Dagegen lauscht der Server standardmäßig auf allen Netzwerkadressen, das erste Konto wird Admin, Intel-Macs und Windows auf Arm brauchen einen Build aus dem Quellcode, die veröffentlichten Benchmarkwerte stammen vom Hersteller und das Projekt ist noch kein Jahr alt. Es eignet sich für Entwickler, die es hinter einen Reverse-Proxy stellen und zuerst das Admin-Konto anlegen; wer bereits Home Assistant betreibt, kann [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review) oder [Frigate](/de/power-local-llm/frigate-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[NeoMind-Produktseite](https://www.camthink.ai/product/neomind/) — Funktionen, Plattformen, Standardmodell und Offline-Aussage, geprüft am 25. Dezember 2026.',
          '[Installations-Wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — Pakete, erstes Admin-Konto, Bind-Adresse und Härtungshinweise.',
          '[NeoMind auf GitHub](https://github.com/camthink-ai/NeoMind) — README, Ökosystem, unterstützte Hardware und Apache License 2.0.',
          '[Release v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — Veröffentlichungsdatum und Installer-Dateien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Home-Assistant-Assist-Rezension](/de/power-local-llm/home-assistant-assist-review) — ein Sprachassistent in Home Assistant.',
          '[Frigate-Rezension](/de/power-local-llm/frigate-review) — ein selbst gehosteter NVR mit lokaler Objekterkennung.',
          '[Home-Generative-Agent-Rezension](/de/power-local-llm/home-generative-agent-review) — ein Agent in Home Assistant.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Avis sur NeoMind : IA locale pour objets connectés et ce qu’elle expose',
    seoTitle: 'NeoMind : IA locale pour objets connectés et exposition',
    intro: 'NeoMind est une plateforme gratuite d’IA en périphérie et d’IoT de CamThink, sous Apache-2.0, qui exécute un modèle de langage local à côté d’un courtier MQTT intégré, de tableaux de bord et d’un moteur de règles, en application de bureau ou en serveur. Cet avis reprend la page produit, le wiki d’installation, le README GitHub et la version v1.5.4, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé NeoMind.',
    metaDescription: 'NeoMind exécute un modèle local avec courtier MQTT et tableaux de bord pour objets connectés, mais son serveur écoute sur toutes les adresses réseau.',
    twitterDescription: 'NeoMind exécute un modèle d’IA local avec un courtier MQTT et des tableaux de bord pour objets connectés, et son serveur écoute par défaut sur toutes les adresses réseau.',
    audience: 'Les personnes qui veulent savoir ce que NeoMind exécute sur leur matériel, ce que son serveur expose sur le réseau, ce qui exige un service cloud et ce que les sources laissent non confirmé.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis NeoMind',
    targetKeywords: [
      'avis neomind',
      'neomind ia en périphérie',
      'plateforme iot ia locale',
      'courtier mqtt llm local',
      'neomind confidentialité',
      'neomind camthink',
      'agents ia périphérie objets connectés',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind (version 1.5.4, publiée le 25 décembre 2026) est une plateforme gratuite d’IA en périphérie et d’IoT sous Apache-2.0, qui exécute un modèle local à côté d’un courtier MQTT intégré, et son guide d’installation indique que le serveur écoute par défaut sur toutes les adresses réseau.** **Selon l’éditeur, elle fonctionne hors ligne avec le modèle local fourni, tandis que les modèles cloud et les canaux d’alerte listés sont facultatifs et exigent une connexion internet.**',
    quickAnswerTop: {
      fr: {
        question: 'NeoMind fonctionne-t-il sans internet ?',
        answer: 'Selon l’éditeur, oui : la page produit le dit capable de fonctionner hors ligne, et l’application de bureau comme le serveur embarquent un moteur de modèle local, si bien qu’aucun compte cloud ni Ollama n’est requis. Les fournisseurs de modèles cloud et les canaux de notification comme Slack ou Telegram sont facultatifs et exigent une connexion.',
        bullets: [
          'Applications de bureau pour Mac Apple Silicon, Windows x64 et Linux ; installation serveur pour Linux et macOS et image Docker.',
          'Gratuit et open source sous licence Apache 2.0.',
          'Courtier MQTT intégré, types d’appareils, règles, tableaux de bord et chat IA capable d’agir sur les appareils.',
          'Le serveur écoute sur 0.0.0.0 par défaut ; le wiki conseille de n’exposer que les ports 80 et 443 derrière un reverse proxy.',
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
        label: 'Avant d’installer NeoMind',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que NeoMind ?',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind est une plateforme gratuite qui relie objets connectés et caméras à un modèle de langage local, avec tableaux de bord, règles et alertes dans un seul programme.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’application de bureau ou le serveur, créez le premier compte, choisissez un modèle local et connectez des appareils en MQTT ou HTTP ; selon l’éditeur, aucun service cloud n’est nécessaire.',
          },
        ],
        items: [
          'Maintenance : le dépôt date du 3 février 2026 et la version v1.5.4 a été publiée le 25 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.',
          'Licence : Apache 2.0 selon le README ; le logiciel peut être auto-hébergé gratuitement.',
          'Installateurs : le README qualifie l’application Mac de signée, tandis que le wiki d’installation indique que Gatekeeper de macOS peut bloquer le premier lancement ; les Mac Intel et Windows sur Arm demandent une compilation depuis les sources.',
          'Éditeur : CamThink Technology Co., Ltd., Xiamen, Chine, selon sa politique de confidentialité.',
          'Base : la page produit, le wiki d’installation, le README et la page de version, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni lancé, ni testé NeoMind. Les affirmations sur le mode hors ligne, la vitesse et la précision ci-dessous sont celles de l’éditeur, et ses scores de modèles publiés n’ont pas été reproduits.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer NeoMind',
        content: '**Le serveur NeoMind écoute par défaut sur toutes les adresses réseau ; décidez donc comment il doit être joignable avant de connecter appareils ou caméras.**',
        items: [
          'Ce qu’un coup d’œil rapide ne montre pas : le [wiki d’installation](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) indique que le serveur écoute sur 0.0.0.0 par défaut, que le premier compte créé lors de la première visite devient automatiquement administrateur et que l’inscription libre est désactivée par défaut.',
          'Limites connues : selon le wiki, les paquets officiels couvrent les Mac Apple Silicon, Windows x64 et Linux x64 ou arm64 ; les Mac Intel et Windows sur Arm demandent une compilation depuis les sources, et Gatekeeper de macOS peut bloquer le premier lancement.',
          'Prudence : le wiki conseille de placer le serveur derrière un reverse proxy nginx et de n’exposer que les ports 80 et 443, en gardant les ports 9375 et 1883 en interne.',
          'Alternatives : [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review), [Frigate](/fr/power-local-llm/frigate-review) ou [Home Generative Agent](/fr/power-local-llm/home-generative-agent-review).',
          'Ce que cette page apporte : les réglages d’exposition réseau par défaut, les limites par plateforme et les parties qui exigent un service cloud, au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé NeoMind.',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'Qu’est-ce que NeoMind ?',
        content: [
          '**NeoMind est une plateforme d’IA en périphérie et d’IoT écrite en Rust, qui réunit dans un seul programme un courtier MQTT intégré, une base de séries temporelles, des moteurs de modèles locaux de langage et de vision, un moteur de règles et des tableaux de bord.** Selon la [page produit](https://www.camthink.ai/product/neomind/), vous pouvez parler à vos appareils en langage courant et exécuter des agents sur votre propre matériel.',
          'Elle fonctionne en application de bureau Tauri, en serveur web ou en conteneur Docker, et des extensions ajoutent des passerelles comme Home Assistant, Modbus, ONVIF et OPC UA. Le code se trouve sur [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        itemHeadings: true,
        content: [
          '**NeoMind s’installe depuis la page de versions GitHub, un script serveur d’une ligne ou une image Docker ; les fichiers de bureau sont listés ci-dessous.**',
        ],
        columns: [
          'Système',
          'Téléchargement',
        ],
        rows: [
          {
            'Système': 'Windows (x64)',
            'Téléchargement': '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            'Système': 'Windows (MSI)',
            'Téléchargement': '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            'Système': 'Mac, Apple Silicon',
            'Téléchargement': '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            'Système': 'Linux (x64)',
            'Téléchargement': '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            'Système': 'Linux (arm64)',
            'Téléchargement': '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            'Système': 'Linux (deb, rpm)',
            'Téléchargement': '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) et [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            'Système': 'Docker',
            'Téléchargement': 'docker run camthink/neomind (commande du README)',
          },
          {
            'Système': 'Site web',
            'Téléchargement': '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            'Système': 'Guide d’installation',
            'Téléchargement': '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            'Système': 'Code source',
            'Téléchargement': '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            'Système': 'Prix et licence',
            'Téléchargement': 'Gratuit ; licence Apache 2.0',
          },
        ],
        note: 'Version examinée : v1.5.4, publiée le 25 décembre 2026 selon la page de versions GitHub. Le README cite aussi une installation serveur en une ligne qui télécharge un script depuis raw.githubusercontent.com ; lisez un script avant de le passer à un shell.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Ce qu’il vous faut',
        content: [
          '**NeoMind demande un ordinateur de bureau ou un serveur, et selon la page produit le modèle local par défaut tient dans environ 3 Go de RAM sans GPU.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'macOS avec Apple Silicon, Windows x64, Linux x64 ou arm64 ; les autres plateformes demandent une compilation depuis les sources',
          },
          {
            'Élément': 'Modèle local par défaut',
            'Ce que disent les sources': 'Environ 3 Go de RAM, ni GPU ni Ollama requis, selon la page produit',
          },
          {
            'Élément': 'Accélérateurs',
            'Ce que disent les sources': 'Apple Metal, NVIDIA CUDA, Jetson Orin, Vulkan et moteurs NPU Rockchip sont cités',
          },
          {
            'Élément': 'Ports',
            'Ce que disent les sources': '9375 pour l’interface web et l’API, 1883 pour MQTT',
          },
          {
            'Élément': 'Modèles cloud',
            'Ce que disent les sources': 'Facultatifs : OpenAI, Anthropic, Google Gemini et d’autres, avec votre propre clé',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'Non précisé ; selon le README, modèles et moteurs sont téléchargés à la demande',
          },
        ],
        note: 'Les besoins en mémoire augmentent avec le modèle et la taille de contexte choisis. PromptQuorum n’a pas pu confirmer le chiffre de RAM au-delà de la page produit.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient de la page produit ou du README ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat IA local et agents.** Pilotage des appareils en langage courant, analyse d’images de caméra par un modèle de vision local et agents planifiés, avec llama.cpp, Ollama ou des modèles cloud.',
          '**Intégration des appareils.** Un courtier MQTT intégré, une entrée HTTP et webhook, une configuration Bluetooth pour le matériel CamThink et 130 définitions d’appareils prêtes à l’emploi.',
          '**Règles et automatisations.** Un moteur de règles avec un explicateur en lecture seule pour les règles qui ne se sont pas déclenchées, ainsi que des transformations de données.',
          '**Tableaux de bord et alertes.** Tableaux de bord par glisser-déposer, liens de partage et sept canaux de notification : Webhook, e-mail, Telegram, WeCom, DingTalk, Slack et Feishu.',
          '**Extensions.** 27 extensions officielles tournent en processus isolés, dont des passerelles pour Home Assistant, Modbus, BACnet, ONVIF, OPC UA et LoRaWAN.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**La page produit dit NeoMind capable de fonctionner entièrement hors ligne, et le README promet zéro dépendance au cloud ; les modèles locaux tournent via le moteur fourni.** Les données restent sur la machine qui héberge le serveur, sauf si vous ajoutez un fournisseur de modèle cloud ou un canal de notification.',
          'Plusieurs fonctions sortent bien du réseau local : le script d’installation et la place de marché d’extensions utilisent raw.githubusercontent.com, les moteurs et modèles sont téléchargés à la demande et chaque canal d’alerte envoie vers son propre service. Le wiki conseille de garder l’inscription libre fermée et de n’exposer que les ports 80 et 443.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code ni le trafic réseau, et ce que conserve un fournisseur cloud ou un service d’alerte relève de ses propres conditions.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui veulent un seul programme pour appareils, tableaux de bord et modèle local** et savent exploiter un serveur.',
          '**Les concepteurs d’IoT et d’informatique en périphérie avec caméras ou capteurs,** capables de placer le serveur derrière un pare-feu ou un reverse proxy.',
          '**Toute personne qui lit d’abord les réglages d’exposition par défaut,** car le serveur écoute sur toutes les adresses réseau et le premier compte devient administrateur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Usage hors ligne.** PromptQuorum n’a pas testé l’application sans réseau ; la page produit dit qu’elle fonctionne hors ligne.',
          '**Scores de benchmark des modèles.** Le README publie les résultats d’évaluation de l’éditeur ; PromptQuorum ne les a pas reproduits.',
          '**Signature Mac.** Le README qualifie l’application Mac de signée, tandis que le wiki dit que Gatekeeper peut bloquer le premier lancement.',
          '**Maturité.** Le dépôt date de février 2026 et le projet est mené par une seule entreprise ; aucun audit indépendant n’a été trouvé.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)',
            Plateformes: 'Linux, web, iPhone, Android',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Assistant vocal intégré à Home Assistant ; Whisper et Piper locaux, agents cloud et Ollama facultatifs',
          },
          {
            Application: '[Frigate](/fr/power-local-llm/frigate-review)',
            Plateformes: 'Linux, Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'NVR auto-hébergé avec détection d’objets locale pour caméras IP',
          },
          {
            Application: '[Home Generative Agent](/fr/power-local-llm/home-generative-agent-review)',
            Plateformes: 'Home Assistant',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Agent dans Home Assistant qui écrit des automatisations et analyse les caméras ; Ollama ou modèles cloud',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes de chaque application sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qui devient administrateur ?',
            a: 'Le wiki d’installation indique que le premier utilisateur créé lors de la première visite de l’interface web devient automatiquement administrateur, et que l’inscription libre est désactivée par défaut. Créez ce compte vous-même avant que le serveur soit joignable par d’autres.',
          },
          {
            q: 'Quels modèles NeoMind exécute-t-il ?',
            a: 'Le README cite un moteur llama.cpp fourni avec des familles de modèles comme Spark et Qwen, des serveurs Ollama et des fournisseurs cloud comme OpenAI, Anthropic et Google Gemini. Le choix et la vitesse dépendent de votre matériel.',
          },
          {
            q: 'Fonctionne-t-il sur un Mac Intel ou Windows sur Arm ?',
            a: 'Selon le wiki, les paquets officiels couvrent les Mac Apple Silicon, Windows x64 et Linux x64 ou arm64 ; les Mac Intel et Windows sur Arm demandent une compilation depuis les sources.',
          },
          {
            q: 'Faut-il une caméra ou un appareil CamThink ?',
            a: 'Non. Le README cite le matériel CamThink comme prioritaire, mais prend aussi en charge MQTT standard, les webhooks HTTP et des capteurs reliés par passerelle, et décrit un appareil virtuel sans matériel.',
          },
          {
            q: 'Quelle est la dernière version de NeoMind ?',
            a: 'La dernière version sur GitHub est la [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4), publiée le 25 décembre 2026. Vérifié le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'NeoMind est une plateforme gratuite et open source qui réunit courtier MQTT, tableaux de bord, règles et modèle de langage local dans un programme, avec un mode hors ligne et une liste de contrôle de déploiement publiée. En revanche, le serveur écoute par défaut sur toutes les adresses réseau, le premier compte devient administrateur, les Mac Intel et Windows sur Arm exigent une compilation depuis les sources, les scores de benchmark publiés sont ceux de l’éditeur et le projet a moins d’un an. Il convient à ceux qui le placeront derrière un reverse proxy et créeront d’abord le compte administrateur ; qui utilise déjà Home Assistant peut comparer [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) ou [Frigate](/fr/power-local-llm/frigate-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit NeoMind](https://www.camthink.ai/product/neomind/) — fonctions, plateformes, modèle par défaut et affirmation hors ligne, vérifiés le 25 décembre 2026.',
          '[Wiki d’installation](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — paquets, premier compte administrateur, adresse d’écoute et conseils de sécurisation.',
          '[NeoMind sur GitHub](https://github.com/camthink-ai/NeoMind) — README, écosystème, matériel pris en charge et licence Apache 2.0.',
          '[Version v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — date de publication et fichiers d’installation.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) — un assistant vocal intégré à Home Assistant.',
          '[Avis Frigate](/fr/power-local-llm/frigate-review) — un NVR auto-hébergé avec détection d’objets locale.',
          '[Avis Home Generative Agent](/fr/power-local-llm/home-generative-agent-review) — un agent dans Home Assistant.',
          '[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Reseña de NeoMind: IA local para dispositivos IoT y lo que expone',
    seoTitle: 'NeoMind: IA local para dispositivos IoT y lo que expone',
    intro: 'NeoMind es una plataforma gratuita de IA en el borde e IoT de CamThink, con licencia Apache-2.0, que ejecuta un modelo de lenguaje local junto a un bróker MQTT integrado, paneles y un motor de reglas, como aplicación de escritorio o como servidor. Esta reseña recoge la página del producto, la wiki de instalación, el README de GitHub y la versión v1.5.4, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado NeoMind.',
    metaDescription: 'NeoMind ejecuta un modelo local con bróker MQTT y paneles para dispositivos IoT, pero su servidor escucha en todas las direcciones de red por defecto.',
    twitterDescription: 'NeoMind ejecuta un modelo de IA local junto a un bróker MQTT y paneles para dispositivos IoT, y su servidor escucha por defecto en todas las direcciones de red.',
    audience: 'Personas que quieren saber qué ejecuta NeoMind en su propio hardware, qué expone su servidor en la red, qué necesita un servicio en la nube y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de NeoMind',
    targetKeywords: [
      'reseña neomind',
      'neomind ia en el borde',
      'plataforma iot ia local',
      'bróker mqtt llm local',
      'neomind privacidad',
      'neomind camthink',
      'agentes ia en el borde dispositivos',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind (versión 1.5.4, publicada el 25 de diciembre de 2026) es una plataforma gratuita de IA en el borde e IoT con licencia Apache-2.0 que ejecuta un modelo local junto a un bróker MQTT integrado, y su guía de instalación dice que el servidor escucha por defecto en todas las direcciones de red.** **Según el fabricante, funciona sin conexión con el modelo local incluido, mientras que los modelos en la nube y los canales de alerta que enumera son opcionales y necesitan internet.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona NeoMind sin internet?',
        answer: 'Según el fabricante, sí: la página del producto lo describe como capaz de funcionar sin conexión, y la aplicación de escritorio y el servidor incluyen un motor de modelo local, por lo que no hace falta ninguna cuenta en la nube ni Ollama. Los proveedores de modelos en la nube y los canales de notificación como Slack o Telegram son opcionales y necesitan conexión.',
        bullets: [
          'Aplicaciones de escritorio para Mac con Apple Silicon, Windows x64 y Linux; instalación de servidor para Linux y macOS e imagen de Docker.',
          'Gratuito y de código abierto bajo la licencia Apache 2.0.',
          'Bróker MQTT integrado, tipos de dispositivo, reglas, paneles y un chat de IA que puede actuar sobre los dispositivos.',
          'El servidor escucha en 0.0.0.0 por defecto; la wiki aconseja exponer solo los puertos 80 y 443 detrás de un proxy inverso.',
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
        label: 'Antes de instalar NeoMind',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es NeoMind?',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind es una plataforma gratuita que conecta dispositivos IoT y cámaras con un modelo de lenguaje local, con paneles, reglas y alertas en un solo programa.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la aplicación de escritorio o el servidor, creas la primera cuenta, eliges un modelo local y conectas dispositivos por MQTT o HTTP; según el fabricante, no necesita ningún servicio en la nube.',
          },
        ],
        items: [
          'Mantenimiento: el repositorio es del 3 de febrero de 2026 y la versión v1.5.4 se publicó el 25 de diciembre de 2026, por lo que no se aplica ninguna advertencia de proyecto abandonado.',
          'Licencia: Apache 2.0 según el README; el software se puede autoalojar gratis.',
          'Instaladores: el README llama firmada a la app de Mac, mientras que la wiki de instalación dice que Gatekeeper de macOS puede bloquear el primer arranque; los Mac Intel y Windows en Arm requieren compilar desde el código fuente.',
          'Fabricante: CamThink Technology Co., Ltd., Xiamen, China, según su política de privacidad.',
          'Base: la página del producto, la wiki de instalación, el README y la página de la versión, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni probado NeoMind. Las afirmaciones sobre el modo sin conexión, la velocidad y la precisión de abajo son del propio fabricante, y sus puntuaciones de modelos publicadas no se han reproducido.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar NeoMind',
        content: '**El servidor de NeoMind escucha por defecto en todas las direcciones de red, así que decide cómo será accesible antes de conectar dispositivos o cámaras.**',
        items: [
          'Lo que una ojeada rápida no muestra: la [wiki de instalación](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) dice que el servidor escucha en 0.0.0.0 por defecto, que la primera cuenta creada en la primera visita pasa a ser administradora automáticamente y que el registro libre está desactivado por defecto.',
          'Límites conocidos: según la wiki, los paquetes oficiales cubren Mac con Apple Silicon, Windows x64 y Linux x64 o arm64; los Mac Intel y Windows en Arm requieren compilar desde el código fuente, y Gatekeeper de macOS puede bloquear el primer arranque.',
          'Precaución: la wiki aconseja poner el servidor detrás de un proxy inverso nginx y exponer solo los puertos 80 y 443, manteniendo internos el 9375 y el 1883.',
          'Alternativas: [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review), [Frigate](/es/power-local-llm/frigate-review) o [Home Generative Agent](/es/power-local-llm/home-generative-agent-review).',
          'Lo que añade esta página: los valores predeterminados de exposición en red, los límites por plataforma y qué partes necesitan un servicio en la nube, en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado NeoMind.',
      },
      overview: {
        id: 'what-is-neomind',
        title: '¿Qué es NeoMind?',
        content: [
          '**NeoMind es una plataforma de IA en el borde e IoT escrita en Rust que reúne en un solo programa un bróker MQTT integrado, un almacén de series temporales, motores de modelos locales de lenguaje y visión, un motor de reglas y paneles.** Según la [página del producto](https://www.camthink.ai/product/neomind/), puedes hablar con tus dispositivos en lenguaje natural y ejecutar agentes en tu propio hardware.',
          'Funciona como aplicación de escritorio Tauri, servidor web o contenedor Docker, y las extensiones añaden puentes como Home Assistant, Modbus, ONVIF y OPC UA. El código está en [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        itemHeadings: true,
        content: [
          '**NeoMind se instala desde la página de versiones de GitHub, un script de servidor de una línea o una imagen de Docker; los archivos de escritorio aparecen abajo.**',
        ],
        columns: [
          'Sistema',
          'Descarga',
        ],
        rows: [
          {
            Sistema: 'Windows (x64)',
            Descarga: '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            Sistema: 'Windows (MSI)',
            Descarga: '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            Sistema: 'Mac, Apple Silicon',
            Descarga: '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            Sistema: 'Linux (x64)',
            Descarga: '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            Sistema: 'Linux (arm64)',
            Descarga: '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            Sistema: 'Linux (deb, rpm)',
            Descarga: '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) y [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            Sistema: 'Docker',
            Descarga: 'docker run camthink/neomind (comando del README)',
          },
          {
            Sistema: 'Sitio web',
            Descarga: '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            Sistema: 'Guía de instalación',
            Descarga: '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            Sistema: 'Código fuente',
            Descarga: '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            Sistema: 'Precio y licencia',
            Descarga: 'Gratis; licencia Apache 2.0',
          },
        ],
        note: 'Versión revisada: v1.5.4, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub. El README también cita una instalación de servidor de una línea que descarga un script de raw.githubusercontent.com; lee un script antes de pasarlo a un shell.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Qué necesitas',
        content: [
          '**NeoMind necesita un equipo de escritorio o un servidor, y según la página del producto el modelo local predeterminado funciona con unos 3 GB de RAM sin GPU.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'macOS con Apple Silicon, Windows x64, Linux x64 o arm64; otras plataformas requieren compilar desde el código fuente',
          },
          {
            Elemento: 'Modelo local predeterminado',
            'Lo que dicen las fuentes': 'Unos 3 GB de RAM, sin GPU ni Ollama, según la página del producto',
          },
          {
            Elemento: 'Aceleradores',
            'Lo que dicen las fuentes': 'Se citan Apple Metal, NVIDIA CUDA, Jetson Orin, Vulkan y motores para NPU de Rockchip',
          },
          {
            Elemento: 'Puertos',
            'Lo que dicen las fuentes': '9375 para la interfaz web y la API, 1883 para MQTT',
          },
          {
            Elemento: 'Modelos en la nube',
            'Lo que dicen las fuentes': 'Opcionales: OpenAI, Anthropic, Google Gemini y otros, con tu propia clave',
          },
          {
            Elemento: 'Disco',
            'Lo que dicen las fuentes': 'No indicado; según el README, los modelos y motores se descargan bajo demanda',
          },
        ],
        note: 'Las necesidades de memoria crecen con el modelo y el tamaño de contexto que elijas. PromptQuorum no pudo confirmar la cifra de RAM más allá de la página del producto.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede de la página del producto o del README; ninguno se ha probado.**',
        ],
        items: [
          '**Chat de IA local y agentes.** Control de dispositivos en lenguaje natural, análisis de imágenes de cámara con un modelo de visión local y agentes programados, con llama.cpp, Ollama o modelos en la nube.',
          '**Incorporación de dispositivos.** Un bróker MQTT integrado, entrada HTTP y webhook, aprovisionamiento por Bluetooth para hardware de CamThink y 130 definiciones de dispositivo listas.',
          '**Reglas y automatizaciones.** Un motor de reglas con un explicador de solo lectura para las reglas que no se activaron, además de transformaciones de datos.',
          '**Paneles y alertas.** Paneles de arrastrar y soltar, enlaces para compartir y siete canales de notificación: Webhook, correo, Telegram, WeCom, DingTalk, Slack y Feishu.',
          '**Extensiones.** 27 extensiones oficiales se ejecutan como procesos aislados, con puentes para Home Assistant, Modbus, BACnet, ONVIF, OPC UA y LoRaWAN.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**La página del producto dice que NeoMind puede funcionar totalmente sin conexión, y el README promete cero dependencia de la nube; los modelos locales se ejecutan con el motor incluido.** Los datos permanecen en la máquina que ejecuta el servidor salvo que añadas un proveedor de modelos en la nube o un canal de notificación.',
          'Varias funciones sí salen a internet: el script de instalación y el mercado de extensiones usan raw.githubusercontent.com, los motores y modelos se descargan bajo demanda y cada canal de alertas envía a su propio servicio. La wiki aconseja mantener cerrado el registro libre y exponer solo los puertos 80 y 443.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante. PromptQuorum no ha inspeccionado ni el código ni el tráfico de red, y lo que conserve un proveedor en la nube o un servicio de alertas depende de sus propios términos.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren un solo programa para dispositivos, paneles y un modelo local** y saben manejar un servidor.',
          '**Creadores de IoT y de sistemas en el borde con cámaras o sensores** que pueden poner el servidor detrás de un cortafuegos o un proxy inverso.',
          '**Quienes leen primero los valores de exposición por defecto,** porque el servidor escucha en todas las direcciones de red y la primera cuenta pasa a ser administradora.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Uso sin conexión.** PromptQuorum no probó la app sin red; la página del producto dice que funciona sin conexión.',
          '**Puntuaciones de modelos.** El README publica resultados de evaluación del propio fabricante; PromptQuorum no los reprodujo.',
          '**Firma en Mac.** El README llama firmada a la app de Mac, mientras que la wiki dice que Gatekeeper puede bloquear el primer arranque.',
          '**Madurez.** El repositorio es de febrero de 2026 y el proyecto lo lleva una sola empresa; no se encontró ninguna auditoría independiente.',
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
            Plataformas: 'Linux, web, iPhone, Android',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Asistente de voz dentro de Home Assistant; Whisper y Piper locales, agentes en la nube y Ollama opcionales',
          },
          {
            App: '[Frigate](/es/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'NVR autoalojado con detección de objetos local para cámaras IP',
          },
          {
            App: '[Home Generative Agent](/es/power-local-llm/home-generative-agent-review)',
            Plataformas: 'Home Assistant',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Agente dentro de Home Assistant que escribe automatizaciones y analiza cámaras; Ollama o modelos en la nube',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Quién pasa a ser administrador?',
            a: 'La wiki de instalación dice que el primer usuario creado en la primera visita a la interfaz web pasa a ser administrador automáticamente, y que el registro libre está desactivado por defecto. Crea tú esa cuenta antes de que otros puedan acceder al servidor.',
          },
          {
            q: '¿Qué modelos ejecuta NeoMind?',
            a: 'El README cita un motor llama.cpp incluido con familias de modelos como Spark y Qwen, servidores Ollama y proveedores en la nube como OpenAI, Anthropic y Google Gemini. La elección y la velocidad dependen de tu hardware.',
          },
          {
            q: '¿Funciona en un Mac con Intel o en Windows en Arm?',
            a: 'Según la wiki, los paquetes oficiales cubren Mac con Apple Silicon, Windows x64 y Linux x64 o arm64; los Mac Intel y Windows en Arm requieren compilar desde el código fuente.',
          },
          {
            q: '¿Hace falta una cámara o un dispositivo de CamThink?',
            a: 'No. El README presenta el hardware de CamThink como prioritario, pero también admite MQTT estándar, webhooks HTTP y sensores conectados por puentes, y describe un dispositivo virtual que no necesita hardware.',
          },
          {
            q: '¿Cuál es la última versión de NeoMind?',
            a: 'La última versión en GitHub es la [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4), publicada el 25 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'NeoMind es una plataforma gratuita y de código abierto que reúne bróker MQTT, paneles, reglas y un modelo de lenguaje local en un solo programa, con modo sin conexión y una lista de comprobación de despliegue publicada. En contra, el servidor escucha por defecto en todas las direcciones de red, la primera cuenta pasa a ser administradora, los Mac Intel y Windows en Arm requieren compilar desde el código fuente, las puntuaciones publicadas son del propio fabricante y el proyecto tiene menos de un año. Encaja con quienes lo pondrán detrás de un proxy inverso y crearán primero la cuenta de administrador; quien ya use Home Assistant puede comparar [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) o [Frigate](/es/power-local-llm/frigate-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página del producto NeoMind](https://www.camthink.ai/product/neomind/) — funciones, plataformas, modelo predeterminado y afirmación sin conexión, comprobado el 25 de diciembre de 2026.',
          '[Wiki de instalación](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — paquetes, primera cuenta de administrador, dirección de escucha y consejos de seguridad.',
          '[NeoMind en GitHub](https://github.com/camthink-ai/NeoMind) — README, ecosistema, hardware compatible y licencia Apache 2.0.',
          '[Versión v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — fecha de publicación y archivos del instalador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) — un asistente de voz dentro de Home Assistant.',
          '[Reseña de Frigate](/es/power-local-llm/frigate-review) — un NVR autoalojado con detección de objetos local.',
          '[Reseña de Home Generative Agent](/es/power-local-llm/home-generative-agent-review) — un agente dentro de Home Assistant.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do NeoMind: IA local para dispositivos IoT e o que ela expõe',
    seoTitle: 'NeoMind: IA local para dispositivos IoT e o que expõe',
    intro: 'O NeoMind é uma plataforma gratuita de IA de borda e IoT da CamThink, com licença Apache-2.0, que executa um modelo de linguagem local ao lado de um broker MQTT integrado, painéis e um motor de regras, como aplicativo de desktop ou servidor. Esta análise reflete a página do produto, a wiki de instalação, o README do GitHub e a versão v1.5.4, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o NeoMind.',
    metaDescription: 'O NeoMind roda um modelo local junto a um broker MQTT e painéis para dispositivos IoT, mas o servidor escuta por padrão em todos os endereços de rede.',
    twitterDescription: 'O NeoMind roda um modelo de IA local junto a um broker MQTT e painéis para dispositivos IoT, e o servidor escuta por padrão em todos os endereços de rede.',
    audience: 'Pessoas que querem saber o que o NeoMind executa no próprio hardware, o que o servidor expõe na rede, o que exige um serviço na nuvem e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do NeoMind',
    targetKeywords: [
      'análise neomind',
      'neomind ia de borda',
      'plataforma iot ia local',
      'broker mqtt llm local',
      'neomind privacidade',
      'neomind camthink',
      'agentes ia de borda dispositivos',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**O NeoMind (versão 1.5.4, lançada em 25 de dezembro de 2026) é uma plataforma gratuita de IA de borda e IoT com licença Apache-2.0 que executa um modelo local ao lado de um broker MQTT integrado, e o guia de instalação diz que o servidor escuta por padrão em todos os endereços de rede.** **Segundo o fabricante, ele funciona offline com o modelo local incluído, enquanto os modelos na nuvem e os canais de alerta listados são opcionais e exigem internet.**',
    quickAnswerTop: {
      pt: {
        question: 'O NeoMind funciona sem internet?',
        answer: 'Segundo o fabricante, sim: a página do produto o descreve como capaz de funcionar offline, e o aplicativo de desktop e o servidor trazem um motor de modelo local, de modo que não são necessários conta na nuvem nem Ollama. Provedores de modelos na nuvem e canais de notificação como Slack ou Telegram são opcionais e exigem conexão.',
        bullets: [
          'Aplicativos de desktop para Macs com Apple Silicon, Windows x64 e Linux; instalação de servidor para Linux e macOS e imagem Docker.',
          'Gratuito e de código aberto sob a Apache License 2.0.',
          'Broker MQTT integrado, tipos de dispositivo, regras, painéis e um chat de IA que pode agir sobre os dispositivos.',
          'O servidor escuta em 0.0.0.0 por padrão; a wiki aconselha expor apenas as portas 80 e 443 por trás de um proxy reverso.',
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
        label: 'Antes de instalar o NeoMind',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o NeoMind?',
        anchor: 'what-is-neomind',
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
            text: 'O NeoMind é uma plataforma gratuita que liga dispositivos IoT e câmeras a um modelo de linguagem local, com painéis, regras e alertas em um só programa.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o aplicativo de desktop ou o servidor, cria a primeira conta, escolhe um modelo local e conecta dispositivos por MQTT ou HTTP; segundo o fabricante, não precisa de serviço na nuvem.',
          },
        ],
        items: [
          'Manutenção: o repositório é de 3 de fevereiro de 2026 e a versão v1.5.4 foi lançada em 25 de dezembro de 2026, então não se aplica aviso de projeto abandonado.',
          'Licença: Apache 2.0 segundo o README; o software pode ser hospedado por conta própria de graça.',
          'Instaladores: o README chama o app de Mac de assinado, enquanto a wiki de instalação diz que o Gatekeeper do macOS pode bloquear a primeira abertura; Macs Intel e Windows em Arm exigem compilação a partir do código-fonte.',
          'Fabricante: CamThink Technology Co., Ltd., Xiamen, China, segundo sua política de privacidade.',
          'Base: a página do produto, a wiki de instalação, o README e a página da versão, lidos em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem testou o NeoMind. As afirmações abaixo sobre uso offline, velocidade e precisão são do próprio fabricante, e as pontuações de modelos que ele publica não foram reproduzidas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o NeoMind',
        content: '**O servidor do NeoMind escuta por padrão em todos os endereços de rede; por isso, decida como ele será acessível antes de conectar dispositivos ou câmeras.**',
        items: [
          'O que uma olhada rápida não mostra: a [wiki de instalação](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) diz que o servidor escuta em 0.0.0.0 por padrão, que a primeira conta criada na primeira visita vira administradora automaticamente e que o cadastro livre vem desativado por padrão.',
          'Limites conhecidos: segundo a wiki, os pacotes oficiais cobrem Macs com Apple Silicon, Windows x64 e Linux x64 ou arm64; Macs Intel e Windows em Arm exigem compilação a partir do código-fonte, e o Gatekeeper do macOS pode bloquear a primeira abertura.',
          'Cuidado: a wiki aconselha colocar o servidor atrás de um proxy reverso nginx e expor apenas as portas 80 e 443, mantendo internas a 9375 e a 1883.',
          'Alternativas: [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review), [Frigate](/pt/power-local-llm/frigate-review) ou [Home Generative Agent](/pt/power-local-llm/home-generative-agent-review).',
          'O que esta página acrescenta: os padrões de exposição na rede, os limites por plataforma e quais partes exigem um serviço na nuvem, em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o NeoMind.',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'O que é o NeoMind?',
        content: [
          '**O NeoMind é uma plataforma de IA de borda e IoT escrita em Rust que reúne em um só programa um broker MQTT integrado, um armazenamento de séries temporais, motores de modelos locais de linguagem e visão, um motor de regras e painéis.** Segundo a [página do produto](https://www.camthink.ai/product/neomind/), você pode conversar com seus dispositivos em linguagem natural e executar agentes no seu próprio hardware.',
          'Ele roda como aplicativo de desktop Tauri, servidor web ou contêiner Docker, e extensões acrescentam pontes como Home Assistant, Modbus, ONVIF e OPC UA. O código está em [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        itemHeadings: true,
        content: [
          '**O NeoMind é instalado pela página de versões do GitHub, por um script de servidor de uma linha ou por uma imagem Docker; os arquivos de desktop estão listados abaixo.**',
        ],
        columns: [
          'Sistema',
          'Download',
        ],
        rows: [
          {
            Sistema: 'Windows (x64)',
            Download: '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            Sistema: 'Windows (MSI)',
            Download: '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            Sistema: 'Mac, Apple Silicon',
            Download: '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            Sistema: 'Linux (x64)',
            Download: '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            Sistema: 'Linux (arm64)',
            Download: '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            Sistema: 'Linux (deb, rpm)',
            Download: '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) e [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            Sistema: 'Docker',
            Download: 'docker run camthink/neomind (comando do README)',
          },
          {
            Sistema: 'Site',
            Download: '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            Sistema: 'Guia de instalação',
            Download: '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            Sistema: 'Código-fonte',
            Download: '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            Sistema: 'Preço e licença',
            Download: 'Grátis; Apache License 2.0',
          },
        ],
        note: 'Versão analisada: v1.5.4, lançada em 25 de dezembro de 2026 segundo a página de versões do GitHub. O README também cita uma instalação de servidor de uma linha que baixa um script de raw.githubusercontent.com; leia um script antes de enviá-lo a um shell.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'O que você precisa',
        content: [
          '**O NeoMind precisa de um computador de mesa ou servidor, e segundo a página do produto o modelo local padrão roda com cerca de 3 GB de RAM sem GPU.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'macOS com Apple Silicon, Windows x64, Linux x64 ou arm64; outras plataformas exigem compilação a partir do código-fonte',
          },
          {
            Item: 'Modelo local padrão',
            'O que as fontes dizem': 'Cerca de 3 GB de RAM, sem GPU nem Ollama, segundo a página do produto',
          },
          {
            Item: 'Aceleradores',
            'O que as fontes dizem': 'Citados: Apple Metal, NVIDIA CUDA, Jetson Orin, Vulkan e motores para NPU da Rockchip',
          },
          {
            Item: 'Portas',
            'O que as fontes dizem': '9375 para a interface web e a API, 1883 para MQTT',
          },
          {
            Item: 'Modelos na nuvem',
            'O que as fontes dizem': 'Opcionais: OpenAI, Anthropic, Google Gemini e outros, com sua própria chave',
          },
          {
            Item: 'Disco',
            'O que as fontes dizem': 'Não informado; segundo o README, modelos e motores são baixados sob demanda',
          },
        ],
        note: 'A necessidade de memória cresce com o modelo e o tamanho de contexto escolhidos. A PromptQuorum não conseguiu confirmar o valor de RAM além da página do produto.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem da página do produto ou do README; nenhum foi testado.**',
        ],
        items: [
          '**Chat de IA local e agentes.** Controle de dispositivos em linguagem natural, análise de imagens de câmera com um modelo de visão local e agentes agendados, com llama.cpp, Ollama ou modelos na nuvem.',
          '**Integração de dispositivos.** Um broker MQTT integrado, entrada HTTP e webhook, provisionamento por Bluetooth para hardware da CamThink e 130 definições de dispositivo prontas.',
          '**Regras e automações.** Um motor de regras com um explicador somente leitura para regras que não dispararam, além de transformações de dados.',
          '**Painéis e alertas.** Painéis de arrastar e soltar, links de compartilhamento e sete canais de notificação: Webhook, e-mail, Telegram, WeCom, DingTalk, Slack e Feishu.',
          '**Extensões.** 27 extensões oficiais rodam como processos isolados, com pontes para Home Assistant, Modbus, BACnet, ONVIF, OPC UA e LoRaWAN.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**A página do produto diz que o NeoMind pode funcionar totalmente offline, e o README promete zero dependência de nuvem; os modelos locais rodam pelo motor incluído.** Os dados ficam na máquina que executa o servidor, a menos que você adicione um provedor de modelo na nuvem ou um canal de notificação.',
          'Vários recursos de fato saem da rede local: o script de instalação e o mercado de extensões usam raw.githubusercontent.com, motores e modelos são baixados sob demanda e cada canal de alerta envia ao seu próprio serviço. A wiki aconselha manter o cadastro livre fechado e expor apenas as portas 80 e 443.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante. A PromptQuorum não inspecionou o código nem o tráfego de rede, e o que um provedor na nuvem ou serviço de alertas guarda é regido pelos termos dele.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que querem um só programa para dispositivos, painéis e um modelo local** e sabem operar um servidor.',
          '**Construtores de IoT e de borda com câmeras ou sensores** que conseguem colocar o servidor atrás de um firewall ou proxy reverso.',
          '**Quem lê primeiro os padrões de exposição,** porque o servidor escuta em todos os endereços de rede e a primeira conta vira administradora.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Uso offline.** A PromptQuorum não testou o app sem rede; a página do produto diz que funciona offline.',
          '**Pontuações de modelos.** O README publica resultados de avaliação do próprio fabricante; a PromptQuorum não os reproduziu.',
          '**Assinatura no Mac.** O README chama o app de Mac de assinado, enquanto a wiki diz que o Gatekeeper pode bloquear a primeira abertura.',
          '**Maturidade.** O repositório é de fevereiro de 2026 e o projeto é conduzido por uma única empresa; nenhuma auditoria independente foi encontrada.',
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
            App: '[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)',
            Plataformas: 'Linux, web, iPhone, Android',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Assistente de voz dentro do Home Assistant; Whisper e Piper locais, agentes na nuvem e Ollama opcionais',
          },
          {
            App: '[Frigate](/pt/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'NVR auto-hospedado com detecção local de objetos para câmeras IP',
          },
          {
            App: '[Home Generative Agent](/pt/power-local-llm/home-generative-agent-review)',
            Plataformas: 'Home Assistant',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Agente dentro do Home Assistant que escreve automações e analisa câmeras; Ollama ou modelos na nuvem',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na página própria.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quem vira administrador?',
            a: 'A wiki de instalação diz que o primeiro usuário criado na primeira visita à interface web vira administrador automaticamente, e que o cadastro livre vem desativado por padrão. Crie você mesmo essa conta antes que outras pessoas alcancem o servidor.',
          },
          {
            q: 'Quais modelos o NeoMind executa?',
            a: 'O README cita um motor llama.cpp incluído com famílias de modelos como Spark e Qwen, servidores Ollama e provedores na nuvem como OpenAI, Anthropic e Google Gemini. A escolha e a velocidade dependem do seu hardware.',
          },
          {
            q: 'Funciona em um Mac Intel ou no Windows em Arm?',
            a: 'Segundo a wiki, os pacotes oficiais cobrem Macs com Apple Silicon, Windows x64 e Linux x64 ou arm64; Macs Intel e Windows em Arm exigem compilação a partir do código-fonte.',
          },
          {
            q: 'Precisa de uma câmera ou de um dispositivo da CamThink?',
            a: 'Não. O README trata o hardware da CamThink como prioritário, mas também aceita MQTT padrão, webhooks HTTP e sensores conectados por pontes, e descreve um dispositivo virtual que não precisa de hardware.',
          },
          {
            q: 'Qual é a versão mais recente do NeoMind?',
            a: 'A versão mais recente no GitHub é a [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4), lançada em 25 de dezembro de 2026. Verificado em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O NeoMind é uma plataforma gratuita e de código aberto que reúne broker MQTT, painéis, regras e um modelo de linguagem local em um programa, com modo offline e uma lista de verificação de implantação publicada. Em contrapartida, o servidor escuta por padrão em todos os endereços de rede, a primeira conta vira administradora, Macs Intel e Windows em Arm exigem compilação a partir do código-fonte, as pontuações publicadas são do próprio fabricante e o projeto tem menos de um ano. Serve a quem o colocar atrás de um proxy reverso e criar primeiro a conta de administrador; quem já usa o Home Assistant pode comparar o [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) ou o [Frigate](/pt/power-local-llm/frigate-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do produto NeoMind](https://www.camthink.ai/product/neomind/) — recursos, plataformas, modelo padrão e afirmação offline, verificados em 25 de dezembro de 2026.',
          '[Wiki de instalação](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — pacotes, primeira conta de administrador, endereço de escuta e dicas de proteção.',
          '[NeoMind no GitHub](https://github.com/camthink-ai/NeoMind) — README, ecossistema, hardware compatível e Apache License 2.0.',
          '[Versão v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — data de lançamento e arquivos do instalador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) — um assistente de voz dentro do Home Assistant.',
          '[Análise do Frigate](/pt/power-local-llm/frigate-review) — um NVR auto-hospedado com detecção local de objetos.',
          '[Análise do Home Generative Agent](/pt/power-local-llm/home-generative-agent-review) — um agente dentro do Home Assistant.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'NeoMindレビュー：IoT機器向けローカルAIと公開される範囲',
    seoTitle: 'NeoMind：IoT機器向けローカルAIとネットワーク公開',
    intro: 'NeoMindは、CamThinkが提供する無料のApache-2.0ライセンスのエッジAI・IoTプラットフォームです。内蔵のMQTTブローカー、ダッシュボード、ルールエンジンと並べてローカルの言語モデルを動かし、デスクトップアプリまたはサーバーとして使えます。このレビューは製品ページ、インストール用Wiki、GitHubのREADME、リリースv1.5.4を2026年12月25日に確認した内容をまとめたもので、PromptQuorumはNeoMindをインストールも検証もしていません。',
    metaDescription: 'NeoMindはIoT機器向けにローカルモデルをMQTTブローカーやダッシュボードと動かしますが、サーバーは初期設定ですべてのネットワークアドレスで待ち受けます。',
    twitterDescription: 'NeoMindはIoT機器向けにローカルAIモデルをMQTTブローカーやダッシュボードと動かし、サーバーは初期設定ですべてのネットワークアドレスで待ち受けます。情報源の記載を整理しました。',
    audience: 'NeoMindが自分のハードウェアで何を動かすのか、サーバーがネットワーク上で何を公開するのか、何にクラウドサービスが必要か、情報源が未確認のままにしている点は何かを知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NeoMind レビュー',
    targetKeywords: [
      'neomind レビュー',
      'neomind エッジai',
      'ローカルai iot プラットフォーム',
      'mqtt ブローカー ローカルllm',
      'neomind プライバシー',
      'neomind camthink',
      'エッジai エージェント 機器',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind（バージョン1.5.4、2026年12月25日公開）は、内蔵のMQTTブローカーと並べてローカルモデルを動かす無料のApache-2.0エッジAI・IoTプラットフォームで、インストールガイドによるとサーバーは初期設定ですべてのネットワークアドレスで待ち受けます。** **開発元によると、同梱のローカルモデルでオフライン動作でき、クラウドモデルや挙げられている通知チャネルは任意で、インターネット接続が必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'NeoMindはインターネットなしで動きますか。',
        answer: '開発元によると動きます。製品ページはオフライン対応をうたっており、デスクトップアプリとサーバーにはローカルモデルのランタイムが含まれるため、クラウドアカウントもOllamaも不要です。クラウドのモデル提供元やSlack・Telegramなどの通知チャネルは任意で、接続が必要です。',
        bullets: [
          'Apple SiliconのMac、Windows x64、Linux向けのデスクトップアプリ、LinuxとmacOS向けのサーバーインストール、Dockerイメージがあります。',
          '無料でオープンソース（Apache License 2.0）です。',
          'MQTTブローカー、機器タイプ、ルール、ダッシュボード、機器を操作できるAIチャットを内蔵しています。',
          'サーバーは初期設定で0.0.0.0に待ち受けます。Wikiはリバースプロキシ越しにポート80と443だけを公開するよう勧めています。',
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
        label: 'NeoMindをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'NeoMindとは',
        anchor: 'what-is-neomind',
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
            text: 'NeoMindは、IoT機器とカメラをローカルの言語モデルにつなぎ、ダッシュボード、ルール、アラートを1つのプログラムにまとめた無料のプラットフォームです。',
          },
          {
            type: 'plain-terms',
            text: 'デスクトップアプリまたはサーバーをインストールし、最初のアカウントを作り、ローカルモデルを選び、MQTTやHTTPで機器を接続します。開発元によると、クラウドサービスは不要です。',
          },
        ],
        items: [
          '保守状況：リポジトリは2026年2月3日に作成され、リリースv1.5.4は2026年12月25日に公開されたため、放置プロジェクトの警告は該当しません。',
          'ライセンス：READMEによるとApache License 2.0で、無料でセルフホストできます。',
          'インストーラー：READMEはMac版アプリを署名済みとしていますが、インストール用WikiはmacOSのGatekeeperが初回起動をブロックする場合があると述べています。IntelのMacとWindows on Armはソースからのビルドが必要です。',
          '開発元：プライバシーポリシーによると、中国・アモイ（厦門）のCamThink Technology Co., Ltd.です。',
          '根拠：製品ページ、インストール用Wiki、README、リリースページを2026年12月25日に確認しました。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはNeoMindをインストール・実行・検証していません。以下のオフライン動作・速度・精度に関する記述は開発元の説明で、公開されているモデルのスコアも再現していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'NeoMindをインストールする前に',
        content: '**NeoMindのサーバーは初期設定ですべてのネットワークアドレスで待ち受けるため、機器やカメラを接続する前に、どう到達可能にするかを決めてください。**',
        items: [
          'ざっと見ただけでは分からない点：[インストール用Wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)によると、サーバーは初期設定で0.0.0.0に待ち受け、最初の訪問時に作成した最初のアカウントが自動的に管理者になり、自己登録は初期設定でオフです。',
          '既知の制限：Wikiによると、公式パッケージはApple SiliconのMac、Windows x64、Linux x64またはarm64が対象です。IntelのMacとWindows on Armはソースからのビルドが必要で、macOSのGatekeeperが初回起動をブロックする場合があります。',
          'ご注意：Wikiは、サーバーをnginxのリバースプロキシの背後に置いてポート80と443だけを公開し、9375と1883は内部に留めるよう勧めています。',
          '代替候補：[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)、[Frigate](/ja/power-local-llm/frigate-review)、[Home Generative Agent](/ja/power-local-llm/home-generative-agent-review)。',
          'このページで分かること：ネットワーク公開の初期設定、プラットフォームごとの制限、クラウドサービスが必要な部分をまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはNeoMindをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'NeoMindとは',
        content: [
          '**NeoMindはRustで書かれたエッジAI・IoTプラットフォームで、内蔵のMQTTブローカー、時系列ストア、ローカルの言語・視覚モデルのランタイム、ルールエンジン、ダッシュボードを1つのプログラムにまとめています。** [製品ページ](https://www.camthink.ai/product/neomind/)によると、機器に自然な言葉で話しかけ、自分のハードウェア上でエージェントを動かせます。',
          'Tauriのデスクトップアプリ、Webサーバー、Dockerコンテナのいずれでも動作し、拡張機能でHome Assistant、Modbus、ONVIF、OPC UAなどのブリッジを追加できます。コードは[camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**NeoMindはGitHubのリリースページ、1行のサーバー用スクリプト、またはDockerイメージからインストールします。デスクトップ用のファイルは下記のとおりです。**',
        ],
        columns: [
          'システム',
          'ダウンロード',
        ],
        rows: [
          {
            'システム': 'Windows（x64）',
            'ダウンロード': '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            'システム': 'Windows（MSI）',
            'ダウンロード': '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            'システム': 'Mac（Apple Silicon）',
            'ダウンロード': '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            'システム': 'Linux（x64）',
            'ダウンロード': '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            'システム': 'Linux（arm64）',
            'ダウンロード': '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            'システム': 'Linux（deb・rpm）',
            'ダウンロード': '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb)と[NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            'システム': 'Docker',
            'ダウンロード': 'docker run camthink/neomind（READMEのコマンド）',
          },
          {
            'システム': '公式サイト',
            'ダウンロード': '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            'システム': 'インストールガイド',
            'ダウンロード': '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            'システム': 'ソースコード',
            'ダウンロード': '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            'システム': '価格とライセンス',
            'ダウンロード': '無料。Apache License 2.0',
          },
        ],
        note: '確認したバージョン：GitHubのリリースページによるとv1.5.4で、2026年12月25日に公開されています。READMEにはraw.githubusercontent.comからスクリプトを取得する1行のサーバーインストールも載っています。シェルに渡す前にスクリプトの中身を読んでください。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要な環境',
        content: [
          '**NeoMindにはデスクトップまたはサーバー用のコンピューターが必要で、製品ページによると既定のローカルモデルはGPUなしで約3 GBのRAMで動きます。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '対応OS',
            '情報源の記載': 'Apple SiliconのmacOS、Windows x64、Linux x64またはarm64。その他のプラットフォームはソースからのビルドが必要',
          },
          {
            '項目': '既定のローカルモデル',
            '情報源の記載': '製品ページによると約3 GBのRAM。GPUもOllamaも不要',
          },
          {
            '項目': 'アクセラレーター',
            '情報源の記載': 'Apple Metal、NVIDIA CUDA、Jetson Orin、Vulkan、Rockchip NPUのランタイムが挙げられている',
          },
          {
            '項目': 'ポート',
            '情報源の記載': 'Web画面とAPIは9375、MQTTは1883',
          },
          {
            '項目': 'クラウドモデル',
            '情報源の記載': '任意：OpenAI、Anthropic、Google Geminiなど。自分のキーを使用',
          },
          {
            '項目': 'ディスク',
            '情報源の記載': '記載なし。READMEによるとモデルとランタイムは必要に応じてダウンロード',
          },
        ],
        note: '必要なメモリは、選ぶモデルとコンテキストの大きさによって増えます。RAMの数値は製品ページ以外では確認できませんでした。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて製品ページまたはREADMEの記載で、いずれも検証していません。**',
        ],
        items: [
          '**ローカルAIチャットとエージェント。** 自然な言葉での機器操作、ローカルの視覚モデルによるカメラ画像の分析、スケジュール実行のエージェント。llama.cpp、Ollama、クラウドモデルに対応。',
          '**機器の接続。** 内蔵MQTTブローカー、HTTPとWebhookの受け口、CamThink製ハードウェア向けBluetooth初期設定、すぐ使える130の機器定義。',
          '**ルールと自動化。** 作動しなかったルールの理由を調べられる読み取り専用の説明機能を備えたルールエンジンと、データ変換。',
          '**ダッシュボードとアラート。** ドラッグ＆ドロップのダッシュボード、共有リンク、7つの通知チャネル（Webhook、メール、Telegram、WeCom、DingTalk、Slack、Feishu）。',
          '**拡張機能。** 27個の公式拡張機能が分離されたプロセスで動作し、Home Assistant、Modbus、BACnet、ONVIF、OPC UA、LoRaWANのブリッジを含みます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**製品ページはNeoMindを完全にオフライン対応としており、READMEはクラウドへの依存をゼロにするとしています。ローカルモデルは同梱のランタイムで動きます。** クラウドのモデル提供元や通知チャネルを追加しない限り、データはサーバーを動かすマシンに残ります。',
          '外部へ出る機能もあります。インストール用スクリプトと拡張機能マーケットプレイスはraw.githubusercontent.comを使い、ランタイムとモデルは必要に応じてダウンロードされ、各アラートチャネルはそれぞれのサービスに送信します。Wikiは、自己登録を閉じたままにしてポート80と443だけを公開するよう勧めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明です。PromptQuorumはコードもネットワーク通信も確認しておらず、クラウド提供元や通知サービスが何を保持するかは、それぞれの規約によります。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**機器、ダッシュボード、ローカルモデルを1つのプログラムで使いたい方。** サーバーを運用できる方です。',
          '**カメラやセンサーを使うエッジ・IoTの開発者。** サーバーをファイアウォールやリバースプロキシの背後に置ける方です。',
          '**公開に関する初期設定を先に読む方。** サーバーはすべてのネットワークアドレスで待ち受け、最初のアカウントが管理者になるためです。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**オフラインでの利用。** PromptQuorumはネットワークなしでアプリを検証していません。製品ページはオフラインで動くとしています。',
          '**モデルのベンチマークスコア。** READMEは開発元独自の評価結果を公開しており、PromptQuorumは再現していません。',
          '**Macの署名。** READMEはMac版アプリを署名済みとしていますが、WikiはGatekeeperが初回起動をブロックする場合があると述べています。',
          '**成熟度。** リポジトリは2026年2月に作られ、1社が運営しています。独立した監査は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)',
            '対応プラットフォーム': 'Linux、Web、iPhone、Android',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'Home Assistantに組み込まれた音声アシスタント。ローカルのWhisperとPiper、任意でクラウドやOllamaのエージェント',
          },
          {
            'アプリ': '[Frigate](/ja/power-local-llm/frigate-review)',
            '対応プラットフォーム': 'Linux、Mac',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'IPカメラ向けにローカルで物体検知を行うセルフホストのNVR',
          },
          {
            'アプリ': '[Home Generative Agent](/ja/power-local-llm/home-generative-agent-review)',
            '対応プラットフォーム': 'Home Assistant',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Home Assistant内で自動化を書き、カメラを分析するエージェント。Ollamaまたはクラウドモデル',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格・ライセンス・対応プラットフォームは各アプリの公式ページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '誰が管理者になりますか。',
            a: 'インストール用Wikiによると、Web画面への最初の訪問で作成した最初のユーザーが自動的に管理者になり、自己登録は初期設定でオフです。他の人がサーバーに到達できるようになる前に、そのアカウントを自分で作成してください。',
          },
          {
            q: 'NeoMindはどのモデルを動かせますか。',
            a: 'READMEには、SparkやQwenなどのモデルファミリーを含む同梱のllama.cppランタイム、Ollamaサーバー、OpenAI・Anthropic・Google Geminiなどのクラウド提供元が挙げられています。選べるモデルと速度はハードウェア次第です。',
          },
          {
            q: 'IntelのMacやWindows on Armで動きますか。',
            a: 'Wikiによると、公式パッケージはApple SiliconのMac、Windows x64、Linux x64またはarm64が対象で、IntelのMacとWindows on Armはソースからのビルドが必要です。',
          },
          {
            q: 'カメラやCamThinkの機器は必須ですか。',
            a: 'いいえ。READMEはCamThink製ハードウェアを第一にサポートするとしつつ、標準のMQTT、HTTP Webhook、ブリッジ経由のセンサーにも対応し、ハードウェア不要の仮想機器も説明しています。',
          },
          {
            q: 'NeoMindの最新バージョンは何ですか。',
            a: 'GitHubの最新リリースは[v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4)で、2026年12月25日に公開されました。2026年12月25日に確認しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'NeoMindは、MQTTブローカー、ダッシュボード、ルール、ローカルの言語モデルを1つのプログラムにまとめた無料のオープンソースプラットフォームで、オフラインモードと公開された運用チェックリストがあります。一方で、サーバーは初期設定ですべてのネットワークアドレスで待ち受け、最初のアカウントが管理者になり、IntelのMacとWindows on Armはソースからのビルドが必要で、公開されているベンチマークスコアは開発元によるもので、プロジェクトは公開から1年に満たない段階です。リバースプロキシの背後に置き、先に管理者アカウントを作る方に向いており、すでにHome Assistantを使っている方は[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)や[Frigate](/ja/power-local-llm/frigate-review)と比べてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[NeoMind製品ページ](https://www.camthink.ai/product/neomind/) — 機能、プラットフォーム、既定のモデル、オフライン対応の記載。2026年12月25日に確認。',
          '[インストールとセットアップのWiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — パッケージ、最初の管理者アカウント、待ち受けアドレス、安全対策の助言。',
          '[GitHubのNeoMind](https://github.com/camthink-ai/NeoMind) — README、エコシステム、対応ハードウェア、Apache License 2.0。',
          '[リリースv1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — 公開日とインストーラーのファイル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Home Assistant Assistのレビュー](/ja/power-local-llm/home-assistant-assist-review) — Home Assistantに組み込まれた音声アシスタント。',
          '[Frigateのレビュー](/ja/power-local-llm/frigate-review) — ローカルで物体検知を行うセルフホストのNVR。',
          '[Home Generative Agentのレビュー](/ja/power-local-llm/home-generative-agent-review) — Home Assistant内のエージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'NeoMind 评测：面向 IoT 设备的本地 AI 及其暴露范围',
    seoTitle: 'NeoMind：IoT 设备本地 AI 及其网络暴露',
    intro: 'NeoMind 是 CamThink 推出的免费、Apache-2.0 许可的边缘 AI 与 IoT 平台，在内置 MQTT 代理、仪表盘和规则引擎旁运行本地语言模型，可作为桌面应用或服务器使用。本评测依据产品页面、安装 Wiki、GitHub README 和 v1.5.4 版本发布页，阅读日期为 2026年12月25日；PromptQuorum 未安装也未测试 NeoMind。',
    metaDescription: 'NeoMind 在内置 MQTT 代理和仪表盘旁为 IoT 设备运行本地模型，但其服务器默认监听所有网络地址。免费，采用 Apache-2.0 许可。',
    twitterDescription: 'NeoMind 在 MQTT 代理和仪表盘旁为 IoT 设备运行本地 AI 模型，其服务器默认监听所有网络地址。来源怎么说、还有哪些未确认。',
    audience: '想了解 NeoMind 在自己硬件上运行什么、其服务器在网络上暴露什么、哪些部分需要云服务，以及来源尚未确认哪些说法的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NeoMind 评测',
    targetKeywords: [
      'neomind 评测',
      'neomind 边缘 ai',
      '本地 ai iot 平台',
      'mqtt 代理 本地大模型',
      'neomind 隐私',
      'neomind camthink',
      '边缘 ai 代理 设备',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind（1.5.4 版，2026年12月25日发布）是一款免费的 Apache-2.0 边缘 AI 与 IoT 平台，在内置 MQTT 代理旁运行本地模型，其安装指南称服务器默认绑定所有网络地址。** **开发者表示，它可凭自带的本地模型离线工作，而云端模型和所列的告警渠道是可选的，需要联网。**',
    quickAnswerTop: {
      zh: {
        question: 'NeoMind 没有网络也能用吗？',
        answer: '开发者表示可以：产品页面称其支持离线运行，桌面应用和服务器自带本地模型运行环境，因此不需要云账号或 Ollama。云端模型提供方以及 Slack、Telegram 等通知渠道是可选的，需要联网。',
        bullets: [
          '提供适用于 Apple Silicon Mac、Windows x64 和 Linux 的桌面应用，以及 Linux 和 macOS 的服务器安装方式和 Docker 镜像。',
          '免费开源，采用 Apache License 2.0。',
          '内置 MQTT 代理、设备类型、规则、仪表盘，以及能对设备执行操作的 AI 聊天。',
          '服务器默认绑定 0.0.0.0；Wiki 建议只通过反向代理暴露 80 和 443 端口。',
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
        label: '安装 NeoMind 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'NeoMind 是什么？',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind 是一个免费平台，把 IoT 设备和摄像头连接到本地语言模型，并在一个程序中提供仪表盘、规则和告警。',
          },
          {
            type: 'plain-terms',
            text: '你安装桌面应用或服务器，创建第一个账号，选择本地模型，再通过 MQTT 或 HTTP 连接设备；开发者称无需云服务。',
          },
        ],
        items: [
          '维护情况：仓库创建于 2026年2月3日，v1.5.4 版发布于 2026年12月25日，因此不适用项目停更警告。',
          '许可证：根据 README 为 Apache License 2.0；软件可免费自托管。',
          '安装包：README 称 Mac 应用已签名，而安装 Wiki 称 macOS Gatekeeper 可能拦截首次启动；Intel Mac 和 Windows on Arm 需要从源码构建。',
          '开发者：根据其隐私政策，为中国厦门的 CamThink Technology Co., Ltd.。',
          '依据：产品页面、安装 Wiki、README 和版本发布页，阅读日期 2026年12月25日，未经实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测试 NeoMind。下文关于离线运行、速度和准确性的说法均来自开发者，其公布的模型评分也未经复现。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 NeoMind 之前',
        content: '**NeoMind 服务器默认监听所有网络地址，因此在连接设备或摄像头之前，请先决定它如何被访问。**',
        items: [
          '快速浏览看不到的内容：[安装 Wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) 称服务器默认绑定 0.0.0.0，首次访问时创建的第一个账号会自动成为管理员，自助注册默认关闭。',
          '已知限制：根据 Wiki，官方安装包涵盖 Apple Silicon Mac、Windows x64 以及 Linux x64 或 arm64；Intel Mac 和 Windows on Arm 需要从源码构建，macOS Gatekeeper 可能拦截首次启动。',
          '请注意：Wiki 建议把服务器放在 nginx 反向代理之后，只暴露 80 和 443 端口，9375 和 1883 端口保持在内部。',
          '替代方案：[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)、[Frigate](/zh/power-local-llm/frigate-review) 或 [Home Generative Agent](/zh/power-local-llm/home-generative-agent-review)。',
          '本页补充：把网络暴露的默认设置、各平台限制以及哪些部分需要云服务汇总在一处。',
        ],
        note: '阅读日期 2026年12月25日；PromptQuorum 未安装也未测试 NeoMind。',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'NeoMind 是什么？',
        content: [
          '**NeoMind 是用 Rust 编写的边缘 AI 与 IoT 平台，把内置 MQTT 代理、时序存储、本地语言和视觉模型运行环境、规则引擎和仪表盘集成在一个程序中。** 根据[产品页面](https://www.camthink.ai/product/neomind/)，你可以用自然语言与设备对话，并在自己的硬件上运行代理。',
          '它可作为 Tauri 桌面应用、Web 服务器或 Docker 容器运行，扩展还能增加 Home Assistant、Modbus、ONVIF 和 OPC UA 等桥接。代码位于 [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**NeoMind 可从 GitHub 发布页、一行服务器脚本或 Docker 镜像安装；桌面文件列在下方。**',
        ],
        columns: [
          '系统',
          '下载',
        ],
        rows: [
          {
            '系统': 'Windows（x64）',
            '下载': '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            '系统': 'Windows（MSI）',
            '下载': '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            '系统': 'Mac（Apple Silicon）',
            '下载': '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            '系统': 'Linux（x64）',
            '下载': '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            '系统': 'Linux（arm64）',
            '下载': '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            '系统': 'Linux（deb、rpm）',
            '下载': '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) 和 [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            '系统': 'Docker',
            '下载': 'docker run camthink/neomind（README 中的命令）',
          },
          {
            '系统': '官方网站',
            '下载': '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            '系统': '安装指南',
            '下载': '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            '系统': '源代码',
            '下载': '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            '系统': '价格与许可证',
            '下载': '免费；Apache License 2.0',
          },
        ],
        note: '评测版本：v1.5.4，根据 GitHub 发布页于 2026年12月25日发布。README 还列出一行服务器安装命令，会从 raw.githubusercontent.com 下载脚本；把脚本交给 shell 执行之前，请先阅读它。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '配置要求',
        content: [
          '**NeoMind 需要一台桌面电脑或服务器，产品页面称默认本地模型无需 GPU，约 3 GB 内存即可运行。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': 'Apple Silicon 的 macOS、Windows x64、Linux x64 或 arm64；其他平台需从源码构建',
          },
          {
            '项目': '默认本地模型',
            '来源说明': '根据产品页面，约 3 GB 内存，无需 GPU 或 Ollama',
          },
          {
            '项目': '加速器',
            '来源说明': '列出 Apple Metal、NVIDIA CUDA、Jetson Orin、Vulkan 和 Rockchip NPU 运行环境',
          },
          {
            '项目': '端口',
            '来源说明': 'Web 界面与 API 为 9375，MQTT 为 1883',
          },
          {
            '项目': '云端模型',
            '来源说明': '可选：OpenAI、Anthropic、Google Gemini 等，使用你自己的密钥',
          },
          {
            '项目': '磁盘',
            '来源说明': '未说明；根据 README，模型和运行环境按需下载',
          },
        ],
        note: '内存需求会随所选模型和上下文大小增加。除产品页面外，PromptQuorum 无法确认内存数字。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自产品页面或 README；均未经测试。**',
        ],
        items: [
          '**本地 AI 聊天与代理。** 用自然语言控制设备，通过本地视觉模型分析摄像头图像，并支持定时代理，可使用 llama.cpp、Ollama 或云端模型。',
          '**设备接入。** 内置 MQTT 代理、HTTP 与 Webhook 接入、面向 CamThink 硬件的蓝牙配网，以及 130 个现成的设备定义。',
          '**规则与自动化。** 规则引擎带有只读的解释器，可说明规则为何没有触发，另有数据转换。',
          '**仪表盘与告警。** 拖放式仪表盘、分享链接和七个通知渠道：Webhook、邮件、Telegram、企业微信、钉钉、Slack 和飞书。',
          '**扩展。** 27 个官方扩展以隔离进程运行，包括 Home Assistant、Modbus、BACnet、ONVIF、OPC UA 和 LoRaWAN 的桥接。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**产品页面称 NeoMind 完全支持离线运行，README 承诺零云端锁定；本地模型通过自带的运行环境执行。** 除非你添加云端模型提供方或通知渠道，数据都留在运行服务器的机器上。',
          '部分功能确实会访问外部：安装脚本和扩展市场使用 raw.githubusercontent.com，运行环境和模型按需下载，每个告警渠道会发送到各自的服务。Wiki 建议保持自助注册关闭，并只暴露 80 和 443 端口。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法。PromptQuorum 未检查代码或网络流量，云端提供方或告警服务保留哪些数据，取决于它们自己的条款。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想用一个程序管理设备、仪表盘和本地模型的人**，并且能运维服务器。',
          '**使用摄像头或传感器的边缘与 IoT 开发者**，能把服务器放在防火墙或反向代理之后。',
          '**会先阅读默认暴露设置的人**，因为服务器监听所有网络地址，且第一个账号会成为管理员。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**离线使用。** PromptQuorum 未在断网状态下测试该应用；产品页面称它可离线运行。',
          '**模型基准评分。** README 公布了开发者自己的评测结果；PromptQuorum 未复现。',
          '**Mac 签名。** README 称 Mac 应用已签名，而 Wiki 称 Gatekeeper 可能拦截首次启动。',
          '**成熟度。** 仓库创建于 2026年2月，项目由一家公司运营；未发现独立审计。',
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
            '平台': 'Linux、Web、iPhone、Android',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '内置于 Home Assistant 的语音助手；本地 Whisper 和 Piper，可选云端与 Ollama 代理',
          },
          {
            '应用': '[Frigate](/zh/power-local-llm/frigate-review)',
            '平台': 'Linux、Mac',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '自托管 NVR，为 IP 摄像头提供本地目标检测',
          },
          {
            '应用': '[Home Generative Agent](/zh/power-local-llm/home-generative-agent-review)',
            '平台': 'Home Assistant',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': 'Home Assistant 内的代理，可编写自动化并分析摄像头；Ollama 或云端模型',
          },
        ],
        note: '竞品信息经常变化，请以各应用自己的页面为准，确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '谁会成为管理员？',
            a: '安装 Wiki 称，首次访问 Web 界面时创建的第一个用户会自动成为管理员，自助注册默认关闭。请在他人能够访问服务器之前自己创建该账号。',
          },
          {
            q: 'NeoMind 能运行哪些模型？',
            a: 'README 列出自带的 llama.cpp 运行环境（含 Spark 和 Qwen 等模型系列）、Ollama 服务器，以及 OpenAI、Anthropic 和 Google Gemini 等云端提供方。可选模型和速度取决于你的硬件。',
          },
          {
            q: '能在 Intel Mac 或 Windows on Arm 上运行吗？',
            a: '根据 Wiki，官方安装包涵盖 Apple Silicon Mac、Windows x64 以及 Linux x64 或 arm64；Intel Mac 和 Windows on Arm 需要从源码构建。',
          },
          {
            q: '必须有摄像头或 CamThink 设备吗？',
            a: '不必。README 把 CamThink 硬件列为优先支持，但也支持标准 MQTT、HTTP Webhook 和经桥接的传感器，并介绍了无需硬件的虚拟设备。',
          },
          {
            q: 'NeoMind 的最新版本是什么？',
            a: 'GitHub 上的最新版本是 [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4)，发布于 2026年12月25日。核对日期为 2026年12月25日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'NeoMind 是一个免费开源平台，把 MQTT 代理、仪表盘、规则和本地语言模型集成在一个程序中，提供离线模式和已公布的部署检查清单。不足在于，服务器默认监听所有网络地址，第一个账号会成为管理员，Intel Mac 和 Windows on Arm 需要从源码构建，已公布的基准评分来自开发者自己，且项目不满一年。它适合会把服务器放在反向代理之后并先创建管理员账号的人；已在使用 Home Assistant 的读者可对比 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review) 或 [Frigate](/zh/power-local-llm/frigate-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[NeoMind 产品页面](https://www.camthink.ai/product/neomind/) — 功能、平台、默认模型和离线说法，核对日期 2026年12月25日。',
          '[安装与设置 Wiki](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — 安装包、首个管理员账号、绑定地址和加固建议。',
          '[GitHub 上的 NeoMind](https://github.com/camthink-ai/NeoMind) — README、生态、支持的硬件和 Apache License 2.0。',
          '[v1.5.4 版本发布页](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — 发布日期和安装文件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Home Assistant Assist 评测](/zh/power-local-llm/home-assistant-assist-review) — 内置于 Home Assistant 的语音助手。',
          '[Frigate 评测](/zh/power-local-llm/frigate-review) — 带本地目标检测的自托管 NVR。',
          '[Home Generative Agent 评测](/zh/power-local-llm/home-generative-agent-review) — Home Assistant 内的代理。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة NeoMind: ذكاء اصطناعي محلي لأجهزة IoT وما يكشفه على الشبكة',
    seoTitle: 'NeoMind: ذكاء اصطناعي محلي لأجهزة IoT وما يكشفه للشبكة',
    intro: 'NeoMind منصة مجانية برخصة Apache-2.0 للذكاء الاصطناعي على الحافة وإنترنت الأشياء من CamThink، تشغّل نموذج لغة محليًا إلى جانب وسيط MQTT مدمج ولوحات معلومات ومحرك قواعد، كتطبيق سطح مكتب أو كخادم. تعكس هذه المراجعة صفحة المنتج وويكي التثبيت وملف README على GitHub والإصدار v1.5.4، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum المنصة ولم تختبرها.',
    metaDescription: 'يشغّل NeoMind نموذجًا محليًا إلى جانب وسيط MQTT ولوحات معلومات لأجهزة IoT، لكن خادمه يستمع افتراضيًا على كل عناوين الشبكة. مجاني برخصة Apache-2.0.',
    twitterDescription: 'يشغّل NeoMind نموذج ذكاء اصطناعي محليًا إلى جانب وسيط MQTT ولوحات معلومات لأجهزة IoT، ويستمع خادمه افتراضيًا على كل عناوين الشبكة. ما تقوله المصادر.',
    audience: 'من يريدون معرفة ما يشغّله NeoMind على عتادهم، وما يكشفه خادمه على الشبكة، وما يحتاج إلى خدمة سحابية، وما تتركه المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة NeoMind',
    targetKeywords: [
      'مراجعة neomind',
      'neomind ذكاء اصطناعي على الحافة',
      'منصة iot ذكاء اصطناعي محلي',
      'وسيط mqtt نموذج لغة محلي',
      'neomind الخصوصية',
      'neomind camthink',
      'وكلاء ذكاء اصطناعي على الحافة أجهزة',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind (الإصدار 1.5.4، نُشر في 25 ديسمبر 2026) منصة مجانية برخصة Apache-2.0 للذكاء الاصطناعي على الحافة وإنترنت الأشياء، تشغّل نموذجًا محليًا إلى جانب وسيط MQTT مدمج، ويقول دليل التثبيت إن الخادم يرتبط افتراضيًا بكل عناوين الشبكة.** **بحسب المطوّر، تعمل المنصة دون اتصال بالنموذج المحلي المضمَّن، بينما النماذج السحابية وقنوات التنبيه المذكورة اختيارية وتحتاج إلى الإنترنت.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل NeoMind دون إنترنت؟',
        answer: 'بحسب المطوّر، نعم: تصفه صفحة المنتج بأنه قادر على العمل دون اتصال، ويضم تطبيق سطح المكتب والخادم بيئة تشغيل لنموذج محلي، فلا حاجة إلى حساب سحابي ولا إلى Ollama. أما مزوّدو النماذج السحابية وقنوات الإشعار مثل Slack أو Telegram فاختيارية وتحتاج إلى اتصال.',
        bullets: [
          'تطبيقات سطح مكتب لأجهزة Mac بمعالج Apple Silicon وWindows x64 وLinux، وتثبيت خادم لـ Linux وmacOS وصورة Docker.',
          'مجاني ومفتوح المصدر برخصة Apache License 2.0.',
          'وسيط MQTT مدمج وأنواع أجهزة وقواعد ولوحات معلومات ودردشة ذكاء اصطناعي تستطيع التأثير في الأجهزة.',
          'يرتبط الخادم افتراضيًا بالعنوان 0.0.0.0؛ وينصح الويكي بكشف المنفذين 80 و443 فقط عبر وكيل عكسي.',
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
        label: 'قبل تثبيت NeoMind',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو NeoMind؟',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind منصة مجانية تربط أجهزة IoT والكاميرات بنموذج لغة محلي، مع لوحات معلومات وقواعد وتنبيهات في برنامج واحد.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيق سطح المكتب أو الخادم، وتنشئ الحساب الأول، وتختار نموذجًا محليًا، وتربط الأجهزة عبر MQTT أو HTTP؛ وبحسب المطوّر لا تحتاج إلى خدمة سحابية.',
          },
        ],
        items: [
          'الصيانة: أُنشئ المستودع في 3 فبراير 2026 ونُشر الإصدار v1.5.4 في 25 ديسمبر 2026، لذلك لا ينطبق تحذير المشروع المتوقف.',
          'الرخصة: Apache License 2.0 بحسب README؛ ويمكن استضافة البرنامج ذاتيًا مجانًا.',
          'المثبّتات: يصف README تطبيق Mac بأنه موقَّع، بينما يقول ويكي التثبيت إن Gatekeeper في macOS قد يمنع أول تشغيل؛ ويحتاج Mac بمعالج Intel وWindows على Arm إلى بناء من المصدر.',
          'الجهة المطوِّرة: CamThink Technology Co., Ltd. في شيامن بالصين بحسب سياسة الخصوصية لديها.',
          'الأساس: صفحة المنتج وويكي التثبيت وREADME وصفحة الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum المنصة ولم تشغّلها ولم تختبرها. ما يرد أدناه عن العمل دون اتصال والسرعة والدقة هو من كلام المطوّر، ولم تُعِد PromptQuorum إنتاج درجات النماذج التي ينشرها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت NeoMind',
        content: '**يستمع خادم NeoMind افتراضيًا على كل عناوين الشبكة، لذا حدّد كيف سيكون الوصول إليه قبل ربط الأجهزة أو الكاميرات.**',
        items: [
          'ما لا تُظهره نظرة سريعة: يقول [ويكي التثبيت](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) إن الخادم يرتبط افتراضيًا بالعنوان 0.0.0.0، وإن الحساب الأول المُنشأ عند أول زيارة يصبح مسؤولًا تلقائيًا، وإن التسجيل الذاتي معطّل افتراضيًا.',
          'حدود معروفة: بحسب الويكي، تغطي الحزم الرسمية أجهزة Mac بمعالج Apple Silicon وWindows x64 وLinux x64 أو arm64؛ ويحتاج Mac بمعالج Intel وWindows على Arm إلى بناء من المصدر، وقد يمنع Gatekeeper في macOS أول تشغيل.',
          'تنبيه: ينصح الويكي بوضع الخادم خلف وكيل عكسي nginx وكشف المنفذين 80 و443 فقط، مع إبقاء 9375 و1883 داخليين.',
          'البدائل: [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) أو [Frigate](/ar/power-local-llm/frigate-review) أو [Home Generative Agent](/ar/power-local-llm/home-generative-agent-review).',
          'ما تضيفه هذه الصفحة: الإعدادات الافتراضية لكشف الشبكة وحدود المنصات والأجزاء التي تحتاج إلى خدمة سحابية في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum NeoMind ولم تختبره.',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'ما هو NeoMind؟',
        content: [
          '**NeoMind منصة للذكاء الاصطناعي على الحافة وإنترنت الأشياء مكتوبة بلغة Rust، تجمع في برنامج واحد وسيط MQTT مدمجًا ومخزن سلاسل زمنية وبيئات تشغيل لنماذج اللغة والرؤية المحلية ومحرك قواعد ولوحات معلومات.** بحسب [صفحة المنتج](https://www.camthink.ai/product/neomind/)، يمكنك التحدث إلى أجهزتك بلغة عادية وتشغيل وكلاء على عتادك.',
          'يعمل كتطبيق سطح مكتب Tauri أو خادم ويب أو حاوية Docker، وتضيف الإضافات جسورًا مثل Home Assistant وModbus وONVIF وOPC UA. الشيفرة في [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        itemHeadings: true,
        content: [
          '**يُثبَّت NeoMind من صفحة إصدارات GitHub أو بنص خادم من سطر واحد أو بصورة Docker؛ وملفات سطح المكتب مدرجة أدناه.**',
        ],
        columns: [
          'النظام',
          'التنزيل',
        ],
        rows: [
          {
            'النظام': 'Windows (x64)',
            'التنزيل': '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            'النظام': 'Windows (MSI)',
            'التنزيل': '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            'النظام': 'Mac (Apple Silicon)',
            'التنزيل': '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            'النظام': 'Linux (x64)',
            'التنزيل': '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            'النظام': 'Linux (arm64)',
            'التنزيل': '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            'النظام': 'Linux (deb وrpm)',
            'التنزيل': '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) و[NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            'النظام': 'Docker',
            'التنزيل': 'docker run camthink/neomind (الأمر من README)',
          },
          {
            'النظام': 'الموقع',
            'التنزيل': '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            'النظام': 'دليل التثبيت',
            'التنزيل': '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            'النظام': 'الشيفرة المصدرية',
            'التنزيل': '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            'النظام': 'السعر والرخصة',
            'التنزيل': 'مجاني؛ Apache License 2.0',
          },
        ],
        note: 'الإصدار الذي رُوجع: v1.5.4، نُشر في 25 ديسمبر 2026 بحسب صفحة إصدارات GitHub. ويذكر README أيضًا تثبيت خادم بسطر واحد ينزّل نصًا من raw.githubusercontent.com؛ فاقرأ النص قبل تمريره إلى الصدفة.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'ما تحتاجه',
        content: [
          '**يحتاج NeoMind إلى حاسوب مكتبي أو خادم، وتقول صفحة المنتج إن النموذج المحلي الافتراضي يعمل بنحو 3 GB من الذاكرة دون وحدة رسومات.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS بمعالج Apple Silicon وWindows x64 وLinux x64 أو arm64؛ وغيرها يحتاج إلى بناء من المصدر',
          },
          {
            'البند': 'النموذج المحلي الافتراضي',
            'ما تقوله المصادر': 'نحو 3 GB من الذاكرة دون GPU أو Ollama بحسب صفحة المنتج',
          },
          {
            'البند': 'المسرّعات',
            'ما تقوله المصادر': 'تُذكر بيئات تشغيل Apple Metal وNVIDIA CUDA وJetson Orin وVulkan ووحدة Rockchip NPU',
          },
          {
            'البند': 'المنافذ',
            'ما تقوله المصادر': '9375 لواجهة الويب وواجهة API، و1883 لـ MQTT',
          },
          {
            'البند': 'النماذج السحابية',
            'ما تقوله المصادر': 'اختيارية: OpenAI وAnthropic وGoogle Gemini وغيرها بمفتاحك الخاص',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'غير مذكور؛ وبحسب README تُنزَّل النماذج وبيئات التشغيل عند الطلب',
          },
        ],
        note: 'تزداد حاجة الذاكرة مع النموذج وحجم السياق اللذين تختارهما. ولم تستطع PromptQuorum تأكيد رقم الذاكرة بما يتجاوز صفحة المنتج.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره صفحة المنتج أو README؛ ولم يُختبر أيٌّ منها.**',
        ],
        items: [
          '**دردشة ذكاء اصطناعي محلية ووكلاء.** تحكم بالأجهزة بلغة عادية، وتحليل صور الكاميرا بنموذج رؤية محلي، ووكلاء مجدولون، باستخدام llama.cpp أو Ollama أو نماذج سحابية.',
          '**ربط الأجهزة.** وسيط MQTT مدمج، واستقبال HTTP وWebhook، وإعداد عبر بلوتوث لعتاد CamThink، و130 تعريف جهاز جاهزًا.',
          '**القواعد والأتمتة.** محرك قواعد مع شارح للقراءة فقط يبيّن سبب عدم تفعيل قاعدة ما، إضافة إلى تحويلات البيانات.',
          '**لوحات المعلومات والتنبيهات.** لوحات بالسحب والإفلات وروابط مشاركة وسبع قنوات إشعار: Webhook والبريد وTelegram وWeCom وDingTalk وSlack وFeishu.',
          '**الإضافات.** 27 إضافة رسمية تعمل كعمليات معزولة، منها جسور لـ Home Assistant وModbus وBACnet وONVIF وOPC UA وLoRaWAN.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تصف صفحة المنتج NeoMind بأنه قادر على العمل دون اتصال بالكامل، ويَعِد README بعدم الارتهان للسحابة؛ وتعمل النماذج المحلية عبر بيئة التشغيل المضمَّنة.** تبقى البيانات على الجهاز الذي يشغّل الخادم ما لم تضف مزوّد نموذج سحابيًا أو قناة إشعار.',
          'وتتصل بعض الميزات فعلًا بالخارج: يستخدم نص التثبيت وسوق الإضافات raw.githubusercontent.com، وتُنزَّل بيئات التشغيل والنماذج عند الطلب، وترسل كل قناة تنبيه إلى خدمتها. وينصح الويكي بإبقاء التسجيل الذاتي مغلقًا وكشف المنفذين 80 و443 فقط.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر. لم تفحص PromptQuorum الشيفرة ولا حركة الشبكة، وما يحتفظ به مزوّد سحابي أو خدمة تنبيه تحكمه شروطه الخاصة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريدون برنامجًا واحدًا للأجهزة ولوحات المعلومات ونموذج محلي** ويستطيعون تشغيل خادم.',
          '**مطوّرو الحافة وإنترنت الأشياء الذين يستخدمون كاميرات أو مستشعرات** ويستطيعون وضع الخادم خلف جدار حماية أو وكيل عكسي.',
          '**من يقرؤون أولًا إعدادات الكشف الافتراضية،** لأن الخادم يستمع على كل عناوين الشبكة والحساب الأول يصبح مسؤولًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الاستخدام دون اتصال.** لم تختبر PromptQuorum التطبيق دون شبكة؛ وتقول صفحة المنتج إنه يعمل دون اتصال.',
          '**درجات اختبار النماذج.** ينشر README نتائج تقييم من المطوّر نفسه؛ ولم تُعِد PromptQuorum إنتاجها.',
          '**توقيع تطبيق Mac.** يصف README التطبيق بأنه موقَّع بينما يقول الويكي إن Gatekeeper قد يمنع أول تشغيل.',
          '**النضج.** المستودع من فبراير 2026 وتديره شركة واحدة؛ ولم يُعثر على تدقيق مستقل.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': '[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)',
            'المنصات': 'Linux وويب وiPhone وAndroid',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'مساعد صوتي داخل Home Assistant؛ Whisper وPiper محليان ووكلاء سحابيون وOllama اختياريون',
          },
          {
            'التطبيق': '[Frigate](/ar/power-local-llm/frigate-review)',
            'المنصات': 'Linux وMac',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأبرز': 'مسجّل كاميرات مستضاف ذاتيًا بكشف محلي للأجسام لكاميرات IP',
          },
          {
            'التطبيق': '[Home Generative Agent](/ar/power-local-llm/home-generative-agent-review)',
            'المنصات': 'Home Assistant',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأبرز': 'وكيل داخل Home Assistant يكتب الأتمتة ويحلل الكاميرات؛ Ollama أو نماذج سحابية',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والرخصة والمنصات في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'من يصبح المسؤول؟',
            a: 'يقول ويكي التثبيت إن أول مستخدم يُنشأ عند أول زيارة لواجهة الويب يصبح مسؤولًا تلقائيًا، وإن التسجيل الذاتي معطّل افتراضيًا. أنشئ هذا الحساب بنفسك قبل أن يصبح الخادم متاحًا لغيرك.',
          },
          {
            q: 'ما النماذج التي يشغّلها NeoMind؟',
            a: 'يذكر README بيئة llama.cpp مضمَّنة مع عائلات نماذج مثل Spark وQwen، وخوادم Ollama، ومزوّدين سحابيين مثل OpenAI وAnthropic وGoogle Gemini. ويعتمد الاختيار والسرعة على عتادك.',
          },
          {
            q: 'هل يعمل على Mac بمعالج Intel أو Windows على Arm؟',
            a: 'بحسب الويكي، تغطي الحزم الرسمية أجهزة Mac بمعالج Apple Silicon وWindows x64 وLinux x64 أو arm64؛ ويحتاج Mac بمعالج Intel وWindows على Arm إلى بناء من المصدر.',
          },
          {
            q: 'هل يلزم وجود كاميرا أو جهاز من CamThink؟',
            a: 'لا. يعدّ README عتاد CamThink أولوية في الدعم لكنه يدعم أيضًا MQTT القياسي وWebhook عبر HTTP ومستشعرات موصولة بجسور، ويصف جهازًا افتراضيًا لا يحتاج إلى عتاد.',
          },
          {
            q: 'ما أحدث إصدار من NeoMind؟',
            a: 'أحدث إصدار على GitHub هو [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4)، نُشر في 25 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'NeoMind منصة مجانية ومفتوحة المصدر تجمع وسيط MQTT ولوحات المعلومات والقواعد ونموذج لغة محليًا في برنامج واحد، مع وضع يعمل دون اتصال وقائمة تحقق منشورة للنشر. في المقابل، يستمع الخادم افتراضيًا على كل عناوين الشبكة، والحساب الأول يصبح مسؤولًا، ويحتاج Mac بمعالج Intel وWindows على Arm إلى بناء من المصدر، ودرجات الاختبار المنشورة من المطوّر نفسه، وعمر المشروع أقل من سنة. يناسب من سيضعونه خلف وكيل عكسي وينشئون حساب المسؤول أولًا؛ ومن يستخدم Home Assistant بالفعل يمكنه مقارنة [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) أو [Frigate](/ar/power-local-llm/frigate-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة منتج NeoMind](https://www.camthink.ai/product/neomind/) — الميزات والمنصات والنموذج الافتراضي وادعاء العمل دون اتصال، جرى التحقق في 25 ديسمبر 2026.',
          '[ويكي التثبيت والإعداد](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — الحزم وحساب المسؤول الأول وعنوان الارتباط ونصائح التحصين.',
          '[NeoMind على GitHub](https://github.com/camthink-ai/NeoMind) — README والمنظومة والعتاد المدعوم ورخصة Apache License 2.0.',
          '[الإصدار v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — تاريخ النشر وملفات المثبّت.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) — مساعد صوتي داخل Home Assistant.',
          '[مراجعة Frigate](/ar/power-local-llm/frigate-review) — مسجّل كاميرات مستضاف ذاتيًا بكشف محلي للأجسام.',
          '[مراجعة Home Generative Agent](/ar/power-local-llm/home-generative-agent-review) — وكيل داخل Home Assistant.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'NeoMind 리뷰: IoT 기기용 로컬 AI와 네트워크에 노출되는 것',
    seoTitle: 'NeoMind: IoT 기기용 로컬 AI와 노출되는 범위',
    intro: 'NeoMind는 CamThink가 만든 무료 Apache-2.0 엣지 AI·IoT 플랫폼으로, 내장 MQTT 브로커, 대시보드, 규칙 엔진과 함께 로컬 언어 모델을 실행하며 데스크톱 앱이나 서버로 쓸 수 있습니다. 이 리뷰는 제품 페이지, 설치 위키, GitHub README, v1.5.4 릴리스를 2026년 12월 25일에 확인한 내용을 담았으며, PromptQuorum은 NeoMind를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'NeoMind는 IoT 기기용으로 로컬 모델을 MQTT 브로커, 대시보드와 함께 실행하지만, 서버는 기본으로 모든 네트워크 주소에서 대기합니다. 무료이며 Apache-2.0입니다.',
    twitterDescription: 'NeoMind는 IoT 기기용으로 로컬 AI 모델을 MQTT 브로커, 대시보드와 함께 실행하며, 서버는 기본으로 모든 네트워크 주소에서 대기합니다. 출처가 말하는 내용입니다.',
    audience: 'NeoMind가 내 하드웨어에서 무엇을 실행하는지, 서버가 네트워크에 무엇을 노출하는지, 무엇에 클라우드 서비스가 필요한지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NeoMind 리뷰',
    targetKeywords: [
      'neomind 리뷰',
      'neomind 엣지 ai',
      '로컬 ai iot 플랫폼',
      'mqtt 브로커 로컬 llm',
      'neomind 개인정보',
      'neomind camthink',
      '엣지 ai 에이전트 기기',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC',
      'Linux PC or ARM64 edge box',
    ],
    leadAnswerBlock: '**NeoMind(버전 1.5.4, 2026년 12월 25일 출시)는 내장 MQTT 브로커 옆에서 로컬 모델을 실행하는 무료 Apache-2.0 엣지 AI·IoT 플랫폼이며, 설치 가이드에 따르면 서버는 기본으로 모든 네트워크 주소에 바인딩됩니다.** **개발사에 따르면 함께 제공되는 로컬 모델로 오프라인에서 동작하고, 클라우드 모델과 열거된 알림 채널은 선택 사항이며 인터넷 연결이 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'NeoMind는 인터넷 없이 동작하나요?',
        answer: '개발사에 따르면 동작합니다. 제품 페이지는 오프라인 작동이 가능하다고 설명하며, 데스크톱 앱과 서버에 로컬 모델 실행 환경이 포함되어 클라우드 계정이나 Ollama가 필요 없습니다. 클라우드 모델 제공업체와 Slack·Telegram 같은 알림 채널은 선택 사항이며 연결이 필요합니다.',
        bullets: [
          'Apple Silicon Mac, Windows x64, Linux용 데스크톱 앱, Linux와 macOS용 서버 설치, Docker 이미지가 있습니다.',
          '무료 오픈 소스(Apache License 2.0)입니다.',
          '내장 MQTT 브로커, 기기 유형, 규칙, 대시보드, 기기에 작용할 수 있는 AI 채팅을 제공합니다.',
          '서버는 기본으로 0.0.0.0에 바인딩되며, 위키는 리버스 프록시 뒤에서 80번과 443번 포트만 열라고 권합니다.',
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
        label: 'NeoMind를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'NeoMind란?',
        anchor: 'what-is-neomind',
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
            text: 'NeoMind는 IoT 기기와 카메라를 로컬 언어 모델에 연결하고 대시보드, 규칙, 알림을 하나의 프로그램에 담은 무료 플랫폼입니다.',
          },
          {
            type: 'plain-terms',
            text: '데스크톱 앱이나 서버를 설치하고 첫 계정을 만든 뒤 로컬 모델을 고르고 MQTT나 HTTP로 기기를 연결합니다. 개발사에 따르면 클라우드 서비스가 필요 없습니다.',
          },
        ],
        items: [
          '유지보수: 저장소는 2026년 2월 3일에 만들어졌고 릴리스 v1.5.4는 2026년 12월 25일에 공개되어 방치된 프로젝트 경고는 적용되지 않습니다.',
          '라이선스: README에 따르면 Apache License 2.0이며 무료로 자체 호스팅할 수 있습니다.',
          '설치 파일: README는 Mac 앱을 서명되었다고 하지만 설치 위키는 macOS Gatekeeper가 첫 실행을 막을 수 있다고 말합니다. Intel Mac과 Windows on Arm은 소스에서 빌드해야 합니다.',
          '개발사: 개인정보 처리방침에 따르면 중국 샤먼의 CamThink Technology Co., Ltd.입니다.',
          '근거: 제품 페이지, 설치 위키, README, 릴리스 페이지를 2026년 12월 25일에 확인했으며 직접 테스트하지는 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 NeoMind를 설치, 실행, 테스트하지 않았습니다. 아래의 오프라인 동작, 속도, 정확도 관련 설명은 개발사의 주장이며, 개발사가 공개한 모델 점수도 재현하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'NeoMind를 설치하기 전에',
        content: '**NeoMind 서버는 기본으로 모든 네트워크 주소에서 대기하므로, 기기나 카메라를 연결하기 전에 어떻게 접근할 수 있게 할지 정하십시오.**',
        items: [
          '훑어봐서는 알 수 없는 점: [설치 위키](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)에 따르면 서버는 기본으로 0.0.0.0에 바인딩되고, 첫 방문 때 만든 첫 계정이 자동으로 관리자가 되며, 자체 가입은 기본으로 꺼져 있습니다.',
          '알려진 제한: 위키에 따르면 공식 패키지는 Apple Silicon Mac, Windows x64, Linux x64 또는 arm64를 지원합니다. Intel Mac과 Windows on Arm은 소스에서 빌드해야 하며, macOS Gatekeeper가 첫 실행을 막을 수 있습니다.',
          '주의: 위키는 서버를 nginx 리버스 프록시 뒤에 두고 80번과 443번 포트만 열며 9375번과 1883번은 내부에 두라고 권합니다.',
          '대안: [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review), [Frigate](/ko/power-local-llm/frigate-review), [Home Generative Agent](/ko/power-local-llm/home-generative-agent-review).',
          '이 페이지가 더하는 것: 네트워크 노출 기본값, 플랫폼별 제한, 클라우드 서비스가 필요한 부분을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 NeoMind를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-neomind',
        title: 'NeoMind란?',
        content: [
          '**NeoMind는 Rust로 작성된 엣지 AI·IoT 플랫폼으로, 내장 MQTT 브로커, 시계열 저장소, 로컬 언어·비전 모델 실행 환경, 규칙 엔진, 대시보드를 하나의 프로그램에 담았습니다.** [제품 페이지](https://www.camthink.ai/product/neomind/)에 따르면 기기에 자연어로 말을 걸고 내 하드웨어에서 에이전트를 실행할 수 있습니다.',
          'Tauri 데스크톱 앱, 웹 서버, Docker 컨테이너로 실행되며, 확장 기능으로 Home Assistant, Modbus, ONVIF, OPC UA 같은 브리지를 추가할 수 있습니다. 코드는 [camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        itemHeadings: true,
        content: [
          '**NeoMind는 GitHub 릴리스 페이지, 한 줄 서버 스크립트, Docker 이미지로 설치합니다. 데스크톱 파일은 아래와 같습니다.**',
        ],
        columns: [
          '시스템',
          '다운로드',
        ],
        rows: [
          {
            '시스템': 'Windows(x64)',
            '다운로드': '[NeoMind_1.5.4_x64-setup.exe](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64-setup.exe)',
          },
          {
            '시스템': 'Windows(MSI)',
            '다운로드': '[NeoMind_1.5.4_x64_en-US.msi](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_x64_en-US.msi)',
          },
          {
            '시스템': 'Mac(Apple Silicon)',
            '다운로드': '[NeoMind_1.5.4_aarch64.dmg](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.dmg)',
          },
          {
            '시스템': 'Linux(x64)',
            '다운로드': '[NeoMind_1.5.4_amd64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.AppImage)',
          },
          {
            '시스템': 'Linux(arm64)',
            '다운로드': '[NeoMind_1.5.4_aarch64.AppImage](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_aarch64.AppImage)',
          },
          {
            '시스템': 'Linux(deb, rpm)',
            '다운로드': '[NeoMind_1.5.4_amd64.deb](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind_1.5.4_amd64.deb) 및 [NeoMind-1.5.4-1.x86_64.rpm](https://github.com/camthink-ai/NeoMind/releases/download/v1.5.4/NeoMind-1.5.4-1.x86_64.rpm)',
          },
          {
            '시스템': 'Docker',
            '다운로드': 'docker run camthink/neomind(README의 명령)',
          },
          {
            '시스템': '웹사이트',
            '다운로드': '[camthink.ai/product/neomind](https://www.camthink.ai/product/neomind/)',
          },
          {
            '시스템': '설치 가이드',
            '다운로드': '[wiki.camthink.ai](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup)',
          },
          {
            '시스템': '소스 코드',
            '다운로드': '[github.com/camthink-ai/NeoMind](https://github.com/camthink-ai/NeoMind)',
          },
          {
            '시스템': '가격과 라이선스',
            '다운로드': '무료, Apache License 2.0',
          },
        ],
        note: '확인한 버전: GitHub 릴리스 페이지에 따르면 v1.5.4이며 2026년 12월 25일에 공개되었습니다. README에는 raw.githubusercontent.com에서 스크립트를 내려받는 한 줄 서버 설치도 있습니다. 셸에 넘기기 전에 스크립트를 읽어 보십시오.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '필요한 사양',
        content: [
          '**NeoMind에는 데스크톱 컴퓨터나 서버가 필요하며, 제품 페이지에 따르면 기본 로컬 모델은 GPU 없이 약 3 GB RAM으로 실행됩니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Apple Silicon 기반 macOS, Windows x64, Linux x64 또는 arm64. 다른 플랫폼은 소스 빌드 필요',
          },
          {
            '항목': '기본 로컬 모델',
            '출처의 설명': '제품 페이지에 따르면 약 3 GB RAM, GPU나 Ollama 불필요',
          },
          {
            '항목': '가속기',
            '출처의 설명': 'Apple Metal, NVIDIA CUDA, Jetson Orin, Vulkan, Rockchip NPU 런타임이 언급됨',
          },
          {
            '항목': '포트',
            '출처의 설명': '웹 인터페이스와 API는 9375, MQTT는 1883',
          },
          {
            '항목': '클라우드 모델',
            '출처의 설명': '선택 사항: OpenAI, Anthropic, Google Gemini 등, 본인의 키 사용',
          },
          {
            '항목': '디스크',
            '출처의 설명': '명시되지 않음. README에 따르면 모델과 런타임은 필요할 때 내려받음',
          },
        ],
        note: '필요한 메모리는 고르는 모델과 컨텍스트 크기에 따라 늘어납니다. RAM 수치는 제품 페이지 외에는 확인하지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 제품 페이지 또는 README에서 가져왔으며, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 AI 채팅과 에이전트.** 자연어 기기 제어, 로컬 비전 모델로 카메라 이미지 분석, 예약 실행 에이전트. llama.cpp, Ollama, 클라우드 모델을 지원합니다.',
          '**기기 연결.** 내장 MQTT 브로커, HTTP와 웹훅 수신, CamThink 하드웨어용 블루투스 프로비저닝, 바로 쓸 수 있는 130개의 기기 정의.',
          '**규칙과 자동화.** 작동하지 않은 규칙의 이유를 보여 주는 읽기 전용 설명기가 있는 규칙 엔진과 데이터 변환.',
          '**대시보드와 알림.** 끌어서 놓는 대시보드, 공유 링크, 7개의 알림 채널(Webhook, 이메일, Telegram, WeCom, DingTalk, Slack, Feishu).',
          '**확장 기능.** 27개의 공식 확장 기능이 격리된 프로세스로 실행되며 Home Assistant, Modbus, BACnet, ONVIF, OPC UA, LoRaWAN 브리지를 포함합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**제품 페이지는 NeoMind가 완전한 오프라인 작동이 가능하다고 설명하고, README는 클라우드 종속 제로를 약속합니다. 로컬 모델은 함께 제공되는 런타임으로 실행됩니다.** 클라우드 모델 제공업체나 알림 채널을 추가하지 않는 한 데이터는 서버를 실행하는 기기에 남습니다.',
          '일부 기능은 실제로 외부와 통신합니다. 설치 스크립트와 확장 기능 마켓은 raw.githubusercontent.com을 사용하고, 런타임과 모델은 필요할 때 내려받으며, 각 알림 채널은 해당 서비스로 전송합니다. 위키는 자체 가입을 닫아 두고 80번과 443번 포트만 열라고 권합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 확인하지 않았으며, 클라우드 제공업체나 알림 서비스가 무엇을 보관하는지는 각 서비스의 약관에 따릅니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**기기, 대시보드, 로컬 모델을 하나의 프로그램으로 쓰고 싶은 분.** 서버를 운영할 수 있는 경우입니다.',
          '**카메라나 센서를 쓰는 엣지·IoT 개발자.** 서버를 방화벽이나 리버스 프록시 뒤에 둘 수 있는 분입니다.',
          '**노출 기본값을 먼저 읽는 분.** 서버가 모든 네트워크 주소에서 대기하고 첫 계정이 관리자가 되기 때문입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**오프라인 사용.** PromptQuorum은 네트워크 없이 앱을 테스트하지 않았으며, 제품 페이지는 오프라인에서 동작한다고 말합니다.',
          '**모델 벤치마크 점수.** README는 개발사 자체의 평가 결과를 공개하며, PromptQuorum은 이를 재현하지 않았습니다.',
          '**Mac 서명.** README는 Mac 앱을 서명되었다고 하지만 위키는 Gatekeeper가 첫 실행을 막을 수 있다고 말합니다.',
          '**성숙도.** 저장소는 2026년 2월에 만들어졌고 한 회사가 운영합니다. 독립적인 감사는 찾지 못했습니다.',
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
            '앱': '[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)',
            '플랫폼': 'Linux, 웹, iPhone, Android',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': 'Home Assistant에 내장된 음성 비서. 로컬 Whisper와 Piper, 선택적 클라우드 및 Ollama 에이전트',
          },
          {
            '앱': '[Frigate](/ko/power-local-llm/frigate-review)',
            '플랫폼': 'Linux, Mac',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'IP 카메라용 로컬 객체 감지를 갖춘 자체 호스팅 NVR',
          },
          {
            '앱': '[Home Generative Agent](/ko/power-local-llm/home-generative-agent-review)',
            '플랫폼': 'Home Assistant',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'Home Assistant 안에서 자동화를 작성하고 카메라를 분석하는 에이전트. Ollama 또는 클라우드 모델',
          },
        ],
        note: '경쟁 제품 정보는 자주 바뀝니다. 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '누가 관리자가 되나요?',
            a: '설치 위키에 따르면 웹 인터페이스를 처음 방문했을 때 만든 첫 사용자가 자동으로 관리자가 되며, 자체 가입은 기본으로 꺼져 있습니다. 다른 사람이 서버에 접근할 수 있게 되기 전에 직접 그 계정을 만드십시오.',
          },
          {
            q: 'NeoMind는 어떤 모델을 실행하나요?',
            a: 'README에는 Spark, Qwen 같은 모델 계열을 포함한 내장 llama.cpp 런타임, Ollama 서버, OpenAI·Anthropic·Google Gemini 같은 클라우드 제공업체가 언급됩니다. 선택 가능한 모델과 속도는 하드웨어에 따라 다릅니다.',
          },
          {
            q: 'Intel Mac이나 Windows on Arm에서 실행되나요?',
            a: '위키에 따르면 공식 패키지는 Apple Silicon Mac, Windows x64, Linux x64 또는 arm64를 지원하며, Intel Mac과 Windows on Arm은 소스에서 빌드해야 합니다.',
          },
          {
            q: '카메라나 CamThink 기기가 꼭 필요한가요?',
            a: '아니요. README는 CamThink 하드웨어를 우선 지원한다고 하면서도 표준 MQTT, HTTP 웹훅, 브리지로 연결한 센서를 지원하고 하드웨어가 필요 없는 가상 기기도 설명합니다.',
          },
          {
            q: 'NeoMind의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 [v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4)이며 2026년 12월 25일에 공개되었습니다. 2026년 12월 25일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'NeoMind는 MQTT 브로커, 대시보드, 규칙, 로컬 언어 모델을 하나의 프로그램에 담은 무료 오픈 소스 플랫폼으로, 오프라인 모드와 공개된 배포 점검 목록이 있습니다. 반면 서버는 기본으로 모든 네트워크 주소에서 대기하고, 첫 계정이 관리자가 되며, Intel Mac과 Windows on Arm은 소스 빌드가 필요하고, 공개된 벤치마크 점수는 개발사 자체의 것이며, 프로젝트는 1년이 채 안 되었습니다. 리버스 프록시 뒤에 두고 관리자 계정을 먼저 만들 분께 알맞고, 이미 Home Assistant를 쓰는 분은 [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)나 [Frigate](/ko/power-local-llm/frigate-review)와 비교해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[NeoMind 제품 페이지](https://www.camthink.ai/product/neomind/) — 기능, 플랫폼, 기본 모델, 오프라인 주장, 2026년 12월 25일 확인.',
          '[설치 및 설정 위키](https://wiki.camthink.ai/docs/neomind/user-guide/install-setup) — 패키지, 첫 관리자 계정, 바인딩 주소, 보안 강화 조언.',
          '[GitHub의 NeoMind](https://github.com/camthink-ai/NeoMind) — README, 생태계, 지원 하드웨어, Apache License 2.0.',
          '[릴리스 v1.5.4](https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4) — 공개 날짜와 설치 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Home Assistant Assist 리뷰](/ko/power-local-llm/home-assistant-assist-review) — Home Assistant에 내장된 음성 비서.',
          '[Frigate 리뷰](/ko/power-local-llm/frigate-review) — 로컬 객체 감지를 갖춘 자체 호스팅 NVR.',
          '[Home Generative Agent 리뷰](/ko/power-local-llm/home-generative-agent-review) — Home Assistant 안의 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
