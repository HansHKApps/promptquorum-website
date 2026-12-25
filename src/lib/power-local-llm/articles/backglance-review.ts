// Backglance Review
// Slug: backglance-review
// Sources read 2026-12-25, no hands-on testing: backglance.kyosweb.com (home, docs: ai-configuration, ai-summary-and-chat, privacy-setting, cloud-sync, data-management, resource-usage, activity-record, screen-memory-search),
// github.com/Tomotsugu-dev/Backglance (README, release v0.14.3 of 2026-12-23, issue 245). Free software: no storefront prices, so no currency localisation needed.
// No privacy policy or imprint on the site (/privacy, /terms, /imprint return 404) -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://backglance.kyosweb.com/',
    nugget: {
      angle: 'cloud AI option gets window titles',
      fact: 'The AI configuration page says a cloud API receives app names, window titles, the activity timeline and the “About you” text, and chat also sends questions and OCR screen text; screenshot images are not uploaded.',
      sourceUrl: 'https://backglance.kyosweb.com/docs/en/ai-configuration/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance Review: Cloud AI Option Gets Your Window Titles',
    seoTitle: 'Backglance Review: Cloud AI Gets Your Window Titles',
    intro: '[Backglance](https://backglance.kyosweb.com/) is a free, GPL-3.0 desktop app for Windows, macOS and Linux that records which app you use and for how long, and can write daily and weekly reports with a local AI model. This review covers version 0.14.3, released on 23 December 2026, and rests on the project website, its documentation and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Backglance review: free local-first screen-time tracker. Per its docs, the optional cloud AI receives app names and window titles, not screenshots.',
    twitterDescription: 'Backglance review: free screen-time tracker with local AI reports. The optional cloud AI receives app names and window titles, per its documentation.',
    audience: 'People who want to see where their computer time goes and need to know what stays on their own machine.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'backglance review',
    targetKeywords: [
      'backglance review',
      'backglance',
      'screen time tracker local ai',
      'open source screen time tracker',
      'backglance cloud ai privacy',
      'backglance download',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance is a free desktop app that tracks how long you use each app and can summarize your day with an AI model that runs on your own computer.** **The thing to weigh: its optional cloud AI receives app names, window titles and your activity timeline, per the project’s own documentation.**',
    quickAnswerTop: {
      en: {
        question: 'Does Backglance keep my data on my own computer?',
        answer: 'By default, yes. Per the project, data stays on your computer and the AI uses a local model. Cloud AI and cloud sync are separate options that are off by default; if you turn them on, text or records leave the machine, and screenshot images never sync.',
        bullets: [
          'GPL-3.0 licence and free; no paid plan found.',
          'Windows installer, macOS disk image, and Linux .deb or .rpm packages.',
          'The local AI engine is a separate download of about 16 to 605 MB, per the docs.',
          'Latest release: 0.14.3, dated 23 December 2026.',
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
        label: 'Before You Install Backglance',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Backglance?',
        anchor: 'what-is-backglance',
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
            text: 'Backglance is a free desktop app that records which app you use and for how long, and writes daily and weekly reports.',
          },
          {
            type: 'plain-terms',
            text: 'It runs in the background on Windows, macOS or Linux, keeps its records on your computer, and can use a local AI model for reports and for questions about your day.',
          },
        ],
        items: [
          'Price: free under the GPL-3.0 licence; a cloud AI provider you connect bills separately.',
          'Platforms: Windows, macOS and Linux (Ubuntu 22.04 or later, Debian 12 or later, or Fedora).',
          'Local or cloud: per the project, data stays on your computer by default and the AI uses a local model; cloud AI and cloud sync are optional and off by default.',
          'Screenshots: off by default; when on, they are kept for 7 days unless you change it, and text recognition (OCR) is optional.',
          'Maintenance: release 0.14.3 is dated 23 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public sources read on 25 December 2026. PromptQuorum has not run Backglance, so report quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Backglance',
        content: '**Check three things before you install Backglance: what the cloud AI option sends, the extra download for local AI, and the unsigned Windows installer.**',
        items: [
          'Worth knowing first: the local AI engine is not installed by default; you download it in the settings, about 16 to 605 MB depending on your system, per the [AI configuration page](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Known limit: monthly AI reports are still in development and cannot be generated yet, per the [AI summaries page](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/).',
          'Be careful: with a cloud API, the text sent includes app names, window titles, your activity timeline and the “About you” text; chat also sends your questions and screen text found by OCR. Screenshot images are not uploaded, per the [AI configuration page](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'On Windows the installer is not signed yet, so Windows shows “Windows protected your PC”, per the [website](https://backglance.kyosweb.com/en/); on Linux under Wayland only GNOME 46 to 51 is supported.',
          'Alternatives: [Dayflow](/power-local-llm/dayflow-review) is a Mac-only work journal built on screenshots, and [Screenpipe](/power-local-llm/screenpipe-review) records screen and audio history; neither was tested here.',
          'What this page adds: what stays on your computer, what a cloud AI or cloud sync would send, and what to check before installing, in one place.',
        ],
        note: 'Read on 25 December 2026; these are the project’s statements and user reports, not test results.',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'What Is Backglance?',
        content: [
          '**Backglance is a desktop app that records the focused app and the time you spend in it, then shows daily, weekly and monthly statistics.** Per its documentation, basic time tracking works without screenshots; screenshots with text recognition (OCR), AI summaries, AI chat and multi-device sync are optional.',
          'The project is published on GitHub by Tomotsugu-dev under the GPL-3.0 licence, with documentation at [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/). The site footer credits “Backglance contributors”, and the data folder is named Hindsight, per the [data management page](https://backglance.kyosweb.com/docs/en/data-management/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**Backglance installs from an ordinary installer on Windows, macOS and Linux; no terminal is needed.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': 'The x64 setup .exe from the [Releases page](https://github.com/Tomotsugu-dev/Backglance/releases/latest); the installer is not signed',
          },
          {
            Option: 'macOS',
            'How to get it': 'The universal .dmg disk image from the [Releases page](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            Option: 'Linux',
            'How to get it': 'A .deb (Ubuntu 22.04 or later, Debian 12 or later) or an .rpm (Fedora) from the [Releases page](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            Option: 'Website',
            'How to get it': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No privacy-policy page found on the site',
          },
        ],
        note: 'Version reviewed: 0.14.3, released on 23 December 2026 per GitHub, the latest release at the time of checking. Per the release notes, do not downgrade to 0.12 or earlier, and once cloud sync encryption is on, do not downgrade to 0.13 or earlier.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**You need a Windows, macOS or Linux computer; a local AI model needs extra hardware that the documentation does not size.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Windows',
            'What the sources say': 'Setup .exe; not signed, so Windows shows a warning',
          },
          {
            Item: 'macOS',
            'What the sources say': 'Universal .dmg; the website names no minimum macOS version',
          },
          {
            Item: 'Linux',
            'What the sources say': 'Ubuntu 22.04 or later, Debian 12 or later or Fedora; on Wayland only GNOME 46 to 51',
          },
          {
            Item: 'Local AI',
            'What the sources say': 'Engine download of about 16 to 605 MB, matched to hardware such as Mac Metal or NVIDIA CUDA; model sizes are not stated',
          },
          {
            Item: 'Cloud AI',
            'What the sources say': 'Optional; an OpenAI-compatible API, off by default',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free; a cloud provider you connect bills separately',
          },
        ],
        note: 'The documentation lists resource figures for version 0.14.1 (for example about 135 MB of memory on Windows and about 195 MB on macOS with the main window open and default settings). They are the maker’s own measurements on one PC and one MacBook Air; PromptQuorum did not measure them.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the documentation or the README; none was tested.**',
        ],
        items: [
          '**Activity statistics.** Records the focused app with a 30-second capture interval and a 3-minute idle timeout by default, and shows daily, weekly, monthly and all-time views.',
          '**Categories.** Apps and website domains are sorted into editable categories for clearer statistics.',
          '**Screen memory.** With screenshots on, text recognition (OCR) makes on-screen text searchable; screenshots are kept for 7 days by default and the recognized text stays searchable.',
          '**AI reports and chat.** Daily and weekly reports from your activity, and a chat that answers questions such as how much time a project took, with links to its sources.',
          '**Local or cloud models.** Preset local models, your own GGUF files or a Hugging Face repository link; alternatively an OpenAI-compatible cloud API.',
          '**Sync and export.** Optional sync through WebDAV or Google Drive, and export to HTML, Markdown, Excel or JSON.',
          '**Plugins and themes.** A plugin market with a Pomodoro-style Focus plugin and community plugins, plus a theme market.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the project, data stays on your computer by default, and the AI uses a local model unless you configure a cloud API.** The [privacy settings page](https://backglance.kyosweb.com/docs/en/privacy-setting/) says you can skip screenshots for apps, window titles or web addresses that contain keywords. Screenshots are off by default, and website domains, not full page addresses, are recorded by default.',
          '**Two optional paths send data out.** A cloud AI receives text: app names, window titles, your activity timeline and the “About you” text, and chat adds your questions and OCR screen text; screenshot images are not uploaded, per the [AI configuration page](https://backglance.kyosweb.com/docs/en/ai-configuration/). Cloud sync through WebDAV or Google Drive shares activity records and app settings; AI summaries, chat history and screen text sync only if you enable each, and screenshot images never sync, per the [cloud sync page](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s statements, not audit results. PromptQuorum did not inspect Backglance’s network traffic. Per the 0.14.3 release notes, devices that could not see other devices’ data now apply their Privacy settings on update and delete matching local records and screenshots; read that note before updating.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want to see where their computer time goes** and accept a background recorder of app names and times.',
          '**Users who want AI reports without a cloud service** and can download the local engine and a model.',
          '**People with several computers** who want one combined view and will set up WebDAV or Google Drive sync.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Report quality.** PromptQuorum generated no reports, so how well local models summarize your activity was not assessed. A user report, [issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245), says small on-device models copy untranslated strings and window-title noise from the input into the summary; it was filed for version 0.11.1.',
          '**Speed and hardware fit.** The documentation gives no model sizes or video-memory needs, and its resource figures are the maker’s measurements of version 0.14.1.',
          '**Network behaviour.** No traffic was inspected; every data statement here comes from the documentation.',
          '**Installers.** PromptQuorum did not examine the installers, and the Windows installer is unsigned.',
          '**Operator.** No company, country or privacy policy was found; the site credits “Backglance contributors”.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'License',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Dayflow](/power-local-llm/dayflow-review)',
            License: 'MIT',
            'Key difference': 'Mac-only work journal that analyzes low-frequency screenshots with Ollama, LM Studio or a cloud provider',
          },
          {
            Tool: '[Screenpipe](/power-local-llm/screenpipe-review)',
            License: 'Screenpipe Commercial License (source-available)',
            'Key difference': 'Records screen and audio history and exposes it to agents through a local API and an MCP server',
          },
        ],
        note: 'Licences and descriptions as listed in the directory entries; neither was tested against Backglance.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Backglance free?',
            a: 'The code is licensed under GPL-3.0 and the website calls it free; no paid plan was found. A cloud AI provider you connect bills separately; a local model runs on your own hardware.',
          },
          {
            q: 'Does Backglance record screenshots by default?',
            a: 'No. Per the documentation, screenshots are off by default and basic time tracking works without them. If you enable them, they are kept for 7 days by default and the recognized text stays searchable.',
          },
          {
            q: 'Can I use Backglance without any cloud service?',
            a: 'Per the documentation, local models keep content on your device, and cloud API and cloud sync are off by default. The local engine and models are downloaded from Hugging Face and GitHub, per the AI configuration page.',
          },
          {
            q: 'Which cloud AI providers does it support?',
            a: 'OpenAI-compatible APIs, with presets for OpenAI, DeepSeek, Kimi (Moonshot), OpenRouter, Together and Groq, plus any other compatible URL, per the documentation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Backglance suits people who want an automatic record of where their computer time goes and are willing to download a local AI engine for reports. Keep cloud AI and cloud sync off unless you accept that app names, window titles and your activity timeline leave the machine, set the privacy filters before enabling screenshots, and expect an unsigned Windows installer. Anyone who needs a signed installer, a named operator or proven report quality should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Backglance website](https://backglance.kyosweb.com/en/) — official site, downloads and requirements.',
          '[Feature reference](https://backglance.kyosweb.com/docs/en/) — documentation index.',
          '[AI configuration](https://backglance.kyosweb.com/docs/en/ai-configuration/) — local models, cloud API and what is sent.',
          '[AI summaries and chat](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — reports, chat and defaults.',
          '[Privacy settings](https://backglance.kyosweb.com/docs/en/privacy-setting/) — filters and defaults.',
          '[Cloud sync](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — what is synced.',
          '[Data management](https://backglance.kyosweb.com/docs/en/data-management/) — retention and export.',
          '[Resource usage](https://backglance.kyosweb.com/docs/en/resource-usage/) — the maker’s measurements.',
          '[Repository and README](https://github.com/Tomotsugu-dev/Backglance#readme) — features, quick start and GPL-3.0 licence.',
          '[Release v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — release notes dated 23 December 2026.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — user report on small-model summaries.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Dayflow](/power-local-llm/dayflow-review) — turns screenshots into a workday timeline',
          '[Screenpipe](/power-local-llm/screenpipe-review) — records screen and audio history',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Backglance Review: Cloud AI Option Gets Your Window Titles',
      description: 'Backglance review: free local-first screen-time tracker. Per its docs, the optional cloud AI receives app names and window titles, not screenshots.',
      url: 'https://www.promptquorum.com/power-local-llm/backglance-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Backglance',
          url: 'https://backglance.kyosweb.com/',
          operatingSystem: 'Windows, macOS, Linux',
          license: 'GPL-3.0',
          softwareVersion: '0.14.3',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/backglance-review',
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
          name: 'Backglance Review',
          item: 'https://www.promptquorum.com/power-local-llm/backglance-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance: Cloud-KI erhält Ihre Fenstertitel',
    seoTitle: 'Backglance-Rezension: Cloud-KI erhält Fenstertitel',
    intro: '[Backglance](https://backglance.kyosweb.com/) ist eine kostenlose Desktop-App unter GPL-3.0 für Windows, macOS und Linux. Sie erfasst, welche App Sie wie lange nutzen, und kann mit einem lokalen KI-Modell Tages- und Wochenberichte schreiben. Diese Rezension behandelt Version 0.14.3 vom 23. Dezember 2026 und beruht auf der Projekt-Website, der Dokumentation und dem GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Backglance-Rezension: kostenloser Bildschirmzeit-Tracker, lokal zuerst. Laut Doku erhält die optionale Cloud-KI App-Namen und Fenstertitel, keine Bilder.',
    twitterDescription: 'Backglance-Rezension: kostenloser Bildschirmzeit-Tracker mit Berichten per lokaler KI. Die optionale Cloud-KI erhält laut Dokumentation App-Namen und Fenstertitel.',
    audience: 'Menschen, die wissen wollen, wohin ihre Computerzeit geht, und erfahren müssen, was auf dem eigenen Rechner bleibt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'backglance rezension',
    targetKeywords: [
      'backglance rezension',
      'backglance',
      'bildschirmzeit tracker lokale ki',
      'open source bildschirmzeit tracker',
      'backglance cloud ki datenschutz',
      'backglance download',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance ist eine kostenlose Desktop-App, die erfasst, wie lange Sie jede App nutzen, und Ihren Tag mit einem KI-Modell auf Ihrem eigenen Rechner zusammenfassen kann.** **Abzuwägen ist: Die optionale Cloud-KI erhält laut Dokumentation des Projekts App-Namen, Fenstertitel und Ihren Aktivitätsverlauf.**',
    quickAnswerTop: {
      de: {
        question: 'Bleiben meine Daten bei Backglance auf meinem eigenen Rechner?',
        answer: 'Standardmäßig ja. Laut Projekt bleiben die Daten auf Ihrem Rechner, und die KI nutzt ein lokales Modell. Cloud-KI und Cloud-Sync sind getrennte Optionen, die standardmäßig ausgeschaltet sind; schalten Sie sie ein, verlassen Text oder Einträge den Rechner, Screenshot-Bilder werden nie synchronisiert.',
        bullets: [
          'GPL-3.0-Lizenz und kostenlos; kein Bezahltarif gefunden.',
          'Windows-Installer, macOS-Disk-Image sowie Linux-Pakete (.deb oder .rpm).',
          'Die lokale KI-Engine ist laut Dokumentation ein separater Download von etwa 16 bis 605 MB.',
          'Neueste Version: 0.14.3 vom 23. Dezember 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation von Backglance',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Backglance?',
        anchor: 'what-is-backglance',
      },
      {
        label: 'Bezug und Download',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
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
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Konkurrenten und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        label: 'Weiterlesen',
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
            text: 'Backglance ist eine kostenlose Desktop-App, die erfasst, welche App Sie wie lange nutzen, und Tages- und Wochenberichte schreibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie läuft im Hintergrund unter Windows, macOS oder Linux, speichert ihre Daten auf Ihrem Rechner und kann ein lokales KI-Modell für Berichte und Fragen zu Ihrem Tag nutzen.',
          },
        ],
        items: [
          'Preis: kostenlos unter der GPL-3.0-Lizenz; ein angebundener Cloud-KI-Anbieter rechnet separat ab.',
          'Plattformen: Windows, macOS und Linux (Ubuntu 22.04 oder neuer, Debian 12 oder neuer oder Fedora).',
          'Lokal oder Cloud: Laut Projekt bleiben die Daten standardmäßig auf Ihrem Rechner und die KI nutzt ein lokales Modell; Cloud-KI und Cloud-Sync sind optional und standardmäßig aus.',
          'Screenshots: standardmäßig aus; wenn aktiv, werden sie 7 Tage aufbewahrt, sofern Sie das nicht ändern, und die Texterkennung (OCR) ist optional.',
          'Pflege: Die Version 0.14.3 trägt das Datum 23. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind öffentliche Quellen vom 25. Dezember 2026. PromptQuorum hat Backglance nicht ausgeführt; Berichtsqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Backglance',
        content: '**Prüfen Sie vor der Installation von Backglance drei Dinge: was die Cloud-KI-Option sendet, den zusätzlichen Download für die lokale KI und den unsignierten Windows-Installer.**',
        items: [
          'Zuerst wissenswert: Die lokale KI-Engine ist nicht vorinstalliert; Sie laden sie in den Einstellungen herunter, etwa 16 bis 605 MB je nach System, laut der [Seite zur KI-Konfiguration](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Bekannte Grenze: Monatsberichte per KI sind noch in Entwicklung und lassen sich noch nicht erstellen, laut der [Seite zu KI-Zusammenfassungen](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/).',
          'Vorsicht: Bei einer Cloud-API enthält der gesendete Text App-Namen, Fenstertitel, Ihren Aktivitätsverlauf und den Text „About you“; der Chat sendet zusätzlich Ihre Fragen und per OCR erkannten Bildschirmtext. Screenshot-Bilder werden nicht hochgeladen, laut der [Seite zur KI-Konfiguration](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Unter Windows ist der Installer noch nicht signiert, daher zeigt Windows „Der Computer wurde durch Windows geschützt“, laut der [Website](https://backglance.kyosweb.com/en/); unter Linux mit Wayland wird nur GNOME 46 bis 51 unterstützt.',
          'Alternativen: [Dayflow](/de/power-local-llm/dayflow-review) ist ein Arbeitsjournal nur für den Mac auf Basis von Screenshots, und [Screenpipe](/de/power-local-llm/screenpipe-review) zeichnet Bildschirm- und Audioverlauf auf; beide wurden hier nicht getestet.',
          'Was diese Seite ergänzt: was auf Ihrem Rechner bleibt, was eine Cloud-KI oder Cloud-Sync senden würde und was Sie vor der Installation prüfen sollten, an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; es handelt sich um Aussagen des Projekts und Nutzerberichte, nicht um Testergebnisse.',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'Was ist Backglance?',
        content: [
          '**Backglance ist eine Desktop-App, die die aktive App und die dort verbrachte Zeit erfasst und daraus Tages-, Wochen- und Monatsstatistiken erstellt.** Laut Dokumentation funktioniert die einfache Zeiterfassung ohne Screenshots; Screenshots mit Texterkennung (OCR), KI-Zusammenfassungen, KI-Chat und Synchronisierung über mehrere Geräte sind optional.',
          'Das Projekt wird auf GitHub von Tomotsugu-dev unter der GPL-3.0-Lizenz veröffentlicht, die Dokumentation liegt unter [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/). Die Fußzeile der Website nennt „Backglance contributors“, und der Datenordner heißt laut der [Seite zur Datenverwaltung](https://backglance.kyosweb.com/docs/en/data-management/) Hindsight.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**Backglance wird unter Windows, macOS und Linux über ein gewöhnliches Installationsprogramm installiert; ein Terminal ist nicht nötig.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Windows',
            'So erhalten Sie es': 'Die x64-Setup-.exe von der [Releases-Seite](https://github.com/Tomotsugu-dev/Backglance/releases/latest); der Installer ist nicht signiert',
          },
          {
            Weg: 'macOS',
            'So erhalten Sie es': 'Das universelle .dmg-Image von der [Releases-Seite](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            Weg: 'Linux',
            'So erhalten Sie es': 'Eine .deb-Datei (Ubuntu 22.04 oder neuer, Debian 12 oder neuer) oder eine .rpm-Datei (Fedora) von der [Releases-Seite](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            Weg: 'Dokumentation',
            'So erhalten Sie es': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Auf der Website keine Datenschutzerklärung gefunden',
          },
        ],
        note: 'Geprüfte Version: 0.14.3, laut GitHub am 23. Dezember 2026 veröffentlicht und zum Zeitpunkt der Prüfung die neueste. Laut Versionshinweisen sollten Sie nicht auf 0.12 oder früher zurückgehen; ist die Verschlüsselung der Cloud-Synchronisierung aktiv, nicht auf 0.13 oder früher.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen einen Windows-, macOS- oder Linux-Rechner; ein lokales KI-Modell benötigt zusätzliche Hardware, die die Dokumentation nicht beziffert.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Windows',
            'Laut Quellen': 'Setup-.exe; nicht signiert, daher zeigt Windows eine Warnung',
          },
          {
            Punkt: 'macOS',
            'Laut Quellen': 'Universelles .dmg; die Website nennt keine macOS-Mindestversion',
          },
          {
            Punkt: 'Linux',
            'Laut Quellen': 'Ubuntu 22.04 oder neuer, Debian 12 oder neuer oder Fedora; unter Wayland nur GNOME 46 bis 51',
          },
          {
            Punkt: 'Lokale KI',
            'Laut Quellen': 'Engine-Download von etwa 16 bis 605 MB, passend zur Hardware wie Mac Metal oder NVIDIA CUDA; Modellgrößen sind nicht angegeben',
          },
          {
            Punkt: 'Cloud-KI',
            'Laut Quellen': 'Optional; eine OpenAI-kompatible API, standardmäßig aus',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Kostenlos; ein angebundener Cloud-Anbieter rechnet separat ab',
          },
        ],
        note: 'Die Dokumentation nennt Ressourcenwerte für Version 0.14.1 (etwa 135 MB Speicher unter Windows und etwa 195 MB unter macOS bei geöffnetem Hauptfenster und Standardeinstellungen). Das sind eigene Messungen des Herstellers auf einem PC und einem MacBook Air; PromptQuorum hat sie nicht gemessen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus der Dokumentation oder der README; nichts wurde getestet.**',
        ],
        items: [
          '**Aktivitätsstatistik.** Erfasst die aktive App standardmäßig im 30-Sekunden-Takt mit 3 Minuten Leerlauf-Timeout und zeigt Tages-, Wochen-, Monats- und Gesamtansichten.',
          '**Kategorien.** Apps und Website-Domains werden in bearbeitbare Kategorien einsortiert, damit die Statistik klarer wird.',
          '**Bildschirmgedächtnis.** Bei aktivierten Screenshots macht die Texterkennung (OCR) Bildschirmtext durchsuchbar; Screenshots werden standardmäßig 7 Tage aufbewahrt, der erkannte Text bleibt durchsuchbar.',
          '**KI-Berichte und Chat.** Tages- und Wochenberichte aus Ihrer Aktivität sowie ein Chat, der Fragen beantwortet, etwa wie viel Zeit ein Projekt gekostet hat, mit Links zu den Quellen.',
          '**Lokale oder Cloud-Modelle.** Voreingestellte lokale Modelle, eigene GGUF-Dateien oder ein Hugging-Face-Repository-Link; alternativ eine OpenAI-kompatible Cloud-API.',
          '**Sync und Export.** Optionale Synchronisierung über WebDAV oder Google Drive sowie Export nach HTML, Markdown, Excel oder JSON.',
          '**Plugins und Themes.** Ein Plugin-Markt mit dem Pomodoro-artigen Focus-Plugin und Community-Plugins sowie ein Theme-Markt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt bleiben die Daten standardmäßig auf Ihrem Rechner, und die KI nutzt ein lokales Modell, solange Sie keine Cloud-API einrichten.** Die [Seite zu den Datenschutzeinstellungen](https://backglance.kyosweb.com/docs/en/privacy-setting/) nennt Filter, mit denen Screenshots für Apps, Fenstertitel oder Webadressen mit bestimmten Stichwörtern ausgelassen werden. Screenshots sind standardmäßig aus, und standardmäßig werden Website-Domains, nicht vollständige Seitenadressen, erfasst.',
          '**Zwei optionale Wege senden Daten nach außen.** Eine Cloud-KI erhält Text: App-Namen, Fenstertitel, Ihren Aktivitätsverlauf und den Text „About you“; der Chat fügt Ihre Fragen und OCR-Bildschirmtext hinzu. Screenshot-Bilder werden nicht hochgeladen, laut der [Seite zur KI-Konfiguration](https://backglance.kyosweb.com/docs/en/ai-configuration/). Cloud-Sync über WebDAV oder Google Drive teilt Aktivitätseinträge und App-Einstellungen; KI-Zusammenfassungen, Chatverlauf und Bildschirmtext werden nur synchronisiert, wenn Sie jeweils aktivieren, und Screenshot-Bilder nie, laut der [Seite zum Cloud-Sync](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Projekts, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr von Backglance nicht untersucht. Laut Versionshinweisen zu 0.14.3 wenden Geräte, die bisher die Daten anderer Geräte nicht sehen konnten, ihre Datenschutzeinstellungen beim Update an und löschen passende lokale Einträge und Screenshots; lesen Sie den Hinweis vor dem Update.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Menschen, die wissen wollen, wohin ihre Computerzeit geht,** und einen Hintergrundrekorder für App-Namen und Zeiten akzeptieren.',
          '**Nutzer, die KI-Berichte ohne Cloud-Dienst wollen** und die lokale Engine sowie ein Modell herunterladen können.',
          '**Menschen mit mehreren Rechnern,** die eine gemeinsame Ansicht möchten und WebDAV- oder Google-Drive-Sync einrichten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Berichtsqualität.** PromptQuorum hat keine Berichte erzeugt, daher ist nicht bewertet, wie gut lokale Modelle Ihre Aktivität zusammenfassen. Ein Nutzerbericht, [Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245), sagt, dass kleine Modelle auf dem Gerät nicht übersetzte Zeichenfolgen und Fenstertitel-Rauschen aus der Eingabe in die Zusammenfassung übernehmen; er wurde für Version 0.11.1 gemeldet.',
          '**Tempo und Hardwarebedarf.** Die Dokumentation nennt keine Modellgrößen oder Grafikspeicher-Bedarfe, und ihre Ressourcenwerte sind Messungen des Herstellers für Version 0.14.1.',
          '**Netzwerkverhalten.** Der Datenverkehr wurde nicht untersucht; jede Aussage zu Daten stammt aus der Dokumentation.',
          '**Installer.** PromptQuorum hat die Installer nicht untersucht, und der Windows-Installer ist nicht signiert.',
          '**Betreiber.** Es wurden weder Unternehmen noch Land noch Datenschutzerklärung gefunden; die Website nennt „Backglance contributors“.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Tool',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[Dayflow](/de/power-local-llm/dayflow-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Arbeitsjournal nur für den Mac, das selten aufgenommene Screenshots mit Ollama, LM Studio oder einem Cloud-Anbieter auswertet',
          },
          {
            Tool: '[Screenpipe](/de/power-local-llm/screenpipe-review)',
            Lizenz: 'Screenpipe Commercial License (Quelltext einsehbar)',
            'Wichtigster Unterschied': 'Zeichnet Bildschirm- und Audioverlauf auf und stellt ihn Agenten über eine lokale API und einen MCP-Server bereit',
          },
        ],
        note: 'Lizenzen und Beschreibungen wie in den Verzeichniseinträgen; keines der beiden wurde gegen Backglance getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Backglance kostenlos?',
            a: 'Der Code steht unter der GPL-3.0, und die Website nennt die App kostenlos; ein Bezahltarif wurde nicht gefunden. Ein angebundener Cloud-KI-Anbieter rechnet separat ab; ein lokales Modell läuft auf Ihrer eigenen Hardware.',
          },
          {
            q: 'Zeichnet Backglance standardmäßig Screenshots auf?',
            a: 'Nein. Laut Dokumentation sind Screenshots standardmäßig aus, und die einfache Zeiterfassung funktioniert ohne sie. Aktivieren Sie sie, werden sie standardmäßig 7 Tage aufbewahrt, und der erkannte Text bleibt durchsuchbar.',
          },
          {
            q: 'Kann ich Backglance ganz ohne Cloud-Dienst nutzen?',
            a: 'Laut Dokumentation halten lokale Modelle Inhalte auf Ihrem Gerät, und Cloud-API sowie Cloud-Sync sind standardmäßig aus. Die lokale Engine und die Modelle werden laut der Seite zur KI-Konfiguration von Hugging Face und GitHub geladen.',
          },
          {
            q: 'Welche Cloud-KI-Anbieter werden unterstützt?',
            a: 'OpenAI-kompatible APIs mit Voreinstellungen für OpenAI, DeepSeek, Kimi (Moonshot), OpenRouter, Together und Groq sowie jede andere kompatible URL, laut Dokumentation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Backglance eignet sich für Menschen, die automatisch festhalten wollen, wohin ihre Computerzeit geht, und bereit sind, für Berichte eine lokale KI-Engine herunterzuladen. Lassen Sie Cloud-KI und Cloud-Sync aus, solange Sie nicht akzeptieren, dass App-Namen, Fenstertitel und Ihr Aktivitätsverlauf den Rechner verlassen, richten Sie die Datenschutzfilter vor dem Aktivieren von Screenshots ein und rechnen Sie mit einem unsignierten Windows-Installer. Wer einen signierten Installer, einen benannten Betreiber oder belegte Berichtsqualität braucht, sollte anderswo suchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Backglance-Website](https://backglance.kyosweb.com/en/) — offizielle Seite, Downloads und Voraussetzungen.',
          '[Funktionsübersicht](https://backglance.kyosweb.com/docs/en/) — Dokumentationsindex.',
          '[KI-Konfiguration](https://backglance.kyosweb.com/docs/en/ai-configuration/) — lokale Modelle, Cloud-API und was gesendet wird.',
          '[KI-Zusammenfassungen und Chat](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — Berichte, Chat und Standardwerte.',
          '[Datenschutzeinstellungen](https://backglance.kyosweb.com/docs/en/privacy-setting/) — Filter und Standardwerte.',
          '[Cloud-Sync](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — was synchronisiert wird.',
          '[Datenverwaltung](https://backglance.kyosweb.com/docs/en/data-management/) — Aufbewahrung und Export.',
          '[Ressourcenverbrauch](https://backglance.kyosweb.com/docs/en/resource-usage/) — Messungen des Herstellers.',
          '[Repository und README](https://github.com/Tomotsugu-dev/Backglance#readme) — Funktionen, Schnellstart und GPL-3.0-Lizenz.',
          '[Release v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — Versionshinweise vom 23. Dezember 2026.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — Nutzerbericht zu Zusammenfassungen kleiner Modelle.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Dayflow](/de/power-local-llm/dayflow-review) — macht aus Screenshots eine Zeitleiste des Arbeitstags',
          '[Screenpipe](/de/power-local-llm/screenpipe-review) — zeichnet Bildschirm- und Audioverlauf auf',
          '[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance : l’IA cloud reçoit vos titres de fenêtre',
    seoTitle: 'Avis Backglance : l’IA cloud reçoit vos titres de fenêtre',
    intro: '[Backglance](https://backglance.kyosweb.com/) est une application de bureau gratuite sous GPL-3.0 pour Windows, macOS et Linux. Elle enregistre quelle application vous utilisez et pendant combien de temps, et peut rédiger des rapports quotidiens et hebdomadaires avec un modèle d’IA local. Cet avis porte sur la version 0.14.3, publiée le 23 décembre 2026, et repose sur le site du projet, sa documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Avis Backglance : suivi gratuit du temps d’écran, local d’abord. Selon sa doc, l’IA cloud optionnelle reçoit noms d’apps et titres de fenêtre, sans images.',
    twitterDescription: 'Avis Backglance : suivi gratuit du temps d’écran avec rapports par IA locale. L’IA cloud optionnelle reçoit noms d’applications et titres de fenêtre, selon sa documentation.',
    audience: 'Les personnes qui veulent voir où passe leur temps sur l’ordinateur et savoir ce qui reste sur leur propre machine.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis backglance',
    targetKeywords: [
      'avis backglance',
      'backglance',
      'suivi temps d’écran ia locale',
      'suivi temps d’écran open source',
      'backglance ia cloud confidentialité',
      'backglance téléchargement',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance est une application de bureau gratuite qui suit la durée d’utilisation de chaque application et peut résumer votre journée avec un modèle d’IA exécuté sur votre propre ordinateur.** **À peser : son IA cloud optionnelle reçoit noms d’applications, titres de fenêtre et votre chronologie d’activité, selon la documentation du projet.**',
    quickAnswerTop: {
      fr: {
        question: 'Backglance garde-t-il mes données sur mon propre ordinateur ?',
        answer: 'Par défaut, oui. Selon le projet, les données restent sur votre ordinateur et l’IA utilise un modèle local. L’IA cloud et la synchronisation cloud sont des options distinctes, désactivées par défaut ; si vous les activez, du texte ou des enregistrements quittent la machine, et les images de captures ne sont jamais synchronisées.',
        bullets: [
          'Licence GPL-3.0 et gratuit ; aucune offre payante trouvée.',
          'Installateur Windows, image disque macOS et paquets Linux .deb ou .rpm.',
          'Le moteur d’IA local est un téléchargement séparé d’environ 16 à 605 Mo, selon la documentation.',
          'Dernière version : 0.14.3, datée du 23 décembre 2026.',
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
        label: 'Avant d’installer Backglance',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Backglance ?',
        anchor: 'what-is-backglance',
      },
      {
        label: 'Obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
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
        label: 'À qui il convient',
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
        label: 'À lire aussi',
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
            text: 'Backglance est une application de bureau gratuite qui enregistre quelle application vous utilisez et pendant combien de temps, et rédige des rapports quotidiens et hebdomadaires.',
          },
          {
            type: 'plain-terms',
            text: 'Elle tourne en arrière-plan sous Windows, macOS ou Linux, garde ses enregistrements sur votre ordinateur et peut utiliser un modèle d’IA local pour les rapports et les questions sur votre journée.',
          },
        ],
        items: [
          'Prix : gratuit sous licence GPL-3.0 ; un fournisseur d’IA cloud connecté facture séparément.',
          'Plateformes : Windows, macOS et Linux (Ubuntu 22.04 ou plus récent, Debian 12 ou plus récent, ou Fedora).',
          'Local ou cloud : selon le projet, les données restent par défaut sur votre ordinateur et l’IA utilise un modèle local ; l’IA cloud et la synchronisation cloud sont optionnelles et désactivées par défaut.',
          'Captures d’écran : désactivées par défaut ; une fois activées, elles sont conservées 7 jours sauf réglage contraire, et la reconnaissance de texte (OCR) est optionnelle.',
          'Maintenance : la version 0.14.3 est datée du 23 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur des sources publiques lues le 25 décembre 2026. PromptQuorum n’a pas exécuté Backglance ; la qualité des rapports et la vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Backglance',
        content: '**Vérifiez trois points avant d’installer Backglance : ce qu’envoie l’option d’IA cloud, le téléchargement supplémentaire pour l’IA locale et l’installateur Windows non signé.**',
        items: [
          'À savoir d’abord : le moteur d’IA local n’est pas installé par défaut ; vous le téléchargez dans les réglages, environ 16 à 605 Mo selon votre système, d’après la [page de configuration de l’IA](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Limite connue : les rapports mensuels par IA sont encore en développement et ne peuvent pas encore être générés, d’après la [page des résumés par IA](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/).',
          'Prudence : avec une API cloud, le texte envoyé comprend noms d’applications, titres de fenêtre, votre chronologie d’activité et le texte « About you » ; le chat envoie aussi vos questions et le texte d’écran reconnu par OCR. Les images de captures ne sont pas envoyées, d’après la [page de configuration de l’IA](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Sous Windows, l’installateur n’est pas encore signé, donc Windows affiche « Windows a protégé votre ordinateur », d’après le [site](https://backglance.kyosweb.com/en/) ; sous Linux avec Wayland, seul GNOME 46 à 51 est pris en charge.',
          'Alternatives : [Dayflow](/fr/power-local-llm/dayflow-review) est un journal de travail réservé au Mac fondé sur des captures d’écran, et [Screenpipe](/fr/power-local-llm/screenpipe-review) enregistre l’historique de l’écran et de l’audio ; aucun des deux n’a été testé ici.',
          'Ce que cette page apporte : ce qui reste sur votre ordinateur, ce qu’enverraient une IA cloud ou la synchronisation cloud et ce qu’il faut vérifier avant l’installation, au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; ce sont des déclarations du projet et des signalements d’utilisateurs, pas des résultats de test.',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'Qu’est-ce que Backglance ?',
        content: [
          '**Backglance est une application de bureau qui enregistre l’application au premier plan et le temps passé dessus, puis affiche des statistiques quotidiennes, hebdomadaires et mensuelles.** Selon sa documentation, le suivi de base fonctionne sans captures d’écran ; les captures avec reconnaissance de texte (OCR), les résumés par IA, le chat IA et la synchronisation entre appareils sont optionnels.',
          'Le projet est publié sur GitHub par Tomotsugu-dev sous licence GPL-3.0, avec une documentation sur [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/). Le pied de page du site cite « Backglance contributors », et le dossier de données s’appelle Hindsight, d’après la [page de gestion des données](https://backglance.kyosweb.com/docs/en/data-management/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**Backglance s’installe avec un installateur ordinaire sous Windows, macOS et Linux ; aucun terminal n’est nécessaire.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l’obtenir': 'Le .exe d’installation x64 de la [page des versions](https://github.com/Tomotsugu-dev/Backglance/releases/latest) ; l’installateur n’est pas signé',
          },
          {
            Option: 'macOS',
            'Comment l’obtenir': 'L’image disque .dmg universelle de la [page des versions](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'Un .deb (Ubuntu 22.04 ou plus récent, Debian 12 ou plus récent) ou un .rpm (Fedora) de la [page des versions](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune page de politique de confidentialité trouvée sur le site',
          },
        ],
        note: 'Version examinée : 0.14.3, publiée le 23 décembre 2026 d’après GitHub, la plus récente au moment de la vérification. Selon les notes de version, ne revenez pas à 0.12 ou antérieure ; une fois le chiffrement de la synchronisation cloud activé, ne revenez pas à 0.13 ou antérieure.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il faut un ordinateur Windows, macOS ou Linux ; un modèle d’IA local demande du matériel supplémentaire que la documentation ne chiffre pas.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Windows',
            'Selon les sources': '.exe d’installation ; non signé, donc Windows affiche un avertissement',
          },
          {
            'Élément': 'macOS',
            'Selon les sources': '.dmg universel ; le site ne donne aucune version minimale de macOS',
          },
          {
            'Élément': 'Linux',
            'Selon les sources': 'Ubuntu 22.04 ou plus récent, Debian 12 ou plus récent ou Fedora ; sous Wayland, seulement GNOME 46 à 51',
          },
          {
            'Élément': 'IA locale',
            'Selon les sources': 'Moteur d’environ 16 à 605 Mo à télécharger, adapté au matériel comme Mac Metal ou NVIDIA CUDA ; tailles de modèles non indiquées',
          },
          {
            'Élément': 'IA cloud',
            'Selon les sources': 'Optionnelle ; une API compatible OpenAI, désactivée par défaut',
          },
          {
            'Élément': 'Prix',
            'Selon les sources': 'Gratuit ; un fournisseur cloud connecté facture séparément',
          },
        ],
        note: 'La documentation donne des valeurs de ressources pour la version 0.14.1 (environ 135 Mo de mémoire sous Windows et environ 195 Mo sous macOS, fenêtre principale ouverte, réglages par défaut). Ce sont les propres mesures de l’éditeur sur un PC et un MacBook Air ; PromptQuorum ne les a pas mesurées.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient de la documentation ou du README ; rien n’a été testé.**',
        ],
        items: [
          '**Statistiques d’activité.** Enregistre l’application au premier plan toutes les 30 secondes avec un délai d’inactivité de 3 minutes par défaut, et propose des vues quotidienne, hebdomadaire, mensuelle et globale.',
          '**Catégories.** Les applications et domaines de sites sont classés en catégories modifiables pour des statistiques plus claires.',
          '**Mémoire d’écran.** Avec les captures activées, la reconnaissance de texte (OCR) rend le texte affiché recherchable ; les captures sont conservées 7 jours par défaut et le texte reconnu reste recherchable.',
          '**Rapports et chat IA.** Rapports quotidiens et hebdomadaires issus de votre activité, et un chat qui répond à des questions comme le temps passé sur un projet, avec des liens vers ses sources.',
          '**Modèles locaux ou cloud.** Modèles locaux prédéfinis, vos propres fichiers GGUF ou un lien de dépôt Hugging Face ; ou bien une API cloud compatible OpenAI.',
          '**Synchronisation et export.** Synchronisation optionnelle via WebDAV ou Google Drive, et export en HTML, Markdown, Excel ou JSON.',
          '**Extensions et thèmes.** Un marché d’extensions avec l’extension Focus de type Pomodoro et des extensions communautaires, ainsi qu’un marché de thèmes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, les données restent par défaut sur votre ordinateur et l’IA utilise un modèle local, tant que vous ne configurez pas d’API cloud.** La [page des réglages de confidentialité](https://backglance.kyosweb.com/docs/en/privacy-setting/) indique que vous pouvez exclure des captures les applications, titres de fenêtre ou adresses web contenant des mots-clés. Les captures sont désactivées par défaut, et ce sont les domaines des sites, non les adresses complètes des pages, qui sont enregistrés par défaut.',
          '**Deux voies optionnelles envoient des données à l’extérieur.** Une IA cloud reçoit du texte : noms d’applications, titres de fenêtre, votre chronologie d’activité et le texte « About you » ; le chat ajoute vos questions et le texte d’écran issu de l’OCR. Les images de captures ne sont pas envoyées, d’après la [page de configuration de l’IA](https://backglance.kyosweb.com/docs/en/ai-configuration/). La synchronisation cloud via WebDAV ou Google Drive partage les enregistrements d’activité et les réglages des applications ; résumés par IA, historique du chat et texte d’écran ne sont synchronisés que si vous activez chacun, et les images de captures jamais, d’après la [page de synchronisation cloud](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du projet, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de Backglance. Selon les notes de la version 0.14.3, les appareils qui ne pouvaient pas voir les données des autres appliquent leurs réglages de confidentialité à la mise à jour et suppriment les enregistrements et captures locaux correspondants ; lisez cette note avant de mettre à jour.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les personnes qui veulent voir où passe leur temps sur l’ordinateur** et acceptent un enregistreur en arrière-plan des noms d’applications et des durées.',
          '**Les utilisateurs qui veulent des rapports par IA sans service cloud** et peuvent télécharger le moteur local et un modèle.',
          '**Les personnes avec plusieurs ordinateurs** qui veulent une vue combinée et mettront en place la synchronisation WebDAV ou Google Drive.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des rapports.** PromptQuorum n’a généré aucun rapport, donc la façon dont les modèles locaux résument votre activité n’a pas été évaluée. Un signalement d’utilisateur, l’[issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245), indique que de petits modèles sur l’appareil recopient dans le résumé des chaînes non traduites et le bruit des titres de fenêtre ; il a été déposé pour la version 0.11.1.',
          '**Vitesse et adéquation matérielle.** La documentation ne donne ni tailles de modèles ni besoins en mémoire vidéo, et ses valeurs de ressources sont des mesures de l’éditeur pour la version 0.14.1.',
          '**Comportement réseau.** Aucun trafic n’a été inspecté ; chaque déclaration sur les données vient de la documentation.',
          '**Installateurs.** PromptQuorum n’a pas examiné les installateurs, et l’installateur Windows n’est pas signé.',
          '**Éditeur.** Aucune entreprise, aucun pays ni aucune politique de confidentialité n’a été trouvé ; le site cite « Backglance contributors ».',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Dayflow](/fr/power-local-llm/dayflow-review)',
            Licence: 'MIT',
            'Différence principale': 'Journal de travail réservé au Mac qui analyse des captures d’écran espacées avec Ollama, LM Studio ou un fournisseur cloud',
          },
          {
            Outil: '[Screenpipe](/fr/power-local-llm/screenpipe-review)',
            Licence: 'Screenpipe Commercial License (code source visible)',
            'Différence principale': 'Enregistre l’historique de l’écran et de l’audio et l’expose aux agents via une API locale et un serveur MCP',
          },
        ],
        note: 'Licences et descriptions comme dans les fiches du répertoire ; aucun des deux n’a été testé face à Backglance.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Backglance est-il gratuit ?',
            a: 'Le code est sous licence GPL-3.0 et le site le dit gratuit ; aucune offre payante n’a été trouvée. Un fournisseur d’IA cloud connecté facture séparément ; un modèle local tourne sur votre propre matériel.',
          },
          {
            q: 'Backglance enregistre-t-il des captures d’écran par défaut ?',
            a: 'Non. Selon la documentation, les captures sont désactivées par défaut et le suivi de base fonctionne sans elles. Si vous les activez, elles sont conservées 7 jours par défaut et le texte reconnu reste recherchable.',
          },
          {
            q: 'Puis-je utiliser Backglance sans aucun service cloud ?',
            a: 'Selon la documentation, les modèles locaux gardent le contenu sur votre appareil, et l’API cloud ainsi que la synchronisation cloud sont désactivées par défaut. Le moteur local et les modèles sont téléchargés depuis Hugging Face et GitHub, d’après la page de configuration de l’IA.',
          },
          {
            q: 'Quels fournisseurs d’IA cloud sont pris en charge ?',
            a: 'Les API compatibles OpenAI, avec des préréglages pour OpenAI, DeepSeek, Kimi (Moonshot), OpenRouter, Together et Groq, plus toute autre URL compatible, selon la documentation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Backglance convient à ceux qui veulent un relevé automatique de l’emploi de leur temps sur l’ordinateur et acceptent de télécharger un moteur d’IA local pour les rapports. Laissez l’IA cloud et la synchronisation cloud désactivées sauf si vous acceptez que noms d’applications, titres de fenêtre et chronologie d’activité quittent la machine, réglez les filtres de confidentialité avant d’activer les captures et attendez-vous à un installateur Windows non signé. Qui exige un installateur signé, un éditeur identifié ou une qualité de rapport démontrée doit chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Backglance](https://backglance.kyosweb.com/en/) — site officiel, téléchargements et prérequis.',
          '[Référence des fonctions](https://backglance.kyosweb.com/docs/en/) — index de la documentation.',
          '[Configuration de l’IA](https://backglance.kyosweb.com/docs/en/ai-configuration/) — modèles locaux, API cloud et ce qui est envoyé.',
          '[Résumés par IA et chat](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — rapports, chat et valeurs par défaut.',
          '[Réglages de confidentialité](https://backglance.kyosweb.com/docs/en/privacy-setting/) — filtres et valeurs par défaut.',
          '[Synchronisation cloud](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — ce qui est synchronisé.',
          '[Gestion des données](https://backglance.kyosweb.com/docs/en/data-management/) — conservation et export.',
          '[Utilisation des ressources](https://backglance.kyosweb.com/docs/en/resource-usage/) — mesures de l’éditeur.',
          '[Dépôt et README](https://github.com/Tomotsugu-dev/Backglance#readme) — fonctions, démarrage rapide et licence GPL-3.0.',
          '[Version v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — notes de version du 23 décembre 2026.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — signalement d’utilisateur sur les résumés de petits modèles.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Dayflow](/fr/power-local-llm/dayflow-review) — transforme des captures d’écran en chronologie de la journée de travail',
          '[Screenpipe](/fr/power-local-llm/screenpipe-review) — enregistre l’historique de l’écran et de l’audio',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance: la IA en la nube recibe tus títulos de ventana',
    seoTitle: 'Reseña de Backglance: la IA en la nube recibe títulos',
    intro: '[Backglance](https://backglance.kyosweb.com/) es una aplicación de escritorio gratuita con licencia GPL-3.0 para Windows, macOS y Linux. Registra qué aplicación usas y durante cuánto tiempo, y puede redactar informes diarios y semanales con un modelo de IA local. Esta reseña cubre la versión 0.14.3, publicada el 23 de diciembre de 2026, y se basa en el sitio del proyecto, su documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Reseña de Backglance: medidor gratuito de tiempo de pantalla, local primero. Según su documentación, la IA en la nube recibe nombres y títulos de ventana.',
    twitterDescription: 'Reseña de Backglance: medidor gratuito de tiempo de pantalla con informes por IA local. La IA en la nube opcional recibe nombres de apps y títulos de ventana, según su documentación.',
    audience: 'Personas que quieren ver en qué se va su tiempo ante el ordenador y necesitan saber qué se queda en su propio equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña backglance',
    targetKeywords: [
      'reseña backglance',
      'backglance',
      'medidor tiempo de pantalla ia local',
      'medidor tiempo de pantalla código abierto',
      'backglance ia en la nube privacidad',
      'backglance descargar',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance es una aplicación de escritorio gratuita que mide cuánto usas cada aplicación y puede resumir tu día con un modelo de IA que se ejecuta en tu propio equipo.** **Lo que hay que valorar: su IA en la nube opcional recibe nombres de aplicaciones, títulos de ventana y tu cronología de actividad, según la propia documentación del proyecto.**',
    quickAnswerTop: {
      es: {
        question: '¿Backglance guarda mis datos en mi propio equipo?',
        answer: 'Por defecto, sí. Según el proyecto, los datos se quedan en tu equipo y la IA usa un modelo local. La IA en la nube y la sincronización en la nube son opciones aparte, desactivadas por defecto; si las activas, texto o registros salen del equipo, y las imágenes de las capturas nunca se sincronizan.',
        bullets: [
          'Licencia GPL-3.0 y gratuita; no se encontró ningún plan de pago.',
          'Instalador para Windows, imagen de disco para macOS y paquetes .deb o .rpm para Linux.',
          'El motor de IA local es una descarga aparte de unos 16 a 605 MB, según la documentación.',
          'Última versión: 0.14.3, fechada el 23 de diciembre de 2026.',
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
        label: 'Antes de instalar Backglance',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Backglance?',
        anchor: 'what-is-backglance',
      },
      {
        label: 'Cómo conseguirlo',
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
            text: 'Backglance es una aplicación de escritorio gratuita que registra qué aplicación usas y durante cuánto tiempo, y redacta informes diarios y semanales.',
          },
          {
            type: 'plain-terms',
            text: 'Funciona en segundo plano en Windows, macOS o Linux, guarda sus registros en tu equipo y puede usar un modelo de IA local para los informes y para preguntas sobre tu día.',
          },
        ],
        items: [
          'Precio: gratis con licencia GPL-3.0; un proveedor de IA en la nube que conectes factura aparte.',
          'Plataformas: Windows, macOS y Linux (Ubuntu 22.04 o posterior, Debian 12 o posterior, o Fedora).',
          'Local o nube: según el proyecto, los datos se quedan por defecto en tu equipo y la IA usa un modelo local; la IA en la nube y la sincronización en la nube son opcionales y están desactivadas por defecto.',
          'Capturas de pantalla: desactivadas por defecto; si las activas, se guardan 7 días salvo que lo cambies, y el reconocimiento de texto (OCR) es opcional.',
          'Mantenimiento: la versión 0.14.3 tiene fecha del 23 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en fuentes públicas leídas el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Backglance, así que no se evalúan la calidad de los informes ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Backglance',
        content: '**Comprueba tres cosas antes de instalar Backglance: qué envía la opción de IA en la nube, la descarga adicional para la IA local y el instalador de Windows sin firmar.**',
        items: [
          'Lo primero que conviene saber: el motor de IA local no viene instalado; lo descargas en los ajustes, unos 16 a 605 MB según tu sistema, según la [página de configuración de la IA](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Límite conocido: los informes mensuales con IA siguen en desarrollo y todavía no se pueden generar, según la [página de resúmenes con IA](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/).',
          'Cuidado: con una API en la nube, el texto enviado incluye nombres de aplicaciones, títulos de ventana, tu cronología de actividad y el texto «About you»; el chat envía además tus preguntas y el texto de pantalla reconocido por OCR. Las imágenes de las capturas no se suben, según la [página de configuración de la IA](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'En Windows el instalador aún no está firmado, así que Windows muestra «Windows protegió su PC», según el [sitio web](https://backglance.kyosweb.com/en/); en Linux con Wayland solo se admite GNOME 46 a 51.',
          'Alternativas: [Dayflow](/es/power-local-llm/dayflow-review) es un diario de trabajo solo para Mac basado en capturas de pantalla, y [Screenpipe](/es/power-local-llm/screenpipe-review) registra el historial de pantalla y audio; ninguno se probó aquí.',
          'Qué aporta esta página: qué se queda en tu equipo, qué enviarían una IA en la nube o la sincronización en la nube y qué revisar antes de instalar, todo en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son declaraciones del proyecto e informes de usuarios, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-backglance',
        title: '¿Qué es Backglance?',
        content: [
          '**Backglance es una aplicación de escritorio que registra la aplicación en primer plano y el tiempo que pasas en ella, y muestra estadísticas diarias, semanales y mensuales.** Según su documentación, el seguimiento básico del tiempo funciona sin capturas de pantalla; las capturas con reconocimiento de texto (OCR), los resúmenes con IA, el chat con IA y la sincronización entre dispositivos son opcionales.',
          'El proyecto se publica en GitHub por Tomotsugu-dev con licencia GPL-3.0, con documentación en [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/). El pie del sitio cita «Backglance contributors», y la carpeta de datos se llama Hindsight, según la [página de gestión de datos](https://backglance.kyosweb.com/docs/en/data-management/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**Backglance se instala con un instalador normal en Windows, macOS y Linux; no hace falta terminal.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': 'El .exe de instalación x64 de la [página de versiones](https://github.com/Tomotsugu-dev/Backglance/releases/latest); el instalador no está firmado',
          },
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': 'La imagen de disco .dmg universal de la [página de versiones](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': 'Un .deb (Ubuntu 22.04 o posterior, Debian 12 o posterior) o un .rpm (Fedora) de la [página de versiones](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            'Opción': 'Documentación',
            'Cómo conseguirlo': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': 'No se encontró ninguna página de política de privacidad en el sitio',
          },
        ],
        note: 'Versión revisada: 0.14.3, publicada el 23 de diciembre de 2026 según GitHub, la más reciente en el momento de la comprobación. Según las notas de la versión, no vuelvas a la 0.12 ni anteriores; una vez activado el cifrado de la sincronización en la nube, no vuelvas a la 0.13 ni anteriores.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Necesitas un equipo con Windows, macOS o Linux; un modelo de IA local exige hardware adicional que la documentación no cuantifica.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Windows',
            'Según las fuentes': '.exe de instalación; sin firmar, así que Windows muestra una advertencia',
          },
          {
            Elemento: 'macOS',
            'Según las fuentes': '.dmg universal; el sitio no indica una versión mínima de macOS',
          },
          {
            Elemento: 'Linux',
            'Según las fuentes': 'Ubuntu 22.04 o posterior, Debian 12 o posterior o Fedora; con Wayland, solo GNOME 46 a 51',
          },
          {
            Elemento: 'IA local',
            'Según las fuentes': 'Descarga del motor de unos 16 a 605 MB, adaptado al hardware como Mac Metal o NVIDIA CUDA; no se indican tamaños de modelos',
          },
          {
            Elemento: 'IA en la nube',
            'Según las fuentes': 'Opcional; una API compatible con OpenAI, desactivada por defecto',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratis; un proveedor en la nube que conectes factura aparte',
          },
        ],
        note: 'La documentación da cifras de recursos de la versión 0.14.1 (unos 135 MB de memoria en Windows y unos 195 MB en macOS con la ventana principal abierta y los ajustes por defecto). Son mediciones propias del fabricante en un PC y un MacBook Air; PromptQuorum no las midió.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede de la documentación o del README; nada se probó.**',
        ],
        items: [
          '**Estadísticas de actividad.** Registra la aplicación en primer plano cada 30 segundos y con 3 minutos de inactividad por defecto, y ofrece vistas diaria, semanal, mensual e histórica.',
          '**Categorías.** Las aplicaciones y los dominios de sitios web se clasifican en categorías editables para obtener estadísticas más claras.',
          '**Memoria de pantalla.** Con las capturas activadas, el reconocimiento de texto (OCR) hace que el texto en pantalla sea buscable; las capturas se guardan 7 días por defecto y el texto reconocido sigue siendo buscable.',
          '**Informes y chat con IA.** Informes diarios y semanales a partir de tu actividad, y un chat que responde preguntas como cuánto tiempo llevó un proyecto, con enlaces a sus fuentes.',
          '**Modelos locales o en la nube.** Modelos locales predefinidos, tus propios archivos GGUF o un enlace a un repositorio de Hugging Face; o bien una API en la nube compatible con OpenAI.',
          '**Sincronización y exportación.** Sincronización opcional mediante WebDAV o Google Drive, y exportación a HTML, Markdown, Excel o JSON.',
          '**Plugins y temas.** Un mercado de plugins con el plugin Focus de estilo Pomodoro y plugins de la comunidad, además de un mercado de temas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, los datos se quedan por defecto en tu equipo y la IA usa un modelo local mientras no configures una API en la nube.** La [página de ajustes de privacidad](https://backglance.kyosweb.com/docs/en/privacy-setting/) indica que puedes omitir capturas de aplicaciones, títulos de ventana o direcciones web que contengan palabras clave. Las capturas están desactivadas por defecto y, por defecto, se registran los dominios de los sitios, no las direcciones completas de las páginas.',
          '**Dos vías opcionales envían datos al exterior.** Una IA en la nube recibe texto: nombres de aplicaciones, títulos de ventana, tu cronología de actividad y el texto «About you»; el chat añade tus preguntas y el texto de pantalla por OCR. Las imágenes de las capturas no se suben, según la [página de configuración de la IA](https://backglance.kyosweb.com/docs/en/ai-configuration/). La sincronización en la nube mediante WebDAV o Google Drive comparte registros de actividad y ajustes de aplicaciones; los resúmenes con IA, el historial del chat y el texto de pantalla se sincronizan solo si activas cada uno, y las imágenes de las capturas nunca, según la [página de sincronización en la nube](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de Backglance. Según las notas de la versión 0.14.3, los dispositivos que antes no podían ver los datos de otros aplican sus ajustes de privacidad al actualizar y borran los registros y capturas locales que coincidan; lee esa nota antes de actualizar.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren ver en qué se va su tiempo ante el ordenador** y aceptan un registrador en segundo plano de nombres de aplicaciones y tiempos.',
          '**Usuarios que quieren informes con IA sin servicio en la nube** y pueden descargar el motor local y un modelo.',
          '**Personas con varios ordenadores** que quieren una vista combinada y configurarán la sincronización con WebDAV o Google Drive.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de los informes.** PromptQuorum no generó ningún informe, así que no se evaluó lo bien que los modelos locales resumen tu actividad. Un informe de usuario, la [issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245), dice que los modelos pequeños en el dispositivo copian al resumen cadenas sin traducir y el ruido de los títulos de ventana de la entrada; se abrió para la versión 0.11.1.',
          '**Velocidad y requisitos de hardware.** La documentación no da tamaños de modelos ni necesidades de memoria de vídeo, y sus cifras de recursos son mediciones del fabricante de la versión 0.14.1.',
          '**Comportamiento de red.** No se inspeccionó el tráfico; cada afirmación sobre los datos procede de la documentación.',
          '**Instaladores.** PromptQuorum no examinó los instaladores, y el instalador de Windows no está firmado.',
          '**Responsable.** No se encontró empresa, país ni política de privacidad; el sitio cita «Backglance contributors».',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[Dayflow](/es/power-local-llm/dayflow-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Diario de trabajo solo para Mac que analiza capturas de pantalla espaciadas con Ollama, LM Studio o un proveedor en la nube',
          },
          {
            Herramienta: '[Screenpipe](/es/power-local-llm/screenpipe-review)',
            Licencia: 'Screenpipe Commercial License (código fuente disponible)',
            'Diferencia principal': 'Registra el historial de pantalla y audio y lo expone a agentes mediante una API local y un servidor MCP',
          },
        ],
        note: 'Licencias y descripciones según las fichas del directorio; ninguno se probó frente a Backglance.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Backglance es gratis?',
            a: 'El código tiene licencia GPL-3.0 y el sitio web lo llama gratuito; no se encontró ningún plan de pago. Un proveedor de IA en la nube que conectes factura aparte; un modelo local se ejecuta en tu propio hardware.',
          },
          {
            q: '¿Backglance graba capturas de pantalla por defecto?',
            a: 'No. Según la documentación, las capturas están desactivadas por defecto y el seguimiento básico del tiempo funciona sin ellas. Si las activas, se guardan 7 días por defecto y el texto reconocido sigue siendo buscable.',
          },
          {
            q: '¿Puedo usar Backglance sin ningún servicio en la nube?',
            a: 'Según la documentación, los modelos locales mantienen el contenido en tu dispositivo, y la API en la nube y la sincronización en la nube están desactivadas por defecto. El motor local y los modelos se descargan de Hugging Face y GitHub, según la página de configuración de la IA.',
          },
          {
            q: '¿Qué proveedores de IA en la nube admite?',
            a: 'API compatibles con OpenAI, con ajustes predefinidos para OpenAI, DeepSeek, Kimi (Moonshot), OpenRouter, Together y Groq, además de cualquier otra URL compatible, según la documentación.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Backglance encaja con quien quiere un registro automático de en qué se va su tiempo ante el ordenador y está dispuesto a descargar un motor de IA local para los informes. Deja desactivadas la IA en la nube y la sincronización en la nube salvo que aceptes que nombres de aplicaciones, títulos de ventana y tu cronología de actividad salgan del equipo, configura los filtros de privacidad antes de activar las capturas y cuenta con un instalador de Windows sin firmar. Quien necesite un instalador firmado, un responsable identificado o una calidad de informes demostrada debería buscar en otra parte.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Backglance](https://backglance.kyosweb.com/en/) — sitio oficial, descargas y requisitos.',
          '[Referencia de funciones](https://backglance.kyosweb.com/docs/en/) — índice de la documentación.',
          '[Configuración de la IA](https://backglance.kyosweb.com/docs/en/ai-configuration/) — modelos locales, API en la nube y qué se envía.',
          '[Resúmenes y chat con IA](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — informes, chat y valores por defecto.',
          '[Ajustes de privacidad](https://backglance.kyosweb.com/docs/en/privacy-setting/) — filtros y valores por defecto.',
          '[Sincronización en la nube](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — qué se sincroniza.',
          '[Gestión de datos](https://backglance.kyosweb.com/docs/en/data-management/) — conservación y exportación.',
          '[Uso de recursos](https://backglance.kyosweb.com/docs/en/resource-usage/) — mediciones del fabricante.',
          '[Repositorio y README](https://github.com/Tomotsugu-dev/Backglance#readme) — funciones, inicio rápido y licencia GPL-3.0.',
          '[Versión v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — notas de la versión del 23 de diciembre de 2026.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — informe de usuario sobre resúmenes de modelos pequeños.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Dayflow](/es/power-local-llm/dayflow-review) — convierte capturas de pantalla en una cronología de la jornada laboral',
          '[Screenpipe](/es/power-local-llm/screenpipe-review) — registra el historial de pantalla y audio',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance: a IA na nuvem recebe os títulos das suas janelas',
    seoTitle: 'Análise Backglance: IA na nuvem recebe títulos de janela',
    intro: 'O [Backglance](https://backglance.kyosweb.com/) é um aplicativo de desktop gratuito, sob a licença GPL-3.0, para Windows, macOS e Linux. Ele registra qual aplicativo você usa e por quanto tempo, e pode escrever relatórios diários e semanais com um modelo de IA local. Esta análise cobre a versão 0.14.3, lançada em 23 de dezembro de 2026, e se baseia no site do projeto, na documentação e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o testou.',
    metaDescription: 'Análise do Backglance: medidor gratuito de tempo de tela, local primeiro. Segundo a documentação, a IA na nuvem recebe nomes de apps e títulos de janela.',
    twitterDescription: 'Análise do Backglance: medidor gratuito de tempo de tela com relatórios por IA local. A IA na nuvem opcional recebe nomes de apps e títulos de janela, segundo a documentação.',
    audience: 'Pessoas que querem ver para onde vai o tempo no computador e precisam saber o que fica na própria máquina.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise backglance',
    targetKeywords: [
      'análise backglance',
      'backglance',
      'medidor tempo de tela ia local',
      'medidor tempo de tela código aberto',
      'backglance ia na nuvem privacidade',
      'backglance baixar',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**O Backglance é um aplicativo de desktop gratuito que mede quanto tempo você usa cada aplicativo e pode resumir o seu dia com um modelo de IA que roda no seu próprio computador.** **O ponto a pesar: a IA na nuvem opcional recebe nomes de aplicativos, títulos de janela e a sua linha do tempo de atividade, segundo a documentação do próprio projeto.**',
    quickAnswerTop: {
      pt: {
        question: 'O Backglance mantém meus dados no meu próprio computador?',
        answer: 'Por padrão, sim. Segundo o projeto, os dados ficam no seu computador e a IA usa um modelo local. A IA na nuvem e a sincronização na nuvem são opções separadas, desligadas por padrão; se você as ligar, texto ou registros saem da máquina, e as imagens das capturas nunca são sincronizadas.',
        bullets: [
          'Licença GPL-3.0 e gratuito; nenhum plano pago encontrado.',
          'Instalador para Windows, imagem de disco para macOS e pacotes .deb ou .rpm para Linux.',
          'O mecanismo de IA local é um download separado de cerca de 16 a 605 MB, segundo a documentação.',
          'Versão mais recente: 0.14.3, de 23 de dezembro de 2026.',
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
        label: 'Antes de instalar o Backglance',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Backglance?',
        anchor: 'what-is-backglance',
      },
      {
        label: 'Como obter',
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
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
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
            text: 'O Backglance é um aplicativo de desktop gratuito que registra qual aplicativo você usa e por quanto tempo, e escreve relatórios diários e semanais.',
          },
          {
            type: 'plain-terms',
            text: 'Ele roda em segundo plano no Windows, macOS ou Linux, guarda os registros no seu computador e pode usar um modelo de IA local para relatórios e perguntas sobre o seu dia.',
          },
        ],
        items: [
          'Preço: gratuito sob a licença GPL-3.0; um provedor de IA na nuvem que você conectar cobra à parte.',
          'Plataformas: Windows, macOS e Linux (Ubuntu 22.04 ou mais recente, Debian 12 ou mais recente, ou Fedora).',
          'Local ou nuvem: segundo o projeto, os dados ficam por padrão no seu computador e a IA usa um modelo local; IA na nuvem e sincronização na nuvem são opcionais e vêm desligadas.',
          'Capturas de tela: desligadas por padrão; quando ligadas, ficam guardadas por 7 dias, a menos que você mude, e o reconhecimento de texto (OCR) é opcional.',
          'Manutenção: a versão 0.14.3 é de 23 de dezembro de 2026, então nenhum aviso de projeto parado se aplica.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base em fontes públicas lidas em 25 de dezembro de 2026. A PromptQuorum não executou o Backglance, então a qualidade dos relatórios e a velocidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Backglance',
        content: '**Verifique três coisas antes de instalar o Backglance: o que a opção de IA na nuvem envia, o download extra da IA local e o instalador do Windows sem assinatura.**',
        items: [
          'Primeiro, vale saber: o mecanismo de IA local não vem instalado; você o baixa nas configurações, cerca de 16 a 605 MB conforme o sistema, segundo a [página de configuração da IA](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'Limite conhecido: relatórios mensais por IA ainda estão em desenvolvimento e não podem ser gerados, segundo a [página de resumos por IA](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/).',
          'Cuidado: com uma API na nuvem, o texto enviado inclui nomes de aplicativos, títulos de janela, a sua linha do tempo de atividade e o texto «About you»; o chat envia também as suas perguntas e o texto de tela reconhecido por OCR. As imagens das capturas não são enviadas, segundo a [página de configuração da IA](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'No Windows o instalador ainda não é assinado, então o Windows mostra «O Windows protegeu o computador», segundo o [site](https://backglance.kyosweb.com/en/); no Linux com Wayland, só há suporte ao GNOME 46 a 51.',
          'Alternativas: [Dayflow](/pt/power-local-llm/dayflow-review) é um diário de trabalho só para Mac baseado em capturas de tela, e [Screenpipe](/pt/power-local-llm/screenpipe-review) registra o histórico de tela e áudio; nenhum dos dois foi testado aqui.',
          'O que esta página acrescenta: o que fica no seu computador, o que uma IA na nuvem ou a sincronização na nuvem enviaria e o que verificar antes de instalar, tudo em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são declarações do projeto e relatos de usuários, não resultados de teste.',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'O que é o Backglance?',
        content: [
          '**O Backglance é um aplicativo de desktop que registra o aplicativo em foco e o tempo gasto nele, e mostra estatísticas diárias, semanais e mensais.** Segundo a documentação, o controle básico de tempo funciona sem capturas de tela; capturas com reconhecimento de texto (OCR), resumos por IA, chat com IA e sincronização entre dispositivos são opcionais.',
          'O projeto é publicado no GitHub por Tomotsugu-dev sob a licença GPL-3.0, com documentação em [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/). O rodapé do site cita «Backglance contributors», e a pasta de dados se chama Hindsight, segundo a [página de gerenciamento de dados](https://backglance.kyosweb.com/docs/en/data-management/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O Backglance se instala com um instalador comum no Windows, macOS e Linux; não é preciso terminal.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows',
            'Como obter': 'O .exe de instalação x64 da [página de versões](https://github.com/Tomotsugu-dev/Backglance/releases/latest); o instalador não é assinado',
          },
          {
            'Opção': 'macOS',
            'Como obter': 'A imagem de disco .dmg universal da [página de versões](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            'Opção': 'Linux',
            'Como obter': 'Um .deb (Ubuntu 22.04 ou mais recente, Debian 12 ou mais recente) ou um .rpm (Fedora) da [página de versões](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhuma página de política de privacidade encontrada no site',
          },
        ],
        note: 'Versão analisada: 0.14.3, lançada em 23 de dezembro de 2026 segundo o GitHub, a mais recente no momento da verificação. Segundo as notas da versão, não volte para a 0.12 ou anterior; com a criptografia da sincronização na nuvem ativa, não volte para a 0.13 ou anterior.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Você precisa de um computador com Windows, macOS ou Linux; um modelo de IA local exige hardware extra que a documentação não quantifica.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Windows',
            'Segundo as fontes': '.exe de instalação; sem assinatura, então o Windows mostra um aviso',
          },
          {
            Item: 'macOS',
            'Segundo as fontes': '.dmg universal; o site não informa versão mínima do macOS',
          },
          {
            Item: 'Linux',
            'Segundo as fontes': 'Ubuntu 22.04 ou mais recente, Debian 12 ou mais recente ou Fedora; no Wayland, apenas GNOME 46 a 51',
          },
          {
            Item: 'IA local',
            'Segundo as fontes': 'Download do mecanismo de cerca de 16 a 605 MB, adequado ao hardware como Mac Metal ou NVIDIA CUDA; tamanhos de modelos não informados',
          },
          {
            Item: 'IA na nuvem',
            'Segundo as fontes': 'Opcional; uma API compatível com OpenAI, desligada por padrão',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Gratuito; um provedor na nuvem que você conectar cobra à parte',
          },
        ],
        note: 'A documentação lista números de recursos da versão 0.14.1 (cerca de 135 MB de memória no Windows e cerca de 195 MB no macOS com a janela principal aberta e configurações padrão). São medições do próprio fabricante em um PC e um MacBook Air; a PromptQuorum não as mediu.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem da documentação ou do README; nada foi testado.**',
        ],
        items: [
          '**Estatísticas de atividade.** Registra o aplicativo em foco a cada 30 segundos, com 3 minutos de tempo ocioso por padrão, e mostra visões diária, semanal, mensal e geral.',
          '**Categorias.** Aplicativos e domínios de sites são organizados em categorias editáveis para estatísticas mais claras.',
          '**Memória de tela.** Com as capturas ligadas, o reconhecimento de texto (OCR) torna pesquisável o texto da tela; as capturas ficam 7 dias por padrão e o texto reconhecido continua pesquisável.',
          '**Relatórios e chat com IA.** Relatórios diários e semanais a partir da sua atividade, e um chat que responde perguntas como quanto tempo um projeto levou, com links para as fontes.',
          '**Modelos locais ou na nuvem.** Modelos locais predefinidos, seus próprios arquivos GGUF ou um link de repositório do Hugging Face; ou, alternativamente, uma API na nuvem compatível com OpenAI.',
          '**Sincronização e exportação.** Sincronização opcional por WebDAV ou Google Drive e exportação para HTML, Markdown, Excel ou JSON.',
          '**Plugins e temas.** Um mercado de plugins com o plugin Focus, no estilo Pomodoro, e plugins da comunidade, além de um mercado de temas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, os dados ficam por padrão no seu computador e a IA usa um modelo local, enquanto você não configurar uma API na nuvem.** A [página de configurações de privacidade](https://backglance.kyosweb.com/docs/en/privacy-setting/) diz que você pode pular capturas de aplicativos, títulos de janela ou endereços da web que contenham palavras-chave. As capturas vêm desligadas, e por padrão são registrados os domínios dos sites, não os endereços completos das páginas.',
          '**Dois caminhos opcionais enviam dados para fora.** Uma IA na nuvem recebe texto: nomes de aplicativos, títulos de janela, a sua linha do tempo de atividade e o texto «About you»; o chat acrescenta as suas perguntas e o texto de tela por OCR. As imagens das capturas não são enviadas, segundo a [página de configuração da IA](https://backglance.kyosweb.com/docs/en/ai-configuration/). A sincronização na nuvem por WebDAV ou Google Drive compartilha registros de atividade e configurações dos aplicativos; resumos por IA, histórico do chat e texto de tela só são sincronizados se você ativar cada um, e as imagens das capturas nunca, segundo a [página de sincronização na nuvem](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do Backglance. Segundo as notas da versão 0.14.3, dispositivos que antes não viam os dados dos outros aplicam suas configurações de privacidade na atualização e apagam registros e capturas locais correspondentes; leia essa nota antes de atualizar.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que querem ver para onde vai o tempo no computador** e aceitam um gravador em segundo plano de nomes de aplicativos e tempos.',
          '**Usuários que querem relatórios por IA sem serviço na nuvem** e conseguem baixar o mecanismo local e um modelo.',
          '**Pessoas com vários computadores** que querem uma visão combinada e vão configurar a sincronização por WebDAV ou Google Drive.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade dos relatórios.** A PromptQuorum não gerou relatórios, então não avaliou quão bem modelos locais resumem a sua atividade. Um relato de usuário, a [issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245), diz que modelos pequenos no dispositivo copiam para o resumo textos não traduzidos e o ruído dos títulos de janela da entrada; foi aberta para a versão 0.11.1.',
          '**Velocidade e adequação do hardware.** A documentação não informa tamanhos de modelos nem necessidades de memória de vídeo, e seus números de recursos são medições do fabricante da versão 0.14.1.',
          '**Comportamento de rede.** O tráfego não foi inspecionado; cada afirmação sobre dados vem da documentação.',
          '**Instaladores.** A PromptQuorum não examinou os instaladores, e o instalador do Windows não é assinado.',
          '**Responsável.** Nenhuma empresa, país ou política de privacidade foi encontrado; o site cita «Backglance contributors».',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Dayflow](/pt/power-local-llm/dayflow-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Diário de trabalho só para Mac que analisa capturas de tela espaçadas com Ollama, LM Studio ou um provedor na nuvem',
          },
          {
            Ferramenta: '[Screenpipe](/pt/power-local-llm/screenpipe-review)',
            'Licença': 'Screenpipe Commercial License (código-fonte disponível)',
            'Principal diferença': 'Registra o histórico de tela e áudio e o expõe a agentes por uma API local e um servidor MCP',
          },
        ],
        note: 'Licenças e descrições conforme as fichas do diretório; nenhum dos dois foi testado frente ao Backglance.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Backglance é gratuito?',
            a: 'O código tem licença GPL-3.0 e o site o chama de gratuito; nenhum plano pago foi encontrado. Um provedor de IA na nuvem que você conectar cobra à parte; um modelo local roda no seu próprio hardware.',
          },
          {
            q: 'O Backglance grava capturas de tela por padrão?',
            a: 'Não. Segundo a documentação, as capturas vêm desligadas e o controle básico de tempo funciona sem elas. Se você as ativar, ficam guardadas por 7 dias por padrão e o texto reconhecido continua pesquisável.',
          },
          {
            q: 'Posso usar o Backglance sem nenhum serviço na nuvem?',
            a: 'Segundo a documentação, modelos locais mantêm o conteúdo no seu dispositivo, e a API na nuvem e a sincronização na nuvem vêm desligadas. O mecanismo local e os modelos são baixados do Hugging Face e do GitHub, segundo a página de configuração da IA.',
          },
          {
            q: 'Quais provedores de IA na nuvem ele aceita?',
            a: 'APIs compatíveis com OpenAI, com predefinições para OpenAI, DeepSeek, Kimi (Moonshot), OpenRouter, Together e Groq, além de qualquer outra URL compatível, segundo a documentação.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Backglance serve a quem quer um registro automático de para onde vai o tempo no computador e aceita baixar um mecanismo de IA local para os relatórios. Mantenha a IA na nuvem e a sincronização na nuvem desligadas, a menos que aceite que nomes de aplicativos, títulos de janela e a sua linha do tempo de atividade saiam da máquina, configure os filtros de privacidade antes de ligar as capturas e espere um instalador do Windows sem assinatura. Quem precisa de instalador assinado, responsável identificado ou qualidade de relatório comprovada deve procurar em outro lugar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Backglance](https://backglance.kyosweb.com/en/) — site oficial, downloads e requisitos.',
          '[Referência de funções](https://backglance.kyosweb.com/docs/en/) — índice da documentação.',
          '[Configuração da IA](https://backglance.kyosweb.com/docs/en/ai-configuration/) — modelos locais, API na nuvem e o que é enviado.',
          '[Resumos e chat com IA](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — relatórios, chat e padrões.',
          '[Configurações de privacidade](https://backglance.kyosweb.com/docs/en/privacy-setting/) — filtros e padrões.',
          '[Sincronização na nuvem](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — o que é sincronizado.',
          '[Gerenciamento de dados](https://backglance.kyosweb.com/docs/en/data-management/) — retenção e exportação.',
          '[Uso de recursos](https://backglance.kyosweb.com/docs/en/resource-usage/) — medições do fabricante.',
          '[Repositório e README](https://github.com/Tomotsugu-dev/Backglance#readme) — funções, início rápido e licença GPL-3.0.',
          '[Versão v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — notas da versão de 23 de dezembro de 2026.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — relato de usuário sobre resumos de modelos pequenos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Dayflow](/pt/power-local-llm/dayflow-review) — transforma capturas de tela em uma linha do tempo do dia de trabalho',
          '[Screenpipe](/pt/power-local-llm/screenpipe-review) — registra o histórico de tela e áudio',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglanceレビュー：クラウドAIにウィンドウタイトルが送られる',
    seoTitle: 'Backglanceレビュー：クラウドAIに送られる情報',
    intro: '[Backglance](https://backglance.kyosweb.com/)は、Windows・macOS・Linux向けの無料のデスクトップアプリで、GPL-3.0ライセンスです。どのアプリをどれだけ使ったかを記録し、ローカルのAIモデルで日報や週報を作成できます。このレビューは2026年12月23日公開のバージョン0.14.3が対象で、2026年12月25日に確認したプロジェクトのサイト、ドキュメント、GitHubリポジトリに基づきます。PromptQuorumはインストールも動作テストもしていません。',
    metaDescription: 'Backglanceのレビュー。ローカル優先の無料スクリーンタイム記録アプリです。ドキュメントによると、任意のクラウドAIにはアプリ名とウィンドウタイトルが送られ、スクリーンショット画像は送られません。',
    twitterDescription: 'Backglanceのレビュー。ローカルAIで報告書を作る無料のスクリーンタイム記録アプリ。公式ドキュメントによると、任意のクラウドAIにはアプリ名とウィンドウタイトルが送られます。',
    audience: 'パソコンの時間の使い方を知りたく、自分のマシンに何が残るかを把握したい方。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'backglance レビュー',
    targetKeywords: [
      'backglance レビュー',
      'backglance',
      'スクリーンタイム 記録 ローカルAI',
      'オープンソース スクリーンタイム',
      'backglance クラウドAI プライバシー',
      'backglance ダウンロード',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglanceは、アプリごとの使用時間を記録し、自分のパソコン上で動くAIモデルで1日を要約できる無料のデスクトップアプリです。** **注意点：任意のクラウドAIには、プロジェクト自身のドキュメントによると、アプリ名、ウィンドウタイトル、活動のタイムラインが送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'Backglanceのデータは自分のパソコンに残りますか？',
        answer: '初期設定ではそうです。プロジェクトによると、データはパソコンに残り、AIはローカルモデルを使います。クラウドAIとクラウド同期は別のオプションで、初期設定ではオフです。オンにするとテキストや記録がパソコンの外へ出ますが、スクリーンショット画像は同期されません。',
        bullets: [
          'GPL-3.0ライセンスで無料。有料プランは見つかりませんでした。',
          'Windowsインストーラー、macOSディスクイメージ、Linuxの.debまたは.rpmパッケージ。',
          'ローカルAIエンジンは別ダウンロードで、ドキュメントによると約16〜605 MBです。',
          '最新リリース：2026年12月23日付の0.14.3。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'Backglanceをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Backglanceとは',
        anchor: 'what-is-backglance',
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
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '出典',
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
            text: 'Backglanceは、どのアプリをどれだけ使ったかを記録し、日報と週報を作成する無料のデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'Windows、macOS、Linuxでバックグラウンド動作し、記録はパソコンに保存されます。ローカルAIモデルで報告書を作ったり、1日について質問したりできます。',
          },
        ],
        items: [
          '料金：GPL-3.0ライセンスで無料。接続するクラウドAI提供元の料金は別です。',
          '対応OS：Windows、macOS、Linux（Ubuntu 22.04以降、Debian 12以降、またはFedora）。',
          'ローカルかクラウドか：プロジェクトによると、データは初期設定でパソコンに残りAIはローカルモデルを使います。クラウドAIとクラウド同期は任意で、初期設定はオフです。',
          'スクリーンショット：初期設定はオフ。オンにすると変更しない限り7日間保存され、テキスト認識（OCR）は任意です。',
          'メンテナンス：リリース0.14.3は2026年12月23日付のため、放置プロジェクトの警告は付きません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公開情報に基づきます。PromptQuorumはBackglanceを実行しておらず、報告書の品質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Backglanceをインストールする前に',
        content: '**Backglanceをインストールする前に、クラウドAIオプションが送る内容、ローカルAIの追加ダウンロード、署名のないWindowsインストーラーの3点を確認してください。**',
        items: [
          'まず知っておくこと：ローカルAIエンジンは最初からは入っていません。設定からダウンロードし、システムにより約16〜605 MBです（[AI設定のページ](https://backglance.kyosweb.com/docs/en/ai-configuration/)より）。',
          '既知の制限：月次のAIレポートはまだ開発中で、生成できません（[AI要約のページ](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/)より）。',
          '注意：クラウドAPIを使うと、送られるテキストにはアプリ名、ウィンドウタイトル、活動のタイムライン、「About you」の内容が含まれます。チャットでは質問とOCRで認識した画面テキストも送られます。スクリーンショット画像は送信されません（[AI設定のページ](https://backglance.kyosweb.com/docs/en/ai-configuration/)より）。',
          'Windowsではインストーラーにまだ署名がないため、「Windows によって PC が保護されました」と表示されます（[公式サイト](https://backglance.kyosweb.com/en/)より）。LinuxのWaylandではGNOME 46〜51のみ対応です。',
          '代替：[Dayflow](/ja/power-local-llm/dayflow-review)はスクリーンショットを使うMac専用の作業ジャーナルで、[Screenpipe](/ja/power-local-llm/screenpipe-review)は画面と音声の履歴を記録します。どちらもここではテストしていません。',
          'このページの付加価値：パソコンに残るもの、クラウドAIやクラウド同期が送るもの、インストール前の確認点を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。プロジェクトの記載とユーザー報告であり、テスト結果ではありません。',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'Backglanceとは',
        content: [
          '**Backglanceは、前面のアプリとその使用時間を記録し、日・週・月の統計を表示するデスクトップアプリです。** ドキュメントによると、基本的な時間記録はスクリーンショットなしで動作します。テキスト認識（OCR）付きのスクリーンショット、AI要約、AIチャット、複数デバイス間の同期は任意です。',
          'プロジェクトはTomotsugu-devがGitHubでGPL-3.0ライセンスで公開しており、ドキュメントは[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)にあります。サイトのフッターは「Backglance contributors」と記載し、データフォルダー名はHindsightです（[データ管理のページ](https://backglance.kyosweb.com/docs/en/data-management/)より）。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Backglanceは、Windows・macOS・Linuxで通常のインストーラーから導入でき、ターミナルは不要です。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手方法': '[リリースページ](https://github.com/Tomotsugu-dev/Backglance/releases/latest)のx64セットアップ.exe。インストーラーは署名されていません',
          },
          {
            '項目': 'macOS',
            '入手方法': '[リリースページ](https://github.com/Tomotsugu-dev/Backglance/releases/latest)のユニバーサル.dmgディスクイメージ',
          },
          {
            '項目': 'Linux',
            '入手方法': '[リリースページ](https://github.com/Tomotsugu-dev/Backglance/releases/latest)の.deb（Ubuntu 22.04以降、Debian 12以降）または.rpm（Fedora）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'サイト上にプライバシーポリシーのページは見つかりませんでした',
          },
        ],
        note: '確認したバージョン：0.14.3。GitHubによると2026年12月23日公開で、確認時点の最新リリースです。リリースノートによると、0.12以前には戻さないでください。クラウド同期の暗号化をオンにした後は、0.13以前にも戻さないでください。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**Windows、macOS、Linuxのパソコンが必要です。ローカルAIモデルには追加のハードウェアが必要ですが、ドキュメントに数値はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Windows',
            '情報源の記載': 'セットアップ.exe。署名がなく、Windowsが警告を表示します',
          },
          {
            '項目': 'macOS',
            '情報源の記載': 'ユニバーサル.dmg。サイトに最低macOSバージョンの記載はありません',
          },
          {
            '項目': 'Linux',
            '情報源の記載': 'Ubuntu 22.04以降、Debian 12以降、またはFedora。WaylandではGNOME 46〜51のみ',
          },
          {
            '項目': 'ローカルAI',
            '情報源の記載': '約16〜605 MBのエンジンをダウンロード。Mac MetalやNVIDIA CUDAなどのハードウェアに合わせたもの。モデルのサイズは記載なし',
          },
          {
            '項目': 'クラウドAI',
            '情報源の記載': '任意。OpenAI互換API、初期設定はオフ',
          },
          {
            '項目': '料金',
            '情報源の記載': '無料。接続するクラウド提供元の料金は別です',
          },
        ],
        note: 'ドキュメントにはバージョン0.14.1のリソース使用量が載っています（メインウィンドウを開いた初期設定で、Windowsでメモリ約135 MB、macOSで約195 MB）。これはメーカー自身による1台のPCと1台のMacBook Airでの測定で、PromptQuorumは測定していません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目はドキュメントまたはREADMEに基づきます。いずれもテストしていません。**',
        ],
        items: [
          '**活動統計。** 前面のアプリを初期設定で30秒間隔、3分間の無操作タイムアウトで記録し、日・週・月・全期間の表示を提供します。',
          '**カテゴリ。** アプリとサイトのドメインを編集可能なカテゴリに分け、統計を見やすくします。',
          '**画面メモリ。** スクリーンショットをオンにすると、テキスト認識（OCR）で画面上の文字を検索できます。スクリーンショットは初期設定で7日間保存され、認識したテキストは検索可能なままです。',
          '**AIレポートとチャット。** 活動から日報・週報を作成し、プロジェクトにかかった時間などの質問にソースへのリンク付きで答えるチャットがあります。',
          '**ローカルまたはクラウドのモデル。** プリセットのローカルモデル、自前のGGUFファイル、Hugging Faceリポジトリのリンク。または、OpenAI互換のクラウドAPI。',
          '**同期とエクスポート。** WebDAVまたはGoogle Driveによる任意の同期、HTML・Markdown・Excel・JSONへのエクスポート。',
          '**プラグインとテーマ。** ポモドーロ型のFocusプラグインやコミュニティ製プラグインがあるプラグインマーケットと、テーママーケット。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、クラウドAPIを設定しない限り、データは初期設定でパソコンに残り、AIはローカルモデルを使います。** [プライバシー設定のページ](https://backglance.kyosweb.com/docs/en/privacy-setting/)によると、キーワードを含むアプリ、ウィンドウタイトル、Webアドレスをスクリーンショットから除外できます。スクリーンショットは初期設定でオフで、記録されるのはページの完全なアドレスではなくサイトのドメインです。',
          '**データが外へ出る任意の経路が2つあります。** クラウドAIには、アプリ名、ウィンドウタイトル、活動のタイムライン、「About you」の内容がテキストとして送られ、チャットでは質問とOCRの画面テキストが加わります。スクリーンショット画像は送信されません（[AI設定のページ](https://backglance.kyosweb.com/docs/en/ai-configuration/)より）。WebDAVまたはGoogle Driveによるクラウド同期では、活動記録とアプリ設定が共有されます。AI要約、チャット履歴、画面テキストは、それぞれ有効にした場合のみ同期され、スクリーンショット画像は同期されません（[クラウド同期のページ](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/)より）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの記載であり、監査結果ではありません。PromptQuorumはBackglanceの通信を調べていません。0.14.3のリリースノートによると、これまで他のデバイスのデータを見られなかったデバイスは、更新時にプライバシー設定を適用し、該当するローカルの記録とスクリーンショットを削除します。更新前にこの注記をお読みください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**パソコンの時間の使い方を知りたい人。** アプリ名と時間をバックグラウンドで記録することを受け入れられる方。',
          '**クラウドサービスなしでAIレポートを使いたい人。** ローカルエンジンとモデルをダウンロードできる方。',
          '**複数のパソコンを使う人。** 1つにまとめて見たく、WebDAVまたはGoogle Drive同期を設定できる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**レポートの品質。** PromptQuorumはレポートを生成しておらず、ローカルモデルが活動をどれだけうまく要約するかは評価していません。ユーザー報告の[issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245)は、端末上の小さなモデルが入力に含まれる未翻訳の文字列やウィンドウタイトルのノイズを要約にそのまま写すと述べています。これはバージョン0.11.1で報告されたものです。',
          '**速度とハードウェアの適合。** ドキュメントにはモデルのサイズやビデオメモリの必要量がなく、リソースの数値はバージョン0.14.1に対するメーカーの測定です。',
          '**ネットワークの挙動。** 通信は調べていません。データに関する記述はすべてドキュメントに基づきます。',
          '**インストーラー。** PromptQuorumはインストーラーを調べておらず、Windows版は署名されていません。',
          '**運営者。** 会社、国、プライバシーポリシーは見つかりませんでした。サイトは「Backglance contributors」と記載しています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'ツール',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Dayflow](/ja/power-local-llm/dayflow-review)',
            'ライセンス': 'MIT',
            '主な違い': '低頻度のスクリーンショットをOllama、LM Studio、またはクラウド提供元で分析するMac専用の作業ジャーナル',
          },
          {
            'ツール': '[Screenpipe](/ja/power-local-llm/screenpipe-review)',
            'ライセンス': 'Screenpipe Commercial License（ソース公開）',
            '主な違い': '画面と音声の履歴を記録し、ローカルAPIとMCPサーバーでエージェントに公開します',
          },
        ],
        note: 'ライセンスと説明はディレクトリの項目に従います。どちらもBackglanceとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Backglanceは無料ですか？',
            a: 'コードはGPL-3.0ライセンスで、サイトでも無料とされています。有料プランは見つかりませんでした。接続するクラウドAI提供元の料金は別で、ローカルモデルは自分のハードウェアで動きます。',
          },
          {
            q: 'Backglanceは初期設定でスクリーンショットを記録しますか？',
            a: 'いいえ。ドキュメントによると、スクリーンショットは初期設定でオフで、基本的な時間記録はそれなしで動作します。オンにすると初期設定で7日間保存され、認識したテキストは検索可能なままです。',
          },
          {
            q: 'クラウドサービスなしでBackglanceを使えますか？',
            a: 'ドキュメントによると、ローカルモデルは内容をデバイス内に保ち、クラウドAPIとクラウド同期は初期設定でオフです。ローカルエンジンとモデルはHugging FaceとGitHubからダウンロードされます（AI設定のページより）。',
          },
          {
            q: '対応するクラウドAI提供元は？',
            a: 'ドキュメントによると、OpenAI互換APIで、OpenAI、DeepSeek、Kimi（Moonshot）、OpenRouter、Together、Groqのプリセットがあり、他の互換URLも指定できます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Backglanceは、パソコンの時間の使い方を自動で記録したく、報告書のためにローカルAIエンジンをダウンロードしてよい方に向いています。アプリ名、ウィンドウタイトル、活動のタイムラインがパソコンの外へ出ることを受け入れない限りクラウドAIとクラウド同期はオフのままにし、スクリーンショットをオンにする前にプライバシーフィルターを設定し、署名のないWindowsインストーラーを想定してください。署名付きインストーラー、特定できる運営者、実証された報告書の品質が必要な方は、他を探してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Backglance公式サイト](https://backglance.kyosweb.com/en/) — 公式サイト、ダウンロード、動作環境。',
          '[機能リファレンス](https://backglance.kyosweb.com/docs/en/) — ドキュメントの目次。',
          '[AI設定](https://backglance.kyosweb.com/docs/en/ai-configuration/) — ローカルモデル、クラウドAPI、送信される内容。',
          '[AI要約とチャット](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — レポート、チャット、初期設定。',
          '[プライバシー設定](https://backglance.kyosweb.com/docs/en/privacy-setting/) — フィルターと初期設定。',
          '[クラウド同期](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — 同期される内容。',
          '[データ管理](https://backglance.kyosweb.com/docs/en/data-management/) — 保存期間とエクスポート。',
          '[リソース使用量](https://backglance.kyosweb.com/docs/en/resource-usage/) — メーカーの測定値。',
          '[リポジトリとREADME](https://github.com/Tomotsugu-dev/Backglance#readme) — 機能、クイックスタート、GPL-3.0ライセンス。',
          '[リリース v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — 2026年12月23日付のリリースノート。',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — 小さなモデルの要約に関するユーザー報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Dayflow](/ja/power-local-llm/dayflow-review) — スクリーンショットから仕事の1日のタイムラインを作成',
          '[Screenpipe](/ja/power-local-llm/screenpipe-review) — 画面と音声の履歴を記録',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance 评测：云端 AI 会收到窗口标题',
    seoTitle: 'Backglance 评测：云端 AI 会收到窗口标题',
    intro: '[Backglance](https://backglance.kyosweb.com/) 是面向 Windows、macOS 和 Linux 的免费桌面应用，采用 GPL-3.0 许可证。它记录你使用了哪个应用、用了多久，并可借助本地 AI 模型生成日报和周报。本评测针对 2026 年 12 月 23 日发布的 0.14.3 版本，依据 2026 年 12 月 25 日阅读的项目网站、文档和 GitHub 仓库；PromptQuorum 未安装也未测试该应用。',
    metaDescription: 'Backglance 评测：本地优先的免费屏幕使用时间记录应用。据其文档，可选的云端 AI 会收到应用名称和窗口标题，不会收到截图图像，数据默认留在本机。',
    twitterDescription: 'Backglance 评测：用本地 AI 生成报告的免费屏幕使用时间应用。据其文档，可选的云端 AI 会收到应用名称和窗口标题。',
    audience: '想了解电脑时间用在哪里，并需要知道哪些内容留在自己电脑上的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'backglance 评测',
    targetKeywords: [
      'backglance 评测',
      'backglance',
      '屏幕使用时间 本地 AI',
      '开源 屏幕使用时间',
      'backglance 云端 AI 隐私',
      'backglance 下载',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance 是一款免费桌面应用，记录每个应用的使用时长，并可用运行在你自己电脑上的 AI 模型总结你的一天。** **需要权衡的是：据项目自己的文档，它可选的云端 AI 会收到应用名称、窗口标题和你的活动时间线。**',
    quickAnswerTop: {
      zh: {
        question: 'Backglance 会把数据留在我自己的电脑上吗？',
        answer: '默认会。据项目介绍，数据留在你的电脑上，AI 使用本地模型。云端 AI 和云同步是单独的选项，默认关闭；一旦开启，文本或记录会离开电脑，但截图图像不会同步。',
        bullets: [
          'GPL-3.0 许可证，免费；未发现付费套餐。',
          'Windows 安装程序、macOS 磁盘映像，以及 Linux 的 .deb 或 .rpm 包。',
          '据文档，本地 AI 引擎需单独下载，约 16 至 605 MB。',
          '最新版本：0.14.3，发布于 2026 年 12 月 23 日。',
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
        label: '安装 Backglance 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Backglance 是什么？',
        anchor: 'what-is-backglance',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用条件',
        anchor: 'requirements',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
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
            text: 'Backglance 是一款免费桌面应用，记录你使用哪个应用、用了多久，并生成日报和周报。',
          },
          {
            type: 'plain-terms',
            text: '它在 Windows、macOS 或 Linux 上后台运行，把记录保存在你的电脑上，并可用本地 AI 模型生成报告、回答关于你一天的问题。',
          },
        ],
        items: [
          '价格：GPL-3.0 许可证下免费；你接入的云端 AI 服务商另行计费。',
          '平台：Windows、macOS 和 Linux（Ubuntu 22.04 或更高、Debian 12 或更高，或 Fedora）。',
          '本地或云端：据项目介绍，数据默认留在你的电脑上，AI 使用本地模型；云端 AI 和云同步为可选，默认关闭。',
          '截图：默认关闭；开启后默认保留 7 天，文字识别（OCR）为可选。',
          '维护情况：0.14.3 版本发布于 2026 年 12 月 23 日，因此不适用停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日阅读的公开资料。PromptQuorum 未运行过 Backglance，因此未评估报告质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Backglance 之前',
        content: '**安装 Backglance 前请核对三点：云端 AI 选项会发送什么、本地 AI 的额外下载，以及未签名的 Windows 安装程序。**',
        items: [
          '先了解：本地 AI 引擎默认未安装，需要在设置中下载，视系统而定约 16 至 605 MB，见 [AI 配置页面](https://backglance.kyosweb.com/docs/en/ai-configuration/)。',
          '已知限制：按月生成的 AI 报告仍在开发中，暂时无法生成，见 [AI 总结页面](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/)。',
          '注意：使用云端 API 时，发送的文本包括应用名称、窗口标题、你的活动时间线和“About you”内容；聊天还会发送你的问题和 OCR 识别的屏幕文字。截图图像不会上传，见 [AI 配置页面](https://backglance.kyosweb.com/docs/en/ai-configuration/)。',
          'Windows 安装程序尚未签名，因此 Windows 会显示“Windows 已保护你的电脑”，见[官网](https://backglance.kyosweb.com/en/)；Linux 的 Wayland 下仅支持 GNOME 46 至 51。',
          '替代方案：[Dayflow](/zh/power-local-llm/dayflow-review)是基于截图的 Mac 专用工作日志，[Screenpipe](/zh/power-local-llm/screenpipe-review)记录屏幕和音频历史；两者在此均未测试。',
          '本页的价值：把留在你电脑上的内容、云端 AI 或云同步会发送的内容，以及安装前该核对什么，集中在一处说明。',
        ],
        note: '阅读于 2026 年 12 月 25 日；以上为项目的说法和用户报告，不是测试结果。',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'Backglance 是什么？',
        content: [
          '**Backglance 是一款桌面应用，记录前台应用及其使用时长，并显示每日、每周和每月统计。** 据其文档，基础时间记录无需截图即可工作；带文字识别（OCR）的截图、AI 总结、AI 聊天和多设备同步均为可选。',
          '该项目由 Tomotsugu-dev 在 GitHub 上以 GPL-3.0 许可证发布，文档位于 [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)。网站页脚署名“Backglance contributors”，据[数据管理页面](https://backglance.kyosweb.com/docs/en/data-management/)，数据文件夹名为 Hindsight。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**Backglance 在 Windows、macOS 和 Linux 上用普通安装程序安装，无需终端。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'Windows',
            '获取方法': '[发布页面](https://github.com/Tomotsugu-dev/Backglance/releases/latest)上的 x64 安装 .exe；安装程序未签名',
          },
          {
            '项目': 'macOS',
            '获取方法': '[发布页面](https://github.com/Tomotsugu-dev/Backglance/releases/latest)上的通用 .dmg 磁盘映像',
          },
          {
            '项目': 'Linux',
            '获取方法': '[发布页面](https://github.com/Tomotsugu-dev/Backglance/releases/latest)上的 .deb（Ubuntu 22.04 或更高、Debian 12 或更高）或 .rpm（Fedora）',
          },
          {
            '项目': '官网',
            '获取方法': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            '项目': '文档',
            '获取方法': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '网站上未找到隐私政策页面',
          },
        ],
        note: '评测版本：0.14.3，据 GitHub 发布于 2026 年 12 月 23 日，是核查时的最新版本。据发布说明，请勿降级到 0.12 或更早版本；开启云同步加密后，也不要降级到 0.13 或更早版本。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**需要一台 Windows、macOS 或 Linux 电脑；本地 AI 模型需要额外硬件，文档未给出具体数值。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Windows',
            '来源说明': '安装 .exe；未签名，Windows 会显示警告',
          },
          {
            '项目': 'macOS',
            '来源说明': '通用 .dmg；网站未给出最低 macOS 版本',
          },
          {
            '项目': 'Linux',
            '来源说明': 'Ubuntu 22.04 或更高、Debian 12 或更高或 Fedora；Wayland 下仅 GNOME 46 至 51',
          },
          {
            '项目': '本地 AI',
            '来源说明': '下载约 16 至 605 MB 的引擎，匹配 Mac Metal 或 NVIDIA CUDA 等硬件；未给出模型大小',
          },
          {
            '项目': '云端 AI',
            '来源说明': '可选；OpenAI 兼容 API，默认关闭',
          },
          {
            '项目': '价格',
            '来源说明': '免费；你接入的云端服务商另行计费',
          },
        ],
        note: '文档列出了 0.14.1 版本的资源数据（主窗口打开、默认设置下，Windows 约 135 MB 内存，macOS 约 195 MB）。这些是厂商自己在一台 PC 和一台 MacBook Air 上的测量值，PromptQuorum 未测量。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**每一项均来自文档或 README，均未经测试。**',
        ],
        items: [
          '**活动统计。** 默认每 30 秒记录前台应用，空闲超时为 3 分钟，并提供每日、每周、每月和全部时间视图。',
          '**分类。** 应用和网站域名可归入可编辑的分类，使统计更清晰。',
          '**屏幕记忆。** 开启截图后，文字识别（OCR）可让屏幕上的文字可被搜索；截图默认保留 7 天，识别出的文字仍可搜索。',
          '**AI 报告与聊天。** 根据你的活动生成日报和周报，聊天可回答某个项目花了多少时间之类的问题，并附来源链接。',
          '**本地或云端模型。** 预设的本地模型、你自己的 GGUF 文件或 Hugging Face 仓库链接；也可使用 OpenAI 兼容的云端 API。',
          '**同步与导出。** 可选通过 WebDAV 或 Google Drive 同步，并可导出为 HTML、Markdown、Excel 或 JSON。',
          '**插件与主题。** 插件市场有番茄钟式的 Focus 插件和社区插件，另有主题市场。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据项目介绍，只要你不配置云端 API，数据默认留在你的电脑上，AI 使用本地模型。** [隐私设置页面](https://backglance.kyosweb.com/docs/en/privacy-setting/)说明，可对含关键词的应用、窗口标题或网址跳过截图。截图默认关闭，默认记录的是网站域名，而不是完整页面地址。',
          '**有两条可选途径会把数据发送出去。** 云端 AI 会收到文本：应用名称、窗口标题、你的活动时间线和“About you”内容，聊天还会加上你的问题和 OCR 屏幕文字；截图图像不会上传，见 [AI 配置页面](https://backglance.kyosweb.com/docs/en/ai-configuration/)。通过 WebDAV 或 Google Drive 的云同步会共享活动记录和应用设置；AI 总结、聊天记录和屏幕文字只有在分别开启后才会同步，截图图像永远不会同步，见[云同步页面](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/)。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目的说法，不是审计结果。PromptQuorum 未检查 Backglance 的网络流量。据 0.14.3 发布说明，此前看不到其他设备数据的设备会在更新时应用其隐私设置，并删除匹配的本地记录和截图；更新前请阅读该说明。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想了解电脑时间用在哪里的人**，并能接受后台记录应用名称和时长。',
          '**想要不依赖云服务的 AI 报告的用户**，且能下载本地引擎和模型。',
          '**拥有多台电脑的人**，想要合并查看，并愿意设置 WebDAV 或 Google Drive 同步。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**报告质量。** PromptQuorum 没有生成过报告，因此未评估本地模型总结你活动的效果。一份用户报告 [issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) 称，设备上的小模型会把输入中未翻译的字符串和窗口标题噪声照搬进总结；该报告针对 0.11.1 版本提交。',
          '**速度与硬件适配。** 文档没有给出模型大小或显存需求，其资源数据是厂商对 0.14.1 版本的测量。',
          '**网络行为。** 未检查网络流量；这里所有关于数据的说法均来自文档。',
          '**安装程序。** PromptQuorum 未检查安装程序，且 Windows 安装程序未签名。',
          '**运营方。** 未找到公司、国家或隐私政策；网站署名为“Backglance contributors”。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Dayflow](/zh/power-local-llm/dayflow-review)',
            '许可证': 'MIT',
            '主要区别': 'Mac 专用的工作日志，用 Ollama、LM Studio 或云端服务商分析低频截图',
          },
          {
            '工具': '[Screenpipe](/zh/power-local-llm/screenpipe-review)',
            '许可证': 'Screenpipe Commercial License（源码可见）',
            '主要区别': '记录屏幕和音频历史，并通过本地 API 和 MCP 服务器提供给智能体',
          },
        ],
        note: '许可证和说明依据目录条目；两者均未与 Backglance 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Backglance 免费吗？',
            a: '代码采用 GPL-3.0 许可证，网站称其免费；未发现付费套餐。你接入的云端 AI 服务商另行计费；本地模型运行在你自己的硬件上。',
          },
          {
            q: 'Backglance 默认会记录截图吗？',
            a: '不会。据文档，截图默认关闭，基础时间记录无需截图即可工作。开启后默认保留 7 天，识别出的文字仍可搜索。',
          },
          {
            q: '不用任何云服务也能使用 Backglance 吗？',
            a: '据文档，本地模型让内容留在设备上，云端 API 和云同步默认关闭。据 AI 配置页面，本地引擎和模型从 Hugging Face 和 GitHub 下载。',
          },
          {
            q: '它支持哪些云端 AI 服务商？',
            a: '据文档，支持 OpenAI 兼容 API，预设有 OpenAI、DeepSeek、Kimi（Moonshot）、OpenRouter、Together 和 Groq，也可填写其他兼容的网址。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Backglance 适合想自动记录电脑时间用在哪里、并愿意为报告下载本地 AI 引擎的人。除非你接受应用名称、窗口标题和活动时间线离开电脑，否则请保持云端 AI 和云同步关闭；开启截图前先设置隐私过滤器，并预期 Windows 安装程序未签名。需要已签名安装程序、明确运营方或经证实的报告质量的人，应另寻他选。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Backglance 官网](https://backglance.kyosweb.com/en/) — 官方网站、下载和要求。',
          '[功能参考](https://backglance.kyosweb.com/docs/en/) — 文档索引。',
          '[AI 配置](https://backglance.kyosweb.com/docs/en/ai-configuration/) — 本地模型、云端 API 及发送内容。',
          '[AI 总结与聊天](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — 报告、聊天和默认值。',
          '[隐私设置](https://backglance.kyosweb.com/docs/en/privacy-setting/) — 过滤器和默认值。',
          '[云同步](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — 同步哪些内容。',
          '[数据管理](https://backglance.kyosweb.com/docs/en/data-management/) — 保留期限和导出。',
          '[资源占用](https://backglance.kyosweb.com/docs/en/resource-usage/) — 厂商的测量数据。',
          '[仓库与 README](https://github.com/Tomotsugu-dev/Backglance#readme) — 功能、快速开始和 GPL-3.0 许可证。',
          '[版本 v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — 2026 年 12 月 23 日的发布说明。',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — 关于小模型总结的用户报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Dayflow](/zh/power-local-llm/dayflow-review) — 把截图整理成工作日时间线',
          '[Screenpipe](/zh/power-local-llm/screenpipe-review) — 记录屏幕和音频历史',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة Backglance: الذكاء الاصطناعي السحابي يتلقى عناوين نوافذك',
    seoTitle: 'مراجعة Backglance: الذكاء السحابي يتلقى عناوين النوافذ',
    intro: '[Backglance](https://backglance.kyosweb.com/) تطبيق مكتبي مجاني بترخيص GPL-3.0 لأنظمة Windows وmacOS وLinux. يسجّل أي تطبيق تستخدمه ولكم من الوقت، ويمكنه كتابة تقارير يومية وأسبوعية بنموذج ذكاء اصطناعي محلي. تغطي هذه المراجعة الإصدار 0.14.3 الصادر في 23 ديسمبر 2026، وتستند إلى موقع المشروع ووثائقه ومستودع GitHub التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'مراجعة Backglance: متتبّع مجاني لوقت الشاشة يعمل محليًا أولًا. بحسب وثائقه، يتلقى الذكاء السحابي الاختياري أسماء التطبيقات وعناوين النوافذ دون صور.',
    twitterDescription: 'مراجعة Backglance: متتبّع مجاني لوقت الشاشة بتقارير ذكاء محلي. يتلقى الذكاء السحابي الاختياري أسماء التطبيقات وعناوين النوافذ، بحسب وثائقه.',
    audience: 'من يريد معرفة أين يذهب وقته على الحاسوب ويحتاج إلى معرفة ما يبقى على جهازه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة backglance',
    targetKeywords: [
      'مراجعة backglance',
      'backglance',
      'متتبع وقت الشاشة ذكاء محلي',
      'متتبع وقت الشاشة مفتوح المصدر',
      'backglance خصوصية الذكاء السحابي',
      'تنزيل backglance',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance تطبيق مكتبي مجاني يتتبع مدة استخدامك لكل تطبيق ويمكنه تلخيص يومك بنموذج ذكاء اصطناعي يعمل على حاسوبك.** **الأمر الذي يستحق الموازنة: الذكاء الاصطناعي السحابي الاختياري يتلقى أسماء التطبيقات وعناوين النوافذ والخط الزمني لنشاطك، بحسب وثائق المشروع نفسه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Backglance بياناتي على حاسوبي؟',
        answer: 'افتراضيًا نعم. بحسب المشروع، تبقى البيانات على حاسوبك ويستخدم الذكاء الاصطناعي نموذجًا محليًا. الذكاء السحابي والمزامنة السحابية خياران منفصلان معطّلان افتراضيًا؛ وإذا فعّلتهما يغادر نص أو سجلات جهازك، أما صور اللقطات فلا تُزامَن أبدًا.',
        bullets: [
          'ترخيص GPL-3.0 ومجاني؛ ولم يُعثر على خطة مدفوعة.',
          'مثبّت لنظام Windows، وصورة قرص لنظام macOS، وحزم .deb أو .rpm لنظام Linux.',
          'محرّك الذكاء المحلي تنزيل منفصل بحجم 16 إلى 605 MB تقريبًا، بحسب الوثائق.',
          'أحدث إصدار: 0.14.3 بتاريخ 23 ديسمبر 2026.',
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
        label: 'قبل تثبيت Backglance',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Backglance؟',
        anchor: 'what-is-backglance',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ميزات تؤكدها المصادر',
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
            text: 'Backglance تطبيق مكتبي مجاني يسجّل أي تطبيق تستخدمه ولكم من الوقت، ويكتب تقارير يومية وأسبوعية.',
          },
          {
            type: 'plain-terms',
            text: 'يعمل في الخلفية على Windows أو macOS أو Linux، ويحفظ سجلاته على حاسوبك، ويمكنه استخدام نموذج ذكاء اصطناعي محلي للتقارير وللأسئلة عن يومك.',
          },
        ],
        items: [
          'السعر: مجاني بترخيص GPL-3.0؛ ومزوّد الذكاء السحابي الذي تربطه يحاسبك على حدة.',
          'المنصات: Windows وmacOS وLinux (Ubuntu 22.04 أو أحدث، أو Debian 12 أو أحدث، أو Fedora).',
          'محلي أو سحابي: بحسب المشروع، تبقى البيانات افتراضيًا على حاسوبك ويستخدم الذكاء نموذجًا محليًا؛ والذكاء السحابي والمزامنة السحابية اختياريان ومعطّلان افتراضيًا.',
          'لقطات الشاشة: معطّلة افتراضيًا؛ وعند تفعيلها تُحفظ 7 أيام ما لم تغيّر ذلك، والتعرف على النص (OCR) اختياري.',
          'الصيانة: الإصدار 0.14.3 بتاريخ 23 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مبني على مصادر عامة قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum تطبيق Backglance، لذا لا تقييم لجودة التقارير أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Backglance',
        content: '**تحقق من ثلاثة أمور قبل تثبيت Backglance: ما يرسله خيار الذكاء السحابي، والتنزيل الإضافي للذكاء المحلي، والمثبّت غير الموقّع على Windows.**',
        items: [
          'أولًا: محرّك الذكاء المحلي غير مثبّت افتراضيًا؛ تنزّله من الإعدادات، بحجم 16 إلى 605 MB تقريبًا بحسب نظامك، وفق [صفحة إعداد الذكاء الاصطناعي](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'قيد معروف: التقارير الشهرية بالذكاء الاصطناعي ما زالت قيد التطوير ولا يمكن إنشاؤها بعد، وفق [صفحة الملخصات بالذكاء الاصطناعي](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/).',
          'احذر: عند استخدام واجهة برمجية سحابية يتضمن النص المرسل أسماء التطبيقات وعناوين النوافذ والخط الزمني لنشاطك ونص «About you»؛ ويرسل الدردشة أيضًا أسئلتك ونص الشاشة المتعرَّف عليه بـ OCR. لا تُرفع صور اللقطات، وفق [صفحة إعداد الذكاء الاصطناعي](https://backglance.kyosweb.com/docs/en/ai-configuration/).',
          'على Windows لم يُوقَّع المثبّت بعد، لذا يعرض النظام «Windows protected your PC»، وفق [الموقع](https://backglance.kyosweb.com/en/)؛ وعلى Linux مع Wayland يُدعم GNOME 46 إلى 51 فقط.',
          'البدائل: [Dayflow](/ar/power-local-llm/dayflow-review) دفتر عمل لنظام Mac فقط يعتمد على لقطات الشاشة، و[Screenpipe](/ar/power-local-llm/screenpipe-review) يسجّل سجل الشاشة والصوت؛ ولم يُختبر أيٌّ منهما هنا.',
          'ما تضيفه هذه الصفحة: ما يبقى على حاسوبك، وما سيرسله الذكاء السحابي أو المزامنة السحابية، وما ينبغي التحقق منه قبل التثبيت، في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ هذه أقوال المشروع وتقارير مستخدمين، وليست نتائج اختبار.',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'ما هو Backglance؟',
        content: [
          '**Backglance تطبيق مكتبي يسجّل التطبيق الذي في المقدمة والوقت الذي تقضيه فيه، ثم يعرض إحصاءات يومية وأسبوعية وشهرية.** بحسب وثائقه، يعمل تتبع الوقت الأساسي دون لقطات شاشة؛ أما اللقطات مع التعرف على النص (OCR) والملخصات بالذكاء الاصطناعي والدردشة والمزامنة بين الأجهزة فاختيارية.',
          'ينشر المشروعَ على GitHub المستخدمُ Tomotsugu-dev بترخيص GPL-3.0، ووثائقه على [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/). يذكر تذييل الموقع «Backglance contributors»، ويُسمّى مجلد البيانات Hindsight وفق [صفحة إدارة البيانات](https://backglance.kyosweb.com/docs/en/data-management/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُثبَّت Backglance بمثبّت عادي على Windows وmacOS وLinux؛ ولا حاجة إلى الطرفية.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'كيفية الحصول عليه': 'ملف الإعداد x64 بصيغة .exe من [صفحة الإصدارات](https://github.com/Tomotsugu-dev/Backglance/releases/latest)؛ المثبّت غير موقّع',
          },
          {
            'الخيار': 'macOS',
            'كيفية الحصول عليه': 'صورة القرص العامة .dmg من [صفحة الإصدارات](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            'الخيار': 'Linux',
            'كيفية الحصول عليه': 'حزمة .deb (Ubuntu 22.04 أو أحدث، Debian 12 أو أحدث) أو .rpm (Fedora) من [صفحة الإصدارات](https://github.com/Tomotsugu-dev/Backglance/releases/latest)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            'الخيار': 'الوثائق',
            'كيفية الحصول عليه': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': 'لم تُعثر على صفحة لسياسة الخصوصية في الموقع',
          },
        ],
        note: 'الإصدار المراجَع: 0.14.3، صدر في 23 ديسمبر 2026 بحسب GitHub، وهو الأحدث وقت التحقق. بحسب ملاحظات الإصدار، لا تعُد إلى 0.12 أو أقدم؛ وبعد تفعيل تشفير المزامنة السحابية لا تعُد إلى 0.13 أو أقدم.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى حاسوب Windows أو macOS أو Linux؛ ويتطلب نموذج الذكاء المحلي عتادًا إضافيًا لا تحدده الوثائق.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'ملف إعداد .exe؛ غير موقّع، لذا يعرض النظام تحذيرًا',
          },
          {
            'البند': 'macOS',
            'ما تقوله المصادر': 'ملف .dmg عام؛ ولا يذكر الموقع حدًّا أدنى لإصدار macOS',
          },
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'Ubuntu 22.04 أو أحدث، أو Debian 12 أو أحدث، أو Fedora؛ ومع Wayland يُدعم GNOME 46 إلى 51 فقط',
          },
          {
            'البند': 'ذكاء محلي',
            'ما تقوله المصادر': 'تنزيل محرّك بحجم 16 إلى 605 MB تقريبًا، مطابق للعتاد مثل Mac Metal أو NVIDIA CUDA؛ ولا تُذكر أحجام النماذج',
          },
          {
            'البند': 'ذكاء سحابي',
            'ما تقوله المصادر': 'اختياري؛ واجهة برمجية متوافقة مع OpenAI، ومعطّلة افتراضيًا',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني؛ ومزوّد السحابة الذي تربطه يحاسبك على حدة',
          },
        ],
        note: 'تورد الوثائق أرقام موارد للإصدار 0.14.1 (نحو 135 MB من الذاكرة على Windows ونحو 195 MB على macOS مع فتح النافذة الرئيسية والإعدادات الافتراضية). هذه قياسات الجهة المطورة نفسها على حاسوب واحد وجهاز MacBook Air واحد؛ ولم تقِسها PromptQuorum.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مأخوذ من الوثائق أو ملف README؛ ولم يُختبر أيٌّ منها.**',
        ],
        items: [
          '**إحصاءات النشاط.** يسجّل التطبيق في المقدمة كل 30 ثانية ومهلة خمول 3 دقائق افتراضيًا، ويعرض عروضًا يومية وأسبوعية وشهرية وكاملة.',
          '**التصنيفات.** تُصنَّف التطبيقات ونطاقات المواقع في فئات قابلة للتعديل لإحصاءات أوضح.',
          '**ذاكرة الشاشة.** عند تفعيل اللقطات يجعل التعرف على النص (OCR) النص الظاهر على الشاشة قابلًا للبحث؛ وتُحفظ اللقطات 7 أيام افتراضيًا ويبقى النص المتعرَّف عليه قابلًا للبحث.',
          '**تقارير ودردشة بالذكاء الاصطناعي.** تقارير يومية وأسبوعية من نشاطك، ودردشة تجيب عن أسئلة مثل كم من الوقت استغرق مشروع ما، مع روابط إلى مصادرها.',
          '**نماذج محلية أو سحابية.** نماذج محلية جاهزة، أو ملفات GGUF الخاصة بك، أو رابط مستودع Hugging Face؛ أو بدلًا من ذلك واجهة برمجية سحابية متوافقة مع OpenAI.',
          '**المزامنة والتصدير.** مزامنة اختيارية عبر WebDAV أو Google Drive، وتصدير إلى HTML وMarkdown وExcel وJSON.',
          '**الإضافات والسمات.** سوق إضافات فيه إضافة Focus على نمط بومودورو وإضافات من المجتمع، إلى جانب سوق سمات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المشروع، تبقى البيانات افتراضيًا على حاسوبك ويستخدم الذكاء نموذجًا محليًا ما لم تضبط واجهة برمجية سحابية.** تذكر [صفحة إعدادات الخصوصية](https://backglance.kyosweb.com/docs/en/privacy-setting/) أنه يمكنك تخطي اللقطات للتطبيقات أو عناوين النوافذ أو عناوين الويب التي تحتوي كلمات مفتاحية. اللقطات معطّلة افتراضيًا، ويُسجَّل افتراضيًا نطاق الموقع لا عنوان الصفحة الكامل.',
          '**هناك مساران اختياريان يرسلان بيانات إلى الخارج.** يتلقى الذكاء السحابي نصًّا: أسماء التطبيقات وعناوين النوافذ والخط الزمني لنشاطك ونص «About you»، وتضيف الدردشة أسئلتك ونص الشاشة عبر OCR؛ ولا تُرفع صور اللقطات، وفق [صفحة إعداد الذكاء الاصطناعي](https://backglance.kyosweb.com/docs/en/ai-configuration/). وتشارك المزامنة السحابية عبر WebDAV أو Google Drive سجلات النشاط وإعدادات التطبيقات؛ أما ملخصات الذكاء الاصطناعي وسجل الدردشة ونص الشاشة فتُزامَن فقط إذا فعّلت كلًّا منها، وصور اللقطات لا تُزامَن أبدًا، وفق [صفحة المزامنة السحابية](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة في Backglance. بحسب ملاحظات الإصدار 0.14.3، تطبّق الأجهزة التي لم تكن ترى بيانات الأجهزة الأخرى إعدادات الخصوصية لديها عند التحديث وتحذف السجلات واللقطات المحلية المطابقة؛ اقرأ هذه الملاحظة قبل التحديث.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد معرفة أين يذهب وقته على الحاسوب** ويقبل مسجِّلًا في الخلفية لأسماء التطبيقات والأوقات.',
          '**المستخدمون الراغبون في تقارير بالذكاء الاصطناعي دون خدمة سحابية** والقادرون على تنزيل المحرّك المحلي ونموذج.',
          '**من يملك عدة حواسيب** ويريد عرضًا موحّدًا وسيُعدّ مزامنة WebDAV أو Google Drive.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة التقارير.** لم تُنشئ PromptQuorum أي تقارير، فلم يُقيَّم مدى جودة تلخيص النماذج المحلية لنشاطك. يذكر تقرير مستخدم، [issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245)، أن النماذج الصغيرة على الجهاز تنسخ إلى الملخص نصوصًا غير مترجمة وضجيج عناوين النوافذ من المدخلات؛ وقد قُدّم للإصدار 0.11.1.',
          '**السرعة وملاءمة العتاد.** لا تذكر الوثائق أحجام النماذج ولا احتياج ذاكرة الفيديو، وأرقام مواردها قياسات الجهة المطورة للإصدار 0.14.1.',
          '**سلوك الشبكة.** لم تُفحص حركة الشبكة؛ وكل ما يُذكر عن البيانات مصدره الوثائق.',
          '**المثبّتات.** لم تفحص PromptQuorum المثبّتات، والمثبّت على Windows غير موقّع.',
          '**الجهة المشغّلة.** لم تُعثر على شركة أو دولة أو سياسة خصوصية؛ ويذكر الموقع «Backglance contributors».',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Dayflow](/ar/power-local-llm/dayflow-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'دفتر عمل لنظام Mac فقط يحلل لقطات شاشة متباعدة عبر Ollama أو LM Studio أو مزوّد سحابي',
          },
          {
            'الأداة': '[Screenpipe](/ar/power-local-llm/screenpipe-review)',
            'الترخيص': 'Screenpipe Commercial License (الشيفرة المصدرية متاحة)',
            'الفرق الرئيسي': 'يسجّل سجل الشاشة والصوت ويتيحه للوكلاء عبر واجهة برمجية محلية وخادم MCP',
          },
        ],
        note: 'التراخيص والأوصاف كما في بطاقات الدليل؛ ولم يُختبر أيٌّ منهما مقابل Backglance.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Backglance مجاني؟',
            a: 'الشيفرة بترخيص GPL-3.0 والموقع يصفه بأنه مجاني؛ ولم يُعثر على خطة مدفوعة. ومزوّد الذكاء السحابي الذي تربطه يحاسبك على حدة؛ أما النموذج المحلي فيعمل على عتادك.',
          },
          {
            q: 'هل يسجّل Backglance لقطات الشاشة افتراضيًا؟',
            a: 'لا. بحسب الوثائق، اللقطات معطّلة افتراضيًا ويعمل تتبع الوقت الأساسي بدونها. وإذا فعّلتها تُحفظ 7 أيام افتراضيًا ويبقى النص المتعرَّف عليه قابلًا للبحث.',
          },
          {
            q: 'هل يمكنني استخدام Backglance دون أي خدمة سحابية؟',
            a: 'بحسب الوثائق، تُبقي النماذج المحلية المحتوى على جهازك، والواجهة السحابية والمزامنة السحابية معطّلتان افتراضيًا. وتُنزَّل المحرّك المحلي والنماذج من Hugging Face وGitHub، وفق صفحة إعداد الذكاء الاصطناعي.',
          },
          {
            q: 'ما مزوّدو الذكاء السحابي المدعومون؟',
            a: 'واجهات برمجية متوافقة مع OpenAI، مع إعدادات جاهزة لـ OpenAI وDeepSeek وKimi (Moonshot) وOpenRouter وTogether وGroq، إضافة إلى أي عنوان متوافق آخر، بحسب الوثائق.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Backglance من يريد سجلًّا تلقائيًا لأين يذهب وقته على الحاسوب ويقبل تنزيل محرّك ذكاء محلي للتقارير. أبقِ الذكاء السحابي والمزامنة السحابية معطّلين ما لم تقبل أن تغادر أسماء التطبيقات وعناوين النوافذ والخط الزمني لنشاطك جهازك، واضبط مرشحات الخصوصية قبل تفعيل اللقطات، وتوقّع مثبّتًا غير موقّع على Windows. ومن يحتاج مثبّتًا موقّعًا أو جهة مشغّلة معروفة أو جودة تقارير مثبتة فليبحث في مكان آخر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Backglance](https://backglance.kyosweb.com/en/) — الموقع الرسمي والتنزيلات والمتطلبات.',
          '[مرجع الميزات](https://backglance.kyosweb.com/docs/en/) — فهرس الوثائق.',
          '[إعداد الذكاء الاصطناعي](https://backglance.kyosweb.com/docs/en/ai-configuration/) — النماذج المحلية والواجهة السحابية وما يُرسل.',
          '[الملخصات والدردشة](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — التقارير والدردشة والقيم الافتراضية.',
          '[إعدادات الخصوصية](https://backglance.kyosweb.com/docs/en/privacy-setting/) — المرشحات والقيم الافتراضية.',
          '[المزامنة السحابية](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — ما الذي يُزامَن.',
          '[إدارة البيانات](https://backglance.kyosweb.com/docs/en/data-management/) — الاحتفاظ والتصدير.',
          '[استهلاك الموارد](https://backglance.kyosweb.com/docs/en/resource-usage/) — قياسات الجهة المطورة.',
          '[المستودع وREADME](https://github.com/Tomotsugu-dev/Backglance#readme) — الميزات والبدء السريع وترخيص GPL-3.0.',
          '[الإصدار v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — ملاحظات الإصدار بتاريخ 23 ديسمبر 2026.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — تقرير مستخدم عن ملخصات النماذج الصغيرة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Dayflow](/ar/power-local-llm/dayflow-review) — يحوّل لقطات الشاشة إلى خط زمني ليوم العمل',
          '[Screenpipe](/ar/power-local-llm/screenpipe-review) — يسجّل سجل الشاشة والصوت',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Backglance 리뷰: 클라우드 AI는 창 제목을 받습니다',
    seoTitle: 'Backglance 리뷰: 클라우드 AI가 받는 창 제목',
    intro: '[Backglance](https://backglance.kyosweb.com/)는 Windows, macOS, Linux용 무료 데스크톱 앱으로, GPL-3.0 라이선스입니다. 어떤 앱을 얼마나 사용했는지 기록하고, 로컬 AI 모델로 일간·주간 보고서를 작성할 수 있습니다. 이 리뷰는 2026년 12월 23일에 공개된 버전 0.14.3을 다루며, 2026년 12월 25일에 확인한 프로젝트 웹사이트, 문서, GitHub 저장소를 근거로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Backglance 리뷰: 로컬 우선 무료 화면 사용 시간 기록 앱. 문서에 따르면 선택형 클라우드 AI는 앱 이름과 창 제목을 받고, 스크린샷 이미지는 업로드되지 않습니다.',
    twitterDescription: 'Backglance 리뷰: 로컬 AI로 보고서를 만드는 무료 화면 사용 시간 기록 앱. 문서에 따르면 선택형 클라우드 AI는 앱 이름과 창 제목을 받습니다.',
    audience: '컴퓨터 시간이 어디에 쓰이는지 알고 싶고, 내 기기에 무엇이 남는지 알아야 하는 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'backglance 리뷰',
    targetKeywords: [
      'backglance 리뷰',
      'backglance',
      '화면 사용 시간 기록 로컬 AI',
      '오픈소스 화면 사용 시간 기록',
      'backglance 클라우드 AI 개인정보',
      'backglance 다운로드',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Metal',
      'NVIDIA CUDA',
    ],
    leadAnswerBlock: '**Backglance는 앱별 사용 시간을 기록하고, 내 컴퓨터에서 실행되는 AI 모델로 하루를 요약할 수 있는 무료 데스크톱 앱입니다.** **따져볼 점: 프로젝트 문서에 따르면 선택형 클라우드 AI는 앱 이름, 창 제목, 활동 타임라인을 받습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Backglance는 내 데이터를 내 컴퓨터에 보관합니까?',
        answer: '기본 설정에서는 그렇습니다. 프로젝트에 따르면 데이터는 내 컴퓨터에 남고 AI는 로컬 모델을 사용합니다. 클라우드 AI와 클라우드 동기화는 별도 옵션이며 기본적으로 꺼져 있습니다. 켜면 텍스트나 기록이 컴퓨터 밖으로 나가지만, 스크린샷 이미지는 동기화되지 않습니다.',
        bullets: [
          'GPL-3.0 라이선스이며 무료입니다. 유료 요금제는 찾지 못했습니다.',
          'Windows 설치 프로그램, macOS 디스크 이미지, Linux .deb 또는 .rpm 패키지.',
          '문서에 따르면 로컬 AI 엔진은 별도 다운로드이며 약 16~605 MB입니다.',
          '최신 릴리스: 2026년 12월 23일자 0.14.3.',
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
        label: 'Backglance 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Backglance란?',
        anchor: 'what-is-backglance',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 환경',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 적합한가',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 도구와 대안',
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
        label: '함께 읽기',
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
            text: 'Backglance는 어떤 앱을 얼마나 사용했는지 기록하고 일간·주간 보고서를 작성하는 무료 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Windows, macOS, Linux에서 백그라운드로 실행되며 기록을 내 컴퓨터에 저장하고, 로컬 AI 모델로 보고서를 만들거나 하루에 대해 질문할 수 있습니다.',
          },
        ],
        items: [
          '가격: GPL-3.0 라이선스로 무료이며, 연결하는 클라우드 AI 제공업체는 별도로 청구됩니다.',
          '플랫폼: Windows, macOS, Linux(Ubuntu 22.04 이상, Debian 12 이상 또는 Fedora).',
          '로컬 또는 클라우드: 프로젝트에 따르면 데이터는 기본적으로 내 컴퓨터에 남고 AI는 로컬 모델을 사용합니다. 클라우드 AI와 클라우드 동기화는 선택 사항이며 기본적으로 꺼져 있습니다.',
          '스크린샷: 기본적으로 꺼져 있으며, 켜면 변경하지 않는 한 7일간 보관되고 텍스트 인식(OCR)은 선택 사항입니다.',
          '유지보수: 릴리스 0.14.3은 2026년 12월 23일자이므로 방치된 프로젝트 경고는 적용되지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 공개 자료를 근거로 합니다. PromptQuorum은 Backglance를 실행하지 않았으므로 보고서 품질과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Backglance 설치 전에',
        content: '**Backglance를 설치하기 전에 세 가지를 확인하십시오. 클라우드 AI 옵션이 보내는 내용, 로컬 AI를 위한 추가 다운로드, 서명되지 않은 Windows 설치 프로그램입니다.**',
        items: [
          '먼저 알아둘 점: 로컬 AI 엔진은 기본으로 설치되어 있지 않으며 설정에서 내려받아야 합니다. 시스템에 따라 약 16~605 MB입니다([AI 설정 페이지](https://backglance.kyosweb.com/docs/en/ai-configuration/) 기준).',
          '알려진 한계: 월간 AI 보고서는 아직 개발 중이어서 생성할 수 없습니다([AI 요약 페이지](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) 기준).',
          '주의: 클라우드 API를 쓰면 전송되는 텍스트에 앱 이름, 창 제목, 활동 타임라인, “About you” 내용이 포함됩니다. 채팅은 질문과 OCR로 인식한 화면 텍스트도 보냅니다. 스크린샷 이미지는 업로드되지 않습니다([AI 설정 페이지](https://backglance.kyosweb.com/docs/en/ai-configuration/) 기준).',
          'Windows에서는 설치 프로그램에 아직 서명이 없어 “Windows의 PC 보호”라는 경고가 표시됩니다([웹사이트](https://backglance.kyosweb.com/en/) 기준). Linux의 Wayland에서는 GNOME 46~51만 지원됩니다.',
          '대안: [Dayflow](/ko/power-local-llm/dayflow-review)는 스크린샷 기반의 Mac 전용 작업 일지이고, [Screenpipe](/ko/power-local-llm/screenpipe-review)는 화면과 오디오 기록을 저장합니다. 둘 다 여기서는 테스트하지 않았습니다.',
          '이 페이지가 더하는 것: 내 컴퓨터에 남는 것, 클라우드 AI나 클라우드 동기화가 보내는 것, 설치 전 확인할 것을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 프로젝트의 설명과 사용자 보고이며 테스트 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-backglance',
        title: 'Backglance란?',
        content: [
          '**Backglance는 전면 앱과 사용 시간을 기록하고 일간·주간·월간 통계를 보여 주는 데스크톱 앱입니다.** 문서에 따르면 기본 시간 기록은 스크린샷 없이도 동작하며, 텍스트 인식(OCR)을 포함한 스크린샷, AI 요약, AI 채팅, 여러 기기 동기화는 선택 사항입니다.',
          '이 프로젝트는 Tomotsugu-dev가 GitHub에서 GPL-3.0 라이선스로 공개하며, 문서는 [backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)에 있습니다. 사이트 하단에는 “Backglance contributors”라고 표기되어 있으며, 데이터 폴더 이름은 Hindsight입니다([데이터 관리 페이지](https://backglance.kyosweb.com/docs/en/data-management/) 기준).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Backglance는 Windows, macOS, Linux에서 일반 설치 프로그램으로 설치하며 터미널이 필요 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Windows',
            '받는 방법': '[릴리스 페이지](https://github.com/Tomotsugu-dev/Backglance/releases/latest)의 x64 설치 .exe. 설치 프로그램은 서명되지 않았습니다',
          },
          {
            '항목': 'macOS',
            '받는 방법': '[릴리스 페이지](https://github.com/Tomotsugu-dev/Backglance/releases/latest)의 유니버설 .dmg 디스크 이미지',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[릴리스 페이지](https://github.com/Tomotsugu-dev/Backglance/releases/latest)의 .deb(Ubuntu 22.04 이상, Debian 12 이상) 또는 .rpm(Fedora)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[backglance.kyosweb.com](https://backglance.kyosweb.com/)',
          },
          {
            '항목': '문서',
            '받는 방법': '[backglance.kyosweb.com/docs](https://backglance.kyosweb.com/docs/en/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/Tomotsugu-dev/Backglance](https://github.com/Tomotsugu-dev/Backglance)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '사이트에서 개인정보 처리방침 페이지를 찾지 못했습니다',
          },
        ],
        note: '검토한 버전: 0.14.3. GitHub에 따르면 2026년 12월 23일에 공개되었고 확인 시점의 최신 릴리스입니다. 릴리스 노트에 따르면 0.12 이하로 되돌리지 마십시오. 클라우드 동기화 암호화를 켠 뒤에는 0.13 이하로도 되돌리지 마십시오.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**Windows, macOS 또는 Linux 컴퓨터가 필요합니다. 로컬 AI 모델에는 추가 하드웨어가 필요하지만 문서에 수치는 없습니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Windows',
            '출처 내용': '설치 .exe. 서명이 없어 Windows가 경고를 표시합니다',
          },
          {
            '항목': 'macOS',
            '출처 내용': '유니버설 .dmg. 사이트에 최소 macOS 버전은 나와 있지 않습니다',
          },
          {
            '항목': 'Linux',
            '출처 내용': 'Ubuntu 22.04 이상, Debian 12 이상 또는 Fedora. Wayland에서는 GNOME 46~51만 지원',
          },
          {
            '항목': '로컬 AI',
            '출처 내용': '약 16~605 MB 엔진 다운로드, Mac Metal이나 NVIDIA CUDA 같은 하드웨어에 맞춤. 모델 크기는 명시되지 않음',
          },
          {
            '항목': '클라우드 AI',
            '출처 내용': '선택 사항. OpenAI 호환 API이며 기본적으로 꺼져 있음',
          },
          {
            '항목': '가격',
            '출처 내용': '무료. 연결하는 클라우드 제공업체는 별도 청구',
          },
        ],
        note: '문서에는 버전 0.14.1의 자원 사용량이 있습니다(메인 창을 연 기본 설정에서 Windows 약 135 MB, macOS 약 195 MB 메모리). 개발 측이 PC 한 대와 MacBook Air 한 대에서 직접 측정한 값이며, PromptQuorum은 측정하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 문서 또는 README에 근거하며, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**활동 통계.** 기본적으로 30초 간격으로 전면 앱을 기록하고 3분간 입력이 없으면 중단하며, 일간·주간·월간·전체 보기를 제공합니다.',
          '**카테고리.** 앱과 웹사이트 도메인을 편집 가능한 카테고리로 분류해 통계를 더 명확하게 합니다.',
          '**화면 기억.** 스크린샷을 켜면 텍스트 인식(OCR)으로 화면의 글자를 검색할 수 있습니다. 스크린샷은 기본 7일간 보관되고 인식된 텍스트는 계속 검색할 수 있습니다.',
          '**AI 보고서와 채팅.** 활동으로 일간·주간 보고서를 만들고, 프로젝트에 시간이 얼마나 걸렸는지 같은 질문에 출처 링크와 함께 답하는 채팅이 있습니다.',
          '**로컬 또는 클라우드 모델.** 사전 설정된 로컬 모델, 직접 만든 GGUF 파일, Hugging Face 저장소 링크. 또는 OpenAI 호환 클라우드 API.',
          '**동기화와 내보내기.** WebDAV 또는 Google Drive를 통한 선택적 동기화, HTML·Markdown·Excel·JSON 내보내기.',
          '**플러그인과 테마.** 뽀모도로 방식의 Focus 플러그인과 커뮤니티 플러그인이 있는 플러그인 마켓, 그리고 테마 마켓.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 클라우드 API를 설정하지 않는 한 데이터는 기본적으로 내 컴퓨터에 남고 AI는 로컬 모델을 사용합니다.** [개인정보 설정 페이지](https://backglance.kyosweb.com/docs/en/privacy-setting/)에 따르면 키워드가 포함된 앱, 창 제목, 웹 주소는 스크린샷에서 제외할 수 있습니다. 스크린샷은 기본적으로 꺼져 있으며, 기본적으로 기록되는 것은 전체 페이지 주소가 아니라 웹사이트 도메인입니다.',
          '**데이터가 밖으로 나가는 선택 경로가 두 가지 있습니다.** 클라우드 AI는 앱 이름, 창 제목, 활동 타임라인, “About you” 내용을 텍스트로 받으며, 채팅은 질문과 OCR 화면 텍스트를 더합니다. 스크린샷 이미지는 업로드되지 않습니다([AI 설정 페이지](https://backglance.kyosweb.com/docs/en/ai-configuration/) 기준). WebDAV 또는 Google Drive를 통한 클라우드 동기화는 활동 기록과 앱 설정을 공유합니다. AI 요약, 채팅 기록, 화면 텍스트는 각각 켠 경우에만 동기화되고, 스크린샷 이미지는 동기화되지 않습니다([클라우드 동기화 페이지](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) 기준).',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명이며 감사 결과가 아닙니다. PromptQuorum은 Backglance의 네트워크 트래픽을 점검하지 않았습니다. 0.14.3 릴리스 노트에 따르면 이전에 다른 기기의 데이터를 볼 수 없던 기기는 업데이트할 때 개인정보 설정을 적용하고 해당하는 로컬 기록과 스크린샷을 삭제합니다. 업데이트 전에 이 노트를 읽으십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**컴퓨터 시간이 어디에 쓰이는지 알고 싶은 사람.** 앱 이름과 시간을 백그라운드로 기록하는 것을 받아들일 수 있는 분.',
          '**클라우드 서비스 없이 AI 보고서를 원하는 사용자.** 로컬 엔진과 모델을 내려받을 수 있는 분.',
          '**컴퓨터가 여러 대인 사람.** 하나로 합쳐 보고 싶고 WebDAV 또는 Google Drive 동기화를 설정할 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**보고서 품질.** PromptQuorum은 보고서를 생성하지 않았으므로 로컬 모델이 활동을 얼마나 잘 요약하는지는 평가하지 않았습니다. 사용자 보고인 [issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245)는 기기 내 소형 모델이 입력에 포함된 번역되지 않은 문자열과 창 제목 잡음을 요약에 그대로 옮긴다고 설명합니다. 이는 버전 0.11.1에 대해 제출된 것입니다.',
          '**속도와 하드웨어 적합성.** 문서에는 모델 크기나 비디오 메모리 요구량이 없으며, 자원 수치는 버전 0.14.1에 대한 개발 측의 측정값입니다.',
          '**네트워크 동작.** 트래픽은 점검하지 않았으며, 데이터에 관한 모든 설명은 문서에 근거합니다.',
          '**설치 프로그램.** PromptQuorum은 설치 프로그램을 검사하지 않았으며, Windows 설치 프로그램은 서명되지 않았습니다.',
          '**운영 주체.** 회사, 국가, 개인정보 처리방침을 찾지 못했습니다. 사이트에는 “Backglance contributors”라고만 표기되어 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Dayflow](/ko/power-local-llm/dayflow-review)',
            '라이선스': 'MIT',
            '주요 차이': '드문 간격의 스크린샷을 Ollama, LM Studio 또는 클라우드 제공업체로 분석하는 Mac 전용 작업 일지',
          },
          {
            '도구': '[Screenpipe](/ko/power-local-llm/screenpipe-review)',
            '라이선스': 'Screenpipe Commercial License(소스 공개)',
            '주요 차이': '화면과 오디오 기록을 저장하고 로컬 API와 MCP 서버로 에이전트에 제공',
          },
        ],
        note: '라이선스와 설명은 디렉터리 항목에 따릅니다. 둘 다 Backglance와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Backglance는 무료입니까?',
            a: '코드는 GPL-3.0 라이선스이며 웹사이트도 무료라고 안내합니다. 유료 요금제는 찾지 못했습니다. 연결하는 클라우드 AI 제공업체는 별도로 청구되며, 로컬 모델은 내 하드웨어에서 실행됩니다.',
          },
          {
            q: 'Backglance는 기본적으로 스크린샷을 기록합니까?',
            a: '아닙니다. 문서에 따르면 스크린샷은 기본적으로 꺼져 있고 기본 시간 기록은 스크린샷 없이 동작합니다. 켜면 기본 7일간 보관되고 인식된 텍스트는 계속 검색할 수 있습니다.',
          },
          {
            q: '클라우드 서비스 없이 Backglance를 쓸 수 있습니까?',
            a: '문서에 따르면 로컬 모델은 내용을 기기에 보관하고, 클라우드 API와 클라우드 동기화는 기본적으로 꺼져 있습니다. 로컬 엔진과 모델은 AI 설정 페이지에 따라 Hugging Face와 GitHub에서 내려받습니다.',
          },
          {
            q: '어떤 클라우드 AI 제공업체를 지원합니까?',
            a: '문서에 따르면 OpenAI 호환 API이며 OpenAI, DeepSeek, Kimi(Moonshot), OpenRouter, Together, Groq 프리셋이 있고, 그 밖의 호환 URL도 입력할 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Backglance는 컴퓨터 시간이 어디에 쓰이는지 자동으로 기록하고 싶고, 보고서를 위해 로컬 AI 엔진을 내려받을 의향이 있는 사람에게 맞습니다. 앱 이름, 창 제목, 활동 타임라인이 컴퓨터 밖으로 나가는 것을 받아들이지 않는다면 클라우드 AI와 클라우드 동기화는 꺼 두고, 스크린샷을 켜기 전에 개인정보 필터를 설정하며, 서명되지 않은 Windows 설치 프로그램을 감안하십시오. 서명된 설치 프로그램, 확인 가능한 운영 주체, 검증된 보고서 품질이 필요한 사람은 다른 도구를 찾아보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Backglance 웹사이트](https://backglance.kyosweb.com/en/) — 공식 사이트, 다운로드, 요구 사항.',
          '[기능 참고](https://backglance.kyosweb.com/docs/en/) — 문서 목차.',
          '[AI 설정](https://backglance.kyosweb.com/docs/en/ai-configuration/) — 로컬 모델, 클라우드 API, 전송되는 내용.',
          '[AI 요약과 채팅](https://backglance.kyosweb.com/docs/en/ai-summary-and-chat/) — 보고서, 채팅, 기본값.',
          '[개인정보 설정](https://backglance.kyosweb.com/docs/en/privacy-setting/) — 필터와 기본값.',
          '[클라우드 동기화](https://backglance.kyosweb.com/docs/en/cloud-sync-and-device-management/) — 동기화되는 내용.',
          '[데이터 관리](https://backglance.kyosweb.com/docs/en/data-management/) — 보관과 내보내기.',
          '[자원 사용량](https://backglance.kyosweb.com/docs/en/resource-usage/) — 개발 측의 측정값.',
          '[저장소와 README](https://github.com/Tomotsugu-dev/Backglance#readme) — 기능, 빠른 시작, GPL-3.0 라이선스.',
          '[릴리스 v0.14.3](https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3) — 2026년 12월 23일자 릴리스 노트.',
          '[Issue 245](https://github.com/Tomotsugu-dev/Backglance/issues/245) — 소형 모델 요약에 관한 사용자 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Dayflow](/ko/power-local-llm/dayflow-review) — 스크린샷을 업무일 타임라인으로 만듭니다',
          '[Screenpipe](/ko/power-local-llm/screenpipe-review) — 화면과 오디오 기록을 저장합니다',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
