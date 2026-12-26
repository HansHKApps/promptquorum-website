// UltraJournal Review: optional local-AI model downloads, direct Android/Windows builds and data flow (FeatureAppPost)
// Slug: ultrajournal-review
// Companion to: hillnote-review, whisper-notes-review, notely-voice-review
// Sources (all read 2026-12-26, no hands-on testing): ultrajournal.app (home, /pricing_en, /guide_en, /privacy_en and /terms_en last updated December 2026, /changelog_en 2.7.0-3.2.0),
// App Store listing id6743664478 and iTunes lookup (version 3.1.0, currentVersionReleaseDate 2026-12-22, released 2025-04-15, free, seller Zibo Qixian Network Technology Co., Ltd.),
// GitHub mailes/ultrajournal (showcase repo, no license; releases v3.2.0-android published 2026-12-26 with signed APK, HEAD 200 80,446,004 bytes) and the Windows setup file (HEAD 200).
// Privacy policy and terms name no company or country: no HQ flag. No prices are quoted (Lifetime Pro and stickers are referred to the pricing page), so no currency localisation.
// geo-translation: APPLIED (8 locales). ja local example: Japanese UI and SenseVoice JA speech (changelog 3.1.0); ko local example: no Korean UI, SenseVoice KO speech per site (req row).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://ultrajournal.app/index_en.html',
    nugget: {
      angle: 'optional model downloads',
      fact: 'The local AI is not in the app download: it needs two optional model downloads of about 553 MB (Qwen3.5-0.8B) and about 228 MB (SenseVoice Small), started in Settings, while the home page headline row says "100% on-device AI".',
      sourceUrl: 'https://ultrajournal.app/guide_en.html',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'UltraJournal Review: Its Local AI Is an Optional Model Download',
    seoTitle: 'UltraJournal Review: Local AI Needs Optional Downloads',
    intro: 'UltraJournal is a journaling app for iPhone, iPad, Mac, Android and, per its website, Windows that, per its maker, runs its AI on the device with no account and no subscription. This review reflects the App Store lookup, the maker’s website, privacy policy, terms, pricing page, guide and changelog, and the GitHub releases list, read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'UltraJournal, a journal app for iPhone, Mac, Android and Windows, downloads its local AI models on request, about 0.8 GB in total. Platforms and privacy.',
    twitterDescription: 'UltraJournal, a journal app for iPhone, Mac, Android and Windows, downloads its local AI models on request, about 0.8 GB in total. Platforms and privacy.',
    audience: 'People who want to know what UltraJournal needs for its local AI, where each platform build comes from, what stays on the device per its privacy policy, and which claims the sources leave open.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'UltraJournal review',
    targetKeywords: [
      'ultrajournal',
      'ultrajournal review',
      'ultrajournal app',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'offline ai diary app',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal (version 3.2.0 per the maker, released 26 December 2026) is a free journaling app whose local AI works only after you download two optional models of about 0.8 GB in total.** Every on-device and privacy statement below is the maker’s own; PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Does UltraJournal’s local AI work offline right away?',
        answer: 'No. Per the maker’s guide, the two local AI models, of about 553 MB and 228 MB, are optional downloads that you start in Settings. After that, the maker says the AI runs on the device, even in airplane mode, and the app needs no account.',
        bullets: [
          'One App Store listing covers iPhone, iPad and Mac; Android is a signed APK from the maker’s site and GitHub, and a Windows installer is listed.',
          'Core journaling, voice diary and ZIP backups are free, and Lifetime Pro is a one-time purchase with no subscription, per the maker.',
          'Per the privacy policy, the maker collects no journal content and uses no third-party analytics or ad SDKs.',
          'Speech in German, French and Spanish uses Apple’s on-device recognizer; English, Chinese and Japanese use the downloaded SenseVoice model.',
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
        label: 'Before You Install UltraJournal',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is UltraJournal?',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal is a journaling app that keeps entries on the device and adds optional local AI for titles, mood suggestions, transcript cleanup, recaps and speech-to-text, per its maker.',
          },
          {
            type: 'plain-terms',
            text: 'You write, speak or record a short video; if you download the models, the app transcribes speech and drafts titles or recaps on your device instead of a server, according to the maker.',
          },
        ],
        items: [
          'Maintenance: the GitHub releases list shows six releases from 4 to 26 December 2026 (2.7.0 to 3.2.0), the App Store version 3.1.0 is dated 22 December 2026, and the app first appeared on 15 April 2025; no stale-project warning applies.',
          'Platforms: iPhone and iPad (iOS 17.6 or later), Mac (macOS 14 or later), an Android APK and a Windows 10 or 11 installer, per the maker.',
          'Local AI: Qwen3.5-0.8B for text and SenseVoice Small for speech, downloaded on request from mirrors the site does not name.',
          'Maker: the App Store seller is Zibo Qixian Network Technology Co., Ltd.; the privacy policy and terms name no company or country, so no headquarters flag is shown.',
          'Basis: App Store lookup, website, privacy policy, terms, pricing, guide, changelog and GitHub releases, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked UltraJournal. Privacy, speed and quality statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install UltraJournal',
        content: '**UltraJournal’s local AI is not in the download: it needs two optional model downloads, and the Android and Windows builds come straight from the maker’s site.**',
        items: [
          'What the front page does not lead with: the models are [optional downloads](https://ultrajournal.app/guide_en.html) of about 553 MB (Qwen3.5-0.8B) and about 228 MB (SenseVoice Small), started in Settings, per the guide, while its top row says “100% on-device AI”.',
          'Known limit: entries are unlimited in the free tier, but more photos and voice clips per entry, unlimited tags and templates, advanced filters and several views sit behind the one-time Lifetime Pro purchase, which Apple sells for iPhone, iPad and Mac and the maker’s web shop sells separately for Android and Windows, per the [pricing page](https://ultrajournal.app/pricing_en.html).',
          'Be careful: the Android app is a direct APK, not a Google Play listing, so Android asks you to allow installs from unknown apps; the site publishes a SHA-256 checksum to compare, and the [privacy policy](https://ultrajournal.app/privacy_en.html) says the optional usage count in that build is sent only if you opt in.',
          'Closed source: the [GitHub repository](https://github.com/mailes/ultrajournal) describes itself as a public showcase and lists no license, so the on-device claims cannot be checked in code.',
          'Alternatives: [Hillnote](/power-local-llm/hillnote-review) for Markdown notes, [Whisper Notes](/power-local-llm/whisper-notes-review) for transcription, [Notely Voice](/power-local-llm/notely-voice-review) for voice notes on iPhone and Android.',
          'What this page adds: download sizes, platform sources and data flow in one place, with each statement attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested UltraJournal.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'What Is UltraJournal?',
        content: [
          '**UltraJournal is a journaling app with an optional local AI layer, offered for iPhone, iPad, Mac, Android and Windows without an account.** Per the website, you write, dictate or record voice and video diary entries and search them on a timeline; if you download the models, the app suggests titles and moods, polishes transcripts, drafts monthly or yearly recaps and turns a short chat into a diary entry.',
          'The [website](https://ultrajournal.app/index_en.html) and the [App Store listing](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) describe the same app, whose store title is “UltraJournal: Offline AI Diary”; no other product of that name was found. The App Store lists the seller as Zibo Qixian Network Technology Co., Ltd., while the website shows only the product name. The app has been listed since April 2025, and the maker’s changelog describes a rewrite in SwiftUI in September 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**UltraJournal comes from the App Store on iPhone, iPad and Mac, and as direct downloads from the maker’s site on Android and Windows.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing, as a Universal Purchase per the maker',
          },
          {
            Option: 'Android',
            'How to get it': '[Signed APK, about 77 MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) or [GitHub release](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            Option: 'Windows',
            'How to get it': '[Setup file (.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            Option: 'Website',
            'How to get it': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            Option: 'Privacy policy and terms',
            'How to get it': '[Privacy policy](https://ultrajournal.app/privacy_en.html) and [terms](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: 'Version reviewed: 3.2.0 per the maker’s site and its Android release published on 26 December 2026 on GitHub, which is the latest upstream update at the time of checking; the App Store lookup still showed 3.1.0, released on 22 December 2026. The App Store lists about 52 MB. The core app is free, and Lifetime Pro and sticker packs are one-time purchases priced on the maker’s [pricing page](https://ultrajournal.app/pricing_en.html). PromptQuorum did not download or run any of the files.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources give operating-system minimums and model sizes, but no chip, memory or free-space minimum for the local AI.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS 17.6 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 or later',
          },
          {
            Item: 'Android',
            'What the sources say': 'Direct APK; allow installs from unknown apps; no minimum Android version found',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 or 11, x64',
          },
          {
            Item: 'Local AI models',
            'What the sources say': 'About 553 MB (Qwen3.5-0.8B) and about 228 MB (SenseVoice Small), downloaded on request',
          },
          {
            Item: 'Interface languages',
            'What the sources say': 'Seven: English, Simplified and Traditional Chinese, Japanese, German, French, Spanish',
          },
        ],
        note: 'No chip, memory or storage minimum is published for the local AI, so speed on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website, guide or App Store text; none has been tested.**',
        ],
        items: [
          '**Writing and capture.** Rich text, photos, moods, tags, places, Apple Pencil sketches, voice clips with variable playback speed, and a monthly timeline with search and filters.',
          '**Voice and video diaries.** Voice clips with offline transcription, and a retro video diary of up to five minutes that is transcribed offline.',
          '**Local AI.** Title and mood suggestions, transcript polishing, monthly or yearly recaps and an offline chat-to-diary draft, using Qwen3.5-0.8B through llama.cpp and SenseVoice Small for speech.',
          '**Memories.** On This Day, a map and media wall of entries, mood trends and an Ask Journal search that the 2.9.0 changelog calls local and semantic.',
          '**Life Book.** Entries compiled into a book exported as PDF or EPUB, with locked journals and sealed capsules excluded, per the maker.',
          '**Backup and sync.** Free ZIP backup and restore, optional iCloud sync to your own CloudKit database on Apple devices, and PIN-protected Wi-Fi transfer or 6-digit pairing between devices on your network.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, UltraJournal needs no account, never collects your journal content, photos or recordings, and includes no third-party ad or analytics SDKs; the policy says summarizing, transcript polishing and speech-to-text run on the device with no diary data sent to external servers.** The policy and terms were last updated in December 2026.',
          'Data can still move in the cases the sources list: the model downloads, optional iCloud sync to your own private CloudKit database, a Wi-Fi transfer on your local network, Apple or the payment partner Waffo for purchases, and, in the direct Android build only if you opt in, an event type and app version when the app opens. The site also counts requests to its APK download links by version. Per the 3.1.0 release notes, German, French and Spanish speech goes to Apple’s on-device recognizer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. The app is closed source, and PromptQuorum has not inspected its network traffic. The policy does not name the hosts of the model downloads.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want a private journal across Apple devices** and accept a closed-source app whose AI models are an optional download.',
          '**Android users who are comfortable installing a signed APK** from a developer’s site instead of Google Play.',
          '**People who dictate entries** in English, Chinese, Japanese, German, French or Spanish and want transcription on the device, per the maker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**On-device claims.** The app is closed source and PromptQuorum did not watch its network traffic.',
          '**Quality and speed.** The maker publishes no benchmark, the text model has 0.8 billion parameters, and no chip or memory minimum is stated.',
          '**Version and store state.** The site lists 3.2.0 on every platform while the App Store lookup showed 3.1.0 when read, and the Windows build was announced on 26 December 2026.',
          '**Maturity.** Six releases in 22 days is fast, and the privacy policy does not name the company behind the app.',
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
            App: '[Hillnote](/power-local-llm/hillnote-review)',
            Platforms: 'Mac, Windows, iPhone, Android',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Markdown notes with sync options and optional cloud models',
          },
          {
            App: '[Whisper Notes](/power-local-llm/whisper-notes-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'On-device transcription focus rather than a journal',
          },
          {
            App: '[Notely Voice](/power-local-llm/notely-voice-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Freemium / open-source Android build',
            'Key difference': 'Voice notes with on-device transcription and optional cloud features',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against UltraJournal.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is UltraJournal free?',
            a: 'The App Store lists it as free. Per the maker’s pricing page, core journaling, the local AI models, iCloud sync and ZIP backups are free, and Lifetime Pro and sticker packs are optional one-time purchases with no subscription. Checked on 26 December 2026.',
          },
          {
            q: 'Does UltraJournal work offline?',
            a: 'Per the maker, yes, once you have downloaded the optional models, which the guide sizes at about 553 MB and 228 MB. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Is UltraJournal on Google Play?',
            a: 'The pages read link only to a direct APK download and a GitHub mirror; PromptQuorum found no Google Play link on them.',
          },
          {
            q: 'Who makes UltraJournal?',
            a: 'The App Store lists Zibo Qixian Network Technology Co., Ltd. as seller; the privacy policy and terms name no company, address or country.',
          },
          {
            q: 'What is the latest version of UltraJournal?',
            a: 'Version 3.2.0 per the [changelog](https://ultrajournal.app/changelog_en.html) and the Android [GitHub release](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) of 26 December 2026; the [App Store lookup](https://itunes.apple.com/lookup?id=6743664478) still showed 3.1.0. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'UltraJournal is a fast-moving, account-free journal that, per its maker, keeps entries on the device and adds local AI through two optional model downloads, with Android and Windows builds offered straight from its site. Against that, it is closed source, its App Store and website versions did not match when read, no chip or memory minimum is published, the policy does not name the company, and none of its privacy or speed claims was tested here. Try it with non-sensitive entries first, and compare the SHA-256 checksum before installing the Android APK.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[UltraJournal website](https://ultrajournal.app/index_en.html) — features, platforms and downloads, checked 26 December 2026.',
          '[App Store listing](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — description and platforms.',
          '[App Store lookup](https://itunes.apple.com/lookup?id=6743664478) — version 3.1.0 and release date 22 December 2026.',
          '[Guide](https://ultrajournal.app/guide_en.html) — model names and download sizes.',
          '[Privacy policy](https://ultrajournal.app/privacy_en.html) — last updated December 2026.',
          '[Terms of service](https://ultrajournal.app/terms_en.html) — license, payment partner and AI output notice.',
          '[Pricing](https://ultrajournal.app/pricing_en.html) — free tier, Lifetime Pro and platform purchase paths.',
          '[Changelog](https://ultrajournal.app/changelog_en.html) — releases from 2.7.0 to 3.2.0.',
          '[GitHub releases](https://github.com/mailes/ultrajournal/releases) — Android release dates and the showcase repository.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Hillnote Review](/power-local-llm/hillnote-review) — local-first Markdown notes with on-device AI.',
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — an on-device transcription app for iPhone and Mac.',
          '[Notely Voice Review](/power-local-llm/notely-voice-review) — voice notes with on-device transcription for iPhone and Android.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'UltraJournal Review: Its Local AI Is an Optional Model Download',
      description: 'UltraJournal review: journaling app for iPhone, iPad, Mac, Android and Windows whose local AI needs optional model downloads. Platforms, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/ultrajournal-review',
      inLanguage: 'en',
      datePublished: '2026-12-26',
      dateModified: '2026-12-26',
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
        audienceType: 'People evaluating a journaling app that runs local AI on the device',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'UltraJournal',
          url: 'https://ultrajournal.app/index_en.html',
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'iOS, iPadOS, macOS, Android, Windows',
          softwareVersion: '3.2.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ultrajournal-review',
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
          name: 'UltraJournal Review',
          item: 'https://www.promptquorum.com/power-local-llm/ultrajournal-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'UltraJournal im Review: Die lokale KI ist ein optionaler Modell-Download',
    seoTitle: 'UltraJournal: lokale KI braucht optionale Downloads',
    intro: 'UltraJournal ist eine Tagebuch-App für iPhone, iPad, Mac, Android und laut Website auch Windows, die ihre KI laut Hersteller auf dem Gerät ausführt, ohne Konto und ohne Abo. Dieser Review stützt sich auf die App-Store-Abfrage, Website, Datenschutzerklärung, Bedingungen, Preisseite, Anleitung und Änderungsliste des Herstellers sowie die GitHub-Releases, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'UltraJournal, Tagebuch-App für iPhone, Mac, Android und Windows, lädt ihre lokale KI auf Wunsch nach: etwa 0,8 GB insgesamt. Plattformen und Datenschutz.',
    twitterDescription: 'UltraJournal, Tagebuch-App für iPhone, Mac, Android und Windows, lädt ihre lokale KI auf Wunsch nach: etwa 0,8 GB insgesamt. Plattformen und Datenschutz.',
    audience: 'Menschen, die wissen wollen, was UltraJournal für die lokale KI braucht, woher die Builds der einzelnen Plattformen stammen, was laut Datenschutzerklärung auf dem Gerät bleibt und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'UltraJournal Review',
    targetKeywords: [
      'ultrajournal',
      'ultrajournal review',
      'ultrajournal app',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'Tagebuch-App mit lokaler KI',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal (Version 3.2.0 laut Hersteller, veröffentlicht am 26. Dezember 2026) ist eine kostenlose Tagebuch-App, deren lokale KI erst funktioniert, nachdem Sie zwei optionale Modelle von zusammen etwa 0,8 GB heruntergeladen haben.** Jede Aussage zu Verarbeitung auf dem Gerät und Datenschutz stammt vom Hersteller; PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert die lokale KI von UltraJournal sofort offline?',
        answer: 'Nein. Laut Anleitung des Herstellers sind die beiden lokalen KI-Modelle mit etwa 553 MB und 228 MB optionale Downloads, die Sie in den Einstellungen starten. Danach läuft die KI laut Hersteller auf dem Gerät, auch im Flugmodus, und die App braucht kein Konto.',
        bullets: [
          'Ein App-Store-Eintrag deckt iPhone, iPad und Mac ab; Android ist eine signierte APK von der Website des Herstellers und von GitHub, und ein Windows-Installer ist aufgeführt.',
          'Laut Hersteller sind das Kern-Tagebuch, das Sprachtagebuch und ZIP-Backups kostenlos; Lifetime Pro ist ein Einmalkauf ohne Abo.',
          'Laut Datenschutzerklärung erhebt der Hersteller keine Tagebuchinhalte und nutzt keine Analyse- oder Werbe-SDKs von Dritten.',
          'Sprache auf Deutsch, Französisch und Spanisch nutzt Apples Spracherkennung auf dem Gerät; Englisch, Chinesisch und Japanisch nutzen das geladene Modell SenseVoice.',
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
        label: 'Vor der Installation von UltraJournal',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist UltraJournal?',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal ist eine Tagebuch-App, die Einträge auf dem Gerät hält und laut Hersteller optionale lokale KI für Titel, Stimmungsvorschläge, Transkript-Feinschliff, Rückblicke und Spracherkennung ergänzt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie schreiben, sprechen oder nehmen ein kurzes Video auf; wenn Sie die Modelle laden, transkribiert die App Sprache und entwirft Titel oder Rückblicke laut Hersteller auf Ihrem Gerät statt auf einem Server.',
          },
        ],
        items: [
          'Pflege: Die GitHub-Releases zeigen sechs Veröffentlichungen vom 4. bis 26. Dezember 2026 (2.7.0 bis 3.2.0), die App-Store-Version 3.1.0 trägt das Datum 22. Dezember 2026, und die App erschien erstmals am 15. April 2025; eine Warnung wegen fehlender Updates entfällt.',
          'Plattformen: iPhone und iPad (iOS 17.6 oder neuer), Mac (macOS 14 oder neuer), eine Android-APK und ein Installer für Windows 10 oder 11, laut Hersteller.',
          'Lokale KI: Qwen3.5-0.8B für Text und SenseVoice Small für Sprache, auf Wunsch von Spiegelservern geladen, die die Website nicht nennt.',
          'Hersteller: Verkäufer im App Store ist Zibo Qixian Network Technology Co., Ltd.; Datenschutzerklärung und Bedingungen nennen weder Firma noch Land, daher gibt es keine Länderflagge.',
          'Grundlage: App-Store-Abfrage, Website, Datenschutzerklärung, Bedingungen, Preise, Anleitung, Änderungsliste und GitHub-Releases, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat UltraJournal nicht installiert, ausgeführt oder gemessen. Aussagen zu Datenschutz, Tempo und Qualität stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von UltraJournal',
        content: '**Die lokale KI von UltraJournal steckt nicht im Download: Sie braucht zwei optionale Modell-Downloads, und die Builds für Android und Windows kommen direkt von der Website des Herstellers.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Die Modelle sind laut [Anleitung](https://ultrajournal.app/guide_en.html) optionale Downloads von etwa 553 MB (Qwen3.5-0.8B) und etwa 228 MB (SenseVoice Small), die Sie in den Einstellungen starten, während die oberste Zeile „100% on-device AI“ nennt.',
          'Bekannte Grenze: Einträge sind in der kostenlosen Stufe unbegrenzt, aber mehr Fotos und Sprachaufnahmen pro Eintrag, unbegrenzte Tags und Vorlagen, erweiterte Filter und mehrere Ansichten stehen hinter dem einmaligen Kauf Lifetime Pro, den laut [Preisseite](https://ultrajournal.app/pricing_en.html) Apple für iPhone, iPad und Mac und der Web-Shop des Herstellers getrennt für Android und Windows verkauft.',
          'Vorsicht: Die Android-App ist eine direkte APK ohne Google-Play-Eintrag, daher verlangt Android die Erlaubnis für Installationen aus unbekannten Quellen; die Website veröffentlicht eine SHA-256-Prüfsumme zum Vergleich, und laut [Datenschutzerklärung](https://ultrajournal.app/privacy_en.html) wird die optionale Nutzungszählung in diesem Build nur gesendet, wenn Sie zustimmen.',
          'Closed Source: Das [GitHub-Repository](https://github.com/mailes/ultrajournal) bezeichnet sich als öffentliches Schaufenster und nennt keine Lizenz; die Aussagen zur Verarbeitung auf dem Gerät lassen sich also nicht im Code prüfen.',
          'Alternativen: [Hillnote](/de/power-local-llm/hillnote-review) für Markdown-Notizen, [Whisper Notes](/de/power-local-llm/whisper-notes-review) für Transkription, [Notely Voice](/de/power-local-llm/notely-voice-review) für Sprachnotizen auf iPhone und Android.',
          'Was diese Seite ergänzt: Download-Größen, Bezugsquellen je Plattform und Datenfluss an einem Ort, jede Aussage mit Quelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat UltraJournal weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'Was ist UltraJournal?',
        content: [
          '**UltraJournal ist eine Tagebuch-App mit optionaler lokaler KI-Schicht für iPhone, iPad, Mac, Android und Windows, ohne Konto.** Laut Website schreiben, diktieren oder nehmen Sie Sprach- und Videoeinträge auf und durchsuchen sie auf einer Zeitleiste; wenn Sie die Modelle laden, schlägt die App Titel und Stimmungen vor, glättet Transkripte, entwirft Monats- oder Jahresrückblicke und macht aus einem kurzen Chat einen Tagebucheintrag.',
          '[Website](https://ultrajournal.app/index_en.html) und [App-Store-Eintrag](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) beschreiben dieselbe App, deren Store-Titel „UltraJournal: Offline AI Diary“ lautet; ein anderes Produkt dieses Namens wurde nicht gefunden. Der App Store nennt als Verkäufer Zibo Qixian Network Technology Co., Ltd., die Website nur den Produktnamen. Die App ist seit April 2025 gelistet, und die Änderungsliste des Herstellers beschreibt eine Neuentwicklung in SwiftUI im September 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**UltraJournal kommt auf iPhone, iPad und Mac aus dem App Store und auf Android und Windows als direkter Download von der Website des Herstellers.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie sie': '[App-Store-Eintrag](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            Option: 'Mac',
            'So erhalten Sie sie': 'Derselbe Eintrag, laut Hersteller als Universal Purchase',
          },
          {
            Option: 'Android',
            'So erhalten Sie sie': '[Signierte APK, etwa 77 MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) oder [GitHub-Release](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            Option: 'Windows',
            'So erhalten Sie sie': '[Setup-Datei (.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            Option: 'Datenschutzerklärung und Bedingungen',
            'So erhalten Sie sie': '[Datenschutzerklärung](https://ultrajournal.app/privacy_en.html) und [Bedingungen](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: 'Geprüfte Version: 3.2.0 laut Website des Herstellers und seinem Android-Release vom 26. Dezember 2026 auf GitHub; das war zum Zeitpunkt der Prüfung das jüngste Update des Herstellers, während die App-Store-Abfrage noch 3.1.0 vom 22. Dezember 2026 zeigte. Der App Store nennt etwa 52 MB. Die Kern-App ist kostenlos; Lifetime Pro und Sticker-Pakete sind Einmalkäufe, deren Preise auf der [Preisseite](https://ultrajournal.app/pricing_en.html) des Herstellers stehen. PromptQuorum hat keine der Dateien heruntergeladen oder ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen Mindest-Betriebssysteme und Modellgrößen, aber keinen Mindestwert für Chip, Arbeitsspeicher oder freien Speicher der lokalen KI.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS 17.6 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 14.0 oder neuer',
          },
          {
            Punkt: 'Android',
            'Das sagen die Quellen': 'Direkte APK; Installation aus unbekannten Quellen erlauben; keine Mindestversion von Android gefunden',
          },
          {
            Punkt: 'Windows',
            'Das sagen die Quellen': 'Windows 10 oder 11, x64',
          },
          {
            Punkt: 'Lokale KI-Modelle',
            'Das sagen die Quellen': 'Etwa 553 MB (Qwen3.5-0.8B) und etwa 228 MB (SenseVoice Small), auf Wunsch geladen',
          },
          {
            Punkt: 'Oberflächensprachen',
            'Das sagen die Quellen': 'Sieben: Englisch, vereinfachtes und traditionelles Chinesisch, Japanisch, Deutsch, Französisch, Spanisch',
          },
        ],
        note: 'Für die lokale KI sind weder Chip noch Speicher als Minimum angegeben; das Tempo auf Ihrem Gerät ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus Website, Anleitung oder App-Store-Text des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Schreiben und Erfassen.** Formatierter Text, Fotos, Stimmungen, Tags, Orte, Skizzen mit dem Apple Pencil, Sprachaufnahmen mit einstellbarer Wiedergabegeschwindigkeit und eine Monats-Zeitleiste mit Suche und Filtern.',
          '**Sprach- und Videotagebuch.** Sprachaufnahmen mit Transkription auf dem Gerät und ein Retro-Videotagebuch von bis zu fünf Minuten, das offline transkribiert wird.',
          '**Lokale KI.** Titel- und Stimmungsvorschläge, Transkript-Feinschliff, Monats- oder Jahresrückblicke und ein Chat-zu-Tagebuch-Entwurf, mit Qwen3.5-0.8B über llama.cpp und SenseVoice Small für Sprache.',
          '**Rückblicke.** „An diesem Tag“, eine Karte und Medienwand der Einträge, Stimmungsverläufe und eine Suche „Ask Journal“, die die Änderungsliste zu 2.9.0 lokal und semantisch nennt.',
          '**Life Book.** Einträge werden zu einem Buch zusammengestellt und als PDF oder EPUB exportiert; gesperrte Journale und versiegelte Kapseln bleiben laut Hersteller außen vor.',
          '**Backup und Sync.** Kostenloses ZIP-Backup mit Wiederherstellung, optionaler iCloud-Sync in Ihre eigene CloudKit-Datenbank auf Apple-Geräten und PIN-geschützte WLAN-Übertragung oder 6-stellige Kopplung zwischen Geräten im selben Netz.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung braucht UltraJournal kein Konto, erhebt nie Ihre Tagebuchinhalte, Fotos oder Aufnahmen und enthält keine Werbe- oder Analyse-SDKs von Dritten; Zusammenfassen, Transkript-Feinschliff und Spracherkennung laufen laut Erklärung auf dem Gerät, ohne dass Tagebuchdaten an externe Server gehen.** Erklärung und Bedingungen wurden zuletzt im Dezember 2026 aktualisiert.',
          'Daten können dennoch in den Fällen fließen, die die Quellen nennen: bei den Modell-Downloads, beim optionalen iCloud-Sync in Ihre private CloudKit-Datenbank, bei einer WLAN-Übertragung im lokalen Netz, bei Apple oder dem Zahlungspartner Waffo für Käufe und, nur im direkten Android-Build und nur mit Ihrer Zustimmung, mit Ereignisart und App-Version beim Öffnen der App. Die Website zählt außerdem Abrufe ihrer APK-Download-Links nach Version. Laut Hinweisen zu 3.1.0 geht Sprache auf Deutsch, Französisch und Spanisch an Apples Spracherkennung auf dem Gerät.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. Die App ist Closed Source, und PromptQuorum hat ihren Netzwerkverkehr nicht untersucht. Die Erklärung nennt die Server der Modell-Downloads nicht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die ein privates Tagebuch über mehrere Apple-Geräte wollen** und eine Closed-Source-App akzeptieren, deren KI-Modelle ein optionaler Download sind.',
          '**Android-Nutzer, die eine signierte APK** von der Website eines Entwicklers statt aus Google Play installieren möchten.',
          '**Menschen, die Einträge diktieren,** auf Englisch, Chinesisch, Japanisch, Deutsch, Französisch oder Spanisch, und laut Hersteller Transkription auf dem Gerät wünschen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Aussagen zur Verarbeitung auf dem Gerät.** Die App ist Closed Source, und PromptQuorum hat den Netzwerkverkehr nicht beobachtet.',
          '**Qualität und Tempo.** Der Hersteller veröffentlicht keinen Benchmark, das Textmodell hat 0,8 Milliarden Parameter, und ein Minimum für Chip oder Speicher fehlt.',
          '**Version und Store-Stand.** Die Website nennt auf allen Plattformen 3.2.0, während die App-Store-Abfrage beim Lesen noch 3.1.0 zeigte, und der Windows-Build wurde am 26. Dezember 2026 angekündigt.',
          '**Reife.** Sechs Releases in 22 Tagen sind schnell, und die Datenschutzerklärung nennt das Unternehmen hinter der App nicht.',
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
            App: '[Hillnote](/de/power-local-llm/hillnote-review)',
            Plattformen: 'Mac, Windows, iPhone, Android',
            'Preis / Lizenz': 'Freemium / proprietär',
            Hauptunterschied: 'Markdown-Notizen mit Sync-Optionen und optionalen Cloud-Modellen',
          },
          {
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            Hauptunterschied: 'Schwerpunkt Transkription auf dem Gerät statt Tagebuch',
          },
          {
            App: '[Notely Voice](/de/power-local-llm/notely-voice-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Freemium / Open-Source-Build für Android',
            Hauptunterschied: 'Sprachnotizen mit Transkription auf dem Gerät und optionalen Cloud-Funktionen',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen UltraJournal getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist UltraJournal kostenlos?',
            a: 'Der App Store führt sie als kostenlos. Laut Preisseite des Herstellers sind das Kern-Tagebuch, die lokalen KI-Modelle, iCloud-Sync und ZIP-Backups kostenlos; Lifetime Pro und Sticker-Pakete sind optionale Einmalkäufe ohne Abo. Geprüft am 26. Dezember 2026.',
          },
          {
            q: 'Funktioniert UltraJournal offline?',
            a: 'Laut Hersteller ja, sobald Sie die optionalen Modelle geladen haben, die die Anleitung mit etwa 553 MB und 228 MB beziffert. PromptQuorum hat sie nicht im Flugmodus getestet.',
          },
          {
            q: 'Gibt es UltraJournal bei Google Play?',
            a: 'Die gelesenen Seiten verlinken nur einen direkten APK-Download und einen GitHub-Spiegel; einen Google-Play-Link fand PromptQuorum dort nicht.',
          },
          {
            q: 'Wer steht hinter UltraJournal?',
            a: 'Der App Store nennt Zibo Qixian Network Technology Co., Ltd. als Verkäufer; Datenschutzerklärung und Bedingungen nennen weder Firma noch Adresse oder Land.',
          },
          {
            q: 'Welche Version von UltraJournal ist aktuell?',
            a: 'Version 3.2.0 laut [Änderungsliste](https://ultrajournal.app/changelog_en.html) und dem Android-[GitHub-Release](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) vom 26. Dezember 2026; die [App-Store-Abfrage](https://itunes.apple.com/lookup?id=6743664478) zeigte noch 3.1.0. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'UltraJournal ist ein zügig weiterentwickeltes Tagebuch ohne Konto, das laut Hersteller Einträge auf dem Gerät hält und lokale KI über zwei optionale Modell-Downloads ergänzt; die Builds für Android und Windows kommen direkt von seiner Website. Dagegen sprechen: Es ist Closed Source, die Versionen in App Store und auf der Website stimmten beim Lesen nicht überein, ein Minimum für Chip oder Speicher fehlt, die Erklärung nennt das Unternehmen nicht, und keine Aussage zu Datenschutz oder Tempo wurde hier getestet. Probieren Sie es zuerst mit unkritischen Einträgen aus und vergleichen Sie vor der Installation der Android-APK die SHA-256-Prüfsumme.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von UltraJournal](https://ultrajournal.app/index_en.html) — Funktionen, Plattformen und Downloads, geprüft am 26. Dezember 2026.',
          '[App-Store-Eintrag](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — Beschreibung und Plattformen.',
          '[App-Store-Abfrage](https://itunes.apple.com/lookup?id=6743664478) — Version 3.1.0 und Veröffentlichung am 22. Dezember 2026.',
          '[Anleitung](https://ultrajournal.app/guide_en.html) — Modellnamen und Download-Größen.',
          '[Datenschutzerklärung](https://ultrajournal.app/privacy_en.html) — zuletzt aktualisiert im Dezember 2026.',
          '[Nutzungsbedingungen](https://ultrajournal.app/terms_en.html) — Lizenz, Zahlungspartner und Hinweis zu KI-Ausgaben.',
          '[Preise](https://ultrajournal.app/pricing_en.html) — kostenlose Stufe, Lifetime Pro und Kaufwege je Plattform.',
          '[Änderungsliste](https://ultrajournal.app/changelog_en.html) — Releases von 2.7.0 bis 3.2.0.',
          '[GitHub-Releases](https://github.com/mailes/ultrajournal/releases) — Android-Veröffentlichungsdaten und das Schaufenster-Repository.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Hillnote Review](/de/power-local-llm/hillnote-review) — lokale Markdown-Notizen mit KI auf dem Gerät.',
          '[Whisper Notes Review](/de/power-local-llm/whisper-notes-review) — eine Transkriptions-App auf dem Gerät für iPhone und Mac.',
          '[Notely Voice Review](/de/power-local-llm/notely-voice-review) — Sprachnotizen mit Transkription auf dem Gerät für iPhone und Android.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'Reseña de UltraJournal: su IA local es una descarga de modelos opcional',
    seoTitle: 'UltraJournal: la IA local requiere descargas opcionales',
    intro: 'UltraJournal es una app de diario para iPhone, iPad, Mac, Android y, según su web, Windows que, según su creador, ejecuta su IA en el dispositivo, sin cuenta y sin suscripción. Esta reseña refleja la consulta a la App Store, la web, la política de privacidad, los términos, la página de precios, la guía y el registro de cambios del creador, y la lista de versiones de GitHub, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'UltraJournal, app de diario para iPhone, Mac, Android y Windows, descarga su IA local bajo petición: unos 0.8 GB en total. Plataformas y privacidad.',
    twitterDescription: 'UltraJournal, app de diario para iPhone, Mac, Android y Windows, descarga su IA local bajo petición: unos 0.8 GB en total. Plataformas y privacidad.',
    audience: 'Personas que quieren saber qué necesita UltraJournal para su IA local, de dónde sale cada versión por plataforma, qué se queda en el dispositivo según su política de privacidad y qué afirmaciones dejan abiertas las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de UltraJournal',
    targetKeywords: [
      'ultrajournal',
      'reseña de ultrajournal',
      'app ultrajournal',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'app de diario con IA local',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal (versión 3.2.0 según el creador, publicada el 26 de diciembre de 2026) es una app de diario gratuita cuya IA local solo funciona después de descargar dos modelos opcionales de unos 0.8 GB en total.** Cada afirmación sobre el procesamiento en el dispositivo y la privacidad es del propio creador; PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Funciona la IA local de UltraJournal sin conexión desde el primer momento?',
        answer: 'No. Según la guía del creador, los dos modelos de IA local, de unos 553 MB y 228 MB, son descargas opcionales que se inician en Ajustes. Después, el creador afirma que la IA se ejecuta en el dispositivo, incluso en modo avión, y la app no necesita cuenta.',
        bullets: [
          'Una sola ficha de la App Store cubre iPhone, iPad y Mac; Android es un APK firmado desde la web del creador y GitHub, y figura un instalador para Windows.',
          'El diario básico, el diario de voz y las copias ZIP son gratuitos, y Lifetime Pro es una compra única sin suscripción, según el creador.',
          'Según la política de privacidad, el creador no recoge contenido del diario ni usa SDK de analítica o publicidad de terceros.',
          'La voz en alemán, francés y español usa el reconocedor de Apple en el dispositivo; inglés, chino y japonés usan el modelo SenseVoice descargado.',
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
        label: 'Antes de instalar UltraJournal',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es UltraJournal?',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal es una app de diario que guarda las entradas en el dispositivo y añade, según su creador, IA local opcional para títulos, sugerencias de ánimo, limpieza de transcripciones, resúmenes y voz a texto.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes, hablas o grabas un vídeo corto; si descargas los modelos, la app transcribe la voz y redacta títulos o resúmenes en tu dispositivo en lugar de en un servidor, según el creador.',
          },
        ],
        items: [
          'Mantenimiento: la lista de versiones de GitHub muestra seis publicaciones del 4 al 26 de diciembre de 2026 (de la 2.7.0 a la 3.2.0), la versión 3.1.0 de la App Store lleva fecha del 22 de diciembre de 2026 y la app apareció el 15 de abril de 2025; no se aplica aviso de proyecto abandonado.',
          'Plataformas: iPhone y iPad (iOS 17.6 o posterior), Mac (macOS 14 o posterior), un APK de Android y un instalador para Windows 10 u 11, según el creador.',
          'IA local: Qwen3.5-0.8B para texto y SenseVoice Small para voz, descargados bajo petición desde réplicas que la web no nombra.',
          'Creador: el vendedor en la App Store es Zibo Qixian Network Technology Co., Ltd.; la política y los términos no mencionan empresa ni país, así que no se muestra bandera de sede.',
          'Base: consulta a la App Store, web, política de privacidad, términos, precios, guía, registro de cambios y versiones de GitHub, leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido UltraJournal. Las afirmaciones sobre privacidad, velocidad y calidad son del propio creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar UltraJournal',
        content: '**La IA local de UltraJournal no viene incluida en la descarga: requiere dos descargas de modelos opcionales, y las versiones de Android y Windows vienen directamente de la web del creador.**',
        items: [
          'Lo que la portada no destaca: según la [guía](https://ultrajournal.app/guide_en.html), los modelos son descargas opcionales de unos 553 MB (Qwen3.5-0.8B) y unos 228 MB (SenseVoice Small), que se inician en Ajustes, mientras que su fila superior dice «100% on-device AI».',
          'Límite conocido: las entradas son ilimitadas en el plan gratuito, pero más fotos y notas de voz por entrada, etiquetas y plantillas ilimitadas, filtros avanzados y varias vistas están tras la compra única Lifetime Pro, que según la [página de precios](https://ultrajournal.app/pricing_en.html) vende Apple para iPhone, iPad y Mac y la tienda web del creador, por separado, para Android y Windows.',
          'Cuidado: la app de Android es un APK directo, sin ficha en Google Play, por lo que Android pide permitir instalaciones de orígenes desconocidos; la web publica una suma SHA-256 para comparar, y según la [política de privacidad](https://ultrajournal.app/privacy_en.html) el recuento de uso opcional de esa versión solo se envía si lo activas.',
          'Código cerrado: el [repositorio de GitHub](https://github.com/mailes/ultrajournal) se describe como escaparate público y no indica licencia, así que las afirmaciones sobre el procesamiento en el dispositivo no se pueden comprobar en el código.',
          'Alternativas: [Hillnote](/es/power-local-llm/hillnote-review) para notas en Markdown, [Whisper Notes](/es/power-local-llm/whisper-notes-review) para transcribir, [Notely Voice](/es/power-local-llm/notely-voice-review) para notas de voz en iPhone y Android.',
          'Qué aporta esta página: tamaños de descarga, origen por plataforma y flujo de datos en un solo lugar, con cada afirmación atribuida.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado UltraJournal.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: '¿Qué es UltraJournal?',
        content: [
          '**UltraJournal es una app de diario con una capa opcional de IA local, disponible para iPhone, iPad, Mac, Android y Windows sin cuenta.** Según la web, escribes, dictas o grabas entradas de voz y vídeo y las buscas en una línea de tiempo; si descargas los modelos, la app sugiere títulos y estados de ánimo, pule transcripciones, redacta resúmenes mensuales o anuales y convierte un chat breve en una entrada de diario.',
          'La [web](https://ultrajournal.app/index_en.html) y la [ficha de la App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) describen la misma app, cuyo título en la tienda es «UltraJournal: Offline AI Diary»; no se encontró otro producto con ese nombre. La App Store indica como vendedor a Zibo Qixian Network Technology Co., Ltd., mientras que la web solo muestra el nombre del producto. La app figura desde abril de 2025, y el registro de cambios del creador describe una reescritura en SwiftUI en septiembre de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**UltraJournal llega desde la App Store en iPhone, iPad y Mac, y como descarga directa desde la web del creador en Android y Windows.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha, como compra universal según el creador',
          },
          {
            'Opción': 'Android',
            'Cómo conseguirla': '[APK firmado, unos 77 MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) o [versión en GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirla': '[Archivo de instalación (.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            'Opción': 'Política de privacidad y términos',
            'Cómo conseguirla': '[Política de privacidad](https://ultrajournal.app/privacy_en.html) y [términos](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: 'Versión revisada: 3.2.0 según la web del creador y su versión de Android publicada el 26 de diciembre de 2026 en GitHub, que es la última actualización del creador en el momento de la comprobación; la consulta a la App Store seguía mostrando la 3.1.0, publicada el 22 de diciembre de 2026. La App Store indica unos 52 MB. La app básica es gratuita; Lifetime Pro y los paquetes de pegatinas son compras únicas con precio en la [página de precios](https://ultrajournal.app/pricing_en.html) del creador. PromptQuorum no descargó ni ejecutó ninguno de los archivos.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes dan mínimos de sistema operativo y tamaños de modelo, pero ningún mínimo de chip, memoria o espacio libre para la IA local.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS 17.6 o posterior',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 14.0 o posterior',
          },
          {
            Elemento: 'Android',
            'Qué dicen las fuentes': 'APK directo; permitir instalaciones de orígenes desconocidos; no se encontró versión mínima de Android',
          },
          {
            Elemento: 'Windows',
            'Qué dicen las fuentes': 'Windows 10 u 11, x64',
          },
          {
            Elemento: 'Modelos de IA local',
            'Qué dicen las fuentes': 'Unos 553 MB (Qwen3.5-0.8B) y unos 228 MB (SenseVoice Small), descargados bajo petición',
          },
          {
            Elemento: 'Idiomas de la interfaz',
            'Qué dicen las fuentes': 'Siete: inglés, chino simplificado y tradicional, japonés, alemán, francés, español',
          },
        ],
        note: 'No se publica ningún mínimo de chip, memoria o almacenamiento para la IA local, así que se desconoce la velocidad en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web, la guía o el texto de la App Store del creador; nada se ha probado.**',
        ],
        items: [
          '**Escritura y captura.** Texto con formato, fotos, estados de ánimo, etiquetas, lugares, bocetos con Apple Pencil, notas de voz con velocidad de reproducción variable y una línea de tiempo mensual con búsqueda y filtros.',
          '**Diarios de voz y vídeo.** Notas de voz con transcripción en el dispositivo y un diario de vídeo retro de hasta cinco minutos que se transcribe sin conexión.',
          '**IA local.** Sugerencias de título y ánimo, pulido de transcripciones, resúmenes mensuales o anuales y un borrador de diario a partir de un chat, con Qwen3.5-0.8B mediante llama.cpp y SenseVoice Small para la voz.',
          '**Recuerdos.** «Un día como hoy», un mapa y un muro de medios de las entradas, tendencias de ánimo y una búsqueda Ask Journal que el registro de cambios de la 2.9.0 describe como local y semántica.',
          '**Life Book.** Las entradas se reúnen en un libro exportado como PDF o EPUB, sin diarios bloqueados ni cápsulas selladas, según el creador.',
          '**Copia y sincronización.** Copia y restauración ZIP gratuitas, sincronización opcional con iCloud en tu propia base de datos CloudKit en dispositivos Apple, y transferencia por Wi-Fi protegida con PIN o emparejamiento de 6 dígitos entre dispositivos de tu red.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, UltraJournal no necesita cuenta, nunca recoge el contenido de tu diario, fotos ni grabaciones, y no incluye SDK de publicidad o analítica de terceros; la política dice que resumir, pulir transcripciones y convertir voz en texto se ejecutan en el dispositivo sin enviar datos del diario a servidores externos.** La política y los términos se actualizaron por última vez en diciembre de 2026.',
          'Los datos aún pueden moverse en los casos que indican las fuentes: las descargas de modelos, la sincronización opcional con iCloud en tu base CloudKit privada, una transferencia Wi-Fi en tu red local, Apple o el socio de pagos Waffo en las compras y, solo en la versión directa de Android y si lo aceptas, el tipo de evento y la versión de la app al abrirla. La web también cuenta las peticiones a sus enlaces de descarga del APK por versión. Según las notas de la 3.1.0, la voz en alemán, francés y español va al reconocedor de Apple en el dispositivo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. La app es de código cerrado y PromptQuorum no ha inspeccionado su tráfico de red. La política no nombra los servidores de las descargas de modelos.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren un diario privado en varios dispositivos Apple** y aceptan una app de código cerrado cuyos modelos de IA son una descarga opcional.',
          '**Usuarios de Android que se sienten cómodos instalando un APK firmado** desde la web de un desarrollador en lugar de Google Play.',
          '**Personas que dictan sus entradas** en inglés, chino, japonés, alemán, francés o español y quieren transcripción en el dispositivo, según el creador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Afirmaciones sobre el procesamiento en el dispositivo.** La app es de código cerrado y PromptQuorum no observó su tráfico de red.',
          '**Calidad y velocidad.** El creador no publica ningún benchmark, el modelo de texto tiene 0.8 mil millones de parámetros y no se indica mínimo de chip ni memoria.',
          '**Versión y estado de la tienda.** La web indica la 3.2.0 en todas las plataformas mientras la consulta a la App Store mostraba la 3.1.0 al leerla, y la versión de Windows se anunció el 26 de diciembre de 2026.',
          '**Madurez.** Seis versiones en 22 días es mucho ritmo, y la política de privacidad no nombra a la empresa detrás de la app.',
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
            App: '[Hillnote](/es/power-local-llm/hillnote-review)',
            Plataformas: 'Mac, Windows, iPhone, Android',
            'Precio / licencia': 'Freemium / propietaria',
            'Diferencia clave': 'Notas en Markdown con opciones de sincronización y modelos en la nube opcionales',
          },
          {
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'Centrada en la transcripción en el dispositivo, no en un diario',
          },
          {
            App: '[Notely Voice](/es/power-local-llm/notely-voice-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Freemium / versión Android de código abierto',
            'Diferencia clave': 'Notas de voz con transcripción en el dispositivo y funciones opcionales en la nube',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a UltraJournal.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis UltraJournal?',
            a: 'La App Store la lista como gratuita. Según la página de precios del creador, el diario básico, los modelos de IA local, la sincronización con iCloud y las copias ZIP son gratis, y Lifetime Pro y los paquetes de pegatinas son compras únicas opcionales sin suscripción. Comprobado el 26 de diciembre de 2026.',
          },
          {
            q: '¿Funciona UltraJournal sin conexión?',
            a: 'Según el creador, sí, una vez descargados los modelos opcionales, que la guía cifra en unos 553 MB y 228 MB. PromptQuorum no la ha probado en modo avión.',
          },
          {
            q: '¿Está UltraJournal en Google Play?',
            a: 'Las páginas leídas solo enlazan una descarga directa del APK y un espejo en GitHub; PromptQuorum no encontró en ellas ningún enlace a Google Play.',
          },
          {
            q: '¿Quién crea UltraJournal?',
            a: 'La App Store indica a Zibo Qixian Network Technology Co., Ltd. como vendedor; la política de privacidad y los términos no nombran empresa, dirección ni país.',
          },
          {
            q: '¿Cuál es la última versión de UltraJournal?',
            a: 'La 3.2.0 según el [registro de cambios](https://ultrajournal.app/changelog_en.html) y la [versión de Android en GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) del 26 de diciembre de 2026; la [consulta a la App Store](https://itunes.apple.com/lookup?id=6743664478) seguía mostrando la 3.1.0. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'UltraJournal es un diario sin cuenta y de evolución rápida que, según su creador, guarda las entradas en el dispositivo y añade IA local mediante dos descargas de modelos opcionales, con versiones de Android y Windows ofrecidas directamente en su web. En contra: es de código cerrado, las versiones de la App Store y de la web no coincidían al leerlas, no se publica mínimo de chip ni memoria, la política no nombra a la empresa y ninguna de sus afirmaciones de privacidad o velocidad se probó aquí. Pruébala primero con entradas no sensibles y compara la suma SHA-256 antes de instalar el APK de Android.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de UltraJournal](https://ultrajournal.app/index_en.html) — funciones, plataformas y descargas, comprobadas el 26 de diciembre de 2026.',
          '[Ficha de la App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — descripción y plataformas.',
          '[Consulta a la App Store](https://itunes.apple.com/lookup?id=6743664478) — versión 3.1.0 y fecha de publicación del 22 de diciembre de 2026.',
          '[Guía](https://ultrajournal.app/guide_en.html) — nombres y tamaños de descarga de los modelos.',
          '[Política de privacidad](https://ultrajournal.app/privacy_en.html) — actualizada por última vez en diciembre de 2026.',
          '[Términos del servicio](https://ultrajournal.app/terms_en.html) — licencia, socio de pagos y aviso sobre resultados de IA.',
          '[Precios](https://ultrajournal.app/pricing_en.html) — plan gratuito, Lifetime Pro y vías de compra por plataforma.',
          '[Registro de cambios](https://ultrajournal.app/changelog_en.html) — versiones de la 2.7.0 a la 3.2.0.',
          '[Versiones en GitHub](https://github.com/mailes/ultrajournal/releases) — fechas de las versiones de Android y el repositorio escaparate.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Hillnote](/es/power-local-llm/hillnote-review) — notas Markdown locales con IA en el dispositivo.',
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de transcripción en el dispositivo para iPhone y Mac.',
          '[Reseña de Notely Voice](/es/power-local-llm/notely-voice-review) — notas de voz con transcripción en el dispositivo para iPhone y Android.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'Avis sur UltraJournal : son IA locale est un téléchargement optionnel',
    seoTitle: 'UltraJournal : l’IA locale exige des téléchargements',
    intro: 'UltraJournal est une application de journal pour iPhone, iPad, Mac, Android et, selon son site, Windows qui, selon son éditeur, exécute son IA sur l’appareil, sans compte et sans abonnement. Cet avis reflète la requête App Store, le site, la politique de confidentialité, les conditions, la page des tarifs, le guide et le journal des modifications de l’éditeur, ainsi que la liste des versions GitHub, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'UltraJournal, journal pour iPhone, Mac, Android et Windows, télécharge son IA locale à la demande : 0.8 Go au total. Plateformes et confidentialité.',
    twitterDescription: 'UltraJournal, journal pour iPhone, Mac, Android et Windows, télécharge son IA locale à la demande : 0.8 Go au total. Plateformes et confidentialité.',
    audience: 'Les personnes qui veulent savoir ce qu’UltraJournal exige pour son IA locale, d’où vient chaque version par plateforme, ce qui reste sur l’appareil selon sa politique de confidentialité et quelles affirmations les sources laissent ouvertes.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis UltraJournal',
    targetKeywords: [
      'ultrajournal',
      'avis ultrajournal',
      'application ultrajournal',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'application de journal avec IA locale',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal (version 3.2.0 selon l’éditeur, publiée le 26 décembre 2026) est une application de journal gratuite dont l’IA locale ne fonctionne qu’après le téléchargement de deux modèles optionnels, d’environ 0.8 Go au total.** Chaque affirmation sur le traitement sur l’appareil et la confidentialité est celle de l’éditeur ; PromptQuorum n’a pas testé l’application.',
    quickAnswerTop: {
      fr: {
        question: 'L’IA locale d’UltraJournal fonctionne-t-elle hors ligne dès l’installation ?',
        answer: 'Non. Selon le guide de l’éditeur, les deux modèles d’IA locale, d’environ 553 Mo et 228 Mo, sont des téléchargements optionnels lancés dans les Réglages. Ensuite, l’éditeur affirme que l’IA s’exécute sur l’appareil, même en mode avion, et l’application n’exige aucun compte.',
        bullets: [
          'Une seule fiche App Store couvre iPhone, iPad et Mac ; Android est un APK signé proposé sur le site de l’éditeur et sur GitHub, et un installateur Windows est indiqué.',
          'Selon l’éditeur, le journal de base, le journal vocal et les sauvegardes ZIP sont gratuits, et Lifetime Pro est un achat unique sans abonnement.',
          'Selon la politique de confidentialité, l’éditeur ne collecte aucun contenu du journal et n’utilise aucun SDK tiers d’analyse ou de publicité.',
          'La voix en allemand, français et espagnol passe par la reconnaissance d’Apple sur l’appareil ; l’anglais, le chinois et le japonais utilisent le modèle SenseVoice téléchargé.',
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
        label: 'Avant d’installer UltraJournal',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’UltraJournal ?',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal est une application de journal qui garde les entrées sur l’appareil et ajoute, selon son éditeur, une IA locale optionnelle pour les titres, les suggestions d’humeur, le nettoyage des transcriptions, les bilans et la reconnaissance vocale.',
          },
          {
            type: 'plain-terms',
            text: 'Vous écrivez, parlez ou filmez une courte vidéo ; si vous téléchargez les modèles, l’application transcrit la voix et rédige des titres ou des bilans sur votre appareil plutôt que sur un serveur, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la liste des versions GitHub montre six publications du 4 au 26 décembre 2026 (de la 2.7.0 à la 3.2.0), la version 3.1.0 de l’App Store date du 22 décembre 2026 et l’application est apparue le 15 avril 2025 ; aucun avertissement de projet abandonné ne s’applique.',
          'Plateformes : iPhone et iPad (iOS 17.6 ou plus récent), Mac (macOS 14 ou plus récent), un APK Android et un installateur Windows 10 ou 11, selon l’éditeur.',
          'IA locale : Qwen3.5-0.8B pour le texte et SenseVoice Small pour la voix, téléchargés à la demande depuis des miroirs que le site ne nomme pas.',
          'Éditeur : le vendeur sur l’App Store est Zibo Qixian Network Technology Co., Ltd. ; la politique et les conditions ne nomment ni société ni pays, donc aucun drapeau de siège n’est affiché.',
          'Base : requête App Store, site, politique de confidentialité, conditions, tarifs, guide, journal des modifications et versions GitHub, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré UltraJournal. Les affirmations sur la confidentialité, la vitesse et la qualité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer UltraJournal',
        content: '**L’IA locale d’UltraJournal n’est pas incluse dans le téléchargement : elle exige deux téléchargements de modèles optionnels, et les versions Android et Windows viennent directement du site de l’éditeur.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : selon le [guide](https://ultrajournal.app/guide_en.html), les modèles sont des téléchargements optionnels d’environ 553 Mo (Qwen3.5-0.8B) et 228 Mo (SenseVoice Small), lancés dans les Réglages, alors que sa première ligne affiche « 100% on-device AI ».',
          'Limite connue : les entrées sont illimitées dans l’offre gratuite, mais davantage de photos et d’enregistrements vocaux par entrée, des étiquettes et modèles illimités, des filtres avancés et plusieurs vues sont derrière l’achat unique Lifetime Pro, que selon la [page des tarifs](https://ultrajournal.app/pricing_en.html) Apple vend pour iPhone, iPad et Mac et la boutique web de l’éditeur vend séparément pour Android et Windows.',
          'Prudence : l’application Android est un APK direct, sans fiche Google Play ; Android demande donc d’autoriser les installations de sources inconnues ; le site publie une somme SHA-256 à comparer, et selon la [politique de confidentialité](https://ultrajournal.app/privacy_en.html) le comptage d’usage optionnel de cette version n’est envoyé que si vous l’activez.',
          'Code fermé : le [dépôt GitHub](https://github.com/mailes/ultrajournal) se décrit comme une vitrine publique et n’indique aucune licence ; les affirmations sur le traitement sur l’appareil ne peuvent donc pas être vérifiées dans le code.',
          'Alternatives : [Hillnote](/fr/power-local-llm/hillnote-review) pour des notes en Markdown, [Whisper Notes](/fr/power-local-llm/whisper-notes-review) pour la transcription, [Notely Voice](/fr/power-local-llm/notely-voice-review) pour des notes vocales sur iPhone et Android.',
          'Ce que cette page apporte : tailles de téléchargement, source par plateforme et flux de données au même endroit, chaque affirmation étant attribuée.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé UltraJournal.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'Qu’est-ce qu’UltraJournal ?',
        content: [
          '**UltraJournal est une application de journal avec une couche d’IA locale optionnelle, proposée pour iPhone, iPad, Mac, Android et Windows, sans compte.** Selon le site, vous écrivez, dictez ou enregistrez des entrées vocales et vidéo et les parcourez sur une frise chronologique ; si vous téléchargez les modèles, l’application suggère des titres et des humeurs, polit les transcriptions, rédige des bilans mensuels ou annuels et transforme une courte conversation en entrée de journal.',
          'Le [site](https://ultrajournal.app/index_en.html) et la [fiche App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) décrivent la même application, dont le titre en boutique est « UltraJournal: Offline AI Diary » ; aucun autre produit de ce nom n’a été trouvé. L’App Store indique comme vendeur Zibo Qixian Network Technology Co., Ltd., alors que le site ne montre que le nom du produit. L’application est référencée depuis avril 2025, et le journal des modifications de l’éditeur décrit une refonte en SwiftUI en septembre 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**UltraJournal s’obtient sur l’App Store pour iPhone, iPad et Mac, et en téléchargement direct sur le site de l’éditeur pour Android et Windows.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche, en achat universel selon l’éditeur',
          },
          {
            Option: 'Android',
            'Comment l’obtenir': '[APK signé, environ 77 Mo](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) ou [version GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Fichier d’installation (.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            Option: 'Politique de confidentialité et conditions',
            'Comment l’obtenir': '[Politique de confidentialité](https://ultrajournal.app/privacy_en.html) et [conditions](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: 'Version examinée : 3.2.0 selon le site de l’éditeur et sa version Android publiée le 26 décembre 2026 sur GitHub, qui est la dernière mise à jour de l’éditeur au moment de la vérification ; la requête App Store montrait encore la 3.1.0, publiée le 22 décembre 2026. L’App Store indique environ 52 Mo. L’application de base est gratuite ; Lifetime Pro et les packs de stickers sont des achats uniques dont les prix figurent sur la [page des tarifs](https://ultrajournal.app/pricing_en.html) de l’éditeur. PromptQuorum n’a téléchargé ni exécuté aucun fichier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources donnent des systèmes minimaux et des tailles de modèle, mais aucun minimum de puce, de mémoire ou d’espace libre pour l’IA locale.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS 17.6 ou plus récent',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 ou plus récent',
          },
          {
            'Élément': 'Android',
            'Ce que disent les sources': 'APK direct ; autoriser les installations de sources inconnues ; aucune version minimale d’Android trouvée',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Windows 10 ou 11, x64',
          },
          {
            'Élément': 'Modèles d’IA locale',
            'Ce que disent les sources': 'Environ 553 Mo (Qwen3.5-0.8B) et 228 Mo (SenseVoice Small), téléchargés à la demande',
          },
          {
            'Élément': 'Langues de l’interface',
            'Ce que disent les sources': 'Sept : anglais, chinois simplifié et traditionnel, japonais, allemand, français, espagnol',
          },
        ],
        note: 'Aucun minimum de puce, de mémoire ou de stockage n’est publié pour l’IA locale ; la vitesse sur votre appareil est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, du guide ou du texte App Store de l’éditeur ; rien n’a été testé.**',
        ],
        items: [
          '**Écriture et capture.** Texte enrichi, photos, humeurs, étiquettes, lieux, croquis à l’Apple Pencil, enregistrements vocaux à vitesse de lecture variable et frise mensuelle avec recherche et filtres.',
          '**Journaux vocal et vidéo.** Enregistrements vocaux avec transcription sur l’appareil et journal vidéo rétro de cinq minutes au plus, transcrit hors ligne.',
          '**IA locale.** Suggestions de titre et d’humeur, polissage des transcriptions, bilans mensuels ou annuels et brouillon de journal à partir d’une discussion, avec Qwen3.5-0.8B via llama.cpp et SenseVoice Small pour la voix.',
          '**Souvenirs.** « Ce jour-là », une carte et un mur de médias des entrées, des courbes d’humeur et une recherche Ask Journal que le journal des modifications de la 2.9.0 qualifie de locale et sémantique.',
          '**Life Book.** Les entrées sont réunies en un livre exporté en PDF ou EPUB, sans journaux verrouillés ni capsules scellées, selon l’éditeur.',
          '**Sauvegarde et synchronisation.** Sauvegarde et restauration ZIP gratuites, synchronisation iCloud optionnelle vers votre propre base CloudKit sur les appareils Apple, et transfert Wi-Fi protégé par code PIN ou appairage à 6 chiffres entre appareils de votre réseau.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, UltraJournal n’exige aucun compte, ne collecte jamais le contenu de votre journal, vos photos ni vos enregistrements et n’intègre aucun SDK tiers de publicité ou d’analyse ; la politique indique que le résumé, le polissage des transcriptions et la reconnaissance vocale s’exécutent sur l’appareil sans envoi de données du journal à des serveurs externes.** La politique et les conditions ont été mises à jour pour la dernière fois en décembre 2026.',
          'Des données peuvent tout de même circuler dans les cas que citent les sources : les téléchargements de modèles, la synchronisation iCloud optionnelle vers votre base CloudKit privée, un transfert Wi-Fi sur votre réseau local, Apple ou le partenaire de paiement Waffo pour les achats et, uniquement dans la version Android directe et si vous l’acceptez, le type d’événement et la version de l’application à l’ouverture. Le site compte aussi les requêtes vers ses liens de téléchargement de l’APK par version. Selon les notes de la 3.1.0, la voix en allemand, français et espagnol va vers la reconnaissance d’Apple sur l’appareil.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, non des résultats d’audit. L’application est à code fermé et PromptQuorum n’a pas inspecté son trafic réseau. La politique ne nomme pas les serveurs des téléchargements de modèles.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui veulent un journal privé sur plusieurs appareils Apple** et acceptent une application à code fermé dont les modèles d’IA sont un téléchargement optionnel.',
          '**Les utilisateurs d’Android à l’aise pour installer un APK signé** depuis le site d’un développeur plutôt que depuis Google Play.',
          '**Les personnes qui dictent leurs entrées** en anglais, chinois, japonais, allemand, français ou espagnol et veulent une transcription sur l’appareil, selon l’éditeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Affirmations sur le traitement sur l’appareil.** L’application est à code fermé et PromptQuorum n’a pas observé son trafic réseau.',
          '**Qualité et vitesse.** L’éditeur ne publie aucun benchmark, le modèle de texte compte 0.8 milliard de paramètres et aucun minimum de puce ni de mémoire n’est indiqué.',
          '**Version et état en boutique.** Le site indique la 3.2.0 sur toutes les plateformes alors que la requête App Store montrait la 3.1.0 à la lecture, et la version Windows a été annoncée le 26 décembre 2026.',
          '**Maturité.** Six versions en 22 jours, c’est rapide, et la politique de confidentialité ne nomme pas la société derrière l’application.',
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
            Appli: '[Hillnote](/fr/power-local-llm/hillnote-review)',
            Plateformes: 'Mac, Windows, iPhone, Android',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Notes en Markdown avec options de synchronisation et modèles cloud optionnels',
          },
          {
            Appli: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Axée sur la transcription sur l’appareil plutôt que sur un journal',
          },
          {
            Appli: '[Notely Voice](/fr/power-local-llm/notely-voice-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Freemium / version Android open source',
            'Différence principale': 'Notes vocales avec transcription sur l’appareil et fonctions cloud optionnelles',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli. Aucune n’a été testée face à UltraJournal.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'UltraJournal est-elle gratuite ?',
            a: 'L’App Store la présente comme gratuite. Selon la page des tarifs de l’éditeur, le journal de base, les modèles d’IA locale, la synchronisation iCloud et les sauvegardes ZIP sont gratuits, et Lifetime Pro et les packs de stickers sont des achats uniques optionnels sans abonnement. Vérifié le 26 décembre 2026.',
          },
          {
            q: 'UltraJournal fonctionne-t-elle hors ligne ?',
            a: 'Selon l’éditeur, oui, une fois les modèles optionnels téléchargés, que le guide chiffre à environ 553 Mo et 228 Mo. PromptQuorum ne l’a pas testée en mode avion.',
          },
          {
            q: 'UltraJournal est-elle sur Google Play ?',
            a: 'Les pages lues ne renvoient qu’à un téléchargement direct de l’APK et à un miroir GitHub ; PromptQuorum n’y a trouvé aucun lien Google Play.',
          },
          {
            q: 'Qui édite UltraJournal ?',
            a: 'L’App Store indique Zibo Qixian Network Technology Co., Ltd. comme vendeur ; la politique de confidentialité et les conditions ne nomment ni société, ni adresse, ni pays.',
          },
          {
            q: 'Quelle est la dernière version d’UltraJournal ?',
            a: 'La 3.2.0 selon le [journal des modifications](https://ultrajournal.app/changelog_en.html) et la [version Android sur GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) du 26 décembre 2026 ; la [requête App Store](https://itunes.apple.com/lookup?id=6743664478) montrait encore la 3.1.0. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'UltraJournal est un journal sans compte, qui évolue vite et qui, selon son éditeur, garde les entrées sur l’appareil et ajoute une IA locale via deux téléchargements de modèles optionnels, avec des versions Android et Windows proposées directement sur son site. En revanche, il est à code fermé, les versions de l’App Store et du site ne concordaient pas à la lecture, aucun minimum de puce ni de mémoire n’est publié, la politique ne nomme pas la société et aucune de ses affirmations sur la confidentialité ou la vitesse n’a été testée ici. Essayez-le d’abord avec des entrées non sensibles et comparez la somme SHA-256 avant d’installer l’APK Android.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’UltraJournal](https://ultrajournal.app/index_en.html) — fonctions, plateformes et téléchargements, vérifiés le 26 décembre 2026.',
          '[Fiche App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — description et plateformes.',
          '[Requête App Store](https://itunes.apple.com/lookup?id=6743664478) — version 3.1.0 et date de publication du 22 décembre 2026.',
          '[Guide](https://ultrajournal.app/guide_en.html) — noms et tailles de téléchargement des modèles.',
          '[Politique de confidentialité](https://ultrajournal.app/privacy_en.html) — dernière mise à jour en décembre 2026.',
          '[Conditions d’utilisation](https://ultrajournal.app/terms_en.html) — licence, partenaire de paiement et avis sur les sorties de l’IA.',
          '[Tarifs](https://ultrajournal.app/pricing_en.html) — offre gratuite, Lifetime Pro et voies d’achat par plateforme.',
          '[Journal des modifications](https://ultrajournal.app/changelog_en.html) — versions de la 2.7.0 à la 3.2.0.',
          '[Versions GitHub](https://github.com/mailes/ultrajournal/releases) — dates des versions Android et dépôt vitrine.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Hillnote](/fr/power-local-llm/hillnote-review) — notes Markdown locales avec IA sur l’appareil.',
          '[Avis Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une appli de transcription sur l’appareil pour iPhone et Mac.',
          '[Avis Notely Voice](/fr/power-local-llm/notely-voice-review) — notes vocales avec transcription sur l’appareil pour iPhone et Android.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'UltraJournalレビュー：ローカルAIは任意のモデルダウンロードが必要',
    seoTitle: 'UltraJournal：ローカルAIは任意のダウンロード式',
    intro: 'UltraJournalは、iPhone・iPad・Mac・Androidと、公式サイトによればWindows向けの日記アプリで、開発元によるとAIを端末上で実行し、アカウントもサブスクリプションも不要です。このレビューは、2026年12月26日に確認したApp Storeの照会結果、開発元のサイト、プライバシーポリシー、利用規約、料金ページ、ガイド、更新履歴、GitHubのリリース一覧に基づいています。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'iPhone・Mac・Android・Windows向け日記アプリUltraJournalは、ローカルAIのモデルを必要時にダウンロードします（合計約0.8GB）。対応環境とプライバシーを解説。',
    twitterDescription: 'iPhone・Mac・Android・Windows向け日記アプリUltraJournalは、ローカルAIのモデルを必要時にダウンロードします（合計約0.8GB）。対応環境とプライバシーを解説。',
    audience: 'UltraJournalのローカルAIに何が必要か、各プラットフォーム版の入手元、プライバシーポリシー上で端末に残るもの、情報源が確認できていない点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'UltraJournalレビュー',
    targetKeywords: [
      'ultrajournal',
      'ultrajournal レビュー',
      'ultrajournal アプリ',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'ローカルAI 日記アプリ',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal（開発元によるとバージョン3.2.0、2026年12月26日公開）は無料の日記アプリで、ローカルAIは合計約0.8GBの任意モデル2つをダウンロードして初めて動作します。** 端末上での処理とプライバシーに関する記述はすべて開発元自身の主張で、PromptQuorumはアプリを検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'UltraJournalのローカルAIは最初からオフラインで使えますか？',
        answer: 'いいえ。開発元のガイドによれば、ローカルAIモデル2つ（約553MBと約228MB）は任意のダウンロードで、設定から開始します。その後は、開発元によるとAIは機内モードでも端末上で動作し、アカウントは不要です。',
        bullets: [
          'App Storeの1つのページでiPhone・iPad・Macに対応します。Androidは開発元サイトとGitHubで配布される署名済みAPKで、Windows用インストーラーも掲載されています。',
          '開発元によると、基本の日記、音声日記、ZIPバックアップは無料で、Lifetime Proはサブスクなしの買い切りです。',
          'プライバシーポリシーによれば、開発元は日記の内容を収集せず、第三者の分析・広告SDKも使いません。',
          'ドイツ語・フランス語・スペイン語の音声はAppleの端末内音声認識を使い、英語・中国語・日本語はダウンロードしたSenseVoiceモデルを使います。',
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
        label: 'UltraJournalをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'UltraJournalとは',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournalは、エントリーを端末に保存し、開発元によるとタイトル、気分の提案、文字起こしの整形、振り返り、音声認識のための任意のローカルAIを加える日記アプリです。',
          },
          {
            type: 'plain-terms',
            text: '書く、話す、短い動画を撮る。モデルをダウンロードすれば、開発元によると、サーバーではなく端末上で音声を文字にし、タイトルや振り返りを下書きします。',
          },
        ],
        items: [
          '保守状況：GitHubのリリース一覧には2026年12月4日から26日までに6回の公開（2.7.0から3.2.0）があり、App Storeの3.1.0は2026年12月22日付、アプリの初登場は2025年4月15日です。更新停止の警告は該当しません。',
          '対応環境：iPhoneとiPad（iOS 17.6以降）、Mac（macOS 14以降）、Android用APK、Windows 10/11用インストーラー（いずれも開発元による）。',
          'ローカルAI：テキスト用にQwen3.5-0.8B、音声用にSenseVoice Small。必要時にダウンロードされ、配布元のミラーはサイトに明記されていません。',
          '開発元：App Storeの販売元はZibo Qixian Network Technology Co., Ltd.です。プライバシーポリシーと規約には会社名も国も記載がないため、本社国のフラグは表示しません。',
          '根拠：App Store照会、サイト、プライバシーポリシー、規約、料金、ガイド、更新履歴、GitHubリリースを2026年12月26日に確認。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはUltraJournalのインストール、実行、計測を行っていません。プライバシー、速度、品質に関する記述は開発元自身の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'UltraJournalをインストールする前に',
        content: '**UltraJournalのローカルAIはダウンロードに含まれません。任意のモデルを2つダウンロードする必要があり、AndroidとWindows版は開発元サイトから直接入手します。**',
        items: [
          'トップページが前面に出していない点：[ガイド](https://ultrajournal.app/guide_en.html)によれば、モデルは約553MB（Qwen3.5-0.8B）と約228MB（SenseVoice Small）の任意ダウンロードで、設定から開始します。一方、サイト最上部には「100% on-device AI」と表示されています。',
          '既知の制限：無料版でもエントリー数は無制限ですが、1件あたりの写真・音声の追加枠、タグとテンプレートの無制限化、高度なフィルター、いくつかの画面は買い切りのLifetime Proの対象です。[料金ページ](https://ultrajournal.app/pricing_en.html)によれば、iPhone・iPad・MacはAppleが、AndroidとWindowsは開発元のウェブショップが別々に販売します。',
          '注意：Android版はGoogle Playではなく直接配布のAPKのため、提供元不明アプリのインストール許可が必要です。サイトにはSHA-256チェックサムがあり、[プライバシーポリシー](https://ultrajournal.app/privacy_en.html)によれば、この版の任意の利用回数送信はオプトインした場合のみ行われます。',
          'クローズドソース：[GitHubリポジトリ](https://github.com/mailes/ultrajournal)は自らを公開ショーケースとしており、ライセンス表記はありません。端末上で処理するという主張はコードでは確認できません。',
          '代替：Markdownノートなら[Hillnote](/ja/power-local-llm/hillnote-review)、文字起こしなら[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、iPhoneとAndroidの音声メモなら[Notely Voice](/ja/power-local-llm/notely-voice-review)。',
          'このページが加えるもの：ダウンロードサイズ、プラットフォーム別の入手元、データの流れを1か所にまとめ、各記述に出典を付けています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはUltraJournalのインストールも検証も行っていません。',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'UltraJournalとは',
        content: [
          '**UltraJournalは、任意のローカルAI機能を備えた日記アプリで、アカウント不要でiPhone・iPad・Mac・Android・Windows向けに提供されています。** サイトによると、文字、音声、動画でエントリーを記録してタイムラインで検索でき、モデルをダウンロードすると、タイトルや気分の提案、文字起こしの整形、月間・年間の振り返りの下書き、短いチャットからの日記作成が行えます。',
          '[サイト](https://ultrajournal.app/index_en.html)と[App Storeのページ](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)は同じアプリを指し、ストア上の名称は「UltraJournal: Offline AI Diary」です。同名の別製品は見つかりませんでした。App Storeの販売元はZibo Qixian Network Technology Co., Ltd.ですが、サイトには製品名しか記載がありません。アプリは2025年4月から掲載されており、開発元の更新履歴には2026年9月のSwiftUIでの作り直しが記されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**UltraJournalは、iPhone・iPad・MacではApp Storeから、AndroidとWindowsでは開発元サイトから直接入手します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App Storeのページ](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じページ（開発元によるとユニバーサルパーチェス）',
          },
          {
            '項目': 'Android',
            '入手方法': '[署名済みAPK（約77MB）](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk)または[GitHubリリース](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            '項目': 'Windows',
            '入手方法': '[セットアップファイル（.exe）](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            '項目': 'プライバシーポリシーと規約',
            '入手方法': '[プライバシーポリシー](https://ultrajournal.app/privacy_en.html)と[利用規約](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: '確認したバージョン：3.2.0（開発元サイトと、2026年12月26日にGitHubで公開されたAndroid版リリースによる）。確認時点での開発元の最新更新です。App Storeの照会結果は2026年12月22日公開の3.1.0のままでした。App Storeのサイズ表示は約52MBです。基本アプリは無料で、Lifetime Proとステッカーパックは買い切りで、価格は開発元の[料金ページ](https://ultrajournal.app/pricing_en.html)に載っています。PromptQuorumはどのファイルもダウンロード・実行していません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源にはOSの最低要件とモデルのサイズはありますが、ローカルAIに必要なチップ、メモリ、空き容量の最低値はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '情報源の記載': 'iOS 17.6以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 14.0以降',
          },
          {
            '項目': 'Android',
            '情報源の記載': '直接配布のAPK。提供元不明アプリの許可が必要。Androidの最低バージョンは見つからず',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'Windows 10または11、x64',
          },
          {
            '項目': 'ローカルAIモデル',
            '情報源の記載': '約553MB（Qwen3.5-0.8B）と約228MB（SenseVoice Small）。必要時にダウンロード',
          },
          {
            '項目': '画面の言語',
            '情報源の記載': '7言語：英語、簡体字・繁体字中国語、日本語、ドイツ語、フランス語、スペイン語（日本語の画面に対応）',
          },
        ],
        note: 'ローカルAIのチップ・メモリ・ストレージの最低値は公表されていないため、お使いの端末での速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のサイト、ガイド、App Storeの説明に基づくもので、検証はしていません。**',
        ],
        items: [
          '**執筆と記録。** 書式付きテキスト、写真、気分、タグ、場所、Apple Pencilでのスケッチ、再生速度を変えられる音声クリップ、検索とフィルター付きの月間タイムライン。',
          '**音声・動画日記。** 端末内で文字起こしする音声クリップと、最長5分でオフラインで文字起こしされるレトロ風の動画日記。',
          '**ローカルAI。** タイトルと気分の提案、文字起こしの整形、月間・年間の振り返り、オフラインのチャットから日記の下書き。llama.cpp経由のQwen3.5-0.8Bと、音声用のSenseVoice Smallを使用。',
          '**振り返り。** 「この日」、エントリーの地図とメディアウォール、気分の推移、2.9.0の更新履歴がローカルで意味検索型とするAsk Journal検索。',
          '**Life Book。** エントリーを本にまとめてPDFまたはEPUBで書き出し。開発元によると、ロック済みの日記と封印カプセルは対象外。',
          '**バックアップと同期。** 無料のZIPバックアップと復元、Apple端末でのiCloud同期（自分のCloudKitデータベース宛、任意）、同じネットワーク内でのPIN保護Wi-Fi転送または6桁ペアリング。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、UltraJournalはアカウント不要で、日記の内容・写真・録音を収集せず、第三者の広告・分析SDKも含みません。要約、文字起こしの整形、音声認識は端末上で実行され、日記データは外部サーバーに送られないとされています。** ポリシーと規約の最終更新は2026年12月です。',
          'それでも、情報源が挙げる場面ではデータが動きます。モデルのダウンロード、自分のCloudKitデータベース宛の任意のiCloud同期、ローカルネットワーク上のWi-Fi転送、購入時のAppleまたは決済パートナーWaffo、そして直接配布のAndroid版でオプトインした場合のみ、アプリ起動時のイベント種別とバージョンの送信です。サイトはAPKのダウンロードリンクへのリクエストもバージョン別に集計しています。3.1.0のリリースノートによれば、ドイツ語・フランス語・スペイン語の音声はAppleの端末内音声認識に回されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査結果ではありません。アプリはクローズドソースで、PromptQuorumはネットワーク通信を調べていません。ポリシーはモデルのダウンロード先サーバーを明記していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**複数のAppleデバイスでプライベートな日記を使いたい方**で、AIモデルが任意ダウンロードのクローズドソースアプリを許容できる方。',
          '**Google PlayではなくAPKを開発元サイトから署名付きで入手することに抵抗のないAndroidユーザー。**',
          '**英語、中国語、日本語、ドイツ語、フランス語、スペイン語で口述する方**で、開発元によれば端末内での文字起こしを望む方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**端末上での処理という主張。** アプリはクローズドソースで、PromptQuorumはネットワーク通信を確認していません。',
          '**品質と速度。** 開発元はベンチマークを公表しておらず、テキストモデルは8億パラメータで、チップやメモリの最低値も示されていません。',
          '**バージョンとストアの状況。** サイトは全プラットフォームで3.2.0と記載する一方、App Store照会は確認時点で3.1.0でした。Windows版は2026年12月26日に告知されたばかりです。',
          '**成熟度。** 22日間で6回のリリースは速く、プライバシーポリシーにはアプリを運営する会社名がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Hillnote](/ja/power-local-llm/hillnote-review)',
            '対応環境': 'Mac、Windows、iPhone、Android',
            '価格／ライセンス': 'フリーミアム／プロプライエタリ',
            '主な違い': '同期オプションと任意のクラウドモデルを備えたMarkdownノート',
          },
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '有料／クローズドソース',
            '主な違い': '日記ではなく端末内の文字起こしに特化',
          },
          {
            'アプリ': '[Notely Voice](/ja/power-local-llm/notely-voice-review)',
            '対応環境': 'iPhone、Android',
            '価格／ライセンス': 'フリーミアム／Android版はオープンソース',
            '主な違い': '端末内の文字起こしと任意のクラウド機能を備えた音声メモ',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の価格・ライセンス・対応環境は各ページでご確認ください。UltraJournalとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'UltraJournalは無料ですか？',
            a: 'App Storeでは無料と表示されています。開発元の料金ページによれば、基本の日記、ローカルAIモデル、iCloud同期、ZIPバックアップは無料で、Lifetime Proとステッカーパックは任意の買い切りでサブスクはありません。2026年12月26日確認。',
          },
          {
            q: 'UltraJournalはオフラインで動きますか？',
            a: '開発元によれば、任意のモデルをダウンロードした後は動作します。ガイドによるサイズは約553MBと約228MBです。日本語の音声はSenseVoiceで端末内処理されるとされ、画面も日本語に対応しています（開発元の更新履歴による）。PromptQuorumは機内モードでは試していません。',
          },
          {
            q: 'UltraJournalはGoogle Playにありますか？',
            a: '確認したページにあるのはAPKの直接ダウンロードとGitHubのミラーのみで、Google Playへのリンクは見つかりませんでした。',
          },
          {
            q: 'UltraJournalを作っているのは誰ですか？',
            a: 'App Storeの販売元はZibo Qixian Network Technology Co., Ltd.ですが、プライバシーポリシーと規約には会社名、住所、国の記載がありません。',
          },
          {
            q: 'UltraJournalの最新バージョンは？',
            a: '[更新履歴](https://ultrajournal.app/changelog_en.html)と2026年12月26日のAndroid版[GitHubリリース](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)では3.2.0です。[App Store照会](https://itunes.apple.com/lookup?id=6743664478)は3.1.0のままでした。2026年12月26日確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'UltraJournalは、アカウント不要で更新の速い日記アプリです。開発元によればエントリーを端末に保存し、2つの任意モデルのダウンロードでローカルAIを加え、AndroidとWindows版は自社サイトで直接配布しています。一方で、クローズドソースであること、確認時点でApp Storeとサイトのバージョンが食い違っていたこと、チップやメモリの最低値がないこと、ポリシーに会社名がないこと、プライバシーや速度の主張を今回検証していないことは留意点です。まず機密性の低いエントリーで試し、Android版APKはインストール前にSHA-256チェックサムを照合してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[UltraJournalのサイト](https://ultrajournal.app/index_en.html) — 機能、対応環境、ダウンロード。2026年12月26日確認。',
          '[App Storeのページ](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — 説明と対応環境。',
          '[App Store照会](https://itunes.apple.com/lookup?id=6743664478) — バージョン3.1.0と2026年12月22日の公開日。',
          '[ガイド](https://ultrajournal.app/guide_en.html) — モデル名とダウンロードサイズ。',
          '[プライバシーポリシー](https://ultrajournal.app/privacy_en.html) — 最終更新は2026年12月。',
          '[利用規約](https://ultrajournal.app/terms_en.html) — ライセンス、決済パートナー、AI出力の注意書き。',
          '[料金](https://ultrajournal.app/pricing_en.html) — 無料版、Lifetime Pro、プラットフォーム別の購入経路。',
          '[更新履歴](https://ultrajournal.app/changelog_en.html) — 2.7.0から3.2.0までのリリース。',
          '[GitHubリリース](https://github.com/mailes/ultrajournal/releases) — Android版の公開日とショーケース用リポジトリ。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Hillnoteレビュー](/ja/power-local-llm/hillnote-review) — 端末内AIを備えたローカルファーストのMarkdownノート。',
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhoneとMac向けの端末内文字起こしアプリ。',
          '[Notely Voiceレビュー](/ja/power-local-llm/notely-voice-review) — iPhoneとAndroid向けの端末内文字起こし付き音声メモ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'Análise do UltraJournal: a IA local é um download opcional de modelos',
    seoTitle: 'UltraJournal: a IA local exige downloads opcionais',
    intro: 'O UltraJournal é um app de diário para iPhone, iPad, Mac, Android e, segundo o site, Windows que, segundo o criador, executa a IA no dispositivo, sem conta e sem assinatura. Esta análise reflete a consulta à App Store, o site, a política de privacidade, os termos, a página de preços, o guia e o registro de mudanças do criador, além da lista de versões no GitHub, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'UltraJournal, app de diário para iPhone, Mac, Android e Windows, baixa sua IA local sob demanda: cerca de 0.8 GB no total. Plataformas e privacidade.',
    twitterDescription: 'UltraJournal, app de diário para iPhone, Mac, Android e Windows, baixa sua IA local sob demanda: cerca de 0.8 GB no total. Plataformas e privacidade.',
    audience: 'Pessoas que querem saber o que o UltraJournal exige para a IA local, de onde vem cada versão por plataforma, o que fica no dispositivo segundo a política de privacidade e quais afirmações as fontes deixam em aberto.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do UltraJournal',
    targetKeywords: [
      'ultrajournal',
      'análise do ultrajournal',
      'app ultrajournal',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'app de diário com IA local',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**O UltraJournal (versão 3.2.0 segundo o criador, lançada em 26 de dezembro de 2026) é um app de diário gratuito cuja IA local só funciona depois de você baixar dois modelos opcionais de cerca de 0.8 GB no total.** Toda afirmação sobre processamento no dispositivo e privacidade é do próprio criador; a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'A IA local do UltraJournal funciona offline logo de início?',
        answer: 'Não. Segundo o guia do criador, os dois modelos de IA local, de cerca de 553 MB e 228 MB, são downloads opcionais que você inicia nos Ajustes. Depois disso, o criador diz que a IA roda no dispositivo, até no modo avião, e o app não exige conta.',
        bullets: [
          'Uma única página da App Store cobre iPhone, iPad e Mac; o Android é um APK assinado do site do criador e do GitHub, e há um instalador para Windows listado.',
          'O diário básico, o diário de voz e os backups ZIP são gratuitos, e o Lifetime Pro é uma compra única sem assinatura, segundo o criador.',
          'Segundo a política de privacidade, o criador não coleta conteúdo do diário nem usa SDKs de terceiros de análise ou anúncios.',
          'A fala em alemão, francês e espanhol usa o reconhecedor da Apple no dispositivo; inglês, chinês e japonês usam o modelo SenseVoice baixado.',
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
        label: 'Antes de instalar o UltraJournal',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o UltraJournal?',
        anchor: 'what-is-ultrajournal',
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
            text: 'O UltraJournal é um app de diário que guarda as entradas no dispositivo e acrescenta, segundo o criador, IA local opcional para títulos, sugestões de humor, limpeza de transcrições, resumos e fala em texto.',
          },
          {
            type: 'plain-terms',
            text: 'Você escreve, fala ou grava um vídeo curto; se baixar os modelos, o app transcreve a fala e redige títulos ou resumos no seu dispositivo em vez de num servidor, segundo o criador.',
          },
        ],
        items: [
          'Manutenção: a lista de versões do GitHub mostra seis lançamentos de 4 a 26 de dezembro de 2026 (da 2.7.0 à 3.2.0), a versão 3.1.0 da App Store é de 22 de dezembro de 2026 e o app surgiu em 15 de abril de 2025; não se aplica aviso de projeto parado.',
          'Plataformas: iPhone e iPad (iOS 17.6 ou superior), Mac (macOS 14 ou superior), um APK para Android e um instalador para Windows 10 ou 11, segundo o criador.',
          'IA local: Qwen3.5-0.8B para texto e SenseVoice Small para fala, baixados sob demanda de espelhos que o site não nomeia.',
          'Criador: o vendedor na App Store é Zibo Qixian Network Technology Co., Ltd.; a política e os termos não nomeiam empresa nem país, por isso não há bandeira de sede.',
          'Base: consulta à App Store, site, política de privacidade, termos, preços, guia, registro de mudanças e versões do GitHub, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, não executou nem mediu o UltraJournal. As afirmações sobre privacidade, velocidade e qualidade são do próprio criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o UltraJournal',
        content: '**A IA local do UltraJournal não vem no download: ela exige dois downloads opcionais de modelos, e as versões para Android e Windows vêm direto do site do criador.**',
        items: [
          'O que a página inicial não destaca: segundo o [guia](https://ultrajournal.app/guide_en.html), os modelos são downloads opcionais de cerca de 553 MB (Qwen3.5-0.8B) e 228 MB (SenseVoice Small), iniciados nos Ajustes, enquanto a linha do topo diz «100% on-device AI».',
          'Limite conhecido: as entradas são ilimitadas na versão gratuita, mas mais fotos e gravações de voz por entrada, tags e modelos ilimitados, filtros avançados e várias telas ficam atrás da compra única Lifetime Pro, que, segundo a [página de preços](https://ultrajournal.app/pricing_en.html), a Apple vende para iPhone, iPad e Mac e a loja web do criador vende separadamente para Android e Windows.',
          'Cuidado: o app Android é um APK direto, sem página no Google Play, então o Android pede permissão para instalar de fontes desconhecidas; o site publica uma soma SHA-256 para comparar e, segundo a [política de privacidade](https://ultrajournal.app/privacy_en.html), a contagem de uso opcional dessa versão só é enviada se você aceitar.',
          'Código fechado: o [repositório no GitHub](https://github.com/mailes/ultrajournal) se descreve como vitrine pública e não indica licença, então as afirmações sobre processamento no dispositivo não podem ser conferidas no código.',
          'Alternativas: [Hillnote](/pt/power-local-llm/hillnote-review) para notas em Markdown, [Whisper Notes](/pt/power-local-llm/whisper-notes-review) para transcrição, [Notely Voice](/pt/power-local-llm/notely-voice-review) para notas de voz no iPhone e no Android.',
          'O que esta página acrescenta: tamanhos de download, origem por plataforma e fluxo de dados num só lugar, com cada afirmação atribuída.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o UltraJournal.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'O que é o UltraJournal?',
        content: [
          '**O UltraJournal é um app de diário com uma camada opcional de IA local, oferecido para iPhone, iPad, Mac, Android e Windows, sem conta.** Segundo o site, você escreve, dita ou grava entradas de voz e vídeo e as busca numa linha do tempo; se baixar os modelos, o app sugere títulos e humores, refina transcrições, redige resumos mensais ou anuais e transforma uma conversa curta em entrada de diário.',
          'O [site](https://ultrajournal.app/index_en.html) e a [página da App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) descrevem o mesmo app, cujo título na loja é «UltraJournal: Offline AI Diary»; nenhum outro produto com esse nome foi encontrado. A App Store indica como vendedor a Zibo Qixian Network Technology Co., Ltd., enquanto o site mostra só o nome do produto. O app está listado desde abril de 2025, e o registro de mudanças do criador descreve uma reescrita em SwiftUI em setembro de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O UltraJournal vem da App Store no iPhone, iPad e Mac, e como download direto do site do criador no Android e no Windows.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Mesma página, como compra universal segundo o criador',
          },
          {
            'Opção': 'Android',
            'Como obter': '[APK assinado, cerca de 77 MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) ou [versão no GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Arquivo de instalação (.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            'Opção': 'Política de privacidade e termos',
            'Como obter': '[Política de privacidade](https://ultrajournal.app/privacy_en.html) e [termos](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: 'Versão analisada: 3.2.0 segundo o site do criador e a versão Android publicada em 26 de dezembro de 2026 no GitHub, que é a atualização mais recente do criador no momento da verificação; a consulta à App Store ainda mostrava a 3.1.0, lançada em 22 de dezembro de 2026. A App Store indica cerca de 52 MB. O app básico é gratuito; Lifetime Pro e pacotes de figurinhas são compras únicas com preços na [página de preços](https://ultrajournal.app/pricing_en.html) do criador. A PromptQuorum não baixou nem executou nenhum dos arquivos.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes dão sistemas operacionais mínimos e tamanhos de modelo, mas nenhum mínimo de chip, memória ou espaço livre para a IA local.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS 17.6 ou superior',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 14.0 ou superior',
          },
          {
            Item: 'Android',
            'O que as fontes dizem': 'APK direto; permitir instalação de fontes desconhecidas; nenhuma versão mínima do Android encontrada',
          },
          {
            Item: 'Windows',
            'O que as fontes dizem': 'Windows 10 ou 11, x64',
          },
          {
            Item: 'Modelos de IA local',
            'O que as fontes dizem': 'Cerca de 553 MB (Qwen3.5-0.8B) e 228 MB (SenseVoice Small), baixados sob demanda',
          },
          {
            Item: 'Idiomas da interface',
            'O que as fontes dizem': 'Sete: inglês, chinês simplificado e tradicional, japonês, alemão, francês, espanhol',
          },
        ],
        note: 'Nenhum mínimo de chip, memória ou armazenamento é publicado para a IA local, então a velocidade no seu dispositivo é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem do site, do guia ou do texto da App Store do criador; nada foi testado.**',
        ],
        items: [
          '**Escrita e captura.** Texto formatado, fotos, humores, tags, locais, desenhos com Apple Pencil, gravações de voz com velocidade de reprodução variável e uma linha do tempo mensal com busca e filtros.',
          '**Diários de voz e vídeo.** Gravações de voz com transcrição no dispositivo e um diário em vídeo retrô de até cinco minutos, transcrito offline.',
          '**IA local.** Sugestões de título e humor, refino de transcrições, resumos mensais ou anuais e um rascunho de diário a partir de uma conversa, com Qwen3.5-0.8B via llama.cpp e SenseVoice Small para a fala.',
          '**Memórias.** «Neste dia», um mapa e um mural de mídias das entradas, tendências de humor e uma busca Ask Journal que o registro de mudanças da 2.9.0 chama de local e semântica.',
          '**Life Book.** As entradas viram um livro exportado em PDF ou EPUB, sem diários bloqueados nem cápsulas lacradas, segundo o criador.',
          '**Backup e sincronização.** Backup e restauração ZIP gratuitos, sincronização opcional com o iCloud no seu próprio banco CloudKit em dispositivos Apple, e transferência por Wi-Fi protegida por PIN ou pareamento de 6 dígitos entre dispositivos da sua rede.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o UltraJournal não exige conta, nunca coleta o conteúdo do seu diário, fotos ou gravações e não inclui SDKs de terceiros de anúncios ou análise; a política diz que resumir, refinar transcrições e converter fala em texto rodam no dispositivo sem enviar dados do diário a servidores externos.** A política e os termos foram atualizados pela última vez em dezembro de 2026.',
          'Dados ainda podem circular nos casos que as fontes listam: os downloads de modelos, a sincronização opcional com o iCloud no seu banco CloudKit privado, uma transferência Wi-Fi na rede local, a Apple ou o parceiro de pagamento Waffo nas compras e, só na versão Android direta e só se você aceitar, o tipo de evento e a versão do app ao abri-lo. O site também conta as requisições aos links de download do APK por versão. Segundo as notas da 3.1.0, a fala em alemão, francês e espanhol vai para o reconhecedor da Apple no dispositivo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. O app é de código fechado e a PromptQuorum não inspecionou seu tráfego de rede. A política não nomeia os servidores dos downloads de modelos.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que querem um diário privado em vários dispositivos Apple** e aceitam um app de código fechado cujos modelos de IA são um download opcional.',
          '**Usuários de Android à vontade para instalar um APK assinado** do site de um desenvolvedor em vez do Google Play.',
          '**Pessoas que ditam suas entradas** em inglês, chinês, japonês, alemão, francês ou espanhol e querem transcrição no dispositivo, segundo o criador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Afirmações sobre processamento no dispositivo.** O app é de código fechado e a PromptQuorum não observou seu tráfego de rede.',
          '**Qualidade e velocidade.** O criador não publica benchmark, o modelo de texto tem 0.8 bilhão de parâmetros e não há mínimo de chip nem de memória.',
          '**Versão e estado na loja.** O site indica a 3.2.0 em todas as plataformas enquanto a consulta à App Store mostrava a 3.1.0 na leitura, e a versão para Windows foi anunciada em 26 de dezembro de 2026.',
          '**Maturidade.** Seis versões em 22 dias é um ritmo rápido, e a política de privacidade não nomeia a empresa por trás do app.',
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
            App: '[Hillnote](/pt/power-local-llm/hillnote-review)',
            Plataformas: 'Mac, Windows, iPhone, Android',
            'Preço / licença': 'Freemium / proprietária',
            'Diferença principal': 'Notas em Markdown com opções de sincronização e modelos em nuvem opcionais',
          },
          {
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'Foco em transcrição no dispositivo, não em diário',
          },
          {
            App: '[Notely Voice](/pt/power-local-llm/notely-voice-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Freemium / versão Android de código aberto',
            'Diferença principal': 'Notas de voz com transcrição no dispositivo e recursos opcionais em nuvem',
          },
        ],
        note: 'Dados de concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o UltraJournal.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O UltraJournal é gratuito?',
            a: 'A App Store o lista como gratuito. Segundo a página de preços do criador, o diário básico, os modelos de IA local, a sincronização com o iCloud e os backups ZIP são gratuitos, e o Lifetime Pro e os pacotes de figurinhas são compras únicas opcionais sem assinatura. Verificado em 26 de dezembro de 2026.',
          },
          {
            q: 'O UltraJournal funciona offline?',
            a: 'Segundo o criador, sim, depois de baixar os modelos opcionais, que o guia estima em cerca de 553 MB e 228 MB. A PromptQuorum não o testou no modo avião.',
          },
          {
            q: 'O UltraJournal está no Google Play?',
            a: 'As páginas lidas só apontam um download direto do APK e um espelho no GitHub; a PromptQuorum não encontrou nelas nenhum link do Google Play.',
          },
          {
            q: 'Quem faz o UltraJournal?',
            a: 'A App Store indica a Zibo Qixian Network Technology Co., Ltd. como vendedora; a política de privacidade e os termos não nomeiam empresa, endereço nem país.',
          },
          {
            q: 'Qual é a versão mais recente do UltraJournal?',
            a: 'A 3.2.0 segundo o [registro de mudanças](https://ultrajournal.app/changelog_en.html) e a [versão Android no GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) de 26 de dezembro de 2026; a [consulta à App Store](https://itunes.apple.com/lookup?id=6743664478) ainda mostrava a 3.1.0. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O UltraJournal é um diário sem conta e de evolução rápida que, segundo o criador, guarda as entradas no dispositivo e acrescenta IA local por meio de dois downloads opcionais de modelos, com versões para Android e Windows oferecidas direto no site. Em contrapartida, é de código fechado, as versões da App Store e do site não batiam na leitura, não há mínimo publicado de chip ou memória, a política não nomeia a empresa e nenhuma afirmação sobre privacidade ou velocidade foi testada aqui. Experimente primeiro com entradas não sensíveis e compare a soma SHA-256 antes de instalar o APK do Android.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do UltraJournal](https://ultrajournal.app/index_en.html) — recursos, plataformas e downloads, verificados em 26 de dezembro de 2026.',
          '[Página da App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — descrição e plataformas.',
          '[Consulta à App Store](https://itunes.apple.com/lookup?id=6743664478) — versão 3.1.0 e data de lançamento de 22 de dezembro de 2026.',
          '[Guia](https://ultrajournal.app/guide_en.html) — nomes e tamanhos de download dos modelos.',
          '[Política de privacidade](https://ultrajournal.app/privacy_en.html) — atualizada pela última vez em dezembro de 2026.',
          '[Termos de serviço](https://ultrajournal.app/terms_en.html) — licença, parceiro de pagamento e aviso sobre saídas da IA.',
          '[Preços](https://ultrajournal.app/pricing_en.html) — versão gratuita, Lifetime Pro e caminhos de compra por plataforma.',
          '[Registro de mudanças](https://ultrajournal.app/changelog_en.html) — versões da 2.7.0 à 3.2.0.',
          '[Versões no GitHub](https://github.com/mailes/ultrajournal/releases) — datas das versões Android e o repositório vitrine.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Hillnote](/pt/power-local-llm/hillnote-review) — notas Markdown locais com IA no dispositivo.',
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app de transcrição no dispositivo para iPhone e Mac.',
          '[Análise do Notely Voice](/pt/power-local-llm/notely-voice-review) — notas de voz com transcrição no dispositivo para iPhone e Android.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة UltraJournal: الذكاء الاصطناعي المحلي فيه تنزيل اختياري للنماذج',
    seoTitle: 'UltraJournal: الذكاء الاصطناعي المحلي بتنزيلات اختيارية',
    intro: 'UltraJournal تطبيق يوميات لأجهزة iPhone وiPad وMac وAndroid، وعلى Windows أيضًا بحسب موقعه، ينفّذ ذكاءه الاصطناعي على الجهاز بحسب مطوّره، دون حساب ودون اشتراك. تعتمد هذه المراجعة على استعلام App Store وموقع المطوّر وسياسة الخصوصية والشروط وصفحة الأسعار والدليل وسجل التغييرات وقائمة إصدارات GitHub، وقد قُرئت جميعها في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'UltraJournal تطبيق يوميات لأجهزة iPhone وMac وAndroid وWindows، ينزّل نماذج الذكاء الاصطناعي المحلي عند الطلب بحجم نحو 0.8 GB. المنصات والخصوصية.',
    twitterDescription: 'UltraJournal تطبيق يوميات لأجهزة iPhone وMac وAndroid وWindows، ينزّل نماذج الذكاء الاصطناعي المحلي عند الطلب بحجم نحو 0.8 GB. المنصات والخصوصية.',
    audience: 'من يريد معرفة ما يحتاجه UltraJournal لتشغيل ذكائه الاصطناعي المحلي، ومن أين يأتي إصدار كل منصة، وما الذي يبقى على الجهاز بحسب سياسة الخصوصية، وما الادعاءات التي تركتها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة UltraJournal',
    targetKeywords: [
      'ultrajournal',
      'مراجعة ultrajournal',
      'تطبيق ultrajournal',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      'تطبيق يوميات بذكاء اصطناعي محلي',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal (الإصدار 3.2.0 بحسب المطوّر، صدر في 26 ديسمبر 2026) تطبيق يوميات مجاني لا يعمل ذكاؤه الاصطناعي المحلي إلا بعد تنزيل نموذجين اختياريين بحجم نحو 0.8 GB مجتمعين.** كل ما يرد أدناه عن المعالجة على الجهاز والخصوصية هو من كلام المطوّر نفسه؛ ولم تختبر PromptQuorum التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل الذكاء الاصطناعي المحلي في UltraJournal دون اتصال منذ البداية؟',
        answer: 'لا. بحسب دليل المطوّر، نموذجا الذكاء الاصطناعي المحلي، بحجم نحو 553 MB و228 MB، تنزيلان اختياريان تبدأهما من الإعدادات. بعد ذلك يقول المطوّر إن الذكاء الاصطناعي يعمل على الجهاز حتى في وضع الطيران، ولا يحتاج التطبيق إلى حساب.',
        bullets: [
          'صفحة واحدة في App Store تغطي iPhone وiPad وMac؛ أما Android فهو ملف APK موقّع من موقع المطوّر وGitHub، ويُذكر مثبّت لـ Windows.',
          'اليوميات الأساسية واليوميات الصوتية والنسخ الاحتياطية ZIP مجانية، وLifetime Pro شراء لمرة واحدة بلا اشتراك، بحسب المطوّر.',
          'بحسب سياسة الخصوصية، لا يجمع المطوّر محتوى اليوميات ولا يستخدم أي حزم SDK من جهات خارجية للتحليلات أو الإعلانات.',
          'الكلام بالألمانية والفرنسية والإسبانية يستخدم محرك التعرف على الكلام من Apple على الجهاز؛ أما الإنجليزية والصينية واليابانية فتستخدم نموذج SenseVoice المنزَّل.',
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
        label: 'قبل تثبيت UltraJournal',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو UltraJournal؟',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal تطبيق يوميات يحتفظ بالمدخلات على الجهاز ويضيف، بحسب مطوّره، ذكاءً اصطناعيًا محليًا اختياريًا للعناوين واقتراحات المزاج وتنقيح النصوص المفرّغة والمراجعات وتحويل الكلام إلى نص.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب أو تتحدث أو تسجّل فيديو قصيرًا؛ وإذا نزّلت النماذج فإن التطبيق يفرّغ الكلام ويصوغ العناوين أو المراجعات على جهازك بدل خادم، بحسب المطوّر.',
          },
        ],
        items: [
          'الصيانة: تُظهر قائمة إصدارات GitHub ستة إصدارات من 4 إلى 26 ديسمبر 2026 (من 2.7.0 إلى 3.2.0)، وإصدار App Store رقم 3.1.0 مؤرخ في 22 ديسمبر 2026، وظهر التطبيق أول مرة في 15 أبريل 2025؛ ولا ينطبق تحذير توقف المشروع.',
          'المنصات: iPhone وiPad (iOS 17.6 أو أحدث)، وMac (macOS 14 أو أحدث)، وملف APK لنظام Android، ومثبّت لنظام Windows 10 أو 11، بحسب المطوّر.',
          'الذكاء الاصطناعي المحلي: Qwen3.5-0.8B للنصوص وSenseVoice Small للكلام، يُنزَّلان عند الطلب من مرايا لا يسمّي الموقع مضيفيها.',
          'المطوّر: البائع في App Store هو Zibo Qixian Network Technology Co., Ltd.؛ ولا تذكر سياسة الخصوصية والشروط اسم شركة أو بلدًا، لذا لا يظهر علم للمقر.',
          'الأساس: استعلام App Store والموقع وسياسة الخصوصية والشروط والأسعار والدليل وسجل التغييرات وإصدارات GitHub، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق UltraJournal ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الخصوصية والسرعة والجودة هو من كلام المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت UltraJournal',
        content: '**الذكاء الاصطناعي المحلي في UltraJournal ليس ضمن التنزيل: فهو يحتاج إلى تنزيلين اختياريين للنماذج، وإصدارا Android وWindows يأتيان مباشرة من موقع المطوّر.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: بحسب [الدليل](https://ultrajournal.app/guide_en.html) فإن النموذجين تنزيلان اختياريان بحجم نحو 553 MB (Qwen3.5-0.8B) ونحو 228 MB (SenseVoice Small) وتبدأهما من الإعدادات، بينما يذكر السطر العلوي للموقع «100% on-device AI».',
          'حد معروف: عدد المدخلات غير محدود في النسخة المجانية، لكن المزيد من الصور والتسجيلات الصوتية لكل مدخل، والوسوم والقوالب غير المحدودة، والمرشحات المتقدمة وعدة شاشات تقع خلف شراء Lifetime Pro لمرة واحدة، وبحسب [صفحة الأسعار](https://ultrajournal.app/pricing_en.html) تبيعه Apple لأجهزة iPhone وiPad وMac، ويبيعه متجر المطوّر على الويب بشكل منفصل لنظامي Android وWindows.',
          'تنبيه: تطبيق Android ملف APK مباشر وليس صفحة في Google Play، لذا يطلب Android السماح بالتثبيت من مصادر غير معروفة؛ وينشر الموقع قيمة SHA-256 للمقارنة، وبحسب [سياسة الخصوصية](https://ultrajournal.app/privacy_en.html) لا يُرسل عدّاد الاستخدام الاختياري في هذا الإصدار إلا إذا وافقت.',
          'مغلق المصدر: يصف [مستودع GitHub](https://github.com/mailes/ultrajournal) نفسه بأنه واجهة عرض عامة ولا يذكر ترخيصًا، لذا لا يمكن التحقق من ادعاءات المعالجة على الجهاز في الشيفرة.',
          'البدائل: [Hillnote](/ar/power-local-llm/hillnote-review) لملاحظات Markdown، و[Whisper Notes](/ar/power-local-llm/whisper-notes-review) للتفريغ النصي، و[Notely Voice](/ar/power-local-llm/notely-voice-review) للملاحظات الصوتية على iPhone وAndroid.',
          'ما تضيفه هذه الصفحة: أحجام التنزيل ومصدر كل منصة ومسار البيانات في مكان واحد، مع نسبة كل عبارة إلى مصدرها.',
        ],
        note: 'قُرئت المصادر في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق UltraJournal ولم تختبره.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'ما هو UltraJournal؟',
        content: [
          '**UltraJournal تطبيق يوميات بطبقة اختيارية من الذكاء الاصطناعي المحلي، متاح لأجهزة iPhone وiPad وMac وAndroid وWindows دون حساب.** بحسب الموقع، تكتب مدخلاتك أو تمليها أو تسجّلها صوتًا وفيديو وتبحث فيها على خط زمني؛ وإذا نزّلت النماذج يقترح التطبيق عناوين ومزاجًا وينقّح النصوص المفرّغة ويصوغ مراجعات شهرية أو سنوية ويحوّل محادثة قصيرة إلى مدخل يوميات.',
          'يصف [الموقع](https://ultrajournal.app/index_en.html) و[صفحة App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) التطبيق نفسه، واسمه في المتجر «UltraJournal: Offline AI Diary»؛ ولم نجد منتجًا آخر بهذا الاسم. يذكر App Store أن البائع هو Zibo Qixian Network Technology Co., Ltd.، بينما يكتفي الموقع باسم المنتج. التطبيق مدرج منذ أبريل 2025، ويصف سجل تغييرات المطوّر إعادة كتابة بلغة SwiftUI في سبتمبر 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يأتي UltraJournal من App Store على iPhone وiPad وMac، وكتنزيل مباشر من موقع المطوّر على Android وWindows.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيفية الحصول عليه': '[صفحة App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            'الخيار': 'Mac',
            'كيفية الحصول عليه': 'الصفحة نفسها، كشراء شامل بحسب المطوّر',
          },
          {
            'الخيار': 'Android',
            'كيفية الحصول عليه': '[ملف APK موقّع بحجم نحو 77 MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) أو [إصدار GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            'الخيار': 'Windows',
            'كيفية الحصول عليه': '[ملف التثبيت (.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            'الخيار': 'سياسة الخصوصية والشروط',
            'كيفية الحصول عليه': '[سياسة الخصوصية](https://ultrajournal.app/privacy_en.html) و[الشروط](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: 'الإصدار المُراجَع: 3.2.0 بحسب موقع المطوّر وإصدار Android الذي نُشر في 26 ديسمبر 2026 على GitHub، وهو آخر تحديث للمطوّر وقت الفحص؛ أما استعلام App Store فكان ما يزال يُظهر 3.1.0 الصادر في 22 ديسمبر 2026. يذكر App Store نحو 52 MB. التطبيق الأساسي مجاني، وLifetime Pro وحزم الملصقات مشتريات لمرة واحدة تُذكر أسعارها في [صفحة الأسعار](https://ultrajournal.app/pricing_en.html) لدى المطوّر. لم تنزّل PromptQuorum أيًّا من الملفات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر المصادر حدودًا دنيا لأنظمة التشغيل وأحجام النماذج، لكنها لا تذكر حدًّا أدنى للمعالج أو الذاكرة أو المساحة الحرة للذكاء الاصطناعي المحلي.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS 17.6 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 أو أحدث',
          },
          {
            'البند': 'Android',
            'ما تقوله المصادر': 'ملف APK مباشر؛ السماح بالتثبيت من مصادر غير معروفة؛ لم نجد حدًّا أدنى لإصدار Android',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10 أو 11، بنية x64',
          },
          {
            'البند': 'نماذج الذكاء الاصطناعي المحلي',
            'ما تقوله المصادر': 'نحو 553 MB (Qwen3.5-0.8B) ونحو 228 MB (SenseVoice Small)، تُنزَّل عند الطلب',
          },
          {
            'البند': 'لغات الواجهة',
            'ما تقوله المصادر': 'سبع: الإنجليزية والصينية المبسطة والتقليدية واليابانية والألمانية والفرنسية والإسبانية',
          },
        ],
        note: 'لا يُنشر أي حد أدنى للمعالج أو الذاكرة أو التخزين للذكاء الاصطناعي المحلي، لذا فإن السرعة على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من موقع المطوّر أو دليله أو نص App Store؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**الكتابة والتسجيل.** نص منسّق وصور ومزاج ووسوم وأماكن ورسومات بقلم Apple Pencil ومقاطع صوتية بسرعة تشغيل متغيرة وخط زمني شهري مع بحث ومرشحات.',
          '**يوميات الصوت والفيديو.** مقاطع صوتية تُفرَّغ على الجهاز، ويوميات فيديو بطابع قديم حتى خمس دقائق تُفرَّغ دون اتصال.',
          '**الذكاء الاصطناعي المحلي.** اقتراح عناوين ومزاج، وتنقيح النصوص المفرّغة، ومراجعات شهرية أو سنوية، ومسودة يوميات من محادثة دون اتصال، باستخدام Qwen3.5-0.8B عبر llama.cpp وSenseVoice Small للكلام.',
          '**الذكريات.** «في مثل هذا اليوم»، وخريطة وجدار وسائط للمدخلات، واتجاهات المزاج، وبحث Ask Journal الذي يصفه سجل تغييرات 2.9.0 بأنه محلي ودلالي.',
          '**Life Book.** تُجمَّع المدخلات في كتاب يُصدَّر بصيغة PDF أو EPUB، مع استبعاد اليوميات المقفلة والكبسولات المختومة بحسب المطوّر.',
          '**النسخ الاحتياطي والمزامنة.** نسخ احتياطي واستعادة ZIP مجانيان، ومزامنة iCloud اختيارية إلى قاعدة CloudKit الخاصة بك على أجهزة Apple، ونقل عبر Wi-Fi محمي برقم PIN أو اقتران من 6 أرقام بين الأجهزة على شبكتك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، لا يحتاج UltraJournal إلى حساب، ولا يجمع محتوى يومياتك أو صورك أو تسجيلاتك، ولا يتضمن حزم SDK من جهات خارجية للإعلانات أو التحليلات؛ وتقول السياسة إن التلخيص وتنقيح النصوص وتحويل الكلام إلى نص تعمل على الجهاز دون إرسال بيانات اليوميات إلى خوادم خارجية.** آخر تحديث للسياسة والشروط كان في ديسمبر 2026.',
          'ومع ذلك قد تنتقل البيانات في الحالات التي تذكرها المصادر: تنزيلات النماذج، ومزامنة iCloud الاختيارية إلى قاعدة CloudKit الخاصة بك، والنقل عبر Wi-Fi على شبكتك المحلية، وApple أو شريك الدفع Waffo عند الشراء، وفي إصدار Android المباشر فقط وبموافقتك فقط نوع الحدث وإصدار التطبيق عند فتحه. ويحصي الموقع أيضًا الطلبات إلى روابط تنزيل APK بحسب الإصدار. وبحسب ملاحظات الإصدار 3.1.0 يُحال الكلام بالألمانية والفرنسية والإسبانية إلى محرك التعرف على الكلام من Apple على الجهاز.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. التطبيق مغلق المصدر ولم تفحص PromptQuorum حركة الشبكة فيه. ولا تسمّي السياسة مضيفي تنزيلات النماذج.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد يوميات خاصة عبر عدة أجهزة Apple** ويقبل تطبيقًا مغلق المصدر نماذج الذكاء الاصطناعي فيه تنزيل اختياري.',
          '**مستخدمو Android المرتاحون لتثبيت ملف APK موقّع** من موقع مطوّر بدل Google Play.',
          '**من يملي مدخلاته** بالإنجليزية أو الصينية أو اليابانية أو الألمانية أو الفرنسية أو الإسبانية ويريد التفريغ على الجهاز بحسب المطوّر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**ادعاءات المعالجة على الجهاز.** التطبيق مغلق المصدر ولم تراقب PromptQuorum حركة الشبكة فيه.',
          '**الجودة والسرعة.** لا ينشر المطوّر أي اختبار أداء، ونموذج النص بحجم 0.8 مليار معامل، ولا يُذكر حد أدنى للمعالج أو الذاكرة.',
          '**الإصدار وحالة المتجر.** يذكر الموقع الإصدار 3.2.0 على كل المنصات بينما أظهر استعلام App Store الإصدار 3.1.0 وقت القراءة، وأُعلن إصدار Windows في 26 ديسمبر 2026.',
          '**النضج.** ستة إصدارات في 22 يومًا وتيرة سريعة، ولا تذكر سياسة الخصوصية الشركة التي تقف وراء التطبيق.',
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
            'التطبيق': '[Hillnote](/ar/power-local-llm/hillnote-review)',
            'المنصات': 'Mac وWindows وiPhone وAndroid',
            'السعر / الترخيص': 'مجاني بمزايا مدفوعة / مملوك',
            'الفرق الرئيسي': 'ملاحظات Markdown مع خيارات مزامنة ونماذج سحابية اختيارية',
          },
          {
            'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تركيز على التفريغ على الجهاز لا على اليوميات',
          },
          {
            'التطبيق': '[Notely Voice](/ar/power-local-llm/notely-voice-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني بمزايا مدفوعة / نسخة Android مفتوحة المصدر',
            'الفرق الرئيسي': 'ملاحظات صوتية مع تفريغ على الجهاز وميزات سحابية اختيارية',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل UltraJournal.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل UltraJournal مجاني؟',
            a: 'يعرضه App Store مجانيًا. وبحسب صفحة أسعار المطوّر، اليوميات الأساسية ونماذج الذكاء الاصطناعي المحلي ومزامنة iCloud والنسخ الاحتياطية ZIP مجانية، وLifetime Pro وحزم الملصقات مشتريات اختيارية لمرة واحدة دون اشتراك. روجع في 26 ديسمبر 2026.',
          },
          {
            q: 'هل يعمل UltraJournal دون اتصال؟',
            a: 'بحسب المطوّر نعم، بعد تنزيل النماذج الاختيارية التي يقدّر الدليل حجمها بنحو 553 MB و228 MB. لم تختبره PromptQuorum في وضع الطيران.',
          },
          {
            q: 'هل UltraJournal موجود في Google Play؟',
            a: 'تربط الصفحات المقروءة فقط بتنزيل APK مباشر ومرآة على GitHub، ولم تجد PromptQuorum فيها رابطًا إلى Google Play.',
          },
          {
            q: 'من يصنع UltraJournal؟',
            a: 'يذكر App Store أن البائع هو Zibo Qixian Network Technology Co., Ltd.؛ ولا تذكر سياسة الخصوصية والشروط اسم شركة أو عنوانًا أو بلدًا.',
          },
          {
            q: 'ما أحدث إصدار من UltraJournal؟',
            a: 'الإصدار 3.2.0 بحسب [سجل التغييرات](https://ultrajournal.app/changelog_en.html) و[إصدار Android على GitHub](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) بتاريخ 26 ديسمبر 2026؛ أما [استعلام App Store](https://itunes.apple.com/lookup?id=6743664478) فما زال يُظهر 3.1.0. روجع في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'UltraJournal تطبيق يوميات سريع التطور ولا يحتاج إلى حساب، يحتفظ بحسب مطوّره بالمدخلات على الجهاز ويضيف ذكاءً اصطناعيًا محليًا عبر تنزيلين اختياريين للنماذج، مع إصدارين لـ Android وWindows يُقدَّمان مباشرة من موقعه. في المقابل هو مغلق المصدر، ولم تتطابق إصدارات App Store والموقع وقت القراءة، ولا يُنشر حد أدنى للمعالج أو الذاكرة، ولا تسمّي السياسة الشركة، ولم يُختبر هنا أي من ادعاءاته عن الخصوصية أو السرعة. جرّبه أولًا بمدخلات غير حساسة، وقارن قيمة SHA-256 قبل تثبيت ملف APK على Android.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع UltraJournal](https://ultrajournal.app/index_en.html) — الميزات والمنصات والتنزيلات، روجع في 26 ديسمبر 2026.',
          '[صفحة App Store](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — الوصف والمنصات.',
          '[استعلام App Store](https://itunes.apple.com/lookup?id=6743664478) — الإصدار 3.1.0 وتاريخ الصدور 22 ديسمبر 2026.',
          '[الدليل](https://ultrajournal.app/guide_en.html) — أسماء النماذج وأحجام تنزيلها.',
          '[سياسة الخصوصية](https://ultrajournal.app/privacy_en.html) — آخر تحديث في ديسمبر 2026.',
          '[شروط الخدمة](https://ultrajournal.app/terms_en.html) — الترخيص وشريك الدفع وتنبيه مخرجات الذكاء الاصطناعي.',
          '[الأسعار](https://ultrajournal.app/pricing_en.html) — النسخة المجانية وLifetime Pro ومسارات الشراء لكل منصة.',
          '[سجل التغييرات](https://ultrajournal.app/changelog_en.html) — الإصدارات من 2.7.0 إلى 3.2.0.',
          '[إصدارات GitHub](https://github.com/mailes/ultrajournal/releases) — تواريخ إصدارات Android ومستودع العرض.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Hillnote](/ar/power-local-llm/hillnote-review) — ملاحظات Markdown محلية أولًا مع ذكاء اصطناعي على الجهاز.',
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق تفريغ نصي على الجهاز لأجهزة iPhone وMac.',
          '[مراجعة Notely Voice](/ar/power-local-llm/notely-voice-review) — ملاحظات صوتية بتفريغ على الجهاز لأجهزة iPhone وAndroid.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'UltraJournal评测：本地 AI 需要另行下载可选模型',
    seoTitle: 'UltraJournal：本地 AI 需下载可选模型',
    intro: 'UltraJournal 是一款日记应用，支持 iPhone、iPad、Mac、Android，据其网站还提供 Windows 版；据开发者称，它在设备上运行 AI，无需账号，也没有订阅。本评测基于 2026 年 12 月 26 日读取的 App Store 查询结果、开发者网站、隐私政策、服务条款、定价页、指南、更新日志以及 GitHub 发布列表；PromptQuorum 未安装或运行过该应用。',
    metaDescription: 'UltraJournal 是支持 iPhone、Mac、Android 和 Windows 的日记应用，本地 AI 模型需按需下载，合计约 0.8 GB。平台与隐私一览。',
    twitterDescription: 'UltraJournal 是支持 iPhone、Mac、Android 和 Windows 的日记应用，本地 AI 模型需按需下载，合计约 0.8 GB。平台与隐私一览。',
    audience: '想了解 UltraJournal 的本地 AI 需要什么、各平台版本从哪里获取、隐私政策中哪些数据留在设备上，以及哪些说法来源尚未证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'UltraJournal 评测',
    targetKeywords: [
      'ultrajournal',
      'ultrajournal 评测',
      'ultrajournal 应用',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      '本地 AI 日记应用',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal（据开发者称版本 3.2.0，2026 年 12 月 26 日发布）是一款免费日记应用，其本地 AI 需先下载两个合计约 0.8 GB 的可选模型才能使用。** 下文所有关于设备端处理和隐私的说法均出自开发者本人；PromptQuorum 未测试该应用。',
    quickAnswerTop: {
      zh: {
        question: 'UltraJournal 的本地 AI 装好就能离线使用吗？',
        answer: '不能。据开发者指南，两个本地 AI 模型（约 553 MB 和 228 MB）是可选下载，需在设置中启动。之后，开发者称 AI 在设备上运行，飞行模式下也可用，应用无需账号。',
        bullets: [
          'App Store 的同一个页面覆盖 iPhone、iPad 和 Mac；Android 是开发者网站和 GitHub 提供的已签名 APK，另列有 Windows 安装程序。',
          '据开发者称，基础日记、语音日记和 ZIP 备份免费，Lifetime Pro 为一次性买断、无订阅。',
          '据隐私政策，开发者不收集日记内容，也不使用第三方分析或广告 SDK。',
          '德语、法语和西班牙语的语音使用 Apple 的设备端识别；英语、中文和日语使用下载的 SenseVoice 模型。',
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
        label: '安装 UltraJournal 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'UltraJournal 是什么？',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal 是一款把条目保存在设备上的日记应用，据开发者称，它另加可选的本地 AI，用于生成标题、情绪建议、整理转写、回顾总结和语音转文字。',
          },
          {
            type: 'plain-terms',
            text: '你可以写字、说话或录一段短视频；下载模型后，据开发者称，应用会在你的设备而非服务器上转写语音，并草拟标题或回顾。',
          },
        ],
        items: [
          '维护情况：GitHub 发布列表显示 2026 年 12 月 4 日至 26 日共发布六次（2.7.0 至 3.2.0），App Store 的 3.1.0 日期为 2026 年 12 月 22 日，应用首次上架于 2025 年 4 月 15 日；不适用停更警告。',
          '平台：iPhone 和 iPad（iOS 17.6 或更高）、Mac（macOS 14 或更高）、Android APK 以及 Windows 10 或 11 安装程序，均据开发者称。',
          '本地 AI：文本用 Qwen3.5-0.8B，语音用 SenseVoice Small，按需下载，网站未说明下载镜像的主机。',
          '开发者：App Store 上的卖家是 Zibo Qixian Network Technology Co., Ltd.；隐私政策和条款均未写明公司或国家，因此不显示总部国旗。',
          '依据：App Store 查询、网站、隐私政策、条款、定价、指南、更新日志和 GitHub 发布，2026 年 12 月 26 日读取，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量过 UltraJournal。下文关于隐私、速度和质量的说法均出自开发者本人。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 UltraJournal 之前',
        content: '**UltraJournal 的本地 AI 不在安装包里：它需要下载两个可选模型，而 Android 和 Windows 版本直接来自开发者网站。**',
        items: [
          '首页没有突出的一点：据[指南](https://ultrajournal.app/guide_en.html)，模型是约 553 MB（Qwen3.5-0.8B）和约 228 MB（SenseVoice Small）的可选下载，需在设置中启动，而网站顶部一行写的是“100% on-device AI”。',
          '已知限制：免费版条目数量不限，但每条更多的照片和语音、不限数量的标签与模板、高级筛选和若干视图都属于一次性买断的 Lifetime Pro；据[定价页](https://ultrajournal.app/pricing_en.html)，iPhone、iPad 和 Mac 由 Apple 销售，Android 和 Windows 由开发者网店另行销售。',
          '注意：Android 应用是直接分发的 APK，没有 Google Play 页面，因此 Android 会要求允许安装未知来源的应用；网站公布了 SHA-256 校验值可供比对，据[隐私政策](https://ultrajournal.app/privacy_en.html)，该版本可选的使用次数统计仅在你选择开启时才发送。',
          '闭源：[GitHub 仓库](https://github.com/mailes/ultrajournal)自称公开展示库，未列出许可证，因此设备端处理的说法无法通过代码核实。',
          '替代方案：Markdown 笔记用 [Hillnote](/zh/power-local-llm/hillnote-review)，转写用 [Whisper Notes](/zh/power-local-llm/whisper-notes-review)，iPhone 和 Android 上的语音笔记用 [Notely Voice](/zh/power-local-llm/notely-voice-review)。',
          '本页补充的内容：下载体积、各平台来源和数据流向集中在一处，每条说法都注明出处。',
        ],
        note: '2026 年 12 月 26 日读取；PromptQuorum 未安装或测试 UltraJournal。',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'UltraJournal 是什么？',
        content: [
          '**UltraJournal 是一款带可选本地 AI 层的日记应用，提供 iPhone、iPad、Mac、Android 和 Windows 版本，无需账号。** 据网站介绍，你可以用文字、语音或视频记录条目并在时间线上搜索；下载模型后，应用会建议标题和情绪、润色转写、草拟月度或年度回顾，并把一段简短对话变成日记条目。',
          '[网站](https://ultrajournal.app/index_en.html)与 [App Store 页面](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)描述的是同一款应用，商店名称为“UltraJournal: Offline AI Diary”；未发现同名的其他产品。App Store 将卖家列为 Zibo Qixian Network Technology Co., Ltd.，而网站只显示产品名。该应用自 2025 年 4 月起上架，开发者的更新日志提到 2026 年 9 月用 SwiftUI 重写。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**UltraJournal 在 iPhone、iPad 和 Mac 上来自 App Store，在 Android 和 Windows 上则从开发者网站直接下载。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 页面](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面，据开发者称为通用购买',
          },
          {
            '选项': 'Android',
            '获取方式': '[已签名 APK，约 77 MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk)或 [GitHub 发布页](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            '选项': 'Windows',
            '获取方式': '[安装文件（.exe）](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            '选项': '网站',
            '获取方式': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            '选项': '隐私政策与条款',
            '获取方式': '[隐私政策](https://ultrajournal.app/privacy_en.html)和[服务条款](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: '评测版本：3.2.0，依据开发者网站及其 2026 年 12 月 26 日在 GitHub 发布的 Android 版本，这是检查时开发者的最新更新；App Store 查询结果仍显示 2026 年 12 月 22 日发布的 3.1.0。App Store 标注约 52 MB。基础应用免费，Lifetime Pro 和贴纸包为一次性购买，价格见开发者的[定价页](https://ultrajournal.app/pricing_en.html)。PromptQuorum 未下载或运行任何文件。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源给出了操作系统最低要求和模型体积，但没有给出本地 AI 所需的芯片、内存或可用空间下限。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源所述': 'iOS 17.6 或更高',
          },
          {
            '项目': 'Mac',
            '来源所述': 'macOS 14.0 或更高',
          },
          {
            '项目': 'Android',
            '来源所述': '直接分发的 APK；需允许安装未知来源应用；未找到最低 Android 版本',
          },
          {
            '项目': 'Windows',
            '来源所述': 'Windows 10 或 11，x64',
          },
          {
            '项目': '本地 AI 模型',
            '来源所述': '约 553 MB（Qwen3.5-0.8B）和约 228 MB（SenseVoice Small），按需下载',
          },
          {
            '项目': '界面语言',
            '来源所述': '七种：英语、简体和繁体中文、日语、德语、法语、西班牙语',
          },
        ],
        note: '本地 AI 没有公布芯片、内存或存储下限，因此在你的设备上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自开发者的网站、指南或 App Store 文字，均未经测试。**',
        ],
        items: [
          '**书写与记录。** 富文本、照片、情绪、标签、地点、Apple Pencil 手绘、可调播放速度的语音片段，以及带搜索和筛选的月度时间线。',
          '**语音与视频日记。** 语音片段在设备上转写，另有最长五分钟、离线转写的复古视频日记。',
          '**本地 AI。** 标题与情绪建议、转写润色、月度或年度回顾以及离线对话生成日记草稿，文本用经 llama.cpp 运行的 Qwen3.5-0.8B，语音用 SenseVoice Small。',
          '**回忆。** “往年今日”、条目地图与媒体墙、情绪趋势，以及 2.9.0 更新日志称为本地语义搜索的 Ask Journal。',
          '**Life Book。** 把条目编成书并导出为 PDF 或 EPUB，据开发者称，已锁定的日记和封存的胶囊不会纳入。',
          '**备份与同步。** 免费的 ZIP 备份与恢复、Apple 设备上可选的 iCloud 同步（存入你自己的 CloudKit 数据库），以及同一网络内设备之间受 PIN 保护的 Wi-Fi 传输或 6 位配对。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，UltraJournal 无需账号，从不收集你的日记内容、照片或录音，也不含第三方广告或分析 SDK；政策称摘要、转写润色和语音转文字都在设备上运行，不会把日记数据发送到外部服务器。** 政策和条款最近一次更新于 2026 年 12 月。',
          '在来源所列的情形下，数据仍可能流动：模型下载、存入你私有 CloudKit 数据库的可选 iCloud 同步、本地网络内的 Wi-Fi 传输、购买时涉及的 Apple 或支付合作方 Waffo，以及仅在直接分发的 Android 版且你选择开启时，应用打开时发送的事件类型和应用版本。网站还会按版本统计 APK 下载链接的请求。据 3.1.0 发行说明，德语、法语和西班牙语的语音交给 Apple 的设备端识别。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。该应用为闭源，PromptQuorum 未检查其网络流量。政策未说明模型下载所用的主机。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想在多台 Apple 设备上使用私密日记的人**，并能接受 AI 模型为可选下载的闭源应用。',
          '**愿意从开发者网站而非 Google Play 安装已签名 APK 的 Android 用户。**',
          '**用英语、中文、日语、德语、法语或西班牙语口述条目的人**，且据开发者称希望在设备上转写。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**设备端处理的说法。** 应用闭源，PromptQuorum 未观察其网络流量。',
          '**质量与速度。** 开发者未公布基准测试，文本模型为 8 亿参数，也没有给出芯片或内存下限。',
          '**版本与商店状态。** 网站在所有平台标注 3.2.0，而读取时 App Store 查询显示 3.1.0，Windows 版于 2026 年 12 月 26 日才宣布。',
          '**成熟度。** 22 天内发布六个版本节奏很快，且隐私政策没有写明应用背后的公司。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Hillnote](/zh/power-local-llm/hillnote-review)',
            '平台': 'Mac、Windows、iPhone、Android',
            '价格 / 许可': '免费增值 / 专有',
            '主要区别': '带同步选项和可选云端模型的 Markdown 笔记',
          },
          {
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '付费 / 闭源',
            '主要区别': '侧重设备端转写，而不是日记',
          },
          {
            '应用': '[Notely Voice](/zh/power-local-llm/notely-voice-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可': '免费增值 / Android 版开源',
            '主要区别': '设备端转写加可选云端功能的语音笔记',
          },
        ],
        note: '竞品信息经常变化；请在各应用页面确认当前价格、许可和平台。以上均未与 UltraJournal 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'UltraJournal 免费吗？',
            a: 'App Store 标为免费。据开发者定价页，基础日记、本地 AI 模型、iCloud 同步和 ZIP 备份免费，Lifetime Pro 和贴纸包是可选的一次性购买，无订阅。2026 年 12 月 26 日核对。',
          },
          {
            q: 'UltraJournal 能离线使用吗？',
            a: '据开发者称，下载可选模型后可以，指南给出的体积约为 553 MB 和 228 MB。PromptQuorum 未在飞行模式下测试。',
          },
          {
            q: 'UltraJournal 在 Google Play 上吗？',
            a: '所读页面只链接了 APK 直接下载和 GitHub 镜像，PromptQuorum 在其中没有找到 Google Play 链接。',
          },
          {
            q: '谁开发了 UltraJournal？',
            a: 'App Store 将 Zibo Qixian Network Technology Co., Ltd. 列为卖家；隐私政策和条款未写明公司、地址或国家。',
          },
          {
            q: 'UltraJournal 的最新版本是多少？',
            a: '据[更新日志](https://ultrajournal.app/changelog_en.html)和 2026 年 12 月 26 日的 Android [GitHub 发布](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)为 3.2.0；[App Store 查询](https://itunes.apple.com/lookup?id=6743664478)仍显示 3.1.0。2026 年 12 月 26 日核对。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'UltraJournal 是一款无需账号、更新很快的日记应用，据开发者称，它把条目保存在设备上，并通过两个可选模型下载加入本地 AI，Android 和 Windows 版直接在其网站提供。不利之处在于：它是闭源的，读取时 App Store 与网站的版本不一致，没有公布芯片或内存下限，政策未写明公司，其隐私和速度说法也未经本次测试。请先用不敏感的条目试用，并在安装 Android APK 前比对 SHA-256 校验值。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[UltraJournal 网站](https://ultrajournal.app/index_en.html) — 功能、平台和下载，2026 年 12 月 26 日核对。',
          '[App Store 页面](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — 描述和平台。',
          '[App Store 查询](https://itunes.apple.com/lookup?id=6743664478) — 3.1.0 版本及 2026 年 12 月 22 日发布日期。',
          '[指南](https://ultrajournal.app/guide_en.html) — 模型名称和下载体积。',
          '[隐私政策](https://ultrajournal.app/privacy_en.html) — 最近更新于 2026 年 12 月。',
          '[服务条款](https://ultrajournal.app/terms_en.html) — 许可、支付合作方和 AI 输出提示。',
          '[定价](https://ultrajournal.app/pricing_en.html) — 免费版、Lifetime Pro 及各平台购买途径。',
          '[更新日志](https://ultrajournal.app/changelog_en.html) — 2.7.0 至 3.2.0 的发布记录。',
          '[GitHub 发布](https://github.com/mailes/ultrajournal/releases) — Android 版发布日期和展示仓库。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Hillnote 评测](/zh/power-local-llm/hillnote-review) — 带设备端 AI 的本地优先 Markdown 笔记。',
          '[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 面向 iPhone 和 Mac 的设备端转写应用。',
          '[Notely Voice 评测](/zh/power-local-llm/notely-voice-review) — 面向 iPhone 和 Android 的设备端转写语音笔记。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Productivity & Knowledge Tools',
    title: 'UltraJournal 리뷰: 로컬 AI는 선택 모델을 따로 내려받아야 함',
    seoTitle: 'UltraJournal: 로컬 AI는 선택 다운로드 필요',
    intro: 'UltraJournal은 iPhone, iPad, Mac, Android용 일기 앱이며 공식 웹사이트에 따르면 Windows 버전도 있습니다. 개발사에 따르면 AI를 기기에서 실행하고 계정과 구독이 필요 없습니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 조회 결과, 개발사의 웹사이트, 개인정보 처리방침, 이용약관, 가격 페이지, 가이드, 변경 내역과 GitHub 릴리스 목록을 바탕으로 합니다. PromptQuorum은 설치하거나 실행해 보지 않았습니다.',
    metaDescription: 'iPhone·Mac·Android·Windows용 일기 앱 UltraJournal은 로컬 AI 모델을 필요할 때 내려받습니다(합계 약 0.8GB). 지원 환경과 개인정보를 정리했습니다.',
    twitterDescription: 'iPhone·Mac·Android·Windows용 일기 앱 UltraJournal은 로컬 AI 모델을 필요할 때 내려받습니다(합계 약 0.8GB). 지원 환경과 개인정보를 정리했습니다.',
    audience: 'UltraJournal의 로컬 AI에 무엇이 필요한지, 플랫폼별 버전을 어디서 받는지, 개인정보 처리방침상 기기에 남는 정보가 무엇인지, 출처로 확인되지 않은 주장이 무엇인지 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'UltraJournal 리뷰',
    targetKeywords: [
      'ultrajournal',
      'ultrajournal 리뷰',
      'ultrajournal 앱',
      'ultrajournal offline ai diary',
      'ultrajournal.app',
      'ultrajournal android apk',
      'ultrajournal windows',
      '로컬 AI 일기 앱',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Android phone',
      'Windows PC',
    ],
    leadAnswerBlock: '**UltraJournal(개발사에 따르면 버전 3.2.0, 2026년 12월 26일 공개)은 무료 일기 앱이며, 로컬 AI는 합계 약 0.8GB의 선택 모델 두 개를 내려받은 뒤에야 작동합니다.** 기기 내 처리와 개인정보에 관한 아래 설명은 모두 개발사 자체의 주장이며, PromptQuorum은 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'UltraJournal의 로컬 AI는 처음부터 오프라인으로 작동합니까?',
        answer: '아니요. 개발사 가이드에 따르면 로컬 AI 모델 두 개(약 553MB와 약 228MB)는 설정에서 시작하는 선택 다운로드입니다. 그 이후에는 개발사에 따르면 AI가 비행기 모드에서도 기기에서 실행되며 앱에 계정이 필요 없습니다.',
        bullets: [
          'App Store 페이지 하나로 iPhone, iPad, Mac을 모두 지원합니다. Android는 개발사 사이트와 GitHub에서 받는 서명된 APK이고, Windows 설치 파일도 안내되어 있습니다.',
          '개발사에 따르면 기본 일기, 음성 일기, ZIP 백업은 무료이며 Lifetime Pro는 구독 없는 1회 구매입니다.',
          '개인정보 처리방침에 따르면 개발사는 일기 내용을 수집하지 않고 서드파티 분석·광고 SDK도 쓰지 않습니다.',
          '독일어, 프랑스어, 스페인어 음성은 Apple의 기기 내 음성 인식을 쓰고, 영어, 중국어, 일본어는 내려받은 SenseVoice 모델을 씁니다.',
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
        label: 'UltraJournal 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'UltraJournal이란?',
        anchor: 'what-is-ultrajournal',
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
            text: 'UltraJournal은 항목을 기기에 저장하는 일기 앱으로, 개발사에 따르면 제목, 기분 제안, 받아쓰기 정리, 회고, 음성 인식을 위한 선택형 로컬 AI를 더합니다.',
          },
          {
            type: 'plain-terms',
            text: '글을 쓰거나, 말하거나, 짧은 영상을 녹화합니다. 모델을 내려받으면 개발사에 따르면 서버가 아니라 기기에서 음성을 텍스트로 바꾸고 제목이나 회고를 초안으로 만듭니다.',
          },
        ],
        items: [
          '유지 관리: GitHub 릴리스 목록에는 2026년 12월 4일부터 26일까지 여섯 번의 공개(2.7.0부터 3.2.0)가 있고, App Store의 3.1.0은 2026년 12월 22일자이며, 앱은 2025년 4월 15일에 처음 등장했습니다. 업데이트 중단 경고는 해당하지 않습니다.',
          '지원 환경: iPhone과 iPad(iOS 17.6 이상), Mac(macOS 14 이상), Android APK, Windows 10 또는 11 설치 파일(모두 개발사에 따름).',
          '로컬 AI: 텍스트용 Qwen3.5-0.8B와 음성용 SenseVoice Small을 필요할 때 내려받으며, 사이트는 다운로드 미러 호스트를 밝히지 않습니다.',
          '개발사: App Store 판매자는 Zibo Qixian Network Technology Co., Ltd.이며, 개인정보 처리방침과 약관에는 회사나 국가가 적혀 있지 않아 본사 국가 깃발은 표시하지 않습니다.',
          '근거: App Store 조회, 웹사이트, 개인정보 처리방침, 약관, 가격, 가이드, 변경 내역, GitHub 릴리스를 2026년 12월 26일에 확인했으며 직접 사용해 보지는 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 UltraJournal을 설치, 실행, 측정하지 않았습니다. 개인정보, 속도, 품질에 관한 아래 설명은 개발사 자체의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'UltraJournal 설치 전에 확인할 점',
        content: '**UltraJournal의 로컬 AI는 설치 파일에 들어 있지 않습니다. 선택 모델 두 개를 따로 내려받아야 하고, Android와 Windows 버전은 개발사 사이트에서 직접 받습니다.**',
        items: [
          '첫 화면이 앞세우지 않는 점: [가이드](https://ultrajournal.app/guide_en.html)에 따르면 모델은 약 553MB(Qwen3.5-0.8B)와 약 228MB(SenseVoice Small)의 선택 다운로드이며 설정에서 시작합니다. 반면 사이트 맨 위에는 “100% on-device AI”라고 적혀 있습니다.',
          '알려진 제한: 무료 버전에서도 항목 수는 무제한이지만, 항목당 사진·음성 추가, 무제한 태그와 템플릿, 고급 필터, 일부 화면은 1회 구매 Lifetime Pro 뒤에 있습니다. [가격 페이지](https://ultrajournal.app/pricing_en.html)에 따르면 iPhone, iPad, Mac은 Apple이, Android와 Windows는 개발사의 웹 상점이 따로 판매합니다.',
          '주의: Android 앱은 Google Play가 아닌 직접 배포 APK이므로 알 수 없는 출처의 설치를 허용해야 합니다. 사이트는 비교용 SHA-256 체크섬을 게시하며, [개인정보 처리방침](https://ultrajournal.app/privacy_en.html)에 따르면 이 버전의 선택형 사용 횟수 전송은 사용자가 동의한 경우에만 이루어집니다.',
          '비공개 소스: [GitHub 저장소](https://github.com/mailes/ultrajournal)는 스스로를 공개 쇼케이스라고 설명하고 라이선스를 표시하지 않으므로, 기기 내 처리 주장은 코드로 확인할 수 없습니다.',
          '대안: Markdown 노트는 [Hillnote](/ko/power-local-llm/hillnote-review), 받아쓰기는 [Whisper Notes](/ko/power-local-llm/whisper-notes-review), iPhone과 Android의 음성 메모는 [Notely Voice](/ko/power-local-llm/notely-voice-review).',
          '이 페이지가 더하는 것: 다운로드 크기, 플랫폼별 입수처, 데이터 흐름을 한곳에 모으고 각 설명에 출처를 밝혔습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 UltraJournal을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-ultrajournal',
        title: 'UltraJournal이란?',
        content: [
          '**UltraJournal은 선택형 로컬 AI 기능을 갖춘 일기 앱으로, 계정 없이 iPhone, iPad, Mac, Android, Windows용으로 제공됩니다.** 웹사이트에 따르면 글, 음성, 영상으로 항목을 기록해 타임라인에서 검색할 수 있고, 모델을 내려받으면 제목과 기분 제안, 받아쓰기 다듬기, 월간·연간 회고 초안, 짧은 대화로 일기 작성을 해 줍니다.',
          '[웹사이트](https://ultrajournal.app/index_en.html)와 [App Store 페이지](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)는 같은 앱을 가리키며 스토어 이름은 “UltraJournal: Offline AI Diary”입니다. 같은 이름의 다른 제품은 찾지 못했습니다. App Store 판매자는 Zibo Qixian Network Technology Co., Ltd.이지만 웹사이트에는 제품 이름만 나옵니다. 앱은 2025년 4월부터 등록되어 있으며, 개발사의 변경 내역에는 2026년 9월에 SwiftUI로 다시 만들었다고 적혀 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**UltraJournal은 iPhone, iPad, Mac에서는 App Store에서, Android와 Windows에서는 개발사 사이트에서 직접 받습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store 페이지](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478)',
          },
          {
            '항목': 'Mac',
            '입수 방법': '같은 페이지(개발사에 따르면 유니버설 구매)',
          },
          {
            '항목': 'Android',
            '입수 방법': '[서명된 APK, 약 77MB](https://ultrajournal.app/downloads/UltraJournal-3.2.0-cn-release.apk) 또는 [GitHub 릴리스](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android)',
          },
          {
            '항목': 'Windows',
            '입수 방법': '[설치 파일(.exe)](https://ultrajournal.app/downloads/UltraJournal-3.2.0-windows-x64-setup.exe)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[ultrajournal.app](https://ultrajournal.app/index_en.html)',
          },
          {
            '항목': '개인정보 처리방침과 약관',
            '입수 방법': '[개인정보 처리방침](https://ultrajournal.app/privacy_en.html) 및 [이용약관](https://ultrajournal.app/terms_en.html)',
          },
        ],
        note: '검토한 버전: 3.2.0(개발사 사이트와 2026년 12월 26일 GitHub에 공개된 Android 릴리스 기준)으로, 확인 시점의 개발사 최신 업데이트입니다. App Store 조회에서는 2026년 12월 22일 공개된 3.1.0이 그대로 표시됐습니다. App Store 표시 크기는 약 52MB입니다. 기본 앱은 무료이고 Lifetime Pro와 스티커 팩은 1회 구매이며 가격은 개발사의 [가격 페이지](https://ultrajournal.app/pricing_en.html)에 있습니다. PromptQuorum은 어떤 파일도 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 운영체제 최소 사양과 모델 크기는 있지만, 로컬 AI에 필요한 칩, 메모리, 여유 공간의 최소치는 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '출처의 설명': 'iOS 17.6 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0 이상',
          },
          {
            '항목': 'Android',
            '출처의 설명': '직접 배포 APK. 알 수 없는 출처 설치 허용 필요. 최소 Android 버전은 찾지 못함',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'Windows 10 또는 11, x64',
          },
          {
            '항목': '로컬 AI 모델',
            '출처의 설명': '약 553MB(Qwen3.5-0.8B)와 약 228MB(SenseVoice Small), 필요할 때 내려받음',
          },
          {
            '항목': '화면 언어',
            '출처의 설명': '7개: 영어, 중국어 간체·번체, 일본어, 독일어, 프랑스어, 스페인어(한국어 화면은 없음; 사이트는 SenseVoice 음성 인식에 한국어가 포함된다고 안내)',
          },
        ],
        note: '로컬 AI의 칩, 메모리, 저장 공간 최소치는 공개되어 있지 않아 사용 중인 기기에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사의 웹사이트, 가이드, App Store 설명에서 나온 것이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**작성과 기록.** 서식 텍스트, 사진, 기분, 태그, 장소, Apple Pencil 스케치, 재생 속도 조절이 되는 음성 클립, 검색과 필터가 있는 월간 타임라인.',
          '**음성·영상 일기.** 기기에서 받아쓰는 음성 클립과, 최대 5분이며 오프라인으로 받아쓰는 레트로 영상 일기.',
          '**로컬 AI.** 제목과 기분 제안, 받아쓰기 다듬기, 월간·연간 회고, 오프라인 대화에서 일기 초안 작성. llama.cpp로 실행하는 Qwen3.5-0.8B와 음성용 SenseVoice Small을 사용합니다.',
          '**추억.** “오늘의 기억”, 항목 지도와 미디어 월, 기분 추세, 그리고 2.9.0 변경 내역이 로컬 의미 검색이라고 설명하는 Ask Journal 검색.',
          '**Life Book.** 항목을 책으로 엮어 PDF 또는 EPUB로 내보냅니다. 개발사에 따르면 잠근 일기와 봉인된 캡슐은 제외됩니다.',
          '**백업과 동기화.** 무료 ZIP 백업과 복원, Apple 기기에서 본인의 CloudKit 데이터베이스로 하는 선택형 iCloud 동기화, 같은 네트워크 안의 PIN 보호 Wi-Fi 전송 또는 6자리 페어링.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 UltraJournal은 계정이 필요 없고 일기 내용, 사진, 녹음을 수집하지 않으며 서드파티 광고·분석 SDK도 없습니다. 방침은 요약, 받아쓰기 다듬기, 음성 인식이 기기에서 실행되고 일기 데이터가 외부 서버로 가지 않는다고 설명합니다.** 방침과 약관은 2026년 12월에 마지막으로 갱신됐습니다.',
          '출처가 열거한 경우에는 데이터가 오갈 수 있습니다. 모델 다운로드, 본인의 비공개 CloudKit 데이터베이스로 하는 선택형 iCloud 동기화, 로컬 네트워크의 Wi-Fi 전송, 구매 시의 Apple 또는 결제 파트너 Waffo, 그리고 직접 배포 Android 버전에서 사용자가 동의한 경우에만 앱을 열 때 보내는 이벤트 종류와 앱 버전입니다. 사이트는 APK 다운로드 링크 요청도 버전별로 집계합니다. 3.1.0 릴리스 노트에 따르면 독일어, 프랑스어, 스페인어 음성은 Apple의 기기 내 음성 인식으로 처리됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. 앱은 비공개 소스이고 PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. 방침은 모델 다운로드 서버를 밝히지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**여러 Apple 기기에서 비공개 일기를 쓰고 싶은 분**으로, AI 모델이 선택 다운로드인 비공개 소스 앱을 받아들일 수 있는 분.',
          '**Google Play 대신 개발사 사이트의 서명된 APK를 설치해도 괜찮은 Android 사용자.**',
          '**영어, 중국어, 일본어, 독일어, 프랑스어, 스페인어로 말해서 기록하는 분**으로, 개발사에 따르면 기기 내 받아쓰기를 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**기기 내 처리 주장.** 앱은 비공개 소스이며 PromptQuorum은 네트워크 트래픽을 보지 않았습니다.',
          '**품질과 속도.** 개발사는 벤치마크를 공개하지 않았고, 텍스트 모델은 파라미터 8억 개이며, 칩이나 메모리 최소치도 제시되지 않았습니다.',
          '**버전과 스토어 상태.** 사이트는 모든 플랫폼에서 3.2.0이라고 하지만 확인 시점의 App Store 조회는 3.1.0이었고, Windows 버전은 2026년 12월 26일에 알려졌습니다.',
          '**성숙도.** 22일 동안 여섯 번의 릴리스는 빠른 편이며, 개인정보 처리방침에는 앱 뒤의 회사 이름이 없습니다.',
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
            '앱': '[Hillnote](/ko/power-local-llm/hillnote-review)',
            '플랫폼': 'Mac, Windows, iPhone, Android',
            '가격 / 라이선스': '프리미엄 / 독점',
            '핵심 차이': '동기화 옵션과 선택형 클라우드 모델을 갖춘 Markdown 노트',
          },
          {
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': '일기가 아니라 기기 내 받아쓰기에 집중',
          },
          {
            '앱': '[Notely Voice](/ko/power-local-llm/notely-voice-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '프리미엄 / Android 버전 오픈 소스',
            '핵심 차이': '기기 내 받아쓰기와 선택형 클라우드 기능을 갖춘 음성 메모',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱 페이지에서 현재 가격, 라이선스, 지원 플랫폼을 확인하세요. 어느 것도 UltraJournal과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'UltraJournal은 무료입니까?',
            a: 'App Store에는 무료로 표시됩니다. 개발사의 가격 페이지에 따르면 기본 일기, 로컬 AI 모델, iCloud 동기화, ZIP 백업은 무료이고 Lifetime Pro와 스티커 팩은 구독 없는 선택형 1회 구매입니다. 2026년 12월 26일 확인.',
          },
          {
            q: 'UltraJournal은 오프라인에서 작동합니까?',
            a: '개발사에 따르면 선택 모델을 내려받은 뒤에는 그렇습니다. 가이드는 크기를 약 553MB와 228MB로 안내합니다. PromptQuorum은 비행기 모드에서 테스트하지 않았습니다.',
          },
          {
            q: 'UltraJournal은 Google Play에 있습니까?',
            a: '확인한 페이지에는 APK 직접 다운로드와 GitHub 미러 링크만 있었고, PromptQuorum은 Google Play 링크를 찾지 못했습니다.',
          },
          {
            q: 'UltraJournal은 누가 만듭니까?',
            a: 'App Store 판매자는 Zibo Qixian Network Technology Co., Ltd.이며, 개인정보 처리방침과 약관에는 회사, 주소, 국가가 적혀 있지 않습니다.',
          },
          {
            q: 'UltraJournal의 최신 버전은 무엇입니까?',
            a: '[변경 내역](https://ultrajournal.app/changelog_en.html)과 2026년 12월 26일의 Android [GitHub 릴리스](https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android) 기준 3.2.0입니다. [App Store 조회](https://itunes.apple.com/lookup?id=6743664478)는 여전히 3.1.0이었습니다. 2026년 12월 26일 확인.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'UltraJournal은 계정이 필요 없고 업데이트가 빠른 일기 앱으로, 개발사에 따르면 항목을 기기에 저장하고 선택 모델 두 개를 내려받아 로컬 AI를 더하며, Android와 Windows 버전은 자사 사이트에서 직접 배포합니다. 반면 비공개 소스이고, 확인 시점에 App Store와 사이트의 버전이 맞지 않았으며, 칩이나 메모리 최소치가 공개되지 않았고, 방침에 회사 이름이 없으며, 개인정보와 속도에 관한 주장은 이번에 검증하지 않았습니다. 먼저 민감하지 않은 항목으로 써 보고, Android APK는 설치 전에 SHA-256 체크섬을 비교하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[UltraJournal 웹사이트](https://ultrajournal.app/index_en.html) — 기능, 플랫폼, 다운로드. 2026년 12월 26일 확인.',
          '[App Store 페이지](https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478) — 설명과 지원 플랫폼.',
          '[App Store 조회](https://itunes.apple.com/lookup?id=6743664478) — 버전 3.1.0과 2026년 12월 22일 공개일.',
          '[가이드](https://ultrajournal.app/guide_en.html) — 모델 이름과 다운로드 크기.',
          '[개인정보 처리방침](https://ultrajournal.app/privacy_en.html) — 2026년 12월 마지막 갱신.',
          '[이용약관](https://ultrajournal.app/terms_en.html) — 라이선스, 결제 파트너, AI 출력 안내.',
          '[가격](https://ultrajournal.app/pricing_en.html) — 무료 버전, Lifetime Pro, 플랫폼별 구매 경로.',
          '[변경 내역](https://ultrajournal.app/changelog_en.html) — 2.7.0부터 3.2.0까지의 릴리스.',
          '[GitHub 릴리스](https://github.com/mailes/ultrajournal/releases) — Android 릴리스 날짜와 쇼케이스 저장소.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Hillnote 리뷰](/ko/power-local-llm/hillnote-review) — 기기 내 AI를 갖춘 로컬 우선 Markdown 노트.',
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone과 Mac용 기기 내 받아쓰기 앱.',
          '[Notely Voice 리뷰](/ko/power-local-llm/notely-voice-review) — iPhone과 Android용 기기 내 받아쓰기 음성 메모.',
        ],
      },
    },
  },
}
