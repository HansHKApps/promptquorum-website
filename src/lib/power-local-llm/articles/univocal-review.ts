// Univocal Review: Mac app for reading text aloud and dictation, both on the Mac
// Slug: univocal-review
// Companion to: parrot-review, voicebox-review, sprich-review, macwhisper-review, weesper-neon-flow-review, local-llm-voice-audio-compared
// Primary sources read 2026-12-22 on univocalapp.com (home, /download, /downloading, /purchase, /changelog, /privacy, /alternatives); Apple Support mh40584 (Dictation) and mh27448 (Speak Selection) read the same day.
// Latest changelog entry: 0.3.41 on 2026-12-19. Holiday price $27.30 until 31 December (purchase page, year not stated); list price $39.
// One first-hand session (hands-on test, version 0.3.33, 2026-11-13); not a full evaluation. Stale-project warning is OFF (3 days since version 0.3.41 on 2026-12-19).
// No founderReviewedDate (a plain maker comment is not a badge). Tile hqCountry is US: https://univocalapp.com/terms/ section 20 calls NarNar Labs LLC a Pennsylvania limited liability company, USA, and section 19 sets Pennsylvania law; founder and postal address are not stated.
// Terms page (read 2026-12-22) also lists third-party components: whisper.cpp (MIT), Kokoro-82M (Apache 2.0), Supertonic 3 (Open RAIL-M, speech synthesis for Korean and some other languages), OpenAI Whisper weights (MIT).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-en.webp',
    title: 'Univocal Review: Read-Aloud and Dictation on Your Mac',
    seoTitle: 'Univocal Review: Mac Read-Aloud and Dictation App',
    intro: "Univocal is a paid Mac app that does two jobs with one install: it reads selected text aloud and it types what you dictate into whatever app has the cursor. Its maker says both run on your own Apple silicon Mac. This review covers what the maker's website, changelog and privacy page document, what they leave out, and how Univocal compares with other voice tools in the directory.",
    metaDescription: 'Univocal review: Mac read-aloud and dictation app that runs on your Mac, per its maker. $39 once after a 14-day trial, Apple silicon only. Test linked.',
    twitterDescription: 'Univocal review: one Mac app for reading text aloud and dictating, processed on your own Mac per its maker. Price, privacy, limits and alternatives.',
    audience: 'Mac users who want text-to-speech and dictation in one app without a cloud service or subscription — covers price, install, privacy, limits and alternatives.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'univocal review',
      'univocal mac app',
      'read aloud and dictation mac',
      'local text to speech mac',
      'offline dictation mac apple silicon',
      'private speech to text mac',
      'text to speech and speech to text one app',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocal is a Mac app with no published source code that reads selected text aloud and types your dictation; its maker says both run on your Apple silicon Mac.** It costs $39 once after a 14-day trial; the changelog lists version 0.3.41, dated 19 December 2026.',
    quickAnswerTop: {
      en: {
        question: 'Is Univocal a local read-aloud and dictation app?',
        answer: 'According to its maker, yes: both directions run on your Mac, and nothing you dictate or read is sent anywhere. The first launch still downloads about 1.2 GB of speech software and models, and licence and update checks use the internet. The code is not published, and PromptQuorum did not inspect network traffic, so the claim is the maker\'s own.',
        bullets: [
          'Select text and press Option-Shift-R to hear it read; hold the right Option key to dictate. Both shortcuts can be changed.',
          'Pricing: $39 once, one licence for up to three Macs, a 14-day trial without card or account, and a 30-day refund. A holiday price of $27.30 is listed until 31 December.',
          'The site names the Kokoro voices and, on macOS 26, Apple\'s on-device speech recognition for live typing, but not the dictation model.',
          'Apple silicon Macs with macOS 14 or later only; no Intel, Windows, iPhone or Android version.',
          'Univocal Connect lets other local apps send text for reading; an Obsidian plugin and a Chromium browser extension are listed.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get Univocal', anchor: 'get-it' },
      { label: 'Univocal at a Glance', anchor: 'at-a-glance' },
      { label: 'What Univocal Is', anchor: 'what-is-univocal' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Features', anchor: 'features' },
      { label: 'Models and Hardware', anchor: 'models-hardware' },
      { label: 'Privacy, License and Cost', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Univocal vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Who Should Use Univocal', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Univocal', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocal is a paid Mac app that combines text-to-speech and dictation and, per its maker, processes both on your own Mac instead of in a cloud service.',
          },
          {
            type: 'plain-terms',
            text: 'Think of two keys on your keyboard: one makes the Mac read what you selected, the other turns what you say into typed text, and the maker says neither sends your voice or text away.',
          },
        ],
        items: [
          'Local claim: both directions run on the Mac; the first-run download, licence checks and daily update checks still use the internet.',
          'License and maker: proprietary, published by NarNar Labs LLC, which its licence terms call a Pennsylvania limited liability company in the USA; no source repository was found.',
          'Price: $39 once with a 14-day trial; a holiday price of $27.30 is listed until 31 December.',
          'Maintenance: the changelog lists version 0.3.41 on 19 December 2026, with releases since 0.3.0 on 29 July 2026.',
          'Gaps: Apple silicon and macOS 14 or later only, no named dictation model, and nothing in the pages about code signing.',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Get Univocal',
        content: [
          '**Univocal installs like any Mac app, so no terminal is needed.** The official download link serves a disk image, and the speech models are fetched on first launch.',
        ],
        columns: ['Platform', 'Get It'],
        rows: [
          {
            Platform: 'Mac',
            'Get It': '[Download for Mac](https://univocalapp.com/download) — .dmg, Apple silicon, macOS 14 or newer',
          },
          {
            Platform: 'Free trial (14 days)',
            'Get It': '[Purchase page](https://univocalapp.com/purchase/) — full product, no card, no account',
          },
          {
            Platform: 'Setup guide',
            'Get It': '[Downloading and first launch](https://univocalapp.com/downloading/)',
          },
          {
            Platform: 'Release notes',
            'Get It': '[Changelog](https://univocalapp.com/changelog/)',
          },
          {
            Platform: 'Website',
            'Get It': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            Platform: 'Privacy policy',
            'Get It': '[Univocal privacy policy](https://univocalapp.com/privacy/)',
          },
          {
            Platform: 'Source code',
            'Get It': 'No source repository found',
          },
        ],
        note: 'The site lists only a Mac build. Windows, iOS and Android appear only as a notify-me form, and Intel Macs are not supported.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal at a Glance',
        columns: ['Attribute', 'Univocal'],
        rows: [
          { Attribute: 'Platform', Univocal: 'macOS 14+, Apple silicon only' },
          { Attribute: 'Price', Univocal: '$39 once; 14-day trial' },
          { Attribute: 'License', Univocal: 'Proprietary; no source found' },
          { Attribute: 'Runs', Univocal: 'On your Mac; internet for downloads and checks' },
          { Attribute: 'Languages', Univocal: '32 for dictation and reading (home page)' },
          { Attribute: 'Real-time transcription', Univocal: 'Live typing as you speak (changelog 0.3.17)' },
          { Attribute: 'Voice cloning', Univocal: 'Not stated' },
          { Attribute: 'Speaker labels', Univocal: 'Not stated' },
          { Attribute: 'Local API server', Univocal: 'Not stated; Univocal Connect for local apps' },
        ],
        note: 'Attributes follow the speech-to-text and text-to-speech comparisons used in the Local LLM Software Directory. A missing statement on the site means unknown, not unsupported.',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'What Univocal Is',
        content: [
          '**Univocal is a voice utility with two functions: read aloud and dictation.** You select text and press a shortcut to hear it, or hold a key, speak and release to have text typed at the cursor, for example in a mail client, a note or a chat.',
          'It is published by NarNar Labs LLC. The licence terms name it as a Pennsylvania limited liability company in the USA, with Pennsylvania law governing the terms; the maker\'s pages do not name a founder or a postal address, only a support email. This review rests on the pages listed under Sources; PromptQuorum also ran one first-hand session on a 24 GB M4 Pro Mac with version 0.3.33 (see Related Reading), a first look and not a full evaluation: dictation worked in English, French and German, reading selected text aloud did not start. Later releases were not part of that session. Voice quality, accuracy and speed are still not rated here.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setup is an install, a first-run download and two shortcuts.** The steps follow the maker\'s setup page and changelog.',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Open the downloaded .dmg, move Univocal to Applications and start the 14-day trial; no card or account is needed.',
          },
          {
            title: 'Let the first launch finish',
            whyItMatters: 'The app downloads about 1.2 GB of speech software and models. Version 0.3.11 added the option to start using it before the download completes.',
          },
          {
            title: 'Grant macOS permissions',
            whyItMatters: 'Dictation needs Microphone and Accessibility permission, and reading selected text needs Accessibility permission, according to the maker.',
          },
          {
            title: 'Read and dictate',
            whyItMatters: 'Select text and press Option-Shift-R to hear it, or hold the right Option key and talk. Both defaults can be changed.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**The feature set centres on private reading and dictation in any Mac app.** Everything below comes from the website, privacy page and changelog.',
        ],
        items: [
          '**Read aloud.** Selected text is read with word-by-word highlighting; with nothing selected, it reads the last copied text. Speed goes up to 4x since version 0.3.16.',
          '**Dictation.** Text lands at the cursor, with punctuation, casing and paragraph breaks inferred as you speak; live typing since version 0.3.17, switched off by default for new installs from version 0.3.28.',
          '**32 languages.** Reading and dictation share the language list, and the changelog describes mixed-language dictation.',
          '**Web pages.** The changelog lists reading from Safari (0.3.34), reading web pages with the read shortcut (0.3.35) and more supported browsers (0.3.38); it also lists a Zotero plugin and PreviewMD as downloads from Settings (0.3.34).',
          '**Univocal Connect.** Other local apps can send text to be read; an Obsidian plugin and a read-aloud extension for Chrome, Edge, Brave, Vivaldi and Arc are listed.',
          '**History.** According to the privacy page, the last 20 dictations and the last 10 texts read aloud are kept on the Mac; text read through Connect is not added.',
          '**Interface languages.** The changelog (0.3.22) lists Japanese, Chinese, Korean and Spanish translations of the app; German and French interfaces were not confirmed on the pages read.',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Models and Hardware',
        content: [
          '**The maker names Kokoro for reading voices and Apple\'s SpeechAnalyzer for a live draft on macOS 26, but does not name its dictation model.** The privacy page says speech software comes from PyPI and models from Hugging Face, about 1.2 GB in total, and that a local engine listens on the Mac at 127.0.0.1:8787. The licence terms list whisper.cpp and OpenAI Whisper weights among the third-party components and name Supertonic 3 as a speech-synthesis model for Korean and some other languages, but do not say which model handles dictation; Parakeet is not mentioned.',
          'Requirements are an Apple silicon Mac and macOS 14 or later. Some reading languages, Korean and German among them, fetch about 400 MB more on first use. No RAM figure and no speed or accuracy numbers are published.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy, License and Cost',
        content: [
          '**The privacy page says nothing you dictate or read is sent anywhere, and that the app has no account, no analytics and no crash reporting.** The internet is still involved elsewhere: downloads from PyPI, Hugging Face and, if the Mac has no Python, GitHub; licence activation that sends the licence key and the Mac\'s name to the maker\'s own server at univocalapp.com (no check during the trial); and a daily update check against the maker\'s site. According to the privacy page, an unrecognised key may be sent once to Lemon Squeezy for lookup until 31 March 2027, and an unreachable server does not lock you out. Issue reports are sent only when you press Send Report. The website, unlike the app, uses Cloudflare Web Analytics. The code is not published and PromptQuorum did not examine network traffic, so these statements are the maker\'s own.',
          'It is a paid, proprietary product: $39 once, one licence for up to three Macs, a 14-day trial and a 30-day refund. The purchase page, read on 22 December 2026, also lists a holiday price of $27.30 instead of $39 until 31 December, without naming the year; the earlier launch and Black Friday codes are no longer listed. Check the page for the price at the time you buy. The maker\'s comparisons with other apps on its own site are the maker\'s claims and were not verified here.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            Benefit: 'Reading and dictation in one app',
            'What it means in real use': 'One install, one licence and one history instead of two tools.',
            'Limitation / caveat': 'Mac only; no Intel, Windows or mobile version.',
          },
          {
            Benefit: 'Processing on your Mac',
            'What it means in real use': 'Speech and text stay on the machine, per the maker.',
            'Limitation / caveat': 'Closed code, so the claim cannot be checked; first launch needs about 1.2 GB of downloads.',
          },
          {
            Benefit: 'One-time price',
            'What it means in real use': '$39 once, up to three Macs, no subscription.',
            'Limitation / caveat': 'List price $39; holiday price $27.30 until 31 December.',
          },
          {
            Benefit: '32 languages',
            'What it means in real use': 'Read and dictate in many languages, including mixed-language dictation.',
            'Limitation / caveat': 'No per-language quality data; the dictation model is not named.',
          },
          {
            Benefit: 'Connections to other apps',
            'What it means in real use': 'Obsidian, web pages and a browser extension can send text.',
            'Limitation / caveat': 'According to the privacy page, the extension runs on all web pages; read its permissions first.',
          },
          {
            Benefit: 'Frequent releases',
            'What it means in real use': 'Version 0.3.41 is dated 19 December 2026.',
            'Limitation / caveat': 'Version 0.x; the earliest changelog entry is 0.3.0 from 29 July 2026, so the app looks young.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal vs. Alternatives',
        content: [
          'These are the closest voice tools in the directory: a free read-aloud app, a free studio that does both jobs, and three Mac dictation apps.',
        ],
        columns: ['App', 'Platforms', 'Price and license', 'Role', 'Key difference'],
        rows: [
          {
            App: 'Univocal',
            Platforms: 'Mac',
            'Price and license': '$39 once, proprietary',
            Role: 'Read aloud and dictation',
            'Key difference': 'Both jobs in one paid Mac app',
          },
          {
            App: '[Parrot](/power-local-llm/parrot-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price and license': 'Free, MIT',
            Role: 'Read-aloud only',
            'Key difference': 'Free and open source; no dictation',
          },
          {
            App: '[Voicebox](/power-local-llm/voicebox-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price and license': 'Free, MIT',
            Role: 'Voice studio with dictation',
            'Key difference': 'Adds voice cloning and an MCP server',
          },
          {
            App: '[Weesper Neon Flow](/power-local-llm/weesper-neon-flow-review)',
            Platforms: 'Mac, Windows',
            'Price and license': 'Trial, then 5 EUR/month or 99 EUR once',
            Role: 'Push-to-talk dictation',
            'Key difference': 'Whisper on the device; adds Windows, no reading',
          },
          {
            App: '[Sprich](/power-local-llm/sprich-review)',
            Platforms: 'Mac',
            'Price and license': 'Freemium, proprietary',
            Role: 'Mac dictation',
            'Key difference': 'German-first with a free plan; no reading',
          },
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'Mac',
            'Price and license': 'Freemium, proprietary',
            Role: 'Mac transcription app',
            'Key difference': 'Built for files and meetings first',
          },
        ],
        note: "Platform, price, and feature details for third-party apps change frequently. Verify current specifics on each project's own page before deciding.",
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'The maker of Univocal supplied the note below. It is presented as the maker\'s own words, not as PromptQuorum\'s independent editorial assessment; PromptQuorum has not verified these claims and did not test the Safari extension, which the maker described as not yet released in November 2026:',
          '"I often mix English and Korean in the same sentence. I built Univocal because I wanted to dictate the way I speak, then listen back to what I\'d written."',
          '"I\'d been paying separate subscriptions for dictation and reading. With Univocal, I wanted both in one Mac app. You can dictate where your cursor is and switch languages mid-sentence. Selected or copied text goes into a consistent reading panel that highlights each word as it\'s spoken. Speech processing stays on the Mac and works offline after the initial setup."',
          '"One thing in development is a Safari extension for sending pages to Univocal to read. It hasn\'t been released yet."',
        ],
        note: '— The maker of Univocal',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Univocal',
        items: [
          '**Mac users who both listen and dictate.** Reading and dictation share one app and one licence.',
          '**People who avoid cloud voice services.** Both functions run on the Mac, per the maker.',
          '**Multilingual users.** 32 languages for reading and dictation.',
          '**Buyers who prefer paying once.** No subscription is offered.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Univocal',
        items: [
          '**Intel Mac, Windows, iPhone and Android users.** Only an Apple silicon Mac build exists.',
          '**Anyone who needs auditable software.** No source code was found and the privacy claims cannot be inspected.',
          '**Anyone who wants free software.** After the trial it is paid; Parrot is free for reading and Voicebox is free for both.',
          '**Anyone who must work with no internet at all.** The first launch needs about 1.2 GB of downloads.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Univocal work offline?',
            a: 'The purchase page says dictation works offline after the first-run download. The privacy page says that if the licence service cannot be reached, Univocal keeps working, so offline use should not be blocked. PromptQuorum did not test it offline.',
          },
          {
            q: 'Is my voice sent to the cloud?',
            a: 'The privacy page says nothing you dictate or read is sent anywhere. On macOS 26, live typing also uses Apple\'s on-device speech recognition. The code is not published and PromptQuorum did not inspect network traffic.',
          },
          {
            q: 'Which speech model does Univocal use?',
            a: 'The pages name Kokoro voices for reading. The licence terms list whisper.cpp and OpenAI Whisper weights among the third-party components and name Supertonic 3 as a speech-synthesis model for Korean and some other languages, but do not say which model handles dictation; Parakeet is not mentioned.',
          },
          {
            q: 'Can I use one licence on several Macs?',
            a: 'Yes, up to three; a Mac can be moved off the licence in Settings, according to the purchase page.',
          },
          {
            q: 'Who makes Univocal?',
            a: 'NarNar Labs LLC, which its licence terms call a Pennsylvania limited liability company in the USA. The pages do not name a founder.',
          },
          {
            q: 'How does Univocal differ from macOS Dictation and Speak Selection?',
            a: 'Apple\'s support pages, read on 22 December 2026, describe both as built into macOS: Dictation in Keyboard settings, and Speak Selection under Accessibility with Option-Esc as the default shortcut. Both ship with macOS at no separate charge. Univocal is a separate paid app, and PromptQuorum did not compare the quality of the two approaches.',
          },
          {
            q: 'Can Univocal transcribe audio files or meetings?',
            a: 'The pages read on 22 December 2026 describe live dictation into the active app and reading text aloud; they do not describe file or meeting transcription. MacWhisper, in the table above, is built for files and meetings first.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Univocal is a good fit if you have an Apple silicon Mac, want text-to-speech and dictation in one app where, per the maker, everything runs on your own computer, and accept paying once for software whose source code is not published. It has a 14-day trial, a one-time price and a very recent release.',
          'The caveats are scope and verifiability: no Intel, Windows or mobile version, no published code, an unnamed dictation model, and privacy claims that PromptQuorum could not check. Use the trial before you buy.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Univocal website](https://univocalapp.com/) — features, languages and requirements.',
          '[Downloading and first launch](https://univocalapp.com/downloading/) — installer file name and setup.',
          '[Purchase page](https://univocalapp.com/purchase/) — price, trial, licence and refund terms.',
          '[Changelog](https://univocalapp.com/changelog/) — version history; version 0.3.41 dated 19 December 2026, read on 22 December 2026.',
          '[Licence terms](https://univocalapp.com/terms/) — legal entity, governing law, third-party components, read on 22 December 2026.',
          '[Apple Support: Dictation on Mac](https://support.apple.com/guide/mac-help/mh40584/mac) and [Speak Selection](https://support.apple.com/guide/mac-help/mh27448/mac) — the built-in macOS features, read on 22 December 2026.',
          '[Privacy policy](https://univocalapp.com/privacy/) — data handling and network hosts.',
          '[Alternatives page](https://univocalapp.com/alternatives/) — shortcuts, permissions and the maker\'s own comparisons.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Univocal Hands-on Test](/power-local-llm/univocal-hands-on-test) — a first session on a 24 GB M4 Pro Mac: dictation worked in English, French and German, reading selected text aloud did not start; every statement is labelled by how it is known.',
          '[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — text-to-speech, speech-to-text and voice agents side by side.',
          '[Parrot Review](/power-local-llm/parrot-review) — a free offline read-aloud app for three desktop systems.',
          '[Voicebox Review](/power-local-llm/voicebox-review) — a free voice studio with dictation and voice cloning.',
          '[Weesper Neon Flow Review](/power-local-llm/weesper-neon-flow-review) — paid offline dictation for Mac and Windows.',
          '[Best Local Text-to-Speech on Mac](/power-local-llm/best-local-tts-mac) — read-aloud options for Apple silicon.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local AI tools across platforms.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-de.webp',
    title: 'Univocal Rezension: Vorlesen und Diktieren auf dem Mac',
    seoTitle: 'Univocal Rezension: Mac-App zum Vorlesen und Diktieren',
    intro: 'Univocal ist eine kostenpflichtige Mac-App, die mit einer Installation zwei Aufgaben erledigt: Sie liest markierten Text laut vor und tippt, was Sie diktieren, in die App, in der gerade der Cursor steht. Laut Hersteller laufen beide Funktionen auf Ihrem eigenen Apple-silicon-Mac. Diese Rezension fasst zusammen, was Website, Änderungsprotokoll und Datenschutzerklärung des Herstellers dokumentieren, was sie offenlassen und wie Univocal im Vergleich zu anderen Sprach-Werkzeugen im Verzeichnis abschneidet.',
    metaDescription: 'Univocal Rezension: Mac-App zum Vorlesen und Diktieren, laut Hersteller lokal. 39 $ einmalig nach 14 Tagen Test. Nur Apple Silicon. Praxistest verlinkt.',
    twitterDescription: 'Univocal Rezension: eine Mac-App zum Vorlesen und Diktieren, laut Hersteller auf dem eigenen Mac verarbeitet. Preis, Datenschutz, Grenzen und Alternativen.',
    audience: 'Mac-Nutzer, die Text-to-Speech und Diktat in einer App ohne Cloud-Dienst und ohne Abo möchten — behandelt Preis, Installation, Datenschutz, Grenzen und Alternativen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'univocal rezension',
      'univocal mac app',
      'vorlesen und diktieren mac',
      'lokales text-to-speech mac',
      'offline diktat mac apple silicon',
      'private spracherkennung mac',
      'text-to-speech und spracherkennung in einer app',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocal ist eine Mac-App ohne veröffentlichten Quellcode, die markierten Text vorliest und Ihr Diktat tippt; laut Hersteller laufen beide Funktionen auf Ihrem Apple-silicon-Mac.** Sie kostet nach 14 Tagen Testphase einmalig 39 $; das Änderungsprotokoll nennt Version 0.3.41 vom 19. Dezember 2026.',
    quickAnswerTop: {
      de: {
        question: 'Ist Univocal eine lokale App zum Vorlesen und Diktieren?',
        answer: 'Laut Hersteller ja: Beide Richtungen laufen auf Ihrem Mac, und nichts, was Sie diktieren oder vorlesen lassen, wird irgendwohin gesendet. Beim ersten Start werden dennoch etwa 1,2 GB Sprachsoftware und Modelle heruntergeladen, und Lizenz- und Update-Prüfungen nutzen das Internet. Der Code ist nicht veröffentlicht, und PromptQuorum hat den Netzwerkverkehr nicht untersucht; die Aussage stammt also vom Hersteller selbst.',
        bullets: [
          'Text markieren und Option-Shift-R drücken, um ihn vorlesen zu lassen; zum Diktieren die rechte Option-Taste gedrückt halten. Beide Kürzel lassen sich ändern.',
          'Preise: einmalig 39 $, eine Lizenz für bis zu drei Macs, 14 Tage Testphase ohne Karte und ohne Konto sowie 30 Tage Rückgaberecht. Bis 31. Dezember ist ein Aktionspreis von 27,30 $ gelistet.',
          'Die Website nennt die Kokoro-Stimmen und unter macOS 26 Apples Spracherkennung auf dem Gerät für die Live-Eingabe, aber nicht das Diktiermodell.',
          'Nur Apple-silicon-Macs mit macOS 14 oder neuer; keine Version für Intel, Windows, iPhone oder Android.',
          'Univocal Connect lässt andere lokale Apps Text zum Vorlesen senden; ein Obsidian-Plugin und eine Browser-Erweiterung für Chromium sind aufgeführt.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Univocal herunterladen', anchor: 'get-it' },
      { label: 'Univocal im Überblick', anchor: 'at-a-glance' },
      { label: 'Was Univocal ist', anchor: 'what-is-univocal' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Modelle und Hardware', anchor: 'models-hardware' },
      { label: 'Datenschutz, Lizenz und Kosten', anchor: 'privacy' },
      { label: 'Abwägungen: Vorteile und Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Univocal im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
      { label: 'Für wen Univocal geeignet ist', anchor: 'who-should-use' },
      { label: 'Für wen Univocal nicht geeignet ist', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocal ist eine kostenpflichtige Mac-App, die Text-to-Speech und Diktat verbindet und beides laut Hersteller auf Ihrem eigenen Mac statt in einem Cloud-Dienst verarbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich zwei Tasten auf Ihrer Tastatur vor: Die eine lässt den Mac vorlesen, was Sie markiert haben, die andere macht aus dem, was Sie sagen, getippten Text, und laut Hersteller sendet keine von beiden Ihre Stimme oder Ihren Text weg.',
          },
        ],
        items: [
          'Lokale Aussage: Beide Richtungen laufen auf dem Mac; der Download beim ersten Start, Lizenzprüfungen und tägliche Update-Prüfungen nutzen weiterhin das Internet.',
          'Lizenz und Hersteller: proprietär, veröffentlicht von NarNar Labs LLC, laut Lizenzbedingungen einer Limited Liability Company aus Pennsylvania (USA); es wurde kein Quellcode-Repository gefunden.',
          'Preis: einmalig 39 $ mit 14 Tagen Testphase; bis 31. Dezember ist ein Aktionspreis von 27,30 $ gelistet.',
          'Pflege: Das Änderungsprotokoll nennt Version 0.3.41 vom 19. Dezember 2026, mit Veröffentlichungen seit 0.3.0 am 29. Juli 2026.',
          'Lücken: nur Apple Silicon und macOS 14 oder neuer, kein genanntes Diktiermodell, und auf den Seiten steht nichts zur Code-Signierung.',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Univocal herunterladen',
        content: [
          '**Univocal wird wie jede Mac-App installiert, ein Terminal ist nicht nötig.** Der offizielle Download-Link liefert ein Disk-Image, und die Sprachmodelle werden beim ersten Start nachgeladen.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            Plattform: 'Mac',
            Bezugsquelle: '[Download für Mac](https://univocalapp.com/download) — .dmg, Apple Silicon, macOS 14 oder neuer',
          },
          {
            Plattform: 'Kostenlose Testphase (14 Tage)',
            Bezugsquelle: '[Kaufseite](https://univocalapp.com/purchase/) — volles Produkt, keine Karte, kein Konto',
          },
          {
            Plattform: 'Einrichtungsanleitung',
            Bezugsquelle: '[Download und erster Start](https://univocalapp.com/downloading/)',
          },
          {
            Plattform: 'Versionshinweise',
            Bezugsquelle: '[Änderungsprotokoll](https://univocalapp.com/changelog/)',
          },
          {
            Plattform: 'Website',
            Bezugsquelle: '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            Plattform: 'Datenschutzerklärung',
            Bezugsquelle: '[Datenschutzerklärung von Univocal](https://univocalapp.com/privacy/)',
          },
          {
            Plattform: 'Quellcode',
            Bezugsquelle: 'Kein Quellcode-Repository gefunden',
          },
        ],
        note: 'Die Website nennt nur einen Mac-Build. Windows, iOS und Android erscheinen lediglich als Benachrichtigungsformular, und Intel-Macs werden nicht unterstützt.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal im Überblick',
        columns: ['Merkmal', 'Univocal'],
        rows: [
          { Merkmal: 'Plattform', Univocal: 'macOS 14+, nur Apple Silicon' },
          { Merkmal: 'Preis', Univocal: 'Einmalig 39 $; 14 Tage Testphase' },
          { Merkmal: 'Lizenz', Univocal: 'Proprietär; kein Quellcode gefunden' },
          { Merkmal: 'Ausführung', Univocal: 'Auf Ihrem Mac; Internet für Downloads und Prüfungen' },
          { Merkmal: 'Sprachen', Univocal: '32 für Diktat und Vorlesen (Startseite)' },
          { Merkmal: 'Echtzeit-Transkription', Univocal: 'Live-Eingabe beim Sprechen (Änderungsprotokoll 0.3.17)' },
          { Merkmal: 'Stimmklonen', Univocal: 'Nicht angegeben' },
          { Merkmal: 'Sprecherzuordnung', Univocal: 'Nicht angegeben' },
          { Merkmal: 'Lokaler API-Server', Univocal: 'Nicht angegeben; Univocal Connect für lokale Apps' },
        ],
        note: 'Die Merkmale folgen den Vergleichen für Spracherkennung und Text-to-Speech im Local LLM Software Directory. Eine fehlende Angabe auf der Website bedeutet unbekannt, nicht nicht unterstützt.',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'Was Univocal ist',
        content: [
          '**Univocal ist ein Sprach-Werkzeug mit zwei Funktionen: Vorlesen und Diktat.** Sie markieren Text und drücken ein Kürzel, um ihn zu hören, oder halten eine Taste gedrückt, sprechen und lassen los, damit der Text am Cursor getippt wird, zum Beispiel in einem Mailprogramm, einer Notiz oder einem Chat.',
          'Veröffentlicht wird die App von NarNar Labs LLC. Laut den Lizenzbedingungen ist sie eine Limited Liability Company aus Pennsylvania (USA), und für die Bedingungen gilt das Recht von Pennsylvania; die Seiten des Herstellers nennen weder einen Gründer noch eine Postanschrift, nur eine Support-E-Mail-Adresse. Diese Rezension stützt sich auf die unter Quellen aufgeführten Seiten; PromptQuorum hat außerdem eine Sitzung aus erster Hand auf einem M4-Pro-Mac mit 24 GB und Version 0.3.33 durchgeführt (siehe Weiterführende Artikel), einen ersten Blick und keine vollständige Bewertung: Das Diktieren funktionierte auf Englisch, Französisch und Deutsch, das Vorlesen markierten Textes startete nicht. Spätere Versionen waren nicht Teil dieser Sitzung. Stimmqualität, Genauigkeit und Geschwindigkeit werden hier weiterhin nicht bewertet.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung besteht aus Installation, Download beim ersten Start und zwei Kürzeln.** Die Schritte folgen der Einrichtungsseite und dem Änderungsprotokoll des Herstellers.',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Öffnen Sie die heruntergeladene .dmg, ziehen Sie Univocal in den Ordner Programme und starten Sie die 14-tägige Testphase; eine Karte oder ein Konto ist nicht nötig.',
          },
          {
            title: 'Den ersten Start abschließen lassen',
            whyItMatters: 'Die App lädt etwa 1,2 GB Sprachsoftware und Modelle herunter. Version 0.3.11 brachte die Möglichkeit, die App schon zu nutzen, bevor der Download abgeschlossen ist.',
          },
          {
            title: 'macOS-Berechtigungen erteilen',
            whyItMatters: 'Das Diktat braucht laut Hersteller die Berechtigungen Mikrofon und Bedienungshilfen, und das Vorlesen markierten Textes braucht die Berechtigung Bedienungshilfen.',
          },
          {
            title: 'Vorlesen und diktieren',
            whyItMatters: 'Markieren Sie Text und drücken Sie Option-Shift-R, um ihn zu hören, oder halten Sie die rechte Option-Taste gedrückt und sprechen Sie. Beide Voreinstellungen lassen sich ändern.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**Der Funktionsumfang konzentriert sich auf privates Vorlesen und Diktieren in jeder Mac-App.** Alles Folgende stammt von der Website, der Datenschutzerklärung und dem Änderungsprotokoll.',
        ],
        items: [
          '**Vorlesen.** Markierter Text wird mit Wort-für-Wort-Hervorhebung vorgelesen; ist nichts markiert, wird der zuletzt kopierte Text gelesen. Die Geschwindigkeit reicht seit Version 0.3.16 bis 4x.',
          '**Diktat.** Der Text landet am Cursor, wobei Zeichensetzung, Groß- und Kleinschreibung und Absätze beim Sprechen abgeleitet werden; Live-Eingabe seit Version 0.3.17, bei Neuinstallationen seit Version 0.3.28 standardmäßig ausgeschaltet.',
          '**32 Sprachen.** Vorlesen und Diktat teilen sich die Sprachliste, und das Änderungsprotokoll beschreibt Diktat in gemischten Sprachen.',
          '**Webseiten.** Das Änderungsprotokoll nennt Vorlesen aus Safari (0.3.34), das Vorlesen von Webseiten mit dem Vorlese-Kürzel (0.3.35) und mehr unterstützte Browser (0.3.38); außerdem ein Zotero-Plugin und PreviewMD als Downloads in den Einstellungen (0.3.34).',
          '**Univocal Connect.** Andere lokale Apps können Text zum Vorlesen senden; ein Obsidian-Plugin und eine Vorlese-Erweiterung für Chrome, Edge, Brave, Vivaldi und Arc sind aufgeführt.',
          '**Verlauf.** Laut Datenschutzerklärung bleiben die letzten 20 Diktate und die letzten 10 vorgelesenen Texte auf dem Mac gespeichert; über Connect vorgelesener Text wird nicht aufgenommen.',
          '**Oberflächensprachen.** Das Änderungsprotokoll (0.3.22) nennt Übersetzungen der App ins Japanische, Chinesische, Koreanische und Spanische; deutsche und französische Oberflächen wurden auf den gelesenen Seiten nicht bestätigt.',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Modelle und Hardware',
        content: [
          '**Der Hersteller nennt Kokoro für die Vorlesestimmen und Apples SpeechAnalyzer für einen Live-Entwurf unter macOS 26, nennt sein Diktiermodell aber nicht.** Laut Datenschutzerklärung stammt die Sprachsoftware von PyPI und stammen die Modelle von Hugging Face, insgesamt etwa 1,2 GB, und eine lokale Engine lauscht auf dem Mac unter 127.0.0.1:8787. Die Lizenzbedingungen nennen whisper.cpp und OpenAI-Whisper-Gewichte unter den Drittkomponenten und Supertonic 3 als Sprachsynthese-Modell für Koreanisch und einige weitere Sprachen, sagen aber nicht, welches Modell das Diktat übernimmt; Parakeet wird nicht erwähnt.',
          'Voraussetzungen sind ein Apple-silicon-Mac und macOS 14 oder neuer. Für einige Vorlesesprachen, darunter Koreanisch und Deutsch, werden bei der ersten Nutzung etwa 400 MB zusätzlich geladen. Weder eine RAM-Angabe noch Geschwindigkeits- oder Genauigkeitswerte werden veröffentlicht.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz, Lizenz und Kosten',
        content: [
          '**Die Datenschutzerklärung sagt, nichts, was Sie diktieren oder vorlesen lassen, werde irgendwohin gesendet, und die App habe kein Konto, keine Analyse und keine Absturzberichte.** Das Internet ist dennoch an anderer Stelle beteiligt: Downloads von PyPI, Hugging Face und, falls der Mac kein Python hat, von GitHub; eine Lizenzaktivierung, die den Lizenzschlüssel und den Namen des Macs an den eigenen Server des Herstellers (univocalapp.com) sendet, in der Testphase ohne Prüfung; und eine tägliche Update-Prüfung bei der Website des Herstellers. Laut Datenschutzerklärung kann ein nicht erkannter Schlüssel bis zum 31. März 2027 einmal zur Abfrage an Lemon Squeezy gehen, und ein nicht erreichbarer Server sperrt Sie nicht aus. Fehlerberichte werden nur gesendet, wenn Sie auf „Bericht senden“ klicken. Die Website nutzt im Unterschied zur App Cloudflare Web Analytics. Der Code ist nicht veröffentlicht, und PromptQuorum hat den Netzwerkverkehr nicht untersucht; diese Aussagen stammen also vom Hersteller selbst.',
          'Es ist ein kostenpflichtiges, proprietäres Produkt: einmalig 39 $, eine Lizenz für bis zu drei Macs, 14 Tage Testphase und 30 Tage Rückgaberecht. Die Kaufseite, gelesen am 22. Dezember 2026, nennt außerdem bis 31. Dezember einen Aktionspreis von 27,30 $ statt 39 $, ohne das Jahr zu nennen; die früheren Einführungs- und Black-Friday-Codes sind dort nicht mehr aufgeführt. Prüfen Sie auf der Seite den Preis zum Zeitpunkt Ihres Kaufs. Die Vergleiche mit anderen Apps auf der eigenen Website des Herstellers sind Aussagen des Herstellers und wurden hier nicht überprüft.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile und Einschränkungen',
        columns: ['Vorteil', 'Was das im Alltag bedeutet', 'Einschränkung / Hinweis'],
        rows: [
          {
            Vorteil: 'Vorlesen und Diktat in einer App',
            'Was das im Alltag bedeutet': 'Eine Installation, eine Lizenz und ein Verlauf statt zwei Werkzeugen.',
            'Einschränkung / Hinweis': 'Nur Mac; keine Version für Intel, Windows oder Mobilgeräte.',
          },
          {
            Vorteil: 'Verarbeitung auf Ihrem Mac',
            'Was das im Alltag bedeutet': 'Sprache und Text bleiben laut Hersteller auf dem Rechner.',
            'Einschränkung / Hinweis': 'Code nicht offen, die Aussage lässt sich also nicht prüfen; der erste Start braucht etwa 1,2 GB an Downloads.',
          },
          {
            Vorteil: 'Einmaliger Preis',
            'Was das im Alltag bedeutet': 'Einmalig 39 $, bis zu drei Macs, kein Abo.',
            'Einschränkung / Hinweis': 'Listenpreis 39 $; Aktionspreis 27,30 $ bis 31. Dezember.',
          },
          {
            Vorteil: '32 Sprachen',
            'Was das im Alltag bedeutet': 'Vorlesen und Diktieren in vielen Sprachen, einschließlich Diktat in gemischten Sprachen.',
            'Einschränkung / Hinweis': 'Keine Qualitätsdaten je Sprache; das Diktiermodell wird nicht genannt.',
          },
          {
            Vorteil: 'Anbindung an andere Apps',
            'Was das im Alltag bedeutet': 'Obsidian, Webseiten und eine Browser-Erweiterung können Text senden.',
            'Einschränkung / Hinweis': 'Laut der Datenschutzseite läuft die Erweiterung auf allen Webseiten; lesen Sie zuerst ihre Berechtigungen.',
          },
          {
            Vorteil: 'Häufige Releases',
            'Was das im Alltag bedeutet': 'Version 0.3.41 trägt das Datum 19. Dezember 2026.',
            'Einschränkung / Hinweis': 'Version 0.x; der früheste Eintrag im Änderungsprotokoll ist 0.3.0 vom 29. Juli 2026, die App wirkt also jung.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal im Vergleich zu Alternativen',
        content: [
          'Das sind die ähnlichsten Sprach-Werkzeuge im Verzeichnis: eine kostenlose Vorlese-App, ein kostenloses Studio, das beide Aufgaben erledigt, und drei Diktier-Apps für den Mac.',
        ],
        columns: ['App', 'Plattformen', 'Preis und Lizenz', 'Rolle', 'Wichtigster Unterschied'],
        rows: [
          {
            App: 'Univocal',
            Plattformen: 'Mac',
            'Preis und Lizenz': 'Einmalig 39 $, proprietär',
            Rolle: 'Vorlesen und Diktat',
            'Wichtigster Unterschied': 'Beide Aufgaben in einer kostenpflichtigen Mac-App',
          },
          {
            App: '[Parrot](/de/power-local-llm/parrot-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Rolle: 'Nur Vorlesen',
            'Wichtigster Unterschied': 'Kostenlos und quelloffen; kein Diktat',
          },
          {
            App: '[Voicebox](/de/power-local-llm/voicebox-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Rolle: 'Sprachstudio mit Diktat',
            'Wichtigster Unterschied': 'Zusätzlich Stimmklonen und ein MCP-Server',
          },
          {
            App: '[Weesper Neon Flow](/de/power-local-llm/weesper-neon-flow-review)',
            Plattformen: 'Mac, Windows',
            'Preis und Lizenz': 'Testphase, dann 5 €/Monat oder 99 € einmalig',
            Rolle: 'Diktat per Tastenkürzel',
            'Wichtigster Unterschied': 'Whisper auf dem Gerät; zusätzlich Windows, kein Vorlesen',
          },
          {
            App: '[Sprich](/de/power-local-llm/sprich-review)',
            Plattformen: 'Mac',
            'Preis und Lizenz': 'Freemium, proprietär',
            Rolle: 'Diktat für den Mac',
            'Wichtigster Unterschied': 'Auf Deutsch ausgerichtet, mit Gratis-Tarif; kein Vorlesen',
          },
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'Mac',
            'Preis und Lizenz': 'Freemium, proprietär',
            Rolle: 'Mac-Transkriptions-App',
            'Wichtigster Unterschied': 'Zuerst für Dateien und Meetings gedacht',
          },
        ],
        note: 'Angaben zu Plattformen, Preisen und Funktionen von Drittanbieter-Apps ändern sich häufig. Prüfen Sie die aktuellen Details auf der Seite des jeweiligen Projekts, bevor Sie entscheiden.',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Der Entwickler von Univocal hat die folgende Notiz geliefert. Sie wird als seine eigenen Worte wiedergegeben, nicht als unabhängige redaktionelle Einschätzung von PromptQuorum; PromptQuorum hat diese Angaben nicht überprüft und die Safari-Erweiterung, die laut Entwickler im November 2026 noch nicht veröffentlicht war, nicht getestet:',
          '„Ich mische oft Englisch und Koreanisch im selben Satz. Ich habe Univocal gebaut, weil ich so diktieren wollte, wie ich spreche, und mir dann anhören wollte, was ich geschrieben habe.“',
          '„Ich hatte getrennte Abos fürs Diktieren und fürs Vorlesen bezahlt. Mit Univocal wollte ich beides in einer Mac-App haben. Man diktiert dorthin, wo der Cursor steht, und kann mitten im Satz die Sprache wechseln. Markierter oder kopierter Text landet in einem einheitlichen Lesefenster, das jedes Wort beim Vorlesen hervorhebt. Die Sprachverarbeitung bleibt auf dem Mac und funktioniert nach der Ersteinrichtung offline.“',
          '„In Entwicklung ist eine Safari-Erweiterung, mit der man Seiten zum Vorlesen an Univocal schicken kann. Sie ist noch nicht veröffentlicht.“',
        ],
        note: '— Der Entwickler von Univocal',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen Univocal geeignet ist',
        items: [
          '**Mac-Nutzer, die zuhören und diktieren.** Vorlesen und Diktat teilen sich eine App und eine Lizenz.',
          '**Menschen, die Cloud-Sprachdienste meiden.** Beide Funktionen laufen laut Hersteller auf dem Mac.',
          '**Mehrsprachige Nutzer.** 32 Sprachen für Vorlesen und Diktat.',
          '**Käufer, die lieber einmal zahlen.** Ein Abo wird nicht angeboten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen Univocal nicht geeignet ist',
        items: [
          '**Nutzer von Intel-Macs, Windows, iPhone und Android.** Es gibt nur einen Build für Apple-silicon-Macs.',
          '**Alle, die prüfbare Software brauchen.** Es wurde kein Quellcode gefunden, und die Datenschutzaussagen lassen sich nicht einsehen.',
          '**Alle, die kostenlose Software wollen.** Nach der Testphase ist sie kostenpflichtig; Parrot ist zum Vorlesen kostenlos und Voicebox für beides.',
          '**Alle, die völlig ohne Internet arbeiten müssen.** Der erste Start braucht etwa 1,2 GB an Downloads.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Univocal offline?',
            a: 'Laut Kaufseite funktioniert das Diktat nach dem Download beim ersten Start offline. Die Datenschutzerklärung sagt, Univocal laufe weiter, wenn der Lizenzdienst nicht erreichbar ist; sie sollte die Nutzung offline also nicht blockieren. PromptQuorum hat es nicht offline getestet.',
          },
          {
            q: 'Wird meine Stimme in die Cloud gesendet?',
            a: 'Laut Datenschutzerklärung wird nichts, was Sie diktieren oder vorlesen lassen, irgendwohin gesendet. Unter macOS 26 nutzt die Live-Eingabe zusätzlich Apples Spracherkennung auf dem Gerät. Der Code ist nicht veröffentlicht, und PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
          {
            q: 'Welches Sprachmodell nutzt Univocal?',
            a: 'Die Seiten nennen Kokoro-Stimmen zum Vorlesen. Die Lizenzbedingungen nennen whisper.cpp und OpenAI-Whisper-Gewichte unter den Drittkomponenten und Supertonic 3 als Sprachsynthese-Modell für Koreanisch und einige weitere Sprachen, sagen aber nicht, welches Modell das Diktat übernimmt; Parakeet wird nicht erwähnt.',
          },
          {
            q: 'Kann ich eine Lizenz auf mehreren Macs nutzen?',
            a: 'Ja, auf bis zu drei; laut Kaufseite lässt sich ein Mac in den Einstellungen von der Lizenz entfernen.',
          },
          {
            q: 'Wer entwickelt Univocal?',
            a: 'NarNar Labs LLC, laut ihren Lizenzbedingungen eine Limited Liability Company aus Pennsylvania (USA). Einen Gründer nennen die Seiten nicht.',
          },
          {
            q: 'Worin unterscheidet sich Univocal vom Diktieren und Sprechen von Auswahl in macOS?',
            a: 'Die Support-Seiten von Apple, gelesen am 22. Dezember 2026, beschreiben beide Funktionen als Teil von macOS: Diktieren in den Tastatureinstellungen und „Auswahl sprechen“ unter Bedienungshilfen, standardmäßig mit Option-Esc. Beide gehören ohne Aufpreis zu macOS. Univocal ist eine eigene, kostenpflichtige App; die Qualität beider Ansätze hat PromptQuorum nicht verglichen.',
          },
          {
            q: 'Kann Univocal Audiodateien oder Meetings transkribieren?',
            a: 'Die am 22. Dezember 2026 gelesenen Seiten beschreiben Live-Diktat in die aktive App und das Vorlesen von Text, nicht aber die Transkription von Dateien oder Meetings. MacWhisper in der Tabelle oben ist zuerst für Dateien und Meetings gebaut.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Univocal passt, wenn Sie einen Apple-silicon-Mac haben, Text-to-Speech und Diktat in einer App möchten, in der laut Hersteller alles auf Ihrem eigenen Computer läuft, und bereit sind, einmalig für Software ohne veröffentlichten Quellcode zu zahlen. Es gibt eine 14-tägige Testphase, einen einmaligen Preis und ein sehr aktuelles Release.',
          'Die Einschränkungen betreffen Umfang und Überprüfbarkeit: keine Version für Intel, Windows oder Mobilgeräte, kein veröffentlichter Code, ein nicht genanntes Diktiermodell und Datenschutzaussagen, die PromptQuorum nicht prüfen konnte. Nutzen Sie die Testphase vor dem Kauf.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Univocal](https://univocalapp.com/) — Funktionen, Sprachen und Voraussetzungen.',
          '[Download und erster Start](https://univocalapp.com/downloading/) — Name der Installationsdatei und Einrichtung.',
          '[Kaufseite](https://univocalapp.com/purchase/) — Preis, Testphase, Lizenz- und Rückgabebedingungen.',
          '[Änderungsprotokoll](https://univocalapp.com/changelog/) — Versionsverlauf; Version 0.3.41 vom 19. Dezember 2026, gelesen am 22. Dezember 2026.',
          '[Lizenzbedingungen](https://univocalapp.com/terms/) — Rechtsträger, anwendbares Recht, Drittkomponenten, gelesen am 22. Dezember 2026.',
          '[Apple Support: Diktieren am Mac](https://support.apple.com/de-de/guide/mac-help/mh40584/mac) und [Auswahl sprechen](https://support.apple.com/de-de/guide/mac-help/mh27448/mac) — die in macOS integrierten Funktionen, gelesen am 22. Dezember 2026.',
          '[Datenschutzerklärung](https://univocalapp.com/privacy/) — Umgang mit Daten und Netzwerk-Hosts.',
          '[Seite mit Alternativen](https://univocalapp.com/alternatives/) — Kürzel, Berechtigungen und die eigenen Vergleiche des Herstellers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Univocal Praxistest](/de/power-local-llm/univocal-hands-on-test) — eine erste Sitzung auf einem M4-Pro-Mac mit 24 GB: Das Diktieren funktionierte auf Englisch, Französisch und Deutsch, das Vorlesen markierten Textes startete nicht; jede Aussage ist danach gekennzeichnet, wie sie belegt ist.',
          '[Lokale Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Text-to-Speech, Spracherkennung und Sprachassistenten nebeneinander.',
          '[Parrot Rezension](/de/power-local-llm/parrot-review) — eine kostenlose Offline-Vorlese-App für drei Desktop-Systeme.',
          '[Voicebox Rezension](/de/power-local-llm/voicebox-review) — ein kostenloses Sprachstudio mit Diktat und Stimmklonen.',
          '[Weesper Neon Flow Rezension](/de/power-local-llm/weesper-neon-flow-review) — kostenpflichtiges Offline-Diktat für Mac und Windows.',
          '[Das beste lokale Text-to-Speech auf dem Mac](/de/power-local-llm/best-local-tts-mac) — Vorlese-Optionen für Apple Silicon.',
          '[Das vollständige Local LLM Software Directory](/de/directory) — ein breiteres Verzeichnis lokaler KI-Werkzeuge über Plattformen hinweg.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-fr.webp',
    title: "Avis sur Univocal : lecture à voix haute et dictée sur Mac",
    seoTitle: "Avis sur Univocal : lecture vocale et dictée Mac",
    intro: "Univocal est une application Mac payante qui remplit deux fonctions avec une seule installation : elle lit à voix haute le texte sélectionné et saisit ce que vous dictez dans l'application où se trouve le curseur. Selon son éditeur, les deux fonctions s'exécutent sur votre propre Mac Apple silicon. Cet avis résume ce que documentent le site de l'éditeur, son journal des modifications et sa politique de confidentialité, ce qu'ils omettent, et comment Univocal se compare aux autres outils vocaux du répertoire.",
    metaDescription: "Avis sur Univocal : lecture à voix haute et dictée sur Mac, exécutées sur votre Mac selon l'éditeur. 39 $ une fois après 14 jours d'essai. Test lié.",
    twitterDescription: "Avis sur Univocal : une seule application Mac pour lire du texte à voix haute et dicter, traitée sur votre propre Mac selon l'éditeur. Prix, confidentialité, limites et alternatives.",
    audience: "Utilisateurs de Mac qui veulent la synthèse vocale et la dictée dans une seule application, sans service cloud ni abonnement — couvre le prix, l'installation, la confidentialité, les limites et les alternatives.",
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'avis univocal',
      'application mac univocal',
      'lecture à voix haute et dictée mac',
      'synthèse vocale locale mac',
      'dictée hors ligne mac apple silicon',
      'reconnaissance vocale privée mac',
      'synthèse vocale et dictée dans une seule application',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: "**Univocal est une application Mac, sans code source publié, qui lit le texte sélectionné à voix haute et saisit votre dictée ; selon son éditeur, tout s'exécute sur votre Mac Apple silicon.** 39 $ une fois après 14 jours d'essai ; version 0.3.41 du 19 décembre 2026.",
    quickAnswerTop: {
      fr: {
        question: "Univocal est-elle une application locale de lecture à voix haute et de dictée ?",
        answer: "Selon son éditeur, oui : les deux sens s'exécutent sur votre Mac, et rien de ce que vous dictez ou lisez n'est envoyé ailleurs. Le premier lancement télécharge tout de même environ 1,2 Go de logiciels et de modèles vocaux, et les vérifications de licence et de mise à jour utilisent Internet. Le code n'est pas publié et PromptQuorum n'a pas inspecté le trafic réseau : l'affirmation est celle de l'éditeur.",
        bullets: [
          "Sélectionnez du texte et appuyez sur Option-Shift-R pour l'entendre ; maintenez la touche Option droite pour dicter. Les deux raccourcis sont modifiables.",
          "Tarifs : 39 $ une fois, une licence pour jusqu'à trois Mac, un essai de 14 jours sans carte ni compte, et un remboursement sous 30 jours. Un prix de fin d'année de 27,30 $ est indiqué jusqu'au 31 décembre.",
          "Le site cite les voix Kokoro et, sous macOS 26, la reconnaissance vocale sur l'appareil d'Apple pour la saisie en direct, mais pas le modèle de dictée.",
          "Mac Apple silicon avec macOS 14 ou ultérieur uniquement ; pas de version Intel, Windows, iPhone ni Android.",
          "Univocal Connect permet à d'autres applications locales d'envoyer du texte à lire ; un plugin Obsidian et une extension pour navigateurs Chromium sont mentionnées.",
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir Univocal', anchor: 'get-it' },
      { label: "Univocal en un coup d'œil", anchor: 'at-a-glance' },
      { label: "Ce qu'est Univocal", anchor: 'what-is-univocal' },
      { label: 'Premiers pas', anchor: 'how-to-get-started' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Modèles et matériel', anchor: 'models-hardware' },
      { label: 'Confidentialité, licence et coût', anchor: 'privacy' },
      { label: 'Compromis : avantages et limites', anchor: 'tradeoffs' },
      { label: 'Univocal face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'Pour qui Univocal est adaptée', anchor: 'who-should-use' },
      { label: "Pour qui Univocal n'est pas adaptée", anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: "Univocal est une application Mac payante qui réunit la synthèse vocale et la dictée et, selon son éditeur, traite les deux sur votre propre Mac plutôt que dans un service cloud.",
          },
          {
            type: 'plain-terms',
            text: "Imaginez deux touches sur votre clavier : l'une fait lire au Mac ce que vous avez sélectionné, l'autre transforme ce que vous dites en texte saisi, et l'éditeur affirme qu'aucune n'envoie votre voix ou votre texte ailleurs.",
          },
        ],
        items: [
          "Affirmation locale : les deux sens s'exécutent sur le Mac ; le téléchargement du premier lancement, les vérifications de licence et les vérifications quotidiennes de mise à jour utilisent tout de même Internet.",
          "Licence et éditeur : propriétaire, publiée par NarNar Labs LLC, que ses conditions de licence présentent comme une société à responsabilité limitée de Pennsylvanie (États-Unis) ; aucun dépôt de code source n'a été trouvé.",
          "Prix : 39 $ une fois avec un essai de 14 jours ; un prix de fin d'année de 27,30 $ est indiqué jusqu'au 31 décembre.",
          "Maintenance : le journal des modifications indique la version 0.3.41 du 19 décembre 2026, avec des publications depuis la 0.3.0 du 29 juillet 2026.",
          "Lacunes : Apple silicon et macOS 14 ou ultérieur uniquement, aucun modèle de dictée nommé, et rien dans les pages sur la signature du code.",
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Obtenir Univocal',
        content: [
          "**Univocal s'installe comme n'importe quelle application Mac, aucun terminal n'est nécessaire.** Le lien de téléchargement officiel fournit une image disque, et les modèles vocaux sont récupérés au premier lancement.",
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            Plateforme: 'Mac',
            'Où la trouver': '[Télécharger pour Mac](https://univocalapp.com/download) — .dmg, Apple silicon, macOS 14 ou ultérieur',
          },
          {
            Plateforme: 'Essai gratuit (14 jours)',
            'Où la trouver': '[Page d\'achat](https://univocalapp.com/purchase/) — produit complet, sans carte bancaire, sans compte',
          },
          {
            Plateforme: "Guide d'installation",
            'Où la trouver': '[Téléchargement et premier lancement](https://univocalapp.com/downloading/)',
          },
          {
            Plateforme: 'Notes de version',
            'Où la trouver': '[Journal des modifications](https://univocalapp.com/changelog/)',
          },
          {
            Plateforme: 'Site web',
            'Où la trouver': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            Plateforme: 'Politique de confidentialité',
            'Où la trouver': '[Politique de confidentialité d\'Univocal](https://univocalapp.com/privacy/)',
          },
          {
            Plateforme: 'Code source',
            'Où la trouver': 'Aucun dépôt de code source trouvé',
          },
        ],
        note: "Le site ne propose qu'une version Mac. Windows, iOS et Android n'apparaissent que dans un formulaire de notification, et les Mac Intel ne sont pas pris en charge.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: "Univocal en un coup d'œil",
        columns: ['Attribut', 'Univocal'],
        rows: [
          { Attribut: 'Plateforme', Univocal: 'macOS 14+, Apple silicon uniquement' },
          { Attribut: 'Prix', Univocal: '39 $ une fois ; essai de 14 jours' },
          { Attribut: 'Licence', Univocal: 'Propriétaire ; aucun code source trouvé' },
          { Attribut: 'Exécution', Univocal: 'Sur votre Mac ; Internet pour les téléchargements et les vérifications' },
          { Attribut: 'Langues', Univocal: '32 pour la dictée et la lecture (page d\'accueil)' },
          { Attribut: 'Transcription en temps réel', Univocal: 'Saisie en direct pendant que vous parlez (journal 0.3.17)' },
          { Attribut: 'Clonage de voix', Univocal: 'Non précisé' },
          { Attribut: 'Étiquettes de locuteurs', Univocal: 'Non précisé' },
          { Attribut: 'Serveur API local', Univocal: 'Non précisé ; Univocal Connect pour les applications locales' },
        ],
        note: "Les attributs suivent les comparaisons de reconnaissance vocale et de synthèse vocale utilisées dans le Répertoire des logiciels de LLM locaux. Une absence de mention sur le site signifie « inconnu », pas « non pris en charge ».",
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: "Ce qu'est Univocal",
        content: [
          "**Univocal est un utilitaire vocal à deux fonctions : la lecture à voix haute et la dictée.** Vous sélectionnez du texte et appuyez sur un raccourci pour l'entendre, ou vous maintenez une touche, parlez et relâchez pour que le texte soit saisi au curseur, par exemple dans un client de messagerie, une note ou une discussion.",
          "Elle est publiée par NarNar Labs LLC. Selon ses conditions de licence, c'est une société à responsabilité limitée de Pennsylvanie (États-Unis), et le droit de Pennsylvanie régit ces conditions ; les pages de l'éditeur ne nomment ni fondateur ni adresse postale, seulement une adresse e-mail d'assistance. Cet avis s'appuie sur les pages citées dans les Sources ; PromptQuorum a aussi mené une session de première main sur un Mac M4 Pro de 24 Go avec la version 0.3.33 (voir « À lire aussi »), un premier aperçu et non une évaluation complète : la dictée a fonctionné en anglais, en français et en allemand, la lecture à voix haute du texte sélectionné ne s'est pas lancée. Les versions ultérieures n'étaient pas dans cette session. La qualité des voix, la précision et la vitesse ne sont donc toujours pas notées ici.",
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Premiers pas',
        content: [
          "**La mise en route tient en une installation, un téléchargement au premier lancement et deux raccourcis.** Les étapes suivent la page d'installation et le journal des modifications de l'éditeur.",
        ],
        numberedItems: [
          {
            title: "Installer l'application",
            whyItMatters: "Ouvrez le .dmg téléchargé, déplacez Univocal dans Applications et lancez l'essai de 14 jours ; ni carte bancaire ni compte ne sont nécessaires.",
          },
          {
            title: 'Laisser le premier lancement se terminer',
            whyItMatters: "L'application télécharge environ 1,2 Go de logiciels et de modèles vocaux. La version 0.3.11 a ajouté la possibilité de commencer à l'utiliser avant la fin du téléchargement.",
          },
          {
            title: 'Accorder les autorisations macOS',
            whyItMatters: "La dictée exige l'autorisation Microphone et l'autorisation Accessibilité, et la lecture du texte sélectionné exige l'autorisation Accessibilité, selon l'éditeur.",
          },
          {
            title: 'Lire et dicter',
            whyItMatters: "Sélectionnez du texte et appuyez sur Option-Shift-R pour l'entendre, ou maintenez la touche Option droite et parlez. Les deux raccourcis par défaut sont modifiables.",
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          "**L'ensemble des fonctions est centré sur la lecture et la dictée privées dans n'importe quelle application Mac.** Tout ce qui suit provient du site, de la page de confidentialité et du journal des modifications.",
        ],
        items: [
          "**Lecture à voix haute.** Le texte sélectionné est lu avec une mise en évidence mot à mot ; sans sélection, l'application lit le dernier texte copié. La vitesse monte jusqu'à 4x depuis la version 0.3.16.",
          "**Dictée.** Le texte arrive au curseur, avec ponctuation, majuscules et sauts de paragraphe déduits pendant que vous parlez ; saisie en direct depuis la version 0.3.17, désactivée par défaut pour les nouvelles installations depuis la version 0.3.28.",
          "**32 langues.** La lecture et la dictée partagent la même liste de langues, et le journal des modifications décrit une dictée en plusieurs langues mélangées.",
          "**Pages web.** Le journal des modifications mentionne la lecture depuis Safari (0.3.34), la lecture de pages web avec le raccourci de lecture (0.3.35) et davantage de navigateurs pris en charge (0.3.38) ; il cite aussi un plugin Zotero et PreviewMD à télécharger depuis les réglages (0.3.34).",
          "**Univocal Connect.** D'autres applications locales peuvent envoyer du texte à lire ; un plugin Obsidian et une extension de lecture à voix haute pour Chrome, Edge, Brave, Vivaldi et Arc sont mentionnées.",
          "**Historique.** Selon la page de confidentialité, les 20 dernières dictées et les 10 derniers textes lus à voix haute sont conservés sur le Mac ; le texte lu via Connect n'y est pas ajouté.",
          "**Langues de l'interface.** Le journal des modifications (0.3.22) mentionne des traductions en japonais, chinois, coréen et espagnol ; des interfaces en allemand et en français n'ont pas été confirmées sur les pages lues.",
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Modèles et matériel',
        content: [
          "**L'éditeur cite Kokoro pour les voix de lecture et SpeechAnalyzer d'Apple pour un brouillon en direct sous macOS 26, mais ne nomme pas son modèle de dictée.** La page de confidentialité indique que les logiciels vocaux proviennent de PyPI et les modèles de Hugging Face, pour environ 1,2 Go au total, et qu'un moteur local écoute sur le Mac à l'adresse 127.0.0.1:8787. Les conditions de licence citent whisper.cpp et les poids OpenAI Whisper parmi les composants tiers et Supertonic 3 comme modèle de synthèse vocale pour le coréen et d'autres langues, sans dire quel modèle assure la dictée ; Parakeet n'est pas mentionné.",
          "La configuration requise est un Mac Apple silicon et macOS 14 ou ultérieur. Certaines langues de lecture, dont le coréen et l'allemand, téléchargent environ 400 Mo de plus à la première utilisation. Aucune valeur de RAM et aucune mesure de vitesse ou de précision ne sont publiées.",
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité, licence et coût',
        content: [
          "**La page de confidentialité indique que rien de ce que vous dictez ou lisez n'est envoyé ailleurs, et que l'application n'a ni compte, ni analyse d'usage, ni rapport de plantage.** Internet intervient tout de même ailleurs : téléchargements depuis PyPI, Hugging Face et, si le Mac n'a pas Python, GitHub ; une activation de licence qui envoie la clé de licence et le nom du Mac au serveur de l'éditeur (univocalapp.com), sans vérification pendant l'essai ; et une vérification quotidienne de mise à jour auprès du site de l'éditeur. Selon la page de confidentialité, une clé non reconnue peut être envoyée une fois à Lemon Squeezy pour consultation jusqu'au 31 mars 2027, et un serveur injoignable ne vous bloque pas. Les rapports de problème ne sont envoyés que lorsque vous appuyez sur Envoyer le rapport. Le site web, contrairement à l'application, utilise Cloudflare Web Analytics. Le code n'est pas publié et PromptQuorum n'a pas examiné le trafic réseau : ces déclarations sont celles de l'éditeur.",
          "C'est un produit payant et propriétaire : 39 $ une fois, une licence pour jusqu'à trois Mac, un essai de 14 jours et un remboursement sous 30 jours. La page d'achat, lue le 22 décembre 2026, indique aussi un prix de fin d'année de 27,30 $ au lieu de 39 $ jusqu'au 31 décembre, sans préciser l'année ; les anciens codes de lancement et Black Friday n'y figurent plus. Consultez la page pour connaître le prix au moment de l'achat. Les comparaisons de l'éditeur avec d'autres applications sur son propre site sont des affirmations de l'éditeur et n'ont pas été vérifiées ici.",
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages et limites',
        columns: ['Avantage', "Ce que cela donne à l'usage", 'Limite / réserve'],
        rows: [
          {
            Avantage: 'Lecture et dictée dans une seule application',
            "Ce que cela donne à l'usage": 'Une installation, une licence et un historique au lieu de deux outils.',
            'Limite / réserve': 'Mac uniquement ; pas de version Intel, Windows ni mobile.',
          },
          {
            Avantage: 'Traitement sur votre Mac',
            "Ce que cela donne à l'usage": "La voix et le texte restent sur la machine, selon l'éditeur.",
            'Limite / réserve': "Code fermé, l'affirmation ne peut pas être vérifiée ; le premier lancement exige environ 1,2 Go de téléchargements.",
          },
          {
            Avantage: 'Prix unique',
            "Ce que cela donne à l'usage": '39 $ une fois, jusqu\'à trois Mac, sans abonnement.',
            'Limite / réserve': 'Prix public 39 $ ; 27,30 $ jusqu\'au 31 décembre.',
          },
          {
            Avantage: '32 langues',
            "Ce que cela donne à l'usage": 'Lire et dicter dans de nombreuses langues, y compris une dictée en langues mélangées.',
            'Limite / réserve': "Aucune donnée de qualité par langue ; le modèle de dictée n'est pas nommé.",
          },
          {
            Avantage: "Connexions à d'autres applications",
            "Ce que cela donne à l'usage": 'Obsidian, des pages web et une extension peuvent envoyer du texte.',
            'Limite / réserve': "D'après la page de confidentialité, l'extension s'exécute sur toutes les pages web ; lisez d'abord ses autorisations.",
          },
          {
            Avantage: 'Versions fréquentes',
            "Ce que cela donne à l'usage": 'La version 0.3.41 est datée du 19 décembre 2026.',
            'Limite / réserve': "Version 0.x ; la plus ancienne entrée du journal des modifications est la 0.3.0 du 29 juillet 2026, l'application semble donc jeune.",
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal face aux alternatives',
        content: [
          "Voici les outils vocaux les plus proches du répertoire : une application de lecture à voix haute gratuite, un studio gratuit qui remplit les deux fonctions et trois applications de dictée pour Mac.",
        ],
        columns: ['Application', 'Plateformes', 'Prix et licence', 'Rôle', 'Différence clé'],
        rows: [
          {
            Application: 'Univocal',
            Plateformes: 'Mac',
            'Prix et licence': '39 $ une fois, propriétaire',
            Rôle: 'Lecture à voix haute et dictée',
            'Différence clé': 'Les deux fonctions dans une seule application Mac payante',
          },
          {
            Application: '[Parrot](/fr/power-local-llm/parrot-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix et licence': 'Gratuit, MIT',
            Rôle: 'Lecture à voix haute uniquement',
            'Différence clé': 'Libre et gratuite ; pas de dictée',
          },
          {
            Application: '[Voicebox](/fr/power-local-llm/voicebox-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix et licence': 'Gratuit, MIT',
            Rôle: 'Studio vocal avec dictée',
            'Différence clé': 'Ajoute le clonage de voix et un serveur MCP',
          },
          {
            Application: '[Weesper Neon Flow](/fr/power-local-llm/weesper-neon-flow-review)',
            Plateformes: 'Mac, Windows',
            'Prix et licence': 'Essai, puis 5 €/mois ou 99 € une fois',
            Rôle: 'Dictée par raccourci',
            'Différence clé': 'Whisper sur l\'appareil ; ajoute Windows, pas de lecture',
          },
          {
            Application: '[Sprich](/fr/power-local-llm/sprich-review)',
            Plateformes: 'Mac',
            'Prix et licence': 'Freemium, propriétaire',
            Rôle: 'Dictée sur Mac',
            'Différence clé': "Pensée d'abord pour l'allemand, avec offre gratuite ; pas de lecture",
          },
          {
            Application: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'Mac',
            'Prix et licence': 'Freemium, propriétaire',
            Rôle: 'Application de transcription pour Mac',
            'Différence clé': "Conçue d'abord pour les fichiers et les réunions",
          },
        ],
        note: "Les plateformes, les prix et les fonctions des applications tierces changent fréquemment. Vérifiez les détails actuels sur la page de chaque projet avant de décider.",
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Le développeur d\'Univocal a fourni la note ci-dessous. Elle est présentée comme ses propres mots, et non comme l\'évaluation éditoriale indépendante de PromptQuorum ; PromptQuorum n\'a pas vérifié ces affirmations et n\'a pas testé l\'extension Safari, qui n\'était pas encore sortie en novembre 2026 selon lui :',
          '« Je mélange souvent l\'anglais et le coréen dans la même phrase. J\'ai créé Univocal parce que je voulais dicter comme je parle, puis réécouter ce que j\'avais écrit. »',
          '« Je payais des abonnements séparés pour la dictée et pour la lecture. Avec Univocal, je voulais les deux dans une seule application Mac. On dicte là où se trouve le curseur et l\'on peut changer de langue au milieu d\'une phrase. Le texte sélectionné ou copié arrive dans un panneau de lecture homogène qui surligne chaque mot au moment où il est prononcé. Le traitement de la voix reste sur le Mac et fonctionne hors ligne après la configuration initiale. »',
          '« Une extension Safari est en cours de développement : elle permettra d\'envoyer des pages à Univocal pour les faire lire. Elle n\'est pas encore sortie. »',
        ],
        note: '— Le développeur d\'Univocal',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui Univocal est adaptée',
        items: [
          "**Utilisateurs de Mac qui écoutent et dictent.** La lecture et la dictée partagent une seule application et une seule licence.",
          "**Personnes qui évitent les services vocaux cloud.** Les deux fonctions s'exécutent sur le Mac, selon l'éditeur.",
          "**Utilisateurs multilingues.** 32 langues pour la lecture et la dictée.",
          "**Acheteurs qui préfèrent payer une seule fois.** Aucun abonnement n'est proposé.",
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: "Pour qui Univocal n'est pas adaptée",
        items: [
          "**Utilisateurs de Mac Intel, de Windows, d'iPhone et d'Android.** Seule une version pour Mac Apple silicon existe.",
          "**Quiconque a besoin d'un logiciel auditable.** Aucun code source n'a été trouvé et les affirmations de confidentialité ne peuvent pas être inspectées.",
          "**Quiconque veut un logiciel gratuit.** Après l'essai, elle est payante ; Parrot est gratuit pour la lecture et Voicebox est gratuit pour les deux.",
          "**Quiconque doit travailler sans aucune connexion Internet.** Le premier lancement exige environ 1,2 Go de téléchargements.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Univocal fonctionne-t-elle hors ligne ?',
            a: "La page d'achat indique que la dictée fonctionne hors ligne après le téléchargement du premier lancement. La page de confidentialité indique qu'Univocal continue de fonctionner si le service de licence est injoignable ; elle ne devrait donc pas bloquer l'usage hors ligne. PromptQuorum ne l'a pas testée hors ligne.",
          },
          {
            q: 'Ma voix est-elle envoyée dans le cloud ?',
            a: "La page de confidentialité indique que rien de ce que vous dictez ou lisez n'est envoyé ailleurs. Sous macOS 26, la saisie en direct utilise aussi la reconnaissance vocale sur l'appareil d'Apple. Le code n'est pas publié et PromptQuorum n'a pas inspecté le trafic réseau.",
          },
          {
            q: "Quel modèle vocal Univocal utilise-t-elle ?",
            a: "Les pages citent les voix Kokoro pour la lecture. Les conditions de licence citent whisper.cpp et les poids OpenAI Whisper parmi les composants tiers et Supertonic 3 comme modèle de synthèse vocale pour le coréen et d'autres langues, sans dire quel modèle assure la dictée ; Parakeet n'est pas mentionné.",
          },
          {
            q: 'Puis-je utiliser une licence sur plusieurs Mac ?',
            a: "Oui, jusqu'à trois ; un Mac peut être retiré de la licence dans les Réglages, d'après la page d'achat.",
          },
          {
            q: 'Qui édite Univocal ?',
            a: "NarNar Labs LLC, que ses conditions de licence présentent comme une société à responsabilité limitée de Pennsylvanie (États-Unis). Les pages ne nomment pas de fondateur.",
          },
          {
            q: "En quoi Univocal diffère-t-elle de la dictée et de la lecture de sélection de macOS ?",
            a: "Les pages d'assistance d'Apple, lues le 22 décembre 2026, décrivent les deux fonctions comme intégrées à macOS : la dictée dans les réglages Clavier, et la lecture de la sélection dans Accessibilité, avec Option-Échap comme raccourci par défaut. Les deux sont fournies avec macOS sans frais supplémentaires. Univocal est une application payante distincte ; PromptQuorum n'a pas comparé la qualité des deux approches.",
          },
          {
            q: "Univocal peut-elle transcrire des fichiers audio ou des réunions ?",
            a: "Les pages lues le 22 décembre 2026 décrivent la dictée en direct dans l'application active et la lecture de texte à voix haute, mais pas la transcription de fichiers ou de réunions. MacWhisper, dans le tableau ci-dessus, est conçue d'abord pour les fichiers et les réunions.",
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          "Univocal convient si vous avez un Mac Apple silicon, voulez la synthèse vocale et la dictée dans une seule application où, selon l'éditeur, tout s'exécute sur votre propre ordinateur, et acceptez de payer une fois pour un logiciel dont le code source n'est pas publié. Elle propose un essai de 14 jours, un prix unique et une version très récente.",
          "Les réserves tiennent à la portée et à la vérifiabilité : pas de version Intel, Windows ni mobile, pas de code publié, un modèle de dictée non nommé, et des affirmations de confidentialité que PromptQuorum n'a pas pu vérifier. Utilisez l'essai avant d'acheter.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          "[Site d'Univocal](https://univocalapp.com/) — fonctions, langues et configuration requise.",
          '[Téléchargement et premier lancement](https://univocalapp.com/downloading/) — nom du fichier d\'installation et mise en route.',
          "[Page d'achat](https://univocalapp.com/purchase/) — prix, essai, licence et conditions de remboursement.",
          '[Journal des modifications](https://univocalapp.com/changelog/) — historique des versions ; version 0.3.41 datée du 19 décembre 2026, lue le 22 décembre 2026.',
          '[Conditions de licence](https://univocalapp.com/terms/) — entité juridique, droit applicable, composants tiers, lues le 22 décembre 2026.',
          '[Assistance Apple : dictée sur Mac](https://support.apple.com/fr-fr/guide/mac-help/mh40584/mac) et [lecture de la sélection](https://support.apple.com/fr-fr/guide/mac-help/mh27448/mac) — les fonctions intégrées à macOS, lues le 22 décembre 2026.',
          '[Politique de confidentialité](https://univocalapp.com/privacy/) — traitement des données et serveurs réseau.',
          "[Page des alternatives](https://univocalapp.com/alternatives/) — raccourcis, autorisations et comparaisons de l'éditeur lui-même.",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test pratique d\'Univocal](/fr/power-local-llm/univocal-hands-on-test) — une première session sur un Mac M4 Pro de 24 Go : la dictée a fonctionné en anglais, en français et en allemand, la lecture à voix haute du texte sélectionné ne s\'est pas lancée ; chaque affirmation est étiquetée selon la façon dont elle est établie.',
          '[Outils vocaux locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — synthèse vocale, reconnaissance vocale et agents vocaux côte à côte.',
          '[Avis sur Parrot](/fr/power-local-llm/parrot-review) — une application de lecture à voix haute hors ligne et gratuite pour trois systèmes de bureau.',
          '[Avis sur Voicebox](/fr/power-local-llm/voicebox-review) — un studio vocal gratuit avec dictée et clonage de voix.',
          '[Avis sur Weesper Neon Flow](/fr/power-local-llm/weesper-neon-flow-review) — dictée hors ligne payante pour Mac et Windows.',
          '[Meilleure synthèse vocale locale sur Mac](/fr/power-local-llm/best-local-tts-mac) — des options de lecture à voix haute pour Apple silicon.',
          "[Le répertoire complet des logiciels de LLM locaux](/fr/directory) — un répertoire plus large des outils d'IA locale, toutes plateformes.",
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-ja.webp',
    title: 'Univocal レビュー：Macで使える読み上げ・音声入力アプリ',
    seoTitle: 'Univocal レビュー：Mac向け読み上げ・音声入力アプリ',
    intro: 'Univocalは、1回のインストールで2つの役割をこなす有料のMacアプリです。選択したテキストを読み上げ、話した内容をカーソルのあるアプリに入力します。開発元によると、どちらもお使いのApple Silicon搭載Mac上で動作します。このレビューでは、開発元の公式サイト、変更履歴、プライバシーポリシーに記載されている点、記載がない点、ディレクトリ内の他の音声ツールとの比較をまとめます。',
    metaDescription: 'Univocalのレビュー：開発元によるとMac上で動く読み上げ・音声入力アプリ。14日間の体験後は$39の買い切り。Apple Silicon専用。ハンズオンテストへのリンクあり。',
    twitterDescription: 'Univocalのレビュー：開発元によるとMac上で処理される、読み上げと音声入力を1つにまとめたMacアプリ。価格、プライバシー、制限、代替ツールを解説します。',
    audience: 'クラウドサービスやサブスクリプションなしで、読み上げと音声入力を1つのアプリで使いたいMacユーザー向け。価格、インストール、プライバシー、制限、代替ツールを扱います。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'univocal レビュー',
      'univocal mac アプリ',
      'mac 読み上げ 音声入力',
      'ローカル 音声合成 mac',
      'オフライン 音声入力 mac apple silicon',
      'プライベート 音声認識 mac',
      '音声合成 音声認識 1つのアプリ',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocalは、選択したテキストを読み上げ、話した内容を入力するソースコードが公開されていないMacアプリです。開発元によると、どちらもお使いのApple Silicon搭載Mac上で動作し、外部には何も送信されません。** 14日間の無料体験後は$39の買い切りで、サブスクリプションはありません。変更履歴に載っている最新リリースは2026年12月19日のバージョン0.3.41です。1回だけ行った実機セッションは、リンク先のハンズオンテストにあります。',
    quickAnswerTop: {
      ja: {
        question: 'Univocalはローカルで動く読み上げ・音声入力アプリですか？',
        answer: '開発元によると、はい。読み上げも音声入力もMac上で動作し、話した内容や読み上げたテキストはどこにも送信されません。ただし、初回起動時に約1.2GBの音声ソフトウェアとモデルをダウンロードし、ライセンス確認とアップデート確認にはインターネットが使われます。コードは非公開で、PromptQuorumはネットワーク通信を調べていないため、この主張は開発元自身によるものです。',
        bullets: [
          'テキストを選択してOption-Shift-Rを押すと読み上げ、右Optionキーを押したまま話すと音声入力になります。どちらのショートカットも変更できます。',
          '価格：$39の買い切りで、1つのライセンスをMac最大3台で使え、カードもアカウントも不要の14日間体験と30日間の返金保証があります。',
          'サイトにはKokoroの音声と、macOS 26でライブ入力に使うAppleのオンデバイス音声認識の記載がありますが、音声入力のモデル名は記載されていません。',
          '対応はmacOS 14以降のApple Silicon搭載Macのみで、Intel、Windows、iPhone、Android版はありません。',
          'Univocal Connectを使うと、他のローカルアプリからテキストを送って読み上げさせることができます。ObsidianプラグインとChromium系ブラウザ拡張機能が挙げられています。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Univocalの入手方法', anchor: 'get-it' },
      { label: 'Univocalの概要', anchor: 'at-a-glance' },
      { label: 'Univocalとは', anchor: 'what-is-univocal' },
      { label: 'はじめ方', anchor: 'how-to-get-started' },
      { label: '機能', anchor: 'features' },
      { label: 'モデルとハードウェア', anchor: 'models-hardware' },
      { label: 'プライバシー・ライセンス・費用', anchor: 'privacy' },
      { label: 'メリットと制限', anchor: 'tradeoffs' },
      { label: 'Univocalと代替ツールの比較', anchor: 'vs-alternatives' },
      { label: '開発者より', anchor: 'from-the-maker' },
      { label: 'Univocalが向いている人', anchor: 'who-should-use' },
      { label: 'Univocalが向いていない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocalは、音声合成と音声入力をまとめた有料のMacアプリで、開発元によると、どちらもクラウドサービスではなくお使いのMac上で処理します。',
          },
          {
            type: 'plain-terms',
            text: 'キーボードの2つのキーだと考えてください。1つは選択したテキストをMacに読み上げさせ、もう1つは話した内容を入力テキストに変えます。開発元によると、どちらも音声やテキストを外部に送りません。',
          },
        ],
        items: [
          'ローカルの主張：どちらもMac上で動作します。初回のダウンロード、ライセンス確認、毎日のアップデート確認にはインターネットが使われます。',
          'ライセンスと開発元：プロプライエタリで、NarNar Labs LLCが公開しています。ライセンス条項によると同社は米国ペンシルベニア州の有限責任会社です。ソースリポジトリは見つかりませんでした。',
          '価格：14日間の体験後は$39の買い切りです。12月31日までの年末価格$27.30も掲載されています。',
          'メンテナンス：変更履歴には2026年12月19日付のバージョン0.3.41があり、2026年7月29日の0.3.0以降リリースが続いています。',
          '不足点：Apple SiliconとmacOS 14以降のみの対応で、音声入力のモデル名は不明、コード署名についてもページに記載がありません。',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Univocalの入手方法',
        content: [
          '**UnivocalはほかのMacアプリと同じようにインストールでき、ターミナルは不要です。** 公式のダウンロードリンクからディスクイメージを入手し、音声モデルは初回起動時に取得されます。',
        ],
        columns: [
          'プラットフォーム',
          '入手先',
        ],
        rows: [
          {
            'プラットフォーム': 'Mac',
            '入手先': '[Mac版をダウンロード](https://univocalapp.com/download) — .dmg、Apple Silicon、macOS 14以降',
          },
          {
            'プラットフォーム': '無料体験（14日間）',
            '入手先': '[購入ページ](https://univocalapp.com/purchase/) — 全機能、カード不要、アカウント不要',
          },
          {
            'プラットフォーム': 'セットアップガイド',
            '入手先': '[ダウンロードと初回起動](https://univocalapp.com/downloading/)',
          },
          {
            'プラットフォーム': 'リリースノート',
            '入手先': '[変更履歴](https://univocalapp.com/changelog/)',
          },
          {
            'プラットフォーム': '公式サイト',
            '入手先': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[Univocalのプライバシーポリシー](https://univocalapp.com/privacy/)',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': 'ソースリポジトリは見つかりませんでした',
          },
        ],
        note: 'サイトに掲載されているのはMac版のみです。Windows、iOS、Androidは通知登録フォームがあるだけで、Intel Macには対応していません。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocalの概要',
        columns: [
          '項目',
          'Univocal',
        ],
        rows: [
          { '項目': 'プラットフォーム', 'Univocal': 'macOS 14以降、Apple Siliconのみ' },
          { '項目': '価格', 'Univocal': '$39の買い切り、14日間体験' },
          { '項目': 'ライセンス', 'Univocal': 'プロプライエタリ、ソースは見つからず' },
          { '項目': '実行場所', 'Univocal': 'お使いのMac上。ダウンロードと確認にはインターネット' },
          { '項目': '対応言語', 'Univocal': '音声入力と読み上げで32言語（トップページ）' },
          { '項目': 'リアルタイム文字起こし', 'Univocal': '話しながらライブ入力（変更履歴0.3.17）' },
          { '項目': '音声クローン', 'Univocal': '記載なし' },
          { '項目': '話者ラベル', 'Univocal': '記載なし' },
          { '項目': 'ローカルAPIサーバー', 'Univocal': '記載なし。ローカルアプリ向けにUnivocal Connect' },
        ],
        note: '項目は、Local LLM Software Directoryで使われている音声認識と音声合成の比較に沿っています。サイトに記載がない項目は、未対応ではなく不明という意味です。',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'Univocalとは',
        content: [
          '**Univocalは、読み上げと音声入力の2つの機能を持つ音声ユーティリティです。** テキストを選択してショートカットを押すと読み上げが始まり、キーを押したまま話して離すと、メールクライアント、ノート、チャットなど、カーソル位置にテキストが入力されます。',
          '公開元はNarNar Labs LLCです。ライセンス条項には、同社は米国ペンシルベニア州の有限責任会社で、条項にはペンシルベニア州法が適用されると記載されています。開発元のページには、創業者や住所の記載はなく、サポート用のメールアドレスがあるだけです。このレビューは「情報源」に挙げたページに基づいています。PromptQuorumは24 GBのM4 Pro Macでバージョン0.3.33を使い、1回だけ実機セッションも行いました（関連記事を参照）。これは最初の確認であり、完全な評価ではありません。英語、フランス語、ドイツ語の音声入力は動作しましたが、選択したテキストの読み上げは開始しませんでした。それ以降のバージョンはこのセッションに含まれていません。そのため、音声の品質、精度、速度は引き続き評価していません。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'はじめ方',
        content: [
          '**セットアップは、インストール、初回のダウンロード、2つのショートカットです。** 手順は開発元のセットアップページと変更履歴に沿っています。',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'ダウンロードした.dmgを開き、UnivocalをApplicationsフォルダに移して、14日間の無料体験を始めます。カードもアカウントも不要です。',
          },
          {
            title: '初回起動の完了を待つ',
            whyItMatters: 'アプリが約1.2GBの音声ソフトウェアとモデルをダウンロードします。バージョン0.3.11で、ダウンロード完了前から使い始められるようになりました。',
          },
          {
            title: 'macOSの権限を許可する',
            whyItMatters: '開発元によると、音声入力にはマイクとアクセシビリティの権限、選択したテキストの読み上げにはアクセシビリティの権限が必要です。',
          },
          {
            title: '読み上げと音声入力を使う',
            whyItMatters: 'テキストを選択してOption-Shift-Rを押すと読み上げ、右Optionキーを押したまま話すと音声入力になります。どちらの初期設定も変更できます。',
          },
        ],
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**機能の中心は、あらゆるMacアプリでのプライベートな読み上げと音声入力です。** 以下はすべて公式サイト、プライバシーポリシー、変更履歴によります。',
        ],
        items: [
          '**読み上げ。** 選択したテキストを単語ごとのハイライト付きで読み上げます。何も選択していない場合は、最後にコピーしたテキストを読み上げます。バージョン0.3.16以降、速度は最大4倍まで上げられます。',
          '**音声入力。** カーソル位置にテキストが入力され、句読点、大文字小文字、段落の区切りは話している間に推定されます。ライブ入力はバージョン0.3.17から、バージョン0.3.28以降の新規インストールでは初期設定でオフです。',
          '**32言語と日本語の例。** 読み上げと音声入力は同じ言語リストを共有しています。変更履歴（2026年12月22日に読み取った）には日本語に関する項目があり、0.3.22で画面表示の日本語化、0.3.25で日本語と中国語での「Univocal」の発音改善、0.3.31で韓国語・日本語・中国語などを設定で追加しなくても認識できる場合があることが挙げられています。プライバシーポリシーによると、日本語と中国語の読み上げにはpypi.orgから言語用の追加パッケージを取得します。',
          '**ウェブページ。** 変更履歴には、Safariからの読み上げ（0.3.34）、読み上げショートカットによるウェブページの読み上げ（0.3.35）、対応ブラウザの追加（0.3.38）があります。Zotero用プラグインとPreviewMDを設定から入手できる項目もあります（0.3.34）。',
          '**Univocal Connect。** 他のローカルアプリからテキストを送って読み上げさせることができます。ObsidianプラグインとChrome、Edge、Brave、Vivaldi、Arc向けの読み上げ拡張機能が挙げられています。',
          '**履歴。** プライバシーポリシーによると、直近20件の音声入力と直近10件の読み上げテキストがMac上に保存されます。Connect経由で読み上げたテキストは含まれません。',
          '**インターフェースの言語。** 変更履歴（0.3.22）には、日本語、中国語、韓国語、スペイン語への対応が挙げられています。ドイツ語とフランス語は、読み取ったページでは確認できませんでした。',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'モデルとハードウェア',
        content: [
          '**開発元は、読み上げの音声にKokoro、macOS 26でのライブ下書きにAppleのSpeechAnalyzerを挙げていますが、音声入力のモデル名は明らかにしていません。** プライバシーポリシーによると、音声ソフトウェアはPyPIから、モデルはHugging Faceから取得され、合計で約1.2GBです。また、Mac上では127.0.0.1:8787でローカルエンジンが待ち受けています。ライセンス条項はサードパーティ部品としてwhisper.cppとOpenAI Whisperの重みを挙げ、韓国語などの音声合成モデルとしてSupertonic 3を挙げていますが、どのモデルが音声入力を担当するかは書かれていません。Parakeetへの言及はありません。',
          '要件は、Apple Silicon搭載MacとmacOS 14以降です。韓国語やドイツ語など一部の読み上げ言語は、初回の利用時にさらに約400MBを取得します。RAMの要件や、速度・精度の数値は公開されていません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー・ライセンス・費用',
        content: [
          '**プライバシーポリシーには、話した内容や読み上げたテキストはどこにも送信されず、アプリにはアカウント、分析、クラッシュレポートがないと記載されています。** ただし、それ以外の場面ではインターネットが使われます。PyPI、Hugging Face、MacにPythonがない場合はGitHubからのダウンロード、ライセンスキーとMacの名前を開発元自身のサーバー（univocalapp.com）へ送るライセンス認証（体験期間中は確認なし）、開発元のサイトに対する毎日のアップデート確認です。プライバシーポリシーによると、認識されないキーは2027年3月31日まで1回だけLemon Squeezyに照会として送られることがあり、サーバーに接続できなくても利用は妨げられません。問題報告は、送信ボタンを押したときだけ送られます。アプリと違い、ウェブサイトはCloudflare Web Analyticsを使っています。コードは非公開で、PromptQuorumはネットワーク通信を調べていないため、これらの記述は開発元自身によるものです。',
          '有料のプロプライエタリ製品で、$39の買い切り、1つのライセンスをMac最大3台で使え、14日間の体験と30日間の返金保証があります。2026年12月22日に読み取った購入ページには、12月31日まで$39の代わりに$27.30とする年末価格も掲載されていますが、年は記載されていません。以前のローンチ記念コードとブラックフライデー用コードは掲載されていません。購入時の価格は、ページでご確認ください。開発元が自社サイトで行っている他アプリとの比較は開発元自身の主張であり、ここでは検証していません。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'メリットと制限',
        columns: [
          'メリット',
          '実際の使い勝手',
          '制限・注意点',
        ],
        rows: [
          {
            'メリット': '読み上げと音声入力を1つのアプリで',
            '実際の使い勝手': '2つのツールの代わりに、インストール、ライセンス、履歴が1つで済みます。',
            '制限・注意点': 'Mac専用で、Intel、Windows、モバイル版はありません。',
          },
          {
            'メリット': 'Mac上での処理',
            '実際の使い勝手': '開発元によると、音声とテキストはマシン上にとどまります。',
            '制限・注意点': 'コードが非公開のため主張は検証できません。初回起動に約1.2GBのダウンロードが必要です。',
          },
          {
            'メリット': '買い切り価格',
            '実際の使い勝手': '$39の買い切りで、Mac最大3台、サブスクリプションなしです。',
            '制限・注意点': '通常$39、年末価格$27.30は12月31日まで。',
          },
          {
            'メリット': '32言語',
            '実際の使い勝手': '複数言語を混ぜた音声入力を含め、多くの言語で読み上げと音声入力ができます。',
            '制限・注意点': '言語ごとの品質データはなく、音声入力のモデル名は不明です。',
          },
          {
            'メリット': '他のアプリとの連携',
            '実際の使い勝手': 'Obsidian、ウェブページ、ブラウザ拡張機能からテキストを送れます。',
            '制限・注意点': 'プライバシーページによると、拡張機能はすべてのウェブページで動作します。先に権限をご確認ください。',
          },
          {
            'メリット': '頻繁なリリース',
            '実際の使い勝手': 'バージョン0.3.41は2026年12月19日付です。',
            '制限・注意点': 'バージョン0.x。変更履歴で最も古い項目は2026年7月29日の0.3.0で、アプリはまだ新しいようです。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocalと代替ツールの比較',
        content: [
          'ディレクトリ内で最も近い音声ツールは、無料の読み上げアプリ、両方の役割をこなす無料のスタジオアプリ、そして3つのMac向け音声入力アプリです。',
        ],
        columns: [
          'アプリ',
          '対応',
          '価格とライセンス',
          '役割',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'Univocal',
            '対応': 'Mac',
            '価格とライセンス': '$39の買い切り、プロプライエタリ',
            '役割': '読み上げと音声入力',
            '主な違い': '2つの役割を1つの有料Macアプリで',
          },
          {
            'アプリ': '[Parrot](/ja/power-local-llm/parrot-review)',
            '対応': 'Mac、Windows、Linux',
            '価格とライセンス': '無料、MIT',
            '役割': '読み上げのみ',
            '主な違い': '無料のオープンソース。音声入力なし',
          },
          {
            'アプリ': '[Voicebox](/ja/power-local-llm/voicebox-review)',
            '対応': 'Mac、Windows、Linux',
            '価格とライセンス': '無料、MIT',
            '役割': '音声入力付きのボイススタジオ',
            '主な違い': '音声クローンとMCPサーバーを追加',
          },
          {
            'アプリ': '[Weesper Neon Flow](/ja/power-local-llm/weesper-neon-flow-review)',
            '対応': 'Mac、Windows',
            '価格とライセンス': '体験後、月5ユーロまたは99ユーロ買い切り',
            '役割': 'プッシュトゥトーク音声入力',
            '主な違い': '端末内でWhisper。Windowsに対応、読み上げなし',
          },
          {
            'アプリ': '[Sprich](/ja/power-local-llm/sprich-review)',
            '対応': 'Mac',
            '価格とライセンス': 'フリーミアム、プロプライエタリ',
            '役割': 'Mac向け音声入力',
            '主な違い': 'ドイツ語優先で無料プランあり。読み上げなし',
          },
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応': 'Mac',
            '価格とライセンス': 'フリーミアム、プロプライエタリ',
            '役割': 'Mac向け文字起こしアプリ',
            '主な違い': 'ファイルと会議が中心',
          },
        ],
        note: 'サードパーティ製アプリの対応環境、価格、機能は頻繁に変わります。決める前に各プロジェクトの公式ページで最新情報をご確認ください。',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者より',
        content: [
          'Univocalの開発者から次のコメントが寄せられました。開発者本人の言葉としてそのまま掲載しており、PromptQuorumの独立した編集上の評価ではありません。PromptQuorumはこれらの内容を検証しておらず、開発者が2026年11月の時点でまだ公開されていないとしたSafari拡張機能も試していません。',
          '「私は同じ文の中で英語と韓国語を混ぜることがよくあります。話すとおりに音声入力し、書いた内容を聞き返したくて、Univocalを作りました。」',
          '「音声入力と読み上げで、別々のサブスクリプションを払っていました。Univocalでは、その両方を1つのMacアプリにしたいと考えました。カーソルのある場所に音声入力でき、文の途中でも言語を切り替えられます。選択またはコピーしたテキストは、統一された読み上げパネルに入り、読まれている単語がひとつずつハイライトされます。音声処理はMac上で行われ、最初のセットアップ後はオフラインで動作します。」',
          '「開発中のものとして、ページをUnivocalに送って読み上げさせるSafari拡張機能があります。まだ公開されていません。」',
        ],
        note: '— Univocalの開発者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Univocalが向いている人',
        items: [
          '**聞くことも音声入力もするMacユーザー。** 読み上げと音声入力が1つのアプリ、1つのライセンスにまとまっています。',
          '**クラウドの音声サービスを避けたい人。** 開発元によると、どちらの機能もMac上で動作します。',
          '**多言語で作業する人。** 読み上げと音声入力で32言語に対応しています。',
          '**1回払いを好む人。** サブスクリプションは提供されていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Univocalが向いていない人',
        items: [
          '**Intel Mac、Windows、iPhone、Androidのユーザー。** 提供されているのはApple Silicon搭載Mac版だけです。',
          '**監査可能なソフトウェアが必要な人。** ソースコードは見つからず、プライバシーの主張は検証できません。',
          '**無料のソフトウェアを求める人。** 体験後は有料です。読み上げはParrot、両方はVoiceboxが無料です。',
          '**インターネットなしで作業しなければならない人。** 初回起動に約1.2GBのダウンロードが必要です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Univocalはオフラインで使えますか？',
            a: '購入ページには、初回のダウンロード後は音声入力がオフラインで動作するとあります。プライバシーポリシーには、ライセンスサービスに接続できなくてもUnivocalは動作し続けるとあるため、オフラインでも使用がブロックされないはずです。PromptQuorumはオフラインでの動作を検証していません。',
          },
          {
            q: '音声はクラウドに送信されますか？',
            a: 'プライバシーポリシーには、話した内容や読み上げたテキストはどこにも送信されないと記載されています。macOS 26では、ライブ入力にAppleのオンデバイス音声認識も使われます。コードは非公開で、PromptQuorumはネットワーク通信を調べていません。',
          },
          {
            q: 'Univocalはどの音声モデルを使っていますか？',
            a: 'ページには、読み上げにKokoroの音声が挙げられています。ライセンス条項はサードパーティ部品としてwhisper.cppとOpenAI Whisperの重みを挙げ、韓国語などの音声合成モデルとしてSupertonic 3を挙げていますが、どのモデルが音声入力を担当するかは書かれていません。Parakeetへの言及はありません。',
          },
          {
            q: '1つのライセンスを複数のMacで使えますか？',
            a: 'はい、最大3台です。購入ページによると、設定からMacをライセンスから外すこともできます。',
          },
          {
            q: 'Univocalは誰が作っていますか？',
            a: 'NarNar Labs LLCです。ライセンス条項によると米国ペンシルベニア州の有限責任会社です。創業者はページに記載されていません。',
          },
          {
            q: 'UnivocalはmacOS標準の音声入力や「選択項目を読み上げる」と何が違いますか？',
            a: '2026年12月22日に読み取ったApple公式サポートページ（日本語版）によると、どちらもmacOSに標準搭載されています。音声入力は「キーボード」設定に、選択項目の読み上げは「アクセシビリティ」にあり、読み上げの既定ショートカットはOption-Escです。どちらもmacOSに追加料金なしで含まれています。Univocalは別売の有料アプリで、PromptQuorumは両者の品質を比較していません。',
          },
          {
            q: 'Univocalで音声ファイルや会議を文字起こしできますか？',
            a: '2026年12月22日に読み取ったページには、使用中のアプリへのライブ音声入力とテキストの読み上げが説明されていますが、ファイルや会議の文字起こしは説明されていません。上の表のMacWhisperは、まずファイルと会議向けに作られています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'Apple Silicon搭載Macをお持ちで、開発元によるとすべてが自分のコンピューター上で動く、読み上げと音声入力を1つにまとめたアプリを使いたく、ソースコードが公開されていないソフトに1回だけ支払うことを受け入れられる方にUnivocalは向いています。14日間の体験、買い切り価格、ごく最近のリリースがあります。',
          '注意点は対応範囲と検証可能性です。Intel、Windows、モバイル版がなく、コードは非公開で、音声入力のモデル名は不明、プライバシーの主張はPromptQuorumでは確認できませんでした。購入前に体験版をお試しください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Univocal公式サイト](https://univocalapp.com/) — 機能、言語、要件。',
          '[ダウンロードと初回起動](https://univocalapp.com/downloading/) — インストーラーのファイル名とセットアップ。',
          '[購入ページ](https://univocalapp.com/purchase/) — 価格、体験、ライセンス、返金の条件。',
          '[変更履歴](https://univocalapp.com/changelog/) — バージョン履歴。バージョン0.3.41は2026年12月19日付（2026年12月22日に読み取った）。',
          '[ライセンス条項](https://univocalapp.com/terms/) — 法人、準拠法、サードパーティ部品（2026年12月22日に読み取った）。',
          '[Appleサポート：Macで音声入力を使う](https://support.apple.com/ja-jp/guide/mac-help/mh40584/mac)と[選択項目を読み上げる](https://support.apple.com/ja-jp/guide/mac-help/mh27448/mac) — macOS標準の機能（2026年12月22日に読み取った）。',
          '[プライバシーポリシー](https://univocalapp.com/privacy/) — データの取り扱いとネットワーク上の接続先。',
          '[代替ツールのページ](https://univocalapp.com/alternatives/) — ショートカット、権限、開発元自身による比較。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Univocal実機テスト](/ja/power-local-llm/univocal-hands-on-test) — 24 GBのM4 ProのMacでの最初のセッション：英語、フランス語、ドイツ語の音声入力は動作しましたが、選択したテキストの読み上げは開始しませんでした。各記述には根拠の種類を示すラベルが付いています。',
          '[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声合成、音声認識、音声エージェントを並べて比較。',
          '[Parrotレビュー](/ja/power-local-llm/parrot-review) — 3つのデスクトップOSに対応する、無料のオフライン読み上げアプリ。',
          '[Voiceboxレビュー](/ja/power-local-llm/voicebox-review) — 音声入力と音声クローン機能を持つ、無料のボイススタジオ。',
          '[Weesper Neon Flowレビュー](/ja/power-local-llm/weesper-neon-flow-review) — MacとWindows向けの、有料のオフライン音声入力。',
          '[Macで使えるローカル音声合成ベスト](/ja/power-local-llm/best-local-tts-mac) — Apple Silicon向けの読み上げの選択肢。',
          '[Local LLM Software Directory全体](/ja/directory) — プラットフォームを横断してローカルAIツールを集めた、より広いディレクトリ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-zh.webp',
    title: 'Univocal评测：在Mac上朗读文字并听写',
    seoTitle: 'Univocal评测：Mac朗读与听写应用的价格、隐私与限制',
    intro: 'Univocal是一款付费的Mac应用，一次安装完成两件事：朗读选中的文字，并把你口述的内容输入到光标所在的任意应用中。其开发者称两项功能都在你自己的Apple silicon Mac上运行。本评测梳理开发者官网、更新日志和隐私政策记载的内容、这些页面没有说明的部分，以及Univocal与目录中其他语音工具的对比。',
    metaDescription: 'Univocal评测：适用于Mac的朗读与听写应用，据开发者称在你的Mac上运行。14天试用后一次性$39，仅限Apple silicon，已链接实测文章。',
    twitterDescription: 'Univocal评测：一款既能朗读文字又能听写的Mac应用，据开发者称在你自己的Mac上处理。价格、隐私、限制与替代方案。',
    audience: '希望在一个应用里同时使用文字转语音和听写、又不想依赖云服务或订阅的Mac用户——涵盖价格、安装、隐私、限制和替代方案。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'univocal 评测',
      'univocal mac 应用',
      'mac 朗读和听写',
      'mac 本地文字转语音',
      'apple silicon mac 离线听写',
      'mac 私密语音转文字',
      '文字转语音和语音转文字二合一应用',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocal是一款未公开源代码的Mac应用，可朗读选中的文字并输入你的口述内容，其开发者称两项功能都在你自己的Apple silicon Mac上运行，不会向任何地方发送数据。** 14天免费试用之后一次性收费$39，没有订阅。更新日志中的最新版本为2026年12月19日发布的0.3.41。唯一的第一手测试见所链接的实测文章。',
    quickAnswerTop: {
      zh: {
        question: 'Univocal是本地朗读和听写应用吗？',
        answer: '据其开发者称，是：两个方向都在你的Mac上运行，你口述或朗读的内容不会发送到任何地方。不过首次启动仍会下载约1.2 GB的语音软件和模型，许可证和更新检查也会使用互联网。代码未公开，PromptQuorum也没有检查网络流量，因此这一说法出自开发者自己。',
        bullets: [
          '选中文字后按Option-Shift-R即可听它朗读；按住右侧Option键即可听写。两个快捷键都可以更改。',
          '价格：一次性$39，一个许可证最多可用于三台Mac，14天试用无需信用卡或账号，并提供30天退款。',
          '官网点明了Kokoro语音，以及在macOS 26上用于实时输入的Apple设备端语音识别，但没有说明听写模型。',
          '仅支持macOS 14或更高版本的Apple silicon Mac；没有Intel、Windows、iPhone或Android版本。',
          'Univocal Connect允许其他本地应用发送文字供其朗读；官网列出了Obsidian插件和Chromium浏览器扩展。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: '获取Univocal', anchor: 'get-it' },
      { label: 'Univocal概览', anchor: 'at-a-glance' },
      { label: 'Univocal是什么', anchor: 'what-is-univocal' },
      { label: '入门步骤', anchor: 'how-to-get-started' },
      { label: '功能', anchor: 'features' },
      { label: '模型与硬件', anchor: 'models-hardware' },
      { label: '隐私、许可与费用', anchor: 'privacy' },
      { label: '优势与局限', anchor: 'tradeoffs' },
      { label: 'Univocal与替代方案对比', anchor: 'vs-alternatives' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '适合使用Univocal的人', anchor: 'who-should-use' },
      { label: '不适合使用Univocal的人', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocal是一款把文字转语音和听写合在一起的付费Mac应用，据其开发者称，两者都在你自己的Mac上处理，而不是在云服务中。',
          },
          {
            type: 'plain-terms',
            text: '把它想成键盘上的两个键：一个让Mac朗读你选中的文字，另一个把你说的话变成文字，而开发者称两者都不会把你的语音或文字发送出去。',
          },
        ],
        items: [
          '本地说法：两个方向都在Mac上运行；首次运行的下载、许可证检查和每日更新检查仍会使用互联网。',
          '许可与开发者：专有软件，由NarNar Labs LLC发布，其许可条款称其为美国宾夕法尼亚州的有限责任公司；未找到源代码仓库。',
          '价格：一次性$39，含14天试用；购买页面列出至12月31日的年末价$27.30。',
          '维护状态：更新日志列出2026年12月19日的版本0.3.41，自2026年7月29日的0.3.0起持续发布。',
          '不足：仅支持Apple silicon和macOS 14或更高版本，没有点明听写模型，页面中也没有任何关于代码签名的说明。',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: '获取Univocal',
        content: [
          '**Univocal的安装方式与其他Mac应用相同，无需使用终端。** 官方下载链接提供磁盘映像，语音模型在首次启动时下载。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'Mac',
            '获取方式': '[下载Mac版](https://univocalapp.com/download) — .dmg，Apple silicon，macOS 14或更高版本',
          },
          {
            '平台': '免费试用（14天）',
            '获取方式': '[购买页面](https://univocalapp.com/purchase/) — 完整产品，无需信用卡，无需账号',
          },
          {
            '平台': '设置指南',
            '获取方式': '[下载与首次启动](https://univocalapp.com/downloading/)',
          },
          {
            '平台': '发布说明',
            '获取方式': '[更新日志](https://univocalapp.com/changelog/)',
          },
          {
            '平台': '官网',
            '获取方式': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[Univocal隐私政策](https://univocalapp.com/privacy/)',
          },
          {
            '平台': '源代码',
            '获取方式': '未找到源代码仓库',
          },
        ],
        note: '官网只列出Mac版。Windows、iOS和Android仅以“通知我”表单的形式出现，不支持Intel Mac。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal概览',
        columns: ['属性', 'Univocal'],
        rows: [
          { '属性': '平台', 'Univocal': 'macOS 14+，仅限Apple silicon' },
          { '属性': '价格', 'Univocal': '一次性$39；14天试用' },
          { '属性': '许可', 'Univocal': '专有；未找到源代码' },
          { '属性': '运行方式', 'Univocal': '在你的Mac上运行；下载和检查需要联网' },
          { '属性': '语言', 'Univocal': '听写和朗读共32种（首页）' },
          { '属性': '实时转录', 'Univocal': '边说边输入（更新日志0.3.17）' },
          { '属性': '声音克隆', 'Univocal': '未说明' },
          { '属性': '说话人标注', 'Univocal': '未说明' },
          { '属性': '本地API服务器', 'Univocal': '未说明；Univocal Connect面向本地应用' },
        ],
        note: '各属性沿用Local LLM Software Directory中语音转文字和文字转语音对比所用的项目。官网未提及，表示未知，而不是不支持。',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'Univocal是什么',
        content: [
          '**Univocal是一款语音工具，有两项功能：朗读和听写。** 你选中文字并按下快捷键即可听它朗读，或者按住一个键、说话、松开，让文字输入到光标处，例如邮件客户端、笔记或聊天中。',
          '它由NarNar Labs LLC发布。许可条款称其为美国宾夕法尼亚州的有限责任公司，条款适用宾夕法尼亚州法律；开发者的页面没有点明创始人或邮寄地址，只给出了一个支持邮箱。本评测依据“资料来源”中列出的页面；PromptQuorum另在一台24 GB的M4 Pro Mac上用版本0.3.33进行了一次第一手测试（见相关阅读），那只是初步试用，而非完整评估：英语、法语和德语听写可用，朗读所选文本未能启动。之后发布的版本不在这次测试范围内。因此这里仍不对语音质量、准确度和速度做评级。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '入门步骤',
        content: [
          '**设置包括安装、首次运行时的下载和两个快捷键。** 以下步骤依据开发者的设置页面和更新日志。',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '打开下载的.dmg，把Univocal移到“应用程序”文件夹，并开始14天试用；无需信用卡或账号。',
          },
          {
            title: '等待首次启动完成',
            whyItMatters: '应用会下载约1.2 GB的语音软件和模型。版本0.3.11新增了在下载完成前就开始使用的选项。',
          },
          {
            title: '授予macOS权限',
            whyItMatters: '据开发者称，听写需要麦克风和辅助功能权限，朗读选中的文字需要辅助功能权限。',
          },
          {
            title: '朗读和听写',
            whyItMatters: '选中文字后按Option-Shift-R即可听它朗读，或者按住右侧Option键说话。两个默认设置都可以更改。',
          },
        ],
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**功能集中在任意Mac应用中的私密朗读和听写。** 以下内容均来自官网、隐私页面和更新日志。',
        ],
        items: [
          '**朗读。** 选中的文字会逐词高亮并朗读；没有选中任何内容时，则朗读最近复制的文字。自版本0.3.16起，语速最高可达4倍。',
          '**听写。** 文字落在光标处，标点、大小写和段落分隔会在你说话时自动推断；自版本0.3.17起支持实时输入，自版本0.3.28起，新安装默认关闭该功能。',
          '**32种语言。** 朗读和听写共用同一语言列表，更新日志还描述了混合语言听写。',
          '**网页。** 更新日志列出了从Safari朗读（0.3.34）、用朗读快捷键朗读网页（0.3.35）以及支持更多浏览器（0.3.38）；还列出可在设置中获取的Zotero插件和PreviewMD（0.3.34）。',
          '**Univocal Connect。** 其他本地应用可以发送文字供其朗读；官网列出了Obsidian插件，以及适用于Chrome、Edge、Brave、Vivaldi和Arc的朗读扩展。',
          '**历史记录。** 据隐私页面称，最近20条听写和最近10条朗读文本保存在Mac上；通过Connect朗读的文字不会计入。',
          '**界面语言。** 更新日志（0.3.22）列出日语、中文、韩语和西班牙语；德语和法语界面在所读页面上未能确认。',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: '模型与硬件',
        content: [
          '**开发者点明朗读语音使用Kokoro，并在macOS 26上用Apple的SpeechAnalyzer生成实时草稿，但没有点明其听写模型。** 隐私页面称，语音软件来自PyPI，模型来自Hugging Face，合计约1.2 GB，并且有一个本地引擎在Mac上监听127.0.0.1:8787。许可条款在第三方组件中列出了whisper.cpp和OpenAI Whisper权重，并把Supertonic 3称为面向韩语等语言的语音合成模型，但没有说明听写用的是哪个模型；未提及Parakeet。',
          '系统要求是Apple silicon Mac和macOS 14或更高版本。部分朗读语言（包括韩语和德语）在首次使用时还需额外下载约400 MB。官网没有公布内存数据，也没有公布速度或准确度数据。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私、许可与费用',
        content: [
          '**隐私页面称，你口述或朗读的内容不会发送到任何地方，应用没有账号、没有分析、也没有崩溃报告。** 不过互联网在其他方面仍会用到：从PyPI、Hugging Face下载内容，如果Mac上没有Python，还会从GitHub下载；许可证激活，会把许可证密钥和Mac的名称发送到开发者自己的服务器（univocalapp.com），试用期间不检查；以及每天对开发者网站进行一次更新检查。据隐私页面称，无法识别的密钥在2027年3月31日前可能被发送一次到Lemon Squeezy查询，服务器无法连接时也不会把你锁在外面。只有在你点击“发送报告”时才会发送问题报告。与应用不同，官网使用了Cloudflare Web Analytics。代码未公开，PromptQuorum也没有检查网络流量，因此这些说法出自开发者自己。',
          '这是付费的专有产品：一次性$39，一个许可证最多可用于三台Mac，14天试用，30天退款。2026年12月22日读取的购买页面还列出至12月31日的年末价$27.30（原价$39），但未写明年份；此前的发布折扣码和黑色星期五折扣码已不在页面上。请在购买时查看页面上的当时价格。开发者在自己网站上对其他应用所做的比较属于开发者自己的说法，这里没有核实。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '优势与局限',
        columns: ['优势', '实际使用中的意义', '局限 / 注意事项'],
        rows: [
          {
            '优势': '朗读和听写合在一个应用中',
            '实际使用中的意义': '一次安装、一个许可证、一份历史记录，而不是两个工具。',
            '局限 / 注意事项': '仅限Mac；没有Intel、Windows或移动版本。',
          },
          {
            '优势': '在你的Mac上处理',
            '实际使用中的意义': '据开发者称，语音和文字保留在这台机器上。',
            '局限 / 注意事项': '代码闭源，因此该说法无法核查；首次启动需要约1.2 GB的下载。',
          },
          {
            '优势': '一次性价格',
            '实际使用中的意义': '一次性$39，最多三台Mac，没有订阅。',
            '局限 / 注意事项': '原价$39；年末价$27.30至12月31日。',
          },
          {
            '优势': '32种语言',
            '实际使用中的意义': '可用多种语言朗读和听写，包括混合语言听写。',
            '局限 / 注意事项': '没有各语言的质量数据；听写模型未点明。',
          },
          {
            '优势': '与其他应用连接',
            '实际使用中的意义': 'Obsidian、网页和浏览器扩展可以发送文字。',
            '局限 / 注意事项': '据隐私页面称，该扩展在所有网页上运行；请先阅读其权限说明。',
          },
          {
            '优势': '发布频繁',
            '实际使用中的意义': '版本0.3.41的日期为2026年12月19日。',
            '局限 / 注意事项': '版本为0.x；更新日志中最早的条目是2026年7月29日的0.3.0，因此应用看起来还很年轻。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal与替代方案对比',
        content: [
          '目录中最接近的语音工具包括：一款免费的朗读应用、一款两项功能兼备的免费工作室，以及三款Mac听写应用。',
        ],
        columns: ['应用', '平台', '价格与许可', '定位', '主要区别'],
        rows: [
          {
            '应用': 'Univocal',
            '平台': 'Mac',
            '价格与许可': '一次性$39，专有',
            '定位': '朗读和听写',
            '主要区别': '两项功能合在一个付费Mac应用中',
          },
          {
            '应用': '[Parrot](/zh/power-local-llm/parrot-review)',
            '平台': 'Mac、Windows、Linux',
            '价格与许可': '免费，MIT',
            '定位': '仅朗读',
            '主要区别': '免费且开源；没有听写',
          },
          {
            '应用': '[Voicebox](/zh/power-local-llm/voicebox-review)',
            '平台': 'Mac、Windows、Linux',
            '价格与许可': '免费，MIT',
            '定位': '带听写的语音工作室',
            '主要区别': '增加声音克隆和MCP服务器',
          },
          {
            '应用': '[Weesper Neon Flow](/zh/power-local-llm/weesper-neon-flow-review)',
            '平台': 'Mac、Windows',
            '价格与许可': '试用后每月5欧元或一次性99欧元',
            '定位': '按键听写',
            '主要区别': 'Whisper在设备上运行；增加Windows，没有朗读',
          },
          {
            '应用': '[Sprich](/zh/power-local-llm/sprich-review)',
            '平台': 'Mac',
            '价格与许可': '免费增值，专有',
            '定位': 'Mac听写',
            '主要区别': '德语优先并有免费方案；没有朗读',
          },
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'Mac',
            '价格与许可': '免费增值，专有',
            '定位': 'Mac转录应用',
            '主要区别': '首先面向文件和会议',
          },
        ],
        note: '第三方应用的平台、价格和功能经常变化。决定之前，请在各项目自己的页面上核实最新信息。',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'Univocal的开发者提供了下面这段说明。这里作为开发者本人的原话呈现，并非PromptQuorum的独立编辑评价；PromptQuorum没有验证这些说法，也没有测试开发者在2026年11月称尚未发布的Safari扩展。',
          '“我经常在同一句话里混用英语和韩语。我做 Univocal，是因为我想按自己说话的方式听写，然后再听一遍自己写下的内容。”',
          '“我之前分别为听写和朗读付费订阅。有了 Univocal，我希望把两者放进同一个 Mac 应用里。你可以在光标所在位置听写，并在句子中途切换语言。选中或复制的文字会进入统一的朗读面板，朗读时逐词高亮。语音处理留在 Mac 上，初始设置完成后可离线使用。”',
          '“正在开发的还有一个 Safari 扩展，用来把网页发送到 Univocal 朗读。它尚未发布。”',
        ],
        note: '— Univocal开发者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合使用Univocal的人',
        items: [
          '**既听又说的Mac用户。** 朗读和听写共用一个应用和一个许可证。',
          '**回避云端语音服务的人。** 据开发者称，两项功能都在Mac上运行。',
          '**使用多种语言的用户。** 朗读和听写共支持32种语言。',
          '**偏好一次性付费的买家。** 不提供订阅。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '不适合使用Univocal的人',
        items: [
          '**Intel Mac、Windows、iPhone和Android用户。** 只提供Apple silicon Mac版本。',
          '**需要可审计软件的人。** 未找到源代码，隐私说法无法检验。',
          '**想要免费软件的人。** 试用之后需要付费；Parrot的朗读功能免费，Voicebox两项功能都免费。',
          '**必须完全不联网工作的人。** 首次启动需要约1.2 GB的下载。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Univocal可以离线使用吗？',
            a: '购买页面称，首次运行的下载完成后，听写可离线工作。隐私页面称，即使无法连接许可证服务，Univocal也会继续工作，因此离线时应该不会阻止使用。PromptQuorum没有在离线状态下测试。',
          },
          {
            q: '我的声音会被发送到云端吗？',
            a: '隐私页面称，你口述或朗读的内容不会发送到任何地方。在macOS 26上，实时输入还会使用Apple的设备端语音识别。代码未公开，PromptQuorum也没有检查网络流量。',
          },
          {
            q: 'Univocal使用哪种语音模型？',
            a: '页面点明朗读使用Kokoro语音。许可条款在第三方组件中列出了whisper.cpp和OpenAI Whisper权重，并把Supertonic 3称为面向韩语等语言的语音合成模型，但没有说明听写用的是哪个模型；未提及Parakeet。',
          },
          {
            q: '一个许可证可以用在多台Mac上吗？',
            a: '可以，最多三台；据购买页面称，可以在设置中把某台Mac从许可证上移除。',
          },
          {
            q: '谁开发了Univocal？',
            a: 'NarNar Labs LLC。其许可条款称它是美国宾夕法尼亚州的有限责任公司，页面没有说明创始人。',
          },
          {
            q: 'Univocal与macOS自带的听写和朗读所选内容有什么区别？',
            a: '2026年12月22日读取的Apple支持页面称，这两项功能都内置于macOS：听写在“键盘”设置中，朗读所选内容在“辅助功能”中，默认快捷键为Option-Esc。两者都随macOS提供，无需另外付费。Univocal是另外付费的应用，PromptQuorum没有比较两种方式的质量。',
          },
          {
            q: 'Univocal能转写音频文件或会议吗？',
            a: '2026年12月22日读取的页面介绍的是向当前应用实时听写和朗读文字，没有介绍文件或会议转写。上表中的MacWhisper首先面向文件和会议。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你有一台Apple silicon Mac，想在一个应用中同时使用文字转语音和听写，并且据开发者称一切都在你自己的电脑上运行，同时你接受为未公开源代码的软件一次性付费，Univocal是个合适的选择。它提供14天试用、一次性价格和非常新的版本。',
          '需要注意的是适用范围和可验证性：没有Intel、Windows或移动版本、代码未公开、听写模型未点明，而且PromptQuorum无法核实其隐私说法。购买前请先使用试用版。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Univocal官网](https://univocalapp.com/) — 功能、语言和系统要求。',
          '[下载与首次启动](https://univocalapp.com/downloading/) — 安装文件名和设置步骤。',
          '[购买页面](https://univocalapp.com/purchase/) — 价格、试用、许可证和退款条款。',
          '[更新日志](https://univocalapp.com/changelog/) — 版本历史；版本0.3.41的日期为2026年12月19日（2026年12月22日读取）。',
          '[许可条款](https://univocalapp.com/terms/) — 法律实体、适用法律、第三方组件（2026年12月22日读取）。',
          '[Apple支持：在Mac上听写](https://support.apple.com/zh-cn/guide/mac-help/mh40584/mac)和[朗读所选内容](https://support.apple.com/zh-cn/guide/mac-help/mh27448/mac) — macOS内置功能（2026年12月22日读取）。',
          '[隐私政策](https://univocalapp.com/privacy/) — 数据处理和网络主机。',
          '[替代方案页面](https://univocalapp.com/alternatives/) — 快捷键、权限以及开发者自己所做的比较。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Univocal 实测](/zh/power-local-llm/univocal-hands-on-test) — 在24 GB的M4 Pro Mac上的首次测试：英语、法语和德语听写可用，朗读所选文本未能启动；每条陈述都标注了其依据类型。',
          '[本地语音和音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 文字转语音、语音转文字和语音代理并排比较。',
          '[Parrot评测](/zh/power-local-llm/parrot-review) — 适用于三种桌面系统的免费离线朗读应用。',
          '[Voicebox评测](/zh/power-local-llm/voicebox-review) — 带听写和声音克隆的免费语音工作室。',
          '[Weesper Neon Flow评测](/zh/power-local-llm/weesper-neon-flow-review) — 适用于Mac和Windows的付费离线听写。',
          '[Mac上最好的本地文字转语音](/zh/power-local-llm/best-local-tts-mac) — 适用于Apple silicon的朗读方案。',
          '[完整的Local LLM Software Directory](/zh/directory) — 涵盖多个平台的本地AI工具的更广泛目录。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-es.webp',
    title: 'Reseña de Univocal: lectura en voz alta y dictado en tu Mac',
    seoTitle: 'Reseña de Univocal: lectura en voz alta y dictado en Mac',
    intro: 'Univocal es una app de pago para Mac que hace dos cosas con una sola instalación: lee en voz alta el texto seleccionado y escribe lo que dictas en la app que tenga el cursor. Su fabricante afirma que ambas funciones se ejecutan en tu propio Mac con Apple silicon. Esta reseña resume lo que documentan la web, el registro de cambios y la política de privacidad del fabricante, lo que omiten y cómo se compara Univocal con otras herramientas de voz del directorio.',
    metaDescription: 'Reseña de Univocal: lectura en voz alta y dictado que, según su fabricante, funcionan en tu Mac. 39 $ únicos tras 14 días de prueba. Prueba enlazada.',
    twitterDescription: 'Reseña de Univocal: una app para Mac que lee texto en voz alta y dicta, procesado en tu propio Mac según su fabricante. Precio, privacidad, límites y alternativas.',
    audience: 'Usuarios de Mac que quieren texto a voz y dictado en una sola app, sin servicio en la nube ni suscripción — cubre precio, instalación, privacidad, límites y alternativas.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'reseña univocal',
      'univocal app para mac',
      'lectura en voz alta y dictado en mac',
      'texto a voz local en mac',
      'dictado sin conexión mac apple silicon',
      'voz a texto privado en mac',
      'texto a voz y voz a texto en una sola app',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocal es una app para Mac sin código publicado que lee en voz alta el texto seleccionado y escribe tu dictado; según su fabricante, todo corre en tu Mac con Apple silicon.** 39 $ únicos tras 14 días de prueba; versión 0.3.41 del 19 de diciembre de 2026.',
    quickAnswerTop: {
      es: {
        question: '¿Es Univocal una app local de lectura en voz alta y dictado?',
        answer: 'Según su fabricante, sí: ambas direcciones se ejecutan en tu Mac y nada de lo que dictas o lees se envía a ningún sitio. El primer inicio aún descarga unos 1,2 GB de software y modelos de voz, y las comprobaciones de licencia y de actualizaciones usan internet. El código no está publicado y PromptQuorum no inspeccionó el tráfico de red, así que la afirmación es del propio fabricante.',
        bullets: [
          'Selecciona texto y pulsa Option-Shift-R para oírlo; mantén pulsada la tecla Option derecha para dictar. Ambos atajos se pueden cambiar.',
          'Precio: 39 $ únicos, una licencia para hasta tres Mac, una prueba de 14 días sin tarjeta ni cuenta y un reembolso de 30 días. Se lista un precio de fin de año de 27,30 $ hasta el 31 de diciembre.',
          'La web nombra las voces de Kokoro y, en macOS 26, el reconocimiento de voz en el dispositivo de Apple para escribir en directo, pero no el modelo de dictado.',
          'Solo Mac con Apple silicon y macOS 14 o posterior; no hay versión para Intel, Windows, iPhone ni Android.',
          'Univocal Connect permite que otras apps locales envíen texto para leerlo; se citan un plugin de Obsidian y una extensión para navegadores Chromium.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Conseguir Univocal', anchor: 'get-it' },
      { label: 'Univocal de un vistazo', anchor: 'at-a-glance' },
      { label: 'Qué es Univocal', anchor: 'what-is-univocal' },
      { label: 'Primeros pasos', anchor: 'how-to-get-started' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Modelos y hardware', anchor: 'models-hardware' },
      { label: 'Privacidad, licencia y coste', anchor: 'privacy' },
      { label: 'Equilibrio: ventajas y limitaciones', anchor: 'tradeoffs' },
      { label: 'Univocal frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'La palabra del desarrollador', anchor: 'from-the-maker' },
      { label: 'Quién debería usar Univocal', anchor: 'who-should-use' },
      { label: 'Quién no debería usar Univocal', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocal es una app de pago para Mac que combina texto a voz y dictado y que, según su fabricante, procesa ambos en tu propio Mac en lugar de en un servicio en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en dos teclas de tu teclado: una hace que el Mac lea lo que seleccionaste, la otra convierte lo que dices en texto escrito, y el fabricante afirma que ninguna envía tu voz ni tu texto fuera.',
          },
        ],
        items: [
          'Afirmación de uso local: ambas direcciones se ejecutan en el Mac; la descarga del primer inicio, las comprobaciones de licencia y las comprobaciones diarias de actualizaciones siguen usando internet.',
          'Licencia y fabricante: propietaria, publicada por NarNar Labs LLC, que según sus condiciones de licencia es una sociedad de responsabilidad limitada de Pensilvania (EE. UU.); no se encontró ningún repositorio de código.',
          'Precio: 39 $ únicos con una prueba de 14 días; se lista un precio de fin de año de 27,30 $ hasta el 31 de diciembre.',
          'Mantenimiento: el registro de cambios lista la versión 0.3.41 del 19 de diciembre de 2026, con publicaciones desde la 0.3.0 del 29 de julio de 2026.',
          'Carencias: solo Apple silicon y macOS 14 o posterior, sin modelo de dictado nombrado y sin nada en las páginas sobre la firma de código.',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Conseguir Univocal',
        content: [
          '**Univocal se instala como cualquier app de Mac, así que no hace falta terminal.** El enlace de descarga oficial sirve una imagen de disco y los modelos de voz se descargan en el primer inicio.',
        ],
        columns: ['Plataforma', 'Dónde conseguirla'],
        rows: [
          {
            Plataforma: 'Mac',
            'Dónde conseguirla': '[Descargar para Mac](https://univocalapp.com/download) — .dmg, Apple silicon, macOS 14 o posterior',
          },
          {
            Plataforma: 'Prueba gratuita (14 días)',
            'Dónde conseguirla': '[Página de compra](https://univocalapp.com/purchase/) — producto completo, sin tarjeta, sin cuenta',
          },
          {
            Plataforma: 'Guía de instalación',
            'Dónde conseguirla': '[Descarga y primer inicio](https://univocalapp.com/downloading/)',
          },
          {
            Plataforma: 'Notas de versión',
            'Dónde conseguirla': '[Registro de cambios](https://univocalapp.com/changelog/)',
          },
          {
            Plataforma: 'Sitio web',
            'Dónde conseguirla': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            Plataforma: 'Política de privacidad',
            'Dónde conseguirla': '[Política de privacidad de Univocal](https://univocalapp.com/privacy/)',
          },
          {
            Plataforma: 'Código fuente',
            'Dónde conseguirla': 'No se encontró ningún repositorio de código',
          },
        ],
        note: 'La web solo lista una compilación para Mac. Windows, iOS y Android aparecen únicamente como un formulario de aviso, y los Mac con Intel no son compatibles.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal de un vistazo',
        columns: ['Atributo', 'Univocal'],
        rows: [
          { Atributo: 'Plataforma', Univocal: 'macOS 14+, solo Apple silicon' },
          { Atributo: 'Precio', Univocal: '39 $ únicos; prueba de 14 días' },
          { Atributo: 'Licencia', Univocal: 'Propietaria; sin código fuente' },
          { Atributo: 'Ejecución', Univocal: 'En tu Mac; internet para descargas y comprobaciones' },
          { Atributo: 'Idiomas', Univocal: '32 para dictado y lectura (página de inicio)' },
          { Atributo: 'Transcripción en tiempo real', Univocal: 'Escritura en directo mientras hablas (registro de cambios 0.3.17)' },
          { Atributo: 'Clonación de voz', Univocal: 'No indicado' },
          { Atributo: 'Etiquetas de hablante', Univocal: 'No indicado' },
          { Atributo: 'Servidor de API local', Univocal: 'No indicado; Univocal Connect para apps locales' },
        ],
        note: 'Los atributos siguen las comparaciones de voz a texto y texto a voz del Local LLM Software Directory. Que la web no mencione algo significa desconocido, no no compatible.',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'Qué es Univocal',
        content: [
          '**Univocal es una utilidad de voz con dos funciones: lectura en voz alta y dictado.** Seleccionas texto y pulsas un atajo para oírlo, o mantienes pulsada una tecla, hablas y la sueltas para que el texto se escriba en el cursor, por ejemplo en un cliente de correo, una nota o un chat.',
          'La publica NarNar Labs LLC. Según sus condiciones de licencia, es una sociedad de responsabilidad limitada de Pensilvania (EE. UU.) y las condiciones se rigen por la ley de Pensilvania; las páginas del fabricante no nombran a un fundador ni una dirección postal, solo un correo de soporte. Esta reseña se basa en las páginas citadas en Fuentes; PromptQuorum también realizó una sesión de primera mano en un Mac M4 Pro con 24 GB y la versión 0.3.33 (véase Lecturas relacionadas), un primer vistazo y no una evaluación completa: el dictado funcionó en inglés, francés y alemán, la lectura en voz alta del texto seleccionado no se inició. Las versiones posteriores no formaron parte de esa sesión. Por eso la calidad de la voz, la precisión y la velocidad siguen sin valorarse aquí.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Primeros pasos',
        content: [
          '**La configuración consiste en instalar, hacer una descarga en el primer inicio y definir dos atajos.** Los pasos siguen la página de configuración y el registro de cambios del fabricante.',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Abre el .dmg descargado, mueve Univocal a Aplicaciones y empieza la prueba de 14 días; no hace falta tarjeta ni cuenta.',
          },
          {
            title: 'Deja que termine el primer inicio',
            whyItMatters: 'La app descarga unos 1,2 GB de software y modelos de voz. La versión 0.3.11 añadió la opción de empezar a usarla antes de que termine la descarga.',
          },
          {
            title: 'Concede los permisos de macOS',
            whyItMatters: 'Según el fabricante, el dictado necesita permiso de Micrófono y de Accesibilidad, y leer el texto seleccionado necesita permiso de Accesibilidad.',
          },
          {
            title: 'Lee y dicta',
            whyItMatters: 'Selecciona texto y pulsa Option-Shift-R para oírlo, o mantén pulsada la tecla Option derecha y habla. Ambos valores predeterminados se pueden cambiar.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**El conjunto de funciones se centra en la lectura y el dictado privados en cualquier app de Mac.** Todo lo siguiente procede de la web, la página de privacidad y el registro de cambios.',
        ],
        items: [
          '**Lectura en voz alta.** El texto seleccionado se lee con resaltado palabra por palabra; si no hay nada seleccionado, lee el último texto copiado. La velocidad llega hasta 4x desde la versión 0.3.16.',
          '**Dictado.** El texto aparece en el cursor, con puntuación, mayúsculas y saltos de párrafo deducidos mientras hablas; escritura en directo desde la versión 0.3.17, desactivada por defecto en las instalaciones nuevas desde la versión 0.3.28.',
          '**32 idiomas.** La lectura y el dictado comparten la lista de idiomas, y el registro de cambios describe el dictado con varios idiomas mezclados.',
          '**Páginas web.** El registro de cambios lista la lectura desde Safari (0.3.34), la lectura de páginas web con el atajo de lectura (0.3.35) y más navegadores compatibles (0.3.38); también lista un plugin de Zotero y PreviewMD como descargas desde Ajustes (0.3.34).',
          '**Univocal Connect.** Otras apps locales pueden enviar texto para que se lea; se citan un plugin de Obsidian y una extensión de lectura en voz alta para Chrome, Edge, Brave, Vivaldi y Arc.',
          '**Historial.** Según la página de privacidad, los últimos 20 dictados y los últimos 10 textos leídos en voz alta se guardan en el Mac; el texto leído mediante Connect no se añade.',
          '**Idiomas de la interfaz.** El registro de cambios (0.3.22) lista traducciones al japonés, chino, coreano y español; las interfaces en alemán y francés no se confirmaron en las páginas leídas.',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Modelos y hardware',
        content: [
          '**El fabricante nombra Kokoro para las voces de lectura y SpeechAnalyzer de Apple para un borrador en directo en macOS 26, pero no nombra su modelo de dictado.** La página de privacidad dice que el software de voz viene de PyPI y los modelos de Hugging Face, unos 1,2 GB en total, y que un motor local escucha en el Mac en 127.0.0.1:8787. Las condiciones de licencia citan whisper.cpp y los pesos de OpenAI Whisper entre los componentes de terceros y Supertonic 3 como modelo de síntesis de voz para coreano y otros idiomas, pero no dicen qué modelo se encarga del dictado; Parakeet no se menciona.',
          'Los requisitos son un Mac con Apple silicon y macOS 14 o posterior. Algunos idiomas de lectura, entre ellos el coreano y el alemán, descargan unos 400 MB más en el primer uso. No se publica ninguna cifra de RAM ni de velocidad o precisión.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad, licencia y coste',
        content: [
          '**La página de privacidad dice que nada de lo que dictas o lees se envía a ningún sitio, y que la app no tiene cuenta, ni analítica ni informes de fallos.** Internet se sigue usando en otros puntos: descargas desde PyPI, Hugging Face y, si el Mac no tiene Python, GitHub; una activación de licencia que envía la clave de licencia y el nombre del Mac al servidor propio del fabricante (univocalapp.com), sin comprobación durante la prueba; y una comprobación diaria de actualizaciones en el sitio del fabricante. Según la página de privacidad, una clave no reconocida puede enviarse una vez a Lemon Squeezy para consultarla hasta el 31 de marzo de 2027, y un servidor inaccesible no te deja fuera. Los informes de incidencias solo se envían cuando pulsas Enviar informe. La web, a diferencia de la app, usa Cloudflare Web Analytics. El código no está publicado y PromptQuorum no examinó el tráfico de red, así que estas afirmaciones son del propio fabricante.',
          'Es un producto de pago y propietario: 39 $ únicos, una licencia para hasta tres Mac, una prueba de 14 días y un reembolso de 30 días. La página de compra, leída el 22 de diciembre de 2026, también lista un precio de fin de año de 27,30 $ en lugar de 39 $ hasta el 31 de diciembre, sin indicar el año; los códigos anteriores de lanzamiento y de Black Friday ya no aparecen. Consulta la página para ver el precio en el momento de la compra. Las comparaciones del fabricante con otras apps en su propio sitio son afirmaciones suyas y no se verificaron aquí.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Equilibrio: ventajas y limitaciones',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / advertencia'],
        rows: [
          {
            Ventaja: 'Lectura y dictado en una sola app',
            'Qué significa en el uso real': 'Una instalación, una licencia y un historial en lugar de dos herramientas.',
            'Limitación / advertencia': 'Solo Mac; no hay versión para Intel, Windows ni móvil.',
          },
          {
            Ventaja: 'Procesamiento en tu Mac',
            'Qué significa en el uso real': 'La voz y el texto se quedan en el equipo, según el fabricante.',
            'Limitación / advertencia': 'Código cerrado, así que la afirmación no se puede comprobar; el primer inicio necesita unos 1,2 GB de descargas.',
          },
          {
            Ventaja: 'Precio único',
            'Qué significa en el uso real': '39 $ únicos, hasta tres Mac, sin suscripción.',
            'Limitación / advertencia': 'Precio de lista 39 $; 27,30 $ hasta el 31 de diciembre.',
          },
          {
            Ventaja: '32 idiomas',
            'Qué significa en el uso real': 'Lee y dicta en muchos idiomas, incluido el dictado con idiomas mezclados.',
            'Limitación / advertencia': 'Sin datos de calidad por idioma; el modelo de dictado no se nombra.',
          },
          {
            Ventaja: 'Conexiones con otras apps',
            'Qué significa en el uso real': 'Obsidian, páginas web y una extensión pueden enviar texto.',
            'Limitación / advertencia': 'Según la página de privacidad, la extensión se ejecuta en todas las páginas web; lee primero sus permisos.',
          },
          {
            Ventaja: 'Versiones frecuentes',
            'Qué significa en el uso real': 'La versión 0.3.41 lleva fecha del 19 de diciembre de 2026.',
            'Limitación / advertencia': 'Versión 0.x; la entrada más antigua del registro de cambios es la 0.3.0 del 29 de julio de 2026, así que la app parece joven.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal frente a alternativas',
        content: [
          'Estas son las herramientas de voz más cercanas del directorio: una app gratuita de lectura en voz alta, un estudio gratuito que hace ambas cosas y tres apps de dictado para Mac.',
        ],
        columns: ['App', 'Plataformas', 'Precio y licencia', 'Papel', 'Diferencia clave'],
        rows: [
          {
            App: 'Univocal',
            Plataformas: 'Mac',
            'Precio y licencia': '39 $ únicos, propietaria',
            Papel: 'Lectura en voz alta y dictado',
            'Diferencia clave': 'Ambas tareas en una app de pago para Mac',
          },
          {
            App: '[Parrot](/es/power-local-llm/parrot-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio y licencia': 'Gratis, MIT',
            Papel: 'Solo lectura en voz alta',
            'Diferencia clave': 'Gratuita y de código abierto; sin dictado',
          },
          {
            App: '[Voicebox](/es/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio y licencia': 'Gratis, MIT',
            Papel: 'Estudio de voz con dictado',
            'Diferencia clave': 'Añade clonación de voz y un servidor MCP',
          },
          {
            App: '[Weesper Neon Flow](/es/power-local-llm/weesper-neon-flow-review)',
            Plataformas: 'Mac, Windows',
            'Precio y licencia': 'Prueba, luego 5 €/mes o 99 € únicos',
            Papel: 'Dictado por atajo',
            'Diferencia clave': 'Whisper en el dispositivo; añade Windows, sin lectura',
          },
          {
            App: '[Sprich](/es/power-local-llm/sprich-review)',
            Plataformas: 'Mac',
            'Precio y licencia': 'Freemium, propietaria',
            Papel: 'Dictado para Mac',
            'Diferencia clave': 'Orientada primero al alemán, con plan gratuito; sin lectura',
          },
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac',
            'Precio y licencia': 'Freemium, propietaria',
            Papel: 'App de transcripción para Mac',
            'Diferencia clave': 'Pensada primero para archivos y reuniones',
          },
        ],
        note: 'Las plataformas, precios y funciones de las apps de terceros cambian con frecuencia. Verifica los detalles actuales en la página de cada proyecto antes de decidir.',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La palabra del desarrollador',
        content: [
          'El desarrollador de Univocal envió la nota siguiente. Se presenta como sus propias palabras, no como la valoración editorial independiente de PromptQuorum; PromptQuorum no ha verificado estas afirmaciones ni ha probado la extensión de Safari, que según él todavía no se había publicado en noviembre de 2026:',
          '«A menudo mezclo inglés y coreano en la misma frase. Creé Univocal porque quería dictar como hablo y luego escuchar lo que había escrito.»',
          '«Pagaba suscripciones distintas por el dictado y por la lectura. Con Univocal quería tener ambas cosas en una sola app para Mac. Puedes dictar donde esté el cursor y cambiar de idioma a mitad de frase. El texto seleccionado o copiado pasa a un panel de lectura uniforme que resalta cada palabra mientras se pronuncia. El procesamiento de voz se queda en el Mac y funciona sin conexión después de la configuración inicial.»',
          '«Una de las cosas en desarrollo es una extensión de Safari para enviar páginas a Univocal y que las lea. Todavía no se ha publicado.»',
        ],
        note: '— El desarrollador de Univocal',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar Univocal',
        items: [
          '**Usuarios de Mac que escuchan y dictan.** La lectura y el dictado comparten una app y una licencia.',
          '**Personas que evitan los servicios de voz en la nube.** Ambas funciones se ejecutan en el Mac, según el fabricante.',
          '**Usuarios multilingües.** 32 idiomas para lectura y dictado.',
          '**Compradores que prefieren pagar una sola vez.** No se ofrece suscripción.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar Univocal',
        items: [
          '**Usuarios de Mac con Intel, Windows, iPhone y Android.** Solo existe una compilación para Mac con Apple silicon.',
          '**Quien necesite software auditable.** No se encontró código fuente y las afirmaciones de privacidad no se pueden inspeccionar.',
          '**Quien quiera software gratuito.** Tras la prueba es de pago; Parrot es gratuita para leer y Voicebox es gratuita para ambas tareas.',
          '**Quien deba trabajar sin ninguna conexión a internet.** El primer inicio necesita unos 1,2 GB de descargas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Univocal sin conexión?',
            a: 'La página de compra dice que el dictado funciona sin conexión tras la descarga del primer inicio. La página de privacidad dice que, si no se puede acceder al servicio de licencias, Univocal sigue funcionando, por lo que no debería bloquear el uso sin conexión. PromptQuorum no lo probó sin conexión.',
          },
          {
            q: '¿Se envía mi voz a la nube?',
            a: 'La página de privacidad dice que nada de lo que dictas o lees se envía a ningún sitio. En macOS 26, la escritura en directo también usa el reconocimiento de voz en el dispositivo de Apple. El código no está publicado y PromptQuorum no inspeccionó el tráfico de red.',
          },
          {
            q: '¿Qué modelo de voz usa Univocal?',
            a: 'Las páginas nombran las voces de Kokoro para la lectura. Las condiciones de licencia citan whisper.cpp y los pesos de OpenAI Whisper entre los componentes de terceros y Supertonic 3 como modelo de síntesis de voz para coreano y otros idiomas, pero no dicen qué modelo se encarga del dictado; Parakeet no se menciona.',
          },
          {
            q: '¿Puedo usar una licencia en varios Mac?',
            a: 'Sí, hasta tres; según la página de compra, un Mac se puede quitar de la licencia en Ajustes.',
          },
          {
            q: '¿Quién fabrica Univocal?',
            a: 'NarNar Labs LLC, que según sus condiciones de licencia es una sociedad de responsabilidad limitada de Pensilvania (EE. UU.). Las páginas no nombran a un fundador.',
          },
          {
            q: '¿En qué se diferencia Univocal del dictado y de la lectura de la selección integrados en macOS?',
            a: 'Las páginas de soporte de Apple, leídas el 22 de diciembre de 2026, describen ambas funciones como integradas en macOS: el dictado en los ajustes de Teclado y la lectura de la selección en Accesibilidad, con Opción-Esc como atajo predeterminado. Ambas vienen con macOS sin coste adicional. Univocal es una app de pago aparte, y PromptQuorum no comparó la calidad de ambos enfoques.',
          },
          {
            q: '¿Puede Univocal transcribir archivos de audio o reuniones?',
            a: 'Las páginas leídas el 22 de diciembre de 2026 describen el dictado en directo en la app activa y la lectura de texto en voz alta, pero no la transcripción de archivos o reuniones. MacWhisper, en la tabla anterior, está pensada primero para archivos y reuniones.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Univocal encaja bien si tienes un Mac con Apple silicon, quieres texto a voz y dictado en una sola app donde, según el fabricante, todo se ejecuta en tu propio ordenador, y aceptas pagar una vez por software sin código fuente publicado. Tiene una prueba de 14 días, un precio único y una versión muy reciente.',
          'Las advertencias son el alcance y la verificabilidad: sin versión para Intel, Windows ni móvil, sin código publicado, un modelo de dictado sin nombrar y afirmaciones de privacidad que PromptQuorum no pudo comprobar. Usa la prueba antes de comprar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Univocal](https://univocalapp.com/) — funciones, idiomas y requisitos.',
          '[Descarga y primer inicio](https://univocalapp.com/downloading/) — nombre del archivo instalador y configuración.',
          '[Página de compra](https://univocalapp.com/purchase/) — precio, prueba, licencia y condiciones de reembolso.',
          '[Registro de cambios](https://univocalapp.com/changelog/) — historial de versiones; versión 0.3.41 del 19 de diciembre de 2026, leída el 22 de diciembre de 2026.',
          '[Condiciones de licencia](https://univocalapp.com/terms/) — entidad legal, ley aplicable, componentes de terceros, leídas el 22 de diciembre de 2026.',
          '[Soporte de Apple: dictado en el Mac](https://support.apple.com/es-es/guide/mac-help/mh40584/mac) y [lectura de la selección](https://support.apple.com/es-es/guide/mac-help/mh27448/mac) — las funciones integradas de macOS, leídas el 22 de diciembre de 2026.',
          '[Política de privacidad](https://univocalapp.com/privacy/) — tratamiento de datos y servidores de red.',
          '[Página de alternativas](https://univocalapp.com/alternatives/) — atajos, permisos y las comparaciones del propio fabricante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Prueba práctica de Univocal](/es/power-local-llm/univocal-hands-on-test) — una primera sesión en un Mac M4 Pro con 24 GB: el dictado funcionó en inglés, francés y alemán, la lectura en voz alta del texto seleccionado no se inició; cada afirmación está etiquetada según cómo se sabe.',
          '[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — texto a voz, voz a texto y agentes de voz lado a lado.',
          '[Reseña de Parrot](/es/power-local-llm/parrot-review) — una app gratuita de lectura en voz alta sin conexión para tres sistemas de escritorio.',
          '[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — un estudio de voz gratuito con dictado y clonación de voz.',
          '[Reseña de Weesper Neon Flow](/es/power-local-llm/weesper-neon-flow-review) — dictado sin conexión de pago para Mac y Windows.',
          '[Mejor texto a voz local en Mac](/es/power-local-llm/best-local-tts-mac) — opciones de lectura en voz alta para Apple silicon.',
          '[El Local LLM Software Directory completo](/es/directory) — un directorio más amplio de herramientas de IA local para todas las plataformas.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-pt.webp',
    title: 'Análise do Univocal: leitura em voz alta e ditado no seu Mac',
    seoTitle: 'Análise do Univocal: leitura em voz alta e ditado no Mac',
    intro: 'O Univocal é um app pago para Mac que faz dois trabalhos com uma só instalação: lê em voz alta o texto selecionado e digita o que você dita no app em que estiver o cursor. O fabricante afirma que os dois funcionam no seu próprio Mac com Apple silicon. Esta análise resume o que o site, o changelog e a política de privacidade do fabricante documentam, o que eles deixam de dizer e como o Univocal se compara a outras ferramentas de voz do diretório.',
    metaDescription: 'Análise do Univocal: leitura em voz alta e ditado no Mac, local segundo o fabricante. US$ 39 únicos após 14 dias de teste. Teste prático vinculado.',
    twitterDescription: 'Análise do Univocal: um app de Mac para ler texto em voz alta e ditar, processado no seu próprio Mac segundo o fabricante. Preço, privacidade, limites e alternativas.',
    audience: 'Usuários de Mac que querem texto para voz e ditado em um só app, sem serviço na nuvem nem assinatura — cobre preço, instalação, privacidade, limites e alternativas.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'análise univocal',
      'univocal app mac',
      'leitura em voz alta e ditado no mac',
      'texto para voz local no mac',
      'ditado offline mac apple silicon',
      'voz para texto privado no mac',
      'texto para voz e voz para texto em um só app',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Univocal é um app para Mac sem código-fonte publicado que lê em voz alta o texto selecionado e digita seu ditado; segundo o fabricante, tudo roda no seu Mac Apple silicon.** US$ 39 únicos após 14 dias de teste; versão 0.3.41, de 19 de dezembro de 2026.',
    quickAnswerTop: {
      pt: {
        question: 'O Univocal é um app local de leitura em voz alta e ditado?',
        answer: 'Segundo o fabricante, sim: os dois sentidos funcionam no seu Mac, e nada do que você dita ou lê é enviado para lugar nenhum. A primeira abertura ainda baixa cerca de 1,2 GB de software de fala e modelos, e as verificações de licença e de atualização usam a internet. O código não é publicado e o PromptQuorum não inspecionou o tráfego de rede, então a afirmação é do próprio fabricante.',
        bullets: [
          'Selecione o texto e pressione Option-Shift-R para ouvi-lo; segure a tecla Option direita para ditar. Os dois atalhos podem ser alterados.',
          'Preço: US$ 39 únicos, uma licença para até três Macs, teste de 14 dias sem cartão nem conta e reembolso de 30 dias. Há um preço de fim de ano de US$ 27,30 listado até 31 de dezembro.',
          'O site cita as vozes Kokoro e, no macOS 26, o reconhecimento de fala no aparelho da Apple para a digitação ao vivo, mas não o modelo de ditado.',
          'Apenas Macs com Apple silicon e macOS 14 ou mais recente; sem versão para Intel, Windows, iPhone ou Android.',
          'O Univocal Connect permite que outros apps locais enviem texto para leitura; há um plugin do Obsidian e uma extensão para navegadores Chromium na lista.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'Obter o Univocal', anchor: 'get-it' },
      { label: 'Univocal em resumo', anchor: 'at-a-glance' },
      { label: 'O que é o Univocal', anchor: 'what-is-univocal' },
      { label: 'Primeiros passos', anchor: 'how-to-get-started' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Modelos e hardware', anchor: 'models-hardware' },
      { label: 'Privacidade, licença e custo', anchor: 'privacy' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'Univocal e as alternativas', anchor: 'vs-alternatives' },
      { label: 'A palavra do desenvolvedor', anchor: 'from-the-maker' },
      { label: 'Para quem o Univocal serve', anchor: 'who-should-use' },
      { label: 'Para quem o Univocal não serve', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura relacionada', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Univocal é um app pago para Mac que reúne texto para voz e ditado e, segundo o fabricante, processa os dois no seu próprio Mac em vez de em um serviço na nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Pense em duas teclas do seu teclado: uma faz o Mac ler o que você selecionou, a outra transforma o que você fala em texto digitado, e o fabricante diz que nenhuma das duas envia sua voz ou seu texto para fora.',
          },
        ],
        items: [
          'Afirmação de uso local: os dois sentidos funcionam no Mac; o download da primeira abertura, as verificações de licença e as verificações diárias de atualização ainda usam a internet.',
          'Licença e fabricante: proprietário, publicado pela NarNar Labs LLC, que segundo seus termos de licença é uma sociedade de responsabilidade limitada da Pensilvânia (EUA); nenhum repositório de código-fonte foi encontrado.',
          'Preço: US$ 39 únicos com teste de 14 dias; há um preço de fim de ano de US$ 27,30 listado até 31 de dezembro.',
          'Manutenção: o changelog lista a versão 0.3.41 de 19 de dezembro de 2026, com lançamentos desde a 0.3.0 de 29 de julho de 2026.',
          'Lacunas: apenas Apple silicon e macOS 14 ou mais recente, nenhum modelo de ditado citado e nada nas páginas sobre assinatura de código.',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Obter o Univocal',
        content: [
          '**O Univocal é instalado como qualquer app de Mac, sem precisar de terminal.** O link oficial de download entrega uma imagem de disco, e os modelos de fala são baixados na primeira abertura.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            Plataforma: 'Mac',
            'Onde obter': '[Baixar para Mac](https://univocalapp.com/download) — .dmg, Apple silicon, macOS 14 ou mais recente',
          },
          {
            Plataforma: 'Teste grátis (14 dias)',
            'Onde obter': '[Página de compra](https://univocalapp.com/purchase/) — produto completo, sem cartão, sem conta',
          },
          {
            Plataforma: 'Guia de configuração',
            'Onde obter': '[Download e primeira abertura](https://univocalapp.com/downloading/)',
          },
          {
            Plataforma: 'Notas de versão',
            'Onde obter': '[Changelog](https://univocalapp.com/changelog/)',
          },
          {
            Plataforma: 'Site',
            'Onde obter': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            Plataforma: 'Política de privacidade',
            'Onde obter': '[Política de privacidade do Univocal](https://univocalapp.com/privacy/)',
          },
          {
            Plataforma: 'Código-fonte',
            'Onde obter': 'Nenhum repositório de código-fonte encontrado',
          },
        ],
        note: 'O site lista apenas uma versão para Mac. Windows, iOS e Android aparecem somente como um formulário de aviso, e Macs com Intel não são compatíveis.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal em resumo',
        columns: ['Atributo', 'Univocal'],
        rows: [
          { Atributo: 'Plataforma', Univocal: 'macOS 14+, somente Apple silicon' },
          { Atributo: 'Preço', Univocal: 'US$ 39 únicos; teste de 14 dias' },
          { Atributo: 'Licença', Univocal: 'Proprietária; sem código-fonte encontrado' },
          { Atributo: 'Execução', Univocal: 'No seu Mac; internet para downloads e verificações' },
          { Atributo: 'Idiomas', Univocal: '32 para ditado e leitura (página inicial)' },
          { Atributo: 'Transcrição em tempo real', Univocal: 'Digitação ao vivo enquanto você fala (changelog 0.3.17)' },
          { Atributo: 'Clonagem de voz', Univocal: 'Não informado' },
          { Atributo: 'Identificação de falantes', Univocal: 'Não informado' },
          { Atributo: 'Servidor de API local', Univocal: 'Não informado; Univocal Connect para apps locais' },
        ],
        note: 'Os atributos seguem as comparações de voz para texto e texto para voz usadas no Diretório de Software de LLM Local. Uma informação ausente no site significa desconhecido, não sem suporte.',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'O que é o Univocal',
        content: [
          '**O Univocal é um utilitário de voz com duas funções: leitura em voz alta e ditado.** Você seleciona um texto e pressiona um atalho para ouvi-lo, ou segura uma tecla, fala e solta para que o texto seja digitado no cursor, por exemplo em um cliente de e-mail, em uma nota ou em um chat.',
          'Ele é publicado pela NarNar Labs LLC. Segundo os termos de licença, é uma sociedade de responsabilidade limitada da Pensilvânia (EUA) e os termos são regidos pela lei da Pensilvânia; as páginas do fabricante não citam um fundador nem um endereço postal, apenas um e-mail de suporte. Esta análise se baseia nas páginas listadas em Fontes; a PromptQuorum também fez uma sessão em primeira mão em um Mac M4 Pro de 24 GB com a versão 0.3.33 (veja Leituras relacionadas), uma primeira olhada e não uma avaliação completa: o ditado funcionou em inglês, francês e alemão, a leitura em voz alta do texto selecionado não iniciou. As versões posteriores não fizeram parte dessa sessão. Por isso qualidade da voz, precisão e velocidade continuam sem avaliação aqui.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Primeiros passos',
        content: [
          '**A configuração é uma instalação, um download na primeira abertura e dois atalhos.** Os passos seguem a página de configuração e o changelog do fabricante.',
        ],
        numberedItems: [
          {
            title: 'Instale o app',
            whyItMatters: 'Abra o .dmg baixado, mova o Univocal para Aplicativos e inicie o teste de 14 dias; não é preciso cartão nem conta.',
          },
          {
            title: 'Deixe a primeira abertura terminar',
            whyItMatters: 'O app baixa cerca de 1,2 GB de software de fala e modelos. A versão 0.3.11 acrescentou a opção de começar a usá-lo antes de o download terminar.',
          },
          {
            title: 'Conceda as permissões do macOS',
            whyItMatters: 'O ditado exige permissão de Microfone e de Acessibilidade, e a leitura do texto selecionado exige permissão de Acessibilidade, segundo o fabricante.',
          },
          {
            title: 'Leia e dite',
            whyItMatters: 'Selecione o texto e pressione Option-Shift-R para ouvi-lo, ou segure a tecla Option direita e fale. Os dois padrões podem ser alterados.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O conjunto de recursos gira em torno de leitura e ditado privados em qualquer app do Mac.** Tudo abaixo vem do site, da página de privacidade e do changelog.',
        ],
        items: [
          '**Leitura em voz alta.** O texto selecionado é lido com destaque palavra por palavra; sem seleção, ele lê o último texto copiado. A velocidade chega a 4x desde a versão 0.3.16.',
          '**Ditado.** O texto aparece no cursor, com pontuação, capitalização e quebras de parágrafo inferidas enquanto você fala; digitação ao vivo desde a versão 0.3.17, desativada por padrão em novas instalações a partir da versão 0.3.28.',
          '**32 idiomas.** A leitura e o ditado compartilham a lista de idiomas, e o changelog descreve o ditado com idiomas misturados.',
          '**Páginas da web.** O changelog lista a leitura a partir do Safari (0.3.34), a leitura de páginas da web com o atalho de leitura (0.3.35) e mais navegadores compatíveis (0.3.38); também lista um plugin do Zotero e o PreviewMD como downloads nos Ajustes (0.3.34).',
          '**Univocal Connect.** Outros apps locais podem enviar texto para ser lido; há um plugin do Obsidian e uma extensão de leitura em voz alta para Chrome, Edge, Brave, Vivaldi e Arc na lista.',
          '**Histórico.** Segundo a página de privacidade, os últimos 20 ditados e os últimos 10 textos lidos em voz alta ficam guardados no Mac; o texto lido via Connect não é incluído.',
          '**Idiomas da interface.** O changelog (0.3.22) lista traduções para japonês, chinês, coreano e espanhol; as interfaces em alemão e francês não foram confirmadas nas páginas lidas.',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Modelos e hardware',
        content: [
          '**O fabricante cita o Kokoro para as vozes de leitura e o SpeechAnalyzer da Apple para um rascunho ao vivo no macOS 26, mas não cita o modelo de ditado.** A página de privacidade diz que o software de fala vem do PyPI e os modelos do Hugging Face, cerca de 1,2 GB no total, e que um mecanismo local escuta no Mac em 127.0.0.1:8787. Os termos de licença citam o whisper.cpp e os pesos do OpenAI Whisper entre os componentes de terceiros e o Supertonic 3 como modelo de síntese de voz para coreano e outros idiomas, mas não dizem qual modelo faz o ditado; o Parakeet não é mencionado.',
          'Os requisitos são um Mac com Apple silicon e macOS 14 ou mais recente. Alguns idiomas de leitura, entre eles coreano e alemão, baixam cerca de 400 MB a mais no primeiro uso. Nenhum valor de RAM e nenhum número de velocidade ou precisão são publicados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade, licença e custo',
        content: [
          '**A página de privacidade diz que nada do que você dita ou lê é enviado para lugar nenhum e que o app não tem conta, análises nem relatório de falhas.** A internet ainda entra em outros pontos: downloads do PyPI, do Hugging Face e, se o Mac não tiver Python, do GitHub; uma ativação de licença que envia a chave de licença e o nome do Mac ao servidor do próprio fabricante (univocalapp.com), sem verificação durante o teste; e uma verificação diária de atualização no site do fabricante. Segundo a página de privacidade, uma chave não reconhecida pode ser enviada uma vez ao Lemon Squeezy para consulta até 31 de março de 2027, e um servidor inacessível não bloqueia o uso. Relatórios de problemas só são enviados quando você pressiona Enviar relatório. O site, ao contrário do app, usa o Cloudflare Web Analytics. O código não é publicado e o PromptQuorum não examinou o tráfego de rede, então essas afirmações são do próprio fabricante.',
          'É um produto pago e proprietário: US$ 39 únicos, uma licença para até três Macs, teste de 14 dias e reembolso de 30 dias. A página de compra, lida em 22 de dezembro de 2026, também lista um preço de fim de ano de US$ 27,30 em vez de US$ 39 até 31 de dezembro, sem indicar o ano; os códigos anteriores de lançamento e de Black Friday não aparecem mais. Confira a página para saber o preço no momento da compra. As comparações do fabricante com outros apps no próprio site são afirmações do fabricante e não foram verificadas aqui.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras',
        columns: ['Vantagem', 'O que significa na prática', 'Limitação / ressalva'],
        rows: [
          {
            Vantagem: 'Leitura e ditado em um só app',
            'O que significa na prática': 'Uma instalação, uma licença e um histórico em vez de duas ferramentas.',
            'Limitação / ressalva': 'Apenas Mac; sem versão para Intel, Windows ou celular.',
          },
          {
            Vantagem: 'Processamento no seu Mac',
            'O que significa na prática': 'Fala e texto ficam na máquina, segundo o fabricante.',
            'Limitação / ressalva': 'Código fechado, então a afirmação não pode ser verificada; a primeira abertura exige cerca de 1,2 GB de downloads.',
          },
          {
            Vantagem: 'Preço único',
            'O que significa na prática': 'US$ 39 únicos, até três Macs, sem assinatura.',
            'Limitação / ressalva': 'Preço de tabela US$ 39; US$ 27,30 até 31 de dezembro.',
          },
          {
            Vantagem: '32 idiomas',
            'O que significa na prática': 'Leia e dite em muitos idiomas, inclusive com idiomas misturados no ditado.',
            'Limitação / ressalva': 'Sem dados de qualidade por idioma; o modelo de ditado não é citado.',
          },
          {
            Vantagem: 'Conexões com outros apps',
            'O que significa na prática': 'Obsidian, páginas da web e uma extensão podem enviar texto.',
            'Limitação / ressalva': 'Segundo a página de privacidade, a extensão roda em todas as páginas da web; leia as permissões antes.',
          },
          {
            Vantagem: 'Versões frequentes',
            'O que significa na prática': 'A versão 0.3.41 tem a data de 19 de dezembro de 2026.',
            'Limitação / ressalva': 'Versão 0.x; a entrada mais antiga do changelog é a 0.3.0, de 29 de julho de 2026, então o app parece jovem.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal e as alternativas',
        content: [
          'Estas são as ferramentas de voz mais próximas do diretório: um app gratuito de leitura em voz alta, um estúdio gratuito que faz os dois trabalhos e três apps de ditado para Mac.',
        ],
        columns: ['App', 'Plataformas', 'Preço e licença', 'Função', 'Diferença principal'],
        rows: [
          {
            App: 'Univocal',
            Plataformas: 'Mac',
            'Preço e licença': 'US$ 39 únicos, proprietário',
            Função: 'Leitura em voz alta e ditado',
            'Diferença principal': 'Os dois trabalhos em um app pago para Mac',
          },
          {
            App: '[Parrot](/pt/power-local-llm/parrot-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço e licença': 'Grátis, MIT',
            Função: 'Somente leitura em voz alta',
            'Diferença principal': 'Gratuito e de código aberto; sem ditado',
          },
          {
            App: '[Voicebox](/pt/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço e licença': 'Grátis, MIT',
            Função: 'Estúdio de voz com ditado',
            'Diferença principal': 'Acrescenta clonagem de voz e um servidor MCP',
          },
          {
            App: '[Weesper Neon Flow](/pt/power-local-llm/weesper-neon-flow-review)',
            Plataformas: 'Mac, Windows',
            'Preço e licença': 'Teste, depois 5 EUR/mês ou 99 EUR únicos',
            Função: 'Ditado por atalho',
            'Diferença principal': 'Whisper no aparelho; inclui Windows, sem leitura',
          },
          {
            App: '[Sprich](/pt/power-local-llm/sprich-review)',
            Plataformas: 'Mac',
            'Preço e licença': 'Freemium, proprietário',
            Função: 'Ditado para Mac',
            'Diferença principal': 'Voltado primeiro ao alemão, com plano grátis; sem leitura',
          },
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac',
            'Preço e licença': 'Freemium, proprietário',
            Função: 'App de transcrição para Mac',
            'Diferença principal': 'Feito primeiro para arquivos e reuniões',
          },
        ],
        note: 'Plataformas, preços e recursos de apps de terceiros mudam com frequência. Confira os dados atuais na página de cada projeto antes de decidir.',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do desenvolvedor',
        content: [
          'O desenvolvedor do Univocal enviou a nota abaixo. Ela é apresentada como palavras dele, não como avaliação editorial independente do PromptQuorum; o PromptQuorum não verificou essas afirmações nem testou a extensão do Safari, que, segundo ele, ainda não tinha sido lançada em novembro de 2026:',
          '"Eu costumo misturar inglês e coreano na mesma frase. Criei o Univocal porque queria ditar do jeito que falo e depois ouvir o que escrevi."',
          '"Eu pagava assinaturas separadas para ditado e para leitura em voz alta. Com o Univocal, quis os dois em um só app para Mac. Você dita onde o cursor estiver e pode trocar de idioma no meio da frase. O texto selecionado ou copiado vai para um painel de leitura uniforme que destaca cada palavra enquanto ela é falada. O processamento de voz fica no Mac e funciona offline depois da configuração inicial."',
          '"Uma coisa em desenvolvimento é uma extensão do Safari para enviar páginas ao Univocal para leitura. Ela ainda não foi lançada."',
        ],
        note: '— O desenvolvedor do Univocal',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o Univocal serve',
        items: [
          '**Usuários de Mac que ouvem e ditam.** Leitura e ditado compartilham um app e uma licença.',
          '**Quem evita serviços de voz na nuvem.** As duas funções rodam no Mac, segundo o fabricante.',
          '**Usuários multilíngues.** 32 idiomas para leitura e ditado.',
          '**Quem prefere pagar uma vez.** Não há assinatura.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o Univocal não serve',
        items: [
          '**Usuários de Mac com Intel, Windows, iPhone e Android.** Existe apenas uma versão para Mac com Apple silicon.',
          '**Quem precisa de software auditável.** Nenhum código-fonte foi encontrado e as afirmações de privacidade não podem ser inspecionadas.',
          '**Quem quer software gratuito.** Após o teste, o uso é pago; o Parrot é gratuito para leitura e o Voicebox é gratuito para os dois.',
          '**Quem precisa trabalhar sem nenhuma internet.** A primeira abertura exige cerca de 1,2 GB de downloads.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Univocal funciona offline?',
            a: 'A página de compra diz que o ditado funciona offline após o download da primeira abertura. A página de privacidade diz que, se o serviço de licenças não puder ser alcançado, o Univocal continua funcionando, então não deveria bloquear o uso offline. O PromptQuorum não testou o app offline.',
          },
          {
            q: 'Minha voz é enviada para a nuvem?',
            a: 'A página de privacidade diz que nada do que você dita ou lê é enviado para lugar nenhum. No macOS 26, a digitação ao vivo também usa o reconhecimento de fala no aparelho da Apple. O código não é publicado e o PromptQuorum não inspecionou o tráfego de rede.',
          },
          {
            q: 'Qual modelo de fala o Univocal usa?',
            a: 'As páginas citam as vozes Kokoro para leitura. Os termos de licença citam o whisper.cpp e os pesos do OpenAI Whisper entre os componentes de terceiros e o Supertonic 3 como modelo de síntese de voz para coreano e outros idiomas, mas não dizem qual modelo faz o ditado; o Parakeet não é mencionado.',
          },
          {
            q: 'Posso usar uma licença em vários Macs?',
            a: 'Sim, até três; um Mac pode ser removido da licença em Configurações, segundo a página de compra.',
          },
          {
            q: 'Quem faz o Univocal?',
            a: 'A NarNar Labs LLC, que segundo seus termos de licença é uma sociedade de responsabilidade limitada da Pensilvânia (EUA). As páginas não citam um fundador.',
          },
          {
            q: 'Em que o Univocal difere do ditado e da leitura da seleção integrados ao macOS?',
            a: 'As páginas de suporte da Apple, lidas em 22 de dezembro de 2026, descrevem as duas funções como integradas ao macOS: o ditado nos ajustes de Teclado e a leitura da seleção em Acessibilidade, com Option-Esc como atalho padrão. As duas vêm com o macOS sem custo adicional. O Univocal é um app pago à parte, e o PromptQuorum não comparou a qualidade das duas abordagens.',
          },
          {
            q: 'O Univocal transcreve arquivos de áudio ou reuniões?',
            a: 'As páginas lidas em 22 de dezembro de 2026 descrevem o ditado ao vivo no app ativo e a leitura de texto em voz alta, mas não a transcrição de arquivos ou reuniões. O MacWhisper, na tabela acima, é pensado primeiro para arquivos e reuniões.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Univocal serve bem se você tem um Mac com Apple silicon, quer texto para voz e ditado em um só app em que, segundo o fabricante, tudo roda no seu próprio computador, e aceita pagar uma vez por um software sem código-fonte publicado. Ele tem teste de 14 dias, preço único e uma versão bem recente.',
          'As ressalvas são o alcance e a verificabilidade: sem versão para Intel, Windows ou celular, sem código publicado, um modelo de ditado não citado e afirmações de privacidade que o PromptQuorum não pôde verificar. Use o teste antes de comprar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Univocal](https://univocalapp.com/) — recursos, idiomas e requisitos.',
          '[Download e primeira abertura](https://univocalapp.com/downloading/) — nome do arquivo do instalador e configuração.',
          '[Página de compra](https://univocalapp.com/purchase/) — preço, teste, licença e condições de reembolso.',
          '[Changelog](https://univocalapp.com/changelog/) — histórico de versões; versão 0.3.41 datada de 19 de dezembro de 2026, lida em 22 de dezembro de 2026.',
          '[Termos de licença](https://univocalapp.com/terms/) — entidade legal, lei aplicável, componentes de terceiros, lidos em 22 de dezembro de 2026.',
          '[Suporte da Apple: ditado no Mac](https://support.apple.com/pt-br/guide/mac-help/mh40584/mac) e [leitura da seleção](https://support.apple.com/pt-br/guide/mac-help/mh27448/mac) — as funções integradas do macOS, lidas em 22 de dezembro de 2026.',
          '[Política de privacidade](https://univocalapp.com/privacy/) — tratamento de dados e hosts de rede.',
          '[Página de alternativas](https://univocalapp.com/alternatives/) — atalhos, permissões e as comparações do próprio fabricante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Teste prático do Univocal](/pt/power-local-llm/univocal-hands-on-test) — uma primeira sessão em um Mac M4 Pro de 24 GB: o ditado funcionou em inglês, francês e alemão, a leitura em voz alta do texto selecionado não iniciou; cada afirmação é rotulada conforme a forma como se sabe.',
          '[Ferramentas locais de voz e fala comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — texto para voz, voz para texto e agentes de voz lado a lado.',
          '[Análise do Parrot](/pt/power-local-llm/parrot-review) — um app gratuito de leitura em voz alta offline para três sistemas de desktop.',
          '[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — um estúdio de voz gratuito com ditado e clonagem de voz.',
          '[Análise do Weesper Neon Flow](/pt/power-local-llm/weesper-neon-flow-review) — ditado offline pago para Mac e Windows.',
          '[Melhor texto para voz local no Mac](/pt/power-local-llm/best-local-tts-mac) — opções de leitura em voz alta para Apple silicon.',
          '[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de IA local em várias plataformas.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-ar.webp',
    title: 'مراجعة Univocal: القراءة الصوتية والإملاء على جهاز Mac',
    seoTitle: 'مراجعة Univocal: تطبيق قراءة صوتية وإملاء لأجهزة Mac',
    intro: 'Univocal تطبيق مدفوع لأجهزة Mac يؤدي مهمتين بتثبيت واحد: يقرأ النص المحدد بصوت مسموع، ويكتب ما تمليه في أي تطبيق يوجد فيه المؤشر. ويقول مطوّره إن الوظيفتين تعملان على جهاز Mac لديك الذي يعمل بمعالج Apple silicon. تلخّص هذه المراجعة ما يوثّقه موقع المطوّر وسجل التغييرات وسياسة الخصوصية، وما تتركه دون ذكر، وكيف يقارن Univocal بأدوات الصوت الأخرى في الدليل.',
    metaDescription: 'مراجعة Univocal: تطبيق قراءة صوتية وإملاء لأجهزة Mac يعمل على جهازك بحسب مطوّره. $39 لمرة واحدة بعد تجربة 14 يومًا. الاختبار العملي مرتبط.',
    twitterDescription: 'مراجعة Univocal: تطبيق واحد لأجهزة Mac للقراءة الصوتية والإملاء، تتم معالجتهما على جهازك بحسب مطوّره. السعر والخصوصية والحدود والبدائل.',
    audience: 'مستخدمو Mac الذين يريدون تحويل النص إلى كلام والإملاء في تطبيق واحد دون خدمة سحابية أو اشتراك — يغطي السعر والتثبيت والخصوصية والحدود والبدائل.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'مراجعة univocal',
      'تطبيق univocal لأجهزة mac',
      'قراءة صوتية وإملاء على mac',
      'تحويل النص إلى كلام محلي على mac',
      'إملاء دون اتصال على mac بمعالج apple silicon',
      'تحويل الكلام إلى نص بخصوصية على mac',
      'تحويل النص إلى كلام والكلام إلى نص في تطبيق واحد',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocal تطبيق لأجهزة Mac دون شيفرة مصدرية منشورة يقرأ النص المحدد بصوت مسموع ويكتب ما تمليه، ويقول مطوّره إن الوظيفتين تعملان على جهاز Mac لديك بمعالج Apple silicon.** يكلّف $39 لمرة واحدة بعد تجربة 14 يومًا؛ ويذكر سجل التغييرات الإصدار 0.3.41 الصادر في 19 ديسمبر 2026.',
    quickAnswerTop: {
      ar: {
        question: 'هل Univocal تطبيق محلي للقراءة الصوتية والإملاء؟',
        answer: 'بحسب مطوّره نعم: يعمل الاتجاهان على جهاز Mac لديك، ولا يُرسل أي شيء تمليه أو تقرؤه إلى أي مكان. ويُنزّل التشغيل الأول مع ذلك نحو 1.2 GB من برمجيات الكلام والنماذج، ويستخدم فحص الترخيص والتحديثات الإنترنت. الشيفرة غير منشورة ولم تفحص PromptQuorum حركة الشبكة، لذا فالادعاء من المطوّر نفسه.',
        bullets: [
          'حدّد نصًا واضغط على Option-Shift-R لسماعه؛ واضغط مطولًا على مفتاح Option الأيمن للإملاء. ويمكن تغيير الاختصارين.',
          'الأسعار: $39 لمرة واحدة، وترخيص واحد لما يصل إلى ثلاثة أجهزة Mac، وتجربة 14 يومًا دون بطاقة أو حساب، واسترداد خلال 30 يومًا. ويُدرج سعر لنهاية العام هو $27.30 حتى 31 ديسمبر.',
          'يذكر الموقع أصوات Kokoro، وعلى macOS 26 التعرف على الكلام من Apple على الجهاز للكتابة الفورية، لكنه لا يذكر نموذج الإملاء.',
          'أجهزة Mac بمعالج Apple silicon مع macOS 14 أو أحدث فقط؛ لا نسخة لنظام Intel أو Windows أو iPhone أو Android.',
          'يتيح Univocal Connect لتطبيقات محلية أخرى إرسال النص ليُقرأ؛ وتُذكر إضافة لـ Obsidian وملحق لمتصفحات Chromium.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على Univocal',
        anchor: 'get-it',
      },
      {
        label: 'Univocal في لمحة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو Univocal',
        anchor: 'what-is-univocal',
      },
      {
        label: 'البدء',
        anchor: 'how-to-get-started',
      },
      {
        label: 'الميزات',
        anchor: 'features',
      },
      {
        label: 'النماذج والعتاد',
        anchor: 'models-hardware',
      },
      {
        label: 'الخصوصية والترخيص والتكلفة',
        anchor: 'privacy',
      },
      {
        label: 'المزايا والقيود',
        anchor: 'tradeoffs',
      },
      {
        label: 'Univocal مقابل البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'من مطوّر التطبيق',
        anchor: 'from-the-maker',
      },
      {
        label: 'لمن يناسب Univocal',
        anchor: 'who-should-use',
      },
      {
        label: 'لمن لا يناسب Univocal',
        anchor: 'who-should-not-use',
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
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocal تطبيق مدفوع لأجهزة Mac يجمع بين تحويل النص إلى كلام والإملاء، ويعالج الاثنين على جهاز Mac لديك بدل خدمة سحابية، بحسب مطوّره.',
          },
          {
            type: 'plain-terms',
            text: 'فكّر في مفتاحين على لوحة المفاتيح: أحدهما يجعل Mac يقرأ ما حددته، والآخر يحوّل ما تقوله إلى نص مكتوب، ويقول المطوّر إن أيًّا منهما لا يرسل صوتك أو نصك بعيدًا.',
          },
        ],
        items: [
          'الادعاء المحلي: يعمل الاتجاهان على جهاز Mac؛ ويظل الإنترنت مستخدمًا في التنزيل عند التشغيل الأول وفحوص الترخيص وفحص التحديثات اليومي.',
          'الترخيص والمطوّر: مملوك، وتنشره NarNar Labs LLC، التي تصفها شروط الترخيص بأنها شركة ذات مسؤولية محدودة في ولاية بنسلفانيا بالولايات المتحدة؛ لم يُعثر على مستودع للشيفرة المصدرية.',
          'السعر: $39 لمرة واحدة مع تجربة لمدة 14 يومًا؛ ويُدرج سعر لنهاية العام هو $27.30 حتى 31 ديسمبر.',
          'الصيانة: يذكر سجل التغييرات الإصدار 0.3.41 بتاريخ 19 ديسمبر 2026، مع إصدارات متتالية منذ 0.3.0 في 29 يوليو 2026.',
          'الثغرات: Apple silicon وmacOS 14 أو أحدث فقط، ولا نموذج إملاء مذكور بالاسم، ولا شيء في الصفحات عن توقيع الشيفرة.',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'الحصول على Univocal',
        content: [
          '**يُثبَّت Univocal مثل أي تطبيق لنظام Mac، ولا حاجة إلى الطرفية.** يقدّم رابط التنزيل الرسمي صورة قرص، وتُجلب نماذج الكلام عند التشغيل الأول.',
        ],
        columns: [
          'المنصة',
          'مصدر الحصول',
        ],
        rows: [
          {
            'المنصة': 'Mac',
            'مصدر الحصول': '[التنزيل لـ Mac](https://univocalapp.com/download) — ملف .dmg، Apple silicon، macOS 14 أو أحدث',
          },
          {
            'المنصة': 'تجربة مجانية (14 يومًا)',
            'مصدر الحصول': '[صفحة الشراء](https://univocalapp.com/purchase/) — المنتج كاملًا، دون بطاقة ودون حساب',
          },
          {
            'المنصة': 'دليل الإعداد',
            'مصدر الحصول': '[التنزيل والتشغيل الأول](https://univocalapp.com/downloading/)',
          },
          {
            'المنصة': 'ملاحظات الإصدار',
            'مصدر الحصول': '[سجل التغييرات](https://univocalapp.com/changelog/)',
          },
          {
            'المنصة': 'الموقع',
            'مصدر الحصول': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مصدر الحصول': '[سياسة خصوصية Univocal](https://univocalapp.com/privacy/)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'مصدر الحصول': 'لم يُعثر على مستودع للشيفرة المصدرية',
          },
        ],
        note: 'يعرض الموقع نسخة Mac فقط. أما Windows وiOS وAndroid فتظهر فقط في نموذج «أبلغني»، ولا تُدعم أجهزة Mac بمعالج Intel.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal في لمحة',
        columns: [
          'الخاصية',
          'Univocal',
        ],
        rows: [
          {
            'الخاصية': 'المنصة',
            'Univocal': 'macOS 14+، Apple silicon فقط',
          },
          {
            'الخاصية': 'السعر',
            'Univocal': '$39 لمرة واحدة؛ تجربة 14 يومًا',
          },
          {
            'الخاصية': 'الترخيص',
            'Univocal': 'مملوك؛ لم يُعثر على الشيفرة المصدرية',
          },
          {
            'الخاصية': 'مكان التشغيل',
            'Univocal': 'على جهاز Mac لديك؛ إنترنت للتنزيلات والفحوص',
          },
          {
            'الخاصية': 'اللغات',
            'Univocal': '32 للإملاء والقراءة (الصفحة الرئيسية)',
          },
          {
            'الخاصية': 'التحويل الفوري',
            'Univocal': 'كتابة فورية أثناء التحدث (سجل التغييرات 0.3.17)',
          },
          {
            'الخاصية': 'استنساخ الأصوات',
            'Univocal': 'غير مذكور',
          },
          {
            'الخاصية': 'تمييز المتحدثين',
            'Univocal': 'غير مذكور',
          },
          {
            'الخاصية': 'خادم API محلي',
            'Univocal': 'غير مذكور؛ Univocal Connect للتطبيقات المحلية',
          },
        ],
        note: 'تتبع الخصائص مقارنتي تحويل الكلام إلى نص وتحويل النص إلى كلام المستخدمتين في Local LLM Software Directory. غياب الذكر في الموقع يعني غير معروف، لا غير مدعوم.',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'ما هو Univocal',
        content: [
          '**Univocal أداة صوتية بوظيفتين: القراءة الصوتية والإملاء.** تحدد نصًا وتضغط على اختصار لسماعه، أو تضغط مطولًا على مفتاح وتتحدث ثم تتركه ليُكتب النص عند المؤشر، مثلًا في برنامج بريد أو ملاحظة أو دردشة.',
          'تنشره NarNar Labs LLC. وبحسب شروط الترخيص فهي شركة ذات مسؤولية محدودة في ولاية بنسلفانيا بالولايات المتحدة، وتخضع الشروط لقانون بنسلفانيا؛ ولا تذكر صفحات المطوّر مؤسسًا ولا عنوانًا بريديًا، بل بريدًا إلكترونيًا للدعم فقط. تعتمد هذه المراجعة على الصفحات المدرجة تحت «المصادر»؛ وأجرت PromptQuorum أيضًا جلسة واحدة مباشرة على جهاز Mac M4 Pro بذاكرة 24 GB بالإصدار 0.3.33 (انظر «قراءات ذات صلة»)، وكانت نظرة أولى وليست تقييمًا كاملًا: عمل الإملاء بالإنجليزية والفرنسية والألمانية، ولم تبدأ قراءة النص المحدد بصوت عالٍ. ولم تكن الإصدارات اللاحقة جزءًا من تلك الجلسة. لذلك ما زالت جودة الصوت والدقة والسرعة غير مقيَّمة هنا.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'البدء',
        content: [
          '**الإعداد هو تثبيت وتنزيل عند التشغيل الأول واختصاران.** تتبع الخطوات صفحة الإعداد وسجل التغييرات لدى المطوّر.',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'افتح ملف .dmg الذي نزّلته، وانقل Univocal إلى مجلد التطبيقات، وابدأ التجربة لمدة 14 يومًا؛ ولا حاجة إلى بطاقة ولا حساب.',
          },
          {
            title: 'دع التشغيل الأول ينتهي',
            whyItMatters: 'ينزّل التطبيق نحو 1.2 GB من برمجيات الكلام والنماذج. وأضاف الإصدار 0.3.11 خيار بدء الاستخدام قبل اكتمال التنزيل.',
          },
          {
            title: 'امنح أذونات macOS',
            whyItMatters: 'يحتاج الإملاء إلى إذن الميكروفون وإذن إمكانية الوصول، وتحتاج قراءة النص المحدد إلى إذن إمكانية الوصول، بحسب المطوّر.',
          },
          {
            title: 'اقرأ وأمل',
            whyItMatters: 'حدّد نصًا واضغط على Option-Shift-R لسماعه، أو اضغط مطولًا على مفتاح Option الأيمن وتحدث. ويمكن تغيير الاختصارين الافتراضيين.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**تتمحور الميزات حول قراءة وإملاء خاصين في أي تطبيق على Mac.** كل ما يلي مصدره الموقع وصفحة الخصوصية وسجل التغييرات.',
        ],
        items: [
          '**القراءة الصوتية.** يُقرأ النص المحدد مع تمييز الكلمة تلو الأخرى؛ وإن لم يكن هناك تحديد فيقرأ آخر نص نُسخ. وتصل السرعة إلى 4 أضعاف منذ الإصدار 0.3.16.',
          '**الإملاء.** يظهر النص عند المؤشر، مع استنتاج الترقيم والأحرف الكبيرة وفواصل الفقرات أثناء حديثك؛ والكتابة الفورية موجودة منذ الإصدار 0.3.17، وهي معطّلة افتراضيًا للتثبيتات الجديدة منذ الإصدار 0.3.28.',
          '**32 لغة.** تشترك القراءة والإملاء في قائمة اللغات نفسها، ويصف سجل التغييرات الإملاء بلغات مختلطة.',
          '**صفحات الويب.** يذكر سجل التغييرات القراءة من Safari (0.3.34)، وقراءة صفحات الويب باختصار القراءة (0.3.35)، ودعم متصفحات أكثر (0.3.38)؛ كما يذكر إضافة Zotero وPreviewMD للتنزيل من الإعدادات (0.3.34).',
          '**Univocal Connect.** يمكن لتطبيقات محلية أخرى إرسال النص ليُقرأ؛ وتُذكر إضافة لـ Obsidian وملحق قراءة صوتية لمتصفحات Chrome وEdge وBrave وVivaldi وArc.',
          '**السجل.** بحسب صفحة الخصوصية، يُحتفظ على جهاز Mac بآخر 20 عملية إملاء وآخر 10 نصوص قُرئت بصوت عالٍ؛ ولا يُضاف النص المقروء عبر Connect.',
          '**لغات الواجهة.** يذكر سجل التغييرات (0.3.22) ترجمات إلى اليابانية والصينية والكورية والإسبانية؛ ولم تُؤكَّد واجهتا الألمانية والفرنسية في الصفحات المقروءة.',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'النماذج والعتاد',
        content: [
          '**يذكر المطوّر Kokoro لأصوات القراءة وSpeechAnalyzer من Apple للمسودة الفورية على macOS 26، لكنه لا يذكر اسم نموذج الإملاء.** تقول صفحة الخصوصية إن برمجيات الكلام تأتي من PyPI والنماذج من Hugging Face، بنحو 1.2 GB إجمالًا، وإن محركًا محليًا يستمع على جهاز Mac عند العنوان 127.0.0.1:8787. تذكر شروط الترخيص whisper.cpp وأوزان OpenAI Whisper ضمن المكوّنات الخارجية وتسمّي Supertonic 3 نموذجًا لتوليف الكلام للكورية ولغات أخرى، لكنها لا تبيّن أي نموذج يتولى الإملاء؛ ولا يُذكر Parakeet.',
          'المتطلبات هي جهاز Mac بمعالج Apple silicon مع macOS 14 أو أحدث. وتجلب بعض لغات القراءة، ومنها الكورية والألمانية، نحو 400 MB إضافية عند أول استخدام. ولا تُنشر أرقام للذاكرة ولا للسرعة أو الدقة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والترخيص والتكلفة',
        content: [
          '**تقول صفحة الخصوصية إن شيئًا مما تمليه أو تقرؤه لا يُرسل إلى أي مكان، وإن التطبيق بلا حساب ولا تحليلات ولا تقارير أعطال.** ويظل الإنترنت مستخدمًا في جوانب أخرى: تنزيلات من PyPI وHugging Face، ومن GitHub إن لم يكن لدى Mac بيئة Python؛ وتفعيل ترخيص يرسل مفتاح الترخيص واسم جهاز Mac إلى خادم المطوّر نفسه (univocalapp.com)، دون فحص خلال التجربة؛ وفحص تحديثات يومي مع موقع المطوّر. وبحسب صفحة الخصوصية، قد يُرسل مفتاح غير معروف مرة واحدة إلى Lemon Squeezy للاستعلام حتى 31 مارس 2027، ولا يؤدي تعذّر الوصول إلى الخادم إلى منعك من الاستخدام. ولا تُرسل تقارير المشكلات إلا عند الضغط على «إرسال التقرير». أما الموقع، بخلاف التطبيق، فيستخدم Cloudflare Web Analytics. الشيفرة غير منشورة ولم تفحص PromptQuorum حركة الشبكة، لذا فهذه الأقوال من المطوّر نفسه.',
          'هو منتج مدفوع ومملوك: $39 لمرة واحدة، وترخيص واحد لما يصل إلى ثلاثة أجهزة Mac، وتجربة 14 يومًا، واسترداد خلال 30 يومًا. وتدرج صفحة الشراء التي قُرئت في 22 ديسمبر 2026 أيضًا سعرًا لنهاية العام هو $27.30 بدلًا من $39 حتى 31 ديسمبر، دون ذكر السنة؛ ولم تعد رموز الإطلاق وBlack Friday السابقة مدرجة. فراجع الصفحة لمعرفة السعر وقت الشراء. أما مقارنات المطوّر مع تطبيقات أخرى على موقعه فهي ادعاءات من المطوّر ولم يُتحقق منها هنا.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المزايا والقيود',
        columns: [
          'الميزة',
          'ما تعنيه في الاستخدام الفعلي',
          'القيد / تنبيه',
        ],
        rows: [
          {
            'الميزة': 'القراءة والإملاء في تطبيق واحد',
            'ما تعنيه في الاستخدام الفعلي': 'تثبيت واحد وترخيص واحد وسجل واحد بدل أداتين.',
            'القيد / تنبيه': 'لأجهزة Mac فقط؛ لا نسخة لنظام Intel أو Windows أو الجوال.',
          },
          {
            'الميزة': 'المعالجة على جهاز Mac',
            'ما تعنيه في الاستخدام الفعلي': 'يبقى الكلام والنص على الجهاز، بحسب المطوّر.',
            'القيد / تنبيه': 'الشيفرة مغلقة، لذا لا يمكن التحقق من الادعاء؛ ويحتاج التشغيل الأول إلى نحو 1.2 GB من التنزيلات.',
          },
          {
            'الميزة': 'سعر لمرة واحدة',
            'ما تعنيه في الاستخدام الفعلي': '$39 لمرة واحدة، لما يصل إلى ثلاثة أجهزة Mac، دون اشتراك.',
            'القيد / تنبيه': 'السعر المعلن $39؛ و$27.30 حتى 31 ديسمبر.',
          },
          {
            'الميزة': '32 لغة',
            'ما تعنيه في الاستخدام الفعلي': 'القراءة والإملاء بلغات كثيرة، بما فيها الإملاء بلغات مختلطة.',
            'القيد / تنبيه': 'لا بيانات عن الجودة لكل لغة؛ ونموذج الإملاء غير مذكور بالاسم.',
          },
          {
            'الميزة': 'اتصالات مع تطبيقات أخرى',
            'ما تعنيه في الاستخدام الفعلي': 'يمكن لـ Obsidian وصفحات الويب وملحق المتصفح إرسال النص.',
            'القيد / تنبيه': 'بحسب صفحة الخصوصية، يعمل الملحق على جميع صفحات الويب؛ فاقرأ أذوناته أولًا.',
          },
          {
            'الميزة': 'إصدارات متكررة',
            'ما تعنيه في الاستخدام الفعلي': 'الإصدار 0.3.41 بتاريخ 19 ديسمبر 2026.',
            'القيد / تنبيه': 'إصدار 0.x؛ وأقدم مدخل في سجل التغييرات هو 0.3.0 بتاريخ 29 يوليو 2026، فيبدو التطبيق حديث العهد.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal مقابل البدائل',
        content: [
          'هذه أقرب أدوات الصوت في الدليل: تطبيق قراءة صوتية مجاني، واستوديو مجاني يؤدي المهمتين، وثلاثة تطبيقات إملاء لأجهزة Mac.',
        ],
        columns: [
          'التطبيق',
          'المنصات',
          'السعر والترخيص',
          'الدور',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': 'Univocal',
            'المنصات': 'Mac',
            'السعر والترخيص': '$39 لمرة واحدة، مملوك',
            'الدور': 'قراءة صوتية وإملاء',
            'الفرق الرئيسي': 'المهمتان في تطبيق مدفوع واحد لأجهزة Mac',
          },
          {
            'التطبيق': '[Parrot](/ar/power-local-llm/parrot-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر والترخيص': 'مجاني، MIT',
            'الدور': 'قراءة صوتية فقط',
            'الفرق الرئيسي': 'مجاني ومفتوح المصدر؛ دون إملاء',
          },
          {
            'التطبيق': '[Voicebox](/ar/power-local-llm/voicebox-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر والترخيص': 'مجاني، MIT',
            'الدور': 'استوديو صوتي مع إملاء',
            'الفرق الرئيسي': 'يضيف استنساخ الأصوات وخادم MCP',
          },
          {
            'التطبيق': '[Weesper Neon Flow](/ar/power-local-llm/weesper-neon-flow-review)',
            'المنصات': 'Mac وWindows',
            'السعر والترخيص': 'تجربة ثم 5 EUR/شهريًا أو 99 EUR لمرة واحدة',
            'الدور': 'إملاء بالضغط والتحدث',
            'الفرق الرئيسي': 'Whisper على الجهاز؛ يضيف Windows، دون قراءة صوتية',
          },
          {
            'التطبيق': '[Sprich](/ar/power-local-llm/sprich-review)',
            'المنصات': 'Mac',
            'السعر والترخيص': 'مجاني جزئيًا، مملوك',
            'الدور': 'إملاء لأجهزة Mac',
            'الفرق الرئيسي': 'يركّز أولًا على الألمانية مع خطة مجانية؛ دون قراءة صوتية',
          },
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'Mac',
            'السعر والترخيص': 'مجاني جزئيًا، مملوك',
            'الدور': 'تطبيق تحويل لأجهزة Mac',
            'الفرق الرئيسي': 'مصمم أولًا للملفات والاجتماعات',
          },
        ],
        note: 'تتغير منصات التطبيقات الخارجية وأسعارها وميزاتها كثيرًا. تحقق من التفاصيل الحالية في صفحة كل مشروع قبل أن تقرر.',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من مطوّر التطبيق',
        content: [
          'قدّم مطوّر Univocal الملاحظة التالية. تُعرض بوصفها كلماته هو، لا تقييمًا تحريريًا مستقلًا من PromptQuorum؛ لم يتحقق PromptQuorum من هذه الادعاءات ولم يختبر إضافة Safari التي قال المطوّر في نوفمبر 2026 إنها لم تصدر بعد:',
          '"كثيرًا ما أخلط بين الإنجليزية والكورية في الجملة الواحدة. صنعت Univocal لأنني أردت أن أُملي بالطريقة التي أتحدث بها، ثم أستمع إلى ما كتبته."',
          '"كنت أدفع اشتراكات منفصلة للإملاء وللقراءة بصوت عالٍ. وفي Univocal أردت الاثنين في تطبيق واحد لنظام Mac. يمكنك الإملاء حيث يوجد المؤشر وتبديل اللغة في منتصف الجملة. ينتقل النص المحدد أو المنسوخ إلى لوحة قراءة موحّدة تُبرز كل كلمة أثناء نطقها. تبقى معالجة الكلام على جهاز Mac وتعمل دون اتصال بعد الإعداد الأولي."',
          '"من الأشياء قيد التطوير إضافة لمتصفح Safari لإرسال الصفحات إلى Univocal كي يقرأها. لم تصدر بعد."',
        ],
        note: '— مطوّر Univocal',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب Univocal',
        items: [
          '**مستخدمو Mac الذين يستمعون ويُملون معًا.** القراءة والإملاء في تطبيق واحد وبترخيص واحد.',
          '**من يتجنبون خدمات الصوت السحابية.** تعمل الوظيفتان على جهاز Mac، بحسب المطوّر.',
          '**المستخدمون متعددو اللغات.** 32 لغة للقراءة والإملاء.',
          '**من يفضّلون الدفع مرة واحدة.** لا يُعرض اشتراك.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب Univocal',
        items: [
          '**مستخدمو Mac بمعالج Intel وWindows وiPhone وAndroid.** لا توجد سوى نسخة لأجهزة Mac بمعالج Apple silicon.',
          '**من يحتاجون إلى برنامج قابل للتدقيق.** لم يُعثر على شيفرة مصدرية، ولا يمكن فحص ادعاءات الخصوصية.',
          '**من يريدون برنامجًا مجانيًا.** بعد التجربة يصبح مدفوعًا؛ أما Parrot فمجاني للقراءة، وVoicebox مجاني للمهمتين.',
          '**من يجب أن يعملوا دون أي إنترنت إطلاقًا.** يحتاج التشغيل الأول إلى نحو 1.2 GB من التنزيلات.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Univocal دون اتصال بالإنترنت؟',
            a: 'تقول صفحة الشراء إن الإملاء يعمل دون اتصال بعد التنزيل عند التشغيل الأول. وتقول صفحة الخصوصية إن Univocal يواصل العمل إذا تعذّر الوصول إلى خدمة الترخيص، فلا ينبغي أن يمنع الاستخدام دون اتصال. ولم تختبره PromptQuorum دون اتصال.',
          },
          {
            q: 'هل يُرسل صوتي إلى السحابة؟',
            a: 'تقول صفحة الخصوصية إن شيئًا مما تمليه أو تقرؤه لا يُرسل إلى أي مكان. وعلى macOS 26 تستخدم الكتابة الفورية أيضًا التعرف على الكلام من Apple على الجهاز. الشيفرة غير منشورة ولم تفحص PromptQuorum حركة الشبكة.',
          },
          {
            q: 'ما نموذج الكلام الذي يستخدمه Univocal؟',
            a: 'تذكر الصفحات أصوات Kokoro للقراءة. تذكر شروط الترخيص whisper.cpp وأوزان OpenAI Whisper ضمن المكوّنات الخارجية وتسمّي Supertonic 3 نموذجًا لتوليف الكلام للكورية ولغات أخرى، لكنها لا تبيّن أي نموذج يتولى الإملاء؛ ولا يُذكر Parakeet.',
          },
          {
            q: 'هل يمكنني استخدام ترخيص واحد على عدة أجهزة Mac؟',
            a: 'نعم، حتى ثلاثة؛ ويمكن إزالة جهاز Mac من الترخيص في الإعدادات، بحسب صفحة الشراء.',
          },
          {
            q: 'من يصنع Univocal؟',
            a: 'NarNar Labs LLC، وتصفها شروط الترخيص بأنها شركة ذات مسؤولية محدودة في ولاية بنسلفانيا بالولايات المتحدة. ولا تذكر الصفحات مؤسسًا لها.',
          },
          {
            q: 'بماذا يختلف Univocal عن الإملاء وقراءة التحديد المدمجين في macOS؟',
            a: 'تصف صفحتا دعم Apple اللتان قُرئتا في 22 ديسمبر 2026 الميزتين بوصفهما مدمجتين في macOS: الإملاء في إعدادات لوحة المفاتيح، وقراءة التحديد ضمن إمكانية الوصول، والاختصار الافتراضي Option-Esc. وكلتاهما تأتيان مع macOS دون رسوم إضافية. أما Univocal فتطبيق مدفوع منفصل، ولم تقارن PromptQuorum جودة الأسلوبين.',
          },
          {
            q: 'هل يستطيع Univocal تفريغ ملفات صوتية أو اجتماعات؟',
            a: 'تصف الصفحات التي قُرئت في 22 ديسمبر 2026 الإملاء المباشر في التطبيق النشط وقراءة النص بصوت عالٍ، ولا تصف تفريغ الملفات أو الاجتماعات. أما MacWhisper في الجدول أعلاه فمصمم للملفات والاجتماعات أولًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يناسب Univocal من لديه جهاز Mac بمعالج Apple silicon ويريد تحويل النص إلى كلام والإملاء في تطبيق واحد يعمل فيه كل شيء على حاسوبه، بحسب المطوّر، ويقبل دفع ثمن برنامج دون شيفرة مصدرية منشورة مرة واحدة. وله تجربة لمدة 14 يومًا وسعر لمرة واحدة وإصدار حديث جدًا.',
          'التحفظات تخص النطاق وإمكانية التحقق: لا نسخة لنظام Intel أو Windows أو الجوال، ولا شيفرة منشورة، ونموذج إملاء غير مذكور بالاسم، وادعاءات خصوصية لم تتمكن PromptQuorum من فحصها. استخدم التجربة قبل الشراء.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Univocal](https://univocalapp.com/) — الميزات واللغات والمتطلبات.',
          '[التنزيل والتشغيل الأول](https://univocalapp.com/downloading/) — اسم ملف المثبّت والإعداد.',
          '[صفحة الشراء](https://univocalapp.com/purchase/) — السعر والتجربة والترخيص وشروط الاسترداد.',
          '[سجل التغييرات](https://univocalapp.com/changelog/) — تاريخ الإصدارات؛ الإصدار 0.3.41 بتاريخ 19 ديسمبر 2026، قُرئ في 22 ديسمبر 2026.',
          '[شروط الترخيص](https://univocalapp.com/terms/) — الكيان القانوني والقانون الحاكم والمكوّنات الخارجية، قُرئت في 22 ديسمبر 2026.',
          '[دعم Apple: الإملاء على Mac](https://support.apple.com/ar-sa/guide/mac-help/mh40584/mac) و[قراءة التحديد](https://support.apple.com/ar-sa/guide/mac-help/mh27448/mac) — الميزتان المدمجتان في macOS، قُرئتا في 22 ديسمبر 2026.',
          '[سياسة الخصوصية](https://univocalapp.com/privacy/) — التعامل مع البيانات ومضيفو الشبكة.',
          '[صفحة البدائل](https://univocalapp.com/alternatives/) — الاختصارات والأذونات ومقارنات المطوّر نفسه.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[اختبار Univocal العملي](/ar/power-local-llm/univocal-hands-on-test) — جلسة أولى على جهاز Mac M4 Pro بذاكرة 24 GB: عمل الإملاء بالإنجليزية والفرنسية والألمانية، ولم تبدأ قراءة النص المحدد بصوت عالٍ؛ وكل عبارة موسومة بحسب طريقة معرفتها.',
          '[مقارنة أدوات الصوت والكلام المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — تحويل النص إلى كلام والكلام إلى نص ووكلاء الصوت جنبًا إلى جنب.',
          '[مراجعة Parrot](/ar/power-local-llm/parrot-review) — تطبيق قراءة صوتية مجاني دون اتصال لثلاثة أنظمة مكتبية.',
          '[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوتي مجاني مع إملاء واستنساخ للأصوات.',
          '[مراجعة Weesper Neon Flow](/ar/power-local-llm/weesper-neon-flow-review) — إملاء مدفوع دون اتصال لأجهزة Mac وWindows.',
          '[أفضل تطبيقات تحويل النص إلى كلام محليًا على Mac](/ar/power-local-llm/best-local-tts-mac) — خيارات القراءة الصوتية لأجهزة Apple silicon.',
          '[دليل Local LLM Software Directory الكامل](/ar/directory) — دليل أوسع لأدوات الذكاء الاصطناعي المحلي عبر المنصات.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-13',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/univocal-review-hero-ko.webp',
    title: 'Univocal 리뷰: Mac용 텍스트 읽어주기·받아쓰기 앱',
    seoTitle: 'Univocal 리뷰: Mac 읽어주기·받아쓰기 앱',
    intro: 'Univocal은 설치 하나로 두 가지 일을 하는 유료 Mac 앱입니다. 선택한 텍스트를 소리 내어 읽어 주고, 말한 내용을 커서가 있는 앱에 입력해 줍니다. 개발사는 두 기능 모두 사용자의 Apple silicon Mac에서 실행된다고 밝힙니다. 이 리뷰는 개발사의 웹사이트, 변경 내역, 개인정보 처리방침이 밝히는 내용과 빠뜨린 내용, 그리고 디렉터리의 다른 음성 도구와의 비교를 정리합니다.',
    metaDescription: 'Univocal 리뷰: 개발사에 따르면 Mac에서 실행되는 읽어주기·받아쓰기 앱. 14일 체험 후 $39 일회성, Apple silicon 전용. 직접 테스트 링크 있음.',
    twitterDescription: 'Univocal 리뷰: 개발사에 따르면 내 Mac에서 처리되는, 텍스트 읽어주기와 받아쓰기를 겸한 Mac 앱. 가격, 개인정보 보호, 한계, 대안을 정리했습니다.',
    audience: '클라우드 서비스나 구독 없이 텍스트 읽어주기와 받아쓰기를 앱 하나로 쓰려는 Mac 사용자를 위한 글입니다. 가격, 설치, 개인정보 보호, 한계, 대안을 다룹니다.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Univocal review',
    targetKeywords: [
      'univocal 리뷰',
      'univocal mac 앱',
      'mac 읽어주기 받아쓰기',
      '로컬 음성 합성 mac',
      '오프라인 받아쓰기 mac apple silicon',
      '비공개 음성 인식 mac',
      '음성 합성 음성 인식 앱 하나로',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Univocal은 선택한 텍스트를 읽어 주고 받아쓰기를 입력해 주는 소스 코드가 공개되지 않은 Mac 앱이며, 개발사는 두 기능 모두 사용자의 Apple silicon Mac에서 실행되고 어디로도 전송되지 않는다고 밝힙니다.** 14일 무료 체험 이후 $39 일회성 결제이며 구독은 없습니다. 변경 내역의 최신 릴리스는 2026년 12월 19일의 버전 0.3.41입니다. 직접 진행한 첫 세션은 링크된 직접 테스트에 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Univocal은 로컬 읽어주기·받아쓰기 앱입니까?',
        answer: '개발사에 따르면 그렇습니다. 두 기능 모두 Mac에서 실행되며, 받아쓴 내용이나 읽은 텍스트는 어디로도 전송되지 않습니다. 다만 첫 실행 때 약 1.2 GB의 음성 소프트웨어와 모델을 내려받고, 라이선스 확인과 업데이트 확인에는 인터넷이 사용됩니다. 코드는 공개되어 있지 않고 PromptQuorum은 네트워크 트래픽을 확인하지 않았으므로, 이 주장은 개발사 자체의 설명입니다.',
        bullets: [
          '텍스트를 선택하고 Option-Shift-R을 누르면 읽어 주고, 오른쪽 Option 키를 누르고 있으면 받아쓰기를 합니다. 두 단축키 모두 바꿀 수 있습니다.',
          '가격: $39 일회성이며, 라이선스 하나로 Mac 최대 3대에서 쓸 수 있습니다. 카드나 계정 없는 14일 체험과 30일 환불이 있습니다. 12월 31일까지 연말 할인가 $27.30이 안내되어 있습니다.',
          '사이트는 Kokoro 음성을 명시하고, macOS 26에서는 실시간 입력에 Apple의 기기 내 음성 인식을 쓴다고 밝히지만, 받아쓰기 모델은 밝히지 않습니다.',
          'macOS 14 이상의 Apple silicon Mac 전용이며 Intel, Windows, iPhone, Android 버전은 없습니다.',
          'Univocal Connect를 통해 다른 로컬 앱이 읽어 줄 텍스트를 보낼 수 있으며, Obsidian 플러그인과 Chromium 브라우저 확장 프로그램이 안내되어 있습니다.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Univocal 받기', anchor: 'get-it' },
      { label: 'Univocal 한눈에 보기', anchor: 'at-a-glance' },
      { label: 'Univocal이란', anchor: 'what-is-univocal' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '기능', anchor: 'features' },
      { label: '모델과 하드웨어', anchor: 'models-hardware' },
      { label: '개인정보 보호, 라이선스, 비용', anchor: 'privacy' },
      { label: '장점과 한계', anchor: 'tradeoffs' },
      { label: 'Univocal과 대안 비교', anchor: 'vs-alternatives' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: 'Univocal을 쓰면 좋은 사용자', anchor: 'who-should-use' },
      { label: 'Univocal을 쓰지 말아야 할 사용자', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Univocal은 음성 합성(텍스트 읽어주기)과 받아쓰기를 하나로 합친 유료 Mac 앱이며, 개발사에 따르면 두 기능 모두 클라우드 서비스 대신 사용자의 Mac에서 처리합니다.',
          },
          {
            type: 'plain-terms',
            text: '키보드의 키 두 개라고 생각하면 됩니다. 하나는 Mac이 선택한 텍스트를 읽게 하고, 다른 하나는 말한 내용을 입력된 텍스트로 바꿔 주며, 개발사는 어느 쪽도 음성이나 텍스트를 밖으로 보내지 않는다고 밝힙니다.',
          },
        ],
        items: [
          '로컬 주장: 두 기능 모두 Mac에서 실행되며, 첫 실행 다운로드, 라이선스 확인, 매일 하는 업데이트 확인에는 여전히 인터넷이 사용됩니다.',
          '라이선스와 개발사: 독점 소프트웨어이며 NarNar Labs LLC가 배포합니다. 라이선스 약관은 이 회사를 미국 펜실베이니아주 유한책임회사로 밝히고 있습니다. 소스 저장소는 찾지 못했습니다.',
          '가격: 14일 체험 이후 $39 일회성이며, 12월 31일까지 기간 한정 연말 할인가 $27.30이 안내되어 있습니다.',
          '유지보수: 변경 내역의 최신 버전 0.3.41은 2026년 12월 19일자이며, 2026년 7월 29일의 0.3.0 이후 릴리스가 이어지고 있습니다.',
          '공백: Apple silicon과 macOS 14 이상 전용이고, 받아쓰기 모델이 명시되어 있지 않으며, 코드 서명에 관한 내용이 페이지에 없습니다.',
        ],
      },
      getItUnivocal: {
        id: 'get-it',
        title: 'Univocal 받기',
        content: [
          '**Univocal은 다른 Mac 앱처럼 설치하며 터미널이 필요 없습니다.** 공식 다운로드 링크는 디스크 이미지를 제공하고, 음성 모델은 첫 실행 때 내려받습니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'Mac',
            '받는 곳': '[Mac용 다운로드](https://univocalapp.com/download) — .dmg, Apple silicon, macOS 14 이상',
          },
          {
            '플랫폼': '무료 체험(14일)',
            '받는 곳': '[구매 페이지](https://univocalapp.com/purchase/) — 전체 기능, 카드·계정 불필요',
          },
          {
            '플랫폼': '설정 안내',
            '받는 곳': '[다운로드와 첫 실행](https://univocalapp.com/downloading/)',
          },
          {
            '플랫폼': '릴리스 노트',
            '받는 곳': '[변경 내역](https://univocalapp.com/changelog/)',
          },
          {
            '플랫폼': '공식 사이트',
            '받는 곳': '[univocalapp.com](https://univocalapp.com/)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[Univocal 개인정보 처리방침](https://univocalapp.com/privacy/)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '소스 저장소를 찾지 못했습니다',
          },
        ],
        note: '사이트에는 Mac 빌드만 나와 있습니다. Windows, iOS, Android는 알림 신청 양식으로만 안내되며 Intel Mac은 지원되지 않습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Univocal 한눈에 보기',
        columns: ['항목', 'Univocal'],
        rows: [
          { '항목': '플랫폼', 'Univocal': 'macOS 14 이상, Apple silicon 전용' },
          { '항목': '가격', 'Univocal': '$39 일회성, 14일 체험' },
          { '항목': '라이선스', 'Univocal': '독점, 소스 코드 찾지 못함' },
          { '항목': '실행 위치', 'Univocal': 'Mac에서 실행, 다운로드와 확인에는 인터넷 사용' },
          { '항목': '언어', 'Univocal': '받아쓰기와 읽어주기 32개(홈페이지)' },
          { '항목': '실시간 전사', 'Univocal': '말하는 동안 실시간 입력(변경 내역 0.3.17)' },
          { '항목': '음성 복제', 'Univocal': '명시되지 않음' },
          { '항목': '화자 구분', 'Univocal': '명시되지 않음' },
          { '항목': '로컬 API 서버', 'Univocal': '명시되지 않음, 로컬 앱용 Univocal Connect 제공' },
        ],
        note: '항목은 Local LLM Software Directory에서 사용하는 음성 인식 및 음성 합성 비교를 따릅니다. 사이트에 언급이 없는 항목은 지원하지 않는다는 뜻이 아니라 알 수 없다는 뜻입니다.',
      },
      whatIsUnivocal: {
        id: 'what-is-univocal',
        title: 'Univocal이란',
        content: [
          '**Univocal은 읽어주기와 받아쓰기, 두 가지 기능을 가진 음성 유틸리티입니다.** 텍스트를 선택하고 단축키를 누르면 읽어 주고, 키를 누른 채 말한 뒤 놓으면 메일 클라이언트, 메모, 채팅 등 커서 위치에 텍스트가 입력됩니다.',
          '배포사는 NarNar Labs LLC입니다. 라이선스 약관은 이 회사를 미국 펜실베이니아주 유한책임회사로 밝히고 약관의 준거법을 펜실베이니아주 법으로 정하고 있습니다. 개발사의 페이지에는 창업자와 우편 주소가 나와 있지 않고 지원 이메일만 있습니다. 이 리뷰는 출처에 나열된 페이지에 근거합니다. PromptQuorum은 24 GB M4 Pro Mac에서 버전 0.3.33으로 직접 진행한 세션도 한 번 가졌으며(관련 읽을거리 참조), 이는 완전한 평가가 아닌 첫인상입니다. 그 이후 출시된 버전은 해당 세션에 포함되지 않았습니다. 영어, 프랑스어, 독일어 받아쓰기는 작동했고 선택한 텍스트 읽어주기는 시작되지 않았습니다. 따라서 음성 품질, 정확도, 속도는 여기서 여전히 평가하지 않습니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**설정은 설치, 첫 실행 다운로드, 단축키 두 개로 이루어집니다.** 단계는 개발사의 설정 페이지와 변경 내역을 따릅니다.',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: '내려받은 .dmg를 열고 Univocal을 응용 프로그램 폴더로 옮긴 뒤 14일 체험을 시작합니다. 카드나 계정은 필요하지 않습니다.',
          },
          {
            title: '첫 실행이 끝날 때까지 기다리기',
            whyItMatters: '앱이 약 1.2 GB의 음성 소프트웨어와 모델을 내려받습니다. 버전 0.3.11에서 다운로드가 끝나기 전에 사용을 시작하는 옵션이 추가되었습니다.',
          },
          {
            title: 'macOS 권한 허용',
            whyItMatters: '개발사에 따르면 받아쓰기에는 마이크와 손쉬운 사용 권한이 필요하고, 선택한 텍스트를 읽으려면 손쉬운 사용 권한이 필요합니다.',
          },
          {
            title: '읽고 받아쓰기',
            whyItMatters: '텍스트를 선택하고 Option-Shift-R을 누르면 읽어 주고, 오른쪽 Option 키를 누른 채 말하면 받아쓰기를 합니다. 두 기본값 모두 바꿀 수 있습니다.',
          },
        ],
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**기능은 어떤 Mac 앱에서든 비공개로 읽어 주고 받아쓰는 데 집중되어 있습니다.** 아래 내용은 모두 웹사이트, 개인정보 처리방침, 변경 내역에서 가져왔습니다.',
        ],
        items: [
          '**읽어주기.** 선택한 텍스트를 단어 단위 강조와 함께 읽어 주며, 선택한 텍스트가 없으면 마지막으로 복사한 텍스트를 읽습니다. 버전 0.3.16부터 속도를 최대 4배까지 올릴 수 있습니다.',
          '**받아쓰기.** 말하는 동안 문장 부호, 대소문자, 문단 나눔을 추정해 커서 위치에 텍스트를 입력합니다. 실시간 입력은 버전 0.3.17부터 제공되며, 버전 0.3.28부터 새로 설치하면 기본적으로 꺼져 있습니다.',
          '**32개 언어, 한국어 예시.** 읽어주기와 받아쓰기가 같은 언어 목록을 쓰며, 변경 내역(2026년 12월 22일에 읽음)에는 한국어에 해당하는 항목이 여럿 있습니다. 버전 0.3.16은 한국어와 영어를 한 음성으로 읽고, 0.3.28은 한국어 날짜와 시간을 숫자로 적으며, 0.3.36은 영어 위주 문장 속 한국어 음성을 개선했습니다. 개인정보 처리방침에 따르면 한국어 읽어주기 모델은 약 400 MB를 추가로 내려받습니다.',
          '**웹 페이지 읽기.** 변경 내역에 따르면 버전 0.3.34에서 Safari 읽기가, 0.3.35에서 읽기 단축키로 웹 페이지 읽기가, 0.3.38에서 더 많은 브라우저 지원이 추가되었습니다. 같은 항목에는 Zotero 플러그인과 PreviewMD를 설정에서 받는 기능도 있습니다.',
          '**Univocal Connect.** 다른 로컬 앱이 읽어 줄 텍스트를 보낼 수 있으며, Obsidian 플러그인과 Chrome, Edge, Brave, Vivaldi, Arc용 읽어주기 확장 프로그램이 안내되어 있습니다.',
          '**기록.** 개인정보 처리방침에 따르면 최근 받아쓰기 20건과 최근 읽어주기 텍스트 10건이 Mac에 저장되며, Connect로 읽은 텍스트는 포함되지 않습니다.',
          '**인터페이스 언어.** 변경 내역(버전 0.3.22)에는 일본어, 중국어, 한국어, 스페인어 번역이 나와 있습니다. 독일어와 프랑스어 인터페이스는 읽은 페이지에서 확인하지 못했습니다.',
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: '모델과 하드웨어',
        content: [
          '**개발사는 읽어주기 음성에 Kokoro를, macOS 26의 실시간 초안에 Apple의 SpeechAnalyzer를 쓴다고 밝히지만, 받아쓰기 모델은 밝히지 않습니다.** 개인정보 처리방침에는 음성 소프트웨어는 PyPI에서, 모델은 Hugging Face에서 내려받으며 합계 약 1.2 GB이고, 로컬 엔진이 Mac의 127.0.0.1:8787에서 대기한다고 적혀 있습니다. 라이선스 약관은 서드파티 구성 요소로 whisper.cpp와 OpenAI Whisper 가중치를 나열하고 한국어 등을 위한 음성 합성 모델로 Supertonic 3을 언급하지만, 받아쓰기에 어떤 모델을 쓰는지는 밝히지 않습니다. Parakeet은 언급되지 않습니다.',
          '요구 사항은 Apple silicon Mac과 macOS 14 이상입니다. 한국어와 독일어 등 일부 읽어주기 언어는 처음 쓸 때 약 400 MB를 추가로 내려받습니다. RAM 수치와 속도, 정확도 수치는 공개되어 있지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호, 라이선스, 비용',
        content: [
          '**개인정보 처리방침에 따르면 받아쓴 내용이나 읽은 텍스트는 어디로도 전송되지 않으며, 앱에는 계정, 분석, 충돌 보고가 없습니다.** 그래도 다른 부분에서는 인터넷이 관여합니다. PyPI, Hugging Face, 그리고 Mac에 Python이 없을 경우 GitHub에서의 다운로드, 라이선스 키와 Mac의 이름을 개발사 서버 univocalapp.com으로 보내는 라이선스 활성화(체험 중에는 확인 없음), 개발사 사이트에 대한 매일의 업데이트 확인이 그렇습니다. 개인정보 처리방침에 따르면 인식되지 않는 키는 2027년 3월 31일까지 한 번 조회용으로 Lemon Squeezy에 보내질 수 있고, 서버에 연결되지 않아도 사용이 막히지 않습니다. 문제 보고서는 보고서 보내기를 누를 때만 전송됩니다. 앱과 달리 웹사이트는 Cloudflare Web Analytics를 사용합니다. 코드는 공개되어 있지 않고 PromptQuorum은 네트워크 트래픽을 조사하지 않았으므로, 이런 진술은 개발사 자체의 설명입니다.',
          '유료 독점 제품입니다. $39 일회성이며 라이선스 하나로 Mac 최대 3대에서 쓸 수 있고, 14일 체험과 30일 환불이 있습니다. 2026년 12월 22일에 읽은 구매 페이지에는 12월 31일까지 $39 대신 $27.30으로 안내하는 연말 할인 코드가 나와 있으며, 연도는 적혀 있지 않습니다. 이전의 출시 기념 코드와 블랙 프라이데이 코드는 더 이상 나와 있지 않습니다. 구매 시점의 가격은 해당 페이지를 참고하십시오. 개발사가 자사 사이트에서 다른 앱과 비교한 내용은 개발사의 주장이며 여기서는 검증하지 않았습니다.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장점과 한계',
        columns: ['장점', '실제 사용에서의 의미', '한계 / 주의점'],
        rows: [
          {
            '장점': '앱 하나로 읽어주기와 받아쓰기',
            '실제 사용에서의 의미': '도구 두 개 대신 설치 하나, 라이선스 하나, 기록 하나로 끝납니다.',
            '한계 / 주의점': 'Mac 전용이며 Intel, Windows, 모바일 버전은 없습니다.',
          },
          {
            '장점': 'Mac에서 처리',
            '실제 사용에서의 의미': '개발사에 따르면 음성과 텍스트가 기기 안에 머뭅니다.',
            '한계 / 주의점': '코드가 비공개라 이 주장은 검증할 수 없고, 첫 실행에는 약 1.2 GB의 다운로드가 필요합니다.',
          },
          {
            '장점': '일회성 가격',
            '실제 사용에서의 의미': '$39 일회성이며 Mac 최대 3대, 구독 없음.',
            '한계 / 주의점': '정가 $39, 연말 할인가 $27.30은 12월 31일까지.',
          },
          {
            '장점': '32개 언어',
            '실제 사용에서의 의미': '여러 언어로 읽고 받아쓸 수 있으며 여러 언어를 섞은 받아쓰기도 가능합니다.',
            '한계 / 주의점': '언어별 품질 데이터가 없고, 받아쓰기 모델이 명시되어 있지 않습니다.',
          },
          {
            '장점': '다른 앱과의 연결',
            '실제 사용에서의 의미': 'Obsidian과 브라우저 확장 프로그램이 읽어 줄 텍스트를 보낼 수 있습니다.',
            '한계 / 주의점': '개인정보 처리방침 페이지에 따르면 확장 프로그램은 모든 웹 페이지에서 실행되므로 먼저 권한을 읽어 보십시오.',
          },
          {
            '장점': '잦은 릴리스',
            '실제 사용에서의 의미': '버전 0.3.41이 2026년 12월 19일에 출시되었습니다.',
            '한계 / 주의점': '버전 0.x이며 변경 내역의 가장 오래된 항목은 2026년 7월 29일의 0.3.0이므로 앱이 아직 어려 보입니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Univocal과 대안 비교',
        content: [
          '디렉터리에서 가장 가까운 음성 도구는 무료 읽어주기 앱, 두 가지 일을 모두 하는 무료 스튜디오, 그리고 Mac 받아쓰기 앱 세 가지입니다.',
        ],
        columns: ['앱', '플랫폼', '가격과 라이선스', '역할', '주요 차이'],
        rows: [
          {
            '앱': 'Univocal',
            '플랫폼': 'Mac',
            '가격과 라이선스': '$39 일회성, 독점',
            '역할': '읽어주기와 받아쓰기',
            '주요 차이': '유료 Mac 앱 하나에 두 기능',
          },
          {
            '앱': '[Parrot](/ko/power-local-llm/parrot-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격과 라이선스': '무료, MIT',
            '역할': '읽어주기 전용',
            '주요 차이': '무료 오픈 소스, 받아쓰기 없음',
          },
          {
            '앱': '[Voicebox](/ko/power-local-llm/voicebox-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격과 라이선스': '무료, MIT',
            '역할': '받아쓰기를 갖춘 음성 스튜디오',
            '주요 차이': '음성 복제와 MCP 서버 추가',
          },
          {
            '앱': '[Weesper Neon Flow](/ko/power-local-llm/weesper-neon-flow-review)',
            '플랫폼': 'Mac, Windows',
            '가격과 라이선스': '체험 후 월 5 EUR 또는 99 EUR 일회성',
            '역할': '단축키 받아쓰기',
            '주요 차이': '기기에서 Whisper 실행, Windows 지원, 읽어주기 없음',
          },
          {
            '앱': '[Sprich](/ko/power-local-llm/sprich-review)',
            '플랫폼': 'Mac',
            '가격과 라이선스': '프리미엄, 독점',
            '역할': 'Mac 받아쓰기',
            '주요 차이': '독일어 우선에 무료 요금제, 읽어주기 없음',
          },
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'Mac',
            '가격과 라이선스': '프리미엄, 독점',
            '역할': 'Mac 전사 앱',
            '주요 차이': '파일과 회의가 우선',
          },
        ],
        note: '서드파티 앱의 플랫폼, 가격, 기능은 자주 바뀝니다. 결정하기 전에 각 프로젝트의 공식 페이지에서 최신 정보를 확인하십시오.',
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'Univocal 개발자가 아래 글을 보내 왔습니다. 개발자 본인의 말로 소개하는 것이며 PromptQuorum의 독립적인 편집 평가가 아닙니다. PromptQuorum은 이 내용을 검증하지 않았고, 개발자가 2026년 11월에 아직 출시하지 않았다고 밝힌 Safari 확장 프로그램도 테스트하지 않았습니다.',
          '"저는 같은 문장 안에서 영어와 한국어를 자주 섞어 씁니다. 말하는 대로 받아쓰고, 쓴 내용을 다시 들어 보고 싶어서 Univocal을 만들었습니다."',
          '"받아쓰기와 읽어 주기에 각각 구독료를 내고 있었습니다. Univocal에서는 둘을 하나의 Mac 앱에 담고 싶었습니다. 커서가 있는 곳에 받아쓰기를 할 수 있고, 문장 중간에도 언어를 바꿀 수 있습니다. 선택하거나 복사한 텍스트는 일관된 읽기 패널로 들어가, 읽는 단어를 하나씩 강조해 줍니다. 음성 처리는 Mac 안에서 이루어지며 처음 설정을 마친 뒤에는 오프라인으로 작동합니다."',
          '"개발 중인 것으로는 페이지를 Univocal로 보내 읽게 하는 Safari 확장 프로그램이 있습니다. 아직 출시되지 않았습니다."',
        ],
        note: '— Univocal 개발자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Univocal을 쓰면 좋은 사용자',
        items: [
          '**듣기와 받아쓰기를 모두 하는 Mac 사용자.** 읽어주기와 받아쓰기가 앱 하나, 라이선스 하나를 공유합니다.',
          '**클라우드 음성 서비스를 피하려는 사람.** 개발사에 따르면 두 기능 모두 Mac에서 실행됩니다.',
          '**여러 언어를 쓰는 사용자.** 읽어주기와 받아쓰기에서 32개 언어를 지원합니다.',
          '**한 번만 결제하고 싶은 구매자.** 구독은 제공되지 않습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Univocal을 쓰지 말아야 할 사용자',
        items: [
          '**Intel Mac, Windows, iPhone, Android 사용자.** Apple silicon Mac 빌드만 제공됩니다.',
          '**검증 가능한 소프트웨어가 필요한 사람.** 소스 코드를 찾지 못했고 개인정보 보호 주장을 직접 확인할 수 없습니다.',
          '**무료 소프트웨어를 원하는 사람.** 체험 이후에는 유료이며, 읽어주기는 Parrot이, 두 기능 모두는 Voicebox가 무료입니다.',
          '**인터넷 없이 완전히 작업해야 하는 사람.** 첫 실행에는 약 1.2 GB의 다운로드가 필요합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Univocal은 오프라인에서 작동합니까?',
            a: '구매 페이지는 첫 실행 다운로드 이후에는 받아쓰기가 오프라인으로 작동한다고 안내합니다. 개인정보 처리방침은 라이선스 서비스에 연결할 수 없어도 Univocal이 계속 작동한다고 설명하므로, 오프라인에서도 사용이 막히지 않아야 합니다. PromptQuorum은 오프라인에서 테스트하지 않았습니다.',
          },
          {
            q: '내 음성이 클라우드로 전송됩니까?',
            a: '개인정보 처리방침에 따르면 받아쓴 내용이나 읽은 텍스트는 어디로도 전송되지 않습니다. macOS 26에서는 실시간 입력에도 Apple의 기기 내 음성 인식이 사용됩니다. 코드는 공개되어 있지 않고 PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다.',
          },
          {
            q: 'Univocal은 어떤 음성 모델을 사용합니까?',
            a: '페이지에는 읽어주기용 Kokoro 음성이 명시되어 있습니다. 라이선스 약관은 서드파티 구성 요소로 whisper.cpp와 OpenAI Whisper 가중치를 나열하고 한국어 등을 위한 음성 합성 모델로 Supertonic 3을 언급하지만, 받아쓰기에 어떤 모델을 쓰는지는 밝히지 않습니다. Parakeet은 언급되지 않습니다.',
          },
          {
            q: '라이선스 하나를 여러 Mac에서 쓸 수 있습니까?',
            a: '구매 페이지에 따르면 최대 3대까지 가능하며, 설정에서 Mac 한 대를 라이선스에서 해제할 수 있습니다.',
          },
          {
            q: 'Univocal은 누가 만듭니까?',
            a: 'NarNar Labs LLC입니다. 라이선스 약관은 이 회사를 미국 펜실베이니아주 유한책임회사로 밝히고 있습니다. 페이지에는 창업자가 명시되어 있지 않습니다.',
          },
          {
            q: 'Univocal은 macOS 기본 받아쓰기와 선택 항목 읽기와 무엇이 다릅니까?',
            a: 'Apple 지원 페이지(2026년 12월 22일에 읽음)에 따르면 macOS는 키보드 설정의 받아쓰기와, 손쉬운 사용에서 켜는 선택 항목 읽기(기본 단축키 Option-Esc)를 기본으로 제공합니다. 두 기능 모두 macOS에 추가 비용 없이 포함되어 있습니다. Univocal은 별도로 구매하는 앱이며, PromptQuorum은 두 방식의 품질을 비교하지 않았습니다.',
          },
          {
            q: 'Univocal로 오디오 파일이나 회의를 전사할 수 있습니까?',
            a: '2026년 12월 22일에 읽은 페이지는 사용 중인 앱에 입력하는 실시간 받아쓰기와 텍스트 읽어주기를 설명하며, 파일이나 회의 전사 기능은 나와 있지 않습니다. 파일과 회의가 중심인 앱은 위 표의 MacWhisper입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'Apple silicon Mac을 쓰고, 개발사에 따르면 모든 것이 사용자의 컴퓨터에서 실행되는 음성 합성과 받아쓰기를 앱 하나로 원하며, 소스 코드가 공개되지 않은 소프트웨어에 한 번 비용을 낼 의향이 있다면 Univocal이 잘 맞습니다. 14일 무료 체험, 일회성 가격, 아주 최근의 릴리스가 있습니다.',
          '주의할 점은 범위와 검증 가능성입니다. Intel, Windows, 모바일 버전이 없고, 코드가 공개되어 있지 않으며, 받아쓰기 모델이 명시되어 있지 않고, PromptQuorum이 확인하지 못한 개인정보 보호 주장이 있습니다. 구매 전에 체험판을 사용하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Univocal 공식 사이트](https://univocalapp.com/) — 기능, 언어, 요구 사항.',
          '[다운로드와 첫 실행](https://univocalapp.com/downloading/) — 설치 파일 이름과 설정.',
          '[구매 페이지](https://univocalapp.com/purchase/) — 가격, 체험, 라이선스, 환불 조건.',
          '[변경 내역](https://univocalapp.com/changelog/) — 버전 기록, 2026년 12월 19일자 버전 0.3.41(2026년 12월 22일에 읽음).',
          '[라이선스 약관](https://univocalapp.com/terms/) — 법인 정보, 준거법, 서드파티 구성 요소(2026년 12월 22일에 읽음).',
          '[Apple: Mac에서 받아쓰기](https://support.apple.com/ko-kr/guide/mac-help/mh40584/mac) 및 [선택 항목 읽기](https://support.apple.com/ko-kr/guide/mac-help/mh27448/mac) — macOS 기본 기능(2026년 12월 22일에 읽음).',
          '[개인정보 처리방침](https://univocalapp.com/privacy/) — 데이터 처리와 네트워크 호스트.',
          '[대안 비교 페이지](https://univocalapp.com/alternatives/) — 단축키, 권한, 개발사 자체의 비교.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Univocal 직접 테스트](/ko/power-local-llm/univocal-hands-on-test) — 24 GB M4 Pro Mac에서 진행한 첫 세션입니다. 영어, 프랑스어, 독일어 받아쓰기는 작동했고 선택한 텍스트 읽어주기는 시작되지 않았습니다. 모든 서술에는 근거 유형 라벨이 붙어 있습니다.',
          '[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 합성, 음성 인식, 음성 에이전트를 나란히 비교합니다.',
          '[Parrot 리뷰](/ko/power-local-llm/parrot-review) — 데스크톱 시스템 세 가지용 무료 오프라인 읽어주기 앱.',
          '[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 받아쓰기와 음성 복제를 갖춘 무료 음성 스튜디오.',
          '[Weesper Neon Flow 리뷰](/ko/power-local-llm/weesper-neon-flow-review) — Mac과 Windows용 유료 오프라인 받아쓰기.',
          '[Mac용 최고의 로컬 음성 합성](/ko/power-local-llm/best-local-tts-mac) — Apple silicon용 읽어주기 옵션.',
          '[전체 Local LLM Software Directory](/ko/directory) — 여러 플랫폼의 로컬 AI 도구를 모은 더 넓은 디렉터리.',
        ],
      },
    },
  },
}
