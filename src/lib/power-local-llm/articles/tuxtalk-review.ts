// TuxTalk Review: admin password, keyboard helper, language limits and data flow (FeatureAppPost)
// Slug: tuxtalk-review
// Companion to: handy-review, whispering-review, vocalinux-review
// Sources (all read 2026-12-26, no hands-on testing): tuxtalk.app (home, install, features, privacy, about; robots.txt allows all), the
// ronb1964/TuxTalk GitHub repository (README, MIT license, release v0.29.0 published 2026-12-22 with notes and asset list, open issue 84).
// Facts and sources: docs/name-search-facts/tuxtalk.md. The privacy page names no company address or country: no HQ flag.
// Free app, no currency figures, so no currency localisation. geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://tuxtalk.app',
    nugget: {
      angle: 'admin password and keyboard helper',
      fact: 'The first run asks for the admin password once to set up a hotkey helper, a small system service that is the only part reading the keyboard, and the permission to type into other apps; without systemd it uses the input group and needs a restart.',
      sourceUrl: 'https://tuxtalk.app/install.html',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'TuxTalk Review: First Run Asks for Your Admin Password',
    seoTitle: 'TuxTalk Review: Admin Password and Keyboard Helper',
    intro: 'TuxTalk is a free voice dictation app for Linux that, per its maker, turns speech into text on your own computer and types it into the app you are using. This review reflects its website, GitHub README, release notes and privacy page read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'TuxTalk, free offline dictation for Linux, asks for your admin password on first run to set up a keyboard helper. x86-64 only, no Flatpak, MIT license.',
    twitterDescription: 'TuxTalk, free offline dictation for Linux, asks for your admin password on first run to set up a keyboard helper. x86-64 only, no Flatpak, MIT license.',
    audience: 'Linux users who want to know what TuxTalk installs and asks for, which languages and hardware it handles, what leaves the machine, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TuxTalk review',
    targetKeywords: [
      'tuxtalk review',
      'tuxtalk linux',
      'tuxtalk dictation',
      'tuxtalk.app',
      'tuxtalk offline speech to text',
      'tuxtalk admin password hotkey helper',
      'linux voice dictation parakeet whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk (version 0.29.0, released 22 December 2026) is a free, MIT-licensed voice dictation app for Linux that, per its maker, runs speech models on your own computer, and its first run asks for your admin password to set up a keyboard helper.** Everything below about how it behaves is the maker’s own statement; PromptQuorum did not test it.',
    quickAnswerTop: {
      en: {
        question: 'What does TuxTalk need before it can dictate?',
        answer: 'A 64-bit Linux PC, a working microphone and, on first run, your admin password once. Per the maker, that sets up a small system service that reads the keyboard so the hold-to-talk key works in every app, plus the permission to type into other apps.',
        bullets: [
          'Packages exist as an AppImage, a .deb and an .rpm for x86_64, plus a dnf repository and AUR packages.',
          'The default speech model is NVIDIA’s Parakeet for English and 24 other European languages; OpenAI’s Whisper covers 99 languages, per the maker.',
          'Per its privacy page, your voice and text are not sent anywhere; models and update checks are downloaded.',
          'There is no Flatpak yet, and the maker runs a poll for it.',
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
        label: 'Before You Install TuxTalk',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is TuxTalk?',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk is a free Linux app that, per its maker, turns speech into text on your own computer and types it into whatever app has focus.',
          },
          {
            type: 'plain-terms',
            text: 'You hold a key such as F8, talk, let go, and the text appears where your cursor is, according to the maker; it needs a one-time admin password at setup.',
          },
        ],
        items: [
          'Maintenance: version 0.29.0 was published on 22 December 2026, one of 26 version releases since 4 October, and the repository dates from August 2025; no stale-project warning applies.',
          'Install: AppImage, .deb or .rpm for 64-bit PCs, a dnf repository for Fedora and AUR packages for Arch; no Flatpak yet.',
          'Models: Parakeet by default, Whisper for other languages, an optional local AI model for corrections that is off until you turn it on.',
          'Maker: Ron Brand per the website; the privacy page gives no company address or country.',
          'Basis: website, README, release notes and privacy page, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked TuxTalk. Speed, accuracy and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install TuxTalk',
        content: '**TuxTalk asks for your admin password on first run and installs a keyboard-reading helper, so read what it does before you allow it.**',
        items: [
          'What to know first: per the [install page](https://tuxtalk.app/install.html), the first run asks for your admin password once to set up the hotkey helper, the only part that reads the keyboard, and the permission to type into other apps; without systemd it uses the input group instead and then needs a restart.',
          'Be careful: the [privacy page](https://tuxtalk.app/privacy.html) says the helper passes on F-keys, Esc, Pause, Scroll Lock, Right Ctrl, Right Alt and shortcuts held with Ctrl, Left Alt or Super, never the letters or numbers you type, with one exception when a keyboard option makes one of those keys your AltGr key.',
          'Limits: the packages are for 64-bit PCs (x86_64) only, there is no Flatpak yet, and Parakeet does not cover Chinese, Japanese, Korean or Arabic, which need Whisper, per the README.',
          'Known problem: one user-reported issue was open on 26 December 2026, a microphone “Error opening InputStream” on Arch with XFCE and version 0.29.0 ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          'Alternatives: [Handy](/power-local-llm/handy-review), [Whispering](/power-local-llm/whispering-review) or [Vocalinux](/power-local-llm/vocalinux-review).',
          'What this page adds: the setup permission, language limits and alternatives in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested TuxTalk.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'What Is TuxTalk?',
        content: [
          '**TuxTalk is a dictation app for Linux that, per its website, runs offline on your own computer with no account and no cloud.** You hold F8 to talk and release it to type, or tap F9 to start and stop for longer text, and a double tap on F9 goes hands-free. It also transcribes audio and video files, and its settings include a word list for names and part numbers.',
          'The code is on GitHub as [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) under the MIT license, and the site is [tuxtalk.app](https://tuxtalk.app). The about page names Ron Brand, who says he builds custom camper vans for a living and is not a programmer. The project describes voice control, voice editing and on-screen words as Labs features that stay off until you turn them on.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**TuxTalk is downloaded from GitHub Releases or installed from a repository, with the same app in every package.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Any Linux (x86-64)',
            'How to get it': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            Option: 'Ubuntu, Mint, Debian',
            'How to get it': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            Option: 'Fedora, RHEL, openSUSE',
            'How to get it': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), or a dnf repository on Fedora',
          },
          {
            Option: 'Arch',
            'How to get it': 'AUR package tuxtalk-appimage, or tuxtalk built from source',
          },
          {
            Option: 'Website',
            'How to get it': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            Option: 'Privacy page',
            'How to get it': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: 'Version reviewed: 0.29.0, published on 22 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The AppImage is about 133 MB and the .deb and .rpm about 146 MB per the release asset sizes; speech models are downloaded separately. TuxTalk is free; PromptQuorum did not download or run the packages.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The README lists a Linux desktop on Wayland or X11, a working microphone and an admin password at first run; the graphics card is optional.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Linux on Wayland or X11, with GNOME, KDE Plasma, COSMIC, Sway, Hyprland, Cinnamon and others named; 64-bit PCs only',
          },
          {
            Item: 'Permissions',
            'What the sources say': 'Admin password once at first run for the hotkey helper and typing permission',
          },
          {
            Item: 'Audio',
            'What the sources say': 'A working microphone',
          },
          {
            Item: 'Graphics card',
            'What the sources say': 'Optional: NVIDIA, AMD or Intel through Vulkan, or CUDA on NVIDIA for Whisper models',
          },
          {
            Item: 'Optional AI corrections',
            'What the sources say': 'About 3 GB of memory while on (about 1.5 GB with the smaller model chosen on computers with under 12 GB)',
          },
          {
            Item: 'Speed',
            'What the sources say': 'About 2 seconds per minute of speech on the processor and 0.2 seconds on an RTX 4070 Super, timed by the maker',
          },
        ],
        note: 'No minimum RAM or CPU is published for dictation itself, so speed on your computer is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or README; none has been tested.**',
        ],
        items: [
          '**Keys.** F8 to hold and talk, F9 to tap for long text with a hands-free double tap, and other keys you can pick in Preferences.',
          '**Models.** Parakeet by default for English and 24 other European languages, with Whisper from Tiny to Large-v3 for other languages; first run picks a setup for your computer.',
          '**Your Words and snippets.** A word list for names and part numbers, a “fix that word” command and text shortcuts.',
          '**Transcribe a File.** Audio and video files to text or subtitles, with subtitle timing that the maker says can be a second or two off.',
          '**Optional local AI.** A model of about 2.8 GB that fixes mid-sentence corrections such as “no wait”, off until you turn it on.',
          '**Labs.** Voice editing, voice control of apps and windows, click by voice and a mouse grid, off by default and described by the maker as not finished.',
          '**Voice commands in other languages.** German voice commands, with Spanish and French described as first attempts.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy page, the speech model runs on your computer and your audio and text are never sent anywhere; there is no account and nothing in the cloud.** Recent dictations are held in memory only and the log does not record what you say unless you switch that on.',
          'TuxTalk does go online to download models (Parakeet from its own GitHub releases, Whisper and the optional AI model from Hugging Face), the graphics engine, and once a day to ask GitHub for a newer version, which you can turn off. On Wayland it pastes through the clipboard by default, and Keystroke Typing (No Clipboard) avoids that. The website sets no cookies and uses no tracking, per the site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Linux desktop users** who want free offline dictation with a hold-to-talk key on Wayland or X11.',
          '**People who write many messages or notes** and want text typed into any app, with a word list for names.',
          '**Users with a graphics card or without one**, since the maker says Parakeet is fast on the processor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The timings are the maker’s own, taken on one computer, and PromptQuorum ran no dictation tests.',
          '**Privacy statements.** The offline and no-upload claims were not checked against the code or network traffic.',
          '**Hardware needs.** No minimum RAM or processor is published for dictation itself.',
          '**Maturity.** The project ships fast, with 26 version releases since 4 October, and one user-reported issue was open at the time of reading.',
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
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop app that pastes local Whisper or Parakeet transcripts through a shortcut on all three systems',
          },
          {
            App: '[Whispering](/power-local-llm/whispering-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Open-source dictation app that can use local models or cloud transcription services',
          },
          {
            App: '[Vocalinux](/power-local-llm/vocalinux-review)',
            Platforms: 'Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Linux dictation with several engines such as whisper.cpp, VOSK and Parakeet',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against TuxTalk.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does TuxTalk work without internet?',
            a: 'Per the privacy page, once the speech models are downloaded you can dictate with the internet unplugged. Models download on first use. PromptQuorum has not tested it offline.',
          },
          {
            q: 'Why does TuxTalk ask for my admin password?',
            a: 'The install page says the first run asks once to set up a hotkey helper, a small system service that reads the keyboard so hold-to-talk works in every app, and to allow typing into other apps.',
          },
          {
            q: 'Does TuxTalk need a graphics card?',
            a: 'No. The maker says Parakeet is fast on the processor, about 2 seconds per minute of speech on his computer, and a graphics card is optional.',
          },
          {
            q: 'Which languages does TuxTalk handle?',
            a: 'Per the README, Parakeet covers English and 24 other European languages, and Whisper covers 99 languages, including Chinese, Japanese, Korean and Arabic, which Parakeet does not.',
          },
          {
            q: 'What is the latest version of TuxTalk?',
            a: 'The latest release on GitHub is [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0), published on 22 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TuxTalk is a fast-moving, free Linux dictation app that, per its maker, runs speech models on your computer and types into any app with a hold-to-talk key. Against that, the first run needs your admin password for a keyboard-reading helper, the packages are x86-64 only, there is no Flatpak, no hardware minimum is published, and none of its privacy or speed claims was tested here. Read the privacy page first; then try it with a short dictation on a non-sensitive text.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[TuxTalk website](https://tuxtalk.app) — product summary and packages, checked 26 December 2026.',
          '[TuxTalk install page](https://tuxtalk.app/install.html) — packages, first-run permission and uninstall.',
          '[TuxTalk privacy page](https://tuxtalk.app/privacy.html) — data flow, downloads and the keyboard helper.',
          '[TuxTalk on GitHub](https://github.com/ronb1964/TuxTalk) — README, MIT license, release v0.29.0 and open issues.',
          '[TuxTalk about page](https://tuxtalk.app/about.html) — who makes it.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy Review](/power-local-llm/handy-review) — a free dictation app for Mac, Windows and Linux.',
          '[Whispering Review](/power-local-llm/whispering-review) — an open-source dictation app with local or cloud transcription.',
          '[Vocalinux Review](/power-local-llm/vocalinux-review) — a Linux dictation app with several local engines.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'TuxTalk Review: First Run Asks for Your Admin Password',
      description: 'TuxTalk review: free offline voice dictation for Linux. First-run admin password and keyboard helper, platforms, language limits and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/tuxtalk-review',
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
        audienceType: 'Linux users evaluating an offline voice dictation app',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'TuxTalk',
          url: 'https://tuxtalk.app',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Linux',
          softwareVersion: '0.29.0',
          license: 'https://opensource.org/licenses/MIT',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/tuxtalk-review',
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
          name: 'TuxTalk Review',
          item: 'https://www.promptquorum.com/power-local-llm/tuxtalk-review',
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
    title: 'TuxTalk-Rezension: Beim ersten Start fragt es nach dem Admin-Passwort',
    seoTitle: 'TuxTalk-Rezension: Admin-Passwort und Tastatur-Dienst',
    intro: 'TuxTalk ist eine kostenlose Spracheingabe für Linux, die laut Hersteller Sprache auf dem eigenen Rechner in Text umwandelt und in die gerade benutzte App tippt. Diese Rezension gibt Website, GitHub-README, Release-Notizen und Datenschutzseite wieder, gelesen am 26. Dezember 2026; PromptQuorum hat TuxTalk weder installiert noch ausgeführt.',
    metaDescription: 'TuxTalk, kostenloses Offline-Diktat für Linux, fragt beim ersten Start nach dem Admin-Passwort für einen Tastatur-Dienst. Nur x86-64, MIT-Lizenz.',
    twitterDescription: 'TuxTalk, kostenloses Offline-Diktat für Linux, fragt beim ersten Start nach dem Admin-Passwort für einen Tastatur-Dienst. Nur x86-64, MIT-Lizenz.',
    audience: 'Linux-Nutzer, die wissen möchten, was TuxTalk installiert und anfordert, welche Sprachen und Hardware es abdeckt, was den Rechner verlässt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TuxTalk Rezension',
    targetKeywords: [
      'tuxtalk rezension',
      'tuxtalk linux',
      'tuxtalk spracheingabe',
      'tuxtalk.app',
      'tuxtalk offline sprache zu text',
      'tuxtalk admin passwort tastatur dienst',
      'linux diktat parakeet whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk (Version 0.29.0, veröffentlicht am 22. Dezember 2026) ist eine kostenlose, MIT-lizenzierte Spracheingabe für Linux, die laut Hersteller Sprachmodelle auf dem eigenen Rechner ausführt; beim ersten Start fragt es nach Ihrem Admin-Passwort, um einen Tastatur-Dienst einzurichten.** Alles Folgende über das Verhalten ist die Aussage des Herstellers; PromptQuorum hat es nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was braucht TuxTalk, bevor es diktieren kann?',
        answer: 'Einen 64-Bit-Linux-PC, ein funktionierendes Mikrofon und beim ersten Start einmal Ihr Admin-Passwort. Laut Hersteller richtet das einen kleinen Systemdienst ein, der die Tastatur liest, damit die Halte-zum-Sprechen-Taste in jeder App funktioniert, sowie die Erlaubnis, in andere Apps zu tippen.',
        bullets: [
          'Pakete gibt es als AppImage, .deb und .rpm für x86_64, dazu ein dnf-Repository und AUR-Pakete.',
          'Standardmodell ist NVIDIAs Parakeet für Englisch und 24 weitere europäische Sprachen; OpenAIs Whisper deckt laut Hersteller 99 Sprachen ab.',
          'Laut Datenschutzseite werden Stimme und Text nirgendwohin gesendet; heruntergeladen werden Modelle und Update-Prüfungen.',
          'Ein Flatpak gibt es noch nicht; der Hersteller führt dazu eine Umfrage.',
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
        label: 'Vor der Installation von TuxTalk',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist TuxTalk?',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk ist eine kostenlose Linux-App, die laut Hersteller Sprache auf dem eigenen Rechner in Text umwandelt und in die App mit Fokus tippt.',
          },
          {
            type: 'plain-terms',
            text: 'Laut Hersteller halten Sie eine Taste wie F8, sprechen, lassen los, und der Text erscheint am Cursor; bei der Einrichtung ist einmal ein Admin-Passwort nötig.',
          },
        ],
        items: [
          'Pflege: Version 0.29.0 erschien am 22. Dezember 2026 als eine von 26 Versionen seit dem 4. Oktober, das Repository stammt vom August 2025; es gilt keine Warnung für verwaiste Projekte.',
          'Installation: AppImage, .deb oder .rpm für 64-Bit-PCs, ein dnf-Repository für Fedora und AUR-Pakete für Arch; noch kein Flatpak.',
          'Modelle: standardmäßig Parakeet, Whisper für andere Sprachen, ein optionales lokales KI-Modell für Korrekturen, das bis zum Einschalten aus bleibt.',
          'Hersteller: laut Website Ron Brand; die Datenschutzseite nennt weder Firmenadresse noch Land.',
          'Grundlage: Website, README, Release-Notizen und Datenschutzseite, gelesen am 26. Dezember 2026, ohne praktischen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat TuxTalk weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Genauigkeit und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von TuxTalk',
        content: '**TuxTalk fragt beim ersten Start nach Ihrem Admin-Passwort und installiert einen Dienst, der die Tastatur liest; prüfen Sie vorher, was er tut.**',
        items: [
          'Zuerst wissen: Laut [Installationsseite](https://tuxtalk.app/install.html) fragt der erste Start einmal nach dem Admin-Passwort, um den Hotkey-Dienst einzurichten, den einzigen Teil, der die Tastatur liest, und um das Tippen in andere Apps zu erlauben; ohne systemd nutzt es stattdessen die Gruppe input und braucht dann einen Neustart.',
          'Vorsicht: Die [Datenschutzseite](https://tuxtalk.app/privacy.html) sagt, der Dienst gebe F-Tasten, Esc, Pause, Rollen, Strg rechts, Alt rechts und Kürzel mit Strg, Alt links oder Super weiter, nie die getippten Buchstaben oder Ziffern; eine Ausnahme gilt, wenn eine Tastaturoption eine dieser Tasten zur AltGr-Taste macht.',
          'Grenzen: Die Pakete gibt es nur für 64-Bit-PCs (x86_64), noch kein Flatpak, und Parakeet deckt laut README kein Chinesisch, Japanisch, Koreanisch oder Arabisch ab; dafür braucht es Whisper.',
          'Bekanntes Problem: Am 26. Dezember 2026 war eine Nutzermeldung offen, ein Mikrofonfehler „Error opening InputStream“ unter Arch mit XFCE und Version 0.29.0 ([Issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          'Alternativen: [Handy](/de/power-local-llm/handy-review), [Whispering](/de/power-local-llm/whispering-review) oder [Vocalinux](/de/power-local-llm/vocalinux-review).',
          'Was diese Seite ergänzt: Einrichtungsberechtigung, Sprachgrenzen und Alternativen an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat TuxTalk weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'Was ist TuxTalk?',
        content: [
          '**TuxTalk ist eine Diktier-App für Linux, die laut Website offline auf dem eigenen Rechner läuft, ohne Konto und ohne Cloud.** Sie halten F8 zum Sprechen und lassen zum Tippen los, oder tippen F9 zum Starten und Stoppen längerer Texte; ein Doppeltipp auf F9 schaltet auf freihändig. Außerdem transkribiert die App Audio- und Videodateien, und die Einstellungen enthalten eine Wortliste für Namen und Teilenummern.',
          'Der Code liegt unter der MIT-Lizenz auf GitHub als [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk), die Website ist [tuxtalk.app](https://tuxtalk.app). Die Über-Seite nennt Ron Brand, der sagt, er baue beruflich Camper-Vans aus und sei kein Programmierer. Sprachsteuerung, Sprachbearbeitung und eingeblendete Wörter beschreibt das Projekt als Labs-Funktionen, die aus bleiben, bis Sie sie einschalten.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**TuxTalk lässt sich von GitHub Releases laden oder aus einem Repository installieren; in jedem Paket steckt dieselbe App.**',
        ],
        columns: [
          'Möglichkeit',
          'So erhalten Sie es',
        ],
        rows: [
          {
            'Möglichkeit': 'Beliebiges Linux (x86-64)',
            'So erhalten Sie es': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            'Möglichkeit': 'Ubuntu, Mint, Debian',
            'So erhalten Sie es': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            'Möglichkeit': 'Fedora, RHEL, openSUSE',
            'So erhalten Sie es': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm) oder ein dnf-Repository unter Fedora',
          },
          {
            'Möglichkeit': 'Arch',
            'So erhalten Sie es': 'AUR-Paket tuxtalk-appimage oder tuxtalk aus dem Quelltext',
          },
          {
            'Möglichkeit': 'Website',
            'So erhalten Sie es': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            'Möglichkeit': 'Datenschutzseite',
            'So erhalten Sie es': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            'Möglichkeit': 'Quellcode',
            'So erhalten Sie es': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: 'Geprüfte Version: 0.29.0, laut GitHub-Release-Seite am 22. Dezember 2026 veröffentlicht; das war zum Zeitpunkt der Prüfung das jüngste Upstream-Update. Das AppImage ist laut den Asset-Größen etwa 133 MB groß, .deb und .rpm etwa 146 MB; Sprachmodelle werden separat geladen. TuxTalk ist kostenlos; PromptQuorum hat die Pakete weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die README nennt einen Linux-Desktop mit Wayland oder X11, ein funktionierendes Mikrofon und beim ersten Start ein Admin-Passwort; die Grafikkarte ist optional.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'Linux unter Wayland oder X11, genannt werden unter anderem GNOME, KDE Plasma, COSMIC, Sway, Hyprland und Cinnamon; nur 64-Bit-PCs',
          },
          {
            Punkt: 'Berechtigungen',
            'Was die Quellen sagen': 'Einmal das Admin-Passwort beim ersten Start für den Hotkey-Dienst und die Tipp-Berechtigung',
          },
          {
            Punkt: 'Audio',
            'Was die Quellen sagen': 'Ein funktionierendes Mikrofon',
          },
          {
            Punkt: 'Grafikkarte',
            'Was die Quellen sagen': 'Optional: NVIDIA, AMD oder Intel über Vulkan, oder CUDA bei NVIDIA für Whisper-Modelle',
          },
          {
            Punkt: 'Optionale KI-Korrekturen',
            'Was die Quellen sagen': 'Etwa 3 GB Arbeitsspeicher im Betrieb (etwa 1,5 GB beim kleineren Modell, das auf Rechnern mit unter 12 GB gewählt wird)',
          },
          {
            Punkt: 'Tempo',
            'Was die Quellen sagen': 'Etwa 2 Sekunden pro Minute Sprache auf dem Prozessor und 0,2 Sekunden auf einer RTX 4070 Super, vom Hersteller gemessen',
          },
        ],
        note: 'Für das Diktat selbst sind weder Mindest-RAM noch Mindest-CPU veröffentlicht; das Tempo auf Ihrem Rechner ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website oder aus der README; nichts davon wurde getestet.**',
        ],
        items: [
          '**Tasten.** F8 halten zum Sprechen, F9 tippen für lange Texte mit freihändigem Doppeltipp, dazu andere Tasten, die Sie in den Einstellungen wählen.',
          '**Modelle.** Standardmäßig Parakeet für Englisch und 24 weitere europäische Sprachen, Whisper von Tiny bis Large-v3 für andere Sprachen; der erste Start wählt eine Konfiguration für Ihren Rechner.',
          '**Eigene Wörter und Textbausteine.** Eine Wortliste für Namen und Teilenummern, der Befehl „fix that word“ und Text-Kürzel.',
          '**Datei transkribieren.** Audio- und Videodateien zu Text oder Untertiteln; die Untertitel-Zeiten können laut Hersteller um ein bis zwei Sekunden abweichen.',
          '**Optionale lokale KI.** Ein Modell von etwa 2,8 GB, das Korrekturen mitten im Satz wie „no wait“ behebt und bis zum Einschalten aus bleibt.',
          '**Labs.** Sprachbearbeitung, Sprachsteuerung von Apps und Fenstern, Klicken per Sprache und ein Mausraster, standardmäßig aus und vom Hersteller als unfertig beschrieben.',
          '**Sprachbefehle in anderen Sprachen.** Deutsche Sprachbefehle, Spanisch und Französisch gelten als erste Versuche.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzseite läuft das Sprachmodell auf Ihrem Rechner, und Ihr Audio und Text werden nie irgendwohin gesendet; es gibt kein Konto und nichts in der Cloud.** Letzte Diktate liegen nur im Arbeitsspeicher, und das Protokoll hält nicht fest, was Sie sagen, solange Sie das nicht einschalten.',
          'TuxTalk geht dennoch ins Netz, um Modelle zu laden (Parakeet von den eigenen GitHub-Releases, Whisper und das optionale KI-Modell von Hugging Face), die Grafik-Engine, und einmal täglich, um bei GitHub nach einer neuen Version zu fragen; das lässt sich abschalten. Unter Wayland fügt es standardmäßig über die Zwischenablage ein; „Keystroke Typing (No Clipboard)“ vermeidet das. Die Website setzt laut eigenen Angaben keine Cookies und nutzt kein Tracking.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Linux-Desktop-Nutzer**, die ein kostenloses Offline-Diktat mit Halte-zum-Sprechen-Taste unter Wayland oder X11 möchten.',
          '**Menschen, die viele Nachrichten oder Notizen schreiben** und Text in jede App tippen lassen wollen, mit einer Wortliste für Namen.',
          '**Nutzer mit oder ohne Grafikkarte**, denn laut Hersteller ist Parakeet auch auf dem Prozessor schnell.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Die Zeiten stammen vom Hersteller und von einem einzigen Rechner; PromptQuorum hat keine Diktiertests durchgeführt.',
          '**Datenschutzangaben.** Die Aussagen zu Offline-Betrieb und fehlendem Upload wurden nicht am Code oder Netzwerkverkehr geprüft.',
          '**Hardware-Bedarf.** Für das Diktat selbst sind weder Mindest-RAM noch Mindest-Prozessor veröffentlicht.',
          '**Reife.** Das Projekt liefert schnell, mit 26 Versionen seit dem 4. Oktober, und zum Zeitpunkt des Lesens war eine Nutzermeldung offen.',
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
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Desktop-App, die lokale Whisper- oder Parakeet-Texte per Tastenkürzel auf allen drei Systemen einfügt',
          },
          {
            App: '[Whispering](/de/power-local-llm/whispering-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Open-Source-Diktier-App mit lokalen Modellen oder Cloud-Transkription',
          },
          {
            App: '[Vocalinux](/de/power-local-llm/vocalinux-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Linux-Diktat mit mehreren Engines wie whisper.cpp, VOSK und Parakeet',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen in der jeweiligen Listung. Keine App wurde gegen TuxTalk getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert TuxTalk ohne Internet?',
            a: 'Laut Datenschutzseite können Sie diktieren, sobald die Sprachmodelle geladen sind, auch bei gezogenem Netzwerkkabel. Die Modelle werden bei der ersten Nutzung heruntergeladen. PromptQuorum hat es nicht offline getestet.',
          },
          {
            q: 'Warum fragt TuxTalk nach meinem Admin-Passwort?',
            a: 'Die Installationsseite sagt, der erste Start frage einmal, um einen Hotkey-Dienst einzurichten, einen kleinen Systemdienst, der die Tastatur liest, damit Halten-zum-Sprechen in jeder App klappt, und um das Tippen in andere Apps zu erlauben.',
          },
          {
            q: 'Braucht TuxTalk eine Grafikkarte?',
            a: 'Nein. Der Hersteller sagt, Parakeet sei auf dem Prozessor schnell, auf seinem Rechner etwa 2 Sekunden pro Minute Sprache, und eine Grafikkarte sei optional.',
          },
          {
            q: 'Welche Sprachen beherrscht TuxTalk?',
            a: 'Laut README deckt Parakeet Englisch und 24 weitere europäische Sprachen ab, und Whisper 99 Sprachen, darunter Chinesisch, Japanisch, Koreanisch und Arabisch, die Parakeet nicht abdeckt.',
          },
          {
            q: 'Was ist die aktuelle Version von TuxTalk?',
            a: 'Das neueste Release auf GitHub ist [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0), veröffentlicht am 22. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'TuxTalk ist eine schnell weiterentwickelte, kostenlose Linux-Diktier-App, die laut Hersteller Sprachmodelle auf Ihrem Rechner ausführt und mit einer Halte-zum-Sprechen-Taste in jede App tippt. Dagegen verlangt der erste Start Ihr Admin-Passwort für einen Tastatur-Dienst, die Pakete gibt es nur für x86-64, es fehlt ein Flatpak, keine Hardware-Mindestwerte sind veröffentlicht, und keine Angabe zu Datenschutz oder Tempo wurde hier getestet. Lesen Sie zuerst die Datenschutzseite; probieren Sie es dann mit einem kurzen Diktat an einem unkritischen Text.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[TuxTalk-Website](https://tuxtalk.app) — Produktüberblick und Pakete, geprüft am 26. Dezember 2026.',
          '[TuxTalk-Installationsseite](https://tuxtalk.app/install.html) — Pakete, Berechtigung beim ersten Start und Deinstallation.',
          '[TuxTalk-Datenschutzseite](https://tuxtalk.app/privacy.html) — Datenfluss, Downloads und Tastatur-Dienst.',
          '[TuxTalk auf GitHub](https://github.com/ronb1964/TuxTalk) — README, MIT-Lizenz, Release v0.29.0 und offene Issues.',
          '[TuxTalk-Über-Seite](https://tuxtalk.app/about.html) — wer es entwickelt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Handy-Rezension](/de/power-local-llm/handy-review) — eine kostenlose Diktier-App für Mac, Windows und Linux.',
          '[Whispering-Rezension](/de/power-local-llm/whispering-review) — eine Open-Source-Diktier-App mit lokaler oder Cloud-Transkription.',
          '[Vocalinux-Rezension](/de/power-local-llm/vocalinux-review) — eine Linux-Diktier-App mit mehreren lokalen Engines.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Reseña de TuxTalk: la primera vez pide tu contraseña de administrador',
    seoTitle: 'Reseña de TuxTalk: contraseña de administrador y teclado',
    intro: 'TuxTalk es una app gratuita de dictado por voz para Linux que, según su creador, convierte la voz en texto en tu propio equipo y lo escribe en la app que usas. Esta reseña recoge su web, el README de GitHub, las notas de versión y la página de privacidad, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'TuxTalk, dictado gratuito sin conexión para Linux, pide la contraseña de administrador al iniciar para un servicio de teclado. Solo x86-64, licencia MIT.',
    twitterDescription: 'TuxTalk, dictado gratuito sin conexión para Linux, pide la contraseña de administrador al iniciar para un servicio de teclado. Solo x86-64, licencia MIT.',
    audience: 'Usuarios de Linux que quieren saber qué instala y qué pide TuxTalk, qué idiomas y hardware admite, qué sale del equipo y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de TuxTalk',
    targetKeywords: [
      'reseña tuxtalk',
      'tuxtalk linux',
      'tuxtalk dictado por voz',
      'tuxtalk.app',
      'tuxtalk voz a texto sin conexión',
      'tuxtalk contraseña administrador teclado',
      'dictado linux parakeet whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk (versión 0.29.0, publicada el 22 de diciembre de 2026) es una app gratuita de dictado por voz para Linux con licencia MIT que, según el creador, ejecuta los modelos de voz en tu propio equipo, y en el primer arranque pide tu contraseña de administrador para instalar un servicio de teclado.** Todo lo que se describe sobre su comportamiento es afirmación del creador; PromptQuorum no lo probó.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesita TuxTalk antes de poder dictar?',
        answer: 'Un PC Linux de 64 bits, un micrófono que funcione y, en el primer arranque, tu contraseña de administrador una vez. Según el creador, eso instala un pequeño servicio del sistema que lee el teclado para que la tecla de mantener para hablar funcione en cualquier app, además del permiso para escribir en otras apps.',
        bullets: [
          'Hay paquetes AppImage, .deb y .rpm para x86_64, además de un repositorio dnf y paquetes AUR.',
          'El modelo por defecto es Parakeet de NVIDIA para inglés y otros 24 idiomas europeos; Whisper de OpenAI cubre 99 idiomas, según el creador.',
          'Según su página de privacidad, tu voz y tu texto no se envían a ningún sitio; se descargan modelos y comprobaciones de actualización.',
          'Aún no hay Flatpak, y el creador hace una encuesta al respecto.',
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
        label: 'Antes de instalar TuxTalk',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es TuxTalk?',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk es una app gratuita para Linux que, según el creador, convierte la voz en texto en tu propio equipo y lo escribe en la app que tiene el foco.',
          },
          {
            type: 'plain-terms',
            text: 'Según el creador, mantienes una tecla como F8, hablas, la sueltas y el texto aparece donde está el cursor; la instalación necesita una vez la contraseña de administrador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.29.0 se publicó el 22 de diciembre de 2026, una de 26 versiones desde el 4 de octubre, y el repositorio data de agosto de 2025; no se aplica aviso de proyecto abandonado.',
          'Instalación: AppImage, .deb o .rpm para PC de 64 bits, un repositorio dnf para Fedora y paquetes AUR para Arch; todavía sin Flatpak.',
          'Modelos: Parakeet por defecto, Whisper para otros idiomas y un modelo de IA local opcional para correcciones que está desactivado hasta que lo actives.',
          'Creador: Ron Brand según la web; la página de privacidad no da dirección de empresa ni país.',
          'Base: web, README, notas de versión y página de privacidad, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido TuxTalk. Las afirmaciones sobre velocidad, precisión y privacidad son del propio creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar TuxTalk',
        content: '**TuxTalk pide tu contraseña de administrador en el primer arranque e instala un servicio que lee el teclado; revisa qué hace antes de permitirlo.**',
        items: [
          'Lo primero que debes saber: según la [página de instalación](https://tuxtalk.app/install.html), el primer arranque pide una vez la contraseña de administrador para instalar el servicio de atajos, la única parte que lee el teclado, y el permiso para escribir en otras apps; sin systemd usa en su lugar el grupo input y entonces hay que reiniciar.',
          'Ojo: la [página de privacidad](https://tuxtalk.app/privacy.html) dice que el servicio pasa las teclas F, Esc, Pausa, Bloq Despl, Ctrl derecho, Alt derecho y los atajos con Ctrl, Alt izquierdo o Super, nunca las letras o números que escribes, con una excepción cuando una opción de teclado convierte una de esas teclas en tu tecla AltGr.',
          'Límites: los paquetes son solo para PC de 64 bits (x86_64), todavía no hay Flatpak y, según el README, Parakeet no cubre chino, japonés, coreano ni árabe, que requieren Whisper.',
          'Problema conocido: el 26 de diciembre de 2026 había una incidencia abierta de un usuario, un error de micrófono «Error opening InputStream» en Arch con XFCE y la versión 0.29.0 ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          'Alternativas: [Handy](/es/power-local-llm/handy-review), [Whispering](/es/power-local-llm/whispering-review) o [Vocalinux](/es/power-local-llm/vocalinux-review).',
          'Qué aporta esta página: el permiso de instalación, los límites de idioma y las alternativas en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado TuxTalk.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: '¿Qué es TuxTalk?',
        content: [
          '**TuxTalk es una app de dictado para Linux que, según su web, funciona sin conexión en tu propio equipo, sin cuenta y sin nube.** Mantienes F8 para hablar y lo sueltas para escribir, o pulsas F9 para empezar y parar textos largos; una doble pulsación de F9 activa el modo manos libres. También transcribe archivos de audio y vídeo, y sus ajustes incluyen una lista de palabras para nombres y números de pieza.',
          'El código está en GitHub como [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) con licencia MIT, y la web es [tuxtalk.app](https://tuxtalk.app). La página «Acerca de» nombra a Ron Brand, que dice que construye furgonetas camper para ganarse la vida y que no es programador. El proyecto describe el control por voz, la edición por voz y las palabras en pantalla como funciones de Labs que siguen desactivadas hasta que las actives.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**TuxTalk se descarga de GitHub Releases o se instala desde un repositorio; todos los paquetes llevan la misma app.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Cualquier Linux (x86-64)',
            'Cómo conseguirla': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            'Opción': 'Ubuntu, Mint, Debian',
            'Cómo conseguirla': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            'Opción': 'Fedora, RHEL, openSUSE',
            'Cómo conseguirla': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), o un repositorio dnf en Fedora',
          },
          {
            'Opción': 'Arch',
            'Cómo conseguirla': 'Paquete AUR tuxtalk-appimage, o tuxtalk compilado desde el código fuente',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            'Opción': 'Página de privacidad',
            'Cómo conseguirla': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: 'Versión revisada: 0.29.0, publicada el 22 de diciembre de 2026 según la página de la versión en GitHub, que era la última actualización upstream al comprobarlo. El AppImage pesa unos 133 MB y el .deb y el .rpm unos 146 MB según los tamaños de los archivos; los modelos de voz se descargan aparte. TuxTalk es gratuito; PromptQuorum no descargó ni ejecutó los paquetes.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**El README indica un escritorio Linux con Wayland o X11, un micrófono que funcione y la contraseña de administrador en el primer arranque; la tarjeta gráfica es opcional.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'Linux con Wayland o X11; se citan GNOME, KDE Plasma, COSMIC, Sway, Hyprland y Cinnamon, entre otros; solo PC de 64 bits',
          },
          {
            Elemento: 'Permisos',
            'Qué dicen las fuentes': 'Contraseña de administrador una vez en el primer arranque para el servicio de atajos y el permiso de escritura',
          },
          {
            Elemento: 'Audio',
            'Qué dicen las fuentes': 'Un micrófono que funcione',
          },
          {
            Elemento: 'Tarjeta gráfica',
            'Qué dicen las fuentes': 'Opcional: NVIDIA, AMD o Intel mediante Vulkan, o CUDA en NVIDIA para los modelos Whisper',
          },
          {
            Elemento: 'Correcciones con IA opcionales',
            'Qué dicen las fuentes': 'Unos 3 GB de memoria mientras están activas (unos 1,5 GB con el modelo menor que se elige en equipos con menos de 12 GB)',
          },
          {
            Elemento: 'Velocidad',
            'Qué dicen las fuentes': 'Unos 2 segundos por minuto de voz en el procesador y 0,2 segundos en una RTX 4070 Super, medidos por el creador',
          },
        ],
        note: 'No se publica un mínimo de RAM ni de procesador para el dictado en sí, así que se desconoce la velocidad en tu equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue procede de la web o del README; nada se ha probado.**',
        ],
        items: [
          '**Teclas.** F8 mantenida para hablar, F9 pulsada para textos largos con doble pulsación en manos libres, y otras teclas que eliges en Preferencias.',
          '**Modelos.** Parakeet por defecto para inglés y otros 24 idiomas europeos, con Whisper de Tiny a Large-v3 para otros idiomas; el primer arranque elige una configuración para tu equipo.',
          '**Tus palabras y fragmentos.** Una lista de palabras para nombres y números de pieza, el comando «fix that word» y atajos de texto.',
          '**Transcribir un archivo.** Archivos de audio y vídeo a texto o subtítulos; el creador dice que la sincronización de los subtítulos puede desviarse uno o dos segundos.',
          '**IA local opcional.** Un modelo de unos 2,8 GB que corrige cambios de idea a mitad de frase como «no wait», desactivado hasta que lo actives.',
          '**Labs.** Edición por voz, control de apps y ventanas por voz, clic por voz y una cuadrícula de ratón, desactivados por defecto y descritos por el creador como no terminados.',
          '**Comandos de voz en otros idiomas.** Comandos de voz en alemán, mientras que el español y el francés se describen como primeros intentos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la página de privacidad, el modelo de voz se ejecuta en tu equipo y tu audio y tu texto no se envían a ningún sitio; no hay cuenta ni nada en la nube.** Los últimos dictados solo se guardan en memoria y el registro no anota lo que dices salvo que lo actives.',
          'TuxTalk sí se conecta a internet para descargar modelos (Parakeet desde sus propias versiones de GitHub, Whisper y el modelo de IA opcional desde Hugging Face), el motor gráfico y, una vez al día, para preguntar a GitHub si hay una versión nueva, algo que se puede desactivar. En Wayland pega por defecto a través del portapapeles; «Keystroke Typing (No Clipboard)» lo evita. Según el propio sitio, la web no usa cookies ni rastreo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de escritorio Linux** que quieren dictado gratuito sin conexión con una tecla de mantener para hablar en Wayland o X11.',
          '**Personas que escriben muchos mensajes o notas** y quieren que el texto se escriba en cualquier app, con una lista de palabras para nombres.',
          '**Usuarios con o sin tarjeta gráfica**, ya que según el creador Parakeet es rápido también en el procesador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Los tiempos son del creador y de un solo equipo; PromptQuorum no hizo pruebas de dictado.',
          '**Declaraciones de privacidad.** Las afirmaciones de funcionamiento sin conexión y sin subida no se comprobaron en el código ni en el tráfico de red.',
          '**Necesidades de hardware.** No se publica un mínimo de RAM ni de procesador para el dictado en sí.',
          '**Madurez.** El proyecto publica rápido, con 26 versiones desde el 4 de octubre, y había una incidencia de un usuario abierta en el momento de la lectura.',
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
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio que pega transcripciones locales de Whisper o Parakeet con un atajo en los tres sistemas',
          },
          {
            App: '[Whispering](/es/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'App de dictado de código abierto con modelos locales o transcripción en la nube',
          },
          {
            App: '[Vocalinux](/es/power-local-llm/vocalinux-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Dictado para Linux con varios motores como whisper.cpp, VOSK y Parakeet',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a TuxTalk.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona TuxTalk sin internet?',
            a: 'Según la página de privacidad, una vez descargados los modelos de voz puedes dictar con internet desconectado. Los modelos se descargan en el primer uso. PromptQuorum no lo probó sin conexión.',
          },
          {
            q: '¿Por qué TuxTalk pide mi contraseña de administrador?',
            a: 'La página de instalación dice que el primer arranque la pide una vez para instalar un servicio de atajos, un pequeño servicio del sistema que lee el teclado para que mantener para hablar funcione en cualquier app, y para permitir escribir en otras apps.',
          },
          {
            q: '¿Necesita TuxTalk una tarjeta gráfica?',
            a: 'No. El creador dice que Parakeet es rápido en el procesador, unos 2 segundos por minuto de voz en su equipo, y que la tarjeta gráfica es opcional.',
          },
          {
            q: '¿Qué idiomas admite TuxTalk?',
            a: 'Según el README, Parakeet cubre inglés y otros 24 idiomas europeos, y Whisper cubre 99 idiomas, entre ellos chino, japonés, coreano y árabe, que Parakeet no cubre.',
          },
          {
            q: '¿Cuál es la última versión de TuxTalk?',
            a: 'La última versión en GitHub es la [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0), publicada el 22 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'TuxTalk es una app de dictado gratuita para Linux que evoluciona rápido y que, según su creador, ejecuta los modelos de voz en tu equipo y escribe en cualquier app con una tecla de mantener para hablar. En contra, el primer arranque pide tu contraseña de administrador para un servicio que lee el teclado, los paquetes son solo x86-64, no hay Flatpak, no se publican requisitos mínimos de hardware y aquí no se probó ninguna de sus afirmaciones de privacidad o velocidad. Lee primero la página de privacidad; luego prueba con un dictado corto sobre un texto sin datos sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de TuxTalk](https://tuxtalk.app) — resumen del producto y paquetes, consultado el 26 de diciembre de 2026.',
          '[Página de instalación de TuxTalk](https://tuxtalk.app/install.html) — paquetes, permiso del primer arranque y desinstalación.',
          '[Página de privacidad de TuxTalk](https://tuxtalk.app/privacy.html) — flujo de datos, descargas y servicio de teclado.',
          '[TuxTalk en GitHub](https://github.com/ronb1964/TuxTalk) — README, licencia MIT, versión v0.29.0 e incidencias abiertas.',
          '[Página «Acerca de» de TuxTalk](https://tuxtalk.app/about.html) — quién lo desarrolla.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Handy](/es/power-local-llm/handy-review): una app gratuita de dictado para Mac, Windows y Linux.',
          '[Reseña de Whispering](/es/power-local-llm/whispering-review): una app de dictado de código abierto con transcripción local o en la nube.',
          '[Reseña de Vocalinux](/es/power-local-llm/vocalinux-review): una app de dictado para Linux con varios motores locales.',
          '[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'Avis sur TuxTalk : le premier lancement demande votre mot de passe administrateur',
    seoTitle: 'Avis TuxTalk : mot de passe admin et service clavier',
    intro: 'TuxTalk est une application gratuite de dictée vocale pour Linux qui, selon son auteur, transforme la voix en texte sur votre propre ordinateur et le saisit dans l’application que vous utilisez. Cet avis reprend son site, le README GitHub, les notes de version et la page de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'TuxTalk, dictée gratuite hors ligne pour Linux, demande le mot de passe administrateur au premier lancement. x86-64 seulement, sans Flatpak, licence MIT.',
    twitterDescription: 'TuxTalk, dictée gratuite hors ligne pour Linux, demande le mot de passe administrateur au premier lancement. x86-64 seulement, sans Flatpak, licence MIT.',
    audience: 'Utilisateurs de Linux qui veulent savoir ce que TuxTalk installe et demande, quelles langues et quel matériel il gère, ce qui quitte l’ordinateur et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis TuxTalk',
    targetKeywords: [
      'avis tuxtalk',
      'tuxtalk linux',
      'tuxtalk dictée vocale',
      'tuxtalk.app',
      'tuxtalk reconnaissance vocale hors ligne',
      'tuxtalk mot de passe administrateur service clavier',
      'dictée linux parakeet whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk (version 0.29.0, publiée le 22 décembre 2026) est une application gratuite de dictée vocale pour Linux, sous licence MIT, qui, selon son auteur, exécute les modèles vocaux sur votre propre ordinateur ; au premier lancement, elle demande votre mot de passe administrateur pour installer un service clavier.** Tout ce qui est décrit sur son comportement est l’affirmation de l’auteur ; PromptQuorum ne l’a pas testée.',
    quickAnswerTop: {
      fr: {
        question: 'De quoi TuxTalk a-t-il besoin avant de pouvoir dicter ?',
        answer: 'D’un PC Linux 64 bits, d’un micro qui fonctionne et, au premier lancement, de votre mot de passe administrateur une fois. Selon l’auteur, cela met en place un petit service système qui lit le clavier pour que la touche « maintenir pour parler » fonctionne dans toutes les applications, ainsi que l’autorisation de saisir dans d’autres applications.',
        bullets: [
          'Des paquets existent en AppImage, .deb et .rpm pour x86_64, plus un dépôt dnf et des paquets AUR.',
          'Le modèle par défaut est Parakeet de NVIDIA pour l’anglais et 24 autres langues européennes ; Whisper d’OpenAI couvre 99 langues, selon l’auteur.',
          'Selon sa page de confidentialité, votre voix et votre texte ne sont envoyés nulle part ; les modèles et les vérifications de mise à jour sont téléchargés.',
          'Il n’y a pas encore de Flatpak, et l’auteur mène un sondage à ce sujet.',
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
        label: 'Avant d’installer TuxTalk',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que TuxTalk ?',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk est une application Linux gratuite qui, selon son auteur, transforme la voix en texte sur votre propre ordinateur et le saisit dans l’application active.',
          },
          {
            type: 'plain-terms',
            text: 'Selon l’auteur, vous maintenez une touche comme F8, vous parlez, vous relâchez, et le texte apparaît au curseur ; l’installation demande une fois un mot de passe administrateur.',
          },
        ],
        items: [
          'Maintenance : la version 0.29.0 a été publiée le 22 décembre 2026, l’une des 26 versions depuis le 4 octobre, et le dépôt date d’août 2025 ; aucun avertissement de projet abandonné ne s’applique.',
          'Installation : AppImage, .deb ou .rpm pour PC 64 bits, un dépôt dnf pour Fedora et des paquets AUR pour Arch ; pas encore de Flatpak.',
          'Modèles : Parakeet par défaut, Whisper pour les autres langues, un modèle d’IA locale facultatif pour les corrections, désactivé tant que vous ne l’activez pas.',
          'Auteur : Ron Brand selon le site ; la page de confidentialité ne donne ni adresse d’entreprise ni pays.',
          'Base : site, README, notes de version et page de confidentialité, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré TuxTalk. Les affirmations sur la vitesse, la précision et la confidentialité sont celles de l’auteur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer TuxTalk',
        content: '**TuxTalk demande votre mot de passe administrateur au premier lancement et installe un service qui lit le clavier ; vérifiez ce qu’il fait avant de l’autoriser.**',
        items: [
          'À savoir d’abord : selon la [page d’installation](https://tuxtalk.app/install.html), le premier lancement demande une fois le mot de passe administrateur pour mettre en place le service de raccourcis, la seule partie qui lit le clavier, et l’autorisation de saisir dans d’autres applications ; sans systemd, il utilise à la place le groupe input et un redémarrage est alors nécessaire.',
          'Prudence : la [page de confidentialité](https://tuxtalk.app/privacy.html) indique que le service transmet les touches F, Échap, Pause, Arrêt défil, Ctrl droite, Alt droite et les raccourcis avec Ctrl, Alt gauche ou Super, jamais les lettres ou chiffres que vous tapez, avec une exception lorsqu’une option de clavier fait d’une de ces touches votre touche AltGr.',
          'Limites : les paquets n’existent que pour PC 64 bits (x86_64), il n’y a pas encore de Flatpak et, selon le README, Parakeet ne couvre ni le chinois, ni le japonais, ni le coréen, ni l’arabe, qui exigent Whisper.',
          'Problème connu : le 26 décembre 2026, un signalement d’utilisateur était ouvert, une erreur de micro « Error opening InputStream » sous Arch avec XFCE et la version 0.29.0 ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review), [Whispering](/fr/power-local-llm/whispering-review) ou [Vocalinux](/fr/power-local-llm/vocalinux-review).',
          'Ce qu’apporte cette page : l’autorisation d’installation, les limites de langues et les alternatives au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé TuxTalk.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'Qu’est-ce que TuxTalk ?',
        content: [
          '**TuxTalk est une application de dictée pour Linux qui, selon son site, fonctionne hors ligne sur votre propre ordinateur, sans compte et sans cloud.** Vous maintenez F8 pour parler et relâchez pour saisir, ou vous appuyez sur F9 pour démarrer et arrêter les textes longs ; un double appui sur F9 passe en mains libres. Elle transcrit aussi des fichiers audio et vidéo, et ses réglages comprennent une liste de mots pour les noms et les références de pièces.',
          'Le code est sur GitHub sous le nom [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) avec la licence MIT, et le site est [tuxtalk.app](https://tuxtalk.app). La page « À propos » nomme Ron Brand, qui dit aménager des vans pour vivre et n’être pas programmeur. Le projet décrit la commande vocale, l’édition vocale et l’affichage des mots à l’écran comme des fonctions Labs qui restent désactivées tant que vous ne les activez pas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**TuxTalk se télécharge depuis GitHub Releases ou s’installe depuis un dépôt ; chaque paquet contient la même application.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Tout Linux (x86-64)',
            'Comment l’obtenir': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            Option: 'Ubuntu, Mint, Debian',
            'Comment l’obtenir': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            Option: 'Fedora, RHEL, openSUSE',
            'Comment l’obtenir': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), ou un dépôt dnf sous Fedora',
          },
          {
            Option: 'Arch',
            'Comment l’obtenir': 'Paquet AUR tuxtalk-appimage, ou tuxtalk compilé depuis les sources',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            Option: 'Page de confidentialité',
            'Comment l’obtenir': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: 'Version examinée : 0.29.0, publiée le 22 décembre 2026 selon la page de version GitHub, qui était la dernière mise à jour amont au moment de la vérification. L’AppImage pèse environ 133 Mo et les .deb et .rpm environ 146 Mo d’après la taille des fichiers ; les modèles vocaux se téléchargent à part. TuxTalk est gratuit ; PromptQuorum n’a ni téléchargé ni exécuté les paquets.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Le README indique un bureau Linux sous Wayland ou X11, un micro qui fonctionne et le mot de passe administrateur au premier lancement ; la carte graphique est facultative.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Linux sous Wayland ou X11, avec notamment GNOME, KDE Plasma, COSMIC, Sway, Hyprland et Cinnamon cités ; PC 64 bits uniquement',
          },
          {
            'Élément': 'Autorisations',
            'Ce que disent les sources': 'Mot de passe administrateur une fois au premier lancement pour le service de raccourcis et l’autorisation de saisie',
          },
          {
            'Élément': 'Audio',
            'Ce que disent les sources': 'Un micro qui fonctionne',
          },
          {
            'Élément': 'Carte graphique',
            'Ce que disent les sources': 'Facultative : NVIDIA, AMD ou Intel via Vulkan, ou CUDA sur NVIDIA pour les modèles Whisper',
          },
          {
            'Élément': 'Corrections par IA facultatives',
            'Ce que disent les sources': 'Environ 3 Go de mémoire lorsqu’elles sont actives (environ 1,5 Go avec le modèle plus petit choisi sur les ordinateurs de moins de 12 Go)',
          },
          {
            'Élément': 'Vitesse',
            'Ce que disent les sources': 'Environ 2 secondes par minute de parole sur le processeur et 0,2 seconde sur une RTX 4070 Super, mesurées par l’auteur',
          },
        ],
        note: 'Aucune configuration minimale de RAM ou de processeur n’est publiée pour la dictée elle-même ; la vitesse sur votre ordinateur est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site ou du README ; rien n’a été testé.**',
        ],
        items: [
          '**Touches.** F8 maintenue pour parler, F9 en appui pour les textes longs avec double appui en mains libres, et d’autres touches à choisir dans les Préférences.',
          '**Modèles.** Parakeet par défaut pour l’anglais et 24 autres langues européennes, avec Whisper de Tiny à Large-v3 pour les autres langues ; le premier lancement choisit une configuration pour votre ordinateur.',
          '**Vos mots et extraits.** Une liste de mots pour les noms et références de pièces, la commande « fix that word » et des raccourcis de texte.',
          '**Transcrire un fichier.** Fichiers audio et vidéo vers du texte ou des sous-titres ; selon l’auteur, le minutage des sous-titres peut être décalé d’une à deux secondes.',
          '**IA locale facultative.** Un modèle d’environ 2,8 Go qui corrige les changements d’avis en pleine phrase comme « no wait », désactivé tant que vous ne l’activez pas.',
          '**Labs.** Édition vocale, commande vocale des applications et fenêtres, clic à la voix et grille de souris, désactivés par défaut et décrits par l’auteur comme inachevés.',
          '**Commandes vocales dans d’autres langues.** Commandes vocales en allemand, l’espagnol et le français étant décrits comme de premiers essais.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la page de confidentialité, le modèle vocal s’exécute sur votre ordinateur et votre audio et votre texte ne sont envoyés nulle part ; il n’y a ni compte ni cloud.** Les dernières dictées ne sont conservées qu’en mémoire et le journal n’enregistre pas ce que vous dites tant que vous ne l’activez pas.',
          'TuxTalk se connecte toutefois à internet pour télécharger des modèles (Parakeet depuis ses propres versions GitHub, Whisper et le modèle d’IA facultatif depuis Hugging Face), le moteur graphique et, une fois par jour, pour demander à GitHub s’il existe une version plus récente, ce qui peut être désactivé. Sous Wayland, il colle par défaut via le presse-papiers ; « Keystroke Typing (No Clipboard) » l’évite. Selon le site lui-même, il n’utilise ni cookies ni suivi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’auteur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en détail ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Utilisateurs d’un bureau Linux** qui veulent une dictée gratuite hors ligne avec une touche à maintenir pour parler sous Wayland ou X11.',
          '**Personnes qui écrivent beaucoup de messages ou de notes** et veulent que le texte soit saisi dans n’importe quelle application, avec une liste de mots pour les noms.',
          '**Utilisateurs avec ou sans carte graphique**, puisque, selon l’auteur, Parakeet est rapide aussi sur le processeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Les temps viennent de l’auteur et d’un seul ordinateur ; PromptQuorum n’a fait aucun test de dictée.',
          '**Déclarations de confidentialité.** Les affirmations de fonctionnement hors ligne et d’absence d’envoi n’ont pas été vérifiées dans le code ni dans le trafic réseau.',
          '**Besoins matériels.** Aucune configuration minimale de RAM ou de processeur n’est publiée pour la dictée elle-même.',
          '**Maturité.** Le projet publie vite, avec 26 versions depuis le 4 octobre, et un signalement d’utilisateur était ouvert au moment de la lecture.',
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
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Application de bureau qui colle des transcriptions locales Whisper ou Parakeet via un raccourci sur les trois systèmes',
          },
          {
            Application: '[Whispering](/fr/power-local-llm/whispering-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Application de dictée open source avec modèles locaux ou transcription dans le cloud',
          },
          {
            Application: '[Vocalinux](/fr/power-local-llm/vocalinux-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Dictée pour Linux avec plusieurs moteurs comme whisper.cpp, VOSK et Parakeet',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; confirmez le prix, la licence et les plateformes actuels sur la fiche de chaque application. Aucune n’a été testée face à TuxTalk.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'TuxTalk fonctionne-t-il sans internet ?',
            a: 'Selon la page de confidentialité, une fois les modèles vocaux téléchargés, vous pouvez dicter avec internet débranché. Les modèles se téléchargent à la première utilisation. PromptQuorum ne l’a pas testé hors ligne.',
          },
          {
            q: 'Pourquoi TuxTalk demande-t-il mon mot de passe administrateur ?',
            a: 'La page d’installation explique que le premier lancement le demande une fois pour mettre en place un service de raccourcis, un petit service système qui lit le clavier afin que « maintenir pour parler » fonctionne dans toutes les applications, et pour autoriser la saisie dans d’autres applications.',
          },
          {
            q: 'TuxTalk a-t-il besoin d’une carte graphique ?',
            a: 'Non. L’auteur dit que Parakeet est rapide sur le processeur, environ 2 secondes par minute de parole sur son ordinateur, et que la carte graphique est facultative.',
          },
          {
            q: 'Quelles langues TuxTalk gère-t-il ?',
            a: 'Selon le README, Parakeet couvre l’anglais et 24 autres langues européennes, et Whisper couvre 99 langues, dont le chinois, le japonais, le coréen et l’arabe, que Parakeet ne couvre pas.',
          },
          {
            q: 'Quelle est la dernière version de TuxTalk ?',
            a: 'La dernière version sur GitHub est la [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0), publiée le 22 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TuxTalk est une application de dictée gratuite pour Linux, en évolution rapide, qui, selon son auteur, exécute les modèles vocaux sur votre ordinateur et saisit dans n’importe quelle application avec une touche à maintenir pour parler. En contrepartie, le premier lancement demande votre mot de passe administrateur pour un service qui lit le clavier, les paquets n’existent que pour x86-64, il n’y a pas de Flatpak, aucun minimum matériel n’est publié et aucune de ses affirmations de confidentialité ou de vitesse n’a été testée ici. Lisez d’abord la page de confidentialité ; essayez ensuite une courte dictée sur un texte sans données sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de TuxTalk](https://tuxtalk.app) — présentation du produit et paquets, consulté le 26 décembre 2026.',
          '[Page d’installation de TuxTalk](https://tuxtalk.app/install.html) — paquets, autorisation du premier lancement et désinstallation.',
          '[Page de confidentialité de TuxTalk](https://tuxtalk.app/privacy.html) — flux de données, téléchargements et service clavier.',
          '[TuxTalk sur GitHub](https://github.com/ronb1964/TuxTalk) — README, licence MIT, version v0.29.0 et signalements ouverts.',
          '[Page « À propos » de TuxTalk](https://tuxtalk.app/about.html) — qui le développe.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Handy](/fr/power-local-llm/handy-review) — une application de dictée gratuite pour Mac, Windows et Linux.',
          '[Avis sur Whispering](/fr/power-local-llm/whispering-review) — une application de dictée open source avec transcription locale ou dans le cloud.',
          '[Avis sur Vocalinux](/fr/power-local-llm/vocalinux-review) — une application de dictée pour Linux avec plusieurs moteurs locaux.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'TuxTalkレビュー：初回起動で管理者パスワードを求められる',
    seoTitle: 'TuxTalkレビュー：管理者パスワードとキー入力ヘルパー',
    intro: 'TuxTalkは、開発者によると、音声を自分のパソコン上でテキストに変換し、使用中のアプリに入力するLinux向けの無料音声入力アプリです。このレビューは2026年12月26日に確認した公式サイト、GitHubのREADME、リリースノート、プライバシーページに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Linux向け無料オフライン音声入力TuxTalkは、初回起動時にキー入力ヘルパーの設定で管理者パスワードを求めます。x86-64のみ、Flatpakなし、MITライセンス。',
    twitterDescription: 'Linux向け無料オフライン音声入力TuxTalkは、初回起動時にキー入力ヘルパーの設定で管理者パスワードを求めます。x86-64のみ、Flatpakなし、MITライセンス。',
    audience: 'TuxTalkが何をインストールし何を要求するか、対応する言語とハードウェア、パソコンから外に出る情報、情報源で確認できていない点を知りたいLinuxユーザー。',
    readTime: '約7分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TuxTalk レビュー',
    targetKeywords: [
      'TuxTalk レビュー',
      'TuxTalk Linux',
      'TuxTalk 音声入力',
      'tuxtalk.app',
      'TuxTalk オフライン 文字起こし',
      'TuxTalk 管理者パスワード',
      'Linux 音声入力 Parakeet Whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk（バージョン0.29.0、2026年12月22日公開）は、開発者によると音声モデルを自分のパソコン上で動かすMITライセンスの無料Linux音声入力アプリで、初回起動時にキー入力ヘルパーを設定するため管理者パスワードを求めます。** 動作に関する記述はすべて開発者自身の説明であり、PromptQuorumは検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'TuxTalkで音声入力を始めるには何が必要ですか？',
        answer: '64ビットのLinuxパソコン、動作するマイク、そして初回起動時に一度だけ管理者パスワードが必要です。開発者によると、これによりキーボードを読み取る小さなシステムサービスが設定され、どのアプリでも押している間だけ話すキーが使えるようになり、他のアプリへの入力も許可されます。',
        bullets: [
          'x86_64向けにAppImage、.deb、.rpmのパッケージがあり、dnfリポジトリとAURパッケージも用意されています。',
          '既定のモデルは英語と他の欧州24言語に対応するNVIDIAのParakeetで、開発者によるとOpenAIのWhisperは99言語に対応します。',
          'プライバシーページによると、音声とテキストはどこにも送信されず、ダウンロードされるのはモデルと更新確認です。',
          'Flatpakはまだなく、開発者がアンケートを実施しています。',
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
        label: 'TuxTalkをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'TuxTalkとは？',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalkは、開発者によると音声を自分のパソコン上でテキストに変換し、フォーカスのあるアプリに入力する無料のLinuxアプリです。',
          },
          {
            type: 'plain-terms',
            text: '開発者によると、F8などのキーを押したまま話して離すとカーソル位置にテキストが現れ、セットアップ時に一度だけ管理者パスワードが必要です。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.29.0は2026年12月22日の公開で、10月4日以降26回目のバージョンリリースです。リポジトリは2025年8月に作成されており、放置プロジェクトの警告は該当しません。',
          'インストール：64ビットPC向けのAppImage、.deb、.rpm、Fedora向けdnfリポジトリ、Arch向けAURパッケージ。Flatpakはまだありません。',
          'モデル：既定はParakeet、他の言語はWhisper。修正用のローカルAIモデルは任意で、オンにするまでオフです。',
          '開発者：公式サイトではRon Brand氏。プライバシーページに会社の住所や国の記載はありません。',
          '根拠：2026年12月26日に確認した公式サイト、README、リリースノート、プライバシーページ。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはTuxTalkをインストール、実行、計測していません。速度、精度、プライバシーに関する記述は開発者自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TuxTalkをインストールする前に',
        content: '**TuxTalkは初回起動で管理者パスワードを求め、キーボードを読み取るサービスをインストールします。許可する前に内容を確認してください。**',
        items: [
          'まず知っておきたい点：[インストールページ](https://tuxtalk.app/install.html)によると、初回起動時に一度だけ管理者パスワードを求め、キーボードを読み取る唯一の部分であるホットキーヘルパーを設定し、他のアプリへの入力を許可します。systemdがない環境ではinputグループを使い、その場合は再起動が必要です。',
          '注意点：[プライバシーページ](https://tuxtalk.app/privacy.html)によると、ヘルパーが受け渡すのはFキー、Esc、Pause、Scroll Lock、右Ctrl、右Alt、およびCtrl・左Alt・Superと組み合わせたショートカットで、入力した文字や数字は渡しません。例外として、キーボード設定でこれらのキーのいずれかがAltGrキーになっている場合があります。',
          '制限：パッケージは64ビットPC（x86_64）のみで、Flatpakはまだありません。READMEによると、Parakeetは中国語、日本語、韓国語、アラビア語に対応せず、これらにはWhisperが必要です。',
          '既知の問題：2026年12月26日時点で、ユーザー報告の問題が1件未解決でした。ArchとXFCE、バージョン0.29.0でのマイクの「Error opening InputStream」エラーです（[issue 84](https://github.com/ronb1964/TuxTalk/issues/84)）。',
          '代替：[Handy](/ja/power-local-llm/handy-review)、[Whispering](/ja/power-local-llm/whispering-review)、[Vocalinux](/ja/power-local-llm/vocalinux-review)。',
          'このページが加えるもの：セットアップ時の許可、言語の制限、代替ツールを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはTuxTalkをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'TuxTalkとは？',
        content: [
          '**TuxTalkはLinux向けの音声入力アプリで、公式サイトによるとアカウントやクラウドなしで自分のパソコン上でオフライン動作します。** F8を押している間話して離すと入力され、F9を一度押して開始、もう一度押して停止する方法は長い文章向けで、F9のダブルタップでハンズフリーになります。音声・動画ファイルの文字起こしもでき、設定には名前や部品番号用の単語リストがあります。',
          'コードはMITライセンスでGitHubの[ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)に公開され、サイトは[tuxtalk.app](https://tuxtalk.app)です。紹介ページにはRon Brand氏の名前があり、本人はキャンピングバンの製作を生業としプログラマーではないと述べています。音声操作、音声編集、画面上の単語表示はLabs機能とされ、オンにするまでオフのままです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**TuxTalkはGitHub Releasesからダウンロードするか、リポジトリからインストールします。どのパッケージも同じアプリです。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': '任意のLinux（x86-64）',
            '入手先': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            '方法': 'Ubuntu、Mint、Debian',
            '入手先': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            '方法': 'Fedora、RHEL、openSUSE',
            '入手先': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm)、またはFedoraのdnfリポジトリ',
          },
          {
            '方法': 'Arch',
            '入手先': 'AURパッケージtuxtalk-appimage、またはソースからビルドするtuxtalk',
          },
          {
            '方法': '公式サイト',
            '入手先': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            '方法': 'プライバシーページ',
            '入手先': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: '確認したバージョン：0.29.0。GitHubのリリースページによると2026年12月22日公開で、確認時点の最新のアップストリーム更新です。アセットのサイズはAppImageが約133MB、.debと.rpmが約146MBで、音声モデルは別途ダウンロードします。TuxTalkは無料で、PromptQuorumはパッケージをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**READMEが挙げる条件は、WaylandまたはX11のLinuxデスクトップ、動作するマイク、初回起動時の管理者パスワードで、グラフィックスカードは任意です。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記述': 'WaylandまたはX11のLinux。GNOME、KDE Plasma、COSMIC、Sway、Hyprland、Cinnamonなどが挙げられ、64ビットPCのみ',
          },
          {
            '項目': '権限',
            '情報源の記述': 'ホットキーヘルパーと入力権限のため、初回起動時に一度だけ管理者パスワード',
          },
          {
            '項目': '音声',
            '情報源の記述': '動作するマイク',
          },
          {
            '項目': 'グラフィックスカード',
            '情報源の記述': '任意：Vulkan経由のNVIDIA、AMD、Intel、またはNVIDIAでWhisperモデル用のCUDA',
          },
          {
            '項目': '任意のAI修正',
            '情報源の記述': 'オン時に約3GBのメモリ（12GB未満のパソコンで選ばれる小さいモデルでは約1.5GB）',
          },
          {
            '項目': '速度',
            '情報源の記述': '開発者の計測で、音声1分あたりプロセッサで約2秒、RTX 4070 Superで0.2秒',
          },
        ],
        note: '音声入力そのものに必要な最小RAMやCPUは公開されていないため、お使いのパソコンでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイトまたはREADMEの記述で、テストはしていません。**',
        ],
        items: [
          '**キー。** 押している間話すF8、長い文章向けに押して開始・停止するF9（ダブルタップでハンズフリー）、設定で選べるその他のキー。',
          '**モデル。** 既定は英語と他の欧州24言語向けのParakeet、他の言語にはTinyからLarge-v3までのWhisper。初回起動でパソコンに合う構成が選ばれます。',
          '**単語リストとスニペット。** 名前や部品番号用の単語リスト、「fix that word」コマンド、テキストのショートカット。',
          '**ファイルの文字起こし。** 音声・動画ファイルをテキストまたは字幕に変換。開発者によると字幕のタイミングは1〜2秒ずれることがあります。',
          '**任意のローカルAI。** 「no wait」のような言い直しを修正する約2.8GBのモデルで、オンにするまでオフです。',
          '**Labs。** 音声編集、アプリやウィンドウの音声操作、音声クリック、マウスグリッド。既定はオフで、開発者は未完成と説明しています。',
          '**他の言語の音声コマンド。** ドイツ語の音声コマンドがあり、スペイン語とフランス語は最初の試みとされています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーページによると、音声モデルはお使いのパソコン上で動作し、音声もテキストもどこにも送信されません。アカウントもクラウドもありません。** 直近の音声入力はメモリ上にのみ保持され、オンにしない限りログに発話内容は記録されません。',
          'ただしTuxTalkはモデル（Parakeetは自身のGitHubリリース、Whisperと任意のAIモデルはHugging Face）やグラフィックスエンジンのダウンロードのために、また1日1回、新バージョンの確認のためGitHubにアクセスします。これはオフにできます。Waylandでは既定でクリップボード経由で貼り付けますが、「Keystroke Typing (No Clipboard)」で避けられます。サイト自身の説明では、クッキーもトラッキングも使っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Linuxデスクトップのユーザー**で、WaylandやX11で押している間話すキーを使う無料のオフライン音声入力が欲しい人。',
          '**メッセージやメモを多く書く人**で、どのアプリにもテキストを入力させ、名前用の単語リストも使いたい人。',
          '**グラフィックスカードの有無を問わない人**。開発者によるとParakeetはプロセッサ上でも高速です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 計測値は開発者による1台のパソコンのもので、PromptQuorumは音声入力のテストをしていません。',
          '**プライバシーの記述。** オフライン動作と送信なしの主張は、コードやネットワーク通信で確認していません。',
          '**必要なハードウェア。** 音声入力そのものの最小RAMやプロセッサは公開されていません。',
          '**成熟度。** 10月4日以降26回のバージョンリリースと更新は速く、確認時点でユーザー報告の問題が1件未解決でした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカルのWhisperやParakeetの文字起こしを、3つのOSでショートカットで貼り付けるデスクトップアプリ',
          },
          {
            'アプリ': '[Whispering](/ja/power-local-llm/whispering-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'ローカルモデルまたはクラウドの文字起こしを使えるオープンソースの音声入力アプリ',
          },
          {
            'アプリ': '[Vocalinux](/ja/power-local-llm/vocalinux-review)',
            '対応OS': 'Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'whisper.cpp、VOSK、Parakeetなど複数のエンジンを使うLinux音声入力',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応OSは各アプリの掲載ページで確認してください。TuxTalkとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'TuxTalkはインターネットなしで使えますか？',
            a: 'プライバシーページによると、音声モデルをダウンロードした後はインターネットを切断しても音声入力できます。モデルは初回使用時にダウンロードされます。PromptQuorumはオフラインでテストしていません。',
          },
          {
            q: 'なぜTuxTalkは管理者パスワードを求めるのですか？',
            a: 'インストールページによると、初回起動時に一度だけ、キーボードを読み取る小さなシステムサービスであるホットキーヘルパーを設定し、どのアプリでも押している間話す操作を可能にして、他のアプリへの入力を許可するために求められます。',
          },
          {
            q: 'TuxTalkにグラフィックスカードは必要ですか？',
            a: 'いいえ。開発者によるとParakeetはプロセッサ上でも高速で、本人のパソコンでは音声1分あたり約2秒です。グラフィックスカードは任意です。',
          },
          {
            q: 'TuxTalkはどの言語に対応していますか？',
            a: 'READMEによると、Parakeetは英語と他の欧州24言語に対応し、Whisperは中国語、日本語、韓国語、アラビア語を含む99言語に対応します。Parakeetはこれらの言語には対応しません。',
          },
          {
            q: 'TuxTalkの最新バージョンは？',
            a: 'GitHubの最新リリースは[v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0)で、2026年12月22日に公開されました。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'TuxTalkは、開発者によると音声モデルをパソコン上で動かし、押している間話すキーで任意のアプリに入力する、更新の速い無料のLinux音声入力アプリです。一方で、初回起動でキーボードを読み取るサービスのために管理者パスワードが必要で、パッケージはx86-64のみ、Flatpakはなく、最小ハードウェア要件も公開されておらず、プライバシーや速度の主張はここでは検証していません。まずプライバシーページを読み、機密性のない文章で短い音声入力を試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[TuxTalk公式サイト](https://tuxtalk.app) — 製品概要とパッケージ。2026年12月26日確認。',
          '[TuxTalkのインストールページ](https://tuxtalk.app/install.html) — パッケージ、初回起動時の権限、アンインストール。',
          '[TuxTalkのプライバシーページ](https://tuxtalk.app/privacy.html) — データの流れ、ダウンロード、キー入力ヘルパー。',
          '[GitHubのTuxTalk](https://github.com/ronb1964/TuxTalk) — README、MITライセンス、リリースv0.29.0、未解決のissue。',
          '[TuxTalkの紹介ページ](https://tuxtalk.app/about.html) — 開発者について。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handyレビュー](/ja/power-local-llm/handy-review) — Mac、Windows、Linux向けの無料音声入力アプリ。',
          '[Whisperingレビュー](/ja/power-local-llm/whispering-review) — ローカルまたはクラウドで文字起こしできるオープンソースの音声入力アプリ。',
          '[Vocalinuxレビュー](/ja/power-local-llm/vocalinux-review) — 複数のローカルエンジンを使うLinux音声入力アプリ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Análise do TuxTalk: no primeiro uso, pede a senha de administrador',
    seoTitle: 'Análise do TuxTalk: senha de administrador e teclado',
    intro: 'O TuxTalk é um app gratuito de ditado por voz para Linux que, segundo o criador, converte voz em texto no seu próprio computador e digita no app que você está usando. Esta análise reflete o site, o README do GitHub, as notas de versão e a página de privacidade, lidos em 26 de dezembro de 2026; o PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O TuxTalk, ditado gratuito offline para Linux, pede a senha de administrador no primeiro uso para um serviço de teclado. Só x86-64, licença MIT.',
    twitterDescription: 'O TuxTalk, ditado gratuito offline para Linux, pede a senha de administrador no primeiro uso para um serviço de teclado. Só x86-64, licença MIT.',
    audience: 'Usuários de Linux que querem saber o que o TuxTalk instala e solicita, quais idiomas e hardware ele atende, o que sai do computador e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise TuxTalk',
    targetKeywords: [
      'análise tuxtalk',
      'tuxtalk linux',
      'tuxtalk ditado por voz',
      'tuxtalk.app',
      'tuxtalk voz para texto offline',
      'tuxtalk senha de administrador teclado',
      'ditado linux parakeet whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**O TuxTalk (versão 0.29.0, lançada em 22 de dezembro de 2026) é um app gratuito de ditado por voz para Linux, com licença MIT, que, segundo o criador, executa os modelos de voz no seu próprio computador; no primeiro uso, ele pede a sua senha de administrador para configurar um serviço de teclado.** Tudo o que se descreve sobre o comportamento é afirmação do criador; o PromptQuorum não o testou.',
    quickAnswerTop: {
      pt: {
        question: 'O que o TuxTalk precisa antes de poder ditar?',
        answer: 'Um PC Linux de 64 bits, um microfone funcionando e, no primeiro uso, a sua senha de administrador uma vez. Segundo o criador, isso configura um pequeno serviço do sistema que lê o teclado para que a tecla de segurar para falar funcione em qualquer app, além da permissão para digitar em outros apps.',
        bullets: [
          'Há pacotes AppImage, .deb e .rpm para x86_64, além de um repositório dnf e pacotes AUR.',
          'O modelo padrão é o Parakeet da NVIDIA para inglês e outros 24 idiomas europeus; o Whisper da OpenAI cobre 99 idiomas, segundo o criador.',
          'Segundo a página de privacidade, sua voz e seu texto não são enviados a lugar nenhum; baixam-se modelos e verificações de atualização.',
          'Ainda não há Flatpak, e o criador faz uma enquete sobre isso.',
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
        label: 'Antes de instalar o TuxTalk',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o TuxTalk?',
        anchor: 'what-is-tuxtalk',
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
            text: 'O TuxTalk é um app gratuito para Linux que, segundo o criador, converte voz em texto no seu próprio computador e digita no app em foco.',
          },
          {
            type: 'plain-terms',
            text: 'Segundo o criador, você segura uma tecla como F8, fala, solta, e o texto aparece onde está o cursor; a configuração exige uma vez a senha de administrador.',
          },
        ],
        items: [
          'Manutenção: a versão 0.29.0 foi lançada em 22 de dezembro de 2026, uma de 26 versões desde 4 de outubro, e o repositório é de agosto de 2025; não se aplica aviso de projeto abandonado.',
          'Instalação: AppImage, .deb ou .rpm para PCs de 64 bits, um repositório dnf para o Fedora e pacotes AUR para o Arch; ainda sem Flatpak.',
          'Modelos: Parakeet por padrão, Whisper para outros idiomas e um modelo de IA local opcional para correções, desligado até você ativá-lo.',
          'Criador: Ron Brand segundo o site; a página de privacidade não informa endereço de empresa nem país.',
          'Base: site, README, notas de versão e página de privacidade, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou, executou nem mediu o TuxTalk. As afirmações sobre velocidade, precisão e privacidade são do próprio criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o TuxTalk',
        content: '**O TuxTalk pede a sua senha de administrador no primeiro uso e instala um serviço que lê o teclado; veja o que ele faz antes de permitir.**',
        items: [
          'O que saber primeiro: segundo a [página de instalação](https://tuxtalk.app/install.html), o primeiro uso pede uma vez a senha de administrador para configurar o serviço de atalhos, a única parte que lê o teclado, e a permissão para digitar em outros apps; sem systemd, ele usa o grupo input e então é preciso reiniciar.',
          'Cuidado: a [página de privacidade](https://tuxtalk.app/privacy.html) diz que o serviço repassa as teclas F, Esc, Pause, Scroll Lock, Ctrl direito, Alt direito e atalhos com Ctrl, Alt esquerdo ou Super, nunca as letras ou números que você digita, com uma exceção quando uma opção de teclado transforma uma dessas teclas na sua tecla AltGr.',
          'Limites: os pacotes são só para PCs de 64 bits (x86_64), ainda não há Flatpak e, segundo o README, o Parakeet não cobre chinês, japonês, coreano nem árabe, que exigem o Whisper.',
          'Problema conhecido: em 26 de dezembro de 2026 havia um relato de usuário em aberto, um erro de microfone “Error opening InputStream” no Arch com XFCE e versão 0.29.0 ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review), [Whispering](/pt/power-local-llm/whispering-review) ou [Vocalinux](/pt/power-local-llm/vocalinux-review).',
          'O que esta página acrescenta: a permissão de instalação, os limites de idioma e as alternativas em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; o PromptQuorum não instalou nem testou o TuxTalk.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'O que é o TuxTalk?',
        content: [
          '**O TuxTalk é um app de ditado para Linux que, segundo o site, funciona offline no seu próprio computador, sem conta e sem nuvem.** Você segura F8 para falar e solta para digitar, ou toca F9 para iniciar e parar textos longos; um toque duplo em F9 ativa o modo mãos livres. Ele também transcreve arquivos de áudio e vídeo, e as configurações incluem uma lista de palavras para nomes e números de peças.',
          'O código está no GitHub como [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) sob a licença MIT, e o site é [tuxtalk.app](https://tuxtalk.app). A página “Sobre” cita Ron Brand, que diz montar vans camper para viver e não ser programador. O projeto descreve o comando por voz, a edição por voz e as palavras na tela como recursos do Labs, que ficam desligados até você ativá-los.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O TuxTalk é baixado do GitHub Releases ou instalado a partir de um repositório; todos os pacotes trazem o mesmo app.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Qualquer Linux (x86-64)',
            'Como obter': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            'Opção': 'Ubuntu, Mint, Debian',
            'Como obter': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            'Opção': 'Fedora, RHEL, openSUSE',
            'Como obter': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm), ou um repositório dnf no Fedora',
          },
          {
            'Opção': 'Arch',
            'Como obter': 'Pacote AUR tuxtalk-appimage, ou tuxtalk compilado do código-fonte',
          },
          {
            'Opção': 'Site',
            'Como obter': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            'Opção': 'Página de privacidade',
            'Como obter': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: 'Versão analisada: 0.29.0, lançada em 22 de dezembro de 2026 segundo a página de versão do GitHub, que era a atualização upstream mais recente na verificação. O AppImage tem cerca de 133 MB e o .deb e o .rpm cerca de 146 MB pelos tamanhos dos arquivos; os modelos de voz são baixados à parte. O TuxTalk é gratuito; o PromptQuorum não baixou nem executou os pacotes.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O README indica um desktop Linux com Wayland ou X11, um microfone funcionando e a senha de administrador no primeiro uso; a placa de vídeo é opcional.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Linux com Wayland ou X11; citam-se GNOME, KDE Plasma, COSMIC, Sway, Hyprland e Cinnamon, entre outros; só PCs de 64 bits',
          },
          {
            Item: 'Permissões',
            'O que dizem as fontes': 'Senha de administrador uma vez no primeiro uso para o serviço de atalhos e a permissão de digitação',
          },
          {
            Item: 'Áudio',
            'O que dizem as fontes': 'Um microfone funcionando',
          },
          {
            Item: 'Placa de vídeo',
            'O que dizem as fontes': 'Opcional: NVIDIA, AMD ou Intel via Vulkan, ou CUDA na NVIDIA para os modelos Whisper',
          },
          {
            Item: 'Correções com IA opcionais',
            'O que dizem as fontes': 'Cerca de 3 GB de memória enquanto ativas (cerca de 1,5 GB com o modelo menor escolhido em computadores com menos de 12 GB)',
          },
          {
            Item: 'Velocidade',
            'O que dizem as fontes': 'Cerca de 2 segundos por minuto de fala no processador e 0,2 segundo em uma RTX 4070 Super, medidos pelo criador',
          },
        ],
        note: 'Não há mínimo publicado de RAM nem de processador para o ditado em si, então a velocidade no seu computador é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou do README; nada foi testado.**',
        ],
        items: [
          '**Teclas.** F8 segurada para falar, F9 tocada para textos longos com toque duplo em mãos livres, e outras teclas à sua escolha nas Preferências.',
          '**Modelos.** Parakeet por padrão para inglês e outros 24 idiomas europeus, com Whisper do Tiny ao Large-v3 para outros idiomas; o primeiro uso escolhe uma configuração para o seu computador.',
          '**Suas palavras e trechos.** Uma lista de palavras para nomes e números de peças, o comando “fix that word” e atalhos de texto.',
          '**Transcrever um arquivo.** Arquivos de áudio e vídeo para texto ou legendas; o criador diz que a sincronia das legendas pode variar um ou dois segundos.',
          '**IA local opcional.** Um modelo de cerca de 2,8 GB que corrige mudanças de ideia no meio da frase, como “no wait”, desligado até você ativá-lo.',
          '**Labs.** Edição por voz, controle de apps e janelas por voz, clique por voz e uma grade do mouse, desligados por padrão e descritos pelo criador como inacabados.',
          '**Comandos de voz em outros idiomas.** Comandos de voz em alemão, enquanto espanhol e francês são descritos como primeiras tentativas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a página de privacidade, o modelo de voz roda no seu computador e seu áudio e texto nunca são enviados a lugar nenhum; não há conta nem nada na nuvem.** Os últimos ditados ficam só na memória e o registro não anota o que você diz, a menos que você ative isso.',
          'O TuxTalk, porém, vai à internet para baixar modelos (Parakeet das próprias versões do GitHub, Whisper e o modelo de IA opcional do Hugging Face), o mecanismo gráfico e, uma vez por dia, para perguntar ao GitHub se há versão nova, o que pode ser desligado. No Wayland, ele cola pela área de transferência por padrão; “Keystroke Typing (No Clipboard)” evita isso. Segundo o próprio site, ele não usa cookies nem rastreamento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. O PromptQuorum não leu o código-fonte em profundidade nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de desktop Linux** que querem ditado gratuito offline com uma tecla de segurar para falar no Wayland ou X11.',
          '**Pessoas que escrevem muitas mensagens ou anotações** e querem o texto digitado em qualquer app, com uma lista de palavras para nomes.',
          '**Usuários com ou sem placa de vídeo**, pois, segundo o criador, o Parakeet é rápido também no processador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** Os tempos são do criador e de um único computador; o PromptQuorum não fez testes de ditado.',
          '**Declarações de privacidade.** As afirmações de funcionamento offline e de nenhum envio não foram conferidas no código nem no tráfego de rede.',
          '**Necessidades de hardware.** Não há mínimo publicado de RAM nem de processador para o ditado em si.',
          '**Maturidade.** O projeto lança rápido, com 26 versões desde 4 de outubro, e havia um relato de usuário em aberto no momento da leitura.',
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
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de desktop que cola transcrições locais de Whisper ou Parakeet por atalho nos três sistemas',
          },
          {
            App: '[Whispering](/pt/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'App de ditado de código aberto com modelos locais ou transcrição na nuvem',
          },
          {
            App: '[Vocalinux](/pt/power-local-llm/vocalinux-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Ditado para Linux com vários mecanismos como whisper.cpp, VOSK e Parakeet',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o TuxTalk.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O TuxTalk funciona sem internet?',
            a: 'Segundo a página de privacidade, depois de baixados os modelos de voz você pode ditar com a internet desligada. Os modelos são baixados no primeiro uso. O PromptQuorum não o testou offline.',
          },
          {
            q: 'Por que o TuxTalk pede minha senha de administrador?',
            a: 'A página de instalação diz que o primeiro uso a pede uma vez para configurar um serviço de atalhos, um pequeno serviço do sistema que lê o teclado para que segurar para falar funcione em qualquer app, e para permitir digitar em outros apps.',
          },
          {
            q: 'O TuxTalk precisa de placa de vídeo?',
            a: 'Não. O criador diz que o Parakeet é rápido no processador, cerca de 2 segundos por minuto de fala no computador dele, e que a placa de vídeo é opcional.',
          },
          {
            q: 'Quais idiomas o TuxTalk atende?',
            a: 'Segundo o README, o Parakeet cobre inglês e outros 24 idiomas europeus, e o Whisper cobre 99 idiomas, incluindo chinês, japonês, coreano e árabe, que o Parakeet não cobre.',
          },
          {
            q: 'Qual é a versão mais recente do TuxTalk?',
            a: 'A versão mais recente no GitHub é a [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0), lançada em 22 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O TuxTalk é um app gratuito de ditado para Linux, de evolução rápida, que, segundo o criador, executa os modelos de voz no seu computador e digita em qualquer app com uma tecla de segurar para falar. Em contrapartida, o primeiro uso exige a sua senha de administrador para um serviço que lê o teclado, os pacotes são só x86-64, não há Flatpak, nenhum mínimo de hardware é publicado e nenhuma afirmação de privacidade ou velocidade foi testada aqui. Leia primeiro a página de privacidade; depois experimente um ditado curto em um texto sem dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do TuxTalk](https://tuxtalk.app) — resumo do produto e pacotes, consultado em 26 de dezembro de 2026.',
          '[Página de instalação do TuxTalk](https://tuxtalk.app/install.html) — pacotes, permissão do primeiro uso e desinstalação.',
          '[Página de privacidade do TuxTalk](https://tuxtalk.app/privacy.html) — fluxo de dados, downloads e serviço de teclado.',
          '[TuxTalk no GitHub](https://github.com/ronb1964/TuxTalk) — README, licença MIT, versão v0.29.0 e issues abertas.',
          '[Página “Sobre” do TuxTalk](https://tuxtalk.app/about.html) — quem o desenvolve.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Handy](/pt/power-local-llm/handy-review): um app gratuito de ditado para Mac, Windows e Linux.',
          '[Análise do Whispering](/pt/power-local-llm/whispering-review): um app de ditado de código aberto com transcrição local ou na nuvem.',
          '[Análise do Vocalinux](/pt/power-local-llm/vocalinux-review): um app de ditado para Linux com vários mecanismos locais.',
          '[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة TuxTalk: يطلب كلمة مرور المسؤول عند أول تشغيل',
    seoTitle: 'مراجعة TuxTalk: كلمة مرور المسؤول وخدمة لوحة المفاتيح',
    intro: 'TuxTalk تطبيق إملاء صوتي مجاني لنظام Linux يحوّل الكلام إلى نص على حاسوبك نفسه ويكتبه في التطبيق الذي تستخدمه، بحسب مطوّره. تعكس هذه المراجعة موقعه الرسمي وملف README على GitHub وملاحظات الإصدار وصفحة الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم يثبّته PromptQuorum أو يشغّله.',
    metaDescription: 'تطبيق TuxTalk للإملاء المجاني دون اتصال على Linux يطلب كلمة مرور المسؤول عند أول تشغيل لإعداد خدمة لوحة المفاتيح. x86-64 فقط، بلا Flatpak، ترخيص MIT.',
    twitterDescription: 'تطبيق TuxTalk للإملاء المجاني دون اتصال على Linux يطلب كلمة مرور المسؤول عند أول تشغيل لإعداد خدمة لوحة المفاتيح. x86-64 فقط، بلا Flatpak، ترخيص MIT.',
    audience: 'مستخدمو Linux الذين يريدون معرفة ما يثبّته TuxTalk وما يطلبه، واللغات والعتاد التي يدعمها، وما يغادر الجهاز، وما تترك المصادر دعواه دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة TuxTalk',
    targetKeywords: [
      'مراجعة tuxtalk',
      'tuxtalk linux',
      'tuxtalk إملاء صوتي',
      'tuxtalk.app',
      'tuxtalk تحويل الكلام إلى نص دون اتصال',
      'tuxtalk كلمة مرور المسؤول',
      'إملاء Linux Parakeet Whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk (الإصدار 0.29.0، نُشر في 22 ديسمبر 2026) تطبيق إملاء صوتي مجاني لنظام Linux بترخيص MIT يشغّل، بحسب مطوّره، نماذج الكلام على حاسوبك نفسه، ويطلب عند أول تشغيل كلمة مرور المسؤول لإعداد خدمة لوحة مفاتيح.** كل ما يُذكر هنا عن سلوكه هو قول المطوّر نفسه، ولم يختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي يحتاجه TuxTalk قبل أن يبدأ الإملاء؟',
        answer: 'حاسوب Linux بمعالج 64 بت، وميكروفون يعمل، وكلمة مرور المسؤول مرة واحدة عند أول تشغيل. بحسب المطوّر، يُعدّ ذلك خدمة نظام صغيرة تقرأ لوحة المفاتيح ليعمل مفتاح «اضغط للتحدث» في كل تطبيق، إضافة إلى إذن الكتابة في تطبيقات أخرى.',
        bullets: [
          'تتوفر حزم AppImage و.deb و.rpm لمعمارية x86_64، إضافة إلى مستودع dnf وحزم AUR.',
          'النموذج الافتراضي هو Parakeet من NVIDIA للإنجليزية و24 لغة أوروبية أخرى؛ ويغطي Whisper من OpenAI 99 لغة بحسب المطوّر.',
          'بحسب صفحة الخصوصية، لا يُرسَل صوتك ولا نصك إلى أي مكان؛ ما يُنزَّل هو النماذج وفحوصات التحديث.',
          'لا توجد حزمة Flatpak بعد، ويجري المطوّر استطلاعًا بشأنها.',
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
        label: 'قبل تثبيت TuxTalk',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو TuxTalk؟',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk تطبيق Linux مجاني يحوّل، بحسب مطوّره، الكلام إلى نص على حاسوبك نفسه ويكتبه في التطبيق الذي عليه التركيز.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب المطوّر، تضغط مفتاحًا مثل F8 مع الاستمرار وتتحدث ثم تتركه فيظهر النص عند المؤشر؛ ويلزم إدخال كلمة مرور المسؤول مرة واحدة عند الإعداد.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.29.0 في 22 ديسمبر 2026 وهو واحد من 26 إصدارًا منذ 4 أكتوبر، ويعود المستودع إلى أغسطس 2025؛ فلا ينطبق تحذير المشروع المتوقف.',
          'التثبيت: AppImage أو .deb أو .rpm لحواسيب 64 بت، ومستودع dnf لنظام Fedora وحزم AUR لنظام Arch؛ ولا توجد حزمة Flatpak بعد.',
          'النماذج: Parakeet افتراضيًا وWhisper للغات الأخرى، ونموذج ذكاء اصطناعي محلي اختياري للتصحيحات يبقى مُعطَّلًا حتى تشغّله.',
          'المطوّر: Ron Brand بحسب الموقع؛ ولا تذكر صفحة الخصوصية عنوان شركة ولا دولة.',
          'الأساس: الموقع وREADME وملاحظات الإصدار وصفحة الخصوصية التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق TuxTalk ولم يشغّله ولم يقِس أداءه. العبارات عن السرعة والدقة والخصوصية هي أقوال المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت TuxTalk',
        content: '**يطلب TuxTalk كلمة مرور المسؤول عند أول تشغيل ويثبّت خدمة تقرأ لوحة المفاتيح، فاطّلع على ما تفعله قبل أن تسمح بها.**',
        items: [
          'ما يجب معرفته أولًا: بحسب [صفحة التثبيت](https://tuxtalk.app/install.html)، يطلب أول تشغيل كلمة مرور المسؤول مرة واحدة لإعداد مساعد المفاتيح السريعة، وهو الجزء الوحيد الذي يقرأ لوحة المفاتيح، ولإتاحة الكتابة في تطبيقات أخرى؛ وفي الأنظمة بلا systemd يستخدم مجموعة input بدلًا من ذلك ويلزم عندها إعادة التشغيل.',
          'احذر: تقول [صفحة الخصوصية](https://tuxtalk.app/privacy.html) إن المساعد يمرّر مفاتيح F وEsc وPause وScroll Lock وCtrl الأيمن وAlt الأيمن والاختصارات مع Ctrl أو Alt الأيسر أو Super، ولا يمرّر أبدًا الحروف أو الأرقام التي تكتبها، مع استثناء واحد حين يجعل خيار في لوحة المفاتيح أحد هذه المفاتيح مفتاح AltGr لديك.',
          'الحدود: الحزم لحواسيب 64 بت (x86_64) فقط، ولا توجد حزمة Flatpak بعد، وبحسب README لا يغطي Parakeet الصينية واليابانية والكورية والعربية، وهذه تحتاج إلى Whisper.',
          'مشكلة معروفة: في 26 ديسمبر 2026 كان هناك بلاغ مستخدم مفتوح، خطأ في الميكروفون «Error opening InputStream» على Arch مع XFCE والإصدار 0.29.0 ([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          'البدائل: [Handy](/ar/power-local-llm/handy-review) أو [Whispering](/ar/power-local-llm/whispering-review) أو [Vocalinux](/ar/power-local-llm/vocalinux-review).',
          'ما تضيفه هذه الصفحة: إذن الإعداد وحدود اللغات والبدائل في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق TuxTalk ولم يختبره.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'ما هو TuxTalk؟',
        content: [
          '**TuxTalk تطبيق إملاء لنظام Linux يعمل، بحسب موقعه، دون اتصال على حاسوبك نفسه، بلا حساب وبلا سحابة.** تضغط F8 مع الاستمرار وتتحدث ثم تتركه ليُكتب النص، أو تنقر F9 للبدء وتنقره مرة أخرى للإيقاف في النصوص الطويلة، والنقر المزدوج على F9 يفعّل وضع اليدين الحرتين. كما ينسخ ملفات الصوت والفيديو إلى نص، وتتضمن إعداداته قائمة كلمات للأسماء وأرقام القطع.',
          'الشيفرة على GitHub باسم [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk) بترخيص MIT، والموقع هو [tuxtalk.app](https://tuxtalk.app). تذكر صفحة «حول» اسم Ron Brand الذي يقول إنه يجهّز شاحنات التخييم لكسب رزقه وإنه ليس مبرمجًا. ويصف المشروع التحكم الصوتي والتحرير الصوتي وعرض الكلمات على الشاشة بأنها ميزات Labs تبقى مُعطَّلة حتى تشغّلها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل TuxTalk من GitHub Releases أو يُثبَّت من مستودع، والتطبيق نفسه في كل حزمة.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'أي Linux (x86-64)',
            'كيف تحصل عليه': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            'الخيار': 'Ubuntu وMint وDebian',
            'كيف تحصل عليه': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            'الخيار': 'Fedora وRHEL وopenSUSE',
            'كيف تحصل عليه': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm) أو مستودع dnf على Fedora',
          },
          {
            'الخيار': 'Arch',
            'كيف تحصل عليه': 'حزمة AUR باسم tuxtalk-appimage أو tuxtalk المبنية من المصدر',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            'الخيار': 'صفحة الخصوصية',
            'كيف تحصل عليه': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 0.29.0، نُشر في 22 ديسمبر 2026 بحسب صفحة الإصدار على GitHub، وهو آخر تحديث من المصدر وقت التحقق. حجم AppImage نحو 133 ميغابايت وحجم .deb و.rpm نحو 146 ميغابايت بحسب أحجام ملفات الإصدار؛ وتُنزَّل نماذج الكلام بشكل منفصل. TuxTalk مجاني؛ ولم ينزّل PromptQuorum الحزم ولم يشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يذكر README سطح مكتب Linux بنظام Wayland أو X11 وميكروفونًا يعمل وكلمة مرور المسؤول عند أول تشغيل؛ وبطاقة الرسوميات اختيارية.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Linux بنظام Wayland أو X11، وتُذكر بيئات منها GNOME وKDE Plasma وCOSMIC وSway وHyprland وCinnamon؛ حواسيب 64 بت فقط',
          },
          {
            'البند': 'الأذونات',
            'ما تقوله المصادر': 'كلمة مرور المسؤول مرة واحدة عند أول تشغيل لمساعد المفاتيح السريعة وإذن الكتابة',
          },
          {
            'البند': 'الصوت',
            'ما تقوله المصادر': 'ميكروفون يعمل',
          },
          {
            'البند': 'بطاقة الرسوميات',
            'ما تقوله المصادر': 'اختيارية: NVIDIA أو AMD أو Intel عبر Vulkan، أو CUDA على NVIDIA لنماذج Whisper',
          },
          {
            'البند': 'تصحيحات الذكاء الاصطناعي الاختيارية',
            'ما تقوله المصادر': 'نحو 3 غيغابايت من الذاكرة أثناء التشغيل (نحو 1.5 غيغابايت مع النموذج الأصغر الذي يُختار على الحواسيب ذات ذاكرة أقل من 12 غيغابايت)',
          },
          {
            'البند': 'السرعة',
            'ما تقوله المصادر': 'نحو ثانيتين لكل دقيقة كلام على المعالج و0.2 ثانية على RTX 4070 Super، بحسب قياس المطوّر',
          },
        ],
        note: 'لا يُنشر حد أدنى للذاكرة أو المعالج للإملاء نفسه، لذا فإن السرعة على حاسوبك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من الموقع أو README ولم يُختبر أي منها.**',
        ],
        items: [
          '**المفاتيح.** F8 بالضغط المستمر للتحدث، وF9 بالنقر للنصوص الطويلة مع نقر مزدوج لوضع اليدين الحرتين، ومفاتيح أخرى تختارها من التفضيلات.',
          '**النماذج.** Parakeet افتراضيًا للإنجليزية و24 لغة أوروبية أخرى، وWhisper من Tiny إلى Large-v3 للغات الأخرى؛ ويختار أول تشغيل إعدادًا مناسبًا لحاسوبك.',
          '**كلماتك ومقتطفاتك.** قائمة كلمات للأسماء وأرقام القطع، وأمر «fix that word»، واختصارات نصية.',
          '**نسخ ملف إلى نص.** ملفات الصوت والفيديو إلى نص أو ترجمات مرافقة؛ ويقول المطوّر إن توقيت الترجمات قد يختلف بثانية أو ثانيتين.',
          '**ذكاء اصطناعي محلي اختياري.** نموذج بنحو 2.8 غيغابايت يصحح تغيير الرأي في منتصف الجملة مثل «no wait»، ويبقى مُعطَّلًا حتى تشغّله.',
          '**Labs.** التحرير الصوتي، والتحكم الصوتي بالتطبيقات والنوافذ، والنقر بالصوت، وشبكة الفأرة؛ وهي مُعطَّلة افتراضيًا ويصفها المطوّر بأنها غير مكتملة.',
          '**أوامر صوتية بلغات أخرى.** أوامر صوتية بالألمانية، أما الإسبانية والفرنسية فتوصفان بأنهما محاولة أولى.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب صفحة الخصوصية، يعمل نموذج الكلام على حاسوبك ولا يُرسَل صوتك ولا نصك إلى أي مكان؛ لا حساب ولا شيء في السحابة.** تُحفظ الإملاءات الأخيرة في الذاكرة فقط، ولا يسجّل السجل ما تقوله ما لم تفعّل ذلك.',
          'لكن TuxTalk يتصل بالإنترنت لتنزيل النماذج (Parakeet من إصدارات GitHub الخاصة به، وWhisper ونموذج الذكاء الاصطناعي الاختياري من Hugging Face) ومحرك الرسوميات، ومرة يوميًا للسؤال عبر GitHub عن إصدار أحدث، ويمكن إيقاف ذلك. على Wayland يلصق افتراضيًا عبر الحافظة، ويتجنب خيار «Keystroke Typing (No Clipboard)» ذلك. وبحسب الموقع نفسه لا يستخدم ملفات تعريف الارتباط ولا التتبع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم يقرأ PromptQuorum الشيفرة المصدرية بعمق ولم يفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو سطح مكتب Linux** الذين يريدون إملاءً مجانيًا دون اتصال بمفتاح اضغط للتحدث على Wayland أو X11.',
          '**من يكتبون رسائل أو ملاحظات كثيرة** ويريدون كتابة النص في أي تطبيق مع قائمة كلمات للأسماء.',
          '**مستخدمون بوجود بطاقة رسوميات أو دونها**، إذ يقول المطوّر إن Parakeet سريع على المعالج أيضًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** الأزمنة من المطوّر ومن حاسوب واحد، ولم يجرِ PromptQuorum اختبارات إملاء.',
          '**دعاوى الخصوصية.** لم يُتحقق من دعوى العمل دون اتصال وعدم الرفع مقابل الشيفرة أو حركة الشبكة.',
          '**متطلبات العتاد.** لا يُنشر حد أدنى للذاكرة أو المعالج للإملاء نفسه.',
          '**النضج.** يصدر المشروع تحديثات بسرعة، 26 إصدارًا منذ 4 أكتوبر، وكان بلاغ مستخدم واحد مفتوحًا وقت القراءة.',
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
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق سطح مكتب يلصق نصوص Whisper أو Parakeet المحلية باختصار على الأنظمة الثلاثة',
          },
          {
            'التطبيق': '[Whispering](/ar/power-local-llm/whispering-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'تطبيق إملاء مفتوح المصدر يمكنه استخدام نماذج محلية أو نسخًا سحابيًا',
          },
          {
            'التطبيق': '[Vocalinux](/ar/power-local-llm/vocalinux-review)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'إملاء لنظام Linux بعدة محركات مثل whisper.cpp وVOSK وParakeet',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل TuxTalk.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل TuxTalk دون إنترنت؟',
            a: 'بحسب صفحة الخصوصية، بعد تنزيل نماذج الكلام يمكنك الإملاء مع فصل الإنترنت. تُنزَّل النماذج عند أول استخدام. لم يختبره PromptQuorum دون اتصال.',
          },
          {
            q: 'لماذا يطلب TuxTalk كلمة مرور المسؤول؟',
            a: 'تقول صفحة التثبيت إن أول تشغيل يطلبها مرة واحدة لإعداد مساعد المفاتيح السريعة، وهو خدمة نظام صغيرة تقرأ لوحة المفاتيح ليعمل «اضغط للتحدث» في كل تطبيق، ولإتاحة الكتابة في تطبيقات أخرى.',
          },
          {
            q: 'هل يحتاج TuxTalk إلى بطاقة رسوميات؟',
            a: 'لا. يقول المطوّر إن Parakeet سريع على المعالج، نحو ثانيتين لكل دقيقة كلام على حاسوبه، وإن بطاقة الرسوميات اختيارية.',
          },
          {
            q: 'ما اللغات التي يدعمها TuxTalk؟',
            a: 'بحسب README، يغطي Parakeet الإنجليزية و24 لغة أوروبية أخرى، ويغطي Whisper 99 لغة منها الصينية واليابانية والكورية والعربية التي لا يغطيها Parakeet.',
          },
          {
            q: 'ما أحدث إصدار من TuxTalk؟',
            a: 'أحدث إصدار على GitHub هو [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0) الذي نُشر في 22 ديسمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'TuxTalk تطبيق إملاء مجاني لنظام Linux سريع التطور، يشغّل بحسب مطوّره نماذج الكلام على حاسوبك ويكتب في أي تطبيق بمفتاح اضغط للتحدث. في المقابل، يتطلب أول تشغيل كلمة مرور المسؤول لخدمة تقرأ لوحة المفاتيح، والحزم لمعمارية x86-64 فقط، ولا توجد حزمة Flatpak، ولا يُنشر حد أدنى للعتاد، ولم يُختبر هنا أي من ادعاءاته عن الخصوصية أو السرعة. اقرأ صفحة الخصوصية أولًا، ثم جرّب إملاءً قصيرًا على نص غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع TuxTalk](https://tuxtalk.app) — ملخص المنتج والحزم، جرى التحقق في 26 ديسمبر 2026.',
          '[صفحة تثبيت TuxTalk](https://tuxtalk.app/install.html) — الحزم وإذن أول تشغيل وإزالة التثبيت.',
          '[صفحة خصوصية TuxTalk](https://tuxtalk.app/privacy.html) — تدفق البيانات والتنزيلات ومساعد لوحة المفاتيح.',
          '[TuxTalk على GitHub](https://github.com/ronb1964/TuxTalk) — README وترخيص MIT والإصدار v0.29.0 والمشكلات المفتوحة.',
          '[صفحة «حول» في TuxTalk](https://tuxtalk.app/about.html) — من يطوّره.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني لأنظمة Mac وWindows وLinux.',
          '[مراجعة Whispering](/ar/power-local-llm/whispering-review) — تطبيق إملاء مفتوح المصدر بنسخ محلي أو سحابي.',
          '[مراجعة Vocalinux](/ar/power-local-llm/vocalinux-review) — تطبيق إملاء لنظام Linux بعدة محركات محلية.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'TuxTalk 评测：首次运行会要求输入管理员密码',
    seoTitle: 'TuxTalk 评测：首次运行需要管理员密码与键盘服务',
    intro: 'TuxTalk 是一款免费的 Linux 语音听写应用，据开发者介绍，它在你自己的电脑上把语音转成文字，并输入到你正在使用的应用中。本评测基于 2026 年 12 月 26 日查阅的官网、GitHub README、版本说明和隐私页面；PromptQuorum 没有安装或运行过它。',
    metaDescription: '免费离线 Linux 听写工具 TuxTalk 首次运行会要求管理员密码以设置键盘辅助服务。仅限 x86-64，暂无 Flatpak，MIT 许可。',
    twitterDescription: '免费离线 Linux 听写工具 TuxTalk 首次运行会要求管理员密码以设置键盘辅助服务。仅限 x86-64，暂无 Flatpak，MIT 许可。',
    audience: '想了解 TuxTalk 会安装什么、要求什么权限、支持哪些语言和硬件、哪些数据会离开电脑，以及哪些说法来源尚未证实的 Linux 用户。',
    readTime: '约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TuxTalk 评测',
    targetKeywords: [
      'TuxTalk 评测',
      'TuxTalk Linux',
      'TuxTalk 语音听写',
      'tuxtalk.app',
      'TuxTalk 离线语音转文字',
      'TuxTalk 管理员密码 键盘服务',
      'Linux 语音听写 Parakeet Whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk（0.29.0 版，2026 年 12 月 22 日发布）是一款免费的、MIT 许可的 Linux 语音听写应用，据开发者介绍在你自己的电脑上运行语音模型；首次运行时会要求输入管理员密码，以设置一个键盘辅助服务。** 以下关于其行为的描述均为开发者自己的说法，PromptQuorum 没有测试。',
    quickAnswerTop: {
      zh: {
        question: 'TuxTalk 开始听写之前需要什么？',
        answer: '一台 64 位 Linux 电脑、一个能用的麦克风，以及首次运行时输入一次管理员密码。据开发者介绍，这会设置一个读取键盘的小型系统服务，让“按住说话”键在所有应用中都能用，并允许向其他应用输入文字。',
        bullets: [
          '提供适用于 x86_64 的 AppImage、.deb 和 .rpm 包，另有 dnf 软件源和 AUR 包。',
          '默认模型是 NVIDIA 的 Parakeet，支持英语和另外 24 种欧洲语言；据开发者介绍，OpenAI 的 Whisper 支持 99 种语言。',
          '据隐私页面，你的语音和文字不会发送到任何地方；下载的只是模型和更新检查。',
          '目前还没有 Flatpak，开发者为此做了一个投票。',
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
        label: '安装 TuxTalk 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'TuxTalk 是什么？',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk 是一款免费的 Linux 应用，据开发者介绍，它在你自己的电脑上把语音转成文字，并输入到当前焦点所在的应用。',
          },
          {
            type: 'plain-terms',
            text: '据开发者介绍，你按住 F8 之类的键说话，松开后文字就出现在光标处；安装设置时需要输入一次管理员密码。',
          },
        ],
        items: [
          '维护情况：0.29.0 版于 2026 年 12 月 22 日发布，是 10 月 4 日以来的第 26 个版本，仓库创建于 2025 年 8 月；不适用“项目可能已停更”警告。',
          '安装：适用于 64 位电脑的 AppImage、.deb 或 .rpm，Fedora 的 dnf 软件源和 Arch 的 AUR 包；暂无 Flatpak。',
          '模型：默认 Parakeet，其他语言用 Whisper，另有可选的本地 AI 模型用于修正，开启前保持关闭。',
          '开发者：官网显示为 Ron Brand；隐私页面没有给出公司地址或国家。',
          '依据：2026 年 12 月 26 日查阅的官网、README、版本说明和隐私页面，没有实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 TuxTalk。关于速度、准确度和隐私的说法均为开发者自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 TuxTalk 之前',
        content: '**TuxTalk 首次运行会要求输入管理员密码，并安装一个读取键盘的服务；允许之前请先了解它做什么。**',
        items: [
          '首先要知道：据[安装页面](https://tuxtalk.app/install.html)，首次运行会要求输入一次管理员密码，用来设置热键辅助服务（唯一读取键盘的部分）并允许向其他应用输入文字；没有 systemd 的系统改用 input 组，这时需要重启。',
          '需要留意：[隐私页面](https://tuxtalk.app/privacy.html)称，该服务只转发 F 键、Esc、Pause、Scroll Lock、右 Ctrl、右 Alt，以及配合 Ctrl、左 Alt 或 Super 的快捷键，不会转发你输入的字母或数字；例外情况是键盘选项把其中某个键设成了 AltGr 键。',
          '限制：安装包仅适用于 64 位电脑（x86_64），暂无 Flatpak；据 README，Parakeet 不支持中文、日语、韩语和阿拉伯语，这些语言需要使用 Whisper。',
          '已知问题：2026 年 12 月 26 日有一条用户报告尚未解决，是在 Arch、XFCE 和 0.29.0 版上出现的麦克风“Error opening InputStream”错误（[issue 84](https://github.com/ronb1964/TuxTalk/issues/84)）。',
          '替代方案：[Handy](/zh/power-local-llm/handy-review)、[Whispering](/zh/power-local-llm/whispering-review) 或 [Vocalinux](/zh/power-local-llm/vocalinux-review)。',
          '本页补充的内容：安装时的权限、语言限制和替代方案集中在一处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 没有安装或测试 TuxTalk。',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'TuxTalk 是什么？',
        content: [
          '**TuxTalk 是一款 Linux 听写应用，据其官网介绍，它在你自己的电脑上离线运行，无需账号，也不用云端。** 按住 F8 说话、松开即输入；也可以点按 F9 开始、再点按一次停止，适合较长的文字，双击 F9 则进入免提模式。它还能转写音频和视频文件，设置中有用于姓名和零件号的词表。',
          '代码以 MIT 许可发布在 GitHub 的 [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)，官网是 [tuxtalk.app](https://tuxtalk.app)。“关于”页面写的是 Ron Brand，他自称以改装露营车为生，不是程序员。语音控制、语音编辑和屏幕上显示文字被项目归为 Labs 功能，开启前保持关闭。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**TuxTalk 可从 GitHub Releases 下载，或从软件源安装；各个安装包里是同一个应用。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': '任意 Linux（x86-64）',
            '获取途径': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            '方式': 'Ubuntu、Mint、Debian',
            '获取途径': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            '方式': 'Fedora、RHEL、openSUSE',
            '获取途径': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm)，或 Fedora 上的 dnf 软件源',
          },
          {
            '方式': 'Arch',
            '获取途径': 'AUR 包 tuxtalk-appimage，或从源码构建的 tuxtalk',
          },
          {
            '方式': '官网',
            '获取途径': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            '方式': '隐私页面',
            '获取途径': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            '方式': '源代码',
            '获取途径': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: '评测版本：0.29.0，据 GitHub 发布页面于 2026 年 12 月 22 日发布，是查阅时最新的上游更新。按发布文件大小，AppImage 约 133 MB，.deb 和 .rpm 约 146 MB；语音模型另行下载。TuxTalk 免费；PromptQuorum 没有下载或运行这些安装包。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**README 列出的条件是使用 Wayland 或 X11 的 Linux 桌面、一个能用的麦克风，以及首次运行时的管理员密码；显卡是可选的。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': '使用 Wayland 或 X11 的 Linux，提到 GNOME、KDE Plasma、COSMIC、Sway、Hyprland、Cinnamon 等；仅限 64 位电脑',
          },
          {
            '项目': '权限',
            '来源的说法': '首次运行时输入一次管理员密码，用于热键辅助服务和输入权限',
          },
          {
            '项目': '音频',
            '来源的说法': '一个能用的麦克风',
          },
          {
            '项目': '显卡',
            '来源的说法': '可选：通过 Vulkan 使用 NVIDIA、AMD 或 Intel，或在 NVIDIA 上用 CUDA 运行 Whisper 模型',
          },
          {
            '项目': '可选的 AI 修正',
            '来源的说法': '开启时约占 3 GB 内存（内存不足 12 GB 的电脑会选用较小模型，约 1.5 GB）',
          },
          {
            '项目': '速度',
            '来源的说法': '据开发者计时，每分钟语音在处理器上约 2 秒，在 RTX 4070 Super 上为 0.2 秒',
          },
        ],
        note: '听写本身没有公布最低内存或处理器要求，所以在你的电脑上速度如何并不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自官网或 README，均未经测试。**',
        ],
        items: [
          '**按键。** 按住 F8 说话，点按 F9 用于长文本（双击进入免提），也可在设置中选择其他按键。',
          '**模型。** 默认 Parakeet，支持英语和另外 24 种欧洲语言；其他语言使用从 Tiny 到 Large-v3 的 Whisper；首次运行会为你的电脑选择一套配置。',
          '**自定义词表和文本片段。** 为姓名和零件号准备的词表、“fix that word”命令和文本快捷方式。',
          '**转写文件。** 把音频和视频文件转成文字或字幕；开发者表示字幕时间可能有一两秒的偏差。',
          '**可选的本地 AI。** 约 2.8 GB 的模型，用于修正“no wait”这类说到一半改口的情况，开启前保持关闭。',
          '**Labs。** 语音编辑、用语音控制应用和窗口、语音点击和鼠标网格，默认关闭，开发者称其尚未完成。',
          '**其他语言的语音命令。** 有德语语音命令，西班牙语和法语被描述为初步尝试。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私页面，语音模型在你的电脑上运行，你的音频和文字不会发送到任何地方；没有账号，也没有云端。** 最近的听写只保存在内存中，日志也不会记录你说的话，除非你自己开启。',
          '不过，TuxTalk 会联网下载模型（Parakeet 来自它自己的 GitHub 发布页，Whisper 和可选的 AI 模型来自 Hugging Face）、显卡引擎，并且每天一次向 GitHub 询问是否有新版本，此项可以关闭。在 Wayland 下，它默认通过剪贴板粘贴；选择“Keystroke Typing (No Clipboard)”可避免这一点。据网站自述，它不使用 Cookie，也没有跟踪。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Linux 桌面用户**：想在 Wayland 或 X11 下使用免费的离线听写，并带有按住说话的按键。',
          '**经常写消息或笔记的人**：希望文字能输入到任何应用，并用词表处理姓名。',
          '**有或没有显卡的用户**：据开发者介绍，Parakeet 在处理器上也很快。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 计时数据来自开发者的一台电脑，PromptQuorum 没有做听写测试。',
          '**隐私陈述。** 离线运行和不上传的说法没有对照代码或网络流量验证。',
          '**硬件需求。** 听写本身没有公布最低内存或处理器要求。',
          '**成熟度。** 项目更新很快，10 月 4 日以来发布了 26 个版本，查阅时还有一条用户报告尚未解决。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可': '免费／MIT',
            '主要区别': '桌面应用，在三个系统上通过快捷键粘贴本地 Whisper 或 Parakeet 的转写结果',
          },
          {
            '应用': '[Whispering](/zh/power-local-llm/whispering-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可': '免费／AGPL-3.0',
            '主要区别': '开源听写应用，可使用本地模型或云端转写',
          },
          {
            '应用': '[Vocalinux](/zh/power-local-llm/vocalinux-review)',
            '平台': 'Linux',
            '价格／许可': '免费／AGPL-3.0',
            '主要区别': 'Linux 听写工具，支持 whisper.cpp、VOSK 和 Parakeet 等多种引擎',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面上确认当前价格、许可和平台。以上均未与 TuxTalk 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'TuxTalk 不联网也能用吗？',
            a: '据隐私页面，语音模型下载完成后，拔掉网线也可以听写。模型在首次使用时下载。PromptQuorum 没有在离线状态下测试。',
          },
          {
            q: 'TuxTalk 为什么要我的管理员密码？',
            a: '安装页面说，首次运行会要求输入一次，用来设置热键辅助服务（一个读取键盘的小型系统服务，让按住说话在所有应用中可用），并允许向其他应用输入文字。',
          },
          {
            q: 'TuxTalk 需要显卡吗？',
            a: '不需要。开发者说 Parakeet 在处理器上就很快，在他的电脑上每分钟语音约 2 秒，显卡是可选的。',
          },
          {
            q: 'TuxTalk 支持哪些语言？',
            a: '据 README，Parakeet 支持英语和另外 24 种欧洲语言，Whisper 支持 99 种语言，包括 Parakeet 不支持的中文、日语、韩语和阿拉伯语。',
          },
          {
            q: 'TuxTalk 的最新版本是什么？',
            a: 'GitHub 上的最新版本是 [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0)，2026 年 12 月 22 日发布。查阅于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'TuxTalk 是一款更新很快的免费 Linux 听写应用，据开发者介绍，它在你的电脑上运行语音模型，并用按住说话键向任何应用输入文字。另一方面，首次运行需要管理员密码来安装读取键盘的服务，安装包仅限 x86-64，没有 Flatpak，没有公布最低硬件要求，其隐私和速度的说法在此均未测试。请先阅读隐私页面，然后用一段不敏感的文字试一次简短的听写。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[TuxTalk 官网](https://tuxtalk.app) — 产品概述和安装包，查阅于 2026 年 12 月 26 日。',
          '[TuxTalk 安装页面](https://tuxtalk.app/install.html) — 安装包、首次运行权限和卸载。',
          '[TuxTalk 隐私页面](https://tuxtalk.app/privacy.html) — 数据流向、下载和键盘辅助服务。',
          '[GitHub 上的 TuxTalk](https://github.com/ronb1964/TuxTalk) — README、MIT 许可、v0.29.0 版本和未解决的 issue。',
          '[TuxTalk 关于页面](https://tuxtalk.app/about.html) — 开发者信息。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy 评测](/zh/power-local-llm/handy-review) — 适用于 Mac、Windows 和 Linux 的免费听写应用。',
          '[Whispering 评测](/zh/power-local-llm/whispering-review) — 可用本地或云端转写的开源听写应用。',
          '[Vocalinux 评测](/zh/power-local-llm/vocalinux-review) — 支持多种本地引擎的 Linux 听写应用。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'TuxTalk 리뷰: 처음 실행하면 관리자 비밀번호를 요구합니다',
    seoTitle: 'TuxTalk 리뷰: 관리자 비밀번호와 키보드 도우미',
    intro: 'TuxTalk은 제작자에 따르면 음성을 내 컴퓨터에서 텍스트로 바꿔 사용 중인 앱에 입력해 주는 Linux용 무료 음성 받아쓰기 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, GitHub README, 릴리스 노트, 개인정보 페이지를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Linux용 무료 오프라인 받아쓰기 TuxTalk은 처음 실행할 때 키보드 도우미 설정을 위해 관리자 비밀번호를 요구합니다. x86-64 전용, Flatpak 없음, MIT 라이선스.',
    twitterDescription: 'Linux용 무료 오프라인 받아쓰기 TuxTalk은 처음 실행할 때 키보드 도우미 설정을 위해 관리자 비밀번호를 요구합니다. x86-64 전용, Flatpak 없음, MIT 라이선스.',
    audience: 'TuxTalk이 무엇을 설치하고 요구하는지, 어떤 언어와 하드웨어를 지원하는지, 무엇이 컴퓨터 밖으로 나가는지, 출처로 확인되지 않은 내용이 무엇인지 알고 싶은 Linux 사용자.',
    readTime: '약 7분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TuxTalk 리뷰',
    targetKeywords: [
      'TuxTalk 리뷰',
      'TuxTalk Linux',
      'TuxTalk 음성 받아쓰기',
      'tuxtalk.app',
      'TuxTalk 오프라인 음성 인식',
      'TuxTalk 관리자 비밀번호',
      'Linux 받아쓰기 Parakeet Whisper',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'NVIDIA GPU',
      'RTX 4070 Super',
    ],
    leadAnswerBlock: '**TuxTalk(버전 0.29.0, 2026년 12월 22일 공개)은 제작자에 따르면 음성 모델을 내 컴퓨터에서 실행하는 MIT 라이선스 무료 Linux 음성 받아쓰기 앱이며, 처음 실행할 때 키보드 도우미를 설정하기 위해 관리자 비밀번호를 요구합니다.** 동작에 관한 설명은 모두 제작자 본인의 주장이며, PromptQuorum은 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'TuxTalk으로 받아쓰기를 시작하려면 무엇이 필요한가요?',
        answer: '64비트 Linux PC, 작동하는 마이크, 그리고 처음 실행할 때 한 번 입력하는 관리자 비밀번호가 필요합니다. 제작자에 따르면 이것으로 키보드를 읽는 작은 시스템 서비스가 설정되어 누르고 말하기 키가 모든 앱에서 작동하고, 다른 앱에 입력할 수 있는 권한도 부여됩니다.',
        bullets: [
          'x86_64용 AppImage, .deb, .rpm 패키지가 있고 dnf 저장소와 AUR 패키지도 있습니다.',
          '기본 모델은 영어와 다른 유럽 24개 언어를 지원하는 NVIDIA의 Parakeet이며, 제작자에 따르면 OpenAI의 Whisper는 99개 언어를 지원합니다.',
          '개인정보 페이지에 따르면 음성과 텍스트는 어디로도 전송되지 않으며, 내려받는 것은 모델과 업데이트 확인뿐입니다.',
          '아직 Flatpak은 없으며 제작자가 설문을 진행 중입니다.',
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
        label: 'TuxTalk을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'TuxTalk이란?',
        anchor: 'what-is-tuxtalk',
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
            text: 'TuxTalk은 제작자에 따르면 음성을 내 컴퓨터에서 텍스트로 바꿔 포커스가 있는 앱에 입력해 주는 무료 Linux 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '제작자에 따르면 F8 같은 키를 누른 채 말하고 떼면 커서 위치에 텍스트가 나타나며, 설정할 때 관리자 비밀번호가 한 번 필요합니다.',
          },
        ],
        items: [
          '유지 관리: 버전 0.29.0은 2026년 12월 22일에 공개되었고 10월 4일 이후 26번째 버전이며, 저장소는 2025년 8월에 만들어졌습니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '설치: 64비트 PC용 AppImage, .deb, .rpm, Fedora용 dnf 저장소, Arch용 AUR 패키지. Flatpak은 아직 없습니다.',
          '모델: 기본은 Parakeet, 다른 언어는 Whisper. 교정용 로컬 AI 모델은 선택 사항이며 켜기 전까지 꺼져 있습니다.',
          '제작자: 공식 사이트에는 Ron Brand로 나와 있으며, 개인정보 페이지에는 회사 주소나 국가가 없습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, README, 릴리스 노트, 개인정보 페이지. 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 TuxTalk을 설치, 실행, 측정하지 않았습니다. 속도, 정확도, 개인정보에 관한 설명은 제작자 본인의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TuxTalk을 설치하기 전에',
        content: '**TuxTalk은 처음 실행할 때 관리자 비밀번호를 요구하고 키보드를 읽는 서비스를 설치하므로, 허용하기 전에 그 내용을 확인하세요.**',
        items: [
          '먼저 알아둘 점: [설치 페이지](https://tuxtalk.app/install.html)에 따르면 처음 실행할 때 한 번 관리자 비밀번호를 요구하며, 키보드를 읽는 유일한 부분인 단축키 도우미를 설정하고 다른 앱에 입력하는 권한을 부여합니다. systemd가 없는 시스템에서는 input 그룹을 사용하며 이때는 재시작이 필요합니다.',
          '주의: [개인정보 페이지](https://tuxtalk.app/privacy.html)에 따르면 도우미는 F 키, Esc, Pause, Scroll Lock, 오른쪽 Ctrl, 오른쪽 Alt, 그리고 Ctrl·왼쪽 Alt·Super와 함께 누른 단축키만 전달하고 입력한 글자나 숫자는 전달하지 않습니다. 키보드 옵션이 이 키 중 하나를 AltGr 키로 만드는 경우는 예외입니다.',
          '제한: 패키지는 64비트 PC(x86_64)용뿐이고 Flatpak은 아직 없으며, README에 따르면 Parakeet은 중국어, 일본어, 한국어, 아랍어를 지원하지 않아 이 언어들에는 Whisper가 필요합니다.',
          '알려진 문제: 2026년 12월 26일 기준으로 사용자 보고 이슈 하나가 열려 있었습니다. Arch, XFCE, 버전 0.29.0에서 마이크 “Error opening InputStream” 오류가 발생한다는 내용입니다([issue 84](https://github.com/ronb1964/TuxTalk/issues/84)).',
          '대안: [Handy](/ko/power-local-llm/handy-review), [Whispering](/ko/power-local-llm/whispering-review), [Vocalinux](/ko/power-local-llm/vocalinux-review).',
          '이 페이지가 더하는 것: 설치 시 권한, 언어 제한, 대안을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 TuxTalk을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-tuxtalk',
        title: 'TuxTalk이란?',
        content: [
          '**TuxTalk은 Linux용 받아쓰기 앱으로, 공식 사이트에 따르면 계정이나 클라우드 없이 내 컴퓨터에서 오프라인으로 동작합니다.** F8을 누른 채 말하고 떼면 입력되고, 긴 글에는 F9를 눌러 시작하고 다시 눌러 멈추며, F9를 두 번 누르면 핸즈프리 모드가 됩니다. 오디오와 영상 파일도 받아쓸 수 있고, 설정에는 이름과 부품 번호를 위한 단어 목록이 있습니다.',
          '코드는 MIT 라이선스로 GitHub의 [ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)에 공개되어 있고 사이트는 [tuxtalk.app](https://tuxtalk.app)입니다. 소개 페이지에는 Ron Brand가 나오는데, 본인은 캠퍼 밴을 만드는 일을 하며 프로그래머는 아니라고 밝힙니다. 음성 제어, 음성 편집, 화면에 단어 표시는 Labs 기능으로 분류되며 켜기 전까지 꺼져 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**TuxTalk은 GitHub Releases에서 내려받거나 저장소에서 설치하며, 모든 패키지가 같은 앱입니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': '모든 Linux(x86-64)',
            '입수 방법': '[TuxTalk-v0.29.0-x86_64.AppImage](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/TuxTalk-v0.29.0-x86_64.AppImage)',
          },
          {
            '방법': 'Ubuntu, Mint, Debian',
            '입수 방법': '[tuxtalk_0.29.0_amd64.deb](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk_0.29.0_amd64.deb)',
          },
          {
            '방법': 'Fedora, RHEL, openSUSE',
            '입수 방법': '[tuxtalk-0.29.0-1.x86_64.rpm](https://github.com/ronb1964/TuxTalk/releases/download/v0.29.0/tuxtalk-0.29.0-1.x86_64.rpm) 또는 Fedora의 dnf 저장소',
          },
          {
            '방법': 'Arch',
            '입수 방법': 'AUR 패키지 tuxtalk-appimage 또는 소스에서 빌드하는 tuxtalk',
          },
          {
            '방법': '웹사이트',
            '입수 방법': '[tuxtalk.app](https://tuxtalk.app)',
          },
          {
            '방법': '개인정보 페이지',
            '입수 방법': '[tuxtalk.app/privacy.html](https://tuxtalk.app/privacy.html)',
          },
          {
            '방법': '소스 코드',
            '입수 방법': '[github.com/ronb1964/TuxTalk](https://github.com/ronb1964/TuxTalk)',
          },
        ],
        note: '확인한 버전: 0.29.0. GitHub 릴리스 페이지에 따르면 2026년 12월 22일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. 릴리스 파일 크기는 AppImage가 약 133MB, .deb와 .rpm이 약 146MB이며 음성 모델은 따로 내려받습니다. TuxTalk은 무료이며, PromptQuorum은 패키지를 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**README가 제시하는 조건은 Wayland 또는 X11의 Linux 데스크톱, 작동하는 마이크, 처음 실행할 때의 관리자 비밀번호이며, 그래픽 카드는 선택 사항입니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Wayland 또는 X11의 Linux. GNOME, KDE Plasma, COSMIC, Sway, Hyprland, Cinnamon 등이 언급되며 64비트 PC 전용',
          },
          {
            '항목': '권한',
            '출처의 설명': '단축키 도우미와 입력 권한을 위해 처음 실행할 때 관리자 비밀번호 한 번',
          },
          {
            '항목': '오디오',
            '출처의 설명': '작동하는 마이크',
          },
          {
            '항목': '그래픽 카드',
            '출처의 설명': '선택 사항: Vulkan을 통한 NVIDIA, AMD, Intel, 또는 NVIDIA에서 Whisper 모델용 CUDA',
          },
          {
            '항목': '선택 사항인 AI 교정',
            '출처의 설명': '켜져 있을 때 메모리 약 3GB(12GB 미만 컴퓨터에서 선택되는 더 작은 모델은 약 1.5GB)',
          },
          {
            '항목': '속도',
            '출처의 설명': '제작자 측정으로 음성 1분당 프로세서에서 약 2초, RTX 4070 Super에서 0.2초',
          },
        ],
        note: '받아쓰기 자체에 필요한 최소 RAM이나 프로세서는 공개되어 있지 않아 내 컴퓨터에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트나 README에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**키.** 누른 채 말하는 F8, 긴 글을 위해 눌러서 시작·정지하는 F9(두 번 누르면 핸즈프리), 환경설정에서 고를 수 있는 다른 키.',
          '**모델.** 기본은 영어와 다른 유럽 24개 언어를 위한 Parakeet이고, 다른 언어에는 Tiny부터 Large-v3까지의 Whisper를 씁니다. 처음 실행할 때 컴퓨터에 맞는 구성이 선택됩니다.',
          '**내 단어와 스니펫.** 이름과 부품 번호를 위한 단어 목록, “fix that word” 명령, 텍스트 단축 입력.',
          '**파일 받아쓰기.** 오디오와 영상 파일을 텍스트나 자막으로 변환합니다. 제작자는 자막 타이밍이 1~2초 어긋날 수 있다고 말합니다.',
          '**선택 사항인 로컬 AI.** “no wait” 같은 말 바꿈을 교정하는 약 2.8GB 모델로, 켜기 전까지 꺼져 있습니다.',
          '**Labs.** 음성 편집, 앱과 창의 음성 제어, 음성 클릭, 마우스 격자. 기본은 꺼짐이며 제작자는 아직 완성되지 않았다고 설명합니다.',
          '**다른 언어의 음성 명령.** 독일어 음성 명령이 있고, 스페인어와 프랑스어는 첫 시도로 설명됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 페이지에 따르면 음성 모델은 내 컴퓨터에서 실행되며 오디오와 텍스트는 어디로도 전송되지 않습니다. 계정도 클라우드도 없습니다.** 최근 받아쓰기는 메모리에만 보관되고, 사용자가 켜지 않는 한 로그에 말한 내용이 기록되지 않습니다.',
          '다만 TuxTalk은 모델(Parakeet은 자체 GitHub 릴리스에서, Whisper와 선택 사항인 AI 모델은 Hugging Face에서)과 그래픽 엔진을 내려받기 위해, 그리고 하루에 한 번 새 버전이 있는지 GitHub에 묻기 위해 인터넷에 접속하며, 이는 끌 수 있습니다. Wayland에서는 기본적으로 클립보드를 통해 붙여넣으며 “Keystroke Typing (No Clipboard)”로 이를 피할 수 있습니다. 사이트 자체 설명에 따르면 쿠키와 추적을 사용하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 주장이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Linux 데스크톱 사용자**로, Wayland나 X11에서 누르고 말하는 키가 있는 무료 오프라인 받아쓰기를 원하는 분.',
          '**메시지나 메모를 많이 쓰는 분**으로, 어떤 앱에든 텍스트를 입력하고 이름용 단어 목록을 쓰고 싶은 분.',
          '**그래픽 카드가 있든 없든** 쓰고 싶은 분. 제작자에 따르면 Parakeet은 프로세서에서도 빠릅니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 측정값은 제작자의 컴퓨터 한 대에서 나온 것이며, PromptQuorum은 받아쓰기 테스트를 하지 않았습니다.',
          '**개인정보 주장.** 오프라인 동작과 업로드 없음 주장은 코드나 네트워크 트래픽으로 확인하지 않았습니다.',
          '**하드웨어 요구 사항.** 받아쓰기 자체에 필요한 최소 RAM이나 프로세서는 공개되어 있지 않습니다.',
          '**성숙도.** 10월 4일 이후 26개 버전이 나올 만큼 업데이트가 빠르며, 확인 시점에 사용자 보고 이슈 하나가 열려 있었습니다.',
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
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '세 운영체제에서 단축키로 로컬 Whisper나 Parakeet 변환 결과를 붙여넣는 데스크톱 앱',
          },
          {
            '앱': '[Whispering](/ko/power-local-llm/whispering-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '로컬 모델 또는 클라우드 음성 인식을 쓸 수 있는 오픈소스 받아쓰기 앱',
          },
          {
            '앱': '[Vocalinux](/ko/power-local-llm/vocalinux-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': 'whisper.cpp, VOSK, Parakeet 등 여러 엔진을 쓰는 Linux 받아쓰기',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요. TuxTalk과 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'TuxTalk은 인터넷 없이 작동하나요?',
            a: '개인정보 페이지에 따르면 음성 모델을 내려받은 뒤에는 인터넷을 끊고도 받아쓰기할 수 있습니다. 모델은 처음 사용할 때 내려받습니다. PromptQuorum은 오프라인에서 테스트하지 않았습니다.',
          },
          {
            q: 'TuxTalk은 왜 관리자 비밀번호를 요구하나요?',
            a: '설치 페이지에 따르면 처음 실행할 때 한 번, 키보드를 읽는 작은 시스템 서비스인 단축키 도우미를 설정해 누르고 말하기가 모든 앱에서 작동하게 하고, 다른 앱에 입력하는 것을 허용하기 위해 요구합니다.',
          },
          {
            q: 'TuxTalk에 그래픽 카드가 필요한가요?',
            a: '아니요. 제작자는 Parakeet이 프로세서에서도 빠르다고 말하며, 본인 컴퓨터에서는 음성 1분당 약 2초입니다. 그래픽 카드는 선택 사항입니다.',
          },
          {
            q: 'TuxTalk은 어떤 언어를 지원하나요?',
            a: 'README에 따르면 Parakeet은 영어와 다른 유럽 24개 언어를, Whisper는 Parakeet이 지원하지 않는 중국어, 일본어, 한국어, 아랍어를 포함한 99개 언어를 지원합니다.',
          },
          {
            q: 'TuxTalk의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 2026년 12월 22일에 공개된 [v0.29.0](https://github.com/ronb1964/TuxTalk/releases/tag/v0.29.0)입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'TuxTalk은 업데이트가 빠른 무료 Linux 받아쓰기 앱으로, 제작자에 따르면 음성 모델을 내 컴퓨터에서 실행하고 누르고 말하기 키로 어떤 앱에든 입력합니다. 반면 처음 실행할 때 키보드를 읽는 서비스를 위해 관리자 비밀번호가 필요하고, 패키지는 x86-64 전용이며, Flatpak이 없고, 최소 하드웨어 사양도 공개되어 있지 않으며, 개인정보와 속도에 관한 주장은 여기서 테스트하지 않았습니다. 먼저 개인정보 페이지를 읽고, 민감하지 않은 글로 짧게 받아쓰기를 해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[TuxTalk 웹사이트](https://tuxtalk.app) — 제품 개요와 패키지, 2026년 12월 26일 확인.',
          '[TuxTalk 설치 페이지](https://tuxtalk.app/install.html) — 패키지, 처음 실행 시 권한, 제거 방법.',
          '[TuxTalk 개인정보 페이지](https://tuxtalk.app/privacy.html) — 데이터 흐름, 내려받기, 키보드 도우미.',
          '[GitHub의 TuxTalk](https://github.com/ronb1964/TuxTalk) — README, MIT 라이선스, 릴리스 v0.29.0, 열려 있는 이슈.',
          '[TuxTalk 소개 페이지](https://tuxtalk.app/about.html) — 만든 사람.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy 리뷰](/ko/power-local-llm/handy-review) — Mac, Windows, Linux용 무료 받아쓰기 앱.',
          '[Whispering 리뷰](/ko/power-local-llm/whispering-review) — 로컬 또는 클라우드 음성 인식을 쓰는 오픈소스 받아쓰기 앱.',
          '[Vocalinux 리뷰](/ko/power-local-llm/vocalinux-review) — 여러 로컬 엔진을 쓰는 Linux 받아쓰기 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
