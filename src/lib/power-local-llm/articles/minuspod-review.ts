// MinusPod Review
// Slug: minuspod-review
// Sources read 2026-12-25, no hands-on testing: minuspod.app (home, docs: installation, llm-providers, security-and-storage, limitations), github.com/ttlequals0/MinusPod
// (README, release v2.105.8 of 2026-12-23, open issues 1273 and 1274). Free software: no storefront prices, so no currency localisation needed.
// No privacy policy or imprint on the site -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://minuspod.app',
    nugget: {
      angle: 'no LLM, no ads found',
      fact: 'The limitations page says that without an LLM a fresh install usually finds zero ads on a regular podcast feed until patterns exist.',
      sourceUrl: 'https://minuspod.app/docs/limitations/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPod Review: No LLM Usually Means No Ads Found',
    seoTitle: 'MinusPod Review: Without an LLM It Usually Finds No Ads',
    intro: '[MinusPod](https://minuspod.app) is a free, MIT-licensed server that removes ads from podcasts and YouTube shows and serves a re-cut feed that you subscribe to in a podcast app. Per its website, podcasts are transcribed locally or through a remote API, and a language model (LLM) that you choose finds the ads. This review covers version 2.105.8, released on 23 December 2026, and rests on the project website, its documentation and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'MinusPod review: free self-hosted podcast ad remover. Without an LLM a fresh install usually finds no ads, and transcript text goes to your LLM provider.',
    twitterDescription: 'MinusPod review: free server that cuts ads from podcast feeds. It needs an LLM to find them, and a hosted LLM receives the transcript text.',
    audience: 'Podcast listeners and self-hosters who want ads cut before playback and need to know what stays on their own machine.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'minuspod review',
    targetKeywords: [
      'minuspod review',
      'minuspod',
      'self-hosted podcast ad remover',
      'remove podcast ads locally',
      'minuspod ollama',
      'minuspod mac app',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod is a free server that cuts ads out of podcast and YouTube feeds and serves the cleaned feed to your podcast app.** **The thing to weigh: it relies on an LLM to find ads, and a fresh install without one usually finds none.**',
    quickAnswerTop: {
      en: {
        question: 'Does MinusPod run fully on my own machine?',
        answer: 'It can. Per the project, transcription runs locally with faster-whisper or Parakeet, and Ollama can serve the LLM on your own hardware. Hosted LLM APIs and remote transcription are optional alternatives that send text or audio to a third party.',
        bullets: [
          'MIT license and no paid plan found.',
          'Mac app for Apple silicon with macOS 14 or later, or Docker on amd64 and arm64 hosts.',
          'Docker host minimum: 2 CPU cores and 8 GB of RAM; a GPU is optional.',
          'Latest release: 2.105.8, dated 23 December 2026.',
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
        label: 'Before You Install MinusPod',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is MinusPod?',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod is a self-hosted server that removes ads from podcast and YouTube feeds.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on a Mac or a Docker host, give it a feed, and subscribe to the cleaned feed it serves in your podcast app.',
          },
        ],
        items: [
          'Price: free under the MIT license; any hosted LLM you connect bills separately.',
          'Platforms: a Mac app for Apple silicon, or Docker on Linux, Windows and macOS hosts.',
          'Local or cloud: per the project, transcription and the LLM can both run on your hardware; cloud providers are optional.',
          'YouTube: playlists and channels become feeds through yt-dlp, and the project says the feature is off by default.',
          'Maintenance: release 2.105.8 is dated 23 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public sources read on 25 December 2026. PromptQuorum has not run MinusPod, so ad-detection accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install MinusPod',
        content: '**Check three things before you install MinusPod: the LLM, where your feed must be reachable from, and the YouTube terms.**',
        items: [
          'Worth knowing first: with no LLM provider, a fresh install usually finds zero ads on a regular podcast feed, per the [limitations page](https://minuspod.app/docs/limitations/).',
          'Known limit: a cut can miss part of an ad or take a few seconds of the show, and the Mac app serves feeds only while it is open and the Mac is awake, per the [installation guide](https://minuspod.app/docs/installation/).',
          'Be careful: with a hosted LLM, transcript text and episode details go to that provider on every request, per the [LLM providers page](https://minuspod.app/docs/llm-providers/).',
          'YouTube feeds download audio with yt-dlp, which the [README](https://github.com/ttlequals0/MinusPod#readme) says can conflict with YouTube’s terms; the project asks for personal use only.',
          'Alternatives: PromptQuorum has no other podcast ad remover review; [AudioGhost](/power-local-llm/audioghost-ai-review), [Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) and [AudioScript](/power-local-llm/audioscript-review) are neighbouring local audio tools.',
          'What this page adds: what stays on your machine, what goes to an LLM provider and what to check before the YouTube option, in one place.',
        ],
        note: 'Read on 25 December 2026; these are the project’s statements and user reports, not test results.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'What Is MinusPod?',
        content: [
          '**MinusPod is a server that downloads podcast episodes, transcribes them, asks an LLM to mark the ads, cuts them with FFmpeg and publishes a new RSS feed.** You subscribe to that feed by URL in a podcast app; the project says Spotify and Amazon Music cannot follow a feed by URL.',
          'The project is published on GitHub by the user ttlequals0 under the MIT license, with documentation at [minuspod.app/docs](https://minuspod.app/docs/). Podcasts are the main use; an optional YouTube mode turns a playlist or channel into a feed.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**The Mac app installs from a disk image without a terminal; every other setup uses Docker.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac app',
            'How to get it': '[Releases page](https://github.com/ttlequals0/MinusPod/releases): the arm64 .dmg, Apple silicon, macOS 14 or later',
          },
          {
            Option: 'Docker',
            'How to get it': 'Compose files from the [repository](https://github.com/ttlequals0/MinusPod); CPU image on amd64 and arm64, GPU image for NVIDIA',
          },
          {
            Option: 'Windows',
            'How to get it': 'Docker Desktop with the CPU image, per the [Docker Desktop guide](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            Option: 'Website',
            'How to get it': '[minuspod.app](https://minuspod.app)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No privacy-policy page found on the site',
          },
        ],
        note: 'Version reviewed: 2.105.8, released on 23 December 2026 per GitHub, the latest release at the time of checking. The README says to take the .dmg from the newest release that has one. A terminal is required for the Docker setups.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**You need an Apple silicon Mac or a Docker host, plus an LLM provider for ad detection.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac app',
            'What the sources say': 'Apple silicon, macOS 14 or later; bundles Python, ffmpeg and the transcription runtime',
          },
          {
            Item: 'Docker host',
            'What the sources say': 'amd64 or arm64, at least 2 CPU cores and 8 GB of RAM',
          },
          {
            Item: 'GPU',
            'What the sources say': 'Optional; an NVIDIA GPU speeds up local transcription',
          },
          {
            Item: 'Local LLM',
            'What the sources say': 'Optional: Ollama, with 8 GB of VRAM listed for qwen3:8b and 12 GB for qwen3:14b',
          },
          {
            Item: 'LLM provider',
            'What the sources say': 'Anthropic, OpenRouter, Ollama, System One or an OpenAI-compatible endpoint',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free; hosted LLM providers bill separately',
          },
        ],
        note: 'The VRAM sizes are the maker’s planning values from his own testing, not a benchmark.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the README or the documentation; none was tested.**',
        ],
        items: [
          '**Ad detection.** An LLM marks ads in the transcript, then a verification pass and a boundary reviewer check each cut.',
          '**Review queue.** Cuts that trip a hold rule stay in the audio until you approve them, and your corrections become patterns for repeat sponsors.',
          '**Processing modes.** Each ad can be removed, replaced by a beep, kept or marked as a chapter, with five per-feed modes.',
          '**Feeds.** Re-cut RSS feeds per podcast, OPML import and export, and sync to gPodder servers and Audiobookshelf.',
          '**YouTube.** Playlists and channels become feeds, and community SponsorBlock marks decide the cuts.',
          '**Web interface.** A password-protected web UI manages feeds, episodes and patterns.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the project, episodes are transcribed on your machine unless you pick a remote transcription API, and the LLM step sends text, not whole episodes, to the provider you choose.** The [LLM providers page](https://minuspod.app/docs/llm-providers/) says every request carries transcript text and episode details such as titles, descriptions and known sponsor names. Short audio clips of candidate ads are sent only if you turn on “Send audio to the ad reviewer”. With a local Ollama server, that text goes to your own server instead of a hosted provider.',
          'Remote access has its own data path. Per the release notes, Culvert (Beta) gives a server with no inbound access a public feed address, and feeds and audio pass through the relay. The [security page](https://minuspod.app/docs/security-and-storage/) says MinusPod sends data to the AdSieve (Beta) pattern server only when you choose it.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s statements, not audit results. PromptQuorum did not inspect MinusPod’s network traffic. The documentation also describes a wrapper that runs MinusPod on a Claude Max subscription instead of API credits; PromptQuorum did not review it, so check Anthropic’s terms before using it.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Podcast listeners with a spare Mac or home server** who want ads cut before playback and accept connecting an LLM.',
          '**Self-hosters** who already run Docker and Ollama and want transcripts and the LLM on their own hardware.',
          '**People who correct cuts** and will use the review queue so the learned patterns improve.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy.** The project says a cut can miss part of an ad or take a few seconds of the show; PromptQuorum ran no episodes and measured no miss rate.',
          '**Speed and hardware fit.** The RAM and VRAM figures are the maker’s planning values; none was tested here.',
          '**Non-English shows.** The limitations page says transcription defaults to English and the language must be set; results per language were not checked.',
          '**Rate-limit handling.** Two open user reports, [issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) and [issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274), describe manual rate caps that abort in-progress episodes and a daily cap that resets at 00:00 UTC.',
          '**Operator.** No company, country or privacy policy was found on the site.',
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
            Tool: '[AudioGhost](/power-local-llm/audioghost-ai-review)',
            License: 'MIT (app); SAM License (Meta models)',
            'Key difference': 'Pulls a described sound out of audio or video on your computer',
          },
          {
            Tool: '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)',
            License: 'MIT',
            'Key difference': 'Splits songs into vocals, instruments and other stems',
          },
          {
            Tool: '[AudioScript](/power-local-llm/audioscript-review)',
            License: 'MIT',
            'Key difference': 'Live bilingual subtitles for system audio or a microphone',
          },
        ],
        note: 'None of these removes ads from podcast feeds; they are neighbouring local audio tools. Licences as listed in the directory; none was tested against MinusPod.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is MinusPod free?',
            a: 'The code is MIT licensed and no paid plan was found. A hosted LLM provider you connect bills separately; a local Ollama model runs on your own hardware.',
          },
          {
            q: 'Which podcast apps can use it?',
            a: 'Any app that can subscribe to a feed by URL. Apps that fetch on the device, such as AntennaPod, work on a home network; Pocket Casts, Overcast and Castro fetch from their own servers and need an address reachable from the internet, per the project.',
          },
          {
            q: 'Can it use only local models?',
            a: 'Per the documentation, local transcription plus Ollama keeps the text on your own hardware. Episodes still have to be downloaded from the publisher.',
          },
          {
            q: 'How does it learn from my corrections?',
            a: 'Add ad, Not ad or an adjusted cut saves a text pattern and, when the original audio is kept, an audio fingerprint, so a later episode with the same ad can be cut without a model, per the documentation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MinusPod suits people who want podcast ads cut before playback and are willing to run the Mac app or a Docker server and connect an LLM. Choose a local Ollama model if transcript text should stay on your own hardware, review held cuts before trusting the output, and read the README’s terms warning before enabling YouTube feeds. Anyone who expects it to work without a model, or on Spotify, should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MinusPod website](https://minuspod.app) — official site and FAQ.',
          '[Limitations](https://minuspod.app/docs/limitations/) — what the tool does not do.',
          '[Installation](https://minuspod.app/docs/installation/) — requirements and the Mac app.',
          '[LLM providers](https://minuspod.app/docs/llm-providers/) — providers, local sizing and what is sent.',
          '[Repository and README](https://github.com/ttlequals0/MinusPod#readme) — features, quick start, disclaimer and MIT license.',
          '[Release v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — release notes dated 23 December 2026.',
          '[Issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — user report on rate-limit caps.',
          '[Issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — user report on the daily cap reset.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AudioGhost](/power-local-llm/audioghost-ai-review) — pulls a described sound out of audio or video',
          '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) — splits songs into stems',
          '[AudioScript](/power-local-llm/audioscript-review) — live bilingual subtitles for audio',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'MinusPod Review: No LLM Usually Means No Ads Found',
      description: 'MinusPod review: free self-hosted podcast ad remover. Without an LLM a fresh install usually finds no ads, and transcript text goes to your LLM provider.',
      url: 'https://www.promptquorum.com/power-local-llm/minuspod-review',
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
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'MinusPod',
          url: 'https://minuspod.app',
          operatingSystem: 'macOS (Apple silicon), Linux, Windows (Docker)',
          license: 'MIT',
          softwareVersion: '2.105.8',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/minuspod-review',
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
          name: 'MinusPod Review',
          item: 'https://www.promptquorum.com/power-local-llm/minuspod-review',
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
    title: 'MinusPod: Ohne LLM findet es meist keine Werbung',
    seoTitle: 'MinusPod-Rezension: Ohne LLM meist keine Werbung gefunden',
    intro: '[MinusPod](https://minuspod.app) ist ein kostenloser Server unter MIT-Lizenz, der Werbung aus Podcasts und YouTube-Sendungen entfernt und einen neu geschnittenen Feed bereitstellt, den Sie in einer Podcast-App abonnieren. Laut Website werden Podcasts lokal oder über eine Remote-API transkribiert, und ein von Ihnen gewähltes Sprachmodell (LLM) findet die Werbung. Diese Rezension behandelt Version 2.105.8 vom 23. Dezember 2026 und beruht auf der Projekt-Website, der Dokumentation und dem GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'MinusPod-Rezension: kostenloser Podcast-Werbeentferner zum Selbst-Hosten. Ohne LLM findet er meist keine Werbung; der Text geht an den LLM-Anbieter.',
    twitterDescription: 'MinusPod-Rezension: kostenloser Server, der Werbung aus Podcast-Feeds schneidet. Er braucht ein LLM dafür, ein gehostetes LLM erhält den Transkripttext.',
    audience: 'Podcast-Hörer und Selbst-Hoster, die Werbung vor der Wiedergabe entfernen wollen und wissen müssen, was auf dem eigenen Rechner bleibt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'minuspod rezension',
    targetKeywords: [
      'minuspod rezension',
      'minuspod',
      'podcast werbung entfernen selbst hosten',
      'podcast werbung lokal entfernen',
      'minuspod ollama',
      'minuspod mac app',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod ist ein kostenloser Server, der Werbung aus Podcast- und YouTube-Feeds schneidet und den bereinigten Feed an Ihre Podcast-App liefert.** **Abzuwägen ist: Er verlässt sich auf ein LLM, um Werbung zu finden, und ohne eines findet eine frische Installation meist keine.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft MinusPod vollständig auf meinem eigenen Rechner?',
        answer: 'Das ist möglich. Laut Projekt läuft die Transkription lokal mit faster-whisper oder Parakeet, und Ollama kann das LLM auf Ihrer eigenen Hardware bereitstellen. Gehostete LLM-APIs und Remote-Transkription sind optionale Alternativen, die Text oder Audio an Dritte senden.',
        bullets: [
          'MIT-Lizenz, kein Bezahltarif gefunden.',
          'Mac-App für Apple Silicon mit macOS 14 oder neuer, oder Docker auf amd64- und arm64-Hosts.',
          'Mindestens für den Docker-Host: 2 CPU-Kerne und 8 GB RAM; eine GPU ist optional.',
          'Neueste Version: 2.105.8 vom 23. Dezember 2026.',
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
        label: 'Vor der Installation von MinusPod',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist MinusPod?',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod ist ein selbst gehosteter Server, der Werbung aus Podcast- und YouTube-Feeds entfernt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben ihn auf einem Mac oder einem Docker-Host, geben ihm einen Feed und abonnieren den bereinigten Feed in Ihrer Podcast-App.',
          },
        ],
        items: [
          'Preis: kostenlos unter MIT-Lizenz; ein angeschlossenes gehostetes LLM rechnet separat ab.',
          'Plattformen: eine Mac-App für Apple Silicon oder Docker auf Linux-, Windows- und macOS-Hosts.',
          'Lokal oder Cloud: Laut Projekt können Transkription und LLM beide auf Ihrer Hardware laufen; Cloud-Anbieter sind optional.',
          'YouTube: Playlists und Kanäle werden über yt-dlp zu Feeds; laut Projekt ist die Funktion standardmäßig aus.',
          'Pflege: Version 2.105.8 stammt vom 23. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind öffentliche Quellen vom 25. Dezember 2026. PromptQuorum hat MinusPod nicht ausgeführt; Erkennungsgenauigkeit und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von MinusPod',
        content: '**Prüfen Sie vor der Installation von MinusPod drei Dinge: das LLM, wo Ihr Feed erreichbar sein muss und die YouTube-Bedingungen.**',
        items: [
          'Zuerst wissen: Ohne LLM-Anbieter findet eine frische Installation laut [Seite zu den Grenzen](https://minuspod.app/docs/limitations/) meist keine Werbung in einem normalen Podcast-Feed.',
          'Bekannte Grenze: Ein Schnitt kann einen Teil der Werbung übersehen oder einige Sekunden der Sendung mitnehmen, und die Mac-App liefert Feeds laut [Installationsanleitung](https://minuspod.app/docs/installation/) nur, solange sie geöffnet und der Mac wach ist.',
          'Vorsicht: Bei einem gehosteten LLM gehen Transkripttext und Episodendetails laut [Seite zu den LLM-Anbietern](https://minuspod.app/docs/llm-providers/) bei jeder Anfrage an diesen Anbieter.',
          'YouTube-Feeds laden Audio mit yt-dlp herunter, was laut [README](https://github.com/ttlequals0/MinusPod#readme) mit den YouTube-Bedingungen kollidieren kann; das Projekt verweist auf rein private Nutzung.',
          'Alternativen: PromptQuorum hat keine weitere Rezension eines Podcast-Werbeentferners; [AudioGhost](/de/power-local-llm/audioghost-ai-review), [Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) und [AudioScript](/de/power-local-llm/audioscript-review) sind benachbarte lokale Audio-Werkzeuge.',
          'Was diese Seite ergänzt: was auf Ihrem Rechner bleibt, was an einen LLM-Anbieter geht und was vor der YouTube-Option zu prüfen ist, an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; das sind Aussagen des Projekts und Nutzermeldungen, keine Testergebnisse.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'Was ist MinusPod?',
        content: [
          '**MinusPod ist ein Server, der Podcast-Episoden lädt, transkribiert, ein LLM die Werbung markieren lässt, sie mit FFmpeg herausschneidet und einen neuen RSS-Feed veröffentlicht.** Diesen Feed abonnieren Sie per URL in einer Podcast-App; laut Projekt können Spotify und Amazon Music keinem Feed per URL folgen.',
          'Das Projekt wird auf GitHub vom Nutzer ttlequals0 unter MIT-Lizenz veröffentlicht, die Dokumentation liegt unter [minuspod.app/docs](https://minuspod.app/docs/). Hauptzweck sind Podcasts; ein optionaler YouTube-Modus macht aus einer Playlist oder einem Kanal einen Feed.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**Die Mac-App wird ohne Terminal aus einem Disk-Image installiert; alle anderen Varianten nutzen Docker.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Mac-App',
            'So erhalten Sie es': '[Releases-Seite](https://github.com/ttlequals0/MinusPod/releases): die arm64-.dmg, Apple Silicon, macOS 14 oder neuer',
          },
          {
            Weg: 'Docker',
            'So erhalten Sie es': 'Compose-Dateien aus dem [Repository](https://github.com/ttlequals0/MinusPod); CPU-Image für amd64 und arm64, GPU-Image für NVIDIA',
          },
          {
            Weg: 'Windows',
            'So erhalten Sie es': 'Docker Desktop mit dem CPU-Image, laut [Docker-Desktop-Anleitung](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[minuspod.app](https://minuspod.app)',
          },
          {
            Weg: 'Dokumentation',
            'So erhalten Sie es': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Keine Datenschutzseite auf der Website gefunden',
          },
        ],
        note: 'Geprüfte Version: 2.105.8, laut GitHub am 23. Dezember 2026 erschienen und zum Zeitpunkt der Prüfung die neueste. Laut README ist die .dmg aus der neuesten Version zu nehmen, die eine enthält. Für die Docker-Varianten ist ein Terminal nötig.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen einen Apple-Silicon-Mac oder einen Docker-Host sowie einen LLM-Anbieter für die Werbeerkennung.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Mac-App',
            'Laut Quellen': 'Apple Silicon, macOS 14 oder neuer; enthält Python, ffmpeg und die Transkriptions-Laufzeit',
          },
          {
            Punkt: 'Docker-Host',
            'Laut Quellen': 'amd64 oder arm64, mindestens 2 CPU-Kerne und 8 GB RAM',
          },
          {
            Punkt: 'GPU',
            'Laut Quellen': 'Optional; eine NVIDIA-GPU beschleunigt die lokale Transkription',
          },
          {
            Punkt: 'Lokales LLM',
            'Laut Quellen': 'Optional: Ollama, mit 8 GB VRAM für qwen3:8b und 12 GB für qwen3:14b angegeben',
          },
          {
            Punkt: 'LLM-Anbieter',
            'Laut Quellen': 'Anthropic, OpenRouter, Ollama, System One oder ein OpenAI-kompatibler Endpunkt',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Kostenlos; gehostete LLM-Anbieter rechnen separat ab',
          },
        ],
        note: 'Die VRAM-Angaben sind Planungswerte des Entwicklers aus eigenen Tests, kein Benchmark.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus der README oder der Dokumentation; nichts wurde getestet.**',
        ],
        items: [
          '**Werbeerkennung.** Ein LLM markiert Werbung im Transkript, danach prüfen ein Verifikationsdurchlauf und ein Grenzen-Prüfer jeden Schnitt.',
          '**Prüfwarteschlange.** Schnitte, die eine Halteregel auslösen, bleiben im Audio, bis Sie sie freigeben; Ihre Korrekturen werden zu Mustern für wiederkehrende Sponsoren.',
          '**Verarbeitungsmodi.** Jede Werbung kann entfernt, durch einen Piepton ersetzt, behalten oder als Kapitel markiert werden, mit fünf Modi pro Feed.',
          '**Feeds.** Neu geschnittene RSS-Feeds pro Podcast, OPML-Import und -Export sowie Sync mit gPodder-Servern und Audiobookshelf.',
          '**YouTube.** Playlists und Kanäle werden zu Feeds, und Community-Marken von SponsorBlock bestimmen die Schnitte.',
          '**Weboberfläche.** Eine passwortgeschützte Web-Oberfläche verwaltet Feeds, Episoden und Muster.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt werden Episoden auf Ihrem Rechner transkribiert, sofern Sie keine Remote-Transkription wählen, und der LLM-Schritt sendet Text, keine ganzen Episoden, an den gewählten Anbieter.** Die [Seite zu den LLM-Anbietern](https://minuspod.app/docs/llm-providers/) nennt als Inhalt jeder Anfrage den Transkripttext und Episodendetails wie Titel, Beschreibungen und bekannte Sponsorennamen. Kurze Audioclips möglicher Werbung werden nur gesendet, wenn Sie „Send audio to the ad reviewer“ einschalten. Bei einem lokalen Ollama-Server geht dieser Text an Ihren eigenen Server statt an einen gehosteten Anbieter.',
          'Der Fernzugriff hat einen eigenen Datenweg. Laut Versionshinweisen gibt Culvert (Beta) einem Server ohne eingehenden Zugang eine öffentliche Feed-Adresse, und Feeds samt Audio laufen über das Relay. Die [Sicherheitsseite](https://minuspod.app/docs/security-and-storage/) sagt, MinusPod sende Daten an den AdSieve-Mustersserver (Beta) nur, wenn Sie das wählen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Projekts, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr von MinusPod nicht untersucht. Die Dokumentation beschreibt außerdem einen Wrapper, der MinusPod mit einem Claude-Max-Abonnement statt mit API-Guthaben betreibt; PromptQuorum hat ihn nicht geprüft, lesen Sie vor der Nutzung die Bedingungen von Anthropic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Podcast-Hörer mit einem freien Mac oder Heimserver**, die Werbung vor der Wiedergabe entfernen wollen und ein angeschlossenes LLM in Kauf nehmen.',
          '**Selbst-Hoster**, die bereits Docker und Ollama betreiben und Transkripte und LLM auf eigener Hardware wollen.',
          '**Wer Schnitte korrigiert** und die Prüfwarteschlange nutzt, damit sich die gelernten Muster verbessern.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit.** Laut Projekt kann ein Schnitt einen Teil der Werbung übersehen oder einige Sekunden der Sendung mitnehmen; PromptQuorum hat keine Episoden verarbeitet und keine Fehlerrate gemessen.',
          '**Tempo und Hardware-Eignung.** Die RAM- und VRAM-Angaben sind Planungswerte des Entwicklers; keine wurde hier getestet.',
          '**Nicht-englische Sendungen.** Laut Seite zu den Grenzen ist die Transkription auf Englisch voreingestellt, die Sprache muss gesetzt werden; Ergebnisse je Sprache wurden nicht geprüft.',
          '**Umgang mit Ratenlimits.** Zwei offene Nutzermeldungen, [Meldung 1273](https://github.com/ttlequals0/MinusPod/issues/1273) und [Meldung 1274](https://github.com/ttlequals0/MinusPod/issues/1274), beschreiben manuelle Ratenlimits, die laufende Episoden abbrechen, und ein Tageslimit, das um 00:00 UTC zurückgesetzt wird.',
          '**Betreiber.** Auf der Website wurden weder Firma noch Land noch eine Datenschutzerklärung gefunden.',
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
            Tool: '[AudioGhost](/de/power-local-llm/audioghost-ai-review)',
            Lizenz: 'MIT (App); SAM-Lizenz (Meta-Modelle)',
            'Wichtigster Unterschied': 'Holt ein beschriebenes Geräusch aus Audio oder Video auf Ihrem Rechner',
          },
          {
            Tool: '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Trennt Songs in Gesang, Instrumente und weitere Spuren',
          },
          {
            Tool: '[AudioScript](/de/power-local-llm/audioscript-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Zweisprachige Live-Untertitel für Systemaudio oder Mikrofon',
          },
        ],
        note: 'Keines davon entfernt Werbung aus Podcast-Feeds; es sind benachbarte lokale Audio-Werkzeuge. Lizenzen laut Verzeichnis; keines wurde gegen MinusPod getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist MinusPod kostenlos?',
            a: 'Der Code steht unter MIT-Lizenz, ein Bezahltarif wurde nicht gefunden. Ein angeschlossener gehosteter LLM-Anbieter rechnet separat ab; ein lokales Ollama-Modell läuft auf Ihrer eigenen Hardware.',
          },
          {
            q: 'Welche Podcast-Apps können es nutzen?',
            a: 'Jede App, die einen Feed per URL abonnieren kann. Apps, die auf dem Gerät abrufen, etwa AntennaPod, funktionieren im Heimnetz; Pocket Casts, Overcast und Castro rufen von eigenen Servern ab und brauchen laut Projekt eine aus dem Internet erreichbare Adresse.',
          },
          {
            q: 'Geht es nur mit lokalen Modellen?',
            a: 'Laut Dokumentation hält lokale Transkription plus Ollama den Text auf Ihrer eigenen Hardware. Die Episoden müssen weiterhin vom Herausgeber geladen werden.',
          },
          {
            q: 'Wie lernt es aus meinen Korrekturen?',
            a: 'Laut Dokumentation speichern „Add ad“, „Not ad“ oder ein angepasster Schnitt ein Textmuster und, wenn das Original-Audio behalten wird, einen Audio-Fingerabdruck, sodass eine spätere Episode mit derselben Werbung ohne Modell geschnitten werden kann.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'MinusPod eignet sich für alle, die Podcast-Werbung vor der Wiedergabe entfernen wollen und bereit sind, die Mac-App oder einen Docker-Server zu betreiben und ein LLM anzuschließen. Wählen Sie ein lokales Ollama-Modell, wenn der Transkripttext auf Ihrer eigenen Hardware bleiben soll, prüfen Sie zurückgehaltene Schnitte, bevor Sie dem Ergebnis trauen, und lesen Sie den Hinweis der README zu den Bedingungen, bevor Sie YouTube-Feeds aktivieren. Wer erwartet, dass es ohne Modell oder auf Spotify funktioniert, sollte sich anderweitig umsehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[MinusPod-Website](https://minuspod.app) — offizielle Website und FAQ.',
          '[Grenzen](https://minuspod.app/docs/limitations/) — was das Werkzeug nicht kann.',
          '[Installation](https://minuspod.app/docs/installation/) — Voraussetzungen und die Mac-App.',
          '[LLM-Anbieter](https://minuspod.app/docs/llm-providers/) — Anbieter, lokale Dimensionierung und was gesendet wird.',
          '[Repository und README](https://github.com/ttlequals0/MinusPod#readme) — Funktionen, Schnellstart, Hinweis und MIT-Lizenz.',
          '[Version v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — Versionshinweise vom 23. Dezember 2026.',
          '[Meldung 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — Nutzermeldung zu Ratenlimits.',
          '[Meldung 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — Nutzermeldung zum Zurücksetzen des Tageslimits.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[AudioGhost](/de/power-local-llm/audioghost-ai-review) — holt ein beschriebenes Geräusch aus Audio oder Video',
          '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) — trennt Songs in Spuren',
          '[AudioScript](/de/power-local-llm/audioscript-review) — zweisprachige Live-Untertitel für Audio',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPod : sans LLM, en général aucune pub détectée',
    seoTitle: 'Avis MinusPod : sans LLM, en général aucune pub trouvée',
    intro: '[MinusPod](https://minuspod.app) est un serveur gratuit sous licence MIT qui retire la publicité des podcasts et des émissions YouTube et fournit un flux remonté auquel vous vous abonnez dans une application de podcasts. Selon son site, les podcasts sont transcrits localement ou via une API distante, et un modèle de langage (LLM) de votre choix repère les publicités. Cet avis porte sur la version 2.105.8, publiée le 23 décembre 2026, et s’appuie sur le site du projet, sa documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Avis MinusPod : retireur de pubs de podcasts gratuit, auto-hébergé. Sans LLM, il ne trouve en général aucune pub ; le texte part chez le fournisseur.',
    twitterDescription: 'Avis MinusPod : serveur gratuit qui coupe les pubs des flux de podcasts. Il lui faut un LLM pour les trouver, et un LLM hébergé reçoit le texte transcrit.',
    audience: 'Auditeurs de podcasts et auto-hébergeurs qui veulent couper les pubs avant la lecture et doivent savoir ce qui reste sur leur machine.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis minuspod',
    targetKeywords: [
      'avis minuspod',
      'minuspod',
      'supprimer pubs podcasts auto-hébergé',
      'retirer les pubs de podcasts en local',
      'minuspod ollama',
      'minuspod application mac',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod est un serveur gratuit qui coupe les publicités des flux de podcasts et de YouTube et sert le flux nettoyé à votre application de podcasts.** **À peser : il s’appuie sur un LLM pour trouver les pubs, et sans LLM une installation neuve n’en trouve généralement aucune.**',
    quickAnswerTop: {
      fr: {
        question: 'MinusPod fonctionne-t-il entièrement sur ma machine ?',
        answer: 'C’est possible. Selon le projet, la transcription se fait en local avec faster-whisper ou Parakeet, et Ollama peut servir le LLM sur votre propre matériel. Les API de LLM hébergées et la transcription distante sont des options qui envoient du texte ou de l’audio à un tiers.',
        bullets: [
          'Licence MIT, aucun forfait payant trouvé.',
          'Application Mac pour Apple silicon avec macOS 14 ou plus récent, ou Docker sur hôtes amd64 et arm64.',
          'Minimum pour l’hôte Docker : 2 cœurs CPU et 8 Go de RAM ; un GPU est facultatif.',
          'Dernière version : 2.105.8, datée du 23 décembre 2026.',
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
        label: 'Avant d’installer MinusPod',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que MinusPod ?',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod est un serveur auto-hébergé qui retire les publicités des flux de podcasts et de YouTube.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le lancez sur un Mac ou un hôte Docker, lui donnez un flux, puis vous vous abonnez au flux nettoyé dans votre application de podcasts.',
          },
        ],
        items: [
          'Prix : gratuit sous licence MIT ; un LLM hébergé que vous connectez est facturé à part.',
          'Plateformes : une application Mac pour Apple silicon, ou Docker sur des hôtes Linux, Windows et macOS.',
          'Local ou cloud : selon le projet, transcription et LLM peuvent tourner sur votre matériel ; les fournisseurs cloud sont facultatifs.',
          'YouTube : les listes de lecture et chaînes deviennent des flux via yt-dlp, fonction désactivée par défaut selon le projet.',
          'Maintenance : la version 2.105.8 date du 23 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur des sources publiques lues le 25 décembre 2026. PromptQuorum n’a pas exécuté MinusPod ; précision de détection et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer MinusPod',
        content: '**Vérifiez trois points avant d’installer MinusPod : le LLM, l’endroit d’où votre flux doit être joignable et les conditions de YouTube.**',
        items: [
          'À savoir d’abord : sans fournisseur de LLM, une installation neuve ne trouve généralement aucune pub sur un flux de podcast ordinaire, selon la [page des limites](https://minuspod.app/docs/limitations/).',
          'Limite connue : une coupe peut manquer une partie d’une pub ou retirer quelques secondes de l’émission, et l’application Mac ne sert les flux que tant qu’elle est ouverte et que le Mac est éveillé, selon le [guide d’installation](https://minuspod.app/docs/installation/).',
          'Prudence : avec un LLM hébergé, le texte transcrit et les détails de l’épisode partent chez ce fournisseur à chaque requête, selon la [page des fournisseurs de LLM](https://minuspod.app/docs/llm-providers/).',
          'Les flux YouTube téléchargent l’audio avec yt-dlp, ce qui, selon le [README](https://github.com/ttlequals0/MinusPod#readme), peut entrer en conflit avec les conditions de YouTube ; le projet demande un usage personnel uniquement.',
          'Alternatives : PromptQuorum n’a pas d’autre test d’un retireur de pubs de podcasts ; [AudioGhost](/fr/power-local-llm/audioghost-ai-review), [Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) et [AudioScript](/fr/power-local-llm/audioscript-review) sont des outils audio locaux voisins.',
          'Ce que cette page apporte : ce qui reste sur votre machine, ce qui part chez un fournisseur de LLM et ce qu’il faut vérifier avant l’option YouTube, au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; ce sont des déclarations du projet et des signalements d’utilisateurs, pas des résultats de test.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'Qu’est-ce que MinusPod ?',
        content: [
          '**MinusPod est un serveur qui télécharge les épisodes de podcasts, les transcrit, demande à un LLM de marquer les pubs, les coupe avec FFmpeg et publie un nouveau flux RSS.** Vous vous abonnez à ce flux par URL dans une application de podcasts ; selon le projet, Spotify et Amazon Music ne peuvent pas suivre un flux par URL.',
          'Le projet est publié sur GitHub par l’utilisateur ttlequals0 sous licence MIT, avec une documentation sur [minuspod.app/docs](https://minuspod.app/docs/). L’usage principal reste les podcasts ; un mode YouTube facultatif transforme une liste de lecture ou une chaîne en flux.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**L’application Mac s’installe depuis une image disque, sans terminal ; toutes les autres configurations passent par Docker.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Application Mac',
            'Comment l’obtenir': '[Page des versions](https://github.com/ttlequals0/MinusPod/releases) : le .dmg arm64, Apple silicon, macOS 14 ou plus récent',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': 'Fichiers Compose du [dépôt](https://github.com/ttlequals0/MinusPod) ; image CPU pour amd64 et arm64, image GPU pour NVIDIA',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': 'Docker Desktop avec l’image CPU, selon le [guide Docker Desktop](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[minuspod.app](https://minuspod.app)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page de politique de confidentialité trouvée sur le site',
          },
        ],
        note: 'Version examinée : 2.105.8, publiée le 23 décembre 2026 selon GitHub, la plus récente au moment de la vérification. Le README indique de prendre le .dmg de la version la plus récente qui en contient un. Un terminal est nécessaire pour les configurations Docker.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il faut un Mac Apple silicon ou un hôte Docker, plus un fournisseur de LLM pour la détection des pubs.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Application Mac',
            'Selon les sources': 'Apple silicon, macOS 14 ou plus récent ; embarque Python, ffmpeg et le moteur de transcription',
          },
          {
            'Élément': 'Hôte Docker',
            'Selon les sources': 'amd64 ou arm64, au moins 2 cœurs CPU et 8 Go de RAM',
          },
          {
            'Élément': 'GPU',
            'Selon les sources': 'Facultatif ; un GPU NVIDIA accélère la transcription locale',
          },
          {
            'Élément': 'LLM local',
            'Selon les sources': 'Facultatif : Ollama, avec 8 Go de VRAM indiqués pour qwen3:8b et 12 Go pour qwen3:14b',
          },
          {
            'Élément': 'Fournisseur de LLM',
            'Selon les sources': 'Anthropic, OpenRouter, Ollama, System One ou un point d’accès compatible OpenAI',
          },
          {
            'Élément': 'Prix',
            'Selon les sources': 'Gratuit ; les fournisseurs de LLM hébergés facturent à part',
          },
        ],
        note: 'Les tailles de VRAM sont des valeurs de planification du développeur issues de ses propres essais, pas un benchmark.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient du README ou de la documentation ; rien n’a été testé.**',
        ],
        items: [
          '**Détection des pubs.** Un LLM marque les pubs dans la transcription, puis une passe de vérification et un relecteur de limites contrôlent chaque coupe.',
          '**File de relecture.** Les coupes qui déclenchent une règle de blocage restent dans l’audio jusqu’à votre validation, et vos corrections deviennent des motifs pour les sponsors récurrents.',
          '**Modes de traitement.** Chaque pub peut être retirée, remplacée par un bip, conservée ou marquée comme chapitre, avec cinq modes par flux.',
          '**Flux.** Flux RSS remontés par podcast, import et export OPML, synchronisation vers des serveurs gPodder et Audiobookshelf.',
          '**YouTube.** Les listes de lecture et chaînes deviennent des flux, et les marques communautaires de SponsorBlock décident des coupes.',
          '**Interface web.** Une interface web protégée par mot de passe gère flux, épisodes et motifs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, les épisodes sont transcrits sur votre machine sauf si vous choisissez une API de transcription distante, et l’étape LLM envoie du texte, pas des épisodes entiers, au fournisseur choisi.** La [page des fournisseurs de LLM](https://minuspod.app/docs/llm-providers/) indique que chaque requête contient le texte transcrit et des détails d’épisode comme titres, descriptions et noms de sponsors connus. De courts extraits audio de pubs candidates ne sont envoyés que si vous activez « Send audio to the ad reviewer ». Avec un serveur Ollama local, ce texte va à votre propre serveur plutôt qu’à un fournisseur hébergé.',
          'L’accès à distance a son propre circuit de données. Selon les notes de version, Culvert (bêta) donne à un serveur sans accès entrant une adresse de flux publique, et flux et audio transitent par le relais. La [page de sécurité](https://minuspod.app/docs/security-and-storage/) indique que MinusPod n’envoie des données au serveur de motifs AdSieve (bêta) que si vous le choisissez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du projet, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de MinusPod. La documentation décrit aussi un wrapper qui fait tourner MinusPod sur un abonnement Claude Max plutôt qu’avec des crédits d’API ; PromptQuorum ne l’a pas examiné, vérifiez donc les conditions d’Anthropic avant de l’utiliser.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Auditeurs de podcasts avec un Mac libre ou un serveur domestique** qui veulent couper les pubs avant la lecture et acceptent de connecter un LLM.',
          '**Auto-hébergeurs** qui font déjà tourner Docker et Ollama et veulent transcriptions et LLM sur leur propre matériel.',
          '**Ceux qui corrigent les coupes** et utilisent la file de relecture pour améliorer les motifs appris.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision.** Selon le projet, une coupe peut manquer une partie d’une pub ou retirer quelques secondes de l’émission ; PromptQuorum n’a traité aucun épisode et n’a mesuré aucun taux d’erreur.',
          '**Vitesse et adéquation matérielle.** Les chiffres de RAM et de VRAM sont des valeurs de planification du développeur ; aucun n’a été testé ici.',
          '**Émissions non anglophones.** Selon la page des limites, la transcription est réglée sur l’anglais par défaut et la langue doit être définie ; les résultats par langue n’ont pas été vérifiés.',
          '**Gestion des limites de débit.** Deux signalements d’utilisateurs ouverts, le [ticket 1273](https://github.com/ttlequals0/MinusPod/issues/1273) et le [ticket 1274](https://github.com/ttlequals0/MinusPod/issues/1274), décrivent des plafonds manuels qui interrompent des épisodes en cours et un plafond quotidien réinitialisé à 00:00 UTC.',
          '**Exploitant.** Le site ne mentionne ni société, ni pays, ni politique de confidentialité.',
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
            Outil: '[AudioGhost](/fr/power-local-llm/audioghost-ai-review)',
            Licence: 'MIT (appli) ; licence SAM (modèles Meta)',
            'Différence principale': 'Extrait un son décrit d’un audio ou d’une vidéo sur votre ordinateur',
          },
          {
            Outil: '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)',
            Licence: 'MIT',
            'Différence principale': 'Sépare les chansons en voix, instruments et autres pistes',
          },
          {
            Outil: '[AudioScript](/fr/power-local-llm/audioscript-review)',
            Licence: 'MIT',
            'Différence principale': 'Sous-titres bilingues en direct pour l’audio système ou un micro',
          },
        ],
        note: 'Aucun d’eux ne retire les pubs des flux de podcasts ; ce sont des outils audio locaux voisins. Licences selon l’annuaire ; aucun n’a été testé face à MinusPod.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MinusPod est-il gratuit ?',
            a: 'Le code est sous licence MIT et aucun forfait payant n’a été trouvé. Un fournisseur de LLM hébergé que vous connectez est facturé à part ; un modèle Ollama local tourne sur votre matériel.',
          },
          {
            q: 'Quelles applications de podcasts peuvent l’utiliser ?',
            a: 'Toute application capable de s’abonner à un flux par URL. Celles qui récupèrent les flux sur l’appareil, comme AntennaPod, fonctionnent sur un réseau domestique ; Pocket Casts, Overcast et Castro récupèrent depuis leurs propres serveurs et exigent, selon le projet, une adresse joignable depuis Internet.',
          },
          {
            q: 'Peut-il n’utiliser que des modèles locaux ?',
            a: 'Selon la documentation, transcription locale plus Ollama garde le texte sur votre matériel. Les épisodes doivent quand même être téléchargés chez l’éditeur.',
          },
          {
            q: 'Comment apprend-il de mes corrections ?',
            a: 'Selon la documentation, « Add ad », « Not ad » ou une coupe ajustée enregistrent un motif de texte et, si l’audio d’origine est conservé, une empreinte audio ; un épisode ultérieur avec la même pub peut alors être coupé sans modèle.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MinusPod convient à ceux qui veulent couper les pubs des podcasts avant la lecture et acceptent de lancer l’application Mac ou un serveur Docker et de connecter un LLM. Choisissez un modèle Ollama local si le texte transcrit doit rester sur votre matériel, relisez les coupes retenues avant de faire confiance au résultat et lisez l’avertissement du README sur les conditions avant d’activer les flux YouTube. Qui s’attend à ce qu’il fonctionne sans modèle ou sur Spotify devrait chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site MinusPod](https://minuspod.app) — site officiel et FAQ.',
          '[Limites](https://minuspod.app/docs/limitations/) — ce que l’outil ne fait pas.',
          '[Installation](https://minuspod.app/docs/installation/) — prérequis et application Mac.',
          '[Fournisseurs de LLM](https://minuspod.app/docs/llm-providers/) — fournisseurs, dimensionnement local et données envoyées.',
          '[Dépôt et README](https://github.com/ttlequals0/MinusPod#readme) — fonctions, démarrage rapide, avertissement et licence MIT.',
          '[Version v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — notes de version du 23 décembre 2026.',
          '[Ticket 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — signalement d’utilisateur sur les plafonds de débit.',
          '[Ticket 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — signalement d’utilisateur sur la réinitialisation du plafond quotidien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[AudioGhost](/fr/power-local-llm/audioghost-ai-review) — extrait un son décrit d’un audio ou d’une vidéo',
          '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — sépare les chansons en pistes',
          '[AudioScript](/fr/power-local-llm/audioscript-review) — sous-titres bilingues en direct pour l’audio',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPod: sin un LLM suele no detectar anuncios',
    seoTitle: 'Reseña de MinusPod: sin un LLM suele no hallar anuncios',
    intro: '[MinusPod](https://minuspod.app) es un servidor gratuito con licencia MIT que quita los anuncios de podcasts y programas de YouTube y ofrece un feed recortado al que te suscribes en una app de podcasts. Según su sitio web, los podcasts se transcriben en local o con una API remota, y un modelo de lenguaje (LLM) que tú eliges encuentra los anuncios. Esta reseña cubre la versión 2.105.8, publicada el 23 de diciembre de 2026, y se basa en el sitio del proyecto, su documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Reseña de MinusPod: quitaanuncios de podcasts gratuito y autoalojado. Sin un LLM suele no hallar anuncios, y el texto transcrito va al proveedor del LLM.',
    twitterDescription: 'Reseña de MinusPod: servidor gratuito que corta anuncios de feeds de podcasts. Necesita un LLM para hallarlos, y un LLM alojado recibe el texto transcrito.',
    audience: 'Oyentes de podcasts y personas que alojan sus propios servicios y quieren cortar anuncios antes de reproducir y saber qué se queda en su equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña minuspod',
    targetKeywords: [
      'reseña minuspod',
      'minuspod',
      'quitar anuncios podcasts autoalojado',
      'quitar anuncios de podcasts en local',
      'minuspod ollama',
      'minuspod app mac',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod es un servidor gratuito que corta los anuncios de feeds de podcasts y YouTube y entrega el feed limpio a tu app de podcasts.** **Lo que hay que sopesar: depende de un LLM para encontrar anuncios, y sin uno una instalación nueva suele no encontrar ninguno.**',
    quickAnswerTop: {
      es: {
        question: '¿MinusPod funciona por completo en mi propio equipo?',
        answer: 'Puede. Según el proyecto, la transcripción se hace en local con faster-whisper o Parakeet, y Ollama puede servir el LLM en tu propio hardware. Las API de LLM alojadas y la transcripción remota son alternativas opcionales que envían texto o audio a un tercero.',
        bullets: [
          'Licencia MIT y ningún plan de pago encontrado.',
          'App de Mac para Apple silicon con macOS 14 o posterior, o Docker en hosts amd64 y arm64.',
          'Mínimo del host Docker: 2 núcleos de CPU y 8 GB de RAM; la GPU es opcional.',
          'Última versión: 2.105.8, con fecha del 23 de diciembre de 2026.',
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
        label: 'Antes de instalar MinusPod',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es MinusPod?',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod es un servidor autoalojado que quita los anuncios de feeds de podcasts y YouTube.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en un Mac o en un host Docker, le das un feed y te suscribes al feed limpio que ofrece en tu app de podcasts.',
          },
        ],
        items: [
          'Precio: gratuito con licencia MIT; un LLM alojado que conectes se factura aparte.',
          'Plataformas: una app de Mac para Apple silicon, o Docker en hosts Linux, Windows y macOS.',
          'Local o nube: según el proyecto, la transcripción y el LLM pueden ejecutarse en tu hardware; los proveedores en la nube son opcionales.',
          'YouTube: las listas y los canales se convierten en feeds con yt-dlp, y según el proyecto la función viene desactivada.',
          'Mantenimiento: la versión 2.105.8 es del 23 de diciembre de 2026, así que no se aplica aviso de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en fuentes públicas leídas el 25 de diciembre de 2026. PromptQuorum no ha ejecutado MinusPod; no se valoran la precisión de detección ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar MinusPod',
        content: '**Revisa tres cosas antes de instalar MinusPod: el LLM, desde dónde debe ser accesible tu feed y las condiciones de YouTube.**',
        items: [
          'Conviene saber primero: sin proveedor de LLM, una instalación nueva suele encontrar cero anuncios en un feed de podcast normal, según la [página de limitaciones](https://minuspod.app/docs/limitations/).',
          'Límite conocido: un corte puede dejar parte de un anuncio o llevarse unos segundos del programa, y la app de Mac solo sirve feeds mientras está abierta y el Mac está activo, según la [guía de instalación](https://minuspod.app/docs/installation/).',
          'Ojo: con un LLM alojado, el texto transcrito y los datos del episodio van a ese proveedor en cada solicitud, según la [página de proveedores de LLM](https://minuspod.app/docs/llm-providers/).',
          'Los feeds de YouTube descargan el audio con yt-dlp, algo que según el [README](https://github.com/ttlequals0/MinusPod#readme) puede entrar en conflicto con las condiciones de YouTube; el proyecto pide uso solo personal.',
          'Alternativas: PromptQuorum no tiene otra reseña de un quitaanuncios de podcasts; [AudioGhost](/es/power-local-llm/audioghost-ai-review), [Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) y [AudioScript](/es/power-local-llm/audioscript-review) son herramientas de audio locales cercanas.',
          'Qué aporta esta página: qué se queda en tu equipo, qué va a un proveedor de LLM y qué revisar antes de la opción de YouTube, en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son afirmaciones del proyecto e informes de usuarios, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: '¿Qué es MinusPod?',
        content: [
          '**MinusPod es un servidor que descarga episodios de podcasts, los transcribe, pide a un LLM que marque los anuncios, los corta con FFmpeg y publica un feed RSS nuevo.** Te suscribes a ese feed por URL en una app de podcasts; según el proyecto, Spotify y Amazon Music no pueden seguir un feed por URL.',
          'El proyecto se publica en GitHub por el usuario ttlequals0 con licencia MIT, y su documentación está en [minuspod.app/docs](https://minuspod.app/docs/). El uso principal son los podcasts; un modo opcional de YouTube convierte una lista o un canal en un feed.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**La app de Mac se instala desde una imagen de disco sin terminal; el resto de las configuraciones usan Docker.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'App de Mac',
            'Cómo conseguirlo': '[Página de versiones](https://github.com/ttlequals0/MinusPod/releases): el .dmg arm64, Apple silicon, macOS 14 o posterior',
          },
          {
            'Opción': 'Docker',
            'Cómo conseguirlo': 'Archivos Compose del [repositorio](https://github.com/ttlequals0/MinusPod); imagen de CPU para amd64 y arm64, imagen de GPU para NVIDIA',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': 'Docker Desktop con la imagen de CPU, según la [guía de Docker Desktop](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[minuspod.app](https://minuspod.app)',
          },
          {
            'Opción': 'Documentación',
            'Cómo conseguirlo': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': 'No se encontró una página de política de privacidad en el sitio',
          },
        ],
        note: 'Versión revisada: 2.105.8, publicada el 23 de diciembre de 2026 según GitHub, la más reciente al comprobarlo. El README indica tomar el .dmg de la versión más reciente que lo incluya. Las configuraciones con Docker requieren una terminal.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Necesitas un Mac con Apple silicon o un host Docker, y un proveedor de LLM para detectar anuncios.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'App de Mac',
            'Según las fuentes': 'Apple silicon, macOS 14 o posterior; incluye Python, ffmpeg y el motor de transcripción',
          },
          {
            Elemento: 'Host Docker',
            'Según las fuentes': 'amd64 o arm64, al menos 2 núcleos de CPU y 8 GB de RAM',
          },
          {
            Elemento: 'GPU',
            'Según las fuentes': 'Opcional; una GPU NVIDIA acelera la transcripción local',
          },
          {
            Elemento: 'LLM local',
            'Según las fuentes': 'Opcional: Ollama, con 8 GB de VRAM indicados para qwen3:8b y 12 GB para qwen3:14b',
          },
          {
            Elemento: 'Proveedor de LLM',
            'Según las fuentes': 'Anthropic, OpenRouter, Ollama, System One o un endpoint compatible con OpenAI',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratuito; los proveedores de LLM alojados facturan aparte',
          },
        ],
        note: 'Los tamaños de VRAM son valores de planificación del desarrollador a partir de sus propias pruebas, no un benchmark.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede del README o de la documentación; nada se ha probado.**',
        ],
        items: [
          '**Detección de anuncios.** Un LLM marca los anuncios en la transcripción y después una pasada de verificación y un revisor de límites comprueban cada corte.',
          '**Cola de revisión.** Los cortes que activan una regla de retención se quedan en el audio hasta que los apruebes, y tus correcciones se convierten en patrones para patrocinadores recurrentes.',
          '**Modos de procesamiento.** Cada anuncio puede quitarse, sustituirse por un pitido, conservarse o marcarse como capítulo, con cinco modos por feed.',
          '**Feeds.** Feeds RSS recortados por podcast, importación y exportación OPML y sincronización con servidores gPodder y Audiobookshelf.',
          '**YouTube.** Las listas y los canales se convierten en feeds, y las marcas comunitarias de SponsorBlock deciden los cortes.',
          '**Interfaz web.** Una interfaz web protegida con contraseña gestiona feeds, episodios y patrones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, los episodios se transcriben en tu equipo salvo que elijas una API de transcripción remota, y el paso del LLM envía texto, no episodios completos, al proveedor que elijas.** La [página de proveedores de LLM](https://minuspod.app/docs/llm-providers/) dice que cada solicitud lleva el texto transcrito y datos del episodio como títulos, descripciones y nombres de patrocinadores conocidos. Los clips de audio cortos de posibles anuncios solo se envían si activas «Send audio to the ad reviewer». Con un servidor Ollama local, ese texto va a tu propio servidor y no a un proveedor alojado.',
          'El acceso remoto tiene su propia vía de datos. Según las notas de la versión, Culvert (beta) da a un servidor sin acceso entrante una dirección de feed pública, y los feeds y el audio pasan por el relé. La [página de seguridad](https://minuspod.app/docs/security-and-storage/) dice que MinusPod solo envía datos al servidor de patrones AdSieve (beta) cuando tú lo eliges.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del proyecto, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de MinusPod. La documentación también describe un wrapper que ejecuta MinusPod con una suscripción Claude Max en lugar de créditos de API; PromptQuorum no lo revisó, así que consulta las condiciones de Anthropic antes de usarlo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Oyentes de podcasts con un Mac libre o un servidor doméstico** que quieren cortar anuncios antes de reproducir y aceptan conectar un LLM.',
          '**Quienes alojan sus propios servicios** y ya usan Docker y Ollama, y quieren transcripciones y LLM en su hardware.',
          '**Quienes corrigen cortes** y usan la cola de revisión para que mejoren los patrones aprendidos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión.** Según el proyecto, un corte puede dejar parte de un anuncio o llevarse unos segundos del programa; PromptQuorum no procesó episodios ni midió una tasa de fallos.',
          '**Velocidad y ajuste al hardware.** Las cifras de RAM y VRAM son valores de planificación del desarrollador; ninguna se probó aquí.',
          '**Programas que no están en inglés.** Según la página de limitaciones, la transcripción usa inglés por defecto y hay que fijar el idioma; no se comprobaron los resultados por idioma.',
          '**Gestión de límites de tasa.** Dos informes de usuarios abiertos, la [incidencia 1273](https://github.com/ttlequals0/MinusPod/issues/1273) y la [incidencia 1274](https://github.com/ttlequals0/MinusPod/issues/1274), describen topes manuales que interrumpen episodios en curso y un tope diario que se reinicia a las 00:00 UTC.',
          '**Operador.** En el sitio no se encontró ninguna empresa, país ni política de privacidad.',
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
            Herramienta: '[AudioGhost](/es/power-local-llm/audioghost-ai-review)',
            Licencia: 'MIT (app); licencia SAM (modelos de Meta)',
            'Diferencia principal': 'Extrae un sonido descrito de un audio o vídeo en tu equipo',
          },
          {
            Herramienta: '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Separa canciones en voz, instrumentos y otras pistas',
          },
          {
            Herramienta: '[AudioScript](/es/power-local-llm/audioscript-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Subtítulos bilingües en directo para el audio del sistema o un micrófono',
          },
        ],
        note: 'Ninguna de ellas quita anuncios de feeds de podcasts; son herramientas de audio locales cercanas. Licencias según el directorio; ninguna se probó frente a MinusPod.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿MinusPod es gratuito?',
            a: 'El código tiene licencia MIT y no se encontró ningún plan de pago. Un proveedor de LLM alojado que conectes se factura aparte; un modelo Ollama local se ejecuta en tu hardware.',
          },
          {
            q: '¿Qué apps de podcasts pueden usarlo?',
            a: 'Cualquier app que pueda suscribirse a un feed por URL. Las que descargan en el dispositivo, como AntennaPod, funcionan en una red doméstica; Pocket Casts, Overcast y Castro descargan desde sus propios servidores y, según el proyecto, necesitan una dirección accesible desde internet.',
          },
          {
            q: '¿Puede usar solo modelos locales?',
            a: 'Según la documentación, la transcripción local más Ollama mantiene el texto en tu hardware. Los episodios aun así hay que descargarlos del editor.',
          },
          {
            q: '¿Cómo aprende de mis correcciones?',
            a: 'Según la documentación, «Add ad», «Not ad» o un corte ajustado guardan un patrón de texto y, si se conserva el audio original, una huella de audio, de modo que un episodio posterior con el mismo anuncio puede cortarse sin un modelo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'MinusPod encaja con quien quiere cortar los anuncios de los podcasts antes de reproducir y está dispuesto a ejecutar la app de Mac o un servidor Docker y a conectar un LLM. Elige un modelo Ollama local si el texto transcrito debe quedarse en tu hardware, revisa los cortes retenidos antes de fiarte del resultado y lee el aviso del README sobre las condiciones antes de activar los feeds de YouTube. Quien espere que funcione sin modelo o en Spotify debería buscar otra cosa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de MinusPod](https://minuspod.app) — sitio oficial y preguntas frecuentes.',
          '[Limitaciones](https://minuspod.app/docs/limitations/) — lo que la herramienta no hace.',
          '[Instalación](https://minuspod.app/docs/installation/) — requisitos y app de Mac.',
          '[Proveedores de LLM](https://minuspod.app/docs/llm-providers/) — proveedores, dimensionado local y qué se envía.',
          '[Repositorio y README](https://github.com/ttlequals0/MinusPod#readme) — funciones, inicio rápido, aviso y licencia MIT.',
          '[Versión v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — notas de la versión del 23 de diciembre de 2026.',
          '[Incidencia 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — informe de usuario sobre topes de tasa.',
          '[Incidencia 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — informe de usuario sobre el reinicio del tope diario.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[AudioGhost](/es/power-local-llm/audioghost-ai-review) — extrae un sonido descrito de un audio o vídeo',
          '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — separa canciones en pistas',
          '[AudioScript](/es/power-local-llm/audioscript-review) — subtítulos bilingües en directo para el audio',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPod: sem um LLM em geral não acha anúncios',
    seoTitle: 'Análise do MinusPod: sem LLM em geral não acha anúncios',
    intro: 'O [MinusPod](https://minuspod.app) é um servidor gratuito com licença MIT que remove anúncios de podcasts e programas do YouTube e entrega um feed recortado que você assina em um app de podcasts. Segundo o site, os podcasts são transcritos localmente ou por uma API remota, e um modelo de linguagem (LLM) escolhido por você encontra os anúncios. Esta análise cobre a versão 2.105.8, lançada em 23 de dezembro de 2026, e se baseia no site do projeto, na documentação e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'Análise do MinusPod: removedor de anúncios de podcasts gratuito e auto-hospedado. Sem um LLM em geral não acha anúncios; o texto vai ao provedor do LLM.',
    twitterDescription: 'Análise do MinusPod: servidor gratuito que corta anúncios de feeds de podcasts. Precisa de um LLM para achá-los, e um LLM hospedado recebe o texto transcrito.',
    audience: 'Ouvintes de podcasts e quem hospeda os próprios serviços, que querem cortar anúncios antes de ouvir e saber o que fica no próprio computador.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise minuspod',
    targetKeywords: [
      'análise minuspod',
      'minuspod',
      'removedor de anúncios de podcast auto-hospedado',
      'remover anúncios de podcasts localmente',
      'minuspod ollama',
      'minuspod app mac',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**O MinusPod é um servidor gratuito que corta anúncios de feeds de podcasts e do YouTube e entrega o feed limpo ao seu app de podcasts.** **O ponto a ponderar: ele depende de um LLM para achar anúncios, e uma instalação nova sem um costuma não achar nenhum.**',
    quickAnswerTop: {
      pt: {
        question: 'O MinusPod roda totalmente no meu próprio computador?',
        answer: 'Pode rodar. Segundo o projeto, a transcrição é feita localmente com faster-whisper ou Parakeet, e o Ollama pode servir o LLM no seu próprio hardware. APIs de LLM hospedadas e transcrição remota são alternativas opcionais que enviam texto ou áudio a terceiros.',
        bullets: [
          'Licença MIT e nenhum plano pago encontrado.',
          'App para Mac com Apple silicon e macOS 14 ou superior, ou Docker em hosts amd64 e arm64.',
          'Mínimo do host Docker: 2 núcleos de CPU e 8 GB de RAM; GPU é opcional.',
          'Última versão: 2.105.8, de 23 de dezembro de 2026.',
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
        label: 'Antes de instalar o MinusPod',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o MinusPod?',
        anchor: 'what-is-minuspod',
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
            text: 'O MinusPod é um servidor auto-hospedado que remove anúncios de feeds de podcasts e do YouTube.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa em um Mac ou em um host Docker, passa um feed e assina o feed limpo que ele entrega no seu app de podcasts.',
          },
        ],
        items: [
          'Preço: gratuito com licença MIT; um LLM hospedado que você conectar é cobrado à parte.',
          'Plataformas: um app para Mac com Apple silicon, ou Docker em hosts Linux, Windows e macOS.',
          'Local ou nuvem: segundo o projeto, transcrição e LLM podem rodar no seu hardware; provedores na nuvem são opcionais.',
          'YouTube: playlists e canais viram feeds via yt-dlp, e, segundo o projeto, o recurso vem desativado.',
          'Manutenção: a versão 2.105.8 é de 23 de dezembro de 2026, então nenhum aviso de projeto abandonado se aplica.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em fontes públicas lidas em 25 de dezembro de 2026. A PromptQuorum não executou o MinusPod; precisão de detecção e velocidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o MinusPod',
        content: '**Verifique três coisas antes de instalar o MinusPod: o LLM, de onde seu feed precisa ser acessível e os termos do YouTube.**',
        items: [
          'Vale saber primeiro: sem um provedor de LLM, uma instalação nova costuma achar zero anúncios em um feed de podcast comum, segundo a [página de limitações](https://minuspod.app/docs/limitations/).',
          'Limite conhecido: um corte pode deixar parte de um anúncio ou levar alguns segundos do programa, e o app para Mac só serve feeds enquanto está aberto e o Mac está ativo, segundo o [guia de instalação](https://minuspod.app/docs/installation/).',
          'Cuidado: com um LLM hospedado, o texto transcrito e os detalhes do episódio vão para esse provedor a cada solicitação, segundo a [página de provedores de LLM](https://minuspod.app/docs/llm-providers/).',
          'Os feeds do YouTube baixam o áudio com yt-dlp, o que, segundo o [README](https://github.com/ttlequals0/MinusPod#readme), pode conflitar com os termos do YouTube; o projeto pede uso apenas pessoal.',
          'Alternativas: a PromptQuorum não tem outra análise de removedor de anúncios de podcasts; [AudioGhost](/pt/power-local-llm/audioghost-ai-review), [Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) e [AudioScript](/pt/power-local-llm/audioscript-review) são ferramentas de áudio locais vizinhas.',
          'O que esta página acrescenta: o que fica no seu computador, o que vai a um provedor de LLM e o que checar antes da opção do YouTube, em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são declarações do projeto e relatos de usuários, não resultados de testes.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'O que é o MinusPod?',
        content: [
          '**O MinusPod é um servidor que baixa episódios de podcasts, transcreve, pede a um LLM que marque os anúncios, corta-os com o FFmpeg e publica um novo feed RSS.** Você assina esse feed por URL em um app de podcasts; segundo o projeto, Spotify e Amazon Music não conseguem seguir um feed por URL.',
          'O projeto é publicado no GitHub pelo usuário ttlequals0 com licença MIT, e a documentação fica em [minuspod.app/docs](https://minuspod.app/docs/). O uso principal são podcasts; um modo opcional do YouTube transforma uma playlist ou um canal em feed.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O app para Mac é instalado a partir de uma imagem de disco, sem terminal; todas as outras configurações usam Docker.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'App para Mac',
            'Como obter': '[Página de versões](https://github.com/ttlequals0/MinusPod/releases): o .dmg arm64, Apple silicon, macOS 14 ou superior',
          },
          {
            'Opção': 'Docker',
            'Como obter': 'Arquivos Compose do [repositório](https://github.com/ttlequals0/MinusPod); imagem de CPU para amd64 e arm64, imagem de GPU para NVIDIA',
          },
          {
            'Opção': 'Windows',
            'Como obter': 'Docker Desktop com a imagem de CPU, segundo o [guia do Docker Desktop](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[minuspod.app](https://minuspod.app)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma página de política de privacidade encontrada no site',
          },
        ],
        note: 'Versão analisada: 2.105.8, lançada em 23 de dezembro de 2026 segundo o GitHub, a mais recente na hora da checagem. O README manda pegar o .dmg da versão mais recente que tenha um. As configurações com Docker exigem terminal.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Você precisa de um Mac com Apple silicon ou de um host Docker, mais um provedor de LLM para detectar anúncios.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'App para Mac',
            'Segundo as fontes': 'Apple silicon, macOS 14 ou superior; inclui Python, ffmpeg e o motor de transcrição',
          },
          {
            Item: 'Host Docker',
            'Segundo as fontes': 'amd64 ou arm64, no mínimo 2 núcleos de CPU e 8 GB de RAM',
          },
          {
            Item: 'GPU',
            'Segundo as fontes': 'Opcional; uma GPU NVIDIA acelera a transcrição local',
          },
          {
            Item: 'LLM local',
            'Segundo as fontes': 'Opcional: Ollama, com 8 GB de VRAM listados para qwen3:8b e 12 GB para qwen3:14b',
          },
          {
            Item: 'Provedor de LLM',
            'Segundo as fontes': 'Anthropic, OpenRouter, Ollama, System One ou um endpoint compatível com OpenAI',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Gratuito; provedores de LLM hospedados cobram à parte',
          },
        ],
        note: 'Os tamanhos de VRAM são valores de planejamento do desenvolvedor a partir de testes próprios, não um benchmark.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do README ou da documentação; nada foi testado.**',
        ],
        items: [
          '**Detecção de anúncios.** Um LLM marca os anúncios na transcrição, e depois uma passagem de verificação e um revisor de limites conferem cada corte.',
          '**Fila de revisão.** Cortes que acionam uma regra de retenção ficam no áudio até você aprová-los, e suas correções viram padrões para patrocinadores recorrentes.',
          '**Modos de processamento.** Cada anúncio pode ser removido, trocado por um bipe, mantido ou marcado como capítulo, com cinco modos por feed.',
          '**Feeds.** Feeds RSS recortados por podcast, importação e exportação OPML e sincronização com servidores gPodder e Audiobookshelf.',
          '**YouTube.** Playlists e canais viram feeds, e as marcações da comunidade do SponsorBlock decidem os cortes.',
          '**Interface web.** Uma interface web protegida por senha gerencia feeds, episódios e padrões.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, os episódios são transcritos no seu computador, a menos que você escolha uma API de transcrição remota, e a etapa do LLM envia texto, não episódios inteiros, ao provedor que você escolher.** A [página de provedores de LLM](https://minuspod.app/docs/llm-providers/) diz que cada solicitação leva o texto transcrito e detalhes do episódio, como títulos, descrições e nomes de patrocinadores conhecidos. Trechos curtos de áudio de possíveis anúncios só são enviados se você ativar “Send audio to the ad reviewer”. Com um servidor Ollama local, esse texto vai para o seu próprio servidor, não para um provedor hospedado.',
          'O acesso remoto tem seu próprio caminho de dados. Segundo as notas da versão, o Culvert (beta) dá a um servidor sem acesso de entrada um endereço de feed público, e feeds e áudio passam pelo relé. A [página de segurança](https://minuspod.app/docs/security-and-storage/) diz que o MinusPod só envia dados ao servidor de padrões AdSieve (beta) quando você escolhe.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do MinusPod. A documentação também descreve um wrapper que executa o MinusPod com uma assinatura Claude Max em vez de créditos de API; a PromptQuorum não o analisou, então consulte os termos da Anthropic antes de usá-lo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Ouvintes de podcasts com um Mac sobrando ou um servidor doméstico** que querem cortar anúncios antes de ouvir e aceitam conectar um LLM.',
          '**Quem hospeda os próprios serviços**, já usa Docker e Ollama e quer transcrições e LLM no próprio hardware.',
          '**Quem corrige cortes** e usa a fila de revisão para melhorar os padrões aprendidos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão.** Segundo o projeto, um corte pode deixar parte de um anúncio ou levar alguns segundos do programa; a PromptQuorum não processou episódios nem mediu taxa de falhas.',
          '**Velocidade e adequação ao hardware.** Os números de RAM e VRAM são valores de planejamento do desenvolvedor; nenhum foi testado aqui.',
          '**Programas que não estão em inglês.** Segundo a página de limitações, a transcrição usa inglês por padrão e o idioma precisa ser definido; os resultados por idioma não foram checados.',
          '**Tratamento de limites de taxa.** Dois relatos de usuários abertos, a [issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) e a [issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274), descrevem limites manuais que interrompem episódios em andamento e um limite diário que reinicia às 00:00 UTC.',
          '**Operador.** No site não foi encontrada empresa, país nem política de privacidade.',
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
            Ferramenta: '[AudioGhost](/pt/power-local-llm/audioghost-ai-review)',
            'Licença': 'MIT (app); licença SAM (modelos da Meta)',
            'Principal diferença': 'Extrai um som descrito de um áudio ou vídeo no seu computador',
          },
          {
            Ferramenta: '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Separa músicas em voz, instrumentos e outras faixas',
          },
          {
            Ferramenta: '[AudioScript](/pt/power-local-llm/audioscript-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Legendas bilíngues ao vivo para o áudio do sistema ou um microfone',
          },
        ],
        note: 'Nenhuma delas remove anúncios de feeds de podcasts; são ferramentas de áudio locais vizinhas. Licenças conforme o diretório; nenhuma foi testada contra o MinusPod.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MinusPod é gratuito?',
            a: 'O código tem licença MIT e nenhum plano pago foi encontrado. Um provedor de LLM hospedado que você conectar é cobrado à parte; um modelo Ollama local roda no seu hardware.',
          },
          {
            q: 'Quais apps de podcasts podem usá-lo?',
            a: 'Qualquer app que assine um feed por URL. Os que buscam no próprio aparelho, como o AntennaPod, funcionam na rede doméstica; Pocket Casts, Overcast e Castro buscam nos próprios servidores e, segundo o projeto, precisam de um endereço acessível pela internet.',
          },
          {
            q: 'Dá para usar só modelos locais?',
            a: 'Segundo a documentação, transcrição local mais Ollama mantém o texto no seu hardware. Os episódios ainda precisam ser baixados do editor.',
          },
          {
            q: 'Como ele aprende com minhas correções?',
            a: 'Segundo a documentação, “Add ad”, “Not ad” ou um corte ajustado salvam um padrão de texto e, se o áudio original for mantido, uma impressão digital de áudio, de modo que um episódio posterior com o mesmo anúncio pode ser cortado sem um modelo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O MinusPod serve a quem quer cortar anúncios de podcasts antes de ouvir e está disposto a rodar o app para Mac ou um servidor Docker e a conectar um LLM. Escolha um modelo Ollama local se o texto transcrito deve ficar no seu hardware, revise os cortes retidos antes de confiar no resultado e leia o aviso do README sobre os termos antes de ativar os feeds do YouTube. Quem espera que funcione sem modelo ou no Spotify deve procurar outra coisa.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do MinusPod](https://minuspod.app) — site oficial e perguntas frequentes.',
          '[Limitações](https://minuspod.app/docs/limitations/) — o que a ferramenta não faz.',
          '[Instalação](https://minuspod.app/docs/installation/) — requisitos e o app para Mac.',
          '[Provedores de LLM](https://minuspod.app/docs/llm-providers/) — provedores, dimensionamento local e o que é enviado.',
          '[Repositório e README](https://github.com/ttlequals0/MinusPod#readme) — recursos, início rápido, aviso e licença MIT.',
          '[Versão v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — notas da versão de 23 de dezembro de 2026.',
          '[Issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — relato de usuário sobre limites de taxa.',
          '[Issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — relato de usuário sobre o reinício do limite diário.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[AudioGhost](/pt/power-local-llm/audioghost-ai-review) — extrai um som descrito de um áudio ou vídeo',
          '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — separa músicas em faixas',
          '[AudioScript](/pt/power-local-llm/audioscript-review) — legendas bilíngues ao vivo para áudio',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPodレビュー：LLMなしでは広告をほぼ検出できない',
    seoTitle: 'MinusPodレビュー：LLMなしでは広告をほぼ検出できない',
    intro: '[MinusPod](https://minuspod.app)は、ポッドキャストとYouTube番組から広告を取り除き、カット済みのフィードを配信する無料のMITライセンスのサーバーです。ポッドキャストアプリでそのフィードを購読します。公式サイトによると、ポッドキャストはローカルまたはリモートAPIで文字起こしされ、選んだ言語モデル（LLM）が広告を見つけます。このレビューは2026年12月23日公開のバージョン2.105.8が対象で、2026年12月25日に確認したプロジェクトのサイト、ドキュメント、GitHubリポジトリに基づきます。PromptQuorumはインストールも動作テストもしていません。',
    metaDescription: 'MinusPodのレビュー。自分で運用する無料のポッドキャスト広告除去ツール。LLMなしの新規環境ではたいてい広告を検出できず、文字起こしテキストはLLM提供元へ送られます。',
    twitterDescription: 'MinusPodのレビュー。ポッドキャストのフィードから広告を切り取る無料サーバー。広告検出にはLLMが必要で、クラウド型LLMには文字起こしテキストが送られます。',
    audience: '再生前に広告を取り除きたく、自分のマシンに何が残るかを知りたいポッドキャストのリスナーとセルフホスト利用者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'minuspod レビュー',
    targetKeywords: [
      'minuspod レビュー',
      'minuspod',
      'ポッドキャスト 広告 除去 セルフホスト',
      'ポッドキャスト 広告 ローカル 削除',
      'minuspod ollama',
      'minuspod mac アプリ',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPodは、ポッドキャストとYouTubeのフィードから広告を切り取り、きれいにしたフィードをポッドキャストアプリに配信する無料のサーバーです。** **検討点は、広告の検出をLLMに頼っていることで、LLMがない新規環境ではたいてい1件も見つからない点です。**',
    quickAnswerTop: {
      ja: {
        question: 'MinusPodはすべて自分のマシンで動きますか？',
        answer: '動かせます。プロジェクトによると、文字起こしはfaster-whisperまたはParakeetでローカルに行われ、OllamaでLLMを自分のハードウェア上に用意できます。クラウド型のLLM APIやリモート文字起こしは任意の選択肢で、テキストや音声が第三者に送られます。',
        bullets: [
          'MITライセンスで、有料プランは見つかりませんでした。',
          'Apple silicon搭載でmacOS 14以降のMacアプリ、またはamd64・arm64ホストのDockerで使えます。',
          'Dockerホストの最小要件は2 CPUコアと8 GBのRAMで、GPUは任意です。',
          '最新リリースは2026年12月23日付の2.105.8です。',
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
        label: 'MinusPodをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'MinusPodとは',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPodは、ポッドキャストとYouTubeのフィードから広告を除去する、セルフホスト型のサーバーです。',
          },
          {
            type: 'plain-terms',
            text: 'MacまたはDockerホストで動かし、フィードを登録して、配信されるきれいなフィードをポッドキャストアプリで購読します。',
          },
        ],
        items: [
          '料金：MITライセンスで無料です。接続するクラウド型LLMの料金は別です。',
          '対応環境：Apple silicon向けMacアプリ、またはLinux・Windows・macOSホストのDockerです。',
          'ローカルかクラウドか：プロジェクトによると、文字起こしもLLMも自分のハードウェアで動かせます。クラウド提供元は任意です。',
          'YouTube：yt-dlpでプレイリストやチャンネルをフィードにできます。プロジェクトによると初期状態では無効です。',
          'メンテナンス：2.105.8は2026年12月23日付のため、放置プロジェクトの警告は該当しません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公開情報に基づきます。PromptQuorumはMinusPodを実行しておらず、広告検出の精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MinusPodをインストールする前に',
        content: '**MinusPodを入れる前に、LLM、フィードを到達可能にする場所、YouTubeの規約の3点を確認してください。**',
        items: [
          'まず知っておくこと：LLMの提供元を設定しない新規環境では、通常のポッドキャストフィードで広告がほぼ0件になると、[制限事項のページ](https://minuspod.app/docs/limitations/)にあります。',
          '既知の制約：カットが広告の一部を取り逃がしたり、番組本編を数秒削ったりすることがあります。またMacアプリがフィードを配信するのは、アプリを開いていてMacがスリープしていない間だけです（[インストールガイド](https://minuspod.app/docs/installation/)）。',
          '注意：クラウド型LLMを使うと、リクエストのたびに文字起こしテキストとエピソード情報がその提供元に送られます（[LLM提供元のページ](https://minuspod.app/docs/llm-providers/)）。',
          'YouTubeフィードはyt-dlpで音声をダウンロードします。[README](https://github.com/ttlequals0/MinusPod#readme)は、これがYouTubeの規約に抵触しうるとしており、プロジェクトは個人利用に限るよう求めています。',
          '代替：PromptQuorumにポッドキャスト広告除去ツールの別のレビューはありません。[AudioGhost](/ja/power-local-llm/audioghost-ai-review)、[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)、[AudioScript](/ja/power-local-llm/audioscript-review)は近い分野のローカル音声ツールです。',
          'このページの価値：自分のマシンに残るもの、LLM提供元へ送られるもの、YouTubeオプションの前に確認すべきことを1か所にまとめています。',
        ],
        note: '2026年12月25日に確認しました。内容はプロジェクトの説明とユーザー報告であり、テスト結果ではありません。',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'MinusPodとは',
        content: [
          '**MinusPodは、ポッドキャストのエピソードをダウンロードして文字起こしし、LLMに広告を判定させ、FFmpegで切り取って新しいRSSフィードを公開するサーバーです。** そのフィードをURLでポッドキャストアプリに登録します。プロジェクトによると、SpotifyとAmazon MusicはURLでフィードを購読できません。',
          'プロジェクトはGitHubのユーザーttlequals0がMITライセンスで公開しており、ドキュメントは[minuspod.app/docs](https://minuspod.app/docs/)にあります。主な用途はポッドキャストで、任意のYouTubeモードではプレイリストやチャンネルをフィードにします。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Macアプリはディスクイメージからターミナルなしでインストールでき、それ以外の構成はDockerを使います。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Macアプリ',
            '入手方法': '[リリースページ](https://github.com/ttlequals0/MinusPod/releases)のarm64の.dmg。Apple silicon、macOS 14以降',
          },
          {
            '項目': 'Docker',
            '入手方法': '[リポジトリ](https://github.com/ttlequals0/MinusPod)のComposeファイル。amd64・arm64向けCPUイメージ、NVIDIA向けGPUイメージ',
          },
          {
            '項目': 'Windows',
            '入手方法': 'CPUイメージを使うDocker Desktop（[Docker Desktopガイド](https://minuspod.app/docs/docker-desktop/)）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[minuspod.app](https://minuspod.app)',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'サイト上にプライバシーポリシーのページは見つかりませんでした',
          },
        ],
        note: '確認したバージョン：2.105.8。GitHubによると2026年12月23日公開で、確認時点の最新です。READMEは、.dmgを含む最新のリリースから取得するよう案内しています。Docker構成にはターミナルが必要です。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**Apple silicon搭載のMacまたはDockerホストと、広告検出用のLLM提供元が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Macアプリ',
            '情報源の記載': 'Apple silicon、macOS 14以降。Python、ffmpeg、文字起こしランタイムを同梱',
          },
          {
            '項目': 'Dockerホスト',
            '情報源の記載': 'amd64またはarm64、CPU 2コア以上、RAM 8 GB以上',
          },
          {
            '項目': 'GPU',
            '情報源の記載': '任意。NVIDIA GPUがあるとローカルの文字起こしが速くなります',
          },
          {
            '項目': 'ローカルLLM',
            '情報源の記載': '任意：Ollama。VRAMはqwen3:8bで8 GB、qwen3:14bで12 GBと記載',
          },
          {
            '項目': 'LLM提供元',
            '情報源の記載': 'Anthropic、OpenRouter、Ollama、System One、またはOpenAI互換エンドポイント',
          },
          {
            '項目': '料金',
            '情報源の記載': '無料。クラウド型LLMの提供元は別料金',
          },
        ],
        note: 'VRAMのサイズは開発者自身のテストに基づく計画値で、ベンチマークではありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はREADMEとドキュメントに基づく内容で、動作テストはしていません。**',
        ],
        items: [
          '**広告検出。** LLMが文字起こしの中の広告を判定し、その後、検証パスと境界レビューが各カットを確認します。',
          '**レビューキュー。** 保留ルールに該当したカットは、承認するまで音声に残り、修正内容は繰り返し登場するスポンサーのパターンになります。',
          '**処理モード。** 広告は削除、ビープ音への置換、そのまま残す、チャプター化から選べ、フィードごとに5つのモードがあります。',
          '**フィード。** ポッドキャストごとのカット済みRSSフィード、OPMLの入出力、gPodderサーバーやAudiobookshelfへの同期があります。',
          '**YouTube。** プレイリストやチャンネルをフィードにし、コミュニティのSponsorBlockの区間情報でカットを決めます。',
          '**ウェブ画面。** パスワードで保護されたウェブ画面で、フィード、エピソード、パターンを管理します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、エピソードはリモートの文字起こしAPIを選ばない限り自分のマシンで文字起こしされ、LLMの段階では、エピソード全体ではなくテキストが選んだ提供元に送られます。** [LLM提供元のページ](https://minuspod.app/docs/llm-providers/)によると、各リクエストには文字起こしテキストと、タイトル・説明・既知のスポンサー名などのエピソード情報が含まれます。広告候補の短い音声クリップは「Send audio to the ad reviewer」を有効にした場合にだけ送られます。ローカルのOllamaサーバーなら、そのテキストはクラウド型の提供元ではなく自分のサーバーに送られます。',
          'リモートアクセスには別のデータ経路があります。リリースノートによると、Culvert（ベータ）は外部からの接続を受けられないサーバーに公開フィードのアドレスを与え、フィードと音声は中継を通ります。[セキュリティのページ](https://minuspod.app/docs/security-and-storage/)によると、MinusPodがAdSieve（ベータ）のパターンサーバーにデータを送るのは、利用者が選んだ場合だけです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト自身の説明であり、監査結果ではありません。PromptQuorumはMinusPodの通信を検査していません。ドキュメントには、API利用枠の代わりにClaude Maxのサブスクリプションで動かすラッパーも記載されていますが、PromptQuorumは確認していないため、利用前にAnthropicの規約を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**空いているMacや自宅サーバーを持つポッドキャストのリスナー**で、再生前に広告を取り除きたく、LLMの接続を受け入れられる人。',
          '**セルフホスト利用者**で、すでにDockerとOllamaを動かしており、文字起こしとLLMを自分のハードウェアで動かしたい人。',
          '**カットを修正する人**で、レビューキューを使って学習パターンを改善していく人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**精度。** プロジェクトによると、カットが広告の一部を取り逃がしたり、番組本編を数秒削ったりすることがあります。PromptQuorumはエピソードを処理しておらず、失敗率も測っていません。',
          '**速度とハードウェア適合。** RAMとVRAMの数値は開発者の計画値で、ここでは検証していません。',
          '**英語以外の番組。** 制限事項のページによると、文字起こしの言語は英語が初期値で、言語を設定する必要があります。言語別の結果は確認していません。',
          '**レート制限の扱い。** 未解決のユーザー報告[Issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273)と[Issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274)は、処理中のエピソードを中断する手動のレート上限と、00:00 UTCにリセットされる日次上限を報告しています。',
          '**運営者。** サイトには会社、国、プライバシーポリシーの記載が見つかりませんでした。',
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
            'ツール': '[AudioGhost](/ja/power-local-llm/audioghost-ai-review)',
            'ライセンス': 'MIT（アプリ）、SAMライセンス（Metaのモデル）',
            '主な違い': '音声や動画から、指定した音を自分のPC上で取り出す',
          },
          {
            'ツール': '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)',
            'ライセンス': 'MIT',
            '主な違い': '曲をボーカル、楽器などのステムに分離する',
          },
          {
            'ツール': '[AudioScript](/ja/power-local-llm/audioscript-review)',
            'ライセンス': 'MIT',
            '主な違い': 'システム音声やマイクのリアルタイム二言語字幕',
          },
        ],
        note: 'いずれもポッドキャストのフィードから広告を除去するものではなく、近い分野のローカル音声ツールです。ライセンスはディレクトリの記載どおりで、MinusPodとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MinusPodは無料ですか？',
            a: 'コードはMITライセンスで、有料プランは見つかりませんでした。接続するクラウド型LLMは別料金で、ローカルのOllamaモデルは自分のハードウェアで動きます。',
          },
          {
            q: 'どのポッドキャストアプリで使えますか？',
            a: 'URLでフィードを購読できるアプリなら使えます。AntennaPodのように端末側で取得するアプリは家庭内ネットワークで動作し、Pocket Casts、Overcast、Castroは各社のサーバーから取得するため、プロジェクトによるとインターネットから到達できるアドレスが必要です。',
          },
          {
            q: 'ローカルモデルだけで使えますか？',
            a: 'ドキュメントによると、ローカルの文字起こしとOllamaの組み合わせでテキストは自分のハードウェアにとどまります。エピソード自体は配信元からダウンロードする必要があります。',
          },
          {
            q: '修正内容から、どう学習しますか？',
            a: 'ドキュメントによると、「Add ad」「Not ad」や調整したカットはテキストパターンを保存し、元の音声が保持されていれば音声フィンガープリントも保存します。そのため同じ広告を含む後のエピソードは、モデルなしでカットできます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'MinusPodは、再生前にポッドキャストの広告を取り除きたく、MacアプリまたはDockerサーバーを動かしてLLMを接続できる人に向いています。文字起こしテキストを自分のハードウェアにとどめたい場合はローカルのOllamaモデルを選び、結果を信頼する前に保留されたカットを確認し、YouTubeフィードを有効にする前にREADMEの規約に関する注意を読んでください。モデルなしで、あるいはSpotifyで動くことを期待する人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[MinusPodのサイト](https://minuspod.app) — 公式サイトとFAQ。',
          '[制限事項](https://minuspod.app/docs/limitations/) — このツールにできないこと。',
          '[インストール](https://minuspod.app/docs/installation/) — 必要環境とMacアプリ。',
          '[LLM提供元](https://minuspod.app/docs/llm-providers/) — 提供元、ローカルの目安、送信される内容。',
          '[リポジトリとREADME](https://github.com/ttlequals0/MinusPod#readme) — 機能、クイックスタート、注意書き、MITライセンス。',
          '[リリースv2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — 2026年12月23日付のリリースノート。',
          '[Issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — レート上限に関するユーザー報告。',
          '[Issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — 日次上限のリセットに関するユーザー報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AudioGhost](/ja/power-local-llm/audioghost-ai-review) — 音声や動画から指定した音を取り出す',
          '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review) — 曲をステムに分離する',
          '[AudioScript](/ja/power-local-llm/audioscript-review) — 音声のリアルタイム二言語字幕',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPod 评测：没有 LLM 通常找不到广告',
    seoTitle: 'MinusPod 评测：没有 LLM 通常找不到广告',
    intro: '[MinusPod](https://minuspod.app) 是一个免费的 MIT 许可服务器，可去除播客和 YouTube 节目中的广告，并提供剪辑后的订阅源，你在播客应用中订阅即可。据其官网，播客在本地或通过远程 API 转写，由你选择的大语言模型（LLM）找出广告。本评测针对 2026年12月23日发布的 2.105.8 版，依据 2026年12月25日查阅的项目官网、文档和 GitHub 仓库；PromptQuorum 未安装也未测试。',
    metaDescription: 'MinusPod 评测：可自托管的免费播客去广告工具。没有 LLM 时，新装环境通常找不到广告；转写文本会发送给你选择的 LLM 服务商，需先了解再安装。',
    twitterDescription: 'MinusPod 评测：免费服务器，从播客订阅源中剪掉广告。它需要 LLM 来找广告，云端 LLM 会收到转写文本。',
    audience: '希望在播放前去掉广告、并想知道哪些内容留在自己设备上的播客听众和自托管用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'minuspod 评测',
    targetKeywords: [
      'minuspod 评测',
      'minuspod',
      '自托管播客去广告',
      '本地去除播客广告',
      'minuspod ollama',
      'minuspod mac 应用',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod 是一个免费服务器，能剪掉播客和 YouTube 订阅源中的广告，并把干净的订阅源提供给你的播客应用。** **需要权衡的是：它依靠 LLM 找广告，没有 LLM 的新装环境通常一条广告也找不到。**',
    quickAnswerTop: {
      zh: {
        question: 'MinusPod 能完全在我自己的设备上运行吗？',
        answer: '可以。据项目介绍，转写用 faster-whisper 或 Parakeet 在本地完成，Ollama 可在你自己的硬件上提供 LLM。云端 LLM API 和远程转写是可选方案，会把文本或音频发给第三方。',
        bullets: [
          'MIT 许可证，未发现付费方案。',
          '适用于 macOS 14 及以上、Apple silicon 的 Mac 应用，或 amd64、arm64 主机上的 Docker。',
          'Docker 主机最低要求：2 个 CPU 核心和 8 GB 内存；GPU 为可选。',
          '最新版本：2.105.8，日期为 2026年12月23日。',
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
        label: '安装 MinusPod 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'MinusPod 是什么？',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod 是自托管服务器，可去除播客和 YouTube 订阅源中的广告。',
          },
          {
            type: 'plain-terms',
            text: '在 Mac 或 Docker 主机上运行，给它一个订阅源，再在播客应用里订阅它提供的干净订阅源。',
          },
        ],
        items: [
          '价格：MIT 许可证下免费；你接入的云端 LLM 另行计费。',
          '平台：面向 Apple silicon 的 Mac 应用，或 Linux、Windows、macOS 主机上的 Docker。',
          '本地或云端：据项目介绍，转写和 LLM 都可在你的硬件上运行；云端服务商为可选。',
          'YouTube：通过 yt-dlp 把播放列表和频道变成订阅源，据项目介绍该功能默认关闭。',
          '维护：2.105.8 版日期为 2026年12月23日，因此不适用项目停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的公开资料。PromptQuorum 未运行 MinusPod，不评价广告检测的准确度和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 MinusPod 之前',
        content: '**安装 MinusPod 前请先确认三件事：LLM、订阅源需要从哪里访问，以及 YouTube 的条款。**',
        items: [
          '先了解：据[限制说明页](https://minuspod.app/docs/limitations/)，没有 LLM 服务商时，新装环境通常在普通播客订阅源中找不到广告。',
          '已知局限：剪辑可能漏掉广告的一部分，或多剪掉节目的几秒钟；据[安装指南](https://minuspod.app/docs/installation/)，Mac 应用只在应用打开且 Mac 未休眠时提供订阅源。',
          '注意：使用云端 LLM 时，据 [LLM 服务商页面](https://minuspod.app/docs/llm-providers/)，每次请求都会把转写文本和节目详情发给该服务商。',
          'YouTube 订阅源用 yt-dlp 下载音频，[README](https://github.com/ttlequals0/MinusPod#readme) 称这可能与 YouTube 的条款冲突；项目要求仅限个人使用。',
          '替代方案：PromptQuorum 没有其他播客去广告工具的评测；[AudioGhost](/zh/power-local-llm/audioghost-ai-review)、[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) 和 [AudioScript](/zh/power-local-llm/audioscript-review) 是相近领域的本地音频工具。',
          '本页补充的内容：哪些留在你的设备上、哪些会发给 LLM 服务商，以及启用 YouTube 选项前要检查什么，集中在一处。',
        ],
        note: '2026年12月25日查阅；以上是项目的说明和用户报告，不是测试结果。',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'MinusPod 是什么？',
        content: [
          '**MinusPod 是一个服务器：下载播客节目、转写、让 LLM 标出广告、用 FFmpeg 剪掉，并发布新的 RSS 订阅源。** 你在播客应用中按 URL 订阅该源；据项目介绍，Spotify 和 Amazon Music 无法按 URL 订阅。',
          '项目由 GitHub 用户 ttlequals0 以 MIT 许可证发布，文档位于 [minuspod.app/docs](https://minuspod.app/docs/)。主要用途是播客；可选的 YouTube 模式能把播放列表或频道变成订阅源。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**Mac 应用从磁盘映像安装，无需终端；其余配置都使用 Docker。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'Mac 应用',
            '获取方法': '[发布页](https://github.com/ttlequals0/MinusPod/releases)的 arm64 .dmg，Apple silicon，macOS 14 及以上',
          },
          {
            '项目': 'Docker',
            '获取方法': '[仓库](https://github.com/ttlequals0/MinusPod)中的 Compose 文件；amd64 与 arm64 用 CPU 镜像，NVIDIA 用 GPU 镜像',
          },
          {
            '项目': 'Windows',
            '获取方法': '使用 CPU 镜像的 Docker Desktop，见 [Docker Desktop 指南](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            '项目': '官网',
            '获取方法': '[minuspod.app](https://minuspod.app)',
          },
          {
            '项目': '文档',
            '获取方法': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '网站上未找到隐私政策页面',
          },
        ],
        note: '核查的版本：2.105.8，据 GitHub 于 2026年12月23日发布，是检查时的最新版本。README 说明应从最新且带有 .dmg 的发布中下载。Docker 配置需要终端。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**需要一台 Apple silicon 的 Mac 或一台 Docker 主机，外加用于广告检测的 LLM 服务商。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Mac 应用',
            '来源说明': 'Apple silicon，macOS 14 及以上；内置 Python、ffmpeg 和转写运行环境',
          },
          {
            '项目': 'Docker 主机',
            '来源说明': 'amd64 或 arm64，至少 2 个 CPU 核心和 8 GB 内存',
          },
          {
            '项目': 'GPU',
            '来源说明': '可选；NVIDIA GPU 可加快本地转写',
          },
          {
            '项目': '本地 LLM',
            '来源说明': '可选：Ollama，文档列出 qwen3:8b 需 8 GB 显存、qwen3:14b 需 12 GB',
          },
          {
            '项目': 'LLM 服务商',
            '来源说明': 'Anthropic、OpenRouter、Ollama、System One 或兼容 OpenAI 的端点',
          },
          {
            '项目': '价格',
            '来源说明': '免费；云端 LLM 服务商另行计费',
          },
        ],
        note: '显存大小是开发者基于自己测试给出的规划值，不是基准测试结果。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下每一项都来自 README 或文档；均未测试。**',
        ],
        items: [
          '**广告检测。** LLM 在转写文本中标出广告，随后由验证环节和边界审查检查每处剪辑。',
          '**审核队列。** 触发保留规则的剪辑会留在音频中，直到你批准；你的修正会变成重复赞助商的模式。',
          '**处理模式。** 每条广告可以删除、替换为提示音、保留或标记为章节，每个订阅源有五种模式。',
          '**订阅源。** 按播客生成剪辑后的 RSS 源，支持 OPML 导入导出，并可同步到 gPodder 服务器和 Audiobookshelf。',
          '**YouTube。** 播放列表和频道变成订阅源，由社区的 SponsorBlock 标记决定剪辑。',
          '**网页界面。** 受密码保护的网页界面用于管理订阅源、节目和模式。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据项目介绍，除非你选择远程转写 API，节目在你的设备上转写，LLM 步骤向你选择的服务商发送的是文本，而不是整期节目。** [LLM 服务商页面](https://minuspod.app/docs/llm-providers/)称，每次请求都带有转写文本和节目详情，如标题、描述和已知赞助商名称。可疑广告的短音频片段仅在你开启“Send audio to the ad reviewer”时才会发送。使用本地 Ollama 服务器时，这些文本会发给你自己的服务器，而不是托管服务商。',
          '远程访问有单独的数据路径。据发布说明，Culvert（测试版）为没有入站访问的服务器提供公开的订阅源地址，订阅源和音频会经过中继。[安全页面](https://minuspod.app/docs/security-and-storage/)称，只有在你选择时，MinusPod 才会向 AdSieve（测试版）模式服务器发送数据。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是项目自己的说明，不是审计结果。PromptQuorum 未检查 MinusPod 的网络流量。文档还介绍了一个包装器，可让 MinusPod 使用 Claude Max 订阅而非 API 额度；PromptQuorum 未审查它，使用前请查看 Anthropic 的条款。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**有闲置 Mac 或家用服务器的播客听众**，想在播放前去掉广告，并接受接入 LLM。',
          '**自托管用户**，已在运行 Docker 和 Ollama，希望转写和 LLM 都在自己的硬件上。',
          '**会修正剪辑的人**，通过审核队列让学到的模式越来越准。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度。** 据项目介绍，剪辑可能漏掉广告的一部分或多剪掉节目的几秒；PromptQuorum 未处理任何节目，也未测量漏检率。',
          '**速度与硬件适配。** 内存和显存数字是开发者的规划值；此处均未测试。',
          '**非英语节目。** 据限制说明页，转写默认英语，需要设置语言；各语言的效果未核查。',
          '**速率限制处理。** 两条未关闭的用户报告，[Issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) 和 [Issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274)，描述了会中断进行中节目的手动速率上限，以及在 00:00 UTC 重置的每日上限。',
          '**运营方。** 网站上未找到公司、国家或隐私政策。',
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
            '工具': '[AudioGhost](/zh/power-local-llm/audioghost-ai-review)',
            '许可证': 'MIT（应用）；SAM 许可证（Meta 模型）',
            '主要区别': '在你的电脑上从音频或视频中提取描述的声音',
          },
          {
            '工具': '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)',
            '许可证': 'MIT',
            '主要区别': '把歌曲拆分为人声、乐器等音轨',
          },
          {
            '工具': '[AudioScript](/zh/power-local-llm/audioscript-review)',
            '许可证': 'MIT',
            '主要区别': '为系统音频或麦克风生成实时双语字幕',
          },
        ],
        note: '它们都不能去除播客订阅源中的广告，只是相近领域的本地音频工具。许可证依据目录；均未与 MinusPod 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MinusPod 免费吗？',
            a: '代码采用 MIT 许可证，未发现付费方案。你接入的云端 LLM 服务商另行计费；本地 Ollama 模型在你自己的硬件上运行。',
          },
          {
            q: '哪些播客应用可以使用？',
            a: '任何能按 URL 订阅的应用。像 AntennaPod 这样在设备上抓取的应用可在家庭网络中使用；Pocket Casts、Overcast 和 Castro 从各自服务器抓取，据项目介绍需要能从互联网访问的地址。',
          },
          {
            q: '只用本地模型可以吗？',
            a: '据文档，本地转写加 Ollama 能让文本留在你自己的硬件上。节目本身仍需从发布方下载。',
          },
          {
            q: '它如何从我的修正中学习？',
            a: '据文档，“Add ad”“Not ad”或调整过的剪辑会保存文本模式，保留原始音频时还会保存音频指纹，因此之后含有相同广告的节目无需模型即可剪辑。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'MinusPod 适合想在播放前去掉播客广告、愿意运行 Mac 应用或 Docker 服务器并接入 LLM 的人。如果希望转写文本留在自己的硬件上，请选择本地 Ollama 模型；信任结果前先查看被保留的剪辑；启用 YouTube 订阅源前先读 README 中关于条款的提醒。期待它无需模型、或能在 Spotify 上使用的人，应另寻他法。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[MinusPod 官网](https://minuspod.app) — 官方网站与常见问题。',
          '[限制](https://minuspod.app/docs/limitations/) — 该工具做不到的事。',
          '[安装](https://minuspod.app/docs/installation/) — 要求和 Mac 应用。',
          '[LLM 服务商](https://minuspod.app/docs/llm-providers/) — 服务商、本地规格和发送内容。',
          '[仓库与 README](https://github.com/ttlequals0/MinusPod#readme) — 功能、快速开始、声明和 MIT 许可证。',
          '[版本 v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — 2026年12月23日的发布说明。',
          '[Issue 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — 关于速率上限的用户报告。',
          '[Issue 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — 关于每日上限重置的用户报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[AudioGhost](/zh/power-local-llm/audioghost-ai-review) — 从音频或视频中提取描述的声音',
          '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) — 把歌曲拆分为音轨',
          '[AudioScript](/zh/power-local-llm/audioscript-review) — 为音频生成实时双语字幕',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة MinusPod: بلا LLM غالبًا لا يجد إعلانات',
    seoTitle: 'مراجعة MinusPod: بلا LLM غالبًا لا يجد أي إعلانات',
    intro: '[MinusPod](https://minuspod.app) خادم مجاني بترخيص MIT يزيل الإعلانات من البودكاست وبرامج YouTube ويقدّم خلاصة (feed) مقطوعة تشترك فيها داخل تطبيق بودكاست. بحسب موقعه، تُفرَّغ الحلقات نصيًا محليًا أو عبر واجهة برمجية بعيدة، ويجد نموذج لغوي (LLM) تختاره الإعلانات. تغطي هذه المراجعة الإصدار 2.105.8 الصادر في 23 ديسمبر 2026، وتستند إلى موقع المشروع ووثائقه ومستودع GitHub، قُرئت في 25 ديسمبر 2026؛ ولم تثبّته PromptQuorum أو تختبره.',
    metaDescription: 'مراجعة MinusPod: أداة مجانية ذاتية الاستضافة لإزالة إعلانات البودكاست. بلا LLM لا يجد التثبيت الجديد عادةً إعلانات، ويُرسل النص إلى مزوّد الـLLM.',
    twitterDescription: 'مراجعة MinusPod: خادم مجاني يقطع الإعلانات من خلاصات البودكاست. يحتاج LLM لإيجادها، ويستلم الـLLM المستضاف النص المفرَّغ.',
    audience: 'مستمعو البودكاست ومستضيفو الخدمات بأنفسهم الراغبون في قطع الإعلانات قبل التشغيل ومعرفة ما يبقى على أجهزتهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة minuspod',
    targetKeywords: [
      'مراجعة minuspod',
      'minuspod',
      'إزالة إعلانات البودكاست ذاتية الاستضافة',
      'إزالة إعلانات البودكاست محليًا',
      'minuspod ollama',
      'تطبيق minuspod لماك',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod خادم مجاني يقطع الإعلانات من خلاصات البودكاست وYouTube ويقدّم الخلاصة النظيفة لتطبيق البودكاست لديك.** **ما يستحق الموازنة: يعتمد على LLM لإيجاد الإعلانات، وبدونه لا يجد التثبيت الجديد عادةً أي إعلان.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل MinusPod بالكامل على جهازي؟',
        answer: 'يمكن ذلك. بحسب المشروع، يجري التفريغ النصي محليًا بـfaster-whisper أو Parakeet، ويمكن لـOllama تقديم الـLLM على عتادك. أما واجهات LLM المستضافة والتفريغ البعيد فبدائل اختيارية ترسل نصًا أو صوتًا إلى طرف ثالث.',
        bullets: [
          'ترخيص MIT ولم يُعثر على خطة مدفوعة.',
          'تطبيق ماك لمعالجات Apple silicon مع macOS 14 أو أحدث، أو Docker على أجهزة amd64 وarm64.',
          'الحد الأدنى لمضيف Docker: نواتا معالج و8 GB ذاكرة؛ ووحدة GPU اختيارية.',
          'أحدث إصدار: 2.105.8 بتاريخ 23 ديسمبر 2026.',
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
        label: 'قبل تثبيت MinusPod',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو MinusPod؟',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod خادم ذاتي الاستضافة يزيل الإعلانات من خلاصات البودكاست وYouTube.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على ماك أو مضيف Docker، وتعطيه خلاصة، ثم تشترك في الخلاصة النظيفة التي يقدّمها داخل تطبيق البودكاست.',
          },
        ],
        items: [
          'السعر: مجاني بترخيص MIT؛ وأي LLM مستضاف تربطه يُحاسَب عليه بشكل منفصل.',
          'المنصات: تطبيق ماك لـApple silicon، أو Docker على مضيفات Linux وWindows وmacOS.',
          'محلي أم سحابي: بحسب المشروع يمكن تشغيل التفريغ والـLLM على عتادك؛ والمزوّدون السحابيون اختياريون.',
          'YouTube: تتحول قوائم التشغيل والقنوات إلى خلاصات عبر yt-dlp، والميزة بحسب المشروع معطّلة افتراضيًا.',
          'الصيانة: الإصدار 2.105.8 بتاريخ 23 ديسمبر 2026، فلا ينطبق تحذير المشروع المهجور.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد على مصادر عامة قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum المشروع، لذا لا تقييم لدقة اكتشاف الإعلانات أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت MinusPod',
        content: '**تحقق من ثلاثة أمور قبل تثبيت MinusPod: الـLLM، والمكان الذي يجب أن تكون خلاصتك متاحة منه، وشروط YouTube.**',
        items: [
          'يجدر معرفته أولًا: بدون مزوّد LLM يجد التثبيت الجديد عادةً صفر إعلانات في خلاصة بودكاست عادية، بحسب [صفحة القيود](https://minuspod.app/docs/limitations/).',
          'حد معروف: قد يفوّت القطع جزءًا من الإعلان أو يقتطع ثواني من البرنامج، ولا يقدّم تطبيق ماك الخلاصات إلا ما دام مفتوحًا والجهاز غير نائم، بحسب [دليل التثبيت](https://minuspod.app/docs/installation/).',
          'انتبه: مع LLM مستضاف يذهب النص المفرَّغ وتفاصيل الحلقة إلى ذلك المزوّد مع كل طلب، بحسب [صفحة مزوّدي LLM](https://minuspod.app/docs/llm-providers/).',
          'تنزّل خلاصات YouTube الصوت عبر yt-dlp، وهو ما يقول [README](https://github.com/ttlequals0/MinusPod#readme) إنه قد يتعارض مع شروط YouTube؛ ويطلب المشروع الاستخدام الشخصي فقط.',
          'البدائل: لا تملك PromptQuorum مراجعة أخرى لأداة إزالة إعلانات البودكاست؛ و[AudioGhost](/ar/power-local-llm/audioghost-ai-review) و[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) و[AudioScript](/ar/power-local-llm/audioscript-review) أدوات صوت محلية مجاورة.',
          'ما تضيفه هذه الصفحة: ما يبقى على جهازك وما يذهب إلى مزوّد LLM وما يجب فحصه قبل خيار YouTube، في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026؛ هذه أقوال المشروع وبلاغات المستخدمين، لا نتائج اختبار.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'ما هو MinusPod؟',
        content: [
          '**MinusPod خادم ينزّل حلقات البودكاست ويفرّغها نصيًا ويطلب من LLM وسم الإعلانات ثم يقطعها بـFFmpeg وينشر خلاصة RSS جديدة.** تشترك في تلك الخلاصة بعنوان URL داخل تطبيق بودكاست؛ وبحسب المشروع لا يستطيع Spotify وAmazon Music متابعة خلاصة بعنوان URL.',
          'ينشر المشروعَ على GitHub المستخدمُ ttlequals0 بترخيص MIT، وتوجد الوثائق على [minuspod.app/docs](https://minuspod.app/docs/). الاستخدام الرئيسي هو البودكاست؛ ويحوّل وضع YouTube الاختياري قائمة تشغيل أو قناة إلى خلاصة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُثبَّت تطبيق ماك من صورة قرص دون طرفية؛ وكل الإعدادات الأخرى تستخدم Docker.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'تطبيق ماك',
            'كيفية الحصول عليه': '[صفحة الإصدارات](https://github.com/ttlequals0/MinusPod/releases): ملف .dmg لـarm64، معالج Apple silicon، وmacOS 14 أو أحدث',
          },
          {
            'الخيار': 'Docker',
            'كيفية الحصول عليه': 'ملفات Compose من [المستودع](https://github.com/ttlequals0/MinusPod)؛ صورة CPU لـamd64 وarm64، وصورة GPU لـNVIDIA',
          },
          {
            'الخيار': 'Windows',
            'كيفية الحصول عليه': 'Docker Desktop مع صورة CPU، بحسب [دليل Docker Desktop](https://minuspod.app/docs/docker-desktop/)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[minuspod.app](https://minuspod.app)',
          },
          {
            'الخيار': 'الوثائق',
            'كيفية الحصول عليه': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': 'لم تُعثر على صفحة سياسة خصوصية في الموقع',
          },
        ],
        note: 'الإصدار المراجَع: 2.105.8، صدر في 23 ديسمبر 2026 بحسب GitHub وهو الأحدث وقت الفحص. يوجّه README إلى أخذ ملف .dmg من أحدث إصدار يحتويه. وتتطلب إعدادات Docker طرفية.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى ماك بمعالج Apple silicon أو مضيف Docker، إضافةً إلى مزوّد LLM لاكتشاف الإعلانات.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'تطبيق ماك',
            'ما تقوله المصادر': 'Apple silicon وmacOS 14 أو أحدث؛ يضم Python وffmpeg وبيئة التفريغ',
          },
          {
            'البند': 'مضيف Docker',
            'ما تقوله المصادر': 'amd64 أو arm64، نواتا معالج و8 GB ذاكرة على الأقل',
          },
          {
            'البند': 'GPU',
            'ما تقوله المصادر': 'اختياري؛ تسرّع وحدة NVIDIA التفريغ المحلي',
          },
          {
            'البند': 'LLM محلي',
            'ما تقوله المصادر': 'اختياري: Ollama، مع 8 GB من VRAM مذكورة لـqwen3:8b و12 GB لـqwen3:14b',
          },
          {
            'البند': 'مزوّد LLM',
            'ما تقوله المصادر': 'Anthropic أو OpenRouter أو Ollama أو System One أو نقطة وصول متوافقة مع OpenAI',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني؛ ومزوّدو LLM المستضافون يحاسبون على حدة',
          },
        ],
        note: 'أحجام VRAM قيم تخطيطية من المطوّر مستمدة من اختباراته الخاصة، وليست اختبار أداء معياريًا.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مأخوذ من README أو الوثائق؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**اكتشاف الإعلانات.** يضع LLM علامات على الإعلانات في النص، ثم يفحص تمريرُ تحقق ومراجِعُ حدود كل قطع.',
          '**طابور المراجعة.** القطوع التي تفعّل قاعدة احتجاز تبقى في الصوت حتى توافق عليها، وتتحول تصحيحاتك إلى أنماط للرعاة المتكررين.',
          '**أوضاع المعالجة.** يمكن حذف كل إعلان أو استبداله بنغمة أو إبقاؤه أو وسمه فصلًا، بخمسة أوضاع لكل خلاصة.',
          '**الخلاصات.** خلاصات RSS مقطوعة لكل بودكاست، واستيراد OPML وتصديره، ومزامنة مع خوادم gPodder وAudiobookshelf.',
          '**YouTube.** تتحول قوائم التشغيل والقنوات إلى خلاصات، وتحدد علامات SponsorBlock المجتمعية القطوع.',
          '**واجهة الويب.** واجهة ويب محمية بكلمة مرور لإدارة الخلاصات والحلقات والأنماط.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المشروع، تُفرَّغ الحلقات نصيًا على جهازك ما لم تختر واجهة تفريغ بعيدة، وتُرسل خطوة الـLLM نصًا لا حلقات كاملة إلى المزوّد الذي تختاره.** تقول [صفحة مزوّدي LLM](https://minuspod.app/docs/llm-providers/) إن كل طلب يحمل النص المفرَّغ وتفاصيل الحلقة مثل العناوين والأوصاف وأسماء الرعاة المعروفين. ولا تُرسل مقاطع صوتية قصيرة من الإعلانات المرشحة إلا إذا فعّلت «Send audio to the ad reviewer». ومع خادم Ollama محلي يذهب ذلك النص إلى خادمك الخاص لا إلى مزوّد مستضاف.',
          'للوصول عن بُعد مسار بيانات خاص به. بحسب ملاحظات الإصدار، يمنح Culvert (تجريبي) خادمًا بلا وصول وارد عنوان خلاصة عامًا، وتمر الخلاصات والصوت عبر المرحّل. وتقول [صفحة الأمان](https://minuspod.app/docs/security-and-storage/) إن MinusPod لا يرسل بيانات إلى خادم الأنماط AdSieve (تجريبي) إلا حين تختار ذلك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع نفسه وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة في MinusPod. وتصف الوثائق أيضًا غلافًا يشغّل MinusPod باشتراك Claude Max بدل رصيد الواجهة البرمجية؛ ولم تراجعه PromptQuorum، فراجع شروط Anthropic قبل استخدامه.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستمعو البودكاست الذين لديهم ماك فائض أو خادم منزلي**، ويريدون قطع الإعلانات قبل التشغيل ويقبلون ربط LLM.',
          '**مستضيفو الخدمات بأنفسهم** الذين يشغّلون Docker وOllama أصلًا ويريدون التفريغ والـLLM على عتادهم.',
          '**من يصحّحون القطوع** ويستخدمون طابور المراجعة لتحسين الأنماط المتعلَّمة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة.** بحسب المشروع قد يفوّت القطع جزءًا من الإعلان أو يقتطع ثواني من البرنامج؛ ولم تعالج PromptQuorum حلقات ولم تقِس معدل الإخفاق.',
          '**السرعة وملاءمة العتاد.** أرقام الذاكرة وVRAM قيم تخطيطية من المطوّر؛ ولم يُختبر أي منها هنا.',
          '**البرامج غير الإنجليزية.** بحسب صفحة القيود، لغة التفريغ الافتراضية الإنجليزية ويجب ضبط اللغة؛ ولم تُفحص النتائج لكل لغة.',
          '**التعامل مع حدود المعدل.** بلاغان مفتوحان من مستخدمين، [المشكلة 1273](https://github.com/ttlequals0/MinusPod/issues/1273) و[المشكلة 1274](https://github.com/ttlequals0/MinusPod/issues/1274)، يصفان حدودًا يدوية للمعدل تُجهض الحلقات الجارية، وحدًّا يوميًا يُعاد ضبطه عند 00:00 بالتوقيت العالمي.',
          '**الجهة المشغّلة.** لم يُعثر في الموقع على شركة أو بلد أو سياسة خصوصية.',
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
            'الأداة': '[AudioGhost](/ar/power-local-llm/audioghost-ai-review)',
            'الترخيص': 'MIT (التطبيق)؛ ترخيص SAM (نماذج Meta)',
            'الفرق الرئيسي': 'يستخرج صوتًا موصوفًا من ملف صوتي أو فيديو على حاسوبك',
          },
          {
            'الأداة': '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'يفصل الأغاني إلى صوت غنائي وآلات ومسارات أخرى',
          },
          {
            'الأداة': '[AudioScript](/ar/power-local-llm/audioscript-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'ترجمة ثنائية اللغة مباشرة لصوت النظام أو الميكروفون',
          },
        ],
        note: 'لا تزيل أي منها الإعلانات من خلاصات البودكاست؛ فهي أدوات صوت محلية مجاورة. التراخيص كما في الدليل؛ ولم يُختبر أي منها مقابل MinusPod.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل MinusPod مجاني؟',
            a: 'الشيفرة بترخيص MIT ولم يُعثر على خطة مدفوعة. ويُحاسَب مزوّد LLM المستضاف الذي تربطه على حدة؛ أما نموذج Ollama المحلي فيعمل على عتادك.',
          },
          {
            q: 'أي تطبيقات بودكاست يمكنها استخدامه؟',
            a: 'أي تطبيق يشترك في خلاصة بعنوان URL. التطبيقات التي تجلب على الجهاز، مثل AntennaPod، تعمل في الشبكة المنزلية؛ أما Pocket Casts وOvercast وCastro فتجلب من خوادمها وتحتاج بحسب المشروع إلى عنوان يمكن بلوغه من الإنترنت.',
          },
          {
            q: 'هل يمكن استخدام النماذج المحلية فقط؟',
            a: 'بحسب الوثائق، يُبقي التفريغ المحلي مع Ollama النصَّ على عتادك. ويبقى لزامًا تنزيل الحلقات من الناشر.',
          },
          {
            q: 'كيف يتعلم من تصحيحاتي؟',
            a: 'بحسب الوثائق، تحفظ «Add ad» أو «Not ad» أو القطع المعدَّل نمطًا نصيًا، وبصمة صوتية إن بقي الصوت الأصلي محفوظًا، فيمكن قطع حلقة لاحقة تحوي الإعلان نفسه دون نموذج.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب MinusPod من يريد قطع إعلانات البودكاست قبل التشغيل ومستعد لتشغيل تطبيق ماك أو خادم Docker وربط LLM. اختر نموذج Ollama محليًا إن كان يجب أن يبقى النص المفرَّغ على عتادك، وراجع القطوع المحتجزة قبل الوثوق بالنتيجة، واقرأ تنبيه README عن الشروط قبل تفعيل خلاصات YouTube. ومن يتوقع أن يعمل دون نموذج أو على Spotify فعليه البحث عن غيره.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع MinusPod](https://minuspod.app) — الموقع الرسمي والأسئلة الشائعة.',
          '[القيود](https://minuspod.app/docs/limitations/) — ما لا تفعله الأداة.',
          '[التثبيت](https://minuspod.app/docs/installation/) — المتطلبات وتطبيق ماك.',
          '[مزوّدو LLM](https://minuspod.app/docs/llm-providers/) — المزوّدون والأحجام المحلية وما يُرسل.',
          '[المستودع وREADME](https://github.com/ttlequals0/MinusPod#readme) — الميزات والبدء السريع والتنبيه وترخيص MIT.',
          '[الإصدار v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — ملاحظات الإصدار بتاريخ 23 ديسمبر 2026.',
          '[المشكلة 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — بلاغ مستخدم عن حدود المعدل.',
          '[المشكلة 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — بلاغ مستخدم عن إعادة ضبط الحد اليومي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[AudioGhost](/ar/power-local-llm/audioghost-ai-review) — يستخرج صوتًا موصوفًا من صوت أو فيديو',
          '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — يفصل الأغاني إلى مسارات',
          '[AudioScript](/ar/power-local-llm/audioscript-review) — ترجمة ثنائية اللغة مباشرة للصوت',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'MinusPod 리뷰: LLM 없이는 대개 광고를 못 찾습니다',
    seoTitle: 'MinusPod 리뷰: LLM 없이는 대개 광고를 못 찾습니다',
    intro: '[MinusPod](https://minuspod.app)는 팟캐스트와 YouTube 방송에서 광고를 제거하고, 잘라 낸 피드를 제공하는 무료 MIT 라이선스 서버입니다. 그 피드를 팟캐스트 앱에서 구독합니다. 공식 사이트에 따르면 팟캐스트는 로컬 또는 원격 API로 받아 적고, 사용자가 고른 언어 모델(LLM)이 광고를 찾습니다. 이 리뷰는 2026년 12월 23일에 공개된 2.105.8 버전을 다루며, 2026년 12월 25일에 확인한 프로젝트 사이트, 문서, GitHub 저장소를 근거로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'MinusPod 리뷰: 직접 운영하는 무료 팟캐스트 광고 제거 도구. LLM 없이는 새 설치에서 대개 광고를 못 찾고, 받아 적은 텍스트는 LLM 제공자에게 갑니다.',
    twitterDescription: 'MinusPod 리뷰: 팟캐스트 피드에서 광고를 잘라 내는 무료 서버. 광고 탐지에 LLM이 필요하며 클라우드 LLM은 받아 적은 텍스트를 받습니다.',
    audience: '재생 전에 광고를 제거하고 싶고 자기 기기에 무엇이 남는지 알고 싶은 팟캐스트 청취자와 셀프 호스팅 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'minuspod 리뷰',
    targetKeywords: [
      'minuspod 리뷰',
      'minuspod',
      '팟캐스트 광고 제거 셀프 호스팅',
      '팟캐스트 광고 로컬 제거',
      'minuspod ollama',
      'minuspod 맥 앱',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'qwen3:14b',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**MinusPod는 팟캐스트와 YouTube 피드에서 광고를 잘라 내고, 깨끗해진 피드를 팟캐스트 앱에 제공하는 무료 서버입니다.** **따져 볼 점은 광고 탐지를 LLM에 의존한다는 것으로, LLM이 없는 새 설치는 대개 광고를 하나도 찾지 못합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'MinusPod는 전부 내 기기에서 실행할 수 있나요?',
        answer: '가능합니다. 프로젝트에 따르면 받아쓰기는 faster-whisper나 Parakeet으로 로컬에서 하고, Ollama로 LLM을 내 하드웨어에서 제공할 수 있습니다. 클라우드 LLM API와 원격 받아쓰기는 텍스트나 음성을 제3자에게 보내는 선택 사항입니다.',
        bullets: [
          'MIT 라이선스이며 유료 요금제는 찾지 못했습니다.',
          'macOS 14 이상 Apple silicon용 Mac 앱, 또는 amd64·arm64 호스트의 Docker.',
          'Docker 호스트 최소 사양은 CPU 2코어와 RAM 8 GB이며 GPU는 선택입니다.',
          '최신 릴리스는 2026년 12월 23일자 2.105.8입니다.',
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
        label: 'MinusPod 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'MinusPod란?',
        anchor: 'what-is-minuspod',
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
            text: 'MinusPod는 팟캐스트와 YouTube 피드에서 광고를 제거하는 셀프 호스팅 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Mac이나 Docker 호스트에서 실행하고 피드를 등록한 뒤, 제공되는 깨끗한 피드를 팟캐스트 앱에서 구독합니다.',
          },
        ],
        items: [
          '가격: MIT 라이선스로 무료이며, 연결하는 클라우드 LLM은 별도로 청구됩니다.',
          '플랫폼: Apple silicon용 Mac 앱, 또는 Linux·Windows·macOS 호스트의 Docker.',
          '로컬 또는 클라우드: 프로젝트에 따르면 받아쓰기와 LLM 모두 내 하드웨어에서 실행할 수 있고 클라우드 제공자는 선택입니다.',
          'YouTube: yt-dlp로 재생목록과 채널을 피드로 만들며, 프로젝트에 따르면 이 기능은 기본적으로 꺼져 있습니다.',
          '유지보수: 2.105.8은 2026년 12월 23일자이므로 방치 프로젝트 경고는 해당되지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 공개 자료를 근거로 합니다. PromptQuorum은 MinusPod를 실행하지 않아 광고 탐지 정확도와 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MinusPod 설치 전에',
        content: '**MinusPod를 설치하기 전에 LLM, 피드에 접근해야 하는 위치, YouTube 약관 세 가지를 확인하십시오.**',
        items: [
          '먼저 알아 둘 점: LLM 제공자가 없으면 새 설치는 일반 팟캐스트 피드에서 대개 광고를 0개 찾는다고 [제한 사항 페이지](https://minuspod.app/docs/limitations/)에 나와 있습니다.',
          '알려진 한계: 잘라 낸 구간이 광고 일부를 놓치거나 방송 본편을 몇 초 잘라 낼 수 있으며, Mac 앱은 앱이 열려 있고 Mac이 깨어 있는 동안에만 피드를 제공합니다([설치 가이드](https://minuspod.app/docs/installation/)).',
          '주의: 클라우드 LLM을 쓰면 요청할 때마다 받아 적은 텍스트와 에피소드 정보가 해당 제공자에게 전달됩니다([LLM 제공자 페이지](https://minuspod.app/docs/llm-providers/)).',
          'YouTube 피드는 yt-dlp로 음성을 내려받으며, [README](https://github.com/ttlequals0/MinusPod#readme)는 이것이 YouTube 약관과 충돌할 수 있다고 밝히고 개인 용도로만 쓰라고 요청합니다.',
          '대안: PromptQuorum에는 다른 팟캐스트 광고 제거 도구 리뷰가 없으며, [AudioGhost](/ko/power-local-llm/audioghost-ai-review), [Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review), [AudioScript](/ko/power-local-llm/audioscript-review)는 인접한 로컬 오디오 도구입니다.',
          '이 페이지가 더하는 것: 내 기기에 남는 것, LLM 제공자로 가는 것, YouTube 옵션 전에 확인할 것을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 프로젝트의 설명과 사용자 보고이며 테스트 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-minuspod',
        title: 'MinusPod란?',
        content: [
          '**MinusPod는 팟캐스트 에피소드를 내려받아 받아 적고, LLM이 광고를 표시하게 한 뒤, FFmpeg로 잘라 내어 새 RSS 피드를 게시하는 서버입니다.** 이 피드를 팟캐스트 앱에서 URL로 구독합니다. 프로젝트에 따르면 Spotify와 Amazon Music은 URL로 피드를 구독할 수 없습니다.',
          '프로젝트는 GitHub 사용자 ttlequals0이 MIT 라이선스로 공개했으며 문서는 [minuspod.app/docs](https://minuspod.app/docs/)에 있습니다. 주 용도는 팟캐스트이고, 선택 사항인 YouTube 모드는 재생목록이나 채널을 피드로 바꿉니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Mac 앱은 터미널 없이 디스크 이미지로 설치하며, 그 밖의 구성은 모두 Docker를 사용합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Mac 앱',
            '받는 방법': '[릴리스 페이지](https://github.com/ttlequals0/MinusPod/releases)의 arm64 .dmg, Apple silicon, macOS 14 이상',
          },
          {
            '항목': 'Docker',
            '받는 방법': '[저장소](https://github.com/ttlequals0/MinusPod)의 Compose 파일. amd64·arm64용 CPU 이미지, NVIDIA용 GPU 이미지',
          },
          {
            '항목': 'Windows',
            '받는 방법': 'CPU 이미지를 쓰는 Docker Desktop([Docker Desktop 가이드](https://minuspod.app/docs/docker-desktop/))',
          },
          {
            '항목': '공식 사이트',
            '받는 방법': '[minuspod.app](https://minuspod.app)',
          },
          {
            '항목': '문서',
            '받는 방법': '[minuspod.app/docs](https://minuspod.app/docs/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/ttlequals0/MinusPod](https://github.com/ttlequals0/MinusPod)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '사이트에서 개인정보 처리방침 페이지를 찾지 못했습니다',
          },
        ],
        note: '확인한 버전: 2.105.8. GitHub 기준 2026년 12월 23일에 공개되었고 확인 시점의 최신입니다. README는 .dmg가 들어 있는 가장 최근 릴리스에서 받으라고 안내합니다. Docker 구성에는 터미널이 필요합니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**Apple silicon Mac 또는 Docker 호스트, 그리고 광고 탐지용 LLM 제공자가 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Mac 앱',
            '출처 내용': 'Apple silicon, macOS 14 이상. Python, ffmpeg, 받아쓰기 런타임 포함',
          },
          {
            '항목': 'Docker 호스트',
            '출처 내용': 'amd64 또는 arm64, CPU 2코어와 RAM 8 GB 이상',
          },
          {
            '항목': 'GPU',
            '출처 내용': '선택. NVIDIA GPU는 로컬 받아쓰기를 빠르게 합니다',
          },
          {
            '항목': '로컬 LLM',
            '출처 내용': '선택: Ollama. VRAM은 qwen3:8b에 8 GB, qwen3:14b에 12 GB로 기재',
          },
          {
            '항목': 'LLM 제공자',
            '출처 내용': 'Anthropic, OpenRouter, Ollama, System One 또는 OpenAI 호환 엔드포인트',
          },
          {
            '항목': '가격',
            '출처 내용': '무료. 클라우드 LLM 제공자는 별도 청구',
          },
        ],
        note: 'VRAM 크기는 개발자가 자체 테스트로 정한 계획값이며 벤치마크가 아닙니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 README나 문서에서 가져왔으며 테스트하지 않았습니다.**',
        ],
        items: [
          '**광고 탐지.** LLM이 받아 쓴 텍스트에서 광고를 표시하고, 이후 검증 단계와 경계 검토가 각 구간을 확인합니다.',
          '**검토 대기열.** 보류 규칙에 걸린 구간은 승인할 때까지 음성에 남고, 사용자의 수정은 반복되는 스폰서의 패턴이 됩니다.',
          '**처리 모드.** 각 광고는 삭제, 경고음으로 대체, 유지, 챕터로 표시 중에서 고를 수 있으며 피드마다 다섯 가지 모드가 있습니다.',
          '**피드.** 팟캐스트별로 잘라 낸 RSS 피드, OPML 가져오기·내보내기, gPodder 서버와 Audiobookshelf 동기화를 제공합니다.',
          '**YouTube.** 재생목록과 채널을 피드로 만들고, 커뮤니티 SponsorBlock 표시가 자르는 구간을 정합니다.',
          '**웹 인터페이스.** 비밀번호로 보호되는 웹 화면에서 피드, 에피소드, 패턴을 관리합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 에피소드는 원격 받아쓰기 API를 고르지 않는 한 내 기기에서 받아 적고, LLM 단계는 에피소드 전체가 아니라 텍스트를 선택한 제공자에게 보냅니다.** [LLM 제공자 페이지](https://minuspod.app/docs/llm-providers/)는 모든 요청에 받아 적은 텍스트와 제목, 설명, 알려진 스폰서 이름 같은 에피소드 정보가 담긴다고 설명합니다. 광고 후보의 짧은 음성 클립은 “Send audio to the ad reviewer”를 켠 경우에만 전송됩니다. 로컬 Ollama 서버를 쓰면 그 텍스트는 클라우드 제공자가 아니라 내 서버로 전달됩니다.',
          '원격 접속에는 별도의 데이터 경로가 있습니다. 릴리스 노트에 따르면 Culvert(베타)는 외부 접속을 받을 수 없는 서버에 공개 피드 주소를 주며, 피드와 음성이 중계를 거칩니다. [보안 페이지](https://minuspod.app/docs/security-and-storage/)에 따르면 MinusPod는 사용자가 선택한 경우에만 AdSieve(베타) 패턴 서버로 데이터를 보냅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 자체의 설명이며 감사 결과가 아닙니다. PromptQuorum은 MinusPod의 네트워크 트래픽을 검사하지 않았습니다. 문서에는 API 크레딧 대신 Claude Max 구독으로 MinusPod를 실행하는 래퍼도 소개되어 있으나 PromptQuorum은 검토하지 않았으므로 사용 전에 Anthropic 약관을 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**남는 Mac이나 홈 서버가 있는 팟캐스트 청취자**로, 재생 전에 광고를 제거하고 LLM 연결을 받아들일 수 있는 분.',
          '**셀프 호스팅 사용자**로, 이미 Docker와 Ollama를 쓰며 받아쓰기와 LLM을 자기 하드웨어에서 돌리려는 분.',
          '**구간을 직접 수정하는 분**으로, 검토 대기열을 활용해 학습된 패턴을 개선하려는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도.** 프로젝트에 따르면 잘라 낸 구간이 광고 일부를 놓치거나 방송 본편을 몇 초 잘라 낼 수 있습니다. PromptQuorum은 에피소드를 처리하지 않았고 누락률도 측정하지 않았습니다.',
          '**속도와 하드웨어 적합성.** RAM과 VRAM 수치는 개발자의 계획값이며 여기서는 테스트하지 않았습니다.',
          '**영어가 아닌 방송.** 제한 사항 페이지에 따르면 받아쓰기는 기본이 영어이며 언어를 설정해야 합니다. 언어별 결과는 확인하지 않았습니다.',
          '**호출 한도 처리.** 열려 있는 사용자 보고 [이슈 1273](https://github.com/ttlequals0/MinusPod/issues/1273)과 [이슈 1274](https://github.com/ttlequals0/MinusPod/issues/1274)는 진행 중인 에피소드를 중단시키는 수동 호출 한도와 00:00 UTC에 초기화되는 일일 한도를 설명합니다.',
          '**운영자.** 사이트에서 회사, 국가, 개인정보 처리방침을 찾지 못했습니다.',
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
            '도구': '[AudioGhost](/ko/power-local-llm/audioghost-ai-review)',
            '라이선스': 'MIT(앱), SAM 라이선스(Meta 모델)',
            '주요 차이': '내 컴퓨터에서 오디오나 영상 속 지정한 소리를 추출',
          },
          {
            '도구': '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)',
            '라이선스': 'MIT',
            '주요 차이': '노래를 보컬, 악기 등 스템으로 분리',
          },
          {
            '도구': '[AudioScript](/ko/power-local-llm/audioscript-review)',
            '라이선스': 'MIT',
            '주요 차이': '시스템 오디오나 마이크의 실시간 이중 언어 자막',
          },
        ],
        note: '이들 중 어느 것도 팟캐스트 피드에서 광고를 제거하지 않으며, 인접한 로컬 오디오 도구입니다. 라이선스는 디렉터리 기준이며 MinusPod와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MinusPod는 무료인가요?',
            a: '코드는 MIT 라이선스이며 유료 요금제는 찾지 못했습니다. 연결하는 클라우드 LLM 제공자는 별도로 청구되고, 로컬 Ollama 모델은 내 하드웨어에서 실행됩니다.',
          },
          {
            q: '어떤 팟캐스트 앱에서 쓸 수 있나요?',
            a: 'URL로 피드를 구독할 수 있는 앱이면 됩니다. AntennaPod처럼 기기에서 가져오는 앱은 홈 네트워크에서 동작하며, Pocket Casts, Overcast, Castro는 자체 서버에서 가져오므로 프로젝트에 따르면 인터넷에서 접근 가능한 주소가 필요합니다.',
          },
          {
            q: '로컬 모델만으로 쓸 수 있나요?',
            a: '문서에 따르면 로컬 받아쓰기와 Ollama를 함께 쓰면 텍스트가 내 하드웨어에 머뭅니다. 에피소드 자체는 발행처에서 내려받아야 합니다.',
          },
          {
            q: '수정한 내용에서 어떻게 학습하나요?',
            a: '문서에 따르면 “Add ad”, “Not ad” 또는 조정한 구간은 텍스트 패턴을 저장하고, 원본 음성이 보관되어 있으면 음성 지문도 저장합니다. 그래서 같은 광고가 든 이후 에피소드는 모델 없이도 자를 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'MinusPod는 재생 전에 팟캐스트 광고를 제거하고 싶고, Mac 앱이나 Docker 서버를 운영하며 LLM을 연결할 의향이 있는 분께 맞습니다. 받아 적은 텍스트를 자기 하드웨어에 두려면 로컬 Ollama 모델을 고르고, 결과를 믿기 전에 보류된 구간을 검토하며, YouTube 피드를 켜기 전에 README의 약관 관련 경고를 읽으십시오. 모델 없이 또는 Spotify에서 동작하기를 기대하는 분은 다른 도구를 찾아보는 편이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[MinusPod 사이트](https://minuspod.app) — 공식 사이트와 FAQ.',
          '[제한 사항](https://minuspod.app/docs/limitations/) — 도구가 하지 않는 일.',
          '[설치](https://minuspod.app/docs/installation/) — 요구 사항과 Mac 앱.',
          '[LLM 제공자](https://minuspod.app/docs/llm-providers/) — 제공자, 로컬 사양, 전송되는 내용.',
          '[저장소와 README](https://github.com/ttlequals0/MinusPod#readme) — 기능, 빠른 시작, 고지, MIT 라이선스.',
          '[릴리스 v2.105.8](https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8) — 2026년 12월 23일자 릴리스 노트.',
          '[이슈 1273](https://github.com/ttlequals0/MinusPod/issues/1273) — 호출 한도에 관한 사용자 보고.',
          '[이슈 1274](https://github.com/ttlequals0/MinusPod/issues/1274) — 일일 한도 초기화에 관한 사용자 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[AudioGhost](/ko/power-local-llm/audioghost-ai-review) — 오디오나 영상에서 지정한 소리를 추출',
          '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review) — 노래를 스템으로 분리',
          '[AudioScript](/ko/power-local-llm/audioscript-review) — 오디오의 실시간 이중 언어 자막',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
