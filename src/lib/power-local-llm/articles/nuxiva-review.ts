// Nuxiva Review (nuxiva-review)
// Slug: nuxiva-review
// Companion to: localghost-review, home-assistant-assist-review, openvoiceos-review, isair-jarvis-review
// Sources (all read 2026-12-25, no hands-on testing): nunziotech.com (home, terms), the AprileNunzio/Nuxiva README, LICENSE file and
// Releases page (v5.8.30, 2026-12-15).
// License: "Nuxiva Personal and Commercial License 1.0" (LICENSE read in full): free for personal home use only, commercial use needs a separate
// paid license, section 8 says source-available, not MIT and not OSI open source. The README says "open-source"; the review says source-available.
// HQ: the privacy page names no country; nunziotech.com/terms applies Italian law and the courts of Rome; no imprint page found.
// No prices (commercial license price unpublished). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://nunziotech.com/',
    nugget: {
      angle: 'the license is free for home use only and is not open source',
      fact: 'The LICENSE file grants free use for personal home use, requires a separate written paid license for business use, and says in section 8 that it is source-available and not an OSI-approved open-source license.',
      sourceUrl: 'https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Nuxiva Review: Free for Home Use, a Paid License for Business',
    seoTitle: 'Nuxiva Review: Free for Home Use Only, Paid for Work',
    intro: 'Nuxiva is a self-hosted assistant for Linux that combines local language models through Ollama, offline voice, Home Assistant, cameras and agents. It is made by NunzioTech, the project of Nunzio Aprile. This review reflects the [maker\'s site](https://nunziotech.com/), the README, the LICENSE file and the release page, read on 25 December 2026; version 5.8.30 was released on 15 December 2026. PromptQuorum has not installed or tested Nuxiva.',
    metaDescription: 'Nuxiva is a self-hosted Linux assistant using Ollama models. It is free for personal home use only; business use needs a separate paid license.',
    twitterDescription: 'Nuxiva is a self-hosted Linux assistant using Ollama models. It is free for personal home use only; business use needs a separate paid license.',
    audience: 'Home users and self-hosters who want to know whether Nuxiva runs on local models, what it needs to install, what its license allows and where data can leave the network.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nuxiva review',
    targetKeywords: [
      'nuxiva review',
      'nuxiva self-hosted ai assistant',
      'nuxiva license',
      'nuxiva ollama home assistant',
      'local ai assistant for linux',
      'nuxiva vs localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva (version 5.8.30, released 15 December 2026) is a self-hosted Linux assistant that runs local models through Ollama, and its license is free for personal home use only.** **Business use needs a separate paid license, and the license itself says it is source-available, not open source.**',
    quickAnswerTop: {
      en: {
        question: 'Can I use Nuxiva for my business?',
        answer: 'Not under the free license. According to its LICENSE file, the free grant covers personal home use only, running a business from home does not count as personal use, and commercial use needs a separate written paid license whose price is not published.',
        bullets: [
          'Runs on Debian 12 or Ubuntu 22.04+ (x86_64 or arm64); no GPU is required, and the hardware minimums are listed under Requirements.',
          'The install is one command that pins a commit and checks a fingerprint; a --check option tests the system first.',
          'Language models run through Ollama; cloud models are optional. Admin sign-in uses a Linux account through PAM.',
          'Windows and Android have client apps; the server itself targets Linux.',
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
        label: 'Before You Install Nuxiva',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Nuxiva?',
        anchor: 'what-is-nuxiva',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Local Models and Data Flow',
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
            text: 'Nuxiva is a self-hosted Linux assistant with local models through Ollama, offline voice, Home Assistant and cameras, under a license that is free for personal home use only.',
          },
          {
            type: 'plain-terms',
            text: 'You install it on a Debian or Ubuntu machine with one command, then open its display and admin pages in a browser; businesses need a separate paid license.',
          },
        ],
        items: [
          'Maintenance: version 5.8.30 was released on 15 December 2026 per the GitHub Releases page, so no stale-project warning applies.',
          'Maker: NunzioTech (Nunzio Aprile); its terms name Italian law and the courts of Rome.',
          'License: Nuxiva Personal and Commercial License 1.0, free for personal home use; business use needs a paid license; source-available, not open source.',
          'Install: one command on Debian 12 or Ubuntu 22.04+; no GPU required.',
          'Basis: the maker\'s site, README, LICENSE and release page, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Nuxiva. Statements about local operation, security and features are the maker\'s own, from pages read on 25 December 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Nuxiva',
        content: '**Nuxiva is free only for personal home use, and the README calls it open source although the license says it is not.**',
        items: [
          'What the project page does not lead with: the [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) says running a business from home is not personal use, and commercial use needs a separate paid license; no price is published.',
          'Known limits: the README names Debian 12 and Ubuntu 22.04+ only; Windows needs WSL2 or an experimental script, and the interface is offered in English, Italian, French and Spanish.',
          'Be careful: the one-line install runs a downloaded script with sudo; the README suggests downloading install.sh, reading it and running it with --check, which tests the system and installs nothing.',
          'Alternatives: [LocalGhost](/power-local-llm/localghost-review) for a private personal AI server, [Home Assistant Assist](/power-local-llm/home-assistant-assist-review) for local voice control, or [Open Voice OS](/power-local-llm/openvoiceos-review) for an open voice assistant.',
          'What this page adds: the license limits, the hardware needs and the install steps in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Nuxiva.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'What Is Nuxiva?',
        content: [
          '**Nuxiva is a self-hosted assistant that turns a Linux machine, or a few machines, into a private assistant for a household or workplace.** Per the README, speech recognition, speech synthesis, face recognition, language models, automations and storage run on hardware you own. The code is on [GitHub](https://github.com/AprileNunzio/Nuxiva) and the maker\'s site is [nunziotech.com](https://nunziotech.com/).',
          'The README describes an offline wake word and speech engine, local models through Ollama with optional cloud providers, Home Assistant integration, local face recognition, camera recording, an MCP server and client, agents that plan tasks, and clients for Android, Windows, Linux edge nodes and ESP32 boards.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**Nuxiva installs on Debian or Ubuntu through one script, and Android and Windows clients come from its GitHub releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            Option: 'Install, Debian and Ubuntu',
            'How to get it': 'One command from the [README](https://github.com/AprileNunzio/Nuxiva); needs sudo',
          },
          {
            Option: 'Check only',
            'How to get it': '`sudo bash install.sh --check` tests the system and installs nothing',
          },
          {
            Option: 'Install, Windows',
            'How to get it': 'WSL2 or the experimental `install.ps1`, per the README',
          },
          {
            Option: 'Android and Windows clients',
            'How to get it': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            Option: 'License',
            'How to get it': '[LICENSE file](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            Option: 'Maker\'s terms',
            'How to get it': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: 'Version reviewed: 5.8.30, published on 15 December 2026 per the GitHub Releases page, which is the latest upstream update at the time of checking. The release lists an Android APK and a Windows setup file for the clients; the server installs through a terminal script, not a double-click installer.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Nuxiva needs Debian 12 or Ubuntu 22.04+ and a machine with at least 4 CPU cores; a GPU is optional.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Debian 12 or Ubuntu 22.04+',
          },
          {
            Item: 'Architecture',
            'What the sources say': 'x86_64 or arm64',
          },
          {
            Item: 'CPU',
            'What the sources say': 'Minimum 4 cores; 8+ recommended',
          },
          {
            Item: 'Memory',
            'What the sources say': 'Minimum 8 GB; 16-32 GB recommended',
          },
          {
            Item: 'Storage',
            'What the sources say': 'Minimum 30 GB; 100+ GB NVMe recommended',
          },
          {
            Item: 'GPU',
            'What the sources say': 'Not required (quantised CPU models); NVIDIA 8 GB+ VRAM recommended',
          },
          {
            Item: 'Ports',
            'What the sources say': '80 and 443 public; 8080 admin, REST and MCP, private networks only',
          },
          {
            Item: 'Windows',
            'What the sources say': 'WSL2 or the experimental `install.ps1`',
          },
        ],
        note: 'Smaller machines can use a remote Ollama node or cloud models, per the README. Admin sign-in uses a Linux administrator account through PAM.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the Nuxiva README; none has been tested.**',
        ],
        items: [
          '**Voice and conversation.** Offline wake word and speech recognition, speech synthesis in many languages, speaker recognition and continuous conversation.',
          '**Models.** One priority list that mixes local Ollama models with optional cloud providers and falls back when a model fails.',
          '**Home and vision.** Home Assistant integration, local face recognition, camera management with a network video recorder, and hand-gesture control.',
          '**Agents and tools.** A tool-using agent that asks for confirmation before risky actions, specialist agents, and an MCP server on port 8080 plus an MCP client.',
          '**Clients.** A web admin desktop, a kiosk display, an Android app, a Windows desktop assistant, Linux edge nodes and ESP32 satellites.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Local Models and Data Flow',
        content: [
          '**Per the README, language models run through Ollama on the host or on a node you control, and cloud providers are optional.** Cloud credentials sit in an encrypted vault, and privacy profiles can restrict cloud use per task. The README also describes Google account linking, messaging bridges and external MCP servers, so each connection you add is a data route to check.',
          'The installer downloads system packages and models, and updates come from GitHub revisions whose CI checks passed. The README says the admin desktop, REST API and MCP server listen on port 8080 over HTTPS and are meant for private networks and VPNs only.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements by the maker, not audit results; PromptQuorum has not inspected Nuxiva\'s code or network traffic. Face recognition, camera recording and voice features can involve other people\'s data, such as guests, neighbours or children; data-protection law may apply, so check local rules before switching them on.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Home users with a spare Linux machine** who want a private voice and smart-home assistant under the free personal license.',
          '**Home Assistant users** who want a voice, vision and agent layer next to their existing setup.',
          '**Tinkerers** who are comfortable with a root install script, systemd services and an experimental Windows path.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Business use.** The license requires a separate written paid license for commercial use; the pages read give no price or terms for it.',
          '**Local-only operation.** The README says nothing leaves the network unless you connect an external service; PromptQuorum did not check network traffic.',
          '**Performance.** The README\'s speed figures, such as the sub-millisecond reflex path, were not measured; PromptQuorum ran no tasks.',
          '**Interface languages.** The README lists English, Italian, French and Spanish; PromptQuorum did not test the assistant in other languages.',
          '**Security.** No outside audit was found; the project asks for vulnerability reports through a private channel.',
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
            App: '[LocalGhost](/power-local-llm/localghost-review)',
            Platforms: 'Linux, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Private personal AI server with an Android app as its only client',
          },
          {
            App: '[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)',
            Platforms: 'Linux, Web, iOS, Android',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Voice assistant built into Home Assistant, local with Whisper and Piper',
          },
          {
            App: '[Open Voice OS](/power-local-llm/openvoiceos-review)',
            Platforms: 'Linux, Mac, Raspberry Pi, Docker',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Community voice assistant platform with optional local speech engines',
          },
          {
            App: '[Jarvis (isair)](/power-local-llm/isair-jarvis-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Source-available (non-commercial)',
            'Key difference': 'Local desktop voice assistant, free for non-commercial use',
          },
        ],
        note: 'Compare current price, license and platforms on each app\'s own page before choosing; none of these was tested against Nuxiva.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Nuxiva at work or in a company?',
            a: 'Not under the free license. The LICENSE file covers personal home use only, says running a business from home is not personal use, and requires a separate written paid license for commercial use; no price was published on the pages read.',
          },
          {
            q: 'Is Nuxiva open source?',
            a: 'Not according to its own license. The README says open-source, but section 8 of the LICENSE calls it a source-available license with use restrictions, not the MIT License and not an OSI-approved license; earlier releases distributed under MIT stay under MIT.',
          },
          {
            q: 'Does Nuxiva need a GPU, and does it run on Windows?',
            a: 'No GPU is required; the README says quantised CPU models run and recommends an NVIDIA card. The server targets Debian and Ubuntu; Windows needs WSL2 or an experimental PowerShell script, and a Windows desktop assistant exists as a client.',
          },
          {
            q: 'Which interface languages does Nuxiva support?',
            a: 'The README lists English, Italian, French and Spanish and says the assistant answers in the language it is spoken to. PromptQuorum did not test other languages.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nuxiva is a recently updated, self-hosted Linux assistant with local models through Ollama, offline voice, Home Assistant and camera features, installed with one command. Against that, its license is free for personal home use only, business use needs a paid license without a published price, and the README\'s open-source label does not match the license text; PromptQuorum ran no tests, so performance, local-only operation and security claims are unverified. It suits home users with a spare Linux machine; anyone planning business use should obtain the commercial terms first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Maker\'s site](https://nunziotech.com/) and [terms](https://nunziotech.com/terms) — maker and governing law; read 25 December 2026.',
          '[Nuxiva README](https://github.com/AprileNunzio/Nuxiva) — features, requirements, install steps and ports.',
          '[LICENSE file](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0; read in full on 25 December 2026.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — version 5.8.30 of 15 December 2026 with Android and Windows client files.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LocalGhost Review](/power-local-llm/localghost-review) — a private personal AI server with an Android app.',
          '[Home Assistant Assist Review](/power-local-llm/home-assistant-assist-review) — a voice assistant built into Home Assistant.',
          '[Open Voice OS Review](/power-local-llm/openvoiceos-review) — a community open voice assistant platform.',
          '[Jarvis Review](/power-local-llm/isair-jarvis-review) — a local desktop voice assistant under a non-commercial license.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Nuxiva Review: Free for Home Use, a Paid License for Business',
      description: 'Nuxiva is a self-hosted Linux assistant using Ollama models. It is free for personal home use only; business use needs a separate paid license.',
      url: 'https://www.promptquorum.com/power-local-llm/nuxiva-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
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
        audienceType: 'Home users and self-hosters evaluating a Linux voice and smart-home assistant that runs local models and has a restricted license',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Nuxiva',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI assistant',
        },
        {
          '@type': 'Thing',
          name: 'Local voice assistant',
        },
        {
          '@type': 'Thing',
          name: 'Source-available license',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/nuxiva-review',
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
          name: 'Nuxiva Review',
          item: 'https://www.promptquorum.com/power-local-llm/nuxiva-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Nuxiva-Rezension: Kostenlos für zu Hause, kostenpflichtige Lizenz für Unternehmen',
    seoTitle: 'Nuxiva: Nur zu Hause kostenlos, beruflich lizenzpflichtig',
    intro: 'Nuxiva ist ein selbst gehosteter Assistent für Linux, der lokale Sprachmodelle über Ollama, Offline-Sprache, Home Assistant, Kameras und Agenten verbindet. Hersteller ist NunzioTech, das Projekt von Nunzio Aprile. Diese Rezension stützt sich auf die [Herstellerseite](https://nunziotech.com/), die README, die LICENSE-Datei und die Release-Seite, gelesen am 25. Dezember 2026; Version 5.8.30 erschien am 15. Dezember 2026. PromptQuorum hat Nuxiva weder installiert noch getestet.',
    metaDescription: 'Nuxiva ist ein selbst gehosteter Linux-Assistent mit Ollama-Modellen. Kostenlos nur privat zu Hause; für Unternehmen gilt eine Bezahllizenz.',
    twitterDescription: 'Nuxiva ist ein selbst gehosteter Linux-Assistent mit Ollama-Modellen. Kostenlos nur privat zu Hause; für Unternehmen gilt eine Bezahllizenz.',
    audience: 'Heimanwender und Selbsthoster, die wissen möchten, ob Nuxiva mit lokalen Modellen läuft, was die Installation erfordert, was die Lizenz erlaubt und wo Daten das Netzwerk verlassen können.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nuxiva Rezension',
    targetKeywords: [
      'nuxiva rezension',
      'nuxiva selbst gehosteter ki-assistent',
      'nuxiva lizenz',
      'nuxiva ollama home assistant',
      'lokaler ki-assistent für linux',
      'nuxiva vs localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva (Version 5.8.30, veröffentlicht am 15. Dezember 2026) ist ein selbst gehosteter Linux-Assistent, der lokale Modelle über Ollama ausführt; seine Lizenz ist nur für den privaten Gebrauch zu Hause kostenlos.** **Für die geschäftliche Nutzung braucht es eine eigene kostenpflichtige Lizenz, und die Lizenz selbst nennt sich „source-available“, nicht quelloffen.**',
    quickAnswerTop: {
      de: {
        question: 'Darf ich Nuxiva geschäftlich nutzen?',
        answer: 'Nicht unter der kostenlosen Lizenz. Laut LICENSE-Datei gilt die kostenlose Nutzung nur privat zu Hause, ein Geschäft von zu Hause aus zählt nicht als private Nutzung, und für kommerzielle Nutzung ist eine eigene schriftliche, kostenpflichtige Lizenz nötig, deren Preis nicht veröffentlicht ist.',
        bullets: [
          'Läuft auf Debian 12 oder Ubuntu 22.04+ (x86_64 oder arm64); eine GPU ist nicht erforderlich, die Mindestwerte stehen unter Anforderungen.',
          'Die Installation ist ein Befehl, der einen Commit festlegt und einen Fingerabdruck prüft; die Option --check testet vorab das System.',
          'Sprachmodelle laufen über Ollama; Cloud-Modelle sind optional. Die Admin-Anmeldung nutzt ein Linux-Konto über PAM.',
          'Für Windows und Android gibt es Client-Apps; der Server selbst zielt auf Linux.',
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
        label: 'Bevor Sie Nuxiva installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Nuxiva?',
        anchor: 'what-is-nuxiva',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Lokale Modelle und Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich Nuxiva eignet',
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
            text: 'Nuxiva ist ein selbst gehosteter Linux-Assistent mit lokalen Modellen über Ollama, Offline-Sprache, Home Assistant und Kameras, unter einer Lizenz, die nur für den privaten Gebrauch zu Hause kostenlos ist.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren es mit einem Befehl auf einem Debian- oder Ubuntu-Rechner und öffnen danach die Anzeige- und Admin-Seiten im Browser; Unternehmen brauchen eine eigene kostenpflichtige Lizenz.',
          },
        ],
        items: [
          'Pflege: Version 5.8.30 erschien laut GitHub-Releases-Seite am 15. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
          'Hersteller: NunzioTech (Nunzio Aprile); seine Nutzungsbedingungen nennen italienisches Recht und die Gerichte in Rom.',
          'Lizenz: Nuxiva Personal and Commercial License 1.0, kostenlos für den privaten Gebrauch zu Hause; geschäftliche Nutzung braucht eine Bezahllizenz; source-available, nicht quelloffen.',
          'Installation: ein Befehl unter Debian 12 oder Ubuntu 22.04+; keine GPU erforderlich.',
          'Grundlage: Herstellerseite, README, LICENSE und Release-Seite, gelesen am 25. Dezember 2026, ohne eigene Tests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Nuxiva weder installiert noch ausgeführt oder gemessen. Aussagen zu lokalem Betrieb, Sicherheit und Funktionen stammen vom Hersteller, aus am 25. Dezember 2026 gelesenen Seiten.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Nuxiva installieren',
        content: '**Nuxiva ist nur für den privaten Gebrauch zu Hause kostenlos, und die README nennt es quelloffen, obwohl die Lizenz das verneint.**',
        items: [
          'Was die Projektseite nicht in den Vordergrund stellt: Laut [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) ist ein Geschäft von zu Hause aus keine private Nutzung, und kommerzielle Nutzung braucht eine eigene kostenpflichtige Lizenz; ein Preis ist nicht veröffentlicht.',
          'Bekannte Grenzen: Die README nennt nur Debian 12 und Ubuntu 22.04+; Windows braucht WSL2 oder ein experimentelles Skript, und die Oberfläche gibt es auf Englisch, Italienisch, Französisch und Spanisch.',
          'Vorsicht: Die Ein-Zeilen-Installation führt ein heruntergeladenes Skript mit sudo aus; die README empfiehlt, install.sh herunterzuladen, zu lesen und mit --check zu starten, was das System prüft und nichts installiert.',
          'Alternativen: [LocalGhost](/de/power-local-llm/localghost-review) für einen privaten persönlichen KI-Server, [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review) für lokale Sprachsteuerung oder [Open Voice OS](/de/power-local-llm/openvoiceos-review) für einen offenen Sprachassistenten.',
          'Was diese Seite ergänzt: die Lizenzgrenzen, den Hardwarebedarf und die Installationsschritte an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Nuxiva weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'Was ist Nuxiva?',
        content: [
          '**Nuxiva ist ein selbst gehosteter Assistent, der einen Linux-Rechner oder einige Rechner in einen privaten Assistenten für Haushalt oder Arbeitsplatz verwandelt.** Laut README laufen Spracherkennung, Sprachsynthese, Gesichtserkennung, Sprachmodelle, Automatisierungen und Speicherung auf Hardware, die Ihnen gehört. Der Code liegt auf [GitHub](https://github.com/AprileNunzio/Nuxiva), die Seite des Herstellers ist [nunziotech.com](https://nunziotech.com/).',
          'Die README beschreibt eine Offline-Wake-Word- und Spracherkennung, lokale Modelle über Ollama mit optionalen Cloud-Anbietern, Home-Assistant-Anbindung, lokale Gesichtserkennung, Kameraaufzeichnung, einen MCP-Server und -Client, Agenten, die Aufgaben planen, sowie Clients für Android, Windows, Linux-Edge-Knoten und ESP32-Boards.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**Nuxiva wird unter Debian oder Ubuntu über ein Skript installiert; Android- und Windows-Clients kommen aus den GitHub-Releases.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            Option: 'Installation, Debian und Ubuntu',
            Bezug: 'Ein Befehl aus der [README](https://github.com/AprileNunzio/Nuxiva); braucht sudo',
          },
          {
            Option: 'Nur prüfen',
            Bezug: '`sudo bash install.sh --check` testet das System und installiert nichts',
          },
          {
            Option: 'Installation, Windows',
            Bezug: 'WSL2 oder das experimentelle `install.ps1`, laut README',
          },
          {
            Option: 'Android- und Windows-Clients',
            Bezug: '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            Option: 'Lizenz',
            Bezug: '[LICENSE-Datei](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            Option: 'Nutzungsbedingungen des Herstellers',
            Bezug: '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: 'Geprüfte Version: 5.8.30, laut GitHub-Releases-Seite am 15. Dezember 2026 veröffentlicht; das war zum Prüfzeitpunkt das jüngste Upstream-Update. Das Release listet eine Android-APK und eine Windows-Setup-Datei für die Clients; der Server wird über ein Terminal-Skript installiert, nicht über einen Installer zum Doppelklicken.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Nuxiva benötigt Debian 12 oder Ubuntu 22.04+ und einen Rechner mit mindestens 4 CPU-Kernen; eine GPU ist optional.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Angaben der Quellen': 'Debian 12 oder Ubuntu 22.04+',
          },
          {
            Punkt: 'Architektur',
            'Angaben der Quellen': 'x86_64 oder arm64',
          },
          {
            Punkt: 'CPU',
            'Angaben der Quellen': 'Minimum 4 Kerne; 8+ empfohlen',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Angaben der Quellen': 'Minimum 8 GB; 16-32 GB empfohlen',
          },
          {
            Punkt: 'Speicherplatz',
            'Angaben der Quellen': 'Minimum 30 GB; 100+ GB NVMe empfohlen',
          },
          {
            Punkt: 'GPU',
            'Angaben der Quellen': 'Nicht erforderlich (quantisierte CPU-Modelle); NVIDIA mit 8 GB+ VRAM empfohlen',
          },
          {
            Punkt: 'Ports',
            'Angaben der Quellen': '80 und 443 öffentlich; 8080 Admin, REST und MCP, nur private Netze',
          },
          {
            Punkt: 'Windows',
            'Angaben der Quellen': 'WSL2 oder das experimentelle `install.ps1`',
          },
        ],
        note: 'Kleinere Rechner können laut README einen entfernten Ollama-Knoten oder Cloud-Modelle nutzen. Die Admin-Anmeldung verwendet ein Linux-Administratorkonto über PAM.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus der Nuxiva-README; nichts davon wurde getestet.**',
        ],
        items: [
          '**Sprache und Gespräch.** Offline-Wake-Word und Spracherkennung, Sprachsynthese in vielen Sprachen, Sprechererkennung und fortlaufende Unterhaltung.',
          '**Modelle.** Eine Prioritätsliste, die lokale Ollama-Modelle mit optionalen Cloud-Anbietern mischt und bei einem Ausfall auf das nächste Modell wechselt.',
          '**Zuhause und Bildverarbeitung.** Home-Assistant-Anbindung, lokale Gesichtserkennung, Kameraverwaltung mit Netzwerk-Videorekorder und Handgestensteuerung.',
          '**Agenten und Werkzeuge.** Ein Agent mit Werkzeugen, der vor riskanten Aktionen nachfragt, Spezialisten-Agenten sowie ein MCP-Server auf Port 8080 und ein MCP-Client.',
          '**Clients.** Ein Web-Admin-Desktop, ein Kiosk-Display, eine Android-App, ein Windows-Desktop-Assistent, Linux-Edge-Knoten und ESP32-Satelliten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Lokale Modelle und Datenfluss',
        content: [
          '**Laut README laufen Sprachmodelle über Ollama auf dem Host oder auf einem Knoten, den Sie kontrollieren, und Cloud-Anbieter sind optional.** Cloud-Zugangsdaten liegen in einem verschlüsselten Tresor, und Datenschutzprofile können die Cloud-Nutzung je Aufgabe einschränken. Die README beschreibt außerdem die Verknüpfung mit Google-Konten, Messaging-Brücken und externe MCP-Server; jede Verbindung, die Sie hinzufügen, ist also ein Datenweg, den Sie prüfen sollten.',
          'Der Installer lädt Systempakete und Modelle herunter, und Updates kommen aus GitHub-Revisionen, deren CI-Prüfungen bestanden wurden. Laut README lauschen Admin-Desktop, REST-API und MCP-Server auf Port 8080 über HTTPS und sind nur für private Netze und VPNs gedacht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse; PromptQuorum hat weder den Code noch den Netzwerkverkehr von Nuxiva untersucht. Gesichtserkennung, Kameraaufzeichnung und Sprachfunktionen können Daten anderer Personen betreffen, etwa von Gästen, Nachbarn oder Kindern; es kann Datenschutzrecht gelten, prüfen Sie daher die örtlichen Regeln, bevor Sie sie einschalten.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Nuxiva eignet',
        items: [
          '**Heimanwender mit einem freien Linux-Rechner**, die einen privaten Sprach- und Smart-Home-Assistenten unter der kostenlosen privaten Lizenz wünschen.',
          '**Home-Assistant-Nutzer**, die neben ihrer bestehenden Installation eine Sprach-, Bild- und Agentenschicht wollen.',
          '**Bastler**, die mit einem Installationsskript mit Root-Rechten, systemd-Diensten und einem experimentellen Windows-Weg zurechtkommen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Geschäftliche Nutzung.** Die Lizenz verlangt für kommerzielle Nutzung eine eigene schriftliche, kostenpflichtige Lizenz; die gelesenen Seiten nennen dafür weder Preis noch Bedingungen.',
          '**Rein lokaler Betrieb.** Die README sagt, dass nichts das Netzwerk verlässt, solange Sie keinen externen Dienst verbinden; PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          '**Leistung.** Die Geschwindigkeitsangaben der README, etwa der Reflexpfad unter einer Millisekunde, wurden nicht gemessen; PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Oberflächensprachen.** Die README nennt Englisch, Italienisch, Französisch und Spanisch; PromptQuorum hat den Assistenten in anderen Sprachen nicht getestet.',
          '**Sicherheit.** Es wurde kein externes Audit gefunden; das Projekt bittet darum, Sicherheitslücken über einen privaten Kanal zu melden.',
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
            App: '[LocalGhost](/de/power-local-llm/localghost-review)',
            Plattformen: 'Linux, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Privater persönlicher KI-Server mit Android-App als einzigem Client',
          },
          {
            App: '[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)',
            Plattformen: 'Linux, Web, iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'In Home Assistant eingebauter Sprachassistent, lokal mit Whisper und Piper',
          },
          {
            App: '[Open Voice OS](/de/power-local-llm/openvoiceos-review)',
            Plattformen: 'Linux, Mac, Raspberry Pi, Docker',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Community-Plattform für Sprachassistenten mit optionalen lokalen Sprach-Engines',
          },
          {
            App: '[Jarvis (isair)](/de/power-local-llm/isair-jarvis-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Source-available (nicht kommerziell)',
            'Wichtigster Unterschied': 'Lokaler Desktop-Sprachassistent, kostenlos für nicht kommerzielle Nutzung',
          },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen auf der Seite jeder App, bevor Sie sich entscheiden; keine dieser Apps wurde im Vergleich zu Nuxiva getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Darf ich Nuxiva bei der Arbeit oder in einem Unternehmen nutzen?',
            a: 'Nicht unter der kostenlosen Lizenz. Die LICENSE-Datei gilt nur für die private Nutzung zu Hause, sagt, dass ein Geschäft von zu Hause aus keine private Nutzung ist, und verlangt für kommerzielle Nutzung eine eigene schriftliche, kostenpflichtige Lizenz; auf den gelesenen Seiten wurde kein Preis veröffentlicht.',
          },
          {
            q: 'Ist Nuxiva quelloffen?',
            a: 'Nach der eigenen Lizenz nicht. Die README sagt open-source, aber Abschnitt 8 der LICENSE nennt sie eine „source-available“-Lizenz mit Nutzungsbeschränkungen, weder die MIT-Lizenz noch eine von der OSI anerkannte Lizenz; frühere Releases unter MIT bleiben unter MIT.',
          },
          {
            q: 'Braucht Nuxiva eine GPU, und läuft es unter Windows?',
            a: 'Eine GPU ist nicht erforderlich; laut README laufen quantisierte CPU-Modelle, empfohlen wird eine NVIDIA-Karte. Der Server zielt auf Debian und Ubuntu; Windows braucht WSL2 oder ein experimentelles PowerShell-Skript, und ein Windows-Desktop-Assistent existiert als Client.',
          },
          {
            q: 'Welche Oberflächensprachen unterstützt Nuxiva?',
            a: 'Die README nennt Englisch, Italienisch, Französisch und Spanisch und sagt, der Assistent antworte in der Sprache, in der man ihn anspricht. PromptQuorum hat andere Sprachen nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Nuxiva ist ein kürzlich aktualisierter, selbst gehosteter Linux-Assistent mit lokalen Modellen über Ollama, Offline-Sprache sowie Home-Assistant- und Kamerafunktionen, installiert mit einem Befehl. Dagegen ist die Lizenz nur für den privaten Gebrauch zu Hause kostenlos, die geschäftliche Nutzung braucht eine Bezahllizenz ohne veröffentlichten Preis, und die Bezeichnung „open-source“ in der README passt nicht zum Lizenztext; PromptQuorum hat nichts getestet, daher sind Leistung, rein lokaler Betrieb und Sicherheit unbestätigt. Nuxiva eignet sich für Heimanwender mit einem freien Linux-Rechner; wer eine geschäftliche Nutzung plant, sollte zuerst die kommerziellen Bedingungen einholen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Herstellerseite](https://nunziotech.com/) und [Nutzungsbedingungen](https://nunziotech.com/terms) — Hersteller und anwendbares Recht; gelesen am 25. Dezember 2026.',
          '[Nuxiva-README](https://github.com/AprileNunzio/Nuxiva) — Funktionen, Anforderungen, Installationsschritte und Ports.',
          '[LICENSE-Datei](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0; am 25. Dezember 2026 vollständig gelesen.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — Version 5.8.30 vom 15. Dezember 2026 mit Android- und Windows-Client-Dateien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LocalGhost-Rezension](/de/power-local-llm/localghost-review) — ein privater persönlicher KI-Server mit Android-App.',
          '[Home-Assistant-Assist-Rezension](/de/power-local-llm/home-assistant-assist-review) — ein in Home Assistant eingebauter Sprachassistent.',
          '[Open-Voice-OS-Rezension](/de/power-local-llm/openvoiceos-review) — eine offene Community-Plattform für Sprachassistenten.',
          '[Jarvis-Rezension](/de/power-local-llm/isair-jarvis-review) — ein lokaler Desktop-Sprachassistent unter einer nicht kommerziellen Lizenz.',
          '[Verzeichnis lokaler KI-Software](/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Reseña de Nuxiva: gratis para uso doméstico, licencia de pago para empresas',
    seoTitle: 'Nuxiva: gratis solo para casa, de pago para trabajar',
    intro: 'Nuxiva es un asistente autoalojado para Linux que combina modelos de lenguaje locales con Ollama, voz sin conexión, Home Assistant, cámaras y agentes. Lo crea NunzioTech, el proyecto de Nunzio Aprile. Esta reseña se basa en el [sitio del creador](https://nunziotech.com/), el README, el archivo LICENSE y la página de versiones, leídos el 25 de diciembre de 2026; la versión 5.8.30 se publicó el 15 de diciembre de 2026. PromptQuorum no ha instalado ni probado Nuxiva.',
    metaDescription: 'Nuxiva es un asistente autoalojado para Linux con modelos de Ollama. Gratis solo para uso personal en casa; para empresas exige licencia de pago.',
    twitterDescription: 'Nuxiva es un asistente autoalojado para Linux con modelos de Ollama. Gratis solo para uso personal en casa; para empresas exige licencia de pago.',
    audience: 'Usuarios domésticos y autoalojadores que quieren saber si Nuxiva funciona con modelos locales, qué necesita para instalarse, qué permite su licencia y por dónde pueden salir los datos de la red.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Nuxiva',
    targetKeywords: [
      'reseña de nuxiva',
      'nuxiva asistente de ia autoalojado',
      'licencia de nuxiva',
      'nuxiva ollama home assistant',
      'asistente de ia local para linux',
      'nuxiva vs localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva (versión 5.8.30, publicada el 15 de diciembre de 2026) es un asistente autoalojado para Linux que ejecuta modelos locales con Ollama, y su licencia es gratuita solo para uso personal en casa.** **El uso empresarial requiere una licencia de pago aparte, y la propia licencia dice que es «source-available», no de código abierto.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar Nuxiva en mi negocio?',
        answer: 'No con la licencia gratuita. Según su archivo LICENSE, la concesión gratuita cubre solo el uso personal en casa, llevar un negocio desde casa no cuenta como uso personal y el uso comercial exige una licencia de pago por escrito aparte, cuyo precio no se publica.',
        bullets: [
          'Funciona en Debian 12 o Ubuntu 22.04+ (x86_64 o arm64); no hace falta GPU y los mínimos de hardware figuran en Requisitos.',
          'La instalación es un solo comando que fija un commit y comprueba una huella; la opción --check prueba antes el sistema.',
          'Los modelos de lenguaje se ejecutan con Ollama; los modelos en la nube son opcionales. El acceso de administrador usa una cuenta de Linux mediante PAM.',
          'Hay apps cliente para Windows y Android; el servidor en sí apunta a Linux.',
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
        label: 'Antes de instalar Nuxiva',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Nuxiva?',
        anchor: 'what-is-nuxiva',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Modelos locales y flujo de datos',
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
            text: 'Nuxiva es un asistente autoalojado para Linux con modelos locales mediante Ollama, voz sin conexión, Home Assistant y cámaras, bajo una licencia gratuita solo para uso personal en casa.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas en un equipo con Debian o Ubuntu con un solo comando y luego abres sus páginas de pantalla y de administración en el navegador; las empresas necesitan una licencia de pago aparte.',
          },
        ],
        items: [
          'Mantenimiento: la versión 5.8.30 se publicó el 15 de diciembre de 2026 según la página de versiones de GitHub, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Creador: NunzioTech (Nunzio Aprile); sus términos citan la ley italiana y los tribunales de Roma.',
          'Licencia: Nuxiva Personal and Commercial License 1.0, gratuita para uso personal en casa; el uso empresarial requiere una licencia de pago; source-available, no código abierto.',
          'Instalación: un comando en Debian 12 o Ubuntu 22.04+; sin GPU obligatoria.',
          'Base: el sitio del creador, el README, LICENSE y la página de versiones, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Nuxiva. Las afirmaciones sobre funcionamiento local, seguridad y funciones son del propio creador, tomadas de páginas leídas el 25 de diciembre de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Nuxiva',
        content: '**Nuxiva es gratuito solo para uso personal en casa, y el README lo llama de código abierto aunque la licencia dice que no lo es.**',
        items: [
          'Lo que la página del proyecto no destaca: según [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE), llevar un negocio desde casa no es uso personal y el uso comercial necesita una licencia de pago aparte; no se publica ningún precio.',
          'Límites conocidos: el README nombra solo Debian 12 y Ubuntu 22.04+; Windows necesita WSL2 o un script experimental, y la interfaz se ofrece en inglés, italiano, francés y español.',
          'Ten cuidado: la instalación de una línea ejecuta con sudo un script descargado; el README sugiere descargar install.sh, leerlo y ejecutarlo con --check, que prueba el sistema y no instala nada.',
          'Alternativas: [LocalGhost](/es/power-local-llm/localghost-review) para un servidor de IA personal privado, [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) para el control por voz local o [Open Voice OS](/es/power-local-llm/openvoiceos-review) para un asistente de voz abierto.',
          'Lo que añade esta página: los límites de la licencia, los requisitos de hardware y los pasos de instalación en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nuxiva.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: '¿Qué es Nuxiva?',
        content: [
          '**Nuxiva es un asistente autoalojado que convierte un equipo Linux, o unos pocos, en un asistente privado para un hogar o un lugar de trabajo.** Según el README, el reconocimiento de voz, la síntesis de voz, el reconocimiento facial, los modelos de lenguaje, las automatizaciones y el almacenamiento se ejecutan en hardware que es tuyo. El código está en [GitHub](https://github.com/AprileNunzio/Nuxiva) y el sitio del creador es [nunziotech.com](https://nunziotech.com/).',
          'El README describe una palabra de activación y un motor de voz sin conexión, modelos locales con Ollama y proveedores en la nube opcionales, integración con Home Assistant, reconocimiento facial local, grabación de cámaras, un servidor y un cliente MCP, agentes que planifican tareas y clientes para Android, Windows, nodos Linux periféricos y placas ESP32.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Cómo obtenerlo',
        content: [
          '**Nuxiva se instala en Debian o Ubuntu con un script, y los clientes de Android y Windows salen de sus versiones en GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            'Opción': 'Instalación, Debian y Ubuntu',
            'Cómo obtenerlo': 'Un comando del [README](https://github.com/AprileNunzio/Nuxiva); requiere sudo',
          },
          {
            'Opción': 'Solo comprobar',
            'Cómo obtenerlo': '`sudo bash install.sh --check` prueba el sistema y no instala nada',
          },
          {
            'Opción': 'Instalación, Windows',
            'Cómo obtenerlo': 'WSL2 o el `install.ps1` experimental, según el README',
          },
          {
            'Opción': 'Clientes de Android y Windows',
            'Cómo obtenerlo': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            'Opción': 'Licencia',
            'Cómo obtenerlo': '[Archivo LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            'Opción': 'Términos del creador',
            'Cómo obtenerlo': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: 'Versión revisada: 5.8.30, publicada el 15 de diciembre de 2026 según la página de versiones de GitHub, que es la última actualización del proyecto en el momento de la comprobación. La versión lista un APK de Android y un archivo de instalación de Windows para los clientes; el servidor se instala con un script de terminal, no con un instalador de doble clic.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Nuxiva necesita Debian 12 o Ubuntu 22.04+ y un equipo con al menos 4 núcleos de CPU; la GPU es opcional.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'Debian 12 o Ubuntu 22.04+',
          },
          {
            Elemento: 'Arquitectura',
            'Lo que dicen las fuentes': 'x86_64 o arm64',
          },
          {
            Elemento: 'CPU',
            'Lo que dicen las fuentes': 'Mínimo 4 núcleos; se recomiendan 8 o más',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'Mínimo 8 GB; se recomiendan 16-32 GB',
          },
          {
            Elemento: 'Almacenamiento',
            'Lo que dicen las fuentes': 'Mínimo 30 GB; se recomiendan 100+ GB NVMe',
          },
          {
            Elemento: 'GPU',
            'Lo que dicen las fuentes': 'No obligatoria (modelos cuantizados en CPU); se recomienda NVIDIA con 8 GB+ de VRAM',
          },
          {
            Elemento: 'Puertos',
            'Lo que dicen las fuentes': '80 y 443 públicos; 8080 admin, REST y MCP, solo redes privadas',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'WSL2 o el `install.ps1` experimental',
          },
        ],
        note: 'Los equipos más pequeños pueden usar un nodo Ollama remoto o modelos en la nube, según el README. El acceso de administrador usa una cuenta de administrador de Linux mediante PAM.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede del README de Nuxiva; ninguno se ha probado.**',
        ],
        items: [
          '**Voz y conversación.** Palabra de activación y reconocimiento de voz sin conexión, síntesis de voz en muchos idiomas, reconocimiento de hablante y conversación continua.',
          '**Modelos.** Una lista de prioridad que mezcla modelos locales de Ollama con proveedores en la nube opcionales y pasa al siguiente modelo cuando uno falla.',
          '**Casa y visión.** Integración con Home Assistant, reconocimiento facial local, gestión de cámaras con grabador de vídeo en red y control por gestos de la mano.',
          '**Agentes y herramientas.** Un agente que usa herramientas y pide confirmación antes de acciones de riesgo, agentes especialistas, un servidor MCP en el puerto 8080 y un cliente MCP.',
          '**Clientes.** Un escritorio de administración web, una pantalla tipo quiosco, una app de Android, un asistente de escritorio para Windows, nodos Linux periféricos y satélites ESP32.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Modelos locales y flujo de datos',
        content: [
          '**Según el README, los modelos de lenguaje se ejecutan con Ollama en el equipo o en un nodo que controlas, y los proveedores en la nube son opcionales.** Las credenciales de la nube están en una bóveda cifrada y los perfiles de privacidad pueden limitar el uso de la nube por tarea. El README también describe la vinculación de cuentas de Google, puentes de mensajería y servidores MCP externos, así que cada conexión que añadas es una ruta de datos que conviene revisar.',
          'El instalador descarga paquetes del sistema y modelos, y las actualizaciones vienen de revisiones de GitHub cuyas comprobaciones de CI han pasado. Según el README, el escritorio de administración, la API REST y el servidor MCP escuchan en el puerto 8080 mediante HTTPS y están pensados solo para redes privadas y VPN.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría; PromptQuorum no ha inspeccionado el código ni el tráfico de red de Nuxiva. El reconocimiento facial, la grabación de cámaras y las funciones de voz pueden afectar a datos de otras personas, como invitados, vecinos o niños; puede aplicarse la normativa de protección de datos, así que consulta las normas locales antes de activarlas.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios domésticos con un equipo Linux libre** que quieren un asistente privado de voz y hogar inteligente bajo la licencia personal gratuita.',
          '**Usuarios de Home Assistant** que quieren una capa de voz, visión y agentes junto a su instalación actual.',
          '**Aficionados al bricolaje técnico** cómodos con un script de instalación con permisos de root, servicios systemd y una vía experimental para Windows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Uso empresarial.** La licencia exige una licencia de pago por escrito aparte para el uso comercial; las páginas leídas no dan precio ni condiciones.',
          '**Funcionamiento solo local.** El README dice que nada sale de la red salvo que conectes un servicio externo; PromptQuorum no comprobó el tráfico de red.',
          '**Rendimiento.** Las cifras de velocidad del README, como la ruta de reflejo de menos de un milisegundo, no se midieron; PromptQuorum no ejecutó tareas.',
          '**Idiomas de la interfaz.** El README lista inglés, italiano, francés y español; PromptQuorum no probó el asistente en otros idiomas.',
          '**Seguridad.** No se encontró ninguna auditoría externa; el proyecto pide notificar las vulnerabilidades por un canal privado.',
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
            App: '[LocalGhost](/es/power-local-llm/localghost-review)',
            Plataformas: 'Linux, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Servidor de IA personal privado con una app de Android como único cliente',
          },
          {
            App: '[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)',
            Plataformas: 'Linux, Web, iOS, Android',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Asistente de voz integrado en Home Assistant, local con Whisper y Piper',
          },
          {
            App: '[Open Voice OS](/es/power-local-llm/openvoiceos-review)',
            Plataformas: 'Linux, Mac, Raspberry Pi, Docker',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Plataforma comunitaria de asistentes de voz con motores de voz locales opcionales',
          },
          {
            App: '[Jarvis (isair)](/es/power-local-llm/isair-jarvis-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Source-available (no comercial)',
            'Diferencia clave': 'Asistente de voz local de escritorio, gratis para uso no comercial',
          },
        ],
        note: 'Consulta el precio, la licencia y las plataformas actuales en la página de cada app antes de decidir; ninguna de ellas se probó frente a Nuxiva.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Nuxiva en el trabajo o en una empresa?',
            a: 'No con la licencia gratuita. El archivo LICENSE cubre solo el uso personal en casa, dice que llevar un negocio desde casa no es uso personal y exige una licencia de pago por escrito aparte para el uso comercial; en las páginas leídas no se publicó ningún precio.',
          },
          {
            q: '¿Nuxiva es de código abierto?',
            a: 'No según su propia licencia. El README dice open-source, pero la sección 8 de LICENSE la llama una licencia «source-available» con restricciones de uso, no la licencia MIT ni una licencia aprobada por la OSI; las versiones anteriores distribuidas con MIT siguen bajo MIT.',
          },
          {
            q: '¿Nuxiva necesita GPU y funciona en Windows?',
            a: 'No hace falta GPU; el README dice que funcionan modelos cuantizados en CPU y recomienda una NVIDIA. El servidor apunta a Debian y Ubuntu; Windows necesita WSL2 o un script de PowerShell experimental, y existe un asistente de escritorio para Windows como cliente.',
          },
          {
            q: '¿Qué idiomas de interfaz admite Nuxiva?',
            a: 'El README lista inglés, italiano, francés y español y dice que el asistente responde en el idioma en que se le habla. PromptQuorum no probó otros idiomas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Nuxiva es un asistente autoalojado para Linux actualizado hace poco, con modelos locales mediante Ollama, voz sin conexión y funciones de Home Assistant y cámaras, que se instala con un comando. En contra, su licencia es gratuita solo para uso personal en casa, el uso empresarial necesita una licencia de pago sin precio publicado, y la etiqueta «open-source» del README no coincide con el texto de la licencia; PromptQuorum no hizo pruebas, así que el rendimiento, el funcionamiento solo local y la seguridad no están verificados. Encaja con usuarios domésticos que tengan un equipo Linux libre; quien piense en un uso empresarial debería pedir antes las condiciones comerciales.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio del creador](https://nunziotech.com/) y [términos](https://nunziotech.com/terms) — creador y ley aplicable; leído el 25 de diciembre de 2026.',
          '[README de Nuxiva](https://github.com/AprileNunzio/Nuxiva) — funciones, requisitos, pasos de instalación y puertos.',
          '[Archivo LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0; leído completo el 25 de diciembre de 2026.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — versión 5.8.30 del 15 de diciembre de 2026 con archivos de cliente para Android y Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LocalGhost](/es/power-local-llm/localghost-review) — un servidor de IA personal privado con app de Android.',
          '[Reseña de Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) — un asistente de voz integrado en Home Assistant.',
          '[Reseña de Open Voice OS](/es/power-local-llm/openvoiceos-review) — una plataforma comunitaria abierta de asistentes de voz.',
          '[Reseña de Jarvis](/es/power-local-llm/isair-jarvis-review) — un asistente de voz local de escritorio con licencia no comercial.',
          '[Directorio de software de IA local](/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Test de Nuxiva : gratuit à la maison, licence payante pour les entreprises',
    seoTitle: 'Nuxiva : gratuit à domicile seulement, payant au travail',
    intro: 'Nuxiva est un assistant auto-hébergé pour Linux qui réunit des modèles de langage locaux via Ollama, la voix hors ligne, Home Assistant, des caméras et des agents. Il est édité par NunzioTech, le projet de Nunzio Aprile. Cet article s’appuie sur le [site de l’éditeur](https://nunziotech.com/), le README, le fichier LICENSE et la page des versions, lus le 25 décembre 2026 ; la version 5.8.30 est sortie le 15 décembre 2026. PromptQuorum n’a ni installé ni testé Nuxiva.',
    metaDescription: 'Nuxiva est un assistant Linux auto-hébergé avec des modèles Ollama. Gratuit pour un usage personnel à domicile ; l’usage pro exige une licence payante.',
    twitterDescription: 'Nuxiva est un assistant Linux auto-hébergé avec des modèles Ollama. Gratuit pour un usage personnel à domicile ; l’usage pro exige une licence payante.',
    audience: 'Particuliers et auto-hébergeurs qui veulent savoir si Nuxiva fonctionne avec des modèles locaux, ce qu’il faut pour l’installer, ce que permet sa licence et par où les données peuvent quitter le réseau.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test de Nuxiva',
    targetKeywords: [
      'test nuxiva',
      'nuxiva assistant ia auto-hébergé',
      'licence nuxiva',
      'nuxiva ollama home assistant',
      'assistant ia local pour linux',
      'nuxiva vs localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva (version 5.8.30, sortie le 15 décembre 2026) est un assistant Linux auto-hébergé qui exécute des modèles locaux via Ollama, et sa licence n’est gratuite que pour un usage personnel à domicile.** **L’usage professionnel exige une licence payante distincte, et la licence elle-même se déclare « source-available », pas open source.**',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je utiliser Nuxiva pour mon entreprise ?',
        answer: 'Pas avec la licence gratuite. Selon son fichier LICENSE, la concession gratuite ne couvre que l’usage personnel à domicile, exploiter une activité depuis chez soi ne compte pas comme usage personnel, et l’usage commercial exige une licence payante distincte, par écrit, dont le prix n’est pas publié.',
        bullets: [
          'Fonctionne sous Debian 12 ou Ubuntu 22.04+ (x86_64 ou arm64) ; aucun GPU n’est requis et les minimums matériels figurent dans les prérequis.',
          'L’installation tient en une commande qui fixe un commit et vérifie une empreinte ; l’option --check teste d’abord le système.',
          'Les modèles de langage tournent via Ollama ; les modèles cloud sont facultatifs. La connexion admin utilise un compte Linux via PAM.',
          'Des applications clientes existent pour Windows et Android ; le serveur lui-même vise Linux.',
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
        label: 'Avant d’installer Nuxiva',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Nuxiva ?',
        anchor: 'what-is-nuxiva',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Modèles locaux et flux de données',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse-t-il',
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
            text: 'Nuxiva est un assistant Linux auto-hébergé avec des modèles locaux via Ollama, la voix hors ligne, Home Assistant et des caméras, sous une licence gratuite uniquement pour un usage personnel à domicile.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez sur une machine Debian ou Ubuntu avec une seule commande, puis vous ouvrez ses pages d’affichage et d’administration dans un navigateur ; les entreprises ont besoin d’une licence payante distincte.',
          },
        ],
        items: [
          'Maintenance : la version 5.8.30 est sortie le 15 décembre 2026 selon la page des versions GitHub, donc aucun avertissement de projet abandonné ne s’applique.',
          'Éditeur : NunzioTech (Nunzio Aprile) ; ses conditions citent le droit italien et les tribunaux de Rome.',
          'Licence : Nuxiva Personal and Commercial License 1.0, gratuite pour un usage personnel à domicile ; l’usage professionnel exige une licence payante ; source-available, pas open source.',
          'Installation : une commande sous Debian 12 ou Ubuntu 22.04+ ; sans GPU obligatoire.',
          'Base : le site de l’éditeur, le README, LICENSE et la page des versions, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Nuxiva. Les affirmations sur le fonctionnement local, la sécurité et les fonctions viennent de l’éditeur, dans des pages lues le 25 décembre 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Nuxiva',
        content: '**Nuxiva n’est gratuit que pour un usage personnel à domicile, et le README le dit open source alors que la licence affirme le contraire.**',
        items: [
          'Ce que la page du projet ne met pas en avant : selon [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE), exploiter une activité depuis chez soi n’est pas un usage personnel, et l’usage commercial exige une licence payante distincte ; aucun prix n’est publié.',
          'Limites connues : le README ne cite que Debian 12 et Ubuntu 22.04+ ; Windows exige WSL2 ou un script expérimental, et l’interface existe en anglais, italien, français et espagnol.',
          'Prudence : l’installation en une ligne exécute avec sudo un script téléchargé ; le README suggère de télécharger install.sh, de le lire puis de le lancer avec --check, qui teste le système sans rien installer.',
          'Alternatives : [LocalGhost](/fr/power-local-llm/localghost-review) pour un serveur d’IA personnel privé, [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) pour la commande vocale locale ou [Open Voice OS](/fr/power-local-llm/openvoiceos-review) pour un assistant vocal ouvert.',
          'Ce que cette page apporte : les limites de la licence, les besoins matériels et les étapes d’installation au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Nuxiva.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'Qu’est-ce que Nuxiva ?',
        content: [
          '**Nuxiva est un assistant auto-hébergé qui transforme une machine Linux, ou quelques machines, en assistant privé pour un foyer ou un lieu de travail.** Selon le README, la reconnaissance vocale, la synthèse vocale, la reconnaissance faciale, les modèles de langage, les automatisations et le stockage tournent sur du matériel qui vous appartient. Le code est sur [GitHub](https://github.com/AprileNunzio/Nuxiva) et le site de l’éditeur est [nunziotech.com](https://nunziotech.com/).',
          'Le README décrit un mot d’éveil et un moteur vocal hors ligne, des modèles locaux via Ollama avec des fournisseurs cloud facultatifs, l’intégration à Home Assistant, la reconnaissance faciale locale, l’enregistrement des caméras, un serveur et un client MCP, des agents qui planifient des tâches, ainsi que des clients pour Android, Windows, des nœuds Linux en périphérie et des cartes ESP32.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**Nuxiva s’installe sous Debian ou Ubuntu avec un script, et les clients Android et Windows viennent de ses versions GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            Option: 'Installation, Debian et Ubuntu',
            'Comment l’obtenir': 'Une commande du [README](https://github.com/AprileNunzio/Nuxiva) ; exige sudo',
          },
          {
            Option: 'Vérifier seulement',
            'Comment l’obtenir': '`sudo bash install.sh --check` teste le système sans rien installer',
          },
          {
            Option: 'Installation, Windows',
            'Comment l’obtenir': 'WSL2 ou le `install.ps1` expérimental, selon le README',
          },
          {
            Option: 'Clients Android et Windows',
            'Comment l’obtenir': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            Option: 'Licence',
            'Comment l’obtenir': '[Fichier LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            Option: 'Conditions de l’éditeur',
            'Comment l’obtenir': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: 'Version examinée : 5.8.30, publiée le 15 décembre 2026 selon la page des versions GitHub, soit la dernière mise à jour du projet au moment de la vérification. La version liste un APK Android et un fichier d’installation Windows pour les clients ; le serveur s’installe par un script de terminal, pas par un installeur à double-clic.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Nuxiva demande Debian 12 ou Ubuntu 22.04+ et une machine avec au moins 4 cœurs de CPU ; le GPU est facultatif.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Debian 12 ou Ubuntu 22.04+',
          },
          {
            'Élément': 'Architecture',
            'Ce que disent les sources': 'x86_64 ou arm64',
          },
          {
            'Élément': 'CPU',
            'Ce que disent les sources': 'Minimum 4 cœurs ; 8 ou plus recommandés',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Minimum 8 Go ; 16-32 Go recommandés',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'Minimum 30 Go ; 100+ Go NVMe recommandés',
          },
          {
            'Élément': 'GPU',
            'Ce que disent les sources': 'Non requis (modèles quantifiés sur CPU) ; NVIDIA avec 8 Go+ de VRAM recommandé',
          },
          {
            'Élément': 'Ports',
            'Ce que disent les sources': '80 et 443 publics ; 8080 admin, REST et MCP, réseaux privés seulement',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'WSL2 ou le `install.ps1` expérimental',
          },
        ],
        note: 'Les machines plus petites peuvent utiliser un nœud Ollama distant ou des modèles cloud, selon le README. La connexion admin utilise un compte administrateur Linux via PAM.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du README de Nuxiva ; aucun n’a été testé.**',
        ],
        items: [
          '**Voix et conversation.** Mot d’éveil et reconnaissance vocale hors ligne, synthèse vocale en de nombreuses langues, reconnaissance du locuteur et conversation continue.',
          '**Modèles.** Une liste de priorité qui mêle des modèles Ollama locaux et des fournisseurs cloud facultatifs, et passe au modèle suivant en cas d’échec.',
          '**Maison et vision.** Intégration à Home Assistant, reconnaissance faciale locale, gestion des caméras avec enregistreur vidéo réseau et commande par gestes de la main.',
          '**Agents et outils.** Un agent qui utilise des outils et demande confirmation avant les actions risquées, des agents spécialisés, un serveur MCP sur le port 8080 et un client MCP.',
          '**Clients.** Un bureau d’administration web, un affichage de type kiosque, une application Android, un assistant de bureau Windows, des nœuds Linux en périphérie et des satellites ESP32.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Modèles locaux et flux de données',
        content: [
          '**Selon le README, les modèles de langage tournent via Ollama sur l’hôte ou sur un nœud que vous contrôlez, et les fournisseurs cloud sont facultatifs.** Les identifiants cloud sont dans un coffre chiffré, et des profils de confidentialité peuvent limiter l’usage du cloud par tâche. Le README décrit aussi la liaison de comptes Google, des passerelles de messagerie et des serveurs MCP externes : chaque connexion que vous ajoutez est donc un flux de données à vérifier.',
          'L’installeur télécharge des paquets système et des modèles, et les mises à jour viennent de révisions GitHub dont les contrôles de CI ont réussi. Selon le README, le bureau d’administration, l’API REST et le serveur MCP écoutent sur le port 8080 en HTTPS et sont réservés aux réseaux privés et aux VPN.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des affirmations de l’éditeur, pas des résultats d’audit ; PromptQuorum n’a inspecté ni le code ni le trafic réseau de Nuxiva. La reconnaissance faciale, l’enregistrement des caméras et les fonctions vocales peuvent concerner des données d’autres personnes, comme des invités, des voisins ou des enfants ; le droit de la protection des données peut s’appliquer, vérifiez donc les règles locales avant de les activer.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse-t-il',
        items: [
          '**Les particuliers avec une machine Linux disponible** qui veulent un assistant vocal et domotique privé sous la licence personnelle gratuite.',
          '**Les utilisateurs de Home Assistant** qui veulent une couche voix, vision et agents à côté de leur installation.',
          '**Les bricoleurs** à l’aise avec un script d’installation en root, des services systemd et une voie Windows expérimentale.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Usage professionnel.** La licence exige une licence payante distincte, par écrit, pour l’usage commercial ; les pages lues n’en donnent ni le prix ni les conditions.',
          '**Fonctionnement strictement local.** Le README dit que rien ne quitte le réseau tant que vous ne connectez pas un service externe ; PromptQuorum n’a pas vérifié le trafic réseau.',
          '**Performances.** Les chiffres de vitesse du README, comme la voie réflexe de moins d’une milliseconde, n’ont pas été mesurés ; PromptQuorum n’a exécuté aucune tâche.',
          '**Langues de l’interface.** Le README liste l’anglais, l’italien, le français et l’espagnol ; PromptQuorum n’a pas testé l’assistant dans d’autres langues.',
          '**Sécurité.** Aucun audit externe n’a été trouvé ; le projet demande de signaler les vulnérabilités par un canal privé.',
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
            Application: '[LocalGhost](/fr/power-local-llm/localghost-review)',
            Plateformes: 'Linux, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Serveur d’IA personnel privé avec une app Android comme seul client',
          },
          {
            Application: '[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)',
            Plateformes: 'Linux, Web, iOS, Android',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Assistant vocal intégré à Home Assistant, local avec Whisper et Piper',
          },
          {
            Application: '[Open Voice OS](/fr/power-local-llm/openvoiceos-review)',
            Plateformes: 'Linux, Mac, Raspberry Pi, Docker',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Plateforme communautaire d’assistants vocaux avec moteurs vocaux locaux facultatifs',
          },
          {
            Application: '[Jarvis (isair)](/fr/power-local-llm/isair-jarvis-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Source-available (non commercial)',
            'Différence principale': 'Assistant vocal local de bureau, gratuit pour un usage non commercial',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels sur la page de chaque application avant de choisir ; aucune n’a été testée face à Nuxiva.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser Nuxiva au travail ou en entreprise ?',
            a: 'Pas avec la licence gratuite. Le fichier LICENSE ne couvre que l’usage personnel à domicile, précise qu’exploiter une activité depuis chez soi n’est pas un usage personnel et exige une licence payante distincte, par écrit, pour l’usage commercial ; aucun prix n’a été publié dans les pages lues.',
          },
          {
            q: 'Nuxiva est-il open source ?',
            a: 'Pas selon sa propre licence. Le README dit open-source, mais la section 8 de LICENSE la qualifie de licence « source-available » avec restrictions d’usage, ni la licence MIT ni une licence approuvée par l’OSI ; les versions antérieures distribuées sous MIT restent sous MIT.',
          },
          {
            q: 'Nuxiva exige-t-il un GPU, et fonctionne-t-il sous Windows ?',
            a: 'Aucun GPU n’est requis ; le README indique que des modèles quantifiés tournent sur CPU et recommande une carte NVIDIA. Le serveur vise Debian et Ubuntu ; Windows exige WSL2 ou un script PowerShell expérimental, et un assistant de bureau Windows existe comme client.',
          },
          {
            q: 'Quelles langues d’interface Nuxiva prend-il en charge ?',
            a: 'Le README liste l’anglais, l’italien, le français et l’espagnol et dit que l’assistant répond dans la langue dans laquelle on lui parle. PromptQuorum n’a pas testé d’autres langues.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nuxiva est un assistant Linux auto-hébergé récemment mis à jour, avec des modèles locaux via Ollama, la voix hors ligne et des fonctions Home Assistant et caméras, installé en une commande. En contrepartie, sa licence n’est gratuite que pour un usage personnel à domicile, l’usage professionnel exige une licence payante sans prix publié, et l’étiquette « open-source » du README ne correspond pas au texte de la licence ; PromptQuorum n’a rien testé, donc les performances, le fonctionnement strictement local et la sécurité ne sont pas vérifiés. Il convient aux particuliers qui ont une machine Linux disponible ; qui envisage un usage professionnel devrait d’abord obtenir les conditions commerciales.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de l’éditeur](https://nunziotech.com/) et [conditions](https://nunziotech.com/terms) — éditeur et droit applicable ; lus le 25 décembre 2026.',
          '[README de Nuxiva](https://github.com/AprileNunzio/Nuxiva) — fonctions, prérequis, étapes d’installation et ports.',
          '[Fichier LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0 ; lu en entier le 25 décembre 2026.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — version 5.8.30 du 15 décembre 2026 avec des fichiers clients Android et Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de LocalGhost](/fr/power-local-llm/localghost-review) — un serveur d’IA personnel privé avec une app Android.',
          '[Test de Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) — un assistant vocal intégré à Home Assistant.',
          '[Test d’Open Voice OS](/fr/power-local-llm/openvoiceos-review) — une plateforme communautaire ouverte d’assistants vocaux.',
          '[Test de Jarvis](/fr/power-local-llm/isair-jarvis-review) — un assistant vocal local de bureau sous licence non commerciale.',
          '[Annuaire des logiciels d’IA locale](/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Nuxivaレビュー：自宅利用は無料、業務利用は有料ライセンスが必要',
    seoTitle: 'Nuxivaレビュー：無料は自宅利用のみ、業務は有料',
    intro: 'Nuxivaは、Ollama経由のローカル言語モデル、オフライン音声、Home Assistant、カメラ、エージェントをまとめたLinux向けのセルフホスト型アシスタントです。開発元はNunzio Aprile氏のプロジェクトであるNunzioTechです。このレビューは、[開発元のサイト](https://nunziotech.com/)、README、LICENSEファイル、リリースページを2026年12月25日に確認した内容に基づきます。バージョン5.8.30は2026年12月15日に公開されました。PromptQuorumはNuxivaをインストールも検証もしていません。',
    metaDescription: 'NuxivaはOllamaのモデルを使うLinux向けセルフホスト型アシスタント。無料なのは自宅での個人利用のみで、業務利用には別途有料ライセンスが必要です。',
    twitterDescription: 'NuxivaはOllamaのモデルを使うLinux向けセルフホスト型アシスタント。無料なのは自宅での個人利用のみで、業務利用には別途有料ライセンスが必要です。',
    audience: 'Nuxivaがローカルモデルで動くか、導入に何が必要か、ライセンスで何が許されるか、データがネットワークの外へ出る箇所はどこかを知りたい家庭ユーザーとセルフホスト利用者。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nuxivaレビュー',
    targetKeywords: [
      'nuxivaレビュー',
      'nuxiva セルフホスト aiアシスタント',
      'nuxiva ライセンス',
      'nuxiva ollama home assistant',
      'linux向け ローカルaiアシスタント',
      'nuxiva localghost 比較',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva（バージョン5.8.30、2026年12月15日公開）は、Ollama経由でローカルモデルを動かすLinux向けのセルフホスト型アシスタントで、ライセンスで無料なのは自宅での個人利用に限られます。** **業務利用には別途有料ライセンスが必要で、ライセンス自体が「オープンソースではなくソースが閲覧可能（source-available）」と述べています。**',
    quickAnswerTop: {
      ja: {
        question: 'Nuxivaを仕事で使えますか？',
        answer: '無料ライセンスでは使えません。LICENSEファイルによれば、無料で許されるのは自宅での個人利用だけで、自宅から事業を行うことは個人利用に含まれず、商用利用には別途書面による有料ライセンスが必要です。その価格は公開されていません。',
        bullets: [
          'Debian 12またはUbuntu 22.04以降（x86_64またはarm64）で動作し、GPUは不要で、ハードウェアの最小要件は「必要環境」に記載しています。',
          'インストールはコミットを固定してフィンガープリントを確認する1つのコマンドで、--checkオプションで事前にシステムを確認できます。',
          '言語モデルはOllama経由で動き、クラウドモデルは任意です。管理者のサインインにはPAM経由のLinuxアカウントを使います。',
          'WindowsとAndroid向けにはクライアントアプリがあり、サーバー自体はLinux向けです。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Nuxivaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Nuxivaとは',
        anchor: 'what-is-nuxiva',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'ローカルモデルとデータの流れ',
        anchor: 'privacy',
      },
      {
        label: 'こんな人向け',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替',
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
            text: 'Nuxivaは、Ollama経由のローカルモデル、オフライン音声、Home Assistant、カメラを備えたLinux向けのセルフホスト型アシスタントで、ライセンスで無料なのは自宅での個人利用に限られます。',
          },
          {
            type: 'plain-terms',
            text: 'DebianまたはUbuntuのマシンに1つのコマンドでインストールし、表示画面と管理画面をブラウザで開きます。企業が使うには別途有料ライセンスが必要です。',
          },
        ],
        items: [
          '保守状況：GitHubのリリースページによれば、バージョン5.8.30は2026年12月15日に公開されたため、放置プロジェクトの警告は付きません。',
          '開発元：NunzioTech（Nunzio Aprile氏）。利用規約はイタリアの法律とローマの裁判所を定めています。',
          'ライセンス：Nuxiva Personal and Commercial License 1.0。自宅での個人利用は無料、業務利用は有料ライセンスが必要で、source-availableでありオープンソースではありません。',
          '導入：Debian 12またはUbuntu 22.04以降で1つのコマンド。GPUは不要です。',
          '根拠：開発元のサイト、README、LICENSE、リリースページを2026年12月25日に確認した内容で、実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはNuxivaをインストールも実行も計測もしていません。ローカル動作、セキュリティ、機能についての記述は、2026年12月25日に確認したページにある開発元自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nuxivaをインストールする前に',
        content: '**Nuxivaが無料なのは自宅での個人利用だけで、READMEはオープンソースと書いていますが、ライセンスはそうではないと述べています。**',
        items: [
          'プロジェクトのページが前面に出していない点：[LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)によれば、自宅から事業を行うことは個人利用ではなく、商用利用には別途有料ライセンスが必要です。価格は公開されていません。',
          '既知の制約：READMEが挙げるのはDebian 12とUbuntu 22.04以降だけで、WindowsにはWSL2か試験的なスクリプトが必要です。画面言語は英語、イタリア語、フランス語、スペイン語です。',
          '注意点：1行のインストールは、ダウンロードしたスクリプトをsudoで実行します。READMEはinstall.shをダウンロードして内容を読み、--check付きで実行することを勧めており、これはシステムを確認するだけで何もインストールしません。',
          '代替：プライベートな個人用AIサーバーなら[LocalGhost](/ja/power-local-llm/localghost-review)、ローカルの音声操作なら[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)、オープンな音声アシスタントなら[Open Voice OS](/ja/power-local-llm/openvoiceos-review)があります。',
          'このページが加えるもの：ライセンスの制限、ハードウェア要件、インストール手順を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認しました。PromptQuorumはNuxivaをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'Nuxivaとは',
        content: [
          '**Nuxivaは、1台または数台のLinuxマシンを、家庭や職場向けのプライベートなアシスタントに変えるセルフホスト型アシスタントです。** READMEによれば、音声認識、音声合成、顔認識、言語モデル、自動化、ストレージは、自分が所有するハードウェア上で動きます。コードは[GitHub](https://github.com/AprileNunzio/Nuxiva)にあり、開発元のサイトは[nunziotech.com](https://nunziotech.com/)です。',
          'READMEには、オフラインのウェイクワードと音声エンジン、Ollama経由のローカルモデル（クラウドは任意）、Home Assistant連携、ローカルの顔認識、カメラ録画、MCPサーバーとクライアント、タスクを計画するエージェント、Android、Windows、Linuxエッジノード、ESP32ボード向けのクライアントが記載されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**NuxivaはDebianまたはUbuntuにスクリプトでインストールし、AndroidとWindowsのクライアントはGitHubのリリースから入手します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手方法': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            '項目': 'インストール（DebianとUbuntu）',
            '入手方法': '[README](https://github.com/AprileNunzio/Nuxiva)のコマンド1つ。sudoが必要',
          },
          {
            '項目': '確認のみ',
            '入手方法': '`sudo bash install.sh --check`でシステムを確認し、何もインストールしない',
          },
          {
            '項目': 'インストール（Windows）',
            '入手方法': 'READMEによれば、WSL2か試験的な`install.ps1`',
          },
          {
            '項目': 'AndroidとWindowsのクライアント',
            '入手方法': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            '項目': 'ライセンス',
            '入手方法': '[LICENSEファイル](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            '項目': '開発元の利用規約',
            '入手方法': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: '確認したバージョン：5.8.30。GitHubのリリースページによれば2026年12月15日に公開されており、確認時点での最新の上流更新です。このリリースにはクライアント用のAndroid APKとWindowsのセットアップファイルが含まれます。サーバーはターミナルのスクリプトでインストールし、ダブルクリックのインストーラーではありません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**NuxivaにはDebian 12またはUbuntu 22.04以降と、CPU 4コア以上のマシンが必要で、GPUは任意です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'Debian 12またはUbuntu 22.04以降',
          },
          {
            '項目': 'アーキテクチャ',
            '情報源の記載': 'x86_64またはarm64',
          },
          {
            '項目': 'CPU',
            '情報源の記載': '最小4コア、推奨8コア以上',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '最小8 GB、推奨16〜32 GB',
          },
          {
            '項目': 'ストレージ',
            '情報源の記載': '最小30 GB、推奨100 GB以上のNVMe',
          },
          {
            '項目': 'GPU',
            '情報源の記載': '不要（量子化したCPUモデル）。推奨はVRAM 8 GB以上のNVIDIA',
          },
          {
            '項目': 'ポート',
            '情報源の記載': '80と443は公開、8080は管理・REST・MCPでプライベートネットワークのみ',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'WSL2か試験的な`install.ps1`',
          },
        ],
        note: 'READMEによれば、小さなマシンではリモートのOllamaノードやクラウドモデルを使えます。管理者のサインインにはPAM経由のLinux管理者アカウントを使います。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてNuxivaのREADMEにある記載で、検証はしていません。**',
        ],
        items: [
          '**音声と会話。** オフラインのウェイクワードと音声認識、多言語の音声合成、話者認識、連続会話。',
          '**モデル。** ローカルのOllamaモデルと任意のクラウドプロバイダーを1つの優先順位リストにまとめ、失敗すると次のモデルに切り替えます。',
          '**家と画像認識。** Home Assistant連携、ローカルの顔認識、ネットワークビデオレコーダー付きのカメラ管理、手のジェスチャー操作。',
          '**エージェントとツール。** 危険な操作の前に確認を求めるツール利用エージェント、専門エージェント、ポート8080のMCPサーバーとMCPクライアント。',
          '**クライアント。** Webの管理デスクトップ、キオスク表示、Androidアプリ、Windowsのデスクトップアシスタント、Linuxエッジノード、ESP32サテライト。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルモデルとデータの流れ',
        content: [
          '**READMEによれば、言語モデルはホストまたは自分が管理するノード上でOllama経由で動き、クラウドプロバイダーは任意です。** クラウドの認証情報は暗号化されたVaultに保存され、プライバシープロファイルでタスクごとにクラウドの利用を制限できます。READMEにはGoogleアカウントの連携、メッセージング連携、外部MCPサーバーも記載されているため、追加する接続はそれぞれ確認すべきデータの経路です。',
          'インストーラーはシステムパッケージとモデルをダウンロードし、更新はCIチェックに通ったGitHubのリビジョンから入ります。READMEによれば、管理デスクトップ、REST API、MCPサーバーはポート8080でHTTPSを待ち受け、プライベートネットワークとVPNだけを想定しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはNuxivaのコードもネットワーク通信も調べていません。顔認識、カメラ録画、音声機能は、来客、近隣住民、子どもなど他人のデータに関わる場合があり、個人情報保護に関する法令が適用されることがあります。有効にする前に地域のルールを確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'こんな人向け',
        items: [
          '**空いているLinuxマシンがある家庭ユーザー**で、無料の個人向けライセンスの範囲でプライベートな音声・スマートホームアシスタントを使いたい人。',
          '**Home Assistantユーザー**で、既存の環境に音声、画像認識、エージェントの層を加えたい人。',
          '**自作派**で、rootで実行するインストールスクリプト、systemdサービス、試験的なWindows向けの方法を扱える人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**業務利用。** ライセンスは商用利用に別途書面による有料ライセンスを求めますが、確認したページには価格も条件もありません。',
          '**完全ローカルでの動作。** READMEは外部サービスを接続しない限りデータはネットワークの外へ出ないと述べていますが、PromptQuorumはネットワーク通信を確認していません。',
          '**性能。** READMEの速度の数値（1ミリ秒未満のリフレックス経路など）は計測していません。PromptQuorumはタスクを実行していません。',
          '**画面言語。** READMEが挙げるのは英語、イタリア語、フランス語、スペイン語で、日本語は載っていません。PromptQuorumは他の言語でのアシスタントの動作を確認していません。',
          '**セキュリティ。** 外部監査は見つかりませんでした。プロジェクトは脆弱性を非公開の窓口で報告するよう求めています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LocalGhost](/ja/power-local-llm/localghost-review)',
            '対応': 'Linux、Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Androidアプリを唯一のクライアントとするプライベートな個人用AIサーバー',
          },
          {
            'アプリ': '[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)',
            '対応': 'Linux、Web、iOS、Android',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'Home Assistantに組み込まれた音声アシスタントで、WhisperとPiperによりローカルで動作',
          },
          {
            'アプリ': '[Open Voice OS](/ja/power-local-llm/openvoiceos-review)',
            '対応': 'Linux、Mac、Raspberry Pi、Docker',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': '任意のローカル音声エンジンを備えたコミュニティの音声アシスタント基盤',
          },
          {
            'アプリ': '[Jarvis (isair)](/ja/power-local-llm/isair-jarvis-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Source-available（非商用）',
            '主な違い': '非商用なら無料のローカルなデスクトップ音声アシスタント',
          },
        ],
        note: '選ぶ前に、各アプリのページで現在の価格、ライセンス、対応プラットフォームを確認してください。いずれもNuxivaとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Nuxivaを仕事や会社で使えますか？',
            a: '無料ライセンスでは使えません。LICENSEファイルは自宅での個人利用だけを対象とし、自宅から事業を行うことは個人利用ではないと述べ、商用利用には別途書面による有料ライセンスを求めています。確認したページには価格が公開されていませんでした。',
          },
          {
            q: 'Nuxivaはオープンソースですか？',
            a: '自身のライセンスによれば、そうではありません。READMEはopen-sourceと書いていますが、LICENSEの第8条は、利用制限のあるsource-availableライセンスであり、MITライセンスでもOSI承認のライセンスでもないと述べています。MITで配布された過去のリリースはMITのままです。',
          },
          {
            q: 'NuxivaにGPUは必要ですか。Windowsで動きますか？',
            a: 'GPUは不要で、READMEは量子化したCPUモデルが動くと述べ、NVIDIAのGPUを推奨しています。サーバーはDebianとUbuntu向けで、WindowsにはWSL2か試験的なPowerShellスクリプトが必要です。クライアントとしてWindowsのデスクトップアシスタントがあります。',
          },
          {
            q: 'Nuxivaは日本語の画面に対応していますか？',
            a: 'READMEが挙げる画面言語は英語、イタリア語、フランス語、スペイン語で、日本語は載っていません。アシスタントは話しかけられた言語で答えるとREADMEは述べていますが、PromptQuorumは日本語での動作を確認していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Nuxivaは、Ollama経由のローカルモデル、オフライン音声、Home Assistantとカメラの機能を備え、1つのコマンドでインストールできる、最近更新されたLinux向けのセルフホスト型アシスタントです。一方で、ライセンスで無料なのは自宅での個人利用に限られ、業務利用には価格が公開されていない有料ライセンスが必要で、READMEのopen-sourceという表記はライセンスの文面と一致しません。PromptQuorumは検証をしていないため、性能、完全ローカルでの動作、セキュリティの記述は未確認です。空いているLinuxマシンがある家庭ユーザーに向いており、業務利用を考える場合は先に商用条件を入手してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[開発元のサイト](https://nunziotech.com/)と[利用規約](https://nunziotech.com/terms) — 開発元と準拠法。2026年12月25日に確認。',
          '[NuxivaのREADME](https://github.com/AprileNunzio/Nuxiva) — 機能、必要環境、インストール手順、ポート。',
          '[LICENSEファイル](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0。2026年12月25日に全文を確認。',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — 2026年12月15日のバージョン5.8.30と、AndroidおよびWindowsクライアントのファイル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LocalGhostレビュー](/ja/power-local-llm/localghost-review) — Androidアプリ付きのプライベートな個人用AIサーバー。',
          '[Home Assistant Assistレビュー](/ja/power-local-llm/home-assistant-assist-review) — Home Assistantに組み込まれた音声アシスタント。',
          '[Open Voice OSレビュー](/ja/power-local-llm/openvoiceos-review) — オープンなコミュニティの音声アシスタント基盤。',
          '[Jarvisレビュー](/ja/power-local-llm/isair-jarvis-review) — 非商用ライセンスのローカルなデスクトップ音声アシスタント。',
          '[ローカルLLMソフトウェアディレクトリ](/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Análise do Nuxiva: grátis para uso doméstico, licença paga para empresas',
    seoTitle: 'Nuxiva: grátis só para uso em casa, pago no trabalho',
    intro: 'O Nuxiva é um assistente hospedado por conta própria para Linux que reúne modelos de linguagem locais via Ollama, voz offline, Home Assistant, câmeras e agentes. Ele é feito pela NunzioTech, projeto de Nunzio Aprile. Esta análise se baseia no [site do criador](https://nunziotech.com/), no README, no arquivo LICENSE e na página de versões, lidos em 25 de dezembro de 2026; a versão 5.8.30 foi lançada em 15 de dezembro de 2026. A PromptQuorum não instalou nem testou o Nuxiva.',
    metaDescription: 'O Nuxiva é um assistente Linux hospedado por conta própria com modelos do Ollama. Grátis só para uso pessoal em casa; uso empresarial exige licença paga.',
    twitterDescription: 'O Nuxiva é um assistente Linux hospedado por conta própria com modelos do Ollama. Grátis só para uso pessoal em casa; uso empresarial exige licença paga.',
    audience: 'Usuários domésticos e quem hospeda por conta própria e quer saber se o Nuxiva roda com modelos locais, o que ele exige para instalar, o que a licença permite e por onde os dados podem sair da rede.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Nuxiva',
    targetKeywords: [
      'análise nuxiva',
      'nuxiva assistente de ia hospedado por conta própria',
      'licença nuxiva',
      'nuxiva ollama home assistant',
      'assistente de ia local para linux',
      'nuxiva vs localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**O Nuxiva (versão 5.8.30, lançada em 15 de dezembro de 2026) é um assistente Linux hospedado por conta própria que executa modelos locais via Ollama, e sua licença é gratuita só para uso pessoal em casa.** **O uso empresarial exige uma licença paga separada, e a própria licença diz que é «source-available», não de código aberto.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso usar o Nuxiva no meu negócio?',
        answer: 'Não com a licença gratuita. Segundo o arquivo LICENSE, a concessão gratuita cobre só o uso pessoal em casa, tocar um negócio de dentro de casa não conta como uso pessoal e o uso comercial exige uma licença paga separada, por escrito, cujo preço não é divulgado.',
        bullets: [
          'Roda em Debian 12 ou Ubuntu 22.04+ (x86_64 ou arm64); não é preciso GPU e os mínimos de hardware estão em Requisitos.',
          'A instalação é um único comando que fixa um commit e confere uma impressão digital; a opção --check testa o sistema antes.',
          'Os modelos de linguagem rodam via Ollama; modelos na nuvem são opcionais. O login de administrador usa uma conta Linux via PAM.',
          'Há apps cliente para Windows e Android; o servidor em si mira o Linux.',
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
        label: 'Antes de instalar o Nuxiva',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Nuxiva?',
        anchor: 'what-is-nuxiva',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Modelos locais e fluxo de dados',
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
            text: 'O Nuxiva é um assistente Linux hospedado por conta própria, com modelos locais via Ollama, voz offline, Home Assistant e câmeras, sob uma licença gratuita só para uso pessoal em casa.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala em uma máquina Debian ou Ubuntu com um único comando e depois abre as páginas de exibição e de administração no navegador; empresas precisam de uma licença paga separada.',
          },
        ],
        items: [
          'Manutenção: a versão 5.8.30 foi lançada em 15 de dezembro de 2026 segundo a página de versões do GitHub, então não se aplica aviso de projeto abandonado.',
          'Criador: NunzioTech (Nunzio Aprile); seus termos citam a lei italiana e os tribunais de Roma.',
          'Licença: Nuxiva Personal and Commercial License 1.0, gratuita para uso pessoal em casa; o uso empresarial exige licença paga; source-available, não código aberto.',
          'Instalação: um comando em Debian 12 ou Ubuntu 22.04+; sem GPU obrigatória.',
          'Base: o site do criador, o README, o LICENSE e a página de versões, lidos em 25 de dezembro de 2026, sem testes próprios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Nuxiva. As afirmações sobre operação local, segurança e recursos são do próprio criador, em páginas lidas em 25 de dezembro de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Nuxiva',
        content: '**O Nuxiva é gratuito só para uso pessoal em casa, e o README o chama de código aberto embora a licença diga que não é.**',
        items: [
          'O que a página do projeto não destaca: segundo o [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE), tocar um negócio de dentro de casa não é uso pessoal, e o uso comercial exige uma licença paga separada; nenhum preço é divulgado.',
          'Limites conhecidos: o README cita apenas Debian 12 e Ubuntu 22.04+; o Windows exige WSL2 ou um script experimental, e a interface é oferecida em inglês, italiano, francês e espanhol.',
          'Cuidado: a instalação de uma linha executa com sudo um script baixado; o README sugere baixar o install.sh, lê-lo e rodá-lo com --check, que testa o sistema e não instala nada.',
          'Alternativas: [LocalGhost](/pt/power-local-llm/localghost-review) para um servidor de IA pessoal privado, [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) para controle por voz local ou [Open Voice OS](/pt/power-local-llm/openvoiceos-review) para um assistente de voz aberto.',
          'O que esta página acrescenta: os limites da licença, as exigências de hardware e os passos de instalação em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Nuxiva.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'O que é o Nuxiva?',
        content: [
          '**O Nuxiva é um assistente hospedado por conta própria que transforma uma máquina Linux, ou algumas, em um assistente privado para uma casa ou um local de trabalho.** Segundo o README, o reconhecimento de voz, a síntese de voz, o reconhecimento facial, os modelos de linguagem, as automações e o armazenamento rodam em hardware que é seu. O código está no [GitHub](https://github.com/AprileNunzio/Nuxiva) e o site do criador é [nunziotech.com](https://nunziotech.com/).',
          'O README descreve uma palavra de ativação e um motor de voz offline, modelos locais via Ollama com provedores de nuvem opcionais, integração com o Home Assistant, reconhecimento facial local, gravação de câmeras, um servidor e um cliente MCP, agentes que planejam tarefas e clientes para Android, Windows, nós Linux de borda e placas ESP32.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Como obter',
        content: [
          '**O Nuxiva é instalado em Debian ou Ubuntu por um script, e os clientes de Android e Windows vêm de suas versões no GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            'Opção': 'Instalação, Debian e Ubuntu',
            'Como obter': 'Um comando do [README](https://github.com/AprileNunzio/Nuxiva); exige sudo',
          },
          {
            'Opção': 'Só verificar',
            'Como obter': '`sudo bash install.sh --check` testa o sistema e não instala nada',
          },
          {
            'Opção': 'Instalação, Windows',
            'Como obter': 'WSL2 ou o `install.ps1` experimental, segundo o README',
          },
          {
            'Opção': 'Clientes Android e Windows',
            'Como obter': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            'Opção': 'Licença',
            'Como obter': '[Arquivo LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            'Opção': 'Termos do criador',
            'Como obter': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: 'Versão analisada: 5.8.30, publicada em 15 de dezembro de 2026 segundo a página de versões do GitHub, que é a última atualização do projeto no momento da verificação. A versão lista um APK Android e um arquivo de instalação do Windows para os clientes; o servidor é instalado por um script de terminal, não por um instalador de clique duplo.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Nuxiva precisa de Debian 12 ou Ubuntu 22.04+ e de uma máquina com ao menos 4 núcleos de CPU; a GPU é opcional.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Debian 12 ou Ubuntu 22.04+',
          },
          {
            Item: 'Arquitetura',
            'O que dizem as fontes': 'x86_64 ou arm64',
          },
          {
            Item: 'CPU',
            'O que dizem as fontes': 'Mínimo de 4 núcleos; 8 ou mais recomendados',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Mínimo de 8 GB; 16-32 GB recomendados',
          },
          {
            Item: 'Armazenamento',
            'O que dizem as fontes': 'Mínimo de 30 GB; 100+ GB NVMe recomendados',
          },
          {
            Item: 'GPU',
            'O que dizem as fontes': 'Não obrigatória (modelos quantizados na CPU); NVIDIA com 8 GB+ de VRAM recomendada',
          },
          {
            Item: 'Portas',
            'O que dizem as fontes': '80 e 443 públicas; 8080 admin, REST e MCP, só redes privadas',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'WSL2 ou o `install.ps1` experimental',
          },
        ],
        note: 'Máquinas menores podem usar um nó Ollama remoto ou modelos na nuvem, segundo o README. O login de administrador usa uma conta de administrador do Linux via PAM.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do README do Nuxiva; nenhum foi testado.**',
        ],
        items: [
          '**Voz e conversa.** Palavra de ativação e reconhecimento de voz offline, síntese de voz em muitos idiomas, reconhecimento de falante e conversa contínua.',
          '**Modelos.** Uma lista de prioridade que mistura modelos locais do Ollama com provedores de nuvem opcionais e passa ao próximo modelo quando um falha.',
          '**Casa e visão.** Integração com o Home Assistant, reconhecimento facial local, gerenciamento de câmeras com gravador de vídeo em rede e controle por gestos das mãos.',
          '**Agentes e ferramentas.** Um agente que usa ferramentas e pede confirmação antes de ações arriscadas, agentes especialistas, um servidor MCP na porta 8080 e um cliente MCP.',
          '**Clientes.** Uma área de trabalho de administração web, uma tela estilo quiosque, um app Android, um assistente de desktop para Windows, nós Linux de borda e satélites ESP32.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Modelos locais e fluxo de dados',
        content: [
          '**Segundo o README, os modelos de linguagem rodam via Ollama no host ou em um nó que você controla, e os provedores de nuvem são opcionais.** As credenciais da nuvem ficam em um cofre criptografado, e perfis de privacidade podem restringir o uso da nuvem por tarefa. O README também descreve a vinculação de contas Google, pontes de mensagens e servidores MCP externos, então cada conexão que você adicionar é um caminho de dados a verificar.',
          'O instalador baixa pacotes do sistema e modelos, e as atualizações vêm de revisões do GitHub cujas verificações de CI passaram. Segundo o README, a área de administração, a API REST e o servidor MCP escutam na porta 8080 por HTTPS e se destinam apenas a redes privadas e VPNs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do criador, não resultados de auditoria; a PromptQuorum não inspecionou o código nem o tráfego de rede do Nuxiva. Reconhecimento facial, gravação de câmeras e recursos de voz podem envolver dados de outras pessoas, como convidados, vizinhos ou crianças; a lei de proteção de dados pode se aplicar, então confira as regras locais antes de ativá-los.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários domésticos com uma máquina Linux sobrando** que querem um assistente privado de voz e casa inteligente sob a licença pessoal gratuita.',
          '**Usuários do Home Assistant** que querem uma camada de voz, visão e agentes ao lado da instalação atual.',
          '**Entusiastas** à vontade com um script de instalação com permissão de root, serviços systemd e um caminho experimental para Windows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Uso empresarial.** A licença exige uma licença paga separada, por escrito, para uso comercial; as páginas lidas não informam preço nem condições.',
          '**Operação somente local.** O README diz que nada sai da rede a menos que você conecte um serviço externo; a PromptQuorum não verificou o tráfego de rede.',
          '**Desempenho.** Os números de velocidade do README, como o caminho de reflexo abaixo de um milissegundo, não foram medidos; a PromptQuorum não executou tarefas.',
          '**Idiomas da interface.** O README lista inglês, italiano, francês e espanhol; a PromptQuorum não testou o assistente em outros idiomas.',
          '**Segurança.** Não foi encontrada auditoria externa; o projeto pede que vulnerabilidades sejam relatadas por um canal privado.',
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
            App: '[LocalGhost](/pt/power-local-llm/localghost-review)',
            Plataformas: 'Linux, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Servidor de IA pessoal privado com um app Android como único cliente',
          },
          {
            App: '[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)',
            Plataformas: 'Linux, Web, iOS, Android',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Assistente de voz integrado ao Home Assistant, local com Whisper e Piper',
          },
          {
            App: '[Open Voice OS](/pt/power-local-llm/openvoiceos-review)',
            Plataformas: 'Linux, Mac, Raspberry Pi, Docker',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Plataforma comunitária de assistentes de voz com motores de voz locais opcionais',
          },
          {
            App: '[Jarvis (isair)](/pt/power-local-llm/isair-jarvis-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Source-available (não comercial)',
            'Principal diferença': 'Assistente de voz local para desktop, grátis para uso não comercial',
          },
        ],
        note: 'Confira o preço, a licença e as plataformas atuais na página de cada app antes de escolher; nenhum deles foi testado em comparação com o Nuxiva.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Nuxiva no trabalho ou em uma empresa?',
            a: 'Não com a licença gratuita. O arquivo LICENSE cobre só o uso pessoal em casa, diz que tocar um negócio de dentro de casa não é uso pessoal e exige uma licença paga separada, por escrito, para uso comercial; nenhum preço foi divulgado nas páginas lidas.',
          },
          {
            q: 'O Nuxiva é de código aberto?',
            a: 'Não segundo a própria licença. O README diz open-source, mas a seção 8 do LICENSE a chama de licença «source-available» com restrições de uso, não a licença MIT nem uma licença aprovada pela OSI; versões anteriores distribuídas sob MIT continuam sob MIT.',
          },
          {
            q: 'O Nuxiva precisa de GPU e roda no Windows?',
            a: 'Não é preciso GPU; o README diz que modelos quantizados rodam na CPU e recomenda uma NVIDIA. O servidor mira Debian e Ubuntu; o Windows exige WSL2 ou um script PowerShell experimental, e existe um assistente de desktop para Windows como cliente.',
          },
          {
            q: 'Quais idiomas de interface o Nuxiva oferece?',
            a: 'O README lista inglês, italiano, francês e espanhol e diz que o assistente responde no idioma em que se fala com ele. A PromptQuorum não testou outros idiomas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Nuxiva é um assistente Linux hospedado por conta própria, atualizado há pouco, com modelos locais via Ollama, voz offline e recursos de Home Assistant e câmeras, instalado com um comando. Em contrapartida, sua licença é gratuita só para uso pessoal em casa, o uso empresarial exige uma licença paga sem preço divulgado, e o rótulo «open-source» do README não combina com o texto da licença; a PromptQuorum não fez testes, então desempenho, operação somente local e segurança não foram verificados. Serve a usuários domésticos com uma máquina Linux sobrando; quem pretende uso empresarial deve obter antes as condições comerciais.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do criador](https://nunziotech.com/) e [termos](https://nunziotech.com/terms) — criador e lei aplicável; lidos em 25 de dezembro de 2026.',
          '[README do Nuxiva](https://github.com/AprileNunzio/Nuxiva) — recursos, requisitos, passos de instalação e portas.',
          '[Arquivo LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0; lido por inteiro em 25 de dezembro de 2026.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — versão 5.8.30 de 15 de dezembro de 2026 com arquivos de cliente para Android e Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LocalGhost](/pt/power-local-llm/localghost-review) — um servidor de IA pessoal privado com app Android.',
          '[Análise do Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) — um assistente de voz integrado ao Home Assistant.',
          '[Análise do Open Voice OS](/pt/power-local-llm/openvoiceos-review) — uma plataforma comunitária aberta de assistentes de voz.',
          '[Análise do Jarvis](/pt/power-local-llm/isair-jarvis-review) — um assistente de voz local para desktop sob licença não comercial.',
          '[Diretório de software de IA local](/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة Nuxiva: مجاني للاستخدام المنزلي وترخيص مدفوع للأعمال',
    seoTitle: 'مراجعة Nuxiva: مجاني للاستخدام المنزلي فقط ومدفوع للعمل',
    intro: 'Nuxiva مساعد ذاتي الاستضافة لنظام Linux يجمع نماذج لغوية محلية عبر Ollama وصوتًا يعمل دون اتصال وHome Assistant وكاميرات ووكلاء. تصنعه NunzioTech، وهي مشروع Nunzio Aprile. تعكس هذه المراجعة [موقع الجهة المطوِّرة](https://nunziotech.com/) وملف README وملف LICENSE وصفحة الإصدارات، وقد قُرئت في 25 ديسمبر 2026؛ وصدر الإصدار 5.8.30 في 15 ديسمبر 2026. لم تثبّت PromptQuorum برنامج Nuxiva ولم تختبره.',
    metaDescription: 'Nuxiva مساعد Linux ذاتي الاستضافة بنماذج Ollama. مجاني للاستخدام الشخصي في المنزل فقط، أما استخدام الأعمال فيتطلب ترخيصًا مدفوعًا منفصلًا.',
    twitterDescription: 'Nuxiva مساعد Linux ذاتي الاستضافة بنماذج Ollama. مجاني للاستخدام الشخصي في المنزل فقط، أما استخدام الأعمال فيتطلب ترخيصًا مدفوعًا منفصلًا.',
    audience: 'مستخدمو المنازل والمستضيفون الذاتيون الذين يريدون معرفة هل يعمل Nuxiva بنماذج محلية، وما الذي يتطلبه تثبيته، وما الذي يسمح به ترخيصه، وأين يمكن أن تغادر البيانات الشبكة.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Nuxiva',
    targetKeywords: [
      'مراجعة nuxiva',
      'nuxiva مساعد ذكاء اصطناعي ذاتي الاستضافة',
      'ترخيص nuxiva',
      'nuxiva ollama home assistant',
      'مساعد ذكاء اصطناعي محلي لنظام linux',
      'nuxiva مقابل localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva (الإصدار 5.8.30، صدر في 15 ديسمبر 2026) مساعد Linux ذاتي الاستضافة يشغّل نماذج محلية عبر Ollama، وترخيصه مجاني للاستخدام الشخصي في المنزل فقط.** **يتطلب استخدام الأعمال ترخيصًا مدفوعًا منفصلًا، ويقول الترخيص نفسه إنه «متاح المصدر» (source-available) وليس مفتوح المصدر.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني استخدام Nuxiva في عملي؟',
        answer: 'ليس بالترخيص المجاني. بحسب ملف LICENSE، يغطي المنح المجاني الاستخدام الشخصي في المنزل فقط، ولا يُعدّ تشغيل عمل تجاري من المنزل استخدامًا شخصيًا، ويحتاج الاستخدام التجاري إلى ترخيص مدفوع منفصل مكتوب لم يُنشر سعره.',
        bullets: [
          'يعمل على Debian 12 أو Ubuntu 22.04 فما فوق (x86_64 أو arm64)؛ ولا حاجة إلى بطاقة رسوميات، وتُذكر الحدود الدنيا للعتاد تحت المتطلبات.',
          'التثبيت أمر واحد يثبّت إيداعًا محددًا ويتحقق من بصمة؛ ويفحص الخيار --check النظام أولًا.',
          'تعمل النماذج اللغوية عبر Ollama، والنماذج السحابية اختيارية؛ ويستخدم تسجيل دخول المسؤول حساب Linux عبر PAM.',
          'توجد تطبيقات عميلة لنظامي Windows وAndroid، أما الخادم نفسه فيستهدف Linux.',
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
        label: 'قبل تثبيت Nuxiva',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Nuxiva؟',
        anchor: 'what-is-nuxiva',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'النماذج المحلية وتدفق البيانات',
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
            text: 'Nuxiva مساعد Linux ذاتي الاستضافة بنماذج محلية عبر Ollama وصوت دون اتصال وHome Assistant وكاميرات، بترخيص مجاني للاستخدام الشخصي في المنزل فقط.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته بأمر واحد على جهاز Debian أو Ubuntu ثم تفتح صفحتي العرض والإدارة في المتصفح؛ وتحتاج الشركات إلى ترخيص مدفوع منفصل.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 5.8.30 في 15 ديسمبر 2026 بحسب صفحة إصدارات GitHub، فلا ينطبق تحذير المشروع المهجور.',
          'الجهة المطوِّرة: NunzioTech (Nunzio Aprile)؛ وتنص شروطها على القانون الإيطالي ومحاكم روما.',
          'الترخيص: Nuxiva Personal and Commercial License 1.0، مجاني للاستخدام الشخصي في المنزل؛ واستخدام الأعمال يتطلب ترخيصًا مدفوعًا؛ متاح المصدر وليس مفتوح المصدر.',
          'التثبيت: أمر واحد على Debian 12 أو Ubuntu 22.04 فما فوق دون حاجة إلى بطاقة رسوميات.',
          'الأساس: موقع الجهة المطوِّرة وREADME وLICENSE وصفحة الإصدارات، قُرئت في 25 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج Nuxiva ولم تشغّله ولم تقِس أداءه. العبارات عن التشغيل المحلي والأمان والميزات هي من كلام الجهة المطوِّرة نفسها، من صفحات قُرئت في 25 ديسمبر 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Nuxiva',
        content: '**Nuxiva مجاني للاستخدام الشخصي في المنزل فقط، ويصفه README بأنه مفتوح المصدر بينما يقول الترخيص إنه ليس كذلك.**',
        items: [
          'ما لا تبرزه صفحة المشروع: بحسب [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) لا يُعدّ تشغيل عمل تجاري من المنزل استخدامًا شخصيًا، ويحتاج الاستخدام التجاري إلى ترخيص مدفوع منفصل؛ ولم يُنشر أي سعر.',
          'حدود معروفة: يذكر README نظامي Debian 12 وUbuntu 22.04 فما فوق فقط؛ ويحتاج Windows إلى WSL2 أو نص تجريبي، وتتوفر الواجهة بالإنجليزية والإيطالية والفرنسية والإسبانية.',
          'تنبيه: يشغّل التثبيت بسطر واحد نصًا محمّلًا باستخدام sudo؛ ويقترح README تنزيل install.sh وقراءته ثم تشغيله مع --check، وهو يفحص النظام ولا يثبّت شيئًا.',
          'البدائل: [LocalGhost](/ar/power-local-llm/localghost-review) لخادم ذكاء اصطناعي شخصي خاص، أو [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) للتحكم الصوتي المحلي، أو [Open Voice OS](/ar/power-local-llm/openvoiceos-review) لمساعد صوتي مفتوح.',
          'ما تضيفه هذه الصفحة: حدود الترخيص ومتطلبات العتاد وخطوات التثبيت في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج Nuxiva ولم تختبره.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'ما هو Nuxiva؟',
        content: [
          '**Nuxiva مساعد ذاتي الاستضافة يحوّل جهاز Linux واحدًا أو عدة أجهزة إلى مساعد خاص للمنزل أو مكان العمل.** بحسب README، تعمل أنظمة التعرف على الكلام وتوليد الكلام والتعرف على الوجوه والنماذج اللغوية والأتمتة والتخزين على عتاد تملكه. الشيفرة على [GitHub](https://github.com/AprileNunzio/Nuxiva) وموقع الجهة المطوِّرة هو [nunziotech.com](https://nunziotech.com/).',
          'يصف README كلمة تنبيه ومحرك كلام يعملان دون اتصال، ونماذج محلية عبر Ollama مع مزوّدين سحابيين اختياريين، وتكاملًا مع Home Assistant، وتعرفًا محليًا على الوجوه، وتسجيلًا من الكاميرات، وخادم MCP وعميله، ووكلاء يخططون للمهام، وعملاء لأنظمة Android وWindows وعقد Linux الطرفية ولوحات ESP32.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبَّت Nuxiva على Debian أو Ubuntu بنص واحد، وتأتي عملاء Android وWindows من إصدارات GitHub.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            'الخيار': 'التثبيت على Debian وUbuntu',
            'كيفية الحصول عليه': 'أمر واحد من [README](https://github.com/AprileNunzio/Nuxiva)؛ يتطلب sudo',
          },
          {
            'الخيار': 'الفحص فقط',
            'كيفية الحصول عليه': '`sudo bash install.sh --check` يفحص النظام ولا يثبّت شيئًا',
          },
          {
            'الخيار': 'التثبيت على Windows',
            'كيفية الحصول عليه': 'WSL2 أو `install.ps1` التجريبي بحسب README',
          },
          {
            'الخيار': 'عملاء Android وWindows',
            'كيفية الحصول عليه': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            'الخيار': 'الترخيص',
            'كيفية الحصول عليه': '[ملف LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            'الخيار': 'شروط الجهة المطوِّرة',
            'كيفية الحصول عليه': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: 'الإصدار المراجَع: 5.8.30، نُشر في 15 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهو أحدث تحديث للمشروع وقت التحقق. يسرد الإصدار ملف APK لنظام Android وملف إعداد لنظام Windows للعملاء؛ ويُثبَّت الخادم عبر نص في الطرفية وليس بمثبّت ينقر عليه المستخدم نقرتين.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Nuxiva إلى Debian 12 أو Ubuntu 22.04 فما فوق وجهاز بـ 4 أنوية معالج على الأقل؛ وبطاقة الرسوميات اختيارية.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Debian 12 أو Ubuntu 22.04 فما فوق',
          },
          {
            'البند': 'المعمارية',
            'ما تقوله المصادر': 'x86_64 أو arm64',
          },
          {
            'البند': 'المعالج',
            'ما تقوله المصادر': 'الحد الأدنى 4 أنوية؛ ويُوصى بـ 8 فأكثر',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'الحد الأدنى 8 جيجابايت؛ ويُوصى بـ 16–32',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'الحد الأدنى 30 جيجابايت؛ ويُوصى بـ 100+ جيجابايت NVMe',
          },
          {
            'البند': 'بطاقة الرسوميات',
            'ما تقوله المصادر': 'غير مطلوبة (نماذج مكمّمة على المعالج)؛ ويُوصى بـ NVIDIA بذاكرة 8 جيجابايت فأكثر',
          },
          {
            'البند': 'المنافذ',
            'ما تقوله المصادر': '80 و443 عامة؛ 8080 للإدارة وREST وMCP، للشبكات الخاصة فقط',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'WSL2 أو `install.ps1` التجريبي',
          },
        ],
        note: 'يمكن للأجهزة الأصغر استخدام عقدة Ollama بعيدة أو نماذج سحابية بحسب README. ويستخدم تسجيل دخول المسؤول حساب مسؤول Linux عبر PAM.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من README الخاص بـ Nuxiva؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**الصوت والمحادثة.** كلمة تنبيه وتعرف على الكلام دون اتصال، وتوليد كلام بلغات كثيرة، والتعرف على المتحدث، ومحادثة متواصلة.',
          '**النماذج.** قائمة أولويات واحدة تمزج نماذج Ollama المحلية بمزوّدين سحابيين اختياريين وتنتقل إلى النموذج التالي عند فشل نموذج.',
          '**المنزل والرؤية.** تكامل مع Home Assistant، وتعرف محلي على الوجوه، وإدارة كاميرات مع مسجّل فيديو شبكي، والتحكم بإيماءات اليد.',
          '**الوكلاء والأدوات.** وكيل يستخدم الأدوات ويطلب التأكيد قبل الإجراءات الخطرة، ووكلاء متخصصون، وخادم MCP على المنفذ 8080 مع عميل MCP.',
          '**العملاء.** سطح مكتب إدارة عبر الويب، وشاشة عرض بنمط الكشك، وتطبيق Android، ومساعد سطح مكتب لنظام Windows، وعقد Linux طرفية، وأجهزة ESP32 الفرعية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'النماذج المحلية وتدفق البيانات',
        content: [
          '**بحسب README، تعمل النماذج اللغوية عبر Ollama على المضيف أو على عقدة تتحكم بها، والمزوّدون السحابيون اختياريون.** تُحفظ بيانات الاعتماد السحابية في خزنة مشفرة، ويمكن لملفات الخصوصية تقييد استخدام السحابة لكل مهمة. ويصف README أيضًا ربط حسابات Google وجسور المراسلة وخوادم MCP الخارجية، لذا فكل اتصال تضيفه مسار بيانات ينبغي فحصه.',
          'ينزّل المثبّت حزم النظام والنماذج، وتأتي التحديثات من مراجعات GitHub التي اجتازت فحوص CI. وبحسب README يستمع سطح مكتب الإدارة وواجهة REST وخادم MCP على المنفذ 8080 عبر HTTPS وهي مخصصة للشبكات الخاصة وشبكات VPN فقط.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات من الجهة المطوِّرة وليست نتائج تدقيق؛ ولم تفحص PromptQuorum شيفرة Nuxiva ولا حركة الشبكة فيه. قد تتعلق ميزات التعرف على الوجوه وتسجيل الكاميرات والصوت ببيانات أشخاص آخرين، مثل الضيوف أو الجيران أو الأطفال، وقد ينطبق قانون حماية البيانات؛ فتحقق من القواعد المحلية قبل تفعيلها.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو المنازل الذين لديهم جهاز Linux فائض** ويريدون مساعدًا خاصًا للصوت والمنزل الذكي بموجب الترخيص الشخصي المجاني.',
          '**مستخدمو Home Assistant** الذين يريدون طبقة صوت ورؤية ووكلاء إلى جانب إعدادهم الحالي.',
          '**الهواة** المرتاحون مع نص تثبيت بصلاحيات الجذر وخدمات systemd ومسار Windows تجريبي.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**استخدام الأعمال.** يشترط الترخيص ترخيصًا مدفوعًا منفصلًا مكتوبًا للاستخدام التجاري؛ ولا تذكر الصفحات المقروءة سعرًا ولا شروطًا له.',
          '**التشغيل المحلي الكامل.** يقول README إن شيئًا لا يغادر الشبكة ما لم تربط خدمة خارجية؛ ولم تتحقق PromptQuorum من حركة الشبكة.',
          '**الأداء.** لم تُقَس أرقام السرعة في README، مثل مسار الانعكاس الأقل من مللي ثانية؛ ولم تنفّذ PromptQuorum أي مهام.',
          '**لغات الواجهة.** يذكر README الإنجليزية والإيطالية والفرنسية والإسبانية؛ ولم تختبر PromptQuorum المساعد بلغات أخرى.',
          '**الأمان.** لم يُعثر على تدقيق خارجي؛ ويطلب المشروع الإبلاغ عن الثغرات عبر قناة خاصة.',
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
            'التطبيق': '[LocalGhost](/ar/power-local-llm/localghost-review)',
            'المنصات': 'Linux, Android',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'خادم ذكاء اصطناعي شخصي خاص مع تطبيق Android عميلًا وحيدًا',
          },
          {
            'التطبيق': '[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)',
            'المنصات': 'Linux, Web, iOS, Android',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'مساعد صوتي مدمج في Home Assistant يعمل محليًا مع Whisper وPiper',
          },
          {
            'التطبيق': '[Open Voice OS](/ar/power-local-llm/openvoiceos-review)',
            'المنصات': 'Linux, Mac, Raspberry Pi, Docker',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'منصة مجتمعية للمساعدات الصوتية مع محركات كلام محلية اختيارية',
          },
          {
            'التطبيق': '[Jarvis (isair)](/ar/power-local-llm/isair-jarvis-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Source-available (غير تجاري)',
            'الفرق الأبرز': 'مساعد صوتي محلي لسطح المكتب، مجاني للاستخدام غير التجاري',
          },
        ],
        note: 'قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل Nuxiva.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدام Nuxiva في العمل أو في شركة؟',
            a: 'ليس بالترخيص المجاني. يغطي ملف LICENSE الاستخدام الشخصي في المنزل فقط، ويقول إن تشغيل عمل تجاري من المنزل ليس استخدامًا شخصيًا، ويشترط ترخيصًا مدفوعًا منفصلًا مكتوبًا للاستخدام التجاري؛ ولم يُنشر أي سعر في الصفحات المقروءة.',
          },
          {
            q: 'هل Nuxiva مفتوح المصدر؟',
            a: 'ليس بحسب ترخيصه نفسه. يقول README إنه open-source، لكن المادة 8 من LICENSE تصفه بأنه ترخيص «متاح المصدر» بقيود استخدام، وليس ترخيص MIT ولا ترخيصًا معتمدًا من OSI؛ أما الإصدارات السابقة الموزعة بترخيص MIT فتبقى بترخيص MIT.',
          },
          {
            q: 'هل يحتاج Nuxiva إلى بطاقة رسوميات، وهل يعمل على Windows؟',
            a: 'لا حاجة إلى بطاقة رسوميات؛ يقول README إن النماذج المكمّمة تعمل على المعالج ويوصي ببطاقة NVIDIA. يستهدف الخادم Debian وUbuntu؛ ويحتاج Windows إلى WSL2 أو نص PowerShell تجريبي، ويوجد مساعد سطح مكتب لنظام Windows عميلًا.',
          },
          {
            q: 'ما لغات الواجهة التي يدعمها Nuxiva؟',
            a: 'يذكر README الإنجليزية والإيطالية والفرنسية والإسبانية، ويقول إن المساعد يجيب بالغة التي يُخاطَب بها. ولم تختبر PromptQuorum لغات أخرى.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Nuxiva مساعد Linux ذاتي الاستضافة حُدِّث مؤخرًا، بنماذج محلية عبر Ollama وصوت دون اتصال وميزات Home Assistant والكاميرات، ويُثبَّت بأمر واحد. في المقابل، ترخيصه مجاني للاستخدام الشخصي في المنزل فقط، ويحتاج استخدام الأعمال إلى ترخيص مدفوع بلا سعر منشور، ووصف README له بأنه open-source لا يطابق نص الترخيص؛ ولم تجرِ PromptQuorum أي اختبار، لذا تبقى ادعاءات الأداء والتشغيل المحلي الكامل والأمان غير مؤكدة. يناسب مستخدمي المنازل الذين لديهم جهاز Linux فائض؛ ومن يخطط لاستخدام الأعمال فعليه أن يحصل أولًا على الشروط التجارية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع الجهة المطوِّرة](https://nunziotech.com/) و[الشروط](https://nunziotech.com/terms) — الجهة المطوِّرة والقانون المطبق؛ قُرئا في 25 ديسمبر 2026.',
          '[README الخاص بـ Nuxiva](https://github.com/AprileNunzio/Nuxiva) — الميزات والمتطلبات وخطوات التثبيت والمنافذ.',
          '[ملف LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0؛ قُرئ كاملًا في 25 ديسمبر 2026.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — الإصدار 5.8.30 بتاريخ 15 ديسمبر 2026 مع ملفات عملاء Android وWindows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LocalGhost](/ar/power-local-llm/localghost-review) — خادم ذكاء اصطناعي شخصي خاص مع تطبيق Android.',
          '[مراجعة Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) — مساعد صوتي مدمج في Home Assistant.',
          '[مراجعة Open Voice OS](/ar/power-local-llm/openvoiceos-review) — منصة مجتمعية مفتوحة للمساعدات الصوتية.',
          '[مراجعة Jarvis](/ar/power-local-llm/isair-jarvis-review) — مساعد صوتي محلي لسطح المكتب بترخيص غير تجاري.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Nuxiva 评测：家庭使用免费，商业使用需付费许可',
    seoTitle: 'Nuxiva 评测：仅家庭使用免费，工作用途需付费',
    intro: 'Nuxiva 是面向 Linux 的自托管助手，把通过 Ollama 运行的本地语言模型、离线语音、Home Assistant、摄像头和智能体整合在一起。开发方是 NunzioTech，即 Nunzio Aprile 的项目。本文依据[开发方网站](https://nunziotech.com/)、README、LICENSE 文件和发布页面，这些内容均阅读于 2026 年 12 月 25 日；5.8.30 版于 2026 年 12 月 15 日发布。PromptQuorum 没有安装或测试过 Nuxiva。',
    metaDescription: 'Nuxiva 是使用 Ollama 模型的 Linux 自托管助手，仅限在家中个人使用时免费，商业使用需要另行购买付费许可，其价格尚未公布。',
    twitterDescription: 'Nuxiva 是使用 Ollama 模型的 Linux 自托管助手，仅限在家中个人使用时免费，商业使用需要另行购买付费许可，其价格尚未公布。',
    audience: '想了解 Nuxiva 能否用本地模型运行、安装需要什么、许可证允许什么、数据可能从哪里离开网络的家庭用户和自托管用户。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nuxiva 评测',
    targetKeywords: [
      'nuxiva 评测',
      'nuxiva 自托管 ai 助手',
      'nuxiva 许可证',
      'nuxiva ollama home assistant',
      'linux 本地 ai 助手',
      'nuxiva 对比 localghost',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva（5.8.30 版，2026 年 12 月 15 日发布）是通过 Ollama 运行本地模型的 Linux 自托管助手，其许可证仅在家中个人使用时免费。** **商业使用需要另行购买付费许可，许可证本身也说明它是“源码可见”（source-available），而不是开源。**',
    quickAnswerTop: {
      zh: {
        question: '我能把 Nuxiva 用在业务中吗？',
        answer: '免费许可证不允许。据 LICENSE 文件，免费授权只涵盖在家中的个人使用，在家经营业务不算个人使用，商业使用需要另行取得书面的付费许可，其价格没有公布。',
        bullets: [
          '可在 Debian 12 或 Ubuntu 22.04 及以上（x86_64 或 arm64）运行；不需要 GPU，硬件最低要求见“运行要求”。',
          '安装只需一条命令，会固定一个提交并校验指纹；--check 选项可先检查系统。',
          '语言模型通过 Ollama 运行，云端模型为可选；管理员登录通过 PAM 使用 Linux 账号。',
          'Windows 和 Android 有客户端应用；服务器本身面向 Linux。',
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
        label: '安装 Nuxiva 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Nuxiva 是什么？',
        anchor: 'what-is-nuxiva',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '资料确认的功能',
        anchor: 'key-features',
      },
      {
        label: '本地模型与数据流向',
        anchor: 'privacy',
      },
      {
        label: '适合谁使用',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
        label: '资料来源',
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
            text: 'Nuxiva 是 Linux 自托管助手，包含通过 Ollama 运行的本地模型、离线语音、Home Assistant 和摄像头功能，其许可证仅在家中个人使用时免费。',
          },
          {
            type: 'plain-terms',
            text: '你用一条命令把它装在 Debian 或 Ubuntu 机器上，然后在浏览器里打开显示页面和管理页面；企业需要另行购买付费许可。',
          },
        ],
        items: [
          '维护情况：据 GitHub 发布页面，5.8.30 版于 2026 年 12 月 15 日发布，因此不适用项目停更警告。',
          '开发方：NunzioTech（Nunzio Aprile）；其条款适用意大利法律和罗马的法院。',
          '许可证：Nuxiva Personal and Commercial License 1.0，在家中个人使用免费；商业使用需要付费许可；属于源码可见，不是开源。',
          '安装：在 Debian 12 或 Ubuntu 22.04 及以上用一条命令；不需要 GPU。',
          '依据：开发方网站、README、LICENSE 和发布页面，阅读于 2026 年 12 月 25 日，没有实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或评测过 Nuxiva。关于本地运行、安全和功能的说法均来自开发方自己，出自 2026 年 12 月 25 日阅读的页面。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Nuxiva 之前',
        content: '**Nuxiva 仅在家中个人使用时免费，README 称其为开源，但许可证本身说它不是。**',
        items: [
          '项目页面没有突出的一点：据 [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)，在家经营业务不算个人使用，商业使用需要另行取得付费许可；没有公布价格。',
          '已知限制：README 只列出 Debian 12 和 Ubuntu 22.04 及以上；Windows 需要 WSL2 或一个实验性脚本，界面提供英语、意大利语、法语和西班牙语。',
          '需要留意：一行安装命令会用 sudo 运行下载的脚本；README 建议先下载 install.sh、读完再用 --check 运行，该选项只检查系统，不安装任何东西。',
          '替代方案：想要私有的个人 AI 服务器可看 [LocalGhost](/zh/power-local-llm/localghost-review)，想要本地语音控制可看 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)，想要开放的语音助手可看 [Open Voice OS](/zh/power-local-llm/openvoiceos-review)。',
          '本页补充的内容：许可证限制、硬件需求和安装步骤集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Nuxiva。',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'Nuxiva 是什么？',
        content: [
          '**Nuxiva 是自托管助手，可把一台或几台 Linux 机器变成家庭或工作场所的私有助手。** 据 README，语音识别、语音合成、人脸识别、语言模型、自动化和存储都运行在你自己拥有的硬件上。代码在 [GitHub](https://github.com/AprileNunzio/Nuxiva)，开发方网站是 [nunziotech.com](https://nunziotech.com/)。',
          'README 描述了离线唤醒词和语音引擎、通过 Ollama 运行的本地模型（云端提供方可选）、Home Assistant 集成、本地人脸识别、摄像头录像、MCP 服务器和客户端、能规划任务的智能体，以及面向 Android、Windows、Linux 边缘节点和 ESP32 开发板的客户端。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**Nuxiva 用一个脚本安装在 Debian 或 Ubuntu 上，Android 和 Windows 客户端来自其 GitHub 发布页。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': '官方网站',
            '获取方式': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            '选项': '安装（Debian 和 Ubuntu）',
            '获取方式': '[README](https://github.com/AprileNunzio/Nuxiva) 中的一条命令；需要 sudo',
          },
          {
            '选项': '仅检查',
            '获取方式': '`sudo bash install.sh --check` 检查系统，不安装任何东西',
          },
          {
            '选项': '安装（Windows）',
            '获取方式': '据 README，用 WSL2 或实验性的 `install.ps1`',
          },
          {
            '选项': 'Android 和 Windows 客户端',
            '获取方式': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            '选项': '许可证',
            '获取方式': '[LICENSE 文件](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            '选项': '开发方条款',
            '获取方式': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: '评测版本：5.8.30，据 GitHub 发布页面于 2026 年 12 月 15 日发布，是核对时的最新上游更新。该发布列出了客户端用的 Android APK 和 Windows 安装文件；服务器通过终端脚本安装，不是双击安装包。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Nuxiva 需要 Debian 12 或 Ubuntu 22.04 及以上，以及至少 4 个 CPU 核心的机器；GPU 可选。**',
        ],
        columns: [
          '项目',
          '资料所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '资料所述': 'Debian 12 或 Ubuntu 22.04 及以上',
          },
          {
            '项目': '架构',
            '资料所述': 'x86_64 或 arm64',
          },
          {
            '项目': 'CPU',
            '资料所述': '最低 4 核；推荐 8 核以上',
          },
          {
            '项目': '内存',
            '资料所述': '最低 8 GB；推荐 16–32 GB',
          },
          {
            '项目': '存储',
            '资料所述': '最低 30 GB；推荐 100 GB 以上 NVMe',
          },
          {
            '项目': 'GPU',
            '资料所述': '不需要（量化的 CPU 模型）；推荐 8 GB 以上显存的 NVIDIA',
          },
          {
            '项目': '端口',
            '资料所述': '80 和 443 对外；8080 用于管理、REST 和 MCP，仅限私有网络',
          },
          {
            '项目': 'Windows',
            '资料所述': 'WSL2 或实验性的 `install.ps1`',
          },
        ],
        note: '据 README，较小的机器可以使用远程 Ollama 节点或云端模型。管理员登录通过 PAM 使用 Linux 管理员账号。',
      },
      features: {
        id: 'key-features',
        title: '资料确认的功能',
        content: [
          '**以下每一项都来自 Nuxiva 的 README，均未经测试。**',
        ],
        items: [
          '**语音与对话。** 离线唤醒词和语音识别、多语言语音合成、说话人识别和连续对话。',
          '**模型。** 一个优先级列表，把本地 Ollama 模型和可选的云端提供方放在一起，某个模型失败时自动切换到下一个。',
          '**家居与视觉。** Home Assistant 集成、本地人脸识别、带网络录像机的摄像头管理和手势控制。',
          '**智能体与工具。** 执行有风险的操作前会请求确认的工具型智能体、专业智能体，以及 8080 端口上的 MCP 服务器和 MCP 客户端。',
          '**客户端。** Web 管理桌面、展示屏、Android 应用、Windows 桌面助手、Linux 边缘节点和 ESP32 卫星设备。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '本地模型与数据流向',
        content: [
          '**据 README，语言模型通过 Ollama 在主机或你控制的节点上运行，云端提供方是可选的。** 云端凭据存放在加密的保险库中，隐私配置可按任务限制云端的使用。README 还描述了 Google 账号关联、消息桥接和外部 MCP 服务器，因此你添加的每个连接都是需要核查的数据路径。',
          '安装程序会下载系统软件包和模型，更新来自通过 CI 检查的 GitHub 修订版本。据 README，管理桌面、REST API 和 MCP 服务器通过 HTTPS 监听 8080 端口，仅供私有网络和 VPN 使用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的说法，不是审计结果；PromptQuorum 没有检查过 Nuxiva 的代码或网络流量。人脸识别、摄像头录像和语音功能可能涉及他人的数据，例如访客、邻居或儿童；可能适用个人信息保护方面的法律，开启前请先确认当地规定。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**有闲置 Linux 机器的家庭用户**，想在免费的个人许可范围内使用私有的语音和智能家居助手。',
          '**Home Assistant 用户**，想在现有系统旁增加语音、视觉和智能体层。',
          '**喜欢折腾的用户**，能接受以 root 权限运行的安装脚本、systemd 服务和实验性的 Windows 路径。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**商业使用。** 许可证要求商业使用另行取得书面付费许可；已阅读的页面没有给出价格或条款。',
          '**纯本地运行。** README 称除非你连接外部服务，否则没有数据离开网络；PromptQuorum 没有核查网络流量。',
          '**性能。** README 中的速度数字，例如不到一毫秒的反射路径，没有经过测量；PromptQuorum 没有运行任务。',
          '**界面语言。** README 列出英语、意大利语、法语和西班牙语，没有列出中文；PromptQuorum 没有测试助手在其他语言下的表现。',
          '**安全性。** 未找到外部审计；项目要求通过私密渠道报告漏洞。',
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
            '应用': '[LocalGhost](/zh/power-local-llm/localghost-review)',
            '平台': 'Linux、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '以 Android 应用为唯一客户端的私有个人 AI 服务器',
          },
          {
            '应用': '[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)',
            '平台': 'Linux、Web、iOS、Android',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '内置于 Home Assistant 的语音助手，借助 Whisper 和 Piper 在本地运行',
          },
          {
            '应用': '[Open Voice OS](/zh/power-local-llm/openvoiceos-review)',
            '平台': 'Linux、Mac、Raspberry Pi、Docker',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '带可选本地语音引擎的社区语音助手平台',
          },
          {
            '应用': '[Jarvis (isair)](/zh/power-local-llm/isair-jarvis-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Source-available（非商业）',
            '主要区别': '本地桌面语音助手，非商业使用免费',
          },
        ],
        note: '选择前请在各应用自己的页面核对当前价格、许可证和平台；这些应用均未与 Nuxiva 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我能在工作中或公司里使用 Nuxiva 吗？',
            a: '免费许可证不允许。LICENSE 文件只涵盖在家中的个人使用，说明在家经营业务不算个人使用，并要求商业使用另行取得书面付费许可；已阅读的页面没有公布价格。',
          },
          {
            q: 'Nuxiva 是开源的吗？',
            a: '按它自己的许可证，不是。README 写的是 open-source，但 LICENSE 第 8 条称其为带使用限制的 source-available 许可证，既不是 MIT 许可证，也不是 OSI 认可的许可证；此前按 MIT 发布的版本仍适用 MIT。',
          },
          {
            q: 'Nuxiva 需要 GPU 吗？能在 Windows 上运行吗？',
            a: '不需要 GPU；README 称量化的 CPU 模型可以运行，并推荐 NVIDIA 显卡。服务器面向 Debian 和 Ubuntu；Windows 需要 WSL2 或实验性的 PowerShell 脚本，另有 Windows 桌面助手作为客户端。',
          },
          {
            q: 'Nuxiva 支持哪些界面语言？',
            a: 'README 列出英语、意大利语、法语和西班牙语，没有列出中文。README 称助手会用对方说话的语言回答，但 PromptQuorum 没有测试其他语言。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Nuxiva 是近期有更新的 Linux 自托管助手，具备通过 Ollama 运行的本地模型、离线语音、Home Assistant 和摄像头功能，一条命令即可安装。另一方面，其许可证仅在家中个人使用时免费，商业使用需要未公布价格的付费许可，README 的 open-source 说法也与许可证文本不符；PromptQuorum 没有做测试，因此性能、纯本地运行和安全方面的说法都未得到证实。它适合有闲置 Linux 机器的家庭用户；打算商业使用的人应先拿到商业条款。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[开发方网站](https://nunziotech.com/)和[条款](https://nunziotech.com/terms) — 开发方和适用法律；阅读于 2026 年 12 月 25 日。',
          '[Nuxiva README](https://github.com/AprileNunzio/Nuxiva) — 功能、运行要求、安装步骤和端口。',
          '[LICENSE 文件](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0；2026 年 12 月 25 日通读全文。',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — 2026 年 12 月 15 日的 5.8.30 版，含 Android 和 Windows 客户端文件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LocalGhost 评测](/zh/power-local-llm/localghost-review) — 带 Android 应用的私有个人 AI 服务器。',
          '[Home Assistant Assist 评测](/zh/power-local-llm/home-assistant-assist-review) — 内置于 Home Assistant 的语音助手。',
          '[Open Voice OS 评测](/zh/power-local-llm/openvoiceos-review) — 开放的社区语音助手平台。',
          '[Jarvis 评测](/zh/power-local-llm/isair-jarvis-review) — 采用非商业许可证的本地桌面语音助手。',
          '[本地大模型软件目录](/directory) — 本地 AI 工具的完整目录。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Nuxiva 리뷰: 가정에서는 무료, 업무용은 유료 라이선스가 필요합니다',
    seoTitle: 'Nuxiva 리뷰: 가정용만 무료, 업무용은 유료',
    intro: 'Nuxiva는 Ollama를 통한 로컬 언어 모델, 오프라인 음성, Home Assistant, 카메라, 에이전트를 묶은 Linux용 셀프 호스팅 어시스턴트입니다. 개발사는 Nunzio Aprile의 프로젝트인 NunzioTech입니다. 이 리뷰는 [개발사 사이트](https://nunziotech.com/), README, LICENSE 파일, 릴리스 페이지를 2026년 12월 25일에 확인한 내용에 근거합니다. 5.8.30 버전은 2026년 12월 15일에 공개되었습니다. PromptQuorum은 Nuxiva를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Nuxiva는 Ollama 모델을 쓰는 Linux용 셀프 호스팅 어시스턴트입니다. 집에서의 개인 사용만 무료이며 업무용은 별도 유료 라이선스가 필요합니다.',
    twitterDescription: 'Nuxiva는 Ollama 모델을 쓰는 Linux용 셀프 호스팅 어시스턴트입니다. 집에서의 개인 사용만 무료이며 업무용은 별도 유료 라이선스가 필요합니다.',
    audience: 'Nuxiva가 로컬 모델로 동작하는지, 설치에 무엇이 필요한지, 라이선스가 무엇을 허용하는지, 데이터가 네트워크 밖으로 나갈 수 있는 곳이 어디인지 알고 싶은 가정 사용자와 셀프 호스팅 사용자.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nuxiva 리뷰',
    targetKeywords: [
      'nuxiva 리뷰',
      'nuxiva 셀프 호스팅 ai 어시스턴트',
      'nuxiva 라이선스',
      'nuxiva ollama home assistant',
      'linux용 로컬 ai 어시스턴트',
      'nuxiva localghost 비교',
    ],
    current_hardware_mentioned: [
      'Debian 12 or Ubuntu 22.04+',
      'x86_64 or arm64',
      'NVIDIA GPU with 8 GB+ VRAM (optional)',
    ],
    leadAnswerBlock: '**Nuxiva(5.8.30 버전, 2026년 12월 15일 공개)는 Ollama를 통해 로컬 모델을 실행하는 Linux용 셀프 호스팅 어시스턴트이며, 라이선스상 무료인 것은 집에서의 개인 사용뿐입니다.** **업무용은 별도 유료 라이선스가 필요하고, 라이선스 자체가 오픈소스가 아니라 소스 공개(source-available) 라이선스라고 밝힙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Nuxiva를 업무에 써도 되나요?',
        answer: '무료 라이선스로는 안 됩니다. LICENSE 파일에 따르면 무료 허용 범위는 집에서의 개인 사용뿐이고, 집에서 사업을 운영하는 것은 개인 사용에 포함되지 않으며, 상업적 사용에는 별도의 서면 유료 라이선스가 필요합니다. 그 가격은 공개되어 있지 않습니다.',
        bullets: [
          'Debian 12 또는 Ubuntu 22.04 이상(x86_64 또는 arm64)에서 동작하며, GPU는 필요하지 않으며, 하드웨어 최소 사양은 요구 사항에 정리했습니다.',
          '설치는 커밋을 고정하고 지문을 확인하는 명령 한 줄이며, --check 옵션으로 먼저 시스템을 점검할 수 있습니다.',
          '언어 모델은 Ollama로 실행되고 클라우드 모델은 선택 사항입니다. 관리자 로그인은 PAM을 통한 Linux 계정을 씁니다.',
          'Windows와 Android용 클라이언트 앱이 있고, 서버 자체는 Linux를 대상으로 합니다.',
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
        label: 'Nuxiva를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Nuxiva란 무엇인가',
        anchor: 'what-is-nuxiva',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '로컬 모델과 데이터 흐름',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 내용',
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
        label: '총평',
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
            text: 'Nuxiva는 Ollama를 통한 로컬 모델, 오프라인 음성, Home Assistant, 카메라를 갖춘 Linux용 셀프 호스팅 어시스턴트이며, 라이선스상 무료인 것은 집에서의 개인 사용뿐입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Debian이나 Ubuntu 기기에 명령 한 줄로 설치한 뒤 브라우저에서 표시 화면과 관리 화면을 엽니다. 기업은 별도의 유료 라이선스가 필요합니다.',
          },
        ],
        items: [
          '유지 관리: GitHub 릴리스 페이지에 따르면 5.8.30 버전이 2026년 12월 15일에 공개되었으므로 방치된 프로젝트 경고는 해당하지 않습니다.',
          '개발사: NunzioTech(Nunzio Aprile). 이용약관은 이탈리아 법률과 로마의 법원을 정하고 있습니다.',
          '라이선스: Nuxiva Personal and Commercial License 1.0. 집에서의 개인 사용은 무료이고 업무용은 유료 라이선스가 필요하며, 소스 공개 라이선스이지 오픈소스가 아닙니다.',
          '설치: Debian 12 또는 Ubuntu 22.04 이상에서 명령 한 줄. GPU는 필요하지 않습니다.',
          '근거: 개발사 사이트, README, LICENSE, 릴리스 페이지를 2026년 12월 25일에 확인한 내용이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Nuxiva를 설치하거나 실행하거나 측정하지 않았습니다. 로컬 동작, 보안, 기능에 관한 설명은 2026년 12월 25일에 확인한 페이지에 있는 개발사 자신의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nuxiva를 설치하기 전에',
        content: '**Nuxiva는 집에서의 개인 사용만 무료이며, README는 오픈소스라고 쓰지만 라이선스는 그렇지 않다고 밝힙니다.**',
        items: [
          '프로젝트 페이지가 앞세우지 않는 점: [LICENSE](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)에 따르면 집에서 사업을 운영하는 것은 개인 사용이 아니며, 상업적 사용에는 별도의 유료 라이선스가 필요합니다. 가격은 공개되어 있지 않습니다.',
          '알려진 제약: README가 언급하는 것은 Debian 12와 Ubuntu 22.04 이상뿐이고, Windows에는 WSL2나 실험적 스크립트가 필요하며, 화면 언어는 영어, 이탈리아어, 프랑스어, 스페인어입니다.',
          '주의: 한 줄 설치는 내려받은 스크립트를 sudo로 실행합니다. README는 install.sh를 내려받아 읽어 본 뒤 --check로 실행하라고 권하며, 이 옵션은 시스템만 점검하고 아무것도 설치하지 않습니다.',
          '대안: 프라이빗한 개인용 AI 서버는 [LocalGhost](/ko/power-local-llm/localghost-review), 로컬 음성 제어는 [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review), 열린 음성 어시스턴트는 [Open Voice OS](/ko/power-local-llm/openvoiceos-review)가 있습니다.',
          '이 페이지가 더하는 것: 라이선스 제한, 하드웨어 요구 사항, 설치 단계를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 Nuxiva를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-nuxiva',
        title: 'Nuxiva란 무엇인가',
        content: [
          '**Nuxiva는 Linux 기기 한 대 또는 몇 대를 가정이나 직장용 프라이빗 어시스턴트로 바꿔 주는 셀프 호스팅 어시스턴트입니다.** README에 따르면 음성 인식, 음성 합성, 얼굴 인식, 언어 모델, 자동화, 저장 공간이 본인이 소유한 하드웨어에서 실행됩니다. 코드는 [GitHub](https://github.com/AprileNunzio/Nuxiva)에 있고 개발사 사이트는 [nunziotech.com](https://nunziotech.com/)입니다.',
          'README에는 오프라인 웨이크 워드와 음성 엔진, Ollama를 통한 로컬 모델(클라우드는 선택), Home Assistant 연동, 로컬 얼굴 인식, 카메라 녹화, MCP 서버와 클라이언트, 작업을 계획하는 에이전트, Android, Windows, Linux 엣지 노드, ESP32 보드용 클라이언트가 설명되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '입수 방법',
        content: [
          '**Nuxiva는 Debian이나 Ubuntu에 스크립트로 설치하며, Android와 Windows 클라이언트는 GitHub 릴리스에서 받습니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': '웹사이트',
            '입수 방법': '[nunziotech.com](https://nunziotech.com/)',
          },
          {
            '옵션': '설치(Debian, Ubuntu)',
            '입수 방법': '[README](https://github.com/AprileNunzio/Nuxiva)의 명령 한 줄, sudo 필요',
          },
          {
            '옵션': '점검만 하기',
            '입수 방법': '`sudo bash install.sh --check`로 시스템만 점검하고 설치하지 않음',
          },
          {
            '옵션': '설치(Windows)',
            '입수 방법': 'README에 따르면 WSL2 또는 실험적 `install.ps1`',
          },
          {
            '옵션': 'Android·Windows 클라이언트',
            '입수 방법': '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases/latest)',
          },
          {
            '옵션': '라이선스',
            '입수 방법': '[LICENSE 파일](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/AprileNunzio/Nuxiva](https://github.com/AprileNunzio/Nuxiva)',
          },
          {
            '옵션': '개발사 이용약관',
            '입수 방법': '[nunziotech.com/terms](https://nunziotech.com/terms)',
          },
        ],
        note: '확인한 버전: 5.8.30. GitHub 릴리스 페이지에 따르면 2026년 12월 15일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 이 릴리스에는 클라이언트용 Android APK와 Windows 설치 파일이 들어 있습니다. 서버는 터미널 스크립트로 설치하며 더블클릭 설치 프로그램이 아닙니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Nuxiva에는 Debian 12 또는 Ubuntu 22.04 이상과 CPU 4코어 이상의 기기가 필요하며 GPU는 선택 사항입니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': '운영 체제',
            '자료의 설명': 'Debian 12 또는 Ubuntu 22.04 이상',
          },
          {
            '항목': '아키텍처',
            '자료의 설명': 'x86_64 또는 arm64',
          },
          {
            '항목': 'CPU',
            '자료의 설명': '최소 4코어, 권장 8코어 이상',
          },
          {
            '항목': '메모리',
            '자료의 설명': '최소 8 GB, 권장 16~32 GB',
          },
          {
            '항목': '저장 공간',
            '자료의 설명': '최소 30 GB, 권장 100 GB 이상 NVMe',
          },
          {
            '항목': 'GPU',
            '자료의 설명': '불필요(양자화된 CPU 모델), 권장은 VRAM 8 GB 이상 NVIDIA',
          },
          {
            '항목': '포트',
            '자료의 설명': '80과 443은 공개, 8080은 관리·REST·MCP용이며 사설 네트워크만',
          },
          {
            '항목': 'Windows',
            '자료의 설명': 'WSL2 또는 실험적 `install.ps1`',
          },
        ],
        note: 'README에 따르면 작은 기기는 원격 Ollama 노드나 클라우드 모델을 쓸 수 있습니다. 관리자 로그인은 PAM을 통한 Linux 관리자 계정을 씁니다.',
      },
      features: {
        id: 'key-features',
        title: '자료로 확인된 기능',
        content: [
          '**아래 항목은 모두 Nuxiva README에 있는 내용이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**음성과 대화.** 오프라인 웨이크 워드와 음성 인식, 여러 언어의 음성 합성, 화자 인식, 연속 대화.',
          '**모델.** 로컬 Ollama 모델과 선택적 클라우드 제공자를 하나의 우선순위 목록에 섞고, 모델이 실패하면 다음 모델로 넘어갑니다.',
          '**집과 영상 인식.** Home Assistant 연동, 로컬 얼굴 인식, 네트워크 비디오 레코더를 갖춘 카메라 관리, 손동작 제어.',
          '**에이전트와 도구.** 위험한 작업 전에 확인을 요청하는 도구 사용 에이전트, 전문 에이전트, 8080 포트의 MCP 서버와 MCP 클라이언트.',
          '**클라이언트.** 웹 관리 데스크톱, 키오스크 디스플레이, Android 앱, Windows 데스크톱 어시스턴트, Linux 엣지 노드, ESP32 위성 기기.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬 모델과 데이터 흐름',
        content: [
          '**README에 따르면 언어 모델은 호스트 또는 본인이 관리하는 노드에서 Ollama로 실행되며 클라우드 제공자는 선택 사항입니다.** 클라우드 자격 증명은 암호화된 보관소에 저장되고, 개인정보 프로필로 작업별 클라우드 사용을 제한할 수 있습니다. README에는 Google 계정 연결, 메시징 연동, 외부 MCP 서버도 설명되어 있으므로 추가하는 연결마다 확인해야 할 데이터 경로입니다.',
          '설치 프로그램은 시스템 패키지와 모델을 내려받고, 업데이트는 CI 검사를 통과한 GitHub 리비전에서 옵니다. README에 따르면 관리 데스크톱, REST API, MCP 서버는 8080 포트에서 HTTPS로 대기하며 사설 네트워크와 VPN 전용입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 Nuxiva의 코드나 네트워크 트래픽을 조사하지 않았습니다. 얼굴 인식, 카메라 녹화, 음성 기능은 손님, 이웃, 어린이 등 다른 사람의 데이터와 관련될 수 있고 개인정보 보호 관련 법령이 적용될 수 있으니, 켜기 전에 지역 규정을 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합',
        items: [
          '**남는 Linux 기기가 있는 가정 사용자**로, 무료 개인용 라이선스 범위에서 프라이빗한 음성·스마트홈 어시스턴트를 쓰고 싶은 분.',
          '**Home Assistant 사용자**로, 기존 환경 옆에 음성, 영상 인식, 에이전트 계층을 더하고 싶은 분.',
          '**직접 만지기를 즐기는 분**으로, root로 실행하는 설치 스크립트, systemd 서비스, 실험적인 Windows 경로를 다룰 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**업무용 사용.** 라이선스는 상업적 사용에 별도의 서면 유료 라이선스를 요구하지만, 확인한 페이지에는 가격도 조건도 없습니다.',
          '**완전한 로컬 동작.** README는 외부 서비스를 연결하지 않는 한 네트워크 밖으로 나가는 것이 없다고 하지만, PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다.',
          '**성능.** README의 속도 수치(1밀리초 미만의 리플렉스 경로 등)는 측정하지 않았습니다. PromptQuorum은 작업을 실행하지 않았습니다.',
          '**화면 언어.** README가 언급하는 것은 영어, 이탈리아어, 프랑스어, 스페인어이며 한국어는 찾지 못했습니다. PromptQuorum은 다른 언어에서의 어시스턴트 동작을 테스트하지 않았습니다.',
          '**보안.** 외부 감사는 찾지 못했습니다. 프로젝트는 취약점을 비공개 창구로 신고하도록 요청합니다.',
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
            '앱': '[LocalGhost](/ko/power-local-llm/localghost-review)',
            '플랫폼': 'Linux, Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Android 앱을 유일한 클라이언트로 쓰는 프라이빗 개인용 AI 서버',
          },
          {
            '앱': '[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)',
            '플랫폼': 'Linux, Web, iOS, Android',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Home Assistant에 내장된 음성 어시스턴트, Whisper와 Piper로 로컬 동작',
          },
          {
            '앱': '[Open Voice OS](/ko/power-local-llm/openvoiceos-review)',
            '플랫폼': 'Linux, Mac, Raspberry Pi, Docker',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '선택적 로컬 음성 엔진을 갖춘 커뮤니티 음성 어시스턴트 플랫폼',
          },
          {
            '앱': '[Jarvis (isair)](/ko/power-local-llm/isair-jarvis-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Source-available(비상업)',
            '주요 차이': '비상업적 사용은 무료인 로컬 데스크톱 음성 어시스턴트',
          },
        ],
        note: '선택하기 전에 각 앱의 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하십시오. 이 중 어느 것도 Nuxiva와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Nuxiva를 직장이나 회사에서 써도 되나요?',
            a: '무료 라이선스로는 안 됩니다. LICENSE 파일은 집에서의 개인 사용만 대상으로 하고, 집에서 사업을 운영하는 것은 개인 사용이 아니라고 밝히며, 상업적 사용에는 별도의 서면 유료 라이선스를 요구합니다. 확인한 페이지에는 가격이 공개되어 있지 않았습니다.',
          },
          {
            q: 'Nuxiva는 오픈소스인가요?',
            a: '자체 라이선스에 따르면 아닙니다. README는 open-source라고 쓰지만 LICENSE 8조는 사용 제한이 있는 source-available 라이선스이며 MIT 라이선스도 OSI 승인 라이선스도 아니라고 밝힙니다. MIT로 배포된 이전 릴리스는 계속 MIT입니다.',
          },
          {
            q: 'Nuxiva에 GPU가 필요한가요? Windows에서 동작하나요?',
            a: 'GPU는 필요하지 않으며, README는 양자화된 CPU 모델이 동작한다고 하고 NVIDIA를 권장합니다. 서버는 Debian과 Ubuntu를 대상으로 하며, Windows에는 WSL2나 실험적 PowerShell 스크립트가 필요합니다. 클라이언트로는 Windows 데스크톱 어시스턴트가 있습니다.',
          },
          {
            q: 'Nuxiva는 한국어 화면을 지원하나요?',
            a: 'README가 언급하는 화면 언어는 영어, 이탈리아어, 프랑스어, 스페인어이며 한국어는 찾지 못했습니다. 어시스턴트는 말을 건 언어로 답한다고 README가 밝히지만, PromptQuorum은 한국어 동작을 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Nuxiva는 Ollama를 통한 로컬 모델, 오프라인 음성, Home Assistant와 카메라 기능을 갖추고 명령 한 줄로 설치되는, 최근 업데이트된 Linux용 셀프 호스팅 어시스턴트입니다. 반면 라이선스상 무료인 것은 집에서의 개인 사용뿐이고, 업무용은 가격이 공개되지 않은 유료 라이선스가 필요하며, README의 open-source 표기는 라이선스 본문과 맞지 않습니다. PromptQuorum은 테스트를 하지 않았으므로 성능, 완전한 로컬 동작, 보안에 관한 주장은 확인되지 않았습니다. 남는 Linux 기기가 있는 가정 사용자에게 어울리며, 업무용을 생각한다면 먼저 상업 조건을 받아 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[개발사 사이트](https://nunziotech.com/)와 [이용약관](https://nunziotech.com/terms) — 개발사와 준거법. 2026년 12월 25일에 확인.',
          '[Nuxiva README](https://github.com/AprileNunzio/Nuxiva) — 기능, 요구 사항, 설치 단계, 포트.',
          '[LICENSE 파일](https://github.com/AprileNunzio/Nuxiva/blob/main/LICENSE) — Nuxiva Personal and Commercial License 1.0. 2026년 12월 25일에 전문을 확인.',
          '[GitHub Releases](https://github.com/AprileNunzio/Nuxiva/releases) — 2026년 12월 15일의 5.8.30 버전과 Android·Windows 클라이언트 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LocalGhost 리뷰](/ko/power-local-llm/localghost-review) — Android 앱이 있는 프라이빗 개인용 AI 서버.',
          '[Home Assistant Assist 리뷰](/ko/power-local-llm/home-assistant-assist-review) — Home Assistant에 내장된 음성 어시스턴트.',
          '[Open Voice OS 리뷰](/ko/power-local-llm/openvoiceos-review) — 열린 커뮤니티 음성 어시스턴트 플랫폼.',
          '[Jarvis 리뷰](/ko/power-local-llm/isair-jarvis-review) — 비상업 라이선스의 로컬 데스크톱 음성 어시스턴트.',
          '[로컬 LLM 소프트웨어 디렉터리](/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
