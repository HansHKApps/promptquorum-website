// Quobi Review: free dictation app with local speech and cleanup models, Linux build needs a very recent glibc (FeatureAppPost)
// Slug: quobi-review
// Companion to: handy-review, whispering-review, voicetypr-review, holdspeak-review
// Sources (all read 2026-12-26, no hands-on testing): quobi.ai (home, /privacy), github.com/Quobi-AI/Quobi (README, releases v0.3.1 published 2026-12-24
// and v0.2.0, assets and notes, open issues). robots.txt of quobi.ai read first (allows all). No price list; app free per website. The website names the
// operator only as "Quobi": no HQ country, no flag. No dollar or other currency figures, so no currency localisation. geo-translation: APPLIED
// (8 locales). ja/ko local example: none found. Website says Whisper, README and release notes say Parakeet: stated as unresolved in the text.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.quobi.ai',
    nugget: {
      angle: 'platform limits',
      fact: 'The v0.3.1 release notes say the Linux AppImage needs glibc 2.44 or newer (the README says 2.39 or newer) and v0.3.1 is Linux-only, so the Windows installer is still v0.2.0.',
      sourceUrl: 'https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Quobi Review: Linux Needs glibc 2.44 and the Windows Build Is Older',
    seoTitle: 'Quobi Review: Needs glibc 2.44; Windows Build Is Older',
    intro: 'Quobi is a free dictation app for Linux and Windows that, per its maker, turns a held hotkey and your voice into cleaned-up text at the cursor using speech and cleanup models that run on your own computer. This review reflects its website, privacy page, GitHub README and release notes read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Quobi, a free dictation app under AGPL-3.0, runs speech and text cleanup on your computer. Its newest Linux build needs a very recent glibc; Windows lags.',
    twitterDescription: 'Quobi, a free dictation app under AGPL-3.0, runs speech and text cleanup on your computer. Its newest Linux build needs a very recent glibc; Windows lags.',
    audience: 'People who want to know whether Quobi runs on their Linux distribution or Windows PC, what its newest release changed, what data leaves the machine and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Quobi review',
    targetKeywords: [
      'quobi review',
      'quobi dictation',
      'quobi.ai',
      'quobi voice dictation',
      'quobi quill model',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi (version 0.3.1, released 24 December 2026) is a free, open-source dictation app whose speech recognition and text cleanup, per its maker, run on your own computer.** The newest release is Linux-only and needs a very recent glibc, so Windows users are on an older build, and every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Will Quobi run on my computer?',
        answer: 'On Linux only if your distribution has a very recent glibc: the 0.3.1 release notes say 2.44 or newer, the README says 2.39 or newer, and older systems must build from source. On Windows 10 or 11 (64-bit) you get the older 0.2.0 installer, because 0.3.1 has no Windows build.',
        bullets: [
          'Downloads: a Linux AppImage (v0.3.1) and a Windows installer (v0.2.0).',
          'Per the README, speech recognition runs on the CPU and cleanup uses Vulkan on any GPU or falls back to the CPU.',
          'Per the privacy page, there is no account and no analytics, and optional cloud transcription is off by default.',
          'Android is listed as coming soon, and no Mac build is listed.',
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
        label: 'Before You Install Quobi',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Quobi?',
        anchor: 'what-is-quobi',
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
            text: 'Quobi is a free dictation app that types what you say at the cursor, with a speech model and a small cleanup model running on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'You hold a hotkey, speak and let go, and according to the project the audio is transcribed locally and tidied by a small language model before the text appears where your cursor is.',
          },
        ],
        items: [
          'Maintenance: version 0.3.1 was published on 24 December 2026 and the previous release, 0.3.0, on 18 December; no stale-project warning applies.',
          'Platforms: Linux (x86-64 AppImage) and Windows 10 or 11 (64-bit installer); the Windows installer is still v0.2.0.',
          'Models: NVIDIA Parakeet for speech per the README and release notes, and Quill, a fine-tuned cleanup model in three sizes.',
          'License: AGPL-3.0 for the app, Apache-2.0 for the Quill weights, and a commercial license on request per the README.',
          'Basis: website, privacy page, README and release notes, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Quobi. Speed, accuracy and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Quobi',
        content: '**Check your Linux distribution first: the newest Quobi AppImage needs a very recent glibc, and Windows users are still on the older 0.2.0 build.**',
        items: [
          'What the website does not lead with: the [0.3.1 release notes](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) say the AppImage needs glibc 2.44 or newer, which they equate with a current rolling-release distribution such as Arch, while the README says 2.39 or newer; older systems must build from source.',
          'Known limit: the 0.3.1 release is Linux-only, so the Windows installer remains the [0.2.0 build](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0); Android is listed as coming soon and no Mac build is listed.',
          'Be careful: the website says the speech step uses Whisper, while the README and release notes name NVIDIA Parakeet; on Linux the optional developer API lets other apps on your network send audio or text to Quobi, and the privacy page says optional cloud transcription, if you switch it on with your own key, sends that audio to the provider you choose.',
          'Alternatives: [Handy](/power-local-llm/handy-review), [Whispering](/power-local-llm/whispering-review) or [VoiceTypr](/power-local-llm/voicetypr-review).',
          'What this page adds: the platform limits and the conflicting model statements in one place, with the maker’s own claims attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Quobi.',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'What Is Quobi?',
        content: [
          '**Quobi is open-source voice dictation: you hold a hotkey, talk, release it, and, per the maker, cleaned-up text is typed at your cursor.** The README describes NVIDIA Parakeet for speech-to-text through sherpa-onnx on the CPU, and Quill, a fine-tuned cleanup model based on Qwen3.5 in 0.8B, 2B and 4B sizes, run through llama.cpp. Cleanup has three modes (Verbatim, Tidy and Formatted).',
          'The project is published at [quobi.ai](https://www.quobi.ai) and on GitHub as [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi). Version 0.3.0 added a dictation API for other apps, and 0.3.1 changed how long recordings are cut and made the “scratch that” command stricter. The website and privacy page name the operator only as “Quobi”, with a contact address at privacy@quobi.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Quobi is downloaded from its GitHub releases, with an AppImage for Linux and an installer for Windows.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Linux (x86-64)',
            'How to get it': '[Quobi-x86_64.AppImage, v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            Option: 'Windows 10 or 11 (64-bit)',
            'How to get it': '[Quobi_0.2.0_x64-setup.exe, v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            Option: 'Mac',
            'How to get it': 'No build listed',
          },
          {
            Option: 'Android',
            'How to get it': 'Listed as coming soon',
          },
          {
            Option: 'Website',
            'How to get it': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            Option: 'Privacy page',
            'How to get it': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: 'Version reviewed: 0.3.1, published on 24 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The AppImage is about 187 MiB and the Windows installer about 55 MiB per the release asset sizes; the speech model and a cleanup model download on first run. The website says the app is free with no account. PromptQuorum did not download or run the files.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources publish no minimum RAM figure and no model download size; the Linux build has a strict glibc requirement.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Linux',
            'What the sources say': 'x86-64 AppImage; glibc 2.44 or newer per the 0.3.1 release notes, 2.39 or newer per the README',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 or 11, 64-bit, installer; the newest build is 0.2.0',
          },
          {
            Item: 'Speech step',
            'What the sources say': 'Runs on the CPU, no GPU needed, per the README',
          },
          {
            Item: 'Cleanup step',
            'What the sources say': 'Vulkan on any GPU, or CPU only; the 0.8B Quill size runs on any CPU, per the release notes',
          },
          {
            Item: 'Wayland hotkeys',
            'What the sources say': 'Membership of the `input` group is needed for the evdev hotkey backend, per the release notes',
          },
        ],
        note: 'No RAM or disk minimum is published, so speed on your computer is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, README or release notes; none has been tested.**',
        ],
        items: [
          '**Hold-to-talk dictation.** Hold a hotkey, speak, release, and the cleaned text is typed at the cursor.',
          '**Local cleanup model.** Quill in 0.8B, 2B or 4B sizes, with Verbatim, Tidy and Formatted modes and one Cleanup on/off switch in 0.3.1.',
          '**Languages.** English by default with Parakeet v2; Parakeet v3 covers 25 languages with automatic detection, per the README.',
          '**Dictation API.** On Linux, other apps on your network can send audio or text and get cleaned text back, per the README.',
          '**Checked model files.** Quobi checks a model’s SHA-256 before loading it, per the README.',
          '**Optional cloud transcription.** Off by default and switched on with your own provider key, per the privacy page.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the website and README, speech recognition and cleanup run on your own CPU or GPU, and the README says nothing in the dictation path touches the network.** The website adds that there is no account and no tracking and that the app works without an internet connection.',
          'The [privacy page](https://www.quobi.ai/privacy) says the website sets no cookies and runs no analytics, though its host keeps standard server logs, and that downloads from GitHub and Hugging Face are ordinary requests those services may log. It also says the app has no accounts, analytics or crash reporting, and that optional cloud transcription, if you turn it on with your own key, sends only that request’s audio to the provider you pick.',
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
          '**Linux users on a current rolling-release distribution** who want hold-to-talk dictation with local models.',
          '**Windows 10 or 11 users** who accept the older 0.2.0 installer.',
          '**Developers** who want a local dictation service other apps on their network can call.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The project publishes no benchmark and PromptQuorum ran no dictation.',
          '**Privacy statements.** The no-network and no-telemetry claims were not checked against the code or network traffic.',
          '**Speech model.** The website says Whisper, while the README and release notes say Parakeet; the sources do not explain the difference.',
          '**Hardware needs.** No RAM or disk minimum and no model download size are published, and the glibc requirement differs between the README and the release notes.',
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
            'Key difference': 'Desktop dictation with local Whisper or Parakeet models and a shortcut',
          },
          {
            App: '[Whispering](/power-local-llm/whispering-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Dictation with local models or a cloud service you choose',
          },
          {
            App: '[VoiceTypr](/power-local-llm/voicetypr-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'One-time paid / AGPL-3.0',
            'Key difference': 'Dictation with local Whisper and Parakeet models, cloud options opt-in',
          },
          {
            App: '[HoldSpeak](/power-local-llm/holdspeak-review)',
            Platforms: 'Mac (Apple Silicon)',
            'Price / license': 'Free / MIT',
            'Key difference': 'Menu bar dictation with local Parakeet or Whisper',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Quobi.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Quobi work without internet?',
            a: 'The website says it works without an internet connection, and the models download on first run. PromptQuorum has not tested Quobi with the network off.',
          },
          {
            q: 'What license does Quobi use?',
            a: 'The README states AGPL-3.0 for the application and Apache-2.0 for the Quill cleanup models, with a commercial license available for closed-source use. This is not legal advice.',
          },
          {
            q: 'Is Quobi free?',
            a: 'The website says it is free with no account. A commercial license for closed-source use is mentioned in the README, with no price found.',
          },
          {
            q: 'Who makes Quobi?',
            a: 'The website and privacy page name only “Quobi”, with no legal entity, postal address or country, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of Quobi?',
            a: 'The latest release is [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1), published on 24 December 2026 for Linux only. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Quobi is a fast-moving, free dictation app that, per its maker, keeps speech recognition and cleanup on your own computer and documents what it does with data on a short privacy page. Against that, the newest Linux build needs a very recent glibc, the Windows installer is two releases behind, no Mac build exists, the website and README disagree about the speech model, and none of its privacy or accuracy claims was tested here. Check your glibc version first, and try it on non-sensitive dictation before relying on it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Quobi website](https://www.quobi.ai) — product summary and platforms, read 26 December 2026.',
          '[Quobi privacy page](https://www.quobi.ai/privacy) — data handling for the website, downloads and the app.',
          '[Quobi on GitHub](https://github.com/Quobi-AI/Quobi) — README with models, license and API.',
          '[Quobi release v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — release notes, glibc requirement and downloads.',
          '[Quobi release v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — the latest Windows installer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy Review](/power-local-llm/handy-review) — a free desktop dictation app with local models.',
          '[Whispering Review](/power-local-llm/whispering-review) — dictation with local models or a cloud service you choose.',
          '[VoiceTypr Review](/power-local-llm/voicetypr-review) — a Mac and Windows dictation app with local models.',
          '[HoldSpeak Review](/power-local-llm/holdspeak-review) — Mac menu bar dictation with local models.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Quobi Review: Linux Needs glibc 2.44 and the Windows Build Is Older',
      description: 'Quobi review: free dictation app for Linux and Windows with local speech and cleanup models. glibc requirement, older Windows build, license, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/quobi-review',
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
        audienceType: 'People evaluating a dictation app that runs speech and cleanup models locally',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Quobi',
          url: 'https://www.quobi.ai',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Linux, Windows',
          softwareVersion: '0.3.1',
          license: 'https://www.gnu.org/licenses/agpl-3.0.html',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/quobi-review',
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
          name: 'Quobi Review',
          item: 'https://www.promptquorum.com/power-local-llm/quobi-review',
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
    title: 'Quobi-Rezension: Linux braucht glibc 2.44, der Windows-Build ist älter',
    seoTitle: 'Quobi-Rezension: Braucht glibc 2.44, Windows-Build älter',
    intro: 'Quobi ist eine kostenlose Diktier-App für Linux und Windows, die laut Hersteller gehaltene Taste und Stimme mit Sprach- und Bereinigungsmodellen, die auf Ihrem eigenen Rechner laufen, in aufgeräumten Text am Cursor verwandelt. Diese Rezension gibt Website, Datenschutzseite, GitHub-README und Release-Notizen wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Quobi, kostenlose Diktier-App unter AGPL-3.0, führt Spracherkennung und Textbereinigung lokal aus. Der neue Linux-Build braucht ein sehr aktuelles glibc.',
    twitterDescription: 'Quobi, kostenlose Diktier-App unter AGPL-3.0, führt Spracherkennung und Textbereinigung lokal aus. Der neue Linux-Build braucht ein sehr aktuelles glibc.',
    audience: 'Menschen, die wissen möchten, ob Quobi auf ihrer Linux-Distribution oder ihrem Windows-PC läuft, was das neueste Release geändert hat, welche Daten den Rechner verlassen und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Quobi Rezension',
    targetKeywords: [
      'quobi rezension',
      'quobi diktieren',
      'quobi.ai',
      'quobi sprachdiktat',
      'quobi quill modell',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi (Version 0.3.1, veröffentlicht am 24. Dezember 2026) ist eine kostenlose Open-Source-Diktier-App, deren Spracherkennung und Textbereinigung laut Hersteller auf Ihrem eigenen Rechner laufen.** Das neueste Release gibt es nur für Linux und es braucht ein sehr aktuelles glibc, sodass Windows-Nutzer einen älteren Build haben; jedes hier beschriebene Verhalten ist die Aussage des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Läuft Quobi auf meinem Rechner?',
        answer: 'Unter Linux nur, wenn Ihre Distribution ein sehr aktuelles glibc hat: Die Release-Notizen zu 0.3.1 nennen 2.44 oder neuer, die README 2.39 oder neuer; ältere Systeme müssen aus dem Quellcode bauen. Unter Windows 10 oder 11 (64 Bit) erhalten Sie den älteren 0.2.0-Installer, weil es für 0.3.1 keinen Windows-Build gibt.',
        bullets: [
          'Downloads: ein Linux-AppImage (v0.3.1) und ein Windows-Installer (v0.2.0).',
          'Laut README läuft die Spracherkennung auf der CPU, die Bereinigung nutzt Vulkan auf jeder GPU oder weicht auf die CPU aus.',
          'Laut Datenschutzseite gibt es kein Konto und keine Analyse, optionale Cloud-Transkription ist standardmäßig aus.',
          'Android ist als „kommt bald“ angekündigt, ein Mac-Build ist nicht aufgeführt.',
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
        label: 'Vor der Installation von Quobi',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Quobi?',
        anchor: 'what-is-quobi',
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
            text: 'Quobi ist eine kostenlose Diktier-App, die das Gesprochene am Cursor tippt, mit einem Sprachmodell und einem kleinen Bereinigungsmodell auf Ihrem eigenen Rechner.',
          },
          {
            type: 'plain-terms',
            text: 'Sie halten eine Taste, sprechen und lassen los; laut Projekt wird das Audio lokal transkribiert und von einem kleinen Sprachmodell geglättet, bevor der Text an Ihrem Cursor erscheint.',
          },
        ],
        items: [
          'Pflege: Version 0.3.1 erschien am 24. Dezember 2026, das vorige Release 0.3.0 am 18. Dezember; keine Warnung vor einem veralteten Projekt.',
          'Plattformen: Linux (x86-64-AppImage) und Windows 10 oder 11 (64-Bit-Installer); der Windows-Installer ist noch v0.2.0.',
          'Modelle: NVIDIA Parakeet für Sprache laut README und Release-Notizen und Quill, ein feinabgestimmtes Bereinigungsmodell in drei Größen.',
          'Lizenz: AGPL-3.0 für die App, Apache-2.0 für die Quill-Gewichte, laut README auf Anfrage eine kommerzielle Lizenz.',
          'Grundlage: Website, Datenschutzseite, README und Release-Notizen, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Quobi weder installiert, ausgeführt noch gemessen. Aussagen zu Tempo, Genauigkeit und Datenschutz sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Quobi',
        content: '**Prüfen Sie zuerst Ihre Linux-Distribution: Das neueste Quobi-AppImage braucht ein sehr aktuelles glibc, und Windows-Nutzer haben noch den älteren Build 0.2.0.**',
        items: [
          'Was die Website nicht vorne nennt: Die [Release-Notizen zu 0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) sagen, das AppImage brauche glibc 2.44 oder neuer, was sie mit einer aktuellen Rolling-Release-Distribution wie Arch gleichsetzen; die README nennt 2.39 oder neuer; ältere Systeme müssen aus dem Quellcode bauen.',
          'Bekannte Grenze: Das Release 0.3.1 gibt es nur für Linux, der Windows-Installer bleibt der [Build 0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0); Android ist als „kommt bald“ angekündigt, ein Mac-Build fehlt.',
          'Vorsicht: Die Website nennt für den Sprachschritt Whisper, README und Release-Notizen nennen NVIDIA Parakeet; unter Linux erlaubt die optionale Entwickler-API anderen Apps im Netzwerk, Audio oder Text an Quobi zu schicken, und laut Datenschutzseite geht das Audio bei eingeschalteter optionaler Cloud-Transkription mit eigenem Schlüssel an den gewählten Anbieter.',
          'Alternativen: [Handy](/de/power-local-llm/handy-review), [Whispering](/de/power-local-llm/whispering-review) oder [VoiceTypr](/de/power-local-llm/voicetypr-review).',
          'Was diese Seite ergänzt: die Plattformgrenzen und die widersprüchlichen Modellangaben an einem Ort, mit den Aussagen des Herstellers als solche gekennzeichnet.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Quobi weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'Was ist Quobi?',
        content: [
          '**Quobi ist ein quelloffenes Sprachdiktat: Sie halten eine Taste, sprechen, lassen los, und laut Hersteller wird bereinigter Text an Ihrem Cursor getippt.** Die README beschreibt NVIDIA Parakeet für Sprache-zu-Text über sherpa-onnx auf der CPU und Quill, ein feinabgestimmtes Bereinigungsmodell auf Basis von Qwen3.5 in den Größen 0,8B, 2B und 4B, ausgeführt über llama.cpp. Die Bereinigung hat drei Modi (Verbatim, Tidy und Formatted).',
          'Das Projekt erscheint auf [quobi.ai](https://www.quobi.ai) und auf GitHub als [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi). Version 0.3.0 brachte eine Diktier-API für andere Apps, und 0.3.1 änderte, wie lange Aufnahmen geschnitten werden, und machte den Befehl „Scratch that“ strenger. Website und Datenschutzseite nennen den Betreiber nur „Quobi“, mit der Kontaktadresse privacy@quobi.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Quobi wird von den GitHub-Releases geladen, mit einem AppImage für Linux und einem Installer für Windows.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'Linux (x86-64)',
            'So erhalten Sie sie': '[Quobi-x86_64.AppImage, v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            Option: 'Windows 10 oder 11 (64 Bit)',
            'So erhalten Sie sie': '[Quobi_0.2.0_x64-setup.exe, v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            Option: 'Mac',
            'So erhalten Sie sie': 'Kein Build aufgeführt',
          },
          {
            Option: 'Android',
            'So erhalten Sie sie': 'Als „kommt bald“ angekündigt',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            Option: 'Datenschutzseite',
            'So erhalten Sie sie': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie sie': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: 'Geprüfte Version: 0.3.1, laut GitHub-Release-Seite am 24. Dezember 2026 veröffentlicht; das ist die jüngste Aktualisierung zum Prüfzeitpunkt. Laut Größen der Release-Dateien ist das AppImage etwa 187 MiB und der Windows-Installer etwa 55 MiB groß; das Sprachmodell und ein Bereinigungsmodell werden beim ersten Start geladen. Die Website nennt die App kostenlos und ohne Konto. PromptQuorum hat die Dateien weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen weder einen RAM-Mindestwert noch die Größe der Modell-Downloads; der Linux-Build hat eine strenge glibc-Anforderung.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Linux',
            'Was die Quellen sagen': 'x86-64-AppImage; glibc 2.44 oder neuer laut Release-Notizen zu 0.3.1, 2.39 oder neuer laut README',
          },
          {
            Punkt: 'Windows',
            'Was die Quellen sagen': 'Windows 10 oder 11, 64 Bit, Installer; der neueste Build ist 0.2.0',
          },
          {
            Punkt: 'Sprachschritt',
            'Was die Quellen sagen': 'Läuft laut README auf der CPU, keine GPU nötig',
          },
          {
            Punkt: 'Bereinigungsschritt',
            'Was die Quellen sagen': 'Vulkan auf jeder GPU oder nur CPU; laut Release-Notizen läuft die Quill-Größe 0,8B auf jeder CPU',
          },
          {
            Punkt: 'Wayland-Tastenkürzel',
            'Was die Quellen sagen': 'Laut Release-Notizen ist für das evdev-Backend die Mitgliedschaft in der Gruppe `input` nötig',
          },
        ],
        note: 'Es wird kein RAM- oder Speicher-Mindestwert veröffentlicht, daher ist das Tempo auf Ihrem Rechner unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus Website, README oder Release-Notizen; nichts davon wurde getestet.**',
        ],
        items: [
          '**Diktat per Halten-und-Sprechen.** Taste halten, sprechen, loslassen, und der bereinigte Text wird am Cursor getippt.',
          '**Lokales Bereinigungsmodell.** Quill in den Größen 0,8B, 2B oder 4B, mit den Modi Verbatim, Tidy und Formatted und in 0.3.1 einem Ein/Aus-Schalter für die Bereinigung.',
          '**Sprachen.** Englisch standardmäßig mit Parakeet v2; Parakeet v3 deckt laut README 25 Sprachen mit automatischer Erkennung ab.',
          '**Diktier-API.** Unter Linux können andere Apps im Netzwerk Audio oder Text senden und bereinigten Text zurückerhalten, laut README.',
          '**Geprüfte Modelldateien.** Quobi prüft laut README die SHA-256-Summe eines Modells vor dem Laden.',
          '**Optionale Cloud-Transkription.** Laut Datenschutzseite standardmäßig aus und mit eigenem Anbieterschlüssel einschaltbar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website und README laufen Spracherkennung und Bereinigung auf Ihrer eigenen CPU oder GPU, und die README sagt, nichts im Diktierpfad berühre das Netzwerk.** Die Website fügt hinzu, es gebe kein Konto und kein Tracking und die App funktioniere ohne Internetverbindung.',
          'Die [Datenschutzseite](https://www.quobi.ai/privacy) sagt, die Website setze keine Cookies und nutze keine Analyse, ihr Host führe aber übliche Server-Protokolle, und Downloads von GitHub und Hugging Face seien gewöhnliche Anfragen, die diese Dienste protokollieren können. Sie sagt außerdem, die App habe keine Konten, keine Analyse und keine Absturzberichte, und optionale Cloud-Transkription sende bei Aktivierung mit eigenem Schlüssel nur das Audio der jeweiligen Anfrage an den gewählten Anbieter.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Linux-Nutzer mit aktueller Rolling-Release-Distribution**, die Diktat per Halten-und-Sprechen mit lokalen Modellen wollen.',
          '**Windows-10- oder -11-Nutzer**, die den älteren 0.2.0-Installer akzeptieren.',
          '**Entwickler**, die einen lokalen Diktierdienst wollen, den andere Apps im Netzwerk aufrufen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Das Projekt veröffentlicht keinen Benchmark, und PromptQuorum hat nicht diktiert.',
          '**Datenschutzaussagen.** Die Angaben zu fehlendem Netzwerkzugriff und fehlender Telemetrie wurden nicht an Code oder Netzwerkverkehr geprüft.',
          '**Sprachmodell.** Die Website nennt Whisper, README und Release-Notizen nennen Parakeet; die Quellen erklären den Unterschied nicht.',
          '**Hardwarebedarf.** Kein RAM- oder Speicher-Mindestwert und keine Größe der Modell-Downloads werden veröffentlicht, und die glibc-Anforderung weicht zwischen README und Release-Notizen ab.',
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
            'Wichtigster Unterschied': 'Desktop-Diktat mit lokalen Whisper- oder Parakeet-Modellen und Tastenkürzel',
          },
          {
            App: '[Whispering](/de/power-local-llm/whispering-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl',
          },
          {
            App: '[VoiceTypr](/de/power-local-llm/voicetypr-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Einmalig kostenpflichtig / AGPL-3.0',
            'Wichtigster Unterschied': 'Diktat mit lokalen Whisper- und Parakeet-Modellen, Cloud-Optionen nur auf Wunsch',
          },
          {
            App: '[HoldSpeak](/de/power-local-llm/holdspeak-review)',
            Plattformen: 'Mac (Apple Silicon)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Menüleisten-Diktat mit lokalem Parakeet oder Whisper',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite. Keine der Apps wurde gegen Quobi getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Quobi ohne Internet?',
            a: 'Die Website sagt, es funktioniere ohne Internetverbindung, und die Modelle werden beim ersten Start geladen. PromptQuorum hat Quobi nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Welche Lizenz hat Quobi?',
            a: 'Die README nennt AGPL-3.0 für die Anwendung und Apache-2.0 für die Quill-Bereinigungsmodelle, mit einer kommerziellen Lizenz für Closed-Source-Nutzung. Das ist keine Rechtsberatung.',
          },
          {
            q: 'Ist Quobi kostenlos?',
            a: 'Die Website nennt es kostenlos und ohne Konto. Eine kommerzielle Lizenz für Closed-Source-Nutzung wird in der README erwähnt, einen Preis fanden wir nicht.',
          },
          {
            q: 'Wer macht Quobi?',
            a: 'Website und Datenschutzseite nennen nur „Quobi“, ohne Rechtsträger, Anschrift oder Land, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Was ist die neueste Version von Quobi?',
            a: 'Das neueste Release ist [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1), am 24. Dezember 2026 nur für Linux veröffentlicht. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Quobi ist eine schnell wachsende, kostenlose Diktier-App, die laut Hersteller Spracherkennung und Bereinigung auf Ihrem eigenen Rechner hält und ihren Umgang mit Daten auf einer kurzen Datenschutzseite beschreibt. Dagegen stehen ein neuer Linux-Build mit sehr aktuellem glibc, ein Windows-Installer, der zwei Releases zurückliegt, ein fehlender Mac-Build, widersprüchliche Angaben zum Sprachmodell zwischen Website und README und Datenschutz- und Genauigkeitsaussagen, die hier nicht getestet wurden. Prüfen Sie zuerst Ihre glibc-Version und probieren Sie es mit unkritischem Diktat, bevor Sie sich darauf verlassen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Quobi-Website](https://www.quobi.ai) — Produktübersicht und Plattformen, gelesen am 26. Dezember 2026.',
          '[Quobi-Datenschutzseite](https://www.quobi.ai/privacy) — Datenverarbeitung bei Website, Downloads und App.',
          '[Quobi auf GitHub](https://github.com/Quobi-AI/Quobi) — README mit Modellen, Lizenz und API.',
          '[Quobi-Release v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — Release-Notizen, glibc-Anforderung und Downloads.',
          '[Quobi-Release v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — der neueste Windows-Installer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Handy-Rezension](/de/power-local-llm/handy-review) — eine kostenlose Desktop-Diktier-App mit lokalen Modellen.',
          '[Whispering-Rezension](/de/power-local-llm/whispering-review) — Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl.',
          '[VoiceTypr-Rezension](/de/power-local-llm/voicetypr-review) — eine Diktier-App für Mac und Windows mit lokalen Modellen.',
          '[HoldSpeak-Rezension](/de/power-local-llm/holdspeak-review) — Menüleisten-Diktat für den Mac mit lokalen Modellen.',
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
    title: 'Análisis de Quobi: Linux exige glibc 2.44 y la versión de Windows es más antigua',
    seoTitle: 'Quobi: exige glibc 2.44 y su versión de Windows es antigua',
    intro: 'Quobi es una app de dictado gratuita para Linux y Windows que, según su creador, convierte una tecla mantenida y tu voz en texto depurado en el cursor, con modelos de voz y de limpieza que se ejecutan en tu propio ordenador. Este análisis recoge su web, página de privacidad, README de GitHub y notas de versión, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Quobi, app de dictado gratuita con AGPL-3.0, ejecuta voz y limpieza de texto en tu ordenador. Su build de Linux exige una glibc muy reciente.',
    twitterDescription: 'Quobi, app de dictado gratuita con AGPL-3.0, ejecuta voz y limpieza de texto en tu ordenador. Su build de Linux exige una glibc muy reciente.',
    audience: 'Personas que quieren saber si Quobi funciona en su distribución de Linux o su PC con Windows, qué cambió la última versión, qué datos salen del equipo y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Quobi',
    targetKeywords: [
      'análisis quobi',
      'quobi dictado',
      'quobi.ai',
      'quobi dictado por voz',
      'quobi modelo quill',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi (versión 0.3.1, publicada el 24 de diciembre de 2026) es una app de dictado gratuita y de código abierto cuyo reconocimiento de voz y limpieza del texto, según su creador, se ejecutan en tu propio ordenador.** La última versión es solo para Linux y exige una glibc muy reciente, así que los usuarios de Windows tienen una versión más antigua; todo lo descrito aquí es una declaración del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Funcionará Quobi en mi ordenador?',
        answer: 'En Linux solo si tu distribución tiene una glibc muy reciente: las notas de la 0.3.1 dicen 2.44 o superior, el README 2.39 o superior, y los sistemas más antiguos deben compilar desde el código fuente. En Windows 10 u 11 (64 bits) obtienes el instalador antiguo 0.2.0, porque la 0.3.1 no tiene build para Windows.',
        bullets: [
          'Descargas: un AppImage para Linux (v0.3.1) y un instalador para Windows (v0.2.0).',
          'Según el README, el reconocimiento de voz se ejecuta en la CPU y la limpieza usa Vulkan en cualquier GPU o recurre a la CPU.',
          'Según la página de privacidad, no hay cuenta ni analítica, y la transcripción en la nube opcional viene desactivada.',
          'Android figura como «próximamente» y no se lista ningún build para Mac.',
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
        label: 'Antes de instalar Quobi',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Quobi?',
        anchor: 'what-is-quobi',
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
            text: 'Quobi es una app de dictado gratuita que escribe lo que dices en el cursor, con un modelo de voz y un pequeño modelo de limpieza en tu propio ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'Mantienes una tecla, hablas y la sueltas; según el proyecto, el audio se transcribe en local y un pequeño modelo de lenguaje lo pule antes de que el texto aparezca en el cursor.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.3.1 se publicó el 24 de diciembre de 2026 y la anterior, 0.3.0, el 18 de diciembre; no se aplica ninguna advertencia de proyecto abandonado.',
          'Plataformas: Linux (AppImage x86-64) y Windows 10 u 11 (instalador de 64 bits); el instalador de Windows sigue siendo la v0.2.0.',
          'Modelos: NVIDIA Parakeet para la voz según el README y las notas de versión, y Quill, un modelo de limpieza ajustado en tres tamaños.',
          'Licencia: AGPL-3.0 para la app, Apache-2.0 para los pesos de Quill y licencia comercial bajo petición según el README.',
          'Base: web, página de privacidad, README y notas de versión, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Quobi. Las afirmaciones sobre velocidad, precisión y privacidad son las del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Quobi',
        content: '**Comprueba primero tu distribución de Linux: el AppImage más reciente de Quobi exige una glibc muy reciente, y los usuarios de Windows siguen en la versión antigua 0.2.0.**',
        items: [
          'Lo que la web no destaca: las [notas de la 0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) dicen que el AppImage exige glibc 2.44 o superior, lo que equiparan a una distribución de lanzamiento continuo actual como Arch, mientras que el README indica 2.39 o superior; los sistemas más antiguos deben compilar desde el código fuente.',
          'Límite conocido: la versión 0.3.1 es solo para Linux, así que el instalador de Windows sigue siendo la [versión 0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0); Android figura como «próximamente» y no se lista ningún build para Mac.',
          'Ten cuidado: la web dice que el paso de voz usa Whisper, mientras que el README y las notas nombran NVIDIA Parakeet; en Linux la API para desarrolladores opcional permite que otras apps de tu red envíen audio o texto a Quobi, y según la página de privacidad la transcripción en la nube opcional, si la activas con tu propia clave, envía ese audio al proveedor que elijas.',
          'Alternativas: [Handy](/es/power-local-llm/handy-review), [Whispering](/es/power-local-llm/whispering-review) o [VoiceTypr](/es/power-local-llm/voicetypr-review).',
          'Lo que añade esta página: los límites de plataforma y las declaraciones contradictorias sobre el modelo en un solo lugar, con las afirmaciones del creador atribuidas.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Quobi.',
      },
      overview: {
        id: 'what-is-quobi',
        title: '¿Qué es Quobi?',
        content: [
          '**Quobi es un dictado por voz de código abierto: mantienes una tecla, hablas, la sueltas y, según el creador, se escribe texto depurado en el cursor.** El README describe NVIDIA Parakeet para voz a texto mediante sherpa-onnx en la CPU, y Quill, un modelo de limpieza ajustado a partir de Qwen3.5 en tamaños de 0,8B, 2B y 4B, ejecutado con llama.cpp. La limpieza tiene tres modos (Verbatim, Tidy y Formatted).',
          'El proyecto se publica en [quobi.ai](https://www.quobi.ai) y en GitHub como [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi). La versión 0.3.0 añadió una API de dictado para otras apps, y la 0.3.1 cambió cómo se cortan las grabaciones largas y endureció el comando «scratch that». La web y la página de privacidad nombran al operador solo como «Quobi», con la dirección de contacto privacy@quobi.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Quobi se descarga desde sus versiones de GitHub, con un AppImage para Linux y un instalador para Windows.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Linux (x86-64)',
            'Cómo conseguirla': '[Quobi-x86_64.AppImage, v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            'Opción': 'Windows 10 u 11 (64 bits)',
            'Cómo conseguirla': '[Quobi_0.2.0_x64-setup.exe, v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'Ningún build listado',
          },
          {
            'Opción': 'Android',
            'Cómo conseguirla': 'Figura como «próximamente»',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            'Opción': 'Página de privacidad',
            'Cómo conseguirla': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: 'Versión analizada: 0.3.1, publicada el 24 de diciembre de 2026 según la página de versiones de GitHub, la última actualización del proyecto en el momento de la comprobación. El AppImage pesa unos 187 MiB y el instalador de Windows unos 55 MiB según el tamaño de los archivos de la versión; el modelo de voz y uno de limpieza se descargan en el primer arranque. La web describe la app como gratuita y sin cuenta. PromptQuorum no descargó ni ejecutó los archivos.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes no publican un mínimo de RAM ni el tamaño de descarga de los modelos; el build de Linux tiene un requisito estricto de glibc.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Linux',
            'Lo que dicen las fuentes': 'AppImage x86-64; glibc 2.44 o superior según las notas de la 0.3.1, 2.39 o superior según el README',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'Windows 10 u 11, 64 bits, instalador; el build más reciente es la 0.2.0',
          },
          {
            Elemento: 'Paso de voz',
            'Lo que dicen las fuentes': 'Se ejecuta en la CPU, sin GPU, según el README',
          },
          {
            Elemento: 'Paso de limpieza',
            'Lo que dicen las fuentes': 'Vulkan en cualquier GPU, o solo CPU; el tamaño Quill 0,8B funciona en cualquier CPU, según las notas de versión',
          },
          {
            Elemento: 'Atajos en Wayland',
            'Lo que dicen las fuentes': 'Hace falta pertenecer al grupo `input` para el backend evdev, según las notas de versión',
          },
        ],
        note: 'No se publica ningún mínimo de RAM ni de disco, así que se desconoce la velocidad en tu ordenador.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web, el README o las notas de versión; nada se ha probado.**',
        ],
        items: [
          '**Dictado manteniendo la tecla.** Mantén la tecla, habla, suéltala y el texto depurado se escribe en el cursor.',
          '**Modelo de limpieza local.** Quill en tamaños de 0,8B, 2B o 4B, con los modos Verbatim, Tidy y Formatted y, en la 0.3.1, un único interruptor de limpieza.',
          '**Idiomas.** Inglés por defecto con Parakeet v2; Parakeet v3 cubre 25 idiomas con detección automática, según el README.',
          '**API de dictado.** En Linux, otras apps de tu red pueden enviar audio o texto y recibir texto depurado, según el README.',
          '**Archivos de modelo verificados.** Quobi comprueba el SHA-256 de un modelo antes de cargarlo, según el README.',
          '**Transcripción en la nube opcional.** Desactivada por defecto y activable con tu propia clave de proveedor, según la página de privacidad.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la web y el README, el reconocimiento de voz y la limpieza se ejecutan en tu propia CPU o GPU, y el README dice que nada en la ruta del dictado toca la red.** La web añade que no hay cuenta ni rastreo y que la app funciona sin conexión a internet.',
          'La [página de privacidad](https://www.quobi.ai/privacy) dice que el sitio no usa cookies ni analítica, aunque su alojamiento guarda registros de servidor habituales, y que las descargas desde GitHub y Hugging Face son solicitudes normales que esos servicios pueden registrar. También dice que la app no tiene cuentas, analítica ni informes de fallos, y que la transcripción en la nube opcional, si la activas con tu propia clave, solo envía el audio de esa solicitud al proveedor que elijas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Linux con una distribución de lanzamiento continuo actual** que quieren dictado manteniendo la tecla con modelos locales.',
          '**Usuarios de Windows 10 u 11** que aceptan el instalador antiguo 0.2.0.',
          '**Desarrolladores** que quieren un servicio de dictado local al que puedan llamar otras apps de su red.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El proyecto no publica ninguna prueba comparativa y PromptQuorum no dictó nada.',
          '**Declaraciones de privacidad.** La ausencia de acceso a la red y de telemetría no se comprobó en el código ni en el tráfico de red.',
          '**Modelo de voz.** La web dice Whisper; el README y las notas dicen Parakeet; las fuentes no explican la diferencia.',
          '**Necesidades de hardware.** No se publica mínimo de RAM ni de disco ni el tamaño de descarga de los modelos, y el requisito de glibc difiere entre el README y las notas de versión.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Dictado de escritorio con modelos locales Whisper o Parakeet y un atajo',
          },
          {
            App: '[Whispering](/es/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Dictado con modelos locales o un servicio en la nube que elijas',
          },
          {
            App: '[VoiceTypr](/es/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Pago único / AGPL-3.0',
            'Diferencia principal': 'Dictado con modelos locales Whisper y Parakeet, opciones en la nube solo si las activas',
          },
          {
            App: '[HoldSpeak](/es/power-local-llm/holdspeak-review)',
            Plataformas: 'Mac (Apple Silicon)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Dictado en la barra de menús con Parakeet o Whisper local',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a Quobi.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Quobi sin internet?',
            a: 'La web dice que funciona sin conexión a internet, y los modelos se descargan en el primer arranque. PromptQuorum no ha probado Quobi sin red.',
          },
          {
            q: '¿Qué licencia tiene Quobi?',
            a: 'El README indica AGPL-3.0 para la aplicación y Apache-2.0 para los modelos de limpieza Quill, con una licencia comercial para uso en código cerrado. Esto no es asesoramiento jurídico.',
          },
          {
            q: '¿Es gratis Quobi?',
            a: 'La web dice que es gratuita y sin cuenta. El README menciona una licencia comercial para uso en código cerrado, sin precio encontrado.',
          },
          {
            q: '¿Quién crea Quobi?',
            a: 'La web y la página de privacidad nombran solo a «Quobi», sin entidad jurídica, dirección postal ni país, así que el directorio no muestra bandera de sede.',
          },
          {
            q: '¿Cuál es la última versión de Quobi?',
            a: 'La última versión es la [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1), publicada el 24 de diciembre de 2026 solo para Linux. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Quobi es una app de dictado gratuita que evoluciona rápido y que, según su creador, mantiene el reconocimiento de voz y la limpieza en tu propio ordenador, con una breve página de privacidad sobre el manejo de datos. En contra: un build de Linux nuevo que exige una glibc muy reciente, un instalador de Windows dos versiones atrás, ningún build para Mac, declaraciones contradictorias entre la web y el README sobre el modelo de voz, y afirmaciones de privacidad y precisión no probadas aquí. Comprueba primero tu versión de glibc y pruébala con dictados poco sensibles antes de depender de ella.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Quobi](https://www.quobi.ai) — resumen del producto y plataformas, leídos el 26 de diciembre de 2026.',
          '[Página de privacidad de Quobi](https://www.quobi.ai/privacy) — tratamiento de datos del sitio, las descargas y la app.',
          '[Quobi en GitHub](https://github.com/Quobi-AI/Quobi) — README con modelos, licencia y API.',
          '[Versión v0.3.1 de Quobi](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — notas de versión, requisito de glibc y descargas.',
          '[Versión v0.2.0 de Quobi](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — el instalador de Windows más reciente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Handy](/es/power-local-llm/handy-review) — una app de dictado de escritorio gratuita con modelos locales.',
          '[Análisis de Whispering](/es/power-local-llm/whispering-review) — dictado con modelos locales o un servicio en la nube que elijas.',
          '[Análisis de VoiceTypr](/es/power-local-llm/voicetypr-review) — una app de dictado para Mac y Windows con modelos locales.',
          '[Análisis de HoldSpeak](/es/power-local-llm/holdspeak-review) — dictado en la barra de menús del Mac con modelos locales.',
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
    title: 'Test de Quobi : Linux exige glibc 2.44 et la version Windows est plus ancienne',
    seoTitle: 'Quobi : glibc 2.44 requis, version Windows plus ancienne',
    intro: 'Quobi est une appli de dictée gratuite pour Linux et Windows qui, selon son éditeur, transforme une touche maintenue et votre voix en texte nettoyé au curseur, avec des modèles de reconnaissance et de nettoyage exécutés sur votre propre ordinateur. Cet article reprend le site, la page de confidentialité, le README GitHub et les notes de version, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Quobi, appli de dictée gratuite sous AGPL-3.0, exécute voix et nettoyage du texte sur votre ordinateur. Son build Linux exige une glibc récente.',
    twitterDescription: 'Quobi, appli de dictée gratuite sous AGPL-3.0, exécute voix et nettoyage du texte sur votre ordinateur. Son build Linux exige une glibc récente.',
    audience: 'Les personnes qui veulent savoir si Quobi fonctionne sur leur distribution Linux ou leur PC Windows, ce que la dernière version a changé, quelles données quittent la machine et quelles affirmations les sources laissent non confirmées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Quobi',
    targetKeywords: [
      'test quobi',
      'quobi dictée',
      'quobi.ai',
      'quobi dictée vocale',
      'quobi modèle quill',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi (version 0.3.1, publiée le 24 décembre 2026) est une appli de dictée gratuite et open source dont la reconnaissance vocale et le nettoyage du texte, selon son éditeur, s’exécutent sur votre propre ordinateur.** La dernière version est réservée à Linux et exige une glibc très récente, de sorte que les utilisateurs de Windows ont une version plus ancienne ; chaque comportement décrit ici est une déclaration du projet lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'Quobi fonctionnera-t-elle sur mon ordinateur ?',
        answer: 'Sous Linux seulement si votre distribution a une glibc très récente : les notes de la 0.3.1 indiquent 2.44 ou plus, le README 2.39 ou plus, et les systèmes plus anciens doivent compiler depuis les sources. Sous Windows 10 ou 11 (64 bits), vous obtenez l’ancien installateur 0.2.0, car la 0.3.1 n’a pas de build Windows.',
        bullets: [
          'Téléchargements : un AppImage Linux (v0.3.1) et un installateur Windows (v0.2.0).',
          'Selon le README, la reconnaissance vocale tourne sur le CPU et le nettoyage utilise Vulkan sur n’importe quel GPU ou se rabat sur le CPU.',
          'Selon la page de confidentialité, il n’y a ni compte ni statistiques, et la transcription cloud facultative est désactivée par défaut.',
          'Android est annoncé comme « bientôt disponible » et aucun build Mac n’est listé.',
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
        label: 'Avant d’installer Quobi',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Quobi ?',
        anchor: 'what-is-quobi',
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
            text: 'Quobi est une appli de dictée gratuite qui saisit ce que vous dites au curseur, avec un modèle vocal et un petit modèle de nettoyage exécutés sur votre propre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous maintenez une touche, parlez puis relâchez ; selon le projet, l’audio est transcrit en local et lissé par un petit modèle de langage avant que le texte n’apparaisse à votre curseur.',
          },
        ],
        items: [
          'Maintenance : la version 0.3.1 a été publiée le 24 décembre 2026 et la précédente, 0.3.0, le 18 décembre ; aucun avertissement de projet abandonné ne s’applique.',
          'Plateformes : Linux (AppImage x86-64) et Windows 10 ou 11 (installateur 64 bits) ; l’installateur Windows est encore la v0.2.0.',
          'Modèles : NVIDIA Parakeet pour la voix selon le README et les notes de version, et Quill, un modèle de nettoyage affiné en trois tailles.',
          'Licence : AGPL-3.0 pour l’appli, Apache-2.0 pour les poids de Quill, et une licence commerciale sur demande selon le README.',
          'Base : site, page de confidentialité, README et notes de version, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Quobi. Les affirmations de vitesse, de précision et de confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Quobi',
        content: '**Vérifiez d’abord votre distribution Linux : le dernier AppImage de Quobi exige une glibc très récente, et les utilisateurs de Windows en sont restés à la version 0.2.0.**',
        items: [
          'Ce que le site ne met pas en avant : les [notes de la 0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) disent que l’AppImage exige glibc 2.44 ou plus, ce qu’elles assimilent à une distribution à publication continue récente comme Arch, tandis que le README indique 2.39 ou plus ; les systèmes plus anciens doivent compiler depuis les sources.',
          'Limite connue : la version 0.3.1 est réservée à Linux, donc l’installateur Windows reste la [version 0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) ; Android est annoncé comme « bientôt disponible » et aucun build Mac n’est listé.',
          'À surveiller : le site dit que l’étape vocale utilise Whisper, alors que le README et les notes citent NVIDIA Parakeet ; sous Linux, l’API développeur facultative permet à d’autres applis du réseau d’envoyer audio ou texte à Quobi, et selon la page de confidentialité, la transcription cloud facultative, activée avec votre propre clé, envoie l’audio au fournisseur choisi.',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review), [Whispering](/fr/power-local-llm/whispering-review) ou [VoiceTypr](/fr/power-local-llm/voicetypr-review).',
          'Ce que cette page apporte : les limites de plateforme et les déclarations contradictoires sur le modèle au même endroit, avec les affirmations de l’éditeur attribuées.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Quobi.',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'Qu’est-ce que Quobi ?',
        content: [
          '**Quobi est une dictée vocale open source : vous maintenez une touche, parlez, relâchez, et, selon l’éditeur, un texte nettoyé est saisi à votre curseur.** Le README décrit NVIDIA Parakeet pour la reconnaissance vocale via sherpa-onnx sur le CPU, et Quill, un modèle de nettoyage affiné à partir de Qwen3.5 en tailles 0,8B, 2B et 4B, exécuté via llama.cpp. Le nettoyage a trois modes (Verbatim, Tidy et Formatted).',
          'Le projet est publié sur [quobi.ai](https://www.quobi.ai) et sur GitHub sous le nom [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi). La version 0.3.0 a ajouté une API de dictée pour d’autres applis, et la 0.3.1 a changé la façon de couper les longs enregistrements et durci la commande « scratch that ». Le site et la page de confidentialité ne nomment l’exploitant que « Quobi », avec l’adresse de contact privacy@quobi.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Quobi se télécharge depuis ses versions GitHub, avec un AppImage pour Linux et un installateur pour Windows.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Linux (x86-64)',
            'Comment l’obtenir': '[Quobi-x86_64.AppImage, v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            Option: 'Windows 10 ou 11 (64 bits)',
            'Comment l’obtenir': '[Quobi_0.2.0_x64-setup.exe, v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Aucun build listé',
          },
          {
            Option: 'Android',
            'Comment l’obtenir': 'Annoncé comme « bientôt disponible »',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            Option: 'Page de confidentialité',
            'Comment l’obtenir': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: 'Version examinée : 0.3.1, publiée le 24 décembre 2026 selon la page de version GitHub, dernière mise à jour amont au moment de la vérification. L’AppImage pèse environ 187 Mio et l’installateur Windows environ 55 Mio selon la taille des fichiers de la version ; le modèle vocal et un modèle de nettoyage se téléchargent au premier lancement. Le site présente l’appli comme gratuite et sans compte. PromptQuorum n’a ni téléchargé ni exécuté les fichiers.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources ne publient ni minimum de RAM ni taille de téléchargement des modèles ; le build Linux a une exigence stricte de glibc.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'AppImage x86-64 ; glibc 2.44 ou plus selon les notes de la 0.3.1, 2.39 ou plus selon le README',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Windows 10 ou 11, 64 bits, installateur ; le build le plus récent est la 0.2.0',
          },
          {
            'Élément': 'Étape vocale',
            'Ce que disent les sources': 'Tourne sur le CPU, sans GPU, selon le README',
          },
          {
            'Élément': 'Étape de nettoyage',
            'Ce que disent les sources': 'Vulkan sur n’importe quel GPU, ou CPU seul ; la taille Quill 0,8B tourne sur n’importe quel CPU, selon les notes de version',
          },
          {
            'Élément': 'Raccourcis sous Wayland',
            'Ce que disent les sources': 'L’appartenance au groupe `input` est requise pour le backend evdev, selon les notes de version',
          },
        ],
        note: 'Aucun minimum de RAM ni de disque n’est publié ; la vitesse sur votre ordinateur est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, du README ou des notes de version ; rien n’a été testé.**',
        ],
        items: [
          '**Dictée en maintenant la touche.** Maintenez la touche, parlez, relâchez, et le texte nettoyé est saisi au curseur.',
          '**Modèle de nettoyage local.** Quill en tailles 0,8B, 2B ou 4B, avec les modes Verbatim, Tidy et Formatted et, en 0.3.1, un seul interrupteur de nettoyage activé/désactivé.',
          '**Langues.** Anglais par défaut avec Parakeet v2 ; Parakeet v3 couvre 25 langues avec détection automatique, selon le README.',
          '**API de dictée.** Sous Linux, d’autres applis du réseau peuvent envoyer audio ou texte et recevoir le texte nettoyé, selon le README.',
          '**Fichiers de modèles vérifiés.** Quobi vérifie le SHA-256 d’un modèle avant de le charger, selon le README.',
          '**Transcription cloud facultative.** Désactivée par défaut et activable avec votre propre clé de fournisseur, selon la page de confidentialité.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le site et le README, la reconnaissance vocale et le nettoyage s’exécutent sur votre propre CPU ou GPU, et le README dit que rien dans le chemin de la dictée ne touche le réseau.** Le site ajoute qu’il n’y a ni compte ni traçage et que l’appli fonctionne sans connexion internet.',
          'La [page de confidentialité](https://www.quobi.ai/privacy) indique que le site ne dépose aucun cookie et n’utilise aucune analyse, mais que son hébergeur conserve des journaux de serveur usuels, et que les téléchargements depuis GitHub et Hugging Face sont des requêtes ordinaires que ces services peuvent journaliser. Elle précise aussi que l’appli n’a ni comptes, ni analyses, ni rapports de plantage, et que la transcription cloud facultative, si vous l’activez avec votre propre clé, n’envoie que l’audio de la requête au fournisseur choisi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en détail ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les utilisateurs de Linux avec une distribution à publication continue récente** qui veulent une dictée en maintenant la touche avec des modèles locaux.',
          '**Les utilisateurs de Windows 10 ou 11** qui acceptent l’ancien installateur 0.2.0.',
          '**Les développeurs** qui veulent un service de dictée local que d’autres applis du réseau peuvent appeler.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Le projet ne publie aucun benchmark et PromptQuorum n’a rien dicté.',
          '**Déclarations de confidentialité.** L’absence d’accès réseau et de télémétrie n’a pas été vérifiée dans le code ni dans le trafic réseau.',
          '**Modèle vocal.** Le site dit Whisper, le README et les notes disent Parakeet ; les sources n’expliquent pas la différence.',
          '**Besoins matériels.** Aucun minimum de RAM ou de disque ni taille de téléchargement des modèles n’est publié, et l’exigence de glibc diffère entre le README et les notes de version.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Dictée de bureau avec modèles locaux Whisper ou Parakeet et un raccourci',
          },
          {
            Appli: '[Whispering](/fr/power-local-llm/whispering-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Dictée avec modèles locaux ou un service cloud de votre choix',
          },
          {
            Appli: '[VoiceTypr](/fr/power-local-llm/voicetypr-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant en une fois / AGPL-3.0',
            'Différence principale': 'Dictée avec modèles locaux Whisper et Parakeet, options cloud sur demande',
          },
          {
            Appli: '[HoldSpeak](/fr/power-local-llm/holdspeak-review)',
            Plateformes: 'Mac (Apple Silicon)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Dictée dans la barre des menus avec Parakeet ou Whisper local',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune appli n’a été testée face à Quobi.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quobi fonctionne-t-elle sans internet ?',
            a: 'Le site dit qu’elle fonctionne sans connexion internet, et les modèles se téléchargent au premier lancement. PromptQuorum n’a pas testé Quobi sans réseau.',
          },
          {
            q: 'Quelle licence utilise Quobi ?',
            a: 'Le README indique AGPL-3.0 pour l’application et Apache-2.0 pour les modèles de nettoyage Quill, avec une licence commerciale pour un usage en source fermée. Ceci n’est pas un avis juridique.',
          },
          {
            q: 'Quobi est-elle gratuite ?',
            a: 'Le site la dit gratuite et sans compte. Le README mentionne une licence commerciale pour un usage en source fermée, sans prix trouvé.',
          },
          {
            q: 'Qui édite Quobi ?',
            a: 'Le site et la page de confidentialité nomment seulement « Quobi », sans entité juridique, adresse postale ni pays ; l’annuaire n’affiche donc pas de drapeau de siège.',
          },
          {
            q: 'Quelle est la dernière version de Quobi ?',
            a: 'La dernière version est la [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1), publiée le 24 décembre 2026 pour Linux uniquement. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Quobi est une appli de dictée gratuite qui évolue vite et qui, selon son éditeur, garde reconnaissance vocale et nettoyage sur votre propre ordinateur, avec une courte page de confidentialité sur la gestion des données. En face : un nouveau build Linux exigeant une glibc très récente, un installateur Windows en retard de deux versions, aucun build Mac, des déclarations contradictoires entre site et README sur le modèle vocal, et des affirmations de confidentialité et de précision non testées ici. Vérifiez d’abord votre version de glibc et essayez avec une dictée peu sensible avant de vous y fier.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Quobi](https://www.quobi.ai) — présentation et plateformes, lus le 26 décembre 2026.',
          '[Page de confidentialité de Quobi](https://www.quobi.ai/privacy) — traitement des données pour le site, les téléchargements et l’appli.',
          '[Quobi sur GitHub](https://github.com/Quobi-AI/Quobi) — README avec modèles, licence et API.',
          '[Version v0.3.1 de Quobi](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — notes de version, exigence de glibc et téléchargements.',
          '[Version v0.2.0 de Quobi](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — le dernier installateur Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de Handy](/fr/power-local-llm/handy-review) — une appli de dictée de bureau gratuite avec modèles locaux.',
          '[Test de Whispering](/fr/power-local-llm/whispering-review) — dictée avec modèles locaux ou un service cloud de votre choix.',
          '[Test de VoiceTypr](/fr/power-local-llm/voicetypr-review) — une appli de dictée pour Mac et Windows avec modèles locaux.',
          '[Test de HoldSpeak](/fr/power-local-llm/holdspeak-review) — dictée dans la barre des menus du Mac avec modèles locaux.',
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
    title: 'Quobiレビュー：Linux版はglibc 2.44が必要でWindows版は古い',
    seoTitle: 'Quobiレビュー：glibc 2.44が必要、Windows版は旧版',
    intro: 'Quobiは、LinuxとWindows向けの無料の音声入力アプリです。開発元によると、押したままにするホットキーと声から、自分のパソコン上で動く音声認識モデルと整形モデルを使って、整ったテキストをカーソル位置に入力します。このレビューは2026年12月26日に確認した公式サイト、プライバシーページ、GitHubのREADME、リリースノートに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'AGPL-3.0の無料音声入力アプリQuobiは、音声認識とテキスト整形を自分のパソコン上で実行します。最新のLinux版は新しいglibcが必要で、Windows版は旧版のままです。',
    twitterDescription: 'AGPL-3.0の無料音声入力アプリQuobiは、音声認識とテキスト整形を自分のパソコン上で実行します。最新のLinux版は新しいglibcが必要で、Windows版は旧版のままです。',
    audience: 'Quobiがお使いのLinuxディストリビューションやWindows PCで動くか、最新リリースで何が変わったか、どんなデータがパソコンの外に出るか、情報源が確認できていない点は何かを知りたい方。',
    readTime: '6分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Quobi レビュー',
    targetKeywords: [
      'quobi レビュー',
      'quobi 音声入力',
      'quobi.ai',
      'quobi ディクテーション',
      'quobi quill モデル',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi（バージョン0.3.1、2026年12月24日公開）は、開発元によると音声認識とテキスト整形が自分のパソコン上で動く、無料のオープンソース音声入力アプリです。** 最新リリースはLinux専用で非常に新しいglibcが必要なため、Windows版は古いビルドのままです。ここに書いた動作はいずれもプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Quobiは自分のパソコンで動きますか？',
        answer: 'Linuxでは、ディストリビューションのglibcが非常に新しい場合のみです。0.3.1のリリースノートは2.44以上、READMEは2.39以上とし、古い環境ではソースからのビルドが必要です。Windows 10/11（64ビット）では、0.3.1にWindows版がないため旧版の0.2.0インストーラーになります。',
        bullets: [
          'ダウンロード：Linux用AppImage（v0.3.1）とWindows用インストーラー（v0.2.0）。',
          'READMEによると、音声認識はCPUで動き、整形はあらゆるGPUのVulkanを使うかCPUに切り替わります。',
          'プライバシーページによると、アカウントも解析もなく、任意のクラウド文字起こしは初期状態でオフです。',
          'Androidは「近日公開」とされ、Mac版は掲載されていません。',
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
        label: 'Quobiを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Quobiとは',
        anchor: 'what-is-quobi',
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
            text: 'Quobiは、話した内容をカーソル位置に入力する無料の音声入力アプリで、音声モデルと小さな整形モデルが自分のパソコン上で動きます。',
          },
          {
            type: 'plain-terms',
            text: 'ホットキーを押したまま話して離すと、プロジェクトの説明では音声がローカルで文字起こしされ、小さな言語モデルで整えられてからカーソル位置にテキストが現れます。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.3.1は2026年12月24日、直前の0.3.0は12月18日に公開されました。放置プロジェクトの警告は該当しません。',
          '対応環境：Linux（x86-64のAppImage）とWindows 10/11（64ビットのインストーラー）。Windowsのインストーラーは今もv0.2.0です。',
          'モデル：READMEとリリースノートによると音声はNVIDIA Parakeet、整形は3サイズのファインチューニング済みモデルQuill。',
          'ライセンス：アプリはAGPL-3.0、QuillのウェイトはApache-2.0。READMEによると商用ライセンスは要望に応じて提供されます。',
          '根拠：公式サイト、プライバシーページ、README、リリースノート（2026年12月26日確認）。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはQuobiをインストール、実行、計測していません。以下の速度・精度・プライバシーの記述はプロジェクト自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Quobiを入れる前に',
        content: '**まずお使いのLinuxディストリビューションを確認してください。最新のQuobi AppImageは非常に新しいglibcを必要とし、Windows版は古い0.2.0のままです。**',
        items: [
          '公式サイトが前面に出していない点：[0.3.1のリリースノート](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)はAppImageにglibc 2.44以上が必要とし、Arch系の最新ローリングリリースに相当すると説明しています。READMEは2.39以上としており、古い環境ではソースからビルドします。',
          '既知の制限：0.3.1はLinux専用のため、Windowsのインストーラーは[0.2.0のビルド](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)のままです。Androidは「近日公開」で、Mac版は掲載されていません。',
          '注意点：公式サイトは音声処理にWhisperを使うと書く一方、READMEとリリースノートはNVIDIA Parakeetとしています。Linuxでは任意の開発者APIにより、ネットワーク上の他のアプリがQuobiに音声やテキストを送れます。プライバシーページによると、任意のクラウド文字起こしを自分のキーで有効にすると、その音声は選んだ提供元に送られます。',
          '代替：[Handy](/ja/power-local-llm/handy-review)、[Whispering](/ja/power-local-llm/whispering-review)、[VoiceTypr](/ja/power-local-llm/voicetypr-review)。',
          'このページの付加価値：対応環境の制限と食い違うモデル説明を、開発元の主張として明記して1か所にまとめました。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはQuobiをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'Quobiとは',
        content: [
          '**Quobiはオープンソースの音声入力アプリで、ホットキーを押したまま話して離すと、開発元の説明では整ったテキストがカーソル位置に入力されます。** READMEには、音声認識にsherpa-onnx経由でCPU上のNVIDIA Parakeet、整形にQwen3.5をもとにファインチューニングした0.8B・2B・4BのモデルQuill（llama.cppで実行）を使うとあります。整形にはVerbatim、Tidy、Formattedの3モードがあります。',
          'プロジェクトは[quobi.ai](https://www.quobi.ai)とGitHubの[Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)で公開されています。0.3.0で他のアプリ向けの音声入力APIが加わり、0.3.1では長い録音の区切り方が変わり、「scratch that」コマンドが厳しくなりました。公式サイトとプライバシーページは運営者を「Quobi」とだけ記し、連絡先はprivacy@quobi.aiです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**QuobiはGitHubのリリースから入手し、LinuxはAppImage、Windowsはインストーラーです。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Linux（x86-64）',
            '入手方法': '[Quobi-x86_64.AppImage、v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            '項目': 'Windows 10/11（64ビット）',
            '入手方法': '[Quobi_0.2.0_x64-setup.exe、v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            '項目': 'Mac',
            '入手方法': '掲載なし',
          },
          {
            '項目': 'Android',
            '入手方法': '近日公開とされている',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            '項目': 'プライバシーページ',
            '入手方法': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: '確認したバージョン：0.3.1。GitHubのリリースページによると2026年12月24日公開で、確認時点での最新の更新です。リリースのファイルサイズによると、AppImageは約187 MiB、Windowsインストーラーは約55 MiBで、音声モデルと整形モデルは初回起動時にダウンロードされます。公式サイトは無料でアカウント不要としています。PromptQuorumはファイルをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**RAMの最小要件もモデルのダウンロードサイズも情報源にはなく、Linux版にはglibcの厳しい要件があります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Linux',
            '情報源の記載': 'x86-64のAppImage。glibcは0.3.1のリリースノートで2.44以上、READMEでは2.39以上',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'Windows 10/11、64ビット、インストーラー。最新ビルドは0.2.0',
          },
          {
            '項目': '音声認識',
            '情報源の記載': 'READMEによるとCPUで動作し、GPUは不要',
          },
          {
            '項目': 'テキスト整形',
            '情報源の記載': 'あらゆるGPUのVulkan、またはCPUのみ。リリースノートによると0.8BのQuillはどのCPUでも動作',
          },
          {
            '項目': 'Waylandのホットキー',
            '情報源の記載': 'リリースノートによると、evdevバックエンドには`input`グループへの所属が必要',
          },
        ],
        note: 'RAMやディスクの最小要件は公開されておらず、お使いのパソコンでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、README、リリースノートの記載で、いずれも検証していません。**',
        ],
        items: [
          '**押して話す音声入力。** ホットキーを押したまま話して離すと、整えたテキストがカーソル位置に入力されます。',
          '**ローカルの整形モデル。** 0.8B・2B・4BのQuillがあり、Verbatim・Tidy・Formattedの各モードと、0.3.1で加わった整形のオン/オフ切り替えが1つあります。',
          '**言語。** 標準はParakeet v2の英語。READMEによるとParakeet v3は自動判別で25言語に対応します。',
          '**音声入力API。** READMEによると、Linuxではネットワーク上の他のアプリが音声やテキストを送り、整形済みテキストを受け取れます。',
          '**モデルファイルの検証。** READMEによると、Quobiはモデルを読み込む前にSHA-256を確認します。',
          '**任意のクラウド文字起こし。** プライバシーページによると初期状態はオフで、自分の提供元キーで有効にできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**公式サイトとREADMEによると、音声認識と整形は自分のCPUまたはGPUで動き、READMEは音声入力の経路でネットワークに触れるものはないとしています。** 公式サイトはさらに、アカウントもトラッキングもなく、インターネット接続なしで動くと述べています。',
          '[プライバシーページ](https://www.quobi.ai/privacy)によると、サイトはCookieも解析も使いませんが、ホスティング元が通常のサーバーログを保持します。GitHubやHugging Faceからのダウンロードは通常のリクエストで、それらのサービスが記録する場合があるとも書かれています。また、アプリにはアカウント、解析、クラッシュレポートがなく、任意のクラウド文字起こしを自分のキーで有効にした場合は、そのリクエストの音声だけが選んだ提供元に送られるとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**最新のローリングリリース系ディストリビューションを使うLinuxユーザー**で、ローカルモデルによる押して話す音声入力がほしい方。',
          '**Windows 10/11のユーザー**で、古い0.2.0インストーラーで構わない方。',
          '**開発者**で、ネットワーク上の他のアプリから呼び出せるローカルの音声入力サービスがほしい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** ベンチマークは公開されておらず、PromptQuorumも音声入力を試していません。',
          '**プライバシーの記述。** ネットワークに触れない、テレメトリがないという説明は、コードやネットワーク通信と照合していません。',
          '**音声モデル。** 公式サイトはWhisper、READMEとリリースノートはParakeetとしており、違いの説明は情報源にありません。',
          '**必要なハードウェア。** RAMやディスクの最小要件、モデルのダウンロードサイズは公開されておらず、glibcの要件もREADMEとリリースノートで食い違っています。',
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
            '主な違い': 'ローカルのWhisperまたはParakeetモデルとショートカットで使うデスクトップ音声入力',
          },
          {
            'アプリ': '[Whispering](/ja/power-local-llm/whispering-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'ローカルモデル、または選んだクラウドサービスを使う音声入力',
          },
          {
            'アプリ': '[VoiceTypr](/ja/power-local-llm/voicetypr-review)',
            '対応OS': 'Mac、Windows',
            '価格／ライセンス': '買い切り（有料）／AGPL-3.0',
            '主な違い': 'ローカルのWhisperとParakeetモデルを使う音声入力。クラウドは任意',
          },
          {
            'アプリ': '[HoldSpeak](/ja/power-local-llm/holdspeak-review)',
            '対応OS': 'Mac（Apple Silicon）',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカルのParakeetまたはWhisperを使うメニューバー音声入力',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応OSは各アプリの公式ページで確認してください。Quobiとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Quobiはインターネットなしで動きますか？',
            a: '公式サイトはインターネット接続なしで動くとし、モデルは初回起動時にダウンロードされます。PromptQuorumはネットワークを切った状態では試していません。',
          },
          {
            q: 'Quobiのライセンスは？',
            a: 'READMEにはアプリがAGPL-3.0、Quillの整形モデルがApache-2.0とあり、クローズドソース利用向けの商用ライセンスもあるとされています。法的助言ではありません。',
          },
          {
            q: 'Quobiは無料ですか？',
            a: '公式サイトは無料でアカウント不要としています。READMEにはクローズドソース利用向けの商用ライセンスの記載がありますが、価格は見つかりませんでした。',
          },
          {
            q: 'Quobiを作っているのは誰ですか？',
            a: '公式サイトとプライバシーページには「Quobi」としか書かれておらず、法人名、住所、国の記載がないため、ディレクトリには本社の国旗を表示していません。',
          },
          {
            q: 'Quobiの最新バージョンは？',
            a: '最新リリースは[v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)で、2026年12月24日にLinux専用として公開されました。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Quobiは変化の速い無料の音声入力アプリで、開発元によれば音声認識と整形を自分のパソコン上にとどめ、データの扱いを短いプライバシーページで説明しています。一方、最新のLinux版は非常に新しいglibcが必要で、Windowsのインストーラーは2リリース遅れ、Mac版はなく、音声モデルについて公式サイトとREADMEの説明が食い違い、プライバシーや精度の説明はここでは検証していません。まずglibcのバージョンを確認し、機密でない音声入力で試してから頼ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Quobi公式サイト](https://www.quobi.ai) — 製品概要と対応環境。2026年12月26日確認。',
          '[Quobiプライバシーページ](https://www.quobi.ai/privacy) — サイト、ダウンロード、アプリのデータの扱い。',
          '[GitHubのQuobi](https://github.com/Quobi-AI/Quobi) — モデル、ライセンス、APIを記したREADME。',
          '[Quobi v0.3.1リリース](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — リリースノート、glibcの要件、ダウンロード。',
          '[Quobi v0.2.0リリース](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — 最新のWindowsインストーラー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handyレビュー](/ja/power-local-llm/handy-review) — ローカルモデルを使う無料のデスクトップ音声入力アプリ。',
          '[Whisperingレビュー](/ja/power-local-llm/whispering-review) — ローカルモデルまたは選んだクラウドサービスで使う音声入力。',
          '[VoiceTyprレビュー](/ja/power-local-llm/voicetypr-review) — ローカルモデルを使うMac・Windows向け音声入力アプリ。',
          '[HoldSpeakレビュー](/ja/power-local-llm/holdspeak-review) — ローカルモデルを使うMacのメニューバー音声入力。',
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
    title: 'Análise do Quobi: Linux exige glibc 2.44 e a versão do Windows é mais antiga',
    seoTitle: 'Quobi: exige glibc 2.44 e a versão do Windows é antiga',
    intro: 'O Quobi é um app de ditado gratuito para Linux e Windows que, segundo o criador, transforma uma tecla mantida e a sua voz em texto limpo no cursor, com modelos de voz e de limpeza que rodam no seu próprio computador. Esta análise reflete o site, a página de privacidade, o README do GitHub e as notas de versão, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Quobi, app de ditado gratuito sob AGPL-3.0, roda voz e limpeza de texto no seu computador. O build novo para Linux exige uma glibc recente.',
    twitterDescription: 'O Quobi, app de ditado gratuito sob AGPL-3.0, roda voz e limpeza de texto no seu computador. O build novo para Linux exige uma glibc recente.',
    audience: 'Pessoas que querem saber se o Quobi roda na sua distribuição Linux ou no seu PC com Windows, o que a versão mais recente mudou, quais dados saem da máquina e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Quobi',
    targetKeywords: [
      'análise quobi',
      'quobi ditado',
      'quobi.ai',
      'quobi ditado por voz',
      'quobi modelo quill',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**O Quobi (versão 0.3.1, lançada em 24 de dezembro de 2026) é um app de ditado gratuito e de código aberto cujo reconhecimento de voz e limpeza de texto, segundo o criador, rodam no seu próprio computador.** A versão mais recente é só para Linux e exige uma glibc muito recente, então quem usa Windows tem uma versão mais antiga; tudo o que está descrito aqui é declaração do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O Quobi vai rodar no meu computador?',
        answer: 'No Linux, só se a sua distribuição tiver uma glibc muito recente: as notas da 0.3.1 dizem 2.44 ou mais nova, o README 2.39 ou mais nova, e sistemas mais antigos precisam compilar a partir do código-fonte. No Windows 10 ou 11 (64 bits) você recebe o instalador antigo 0.2.0, porque a 0.3.1 não tem build para Windows.',
        bullets: [
          'Downloads: um AppImage para Linux (v0.3.1) e um instalador para Windows (v0.2.0).',
          'Segundo o README, o reconhecimento de voz roda na CPU e a limpeza usa Vulkan em qualquer GPU ou recorre à CPU.',
          'Segundo a página de privacidade, não há conta nem análise de uso, e a transcrição opcional na nuvem vem desligada.',
          'O Android aparece como «em breve» e nenhum build para Mac é listado.',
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
        label: 'Antes de instalar o Quobi',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Quobi?',
        anchor: 'what-is-quobi',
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
            text: 'O Quobi é um app de ditado gratuito que digita o que você diz no cursor, com um modelo de voz e um pequeno modelo de limpeza no seu próprio computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você mantém uma tecla, fala e solta; segundo o projeto, o áudio é transcrito localmente e polido por um pequeno modelo de linguagem antes de o texto aparecer no cursor.',
          },
        ],
        items: [
          'Manutenção: a versão 0.3.1 foi publicada em 24 de dezembro de 2026 e a anterior, 0.3.0, em 18 de dezembro; nenhum aviso de projeto abandonado se aplica.',
          'Plataformas: Linux (AppImage x86-64) e Windows 10 ou 11 (instalador de 64 bits); o instalador do Windows ainda é a v0.2.0.',
          'Modelos: NVIDIA Parakeet para voz segundo o README e as notas de versão, e Quill, um modelo de limpeza ajustado em três tamanhos.',
          'Licença: AGPL-3.0 para o app, Apache-2.0 para os pesos do Quill e licença comercial sob consulta segundo o README.',
          'Base: site, página de privacidade, README e notas de versão, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Quobi. As afirmações sobre velocidade, precisão e privacidade abaixo são do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Quobi',
        content: '**Confira primeiro a sua distribuição Linux: o AppImage mais recente do Quobi exige uma glibc muito recente, e quem usa Windows ainda está na versão antiga 0.2.0.**',
        items: [
          'O que o site não destaca: as [notas da 0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) dizem que o AppImage exige glibc 2.44 ou mais nova, o que equiparam a uma distribuição rolling release atual como o Arch, enquanto o README indica 2.39 ou mais nova; sistemas mais antigos precisam compilar a partir do código-fonte.',
          'Limite conhecido: a versão 0.3.1 é só para Linux, então o instalador do Windows continua sendo a [versão 0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0); o Android aparece como «em breve» e nenhum build para Mac é listado.',
          'Cuidado: o site diz que a etapa de voz usa Whisper, enquanto o README e as notas citam NVIDIA Parakeet; no Linux, a API de desenvolvedor opcional permite que outros apps da sua rede enviem áudio ou texto ao Quobi, e segundo a página de privacidade a transcrição opcional na nuvem, se ativada com sua própria chave, envia o áudio ao provedor escolhido.',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review), [Whispering](/pt/power-local-llm/whispering-review) ou [VoiceTypr](/pt/power-local-llm/voicetypr-review).',
          'O que esta página acrescenta: os limites de plataforma e as declarações conflitantes sobre o modelo em um só lugar, com as afirmações do criador atribuídas.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Quobi.',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'O que é o Quobi?',
        content: [
          '**O Quobi é um ditado por voz de código aberto: você mantém uma tecla, fala, solta e, segundo o criador, um texto limpo é digitado no cursor.** O README descreve o NVIDIA Parakeet para voz em texto via sherpa-onnx na CPU, e o Quill, um modelo de limpeza ajustado a partir do Qwen3.5 nos tamanhos 0,8B, 2B e 4B, executado com llama.cpp. A limpeza tem três modos (Verbatim, Tidy e Formatted).',
          'O projeto é publicado em [quobi.ai](https://www.quobi.ai) e no GitHub como [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi). A versão 0.3.0 adicionou uma API de ditado para outros apps, e a 0.3.1 mudou como as gravações longas são cortadas e deixou o comando «scratch that» mais rígido. O site e a página de privacidade citam o operador apenas como «Quobi», com o contato privacy@quobi.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Quobi é baixado nas versões do GitHub, com um AppImage para Linux e um instalador para Windows.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Linux (x86-64)',
            'Como obter': '[Quobi-x86_64.AppImage, v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            'Opção': 'Windows 10 ou 11 (64 bits)',
            'Como obter': '[Quobi_0.2.0_x64-setup.exe, v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Nenhum build listado',
          },
          {
            'Opção': 'Android',
            'Como obter': 'Aparece como «em breve»',
          },
          {
            'Opção': 'Site',
            'Como obter': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            'Opção': 'Página de privacidade',
            'Como obter': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: 'Versão analisada: 0.3.1, publicada em 24 de dezembro de 2026 segundo a página de versões do GitHub, a atualização mais recente do projeto na data da verificação. O AppImage tem cerca de 187 MiB e o instalador do Windows cerca de 55 MiB, segundo o tamanho dos arquivos da versão; o modelo de voz e um modelo de limpeza são baixados na primeira execução. O site descreve o app como gratuito e sem conta. A PromptQuorum não baixou nem executou os arquivos.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes não publicam mínimo de RAM nem o tamanho dos downloads dos modelos; o build para Linux tem uma exigência rígida de glibc.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Linux',
            'O que as fontes dizem': 'AppImage x86-64; glibc 2.44 ou mais nova segundo as notas da 0.3.1, 2.39 ou mais nova segundo o README',
          },
          {
            Item: 'Windows',
            'O que as fontes dizem': 'Windows 10 ou 11, 64 bits, instalador; o build mais recente é o 0.2.0',
          },
          {
            Item: 'Etapa de voz',
            'O que as fontes dizem': 'Roda na CPU, sem GPU, segundo o README',
          },
          {
            Item: 'Etapa de limpeza',
            'O que as fontes dizem': 'Vulkan em qualquer GPU, ou só CPU; o tamanho Quill 0,8B roda em qualquer CPU, segundo as notas de versão',
          },
          {
            Item: 'Atalhos no Wayland',
            'O que as fontes dizem': 'É preciso pertencer ao grupo `input` para o backend evdev, segundo as notas de versão',
          },
        ],
        note: 'Nenhum mínimo de RAM ou disco é publicado, então a velocidade no seu computador é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site, do README ou das notas de versão; nada foi testado.**',
        ],
        items: [
          '**Ditado mantendo a tecla.** Mantenha a tecla, fale, solte, e o texto limpo é digitado no cursor.',
          '**Modelo de limpeza local.** Quill nos tamanhos 0,8B, 2B ou 4B, com os modos Verbatim, Tidy e Formatted e, na 0.3.1, uma única chave de limpeza ligada/desligada.',
          '**Idiomas.** Inglês por padrão com o Parakeet v2; o Parakeet v3 cobre 25 idiomas com detecção automática, segundo o README.',
          '**API de ditado.** No Linux, outros apps da rede podem enviar áudio ou texto e receber texto limpo, segundo o README.',
          '**Arquivos de modelo verificados.** O Quobi confere o SHA-256 de um modelo antes de carregá-lo, segundo o README.',
          '**Transcrição opcional na nuvem.** Desligada por padrão e ativável com sua própria chave de provedor, segundo a página de privacidade.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o site e o README, o reconhecimento de voz e a limpeza rodam na sua própria CPU ou GPU, e o README diz que nada no caminho do ditado toca a rede.** O site acrescenta que não há conta nem rastreamento e que o app funciona sem conexão com a internet.',
          'A [página de privacidade](https://www.quobi.ai/privacy) diz que o site não usa cookies nem análise de uso, embora a hospedagem mantenha logs de servidor comuns, e que downloads do GitHub e do Hugging Face são requisições comuns que esses serviços podem registrar. Diz também que o app não tem contas, análise de uso nem relatórios de falhas, e que a transcrição opcional na nuvem, se ativada com sua própria chave, envia apenas o áudio da requisição ao provedor escolhido.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. A PromptQuorum não leu o código-fonte em profundidade nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Linux com uma distribuição rolling release atual** que querem ditado mantendo a tecla com modelos locais.',
          '**Usuários de Windows 10 ou 11** que aceitam o instalador antigo 0.2.0.',
          '**Desenvolvedores** que querem um serviço de ditado local que outros apps da rede possam chamar.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O projeto não publica benchmark e a PromptQuorum não ditou nada.',
          '**Declarações de privacidade.** A ausência de acesso à rede e de telemetria não foi conferida no código nem no tráfego de rede.',
          '**Modelo de voz.** O site diz Whisper; o README e as notas dizem Parakeet; as fontes não explicam a diferença.',
          '**Necessidades de hardware.** Não há mínimo de RAM ou disco nem tamanho de download dos modelos publicado, e a exigência de glibc difere entre o README e as notas de versão.',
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
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Ditado de desktop com modelos locais Whisper ou Parakeet e um atalho',
          },
          {
            App: '[Whispering](/pt/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Ditado com modelos locais ou um serviço na nuvem à sua escolha',
          },
          {
            App: '[VoiceTypr](/pt/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago uma vez / AGPL-3.0',
            'Principal diferença': 'Ditado com modelos locais Whisper e Parakeet, opções na nuvem só se ativadas',
          },
          {
            App: '[HoldSpeak](/pt/power-local-llm/holdspeak-review)',
            Plataformas: 'Mac (Apple Silicon)',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Ditado na barra de menus com Parakeet ou Whisper local',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o Quobi.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Quobi funciona sem internet?',
            a: 'O site diz que funciona sem conexão com a internet, e os modelos são baixados na primeira execução. A PromptQuorum não testou o Quobi sem rede.',
          },
          {
            q: 'Qual licença o Quobi usa?',
            a: 'O README indica AGPL-3.0 para o aplicativo e Apache-2.0 para os modelos de limpeza Quill, com licença comercial para uso em código fechado. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'O Quobi é grátis?',
            a: 'O site diz que é gratuito e sem conta. O README menciona uma licença comercial para uso em código fechado, sem preço encontrado.',
          },
          {
            q: 'Quem faz o Quobi?',
            a: 'O site e a página de privacidade citam apenas «Quobi», sem entidade jurídica, endereço postal nem país, então o diretório não mostra bandeira de sede.',
          },
          {
            q: 'Qual é a versão mais recente do Quobi?',
            a: 'A versão mais recente é a [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1), publicada em 24 de dezembro de 2026 só para Linux. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Quobi é um app de ditado gratuito que evolui rápido e que, segundo o criador, mantém reconhecimento de voz e limpeza no seu próprio computador, com uma página de privacidade curta sobre o tratamento de dados. Em contrapartida: um build novo para Linux que exige uma glibc muito recente, um instalador do Windows duas versões atrás, nenhum build para Mac, declarações conflitantes entre site e README sobre o modelo de voz, e afirmações de privacidade e precisão não testadas aqui. Confira primeiro a sua versão da glibc e experimente com ditados pouco sensíveis antes de depender dele.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Quobi](https://www.quobi.ai) — resumo do produto e plataformas, lidos em 26 de dezembro de 2026.',
          '[Página de privacidade do Quobi](https://www.quobi.ai/privacy) — tratamento de dados do site, dos downloads e do app.',
          '[Quobi no GitHub](https://github.com/Quobi-AI/Quobi) — README com modelos, licença e API.',
          '[Versão v0.3.1 do Quobi](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — notas de versão, exigência de glibc e downloads.',
          '[Versão v0.2.0 do Quobi](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — o instalador mais recente do Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Handy](/pt/power-local-llm/handy-review) — um app de ditado de desktop gratuito com modelos locais.',
          '[Análise do Whispering](/pt/power-local-llm/whispering-review) — ditado com modelos locais ou um serviço na nuvem à sua escolha.',
          '[Análise do VoiceTypr](/pt/power-local-llm/voicetypr-review) — um app de ditado para Mac e Windows com modelos locais.',
          '[Análise do HoldSpeak](/pt/power-local-llm/holdspeak-review) — ditado na barra de menus do Mac com modelos locais.',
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
    title: 'مراجعة Quobi: لينكس يتطلب glibc 2.44 ونسخة ويندوز أقدم',
    seoTitle: 'مراجعة Quobi: يتطلب glibc 2.44 ونسخة ويندوز أقدم',
    intro: 'Quobi تطبيق إملاء مجاني لأنظمة لينكس وويندوز، يحوّل بحسب مطوّره مفتاحًا مضغوطًا وصوتك إلى نص منظَّف عند المؤشر، بنماذج للكلام والتنظيف تعمل على حاسوبك أنت. تعكس هذه المراجعة موقعه وصفحة الخصوصية وملف README على GitHub وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'Quobi تطبيق إملاء مجاني بترخيص AGPL-3.0 يشغّل التعرف على الكلام وتنظيف النص على حاسوبك. أحدث إصدار للينكس يتطلب glibc حديثًا، ونسخة ويندوز أقدم.',
    twitterDescription: 'Quobi تطبيق إملاء مجاني بترخيص AGPL-3.0 يشغّل التعرف على الكلام وتنظيف النص على حاسوبك. أحدث إصدار للينكس يتطلب glibc حديثًا، ونسخة ويندوز أقدم.',
    audience: 'من يريد معرفة هل يعمل Quobi على توزيعة لينكس أو حاسوب ويندوز لديه، وما الذي غيّره أحدث إصدار، وما البيانات التي تغادر الجهاز، وأي الادعاءات تركتها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Quobi',
    targetKeywords: [
      'مراجعة quobi',
      'quobi إملاء',
      'quobi.ai',
      'quobi الإملاء الصوتي',
      'quobi نموذج quill',
      'quobi linux appimage',
      'quobi ويندوز',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi (الإصدار 0.3.1، صدر في 24 ديسمبر 2026) تطبيق إملاء مجاني ومفتوح المصدر يعمل فيه التعرف على الكلام وتنظيف النص، بحسب مطوّره، على حاسوبك أنت.** أحدث إصدار للينكس فقط ويتطلب glibc حديثًا جدًا، لذا يستخدم مستخدمو ويندوز نسخة أقدم؛ وكل سلوك موصوف هنا هو تصريح من المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل سيعمل Quobi على حاسوبي؟',
        answer: 'على لينكس فقط إذا كانت توزيعتك تضم glibc حديثًا جدًا: تقول ملاحظات الإصدار 0.3.1 إنه 2.44 أو أحدث، ويقول README إنه 2.39 أو أحدث، وعلى الأنظمة الأقدم البناء من الشيفرة المصدرية. وعلى ويندوز 10 أو 11 (64 بت) تحصل على مثبّت 0.2.0 الأقدم لأن 0.3.1 ليس له نسخة ويندوز.',
        bullets: [
          'التنزيلات: ملف AppImage للينكس (v0.3.1) ومثبّت لويندوز (v0.2.0).',
          'بحسب README يعمل التعرف على الكلام على المعالج المركزي، ويستخدم التنظيف Vulkan على أي معالج رسومي أو يعود إلى المعالج المركزي.',
          'بحسب صفحة الخصوصية لا يوجد حساب ولا تحليلات، والنسخ السحابي الاختياري معطّل افتراضيًا.',
          'أندرويد مذكور على أنه «قريبًا» ولا توجد نسخة لماك مدرجة.',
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
        label: 'قبل تثبيت Quobi',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Quobi؟',
        anchor: 'what-is-quobi',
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
            text: 'Quobi تطبيق إملاء مجاني يكتب ما تقوله عند المؤشر، بنموذج كلام ونموذج تنظيف صغير على حاسوبك أنت.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط مفتاحًا وتتحدث ثم تتركه؛ وبحسب المشروع يُنسخ الصوت محليًا ويصقله نموذج لغوي صغير قبل أن يظهر النص عند المؤشر.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.3.1 في 24 ديسمبر 2026 وسبقه 0.3.0 في 18 ديسمبر؛ ولا ينطبق تحذير المشروع المهجور.',
          'المنصات: لينكس (AppImage بمعمارية x86-64) وويندوز 10 أو 11 (مثبّت 64 بت)؛ ولا يزال مثبّت ويندوز v0.2.0.',
          'النماذج: NVIDIA Parakeet للكلام بحسب README وملاحظات الإصدار، وQuill نموذج تنظيف مضبوط بثلاثة أحجام.',
          'الترخيص: AGPL-3.0 للتطبيق وApache-2.0 لأوزان Quill، وترخيص تجاري عند الطلب بحسب README.',
          'الأساس: الموقع وصفحة الخصوصية وREADME وملاحظات الإصدار، قُرئت في 26 ديسمبر 2026، دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Quobi ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والدقة والخصوصية هو تصريحات المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Quobi',
        content: '**تحقق أولًا من توزيعة لينكس لديك: أحدث AppImage لـ Quobi يتطلب glibc حديثًا جدًا، ولا يزال مستخدمو ويندوز على النسخة الأقدم 0.2.0.**',
        items: [
          'ما لا يبرزه الموقع: تقول [ملاحظات الإصدار 0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) إن AppImage يتطلب glibc 2.44 أو أحدث، وتعادله بتوزيعة متجددة حديثة مثل Arch، بينما يذكر README الإصدار 2.39 أو أحدث؛ وعلى الأنظمة الأقدم البناء من الشيفرة المصدرية.',
          'حد معروف: الإصدار 0.3.1 للينكس فقط، فيبقى مثبّت ويندوز هو [النسخة 0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)؛ وأندرويد مذكور على أنه «قريبًا» ولا توجد نسخة لماك مدرجة.',
          'احذر: يقول الموقع إن خطوة الكلام تستخدم Whisper بينما يذكر README وملاحظات الإصدار NVIDIA Parakeet؛ وعلى لينكس تتيح واجهة المطوّرين الاختيارية لتطبيقات أخرى على شبكتك إرسال صوت أو نص إلى Quobi، وبحسب صفحة الخصوصية فإن النسخ السحابي الاختياري إذا فعّلته بمفتاحك يرسل ذلك الصوت إلى المزوّد الذي تختاره.',
          'بدائل: [Handy](/ar/power-local-llm/handy-review) أو [Whispering](/ar/power-local-llm/whispering-review) أو [VoiceTypr](/ar/power-local-llm/voicetypr-review).',
          'ما تضيفه هذه الصفحة: حدود المنصات والتصريحات المتعارضة عن النموذج في مكان واحد، مع نسبة ادعاءات المطوّر إلى أصحابها.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Quobi ولم تختبره.',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'ما هو Quobi؟',
        content: [
          '**Quobi إملاء صوتي مفتوح المصدر: تضغط مفتاحًا وتتحدث ثم تتركه، وبحسب المطوّر يُكتب نص منظَّف عند المؤشر.** يصف README نموذج NVIDIA Parakeet لتحويل الكلام إلى نص عبر sherpa-onnx على المعالج المركزي، وQuill نموذج تنظيف مضبوط انطلاقًا من Qwen3.5 بأحجام 0.8B و2B و4B ويعمل عبر llama.cpp. وللتنظيف ثلاثة أوضاع (Verbatim وTidy وFormatted).',
          'يُنشر المشروع على [quobi.ai](https://www.quobi.ai) وعلى GitHub باسم [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi). أضاف الإصدار 0.3.0 واجهة إملاء لتطبيقات أخرى، وغيّر 0.3.1 طريقة قطع التسجيلات الطويلة وشدّد أمر «scratch that». ويسمّي الموقع وصفحة الخصوصية المشغّل «Quobi» فقط، مع عنوان الاتصال privacy@quobi.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Quobi من إصدارات GitHub، بملف AppImage للينكس ومثبّت لويندوز.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'لينكس (x86-64)',
            'كيف تحصل عليه': '[Quobi-x86_64.AppImage، v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            'الخيار': 'ويندوز 10 أو 11 (64 بت)',
            'كيف تحصل عليه': '[Quobi_0.2.0_x64-setup.exe، v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            'الخيار': 'Mac',
            'كيف تحصل عليه': 'لا توجد نسخة مدرجة',
          },
          {
            'الخيار': 'Android',
            'كيف تحصل عليه': 'مذكور على أنه قريبًا',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            'الخيار': 'صفحة الخصوصية',
            'كيف تحصل عليه': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: 'الإصدار المراجَع: 0.3.1، صدر في 24 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهو آخر تحديث للمشروع وقت الفحص. يبلغ حجم AppImage نحو 187 ميبيبايت ومثبّت ويندوز نحو 55 ميبيبايت بحسب أحجام ملفات الإصدار؛ وتُنزَّل نماذج الكلام والتنظيف عند أول تشغيل. يصف الموقع التطبيق بأنه مجاني دون حساب. لم تنزّل PromptQuorum الملفات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا تنشر المصادر حدًّا أدنى للذاكرة ولا أحجام تنزيل النماذج؛ ولنسخة لينكس متطلب صارم لـ glibc.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'لينكس',
            'ما تقوله المصادر': 'AppImage بمعمارية x86-64؛ وglibc 2.44 أو أحدث بحسب ملاحظات 0.3.1، و2.39 أو أحدث بحسب README',
          },
          {
            'البند': 'ويندوز',
            'ما تقوله المصادر': 'ويندوز 10 أو 11، 64 بت، مثبّت؛ وأحدث بناء هو 0.2.0',
          },
          {
            'البند': 'خطوة الكلام',
            'ما تقوله المصادر': 'تعمل على المعالج المركزي دون حاجة إلى معالج رسومي، بحسب README',
          },
          {
            'البند': 'خطوة التنظيف',
            'ما تقوله المصادر': 'Vulkan على أي معالج رسومي، أو المعالج المركزي فقط؛ وحجم Quill 0.8B يعمل على أي معالج بحسب ملاحظات الإصدار',
          },
          {
            'البند': 'اختصارات Wayland',
            'ما تقوله المصادر': 'يلزم الانتماء إلى مجموعة `input` لواجهة evdev بحسب ملاحظات الإصدار',
          },
        ],
        note: 'لا يُنشر حد أدنى للذاكرة أو القرص، لذا فالسرعة على حاسوبك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع أو README أو ملاحظات الإصدار؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**إملاء بالضغط والتحدث.** اضغط المفتاح وتحدث ثم اتركه فيُكتب النص المنظَّف عند المؤشر.',
          '**نموذج تنظيف محلي.** Quill بأحجام 0.8B و2B و4B، مع أوضاع Verbatim وTidy وFormatted ومفتاح واحد لتشغيل التنظيف وإيقافه في 0.3.1.',
          '**اللغات.** الإنجليزية افتراضيًا مع Parakeet v2؛ ويغطي Parakeet v3 خمسًا وعشرين لغة مع كشف تلقائي بحسب README.',
          '**واجهة الإملاء.** على لينكس يمكن لتطبيقات أخرى على شبكتك إرسال صوت أو نص واستلام نص منظَّف، بحسب README.',
          '**ملفات نماذج مُتحقَّق منها.** يتحقق Quobi من SHA-256 للنموذج قبل تحميله، بحسب README.',
          '**نسخ سحابي اختياري.** معطّل افتراضيًا ويمكن تفعيله بمفتاح مزوّدك، بحسب صفحة الخصوصية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الموقع وREADME يعمل التعرف على الكلام والتنظيف على معالجك المركزي أو الرسومي، ويقول README إن شيئًا في مسار الإملاء لا يلمس الشبكة.** ويضيف الموقع أنه لا حساب ولا تتبع وأن التطبيق يعمل دون اتصال بالإنترنت.',
          'تقول [صفحة الخصوصية](https://www.quobi.ai/privacy) إن الموقع لا يضع ملفات تعريف ارتباط ولا يستخدم تحليلات، لكن مضيّفه يحتفظ بسجلات خادم معتادة، وإن التنزيل من GitHub وHugging Face طلبات عادية قد تسجّلها تلك الخدمات. وتقول أيضًا إن التطبيق بلا حسابات أو تحليلات أو تقارير أعطال، وإن النسخ السحابي الاختياري إذا فعّلته بمفتاحك يرسل صوت ذلك الطلب فقط إلى المزوّد الذي تختاره.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو لينكس بتوزيعة متجددة حديثة** يريدون إملاءً بالضغط والتحدث مع نماذج محلية.',
          '**مستخدمو ويندوز 10 أو 11** الذين يقبلون مثبّت 0.2.0 الأقدم.',
          '**المطوّرون** الذين يريدون خدمة إملاء محلية يمكن لتطبيقات أخرى على شبكتهم استدعاؤها.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا ينشر المشروع أي اختبار أداء ولم تجرِ PromptQuorum أي إملاء.',
          '**تصريحات الخصوصية.** لم يُتحقق من عدم لمس الشبكة وغياب القياسات عن بُعد بالرجوع إلى الشيفرة أو حركة الشبكة.',
          '**نموذج الكلام.** يقول الموقع Whisper ويقول README وملاحظات الإصدار Parakeet؛ ولا تشرح المصادر الفرق.',
          '**احتياجات العتاد.** لا يُنشر حد أدنى للذاكرة أو القرص ولا حجم تنزيل النماذج، ويختلف متطلب glibc بين README وملاحظات الإصدار.',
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
            'الفرق الرئيسي': 'إملاء لسطح المكتب بنماذج Whisper أو Parakeet محلية واختصار',
          },
          {
            'التطبيق': '[Whispering](/ar/power-local-llm/whispering-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'إملاء بنماذج محلية أو خدمة سحابية تختارها',
          },
          {
            'التطبيق': '[VoiceTypr](/ar/power-local-llm/voicetypr-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'دفعة واحدة / AGPL-3.0',
            'الفرق الرئيسي': 'إملاء بنماذج Whisper وParakeet محلية، والخيارات السحابية بتفعيل منك',
          },
          {
            'التطبيق': '[HoldSpeak](/ar/power-local-llm/holdspeak-review)',
            'المنصات': 'Mac (Apple Silicon)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إملاء من شريط القوائم بـ Parakeet أو Whisper محليًا',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Quobi.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Quobi دون إنترنت؟',
            a: 'يقول الموقع إنه يعمل دون اتصال بالإنترنت، وتُنزَّل النماذج عند أول تشغيل. لم تختبر PromptQuorum التطبيق دون شبكة.',
          },
          {
            q: 'ما ترخيص Quobi؟',
            a: 'يذكر README ترخيص AGPL-3.0 للتطبيق وApache-2.0 لنماذج التنظيف Quill، مع ترخيص تجاري للاستخدام المغلق المصدر. هذه ليست استشارة قانونية.',
          },
          {
            q: 'هل Quobi مجاني؟',
            a: 'يقول الموقع إنه مجاني دون حساب. ويذكر README ترخيصًا تجاريًا للاستخدام المغلق المصدر دون أن نجد سعرًا.',
          },
          {
            q: 'من يصنع Quobi؟',
            a: 'يذكر الموقع وصفحة الخصوصية «Quobi» فقط، دون كيان قانوني أو عنوان بريدي أو دولة، لذا لا يعرض الدليل علم المقر.',
          },
          {
            q: 'ما أحدث إصدار من Quobi؟',
            a: 'أحدث إصدار هو [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)، صدر في 24 ديسمبر 2026 للينكس فقط. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Quobi تطبيق إملاء مجاني سريع التطور، يُبقي بحسب مطوّره التعرف على الكلام والتنظيف على حاسوبك، ويشرح تعامله مع البيانات في صفحة خصوصية قصيرة. في المقابل يتطلب أحدث إصدار للينكس glibc حديثًا جدًا، ومثبّت ويندوز متأخر بإصدارين، ولا توجد نسخة لماك، ويتعارض الموقع وREADME في نموذج الكلام، ولم تُختبر هنا ادعاءات الخصوصية والدقة. تحقق أولًا من إصدار glibc لديك وجرّبه بإملاء غير حساس قبل الاعتماد عليه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Quobi](https://www.quobi.ai) — ملخص المنتج والمنصات، قُرئ في 26 ديسمبر 2026.',
          '[صفحة خصوصية Quobi](https://www.quobi.ai/privacy) — معالجة البيانات للموقع والتنزيلات والتطبيق.',
          '[Quobi على GitHub](https://github.com/Quobi-AI/Quobi) — README مع النماذج والترخيص وواجهة API.',
          '[إصدار Quobi v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — ملاحظات الإصدار ومتطلب glibc والتنزيلات.',
          '[إصدار Quobi v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — أحدث مثبّت لويندوز.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني لسطح المكتب بنماذج محلية.',
          '[مراجعة Whispering](/ar/power-local-llm/whispering-review) — إملاء بنماذج محلية أو خدمة سحابية تختارها.',
          '[مراجعة VoiceTypr](/ar/power-local-llm/voicetypr-review) — تطبيق إملاء لـ Mac وWindows بنماذج محلية.',
          '[مراجعة HoldSpeak](/ar/power-local-llm/holdspeak-review) — إملاء من شريط قوائم Mac بنماذج محلية.',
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
    title: 'Quobi 评测：Linux 版需要 glibc 2.44，Windows 版较旧',
    seoTitle: 'Quobi 评测：需 glibc 2.44，Windows 版旧',
    intro: 'Quobi 是一款面向 Linux 和 Windows 的免费听写应用，据其开发方介绍，按住热键说话后，由运行在你自己电脑上的语音和清理模型，把整理好的文字输入到光标处。本评测依据 2026 年 12 月 26 日阅读的官网、隐私页面、GitHub README 和发布说明；PromptQuorum 没有安装或运行过它。',
    metaDescription: '采用 AGPL-3.0 的免费听写应用 Quobi，在你自己的电脑上运行语音识别和文本清理。最新的 Linux 版需要很新的 glibc，Windows 版仍是旧版本。',
    twitterDescription: '采用 AGPL-3.0 的免费听写应用 Quobi，在你自己的电脑上运行语音识别和文本清理。最新的 Linux 版需要很新的 glibc，Windows 版仍是旧版本。',
    audience: '想了解 Quobi 能否在自己的 Linux 发行版或 Windows 电脑上运行、最新版本改了什么、哪些数据会离开电脑，以及哪些说法来源尚未证实的读者。',
    readTime: '6 分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Quobi 评测',
    targetKeywords: [
      'quobi 评测',
      'quobi 听写',
      'quobi.ai',
      'quobi 语音输入',
      'quobi quill 模型',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi（版本 0.3.1，2026 年 12 月 24 日发布）是一款免费开源的听写应用，据其开发方称，语音识别和文本清理都在你自己的电脑上运行。** 最新版本仅限 Linux 且需要很新的 glibc，所以 Windows 用户用的是较旧的版本；这里描述的每一项行为都是项目自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Quobi 能在我的电脑上运行吗？',
        answer: '在 Linux 上，只有发行版的 glibc 很新才行：0.3.1 的发布说明写 2.44 或更高，README 写 2.39 或更高，更旧的系统需要从源码构建。在 Windows 10 或 11（64 位）上，由于 0.3.1 没有 Windows 版，你得到的是旧的 0.2.0 安装程序。',
        bullets: [
          '下载：Linux AppImage（v0.3.1）和 Windows 安装程序（v0.2.0）。',
          '据 README，语音识别在 CPU 上运行，清理步骤在任意 GPU 上使用 Vulkan，或退回 CPU。',
          '据隐私页面，没有账户也没有分析，可选的云端转写默认关闭。',
          'Android 被标为“即将推出”，没有列出 Mac 版。',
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
        label: '安装 Quobi 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Quobi 是什么？',
        anchor: 'what-is-quobi',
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
            text: 'Quobi 是一款免费的听写应用，把你说的话输入到光标处，语音模型和一个小型清理模型都运行在你自己的电脑上。',
          },
          {
            type: 'plain-terms',
            text: '你按住热键、说话、松开；据项目称，音频在本地转写，并由一个小型语言模型润色后，文字才出现在光标处。',
          },
        ],
        items: [
          '维护：0.3.1 版于 2026 年 12 月 24 日发布，上一版 0.3.0 于 12 月 18 日发布；不适用停更警告。',
          '平台：Linux（x86-64 AppImage）和 Windows 10 或 11（64 位安装程序）；Windows 安装程序仍是 v0.2.0。',
          '模型：据 README 和发布说明，语音用 NVIDIA Parakeet，清理用三种尺寸的微调模型 Quill。',
          '许可证：应用为 AGPL-3.0，Quill 权重为 Apache-2.0，据 README 可申请商业许可。',
          '依据：官网、隐私页面、README 和发布说明，2026 年 12 月 26 日阅读，未做实测。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 Quobi。以下关于速度、准确度和隐私的说法均为项目自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Quobi 之前',
        content: '**先检查你的 Linux 发行版：最新的 Quobi AppImage 需要很新的 glibc，而 Windows 用户仍停留在较旧的 0.2.0 版本。**',
        items: [
          '官网没有突出的信息：[0.3.1 发布说明](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)称 AppImage 需要 glibc 2.44 或更高，并把它等同于 Arch 这类最新的滚动发行版，而 README 写的是 2.39 或更高；更旧的系统需要从源码构建。',
          '已知限制：0.3.1 仅限 Linux，所以 Windows 安装程序仍是 [0.2.0 版本](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)；Android 被标为“即将推出”，没有列出 Mac 版。',
          '需要留意：官网说语音步骤使用 Whisper，而 README 和发布说明写的是 NVIDIA Parakeet；在 Linux 上，可选的开发者 API 允许网络中的其他应用向 Quobi 发送音频或文字，据隐私页面，若用自己的密钥开启可选的云端转写，该音频会发给你选择的提供商。',
          '替代方案：[Handy](/zh/power-local-llm/handy-review)、[Whispering](/zh/power-local-llm/whispering-review) 或 [VoiceTypr](/zh/power-local-llm/voicetypr-review)。',
          '本页补充的内容：把平台限制和相互矛盾的模型说法放在一处，并注明为开发方自己的主张。',
        ],
        note: '2026 年 12 月 26 日阅读；PromptQuorum 没有安装或测试 Quobi。',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'Quobi 是什么？',
        content: [
          '**Quobi 是一款开源语音听写应用：按住热键、说话、松开，据开发方称，整理好的文字会输入到光标处。** README 介绍说，语音转文字使用经 sherpa-onnx 在 CPU 上运行的 NVIDIA Parakeet，清理使用基于 Qwen3.5 微调、有 0.8B、2B 和 4B 三种尺寸的 Quill，通过 llama.cpp 运行。清理有 Verbatim、Tidy 和 Formatted 三种模式。',
          '项目发布在 [quobi.ai](https://www.quobi.ai) 和 GitHub 的 [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)。0.3.0 版新增了供其他应用调用的听写 API，0.3.1 版改变了长录音的切分方式，并让“scratch that”命令更严格。官网和隐私页面只把运营方称为“Quobi”，联系邮箱为 privacy@quobi.ai。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Quobi 从 GitHub 发布页下载，Linux 提供 AppImage，Windows 提供安装程序。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Linux（x86-64）',
            '获取方式': '[Quobi-x86_64.AppImage，v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            '选项': 'Windows 10 或 11（64 位）',
            '获取方式': '[Quobi_0.2.0_x64-setup.exe，v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            '选项': 'Mac',
            '获取方式': '未列出',
          },
          {
            '选项': 'Android',
            '获取方式': '标为即将推出',
          },
          {
            '选项': '官网',
            '获取方式': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            '选项': '隐私页面',
            '获取方式': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: '评测版本：0.3.1，据 GitHub 发布页于 2026 年 12 月 24 日发布，是检查时的最新上游更新。据发布文件大小，AppImage 约 187 MiB，Windows 安装程序约 55 MiB；语音模型和一个清理模型在首次运行时下载。官网称应用免费且无需账户。PromptQuorum 没有下载或运行这些文件。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源没有公布最低内存要求和模型下载大小；Linux 版对 glibc 有严格要求。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'Linux',
            '来源所述': 'x86-64 AppImage；glibc 据 0.3.1 发布说明为 2.44 或更高，据 README 为 2.39 或更高',
          },
          {
            '项目': 'Windows',
            '来源所述': 'Windows 10 或 11，64 位，安装程序；最新构建为 0.2.0',
          },
          {
            '项目': '语音步骤',
            '来源所述': '据 README 在 CPU 上运行，无需 GPU',
          },
          {
            '项目': '清理步骤',
            '来源所述': '任意 GPU 上的 Vulkan，或仅用 CPU；据发布说明，0.8B 尺寸的 Quill 可在任何 CPU 上运行',
          },
          {
            '项目': 'Wayland 热键',
            '来源所述': '据发布说明，evdev 后端需要加入 `input` 用户组',
          },
        ],
        note: '没有公布最低内存或磁盘要求，因此在你电脑上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网、README 或发布说明，均未经测试。**',
        ],
        items: [
          '**按住说话式听写。** 按住热键、说话、松开，整理后的文字就输入到光标处。',
          '**本地清理模型。** 有 0.8B、2B、4B 三种尺寸的 Quill，带 Verbatim、Tidy、Formatted 模式，0.3.1 版还有一个统一的清理开关。',
          '**语言。** 默认使用 Parakeet v2 的英语；据 README，Parakeet v3 支持 25 种语言并可自动识别。',
          '**听写 API。** 据 README，在 Linux 上网络中的其他应用可以发送音频或文字并取回整理后的文字。',
          '**模型文件校验。** 据 README，Quobi 在加载模型前会校验其 SHA-256。',
          '**可选的云端转写。** 据隐私页面默认关闭，可用你自己的提供商密钥开启。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据官网和 README，语音识别和清理在你自己的 CPU 或 GPU 上运行，README 称听写路径上没有任何环节接触网络。** 官网补充说没有账户、没有跟踪，应用无需联网即可使用。',
          '[隐私页面](https://www.quobi.ai/privacy)称网站不设置 Cookie、不使用分析工具，但其托管方会保留常规服务器日志，从 GitHub 和 Hugging Face 下载属于普通请求，这些服务可能会记录。页面还称应用没有账户、分析或崩溃报告，若用自己的密钥开启可选的云端转写，只有该次请求的音频会发给你选择的提供商。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用较新滚动发行版的 Linux 用户**，想要搭配本地模型的按住说话式听写。',
          '**Windows 10 或 11 用户**，能接受较旧的 0.2.0 安装程序。',
          '**开发者**，想要一个网络中其他应用可以调用的本地听写服务。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 项目没有公布基准测试，PromptQuorum 也没有实际听写。',
          '**隐私说法。** 不接触网络和无遥测的说法没有对照代码或网络流量核实。',
          '**语音模型。** 官网写 Whisper，README 和发布说明写 Parakeet；来源没有解释这一差异。',
          '**硬件需求。** 没有公布最低内存或磁盘要求，也没有公布模型下载大小，且 glibc 要求在 README 与发布说明之间不一致。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': '桌面听写，使用本地 Whisper 或 Parakeet 模型和快捷键',
          },
          {
            '应用': '[Whispering](/zh/power-local-llm/whispering-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／AGPL-3.0',
            '主要区别': '听写，使用本地模型或你选择的云服务',
          },
          {
            '应用': '[VoiceTypr](/zh/power-local-llm/voicetypr-review)',
            '平台': 'Mac、Windows',
            '价格／许可证': '一次性付费／AGPL-3.0',
            '主要区别': '听写，使用本地 Whisper 和 Parakeet 模型，云端选项需手动开启',
          },
          {
            '应用': '[HoldSpeak](/zh/power-local-llm/holdspeak-review)',
            '平台': 'Mac（Apple Silicon）',
            '价格／许可证': '免费／MIT',
            '主要区别': '菜单栏听写，使用本地 Parakeet 或 Whisper',
          },
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面确认当前价格、许可证和平台。以上均未与 Quobi 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Quobi 可以离线使用吗？',
            a: '官网称无需联网即可使用，模型在首次运行时下载。PromptQuorum 没有在断网状态下测试过 Quobi。',
          },
          {
            q: 'Quobi 使用什么许可证？',
            a: 'README 写明应用为 AGPL-3.0，Quill 清理模型为 Apache-2.0，并提供用于闭源用途的商业许可。这不是法律建议。',
          },
          {
            q: 'Quobi 免费吗？',
            a: '官网称免费且无需账户。README 提到了用于闭源用途的商业许可，但我们没有找到价格。',
          },
          {
            q: 'Quobi 是谁做的？',
            a: '官网和隐私页面只写了“Quobi”，没有法律实体、邮寄地址或国家，因此目录不显示总部国旗。',
          },
          {
            q: 'Quobi 的最新版本是什么？',
            a: '最新版本是 [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)，2026 年 12 月 24 日仅为 Linux 发布。2026 年 12 月 26 日核对。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Quobi 是一款更新很快的免费听写应用，据开发方称把语音识别和清理留在你自己的电脑上，并用一个简短的隐私页面说明数据处理方式。不利之处是：最新的 Linux 版需要很新的 glibc，Windows 安装程序落后两个版本，没有 Mac 版，官网与 README 对语音模型的说法不一致，其隐私和准确度说法在此也未经测试。建议先检查 glibc 版本，用非敏感内容试用后再决定是否依赖它。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Quobi 官网](https://www.quobi.ai) — 产品概述与平台，2026 年 12 月 26 日阅读。',
          '[Quobi 隐私页面](https://www.quobi.ai/privacy) — 网站、下载和应用的数据处理。',
          '[Quobi 的 GitHub 仓库](https://github.com/Quobi-AI/Quobi) — 含模型、许可证和 API 的 README。',
          '[Quobi v0.3.1 发布页](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — 发布说明、glibc 要求和下载。',
          '[Quobi v0.2.0 发布页](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — 最新的 Windows 安装程序。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy 评测](/zh/power-local-llm/handy-review) — 一款使用本地模型的免费桌面听写应用。',
          '[Whispering 评测](/zh/power-local-llm/whispering-review) — 使用本地模型或你选择的云服务的听写。',
          '[VoiceTypr 评测](/zh/power-local-llm/voicetypr-review) — 一款使用本地模型的 Mac 和 Windows 听写应用。',
          '[HoldSpeak 评测](/zh/power-local-llm/holdspeak-review) — 使用本地模型的 Mac 菜单栏听写。',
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
    title: 'Quobi 리뷰: Linux는 glibc 2.44가 필요하고 Windows 빌드는 더 오래됨',
    seoTitle: 'Quobi 리뷰: glibc 2.44 필요, Windows는 구버전',
    intro: 'Quobi는 Linux와 Windows용 무료 받아쓰기 앱으로, 개발사 설명에 따르면 단축키를 누른 채 말하면 내 컴퓨터에서 도는 음성·정리 모델이 다듬은 텍스트를 커서 위치에 입력합니다. 이 리뷰는 2026년 12월 26일에 읽은 공식 사이트, 개인정보 페이지, GitHub README, 릴리스 노트를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'AGPL-3.0 무료 받아쓰기 앱 Quobi는 음성 인식과 텍스트 정리를 내 컴퓨터에서 실행합니다. 최신 Linux 빌드는 최신 glibc가 필요하고 Windows는 구버전입니다.',
    twitterDescription: 'AGPL-3.0 무료 받아쓰기 앱 Quobi는 음성 인식과 텍스트 정리를 내 컴퓨터에서 실행합니다. 최신 Linux 빌드는 최신 glibc가 필요하고 Windows는 구버전입니다.',
    audience: 'Quobi가 내 Linux 배포판이나 Windows PC에서 돌아가는지, 최신 릴리스가 무엇을 바꿨는지, 어떤 데이터가 컴퓨터 밖으로 나가는지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 분.',
    readTime: '읽는 데 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Quobi 리뷰',
    targetKeywords: [
      'quobi 리뷰',
      'quobi 받아쓰기',
      'quobi.ai',
      'quobi 음성 입력',
      'quobi quill 모델',
      'quobi linux appimage',
      'quobi windows',
      'quobi agpl',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Quobi(버전 0.3.1, 2026년 12월 24일 공개)는 개발사에 따르면 음성 인식과 텍스트 정리가 내 컴퓨터에서 실행되는 무료 오픈 소스 받아쓰기 앱입니다.** 최신 릴리스는 Linux 전용이며 매우 최신의 glibc가 필요해서 Windows 사용자는 더 오래된 빌드를 쓰며, 여기에 적은 동작은 모두 프로젝트 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Quobi가 내 컴퓨터에서 돌아갈까요?',
        answer: 'Linux에서는 배포판의 glibc가 매우 최신일 때만 됩니다. 0.3.1 릴리스 노트는 2.44 이상, README는 2.39 이상이라고 하며, 더 오래된 시스템은 소스에서 빌드해야 합니다. Windows 10/11(64비트)에서는 0.3.1에 Windows 빌드가 없어 구버전 0.2.0 설치 프로그램을 받습니다.',
        bullets: [
          '다운로드: Linux용 AppImage(v0.3.1)와 Windows용 설치 프로그램(v0.2.0).',
          'README에 따르면 음성 인식은 CPU에서 돌고, 정리는 모든 GPU의 Vulkan을 쓰거나 CPU로 대체됩니다.',
          '개인정보 페이지에 따르면 계정과 분석이 없고, 선택 사항인 클라우드 받아쓰기는 기본적으로 꺼져 있습니다.',
          'Android는 “곧 출시”로 표시되고 Mac 빌드는 나열되지 않습니다.',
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
        label: 'Quobi를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Quobi란?',
        anchor: 'what-is-quobi',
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
            text: 'Quobi는 말한 내용을 커서 위치에 입력해 주는 무료 받아쓰기 앱으로, 음성 모델과 작은 정리 모델이 내 컴퓨터에서 실행됩니다.',
          },
          {
            type: 'plain-terms',
            text: '단축키를 누른 채 말하고 놓으면, 프로젝트 설명에 따르면 음성이 로컬에서 변환되고 작은 언어 모델이 다듬은 뒤 커서 위치에 텍스트가 나타납니다.',
          },
        ],
        items: [
          '유지보수: 버전 0.3.1은 2026년 12월 24일, 직전의 0.3.0은 12월 18일에 공개되었습니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '플랫폼: Linux(x86-64 AppImage)와 Windows 10/11(64비트 설치 프로그램). Windows 설치 프로그램은 아직 v0.2.0입니다.',
          '모델: README와 릴리스 노트에 따르면 음성은 NVIDIA Parakeet, 정리는 세 가지 크기의 미세 조정 모델 Quill.',
          '라이선스: 앱은 AGPL-3.0, Quill 가중치는 Apache-2.0이며, README에 따르면 요청 시 상업용 라이선스가 있습니다.',
          '근거: 공식 사이트, 개인정보 페이지, README, 릴리스 노트(2026년 12월 26일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Quobi를 설치, 실행, 측정하지 않았습니다. 아래의 속도·정확도·개인정보 관련 서술은 프로젝트 자체의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Quobi를 설치하기 전에',
        content: '**먼저 Linux 배포판을 확인하세요. 최신 Quobi AppImage는 매우 최신의 glibc가 필요하고, Windows 사용자는 아직 구버전 0.2.0을 씁니다.**',
        items: [
          '사이트가 앞세우지 않는 점: [0.3.1 릴리스 노트](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)는 AppImage에 glibc 2.44 이상이 필요하며 Arch 같은 최신 롤링 릴리스 배포판에 해당한다고 설명하고, README는 2.39 이상이라고 합니다. 더 오래된 시스템은 소스에서 빌드해야 합니다.',
          '알려진 한계: 0.3.1은 Linux 전용이라 Windows 설치 프로그램은 [0.2.0 빌드](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)로 남아 있습니다. Android는 “곧 출시”이고 Mac 빌드는 나열되지 않습니다.',
          '주의: 사이트는 음성 단계가 Whisper를 쓴다고 하지만 README와 릴리스 노트는 NVIDIA Parakeet라고 합니다. Linux에서는 선택 사항인 개발자 API로 네트워크의 다른 앱이 Quobi에 음성이나 텍스트를 보낼 수 있고, 개인정보 페이지에 따르면 본인 키로 선택적 클라우드 받아쓰기를 켜면 그 음성이 고른 제공업체로 갑니다.',
          '대안: [Handy](/ko/power-local-llm/handy-review), [Whispering](/ko/power-local-llm/whispering-review), [VoiceTypr](/ko/power-local-llm/voicetypr-review).',
          '이 페이지가 더하는 것: 플랫폼 한계와 서로 엇갈리는 모델 설명을, 개발사 주장임을 밝혀 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일 확인. PromptQuorum은 Quobi를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-quobi',
        title: 'Quobi란?',
        content: [
          '**Quobi는 오픈 소스 음성 받아쓰기 앱으로, 단축키를 누른 채 말하고 놓으면 개발사 설명에 따르면 다듬은 텍스트가 커서 위치에 입력됩니다.** README에는 음성 변환에 sherpa-onnx를 통해 CPU에서 도는 NVIDIA Parakeet, 정리에 Qwen3.5를 바탕으로 미세 조정한 0.8B·2B·4B 모델 Quill(llama.cpp로 실행)을 쓴다고 나와 있습니다. 정리에는 Verbatim, Tidy, Formatted의 세 모드가 있습니다.',
          '프로젝트는 [quobi.ai](https://www.quobi.ai)와 GitHub의 [Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)에서 공개됩니다. 0.3.0에서 다른 앱을 위한 받아쓰기 API가 추가되었고, 0.3.1에서는 긴 녹음을 자르는 방식이 바뀌고 “scratch that” 명령이 더 엄격해졌습니다. 사이트와 개인정보 페이지는 운영자를 “Quobi”로만 적고 연락처는 privacy@quobi.ai입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Quobi는 GitHub 릴리스에서 내려받으며, Linux는 AppImage, Windows는 설치 프로그램입니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Linux(x86-64)',
            '입수 방법': '[Quobi-x86_64.AppImage, v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)',
          },
          {
            '항목': 'Windows 10/11(64비트)',
            '입수 방법': '[Quobi_0.2.0_x64-setup.exe, v0.2.0](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0)',
          },
          {
            '항목': 'Mac',
            '입수 방법': '나열된 빌드 없음',
          },
          {
            '항목': 'Android',
            '입수 방법': '곧 출시로 표시됨',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[quobi.ai](https://www.quobi.ai)',
          },
          {
            '항목': '개인정보 페이지',
            '입수 방법': '[quobi.ai/privacy](https://www.quobi.ai/privacy)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/Quobi-AI/Quobi](https://github.com/Quobi-AI/Quobi)',
          },
        ],
        note: '확인한 버전: 0.3.1. GitHub 릴리스 페이지에 따르면 2026년 12월 24일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 릴리스 파일 크기로 보면 AppImage는 약 187 MiB, Windows 설치 프로그램은 약 55 MiB이고, 음성 모델과 정리 모델은 첫 실행 때 내려받습니다. 사이트는 무료이며 계정이 필요 없다고 합니다. PromptQuorum은 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 RAM 최소 사양도 모델 다운로드 크기도 없으며, Linux 빌드에는 엄격한 glibc 요구 사항이 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Linux',
            '출처의 설명': 'x86-64 AppImage. glibc는 0.3.1 릴리스 노트에 2.44 이상, README에 2.39 이상',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'Windows 10/11, 64비트, 설치 프로그램. 최신 빌드는 0.2.0',
          },
          {
            '항목': '음성 단계',
            '출처의 설명': 'README에 따르면 CPU에서 실행되며 GPU 불필요',
          },
          {
            '항목': '정리 단계',
            '출처의 설명': '모든 GPU의 Vulkan 또는 CPU만. 릴리스 노트에 따르면 Quill 0.8B는 어떤 CPU에서도 동작',
          },
          {
            '항목': 'Wayland 단축키',
            '출처의 설명': '릴리스 노트에 따르면 evdev 백엔드에는 `input` 그룹 소속이 필요',
          },
        ],
        note: 'RAM이나 디스크 최소 사양이 공개되지 않아 사용하는 컴퓨터에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 공식 사이트, README, 릴리스 노트에서 가져왔으며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**누르고 말하는 받아쓰기.** 단축키를 누른 채 말하고 놓으면 다듬은 텍스트가 커서 위치에 입력됩니다.',
          '**로컬 정리 모델.** 0.8B·2B·4B 크기의 Quill, Verbatim·Tidy·Formatted 모드, 0.3.1에서 추가된 하나의 정리 켜기/끄기 스위치.',
          '**언어.** 기본은 Parakeet v2의 영어이며, README에 따르면 Parakeet v3는 자동 감지로 25개 언어를 지원합니다.',
          '**받아쓰기 API.** README에 따르면 Linux에서 네트워크의 다른 앱이 음성이나 텍스트를 보내고 정리된 텍스트를 돌려받을 수 있습니다.',
          '**모델 파일 검증.** README에 따르면 Quobi는 모델을 불러오기 전에 SHA-256을 확인합니다.',
          '**선택적 클라우드 받아쓰기.** 개인정보 페이지에 따르면 기본값은 꺼짐이며 본인 제공업체 키로 켤 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**공식 사이트와 README에 따르면 음성 인식과 정리는 내 CPU나 GPU에서 실행되고, README는 받아쓰기 경로에서 네트워크에 닿는 것은 없다고 합니다.** 사이트는 또한 계정도 추적도 없고 인터넷 연결 없이 동작한다고 덧붙입니다.',
          '[개인정보 페이지](https://www.quobi.ai/privacy)는 사이트가 쿠키를 설정하지 않고 분석 도구도 쓰지 않지만 호스팅 업체가 일반적인 서버 로그를 보관하며, GitHub와 Hugging Face에서의 다운로드는 해당 서비스가 기록할 수 있는 일반 요청이라고 밝힙니다. 또한 앱에는 계정, 분석, 충돌 보고가 없고, 본인 키로 선택적 클라우드 받아쓰기를 켜면 그 요청의 음성만 고른 제공업체로 간다고 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**최신 롤링 릴리스 배포판을 쓰는 Linux 사용자**로, 로컬 모델 기반의 누르고 말하는 받아쓰기를 원하는 분.',
          '**Windows 10/11 사용자**로, 구버전 0.2.0 설치 프로그램을 받아들일 수 있는 분.',
          '**개발자**로, 네트워크의 다른 앱이 호출할 수 있는 로컬 받아쓰기 서비스를 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 프로젝트는 벤치마크를 공개하지 않았고 PromptQuorum도 받아쓰기를 해 보지 않았습니다.',
          '**개인정보 관련 설명.** 네트워크에 닿지 않는다는 점과 원격 측정이 없다는 점은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**음성 모델.** 사이트는 Whisper, README와 릴리스 노트는 Parakeet라고 하며, 출처는 그 차이를 설명하지 않습니다.',
          '**하드웨어 요구 사양.** RAM·디스크 최소 사양과 모델 다운로드 크기가 공개되지 않았고, glibc 요구 사항도 README와 릴리스 노트가 다릅니다.',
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
            '핵심 차이': '로컬 Whisper·Parakeet 모델과 단축키를 쓰는 데스크톱 받아쓰기',
          },
          {
            '앱': '[Whispering](/ko/power-local-llm/whispering-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '로컬 모델 또는 직접 고른 클라우드 서비스를 쓰는 받아쓰기',
          },
          {
            '앱': '[VoiceTypr](/ko/power-local-llm/voicetypr-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '일회성 유료 / AGPL-3.0',
            '핵심 차이': '로컬 Whisper·Parakeet 모델을 쓰는 받아쓰기, 클라우드는 선택 사항',
          },
          {
            '앱': '[HoldSpeak](/ko/power-local-llm/holdspeak-review)',
            '플랫폼': 'Mac(Apple Silicon)',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 Parakeet 또는 Whisper를 쓰는 메뉴 막대 받아쓰기',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요. Quobi와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Quobi는 인터넷 없이 동작하나요?',
            a: '사이트는 인터넷 연결 없이 동작한다고 하며, 모델은 첫 실행 때 내려받습니다. PromptQuorum은 네트워크를 끈 상태로는 시험하지 않았습니다.',
          },
          {
            q: 'Quobi의 라이선스는 무엇인가요?',
            a: 'README에는 앱이 AGPL-3.0, Quill 정리 모델이 Apache-2.0이며 비공개 소스 용도의 상업용 라이선스가 있다고 나와 있습니다. 법률 자문이 아닙니다.',
          },
          {
            q: 'Quobi는 무료인가요?',
            a: '사이트는 무료이며 계정이 필요 없다고 합니다. README에 비공개 소스 용도의 상업용 라이선스가 언급되지만 가격은 찾지 못했습니다.',
          },
          {
            q: 'Quobi는 누가 만드나요?',
            a: '사이트와 개인정보 페이지에는 “Quobi”만 있고 법인, 우편 주소, 국가가 없어 디렉터리에는 본사 국기를 표시하지 않습니다.',
          },
          {
            q: 'Quobi의 최신 버전은 무엇인가요?',
            a: '최신 릴리스는 [v0.3.1](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1)이며 2026년 12월 24일에 Linux 전용으로 공개되었습니다. 2026년 12월 26일 확인.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Quobi는 빠르게 바뀌는 무료 받아쓰기 앱으로, 개발사에 따르면 음성 인식과 정리를 내 컴퓨터에 두고 데이터 처리 방식을 짧은 개인정보 페이지로 설명합니다. 반면 최신 Linux 빌드는 매우 최신의 glibc가 필요하고, Windows 설치 프로그램은 두 릴리스 뒤처져 있으며, Mac 빌드가 없고, 음성 모델에 관해 사이트와 README가 엇갈리며, 개인정보와 정확도에 관한 설명은 여기서 검증하지 않았습니다. 먼저 glibc 버전을 확인하고 민감하지 않은 받아쓰기로 시험해 본 뒤 의존하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Quobi 공식 사이트](https://www.quobi.ai) — 제품 개요와 플랫폼, 2026년 12월 26일 확인.',
          '[Quobi 개인정보 페이지](https://www.quobi.ai/privacy) — 사이트, 다운로드, 앱의 데이터 처리.',
          '[GitHub의 Quobi](https://github.com/Quobi-AI/Quobi) — 모델, 라이선스, API가 적힌 README.',
          '[Quobi v0.3.1 릴리스](https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1) — 릴리스 노트, glibc 요구 사항, 다운로드.',
          '[Quobi v0.2.0 릴리스](https://github.com/Quobi-AI/Quobi/releases/tag/v0.2.0) — 최신 Windows 설치 프로그램.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy 리뷰](/ko/power-local-llm/handy-review) — 로컬 모델을 쓰는 무료 데스크톱 받아쓰기 앱.',
          '[Whispering 리뷰](/ko/power-local-llm/whispering-review) — 로컬 모델 또는 직접 고른 클라우드 서비스로 하는 받아쓰기.',
          '[VoiceTypr 리뷰](/ko/power-local-llm/voicetypr-review) — 로컬 모델을 쓰는 Mac·Windows 받아쓰기 앱.',
          '[HoldSpeak 리뷰](/ko/power-local-llm/holdspeak-review) — 로컬 모델을 쓰는 Mac 메뉴 막대 받아쓰기.',
        ],
      },
    },
  },
}
